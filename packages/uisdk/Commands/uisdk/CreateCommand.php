<?php

declare(strict_types=1);

namespace Drush\Commands\uisdk;

use Drupal\Core\Command\GenerateTheme;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\ArrayInput;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

/**
 * Creates a child theme with the UI SDK starterkit.
 */
#[AsCommand(name: 'uisdk:create', description: 'Generate a UI SDK child theme in themes/custom.')]
final class CreateCommand extends Command {

  /**
   * {@inheritdoc}
   */
  protected function configure(): void {
    $this->addArgument('machine-name', InputArgument::REQUIRED, 'The child theme machine name.')
      ->addOption('name', NULL, InputOption::VALUE_REQUIRED, 'The human-readable theme name.');
  }

  /**
   * {@inheritdoc}
   */
  protected function execute(InputInterface $input, OutputInterface $output): int {
    $id = $input->getArgument('machine-name');
    if (!preg_match('/^[a-z][a-z0-9_]*$/D', $id)) {
      $output->writeln('<error>Start the machine name with a lowercase letter and use only lowercase letters, digits and underscores.</error>');
      return Command::INVALID;
    }

    $arguments = new ArrayInput([
      'machine-name' => $id,
      '--starterkit' => 'uisdk_starterkit',
      '--path' => 'themes/custom',
      '--name' => $input->getOption('name') ?? $id,
    ]);
    $arguments->setInteractive($input->isInteractive());
    return (new GenerateTheme())->run($arguments, $output);
  }

}
