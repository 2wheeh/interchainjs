/**
 * Add .js extensions to bare relative imports in hand-written source files.
 * Targets packages/ and networks/ directories (not libs/ which are codegen'd).
 *
 * Handles:
 *   import { X } from "./foo"      → import { X } from "./foo.js"
 *   export { X } from "./foo"      → export { X } from "./foo.js"
 *   export * from "./foo"          → export * from "./foo.js"
 *   import { X } from "../foo"     → import { X } from "../foo.js"
 *
 * Skips paths that already have an extension (.js, .ts, .json, etc.)
 */

import { readFileSync, writeFileSync, statSync } from 'fs';
import { globSync } from 'glob';
import { resolve, dirname, join } from 'path';

const SOURCE_GLOB = '{packages,networks}/*/src/**/*.ts';
const EXCLUDE = ['**/__tests__/**', '**/*.test.*', '**/*.spec.*', '**/starship/**', '**/*.d.ts', '**/node_modules/**'];

// Match `from "./path"` or `from '../path'` where path has no file extension
const BARE_PATH_RE = /((?:import|export)\s+(?:[\s\S]*?\s+)?from\s+['"])(\.\.?\/[^'"]+?)(?<!\.[a-zA-Z0-9]+)(['"])/g;

const files = globSync(SOURCE_GLOB, { ignore: EXCLUDE });
let totalFiles = 0;
let totalImports = 0;

for (const file of files) {
  const original = readFileSync(file, 'utf8');
  let modified = false;

  const patched = original.replace(BARE_PATH_RE, (match, pre, importPath, post) => {
    // Check if the path refers to a directory (has index.ts)
    const absDir = resolve(dirname(file), importPath);
    let isDir = false;
    try {
      isDir = statSync(absDir).isDirectory();
    } catch {}

    if (isDir) {
      // ./foo → ./foo/index.js
      modified = true;
      totalImports++;
      return `${pre}${importPath}/index.js${post}`;
    }

    // ./foo → ./foo.js
    modified = true;
    totalImports++;
    return `${pre}${importPath}.js${post}`;
  });

  if (modified) {
    writeFileSync(file, patched, 'utf8');
    totalFiles++;
  }
}

console.log(`[fix-source-extensions] patched ${totalImports} imports across ${totalFiles} files`);
