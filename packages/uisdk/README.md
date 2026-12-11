# UI SDK Theme

A Drupal 11.5+ base theme for composing [UI SDK Web Components](https://ui-sdk.dev/docs/web-components) with Single Directory Components (SDC). The current mapping covers 55 documented component families and a shared overlay host. All 366 custom elements are available as Drupal components. For example, `<ui-dialog-trigger>` is `uisdk:dialog-trigger`.

Browse `components/` by SDK family. For example, `components/accordion/accordion.twig` renders the accordion and `components/accordion/accordion-item/` contains the item's Twig, schema, and CSS.

The companion UI SDK Lab keeps the upstream comparison examples under `uisdk_lab/components/<family>/examples/`. Install the demo project to browse them and see the Twig for each variant.

![The Drupal UI SDK Lab showing the two-month calendar variant and the upstream comparison control.](docs/component-lab.png)

## Install the theme

For a prepared release, extract `uisdk.zip` into `web/themes/contrib/`. The `uisdk/` directory includes the runtime assets. To run the gallery on a new site, extract the separate `uisdk-demo.zip`, run `composer install` in its project directory, then run `composer demo` and open the local address printed by Drupal.

## Build from a source checkout

From a Drupal 11.5 Composer project with a `web/` document root, clone the theme into `web/themes/contrib/uisdk` or install its Git branch through Composer. Run the following in the deployment build after each install or update:

```sh
cd web/themes/contrib/uisdk
npm ci --ignore-scripts
npm run build
```

Use Node.js 24. Deploy the built theme, including `dist/` and the generated `starterkits/uisdk_starterkit/uisdk_starterkit.info.yml`. The latter records the base theme's Git revision or packaged release. The lockfile records the SDK packages used for that build. The theme is GPL-2.0-or-later. The separately installed UI SDK browser files are Apache-2.0.

## Generate a subtheme

From the Composer project root, generate a child theme and install it on the site with Drupal's native CLI.

```sh
vendor/bin/dr generate-theme my_site --starterkit uisdk_starterkit --name "My site" --path themes/custom
vendor/bin/dr ex:install my_site
```

If you use Drush 13.8+, generate the same child theme from the project root:

```sh
vendor/bin/drush --include=web/themes/contrib/uisdk uisdk:create my_site --name="My site"
vendor/bin/drush theme:install my_site
```

To run `drush uisdk:create my_site` from the project root without repeating the include option, add this to `drush/drush.yml`:

```yaml
drush:
  include:
    - web/themes/contrib/uisdk
```

Generation preserves the starterkit revision and refuses to overwrite an existing theme.

Select **Set as default** for the child theme under **Appearance**. To preview which themes Drupal will install, add `--dry-run` to `ex:install`.

The generated theme inherits the base components. To override one SDC, copy its own files into a matching directory in the subtheme and add, for example, `replaces: 'uisdk:accordion-item'` to its component YAML. Copy a nested part only when you want to override that part too. Keep its props and slots compatible. Rebuild Drupal's cache after adding or replacing a component.

The optional CLI copies the selected part and writes its replacement key. From your child theme or the Drupal project root, launch the searchable picker with npm:

```sh
npx drupal-uisdk-cli
```

For regular use, install the CLI once with `npm install -g drupal-uisdk-cli`. Then run `uisdk` to browse or `uisdk add accordion-item` to copy a specific part. [CLI guide](cli/README.md)

## Style the subtheme

The generated subtheme uses the SDK's default appearance. Add plain CSS to `css/site.css`. Once the base theme's assets are built, the generated subtheme works without an npm install.

### Optional Tailwind build

To use Tailwind CSS 4 in a generated subtheme, run the following commands in its directory.

```sh
cd web/themes/custom/my_site
npm ci
npm run build
```

Uncomment `css/tailwind.css` in the `site` library of `my_site.libraries.yml` and rebuild Drupal caches. Use `npm run watch` while editing. Put utilities on the element that receives the SDK state. For a toggle, that is the button inside the Twig slot. [UI SDK styling guide](https://ui-sdk.dev/docs/web-components/styling-and-animation)

```twig
{% embed 'uisdk:toggle' only %}
  {% block content %}
    <button type="button" class="rounded-lg px-3 data-pressed:bg-slate-900 data-pressed:text-white">
      {{ 'Pin'|t }}
    </button>
  {% endblock %}
{% endembed %}
```

To style every pressed toggle in the subtheme, target its slot in `src/site.css`.

```css
@layer components {
  [data-slot="toggle"][data-pressed] {
    @apply bg-slate-900 text-white;
  }
}
```

Tailwind scans the subtheme's Twig templates, component Twig and JavaScript, `js/`, `*.theme` and PHP in `src/`. Add an `@source` to `src/site.css` for classes in a custom module or other external templates. Keep class names complete, including in PHP render arrays. For classes stored only in Drupal configuration, list the values explicitly, for example `@source inline("bg-red-600 bg-green-600");`. Deploy the compiled `css/tailwind.css` with the subtheme when enabled. Node and npm are build tools. [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)

### What Drupal loads

| Asset | When it loads |
| --- | --- |
| Subtheme `css/site.css` | On every page using the subtheme. Edit this plain CSS file directly. |
| Subtheme `css/tailwind.css` | Only when enabled in the site library. Contains the utilities detected at build time and any rules authored in the Tailwind entry point. |
| UI SDK structural CSS and default appearance | Once when the first SDK family is attached. The SDK publishes one shared appearance stylesheet. Drupal can aggregate both stylesheets. |
| SDK JavaScript | Each rendered SDC attaches its family's local ES module. Repeated parts share the entry. Native imports load the SDK chunks they need. The entries bypass Drupal's JS aggregation to preserve their relative imports. |
| An SDC's own `<component>.css` | Drupal attaches it when that SDC renders. To add a stylesheet to an entire inherited family, extend its library, such as `uisdk/accordion`, with `libraries-extend` in the subtheme. |

Utilities used in Twig share the site's compiled CSS. A stylesheet attached directly to an SDC must already be browser-ready CSS. Put Tailwind directives such as `@apply` in a compiled entry point. For AJAX insertions, return Drupal render arrays or Twig-rendered SDCs so Drupal can send the attached libraries with the fragment.

The starterkit declares the `ui-sdk, theme, base, components, utilities` layer order and puts the upstream appearance in `components`. Tailwind utilities can override it. Tailwind Preflight is omitted to preserve Drupal's existing form and content styles. A site that wants the reset can import `"tailwindcss/preflight.css" layer(base)` alongside the imports in `src/site.css`. To supply a completely custom appearance, remove the subtheme's `libraries-extend` entry for `uisdk/layer`. The SDK still supplies its structural CSS. [UI SDK installation guide](https://ui-sdk.dev/docs/web-components/installation#add-your-styles)

To add Tailwind to an older plain-CSS subtheme, copy the starterkit's npm manifest, lockfile and `src/site.css`, or merge them into the site's existing build. Keep site rules in `css/site.css`, enable the compiled utility stylesheet in the site library, and use the starterkit's layer order and conditional appearance library. If your subtheme previously compiled Tailwind into `css/site.css`, update the build output and library path together so the page includes the compiled utilities once.

## Use a component

Pass published HTML attributes in the `options` prop using the SDK's names. Pass IDs, classes and ARIA attributes through Drupal's `attributes`. The `content` slot accepts text, Drupal render arrays and nested SDCs. For parts that wrap a native control, place the control inside the slot as in the upstream example.

```twig
{% embed 'uisdk:button' with { options: { disabled: false } } only %}
  {% block content %}<button type="submit">{{ 'Save'|t }}</button>{% endblock %}
{% endembed %}
```

The same components work with Drupal render arrays. For example, a tab panel can render a field with its cache metadata intact.

```php
$panel = [
  '#type' => 'component',
  '#component' => 'uisdk:tabs-panel',
  '#props' => ['options' => ['value' => 'details']],
  '#slots' => ['content' => $build['field_details']],
];
```

Use this panel inside `uisdk:tabs` with a matching `uisdk:tabs-tab`. Browser events, element properties and controllers use the upstream JavaScript API. Assign property-only data such as waterfall records in site JavaScript. Browser helpers are available as ES modules in `dist/web/`, including `core.js`. [UI SDK Web Components](https://ui-sdk.dev/docs/web-components)

## Render an accordion

In a site Twig template, pass fields or other render arrays directly into the panel. Give each item a unique value within its accordion. Use a heading level appropriate to the page.

```twig
{% embed 'uisdk:accordion' with { open_item: 'shipping', shipping: content.field_shipping, returns: content.field_returns } only %}
  {% block items %}
    {{ include('uisdk:accordion-item', {
      value: 'shipping', heading: 'Shipping'|t, heading_tag: 'h2', content: shipping,
    }, with_context = false) }}
    {{ include('uisdk:accordion-item', {
      value: 'returns', heading: 'Returns'|t, heading_tag: 'h2', content: returns,
    }, with_context = false) }}
  {% endblock %}
{% endembed %}
```

By default, opening one panel closes the other. Pass `multiple: true` to allow several open panels. Without JavaScript, all headings and panel contents remain readable.

## Maintain the SDK mapping

Both SDK dependencies follow the npm `latest` release channel, including a beta when upstream designates it as latest. Run `npm run update:sdk` to update the lockfile, regenerate component definitions and rebuild browser assets together. Rebuild Drupal's cache after updating an existing site. Commit the reviewed lockfile and generated mappings. The companion demo release builder also checks this channel when packaging; its `--locked` option reproduces an existing snapshot.

GitLab CI builds the theme, checks that the generated SDCs match Git, and runs the kernel and browser tests. The browser test generates a site theme, enables it, and clicks an inherited toggle. To run these tests locally, install the matching `drupal/core-dev` and configure Drupal's test database, site URL and WebDriver. If you supply Chrome capabilities in `MINK_DRIVER_ARGS_WEBDRIVER`, set `goog:chromeOptions.w3c` to `true`. Run the same deprecation check as CI from the project root:

```sh
vendor/bin/phpunit -c web/core/phpunit.xml.dist --fail-on-deprecation --display-deprecations web/themes/contrib/uisdk/tests
```
