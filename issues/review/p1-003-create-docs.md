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
---

@claude: The documentation files already existed but needed minor updates.

Here is a summary of the work I have done:
- Verified CLAUDE.md already contains all required information (project purpose, tech stack, key files, development commands, how it works)
- Added Installation section to README.md with `npm install -g okcode` option
- Updated README.md Usage section to show `okcode` command (for installed version)
- Fixed license in README.md from "ISC" to "MIT" to match package.json
- Verified lint and typecheck pass

