# UI SDK Starterkit

This site theme inherits UI SDK components from the `uisdk` base theme. Enable it under **Appearance** and set it as the default theme.

## Override a component

Run `npx drupal-uisdk-cli` in this theme to browse and copy components. For regular use, install it once with `npm install -g drupal-uisdk-cli`, then run `uisdk` for the picker or `uisdk add button` for an editable button override. Add `--dry-run` to preview the files.

To do the same by hand, copy the base theme's `components/button/button.component.yml` and `button.twig` into `components/button/` in this theme. Add this top-level key to the copied YAML:

```yaml
replaces: 'uisdk:button'
```

Edit the copied Twig or add `button.css` beside it. Keep the original props and slots compatible, then rebuild Drupal caches. Calls to `uisdk:button` will use the replacement when this theme is active.

## Style the site

Edit `css/site.css` for plain CSS. For optional Tailwind utilities, run `npm ci` and `npm run build` here, enable `css/tailwind.css` in `uisdk_starterkit.libraries.yml`, then rebuild Drupal caches. Run `npm run watch` while editing. Deploy the compiled CSS with the theme.

For ordinary CSS custom properties, define them in `css/site.css`. Drupal 11.5 also has an experimental Design Tokens API. If your site uses it, declare site-specific tokens in `uisdk_starterkit.tokens.yml`. Drupal discovers those definitions as plugins. An integration can use a design token config entity to generate CSS for a selector and attach that CSS to a page. [Design Tokens API](https://www.drupal.org/node/3622344)

## Track the starterkit

Drupal records the base theme's source revision or packaged release in the `generator` field of this theme's `.info.yml`. To review starterkit changes after a base update, compare that revision with the new one in the base theme repository:

```sh
git diff OLD_REVISION NEW_REVISION -- starterkits/ scripts/starterkit.info.yml.in
```

Apply the changes you want to this generated theme.
