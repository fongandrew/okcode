# okcode

CLI tool that grants Claude Code permission to operate in directories by modifying `~/.claude.json`.

## Tech Stack

- Node.js, TypeScript, tsup (zero runtime dependencies)

## Structure

```
src/index.ts    - CLI entry point
dist/           - Built output
issues/         - Task queue for automation
```

## Commands

```bash
pnpm run build      # Build with tsup
pnpm run dev        # Run with tsx
pnpm run lint:fix   # Lint and fix
pnpm run typecheck  # Type check
```

## How It Works

1. Takes optional path argument (defaults to cwd)
2. Reads `~/.claude.json` (creates if missing)
3. Sets `projects[path].hasTrustDialogAccepted = true`
4. Writes back to `~/.claude.json`
