import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import asc from 'assemblyscript/asc'

const root=fileURLToPath(new URL('.',import.meta.url))
const read=name=>readFile(root+name,'utf8')
const engine=JSON.parse(await read('../package.json'))
const kernel=await asc.compileString({
  'raster.ts':await read('src/raster.ts'),
  'memory.ts':await read('src/memory.ts')
},{optimizeLevel:3,runtime:'stub',noAssert:true})
if(kernel.error)throw Error(kernel.stderr.toString())

const {outputFiles}=await build({
  absWorkingDir:root, resolveExtensions:['.js','.ts'],
  bundle:true, minify:true, target:'es2022', write:false,
  entryPoints:['src/app.js','src/style.css'], outdir:'bundle',
  loader:{'.woff2':'dataurl'},
  define:{
    __GHOSTENGINE_VERSION__:JSON.stringify(engine.version),
    __KERNEL__:JSON.stringify(Buffer.from(kernel.binary).toString('base64'))
  }
})
const get=ext=>outputFiles.find(f=>f.path.endsWith(ext)).text.trimEnd()
const notices=await Promise.all(['lucide','@fontsource-variable/inter','@fontsource-variable/jetbrains-mono']
  .map(name=>read('node_modules/'+name+'/LICENSE')))
const html=(await read('src/index.html'))
  .replace('<!-- css -->',()=>'<style>'+get('.css')+'</style>')
  .replace('<!-- js -->',()=>'<script>'+get('.js').replaceAll('</script','<\\/script')+'</script>')
  .replace('<!-- licenses -->',()=>'<!--\n'+notices.join('\n').replace(/[ \t]+$/gm,'')+'\n-->')
if(process.argv.includes('--check')){
  if(await read('../index.html')!==html)throw Error('GhostEngine/index.html is stale. Run npm run build in GhostEngine/dashboard.')
}else await writeFile(root+'../index.html', html)
console.log('GhostEngine dashboard '+(process.argv.includes('--check')?'verified':'bundled')+' ('+Math.round(Buffer.byteLength(html)/1024)+' KiB)')
