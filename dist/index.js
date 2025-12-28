#!/usr/bin/env node

// src/index.ts
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
function readClaudeConfig(claudeJsonPath) {
  if (!fs.existsSync(claudeJsonPath)) {
    return {};
  }
  try {
    const fileContent = fs.readFileSync(claudeJsonPath, "utf-8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(
      `Error: Failed to parse ${claudeJsonPath} as JSON`,
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  }
}
function isTrusted(config, targetPath) {
  return config.projects?.[targetPath]?.hasTrustDialogAccepted === true;
}
function main() {
  const args = process.argv.slice(2);
  const checkMode = args.includes("--check");
  const inputPath = args.find((arg) => !arg.startsWith("--"));
  const targetPath = inputPath ? path.resolve(inputPath) : process.cwd();
  const claudeJsonPath = path.join(os.homedir(), ".claude.json");
  const config = readClaudeConfig(claudeJsonPath);
  if (checkMode) {
    if (isTrusted(config, targetPath)) {
      console.log(`Trusted: ${targetPath}`);
      process.exit(0);
    } else {
      console.log(`Not trusted: ${targetPath}`);
      process.exit(1);
    }
  }
  if (!config.projects) {
    config.projects = {};
  }
  config.projects[targetPath] = { hasTrustDialogAccepted: true };
  try {
    fs.writeFileSync(claudeJsonPath, JSON.stringify(config, null, 2) + "\n");
  } catch (error) {
    console.error(
      `Error: Failed to write to ${claudeJsonPath}`,
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  }
  console.log(`Granted Claude Code trust for: ${targetPath}`);
}
main();
