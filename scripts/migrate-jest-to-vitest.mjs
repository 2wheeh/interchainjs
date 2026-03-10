/**
 * Migrate jest configs to vitest across all workspace packages.
 * - Remove jest.config.js
 * - Create vitest.config.ts
 * - Update test scripts in package.json
 */

import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'fs';
import { globSync } from 'glob';
import { dirname, join } from 'path';

// Find all jest configs (excluding root)
const jestConfigs = globSync('{packages,networks,libs}/*/jest.config.{js,ts}', {
  ignore: ['**/node_modules/**']
});

const vitestConfig = `import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    exclude: ['**/node_modules/**', '**/dist/**', '**/starship/**'],
  },
});
`;

for (const jestConfigPath of jestConfigs) {
  const pkgDir = dirname(jestConfigPath);
  const pkgJsonPath = join(pkgDir, 'package.json');

  // 1. Remove jest.config.js
  unlinkSync(jestConfigPath);
  console.log(`[migrate] removed ${jestConfigPath}`);

  // 2. Create vitest.config.ts
  const vitestPath = join(pkgDir, 'vitest.config.ts');
  writeFileSync(vitestPath, vitestConfig, 'utf8');
  console.log(`[migrate] created ${vitestPath}`);

  // 3. Update package.json test script
  if (existsSync(pkgJsonPath)) {
    const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8'));
    if (pkg.scripts?.test) {
      pkg.scripts.test = 'vitest run';
    }
    writeFileSync(pkgJsonPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
    console.log(`[migrate] updated ${pkgJsonPath} test script`);
  }
}

console.log(`\n[migrate] migrated ${jestConfigs.length} packages from jest to vitest`);
