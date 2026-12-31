// Package the regular offline editor with this template open. A separate
// storage namespace keeps existing drafts and saved missions untouched.
import {readFile,writeFile} from 'node:fs/promises'
const studio=await readFile(new URL('../../index.html',import.meta.url),'utf8')
if(!studio.includes('Canal Village')||!studio.includes('data-village')||!studio.includes('data-studio>'))
  throw Error('Rebuild Ghost Studio before packaging Canal Village.')
const html=studio.replace('data-studio>','data-studio data-village>')
  .replace('<title>Ghost Studio · Ghost Commander</title>','<title>Canal Village · Ghost Studio</title>')
  .replaceAll('"ridgeline.','"canalVillage.')
await writeFile(process.argv[2]??'Canal-Village.html',html)
