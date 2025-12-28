@user: Set up project configuration for the okcode CLI tool.

## Requirements

1. **Update package.json**:
   - Set `"type": "module"`
   - Add `"bin": { "okcode": "./dist/index.js" }`
   - Add scripts:
     - `"build": "tsup"`
     - `"dev": "tsx src/index.ts"`
     - `"lint": "eslint ."`
     - `"lint:fix": "eslint . --fix"`
     - `"typecheck": "tsc --noEmit"`
   - Add proper metadata (description, author, license)

2. **Create tsconfig.json**:
   - Target: ES2022
   - Module: ESNext
   - ModuleResolution: bundler
   - Strict mode enabled
   - OutDir: dist
   - Include: src/**/*

3. **Create tsup.config.ts**:
   - Entry: src/index.ts
   - Format: esm
   - Target: node18
   - Clean: true
   - Add shebang banner: `#!/usr/bin/env node`

4. **Create src/index.ts placeholder**:
   - Empty file or minimal `console.log('okcode')` to verify build works

5. **Verify**:
   - `pnpm run build` succeeds
   - `pnpm run typecheck` succeeds
