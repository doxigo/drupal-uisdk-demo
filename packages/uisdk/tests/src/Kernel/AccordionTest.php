<?php

declare(strict_types=1);

namespace Drupal\Tests\uisdk\Kernel;

use Drupal\Core\Asset\AttachedAssets;
use Drupal\Core\Render\BubbleableMetadata;
use Drupal\KernelTests\Components\ComponentKernelTestBase;
use PHPUnit\Framework\Attributes\Group;
use PHPUnit\Framework\Attributes\RunTestsInSeparateProcesses;

/**
 * Tests component inheritance, renderable slots, and asset attachment.
 */
#[Group('uisdk')]
#[RunTestsInSeparateProcesses]
final class AccordionTest extends ComponentKernelTestBase {

  /**
   * {@inheritdoc}
   */
  protected static $themes = ['uisdk_starterkit'];

  /**
   * Tests rendering from the child theme with cacheable Drupal content.
   */
  public function testAccordion(): void {
    $metadata = new BubbleableMetadata();
    $page = $this->renderComponentRenderArray([
      '#type' => 'component',
      '#component' => 'uisdk:accordion',
      '#props' => ['open_item' => 'shipping', 'multiple' => TRUE],
      '#slots' => [
        'items' => [
          '#type' => 'component',
          '#component' => 'uisdk:accordion-item',
          '#props' => ['heading' => 'Shipping & returns', 'value' => 'shipping'],
          '#slots' => [
            'content' => [
              '#plain_text' => 'Ships in <5 days.',
              '#cache' => ['tags' => ['shipping:policy']],
            ],
          ],
        ],
      ],
    ], $metadata);

    $this->assertCount(1, $page->filter('ui-accordion[multiple][default-value="shipping"] ui-accordion-item[value="shipping"]'));
    $this->assertSame('Shipping & returns', $page->filter('h3 button')->text());
    $this->assertSame('Ships in <5 days.', $page->filter('ui-accordion-panel')->text());
    $this->assertContains('shipping:policy', $metadata->getCacheTags());
    $libraries = $this->container->get('library.dependency_resolver')
      ->getLibrariesWithDependencies($metadata->getAttachments()['library']);
    $this->assertContains('uisdk/accordion', $libraries);
    $this->assertContains('core/components.uisdk--accordion-item', $libraries);
  }

  /**
   * Checks shared CSS and family modules on full and incremental responses.
   */
  public function testTailwindAssets(): void {
    $resolver = $this->container->get('asset.resolver');
    $themes = $this->container->get('extension.list.theme');
    $dist = $themes->getPath('uisdk') . '/dist';
    $site_css = $themes->getPath('uisdk_starterkit') . '/css/site.css';
    $assets = (new AttachedAssets())->setLibraries(['uisdk_starterkit/site']);
    $css = $resolver->getCssAssets($assets, FALSE);
    $this->assertArrayHasKey($site_css, $css);
    $this->assertArrayNotHasKey($themes->getPath('uisdk_starterkit') . '/css/tailwind.css', $css);
    $this->assertArrayNotHasKey("$dist/appearance.components.css", $css);

    $assets->setLibraries(['uisdk_starterkit/site', 'uisdk/toggle', 'uisdk/button', 'uisdk/toggle']);
    $css = $resolver->getCssAssets($assets, FALSE);
    $this->assertArrayHasKey("$dist/layer.css", $css);
    $this->assertTrue($css["$dist/appearance.components.css"]['aggregate_target']['css']);
    $this->assertArrayNotHasKey("$dist/web.css", $css);
    $this->assertLessThan(array_search("$dist/appearance.components.css", array_keys($css), TRUE), array_search($site_css, array_keys($css), TRUE));
    [, $scripts] = $resolver->getJsAssets($assets, FALSE);
    $this->assertEqualsCanonicalizing(["$dist/web/toggle.js", "$dist/web/button.js"], array_keys($scripts));
    foreach ($scripts as $script) {
      $this->assertSame('module', $script['attributes']['type']);
      $this->assertFalse($script['preprocess']);
    }

    $assets->setAlreadyLoadedLibraries(['uisdk_starterkit/site', 'uisdk/toggle']);
    $this->assertSame([], $resolver->getCssAssets($assets, FALSE));
    [, $scripts] = $resolver->getJsAssets($assets, FALSE);
    $this->assertSame(["$dist/web/button.js"], array_keys($scripts));
  }

}
