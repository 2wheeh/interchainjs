/**
 * Replace jest.* API calls with vitest vi.* equivalents in test files.
 * Also adds `import { vi } from 'vitest'` where needed.
 */

import { readFileSync, writeFileSync } from 'fs';
import { globSync } from 'glob';

const TEST_FILES = globSync('{packages,networks,libs}/**/*.{test,spec}.ts', {
  ignore: ['**/node_modules/**', '**/dist/**', '**/starship/**']
});

const replacements = [
  // jest.fn() → vi.fn()
  [/\bjest\.fn\b/g, 'vi.fn'],
  // jest.mock() → vi.mock()
  [/\bjest\.mock\b/g, 'vi.mock'],
  // jest.spyOn() → vi.spyOn()
  [/\bjest\.spyOn\b/g, 'vi.spyOn'],
  // jest.clearAllMocks() → vi.clearAllMocks()
  [/\bjest\.clearAllMocks\b/g, 'vi.clearAllMocks'],
  // jest.resetAllMocks() → vi.resetAllMocks()
  [/\bjest\.resetAllMocks\b/g, 'vi.resetAllMocks'],
  // jest.restoreAllMocks() → vi.restoreAllMocks()
  [/\bjest\.restoreAllMocks\b/g, 'vi.restoreAllMocks'],
  // jest.setTimeout() → vi.setConfig({ testTimeout: ... })
  [/\bjest\.setTimeout\((\d+)\)/g, 'vi.setConfig({ testTimeout: $1 })'],
  // jest.Mocked<X> → any (simplified; vitest uses MockedObject but close enough)
  [/\bjest\.Mocked<([^>]+)>/g, 'Mocked<$1>'],
];

let totalFiles = 0;

for (const file of TEST_FILES) {
  const original = readFileSync(file, 'utf8');
  let content = original;

  for (const [pattern, replacement] of replacements) {
    content = content.replace(pattern, replacement);
  }

  if (content !== original) {
    // Add vitest import if vi is used and not already imported
    if (content.includes('vi.') && !content.includes("from 'vitest'") && !content.includes('from "vitest"')) {
      // Check if Mocked is used
      const needsMocked = content.includes('Mocked<');
      const importStatement = needsMocked
        ? `import { vi, type Mocked } from 'vitest';\n`
        : `import { vi } from 'vitest';\n`;
      content = importStatement + content;
    }

    writeFileSync(file, content, 'utf8');
    totalFiles++;
    console.log(`[migrate-jest-api] updated ${file}`);
  }
}

console.log(`\n[migrate-jest-api] updated ${totalFiles} test files`);
