// Environmental noise only. Build small mono loops at the sound's useful
// bandwidth. Mix two fixed channels even if a town has dozens of fires.
import {bearing,dist2,rng} from './world.js'
import {firesEnabled} from './fire.js'

const rate=22050
export const windGain=.25
// Base recording level, outdoor gusts, speed, sibilance, low rumble.
const climate={
  classic:[.39,0,1,0,0],europe:[.075,.57,.91,.03,.26],
  country:[.37,.29,.84,.041,.02],forest:[.47,.31,1.18,.07,.02],
  alpine:[.19,.59,1.22,.031,.04],snow:[.094,.64,.69,.014,.05],
  desert:[.24,.43,1.14,.13,.04],industry:[.085,.53,.96,.018,.38],
  tropical:[.52,.24,1.4,.093,.05],coast:[.19,.65,1,.045,.097]
}
export function bedGain(theater,night,shelter){
  if(!theater.ambience)return 0
  return climate[theater.region][0]*(night?.65:1)*[1,.7,.39][shelter]
}

// Band-limited wind, a distant industrial thud, the slow wash of breakers
// and brief impulses from burning wood all use the same noise source.
export function noiseLoop(effect,region){
  const [, ,speed,hiss,rumble]=climate[region]
  const fire=effect==='fire',surf=region==='coast',tropical=region==='tropical'
  const length=Math.floor((fire?7.73:12.41)*rate),samples=new Float32Array(length)
  const random=rng(fire?7919:5701)
  let slow=0,medium=0,pop=0,pulse=0,drift=0,gust=0
  for(let i=0;i<length;i++){
    const n=random()*2-1,t=i/rate
    slow+=(n-slow)*.023
    medium+=(n-medium)*.21
    drift+=(random()-.5-drift)*.0007
    gust+=(Math.min(1,Math.abs(104*drift))-gust)*.00044
    let sample
    if(fire){
      if(random()<(3+12*gust)/rate)pop=.25+.62*random()
      pop*=.974
      sample=slow*(.68+gust*.65)+medium*(.16+gust*.31)+n*(.036+pop)
    }else{
      if(random()<.63/rate)pulse=.32+random()*.68
      pulse*=.9999
      const swell=.46+.39*Math.sin(t*speed*1.39+Math.sin(t*.7))+.3*gust
      sample=slow*(.46+swell*.75+rumble*5*pulse)+medium*swell*(surf?.49:.14)+n*hiss*gust
      if(tropical)sample+=(n-medium)*.14*gust*pulse
    }
    // A short ramp at both ends avoids a discontinuity in the loop.
    samples[i]=Math.max(-1,Math.min(1,sample))*Math.min(1,i/256,(length-1-i)/256)
  }
  return samples
}

function loop(ctx,bus,type,region){
  const data=noiseLoop(type,region),source=ctx.createBufferSource()
  const buffer=ctx.createBuffer(1,data.length,rate)
  buffer.getChannelData(0).set(data)
  const level=ctx.createGain(),pan=ctx.createStereoPanner?.(),end=pan??level
  level.gain.value=0
  source.buffer=buffer;source.loop=true;source.connect(level)
  if(pan)level.connect(pan)
  end.connect(bus)
  source.onended=()=>{source.disconnect();level.disconnect();pan?.disconnect()}
  source.start()
  let lastGain=-1,lastPan=0
  return {
    mix(volume,direction=0){
      const now=ctx.currentTime
      if(Math.abs(volume-lastGain)>.003||!volume&&lastGain){
        level.gain.setTargetAtTime(volume,now,.11)
        lastGain=volume
      }
      if(pan&&Math.abs(direction-lastPan)>.016){
        pan.pan.setTargetAtTime(direction,now,.077)
        lastPan=direction
      }
    },
    stop(){this.mix(0);source.stop(ctx.currentTime+.7)}
  }
}

export class FieldAudio{
  constructor(ctx,bus,map,night){
    this.ctx=ctx
    this.region=map.theater.region
    this.bound=map.terrain?.bound??80
    const fires=firesEnabled(map,night)
    this.skyline=fires&&map.theater.skyline
    this.sites=fires?map.items.filter(o=>o.k==='blaze'):[]
    if(this.sites.length||this.skyline)this.fire=loop(ctx,bus,'fire',this.region)
    if(climate[this.region][1])this.wind=loop(ctx,bus,'wind',this.region)
    this.updateAt=0
  }
  frame(p,shelter){
    if(this.updateAt>this.ctx.currentTime)return
    this.updateAt=this.ctx.currentTime+.075
    const indoor=[1,.61,.28][shelter]
    // Bearing zero faces the sea on the northern shore.
    const coast=this.region==='coast',near=coast?Math.min(1,26/(14+Math.max(0,p.z+this.bound))):0
    this.wind?.mix(windGain*indoor*climate[this.region][1]*(coast?.48+.7*near:1),coast?-Math.sin(p.yaw)*.62*near:0)
    if(!this.fire)return
    let weight=0,pan=0,peak=0
    for(const q of this.sites){
      const d2=dist2(p,q)
      if(d2>3600)continue
      const gain=q.s/(1+d2/(28*q.s))
      peak=Math.max(peak,gain)
      weight+=gain*gain
      pan+=gain*gain*Math.sin(bearing(p,q)-p.yaw)
    }
    const distant=this.skyline?.053:0
    this.fire.mix((distant+.69*Math.min(1.12,peak))*(peak>.7?.83+.17*indoor:indoor),weight?.8*pan/weight:0)
  }
  stop(){this.wind?.stop();this.fire?.stop()}
}
