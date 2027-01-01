// Optional two-file distribution for hosts with a per-file size limit.
// Run after node build.mjs --commander. Keep the game's data URLs, even
// on file:// where a fetch of a sibling MP3 or a texture read can fail.
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const root=new URL('../',import.meta.url)
const index=new URL('index.html',root)
const original=await readFile(index,'utf8')
const voice=await readFile(new URL('assets/gazprimov/briefing.mp3',root),'base64')
const assets=[]
const script=original.match(/<script>([\s\S]*?)<\/script>/)
assert.ok(script&&!original.includes('commander-media.js'),'Rebuild the single-file game first')
const code=script[1].replace(/"data:(?:image\/(?:webp|jpeg)|audio\/mpeg);base64,[A-Za-z0-9+/=]+"/g,literal=>{
  if(literal.startsWith('"data:audio/')&&literal!=='"data:audio/mpeg;base64,'+voice+'"')return literal
  assets.push(literal)
  return 'GC_MEDIA['+(assets.length-1)+']'
})
assert.ok(assets.some(s=>s.startsWith('"data:audio/')),'Missing briefing')
assert.equal(code.replace(/GC_MEDIA\[(\d+)\]/g,(_,i)=>assets[i]),script[1],'Pack must be lossless')
const media='const GC_MEDIA=[\n'+assets.join(',\n')+'\n];\n'
const hash=createHash('sha256').update(media).digest('hex').slice(0,12)
const page=original.replace(script[0],()=>
  '<script src="./commander-media.js?v='+hash+'"></script>\n<script>'+code+'</script>')
for(const data of [page,media])assert.ok(Buffer.byteLength(data)<16*1024*1024,'Package exceeds 16 MiB')
await writeFile(new URL('commander-media.js',root),media)
await writeFile(index,page)
console.log('Packed',assets.length,'embedded assets into commander-media.js')
