# UI SDK Lab

This Drupal child theme compares every live example from the UI SDK Web Components documentation pages. The additional Overlays page demonstrates the SDK's overlay host locally.

The Drupal preview and highlighted source use the same file from the lab theme at `components/<family>/examples/<variant>.twig`. For example, Accordion's Multiple variant uses `components/accordion/examples/multiple.twig`. The local overlay example lives at `components/overlays/examples/local.twig`.

## Sink examples

Choose **Sink examples** in the sidebar to compare three interfaces from the [UI SDK Sink](https://ui-sdk.dev/sink). Both renderers run locally. **Drupal SDC** uses the actual Twig file shown under the preview. **Upstream** mounts the original React example, and the link above the preview opens the same tile on the live Sink.

| Example | What to try | Twig |
| --- | --- | --- |
| [Trip alerts](https://ui-sdk.dev/sink#forms-alerts) | Toggle a group, change quiet hours and save the preferences. Saving is simulated. | [forms-alerts.twig](components/sink/examples/forms-alerts.twig) |
| [Cabin selection](https://ui-sdk.dev/sink#forms-cabin) | Click a fare or use the arrow keys to select a cabin. | [forms-cabin.twig](components/sink/examples/forms-cabin.twig) |
| [Hotel request note](https://ui-sdk.dev/sink#forms-requests) | Type a note or add a suggested request and watch the character count. | [forms-requests.twig](components/sink/examples/forms-requests.twig) |

To reuse an example in a child theme, copy its Twig, the [shared stylesheet](components/sink/sink.css) and the [icon macro](components/sink/icons.twig). Copy the corresponding library definition from [uisdk_lab.libraries.yml](uisdk_lab.libraries.yml), update its paths, the font URL and the Twig theme namespace. Trip alerts and the hotel note also use a small Drupal behavior, shown beneath the Twig. Cabin selection gets its keyboard and pointer behavior from the Radio SDCs.

The React references and CSS are excerpts from the [upstream Sink snapshot](https://github.com/vercel-labs/ui/tree/7213cd402c7b42982bacd6d87ee654f97788a92f/apps/docs/app/sink). To refresh one, compare its entry in `tiles/forms.tsx` with [reference.tsx](components/sink/reference.tsx), update its Twig and styles, then run `npm run build:sink`. The reference bundle loads only in the Sink's Upstream view. These examples use [Phosphor icons](licenses/Phosphor.txt), [Geist Serif](licenses/Geist-Serif.txt) and [React](licenses/React.txt).

## Run the standalone demo

Extract `uisdk-demo.zip`, open the `uisdk-demo` directory and run `composer install` followed by `composer demo`. Drupal installs the included recipe into a fresh SQLite site and starts its local web server. The two theme packages and all browser assets are included. See [the demo README](demo/README.md) for requirements and restart instructions.

## Build and verify a release

With Python 3.9+, Node.js 24 and npm, run the following from the lab checkout. Replace the first path with the base theme checkout. The build stages both projects in a temporary directory, resolves the latest UI SDK packages and regenerates the lab from the published docs when the SDK version changes. Refreshing the docs also requires PHP and Chrome.

```sh
python3 scripts/package.py /path/to/uisdk build --verify
```

The verified build replaces the output ZIPs after the tests pass. Run `sh scripts/check-release.sh build/uisdk-demo.zip` to check a previously built archive independently. The check requires Composer, PHP with SQLite, Chrome, and unzip. It installs the two packages from the ZIP into a new Drupal site, runs the recipe, and tests both renderers in Chrome. `CHROME_BIN` selects a nonstandard Chrome executable. Publish the two ZIPs together after the check passes. To reproduce a recorded SDK build, add `--locked` to the packaging command. The project lockfile in `demo/` records Drupal and its PHP dependencies.

## Use the gallery on an existing development site

Build the UI SDK base theme's assets, then run `npm ci` and `npm run build` in the lab directory. From the Drupal project root, install the lab theme with core's CLI, then select **Set as default** under **Appearance**.

```sh
vendor/bin/dr ex:install uisdk_lab
```

If you use Drush, you can install the theme and set it as default from the command line.

```sh
vendor/bin/drush theme:enable uisdk_lab
vendor/bin/drush config:set system.theme default uisdk_lab -y
vendor/bin/drush cache:rebuild
```

Open the site's front page and select a component and variant. With JavaScript disabled, press **Show** to submit the selection. Both previews use the styles from that family's documentation page. **Drupal SDC** renders the Twig example and loads the SDK JavaScript for the families it uses. **Upstream** runs the published example module from the local snapshot. Switching renderers keeps the variant, file path and highlighted Twig source. The documentation link opens the example on the live website.

## Style the Drupal preview

The Drupal preview declares its CSS layer order in `css/site.css`. The two views share the gallery layout and preview reset.

To opt into Tailwind, add your utilities in Twig or your rules in `src/site.css`, run `npm run build:css`, uncomment `css/tailwind.css` in the lab's `site` library and rebuild Drupal caches. Use `npm run watch` during development. Deploy `css/tailwind.css` when enabled. The regular lab build works independently of this optional step.

The Drupal preview wraps the published styles in `lab-examples` so optional Tailwind utilities can override them. The Upstream view loads the original stylesheets directly. The local overlay example uses the packaged SDK appearance. Run `npm run build` for the deployable CSS and highlighter.

## Refresh the snapshot

From this directory, with Node.js 24, PHP, Chrome, and the base theme's npm dependencies installed:

```sh
npm ci
npm run sync:demos
```

Sync regenerates the documented variants in the lab theme's `components/<family>/examples/` folders. The local overlay example is maintained by hand.

Set `UISDK_THEME` to an absolute base theme path when working with separate checkouts. Sibling theme directories and the standard Drupal installation paths are discovered automatically.

The sync reads the published pages and hashed assets from ui-sdk.dev, renders their initial HTML in Chrome, and translates the custom elements to Drupal SDC includes and embeds. It preserves the website's content, icons, attributes, and JavaScript setup. The snapshot records the example ID, assets and source hashes in `assets/demos.json`. Rebuild Drupal caches after syncing. Set `CHROME_BIN` for a nonstandard Chrome installation. For a repeatable build, set `DEMO_CACHE` to a directory containing the previously downloaded pages and assets. Use an empty directory to fetch a new snapshot.

## Browser tests

With the lab running as the default theme:

```sh
LAB_URL=http://127.0.0.1:41768/ npm test
```

The suite opens every documented variant in both renderers. It compares the initial HTML, preview layout and computed styles of visible component parts. It also checks highlighted Twig source, element registration and interactions in each family's opening example. Opening Twig source loads the local [Prism](licenses/Prism.txt) highlighter for Twig and HTML. Rebuild it with `npm run build:highlight` after editing the grammar imports.

Example code and styles come from the [UI SDK project](https://github.com/vercel-labs/ui) under [Apache 2.0](licenses/UI-SDK.txt). Icons use the [Lucide license](licenses/Lucide.txt). The bundled [Geist](licenses/Geist.txt) and [Geist Mono](licenses/Geist-Mono.txt) fonts use the SIL Open Font License.
