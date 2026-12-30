import {advanceSites,placeSite} from './environment-sites.js'
import {Plumes} from './environment-plumes.js'
import {Damage} from './environment-damage.js'
import {budgets,blastScale,environmentCatalog} from './effect-catalog.js'
import {clamp} from './world.js'

function flareAt(s,wind,age,out){
  const t=clamp(age/s.duration,0,1)
  const launch=Math.min(1,age/1.1)
  out.x=s.x+age*(.65+.12*(wind?.x||0))
  out.z=s.z+age*(-.42+.12*(wind?.z||0))
  out.y=s.y+s.scale*(19*launch*(2-launch)-13*t)
  return out
}

// The preview pool never enters the host's sight checks. The transient
// debris and dust use it too, including when Bravo is viewing a snapshot.
export class EnvironmentEffects {
  constructor(view,marks){
    this.view=view
    this.damage=new Damage(view,marks)
    this.plumes=new Plumes(view)
    this.slots=Array.from({length:budgets.continuousLights},()=>({}))
    this.burning=new Set()
    this.sites=[]
    this.flare={};this.trail={}
    this.reset()
  }
  reset(){
    this.local={sites:[],smoke:[],serial:0}
    this.sites.length=0
    this.burning.clear()
    this.time=this.dustAt=0
    this.flare.site=null
    for(const s of this.slots){s.rank=0;s.seed=null}
    this.damage.reset()
  }
  dispose(){this.damage.dispose()}
  trigger(id,e){
    if(!Object.hasOwn(environmentCatalog,id)||![e?.x,e?.y,e?.z].every(Number.isFinite))return false
    if(id==='environment.secondary')
      return this.view.inferno.trigger('combat.blast',e,e.scale??environmentCatalog[id].scale)
    if(environmentCatalog[id].limit)return !!placeSite(this.local,id,e)
    return this.damage.trigger(id,e)
  }
  event(e){
    if(e.type==='cookoff'){
      this.trigger('environment.secondary',e)
      return
    }
    if(e.type!=='impact'&&e.type!=='blast')return
    this.damage.event(e)
    if(e.type==='blast'){
      this.trigger('environment.dust',{...e,scale:blastScale(e.kind)})
    }else if(e.solid&&e.material==='dirt'&&this.time>=this.dustAt){
      this.dustAt=this.time+.18
      this.trigger('environment.dust',{...e.end,duration:1.95,scale:.39})
    }
  }
  // Select visible continuous emitters only after giving priority to
  // transient flashes. Cache one occlusion trace per source for 160 ms.
  add(s){
    let p=s
    if(s.kind==='flare'){
      if(this.flare.site)return
      this.flare.site=s
      p=flareAt(s,this.view.sim.wind,s.age,this.flare)
    }else{
      this.sites.push(s)
      if(s.kind==='wreck'&&s.vehicle>=0)this.burning.add(s.vehicle)
      if(s.kind==='smoke'||s.kind==='dust')return
    }
    const {camera,sim}=this.view
    const flare=s.kind==='flare',radius=s.radius*s.scale
    const d=camera.position.distanceToSquared(p)
    if(d>(radius*(sim.night?10:5))**2)return
    const m=camera.matrixWorldInverse.elements
    if(p.x*m[2]+p.y*m[6]+p.z*m[10]+m[14]>radius)return
    let slot=this.slots[0]
    for(const candidate of this.slots)if(candidate.rank<slot.rank)slot=candidate
    const rank=radius*radius/(d+1)
    if(rank<=slot.rank)return
    slot.rank=rank
    slot.x=p.x;slot.y=p.y+(flare?0:.85);slot.z=p.z
    slot.radius=radius
    const flicker=.88+.08*Math.sin(19*s.age+s.seed)+.04*Math.sin(32*s.age)
    slot.power=flicker*(flare?.76:.41)*(sim.night?1:.53)*Math.min(1,s.duration-s.age)
    slot.id=s.seed
  }
  update(){
    const {sim,clock}=this.view
    if(this.local.sites.length)advanceSites(this.local,Math.max(0,clock-this.time))
    this.time=clock
    this.damage.update()
    this.sites.length=0
    this.burning.clear()
    this.flare.site=null
    for(const s of this.slots)s.rank=0
    for(const s of this.local.sites)this.add(s)
    for(const s of sim.environmentFx?.sites??[])this.add(s)
  }
  light(lights,intensity){
    if(!intensity)return
    const {camera,sim}=this.view
    for(const slot of this.slots)if(slot.rank){
      if(slot.seed!==slot.id||slot.next<=this.time){
        slot.seed=slot.id
        slot.next=this.time+.16
        const d=camera.position.distanceTo(slot)
        slot.visible=d<1||sim.world.trace(camera.position,slot,camera.position.y,slot.y)*d>=d-.8
      }
      if(slot.visible)lights.sustain(slot,camera,intensity)
    }
  }
  draw(){
    this.plumes.draw(this.sites)
    this.damage.draw()
    const {effects,settings,sim}=this.view
    const {x,y,z,site:s}=this.flare
    if(!s)return
    const strength=(settings.combatEffects??1)*Math.min(1,s.duration-s.age)
    if(!strength)return
    const size=s.scale*(.92+.08*Math.sin(s.age*29))
    effects.puff(x,y,z,size*2,0xffb960,.2*strength)
    effects.puff(x,y,z,size*.72,0xffd56a,.73*strength)
    effects.puff(x,y,z,size*.38,0xfffeed,strength)
    for(let i=1;i<=15&&i*.08<s.age;i++){
      const p=flareAt(s,sim.wind,s.age-i*.08,this.trail)
      const fade=strength*(1-i/16)
      effects.puff(p.x,p.y+.06*i,p.z,size*(.17+i*.033),0xc8bda5,.32*fade)
      effects.puff(p.x+.13*Math.sin(i*78),p.y-.009*i*i,p.z,.045*size,0xffb23b,fade)
    }
  }
}
