// Inspect surface repetition with a fixed camera, fixed time and hidden grass.
// Requires the QA fixture from build:qa and the locked Playwright package.
import {createRequire} from 'node:module'
import {mkdirSync,writeFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {emptyMap} from '../../../ridgeline/src/world.js'
import {environmentDefaults} from '../../../ridgeline/src/environment.js'
import {theaterDefaults} from '../../../ridgeline/src/theater.js'

const require=createRequire(new URL('../../../ridgeline/package.json',import.meta.url))
const {chromium}=require('playwright')
const out=process.argv[2]
if (!out) throw Error('Provide a fresh output folder as the first argument.')
mkdirSync(out)
const source=fileURLToPath(new URL('../../../ridgeline/tests/fixture.html',import.meta.url))
// Use an open backdrop and a plane so slopes and grass cannot mask repeats.
const map={
  ...emptyMap(), version:4, environment:{...environmentDefaults,backdrop:'open'},
  theater:{...theaterDefaults,region:'forest'}, landform:{size:320,base:'flat',seed:511,relief:100}
}
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']
})
try {
  for (const mode of ['cpu','enhanced','native']) {
    const page=await browser.newPage({viewport:{width:1152,height:864}})
    const errors=[]
    page.on('pageerror',e=>errors.push(String(e)))
    await page.route('https://tiling.test/',r=>r.fulfill({path:source,contentType:'text/html'}))
    await page.addInitScript(()=>{
      window.requestAnimationFrame=()=>0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:8})
    })
    await page.goto('https://tiling.test/')
    await page.evaluate(({map,mode})=>{
      const g=window.g=testGame
      g.input.unlocked=true
      Object.assign(g.settings,{
        backend:mode==='cpu'?'cpu':'gpu',quality:mode==='enhanced'?'enhanced':'native',
        adaptive:false,motion:false,mute:true,assetQuality:'high'
      })
      g.start(map)
      const v=window.v=g.view
      Object.defineProperty(v.gun,'visible',{get(){return false},set(value){},configurable:true})
      // A camera clone prevents the normal player view update from moving the probe.
      window.snap=(y,angle)=>{
        const camera=v.camera,observer=camera.clone()
        observer.position.set(54.91,y,41.71)
        observer.rotation.set(-angle,0,0,'YXZ')
        const position=observer.position.clone(),rotation=observer.quaternion.clone()
        observer.updateMatrixWorld=function(force){
          this.position.copy(position)
          this.quaternion.copy(rotation)
          camera.updateMatrixWorld.call(this,force)
        }
        try {
          v.camera=observer
          v.env.cover.grass.visible=false
          v.render(0,g.input.sample(0))
          return [v.canvas.toDataURL(),v.canvas.width,v.canvas.height,observer.fov,
                  !!v.renderer.software,v.env.cover.grass.visible,v.gun.visible]
        } finally {v.camera=camera}
      }
    },{map,mode})
    await page.waitForFunction(()=>v.env.surface.userData.ready &&
      v.env.uniforms.fieldAtlas.value.userData.ready &&
      v.env.sky.material.uniforms.skyMap.value.image?.width &&
      v.env.terrain.material.uniforms.ground.value.image?.width,undefined,{polling:100})
    for(const [name,y,angle] of [['top',10,Math.PI/2],['close',1.72,.56]]){
      const [data,...meta]=await page.evaluate(([y,angle])=>snap(y,angle),[y,angle])
      assert.deepEqual(meta,[1152,864,67,mode==='cpu',false,false])
      const file=join(out,mode+'-'+name+'.png')
      writeFileSync(file,Buffer.from(data.split(',')[1],'base64'),{flag:'wx'})
      console.log('Forest',mode,name,file)
    }
    assert.deepEqual(errors,[])
    await page.close()
  }
} finally {await browser.close()}
