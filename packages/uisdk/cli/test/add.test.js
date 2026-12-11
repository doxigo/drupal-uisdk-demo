import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const base = fileURLToPath(new URL('../..', import.meta.url));
const cli = join(base, 'cli/uisdk.js');

function site(t) {
  const root = mkdtempSync(join(tmpdir(), 'uisdk-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const themes = join(root, 'public/themes');
  mkdirSync(join(root, 'public/core/lib'), { recursive: true });
  writeFileSync(join(root, 'public/core/lib/Drupal.php'), '');
  writeFileSync(
    join(root, 'composer.json'),
    JSON.stringify({
      extra: { 'drupal-scaffold': { locations: { 'web-root': 'public/' } } },
    }),
  );
  mkdirSync(themes);
  symlinkSync(base, join(themes, 'uisdk'), 'dir');
  function theme(id, parent = 'uisdk') {
    const dir = join(themes, id);
    mkdirSync(dir);
    writeFileSync(
      join(dir, `${id}.info.yml`),
      `type: theme\n'base theme': ${parent}\n`,
    );
    return dir;
  }
  return { root, theme, child: theme('child') };
}

function run(cwd, ...args) {
  return spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
}

test('copy a nested part then its family, preserving the original contract and child edits', (t) => {
  const { root, child } = site(t);
  const component = 'components/accordion/accordion-item/accordion-item';
  const preview = run(root, 'add', 'accordion-item', '--dry-run');
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /accordion-item\.css/);
  assert.equal(existsSync(join(child, 'components')), false);
  const add = run(root, 'add', 'accordion-item');
  assert.equal(add.status, 0, add.stderr);
  const metadata = (path) =>
    parse(readFileSync(`${path}.component.yml`, 'utf8'));
  assert.deepEqual(metadata(join(child, component)), {
    ...metadata(join(base, component)),
    replaces: 'uisdk:accordion-item',
  });
  assert.deepEqual(
    readFileSync(join(child, `${component}.css`)),
    readFileSync(join(base, `${component}.css`)),
  );
  writeFileSync(join(child, `${component}.twig`), 'local edit');
  assert.equal(run(child, 'add', 'accordion-item').status, 1);
  assert.equal(run(child, 'add', 'accordion').status, 0);
  assert.equal(
    readFileSync(join(child, `${component}.twig`), 'utf8'),
    'local edit',
  );
  assert.equal(
    existsSync(join(child, 'components/accordion/accordion-panel')),
    false,
  );
});

test('choose the current descendant or an explicit theme, never guess between two', (t) => {
  const { root, child, theme } = site(t);
  const sub = theme('grandchild', 'child');
  const unrelated = theme('other', 'false');
  mkdirSync(join(sub, 'css'));
  assert.match(run(root, 'add', 'button').stderr, /Several child themes/);
  assert.equal(run(join(sub, 'css'), 'add', 'button').status, 0);
  assert.equal(run(unrelated, 'add', 'button').status, 1);
  assert.equal(existsSync(join(child, 'components')), false);
  assert.equal(run(root, 'add', 'button', '--theme', 'child').status, 0);
  assert.match(run(child).stderr, /Specify a component/);
});

test('reject unknown parts, conflicting files, existing replacements and linked destinations', (t) => {
  const { root, child } = site(t);
  const directory = join(child, 'components/button');
  assert.equal(run(child, 'add', '../button').status, 1);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'button.twig'), 'mine');
  assert.equal(run(child, 'add', 'button').status, 1);
  assert.equal(readFileSync(join(directory, 'button.twig'), 'utf8'), 'mine');
  assert.equal(existsSync(join(directory, 'button.component.yml')), false);
  writeFileSync(
    join(directory, 'custom.component.yml'),
    "replaces: 'uisdk:checkbox'\n",
  );
  assert.match(run(child, 'add', 'checkbox').stderr, /custom\.component\.yml/);
  symlinkSync(root, join(child, 'components/toggle'), 'dir');
  assert.equal(run(child, 'add', 'toggle').status, 1);
  assert.equal(existsSync(join(root, 'toggle.twig')), false);
});
