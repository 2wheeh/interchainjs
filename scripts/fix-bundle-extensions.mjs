/**
 * Temporary post-codegen script to add .js extensions to bundle.ts files.
 *
 * Telescope's `restoreImportExtension` option does not apply to bundle files
 * when `bundle.type === "module"`. This script patches the generated bundle.ts
 * files by appending `.js` to bare relative import/export paths.
 *
 * Remove this script once telescope ships the upstream fix for bundle extensions.
 */

import { readFileSync, writeFileSync } from 'fs';
import { globSync } from 'glob';

const BUNDLE_GLOB = 'libs/*/src/**/bundle.ts';

// Match `from "./some/path"` where path does NOT already end in .js/.ts/.json
const BARE_PATH_RE = /( from\s+['"])(\.[^'"]+?)(?<!\.[jt]sx?)(?<!\.json)(['"])/g;

const files = globSync(BUNDLE_GLOB);
let totalFixed = 0;

for (const file of files) {
  const original = readFileSync(file, 'utf8');
  const patched = original.replace(BARE_PATH_RE, (_, pre, path, post) => {
    return `${pre}${path}.js${post}`;
  });

  if (patched !== original) {
    writeFileSync(file, patched, 'utf8');
    totalFixed++;
  }
}

console.log(`[fix-bundle-extensions] patched ${totalFixed}/${files.length} bundle files`);
