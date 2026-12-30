import {lerp,clamp} from './world.js'
import {eye,base,up} from './combat.js'
import {flight,impactDamage,speedOf,MAX_FLIGHT} from './trajectory.js'
import {CLICK} from './scope.js'
import {weaponFor} from './kits.js'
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

export function contact(world,from,to,targets,extra=0,moving=false,ignore=null,surface=null){
  let t=world.trace(from,to,from.y,to.y,0,false,false,surface),hit=null,zone=null
  const dx=to.x-from.x,dz=to.z-from.z,dy=to.y-from.y
  for(const u of targets){
    if(u===ignore||u.hp<=0)continue
    const prev=moving&&u.previous||u
    const x=from.x-prev.x,z=from.z-prev.z,vx=dx+prev.x-u.x,vz=dz+prev.z-u.z
    const r=.335+extra
    if(Math.min(x,x+vx)>r||Math.max(x,x+vx)<-r||Math.min(z,z+vz)>r||Math.max(z,z+vz)<-r)continue
    const h=world.height(prev.x,prev.z)+(prev.lift||0),y=from.y-h,vy=dy+h-base(u)-(u.lift||0),top=eye(u)-(u.lift||0)
    const body=cylinder(x,z,y,vx,vz,vy,r,-extra,top-.2+extra)
    const skull=cylinder(x,z,y,vx,vz,vy,.19+extra,top-.2-extra,top+.2+extra)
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
  return {t,hit,head:zone==='head',zone}
}

export function launch(sim,shooter,yaw,pitch,execution=false){
  const weapon=weaponFor(shooter)
  const dial=shooter.role==='leader'&&weapon.power>1?shooter.dial:null
  const elevation=dial?.angle??weapon.zeroAngle
  yaw+=(dial?.clicks||0)*CLICK
  const start={x:shooter.x,y:up(shooter)-weapon.sightHeight,z:shooter.z}
  // Store the build at discharge. A sidearm swap cannot change damage
  // in flight. Pellets share one shot, one report and one accuracy credit.
  const group=weapon.pellets?{hit:false,warned:new Set()}:null
  const angle=group?sim.random()*Math.PI*2:0
  for(let i=0;i<(weapon.pellets||1);i++){
    const radius=group?Math.sqrt(i/weapon.pellets)*weapon.pattern:0
    const a=angle+i*2.4,az=yaw+Math.cos(a)*radius,el=pitch+elevation+Math.sin(a)*radius
    const speed=weapon.speed*Math.cos(el)
    const velocity={x:Math.sin(az)*speed,y:weapon.speed*Math.sin(el),z:-Math.cos(az)*speed}
    sim.rounds.push({shooter,weapon,wind:sim.wind,player:shooter.role==='leader',execution,start,pos:start,velocity,age:0,passed:0,group})
  }
  sim.emit('shot',{id:shooter.id,start,yaw})
}

function suppress(targets,from,to,source,radius){
  const dx=to.x-from.x,dz=to.z-from.z
  for(const u of targets){
    if(u.hp<=0||u.role==='leader')continue
    const t=clamp(((u.x-from.x)*dx+(u.z-from.z)*dz)/(dx*dx+dz*dz||1),0,1)
    const x=from.x+dx*t,z=from.z+dz*t
    if((u.x-x)**2+(u.z-z)**2>radius**2)continue
    const y=lerp(from.y,to.y,t)
    if(Math.abs(y-up(u))>1.85)continue
    // Near misses and strikes on the face of a nearby piece of cover count.
    u.stress=Math.max(u.stress,1.4)
    u.threat=source
  }
}

// Test only the segment the round actually traversed this step. Waiting for
// the final impact would put a supersonic crack behind the distant report.
function flyby(sim,shot,a,b,hit,speed,nextSpeed){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,length2=dx*dx+dy*dy+dz*dz
  if(!length2)return
  for(const p of sim.players){
    const mask=1<<p.side
    if(p===shot.shooter||p===hit||p.hp<=0||shot.passed&mask)continue
    const ear=up(p),t=((p.x-a.x)*dx+(ear-a.y)*dy+(p.z-a.z)*dz)/length2
    if(t<=0||t>1)continue
    shot.passed|=mask
    if(lerp(speed,nextSpeed,t)<343)continue
    const x=a.x+dx*t,y=a.y+dy*t,z=a.z+dz*t
    if((x-p.x)**2+(y-ear)**2+(z-p.z)**2>2.7**2)continue
    if((shot.start.x-x)**2+(shot.start.z-z)**2<3**2)continue
    if(sim.world.trace(p,{x,z},ear,y,0,false,true)<=1)continue
    sim.emit('pass',{id:p.id,side:p.side,x,y,z})
  }
}

export function advanceRounds(sim,dt){
  if(!sim.rounds.length)return
  // Resolve all contacts before applying casualties. The first lethal hit
  // in a volley cannot make the target disappear for the other bullets.
  const impacts=[]
  let keep=0
  for(const shot of sim.rounds){
    const {shooter,weapon,player,execution,start,pos,velocity}=shot,guard=shooter.side===2
    const opponents=guard?(sim.battlefield?.targets[1]??sim.friendlies):sim.guards
    const targets=execution?sim.friendsWithVip:player?sim.combatants:opponents
    shot.age+=dt
    const speed=speedOf(velocity),next=flight(weapon,pos,velocity,dt,shot.wind),nextSpeed=speedOf(velocity)
    const surface={}
    const {hit,zone,t}=contact(sim.world,pos,next,targets,0,true,shooter,surface)
    const end=t>1?next:{x:lerp(pos.x,next.x,t),y:lerp(pos.y,next.y,t),z:lerp(pos.z,next.z,t)}
    suppress(opponents,pos,end,start,weapon.suppression)
    const impactSpeed=lerp(speed,nextSpeed,Math.min(1,t))
    if(!weapon.pellets)flyby(sim,shot,pos,end,hit,speed,impactSpeed)
    if(t>1&&shot.age<MAX_FLIGHT&&Math.max(Math.abs(end.x),Math.abs(end.z))<sim.world.bound+18){
      shot.pos=end
      sim.rounds[keep++]=shot
      continue
    }
    impacts.push({shooter,weapon,player,group:shot.group,start,end,guard,t,hit,zone,impactSpeed,normal:surface.normal,material:surface.material,sourceMobile:surface.mobile?.index})
  }
  sim.rounds.length=keep
  for(const {shooter,weapon,player,group,start,end,guard,t,hit,zone,impactSpeed,material,normal,sourceMobile} of impacts){
    const event={id:shooter.id,start,end,hit:!!hit,solid:t<=1&&!hit,material:hit?null:material,normal:hit?null:normal}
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
      sim.damage(shooter,hit,impactDamage(weapon,impactSpeed,zone),zone==='head')
    }
    if(!guard&&!shooter.battle&&t<=1)sim.soundAt(end,6)
  }
}
