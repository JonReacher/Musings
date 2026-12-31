// The XL edition has its own profile even on the same origin as the
// original basin. Reopening it never replaces either Studio's draft.
import {readFile,writeFile} from 'node:fs/promises'
const studio=await readFile(new URL('../../index.html',import.meta.url),'utf8')
if(!studio.includes('Karska Basin XL')||!studio.includes('data-karska-xl')||!studio.includes('data-studio>')||!studio.includes('"ridgeline.'))
  throw Error('Rebuild Ghost Studio before packaging Karska Basin XL.')
const html=studio.replace('data-studio>','data-studio data-karska-xl>')
  .replace('<title>Ghost Studio · Ghost Commander</title>','<title>Karska Basin XL · Ghost Studio</title>')
  .replaceAll('"ridgeline.','"karskaBasinXL.')
await writeFile(process.argv[2]??'Karska-Basin-XL.html',html)
