import {weaponFor} from './kits.js'
import {braced} from './arsenal.js'
import {sightAngles,recoil,recoilStrength} from './handling.js'
import {launch} from './ballistics.js'
import {loadFor,loads} from './ammunition.js'

// Field and Armory share the same trigger, ammunition and projectile rules.
// A caller supplies its own clock, random sequence and event destination.
export const BURST_ROUNDS=3,BURST_RECOVERY=.24
export const countdown=(value,dt)=>value<=dt+1e-8?0:value-dt

// Round up the first discharge interval to a simulation tick, then repay
// only that fraction on the next automatic round. Idle time earns no credit.
export function tickCooldown(p,dt){
  p.carry=p.cool>0&&p.cool<dt?dt-p.cool:0
  p.cool=countdown(p.cool,dt)
}
export function startCycle(p,w){
  p.cool=w.cool-(w.automatic&&p.follow>0?p.carry||0:0)
  p.carry=0
}

export function beginReload(sim,p,changeLoad=false){
  if(!p||p.bandage||p.transport!=null||p.hp<=0||p.zoom||p.melee||p.vault)return false
  const w=weaponFor(p)
  if(changeLoad){
    if(p.burst||p.attending!=null||sim.friendlies.some(u=>u.reviver===p.id))return false
    if(!p.ammo&&!p.reserve){sim.message('No ammunition',p.side);return false}
    // Further presses choose another load during this same reload. Commit
    // only when seated, so swapping guns can't skip the animation.
    p.nextLoad=((p.nextLoad??loadFor(p))+1)%loads.length
    const load=loads[p.nextLoad]
    sim.message(load.name+'  /  '+load.hint,p.side)
    if(p.reload)return true
  }else if(p.reload>0||p.reserve===0||p.ammo>=w.mag)return false
  p.sightTime=0;p.burst=0;p.reload=w.reload
  sim.emit('reload',{id:p.id})
  return true
}
export function cancelReload(u){
  u.reload=0;u.nextLoad=null
}
export function advanceReload(sim,u,dt){
  u.reload=countdown(u.reload,dt)
  if(u.reload)return
  if(u.nextLoad!=null){
    if(u.drawn)u.sideLoad=u.nextLoad
    else u.primaryLoad=u.nextLoad
    u.nextLoad=null
  }
  const w=weaponFor(u)
  const n=Math.min(w.mag-u.ammo,u.reserve,w.pellets?1:w.mag)
  u.ammo+=n;u.reserve-=n
  if(w.pellets&&u.reserve&&u.ammo<w.mag)beginReload(sim,u)
}
export function shouldFire(p,i){
  if(i.tool||i.revive!=null||p.zoom||p.vault||p.melee)p.burst=0
  const mode=weaponFor(p).mode
  return p.burst||i.fire&&!i.tool&&(!p.trigger||mode==='auto'||mode==='bolt')
}
export function shotSpread(p,w){
  return (p.aim?w.ads:w.spread)*(p.crouch?.64:1)*braced(w,p)*
    (p.moving>2?w.motionSpread:1)*loads[loadFor(p)].spread
}
export function discharge(sim,p){
  if(!p||p.bandage||p.hp<=0||p.cool>0||p.vault||p.melee||p.zoom)return
  if(p.reload){
    if(!p.ammo||!weaponFor(p).pellets)return
    cancelReload(p)
  }
  if(!p.ammo){beginReload(sim,p);return}
  const w=weaponFor(p)
  if(w.mode==='burst'&&!p.burst)p.burst=Math.min(BURST_ROUNDS,p.ammo)
  p.ammo--;startCycle(p,w);p.flash=.065;p.sprinting=false
  if(p.burst&&!--p.burst)p.cool=BURST_RECOVERY
  sim.stats.shots++;sim.noise=1
  const spread=shotSpread(p,w)
  const {yaw,pitch}=sightAngles(p)
  launch(sim,p,yaw+(sim.random()-.5)*spread*2,pitch+(sim.random()-.5)*spread*2,false,yaw,pitch)
  recoil(p,w,p.ammo,recoilStrength(sim,p))
  return w
}
