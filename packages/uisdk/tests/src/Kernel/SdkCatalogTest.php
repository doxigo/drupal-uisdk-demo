<?php

declare(strict_types=1);

namespace Drupal\Tests\uisdk\Kernel;

use Drupal\Core\Render\BubbleableMetadata;
use Drupal\KernelTests\Components\ComponentKernelTestBase;
use PHPUnit\Framework\Attributes\Group;
use PHPUnit\Framework\Attributes\RunTestsInSeparateProcesses;

/**
 * Verifies Drupal's discovered components against the installed SDK.
 */
#[Group('uisdk')]
#[RunTestsInSeparateProcesses]
final class SdkCatalogTest extends ComponentKernelTestBase {

  /**
   * {@inheritdoc}
   */
  protected static $themes = ['uisdk_starterkit'];

  /**
   * Tests each upstream tag, attribute, renderable slot, and module attachment.
   */
  public function testPublishedManifest(): void {
    $root = dirname(__DIR__, 3);
    $manifest = json_decode(file_get_contents($root . '/node_modules/@ui-sdk/web/custom-elements.json'), TRUE, flags: JSON_THROW_ON_ERROR);
    $resolver = $this->container->get('library.dependency_resolver');
    $discovery = $this->container->get('library.discovery');
    $expected_ids = [];
    foreach ($manifest['modules'] as $module) {
      $family = basename($module['path'], '.js');
      $library = $discovery->getLibraryByName('uisdk', $family);
      $this->assertSame('module', $library['js'][0]['attributes']['type']);
      $this->assertFalse($library['js'][0]['preprocess']);
      $this->assertSame(
        hash_file('sha256', "$root/node_modules/@ui-sdk/web/browser/web/$family.js"),
        hash_file('sha256', \Drupal::root() . '/' . $library['js'][0]['data']),
      );
      foreach ($module['declarations'] as $declaration) {
        $tag = $declaration['tagName'];
        $id = 'uisdk:' . substr($tag, 3);
        $expected_ids[] = $id;
        $definition = $this->manager->find($id)->metadata;
        $family_path = '/components/' . $family;
        $this->assertStringEndsWith($tag === 'ui-' . $family ? $family_path : "$family_path/{$definition->machineName}", $definition->path, $id);
        $schema = $definition->schema['properties']['options'];
        $this->assertSame(array_column($declaration['attributes'], 'name'), array_keys($schema['properties'] ?? []), $id);
        $options = [];
        foreach ($schema['properties'] ?? [] as $name => $property) {
          $property = $property['anyOf'][0] ?? $property;
          $type = (array) ($property['type'] ?? []);
          $options[$name] = $property['enum'][0] ?? match ($type[0]) {
            'boolean' => FALSE,
            'number' => 0,
            'string' => 'demo',
          };
        }
        $metadata = new BubbleableMetadata();
        $page = $this->renderComponentRenderArray([
          '#type' => 'component',
          '#component' => $id,
          '#props' => ['options' => $options],
          '#attributes' => ['data-test' => 'ok'],
          '#slots' => ['content' => ['#plain_text' => 'A < B']],
        ], $metadata);
        $element = $page->filter($tag . '[data-test="ok"]');
        $this->assertCount(1, $element, $id);
        $this->assertSame('A < B', $element->text(), $id);
        foreach ($options as $name => $value) {
          $expected = is_bool($value) ? ($value ? '' : 'false') : (string) $value;
          if ($value === FALSE && in_array($name, ['as-child', 'required', 'disabled', 'checkable'], TRUE)) {
            $expected = NULL;
          }
          $this->assertSame($expected, $element->attr($name), "$tag $name");
        }
        $libraries = $resolver->getLibrariesWithDependencies($metadata->getAttachments()['library']);
        $this->assertContains('uisdk/' . $family, $libraries, $id);
      }
    }
    $actual_ids = preg_grep('/^uisdk:/', array_keys($this->manager->getDefinitions()));
    $this->assertEqualsCanonicalizing($expected_ids, $actual_ids);
  }

}
