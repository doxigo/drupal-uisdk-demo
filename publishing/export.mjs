import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { parse, parseFragment, serialize } from 'parse5';

const [origin, webRoot, destination, basePath] = process.argv.slice(2);
if (!origin || !webRoot || !destination || !/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(basePath ?? '')) {
  throw new Error('Usage: node publishing/export.mjs <anonymous Drupal URL> <web root> <new output directory> </site-path/>');
}
const output = resolve(destination);
await mkdir(output, { recursive: true });
if ((await readdir(output)).length) throw new Error('Choose an empty export directory.');
const lab = join(webRoot, 'themes/contrib/uisdk_lab');
const readJSON = async path => JSON.parse(await readFile(path, 'utf8'));
const catalog = await readJSON(join(lab, 'catalog.json'));
const published = await readJSON(join(lab, 'assets/demos.json'));
const variants = new Map(Object.keys(catalog).map(family => [
  family, Object.keys(published[family]?.variants ?? { local: null }),
]));
const sinkFiles = await readdir(join(lab, 'components/sink/examples'));
variants.set('sink', sinkFiles.filter(file => file.endsWith('.twig')).sort().map(file => file.slice(0, -5)));

function route(family, variant, upstream) {
  if (!variants.get(family)?.includes(variant)) throw new Error('Unknown example: ' + family + '/' + variant);
  return family + '/' + variant + '/' + (upstream && family !== 'overlays' ? 'upstream/' : '');
}
const publicFiles = new Set();
const assetExtensions = new Set(['.js', '.css', '.ico', '.svg', '.png', '.jpg', '.webp', '.gif', '.woff2']);
function trackAsset(path) {
  if (!assetExtensions.has(extname(path)) || !/^\/(?:themes\/contrib\/uisdk(?:_lab)?\/|core\/)/.test(path) || path.includes('..')) {
    throw new Error('Unexpected public asset: ' + path + '. Disable aggregation on the export site.');
  }
  publicFiles.add(path);
}
async function collectAssets(dir) {
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.isDirectory()) await collectAssets(path);
    else if (file.isFile() && assetExtensions.has(extname(path))) trackAsset('/' + relative(webRoot, path));
  }
}
await collectAssets(join(webRoot, 'themes/contrib/uisdk/dist'));
await collectAssets(join(lab, 'assets'));
const get = (node, key) => node?.attrs?.find(attr => attr.name === key)?.value;
function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}
async function render(family, variant, upstream) {
  const page = route(family, variant, upstream);
  const url = new URL(origin);
  url.search = new URLSearchParams({ component: family, variant, view: upstream ? 'upstream' : 'drupal' });
  const response = await fetch(url);
  if (!response.ok) throw new Error(url + ': ' + response.status);
  const doc = parse(await response.text());
  let main, form;
  for (const node of walk(doc)) {
    if (node.tagName === 'main') main = node;
    if (node.tagName === 'form' && get(node, 'class') === 'lab-variant') form = node;
    if (node.tagName === 'script' && get(node, 'data-drupal-selector') === 'drupal-settings-json') {
      const settings = JSON.parse(node.childNodes[0].value);
      if (String(settings.user?.uid) !== '0') throw new Error('Export requires an anonymous Drupal response');
      settings.path.baseUrl = basePath;
      node.childNodes[0].value = JSON.stringify(settings).replaceAll('<', '\\u003c');
    }
    for (const attr of node.attrs ?? []) {
      if (attr.name === 'href' && attr.value.startsWith('?component=')) {
        const link = new URL(attr.value, url);
        const target = link.searchParams.get('component');
        const example = link.searchParams.get('variant') || variants.get(target)?.[0];
        attr.value = basePath + route(target, example, link.searchParams.get('view') === 'upstream') + link.hash;
      } else if (['href', 'src', 'data-demo-script', 'data-sdk-base'].includes(attr.name) && /^\/(?:core|themes|sites)\//.test(attr.value)) {
        const path = new URL(attr.value, url).pathname;
        if (attr.name !== 'data-sdk-base') trackAsset(path);
        attr.value = basePath + path.slice(1);
      }
    }
  }
  if (get(main, 'data-family') !== family || (get(main, 'data-variant-id') || 'local') !== variant || get(main, 'data-view') !== (upstream ? 'upstream' : 'drupal')) {
    throw new Error('Drupal rendered a different example for ' + url);
  }
  if (form) {
    const fallback = [];
    for (const option of walk(form)) {
      if (option.tagName !== 'option') continue;
      const link = basePath + route(family, get(option, 'value'), upstream) + '#lab-preview';
      option.attrs.push({ name: 'data-page', value: link });
      fallback.push('<li><a href="' + link + '">' + serialize(option) + '</a></li>');
    }
    const index = form.parentNode.childNodes.indexOf(form);
    const alt = parseFragment('<noscript><style>.lab-variant{display:none}</style><details><summary>Choose an example</summary><ul>' + fallback.join('') + '</ul></details></noscript>');
    form.parentNode.childNodes.splice(index + 1, 0, ...alt.childNodes);
    const head = [...walk(doc)].find(node => node.tagName === 'head');
    head.childNodes.push(...parseFragment('<script defer src="' + basePath + 'variants.js"></script>').childNodes);
  }
  await mkdir(join(output, page), { recursive: true });
  await writeFile(join(output, page, 'index.html'), serialize(doc));
}
let count = 0;
for (const [family, examples] of variants) {
  for (const example of examples) {
    await render(family, example, false);
    count++;
    if (family !== 'overlays') {
      await render(family, example, true);
      count++;
    }
  }
  console.log('Rendered', family, '(' + count + ' pages)');
}
for (const path of publicFiles) {
  const target = join(output, path);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(join(webRoot, path), target);
}
const notices = ['assets/sink-reference.js.LEGAL.txt', ...(await readdir(join(lab, 'licenses'))).map(name => 'licenses/' + name)];
for (const name of notices) {
  const target = join(output, relative(webRoot, lab), name);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(join(lab, name), target);
}
await copyFile(join(output, route('sink', 'forms-alerts', false), 'index.html'), join(output, 'index.html'));
await copyFile(new URL('./variants.js', import.meta.url), join(output, 'variants.js'));
await writeFile(join(output, '.nojekyll'), '');
console.log('Exported', count, 'previews and', publicFiles.size, 'assets.');
