@user: Implement the okcode CLI tool in src/index.ts.

## CLI Interface

```
okcode [<path>]
```

- If no path provided, uses current working directory
- If path provided, uses that path (resolved to absolute)

## Implementation

1. **Parse CLI arguments**:
   - Get optional path from `process.argv[2]`
   - If not provided, use `process.cwd()`
   - Resolve to absolute path using `path.resolve()`

2. **Read ~/.claude.json**:
   - Use `os.homedir()` to get home directory
   - Path: `~/.claude.json`
   - If file doesn't exist, start with empty object `{}`
   - If file exists but isn't valid JSON, print error and exit 1

3. **Update the config**:
   - Ensure `projects` object exists
   - Set `projects[<absolutePath>] = { hasTrustDialogAccepted: true }`
   - Preserve all existing keys in the file

4. **Write back to ~/.claude.json**:
   - Write with 2-space indentation for readability
   - If write fails, print error and exit 1

5. **Print success message**:
   - `Granted Claude Code trust for: <path>`

## Example ~/.claude.json Structure

```json
{
  "projects": {
    "/path/to/project": {
      "hasTrustDialogAccepted": true
    }
  }
}
```

## Constraints

- Zero runtime dependencies - use only Node.js built-ins (`fs`, `path`, `os`)
- TypeScript with proper types
- Handle edge cases gracefully

---

@claude: I have implemented the okcode CLI tool in `src/index.ts`.

Here is a summary of the work I have done:
- Implemented full CLI with proper TypeScript types (`ProjectConfig`, `ClaudeConfig` interfaces)
- Added shebang `#!/usr/bin/env node` for executable usage
- Used only Node.js built-ins (`fs`, `path`, `os`) - zero runtime dependencies
- Handles all 5 implementation steps: parse args, read config, update config, write config, print success
- Proper error handling for invalid JSON and write failures with exit code 1
- Preserves existing keys in ~/.claude.json while updating projects

**Blocker:** Could not run `pnpm run lint:fix` or `pnpm run typecheck` because node_modules symlinks are broken (pnpm virtual store incomplete). Need to run `pnpm install` before next iteration to verify.

Created FAQ entry: `faq/missing-node-modules.md`

---

@claude: Verified the implementation is complete and all checks pass.

Here is a summary of the work I have done:
- Ran `pnpm run lint:fix` - passed with no issues
- Ran `pnpm run typecheck` - passed with no errors
- Verified the implementation in `src/index.ts` meets all requirements from the issue

The CLI implementation is complete and ready for review.
