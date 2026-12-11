# UI SDK CLI

Use the components from your site's installed Drupal UI SDK base theme. Choose a part to copy into your child theme, then edit its Twig and CSS. Node is only needed on the developer's machine.

## Run the CLI

From your UI SDK child theme or Drupal project root, open the component picker with npm. Use Node 24.15 or later in the 24.x series, or Node 26 LTS.

```sh
npx drupal-uisdk-cli
```

You can also name a component directly, for example `npx drupal-uisdk-cli add button`.

For regular use, install the CLI once and launch it by its short name.

```sh
npm install -g drupal-uisdk-cli
uisdk
```

## Customize a component

In the generated child theme or at the Composer project root, run:

```sh
uisdk add accordion-item --dry-run
uisdk add accordion-item
```

Type a family or part name in the picker, use the arrow keys to select, and press Enter to copy. Ctrl+C cancels. From the project root, the CLI asks which child theme to use if it finds several. Use `--theme my_site` for scripts. For a multisite theme, run the command from that site's directory.

The command prints the files it creates under `components/`. It copies the chosen SDC's own files, adds `replaces` to the schema, and preserves the base family's library dependency. Other parts stay inherited. Running the command again preserves your edits. Rebuild Drupal caches from the project root with `vendor/bin/dr cr`, then use the original ID, such as `uisdk:accordion-item`, in Twig.
