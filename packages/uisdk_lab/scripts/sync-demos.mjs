import base from './base-path.cjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import { parse, parseFragment } from 'parse5';
import puppeteer from 'puppeteer-core';

const theme = fileURLToPath(new URL('../', import.meta.url));
execFileSync('php', [join(theme, 'scripts/examples.php'), base], { stdio: 'inherit' });
const fromBase = createRequire(join(base, 'package.json'));
const sdk = JSON.parse(await readFile(join(base, 'node_modules/@ui-sdk/web/custom-elements.json')));
const elements = new Map(sdk.modules.flatMap(m => m.declarations.map(d => [d.tagName, d])));
const output = join(theme, 'assets');
const origin = 'https://ui-sdk.dev';
const cache = process.env.DEMO_CACHE;
const catalog = JSON.parse(await readFile(join(theme, 'catalog.json')));
const entries = Object.keys(catalog).filter(f => f !== 'overlays');

async function save(path, bytes) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, bytes);
}
async function download(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected source: ' + url);
  const cached = cache && join(cache, url.pathname);
  if (cached) {
    try { return await readFile(cached); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(url + ' returned ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (cached) await save(cached, bytes);
  return bytes;
}
async function each(items, callback) {
  const pending = [...items];
  await Promise.all(Array.from({ length: Math.min(6, pending.length) }, async () => {
    while (pending.length) await callback(pending.shift());
  }));
}
function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}
const attr = (node, name) => node?.attrs?.find(a => a.name === name)?.value;
const textOf = node => node.nodeName === '#text' ? node.value : node.childNodes.map(textOf).join('');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const getJSON = async path => JSON.parse(await download(path));
const [modules, styles] = await Promise.all([
  getJSON('/examples/web/manifest.json'), getJSON('/examples/styles/manifest.json'),
]);
const publishedStyles = new Set(Object.values(styles).map(entry => entry.file));
const files = new Set();
function collect(key) {
  const entry = modules[key];
  if (files.has(entry.file)) return;
  files.add(entry.file);
  for (const dependency of [...entry.imports ?? [], ...entry.dynamicImports ?? []]) collect(dependency);
}
const cssFiles = new Set();
const demos = {};
const setup = new Map();
const entryKeys = new Map(Object.entries(modules).filter(([, m]) => m.isEntry).map(([k, m]) => [m.name, k]));
const titleFromSlug = slug => slug.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
await each(entries, async family => {
  const page = parse((await download(catalog[family].docs)).toString());
  const head = walk(page).find(n => n.tagName === 'head');
  const css = head.childNodes.filter(n => n.tagName === 'link' && attr(n, 'data-precedence') === 'examples')
    .map(n => attr(n, 'href').replace(/^\/examples\/styles\//, ''));
  if (!css.length || !css.every(file => publishedStyles.has(file))) throw new Error('Unknown example stylesheet: ' + family);
  css.forEach(file => cssFiles.add(file));
  const article = walk(page).find(n => n.tagName === 'article');
  const variants = {};
  let label = 'Overview', anchor = '';
  for (const node of walk(article)) {
    if (['h2', 'h3', 'h4'].includes(node.tagName)) {
      label = textOf(node).trim();
      anchor = attr(node, 'id') ?? '';
    }
    const name = attr(node, 'data-example');
    if (!name) continue;
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(name) || !entryKeys.has(name)) throw new Error('Unknown published example: ' + name);
    const slug = name.split('/')[1];
    if (variants[slug]) throw new Error('Duplicate variant: ' + name);
    let figure = node.parentNode;
    while (figure && figure.tagName !== 'figure') figure = figure.parentNode;
    const source = textOf(walk(figure).find(n => n.tagName === 'pre'));
    const key = entryKeys.get(name);
    collect(key);
    const libraries = [...new Set([...source.matchAll(/^import ["']@ui-sdk\/web\/([a-z-]+)["']/gm)].map(m => m[1]))];
    const asset = Object.keys(variants).length ? family + '/' + slug : family;
    const size = attr(node, 'class') ?? '';
    variants[slug] = { name, label, anchor, asset, reference: modules[key].file, libraries,
      frame: size.includes('min-h-32') ? 'compact' : size.includes('min-h-64') ? 'tall' : 'standard', sourceHash: digest(source) };
    // Drupal supplies the markup. Preserve the published mount's property and event setup.
    let binding;
    if (source.split('root.innerHTML =').length === 2) {
      binding = source.replace('root.innerHTML =', 'if (!root.hasChildNodes()) root.innerHTML =');
    } else if (name === 'resizable/storage' && source.includes('root.replaceChildren(group)')) {
      // The SDK restores panel sizes at upgrade time, so assign storage to the server-rendered element first.
      binding = source.replace('document.createElement("ui-resizable")', 'root.querySelector("ui-resizable")!')
        .replace('group.innerHTML =', 'if (!group.hasChildNodes()) group.innerHTML =').replace('root.replaceChildren(group)', '')
        .replace('export { mount }', 'mount(document.querySelector(".lab-example")!)');
      variants[slug].beforeUpgrade = true;
    } else throw new Error('Unknown mount contract: ' + name);
    if (name === 'command/virtualized') {
      // The server-rendered list can have zero height until the first items upgrade.
      binding = binding.replace('command.items = commands', 'command.items = commands\n  new ResizeObserver(render).observe(list)');
    }
    binding = binding.replace(/^import ["']@ui-sdk\/web\/[a-z-]+["'];?$/gm, '');
    if (variants[slug].beforeUpgrade) {
      const { code } = await transform(binding, { loader: 'ts', format: 'iife', minify: true });
      await save(join(output, 'drupal', asset + '.js'), code);
    } else setup.set(asset, binding);
  }
  if (!Object.keys(variants).length) throw new Error('No live examples: ' + family);
  const labels = Object.values(variants).map(v => v.label);
  for (const [slug, v] of Object.entries(variants)) {
    if (labels.indexOf(v.label) !== labels.lastIndexOf(v.label)) v.label = titleFromSlug(slug);
  }
  demos[family] = { css, variants };
});
await each(files, async file => save(join(output, 'reference', file), await download('/examples/web/' + file)));
await each(cssFiles, async file => save(join(output, 'styles', file), await download('/examples/styles/' + file)));

const log = 'export function log(root, message) { root.dispatchEvent(new CustomEvent("example-log", { bubbles: true, detail: message })); }';
const adapters = [
  'export { parseColor, formatColor } from "@ui-sdk/core/color";',
  'export { cropImage } from "@ui-sdk/core/image";',
  'export { registerShortcut } from "@ui-sdk/core/shortcuts";',
  'export { createOverlays } from "@ui-sdk/core/overlays";',
  'export { createToaster } from "@ui-sdk/web/toast";',
  'export { createConfirm } from "@ui-sdk/web/alert-dialog";',
].join('\n');
await build({
  entryPoints: [...setup.keys()].sort().map(key => ({ in: 'demo:' + key, out: key })),
  outdir: join(output, 'drupal'), bundle: true, splitting: true, format: 'esm', target: 'es2022',
  chunkNames: 'chunks/[name]-[hash]', minify: true, legalComments: 'none',
  plugins: [{ name: 'drupal-sdc', setup(builder) {
    builder.onResolve({ filter: /^demo:/ }, args => ({ path: args.path.slice(5), namespace: 'demo' }));
    builder.onLoad({ filter: /.*/, namespace: 'demo' }, args => ({ contents: setup.get(args.path), loader: 'ts', resolveDir: theme }));
    builder.onResolve({ filter: /^@ui-sdk\/web\// }, args => ({ path: args.path, namespace: 'provided', sideEffects: false }));
    builder.onLoad({ filter: /.*/, namespace: 'provided' }, async args => {
      const file = args.path.slice('@ui-sdk/web/'.length) + '.js';
      const entry = await build({ entryPoints: [fromBase.resolve(args.path)], bundle: true, format: 'esm', write: false, metafile: true });
      const names = Object.values(entry.metafile.outputs)[0].exports;
      return { contents: 'export const { ' + names.join(', ') + ' } = await import(new URL(document.querySelector(".lab-main").dataset.sdkBase + ' + JSON.stringify(file) + ', location.href));' };
    });
    builder.onResolve({ filter: /^@ui-sdk\/web$/ }, () => ({ path: 'web', namespace: 'adapter' }));
    builder.onLoad({ filter: /.*/, namespace: 'adapter' }, () => ({ contents: adapters, resolveDir: base }));
    builder.onResolve({ filter: /^@ui-sdk\/core(?:\/|$)/ }, args => ({ path: fromBase.resolve(args.path) }));
    builder.onResolve({ filter: /^\.\/log$/ }, () => ({ path: 'log', namespace: 'logger' }));
    builder.onLoad({ filter: /.*/, namespace: 'logger' }, () => ({ contents: log }));
  } }],
});

const idMarker = 'uisdk-generated-instance-id';
function twigHash(values) {
  return '{' + Object.entries(values).map(([key, value]) => {
    const expression = typeof value === 'string' && value.includes(idMarker)
      ? value.split(idMarker).flatMap((piece, i) => [...(i ? ['instance_id'] : []), ...(piece ? [JSON.stringify(piece)] : [])]).join(' ~ ')
      : JSON.stringify(value);
    return JSON.stringify(key) + ':' + expression;
  }).join(',') + '}';
}

function twigFor(html, name) {
  const hasInstanceId = html.includes(idMarker);
  if (/\{[{%#]/.test(html)) throw new Error('Unexpected Twig syntax in upstream HTML');
  const edits = [];
  function visit(node) {
    const element = elements.get(node.tagName);
    if (node.tagName?.startsWith('ui-') && !element) throw new Error('Missing Drupal SDC: ' + node.tagName);
    if (element) {
      const { startTag, endTag } = node.sourceCodeLocation;
      const options = {}, attributes = {};
      for (const { name, value } of node.attrs) {
        const option = element.attributes.find(a => a.name === name);
        if (!option) { attributes[name] = value; continue; }
        const types = option.type.text.split(' | ');
        if (types.includes('boolean') && ['', 'true', 'false'].includes(value)) options[name] = value !== 'false';
        else if (types.includes('false') && value === 'false') options[name] = false;
        else if (types.includes('number') && value.trim() && Number.isFinite(Number(value))) options[name] = Number(value);
        else options[name] = value;
      }
      const args = [];
      if (Object.keys(options).length) args.push('options: ' + twigHash(options));
      if (Object.keys(attributes).length) args.push('attributes: create_attribute(' + twigHash(attributes) + ')');
      if (hasInstanceId && endTag && html.slice(startTag.endOffset, endTag.startOffset).includes(idMarker)) args.push('instance_id: instance_id');
      const vars = args.length ? '{ ' + args.join(', ') + ' }' : '{}';
      const id = "'uisdk:" + node.tagName.slice(3) + "'";
      if (!endTag) throw new Error('Missing closing tag: ' + node.tagName);
      if (startTag.endOffset === endTag.startOffset) edits.push([startTag.startOffset, endTag.endOffset, '{{ include(' + id + ', ' + vars + ', with_context = false) }}']);
      else {
        const lineStart = html.lastIndexOf('\n', startTag.startOffset - 1) + 1;
        const indent = html.slice(lineStart, startTag.startOffset).match(/^[ \t]*/)[0];
        const inlineStart = !/\s/.test(html[startTag.endOffset]);
        const inlineEnd = !/\s/.test(html[endTag.startOffset - 1]);
        const block = inlineStart ? '{% block content -%}\n' + indent + '    ' : '{% block content %}';
        const end = inlineEnd ? '\n' + indent + '  {%- endblock %}' : '  {% endblock %}';
        const context = args.length ? ' with ' + vars : '';
        edits.push([startTag.startOffset, startTag.endOffset, '{% embed ' + id + context + ' only %}\n' + indent + '  ' + block]);
        edits.push([endTag.startOffset, endTag.endOffset, end + '\n' + indent + '{% endembed %}']);
      }
    }
    for (const child of (node.content ?? node).childNodes ?? []) visit(child);
  }
  visit(parseFragment(html, { sourceCodeLocationInfo: true }));
  for (const [start, end, replacement] of edits.sort((a, b) => b[0] - a[0])) html = html.slice(0, start) + replacement + html.slice(end);
  return hasInstanceId ? "{% set instance_id = 'uisdk-" + name.replace('/', '-') + "'|clean_unique_id %}\n" + html.replaceAll(idMarker, '{{ instance_id }}') : html;
}

// Capture the published bundle's actual initial HTML, including its icons and template contents, before custom elements upgrade.
const server = createServer(async (req, res) => {
  if (req.url === '/') { res.setHeader('Content-Type', 'text/html'); res.end('<!doctype html><title>UI SDK fixtures</title>'); return; }
  if (!/^\/[\w/-]+\.js$/.test(req.url)) { res.writeHead(404).end(); return; }
  try { const js = await readFile(join(output, 'reference', req.url)); res.setHeader('Content-Type', 'text/javascript'); res.end(js); }
  catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await puppeteer.launch({ ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }), pipe: true });
  const variants = entries.flatMap(family => Object.entries(demos[family].variants)
    .map(([variant, demo]) => ({ family, variant, demo })));
  await each(variants, async ({ family, variant, demo }) => {
    const page = await browser.newPage();
    try {
      await page.goto('http://127.0.0.1:' + server.address().port);
      const html = await page.evaluate(async (file, marker) => {
        crypto.randomUUID = () => marker;
        const { mount } = await import('/' + file);
        const root = document.createElement('div');
        const captured = {};
        let result;
        Object.defineProperty(root, 'innerHTML', { set(value) { result = value; throw captured; } });
        root.replaceChildren = (...nodes) => { result = nodes.map(n => n.outerHTML).join(''); throw captured; };
        try { mount(root); } catch (error) { if (error !== captured) throw error; }
        if (!result) throw new Error('Demo did not set initial HTML');
        return result;
      }, demo.reference, idMarker);
      await save(join(theme, 'components', family, 'examples', variant + '.twig'), twigFor(html.trim(), demo.name) + '\n');
      demo.htmlHash = digest(html);
    } catch (error) { throw new Error(demo.name, { cause: error }); }
    finally { await page.close(); }
  });
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
await save(join(output, 'demos.json'), JSON.stringify(Object.fromEntries(entries.map(f => [f, demos[f]])), null, 2) + '\n');
await save(join(output, 'sdk-versions.json'), JSON.stringify(Object.fromEntries(['web', 'core'].map(name =>
  [name, fromBase(join(base, 'node_modules/@ui-sdk', name, 'package.json')).version])), null, 2) + '\n');
console.log(Object.values(demos).reduce((n, d) => n + Object.keys(d.variants).length, 0) + ' live demos across ' + entries.length + ' components, ' + files.size + ' reference modules, ' + cssFiles.size + ' official stylesheets');
