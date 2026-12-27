// Body coordinates are metres, +Y up, -Z forward. This controller runs on
// the displayed actor only. Simulation and network hit volumes stay authoritative.
import {Vector3,Quaternion,Matrix4,Euler} from 'three'
import {height,clamp,lerp,diff,dist,TAU} from './world.js'
import {eye,RELOAD,KNIFE_TIME,VAULT_TIME} from './combat.js'
import {finishJoints} from './rig.js'

const unit=x=>clamp(x,0,1)
const smooth=t=>t*t*(3-2*t)
const ease=(a,b,x)=>smooth(unit((x-a)/(b-a)))
const phase=t=>t-Math.floor(t)
const approach=(x,target,step)=>x+clamp(target-x,-step,step)
const {sin,cos}=Math

export function resetMotion(a,id){
  Object.assign(a,{level:-1,elapsed:0,step:phase(id*.59),clip:'',lastTime:-1,
    x:0,z:0,yaw:0,dx:0,dz:-1,heading:0,pivot:1,pivotTo:0,atRest:false,
    move:0,speed:0,low:0,raise:0,pitch:0,aimUntil:0,flash:0,recoil:0,
    fall:0,dead:0,work:0,rescue:0,optics:0,landing:0,lift:0,unarmed:0,
    vault:0,melee:0,reload:0,lunge:0,tuck:0,draw:0,rack:0})
}

function helping(sim,u){
  if(!sim||u.side>=2||u.hp<=0)return false
  if(sim.release?.helper===u.id)return true
  for(const other of sim.friendlies)if(other.reviver===u.id)return true
  return false
}

function aimPitch(a,u){
  if(u.role==='leader')return u.pitch||0
  const target=a.sim?.units[u.aimTarget??u.target]
  if(!u.aim||!target)return u.pitch||0
  const dy=height(target.x,target.z)+eye(target)-.26-height(u.x,u.z)-eye(u)
  return Math.atan2(dy,dist(u,target))
}

// Advance even when skipping a distant mesh update. In particular, starting
// aim while running should never restart a step or snap the rifle into place.
export function advanceMotion(a,u,dt,time,cut,x,z){
  const active=u.hp>0,walking=active&&u.moving>.1&&!u.vault
  const tending=helping(a.sim,u)
  const aiming=active&&!tending&&!u.reload&&!u.melee&&!u.zoom&&!u.vault
  if(cut){
    a.yaw=a.heading=a.pivotTo=u.yaw
    a.pivot=1;a.dx=0;a.dz=-1;a.speed=0
    a.aimUntil=a.recoil=a.flash=a.landing=a.vault=a.melee=a.reload=0
  }
  if(u.flash>0){
    a.aimUntil=time+.42
    if(u.flash>a.flash)a.recoil=1
  }
  const aim=aiming&&(u.aim||time<a.aimUntil)
  const low=!!(u.crouch||tending)
  const change=cut?1:dt
  a.low=approach(a.low,+low,change*2.65)
  a.raise=approach(a.raise,+aim,change*(u.flash?9:5))
  a.work=approach(a.work,+tending,change*3)
  a.rescue=approach(a.rescue,+(a.sim?.release?.helper===u.id),change*3)
  a.optics=approach(a.optics,+(active&&!tending&&!u.reload&&!u.vault&&!!u.zoom),change*3.8)
  a.fall=approach(a.fall,+!active,change*(active?1.15:1.42))
  a.dead=approach(a.dead,+!!u.dead,change*2)
  const starting=walking&&!a.move
  a.move=approach(a.move,+walking,change*(walking?4.6:3.4))
  a.unarmed=approach(a.unarmed,+(u.side===3&&!a.sim?.saved),change*2.5)
  const action=cut?1:1-Math.exp(-dt*35)
  // A hit can cancel an action on any simulation tick. Retain its last
  // phase and blend the pose away instead of jumping to the first frame.
  a.tuck=approach(a.tuck,+!!u.vault,change*(u.vault?12:4))
  a.rack=approach(a.rack,+!!u.reload,change*(u.reload?12:4))
  a.draw=approach(a.draw,+!!u.melee,change*(u.melee?12:4))
  a.vault=u.vault?lerp(a.vault,unit(u.vault.elapsed/VAULT_TIME),action):a.tuck?a.vault:0
  a.reload=u.reload?lerp(a.reload,unit(1-u.reload/RELOAD),action):a.rack?a.reload:0
  a.melee=u.melee?lerp(a.melee,unit(1-u.melee/KNIFE_TIME),action):a.draw?a.melee:0
  a.landing=u.vault?ease(.76,.99,a.vault):Math.max(0,a.landing-dt*3.6)
  a.lift=lerp(a.lift,u.lift||0,action)
  a.lunge=(ease(.15,.42,a.melee)-ease(.52,.84,a.melee))*smooth(a.draw)
  a.flash=u.flash
  a.recoil*=Math.exp(-dt*14)
  const follow=cut?1:1-Math.exp(-dt*19)
  a.pitch=lerp(a.pitch,clamp(aimPitch(a,u),-.82,.85),follow)
  // A remote heading update can span a half-turn. Limit pivot speed
  // while the trailing boot is a full step away from the body.
  const turnLimit=dt*lerp(13.5,9.1,smooth(a.low))
  a.yaw+=clamp(diff(u.yaw,a.yaw)*follow,-turnLimit,turnLimit)
  const c=cos(a.yaw),s=sin(a.yaw)
  const vx=x-a.x,vz=z-a.z,d=Math.sqrt(vx*vx+vz*vz)
  if(walking){
    a.speed=cut||starting?u.moving:lerp(a.speed,u.moving,follow)
    if(!cut&&d>.00001){
      const turn=starting?1:1-Math.exp(-dt*6.4)
      a.dx=lerp(a.dx,(vx*c+vz*s)/d,turn)
      a.dz=lerp(a.dz,(vz*c-vx*s)/d,turn)
      // Begin on the foot that's already in front. Keep the same phase
      // when changing gait or reversing mid-stride.
      if(starting)a.step=phase((a.dz>.12?.49:0)+.048*a.step)
    }
  }
  const slow=1.03+.25*a.speed,fast=1.09+.36*a.speed
  a.stride=lerp(fast,slow,smooth(a.low))*(1-.22*Math.abs(a.dx))
  a.run=ease(1.95,4.7,a.speed)*(1-smooth(a.low))
  if(walking&&!cut)a.step=phase(a.step+Math.min(d,dt*8.5)/(a.stride*a.root.scale.x))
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
  const back=bind[rig.gun].clone().sub(v.fromArray(rig.muzzle)).normalize()
  const right=V().crossVectors(up,back).normalize()
  const gun=Q().setFromRotationMatrix(matrix.makeBasis(right,v.crossVectors(back,right),back)).invert()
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
  const h=height(a.x,a.z),s=sin(a.yaw),c=cos(a.yaw)
  const dx=(height(a.x+.25,a.z)-h)*4
  const dz=(height(a.x,a.z+.25)-h)*4
  floorNormal.set(-dx*c-dz*s,1,dx*s-dz*c).normalize()
  slope.setFromUnitVectors(up,floorNormal)
}

// Traverse a straight, constant-speed stance phase, then carry the boot
// forward on a curved recovery. Step lengths are in model space and match
// displacement, including strafes, backing up and slow tactical movement.
function foot(a,body,j,side,low,move,run,roll){
  const t=phase(a.step+(side>0?.5:0)),rear=side>0
  const lateral=Math.abs(a.dx)
  const duty=Math.min(.56,(.8-.484*lateral-.069*low)/a.stride)
  const swing=unit((t-duty)/(1-duty))
  const along=(duty*.5-t+smooth(swing))*a.stride*move
  const across=swing?lerp(along,(smooth(swing)-.5)*duty*a.stride*move,.8*lateral):along
  const lift=sin(Math.PI*swing)**2
  const turn=diff(a.pivotTo,a.heading)
  const pivot=unit(a.pivot*2-(turn*side<0?1:0))
  const yaw=diff(a.yaw,a.heading)-turn*smooth(pivot)
  const turnLift=sin(pivot*Math.PI)**2
  const set=rear?ease(.05,.88,a.low):low
  // Open the stance by half the lateral stride so planted feet can
  // pass without crossing or dragging one another sideways.
  const offset=lerp(.163,.111+.43*duty*a.stride*lateral+.021*low,move)
  const stance=rear?.162+set*.635:-.173
  const travel=.048+.112*lateral*side+low*(.188+.026*side)+.04*run
  let x=side*Math.max(.08,offset+side*across*a.dx),z=lerp(stance,travel,move)+along*a.dz
  let raise=turnLift*.048+(rear?.088*sin(Math.PI*set):0)*(1-move)+lift*(.069+.115*run)*(1-.52*lateral)*move
  // Heel strike, sole plant, toe release. The trailing boot stays up on
  // its ball in a low stance, letting the knee face forward under the hip.
  const f=a.dz<0?t:1-phase(t+1-duty)
  const toe=ease(duty*.67,duty+.08,f)-ease(duty+.15,.93,f)
  const heel=1-ease(0,.12,f)+ease(.81,1,f)
  let pitch=move*(.22*heel-(.55+.47*run)*toe)*Math.abs(a.dz)*(1-low)
  pitch-=low*lerp(rear?.816:0,.91*ease(.07,.47,z)+.35*lift,move)
  if(!rear){
    x-=.083*smooth(a.work)
    z-=.247*a.lunge*(1-low)
    raise+=.073*sin(Math.PI*a.lunge)*(1-low)+.028*sin(Math.PI*a.work)
  }else pitch-=.44*a.lunge*(1-low)
  if(a.vault){
    const tuck=(ease(0,.45,a.vault)-ease(.59,1,a.vault))*smooth(a.tuck)
    x=lerp(x,side*.18,tuck);z=lerp(z,rear?.44:-.12,tuck)
    raise+=tuck*(rear?.21:.43)
    pitch=lerp(pitch,rear?-1.03:-.29,tuck)
  }
  const sole=body.bind[j].y,tip=pitch<0?-.226:.094
  v.set(x,raise,z).applyAxisAngle(up,yaw)
  const toeYaw=yaw-side*.13-.24*a.dx*move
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

function legs(a,body,low,move,run,work,roll,cycle){
  foot(a,body,16,-1,low,move,run,roll)
  foot(a,body,20,1,low,move,run,roll)
  const drop=ease(0,.72,a.fall)
  const breathe=.003*sin(cycle)
  const sway=sin(TAU*a.step)*move
  let hips=lerp(.972,.715,low)-work*.085+breathe
  hips+=move*(-.021-.052*run+.039*low+(.016+run*.017)*cos((a.step-.22-.135*run)*TAU*2))
  hips-=a.landing*.084+a.lunge*.085*(1-low)
  const shift=.013+.252*low+.071*run+.049*low*move-.086*a.pitch-.125*a.lunge*(1-low)
  position[0].set(-.012-.035*low-.024*sway,lerp(hips,.225,drop),shift)
  if(roll)position[0].lerp(v.set(.012,.257,.04).applyQuaternion(slope),roll)
  angles(rotation[0],-.05-.33*low,-.17*(1-move)-.11*low-.13*move*cos(TAU*a.step)-.23*move*a.dx+.19*a.lunge,.032*sway)
  if(roll)rotation[0].slerp(angles(q,0,-.12,1.47,'ZXY').premultiply(slope),roll)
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
    const spread=lerp(.145,j===18?-.028:.079,low)+.12*Math.abs(a.dx)*move+.19*work
    pole.set(s*spread+a.dx*.22*move,.025,-1)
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
function torso(a,body,u,low,move,run,aim,work,roll,cycle){
  const breath=sin(cycle),step=TAU*a.step,sway=move*sin(step)
  const stress=u.hit>0&&(u.hp>0)?sin(Math.PI*u.hit/.55)*Math.exp((u.hit-.55)*7):0
  const hit=diff(u.hurtAngle||0,u.yaw)
  const pitch=-.124-low*.633-run*.267-move*.04-aim*.092+.25*a.pitch+
    .014*breath+.015*move*cos(step*2)+.15*stress*cos(hit)-work*.15-a.landing*.2-a.lunge*.234*(1-low)
  const yaw=-.265-.07*low+.115*sway+.59*a.lunge
  const tilt=.03*sway-.068*move*a.dx+.15*stress*sin(hit)+.046*aim
  const dead=smooth(a.dead),pulse=(1-dead)*breath
  for(let j=1;j<=3;j++){
    join(body,j,j-1)
    angles(rotation[j],pitch*lerp((j+1)/4,.79+.07*j,low),yaw*j/3,tilt*j/3,'ZXY')
    if(roll)rotation[j].slerp(angles(q,-.11,-.41,1.265+.166*dead+.018*pulse,'ZXY').premultiply(slope),roll)
  }
  join(body,4,3)
  // Tuck the chin and bank the neck toward the stock in a cheek weld.
  position[4].add(v.set(0,-.025*low-.008*aim,0).applyQuaternion(rotation[3]))
  angles(rotation[4],-.124-.433*low-.14*aim+.49*a.pitch,-.08,-.44*aim)
  join(body,5,4)
  const glance=(1-aim)*(.147*sin(cycle*.5)+.031*sin(cycle*1.5))
  angles(rotation[5],-.045+.016*breath-.079*low+a.pitch-work*.42,glance,.03*sway)
  if(aim)rotation[5].slerp(angles(q,a.pitch,0,0).multiply(cheek),aim)
  if(roll){
    rotation[4].slerp(angles(q,-.15,-.42,1.1+1.12*dead,'ZXY').premultiply(slope),roll)
    join(body,5,4)
    rotation[5].slerp(angles(q,-.24+.039*pulse,-.46,1.18+.62*dead,'ZXY').premultiply(slope),roll)
  }
  for(let j=6;j<=10;j+=4){
    join(body,j,3)
    rotation[j].copy(rotation[3])
    if(j===10)rotation[j].multiply(angles(q,0,0,.21*aim*(1-roll)))
    join(body,j+1,j)
  }
}

const gunQ=Q(),eyePoint=V(),carbine=V()
function rifle(a,body,low,move,run,aim,work,roll,cycle,level){
  const handOff=Math.max(work,smooth(a.optics))
  const step=TAU*a.step
  const breath=sin(cycle),sway=move*sin(step)
  const ready=low*(1-run)
  const reload=a.reload
  const rack=(ease(0,.2,reload)-ease(.79,1,reload))*smooth(a.rack)
  const sling=sin(Math.PI*a.melee)*smooth(a.draw)
  const elevation=-.525+.425*ready+.07*run+.019*breath+.036*move*cos(step*2)
  const yaw=.575-.47*ready+.078*sway+.17*run
  const cant=-.038+.04*sway
  angles(gunQ,lerp(elevation,-.68,sling),lerp(yaw,1.1,sling),lerp(cant,-.07,sling))
  carbine.set(-.076,.002-.078*sling+.03*run,-.123-.084*sling).applyQuaternion(rotation[3]).add(position[11])
  if(rack){
    gunQ.slerp(angles(q,.04,.38,-.43),rack)
    carbine.lerp(v.set(-.09,-.047,-.189).add(position[11]),rack)
  }
  if(handOff){
    // Sling outside the right upper arm while both hands are occupied.
    gunQ.slerp(angles(q,-.96,-.49,1.16),handOff)
    carbine.lerp(v.set(.128,-.044,.039).add(position[11]),handOff)
  }
  // Anchor the optic axis to the right eye. During recoil the rifle
  // pivots a few degrees at the stock without losing either wrist.
  if(aim){
    angles(q,a.pitch+.002*breath,0,cantAngle)
    eyePoint.set(.0315,1.724,-.154).sub(body.bind[5]).applyQuaternion(rotation[5]).add(position[5])
    carbine.lerp(v.set(.0025,-.082,.178).applyQuaternion(q).add(eyePoint),aim)
    gunQ.slerp(q,aim)
  }
  if(a.recoil){
    gunQ.multiply(angles(q,.055*a.recoil,0,.012*a.recoil))
    carbine.z+=.03*a.recoil
  }
  if(roll){
    carbine.lerp(v.set(-.381,.132,-.38).applyQuaternion(slope),roll)
    gunQ.slerp(angles(q,-.03,-1.15,-1.25).premultiply(slope),roll)
  }
  if(a.sling){
    const strap=a.sling
    strap.visible=level<2&&handOff>0&&roll<1
    if(strap.visible){
      v.set(.012,-.018,-.047).applyQuaternion(gunQ).add(carbine)
      w.set(.056,.046,.02).applyQuaternion(rotation[3]).add(position[11])
      strap.position.lerpVectors(v,w,.5)
      strap.scale.set(handOff,w.sub(v).length(),handOff)
      strap.quaternion.setFromUnitVectors(up,w.normalize())
    }
  }
  position[22].copy(carbine)
  rotation[22].multiplyQuaternions(gunQ,body.gun)
  for(let j=9;j<=13;j+=4){
    join(body,j,22)
    rotation[j].copy(rotation[22])
  }
  join(body,23,22)
  rotation[23].copy(rotation[22])
}

function hands(a,body,u,move,run,work,roll,cycle,level){
  if(a.blade)a.blade.visible=false
  if(a.binoculars)a.binoculars.visible=false
  if(a.rack){
    const t=a.reload,weight=smooth(a.rack)
    const reach=(ease(.035,.19,t)-ease(.8,.95,t))*weight
    const clear=(ease(.22,.36,t)-ease(.67,.78,t))*weight
    const pocket=(ease(.34,.48,t)-ease(.54,.66,t))*weight
    // Magazine, support glove and wrist move together until the magazine
    // seats. The trigger hand retains the gun for the entire action.
    v.set(0,-.107-clear*.129,-.35).applyQuaternion(gunQ).add(carbine)
    v.lerp(w.set(-.128,-.1,-.249).applyQuaternion(rotation[3]).add(position[3]),pocket)
    position[23].copy(v)
    // Roll the glove a quarter turn from the horizontal fore-end to
    // wrap the vertical magazine. Let the fingers arc around the well.
    w.set(-.091-.154*(1-reach),-.106,-.067).applyQuaternion(gunQ).add(v)
    position[9].lerp(w,reach)
    rotation[9].slerp(angles(q,Math.PI/2,0,0).premultiply(gunQ).multiply(body.gun),reach)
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
  if(a.vault){
    const reach=(ease(0,.2,a.vault)-ease(.48,.77,a.vault))*smooth(a.tuck)
    position[9].lerp(v.set(-.1,-.364,-.25).add(position[7]),reach)
  }
  const watch=smooth(a.optics)
  if(watch){
    v.set(0,1.725,-.24).sub(body.bind[5]).applyQuaternion(rotation[5]).add(position[5])
    if(a.binoculars&&level<2){
      const b=a.binoculars
      b.visible=true;b.position.copy(v)
      b.position.y-=.32*(1-watch)
      b.quaternion.copy(rotation[5])
    }
  }
  for(let j=9;j<=13;j+=4){
    const side=j===9?-1:1
    const hand=position[j],shoulder=position[j-2]
    if(u.side===3){
      const swing=side*cos(TAU*a.step)*move
      // Opposite arm and leg lead, with more elbow flex on the run.
      hand.set(side*.052,-.483+.181*run+(.037+.115*run)*swing,-.074-.228*swing-.079*run)
        .add(shoulder)
      hand.lerp(w.set(.035*side,-.165,-.371).add(position[3]),.965*smooth(a.unarmed))
    }else if(watch){
      hand.lerp(w.set(.114*side,-.065,.051).applyQuaternion(rotation[5]).add(v),watch)
      rotation[j].slerp(q.copy(rotation[5]).multiply(body.gun),watch)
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
    const bend=pole.set(side*.465,-1,.26)
    if(side<0&&work)bend.lerp(v.set(-.95,.08,-.34),work)
    if(u.side===3)bend.set(side*.46,-.23,.78)
    if(roll)bend.lerp(v.set(-.92,.019,.31).applyQuaternion(slope),roll)
    limb(body,j,bend)
    if(u.side===3)rotation[j+2].copy(rotation[j+1])
  }
}

// Build rigid rotations about the original joint pivots. Blending targets
// instead of matrices avoids shortening limbs halfway through a stance change.
export function solvePose(a,u,time,level,flat=false){
  const body=skeleton(a.rig),palette=a.palette
  const low=smooth(a.low),move=smooth(a.move),work=smooth(a.work)
  const lowered=Math.max(work,smooth(a.optics),sin(Math.PI*a.melee)*smooth(a.draw),
    (ease(0,.18,a.reload)-ease(.82,1,a.reload))*smooth(a.rack),
    (ease(0,.3,a.vault)-ease(.68,1,a.vault))*smooth(a.tuck))
  const ready=u.side===3?0:low*.77*(1-lowered)
  const aim=lerp(ready,1,smooth(a.raise))
  const run=a.run*move,roll=ease(.16,.94,a.fall)
  const cycle=TAU*(time/4+u.id*.413)
  terrain(a,flat)
  legs(a,body,low,move,run,work,roll,cycle)
  torso(a,body,u,low,move,run,aim,work,roll,cycle)
  rifle(a,body,low,move,run,aim,work,roll,cycle,level)
  hands(a,body,u,move,run,work,roll,cycle,level)
  for(let i=0;i<24;i++){
    const m=matrix.makeRotationFromQuaternion(rotation[i]).elements,k=i*12
    v.copy(body.bind[i]).applyQuaternion(rotation[i])
    const p=position[i]
    palette[k]=m[0];palette[k+1]=m[4];palette[k+2]=m[8];palette[k+3]=p.x-v.x
    palette[k+4]=m[1];palette[k+5]=m[5];palette[k+6]=m[9];palette[k+7]=p.y-v.y
    palette[k+8]=m[2];palette[k+9]=m[6];palette[k+10]=m[10];palette[k+11]=p.z-v.z
  }
  finishJoints(a.rig,palette)
}
