// Compare QA fixtures at a fixed high-resolution WebGL workload. The real
// draws give counts and images. The timed loop isolates JS preparation,
// excluding both GPU work and command submission. These are NOT FPS tests.
import assert from 'node:assert/strict'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join,resolve} from 'node:path'
import {parseArgs} from 'node:util'
import {chromium} from 'playwright'
import {distribution} from '../src/benchmark.js'

const path=file=>fileURLToPath(new URL(file,import.meta.url))
const {values:opt}=parseArgs({options:{
  file:{type:'string',default:path('fixture.html')},out:{type:'string',default:'reports/terrain-gl'},
  frames:{type:'string',default:'140'},sweep:{type:'string',default:'0'},
  'no-multi':{type:'boolean',default:false},
  'reference-lighting':{type:'boolean',default:false}
}})
const count=Number(opt.frames),sweep=Number(opt.sweep)
if(!Number.isInteger(count)||count<10||count>3000)throw Error('Use 10 to 3000 preparation frames per view')
if(!Number.isInteger(sweep)||sweep<0||sweep>600)throw Error('Use 0 to 600 WebGL frames per view')
const map=JSON.parse(readFileSync(path('../../ghost-studio/examples/larkspur-pass/larkspur-pass.json')))
// Only the pinned terrain comparison needs the pre-grade palette.
if(opt['reference-lighting'])delete map.environment.colorGrade
const {x,z}=map.items.find(o=>o.k==='prisoner')
const shots={
  larkspur:[
    ['shore',3,65,0],['village',-8,-4,4],['ridge',-54,-64,48],['east',-27,-96,72],
    ['tent',x-1,z+.75,350],['door',x-1,z+.75,210],['extract',6,-142,214]
  ],
  first:[['overlook',0,70,0],['chapel',-12,31,12],['road',-19,-48,207]]
}
const viewport={width:1536,height:779},deviceScaleFactor=1.25
const report={viewport,deviceScaleFactor,framesPerView:count,sweepFramesPerView:sweep,scenes:{}}
mkdirSync(opt.out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  report.chromium=browser.version()
  const page=await browser.newPage({viewport,deviceScaleFactor})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
  await page.route('https://ridgeline.test/',r=>r.fulfill({path:resolve(opt.file),contentType:'text/html'}))
  await page.addInitScript(disable=>{
    window.requestAnimationFrame=()=>0
    if(disable){
      const p=WebGL2RenderingContext.prototype,get=p.getExtension
      p.getExtension=function(name){return name==='WEBGL_multi_draw'?null:get.call(this,name)}
    }
  },opt['no-multi'])
  await page.goto('https://ridgeline.test/')
  for(const [key,views] of Object.entries(shots)){
    const config=await page.evaluate(map=>{
      const g=window.g=testGame
      Object.assign(g.settings,{backend:'gpu',quality:'enhanced',adaptive:false,assetQuality:'high',motion:false,mute:true})
      g.input.unlocked=true
      g.start(map||g.original)
      const v=window.v=g.view,r=window.r=v.renderer,s=window.s=g.sim,p=window.p=s.players[0]
      if(r.software)throw Error('WebGL 2 unavailable')
      const gl=window.gl=r.getContext(),write=gl.bufferSubData.bind(gl),upload=gl.uniform4fv.bind(gl)
      const allocate=gl.bufferData.bind(gl)
      window.bytes=window.vectors=window.allocated=0
      gl.bufferData=(target,data,...args)=>{
        window.allocated+=typeof data==='number'?data:data?.byteLength||0
        return allocate(target,data,...args)
      }
      gl.bufferSubData=(target,start,data,offset,length)=>{
        window.bytes+=length?length*data.BYTES_PER_ELEMENT:data.byteLength
        return write(target,start,data,offset,length)
      }
      gl.uniform4fv=(location,data,...args)=>{
        window.vectors+=data.byteLength
        return upload(location,data,...args)
      }
      const team=window.team=s.friendlies.filter(u=>u!==p&&u!==s.prisoner).slice(0,4)
      const offsets=[[-1.7,3.4],[1.5,4.6],[-2.1,7.1],[2.2,8.7]]
      window.place=([,x,z,deg])=>{
        const a=deg*Math.PI/180
        Object.assign(p,{x,z,yaw:a,pitch:0})
        Object.assign(g.input,{yaw:a,pitch:0})
        for(const [i,u] of team.entries()){
          const [right,along]=offsets[i]
          Object.assign(u,{x:x+Math.sin(a)*along+Math.cos(a)*right,z:z-Math.cos(a)*along+Math.sin(a)*right,
            yaw:a+.2*i,moving:.7})
        }
        v.remember()
      }
      return {name:s.map.name,assets:v.env.assetQuality,quality:v.quality,multi:!!gl.getExtension('WEBGL_multi_draw'),
        width:v.canvas.width,height:v.canvas.height,squad:team.length}
    },key==='first'?null:map)
    assert.deepEqual([config.width,config.height,config.squad,config.quality,config.assets],[1920,974,4,'enhanced','high'])
    if(opt['no-multi'])assert.equal(config.multi,false)
    await page.waitForFunction(()=>v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&
      v.env.sky.material.uniforms.skyMap.value.image?.width&&v.env.terrain.material.uniforms.ground.value.image?.width,
      undefined,{polling:50,timeout:30000})
    const scene=report.scenes[key]={...config,views:{}}
    for(const pos of views){
      const {picture,...stats}=await page.evaluate(pos=>{
        place(pos)
        const i=g.input.sample(0)
        v.render(0,i)
        window.bytes=window.vectors=window.allocated=0
        v.render(0,i)
        if(v.renderer!==r||gl.getError())throw Error('WebGL draw failed')
        const {calls,triangles}=r.info.render
        return {calls,triangles,bufferDataBytes:allocated,bufferSubDataBytes:bytes,uniform4fvBytes:vectors,picture:v.canvas.toDataURL()}
      },pos)
      const name=pos[0]
      writeFileSync(join(opt.out,key+'-'+name+'.png'),Buffer.from(picture.split(',')[1],'base64'))
      scene.views[name]=stats
      console.log(key,name,stats.calls,'calls,',stats.triangles,'triangles,',stats.bufferSubDataBytes,'buffer bytes,',stats.uniform4fvBytes,'vec4 bytes')
    }
    const {times,poses,moving}=await page.evaluate(({views,count,sweep})=>{
      // No pending readback or terrain bake in the timed loop.
      const original=v.drawWebGL
      v.drawWebGL=()=>{}
      const run=(n,moving=null)=>{
        const times=[],poses=[]
        for(const pos of views){
          place(pos)
          const a=p.yaw,input=g.input.sample(0)
          for(let j=0;j<n;j++){
            const t=j/n
            input.yaw=p.yaw=g.input.yaw=a+Math.sin(t*5.74)*.15
            p.x=pos[1]+Math.sin(t*3)*.39
            p.z=pos[2]+Math.cos(t*3)*.43
            for(const [k,u] of team.entries()){
              u.moving=.8-.1*k;u.yaw=a+.14*(k+1)+t*.8
              u.x+=.012*Math.cos(t*3);u.z+=.012*Math.sin(t*4)
            }
            if(moving)window.bytes=window.vectors=window.allocated=0
            const start=performance.now()
            v.render(1/60,input,0,0,1,true)
            if(moving){
              const {calls,triangles}=r.info.render
              if(v.renderer!==r)throw Error('WebGL renderer switched during the sweep')
              moving.push({view:pos[0],calls,triangles,bufferDataBytes:allocated,bufferSubDataBytes:bytes,uniform4fvBytes:vectors})
            }else times.push(performance.now()-start)
            if(j===3||j===n-1)poses.push([pos[0],v.camera.position.toArray(),v.camera.rotation.toArray(),
              v.people.filter(a=>a.root.visible).map(a=>[a.id,a.level,a.root.position.x,a.root.rotation.y,a.palette[4]])])
          }
        }
        return {times,poses}
      }
      let prep
      try{run(35);run(20);prep=run(count)}finally{v.drawWebGL=original}
      // Keep command and transfer counts separate from the preparation
      // timing. Include the first frame at each change of location.
      if(sweep){
        const frames=[]
        const {poses}=run(sweep,frames)
        if(gl.getError())throw Error('WebGL error during the sweep')
        prep.moving={frames,poses}
      }
      return prep
    },{views,count,sweep})
    scene.preparationMs=distribution(times)
    scene.samples=times.length
    scene.poses=poses
    console.log(key,'scene preparation, ms',scene.preparationMs)
    if(moving){
      assert.equal(moving.frames.length,views.length*sweep)
      const mean=name=>Math.round(moving.frames.reduce((n,f)=>n+f[name],0)/moving.frames.length)
      const fields=['calls','triangles','bufferDataBytes','bufferSubDataBytes','uniform4fvBytes']
      const average=Object.fromEntries(fields.map(k=>[k,mean(k)]))
      scene.moving={...moving,average}
      console.log(key,'moving WebGL means',average)
    }
    await page.evaluate(()=>{g.leave();g.disposeView()})
  }
  assert.deepEqual(errors,[])
  writeFileSync(join(opt.out,'profile.json'),JSON.stringify(report,null,2)+'\n')
}finally{await browser.close()}
