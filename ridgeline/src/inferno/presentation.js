import {bearing} from '../world.js'
import {blastScale} from '../effect-catalog.js'

// The host resolves damage once. Both views consume the same ephemeral
// cue without inventing a soldier ID or injecting new combat commands.
export function detonation(view,weapons,p,kind,scale=blastScale(kind)){
  const e={type:'blast',kind,x:p.x,y:p.y,z:p.z}
  view.inferno.trigger('combat.blast',e,scale)
  view.event(e)
  weapons?.event(e)
}
export function presentBattle(view,weapons,e){
  const {sim,side}=view,b=sim.battlefield
  if(!b||e.silent)return
  const v=b.vehicles[e.vehicle]
  if(!v)return
  switch(e.event){
    case 'vehicle.fire':{
      const yaw=bearing(e,e.end),cannon=v.kind==='tank'
      const reach=cannon?4.3:v.kind==='heli'?0:1.2
      const start={x:e.x+Math.sin(yaw)*reach,z:e.z-Math.cos(yaw)*reach,y:e.y}
      view.inferno.trigger('combat.muzzle',{start,yaw},cannon?1.95:1.1)
      view.inferno.trigger('combat.round',{start,end:e.end},cannon?1.8:1)
      if(cannon)weapons?.event({type:'blast',kind:'heavyrocket',...start})
      else{
        // A fixed LMG voice uses the existing distance and occlusion mixer.
        weapons?.shot(sim.players[side],v,{start,yaw})
      }
      break
    }
    case 'vehicle.hit':detonation(view,weapons,e,'heavyrocket');break
    case 'vehicle.loss':detonation(view,weapons,e,v.k);break
  }
}
