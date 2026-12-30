import {bearing,clamp,dist2,rng,TAU} from './world.js'
import {up} from './combat.js'

// Original mono loops, synthesized once on demand. All modulation and
// impacts use private seeds, independent of the simulation and audio timing.
const rate=16000
const lengths={engine:2.31,tracks:2.07,wreck:4.21,flyover:3.37,rotor:2.54}
function machineLoop(ctx,kind){
  const length=Math.round(lengths[kind]*rate)
  const buffer=ctx.createBuffer(1,length,rate),data=buffer.getChannelData(0)
  const random=rng(3051+length)
  let low=0,mid=0,air=0,phase=0,hit=0,clink=0,pop=0
  for(let i=0;i<length;i++){
    const n=random()*2-1,t=i/rate
    low+=(n-low)*.046
    mid+=(n-mid)*.28
    air+=(n-air)*.008
    let v
    if(kind==='engine'){
      // Uneven exhaust pulses from a diesel at idle and a loose cover.
      phase+=(39+.45*Math.sin(9*t)+.24*n)/rate
      const a=phase*TAU,pulse=Math.exp(-11*(phase%1))
      v=.17*Math.sin(a)+.1*Math.sin(a*2.01)+low*(.41+pulse)+pulse*mid*.48
    }else if(kind==='tracks'){
      // Shoes strike the sprocket in succession. Let the last link ring.
      if(i>=hit){hit=i+rate*(.035+.009*random());clink=.34+.55*random()}
      v=low*.58+clink*(.48*mid+.32*Math.sin(t*TAU*683)+.19*Math.sin(t*TAU*1474))
      clink*=.989
    }else if(kind==='wreck'){
      if(random()<.001)pop=.23+.62*random()
      pop*=.98
      v=low*(.57+.19*Math.sin(7*t))+mid*.19+n*(.051+pop)
    }else if(kind==='rotor'){
      // Four blades at 19.3 radians per second. Each blade adds a low
      // pressure beat ahead of its shorter burst of turbulent air.
      const angle=t*19.3*4
      const slap=(.5+.5*Math.cos(angle))**5
      v=air*.74+low*(.53+1.9*slap)+mid*(.17+.29*slap)+.12*Math.sin(angle*5)
    }else{
      // Exhaust roar and turbulent air, with a narrow compressor whine.
      phase+=(782+23*Math.sin(t*6.2)+132*mid)/rate
      v=air*1.36+low*.52+mid*.16+.072*n+.046*Math.sin(TAU*phase)
    }
    data[i]=clamp(v,-.97,.97)*Math.min(1,i/96,(length-i-1)/96)
  }
  return buffer
}

function voice(sound,buffer,offset){
  const ctx=sound.ctx,source=ctx.createBufferSource(),level=ctx.createGain()
  const filter=ctx.createBiquadFilter?.(),stereo=ctx.createStereoPanner?.()
  source.buffer=buffer;source.loop=true
  level.gain.value=0
  source.connect(level)
  if(filter){
    filter.type='lowpass';filter.Q.value=-3
    level.connect(filter)
  }
  if(stereo)(filter??level).connect(stereo)
  const output=stereo??filter??level
  output.connect(sound.effects)
  source.start(0,offset)
  return {source,level,filter,stereo,ctx}
}

// The two strongest engines, one moving set of tracks, one wreck and one
// aircraft occupy fixed strips. Reuse them as the nearest emitters change.
export class BattleMachines{
  constructor(sound){
    this.sound=sound
    this.buffers={}
    this.voices=new Map()
    this.reset()
  }
  reset(){
    for(const v of this.voices.values()){
      const now=v.ctx.currentTime
      v.level.gain.cancelScheduledValues(now)
      v.level.gain.setTargetAtTime(0,now,.009)
      v.source.stop(now+.06)
    }
    this.voices.clear()
    this.motion=new WeakMap()
    this.flyover=this.tracks=this.sim=null
    this.time=this.next=this.shelter=0
    this.flightDelay=18
  }
  ready(sim,p){
    const {ctx,effects,weaponsAudible}=this.sound
    if(!sim||!p||!weaponsAudible||!ctx?.createBuffer||!ctx.createGain||!ctx.createBufferSource||
      !effects||sim.status&&sim.status!=='live'||sim.map?.version>=4&&sim.map.theater?.ambience===false){
      if(this.sim)this.reset()
      return false
    }
    if(sim!==this.sim){
      if(this.sim)this.reset()
      this.sim=sim
      this.random=rng((sim.map?.seed??0)^0xe119)
    }
    return true
  }
  mix(slot,kind,gain,pan,cutoff,pitch){
    gain*=clamp(this.sim.battlefield?.director?.audio??1,.35,1)
    if(gain<.002)return
    const {ctx}=this.sound,now=ctx.currentTime
    let v=this.voices.get(slot)
    if(v&&v.kind!==kind){
      // A helicopter and a flyover share the one aircraft slot.
      v.source.stop(now)
      v=null
    }
    if(!v){
      const buffer=this.buffers[kind]??=machineLoop(ctx,kind)
      v=voice(this.sound,buffer,slot==='engine2'?.79:0)
      v.kind=kind
      this.voices.set(slot,v)
      v.source.onended=()=>{
        v.source.disconnect();v.level.disconnect();v.filter?.disconnect();v.stereo?.disconnect()
        if(this.voices.get(slot)===v)this.voices.delete(slot)
      }
    }
    v.used=true
    v.source.playbackRate.setTargetAtTime(pitch,now,.062)
    v.stereo?.pan.setTargetAtTime(pan,now,.047)
    v.filter?.frequency.setTargetAtTime(Math.min(cutoff,(ctx.sampleRate??44100)*.45),now,.067)
    const g=v.level.gain
    g.cancelScheduledValues(now)
    g.setTargetAtTime(gain,now,.056)
    // Replacing stop() keeps a loop alive only while frames arrive. A
    // suspended field view or map screen cannot leave an engine running.
    g.setTargetAtTime(0,now+.41,.05)
    v.source.stop(now+.74)
  }
  ground(slot,kind,p,v,speed,gain=1){
    const track=kind==='tracks',fire=kind==='wreck'
    const d=Math.sqrt(dist2(p,v)),bearingTo=bearing(p,v)-(p.yaw??0)
    const scale=v.s??1,reach=track?23:fire?10:16
    const rpm=clamp(speed/14,0,1)
    const motor=v.kind==='jeep'?1.16:v.kind==='tank'?.79:v.kind==='apc'?.98:v.k==='truck'?1.07:.88
    const rate=track?clamp(speed/5,.51,1.86):fire?1:motor+rpm
    let level=(track?.29:fire?.52:.185+.14*rpm)*gain/(1+(d/reach)**2)
    if(level<.002)return
    // Mobile traces can omit the exact emitter, even with cover close
    // against its flank. Static map props still need the chassis margin.
    const world=this.sim.world,y=(v.y??world?.height?.(v.x,v.z)??0)+1.33*scale
    const blocked=world?.mobiles?.[v.index]===v
      ?d>1&&world.trace(p,v,up(p),y,0,false,true,null,v)<=1
      :d>4*scale&&world?.trace?.(p,v,up(p),y)<1-3.75*scale/d
    const filter=blocked?950:[15000,4900,1650][this.shelter]
    level*=blocked?.36:[1,.74,.48][this.shelter]
    this.mix(slot,kind,level,v.kind==='jeep'&&d<1?0:.82*Math.sin(bearingTo),filter/(1+.024*d),rate)
  }
  rotor(p,v){
    const dy=v.y-up(p),d=Math.hypot(v.x-p.x,v.z-p.z,dy)||1
    const pan=Math.sin(bearing(p,v)-(p.yaw??0))*Math.sqrt(dist2(p,v))/d
    const gain=.31*[1,.66,.3][this.shelter]/(1+(d/57)**2)
    const cutoff=[12600,4400,1200][this.shelter]/(1+d*.017)
    this.mix('flyover','rotor',gain,pan,cutoff,v.hp?1:.73)
  }
  // Coordinates are the flyover midpoint or first tread contact on the
  // ground. Heading is clockwise from north, speed is metres per second.
  trigger(id,event,sim,p){
    const jet=id==='audio.flyover'
    if(!jet&&id!=='audio.tracks'||!this.ready(sim,p))return false
    const e=event??{}
    const x=e.x??p.x,z=e.z??p.z,heading=e.heading??((p.yaw??0)+Math.PI/2)
    const altitude=e.altitude??75,duration=e.duration??(jet?9:3),speed=e.speed??(jet?115:5),gain=e.gain??1
    if(![x,z,heading,altitude,duration,speed,gain].every(Number.isFinite)||gain<=0||duration<=0||speed<=0)return false
    const pass={x,z,altitude:clamp(altitude,25,800),duration:clamp(duration,.5,30),start:this.time,
      speed:jet?clamp(speed,40,230):clamp(speed,.5,34),gain:clamp(gain,0,1.25),dx:Math.sin(heading),dz:-Math.cos(heading)}
    if(jet){
      this.flyover=pass
      this.flightDelay=74+this.random()*47
    }else this.tracks=pass
    this.next=0
    return true
  }
  pass(p,route,jet){
    const t=this.time-route.start
    if(t>=route.duration)return false
    const offset=route.speed*(t-(jet?route.duration/2:0))
    const at={x:route.x+offset*route.dx,z:route.z+offset*route.dz}
    const fade=Math.min(1,t*3,(route.duration-t)*2)
    if(jet){
      const d=Math.hypot(at.x-p.x,at.z-p.z,route.altitude)
      const radial=route.speed*((at.x-p.x)*route.dx+(at.z-p.z)*route.dz)/d
      const gain=.45*fade*route.gain*[1,.66,.29][this.shelter]/(1+(d/123)**2)
      const cutoff=[14700,4400,1200][this.shelter]/(1+d*.008)
      const pan=Math.sin(bearing(p,at)-(p.yaw??0))*Math.sqrt(dist2(p,at))/d
      this.mix('flyover','flyover',gain,pan,cutoff,clamp(343/(343+radial),.65,1.56))
    }else this.ground('tracks','tracks',p,at,route.speed,route.gain*fade)
    return true
  }
  speed(v){
    // The host can retain its final approach speed at a route endpoint.
    // Guest snapshots carry positions but no wheel or track velocity.
    if(v.progress>=1&&!v.returning)return 0
    if(Number.isFinite(v.speed)&&(!v.kind||v.speed!==0))return Math.abs(v.speed)
    if(v.vx!=null||v.vz!=null)return Math.hypot(v.vx??0,v.vz??0)
    let last=this.motion.get(v)
    if(!last){last={};this.motion.set(v,last)}
    const dt=this.time-last.time
    if(v.kind&&dt<.18&&last.x===v.x&&last.z===v.z)return last.speed
    const speed=dt>0&&dt<.6?Math.sqrt(dist2(v,last))/dt:0
    last.x=v.x;last.z=v.z;last.time=this.time
    return last.speed=speed>70?0:speed
  }
  frame(sim,p,dt,shelter=0){
    if(!this.ready(sim,p))return
    if(shelter!==1&&shelter!==2)shelter=0
    // Vary only the wait for incidental aircraft. Real rotors and active
    // passes keep their physical speed and normal panning during a lull.
    const ambient=clamp(sim.battlefield?.director?.ambient??1,0,2)
    this.flightDelay-=dt*ambient
    this.time+=dt
    if(this.time<this.next&&shelter===this.shelter)return
    this.next=this.time+.075
    this.shelter=shelter
    for(const v of this.voices.values())v.used=false
    let near,next,wreck,tracked,heli,firstSpeed,secondSpeed,trackSpeed
    let a=95**2,b=a,c=54**2,d=a,air=190**2
    for(const fleet of [sim.jeeps,sim.vehicles,sim.battlefield?.vehicles])for(const v of fleet||[]){
      if(v.active===false||v.kind==='mg'){
        this.motion.delete(v)
        continue
      }
      const distance=dist2(p,v)
      if(v.kind==='heli'&&!v.crashed){
        if(distance<air){heli=v;air=distance}
        continue
      }
      if(v.integrity===0||v.hp===0){
        if(distance<c){wreck=v;c=distance}
        this.motion.delete(v)
        continue
      }
      if(distance>95**2||v.engine===false)continue
      const speed=this.speed(v)
      if(distance<a){
        next=near;b=a;secondSpeed=firstSpeed
        near=v;a=distance;firstSpeed=speed
      }else if(distance<b){next=v;b=distance;secondSpeed=speed}
      if(distance<d&&speed>.3&&(v.tracked||v.k==='tank'||v.kind==='tank')){
        tracked=v;d=distance;trackSpeed=speed
      }
    }
    if(!heli&&ambient>0&&this.flightDelay<=0&&(sim.alertUntil>sim.time||sim.noise>0||sim.rounds?.length)){
      this.trigger('audio.flyover',{heading:this.random()*TAU,x:p.x+42,z:p.z-23,altitude:68+this.random()*74},sim,p)
    }
    if(this.flyover&&!this.pass(p,this.flyover,true))this.flyover=null
    if(heli&&!this.flyover)this.rotor(p,heli)
    if(this.tracks&&!this.pass(p,this.tracks,false))this.tracks=null
    if(near)this.ground('engine','engine',p,near,firstSpeed)
    if(next)this.ground('engine2','engine',p,next,secondSpeed,.76)
    if(wreck)this.ground('wreck','wreck',p,wreck,0)
    if(tracked&&!this.tracks)this.ground('tracks','tracks',p,tracked,trackSpeed)
    for(const v of this.voices.values())if(!v.used){
      const now=v.ctx.currentTime
      v.level.gain.cancelScheduledValues(now)
      v.level.gain.setTargetAtTime(0,now,.046)
    }
  }
}
