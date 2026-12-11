# Publishing the browser demo

GitHub Pages serves a static export of the anonymous Drupal lab. Each preview has its own URL and uses the JavaScript, CSS, fonts and Twig source from the standalone package. The repository root contains the runnable Composer project.

1. Extract the tested demo ZIP into a clean directory. Run `composer install` and `php vendor/bin/dr install ../recipe --site-name="UI SDK Lab" --no-interaction` there.
2. On this temporary install, disable CSS and JS aggregation by setting `$config['system.performance']['css']['preprocess'] = FALSE;` and `$config['system.performance']['js']['preprocess'] = FALSE;` in `web/sites/default/settings.php`. Run `php vendor/bin/dr cache:rebuild`.
3. Start the temporary site with `php -S 127.0.0.1:8888 -t web "$PWD/web/.ht.router.php"`. Use an absolute router path so it works across requests.
4. In the demo repository, run `npm ci --prefix publishing`. Pass the running site's URL, its absolute web root, an empty output directory and the Pages base path to the exporter:

   ```sh
   node publishing/export.mjs http://127.0.0.1:8888/ /path/to/temporary/site/web public /drupal-uisdk-demo/
   ```

5. Serve the export under the same base path and test the Sink controls, renderer switch, variant selector and Twig source. Publish the contents of the output directory at the root of the `gh-pages` branch. Attach the original `uisdk-demo.zip` to the corresponding GitHub release.
