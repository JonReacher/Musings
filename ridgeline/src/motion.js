// Body coordinates are metres, +Y up, -Z forward. This controller runs on
// the displayed actor only. Simulation and network hit volumes stay authoritative.
import {Vector3,Quaternion,Matrix4,Euler} from 'three'
import {height,clamp,lerp,diff,dist,TAU,vaultable} from './world.js'
import {crossingHeight} from './wall-ground.js'
import {weaponFor} from './kits.js'
import {braceTarget,travel} from './weapons/bipod.js'
import {eye,assisting,KNIFE_TIME,VAULT_TIME} from './combat.js'
import {finishJoints,gunFrame} from './rig.js'

const unit=x=>clamp(x,0,1)
const smooth=t=>t*t*(3-2*t)
const ease=(a,b,x)=>smooth(unit((x-a)/(b-a)))
const phase=t=>t-Math.floor(t)
const approach=(x,target,step)=>x+clamp(target-x,-step,step)
const {sin,cos}=Math
const halfStance=.173

const contact=()=>({point:new Vector3(),from:new Vector3()})
export function resetMotion(a,id){
  Object.assign(a,{level:-1,elapsed:0,step:phase(id*.59),clip:'',lastTime:-1,
    feet:{left:contact(),right:contact(),placed:false,changing:false,walking:false},
    x:0,z:0,yaw:0,dx:0,dz:-1,heading:0,pivot:1,pivotTo:0,atRest:false,
    brace:0,move:0,speed:0,prone:0,low:0,raise:0,hipFire:0,pitch:0,aimUntil:0,flash:0,recoil:0,discharge:0,flare:0,bolt:0,
    fall:0,dead:0,work:0,rescue:0,optics:0,landing:0,lift:0,jump:0,unarmed:0,relaxed:0,
    vault:0,climb:0,cross:0,ledge:0,melee:0,reload:0,lunge:0,tuck:0,draw:0,rack:0})
}

function helping(sim,u){
  if(!sim||u.side>=2||u.hp<=0)return false
  if(u.bandage||assisting(sim,u))return true
  for(const other of sim.friendlies)if(other.reviver===u.id)return true
  return false
}

function aimPitch(a,u){
  if(u.role==='leader')return u.pitch||0
  const target=a.sim?.units[u.aimTarget??u.target]
  if(!u.aim||!target)return u.pitch||0
  const ground=a.sim?.world?.height??height
  const dy=ground(target.x,target.z)+eye(target)-.26-ground(u.x,u.z)-eye(u)
  return Math.atan2(dy,dist(u,target))
}

// Keep the last contact frame even if a halt is interrupted. Recover the
// airborne boot first and allow a little double support between steps.
function changeStep(a,low,starting){
  const feet=a.feet,{left,right}=feet
  feet.changing=true
  feet.ox=feet.x;feet.oz=feet.z;feet.startYaw=feet.yaw
  feet.time=feet.travel=0
  feet.fade=1
  const air=left.point.y-right.point.y
  const lead=Math.abs(a.dx)>.52?a.dx>0:a.dz<=0
  const swing=Math.abs(air)>.006?air<0:starting?lead:a.step<.5
  feet.first=swing?right:left
  const second=swing?left:right
  for(let i=0;i<2;i++){
    const f=i?second:feet.first
    f.from.copy(f.point)
    f.takeoff=f.pitch;f.angle=f.turn
    f.begin=i?feet.first.end+.012:0
    const goal=f===right?.162+(low?.635:0):-.173
    f.distance=Math.hypot(f.point.x+(f===right?-halfStance:halfStance),f.point.z-goal)
    f.end=f.begin+.15+Math.min(.13,.135*f.distance)
  }
  feet.offset=low?.18*Math.abs(a.dx):.155/a.stride
  if(starting)a.step=(swing?0:.5)+feet.offset
  feet.start=starting
  feet.low=low
}

// A real path crosses a single obstacle. Cache the obstacle frame
// once, also for a replica assembled from a fresh snapshot every tick.
function beginVault(a,path,cut){
  const {start,end,lift}=path
  const dx=end.x-start.x,dz=end.z-start.z,d=Math.hypot(dx,dz)
  const x=dx/d,z=dz/d
  let across=Math.abs(x)>Math.abs(z),wall=lift>1.51,half=wall?.29:.13
  const ground=a.sim?.world?.height??height
  let cap=Math.min(ground(start.x,start.z),ground(end.x,end.z))+lift-.2
  let rail=cap
  for(const o of a.sim?.world?.solids||[]){
    if(!vaultable(o.k))continue
    const side=o.w<o.d,n=side?x:z
    if(Math.abs(n)<.65)continue
    const r=(side?o.w:o.d)*.5
    const delta=side?end.x-o.x:end.z-o.z
    const along=(side?end.z-o.z:end.x-o.x)-delta*(side?z:x)/n
    if(Math.abs(delta*Math.sign(n)-r-.68)>.035||Math.abs(along)>(side?o.d:o.w)*.5+.03)continue
    across=side;wall=o.k==='wall';half=r
    if(!wall&&o.k!=='fence'){
      cap=rail=o.y+o.h
      break
    }
    // Match the rendered coping, rail and post heights in scenery.js.
    const scale=o.s||1
    const foot=along-.17*a.root.scale.x/(side?x:-z)
    cap=crossingHeight(a.sim.world,o,along)+(wall?1.506:1.21)*scale
    if(wall)rail=crossingHeight(a.sim.world,o,foot)+1.506*scale
    else{
      const repeat=1.5*scale
      const gap=Math.abs(foot-Math.round(foot/repeat)*repeat)
      const post=gap<=.065*scale+.083+.17*Math.abs((side?z:x)/n)
      rail=crossingHeight(a.sim.world,o,foot,post)+(post?1.21:.9825)*scale
    }
    break
  }
  a.endX=end.x;a.endZ=end.z
  a.climb=lift;a.cross=cut?a.vault:unit(path.elapsed/VAULT_TIME-.1)
  a.vaultTop=cap;a.stepTop=rail;a.highWall=wall
  a.vaultYaw=Math.atan2(x,-z)
  const normal=Math.abs(across?x:z)
  a.toEdge=(half+.68)/normal
  a.closeTakeoff=1-ease(.365,.73,d*normal-2*half-.68)
}

function crossing(a,u,x,z,dt,cut){
  const path=u.vault
  if(path?.start&&path.end&&path.lift>0&&dist(path.start,path.end)>.35){
    if(cut||!a.climb||Math.abs(a.endX-path.end.x)+Math.abs(a.endZ-path.end.z)>.1)beginVault(a,path,cut)
    // Run continuously between 15 Hz snapshots, bounded by the reported
    // phase so this also follows slow-motion input and delayed packets.
    else a.cross=unit(clamp(a.cross+dt/VAULT_TIME,path.elapsed/VAULT_TIME-.11,path.elapsed/VAULT_TIME+.04))
  }else if(a.climb){
    if(a.cross>=.72)a.cross=unit(a.cross+dt/VAULT_TIME)
    if(path||cut||a.cross>=1||!a.tuck)a.climb=a.lift=a.jump=a.vault=0
  }
  if(a.climb){
    const f=a.cross
    // Keep the authoritative lift in the simulation. The visible hips
    // follow a lower arc while bent knees carry the boots over the top.
    a.vaultWeight=!path&&f<.72?smooth(a.tuck):1
    a.setback=.26*a.closeTakeoff*(ease(0,.11,f)-ease(.25,.45,f))*a.vaultWeight
    const along=(x-a.endX)*sin(a.vaultYaw)-(z-a.endZ)*cos(a.vaultYaw)
    a.plant=(along+a.toEdge)/a.root.scale.x+.056
    a.ledge=ease(.59,.76,f)
    const arc=sin(Math.PI*f)**1.18+.053*sin(TAU*f)**2
    a.lift=(a.climb-.29)*arc*a.vaultWeight
    a.jump=(ease(0,.39,f)-ease(.57,1,f))*a.vaultWeight
    a.landing=ease(.78,1,f)
  }else if(a.ledge){
    const room=Math.hypot(x-a.endX,z-a.endZ)
    a.ledge=1-ease(.025,.30,room)
  }
}

// Advance even when skipping a distant mesh update. In particular, starting
// aim while running should never restart a step or snap the rifle into place.
export function advanceMotion(a,u,dt,time,cut,x,z,motion=true){
  const active=u.hp>0,walking=active&&u.moving>.1&&!u.vault
  const tending=helping(a.sim,u)
  const aiming=active&&!tending&&!u.reload&&!u.melee&&!u.zoom&&!u.vault
  const brace=aiming&&a.rig?.weapon?.slots?.under==='bipod'?braceTarget(a.rig.weapon,u):0
  a.brace=cut||!motion?brace:approach(a.brace,brace,dt*5)
  if(cut){
    a.yaw=a.heading=a.pivotTo=u.yaw
    a.pivot=1;a.dx=0;a.dz=-1;a.speed=0
    a.aimUntil=a.recoil=a.flash=a.discharge=a.bolt=a.flare=a.landing=a.vault=a.melee=a.reload=0
  }
  if(u.flash>0){
    a.aimUntil=time+.42
    if(u.flash>a.flash)a.discharge=u.flash
  }
  const aim=aiming&&(u.aim||time<a.aimUntil)
  const low=!!(u.crouch||tending)
  const change=cut?1:dt
  a.prone=approach(a.prone||0,active&&u.prone?1:0,change*3.5)
  a.low=approach(a.low,u.mountHeight?unit((1.62-u.mountHeight)/.57):+low,change*2.65)
  // A co-op partner can fire on the same tick as the trigger press.
  // Match their first-person carry and ease into it on a soldier switch.
  const partner=active&&u.transport==null&&u.role==='leader'&&a.sim?.coop===true
  a.hipFire=approach(a.hipFire,+partner,change*4)
  // Keep the quick raise alive briefly after a short flash. Ordinary aim
  // and lowering the rifle retain the slower two-tenths transition.
  const snapAim=aim&&time<a.aimUntil-.32
  a.raise=approach(a.raise,+aim,change*(snapAim?11.2:5))
  // A trigger press during a soldier switch can arrive with the rifle
  // still across the chest. Let the bore come forward before showing
  // third-person gas and recoil. An already prepared shot is immediate.
  if(a.flare)a.flare=Math.max(0,a.flare-dt)
  if(a.bolt)a.bolt=active&&!u.reload&&!u.melee&&!u.zoom&&!u.vault?Math.max(0,a.bolt-dt):0
  if(a.discharge){
    if(!snapAim)a.discharge=0
    else if(Math.max(a.hipFire,a.raise)>=.89){
      a.recoil=1
      if(a.rig?.weapon?.mode==='bolt')a.bolt=a.rig.weapon.cool
      a.flare=a.discharge
      a.discharge=0
    }
  }
  a.work=approach(a.work,+tending,change*3)
  a.rescue=approach(a.rescue,+(!!a.sim&&assisting(a.sim,u)),change*3)
  a.optics=approach(a.optics,+(active&&!tending&&!u.reload&&!u.vault&&!!u.zoom),change*3.8)
  a.fall=approach(a.fall,+!active,change*(active?1.15:1.42))
  a.dead=approach(a.dead,+!!u.dead,change*2)
  const feet=a.feet,starting=walking&&!a.move
  a.move=approach(a.move,+walking,change*(walking?4.6:3.4))
  a.unarmed=approach(a.unarmed,+(u.side===3&&!a.sim?.saved),change*2.5)
  const action=cut?1:1-Math.exp(-dt*35)
  // A hit can cancel an action on any simulation tick. Retain its last
  // phase and blend the pose away instead of jumping to the first frame.
  a.tuck=approach(a.tuck,+!!u.vault,change*(u.vault?12:4))
  a.rack=approach(a.rack,+!!u.reload,change*(u.reload?12:4))
  a.draw=approach(a.draw,+!!u.melee,change*(u.melee?12:4))
  a.vault=u.vault?lerp(a.vault,unit(u.vault.elapsed/VAULT_TIME),action):a.tuck?a.vault:0
  if(u.reload){
    const gun=weaponFor(u),t=unit(1-u.reload/gun.reload)
    // A tube-fed reload starts a new insertion on each shell.
    a.reload=gun.pellets&&t+.5<a.reload?t:lerp(a.reload,t,action)
  }else if(!a.rack)a.reload=0
  a.melee=u.melee?lerp(a.melee,unit(1-u.melee/KNIFE_TIME),action):a.draw?a.melee:0
  a.jump=(ease(0,.4,a.vault)-ease(.57,1,a.vault))*smooth(a.tuck)
  a.landing=u.vault?ease(.76,.99,a.vault):Math.max(0,a.landing-dt*3.6)
  a.lift=lerp(a.lift,u.lift||0,action)
  if(a.climb||a.ledge||u.vault?.start)crossing(a,u,x,z,dt,cut)
  a.lunge=(ease(.15,.42,a.melee)-ease(.52,.84,a.melee))*smooth(a.draw)
  a.flash=u.flash||0
  a.recoil*=Math.exp(-dt*14)
  const follow=cut?1:1-Math.exp(-dt*19)
  a.pitch=lerp(a.pitch,clamp(aimPitch(a,u),-.82,.85),follow)
  // A remote heading update can span a half-turn. Limit pivot speed
  // while the trailing boot is a full step away from the body.
  const turnLimit=dt*lerp(13.5,9.1,smooth(a.low))
  a.yaw+=clamp(diff(a.climb?a.vaultYaw:u.yaw,a.yaw)*follow,-turnLimit,turnLimit)
  const c=cos(a.yaw),s=sin(a.yaw)
  const vx=x-a.x,vz=z-a.z,d=Math.sqrt(vx*vx+vz*vz)
  if(walking){
    a.speed=cut||starting?u.moving:lerp(a.speed,u.moving,follow)
    if(!cut&&d>.00001){
      const turn=starting?1:1-Math.exp(-dt*6.4)
      a.dx=lerp(a.dx,(vx*c+vz*s)/d,turn)
      a.dz=lerp(a.dz,(vz*c-vx*s)/d,turn)
    }
  }
  const depth=smooth(a.low)
  const slow=1.05+.188*Math.min(a.speed,2.75),fast=1.09+.36*a.speed
  a.stride=lerp(fast,slow,depth)*(1-(.22+.134*depth)*Math.abs(a.dx))
  a.run=ease(1.95,4.7,a.speed)*(1-depth)
  const interrupt=!active||tending||u.melee||u.vault
  const retarget=feet.changing&&!walking&&feet.low!==low
  if(cut)feet.placed=feet.changing=false
  else if(feet.placed&&(feet.walking!==walking||retarget)&&(!interrupt||feet.changing))changeStep(a,low,starting)
  feet.walking=walking
  const progress=walking&&!cut?Math.min(d,dt*8.5)/(a.stride*a.root.scale.x):0
  if(progress)a.step=phase(a.step+progress)
  if(feet.changing){
    // Transform the stored footprints back into the moving actor's frame.
    feet.time+=dt;feet.travel+=progress||(walking?dt*a.speed/(a.stride*a.root.scale.x):0)
    const dx=feet.ox-x,dz=feet.oz-z
    feet.tx=(dx*c+dz*s)/a.root.scale.x
    feet.tz=(dz*c-dx*s)/a.root.scale.x
    feet.turn=diff(a.yaw,feet.startYaw)
    feet.c=cos(feet.turn);feet.s=sin(feet.turn)
    if(interrupt||feet.fade<1)feet.fade=Math.max(0,feet.fade-dt*4.4)
    feet.weight=smooth(feet.fade)*(1-ease(.03,.72,Math.abs(feet.turn)))
    const complete=walking?feet.travel>=.78||feet.time>=.91:feet.time>=Math.max(.39,feet.left.end,feet.right.end)
    if(complete||!feet.weight)feet.changing=false
  }
  // Small scans turn the chest over planted feet. Larger changes of
  // direction step the boots around in sequence, following the leading foot.
  if(walking){
    const followFeet=1-Math.exp(-dt*14)
    a.heading+=diff(a.yaw,a.heading)*followFeet
    a.pivotTo=a.heading;a.pivot=1
  }else if(a.pivot<1){
    // Let the feet catch up to a rapid turn before starting the next step.
    const lag=diff(a.yaw,a.pivotTo)
    const catchUp=lag-clamp(lag,-.45,.45)
    a.heading+=catchUp;a.pivotTo+=catchUp
    a.pivot=Math.min(1,a.pivot+dt*3.1)
    if(a.pivot===1)a.heading=a.pivotTo
  }else if(Math.abs(diff(a.yaw,a.heading))>.42){
    a.pivot=0;a.pivotTo=a.yaw
  }
  a.x=x;a.z=z;a.lastTime=time
  a.clip=!active?'Down':tending?'Medic':u.vault?'Vault':u.melee?'Melee':u.zoom?'Optics':
    u.reload?'Reload':walking?low?'Creep':a.run>.5?'Run':'Walk':low?aim?'Low aim':'Crouch':aim?'Aim':'Idle'
}

// Shared scratch is used serially, once for each visible actor. Cache bone
// lengths and the carbine's rest frame from the bind pose, not an action clip.
const V=()=>new Vector3(),Q=()=>new Quaternion()
const up=V().set(0,1,0),euler=new Euler(),matrix=new Matrix4()
const position=Array.from({length:24},V),rotation=Array.from({length:24},Q)
const v=V(),w=V(),q=Q(),slope=Q(),pole=V(),axis=V(),dir=V()
const skeletons=new WeakMap()
function skeleton(rig){
  if(skeletons.has(rig.bind))return skeletons.get(rig.bind)
  const bind=Array.from({length:rig.size/12},(_,i)=>V().fromArray(rig.bind,i*3))
  const gun=Q().setFromRotationMatrix(gunFrame(rig)).invert()
  const rigging={bind,gun,length:bind.map((b,i)=>i?b.distanceTo(bind[i-1]):0)}
  skeletons.set(rig.bind,rigging)
  return rigging
}
function angles(out,x,y,z,order='YXZ'){
  return out.setFromEuler(euler.set(x,y,z,order))
}
function join(body,j,parent){
  return position[j].subVectors(body.bind[j],body.bind[parent]).applyQuaternion(rotation[parent]).add(position[parent])
}
function point(body,j){
  const from=v.subVectors(body.bind[j+1],body.bind[j]).normalize()
  const to=w.subVectors(position[j+1],position[j]).normalize()
  rotation[j].setFromUnitVectors(from,to)
}
// Solve a two-link chain with the law of cosines. The pole controls which
// side bends. Wrist and ankle targets are in actor space, so the hand stays
// on a moving grip and the support foot stays on the ground during a blend.
function limb(body,j,bend){
  const a=position[j],b=position[j+1],end=position[j+2]
  const r=body.length[j+1],s=body.length[j+2]
  axis.subVectors(end,a)
  const reach=axis.length()
  const d=clamp(reach,Math.abs(r-s)+.001,r+s-.001)
  axis.normalize()
  if(reach!==d)end.copy(a).addScaledVector(axis,d)
  const along=(r*r-s*s+d*d)/(2*d)
  dir.copy(bend).addScaledVector(axis,-axis.dot(bend)).normalize()
  b.copy(a).addScaledVector(axis,along).addScaledVector(dir,Math.sqrt(Math.max(0,r*r-along*along)))
  point(body,j);point(body,j+1)
}

const floorNormal=V()
function terrain(a,flat){
  if(flat){floorNormal.copy(up);slope.identity();return}
  const ground=a.sim?.world?.height??height
  const h=ground(a.x,a.z),s=sin(a.yaw),c=cos(a.yaw)
  const dx=(ground(a.x+.25,a.z)-h)*4
  const dz=(ground(a.x,a.z+.25)-h)*4
  floorNormal.set(-dx*c-dz*s,1,dx*s-dz*c).normalize()
  if(a.climb)floorNormal.lerp(up,a.jump).normalize()
  slope.setFromUnitVectors(up,floorNormal)
}

// Traverse a straight, constant-speed stance phase, then carry the boot
// forward on a curved recovery. Step lengths are in model space and match
// displacement, including strafes, backing up and slow tactical movement.
function foot(a,body,j,side,low,move,run,roll,advance){
  const t=phase(a.step+(side>0?.5:0)),rear=side>0
  const feet=a.feet,boot=rear?feet.right:feet.left
  const settle=feet.changing&&!feet.walking?feet.weight:0
  move*=1-settle
  run*=1-settle
  const lateral=Math.abs(a.dx)
  // A low step briefly overlaps the opposite plant.
  const duty=lerp(Math.min(.56,(.8-.484*lateral)/a.stride),.516,low)
  const swing=unit((t-duty)/(1-duty))
  // Let the weight settle first, then bring the rear boot through a
  // little faster at mid-swing. The support foot stays on its line.
  const delay=.51*low*Math.abs(a.dz)+advance*(.161-.41*swing)
  const carry=swing-delay*swing*(1-swing)
  const along=(duty*.5-t+smooth(carry))*a.stride*move
  const across=swing?lerp(along,(smooth(swing)-.5)*duty*a.stride*move,.8*lateral):along
  const lift=sin(Math.PI*swing)**2
  const turn=diff(a.pivotTo,a.heading)
  const pivot=unit(a.pivot*2-(turn*side<0?1:0))
  const yaw=diff(a.yaw,a.heading)-turn*smooth(pivot)
  const turnLift=sin(pivot*Math.PI)**2
  let set=rear?ease(.05,.88,a.low):low
  if(rear&&settle)set=lerp(set,+feet.low,settle)
  // In a full sideways shuffle the boots are staggered front-to-back.
  // Allow the trailing foot closer in to avoid an exaggerated split.
  const sideStep=low*ease(.89,.995,lateral)
  const offset=lerp(halfStance,.111+.43*duty*a.stride*lateral+.011*low+.024*advance-.116*sideStep,move)
  const stance=rear?.162+set*.635:-.173
  const travel=.048+.112*lateral*side+low*(.145+.071*side)+advance*(.073-.029*side)+.04*run
  let x=side*Math.max(.08-.124*sideStep,offset+side*across*a.dx),z=lerp(stance,travel,move)+along*a.dz
  let raise=turnLift*.048+(rear?.088*sin(Math.PI*set):0)*(1-move)+lift*(.069+.115*run-.028*low)*(1-.52*lateral)*move
  // Heel strike, sole plant, toe release. The trailing boot stays up on
  // its ball in a low stance, letting the knee face forward under the hip.
  const f=a.dz<0?t:1-phase(t+1-duty)
  const toe=ease(duty*.67,duty+.08,f)-ease(duty+.15,.93,f)
  const heel=1-ease(0,.12,f)+ease(.81,1,f)
  let pitch=move*(.22*heel-(.55+.47*run)*toe)*Math.abs(a.dz)*(1-low)
  // Keep the lead sole flat, then roll over the toe as the knee passes.
  const push=ease(.371,.501,f)-ease(.714-.028*advance,.896-.036*advance,f)
  pitch-=low*lerp(rear?.816:0,(.791-.087*advance)*push*Math.abs(a.dz)+.071*lift,move)
  if(!rear){
    x-=.083*smooth(a.work)
    z-=.247*a.lunge*(1-low)
    raise+=.073*sin(Math.PI*a.lunge)*(1-low)+.028*sin(Math.PI*a.work)
  }else pitch-=.44*a.lunge*(1-low)
  if(rear&&a.ledge){
    z-=.245*low*a.ledge*(1-ease(.35,1.14,Math.abs(diff(a.yaw-yaw,a.vaultYaw))))
    raise+=.115*a.ledge*smooth(a.landing)
  }
  if(a.climb){
    const f=a.cross
    const tuck=(ease(0,.25,f)-ease(.69,1,f))*a.vaultWeight
    const forward=rear?.34-.41*ease(.46,.76,f):.12-.30*ease(.25,.47,f)
    x=lerp(x,side*.17,tuck);z=lerp(z,forward,tuck)
    pitch=lerp(pitch,rear?-.64:-.16,tuck)
    // Hold the lead sole on the obstacle as the body passes over it.
    const plant=rear?0:(ease(.23,.42,f)-ease(.506,.64,f))*a.vaultWeight
    if(plant){
      z=lerp(z,clamp(a.plant,-.30,.25),plant)
      pitch*=1-plant
    }
    z+=a.setback
    const step=ease(.015,rear?.43:.30,f)-ease(rear?.706:.666,1,f)
    const surface=(rear?a.vaultTop+.085:a.stepTop+.064-.062*plant)-(a.sim?.world?.height??height)(a.x,a.z)
    // Reach slightly below the root when planting on a downhill rail.
    raise=Math.max(raise*(1-tuck)-.12*plant,(surface*step*a.vaultWeight-a.lift)/a.root.scale.x)
  }else if(a.jump){
    const tuck=a.jump
    x=lerp(x,side*.18,tuck);z=lerp(z,rear?.44:-.12,tuck)
    raise+=tuck*(rear?.21:.43)
    pitch=lerp(pitch,rear?-1.03:-.29,tuck)
  }
  v.set(x,raise,z).applyAxisAngle(up,yaw)
  // A planted lead foot points forward. The rear boot opens out under
  // the weight-bearing knee. Raising the weapon must keep both plants.
  const open=(1-move)*(1-low)
  let toeYaw=yaw-side*lerp(.13,rear?.53:.085,open)-.24*a.dx*move
  if(feet.changing){
    const {from}=boot,first=boot===feet.first
    const step=Math.max(feet.travel,feet.time*.86)
    // At launch, roll off the support toe on gait time. A sidestep
    // releases some of that hold to keep the knees from crossing.
    let release=ease(boot.begin,boot.end,feet.time),follow=1
    if(feet.walking){
      release=first?ease(0,.14,step):ease(duty-.023,duty+.24,step+feet.offset)
      if(!feet.start)release=ease(0,.111,feet.time)
      follow=feet.start&&!first?1-.71*ease(.1,.51,lateral):0
    }
    const hold=(1-release)*feet.weight*(1-roll)
    v.x=lerp(v.x,feet.tx*follow+from.x*feet.c+from.z*feet.s,hold)
    v.z=lerp(v.z,feet.tz*follow+from.z*feet.c-from.x*feet.s,hold)
    toeYaw+=diff(boot.angle+feet.turn,toeYaw)*hold
    if(feet.walking){
      const blend=1-ease(0,.14,step)
      v.y=lerp(v.y,from.y,blend)
      pitch=lerp(pitch,boot.takeoff,blend)
    }else{
      // Land the swinging foot before lifting the supporting one.
      const start=first?from.y:from.y*(1-ease(0,.08,feet.time))
      v.y=lerp(v.y,start,hold)+Math.min(.091,boot.distance*.15)*sin(release*Math.PI)*feet.weight
      pitch=lerp(pitch,boot.takeoff,hold)
    }
  }
  boot.point.copy(v);boot.pitch=pitch;boot.turn=toeYaw
  const sole=body.bind[j].y,tip=pitch<0?-.226:.094
  w.set(0,sole,-tip).applyQuaternion(angles(q,pitch,toeYaw,0))
  w.add(dir.set(0,0,tip).applyAxisAngle(up,toeYaw))
  // Tilt the sole around its contact point, without moving that point
  // horizontally (which would make a planted foot skate downhill).
  v.x-=.16*floorNormal.x;v.z-=.16*floorNormal.z
  v.y-=(v.x*floorNormal.x+v.z*floorNormal.z)/floorNormal.y
  position[j].copy(v).add(w.applyQuaternion(slope))
  rotation[j].copy(slope).multiply(q)
  if(roll){
    position[j].lerp(v.set(rear?.66:.86,rear?.135:.08,rear?.34:.11).applyQuaternion(slope),roll)
    rotation[j].slerp(angles(q,rear?-.58:-.19,-.06,1.5,'ZXY').premultiply(slope),roll)
  }
}

// Keep the hips on the cushion and fold the legs into the footwell.
function seatedLegs(body){
  position[0].set(0,.874,0)
  rotation[0].identity()
  for(const j of [14,18]){
    const sign=j===14?-1:1
    join(body,j,0)
    position[j+2].set(sign*.136,.513,-.474)
    rotation[j+2].identity()
    limb(body,j,pole.set(sign*.108,1,-1))
    rotation[j+3].identity()
    join(body,j+3,j+2)
  }
}

function legs(a,body,low,move,run,work,roll,cycle){
  // Moving forward from a low stance, keep the hips over the front
  // boot and the knees apart as the other leg passes underneath.
  const advance=low*ease(.5,.95,-a.dz)
  foot(a,body,16,-1,low,move,run,roll,advance)
  foot(a,body,20,1,low,move,run,roll,advance)
  const feet=a.feet
  feet.placed=true;feet.x=a.x;feet.z=a.z;feet.yaw=a.yaw
  const drop=ease(0,.72,a.fall)
  const breathe=.003*sin(cycle)
  const sway=sin(TAU*a.step)*move
  let hips=lerp(.972,.715,low)-work*.085+breathe
  hips+=move*(-.021-.052*run+.047*low+.031*advance+(.016+run*.017-.01*low)*cos((a.step-.22-.135*run)*TAU*2))
  hips-=a.landing*.084+a.lunge*.085*(1-low)
  const transfer=feet.changing?low*feet.weight*(1-move)*
    (1-ease(.13,.64,Math.abs(position[16].z-position[20].z))):0
  hips+=.055*transfer
  // Keep the hips over the planted boot and the sight picture level.
  const shift=.013+.252*low+.071*run-(.005*low+.003*advance)*move-.086*a.pitch-.125*a.lunge*(1-low)-.092*transfer
  position[0].set(-.012-.035*low*(1-move)-(.024+.012*low)*sway,lerp(hips,.225,drop),shift)
  if(a.climb)position[0].z+=a.setback
  // In the resting carry the weight settles on the rear leg, with a
  // small opposing bank of the shoulders. Both feet stay planted.
  if(a.relaxed)position[0].addScaledVector(v.set(.031,.008,-.012),a.relaxed)
  if(roll)position[0].lerp(v.set(.012,.257,.04).applyQuaternion(slope),roll)
  const twist=-.17*(1-move)-.04*a.relaxed-.11*low-.13*move*cos(TAU*a.step)-.23*move*a.dx+.19*a.lunge
  angles(rotation[0],-.05-.33*low,twist,.032*sway-.018*a.relaxed)
  if(roll)rotation[0].slerp(angles(q,0,-.12,1.47,'ZXY').premultiply(slope),roll)
  if(a.prone){
    const weight=smooth(a.prone)
    position[0].lerp(v.set(0,.18,.65).applyQuaternion(slope),weight)
    rotation[0].slerp(angles(q,-1.48,0,0).premultiply(slope),weight)
    for(const j of [16,20]){
      const side=j===16?-1:1,stride=.10*side*move*sin(TAU*a.step)
      position[j].lerp(v.set(side*.23,.115,1.45+stride).applyQuaternion(slope),weight)
      rotation[j].slerp(angles(q,-1.3,0,side*.45).premultiply(slope),weight)
    }
  }
  // Lower the pelvis for a long plant. On steep grades, shorten the
  // downhill step in the terrain plane instead of buckling the hips.
  const floor=position[0].y-.073
  for(let j=14;j<=18;j+=4){
    const hip=join(body,j,0),ankle=position[j+2]
    const reach=body.length[j+1]+body.length[j+2]-.009
    const limit=Math.sqrt(Math.max(0,reach*reach-(hip.x-ankle.x)**2-(hip.z-ankle.z)**2))
    if(hip.y>ankle.y+limit){
      const drop=Math.max(Math.min(hip.y-ankle.y-limit,position[0].y-floor),
        (v.subVectors(hip,ankle).dot(floorNormal)-reach)/floorNormal.y)
      position[0].y-=Math.max(0,drop)*(1-roll)
    }
  }
  for(let j=14;j<=18;j+=4){
    const s=j===14?-1:1
    const hip=join(body,j,0),ankle=position[j+2]
    const reach=body.length[j+1]+body.length[j+2]-.009
    if(!roll&&hip.distanceToSquared(ankle)>reach*reach){
      const rise=v.subVectors(ankle,hip).dot(floorNormal)
      v.addScaledVector(floorNormal,-rise)
      v.setLength(Math.sqrt(Math.max(0,reach*reach-rise*rise)))
      ankle.copy(hip).addScaledVector(floorNormal,rise).add(v)
    }
    const standing=.145+(j===18?.115*(1-move):0)
    const spread=lerp(standing,j===18?-.028:.079,low)+(.12*Math.abs(a.dx)+.08*advance)*move+.19*work
    pole.set(s*spread+a.dx*.22*move,.025,-1)
    if(a.prone)pole.lerp(v.set(s*.95,-.12,0).applyQuaternion(slope),smooth(a.prone))
    if(roll)pole.lerp(v.set(.05,.24,-1).applyQuaternion(slope),roll)
    limb(body,j,pole)
    rotation[j+3].copy(rotation[j+2])
    join(body,j+3,j+2)
  }
}

// The face rests on the comb at a constant angle to the optic. Rotate
// this entire frame with aim elevation so the headset clears the stock.
const cantAngle=.085
const cheek=angles(Q(),0,0,cantAngle).multiply(angles(q,-.227,-.06,-.461))
const lowComb=angles(Q(),0,0,cantAngle).multiply(angles(q,-.423,-.097,-.55))
const freeHead=angles(Q(),-.079,-.042,-.105)
function torso(a,body,u,low,move,run,aim,work,roll,cycle){
  const breath=sin(cycle),step=TAU*a.step,sway=move*sin(step)
  const stress=u.hit>0&&(u.hp>0)?sin(Math.PI*u.hit/.55)*Math.exp((u.hit-.55)*7):0
  const hit=diff(u.hurtAngle||0,u.yaw)
  const pitch=-.124+.09*a.relaxed-.267*a.jump-low*.633-run*.267-move*(.04-.109*low)-aim*.092+.25*a.pitch+
    .014*breath+.015*move*cos(step*2)+.15*stress*cos(hit)-work*.15-a.landing*.2-a.lunge*.234*(1-low)
  const yaw=-.265+.146*a.relaxed-.141*a.jump-.07*low+.115*sway+.59*a.lunge
  const tilt=.03*sway+.028*a.relaxed-.068*move*a.dx+.15*stress*sin(hit)+.046*aim
  const dead=smooth(a.dead),pulse=(1-dead)*breath
  const lean=(u.lean||0)*(1-roll)
  for(let j=1;j<=3;j++){
    join(body,j,j-1)
    position[j].x+=.08*lean
    angles(rotation[j],pitch*lerp((j+1)/4,.79+.07*j,low),yaw*j/3,tilt*j/3-.4*lean,'ZXY')
    if(a.prone)rotation[j].slerp(angles(q,-1.45+.075*j,0,0).premultiply(slope),smooth(a.prone))
    if(roll)rotation[j].slerp(angles(q,-.11,-.41,1.265+.166*dead+.018*pulse,'ZXY').premultiply(slope),roll)
  }
  join(body,4,3)
  // Tuck the chin and bank the neck toward the stock in a cheek weld.
  position[4].add(v.set(0,-.025*low-.008*aim,0).applyQuaternion(rotation[3]))
  angles(rotation[4],-.124+.08*a.relaxed-.433*low-.14*aim+.49*a.pitch,-.08,-.44*aim)
  if(a.prone)rotation[4].slerp(angles(q,-.52,0,0),smooth(a.prone))
  join(body,5,4)
  const glance=(1-aim)*(.147*sin(cycle*.5)+.031*sin(cycle*1.5))
  angles(rotation[5],-.045+.102*a.relaxed+.016*breath-.079*low+a.pitch-work*.42,glance+.134*a.relaxed,.03*sway)
  if(aim){
    const sight=a.rig.weapon?.pistol?freeHead:a.rig.fit?lowComb:cheek
    rotation[5].slerp(angles(q,a.pitch,0,0).multiply(sight),aim)
  }
  if(roll){
    rotation[4].slerp(angles(q,-.15,-.42,1.1+1.12*dead,'ZXY').premultiply(slope),roll)
    join(body,5,4)
    rotation[5].slerp(angles(q,-.24+.039*pulse,-.46,1.18+.62*dead,'ZXY').premultiply(slope),roll)
  }
  for(let j=6;j<=10;j+=4){
    join(body,j,3)
    rotation[j].copy(rotation[3])
    if(a.relaxed)rotation[j].multiply(angles(q,0,0,(j===10?-.076:.043)*a.relaxed))
    if(j===10)rotation[j].multiply(angles(q,0,0,.21*aim*(1-roll)))
    join(body,j+1,j)
  }
}

const gunQ=Q(),eyePoint=V(),carbine=V()
// A long fore-end, an extended pistol stance or an uphill shot can
// exceed a wrist's reach. Draw the weapon back along the sight line
// before solving either elbow so the glove never slides off its grip.
function fitReach(body,shoulder,grip,weight){
  const span=body.length[shoulder+1]+body.length[shoulder+2]-.002
  const delta=v.subVectors(position[shoulder],carbine).applyQuaternion(q).sub(grip.position)
  if(delta.lengthSq()<=span*span)return
  const d=span*span-delta.x*delta.x-delta.y*delta.y
  if(d>0&&delta.z>0)delta.set(0,0,delta.z-Math.sqrt(d))
  else delta.multiplyScalar(1-span/delta.length())
  carbine.addScaledVector(delta.applyQuaternion(gunQ),weight)
}
function rifle(a,body,low,move,run,aim,work,roll,cycle,level,hipFire){
  const {fit,weapon}=a.rig
  const handOff=Math.max(work,smooth(a.optics))
  const step=TAU*a.step
  const breath=sin(cycle),sway=move*sin(step)
  const ready=low*(1-run)
  const reload=a.reload
  const rack=(ease(0,.2,reload)-ease(.79,1,reload))*smooth(a.rack)
  const sling=sin(Math.PI*a.melee)*smooth(a.draw)
  // The whole body clears the obstacle. Brace the rifle in both hands
  // and tuck the muzzle above the lead knee during flight.
  const elevation=-.525-.044*a.relaxed+.28*a.jump+.425*ready+.07*run+.019*breath+.036*move*cos(step*2)
  const yaw=.575+.445*a.relaxed+.155*a.jump-.47*ready+.078*sway+.17*run
  const cant=-.038-.06*a.relaxed+.04*sway
  angles(gunQ,lerp(elevation,-.68,sling),lerp(yaw,1.1,sling),lerp(cant,-.07,sling))
  carbine.set(-.076+.1*a.relaxed,.002-.087*a.relaxed-.078*sling+.03*run,-.123-.139*a.relaxed-.084*sling)
    .applyQuaternion(rotation[3]).add(position[11])
  // Carry the rifle above the knee, within the support arm’s reach.
  if(sling){carbine.y+=.094*sling;carbine.z-=.042*sling}
  if(rack){
    // Roll the feed toward the support hand, including top-fed and
    // rear-mounted magazines. Present the pistol close to the chest.
    const top=fit?.top,back=fit?.behind,pistol=weapon?.pistol
    gunQ.slerp(angles(q,pistol?.28:.04,back?.17:.38,top?.64:-.43),rack)
    carbine.lerp(v.set(-.09,-.047,pistol?.056:back?-.29:-.189).add(position[11]),rack)
  }
  if(handOff&&fit?.holster){
    // Seat the pistol against the same thigh joint as the retention shell.
    v.subVectors(fit.holster,body.bind[14]).applyQuaternion(rotation[14]).add(position[14])
    gunQ.slerp(q.multiplyQuaternions(rotation[14],fit.holsterTurn),handOff)
    carbine.lerp(v,handOff)
  }else if(handOff){
    // Gravity draws the muzzle below the strap. Shorten the sling and
    // tip the barrel forward when kneeling beside a casualty.
    const height=ease(.96,1.46,position[11].y)
    angles(q,-.83-.54*height+.037*sway,-.44,1.16)
    v.set(.13,-.039-.146*height,.016).add(position[11])
    const tip=w.set(0,0,-(fit?.length??.929)).applyQuaternion(q).add(v)
    v.y+=Math.max(0,(.069-tip.dot(floorNormal))/floorNormal.y)
    gunQ.slerp(q,handOff)
    carbine.lerp(v,handOff)
  }
  // Anchor the optic axis to the right eye. During recoil the rifle
  // pivots a few degrees at the stock without losing either wrist.
  if(aim){
    angles(q,a.pitch+.002*breath,0,cantAngle)
    eyePoint.set(.0315,1.724,-.154).sub(body.bind[5]).applyQuaternion(rotation[5]).add(position[5])
    // Hip fire keeps the bore forward. Drop the stock in rifle space
    // to clear the cheek even when looking down a steep grade.
    if(hipFire)carbine.add(v.set(0,-.05*hipFire,0).applyQuaternion(q))
    carbine.lerp(v.set(.0025,-(fit?.sight??.082),fit?.relief??.178).applyQuaternion(q).add(eyePoint),aim)
    gunQ.slerp(q,Math.max(aim,hipFire))
  }
  if(a.climb&&a.highWall&&a.cross<.34){
    // Briefly tip the bore over the wall with both hands still on it.
    const check=(ease(0,.10,a.cross)-ease(.13,.34,a.cross))*a.vaultWeight
    gunQ.premultiply(angles(q,.31*check,.14*check,0))
  }
  if(a.recoil){
    const impulse=a.recoil*(weapon?.kick??1)
    if(fit&&weapon.pistol)carbine.add(v.copy(fit.right.center).applyQuaternion(gunQ))
    gunQ.multiply(angles(q,(weapon?.pistol?.139:.055)*impulse,0,.012*impulse))
    if(fit&&weapon.pistol)carbine.sub(v.copy(fit.right.center).applyQuaternion(gunQ))
    carbine.z+=.03*impulse
  }
  if(roll){
    carbine.lerp(v.set(-.381,.132,-.38).applyQuaternion(slope),roll)
    gunQ.slerp(angles(q,-.03,-1.15,-1.25).premultiply(slope),roll)
  }
  if(fit&&handOff<1&&roll<1){
    const hold=1-Math.max(handOff,roll)
    q.copy(gunQ).invert()
    fitReach(body,11,fit.right,hold*(1-sling))
    fitReach(body,7,fit.left,hold*(1-rack))
  }
  if(a.sling){
    const strap=a.sling
    const tension=(fit&&level===0?1:handOff)*(1-roll)
    strap.visible=level<2&&tension>0&&!weapon?.pistol
    if(strap.visible){
      // Single-point webbing runs from the rear of the receiver to
      // the shoulder, retaining the primary during a knife draw.
      v.set(.018,-.012,-.091).applyQuaternion(gunQ).add(carbine)
      w.set(-.01+.062*handOff,.025+.02*handOff,-.102+.12*handOff).applyQuaternion(rotation[3]).add(position[11])
      strap.position.lerpVectors(v,w,.5)
      strap.scale.set(tension,w.sub(v).length(),tension)
      strap.quaternion.setFromUnitVectors(up,w.normalize())
    }
  }
  position[22].copy(carbine)
  rotation[22].multiplyQuaternions(gunQ,body.gun)
  for(let j=9;j<=13;j+=4){
    if(fit){
      const grip=j===9?fit.left:fit.right
      position[j].copy(grip.position).applyQuaternion(gunQ).add(carbine)
      rotation[j].multiplyQuaternions(gunQ,grip.turn).multiply(body.gun)
    }else{
      join(body,j,22)
      rotation[j].copy(rotation[22])
    }
  }
  join(body,23,22)
  rotation[23].copy(rotation[22])
}

const actionQ=Q(),actionPoint=V()
function cycleAction(a,body,u){
  const {weapon,fit}=a.rig
  let lift=0,pull=0,reach=0
  if(a.bolt&&fit?.bolt){
    // Bring the trigger hand up to the handle. Lift, draw, push, then
    // lock it closed before the hand returns to the pistol grip.
    const t=1-a.bolt/weapon.cool
    reach=ease(.035,.16,t)-ease(.74,.9,t)
    lift=.96*(ease(.16,.27,t)-ease(.63,.74,t))
    pull=.078*(ease(.27,.405,t)-ease(.495,.63,t))
  }else if(weapon.pistol){
    const locked=u.ammo===0&&(!u.reload||a.reload<.81)
    pull=.033*(locked?1:ease(.20,.79,a.recoil))
  }
  // The action rotates about the bore and slides along its own axis.
  actionPoint.set(0,0,pull).applyQuaternion(gunQ).add(carbine)
  angles(actionQ,0,0,lift).premultiply(gunQ)
  if(reach){
    v.copy(fit.bolt).add(fit.right.reach).applyQuaternion(actionQ).add(actionPoint)
    position[13].lerp(v,reach)
  }
  actionQ.multiply(body.gun)
  if(reach)rotation[13].slerp(actionQ,reach)
}

function hands(a,body,u,move,run,work,roll,cycle,level){
  if(a.blade)a.blade.visible=false
  if(a.binoculars)a.binoculars.visible=false
  if(a.rack){
    const {fit,weapon}=a.rig
    const t=a.reload,weight=smooth(a.rack)
    const reach=(ease(.035,.19,t)-ease(.8,.95,t))*weight
    const clear=(ease(.22,.36,t)-ease(.67,.78,t))*weight
    const pocket=(weapon?.pellets?1-ease(.22,.63,t):ease(.34,.48,t)-ease(.54,.66,t))*weight
    // Magazine, support glove and wrist move together until the magazine
    // seats. The trigger hand retains the gun for the entire action.
    if(fit){
      const grip=fit.reload
      // Move the magazine by the displacement of its grasp point. The
      // joint pivot in the original GLB need not match this magazine.
      v.copy(grip.center).applyQuaternion(gunQ).add(carbine)
      position[23].sub(v)
      v.add(w.set(0,fit.clear*clear,0).applyQuaternion(gunQ))
      v.lerp(w.set(-.128,-.1,-.249).applyQuaternion(rotation[3]).add(position[3]),pocket)
      position[23].add(v)
      w.copy(grip.reach)
      q.copy(grip.turn)
    }else{
      v.set(0,-.107-clear*.129,-.35).applyQuaternion(gunQ).add(carbine)
      v.lerp(w.set(-.128,-.1,-.249).applyQuaternion(rotation[3]).add(position[3]),pocket)
      position[23].copy(v)
      w.set(-.1207,-.112,-.0363)
      angles(q,Math.PI/2+.07,.469,0)
    }
    // Let the fingers arc around the magazine well.
    w.x-=.154*(1-reach)
    position[9].lerp(w.applyQuaternion(gunQ).add(v),reach)
    rotation[9].slerp(q.premultiply(gunQ).multiply(body.gun),reach)
  }
  if(a.draw){
    const t=a.melee
    const reach=(ease(0,.17,t)-ease(.72,1,t))*smooth(a.draw)
    const stab=a.lunge
    v.set(.086,-.477,.03).add(position[11])
    v.lerp(w.set(-.118,-.058,-.51).add(position[11]),stab)
    position[13].lerp(v,reach)
    angles(q,lerp(-.21,-1.688,stab),.12,-.098)
    rotation[13].slerp(q.multiply(body.gun),reach)
    if(a.blade&&level<2&&t>.15&&t<.84&&a.draw>.5){
      const blade=a.blade
      blade.visible=true
      blade.quaternion.copy(body.gun).invert().premultiply(rotation[13])
      v.set(0,-.082,-.217).applyQuaternion(blade.quaternion)
      w.subVectors(body.bind[13],body.bind[22]).applyQuaternion(rotation[13])
      blade.position.copy(position[13]).add(v).sub(w)
    }
  }
  // Meet at chest height before lifting the binoculars. Both gloves
  // stay locked to that frame from pickup to release.
  const watch=ease(0,.52,a.optics)
  if(watch){
    v.set(0,1.725,-.24).sub(body.bind[5]).applyQuaternion(rotation[5]).add(position[5])
    const drop=1-smooth(a.optics)
    v.y-=.283*drop
    v.z-=.133*drop
    if(a.binoculars&&level<2&&watch===1){
      const b=a.binoculars
      b.visible=true;b.position.copy(v)
      b.quaternion.copy(rotation[5])
    }
  }
  for(let j=9;j<=13;j+=4){
    const side=j===9?-1:1
    const hand=position[j],shoulder=position[j-2]
    if(u.transport!=null){
      // Grip opposite sides of the wheel or rest both hands on the knees.
      if(u.role==='leader')hand.set(side*.182,1.272,-.428)
      else hand.set(side*.132,.994,-.336)
      angles(rotation[j],-.76,side*.19,side*.13).multiply(body.gun)
    }else if(u.side===3){
      const swing=side*cos(TAU*a.step)*move
      // Opposite arm and leg lead, with more elbow flex on the run.
      hand.set(side*.052,-.483+.181*run+(.037+.115*run)*swing,-.074-.228*swing-.079*run)
        .add(shoulder)
      hand.lerp(w.set(.05*side,-.165,-.371+.039*side).add(position[3]),.965*smooth(a.unarmed))
    }else if(watch){
      if(side<0){w.set(-.118,-.046,.082);angles(q,-.333,.238,-.123)}
      else{w.set(.106,-.017,.016);angles(q,-1.43,0,0)}
      hand.lerp(w.applyQuaternion(rotation[5]).add(v),watch)
      rotation[j].slerp(q.premultiply(rotation[5]).multiply(body.gun),watch)
    }
    if(work){
      const free=smooth(a.rescue)
      w.set(side*.084,.535+.095*free+side*.026*sin(cycle*7),-.367+.012*cos(cycle*7))
      hand.lerp(w,work)
      rotation[j].slerp(angles(q,-.86+.41*free,side*.39,side*.14).multiply(body.gun),work)
    }
    if(roll){
      hand.lerp(w.set(side<0?-.24:-.226,side<0?.114:.221,side<0?-.45:-.261).applyQuaternion(slope),roll)
      rotation[j].slerp(angles(q,-.05,side*.53,-1.21).premultiply(slope),roll)
    }
  }
  for(let j=7;j<=11;j+=4){
    const side=j===7?-1:1
    // Roll the trigger elbow out just enough to keep the wrist straight.
    // The support elbow settles lower and closer to the ribs.
    const bend=pole.set(side*lerp(.465,side>0?.19:.36,a.relaxed),-1,lerp(.26,side>0?-.95:-.19,a.relaxed))
    if(a.prone)bend.lerp(v.set(side*.95,-.38,.15),smooth(a.prone))
    if(side<0&&work)bend.lerp(v.set(-.95,.08,-.34),work)
    if(u.side===3)bend.set(side*.46,-.23,.78)
    if(roll)bend.lerp(v.set(-.92,.019,.31).applyQuaternion(slope),roll)
    limb(body,j,bend)
    if(u.side===3)rotation[j+2].copy(rotation[j+1])
  }
}

function writeJoint(palette,i,p,r,origin){
  const m=matrix.makeRotationFromQuaternion(r).elements,k=i*12
  v.copy(origin).applyQuaternion(r)
  palette[k]=m[0];palette[k+1]=m[4];palette[k+2]=m[8];palette[k+3]=p.x-v.x
  palette[k+4]=m[1];palette[k+5]=m[5];palette[k+6]=m[9];palette[k+7]=p.y-v.y
  palette[k+8]=m[2];palette[k+9]=m[6];palette[k+10]=m[10];palette[k+11]=p.z-v.z
}

// Build rigid rotations about the original joint pivots. Blending targets
// instead of matrices avoids shortening limbs halfway through a stance change.
export function solvePose(a,u,time,level,flat=false){
  const body=skeleton(a.rig),palette=a.palette
  const low=a.climb?lerp(smooth(a.low),.48,a.jump):smooth(a.low)*(1-.72*a.jump)
  const move=smooth(a.move),work=smooth(a.work)
  const lowered=Math.max(work,smooth(a.optics),sin(Math.PI*a.melee)*smooth(a.draw),
    (ease(0,.18,a.reload)-ease(.82,1,a.reload))*smooth(a.rack),
    (ease(0,.3,a.vault)-ease(.68,1,a.vault))*smooth(a.tuck))
  const run=a.run*move,roll=ease(.16,.94,a.fall)
  const hipFire=smooth(a.hipFire)*(1-lowered)
  const ready=u.side===3?0:Math.max(low*.77*(1-lowered),(.58-.18*run)*hipFire)
  const aim=lerp(ready,1,smooth(a.raise))
  const cycle=TAU*(time/4+u.id*.413)
  // Fade the diagonal carry before either hand needs to leave its grip.
  a.relaxed=u.side===3?0:(1-low)*(1-move)*(1-aim)*(1-ease(0,.86,lowered))*(1-a.landing)*(1-smooth(a.fall))
  const seated=u.transport!=null
  terrain(a,flat||seated)
  if(seated)seatedLegs(body)
  else legs(a,body,low,move,run,work,roll,cycle)
  torso(a,body,u,low,move,run,aim,work,roll,cycle)
  rifle(a,body,low,move,run,aim,seated?1:work,roll,cycle,level,hipFire)
  const action=a.rig.action
  if(action)cycleAction(a,body,u)
  hands(a,body,u,move,run,work,roll,cycle,level)
  for(let i=0;i<24;i++)writeJoint(palette,i,position[i],rotation[i],body.bind[i])
  if(action)writeJoint(palette,action,actionPoint,actionQ,body.bind[action])
  // Each foot turns independently about its own pivot. The receiving
  // hand, bore and sight retain the gun pose even mid-transition.
  const hinges=a.rig.fit?.legs
  if(hinges){
    const angle=travel*smooth(a.brace)
    for(let i=0;i<2;i++){
      const {axis,point,bind}=hinges[i]
      w.copy(point).applyQuaternion(gunQ).add(carbine)
      q.setFromAxisAngle(axis,angle).premultiply(gunQ).multiply(body.gun)
      writeJoint(palette,action+1+i,w,q,bind)
    }
  }
  finishJoints(a.rig,palette)
}
