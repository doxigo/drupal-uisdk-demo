import {
  closeSync,
  existsSync,
  globSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { parse } from 'yaml';

function drupalRoot(cwd) {
  for (let dir = cwd; ; dir = dirname(dir)) {
    if (existsSync(join(dir, 'core/lib/Drupal.php'))) return dir;
    const manifest = join(dir, 'composer.json');
    if (existsSync(manifest)) {
      const project = JSON.parse(readFileSync(manifest, 'utf8'));
      const web = resolve(
        dir,
        project.extra?.['drupal-scaffold']?.locations?.['web-root'] ?? 'web',
      );
      if (existsSync(join(web, 'core/lib/Drupal.php'))) return web;
    }
    if (dir === dirname(dir)) break;
  }
  throw new Error('Run uisdk from your Drupal project or UI SDK child theme.');
}

export function discoverThemes(cwd) {
  const root = drupalRoot(cwd);
  const themes = new Map();
  const visited = new Set();

  function scan(dir) {
    const path = realpathSync(dir);
    if (visited.has(path)) return;
    visited.add(path);
    const entries = readdirSync(path, { withFileTypes: true });
    const info = entries.find((entry) => entry.name.endsWith('.info.yml'));
    if (info) {
      const data = parse(readFileSync(join(path, info.name), 'utf8'));
      if (data?.type === 'theme') {
        const id = basename(info.name, '.info.yml');
        if (themes.has(id))
          throw new Error(`Multiple themes use the machine name "${id}".`);
        themes.set(id, { id, path, parent: data['base theme'] });
      }
      return;
    }
    entries.forEach((entry) => {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') return;
      const child = join(path, entry.name);
      if (
        entry.isDirectory() ||
        (entry.isSymbolicLink() &&
          statSync(child, { throwIfNoEntry: false })?.isDirectory())
      )
        scan(child);
    });
  }

  scan(join(root, 'themes'));
  const [top, site] = relative(root, cwd).split(sep);
  const siteThemes = join(
    root,
    'sites',
    top === 'sites' && site ? site : 'default',
    'themes',
  );
  if (existsSync(siteThemes)) scan(siteThemes);
  const base = themes.get('uisdk');
  if (!base)
    throw new Error(
      'Install the uisdk base theme under the Drupal themes directory first.',
    );
  function inheritsSdk(theme) {
    const seen = new Set();
    while (theme && !seen.has(theme.id)) {
      if (theme.parent === 'uisdk') return true;
      seen.add(theme.id);
      theme = themes.get(theme.parent);
    }
    return false;
  }
  const children = [...themes.values()].filter(inheritsSdk);
  const here = [...themes.values()].find(
    (theme) => cwd === theme.path || cwd.startsWith(theme.path + sep),
  );
  return { root, base, children, here };
}

export function components(base) {
  const root = join(base.path, 'components');
  return globSync('**/*.component.yml', { cwd: root })
    .map((file) => {
      const id = basename(file, '.component.yml');
      const folder = dirname(file);
      return {
        id,
        folder,
        family: folder.split(sep)[0],
        source: join(root, folder),
      };
    })
    .sort(
      (a, b) => a.family.localeCompare(b.family) || a.id.localeCompare(b.id),
    );
}

export function addComponent(component, theme, dryRun) {
  const { id, folder, source } = component;
  const schema = `${id}.component.yml`;
  const files = readdirSync(source, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() && !entry.name.startsWith('.') && entry.name !== schema,
    )
    .map((entry) => entry.name)
    .sort();
  if (!files.includes(`${id}.twig`))
    throw new Error(`Missing template for uisdk:${id}.`);
  files.push(schema); // Drupal can discover the override once its other files are in place.

  const root = join(theme.path, 'components');
  const dest = join(root, folder);
  for (let dir = dest; dir !== theme.path; dir = dirname(dir)) {
    const existing = lstatSync(dir, { throwIfNoEntry: false });
    if (existing && !existing.isDirectory())
      throw new Error(`Expected a directory at ${dir}.`);
  }
  const existing =
    existsSync(root) &&
    globSync('**/*.component.yml', { cwd: root }).find(
      (file) =>
        basename(file) === schema ||
        parse(readFileSync(join(root, file), 'utf8'))?.replaces ===
          `uisdk:${id}`,
    );
  if (existing)
    throw new Error(
      `Already present: ${join('components', existing)}. Edit the existing component.`,
    );
  files.forEach((name) => {
    if (lstatSync(join(dest, name), { throwIfNoEntry: false })) {
      throw new Error(
        `File already exists: ${join(dest, name)}. Your files were preserved.`,
      );
    }
  });
  if (!dryRun) {
    mkdirSync(dest, { recursive: true });
    const created = [];
    try {
      files.forEach((name) => {
        const file = join(dest, name);
        const original = readFileSync(join(source, name));
        const contents =
          name === schema
            ? `${original.toString().trimEnd()}\nreplaces: 'uisdk:${id}'\n`
            : original;
        const fd = openSync(file, 'wx');
        created.push(file);
        try {
          writeFileSync(fd, contents);
        } finally {
          closeSync(fd);
        }
      });
    } catch (error) {
      created.reverse().forEach((file) => unlinkSync(file));
      throw error;
    }
  }
  return files.map((name) => relative(theme.path, join(dest, name)));
}
