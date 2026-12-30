import {up} from './combat.js'
import {weaponFor} from './kits.js'
import {EnvironmentEffects} from './environment-effects.js'
import {combatCatalog,combatIDs,blastScale,environmentCatalog} from './effect-catalog.js'
import {CombatLights} from './combat-light.js'
import {ImpactMarks} from './impact-marks.js'

const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)

// A view owns its pools, including on a WebGL -> software fallback. Neither
// the simulator nor a peer can supply code, budgets or custom effect IDs.
export class Inferno {
  constructor(view){
    this.view=view
    this.lights=view.env.combatLights=new CombatLights()
    this.marks=new ImpactMarks(view.scene,view.env.mobile)
    this.environment=view.effects.environment=new EnvironmentEffects(view,this.marks)
  }
  reset(){
    this.lights.reset()
    this.marks.reset()
    this.environment.reset()
  }
  dispose(){this.environment.dispose();this.marks.dispose()}
  event(e){
    this.environment.event(e)
    if(!Object.hasOwn(combatIDs,e.type))return
    const owner=this.view.sim.units[e.id]
    if(!owner)return
    const weapon=weaponFor(owner)
    switch(e.type){
      case 'shot':
        // The guest's predicted local shot precedes its muzzle snapshot.
        this.trigger(combatIDs.shot,{start:e.start||{x:owner.x,y:up(owner)-weapon.sightHeight,z:owner.z},
          yaw:e.yaw??owner.yaw,scale:weapon.flash*Math.min(1.2,.65+.35*weapon.kick)})
        break
      case 'impact':
        this.trigger(combatIDs.impact,e,weapon.pellets?.42:weapon.kick>1.5?1.25:weapon.role==='sidearm'?.7:1)
        break
      case 'blast':this.trigger(combatIDs.blast,e,blastScale(e.kind));break
      case 'tool':this.trigger(combatIDs.tool,e)
    }
  }
  // Can be called directly for a preview. No hits, inventory changes,
  // network sends, simulation RNG or camera impulses originate here.
  trigger(id,e={},size=e.scale){
    if(Object.hasOwn(environmentCatalog,id))return this.environment.trigger(id,e)
    if(!Object.hasOwn(combatCatalog,id))return false
    const {sim,clock,effects,side}=this.view
    const scale=Number.isFinite(size)?Math.max(.1,Math.min(2,size)):combatCatalog[id].scale
    switch(id){
      case 'combat.muzzle':
        if(!point(e.start))return false
        this.lights.event({type:'shot',start:e.start,yaw:Number.isFinite(e.yaw)?e.yaw:0,scale},clock)
        break
      case 'combat.launch':{
        const owner=sim.units[e.id]
        if(!owner||!['rocket','heavyrocket','grenade'].includes(e.kind))return false
        effects.launch(e,clock,owner)
        break
      }
      case 'combat.round':
        if(!point(e.start)||!point(e.end))return false
        effects.impact(e,clock,e.id===sim.players[side].id,scale)
        // Scars are fixed in world space. Moving hulls get transient debris only.
        if(e.solid&&e.sourceMobile==null)this.marks.strike(sim.world,e.end,e.normal,scale,false)
        break
      case 'combat.blast':
        if(!point(e))return false
        effects.blast(e,clock,scale)
        this.lights.event({type:'blast',x:e.x,y:e.y,z:e.z,scale},clock)
        if(e.sourceMobile==null)this.marks.strike(sim.world,e,e.normal,scale,true)
        break
    }
    return true
  }
  update(){
    const {settings,sim,camera,clock}=this.view
    const intensity=settings.combatEffects??1
    this.environment.update()
    this.lights.update(clock,camera,intensity,sim.world)
    this.environment.light(this.lights,intensity)
    this.marks.update(camera,intensity)
  }
}
