# okcode

Grant Claude Code trust for directories from the command line.

## Usage

```bash
# Trust current directory
npx okcode

# Trust specific path
npx okcode /path/to/my-project
```

## What It Does

Adds the directory to `~/.claude.json` with trust enabled:

```json
{
  "projects": {
    "/path/to/project": {
      "hasTrustDialogAccepted": true
    }
  }
}
```

## License

ISC
