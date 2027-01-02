import {groupOf} from './squad.js'
import {hasVillage} from './canal-village.js'
import {at,bearing,clamp,diff,dist2,point} from './world.js'
import {utilityPoles} from './roadside.js'
import {hullContains} from './inferno/hulls.js'
import {resetSight} from './handling.js'
import {resetStance} from './stance.js'
import {cancelReload} from './firing.js'
import {assisting} from './combat.js'
import {localPoint,parkedJeep,seats} from './jeep-layout.js'

export {localPoint,seats}
export const topSpeed=16,reverseSpeed=6

// Cover the full footprint, including the corners during turns. Each
// sample fits the static grid's 1 m cell margin. Stop for infantry too.
function clearPose(sim,v,pose,departing=false){
  const w=sim.world,c=Math.cos(pose.yaw),s=Math.sin(pose.yaw)
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    const x=pose.x+c*j*.71-s*i*.92,z=pose.z+s*j*.71+c*i*.92
    if(w.blocked(x,z,.48,v))return false
  }
  for(const p of w.posts)if(hullContains(pose,p.x,p.z,.15))return false
  for(const u of sim.units){
    if(u.dead||u.waiting||u.transport===v.id||departing&&u.side<2)continue
    if(hullContains(pose,u.x,u.z,.37)||u.vault&&hullContains(pose,u.vault.end.x,u.vault.end.z,.4))return false
  }
  const a=point(pose,pose.yaw,1.43),b=point(pose,pose.yaw,-1.43)
  const h=w.meshGround
  return Math.abs(h(a.x,a.z)-h(b.x,b.z))<1.85&&
    Math.abs(h(pose.x+c,pose.z+s)-h(pose.x-c,pose.z-s))<1.14
}

// Look for a reachable parking space with a clear run out, preferring
// the direction of the first trail. No mission items or random draws change.
function parking(sim,start,heading,id,reserved){
  const w=sim.world
  if(w.roomAt(start.x,start.z))return
  let lane=heading,best=8**2
  for(const line of sim.map.roads)for(let i=0;i+1<line.length;i++){
    const d=dist2(start,line[i])
    if(d<best){lane=bearing(line[i],line[i+1]);best=d}
  }
  const v=parkedJeep(id)
  let score=-Infinity,result
  for(const [across,ahead] of [[0,-4.65],[1.1,-4.65],[0,-6.8],[2.6,-2.25],[4.8,-2.65],[7.4,-1],[0,-8.5],[4,-8],[7.5,-4],[4.9,2.1],[5.7,4.7],[3,7.6],[9,3],[0,10]]){
    for(const sign of [1,-1]){
      const p=localPoint({...start,yaw:heading},across*sign,-ahead)
      if(w.roomAt(p.x,p.z,1.5)||w.brush(p)||dist2(p,sim.extract)<20||
        sim.jeeps.some(o=>dist2(o,p)<36)||sim.map.battlefield?.vehicles?.some(o=>dist2(o.from,p)<49)||
        w.trace(start,p,null,null,.38,false,true)<=1)continue
      for(const yaw of [lane,heading,heading+sign*.8,heading+sign*1.22,heading-sign*1.22]){
        const pose={...p,yaw,kind:'jeep'}
        if(reserved.some(p=>hullContains(pose,p.x,p.z,.65))||!clearPose(sim,v,pose))continue
        let run=0
        while(run<14&&clearPose(sim,v,{...pose,...point(p,yaw,run+1)},true))run++
        const rank=run-Math.sqrt(dist2(start,p))*.8-Math.abs(diff(yaw,lane))*2-(ahead>0?12:ahead> -4&&across<7?6:0)
        if(rank>score){score=rank;result=pose}
      }
    }
  }
  if(result)return Object.assign(v,result,{y:w.meshGround(result.x,result.z)})
}

export function startJeeps(sim,enabled){
  if(!enabled)return
  // Roadside supports are scenery for walkers. A jeep needs the full
  // width of the lane to clear the same posts that the scene draws.
  sim.world.poleLines=utilityPoles(sim)
  sim.world.posts=sim.world.poleLines.flat()
  // Once an author sets parking, use exactly those vehicles in file order.
  // Leave the village's narrow wooden approaches free of automatic parking.
  if(sim.jeeps.length||hasVillage(sim.map))return
  // Keep the operation's rolled points free even where no unit is
  // standing yet, including Bravo's insertion in a solo deployment.
  const starts=['alpha','bravo'].map(key=>at(sim.map,key))
  const plan=sim.map.operation,reserved=[]
  if(plan){
    reserved.push(...starts,...sim.friendlies.filter(u=>u.waiting))
    if(plan.support>1)reserved.push(plan.rally)
    for(const stage of plan.stages)reserved.push(...stage.goals)
    for(const post of plan.posts){
      reserved.push(post.at)
      if(post.to)reserved.push(post.to)
    }
  }
  for(const [side,start] of starts.entries()){
    if(!start)continue
    const heading=sim.players[side]?.yaw??start.heading??bearing(start,sim.map.battlefield?.points[1]??sim.objective(0))
    const v=parking(sim,start,heading,sim.jeeps.length,reserved)
    if(v){
      sim.jeeps.push(v)
      sim.world.setJeeps(sim.jeeps)
    }
  }
}

export function jeepInteraction(sim,p){
  if(p.transport!=null)return {action:'exit',label:'Exit jeep'}
  let vehicle,distance=Infinity
  for(const v of sim.jeeps){
    if(v.side!==-1||!hullContains(v,p.x,p.z,1.85)||dist2(v,p)>=distance)continue
    if(sim.world.trace(p,v,null,null,.12,false,true,null,v)<=1)continue
    vehicle=v;distance=dist2(v,p)
  }
  return vehicle?{action:'drive',vehicle,label:'Drive jeep'}:null
}

function board(v,u){
  Object.assign(u,{transport:v.id,bandage:0,aim:false,zoom:0,moving:0,sprinting:false,prone:false,crouch:false,startLow:false,
    trigger:false,burst:0,flash:0,firedUntil:0,pitch:0,aimTarget:null,target:null,rescue:null,attending:null,aid:null,
    shelter:null,path:[],routeTime:0})
  if(u.previous)Object.assign(u.previous,localPoint(v,...seats[u.slot+1]),{leanX:0,leanZ:0})
  cancelReload(u)
  resetStance(u)
  resetSight(u)
}
function boardFollowers(sim,v){
  for(const a of sim.squads[v.side]){
    if(a.transport!=null||a.hp<=0||a.waiting||a.vault||a.melee||a.attending!=null||assisting(sim,a)||
      sim.teams[v.side][groupOf(a)].mode!=='follow'||dist2(a,v)>15**2)continue
    if(sim.world.trace(a,v,null,null,.08,false,true,null,v)>1)board(v,a)
  }
}
// Followers out of sight take an ordinary walking route to the
// nearest door. They can join once the driver has stopped for them.
export function boardingPoint(world,v,u){
  const right=(u.x-v.x)*Math.cos(v.yaw)+(u.z-v.z)*Math.sin(v.yaw)
  return world.safe(localPoint(v,right<0?-1.8:1.8,0))
}
export function placeCrew(sim,v){
  if(v.side===-1)return
  for(const u of sim.rosters[v.side])if(u.transport===v.id){
    Object.assign(u,localPoint(v,...seats[u.slot+1]))
    u.yaw=v.yaw;u.moving=0
  }
}
export function enterJeep(sim,side,v){
  v.side=side;v.engine=true
  board(v,sim.players[side])
  boardFollowers(sim,v)
  placeCrew(sim,v)
  sim.inputs[side]={...sim.inputs[side],x:0,z:0,yaw:v.yaw,pitch:0,fire:false,lean:0}
}

// Prefer each soldier's own door. Try both flanks and the bumpers before
// moving anyone, so an obstructed exit cannot split a crew or cross a wall.
const exits=[]
for(const r of [1.74,2.65,3.55]){
  for(const z of [-.48,.55,1.58,-1.53])for(const s of [-1,1])exits.push([s*r,z])
  for(const z of [r+1.18,-r-1.18])for(const x of [0,.95,-.95])exits.push([x,z])
}
export function exitJeep(sim,v,forced=false){
  const {side}=v,w=sim.world
  const crew=[sim.players[side],...sim.squads[side]].filter(u=>u.transport===v.id)
  v.speed=v.steer=0
  const spots=[]
  for(const u of crew){
    let best=Infinity,spot
    for(const [x,z] of exits){
      const p=localPoint(v,x,z),d=dist2(u,p)
      if(d>=best||w.blocked(p.x,p.z,.4)||w.trace(v,p,null,null,.32,false,true,null,v)<=1||
        w.posts.some(q=>dist2(q,p)<.5**2)||spots.some(q=>dist2(q,p)<.8**2)||
        sim.units.some(a=>a.transport!==v.id&&!a.dead&&dist2(a,p)<.8**2))continue
      best=d;spot=p
    }
    if(!spot&&forced)spot=w.safe(u)??spots[0]
    if(!spot){
      sim.message('Exit blocked  /  Move to open ground',side)
      return false
    }
    spots.push(spot)
  }
  crew.forEach((u,i)=>{
    Object.assign(u,spots[i],{transport:null,routeTime:0,path:[],pitch:-.1})
    if(u.previous)Object.assign(u.previous,spots[i])
  })
  v.engine=false;v.side=-1
  sim.inputs[side]={...sim.inputs[side],x:0,z:0,yaw:v.yaw,pitch:-.1,fire:false,lean:0}
  return true
}

// The host and Bravo prediction use the same bicycle steering model.
// Reverse flips steering naturally. Substeps limit corner sweep at speed.
export function driveJeep(sim,v,input,dt,predict=false){
  if(!predict&&Math.abs(v.speed)<1)boardFollowers(sim,v)
  const throttle=clamp(input.z,-1,1),target=throttle*(throttle<0?reverseSpeed:topSpeed)
  const rate=target*v.speed<0?15:!target?9:6.8
  v.speed+=clamp(target-v.speed,-rate*dt,rate*dt)
  v.steer+=clamp(input.x-v.steer,-dt*4.8,dt*4.8)
  const steps=Math.max(1,Math.ceil(Math.abs(v.speed)*dt/.22)),d=v.speed*dt/steps
  const turn=d*v.steer*.255/(1+Math.abs(v.speed)*.067)
  for(let i=0;d&&i<steps;i++){
    const next=t=>({...point(v,v.yaw+turn*t*.5,d*t),yaw:diff(v.yaw+turn*t,0),kind:'jeep'})
    const pose=next(1)
    if(!clearPose(sim,v,pose)){
      // Close the remaining gap so holding the throttle against cover
      // doesn't produce a series of little accelerations after impact.
      let lo=0,hi=1
      while(Math.abs(d)*(hi-lo)>.004){
        const mid=(lo+hi)/2
        if(clearPose(sim,v,next(mid)))lo=mid
        else hi=mid
      }
      Object.assign(v,next(lo))
      v.travel+=d*lo;v.speed=0
      break
    }
    Object.assign(v,pose)
    v.travel+=d
  }
  v.y=sim.world.meshGround(v.x,v.z)
  placeCrew(sim,v)
}
