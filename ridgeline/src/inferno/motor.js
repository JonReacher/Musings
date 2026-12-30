import {hullContains} from './hulls.js'
import {smokeBlocks} from '../environment-smoke.js'
import {bearing,clamp,diff,dist,dist2,lerp,pos} from '../world.js'
import {up} from '../combat.js'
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
    return {...entry,index,kit:'support',k:kind==='mg'?'truck':'armor',...from,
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

function arrive(s,v){
  const b=s.battlefield,{from,to,kind}=v
  const hp=kind==='mg'?1:2
  if(kind!=='heli'&&(s.combatants.some(u=>u.hp&&dist2(u,from)<16)||
    b.vehicles.some(o=>o!==v&&o.active&&o.kind!=='heli'&&dist2(o,from)<49))){
    v.ready=s.time+2
    return
  }
  const yaw=bearing(from,to)
  Object.assign(v,from,{hp,integrity:hp,active:true,crashed:false,progress:0,returning:false,delivered:false,
    y:s.world.height(from.x,from.z)+(kind==='heli'?22:0),yaw,turret:yaw,burst:0,target:null,
    speed:0,scan:s.time+b.random()*.35,fire:s.time+1+b.random()*1.4,arrived:s.time})
  b.stats.vehicles.deployed++
  report(s,v,'arrival',position(v))
}
function hitVehicle(s,v,amount,by){
  if(!v.hp||!v.active)return
  v.hp=v.integrity=Math.max(0,v.hp-amount)
  if(v.hp)return
  s.battlefield.stats.vehicles.kills++
  v.ready=s.time+v.respawn/(s.battlefield.director?.armor||1)
  v.speed=0;v.target=null
  report(s,v,'loss',position(v),{silent:by?.side<2})
  if(v.kind==='heli')v.fall=0
}

function drive(s,v,dt){
  if(v.kind==='mg')return
  const b=s.battlefield,air=v.kind==='heli',carrier=v.kind==='apc'
  const length=dist(v.from,v.to)
  if(v.progress>=1&&!v.returning){
    if(!air&&!carrier)return
    if(!v.delivered){
      if(carrier){
        const p=pos(v.x-5*Math.sin(v.yaw),v.z+5*Math.cos(v.yaw))
        const n=reinforce(s,v.f,p)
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
  const speed=air?9:carrier?5:3.3
  v.speed=Math.min(speed,v.speed+dt*2.5)
  const t=clamp(v.progress+sign*v.speed*dt/length,0,1)
  const x=lerp(v.from.x,v.to.x,t),z=lerp(v.from.z,v.to.z,t)
  if(!air){
    const q=pos(x,z)
    if(b.vehicles.some(o=>o!==v&&o.active&&o.kind!=='heli'&&dist2(o,q)<49)||
      s.combatants.some(u=>u.hp&&dist2(u,q)<18&&dist2(u,q)<dist2(v,u))){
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

function acquire(s,v){
  const b=s.battlefield
  let target=null,best=Infinity
  function consider(o,vehicle){
    if(!o.hp||vehicle&&(!o.active||o.f===v.f)||!vehicle&&faction(o)===v.f)return
    const d=dist2(v,o)
    // Armoured duels take precedence. Machine guns keep the approaches
    // clear. Do not seek out player squads on distant observation ridges.
    if(d>(vehicle?110:o.side<2?25:62)**2)return
    if(vehicle&&o.kind==='heli'&&v.kind==='tank')return
    const priority=d*(vehicle?.045:1)*(o===v.target?.65:1)
    if(priority>=best)return
    const aim=vehicle?level(o):up(o)-.24
    if(s.world.smoke?.length&&smokeBlocks(s.world.smoke,s.world.smokeWind,v,o,level(v),aim))return
    if(s.world.trace(v,o,level(v),aim,0,false,false,null,v,vehicle?o:null)<=1)return
    target=o;best=priority
  }
  if(v.kind==='tank'||v.kind==='heli')for(const o of b.vehicles)consider(o,true)
  for(const u of s.combatants)consider(u,false)
  v.target=target
  v.scan=s.time+.46+b.random()*.37
}

// Flight records are recycled. Recheck the line at impact so crossing
// hulls can intercept a round and a moving target can leave its aim point.
function shoot(s,v,o){
  const b=s.battlefield,cannon=v.kind==='tank'
  const range=dist(v,o),spread=(o.kind?(cannon?.018:.034):.041)*range
  const start=position(v),end={x:o.x+spread*(b.random()*2-1),z:o.z+spread*(b.random()*2-1),
    y:o.kind?o.y+(o.kind==='heli'?0:1):up(o)-.28}
  const surface={}
  const t=s.world.trace(start,end,start.y,end.y,0,false,false,surface,v)
  if(t<=1)for(const key of ['x','y','z'])end[key]=lerp(start[key],end[key],t)
  const shell=b.freeSalvos.pop()||{}
  Object.assign(shell,{v,start,end,target:o,arrival:s.time+range/(cannon?120:690),cannon})
  b.salvos.push(shell)
  b.stats.vehicles[v.kind]++
  report(s,v,'fire',start,{end})
  if(cannon)v.fire=s.time+(4+b.random()*3)/(b.director?.armor||1)
  else{
    v.burst=(v.burst+1)%4
    v.fire=s.time+(v.burst?.135:(1.7+b.random()*1.4)/(b.director?.armor||1))
  }
}
function impact(s,{v,start,end,target,cannon}){
  const b=s.battlefield,surface={}
  const t=s.world.trace(start,end,start.y,end.y,0,false,false,surface,v)
  if(t<=1)for(const key of ['x','y','z'])end[key]=lerp(start[key],end[key],t)
  const hull=surface.mobile||t>1&&target.kind&&target.active&&target.hp&&dist2(end,target)<2.5&&target
  if(hull?.hp&&hull.f!==v.f&&(cannon||b.random()<.09)){
    hitVehicle(s,hull,1,v)
    if(!hull.hp)return // vehicle.loss already carries this strike
  }
  if(cannon)report(s,v,'hit',end)
  if(hull)return
  for(const u of s.combatants){
    if(!u.hp||faction(u)===v.f)continue
    const d=dist(u,end)
    if(d>(cannon?6:2.2)||s.world.trace(end,u,end.y,up(u)-.3,0,false,false,null,v)<=1)continue
    u.stress=Math.max(u.stress,1.4);u.threat=pos(v.x,v.z)
    const damage=cannon?Math.ceil(55*(1-d/6)):d<.49?17:0
    if(damage)s.damage({battle:true,side:v.f?2:4,x:v.x,z:v.z},u,damage,false,cannon?'blast':'shot')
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
          report(s,v,'hit',position(v))
        }
      }else if(s.time>=v.ready&&b.director?.armor!==0)arrive(s,v)
      continue
    }
    drive(s,v,dt)
    if(!v.active||b.director?.armor===0)continue
    if(s.time>=v.scan)acquire(s,v)
    const target=v.target
    if(!target?.hp||target.active===false)continue
    const yaw=bearing(v,target)
    v.turret+=clamp(diff(yaw,v.turret),-dt*1.6,dt*1.6)
    if(Math.abs(diff(v.turret,yaw))<.13&&s.time>=v.fire&&b.salvos.length<32)shoot(s,v,target)
  }
  for(let i=b.salvos.length-1;i>=0;i--){
    const shell=b.salvos[i]
    if(shell.arrival>s.time)continue
    impact(s,shell)
    b.salvos.splice(i,1)
    b.freeSalvos.push(shell)
  }
}
