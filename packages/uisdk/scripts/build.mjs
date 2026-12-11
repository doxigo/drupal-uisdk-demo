import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const kitInfo = 'starterkits/uisdk_starterkit/uisdk_starterkit.info.yml';

function starterkitVersion(source) {
  if (existsSync(join(source, '.git'))) {
    return execFileSync('git', ['-C', source, 'rev-parse', '--verify', 'HEAD'], { encoding: 'utf8' }).trim();
  }
  for (const file of ['uisdk.info.yml', kitInfo]) {
    const path = join(source, file);
    if (!existsSync(path)) continue;
    const version = readFileSync(path, 'utf8').match(/^version:\s*['"]?([\w.+-]+)['"]?\s*$/m)?.[1];
    if (version && !/dev/i.test(version)) return version;
  }
  for (let dir = source; dir !== dirname(dir); dir = dirname(dir)) {
    const inventory = join(dir, 'vendor/composer/installed.json');
    if (!existsSync(inventory)) continue;
    const pkg = JSON.parse(readFileSync(inventory, 'utf8')).packages.find(p => p.name === 'drupal/uisdk');
    const revision = pkg?.source?.reference || pkg?.dist?.reference;
    if (revision && /^[0-9a-f]{7,64}$/i.test(revision)) return revision;
  }
  throw new Error('Cannot identify the base theme revision. Build from a Git checkout or a versioned release.');
}

const version = starterkitVersion(resolve(process.env.UISDK_SOURCE_DIR || '.'));
const kit = readFileSync('scripts/starterkit.info.yml.in', 'utf8');
writeFileSync(kitInfo, kit + `version: '${version}'\n`);

const sdk = 'node_modules/@ui-sdk/web';
cpSync(`${sdk}/browser`, 'dist', { recursive: true });
copyFileSync(`${sdk}/LICENSE`, 'dist/LICENSE');
copyFileSync(new URL(import.meta.resolve('@ui-sdk/core/layer.css')), 'dist/layer.css');
// Inline the SDK's layer(components) import so Drupal can attach and aggregate it.
const appearance = readFileSync(new URL(import.meta.resolve('@ui-sdk/core/web.css')), 'utf8');
writeFileSync('dist/appearance.components.css', `@layer components {\n${appearance}\n}\n`);
