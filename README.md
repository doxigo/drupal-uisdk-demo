# UI SDK for Drupal demo

Extract the entire demo ZIP into a new directory. You need Composer 2 and a PHP CLI compatible with the included Drupal release, including PDO SQLite and Drupal's standard PHP extensions. From the directory containing this README, run:

```sh
composer install
composer demo
```

Open the loopback address printed by Drupal (normally http://127.0.0.1:8888). The first run creates a local SQLite site. Press Ctrl-C to stop the server. Run `composer demo` again to reopen the same site.

Choose a component and variant, switch between Drupal SDC and Upstream, and expand Twig source. Choose **Sink examples** to compare trip alerts, cabin selection and a hotel request note with the original React previews. Each example includes its Twig source and a link to the live Sink tile. Composer installs the included base theme and gallery under `web/themes/contrib/`. The gallery reads each Twig file from `uisdk_lab/components/<family>/examples/`. The archive includes the compiled CSS and JavaScript. Node.js is only needed for development.

Use the Drupal development server locally. For public hosting, serve `web/` with a production Drupal web server. The first Composer install needs Internet access to download Drupal. A few published examples also reference remote images.

## Try it in your browser

[Open the component lab](https://doxigo.github.io/drupal-uisdk-demo/) or go directly to [Trip alerts](https://doxigo.github.io/drupal-uisdk-demo/sink/forms-alerts/), [Cabin selection](https://doxigo.github.io/drupal-uisdk-demo/sink/forms-cabin/) or [Hotel request note](https://doxigo.github.io/drupal-uisdk-demo/sink/forms-requests/). GitHub Pages serves the HTML rendered by Drupal and the same interactive components, upstream examples and Twig source as the downloadable lab.

[Download the runnable Drupal demo](https://github.com/doxigo/drupal-uisdk-demo/releases/latest/download/uisdk-demo.zip) or [visit the base theme on Drupal.org](https://www.drupal.org/project/uisdk).
