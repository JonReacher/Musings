// Representative loads for the game. Mass in grams per projectile, then
// effective quadratic drag per metre at supersonic speed. Barrel velocity
// stays on the platform. No sight, finish or suppressor changes the load.
const loads={
  '5.56 NATO':     [4.0,.00136],
  '7.62 NATO':     [9.5,.00096],
  '6.8×51':        [8.75,.00083],
  '.300 Win Mag':  [14.3,.00068],
  '.338 Norma Mag':[19.4,.00059],
  '.338 Lapua Mag':[16.2,.00064],
  '.50 BMG':       [42.8,.00051],
  '4.6×30':        [2.0,.00235],
  '5.7×28':        [2.0,.00225],
  '9×19':          [8.0,.00265],
  '.45 ACP':       [14.9,.00245],
  '.300 Blackout': [8.1,.00147],
  '12 gauge':      [3.5,.0062],
  '7.62×39':       [7.9,.00137],
  '5.45×39':       [3.43,.00142],
  '7.62×54R':      [9.6,.00094]
}
export const GRAVITY=9.81,MAX_FLIGHT=4
const STEP=1/240
export const speedOf=v=>Math.hypot(v.x,v.y,v.z)

// Acceleration = gravity - k |v| v. Transition to lower drag below the
// speed of sound. Midpoint integration keeps even light pellets stable.
// Advance velocity in place, leaving the previous position for swept hits.
function resistance(w,speed){
  const machBand=Math.min(1,Math.max(0,(speed-295)/75))
  return w.drag*speed*(.52+.48*machBand)
}
export function flight(w,pos,v,dt){
  const steps=Math.ceil(dt/STEP),h=dt/steps
  let {x,y,z}=pos
  for(let i=0;i<steps;i++){
    const half=1-.5*h*resistance(w,speedOf(v))
    const vx=v.x*half,vy=v.y*half-.5*h*GRAVITY,vz=v.z*half
    const drag=h*resistance(w,Math.hypot(vx,vy,vz))
    x+=h*vx;y+=h*vy;z+=h*vz
    v.x-=drag*vx;v.y-=drag*vy+h*GRAVITY;v.z-=drag*vz
  }
  return {x,y,z}
}

// A paper plane normal to the lane, also used to zero the bore and solve
// the elevation for a deliberate AI shot. Height is relative to the sight.
export function trajectoryAt(w,distance,elevation=w.zeroAngle){
  let pos={x:0,y:-w.sightHeight,z:0}
  const v={x:w.speed*Math.cos(elevation),y:w.speed*Math.sin(elevation),z:0}
  for(let i=0;i<MAX_FLIGHT/STEP;i++){
    const speed=speedOf(v),next=flight(w,pos,v,STEP)
    if(next.x>=distance){
      const f=(distance-pos.x)/(next.x-pos.x)
      return {time:(i+f)*STEP,height:pos.y+(next.y-pos.y)*f,speed:speed+(speedOf(v)-speed)*f}
    }
    pos=next
  }
  return null
}

function boreAngle(w,distance,rise){
  const height=rise+w.sightHeight
  let angle=Math.atan2(height,distance)
  if(distance<.01)return angle
  for(let i=0;i<2;i++){
    const impact=trajectoryAt(w,distance,angle)
    if(!impact)break
    angle=Math.atan2(distance*Math.tan(angle)+rise-impact.height,distance)
  }
  return angle
}
export const aimPitch=(w,distance,rise)=>boreAngle(w,distance,rise)-w.zeroAngle

// Map retained kinetic energy onto the game's 60 HP scale. The square root
// keeps handguns useful without making rifle damage scale linearly in joules.
export function impactDamage(w,speed,zone='chest'){
  const joules=w.mass*speed*speed/2000
  const scale=zone==='head'?3:zone==='legs'?.45:zone==='abdomen'?.8:1
  return Math.round(1.24*Math.sqrt(joules)*scale)
}
export function weaponDamage(w,distance){
  const impact=trajectoryAt(w,distance)
  return impact?impactDamage(w,impact.speed):0
}

// Compute once per platform, before the Armory makes its many part variants.
export function ballisticProfile(caliber,speed,role){
  const [mass,drag]=loads[caliber]
  const pistol=role==='sidearm'
  const zero=pistol||caliber==='12 gauge'?25:role==='engineer'&&caliber!=='.300 Blackout'?50:100
  const w={mass,drag,speed,zero,sightHeight:pistol?.025:.06}
  w.zeroAngle=boreAngle(w,zero,0)
  w.near=weaponDamage(w,10)
  w.far=weaponDamage(w,100)
  return w
}
