import {bakeUniform} from './bake-uniform.mjs'
import {packUniform,filterUniform} from './pack-uniform.mjs'
import asc from 'assemblyscript/asc'
import * as esbuild from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
import {deflateRawSync} from 'node:zlib'
import {replacements} from './tools/equipment.mjs'
const qa=process.argv.includes('--qa')
const inspector=process.argv.includes('--inspector')
const siesta=process.argv.includes('--siesta')&&!qa&&!inspector
const output=inspector?'tests/inspector.html':qa?'tests/fixture.html':siesta?'Siesta-Village.html':'index.html'
const define={__QA__:String(qa),__EQUIPMENT__:JSON.stringify(await replacements())}
// Embed the one optional studio worker in the offline game. The same
// rasterizer stays available on the main thread when workers are blocked.
if(!inspector){
  const worker=await esbuild.build({entryPoints:['src/studio-worker.js'],bundle:true,format:'iife',
    platform:'browser',target:'es2020',minify:true,write:false})
  define.__STUDIO_WORKER__=JSON.stringify(worker.outputFiles[0].text)
}
const uniforms={
  name:'uniforms',
  setup(build){
    build.onLoad({filter:/alpine-soldier\.glb$/},async a=>{
      const uniform=await packUniform(bakeUniform(await readFile(a.path)))
      return {contents:deflateRawSync(filterUniform(uniform),{level:9}),loader:'binary'}
    })
  }
}
const pixelsPlugin={
  name:'pixel-kernel',
  setup(build){
    build.onResolve({filter:/pixels\.ts(\?simd)?$/},args=>({path:args.path,namespace:'raster'}))
    build.onLoad({filter:/.*/,namespace:'raster'},async args=>{
      // The same source produces an optimized SIMD kernel and a portable
      // scalar kernel for WebAssembly implementations without SIMD.
      const enable=args.path.endsWith('?simd')?['simd']:[]
      const result=await asc.compileString(await readFile('src/pixels.ts','utf8'),{optimizeLevel:3,runtime:'stub',noAssert:true,enable})
      if(result.error)throw Error(result.stderr.toString())
      return {contents:result.binary,loader:'binary'}
    })
  }
}
const [markup,css,js]=await Promise.all([
  readFile(inspector?'tools/operator/inspect.html':'src/template.html','utf8'),
  esbuild.build({entryPoints:[inspector?'tools/operator/inspect.css':'src/style.css'],bundle:true,write:false,minify:true,loader:{'.webp':'dataurl','.woff2':'dataurl'}}),
  esbuild.build({entryPoints:[inspector?'tools/operator/inspect.js':'src/main.js'],define,plugins:[pixelsPlugin,uniforms],format:'iife',platform:'browser',target:'es2020',bundle:true,minify:true,write:false,legalComments:'inline',loader:{'.webp':'dataurl','.mp3':'dataurl'}})
])
const licenses=await Promise.all(['three','fflate','peerjs','@fontsource/anton','@fontsource/ibm-plex-mono','@fontsource/barlow-condensed','@fontsource/barlow','@msgpack/msgpack','eventemitter3','peerjs-js-binarypack','webrtc-adapter'].map(async name=>name+'\n'+await readFile('node_modules/'+name+'/LICENSE'+(name==='webrtc-adapter'?'.md':''),'utf8')))
licenses.unshift(await readFile('assets/CREDITS.txt','utf8'))
const page=siesta?markup.replace('<html lang="en">','<html lang="en" data-mission="siesta">')
  .replace('<title>Ghost Commander · Tactical Co-op</title>','<title>Siesta Village · Ghost Commander</title>'):markup
const out=page.replace('/*STYLE*/',()=>css.outputFiles[0].text).replace('/*CODE*/',()=>js.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('<!--NOTICES-->',()=>'<!--\n'+licenses.join('\n\n').replaceAll('--','—')+'\n-->')
await writeFile(output,out)
console.log('Built standalone '+output+'  '+(Buffer.byteLength(out)/1048576).toFixed(2)+' MiB')
// Ship the exact same editor, controls and offline playtest in both pages.
if(output==='index.html'){
  const studio=out.replace('<html lang="en">','<html lang="en" data-studio>')
    .replace('<title>Ghost Commander · Tactical Co-op</title>','<title>Ghost Studio · Ghost Commander</title>')
    .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="Create, edit and playtest Ghost Commander missions.">')
  await writeFile('../ghost-studio/index.html',studio)
  console.log('Built standalone ../ghost-studio/index.html')
}
