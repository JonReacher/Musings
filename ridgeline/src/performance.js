// A positive match avoids compiling the WebGL programs on emulated drivers.
// Some browsers omit the name. Measure actual frames as a second check.
export function emulated(name){
  return /swiftshader|llvmpipe|lavapipe|softpipe|swrast|software (?:renderer|rasterizer|adapter)|microsoft basic render|\bwarp\b/i.test(name)
}

export const PRESETS={low:'Performance',medium:'Balanced',high:'High',native:'High · Fast',enhanced:'Enhanced'}
// Enhanced uses WebGL shaders. If recovery changes backends, keep the
// software detail budget, worker and HUD in sync without rewriting options.
export function effectiveQuality(quality,software){
  if(software&&quality==='enhanced')return 'native'
  return Object.hasOwn(PRESETS,quality)?quality:'medium'
}
// High · Fast retains the same pixel ceiling even after switching renderers.
// At 1920 × 974 and DPR 1 a locked run draws one pixel per CSS pixel.
export const pixels={
  webgl:{low:960*540,medium:1280*720,high:1920*1080,native:1920*1080,enhanced:1920*1080},
  software:{low:768*432,medium:960*540,high:1280*720,native:1920*1080}
}

// Scale the pixel budget before applying the native-resolution ceiling.
// A small window already under budget should stay at full resolution.
export function renderScale(width,height,dpr,budget,factor){
  return Math.min(dpr,Math.sqrt(budget/Math.max(1,width*height))*factor)
}

// Project a standing operator at the live lens and internal resolution.
// A narrow field of view (sight or binoculars) brings back the fine mesh.
// Different entry and exit distances keep a planted unit from changing
// meshes repeatedly as the camera bobs or the frame budget adjusts.
export function operatorRanges(height,fov,software,quality,out){
  const pixels=height*.88/Math.tan(fov*Math.PI/360)
  const budget=quality==='low'?.84:quality==='high'||quality==='enhanced'?1.10:1
  out.near=(pixels*budget/(software?246:176))**2
  out.mid=(pixels*budget/(software?59:48))**2
  return out
}

export function operatorLevel(range2,previous,ranges){
  if(range2<ranges.near*(previous===0?1.16:previous<0?1:.93))return 0
  return range2<ranges.mid*(previous<0?1:previous<=1?1.16:.93)?1:2
}

// A steady 20 ms workload can produce a mix of 16.7 and 33.3 ms intervals.
// Use time over a window, plus draw time on the synchronous CPU path.
export class FrameBudget {
  constructor(namedGPU=false){this.namedGPU=namedGPU;this.reset()}
  reset(){
    this.factor=1;this.detail=this.simple=false
    this.resetClock()
  }
  // High · Fast on Wasm spends spare time on detail above a playable
  // 30 FPS, including after Automatic hands a stalled WebGL scene to it.
  // Seed by pixel area so wide and tall windows get the same workload.
  configure(settings,software,hasWasm){
    const adaptive=!!(software&&settings?.adaptive&&effectiveQuality(settings.quality,true)==='native')
    const detail=adaptive&&hasWasm,simple=adaptive&&!hasWasm
    if(this.detail!==detail||this.simple!==simple){
      this.detail=detail
      this.simple=simple
      // A sandbox that disallows Wasm should not start the JavaScript
      // compatibility renderer at a full two million pixels.
      this.factor=detail?896/1920:simple?512/1920:1
      this.resetClock()
    }
  }
  resetClock(){
    this.frames=0;this.time=0;this.work=0;this.fastWindows=0;this.expensive=0
    this.stalls=0;this.slow=0;this.late=0;this.overloaded=0;this.warm=true
  }
  sampleDetail(seconds,renderMs,reusedScene){
    // Cached backdrops are not a useful estimate of turning or walking
    // cost. A still camera must never keep ratcheting up the resolution.
    if(reusedScene)return
    this.frames++
    this.time+=Math.min(.06,seconds)
    this.work+=Math.min(60,renderMs)
    if(renderMs>30)this.expensive++
    if(this.time<.5||this.frames<10)return
    const interval=this.time*1000/this.frames,work=this.work/this.frames
    const missed=this.expensive>=this.frames*.2
    const steady=this.expensive<this.frames*.1
    this.frames=this.time=this.work=this.expensive=0
    // Widths refer to equivalent 16:9 areas. Step between stable levels
    // instead of chasing each individual 16.7 / 33.3 ms display interval.
    const width=Math.round(this.factor*1920)
    let next=width
    // The simulation, HUD and browser can push the total interval well
    // past budget even if the world alone takes slightly under 30 ms.
    const pressure=work>24&&interval>38
    if(pressure||missed&&(work>26&&interval>34||width>896&&work>24&&interval>31)){
      this.fastWindows=0
      if(width>832){
        next=Math.max(832,width-(work>42?256:work>32?128:64))
      }else if(work>33&&interval>40){
        // Only give up the normal detail floor under sustained overload.
        if(++this.overloaded>=2)next=Math.max(512,width-64)
      }else this.overloaded=0
    }else{
      this.overloaded=0
      const recover=width<896
      const limit=width<832?26:recover?24:18
      if(work<limit&&interval<35&&(recover?!missed:steady)){
        if(++this.fastWindows>=(recover?2:3))next=Math.min(1920,width+(work<12?128:64))
      }else this.fastWindows=0
    }
    if(next!==width){
      this.factor=next/1920
      this.fastWindows=this.overloaded=0
      this.warm=true // discard the first sample after reallocating the canvas
    }
  }
  sample(seconds,renderMs,settings,software,hasWasm=true,reusedScene=false){
    this.configure(settings,software,hasWasm)
    if(!settings.adaptive)this.factor=1
    if(this.warm||seconds<=0){
      this.warm=false
      return false
    }
    if(this.detail){
      this.sampleDetail(seconds,renderMs,reusedScene)
      return false
    }
    if(this.simple&&reusedScene)return false
    // Honor fixed WebGL even on slower devices. Only abandon it after
    // repeated near-freezes or four continuous seconds at 10 FPS or worse.
    // Cap each interval so that a single long upload cannot trip the guard.
    if(!software&&!settings.adaptive&&settings.backend==='gpu'){
      this.stalls=seconds>=.75?this.stalls+1:0
      this.time=seconds>=.1?this.time+Math.min(seconds,1):0
      return this.stalls>=3||this.time>=4
    }
    const canSwitch=!software
    if(canSwitch){
      this.stalls=seconds>.25?this.stalls+1:0
      this.slow=seconds>.085?this.slow+1:0
      this.late=seconds>.038?this.late+1:0
      // Expensive first uploads can queue several slow presents. Try a
      // smaller framebuffer before abandoning an otherwise usable GPU.
      // Keep the short escape for a masked, CPU-emulated WebGL context.
      if(this.stalls>=(settings.adaptive&&this.namedGPU?4:2)||this.slow>=6)return true
      if(settings.adaptive&&this.factor>.65&&(this.slow===2||this.late===4)){
        this.factor=this.slow>=2?.65:Math.max(.65,this.factor-.22)
        this.frames=this.time=this.work=this.fastWindows=0
        return false
      }
    }
    if(!settings.adaptive&&!canSwitch)return false
    this.frames++
    this.time+=Math.min(.12,seconds)
    this.work+=Math.min(100,renderMs)
    // Downscale early only if both CPU work and presentation are slow.
    // One expensive upload cannot trigger the shortcut. Recovery still
    // uses the longer, normal windows.
    if(software&&renderMs>18)this.expensive++
    const heavy=this.expensive>=4&&this.work/this.frames>19.5&&this.time/this.frames>.023
    if(this.frames<(heavy?6:8)||(!heavy&&this.time<.6))return false
    const interval=this.time*1000/this.frames
    const cpu=this.work/this.frames
    this.frames=this.time=this.work=this.expensive=0
    const floor=this.simple?512/1920:software?(settings.quality==='high'?.625:settings.quality==='low'?.75:2/3):.65
    // Give resolution scaling a chance first. At the floor, recover from
    // prolonged sub-25 FPS even if this driver didn't hit the stall limits.
    const atLimit=!settings.adaptive||this.factor<=floor
    this.overloaded=atLimit&&interval>(software?35:40)?this.overloaded+1:0
    if(canSwitch&&hasWasm&&this.overloaded>=3)return true
    if(!settings.adaptive)return false

    // Some power-saving displays cap animation at 30 Hz. A cheap software
    // frame on a capped display doesn't get faster by taking pixels away.
    const capped=software&&cpu<12&&interval>=30&&interval<=35
    const cost=software?Math.max(cpu*1.18,capped?1000/60:interval):interval
    // Dip below the normal floor only under sustained pressure, e.g. when
    // a policy disables Wasm. Restore the regular budget once load eases.
    if(software&&this.overloaded>=2&&cpu>25){
      const budget=pixels.software[effectiveQuality(settings.quality,true)]
      const minimum=Math.sqrt((hasWasm?480*270:384*216)/budget)
      this.factor=Math.max(minimum,this.factor-(hasWasm?.07:.12))
      this.fastWindows=0
    }else if(this.factor<floor&&cost<27){
      if(++this.fastWindows>=2){this.factor=Math.min(floor,this.factor+.04);this.fastWindows=0}
    }else if(cost>19.5){
      const step=cost>35?.18:cost>24?.105:.055
      if(this.factor>floor)this.factor=Math.max(floor,this.factor-step)
      this.fastWindows=0
    }else if(cost<17.6&&(!software||cpu<12.5)){
      if(++this.fastWindows>=3){
        this.factor=Math.min(1,this.factor+.05);this.fastWindows=0
      }
    }else this.fastWindows=0
    return false
  }
}
