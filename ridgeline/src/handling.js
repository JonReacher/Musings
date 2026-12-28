import {braced} from './arsenal.js'
import {weaponFor} from './kits.js'
import {clamp} from './world.js'

// Keep raw look input intact. The host, predicted sight and test bench all
// advance these offsets once per simulation tick, independent of rendering.
export function resetSight(p){
  p.sightTime=p.rise=p.drift=0
}

export function advanceSight(p,input,dt){
  if(!p.hp||p.zoom||p.vault||p.melee||input.tool||!input.fire&&input.revive!=null){
    resetSight(p)
    return
  }
  p.sightTime=p.aim&&!p.reload?(p.sightTime||0)+dt:0
  const decay=Math.exp(-10*dt)
  p.rise=p.rise>.000001?p.rise*decay:0
  p.drift=Math.abs(p.drift)>.000001?p.drift*decay:0
}

// One impulse per discharge, after launch (including multi-pellet rounds).
// Deterministic lateral variation needs no extra draws from the shot RNG.
export function recoil(p,w,ammo){
  const kick=.006*w.kick*braced(w,p)*(p.crouch?.8:1)*(p.aim?1:1.35)
  p.rise=Math.min(.024,(p.rise||0)+kick)
  p.drift=clamp((p.drift||0)+kick*(.05+.19*Math.sin(ammo*2.4)),-.006,.006)
}

export function sightAngles(p,input=p){
  let {yaw,pitch}=input
  if(!p.hp||p.zoom||p.vault||p.melee||input.tool)return {yaw,pitch}
  yaw+=p.drift||0
  pitch+=p.rise||0
  const t=p.sightTime
  if(t>0&&p.aim&&!p.reload){
    // Ease in as the stock seats, then settle over three seconds. Slow
    // breathing and a smaller, faster pulse keep even a rested sight alive.
    const raise=clamp((t-.04)/.16,0,1),settle=Math.min(1,t/3)
    const rest=.00011+.00235*(1-settle)**2*(1+2*settle)
    const amplitude=raise*(rest+.001*Math.min(1,(p.moving||0)/1.4))*(p.crouch?.75:1)*braced(weaponFor(p),p)
    yaw+=amplitude*(.63*Math.sin(2.7*t+.5)+.15*Math.sin(7.3*t))
    pitch+=amplitude*(.82*Math.sin(3.6*t)+.18*Math.sin(8.9*t+.7))
  }
  return {yaw,pitch}
}
