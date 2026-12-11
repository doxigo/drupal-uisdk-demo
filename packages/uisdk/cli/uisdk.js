#!/usr/bin/env node
/* eslint no-console: "off", import/extensions: ["error", "ignorePackages", { js: "always" }] */
import { readFileSync, realpathSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';
import { addComponent, components, discoverThemes } from './components.js';

const help = `Customize UI SDK components in your Drupal child theme.

  uisdk                             Search components by family or name
  uisdk add accordion-item          Copy one editable component
  uisdk add button --dry-run        Preview the files to be created
  uisdk add button --theme my_site  Choose a child theme by machine name

Run from the child theme or the Drupal project root.`;

async function pick(message, choices, hint) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error(hint);
  const { default: search } = await import('@inquirer/search');
  return search({
    message,
    source(input = '') {
      const words = input.toLowerCase().trim().split(/\s+/);
      return choices.filter((choice) =>
        words.every((word) => choice.name.toLowerCase().includes(word)),
      );
    },
  });
}

async function main() {
  const {
    values,
    positionals: [command, name, ...rest],
  } = parseArgs({
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
      'dry-run': { type: 'boolean' },
      theme: { type: 'string' },
    },
    allowPositionals: true,
  });
  if (values.help) return console.log(help);
  if (values.version) {
    const { version } = JSON.parse(
      readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
    );
    return console.log(version);
  }
  if ((command !== undefined && command !== 'add') || rest.length)
    throw new Error(help);
  const { root, base, children, here } = discoverThemes(
    realpathSync(process.cwd()),
  );
  if (!children.length)
    throw new Error(
      'Generate a UI SDK child theme with the uisdk_starterkit starterkit first.',
    );
  let theme;
  if (values.theme !== undefined) {
    theme = children.find((child) => child.id === values.theme);
    if (!theme)
      throw new Error(
        `Unknown child theme "${values.theme}". Available: ${children.map((child) => child.id).join(', ')}.`,
      );
  } else if (here) {
    if (!children.includes(here))
      throw new Error('Run from a UI SDK child theme or specify --theme NAME.');
    theme = here;
  } else {
    theme =
      children.length === 1
        ? children[0]
        : await pick(
            'Choose a child theme',
            children.map((child) => ({
              name: child.id,
              value: child,
              description: relative(root, child.path),
            })),
            `Several child themes found. Specify --theme NAME: ${children
              .map((child) => child.id)
              .join(', ')}`,
          );
  }
  const catalog = components(base);
  if (!catalog.length)
    throw new Error('The installed base theme contains no components.');
  const component =
    name === undefined
      ? await pick(
          `Add to ${theme.id} (type to search)`,
          catalog.map((item) => ({
            name:
              item.id === item.family ? item.id : `${item.family} / ${item.id}`,
            value: item,
            description: `components/${item.folder}`,
          })),
          'Specify a component, for example: uisdk add button.',
        )
      : catalog.find((item) => item.id === name);
  if (!component)
    throw new Error(
      `Unknown component "${name}". Run uisdk to browse the installed components.`,
    );
  const files = addComponent(component, theme, values['dry-run']);
  console.log(
    `${values['dry-run'] ? 'Would add' : 'Added'} uisdk:${component.id} in ${relative(root, theme.path)}`,
  );
  files.forEach((file) => console.log(`  ${file}`));
  if (!values['dry-run'])
    console.log('Rebuild Drupal caches: vendor/bin/dr cr');
}

main().catch((error) => {
  if (error.name === 'ExitPromptError') {
    process.exitCode = 130;
    return;
  }
  console.error(error.message);
  process.exitCode = 1;
});
