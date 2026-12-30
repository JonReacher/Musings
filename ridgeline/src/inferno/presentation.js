import {bearing,dist2} from '../world.js'
import {blastScale} from '../effect-catalog.js'

// The host resolves damage once. Both views consume the same ephemeral
// cue without inventing a soldier ID or injecting new combat commands.
export function detonation(view,weapons,p,kind,scale=blastScale(kind)){
  const e={type:'blast',kind,x:p.x,y:p.y,z:p.z}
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

export function presentBattle(view,weapons,e){
  const {sim,side}=view,b=sim.battlefield
  if(!b||e.silent)return
  if(e.event==='barrage.incoming'||e.event==='barrage.impact')return presentBarrage(view,weapons,e)
  const v=b.vehicles[e.vehicle]
  if(!v)return
  switch(e.event){
    case 'vehicle.fire':{
      const yaw=bearing(e,e.end),cannon=v.kind==='tank'
      const reach=cannon?4.3:v.kind==='heli'?0:1.2
      const start={x:e.x+Math.sin(yaw)*reach,z:e.z-Math.cos(yaw)*reach,y:e.y}
      view.inferno.trigger('combat.muzzle',{start,yaw},cannon?1.95:1.1)
      view.inferno.trigger('combat.round',{start,end:e.end},cannon?1.8:1)
      if(!cannon){
        // A fixed LMG voice uses the existing distance and occlusion mixer.
        weapons?.shot(sim.players[side],v,{start,yaw})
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
