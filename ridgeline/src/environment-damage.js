import {Object3D,Vector3} from 'three'
import {Batch} from './mesh.js'
import {Decals} from './impact-marks.js'
import {Emitters} from './combat-particles.js'
import {budgets,blastScale} from './effect-catalog.js'
import {clamp,dist2,rng} from './world.js'

// A broken pane keeps a jagged reflective rim around a dark recess.
// Cover and the walkable openings are unchanged. Fit both faces of the
// existing panel so a player entering the room sees the same damage.
function fracturedPane(){
  const b=new Batch(),random=rng(140)
  for(const side of [1,-1]){
    b.at(0,0,0,side>0?0:Math.PI)
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2,dx=Math.cos(a),dy=Math.sin(a)
      const edge=t=>[dx*(t-.5)+dy*.5,dy*(t-.5)-dx*.5,.5]
      for(let k=0;k<6;k++){
        const p=edge(k/6),q=edge((k+1)/6)
        const r=.45+random()*.54,tip=edge((k+random())/6)
        tip[0]*=r;tip[1]*=r
        b.tri(0,0,.5,...p,...tip,0x10171b)
        b.tri(0,0,.5,...tip,...q,0x10171b)
        b.tri(...p,...q,...tip,random()<.25?0x83a0a9:0x394c53)
      }
    }
  }
  const g=b.geometry()
  return g.setAttribute('bindPoint',g.attributes.position)
}

const center=new Vector3(),target=new Vector3(),pose=new Object3D()
const valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)
const param=(x,min,max,fallback)=>Number.isFinite(x)?clamp(x,min,max):fallback
export class Damage {
  constructor(view,marks){
    this.view=view
    this.panes=new Decals(view.scene,view.env.mobile,fracturedPane(),budgets.panes,88)
    marks.layers.push(this.panes)
    this.broken=new Array(budgets.panes)
    this.shards=new Emitters(budgets.shards,2)
    this.outages=Array.from({length:budgets.circuits},()=>({}))
    const {night}=view.env
    this.grid=night?.circuits??{count:0,zones:new Float32Array(4*budgets.circuits)}
    if(night)night.circuits=this.grid
    this.fixtures=night?night.lights.filter(l=>!['lantern','candle','marker'].includes(l.kind)):[]
    if(!night)for(const o of view.sim.map.items)if(o.k==='lampPost')
      this.fixtures.push({x:o.x,z:o.z,y:view.sim.world.meshGround(o.x,o.z)+4.33*o.s,kind:'road'})
    this.reset()
  }
  reset(){
    this.panes.reset()
    this.broken.fill(null)
    this.shards.reset()
    this.grid.count=0
    for(const zone of this.outages)zone.end=-Infinity
  }
  // ImpactMarks owns the pane geometry and mesh with its other layers.
  dispose(){this.reset()}
  event(e){
    const blast=e.type==='blast',impact=e.type==='impact'&&e.solid
    if(!blast&&!impact)return
    const at=blast?e:e.end
    if(!valid(at))return
    const s=blast?blastScale(e.kind):1,glass=impact&&e.material==='glass'
    if(blast&&Math.abs(e.normal?.[1])<.7)this.scatter(at,s,'rubble')
    if(blast||glass)this.breakGlass(at,blast?4.7*s:.07,s,blast)
    if(!blast&&!glass&&e.material!=='metal')return
    let site,near=blast?(7*s)**2:.78**2
    for(const l of this.fixtures){
      const d=dist2(at,l)+(at.y-l.y)**2
      if(d<near){near=d;site=l}
    }
    if(site){
      const pane=site.kind==='window'
      this.trip(site,(pane?4:11)*s,blast?54:32)
      if(!pane)this.scatter(site,s,'spark')
    }
  }
  trigger(id,e){
    if(!valid(e))return false
    const s=param(e.scale,.2,2,1)
    if(id==='environment.power')this.trip(e,param(e.radius,1,32,11*s),param(e.duration,.4,300,32))
    else if(id==='environment.sparks')this.scatter(e,s,'spark')
    else if(id==='environment.glass')this.breakGlass(e,.3,s,false)
    else return false
    return true
  }
  trip(at,radius,duration){
    const {clock}=this.view
    let zone=this.outages[0]
    for(const p of this.outages){
      if(p.end>clock&&dist2(p,at)<4){
        p.end=Math.max(p.end,clock+duration)
        p.radius=Math.max(p.radius,radius)
        return
      }
      if(p.end<zone.end)zone=p
    }
    Object.assign(zone,{x:at.x,z:at.z,start:clock,end:clock+duration,radius})
  }
  update(){
    const {clock,settings}=this.view,{zones}=this.grid
    this.grid.count=0
    for(const p of this.outages){
      if(clock>=p.end)continue
      const i=this.grid.count++*4,t=clock-p.start
      // Two weak recoveries as a circuit cuts out. No flicker when
      // visual feedback is disabled. Restore power gradually.
      const dip=Math.max(0,1-Math.abs(t-.16)*13,1-Math.abs(t-.51)*9)
      zones[i]=p.x;zones[i+1]=p.z;zones[i+2]=1/(p.radius*p.radius)
      zones[i+3]=(1-.69*dip*(settings.combatEffects??1))*Math.min(1,2*(p.end-clock))
    }
  }
  breakGlass(at,r,s,blast){
    const world=this.view.sim.world,grid=world.surfaces
    if(!grid){if(!blast)this.scatter(at,s,'glass');return}
    const {cell,cells,width}=grid,seen=new Set()
    let matched=false,count=0
    target.set(at.x,at.y,at.z)
    for(let z=cell(at.z-r);z<=cell(at.z+r);z++)for(let x=cell(at.x-r);x<=cell(at.x+r);x++){
      const groups=cells[x+width*z]
      if(!groups)continue
      for(const body of groups){
        if(seen.has(body)||body.bounds.distanceToPoint(target)>r)continue
        seen.add(body)
        for(const part of body.parts){
          if(part.material!=='glass'||part.start!=null||part.bounds.distanceToPoint(target)>r)continue
          const {min,max}=part.bounds,w=max.x-min.x,h=max.y-min.y,d=max.z-min.z
          if(Math.min(w,d)>.19||Math.max(w,d)<.19||h<.13)continue
          matched=true
          if(this.broken.includes(part))continue
          part.bounds.getCenter(center)
          if(blast){
            const distance=center.distanceTo(target)
            if(distance>r||world.trace(at,center,at.y,center.y)*distance<distance-.22)continue
          }
          const layer=this.panes
          pose.position.copy(center)
          pose.rotation.y=w<d?Math.PI/2:0
          pose.scale.set(Math.max(w,d),h,Math.min(w,d)+.022)
          pose.updateMatrix()
          this.broken[layer.next]=part
          layer.slots[layer.next].copy(pose.matrix)
          layer.next=(layer.next+1)%layer.slots.length
          layer.used=Math.min(layer.slots.length,layer.used+1)
          this.scatter(blast?center:at,s,'glass')
          if(++count>=(blast?5:1))return
        }
      }
    }
    // A windshield or lamp globe can be curved or tilted.
    if(!matched&&!blast)this.scatter(at,s,'glass')
  }
  scatter(at,s,kind){
    const {clock,env,sim,camera}=this.view,spark=kind==='spark'
    if(spark)env.combatLights.flash(at,clock,3.6*s,.19,.56)
    const d=dist2(camera.position,at)
    if(d>90**2)return
    const random=rng((at.x*389+at.z*181+at.y*81+clock*61)|0)
    const n=d<30**2?15:d<60**2?8:4
    const floor=sim.world.meshGround(at.x,at.z)+.04
    for(let i=0;i<n;i++){
      const a=random()*Math.PI*2,v=(.62+random()*2)*s*(spark?1.54:1)
      Object.assign(this.shards.add(clock),{
        x:at.x,y:at.y,z:at.z,vx:v*Math.sin(a),vz:v*Math.cos(a),vy:(random()*3-.3)*s,
        floor,spark,rubble:kind==='rubble',radius:s*(.032+.049*random()),angle:a,life:spark?.27+random()*.41:1.77
      })
    }
  }
  draw(){
    const {clock,effects,settings}=this.view,gain=settings.combatEffects??1
    if(!gain)return
    let tails=budgets.shards-this.shards.count
    for(let i=0,p;(p=this.shards.get(i,clock));i++){
      const t=clock-p.time
      if(t>=p.life)continue
      const y=p.y+t*(p.vy-4.905*t)
      if(y<p.floor)continue
      const x=p.x+t*p.vx,z=p.z+t*p.vz,glint=Math.sin(p.angle+38*t)
      const color=p.spark?0xdfffff:p.rubble?0x776454:glint>.42?0xe0f8ff:0x78979e
      const fade=gain*Math.min(1,(p.life-t)*4)
      effects.puff(x,y,z,p.radius*((p.rubble?2.4:1)+.35*glint),color,fade)
      if(p.spark&&tails-->0)effects.puff(x-.012*p.vx,y-.012*(p.vy-9.81*t),z-.012*p.vz,p.radius*.8,0xff8c28,fade*.86)
    }
  }
}
