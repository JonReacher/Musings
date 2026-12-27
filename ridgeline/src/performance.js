// A positive match avoids compiling the WebGL programs on emulated drivers.
// Some browsers omit the name. Measure actual frames as a second check.
export function emulated(name){
  return /swiftshader|llvmpipe|lavapipe|softpipe|swrast|software (?:renderer|rasterizer|adapter)|microsoft basic render|\bwarp\b/i.test(name)
}

export const PRESETS={low:'Performance',medium:'Balanced',high:'High',native:'High · Fast'}
// High · Fast retains the same pixel ceiling even after switching renderers.
// At 1920 × 974 and DPR 1 a locked run draws one pixel per CSS pixel.
export const pixels={
  webgl:{low:960*540,medium:1280*720,high:1920*1080,native:1920*1080},
  software:{low:768*432,medium:960*540,high:1280*720,native:1920*1080}
}

// Scale the pixel budget before applying the native-resolution ceiling.
// A small window already under budget should stay at full resolution.
export function renderScale(width,height,dpr,budget,factor){
  return Math.min(dpr,Math.sqrt(budget/Math.max(1,width*height))*factor)
}

// A steady 20 ms workload can produce a mix of 16.7 and 33.3 ms intervals.
// Use time over a window, plus draw time on the synchronous CPU path.
export class FrameBudget {
  constructor(namedGPU=false){this.namedGPU=namedGPU;this.reset()}
  reset(){
    this.factor=1
    this.resetClock()
  }
  resetClock(){
    this.frames=0;this.time=0;this.work=0;this.fastWindows=0;this.expensive=0
    this.stalls=0;this.slow=0;this.late=0;this.overloaded=0;this.warm=true
  }
  sample(seconds,renderMs,settings,software,hasWasm=true){
    if(!settings.adaptive)this.factor=1
    if(this.warm||seconds<=0){
      this.warm=false
      return false
    }
    // Ignore initial compilation and isolated pauses. A fixed WebGL request
    // is an explicit override for inspection and renderer comparisons.
    const canSwitch=!software&&(settings.backend==='auto'||settings.adaptive)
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
    const floor=software?(settings.quality==='high'?.625:settings.quality==='low'?.75:2/3):.65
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
      const budget=pixels.software[settings.quality]||pixels.software.medium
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
