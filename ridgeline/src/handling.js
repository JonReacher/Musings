import {handlingCost,severity} from './firefight.js'
import {braced} from './arsenal.js'
import {weaponFor} from './kits.js'
import {clamp} from './world.js'

// Keep raw look input intact. The host, predicted sight and test bench all
// advance these offsets once per simulation tick, independent of rendering.
export function resetSight(p){
  p.sightTime=p.rise=p.drift=p.climb=p.restPitch=p.follow=p.carry=0
}

export function advanceSight(p,input,dt){
  if(!p.hp||p.zoom||p.vault||p.melee||input.tool||!input.fire&&input.revive!=null){
    resetSight(p)
    return
  }
  p.sightTime=p.aim&&!p.reload?(p.sightTime||0)+dt/handlingCost(p):0
  const decay=Math.exp(-(weaponFor(p).automatic?.recovery??10)*dt)
  p.rise=p.rise>.000001?p.rise*decay:0
  p.drift=Math.abs(p.drift)>.000001?p.drift*decay:0
  // The quick kick settles between rounds. The slower change in the
  // shoulder position stays through a string, including the gaps between
  // 30 Hz samples. Never overwrite mouse or stick input on recovery.
  p.follow=input.fire&&!p.reload?Math.max(0,(p.follow||0)-dt):0
  if(!p.follow&&p.climb){
    const rest=p.restPitch||0
    p.climb=rest+(p.climb-rest)*Math.exp(-5.4*dt)
  }
}

// Only the current solo player carries the recoil setting. Other users of
// recoil (squadmates, network prediction and the Armory) keep their profile.
export function recoilStrength(sim,p){
  if(sim.coop||sim.players?.[0]!==p||p.transport!=null)return 1
  const value=sim.inputs?.[0]?.bodycamMove?.recoil
  return Number.isFinite(value)?clamp(value,0,2):1
}

// One impulse per discharge, after launch (including multi-pellet rounds).
// Deterministic lateral variation needs no extra draws from the shot RNG.
export function recoil(p,w,ammo,strength=1){
  strength*=handlingCost(p)
  const profile=w.automatic,scale=w.kick*braced(w,p)*(p.crouch?.8:1)*(p.aim?1:1.35)*strength
  const kick=.006*scale
  p.rise=Math.min(.024*strength,(p.rise||0)+kick)
  p.drift=clamp((p.drift||0)+kick*(.05+(profile?.lateral??.19)*Math.sin(ammo*2.4)),-.006*strength,.006*strength)
  if(!profile)return
  // Zero kick still advances follow, which preserves automatic fire timing.
  if(!strength)p.climb=p.restPitch=0
  else if(p.follow>0){
    const limit=profile.ceiling*scale,prior=p.climb||0
    // A long belt approaches the ceiling gradually. A fresh, isolated
    // shot adds no lasting bias. Keep a small part of a burst's rise.
    p.climb=prior+profile.climb*scale*Math.max(0,1-prior/limit)
    p.restPitch=Math.min(.005*strength,Math.max(p.restPitch||0,p.climb*.15))
  }
  p.follow=w.cool+.05
}

export function sightAngles(p,input=p){
  let {yaw,pitch}=input
  if(!p.hp||p.zoom||p.vault||p.melee||input.tool)return {yaw,pitch}
  yaw+=p.drift||0
  pitch+=(p.rise||0)+(p.climb||0)
  // A visible deviation, shared by the camera, reticle and launch vector.
  // The clock follows exposure rather than ADS, so lowering the gun or
  // sitting on the sights for three seconds cannot remove suppression.
  if(p.suppression>0){
    const phase=p.pressureTime||0
    const amount=p.suppression*(p.aim?.0052:.0065)
    yaw+=amount*(.72*Math.sin(9.7*phase+.7)+.28*Math.sin(16.2*phase))
    pitch+=amount*(.76*Math.sin(11.4*phase+1.8)+.24*Math.sin(19*phase+.5))
  }
  if(p.blood<100){
    const t=p.woundTime,amount=severity(p)*p.medical.swayMrad*.001*handlingCost(p)
    yaw+=amount*(.7*Math.sin(6*t+.4)+.3*Math.sin(17*t))
    pitch+=amount*(.6*Math.cos(8*t)+.4*Math.cos(15*t))
  }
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
