@user: Create documentation files for the okcode project.

## 1. Create CLAUDE.md

Project context file for Claude Code. Include:

- Project purpose: CLI tool to grant Claude Code trust for directories
- Tech stack: Node.js, TypeScript, tsup
- Key files and their purposes
- Development commands (build, dev, lint, typecheck)
- How the tool works (reads/writes ~/.claude.json)

## 2. Create README.md

User-facing documentation. Include:

- Project name and brief description
- Installation: `npm install -g okcode` or `npx okcode`
- Usage examples:
  ```bash
  # Trust current directory
  npx okcode

  # Trust specific path
  npx okcode /path/to/my-project
  ```
- What it does (modifies ~/.claude.json to add project trust)
- License

Keep both files concise and practical.
