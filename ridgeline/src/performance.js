// A positive match avoids compiling the WebGL programs on emulated drivers.
// Some browsers omit the name. Measure actual frames as a second check.
export function emulated(name){
  return /swiftshader|llvmpipe|lavapipe|softpipe|swrast|software (?:renderer|rasterizer|adapter)|microsoft basic render|\bwarp\b/i.test(name)
}

export const pixels={
  webgl:{low:960*540,medium:1280*720,high:1920*1080},
  software:{low:768*432,medium:960*540,high:1280*720}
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
  const budget=quality==='low'?.84:quality==='high'?1.10:1
  out.near=(pixels*budget/(software?214:176))**2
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
  constructor(){this.reset()}
  reset(){
    this.factor=1
    this.resetClock()
  }
  resetClock(){
    this.frames=0;this.time=0;this.work=0;this.fastWindows=0
    this.stalls=0;this.slow=0;this.overloaded=0;this.warm=true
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
      if(this.stalls>=2||this.slow>=6)return true
    }
    if(!settings.adaptive&&!canSwitch)return false
    this.frames++
    this.time+=Math.min(.12,seconds)
    this.work+=Math.min(100,renderMs)
    // For a moving view that's already missing 30 Hz, spend no more than a
    // handful of expensive frames at the old size. An isolated stall can't
    // trigger this shortcut. Recovery uses the longer, normal windows.
    const heavy=software&&this.work/this.frames>27&&this.time/this.frames>.034
    if(this.frames<(heavy?6:8)||(!heavy&&this.time<.6))return false
    const interval=this.time*1000/this.frames
    const cpu=this.work/this.frames
    this.frames=this.time=this.work=0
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
