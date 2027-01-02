import {bakeUniform} from './bake-uniform.mjs'
import {packUniform,filterUniform} from './pack-uniform.mjs'
import asc from 'assemblyscript/asc'
import * as esbuild from 'esbuild'
import {readFile,writeFile,readdir} from 'node:fs/promises'
import {deflateRawSync} from 'node:zlib'
import {resolve} from 'node:path'
import {replacements} from './tools/equipment.mjs'
const qa=process.argv.includes('--qa')
const inspector=process.argv.includes('--inspector')
const bodycam=process.argv.includes('--bodycam')&&!inspector
const siesta=process.argv.includes('--siesta')&&!qa&&!inspector
const output=inspector?'tests/inspector.html':qa?'tests/fixture.html':bodycam?'Ghost-Commander-Bodycam.html':siesta?'Siesta-Village.html':'index.html'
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
// Only the standalone build substitutes the editor imported by main.js.
// Keep the game's entry point, assets, QA fixture and playable bundle intact.
const studioEditor={
  name:'ghost-studio',
  setup(build){
    build.onResolve({filter:/^\.\/editor\.js$/},args=>{
      if(args.importer===resolve('src/main.js'))return {path:resolve('../ghost-studio/src/editor.js')}
    })
  }
}
const [markup,css]=await Promise.all([
  readFile(inspector?'tools/operator/inspect.html':'src/template.html','utf8'),
  esbuild.build({entryPoints:[inspector?'tools/operator/inspect.css':'src/style.css'],bundle:true,write:false,minify:true,loader:{'.webp':'dataurl','.woff2':'dataurl'}}),
])
const licenses=await Promise.all(['three','fflate','peerjs','@fontsource/anton','@fontsource/ibm-plex-mono','@fontsource/barlow-condensed','@fontsource/barlow','@msgpack/msgpack','eventemitter3','peerjs-js-binarypack','webrtc-adapter'].map(async name=>name+'\n'+await readFile('node_modules/'+name+'/LICENSE'+(name==='webrtc-adapter'?'.md':''),'utf8')))
licenses.unshift(await readFile('assets/CREDITS.txt','utf8'))
const page=bodycam?markup.replace('<html lang="en">','<html lang="en" data-bodycam>')
  .replace('<title>Ghost Commander · Tactical Co-op</title>','<title>Ghost Commander · Bodycam Demo</title>'):
  siesta?markup.replace('<html lang="en">','<html lang="en" data-mission="siesta">')
  .replace('<title>Ghost Commander · Tactical Co-op</title>','<title>Siesta Village · Ghost Commander</title>'):markup
async function campaigns(){
  const names=(await readdir('missions')).filter(name=>name.endsWith('.json')).sort()
  // Share the original rescue with Studio, keeping a single editable source.
  names.push('../../ghost-studio/examples/cinder-lane.json')
  const {checkMission}=await import('./src/world.js')
  define.__CAMPAIGN_IDS__=JSON.stringify(names.map(name=>name.split('/').pop().slice(0,-5)))
  return Promise.all(names.map(async name=>{
    try{return checkMission(JSON.parse(await readFile(resolve('missions',name),'utf8')))}
    catch(e){throw Error('missions/'+name+' · '+e.message)}
  }))
}
async function bundle(filename,studio=false){
  const preview=!studio&&!inspector&&!bodycam
  define.__CAMPAIGN_PREVIEW__=String(preview)
  define.__CAMPAIGN_IDS__='[]'
  define.__CAMPAIGNS__=JSON.stringify(studio||inspector?[]:await campaigns())
  const js=await esbuild.build({entryPoints:[inspector?'tools/operator/inspect.js':'src/main.js'],define,plugins:[pixelsPlugin,uniforms,...(studio?[studioEditor]:[])],
    nodePaths:studio?[resolve('node_modules')]:[],format:'iife',platform:'browser',target:'es2020',bundle:true,minify:true,write:false,legalComments:'inline',loader:{'.webp':'dataurl','.jpg':'dataurl','.mp3':'dataurl'}})
  let html=page,style=css.outputFiles[0].text
  if(preview)style+=(await esbuild.transform(await readFile('src/cinematic.css','utf8'),{loader:'css',minify:true})).code
  if(studio){
    html=html.replace('<html lang="en">','<html lang="en" data-studio>')
      .replace('<title>Ghost Commander · Tactical Co-op</title>','<title>Ghost Studio · Ghost Commander</title>')
      .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="Create, edit and playtest Ghost Commander missions.">')
    style+=(await esbuild.transform(await readFile('../ghost-studio/src/studio.css','utf8'),{loader:'css',minify:true})).code
  }
  const out=html.replace('/*STYLE*/',()=>style).replace('/*CODE*/',()=>js.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('<!--NOTICES-->',()=>'<!--\n'+licenses.join('\n\n').replaceAll('--','—')+'\n-->')
  await writeFile(filename,out)
  console.log('Built standalone '+filename+'  '+(Buffer.byteLength(out)/1048576).toFixed(2)+' MiB')
}
if(output!=='index.html'||!process.argv.includes('--studio'))await bundle(output)
if(output==='index.html'&&!process.argv.includes('--commander'))await bundle('../ghost-studio/index.html',true)
