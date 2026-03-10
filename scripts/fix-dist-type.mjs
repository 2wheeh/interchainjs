/**
 * Post-build script to fix module type resolution in dist/ for publishing.
 *
 * Problem: Workspace package.json has "type": "module" (for dev/test ESM),
 * but makage copies it to dist/. Since dist/*.js is CJS output from tsc,
 * Node.js would wrongly treat those as ESM.
 *
 * Solution:
 * 1. Remove "type" field from dist/package.json → CJS default for dist/*.js
 * 2. Write {"type": "module"} to dist/esm/package.json → ESM for dist/esm/*.js
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const distDir = join(process.cwd(), 'dist');
const distPkgPath = join(distDir, 'package.json');
const esmDir = join(distDir, 'esm');
const esmPkgPath = join(esmDir, 'package.json');

// 1. Strip "type" from dist/package.json
if (existsSync(distPkgPath)) {
  const pkg = JSON.parse(readFileSync(distPkgPath, 'utf8'));
  delete pkg.type;
  writeFileSync(distPkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
  console.log('[fix-dist-type] removed "type" from dist/package.json');
}

// 2. Write {"type": "module"} to dist/esm/package.json
if (existsSync(esmDir)) {
  writeFileSync(esmPkgPath, '{"type": "module"}\n', 'utf8');
  console.log('[fix-dist-type] wrote {"type": "module"} to dist/esm/package.json');
}
