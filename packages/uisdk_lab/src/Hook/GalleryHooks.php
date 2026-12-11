<?php

declare(strict_types=1);

namespace Drupal\uisdk_lab\Hook;

use Drupal\Core\Extension\ThemeExtensionList;
use Drupal\Core\Hook\Attribute\Hook;
use Drupal\Core\Path\PathMatcherInterface;
use Symfony\Component\HttpFoundation\RequestStack;

/**
 * Builds the component comparison gallery.
 */
final class GalleryHooks {

  private const SINK_EXAMPLES = [
    'forms-alerts' => [
      'label' => 'Trip alerts',
      'summary' => 'Set notification preferences for a trip, toggle quiet hours and save your changes.',
      'families' => ['checkbox', 'switch', 'button'],
      'behavior' => 'alerts.js',
    ],
    'forms-cabin' => [
      'label' => 'Cabin selection',
      'summary' => 'Choose a fare by selecting a cabin card or using the arrow keys.',
      'families' => ['radio'],
    ],
    'forms-requests' => [
      'label' => 'Hotel request note',
      'summary' => 'Write a note for the hotel or add a suggested request within the 200-character limit.',
      'families' => ['field', 'textarea'],
      'behavior' => 'requests.js',
    ],
  ];

  /**
   * The published SDK demo manifest.
   */
  private ?array $demos = NULL;

  public function __construct(
    private readonly RequestStack $requests,
    private readonly PathMatcherInterface $pathMatcher,
    private readonly ThemeExtensionList $themes,
  ) {}

  /**
   * Implements hook_library_info_alter().
   */
  #[Hook('library_info_alter')]
  public function libraryInfoAlter(array &$libraries, string $extension): void {
    if ($extension !== 'uisdk_lab') {
      return;
    }
    foreach ($this->demos() as $slug => $demo) {
      foreach ($demo['css'] as $file) {
        $libraries['example-' . $slug]['css']['theme']['assets/styles/' . $file] = ['preprocess' => FALSE];
        $libraries['fixture-' . $slug]['css']['theme']['assets/styles/fixture-' . $file] = ['preprocess' => FALSE];
      }
      foreach ($demo['variants'] as $variant => $example) {
        if (!empty($example['beforeUpgrade'])) {
          $libraries["prepare-$slug-$variant"]['before'] = array_map(static fn(string $family): string => 'uisdk/' . $family, $example['libraries']);
          $libraries["prepare-$slug-$variant"]['js']['assets/drupal/' . $example['asset'] . '.js'] = ['preprocess' => FALSE];
        }
      }
    }
  }

  /**
   * Reads metadata for the published website demos.
   */
  private function demos(): array {
    return $this->demos ??= json_decode(file_get_contents(dirname(__DIR__, 2) . '/assets/demos.json'), TRUE, flags: JSON_THROW_ON_ERROR);
  }

  /**
   * Gets the selected component, variant, and renderer.
   */
  private function catalog(): array {
    $catalog = json_decode(file_get_contents(dirname(__DIR__, 2) . '/catalog.json'), TRUE, flags: JSON_THROW_ON_ERROR);
    $query = $this->requests->getCurrentRequest()->query->all();
    $requested = $query['component'] ?? '';
    $slug = is_string($requested) && ($requested === 'sink' || isset($catalog[$requested])) ? $requested : 'accordion';
    $variants = $slug === 'sink' ? self::SINK_EXAMPLES : ($this->demos()[$slug]['variants'] ?? []);
    $requested = $query['variant'] ?? '';
    $variant = is_string($requested) && isset($variants[$requested]) ? $requested : array_key_first($variants);
    $reference = $variant !== NULL && ($query['view'] ?? '') === 'upstream';
    return [$catalog, $slug, $variants, $variant, $reference];
  }

  /**
   * Implements hook_preprocess_html().
   */
  #[Hook('preprocess_html')]
  public function preprocessHtml(array &$variables): void {
    if ($this->pathMatcher->isFrontPage()) {
      [$catalog, $slug, $variants, $variant] = $this->catalog();
      $variables['head_title'] = array_filter([
        $slug === 'sink' ? 'Sink examples' : $catalog[$slug]['title'],
        $variants[$variant]['label'] ?? NULL,
        'UI SDK Lab',
      ]);
    }
  }

  /**
   * Implements hook_page_attachments_alter().
   */
  #[Hook('page_attachments_alter')]
  public function pageAttachmentsAlter(array &$attachments): void {
    if (!$this->pathMatcher->isFrontPage()) {
      $attachments['#attached']['library'][] = 'uisdk_lab/site';
      $attachments['#attached']['library'][] = 'uisdk/layered-appearance';
    }
  }

  /**
   * Implements hook_preprocess_page().
   */
  #[Hook('preprocess_page')]
  public function preprocessPage(array &$variables): void {
    if (!$variables['is_front']) {
      return;
    }
    [$catalog, $slug, $variants, $variant, $reference] = $this->catalog();
    $demo = $variants[$variant] ?? NULL;
    $assets = base_path() . $this->themes->getPath('uisdk_lab') . '/assets/';
    $libraries = ['uisdk_lab/gallery'];
    if (!$reference) {
      $libraries[] = 'uisdk_lab/site';
    }
    if ($slug === 'sink') {
      $libraries[] = 'uisdk_lab/sink';
    }
    elseif ($demo) {
      $libraries[] = 'uisdk_lab/upstream';
      $libraries[] = 'uisdk_lab/' . ($reference ? 'example-' : 'fixture-') . $slug;
      if (!$reference) {
        if (!empty($demo['beforeUpgrade'])) {
          $libraries[] = "uisdk_lab/prepare-$slug-$variant";
        }
        foreach ($demo['libraries'] as $family) {
          $libraries[] = 'uisdk/' . $family;
        }
      }
    }
    else {
      $libraries[] = 'uisdk/layered-appearance';
    }
    $variables['catalog'] = $catalog;
    $variables['slug'] = $slug;
    $variables['entry'] = $slug === 'sink' ? [
      'title' => $demo['label'],
      'summary' => $demo['summary'],
      'docs' => 'https://ui-sdk.dev/sink#' . $variant,
    ] : $catalog[$slug];
    $variables['demo'] = $demo;
    $variables['variants'] = $variants;
    $variables['variant'] = $variant;
    $variables['reference'] = $reference;
    $variables['demo_script'] = match (TRUE) {
      $slug === 'sink' => $reference ? $assets . 'sink-reference.js' : '',
      $reference => $assets . 'reference/' . $demo['reference'],
      $demo !== NULL && empty($demo['beforeUpgrade']) => $assets . 'drupal/' . $demo['asset'] . '.js',
      default => '',
    };
    $variables['sdk_assets'] = base_path() . $this->themes->getPath('uisdk') . '/dist/web/';
    $variables['lab_metadata'] = [
      '#markup' => '',
      '#cache' => ['contexts' => ['url.query_args:component', 'url.query_args:variant', 'url.query_args:view']],
      '#attached' => ['library' => $libraries],
    ];
  }

}
