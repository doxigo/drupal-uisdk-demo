<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
  exit;
}

$theme = dirname(__DIR__);
$sdk = $argv[1] . '/node_modules/@ui-sdk/web';
$manifest = json_decode(file_get_contents("$sdk/custom-elements.json"), TRUE, flags: JSON_THROW_ON_ERROR);
$catalog = [];
foreach ($manifest['modules'] as $module) {
  $family = basename($module['path'], '.js');
  foreach ($module['declarations'] as $element) {
    $catalog[$family]['parts'][] = [
      'tag' => $element['tagName'],
      'attributes' => array_column($element['attributes'], 'name'),
      'events' => array_column($element['events'] ?? [], 'name'),
    ];
  }
}

foreach ($catalog as $family => &$entry) {
  if ($family === 'overlays') {
    $entry['title'] = 'Overlay host';
    $entry['summary'] = 'Show a notification using the shared overlay host.';
    $entry['docs'] = 'https://ui-sdk.dev/docs/web-components/popups';
  }
  else {
    $doc = file_get_contents("$sdk/docs/components/$family.md");
    [$title,, $summary] = explode("\n", $doc, 4);
    $entry['title'] = substr($title, 2);
    $entry['summary'] = trim($summary, '"');
    $entry['docs'] = "https://ui-sdk.dev/docs/web-components/components/$family";
  }
}
unset($entry);
ksort($catalog);
file_put_contents("$theme/catalog.json", json_encode($catalog, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR) . "\n");
