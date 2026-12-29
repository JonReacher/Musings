import {budgets} from './effect-catalog.js'

// Fixed pools live with the scene. Project in camera metres once per frame,
// before either renderer knows its current adaptive pixel count. Positive
// x points right, y down, z forward, on both paths.
const slots=n=>Array.from({length:n},()=>({end:-Infinity}))
function slot(pool,time){
  let pick=pool[0],lowest=Infinity
  for(const p of pool){
    if(p.end<=time)return p
    const rank=p.priority*(p.end-time)/p.duration
    if(rank<lowest){lowest=rank;pick=p}
  }
  return pick
}
function emit(pool,p,time,duration,priority){
  const item=slot(pool,time)
  if(item.end>time&&item.priority*(item.end-time)>priority*item.duration)return
  item.x=p.x;item.y=p.y;item.z=p.z
  item.duration=duration;item.end=time+duration;item.priority=priority
  item.first=true;item.visible=true
  return item
}
function project(p,m){
  const {x,y,z}=p
  p.u=x*m[0]+y*m[4]+z*m[8]+m[12]
  p.v=-(x*m[1]+y*m[5]+z*m[9]+m[13])
  p.d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
}
export class CombatLights {
  lights=slots(budgets.lights)
  rings=slots(budgets.waves)
  sources=new Float32Array(4*budgets.lights)
  powers=new Float32Array(budgets.lights)
  waves=new Float32Array(4*budgets.waves)
  cutoffs=new Float32Array(budgets.waves)
  count=0
  waveCount=0
  reset(){
    for(const pool of [this.lights,this.rings])for(const p of pool){p.end=-Infinity;p.first=false}
    this.eye=null
    this.count=this.waveCount=0
  }
  flash(position,time,radius,duration,strength){
    const range2=this.eye?.distanceToSquared(position)??0
    const p=emit(this.lights,position,time,duration,strength*radius/(1+range2/(radius*radius)))
    if(p){p.radius=radius;p.power=strength}
    return p
  }
  wave(position,time,scale){
    const p=emit(this.rings,position,time,.36+.09*scale,scale)
    if(p)p.scale=scale
  }
  event(e,time){
    const s=e.scale??1
    if(s<=0)return
    if(e.type==='shot'&&e.start){
      const p=this.flash(e.start,time,5.8*s,.107,.53*s)
      if(!p)return
      const yaw=e.yaw??0
      p.x+=.58*Math.sin(yaw);p.z-=.58*Math.cos(yaw)
    }else if(e.type==='blast'){
      const p=this.flash(e,time,13*s,.48*s,1.2*s)
      if(p)p.y+=.54*s
      this.wave(e,time,s)
    }
  }
  sustain(p,camera,intensity){
    if(this.count>=budgets.lights||p.power*intensity<.009)return
    project(p,camera.matrixWorldInverse.elements)
    const i=this.count++,o=i*4
    this.sources[o]=p.u;this.sources[o+1]=p.v;this.sources[o+2]=p.d;this.sources[o+3]=1/(p.radius*p.radius)
    this.powers[i]=p.power*intensity
  }
  get active(){return this.count||this.waveCount}
  update(time,camera,intensity=1,world){
    this.count=this.waveCount=0
    this.eye=camera.position
    const m=camera.matrixWorldInverse.elements
    for(const p of this.lights){
      if(!p.first&&time>=p.end)continue
      // Show the peak on at least one frame, even after a long tick.
      const life=p.first?1:(p.end-time)/p.duration,r=p.radius
      project(p,m)
      const range=Math.hypot(p.u,p.v,p.d)
      if(p.first){
        p.first=false
        // One sightline per pulse. A shell on the engine block or in
        // the dirt can be inside the last metre of its own receiver.
        if(world&&range>1&&range<r*24){
          p.visible=world.trace(camera.position,p,camera.position.y,p.y)*range>=range-Math.min(2,r*.14)
        }
      }
      if(!p.visible||p.d+r<=0||range>r*24)continue
      const power=intensity*p.power*life*life*Math.min(1,2-range/(12*r))
      if(power<.009)continue
      const i=this.count++,o=i*4
      this.sources[o]=p.u;this.sources[o+1]=p.v;this.sources[o+2]=p.d;this.sources[o+3]=1/(r*r)
      this.powers[i]=Math.min(.94,power)
    }
    for(const p of this.rings){
      if(time>=p.end||!intensity)continue
      project(p,m)
      if(p.d<.25||p.d>100*p.scale)continue
      const t=1-(p.end-time)/p.duration
      const radius=(.45+10.5*t*(1.6-.6*t))*p.scale
      const i=this.waveCount++,o=i*4
      this.waves[o]=p.u/p.d;this.waves[o+1]=p.v/p.d
      this.waves[o+2]=radius/p.d
      this.waves[o+3]=Math.min(.1,.019*p.d/radius)*intensity*(1-t)
      this.cutoffs[i]=1/Math.max(.09,p.d-radius)
    }
  }
}
