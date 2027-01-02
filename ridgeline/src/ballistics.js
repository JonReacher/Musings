import {bore,proneBody} from './exposure.js'
import {suppressPasses} from './suppression.js'
import {lerp,clamp,eyes} from './world.js'
import {eye,base,up,downed} from './combat.js'
import {flight,impactDamage,speedOf,MAX_FLIGHT} from './trajectory.js'
import {CLICK} from './scope.js'
import {weaponFor} from './kits.js'
import {TRACER,loads,loadFor,loadedDamage} from './ammunition.js'
export {eye,base,up}
export {GRAVITY} from './trajectory.js'

// Swept vertical cylinders for the chest and head, in target-relative space.
// Intersect the horizontal chord with the interval in the body's height band.
function cylinder(x,z,y,dx,dz,dy,radius,low,high){
  const d=dx*dx+dz*dz,b=x*dx+z*dz,c=x*x+z*z-radius*radius
  let enter=0,exit=1
  if(d<1e-12){
    if(c>0)return 2
  }else{
    const discr=b*b-d*c
    if(discr<0)return 2
    const s=Math.sqrt(discr)
    enter=Math.max(enter,(-b-s)/d)
    exit=Math.min(exit,(-b+s)/d)
    if(enter>exit)return 2
  }
  if(Math.abs(dy)<1e-10)return y>=low&&y<=high?enter:2
  const lo=(low-y)/dy,hi=(high-y)/dy
  enter=Math.max(enter,Math.min(lo,hi))
  return enter<=Math.min(exit,Math.max(lo,hi))?enter:2
}

// The fallen pose in motion.js lies across the soldier's facing, head to
// the left. Follow the slope under each part instead of retaining a standing
// hit volume or making the whole casualty disappear during treatment.
const proneParts=[
  [-.69,-.07,.21,.68,'head'],[-.36,0,.3,.59,'chest'],[0,.04,.29,.46,'abdomen'],
  [.39,-.03,.24,.37,'legs'],[.74,.13,.26,.27,'legs']
]
export function contact(world,from,to,targets,extra=0,moving=false,ignore=null,surface=null,bullets=false){
  const sheets=bullets?[]:null
  if(sheets){surface??={};surface.ballistic=true;surface.sheets=sheets}
  let t=world.trace(from,to,from.y,to.y,0,false,false,surface,ignore),hit=null,zone=null
  if(sheets){surface.sheets=null;surface.ballistic=false}
  const dx=to.x-from.x,dz=to.z-from.z,dy=to.y-from.y
  for(const u of targets){
    if(u===ignore)continue
    if(u.hp<=0){
      if(!bullets||!downed(u))continue
      const c=Math.cos(u.yaw),s=Math.sin(u.yaw)
      for(const [side,back,r,h,part] of proneParts){
        const x=u.x+c*side-s*back,z=u.z+s*side+c*back
        const entry=cylinder(from.x-x,from.z-z,from.y-world.height(x,z),dx,dz,dy,r,0,h)
        if(entry<t){hit=u;t=entry;zone=part}
      }
      continue
    }
    const prev=moving&&u.previous||u
    const x=from.x-prev.x,z=from.z-prev.z,vx=dx+prev.x-u.x,vz=dz+prev.z-u.z
    if(u.prone){
      const c=Math.cos(u.yaw),s=Math.sin(u.yaw)
      for(const [back,r,h,part] of proneBody){
        const px=prev.x-s*back,pz=prev.z+c*back
        const ground=world.height(px,pz)+(prev.lift||0)
        const rise=world.height(u.x-s*back,u.z+c*back)+(u.lift||0)-ground
        const entry=cylinder(from.x-px,from.z-pz,from.y-ground,vx,vz,dy-rise,r+extra,part==='head'?.26:0,h)
        if(entry<t){hit=u;t=entry;zone=part}
      }
      continue
    }
    const r=.335+extra,lx=prev.leanX||0,lz=prev.leanZ||0
    const ox=u.leanX||0,oz=u.leanZ||0
    const pad=r+Math.max(Math.abs(lx),Math.abs(lz),Math.abs(ox),Math.abs(oz))
    if(Math.min(x,x+vx)>pad||Math.max(x,x+vx)<-pad||Math.min(z,z+vz)>pad||Math.max(z,z+vz)<-pad)continue
    const h=world.height(prev.x,prev.z)+(prev.lift||0),y=from.y-h,vy=dy+h-base(u)-(u.lift||0),top=eye(u)-(u.lift||0)
    // Sweep the shoulders and head independently as the player leans.
    // Feet stay planted even when the sight clears a corner.
    const body=pad===r?cylinder(x,z,y,vx,vz,vy,r,-extra,top-.2+extra):
      Math.min(cylinder(x,z,y,vx,vz,vy,r,-extra,top*.52+extra),
        cylinder(x-lx*.7,z-lz*.7,y,vx+(lx-ox)*.7,vz+(lz-oz)*.7,vy,r,top*.52-extra,top-.2+extra))
    const skull=cylinder(x-lx,z-lz,y,vx+lx-ox,vz+lz-oz,vy,.19+extra,top-.2-extra,top+.2+extra)
    const nearest=Math.min(body,skull)
    if(nearest>=t)continue
    // Bigger selection bounds are only for tagging a visible guard.
    if(extra&&!world.visible(from,u,from.y-world.height(from.x,from.z),top-.1))continue
    hit=u;t=nearest
    // Classify the entry wound relative to the moving soldier's stance,
    // including the interpolated ground and lift during a vault.
    const level=(y+vy*t)/top
    zone=skull<body?'head':level>=.6?'chest':level>=.42?'abdomen':'legs'
  }
  return {t,hit,head:zone==='head',zone,sheets}
}

// The range measures from the firing line. In the field, sweep the short
// bore-to-muzzle segment too. Retract to the breech on contact so the first
// live sweep resolves the obstruction, even a thin pane or a nearby actor.
function muzzle(sim,shooter,root,yaw,pitch,weapon){
  if(!sim.combatants)return root
  const reach=weapon.pistol?.29:.56,d=reach*Math.cos(pitch)
  const tip={x:root.x+d*Math.sin(yaw),y:root.y+reach*Math.sin(pitch),z:root.z-d*Math.cos(yaw)}
  if(contact(sim.world,root,tip,sim.combatants,0,false,shooter).t<=1)return root
  return tip
}

export function launch(sim,shooter,yaw,pitch,execution=false,aimYaw=yaw,aimPitch=pitch){
  const weapon=weaponFor(shooter),load=loadFor(shooter)
  const dial=shooter.role==='leader'&&weapon.power>1?shooter.dial:null
  const elevation=dial?.angle??weapon.zeroAngle
  yaw+=(dial?.clicks||0)*CLICK
  const root=bore(shooter),start=muzzle(sim,shooter,root,aimYaw,aimPitch,weapon)
  // Store the build at discharge. A sidearm swap cannot change damage
  // in flight. Pellets share one shot, one report and one accuracy credit.
  // Highlight one in three incoming rounds during combat. Preserve
  // ammunition stats, true trajectories and the seeded firing sequence.
  const highlight=shooter.side===2&&shooter.aimTarget!=null&&!execution&&
    (shooter.ammo+shooter.id)%3===0
  const group=weapon.pellets?{hit:false,warned:new Set()}:null
  const angle=group?sim.random()*Math.PI*2:0
  for(let i=0;i<(weapon.pellets||1);i++){
    const radius=group?Math.sqrt(i/weapon.pellets)*weapon.pattern*loads[load].spread:0
    const a=angle+i*2.4,az=yaw+Math.cos(a)*radius,el=pitch+elevation+Math.sin(a)*radius
    const speed=weapon.speed*Math.cos(el)
    const velocity={x:Math.sin(az)*speed,y:weapon.speed*Math.sin(el),z:-Math.cos(az)*speed}
    sim.rounds.push({shooter,weapon,load,highlight,wind:sim.wind,player:shooter.role==='leader',execution,start,pos:start,velocity,age:0,passed:0,group})
  }
  sim.emit('shot',{id:shooter.id,start:root,yaw})
}

// Test only the segment the round actually traversed this step. Waiting for
// the final impact would put a supersonic crack behind the distant report.
function flyby(sim,shot,a,b,hit,speed,nextSpeed){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,length2=dx*dx+dy*dy+dz*dz
  if(!length2)return
  for(const p of sim.players){
    const mask=1<<p.side
    if(p===shot.shooter||p===hit||p.hp<=0||shot.passed&mask)continue
    const face=eyes(p),t=((face.x-a.x)*dx+(face.y-a.y)*dy+(face.z-a.z)*dz)/length2
    if(t<=0||t>1)continue
    shot.passed|=mask
    if(lerp(speed,nextSpeed,t)<343)continue
    const x=a.x+dx*t,y=a.y+dy*t,z=a.z+dz*t
    if((x-face.x)**2+(y-face.y)**2+(z-face.z)**2>2.7**2)continue
    if((shot.start.x-x)**2+(shot.start.z-z)**2<3**2)continue
    if(sim.world.trace(face,{x,z},face.y,y,0,false,true)<=1)continue
    // The audible crack travels farther than the gameplay effect. Only
    // the hostile round's recorded closest approach triggers a flinch.
    sim.emit('pass',{id:p.id,side:p.side,x,y,z,weight:shot.near?.[p.id]||0})
  }
}

const along=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t)})

// Order only real crossings. Ignore shared triangle edges and surfaces
// beyond the first body or solid stop. Mounted rounds use the same loss.
export function penetration(sheets,t,onCrossing){
  let retained=1,last=-1
  for(const sheet of sheets.sort((a,b)=>a.t-b.t)){
    if(sheet.t>=t)break
    if(sheet.t-last<1e-6)continue
    last=sheet.t
    onCrossing?.(sheet)
    retained*=sheet.speed
  }
  return retained
}

export function advanceRounds(sim,dt){
  if(!sim.rounds.length)return
  // Resolve all contacts before applying casualties. The first lethal hit
  // in a volley cannot make the target disappear for the other bullets.
  const impacts=[]
  let keep=0
  for(const shot of sim.rounds){
    const {shooter,weapon,load,player,execution,start,pos,velocity}=shot,guard=shooter.side===2
    const opponents=guard?(sim.battlefield?.targets[1]??sim.friendlies):sim.guards
    const targets=execution?sim.friendsWithVip:player?sim.combatants:opponents
    shot.age+=dt
    const speed=speedOf(velocity),next=flight(weapon,pos,velocity,dt,shot.wind),nextSpeed=speedOf(velocity)
    const surface={}
    const {hit,zone,t,sheets}=contact(sim.world,pos,next,targets,0,true,shooter,surface,true)
    const end=t>1?next:along(pos,next,t)
    let retained=1
    if(sheets?.length){
      retained=penetration(sheets,t,sheet=>{
        const point=along(pos,next,sheet.t)
        impacts.push({shooter,load,guard,highlight:shot.highlight,start:shot.trail??start,end:point,...sheet})
        shot.trail=point
      })
      velocity.x*=retained;velocity.y*=retained;velocity.z*=retained
    }
    suppressPasses(sim,opponents,shot,pos,end,hit,Math.min(1,t))
    const impactSpeed=lerp(speed,nextSpeed,Math.min(1,t))*retained
    if(!weapon.pellets)flyby(sim,shot,pos,end,hit,speed,impactSpeed)
    if(t>1&&shot.age<MAX_FLIGHT&&Math.max(Math.abs(end.x),Math.abs(end.z))<sim.world.bound+18){
      shot.pos=end
      sim.rounds[keep++]=shot
      continue
    }
    impacts.push({shooter,weapon,load,player,group:shot.group,highlight:shot.highlight,start,trail:shot.trail,end,guard,t,hit,zone,impactSpeed,
      casualty:downed(hit),normal:surface.normal,material:surface.material,sourceMobile:surface.mobile?.index})
  }
  sim.rounds.length=keep
  for(const {shooter,weapon,load,player,group,highlight,start,trail,end,guard,t,hit,zone,impactSpeed,casualty,material,normal,sourceMobile} of impacts){
    const event={id:shooter.id,start:trail??start,end,hit:!!hit,solid:t<=1&&!hit,material:hit?null:material,normal:hit?null:normal}
    event.tracer=highlight||load===TRACER?guard?2:1:0
    if(!hit&&sourceMobile!=null)event.sourceMobile=sourceMobile
    sim.emit('impact',event)
    if(hit){
      if(player){
        if(hit.side===2){
          if(!group?.hit)sim.stats.hits++
          if(group)group.hit=true
        }
        else if(!group?.warned.has(hit.id)){
          group?.warned.add(hit.id)
          sim.message('Friendly fire  /  '+hit.name,shooter.side)
        }
      }
      // Other pellets that struck a standing soldier in this same sweep
      // must not become finishing shots when damage is resolved in order.
      if(hit.hp||casualty){
        const damage=loadedDamage(impactDamage(weapon,impactSpeed,zone),load,start,end)
        sim.damage(shooter,hit,damage,zone==='head')
      }
    }
    if(!guard&&!shooter.battle&&t<=1)sim.soundAt(end,6)
  }
}
