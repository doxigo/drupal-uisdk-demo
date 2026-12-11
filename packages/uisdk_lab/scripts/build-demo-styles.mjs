import { readFile, writeFile } from 'node:fs/promises';

const assets = new URL('../assets/', import.meta.url);
const demos = JSON.parse(await readFile(new URL('demos.json', assets), 'utf8'));
const files = new Set(Object.values(demos).flatMap(demo => demo.css));
for (const file of files) {
  const css = await readFile(new URL('styles/' + file, assets), 'utf8');
  await writeFile(new URL('styles/fixture-' + file, assets), `@layer lab-examples {\n${css}\n}\n`);
}
