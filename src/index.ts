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

function readClaudeConfig(claudeJsonPath: string): ClaudeConfig {
	if (!fs.existsSync(claudeJsonPath)) {
		return {};
	}
	try {
		const fileContent = fs.readFileSync(claudeJsonPath, 'utf-8');
		return JSON.parse(fileContent) as ClaudeConfig;
	} catch (error) {
		console.error(
			`Error: Failed to parse ${claudeJsonPath} as JSON`,
			error instanceof Error ? error.message : error,
		);
		process.exit(1);
	}
}

function isTrusted(config: ClaudeConfig, targetPath: string): boolean {
	return config.projects?.[targetPath]?.hasTrustDialogAccepted === true;
}

function main(): void {
	// 1. Parse CLI arguments
	const args = process.argv.slice(2);
	const checkMode = args.includes('--check');
	const inputPath = args.find((arg) => !arg.startsWith('--'));
	const targetPath = inputPath ? path.resolve(inputPath) : process.cwd();

	// 2. Read ~/.claude.json
	const claudeJsonPath = path.join(os.homedir(), '.claude.json');
	const config = readClaudeConfig(claudeJsonPath);

	// 3. Check mode - just report status and exit
	if (checkMode) {
		if (isTrusted(config, targetPath)) {
			console.log(`Trusted: ${targetPath}`);
			process.exit(0);
		} else {
			console.log(`Not trusted: ${targetPath}`);
			process.exit(1);
		}
	}

	// 4. Update the config
	if (!config.projects) {
		config.projects = {};
	}
	config.projects[targetPath] = { hasTrustDialogAccepted: true };

	// 5. Write back to ~/.claude.json
	try {
		fs.writeFileSync(claudeJsonPath, JSON.stringify(config, null, 2) + '\n');
	} catch (error) {
		console.error(
			`Error: Failed to write to ${claudeJsonPath}`,
			error instanceof Error ? error.message : error,
		);
		process.exit(1);
	}

	// 6. Print success message
	console.log(`Granted Claude Code trust for: ${targetPath}`);
}

main();
