import {bearing,dist2} from '../world.js'
import {blastScale} from '../effect-catalog.js'
import {isTracerMission} from '../ammunition.js'

// The host resolves damage once. Both views consume the same ephemeral
// cue without inventing a soldier ID or injecting new combat commands.
export function detonation(view,weapons,p,kind,scale=blastScale(kind)){
  const e={type:'blast',kind,x:p.x,y:p.y,z:p.z}
  const source=p.event==='vehicle.loss'?p.vehicle:p.sourceMobile
  if(Number.isInteger(source))e.sourceMobile=source
  view.inferno.trigger('combat.blast',e,scale)
  view.event(e)
  weapons?.event(e)
  return e
}

function presentBarrage(view,weapons,e){
  const {sim,side}=view,p=sim.players[side],audio=weapons?.sound?.battle
  const {x,y,z,kind,radius}=e
  if(e.event==='barrage.incoming'){
    if(!e.cosmetic&&kind!=='distant'&&kind!=='flare'&&dist2(p,e)<84**2)
      audio?.trigger('audio.mortar',e,sim,p)
    return
  }
  if(kind==='smoke'||kind==='flare'){
    // Both clients render real sites from the host snapshot. A decorative
    // shell belongs only in the view's preview pool, outside AI visibility.
    if(e.cosmetic)view.inferno.trigger('environment.'+kind,{x,y,z,radius})
    return
  }
  if(kind==='distant'||e.cosmetic){
    // A background flash may be visible through a gap in the skyline.
    // Bypass listener shock, breakable windows and the gameplay smoke list.
    view.inferno.trigger('environment.secondary',{x,y,z,scale:kind==='mortar'?.65:1})
    audio?.trigger('audio.artillery',{x,y,z,horizon:true},sim,p)
    return
  }
  const blast=detonation(view,weapons,e,kind==='mortar'?'grenade':'heavyrocket')
  // The main mixer sees only the original battle event, not this local
  // translation. Reuse its distance, wall filtering and concussion rules.
  audio?.events([blast],sim,p)
}

function muzzle(v,p,end){
  const yaw=bearing(p,end),reach=v.kind==='tank'?4.3:v.kind==='heli'?0:1.2
  const start={x:p.x+Math.sin(yaw)*reach,z:p.z-Math.cos(yaw)*reach,y:p.y,sourceMobile:v.index}
  return {start,yaw}
}

export function presentBattle(view,weapons,e){
  const {sim,side}=view,b=sim.battlefield
  if(!b||e.silent)return
  if(e.event==='barrage.incoming'||e.event==='barrage.impact')return presentBarrage(view,weapons,e)
  const v=b.vehicles[e.vehicle]
  if(!v)return
  switch(e.event){
    case 'vehicle.fire':{
      const {start,yaw}=muzzle(v,e,e.end),cannon=v.kind==='tank'
      view.inferno.trigger('combat.muzzle',{start,yaw},cannon?1.95:1.1)
      if(cannon)view.inferno.trigger('combat.round',{start,end:e.end},1.8)
      else weapons?.shot(sim.players[side],v,{start,yaw})
      break
    }
    case 'vehicle.round':{
      // MG fire resolves after flight. Use its final endpoint for both
      // the wake and the impact, even when another hull intercepted it.
      const {x,y,z,normal,material,solid,hit,sourceMobile}=e
      const {start}=muzzle(v,e.start,e)
      const impact={type:'impact',start,end:{x,y,z},normal,material,solid,hit,sourceMobile}
      if(isTracerMission(sim.map))impact.tracer=v.f?2:1
      view.inferno.trigger('combat.round',impact)
      if(solid){
        view.event(impact)
        weapons?.event(impact)
        weapons?.sound?.battle?.events([impact],sim,sim.players[side])
      }
      break
    }
    case 'vehicle.hit':detonation(view,weapons,e,'heavyrocket');break
    case 'vehicle.loss':detonation(view,weapons,e,v.k);break
  }
}

// An outage outlives its announcement. Seed the existing lighting system
// once per view and deadline, including when a guest reconnects mid-event.
export function syncOutage(view){
  const {sim}=view,b=sim.battlefield,o=b?.outage
  if(!o||o.until<=sim.time||view.powerUntil===o.until)return
  const {x,z}=b.points[o.point]
  view.inferno.trigger('environment.power',{x,z,y:sim.world.height(x,z),radius:22,duration:o.until-sim.time})
  view.powerUntil=o.until
}
