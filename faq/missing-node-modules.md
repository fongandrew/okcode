# Missing node_modules / Broken Symlinks

## Problem

Commands like `pnpm run lint:fix` or `pnpm run typecheck` fail with:

```
Error: Cannot find module '/Users/.../node_modules/typescript/bin/tsc'
```

This happens when `node_modules` exists but symlinks are broken (pnpm virtual store is incomplete).

## Solution

Run `pnpm install` to restore the node_modules.

## Autonomous Mode

If running in autonomous mode without permission to execute `pnpm install`:

1. Document the blocker in your issue response
2. Mark the issue as CONTINUE (if work is done but verification pending)
3. The user will need to run `pnpm install` before the next iteration
