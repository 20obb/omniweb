// Adds .nojekyll to the build output so GitHub Pages serves the files as-is,
// without running them through Jekyll (important for branch-based deployments).
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
writeFileSync(resolve(root, 'dist', '.nojekyll'), '')
console.log('Created dist/.nojekyll')
