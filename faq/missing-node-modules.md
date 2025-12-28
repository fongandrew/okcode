# Missing node_modules / Broken Symlinks

## Problem

Commands like `pnpm run lint:fix` or `pnpm run typecheck` fail with:

```
Error: Cannot find module '/Users/.../node_modules/typescript/bin/tsc'
```

This happens when `node_modules` exists but symlinks are broken (pnpm virtual store is incomplete).

## Solution

Mark issue as stuck. You do not have permission to install or fix package dependencies. Ask the user for help.