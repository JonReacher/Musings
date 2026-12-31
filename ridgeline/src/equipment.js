import {groupOf} from './squad.js'
import {bearing,clamp,diff,dist,dist2,lerp,point} from './world.js'
import {base,eye,up,MAX_HP,assisting} from './combat.js'
import {contact,GRAVITY} from './ballistics.js'
import {KITS,TOOLS,VEHICLES,normalizeSquad,loadout,weaponFor} from './kits.js'

import {markGuard} from './sync.js'
import {issuePatrol} from './patrol.js'
import {hullContains,hullAim,hullFace,mobileLabel} from './inferno/hulls.js'

export const MEDICAL_HP=30,AMMO_MAGS=3,SCAN_SECONDS=18,ARM_SECONDS=1.5
const speed={rocket:90,heavyrocket:78,grenade:32},step=1/30
const center=u=>({x:u.x,y:up(u),z:u.z})

// Equipment belongs to the original body, never to the command slot. Keep
// the map and the selected squads immutable across restarts and playtests.
export function issueEquipment(sim,squads){
  for(const [side,roster] of sim.rosters.entries()){
    const choices=normalizeSquad(squads?.[side])
    for(const [i,u] of roster.entries()){
      const {kit,primary,sidearm}=loadout(choices[i])
      u.kit=kit.id
      u.primary=primary;u.sidearm=sidearm;u.drawn=false
      u.stowed=sidearm.mag;u.spare=sidearm.reserve
      const weapon=weaponFor(u)
      u.ammo=weapon.mag;u.reserve=weapon.reserve
      u.charges=KITS[u.kit].charges;u.toolCool=0
    }
  }
  issuePatrol(sim)
  sim.vehicles=sim.world.solids.filter(s=>Object.hasOwn(VEHICLES,s.k))
  for(const vehicle of sim.vehicles)vehicle.integrity=VEHICLES[vehicle.k].integrity
  sim.mines=[];sim.shells=[]
}

function shell(u,kind,yaw,pitch){
  const v=speed[kind]*Math.cos(pitch)
  return {...center(u),owner:u.id,player:u.role==='leader',kind,age:0,
    vx:v*Math.sin(yaw),vz:-v*Math.cos(yaw),vy:speed[kind]*Math.sin(pitch)}
}

// The reticle forecasts in fixed steps against the current scene. Only the
// host resolves flight, including anyone who steps into the path afterward.
function fly(sim,s,dt,moving){
  const gravity=s.kind==='grenade'?GRAVITY:0
  const next={x:s.x+s.vx*dt,z:s.z+s.vz*dt,y:s.y+(s.vy-.5*gravity*dt)*dt}
  const surface={}
  const {hit,t}=contact(sim.world,s,next,sim.units,0,moving,sim.units[s.owner],surface)
  s.vy-=gravity*dt;s.age+=dt
  // Start blast visibility just outside the impact face. Otherwise the wall
  // or ground can block the very first centimetre in every direction.
  const f=t<=1?Math.max(0,t-.025/(speed[s.kind]*dt)):1
  s.x=lerp(s.x,next.x,f);s.z=lerp(s.z,next.z,f);s.y=lerp(s.y,next.y,f)
  if(Math.max(Math.abs(s.x),Math.abs(s.z))>sim.world.bound)return {miss:true}
  if(t<=1){
    const damage=TOOLS[s.kind].vehicleDamage
    const vehicle=!hit&&damage&&(surface.mobile||sim.vehicles[surface.vehicle])
    if(vehicle?.integrity>0)return {vehicle,remaining:Math.max(0,vehicle.integrity-damage),normal:surface.normal}
    return {normal:hit?null:surface.normal}
  }
  if(s.age>=4)return {miss:true}
}

// Intersect a vertical line with a horizontal slice in chassis coordinates.
// The height of the hull can differ considerably at opposite ends on a hill.
function hullHeight(hull,h,x=hull.x,z=hull.z){
  if(hull.kind)return hullAim(hull)
  const e=hull.matrix?.elements
  if(!e)return hull.y+h*hull.s
  return e[13]+(h*hull.s**2-e[4]*(x-e[12])-e[6]*(z-e[14]))/e[5]
}

// A disabled vehicle burns along its hull. It remains solid cover. Check
// visibility from the nearest exterior face so an intervening wall still
// protects someone on the opposite side of the road.
export function exposure(sim,at,hull,u,radius){
  const from=hull?.kind?hullFace(hull,u):hull?{x:clamp(u.x,hull.left-.12,hull.right+.12),
    z:clamp(u.z,hull.top-.12,hull.bottom+.12)}:at
  if(hull&&!hull.kind)from.y=hullHeight(hull,1.25,from.x,from.z)
  if(dist2(from,u)>=radius*radius)return 0
  const y=up(u)-.28,d=Math.hypot(dist(from,u),y-from.y)
  if(d>=radius||sim.world.trace(from,u,from.y,y,0,false,true,null,hull)<=1)return 0
  return 1-d/radius
}

export function blast(sim,at,kind,{vehicle,remaining,normal=null,thrown=false}={}){
  const owner=sim.units[at.owner],radius=TOOLS[kind].radius
  const source={id:owner.id,side:owner.side,x:at.x,z:at.z}
  // Only a disabling hit ignites the hull. Partial hits explode at the
  // impact point and the vehicle still shields the far side.
  const hull=remaining===0?vehicle:null
  if(vehicle){
    if(vehicle.kind)sim.battlefield.hitVehicle(vehicle,TOOLS[kind].vehicleDamage,owner)
    else vehicle.integrity=remaining
    const name=vehicle.kind?mobileLabel[vehicle.kind]:VEHICLES[vehicle.k].name
    sim.message(owner.name+'  /  '+name+(hull?' disabled':' damaged'))
  }
  const event={id:owner.id,kind:hull?.kind==='heli'?kind:hull?.k||kind,normal,x:at.x,y:at.y,z:at.z}
  if(thrown)event.thrown=true
  if(hull?.kind)event.sourceMobile=hull.index
  sim.emit('blast',event)
  sim.soundAt(at,40)
  // Use the same friendly-fire policy as bullets even if control switched
  // while a round was airborne. Only guards can kill the captive.
  const targets=at.player||kind==='mine'?sim.combatants:sim.guards
  for(const u of targets){
    if(!u.hp)continue
    const hit=exposure(sim,at,hull,u,radius)
    if(!hit)continue
    if(u.side<2)sim.message('Friendly fire  /  '+u.name,owner.side)
    sim.damage(source,u,Math.ceil((hull?120:105)*hit),false,'blast')
    if(u.side===2&&!u.hp)sim.stats.blastKills++
  }
}

// Engineers can stop to clear a visible mine before entering its trigger
// radius. Turning away, taking fire or spotting a soldier interrupts them.
export function clearMine(sim,u,dt){
  if(u.side!==2||u.kit!=='engineer')return false
  const mine=!u.stress&&!u.sighted&&u.target==null&&!u.reload&&!u.shelter&&sim.mines.find(m=>{
    const d=dist2(u,m)
    return !m.arm&&d>=1.8**2&&d<2.9**2&&Math.abs(diff(bearing(u,m),u.yaw))<1&&
      sim.world.visible(u,m,eye(u),.15)
  })
  if(!mine){u.clearing=null;return false}
  if(u.clearing!==mine){u.clearing=mine;u.clearTime=0}
  u.crouch=true;u.yaw=bearing(u,mine);u.aim=false;u.aimTarget=null
  u.clearTime+=dt
  if(u.clearTime+1e-8>=1.5){
    sim.mines.splice(sim.mines.indexOf(mine),1)
    u.clearing=null
    sim.message('Enemy engineer cleared a mine',sim.units[mine.owner].side)
  }
  return true
}

export function advanceEquipment(sim,dt){
  for(let i=sim.shells.length-1;i>=0;i--){
    const shot=sim.shells[i],end=fly(sim,shot,dt,true)
    if(!end)continue
    sim.shells.splice(i,1)
    if(!end.miss)blast(sim,shot,shot.kind,end)
  }
  for(let i=sim.mines.length-1;i>=0;i--){
    const mine=sim.mines[i]
    const arming=mine.arm>0
    mine.arm=Math.max(0,mine.arm-dt)
    if(mine.arm>1e-8)continue
    mine.arm=0
    if(arming)sim.emit('armed',{id:mine.owner,x:mine.x,y:sim.world.height(mine.x,mine.z)+.18,z:mine.z})
    if(!sim.guards.some(g=>g.hp>0&&dist2(mine,g)<1.8**2&&sim.world.visible(mine,g,.18,.72)))continue
    const at={...mine,y:sim.world.height(mine.x,mine.z)+.18}
    if(sim.prisoner&&exposure(sim,at,null,sim.prisoner,TOOLS.mine.radius))continue
    sim.mines.splice(i,1)
    blast(sim,at,'mine')
  }
}

function recipients(sim,u,kind,radius){
  return sim.friendlies.filter(v=>v.hp>0&&(kind==='medkit'?v.hp<MAX_HP:v.reserve<weaponFor(v).reserve||v.spare<weaponFor(v,true).reserve)&&
    dist2(v,u)<=radius**2&&(u===v||sim.world.clear(v,u,.03)&&sim.world.visible(u,v,eye(u),eye(v)-.25)))
}

export function equipmentProblem(sim,u,hand=false){
  if(!u?.hp||u.side>1||sim.status!=='live')return 'Soldier unavailable'
  if(!hand&&!u.charges)return 'No charges left'
  if(!hand&&u.toolCool>0)return 'Ready in '+(Math.ceil(u.toolCool*10)/10).toFixed(1)+' s'
  if(u.reload)return 'Reloading'
  if(u.vault||u.zoom||u.melee||u.sprinting||u.cool||u.attending!=null||u.rescue!=null||
    assisting(sim,u)||sim.friendlies.some(v=>v.reviver===u.id))return 'Soldier busy'
  return ''
}

function checkBlast(sim,u,plan,hull=null){
  const {preview:p,kind}=plan
  if(sim.prisoner&&exposure(sim,p,hull,sim.prisoner,p.radius))p.reason='Scout in blast area'
  else if(sim.friendlies.some(v=>v.hp>0&&(kind!=='mine'||v!==u)&&exposure(sim,p,hull,v,p.radius))||
    sim.battlefield?.teams[0].some(v=>v.hp>0&&exposure(sim,p,hull,v,p.radius)))
    p.warning='Friendly in blast area'
}

// Presentation and use share one plan. Callers only send view angles; the
// host chooses the tool, eligible recipients, launch point and all impacts.
function planTool(sim,u,yaw,pitch,draw=false){
  const kind=KITS[u?.kit]?.tool,radius=TOOLS[kind]?.radius||0
  const p={x:u?.x??0,y:u?base(u)+.18:0,z:u?.z??0,range:0,radius,label:TOOLS[kind]?.name||''}
  const plan={kind,preview:p}
  const reason=equipmentProblem(sim,u)
  if(reason){p.reason=reason;return plan}
  if(!Number.isFinite(yaw)||!Number.isFinite(pitch)){p.reason='Invalid aim';return plan}
  if(kind==='medkit'||kind==='ammo'){
    const list=plan.targets=recipients(sim,u,kind,radius)
    if(!list.length)p.reason=kind==='medkit'?'No wounded soldiers in reach':'Nearby reserves full'
    else{
      p.label=(kind==='medkit'?'Treat ':'Resupply ')+list.length+(list.length===1?' soldier':' soldiers')
      if(draw)p.recipients=list.map(v=>v===u?'You':v.name)
    }
  }else if(kind==='scanner'){
    const list=plan.targets=sim.guards.filter(g=>g.hp>0&&g.tagged<SCAN_SECONDS-1&&dist2(g,u)<=radius**2&&
      Math.abs(diff(bearing(u,g),yaw))<=1.01&&sim.world.visible(u,g,eye(u),eye(g)-.1))
    p.range=radius
    if(!list.length)p.reason='No new guards in sight'
    else p.label='Tag '+list.length+(list.length===1?' guard':' guards')
  }else if(kind==='mine'){
    p.range=1.4
    Object.assign(p,point(u,yaw,p.range));p.y=sim.world.height(p.x,p.z)+.18
    if(!sim.world.clear(u,p,.15)||sim.world.blocked(p.x,p.z,.22))p.reason='Placement blocked'
    else if(sim.mines.some(m=>dist2(m,p)<.75**2))p.reason='Mine already here'
    else checkBlast(sim,u,plan)
  }else{
    const shot=shell(u,kind,yaw,pitch)
    if(draw)p.path=[center(u)]
    for(let i=0;;i++){
      const end=fly(sim,shot,step,false)
      if(draw&&(i%4===3||end))p.path.push({x:shot.x,y:shot.y,z:shot.z})
      if(!end)continue
      Object.assign(p,{x:shot.x,y:shot.y,z:shot.z,range:dist(u,shot)})
      if(end.miss)p.reason='Aim inside mission area'
      else{
        plan.vehicle=end.vehicle
        if(end.vehicle){
          p.label=(end.remaining?'Damage ':'Disable ')+(mobileLabel[end.vehicle.kind]||end.vehicle.k)
          if(end.vehicle.f===0)p.warning='Friendly vehicle'
        }
        checkBlast(sim,u,plan,end.remaining===0?end.vehicle:null)
      }
      break
    }
    plan.shot=shell(u,kind,yaw,pitch)
  }
  return plan
}

export function toolPreview(sim,u,yaw=u?.yaw,pitch=u?.pitch){
  return planTool(sim,u,yaw,pitch,true).preview
}

function commit(sim,u,{kind,targets,preview:p,shot}){
  if(p.reason){
    if(u.role==='leader')sim.message(p.reason,u.side)
    return false
  }
  u.charges--;u.toolCool=TOOLS[kind].cool;u.cool=shot ? .65 : .4
  sim.emit('tool',{id:u.id,kind})
  let label
  if(kind==='medkit'||kind==='ammo'){
    for(const v of targets){
      if(kind==='medkit'){
        const added=Math.min(MAX_HP-v.hp,MEDICAL_HP)
        v.hp+=added;sim.stats.healedHP+=added
      }else{
        const w=weaponFor(v)
        const added=Math.min(w.reserve-v.reserve,w.mag*AMMO_MAGS)
        v.reserve+=added
        const other=weaponFor(v,true)
        const spare=Math.min(other.reserve-v.spare,other.mag*AMMO_MAGS)
        v.spare+=spare;sim.stats.roundsShared+=added+spare
      }
    }
    const who=targets.length>2?targets.length+' soldiers':targets.map(v=>v.name).join(', ')
    label=(kind==='medkit'?'Treated ':'Resupplied ')+who
  }else if(kind==='scanner'){
    for(const g of targets){
      g.known=g.tagged=Math.max(SCAN_SECONDS,g.known,g.tagged)
      markGuard(sim,u.side,g)
    }
    sim.stats.scanTags+=targets.length
    label='Tagged '+targets.length+(targets.length===1?' guard':' guards')
  }else if(kind==='mine'){
    sim.mines.push({owner:u.id,x:p.x,z:p.z,arm:ARM_SECONDS})
    label='Mine placed  /  Clear the blast area'
  }else{
    sim.shells.push(shot);sim.soundAt(u,23)
    label=kind==='grenade'?'Grenade out':'Rocket away'
  }
  sim.message(u.name+'  /  '+label)
  return true
}

export function useTool(sim,side,yaw,pitch){
  const u=sim.players[side]
  if(!u?.hp||sim.status!=='live')return false
  return commit(sim,u,planTool(sim,u,yaw??u.yaw,pitch??u.pitch))
}

// Suppress may use one appropriate gadget per marker. An order
// to all four shares its marker across pairs, including repeated roles.
const spent=new WeakSet()
export function copySpentMarker(source,copy){
  if(spent.has(source))spent.add(copy)
}
const wounded=v=>v.hp>0&&v.hp<=MAX_HP-15
const lowAmmo=v=>v.hp>0&&(v.reserve<=weaponFor(v).mag||v.spare<=weaponFor(v,true).mag)
export function aidTeam(sim,u,o){
  if(!u.charges||u.toolCool||u.cool||u.reload||u.stress||o.preSync!=null||u.shelter)return
  // Spotting scopes require an explicit use by the controlling player.
  const medical=u.kit==='rifleman',supply=u.kit==='support'
  if(!medical&&!supply||u.target!=null||o.mode!=='hold'&&o.mode!=='follow'&&o.mode!=='watch')return
  if(o.roe==='sync'||assisting(sim,u))return
  const urgent=medical?wounded:lowAmmo
  if(!sim.friendlies.some(urgent))return
  const plan=planTool(sim,u,u.yaw,u.pitch)
  if(!plan.preview.reason&&plan.targets.some(urgent)){
    commit(sim,u,plan)
    return
  }
  // Only followers may break formation for supplies. Keep a short leash
  // and avoid sending two soldiers with the same kit after one recipient.
  if(o.mode!=='follow')return
  const squad=sim.squads[u.side]
  let best=Infinity,target=null
  for(const v of sim.rosters[u.side]){
    if(!urgent(v)||v===u||squad.some(a=>a!==u&&a.kit===u.kit&&a.aid===v.id))continue
    const d=dist(u,v)
    if(d>18||dist2(v,sim.players[u.side])>20**2)continue
    const score=d+(medical?v.hp*.3:0)
    if(score<best&&sim.world.nav.reachable(u,v)){target=v;best=score}
  }
  return target
}

export function vehicleAt(sim,m,wrecks=false){
  return m&&(sim.world.mobiles?.find(v=>v.active&&(wrecks||v.hp>0)&&v.f===1&&hullContains(v,m.x,m.z,.35))||
    sim.vehicles.find(t=>(wrecks||t.integrity>0)&&m.x>=t.left-.35&&m.x<=t.right+.35&&m.z>=t.top-.35&&m.z<=t.bottom+.35))
}

const vehicleDamage=u=>TOOLS[KITS[u.kit].tool].vehicleDamage

// When an order points at a vehicle, the AT soldier turns toward it even
// if a guard in the same sector has drawn the other soldier's attention.
export function vehicleTarget(sim,u,o){
  return o.mode==='suppress'&&u.charges&&vehicleDamage(u)&&!spent.has(o.mark)&&vehicleAt(sim,o.mark)
}

function supportPlan(sim,u,aim){
  const yaw=bearing(u,aim),range=dist(u,aim)
  if(u.stress||range<9)return null
  const vehicle=!!vehicleDamage(u)
  const y=vehicle?hullHeight(aim,1.35):up(aim)-.45+.5*GRAVITY*(range/speed.grenade)**2
  const plan=planTool(sim,u,yaw,Math.atan2(y-up(u),range))
  const p=plan.preview
  if(p.reason||p.warning||sim.friendsWithVip.some(v=>v.hp>0&&dist2(v,p)<(p.radius+2)**2))return null
  if(vehicle?plan.vehicle!==aim:!exposure(sim,p,null,aim,p.radius*.65))return null
  return plan
}

export function supportFire(sim,u,o,target){
  if(o?.mode!=='suppress'||!o.mark||spent.has(o.mark)||u.stress||!u.charges||u.toolCool||u.reload)return false
  const damage=vehicleDamage(u),vehicle=vehicleAt(sim,o.mark)
  if(vehicle?!damage:u.kit!=='grenadier'||!target?.hp)return false
  const aim=vehicle||target
  if(Math.abs(diff(bearing(u,aim),u.yaw))>.2)return false
  const plan=supportPlan(sim,u,aim)
  if(!plan)return false
  // Let the best-matched launcher finish turning, but only if its operator
  // has the same order, a ready charge and a clear, safe line to this hull.
  if(vehicle&&damage!==vehicle.integrity&&sim.squads[u.side].some(other=>{
    const order=sim.teams[u.side][groupOf(other)]
    return order.mode==='suppress'&&order.mark===o.mark&&vehicleDamage(other)===vehicle.integrity&&
      supportPlan(sim,other,vehicle)
  }))return false
  spent.add(o.mark)
  return commit(sim,u,plan)
}
