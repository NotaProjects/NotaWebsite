import { copyFileSync, cpSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

for (const file of ['LICENSE', 'THIRD_PARTY.md', 'licenses', 'node_modules/@notakit/vue/licenses', 'node_modules/@notakit/audio/licenses']) {
  cpSync(file, join('dist', file.split('/').pop()), { recursive: true })
}
copyFileSync('node_modules/fflate/LICENSE', 'dist/licenses/fflate.txt')
const saxes = createRequire(import.meta.url).resolve('saxes')
const xmlchars = createRequire(saxes).resolve('xmlchars/package.json')
copyFileSync(join(dirname(xmlchars), 'LICENSE'), 'dist/licenses/xmlchars.txt')
