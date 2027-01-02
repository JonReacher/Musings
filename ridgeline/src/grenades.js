import {clamp,dist,eyes,lerp} from './world.js'
import {GRAVITY} from './trajectory.js'
import {TOOLS} from './kits.js'
import {blast,equipmentProblem,exposure} from './equipment.js'
import {placeSite} from './environment-sites.js'

// One bit per type, attached to the soldier through switches and revivals.
// Only the controlling player spends hand grenades. Role equipment is separate.
export const grenades=[
  {name:'Frag',radius:TOOLS.grenade.radius,effect:'blast',blast:true,band:0xe6b245},
  {name:'Smoke',radius:5.5,effect:'screen',smoke:15,band:0x82cfe5},
  {name:'Incendiary',radius:3.4,effect:'fire',duration:8,damage:21,band:0xef5926},
  {name:'Phosphorus',radius:4.4,effect:'fire + smoke',duration:4,damage:14,smoke:9,band:0xf5f5d9}
]
export const fullBelt=(1<<grenades.length)-1
export function nextGrenade(mask,index=-1,dir=1){
  for(let i=0;i<grenades.length;i++){
    index=(index+dir+grenades.length)%grenades.length
    if(mask&(1<<index))return index
  }
  return null
}
const step=1/30,limit=6
function release(world,u,index,yaw,pitch){
  // Add some loft at eye level so a level look clears waist-high cover.
  const angle=clamp(pitch+.24,-1.32,1.46),h=15*Math.cos(angle)
  const from=eyes(u),hand={x:from.x+.22*Math.cos(yaw),y:from.y-.13,z:from.z+.22*Math.sin(yaw)}
  // Pull the throwing arm in when a wall is flush with the right shoulder.
  const start=world.trace(from,hand,from.y,hand.y,0,false,true)>1?hand:from
  return {owner:u.id,player:true,index,...start,age:0,
    vx:h*Math.sin(yaw),vy:15*Math.sin(angle),vz:-h*Math.cos(yaw)}
}

// Use the same swept segments and bounces for the forecast and live flight.
// A low-energy ground strike rests for a short delay before the fuse opens.
function advance(world,g,dt){
  g.age+=dt
  if(g.rest!=null)return (g.rest-=dt)<=1e-8?'burst':null
  if(g.age>limit)return 'miss'
  const end={x:g.x+g.vx*dt,z:g.z+g.vz*dt,y:g.y+(g.vy-.5*GRAVITY*dt)*dt}
  const face={},t=world.trace(g,end,g.y,end.y,0,false,false,face)
  g.vy-=GRAVITY*dt
  if(t>1)Object.assign(g,end)
  else{
    const [nx,ny,nz]=face.normal??[0,1,0]
    g.x=lerp(g.x,end.x,t)+.04*nx
    g.y=lerp(g.y,end.y,t)+.04*ny
    g.z=lerp(g.z,end.z,t)+.04*nz
    if(Math.max(Math.abs(g.x),Math.abs(g.z))>world.bound)return 'miss'
    const v=g.vx*nx+g.vy*ny+g.vz*nz
    if(ny>.58&&(g.bounced||v> -3)){
      g.rest=.4
      return 'land'
    }
    // Lose more speed on soft terrain than when banking around a corner.
    const gain=ny>.58?.29:.47
    g.vx=gain*(g.vx-2*v*nx);g.vy=gain*(g.vy-2*v*ny);g.vz=gain*(g.vz-2*v*nz)
    g.bounced=true
  }
  if(Math.max(Math.abs(g.x),Math.abs(g.z))>world.bound)return 'miss'
  return t<=1?'bounce':null
}

export function grenadePreview(sim,u,index,yaw,pitch,draw=true){
  if(!Number.isInteger(index)||!grenades[index]||!(u.grenades&(1<<index)))return {reason:'No grenade left'}
  const reason=equipmentProblem(sim,u,true)
  if(reason)return {reason}
  if(!Number.isFinite(yaw)||Math.abs(yaw)>2*Math.PI||!Number.isFinite(pitch)||pitch< -1.37||pitch>1.29)
    return {reason:'Invalid aim'}
  const g=release(sim.world,u,index,yaw,pitch),spec=grenades[index]
  const p={label:spec.name,radius:spec.radius,effect:spec.effect}
  if(draw)p.path=[{x:g.x,y:g.y,z:g.z}]
  for(let i=0;;i++){
    const result=advance(sim.world,g,step)
    if(draw&&(!i||i%3===2||result))p.path.push({x:g.x,y:g.y,z:g.z})
    if(result==='miss')return {...p,reason:'Aim inside mission area'}
    if(result==='land')break
  }
  Object.assign(p,{x:g.x,y:g.y,z:g.z,range:dist(u,g)})
  if(spec.blast||spec.damage){
    const danger=v=>v.hp>0&&exposure(sim,g,null,v,spec.radius)>0
    if(sim.prisoner&&danger(sim.prisoner))p.reason='Scout in danger area'
    else if(sim.friendlies.some(danger)||sim.battlefield?.teams[0].some(danger))p.warning='Friendly in danger area'
  }
  return p
}

export function throwGrenade(sim,u,index,yaw,pitch){
  const p=grenadePreview(sim,u,index,yaw,pitch,false)
  if(p.reason){sim.message(p.reason,u.side);return false}
  u.grenades&=~(1<<index)
  u.cool=.8;u.burst=0
  sim.thrown.push(release(sim.world,u,index,yaw,pitch))
  sim.message(u.name+'  /  '+grenades[index].name+' out')
  return true
}

function burst(sim,g,spec){
  if(spec.blast){
    blast(sim,g,'grenade',{thrown:true,normal:[0,1,0]})
    return
  }
  const {x,y,z}=g
  sim.soundAt(g,spec.damage?18:8,spec.damage?'blast':'disturbance')
  sim.emit('canister',{x,y,z})
  if(spec.smoke)placeSite(sim.environmentFx,'environment.smoke',{x,y,z,radius:spec.radius,duration:spec.smoke,screen:true})
  if(spec.damage){g.burning=true;g.age=g.tick=0}
}

function scorch(sim,g,spec){
  const owner=sim.units[g.owner]
  const source={id:owner.id,side:owner.side,x:g.x,z:g.z}
  for(const u of sim.combatants){
    if(!u.hp)continue
    const strength=exposure(sim,g,null,u,spec.radius)
    if(!strength)continue
    if(u.side<2&&g.tick===0)sim.message('Friendly fire  /  '+u.name,owner.side)
    sim.damage(source,u,Math.ceil(spec.damage*(.45+.55*strength)),false,'burn')
    if(u.side===2&&!u.hp)sim.stats.blastKills++
  }
}

export function advanceGrenades(sim,dt){
  for(let i=sim.thrown.length-1;i>=0;i--){
    const g=sim.thrown[i],spec=grenades[g.index]
    if(!g.burning){
      const result=advance(sim.world,g,dt)
      if(result==='burst')burst(sim,g,spec)
      else if(result!=='miss')continue
    }
    if(g.burning&&g.age+1e-8<spec.duration){
      if(g.age+1e-8>=g.tick){scorch(sim,g,spec);g.tick+=.5}
      g.age=Math.min(spec.duration,g.age+dt)
    }else sim.thrown.splice(i,1)
  }
}

// The guest only renders active canisters. Never accept flight vectors,
// damage, fuse timing or inventory counts from a throw command.
const q=v=>Math.round(v*100)
export function packGrenades(sim){
  if(!sim.thrown.length&&sim.friendlies.every(u=>u.grenades===fullBelt))return
  return [sim.friendlies.map(u=>u.grenades.toString(16)).join(''),
    ...sim.thrown.map(g=>[g.owner,g.index,q(g.x),q(g.y),q(g.z),q(g.age),g.burning?2:g.rest!=null?1:0])]
}
export function validGrenades(sim,rows){
  if(rows===undefined)return true
  const n=sim.friendlies.length
  if(!Array.isArray(rows)||rows.length>1+n*grenades.length||typeof rows[0]!=='string'||
    rows[0].length!==n||/[^0-9a-f]/.test(rows[0]))return false
  const seen=Array.from(rows[0],x=>parseInt(x,16))
  for(let i=1;i<rows.length;i++){
    const row=rows[i]
    if(!Array.isArray(row)||row.length!==7||!row.every(Number.isSafeInteger))return false
    const [owner,index,x,y,z,age,state]=row
    if(owner<0||owner>=n||!grenades[index]||seen[owner]&(1<<index)||state<0||state>2||
      Math.max(Math.abs(x),Math.abs(z))>sim.world.bound*100||Math.abs(y)>50000||age<0||
      (state===2?!grenades[index].damage||age>100*grenades[index].duration:age>100*(limit+1)))return false
    seen[owner]|=1<<index
  }
  return true
}
export function readGrenades(sim,rows){
  for(const u of sim.friendlies)u.grenades=rows?parseInt(rows[0][u.id],16):fullBelt
  sim.thrown.length=0
  if(rows)for(let i=1;i<rows.length;i++){
    const [owner,index,x,y,z,age,state]=rows[i]
    sim.thrown.push({owner,index,x:x/100,y:y/100,z:z/100,age:age/100,burning:state===2,rest:state===1?0:null})
  }
}
