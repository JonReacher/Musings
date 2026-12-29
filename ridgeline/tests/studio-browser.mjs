// Compare the exact stationary pixels from the background and in-page
// renderers, including a mid-render change of weapon and camera.
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('..',import.meta.url))
const studio=(await build({absWorkingDir:root,entryPoints:['src/studio-worker.js'],
  bundle:true,write:false,minify:true})).outputFiles[0].text
const script=(await build({bundle:true,write:false,minify:true,
  define:{__STUDIO_WORKER__:JSON.stringify(studio)},
  stdin:{resolveDir:root,contents:`
    import {drawItem} from './src/armory.js'
    import {configure} from './src/arsenal.js'
    Object.assign(window,{drawItem,configure})`}})).outputFiles[0].text
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  for(const mode of ['worker','missing','blocked']){
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.setContent('<style>canvas{width:620px;height:325px}</style><canvas id="screenA"></canvas><canvas id="screenB"></canvas>')
    await page.evaluate(mode=>{
      if(mode==='missing')window.Worker=undefined
      if(mode==='blocked')window.Worker=class {constructor(){throw new Error('Workers blocked')}}
    },mode)
    await page.addScriptTag({content:script})
    const result=await page.evaluate(async mode=>{
      const first=configure('carbine',{optic:'g33',rail:'ngal',finish:'woodland'})
      const last=configure('m17',{optic:'acro',rail:'x400',finish:'desert'})
      const view={angle:.73,tilt:.23,zoom:1.37,assetQuality:'high'}
      const paint=(weapon,options={})=>drawItem(screenA,weapon,{...options,progressive:true})
      const settle=async()=>{
        for(let i=0;i<550&&screenA.dataset.studio==='refining';i++)await new Promise(r=>setTimeout(r,20))
        return screenA.dataset.studio
      }
      const equal=(weapon,opts)=>{
        drawItem(screenB,weapon,opts)
        const data=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data
        const a=data(screenA),b=data(screenB)
        return a.some(n=>n>0)&&a.every((v,i)=>v===b[i])
      }
      const states=[]
      paint(first)
      states.push(await settle())
      const a=equal(first,{})
      if(mode==='worker'){
        paint(last,{part:'rail'})
        paint(first,{lowPower:true})
        paint(last,{...view,moving:true})
        states.push(screenA.dataset.studio)
      }
      paint(last,view)
      states.push(await settle())
      const b=equal(last,view)
      paint(first,{...view,part:'optic'})
      states.push(await settle())
      const c=equal(first,{...view,part:'optic'})
      const sample=assetQuality=>{
        drawItem(screenB,first,{thumbnail:true,assetQuality})
        return screenB.toDataURL()
      }
      const basic=sample('basic')
      const separated=basic!==sample('high')&&basic===sample('basic')
      return {states,identical:a&&b&&c,separated}
    },mode)
    assert.deepEqual(errors,[])
    assert.deepEqual(result.states,mode==='worker'?['ready','moving','ready','ready']:['local','local','local'],mode)
    assert(result.identical,mode+' changed image')
    assert(result.separated,mode+' reused a thumbnail from another asset tier')
    console.log('Armory inspection ·',mode,'· fitted and detached pixels match')
    await page.close()
  }
}finally{await browser.close()}
