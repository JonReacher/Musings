import {diagnostics,supportArrival,supportProblem} from '../forces/deployment.js'
import {supportOwner} from '../forces/territorial.js'
import {localEvent} from '../forces/garrison.js'
import {ENEMY_RANGE,inRange,incomingFire,proficiency,trackAim,aimChance} from '../engagement.js'
import {hullContains} from './hulls.js'
import {assessExposure,targetConfidence} from '../exposure.js'
import {contact as bulletContact,penetration} from '../ballistics.js'
import {bearing,clamp,diff,dist,dist2,edgeDist,lerp,pos} from '../world.js'
import {up} from '../combat.js'
import {blastStress,suppressPasses} from '../suppression.js'
import {faction,reinforce,signal} from './front.js'

const gunHeight={heli:0,apc:2.2,tank:2.2,mg:1.4}
const level=v=>v.y+gunHeight[v.kind]
const position=v=>({x:v.x,z:v.z,y:level(v)})
function report(s,v,event,p,details){
  signal(s,'vehicle.'+event,{vehicle:v.index,f:v.f,...p,...details})
}
export function startMotor(s){
  const b=s.battlefield
  b.vehicles=(b.config.vehicles||[]).map((entry,index)=>{
    const {kind,from,to}=entry,yaw=bearing(from,to)
    const owner=s.forces&&supportOwner(s.map.forces,entry)
    const pool=owner&&s.forces.fields.find(p=>p.spec.id===owner.id)
    return {...entry,...(pool?{pool}:{}),index,kit:'support',k:kind==='mg'?'truck':'armor',...from,
      y:s.world.height(from.x,from.z)+(kind==='heli'?22:0),yaw,turret:yaw,hp:0,integrity:0,
      active:false,crashed:false,ready:entry.delay}
  })
  if(!b.vehicles.length)return
  s.world.mobiles=b.vehicles
  b.salvos=[];b.freeSalvos=[]
  b.hitVehicle=(v,n,by)=>hitVehicle(s,v,n,by)
  b.stats.vehicles={deployed:0,kills:0,delivered:0,tank:0,mg:0,heli:0,apc:0}
  for(const v of b.vehicles)if(!v.delay)arrive(s,v)
}

// Initial deployment is part of the authored roster. Every subsequent
// sortie, whether returning from a patrol or replacing a wreck, costs one.
function cost(v){return +(v.arrived!==undefined&&(!v.active||!v.hp))}
const armor=(s,v)=>s.forces&&!v.pool?.spec.director?1:s.battlefield.director?.armor??1
function canArrive(s,v){
  if(s.forces){
    const reason=supportProblem(s,v,cost(v))
    if(reason){
      if(v.pool&&reason!=='no support'&&reason!=='cooldown')diagnostics(s,v.pool,'vehicle '+reason,v.from)
      return false
    }
  }else if(s.territory&&(s.territory.reason||!s.battlefield.config.territory.sides[v.f].vehicles||
    s.territory.replacements[v.f]<cost(v)))return false
  const p=v.from
  return v.kind==='heli'||!s.jeeps?.some(o=>dist2(o,p)<36)&&!s.units.some(u=>u.hp&&dist2(u,p)<18)&&
    !s.battlefield.vehicles.some(o=>o!==v&&o.active&&(o.kind!=='heli'||o.crashed)&&dist2(o,p)<49)
}
function arrive(s,v){
  const b=s.battlefield,{from,to,kind}=b.config.vehicles[v.index]
  const hp=kind==='mg'?1:2
  if(!canArrive(s,v)){
    v.ready=s.time+2
    return
  }
  if(s.forces)supportArrival(s,v,cost(v))
  else if(s.territory)s.territory.replacements[v.f]-=cost(v)
  const yaw=bearing(from,to)
  Object.assign(v,from,{hp,integrity:hp,active:true,crashed:false,tracks:null,progress:0,returning:false,delivered:false,to,convoy:null,
    y:s.world.height(from.x,from.z)+(kind==='heli'?22:0),yaw,turret:yaw,burst:0,target:null,
    speed:0,scan:s.time+b.random()*.35,fire:s.time+1+b.random()*1.4,arrived:s.time})
  b.stats.vehicles.deployed++
  report(s,v,'arrival',position(v))
}
function hitVehicle(s,v,amount,by){
  if(!v.hp||!v.active)return
  if(by)incomingFire(s,by,v)
  v.hp=v.integrity=Math.max(0,v.hp-amount)
  if(v.hp)return
  s.battlefield.stats.vehicles.kills++
  if(s.territory&&v.kind!=='mg')s.territory.report.vehicles[v.f]++
  v.lost=s.time
  if(s.forces)localEvent(s,v,'blast')
  v.ready=s.time+v.respawn/(s.forces?1:s.battlefield.director?.armor||1)
  v.speed=0;v.target=null
  report(s,v,'loss',position(v),{silent:by?.side<2})
  if(v.kind==='heli')v.fall=0
}

// Keep scripted pushes and wrecks out of insertion, extraction and objective
// areas. A route extension belongs to this one vehicle life, never the map.
function protectedLane(s,a,b){
  const near=p=>edgeDist(a,b,p.x,p.z)<7
  if(s.operation&&(near(s.extract)||s.operation.stages.some(stage=>stage.goals.some(g=>g.intel&&near(g)))))return true
  return s.battlefield.sanctuaries.some(near)||s.intel?.some(near)||s.prisoner&&near(s.prisoner)
}
function pushThrough(s,v,p){
  if(v.to!==s.battlefield.config.vehicles[v.index].to)return false
  const length=dist(v.from,v.to),dx=(v.to.x-v.from.x)/length,dz=(v.to.z-v.from.z)/length
  const across=(p.x-v.to.x)*dx+(p.z-v.to.z)*dz
  if(across<0||across>16)return false
  const beyond=n=>pos(v.to.x+dx*(across+n),v.to.z+dz*(across+n))
  const to=beyond(6),nose=beyond(9.35)
  // Use the same street margin as authored lanes and ignore only this
  // tank. Drive still yields to people and moving hulls on each step.
  if(Math.max(Math.abs(nose.x),Math.abs(nose.z))>s.world.bound-2.1||protectedLane(s,v.to,to)||
    s.world.trace(v.to,nose,null,null,2.1,false,true,null,v)<=1)return false
  v.to=to;v.progress=dist(v.from,v)/dist(v.from,to)
  return true
}

export function dispatchMotor(s,kind,point){
  const b=s.battlefield,p=b?.points[point]
  if(s.status!=='live'||!Number.isInteger(point)||!p||b.director?.armor===0)return false
  const near=v=>dist2(v.to,p)<(p.radius+12)**2
  if(kind==='breakthrough')return b.vehicles.some(v=>v.kind==='tank'&&v.f===1&&v.hp&&v.active&&near(v)&&pushThrough(s,v,p))
  if(kind==='crash'){
    const v=b.vehicles.find(v=>v.kind==='heli'&&v.active&&v.hp&&dist2(v,p)<(p.radius+8)**2&&
      !protectedLane(s,v,v)&&!s.friendlies.some(u=>dist2(u,v)<10**2)&&!s.world.blocked(v.x,v.z,3.4,v))
    if(!v)return false
    hitVehicle(s,v,v.hp)
    return true
  }
  if(kind!=='convoy')return false
  // Pair a fresh arrival with a second arrival or a moving escort. Check
  // both starting areas before moving either slot or consuming any RNG.
  const ready=v=>!v.f&&near(v)&&(v.active&&v.hp?
    !v.returning&&v.progress<1&&v.convoy==null:!(v.lost+5>s.time)&&canArrive(s,v))
  const available=b.vehicles.filter(v=>(v.kind==='tank'||v.kind==='apc')&&ready(v))
  for(const apc of available)if(apc.kind==='apc'){
    const tank=available.find(v=>v.kind==='tank'&&(!apc.active||!apc.hp||!v.active||!v.hp)&&dist2(v.from,apc.from)>=49)
    if(!tank)continue
    const required=cost(tank)+cost(apc)
    if(s.forces?tank.pool===apc.pool&&required>tank.pool.replacements:s.territory&&required>s.territory.replacements[0])continue
    for(const v of [tank,apc]){
      if(!v.active||!v.hp)arrive(s,v)
      v.convoy=point
    }
    return true
  }
  return false
}

function drive(s,v,dt){
  if(v.kind==='mg')return
  const b=s.battlefield,air=v.kind==='heli',carrier=v.kind==='apc'
  const length=dist(v.from,v.to)
  if(v.progress>=1&&!v.returning){
    if(!air&&!carrier)return
    if(!v.delivered){
      // Standard APCs generate a section at the end of their lane. In
      // territorial play they provide fire support only. The timetable
      // owns every arrival and no phantom passenger can enter the ring.
      if(carrier&&!s.territory&&!s.forces){
        const p=pos(v.x-5*Math.sin(v.yaw),v.z+5*Math.cos(v.yaw))
        const n=reinforce(s,v.f,p,v.convoy??undefined)
        b.stats.vehicles.delivered+=n
        report(s,v,'unload',position(v),{count:n})
      }
      v.delivered=true
      v.depart=s.time+(air?1:4)
    }
    if(s.time<v.depart)return
    v.returning=true
  }
  const sign=v.returning?-1:1
  const speed=air?9:carrier&&(v.convoy==null||v.returning)?5:3.3
  v.speed=Math.min(speed,v.speed+dt*2.5)
  const t=clamp(v.progress+sign*v.speed*dt/length,0,1)
  const x=lerp(v.from.x,v.to.x,t),z=lerp(v.from.z,v.to.z,t)
  if(!air){
    const q=pos(x,z)
    if(s.jeeps?.some(o=>dist2(o,q)<36&&dist2(o,q)<dist2(v,o))||
      b.vehicles.some(o=>o!==v&&o.active&&(o.kind!=='heli'||o.crashed)&&dist2(o,q)<49)||
      s.units.some(u=>u.hp&&dist2(u,q)<18&&dist2(u,q)<dist2(v,u))){
      v.speed=0;return
    }
  }
  v.x=x;v.z=z;v.progress=t
  const ground=s.world.height(x,z)
  if(air){
    v.y=Math.max(ground+14,lerp(v.y,ground+22+Math.sin(s.time*.74),dt))
    const yaw=v.returning?bearing(v.to,v.from):bearing(v.from,v.to)
    v.yaw+=clamp(diff(yaw,v.yaw),-dt*1.2,dt*1.2)
  }else v.y=ground
  if(t===0&&v.returning){
    v.active=false;v.ready=s.time+v.respawn
  }
}

function track(s,v,o){
  return o.kind?s.world.contrast(v,o,level(v),level(o),v,o):
    targetConfidence(s.world,v,o,position(v),v)
}
function acquire(s,v){
  const b=s.battlefield
  let target=null,best=Infinity
  function consider(o,vehicle){
    if(!o.hp||vehicle&&(!o.active||o.f===v.f)||!vehicle&&faction(o)===v.f)return
    const d=dist2(v,o)
    // Armoured duels take precedence over exposed infantry.
    const reach=vehicle?110:o.hidden?24:v.f?ENEMY_RANGE:s.territory&&o.crouch?47:62
    if(d>reach**2||!inRange(s,v,o,d))return
    if(vehicle&&o.kind==='heli'&&v.kind==='tank')return
    const priority=d*(vehicle?.045:1)*(o===v.target?.65:1)
    if(priority>=best)return
    const confidence=track(s,v,o)
    if(!confidence||priority/confidence>=best)return
    target=o;best=priority/confidence
  }
  if(v.kind==='tank'||v.kind==='heli')for(const o of b.vehicles)consider(o,true)
  for(const u of s.combatants)consider(u,false)
  v.target=target
  v.scan=s.time+.46+b.random()*.37
}

// Forecast the visible trajectory at launch, but keep the original aim point
// for the authoritative trace. Re-tracing an already clipped segment can
// round the final contact just outside the ray, or retain a departed hull.
function contact(s,v,start,aim,surface={}){
  let t
  if(v.kind==='tank')t=s.world.trace(start,aim,start.y,aim.y,0,false,false,surface,v)
  else{
    const result=bulletContact(s.world,start,aim,s.battlefield.targets[v.f],0,false,v,surface,true)
    t=result.t
    surface.hit=result.hit
    surface.retained=penetration(result.sheets,t)
  }
  if(t>1)return aim
  return {x:lerp(start.x,aim.x,t),y:lerp(start.y,aim.y,t),z:lerp(start.z,aim.z,t)}
}
function shoot(s,v,o){
  const start=position(v)
  const lane=!o.kind&&assessExposure(s.world,v,o,{from:start,origin:start,source:v})
  if(lane&&!lane.mark){v.target=null;return}
  const mark=lane?lane.mark:o
  s.soundAt(v,v.kind==='tank'?46:30,'shot')
  const b=s.battlefield,cannon=v.kind==='tank'
  incomingFire(s,v,o)
  const range=dist(v,o),chance=lane?aimChance(s,v,o,lane.confidence):proficiency(s,v.f===1)
  const radius=o.kind?1.2:cannon?6:.29
  const roll=b.random(),angle=b.random()*Math.PI*2
  const offset=roll<chance?radius*Math.sqrt(roll/chance):radius+.1+(roll-chance)/(1-chance)*(cannon?4:1.2)
  // Machine gun dispersion is perpendicular to the firing line. An
  // overshoot along the line would pass directly through the target.
  const yaw=bearing(v,mark),side=roll<chance?offset*Math.cos(angle):Math.sign(Math.cos(angle))*offset
  const aim=cannon||o.kind?{x:mark.x+offset*Math.cos(angle),z:mark.z+offset*Math.sin(angle),
    y:o.kind?o.y+(o.kind==='heli'?0:1):mark.y}:
    {x:mark.x+side*Math.cos(yaw),z:mark.z+side*Math.sin(yaw),y:mark.y+Math.sin(angle)*.12+(o.prone&&roll>=chance?.65:0)}
  const end=contact(s,v,start,aim)
  const shell=b.freeSalvos.pop()||{}
  Object.assign(shell,{v,start,end:aim,arrival:s.time+range/(cannon?120:690),cannon})
  b.salvos.push(shell)
  b.stats.vehicles[v.kind]++
  report(s,v,'fire',start,{end})
  if(cannon)v.fire=s.time+(4+b.random()*3)/(armor(s,v)||1)
  else{
    v.burst=(v.burst+1)%4
    v.fire=s.time+(v.burst?.135:(1.7+b.random()*1.4)/(armor(s,v)||1))
  }
}
function impact(s,{v,start,end:aim,cannon}){
  const b=s.battlefield,surface={}
  const end=contact(s,v,start,aim,surface),solid=!surface.hit&&end!==aim,hull=solid&&surface.mobile
  const source=hull?{sourceMobile:hull.index}:null
  if(hull?.hp&&hull.f!==v.f&&(cannon||b.random()<.09)){
    hitVehicle(s,hull,1,v)
    if(cannon&&!hull.hp)return // vehicle.loss already carries this blast
  }
  const attacker={battle:true,side:v.f?2:4,x:start.x,z:start.z}
  if(!cannon){
    const hit=surface.hit,damage=Math.round(17*surface.retained)
    if(hit&&damage)s.damage(attacker,hit,damage,false,'shot')
    suppressPasses(s,b.targets[v.f],{shooter:v,start,mounted:true,openEnd:!solid&&!hit},start,end,hit)
    report(s,v,'round',end,{start,solid,hit:!!hit,...source,
      material:solid?surface.material??null:null,normal:solid?surface.normal??null:null})
    return
  }
  if(s.forces)localEvent(s,end,'blast')
  report(s,v,'hit',end,source)
  if(!hull)for(const u of s.combatants){
    if(!u.hp||faction(u)===v.f)continue
    const d=dist(u,end)
    if(d>6||s.world.trace(end,u,end.y,up(u)-.3,0,false,false,null,v)<=1)continue
    blastStress(u,pos(end.x,end.z),1.4)
    const damage=Math.ceil(55*(1-d/6))
    if(damage)s.damage({...attacker,x:end.x,z:end.z},u,damage,false,'blast')
  }
}
export function advanceMotor(s,dt){
  const b=s.battlefield
  if(!b.vehicles.length)return
  for(const v of b.vehicles){
    if(!v.hp||!v.active){
      if(v.active&&v.kind==='heli'&&!v.crashed){
        v.fall+=dt*9.81
        const floor=s.world.height(v.x,v.z)+.65
        v.y=Math.max(floor,v.y-v.fall*dt)
        v.yaw+=dt*2
        if(v.y===floor){
          v.crashed=true
          for(const u of s.units)if(!u.dead&&hullContains(v,u.x,u.z,.41)){
            const safe=s.world.safe(u)
            if(safe)Object.assign(u,safe,{routeTime:0,path:[],vault:null,lift:0})
          }
          report(s,v,'hit',position(v),{sourceMobile:v.index})
        }
      }else if(s.time>=v.ready&&armor(s,v)!==0)arrive(s,v)
      continue
    }
    drive(s,v,dt)
    if(!v.active||armor(s,v)===0)continue
    if(s.time>=v.scan)acquire(s,v)
    const target=v.target
    if(!target?.hp||target.active===false||!inRange(s,v,target))continue
    const confidence=track(s,v,target)
    if(!confidence){v.target=null;continue}
    const yaw=bearing(v,target)
    v.turret+=clamp(diff(yaw,v.turret),-dt*1.6,dt*1.6)
    if(Math.abs(diff(v.turret,yaw))<.13){
      if(!target.kind)trackAim(s,v,target,dt,confidence)
      if(s.time>=v.fire&&b.salvos.length<32)shoot(s,v,target)
    }
  }
  for(let i=b.salvos.length-1;i>=0;i--){
    const shell=b.salvos[i]
    if(shell.arrival>s.time)continue
    impact(s,shell)
    b.salvos.splice(i,1)
    b.freeSalvos.push(shell)
  }
}
