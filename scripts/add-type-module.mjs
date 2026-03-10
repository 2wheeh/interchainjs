/**
 * One-time script to add "type": "module" to all workspace package.json files
 * and update build scripts to include fix-dist-type.mjs post-build step.
 */

import { readFileSync, writeFileSync } from 'fs';
import { globSync } from 'glob';

const PKG_FILES = globSync('{packages,networks,libs}/*/package.json', {
  ignore: ['**/node_modules/**']
});

for (const file of PKG_FILES) {
  const pkg = JSON.parse(readFileSync(file, 'utf8'));

  // Add "type": "module"
  pkg.type = 'module';

  // Update build scripts to include fix-dist-type post-build step
  const fixDistScript = 'node ../../scripts/fix-dist-type.mjs';
  for (const scriptName of ['build', 'prepack']) {
    if (pkg.scripts?.[scriptName]) {
      const script = pkg.scripts[scriptName];
      if (!script.includes('fix-dist-type') && script.includes('makage build')) {
        pkg.scripts[scriptName] = `${script} && ${fixDistScript}`;
      }
    }
  }

  writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
  console.log(`[add-type-module] updated ${file}`);
}

console.log(`\n[add-type-module] updated ${PKG_FILES.length} packages`);
