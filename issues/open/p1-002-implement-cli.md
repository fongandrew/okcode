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
