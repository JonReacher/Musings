import {GraphicsRecovery,FrameBudget,pixels,renderScale,effectiveQuality} from '../../src/index.js'
import {camera} from './math.js'
import {drawSky,skyMap} from './sky.js'
import {makeScene} from './landscape.js'
import {Software} from './software.js'
import {WebGL} from './webgl.js'

export class Viewport {
  constructor(element,settings,onFallback){
    this.el=element
    this.settings=settings
    this.onFallback=onFallback
    this.sky=element.querySelector('canvas').getContext('2d',{alpha:false})
    this.recovery=new GraphicsRecovery('ghostengine.dashboard.recovery.v1')
    this.select()
  }
  select(retry=false){
    this.recovery.end()
    this.renderer?.dispose()
    this.canvas?.remove()
    const s=this.settings
    let canvas=document.createElement('canvas')
    let renderer
    if(s.backend!=='cpu'){
      if(retry)this.recovery.retry()
      this.recovery.begin()
      if(!this.recovery.reason){
        try{
          renderer=new WebGL(canvas,s.backend==='gpu',s.quality==='enhanced',
            ()=>this.fallback('WebGL context lost'))
        }catch(e){
          this.recovery.fail(e.message)
          canvas=document.createElement('canvas')
        }
      }
    }
    this.renderer=renderer||new Software(canvas)
    this.canvas=canvas
    canvas.id='world'
    this.el.appendChild(canvas)
    this.resetBudget()
  }
  fallback(reason){
    if(this.renderer.software)return
    this.recovery.fail(reason)
    this.select()
    this.onFallback(reason)
  }
  resetBudget(){
    const r=this.renderer
    this.budget=new FrameBudget(!!r.driver&&!r.emulated)
    this.budget.configure(this.settings,r.software,r.wasm)
    this.skyKey=null
    this.resetTiming()
  }
  resetTiming(){
    this.renderer.resetTiming?.()
    this.timed=0
  }
  get quality(){return effectiveQuality(this.settings.quality,this.renderer.software)}
  get gpu(){return this.renderer.timer?.stats('scene')}
  get triangles(){return this.scene.mesh.count+this.scene.moving.count}
  render(pose,time,interval,benchmark){
    const s=this.settings, r=this.renderer, sw=r.software
    const pixelLimit=pixels[sw?'software':'webgl'][this.quality]
    // A requested benchmark target is a reference viewport. The engine
    // still applies its quality-specific budget and adaptive resolution.
    const [cssW,cssH,dpr]=benchmark?.run.config.viewport??
      [Math.max(1,this.el.clientWidth),Math.max(1,this.el.clientHeight),window.devicePixelRatio]
    const scale=renderScale(cssW,cssH,dpr,pixelLimit,this.budget.factor)
    const w=Math.max(1,Math.round(cssW*scale)),h=Math.max(1,Math.round(cssH*scale))
    const cam=camera(pose,w,h)
    if(w!==this.canvas.width||h!==this.canvas.height){
      for(const layer of [this.sky.canvas,this.canvas]){
        layer.width=w;layer.height=h
      }
      this.skyKey=null
    }
    const key=[s.scene,s.time,s.fog,s.trees,this.quality].join('/')
    const changed=key!==this.sceneKey
    if(changed){
      this.scene=makeScene({...s,quality:this.quality})
      this.sceneKey=key
      if(this.skyTime!==s.time){
        this.map=skyMap(s.time)
        this.skyTime=s.time
        this.skyKey=null
      }
      this.budget.resetClock()
    }
    const start=performance.now()
    const skyKey=[cam.yaw,cam.pitch].join('/')
    if(this.skyKey!==skyKey){
      drawSky(this.sky,this.map,cam,s.time)
      this.skyKey=skyKey
    }
    this.scene.update(time)
    // Bound the live timer's sample storage. Benchmark runs get a fresh timer.
    if(!benchmark&&!sw&&++this.timed>1800)this.resetTiming()
    let reused=false
    try{
      reused=r.render(this.scene,cam,s.wire)
    }catch(e){
      if(sw)throw e
      this.fallback(e.message)
      return null
    }
    const cpu=performance.now()-start
    if(!sw)this.recovery.presented()
    if(this.budget.sample(interval/1000,cpu,s,sw,r.wasm,reused)){
      this.fallback('WebGL frame budget exceeded')
      return null
    }
    return {cpu,w,h,changed}
  }
  snapshot(){
    // Capture in the same frame as the WebGL draw. No persistent GPU buffer.
    const image=document.createElement('canvas')
    image.width=this.canvas.width
    image.height=this.canvas.height
    const ctx=image.getContext('2d')
    ctx.drawImage(this.sky.canvas,0,0)
    ctx.drawImage(this.canvas,0,0)
    return image
  }
}
