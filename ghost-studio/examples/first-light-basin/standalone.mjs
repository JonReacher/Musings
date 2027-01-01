// Start on the basin in a fresh profile, leaving the main Studio library
// and its autosaved draft untouched even when served from the same origin.
import {readFile,writeFile} from 'node:fs/promises'
const studio=await readFile(new URL('../../index.html',import.meta.url),'utf8')
if(!studio.includes('Karska Basin')||!studio.includes('data-basin')||!studio.includes('data-studio>')||!studio.includes('"ridgeline.'))
  throw Error('Rebuild Ghost Studio before packaging Karska Basin.')
const html=studio.replace('data-studio>','data-studio data-basin>')
  .replace('<title>Ghost Studio · Ghost Commander</title>','<title>First Light · Karska Basin · Ghost Studio</title>')
  .replaceAll('"ridgeline.','"firstLightBasin.')
await writeFile(process.argv[2]??'First-Light-Karska-Basin.html',html)
