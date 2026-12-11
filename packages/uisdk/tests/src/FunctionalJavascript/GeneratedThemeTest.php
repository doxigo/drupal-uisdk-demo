<?php

declare(strict_types=1);

namespace Drupal\Tests\uisdk\FunctionalJavascript;

use Drupal\Component\Serialization\Yaml;
use Drupal\FunctionalJavascriptTests\WebDriverTestBase;
use PHPUnit\Framework\Attributes\Group;
use PHPUnit\Framework\Attributes\RunTestsInSeparateProcesses;
use Symfony\Component\Process\Process;

/**
 * Exercises an inherited SDK component in a freshly generated child theme.
 */
#[Group('uisdk')]
#[RunTestsInSeparateProcesses]
final class GeneratedThemeTest extends WebDriverTestBase {

  /**
   * {@inheritdoc}
   */
  protected $defaultTheme = 'my_site';

  /**
   * {@inheritdoc}
   */
  protected function prepareEnvironment(): void {
    parent::prepareEnvironment();
    $folder = $this->siteDirectory . '/themes';
    (new Process([
      PHP_BINARY, $this->root . '/core/scripts/dr', 'generate-theme', 'my_site',
      '--starterkit=uisdk_starterkit', '--name=My Site', '--path=' . $folder,
      '--no-interaction',
    ], $this->root))->mustRun();

    $child = $this->root . '/' . $folder . '/my_site';
    mkdir($child . '/templates');
    file_put_contents($child . '/templates/page.html.twig', <<<'TWIG'
      {% embed 'uisdk:toggle' only %}
        {% block content %}<button type="button">Pin</button>{% endblock %}
      {% endembed %}
      {{ page.content }}
      TWIG);
  }

  /**
   * Checks the generated theme metadata and toggles an inherited component.
   */
  public function testGeneratedTheme(): void {
    $child = $this->root . '/' . $this->siteDirectory . '/themes/my_site';
    $info = Yaml::decode(file_get_contents($child . '/my_site.info.yml'));
    $themes = $this->container->get('extension.list.theme');
    $version = $themes->get('uisdk_starterkit')->info['version'];
    $this->assertNotSame('unknown-version', $version);
    $this->assertSame("uisdk_starterkit:$version", $info['generator']);
    $this->assertSame('uisdk', $info['base theme']);
    $this->assertStringContainsString('my_site.libraries.yml', file_get_contents($child . '/README.md'));

    $this->drupalGet('user/login');
    $assert = $this->assertSession();
    $this->assertNotNull($assert->waitForElement('css', 'ui-toggle button[aria-pressed="false"]'));
    $this->getSession()->getPage()->pressButton('Pin');
    $this->assertNotNull($assert->waitForElement('css', 'ui-toggle button[aria-pressed="true"]'));
  }

}
