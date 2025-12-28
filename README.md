# okcode

Grant Claude Code trust for directories from the command line.

## Installation

```bash
npm install -g okcode
```

Or run directly with npx (no install needed):

```bash
npx okcode
```

## Usage

```bash
# Trust current directory
okcode

# Trust specific path
okcode /path/to/my-project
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

MIT
