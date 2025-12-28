#!/usr/bin/env node
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

interface ProjectConfig {
  hasTrustDialogAccepted?: boolean;
  [key: string]: unknown;
}

interface ClaudeConfig {
  projects?: Record<string, ProjectConfig>;
  [key: string]: unknown;
}

function main(): void {
  // 1. Parse CLI arguments
  const inputPath = process.argv[2];
  const targetPath = inputPath ? path.resolve(inputPath) : process.cwd();

  // 2. Read ~/.claude.json
  const claudeJsonPath = path.join(os.homedir(), '.claude.json');
  let config: ClaudeConfig = {};

  if (fs.existsSync(claudeJsonPath)) {
    try {
      const fileContent = fs.readFileSync(claudeJsonPath, 'utf-8');
      config = JSON.parse(fileContent) as ClaudeConfig;
    } catch (error) {
      console.error(
        `Error: Failed to parse ${claudeJsonPath} as JSON`,
        error instanceof Error ? error.message : error
      );
      process.exit(1);
    }
  }

  // 3. Update the config
  if (!config.projects) {
    config.projects = {};
  }
  config.projects[targetPath] = { hasTrustDialogAccepted: true };

  // 4. Write back to ~/.claude.json
  try {
    fs.writeFileSync(claudeJsonPath, JSON.stringify(config, null, 2) + '\n');
  } catch (error) {
    console.error(
      `Error: Failed to write to ${claudeJsonPath}`,
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  }

  // 5. Print success message
  console.log(`Granted Claude Code trust for: ${targetPath}`);
}

main();
