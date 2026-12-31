import {hasVillage} from './canal-village.js'
import {startJeeps,jeepInteraction,enterJeep,exitJeep,driveJeep,boardingPoint} from './jeeps.js'
import {startTerritory,advanceTerritory,countForces} from './inferno/territory.js'
import {startIncidents,advanceIncidents} from './inferno/incidents.js'
import {startDirector,advanceDirector} from './inferno/director.js'
import {startBarrage,advanceBarrage} from './inferno/barrage.js'
import {advanceMotor,startMotor} from './inferno/motor.js'
import {startBattle,advanceBattle,faction,signal} from './inferno/front.js'
import {recoverPressure,clearPressure,setSuppression,transferPressure} from './suppression.js'
import {advanceSight,resetSight,recoil,sightAngles} from './handling.js'
import {resetStance,updateStance} from './stance.js'
import {dialFor} from './scope.js'
import {World, deploymentWorld, BOUND, at, actors, clamp, eyes, lerp, pos, round, point, bearing, dist, dist2, diff, rng, PI} from './world.js'
import {beginSearch,intelInteraction,interruptSearch,objectiveSite,reconArrival,updateIntel} from './intel.js'

import {advanceOperation,beginTask,operationInteraction,operationSlot,operationSquads,operationTarget,startOperation} from './operation.js'
import {issue} from './commands.js'
import {createSync,assignedGuard,updateSync,releaseSync,scanContacts,markGuard} from './sync.js'
import {beginRecon,updateRecon,reconHeading,reconTarget,recordIncoming,expireReports} from './recon.js'
import {eye,base,up,launch,contact,advanceRounds} from './ballistics.js'
import {attachSites,advanceSites,battlefieldSites} from './environment-sites.js'
import {aimPitch} from './trajectory.js'
import {aimError,answering,directed,incomingFire,inRange} from './engagement.js'
import {braced} from './arsenal.js'
import {BURST_ROUNDS,beginReload,cancelReload,countdown,tickCooldown,startCycle,advanceReload,shouldFire,discharge} from './firing.js'
import {issueLoads,loads,loadFor} from './ammunition.js'
import {WEAPONS,weaponFor} from './kits.js'
import {issueEquipment,advanceEquipment,clearMine,aidTeam,supportFire,vehicleAt,vehicleTarget,useTool} from './equipment.js'
import {advanceGrenades,fullBelt} from './grenades.js'
import {avoidCrossfire,coverSpot,peekSpot} from './tactics.js'
import {autoRescues,MAX_HP,BLEED_OUT,REVIVE_TIME,RELOAD,KNIFE_TIME,OPTICS,TAG_TIME,downed,
  takedownTarget,canTreat,advanceVault,interruptVault,clearShot,seesTarget,aimDrop,searchFor} from './combat.js'
export {eye,base,up,RELOAD}
export const leaders=['Alpha','Bravo']
export const names=[['Vega','Pike','Sato','Reed'],['Vale','Knox','Moss','Dunn']]
const callSign=u=>u.name
const AFTER_CONTACT=2
export const groups=['All four','Pair 1','Pair 2']
export const modes={follow:'Follow',hold:'Hold',move:'Move',recon:'Recon',watch:'Watch',suppress:'Suppress',focus:'Focus'}
export const roes={hold:'Hold fire',return:'Return fire',free:'Weapons free',sync:'On my shot'}
export const activeRule=o=>o.mode==='recon'&&o.preSync==null?o.reconRule?roes[o.reconRule]:'Defend only':roes[o.roe]
export const formations={wedge:'Wedge',line:'Line',column:'Column'}
export const EXFIL=4.8
export {BURST_ROUNDS,BURST_RECOVERY} from './firing.js'
export const cycle=(choices,value)=>choices[(choices.indexOf(value)+1)%choices.length]
export const neutral=()=>({x:0,z:0,yaw:0,pitch:0,aim:false,sprint:false,fire:false,crouch:false,revive:null,zoom:0})
export const groupOf=(unit)=>Math.floor(unit.slot/2)
const pairsFor=g=>g===0?[0,1]:[g-1]
export const orders=(roe='return')=>({mode:'follow',roe,formation:'wedge',spacing:1,sneak:false,staged:null,ready:false,points:[],draft:[],draftRoe:null,completed:0,paused:false,assault:false,mark:null,until:0,reconRule:null,reconUntil:0})
export const LEVELS={scout:'Scout',regular:'Regular',veteran:'Veteran'}
export const sanitizePoint=(p,bound=BOUND)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)?
  pos(clamp(p.x,1-bound,bound-1),clamp(p.z,1-bound,bound-1)):null
export const VITALS={scout:[.75,.65],regular:[1,1],veteran:[1.22,1.4]}

const turn=(u,yaw,dt,speed=120*PI/180)=>{u.yaw+=clamp(diff(yaw,u.yaw),-speed*dt,speed*dt)}
function lowerRifle(u){u.aim=false;u.aimTarget=null;u.settle=0;u.burst=0}

function unit(id,role,side,slot,p,yaw){
  const name=role==='leader'?leaders[side]:role==='ally'?names[side][slot]:role==='vip'?'Prisoner':'Guard'
  return {id,name,role,side,slot,x:p.x,z:p.z,yaw,pitch:0,hp:MAX_HP,ammo:WEAPONS.carbine.mag,reserve:WEAPONS.carbine.reserve,
    knife:role!=='vip',melee:0,zoom:0,vault:null,lift:0,dead:false,reviver:null,treatedAt:-1,
    rescue:null,attending:null,aid:null,transport:null,
    reload:0,cool:0,flash:0,hit:0,hurtAngle:0,crouch:false,moving:0,aim:false,sprinting:false,down:0,revive:0,
    alert:0,stress:0,injuryTime:0,blastTime:0,suppression:0,pressureHold:0,pressureTime:0,pinTime:0,
    noticed:0,known:0,tagged:0,firedUntil:0,target:null,phase:'idle',last:null,home:pos(p.x,p.z),heading:yaw,patrol:p.to||null,patrolOut:true,
    path:[],routeTime:0,look:0,focus:0,wait:0,step:0,aimTarget:null,settle:0,
    shelter:null,coverAfter:0,threat:null,sighted:false}
}
function stepPlayer(world,p,dx,dz,dt){
  if(world.village)world.village.move(world,p,dx,dz,dt)
  else world.move(p,dx,dz)
}
// Keep solo velocity on the controls so resetting input (pause,
// soldier switch, etc.) drops momentum. Brake in world space even when turning.
function moveBodycam(world,p,motion,vx,vz,dt){
  const x=p.x,z=p.z,oldX=motion.vx??0,oldZ=motion.vz??0
  const dx=vx-oldX,dz=vz-oldZ,change=Math.hypot(dx,dz)
  // Scale time to reach the requested velocity, preserving top speed.
  // At 1×, braking takes ~110 ms walking and ~180 ms sprinting.
  const momentum=Number.isFinite(motion.momentum)?clamp(motion.momentum,0,2):1
  const limit=momentum?(vx||vz?54:36)*dt/momentum:Infinity
  if(change>limit){
    vx=oldX+dx*limit/change
    vz=oldZ+dz*limit/change
  }
  stepPlayer(world,p,vx*dt,vz*dt,dt)
  // Cancel the blocked component so a wall cannot store up speed.
  motion.vx=p.x===x?0:vx
  motion.vz=p.z===z?0:vz
}
// Shared deterministic movement is also used for guest-side input prediction.
export function movePlayer(world,p,i,dt){
  p.yaw=i.yaw;p.pitch=i.pitch
  if(p.vault){advanceVault(p,dt);return}
  p.zoom=OPTICS.includes(i.zoom)&&!p.melee?i.zoom:0
  p.crouch=i.crouch;p.aim=i.aim&&!p.zoom&&!p.melee
  const l=Math.max(1,Math.hypot(i.x,i.z))
  p.sprinting=i.sprint&&!p.crouch&&!p.aim&&!p.zoom&&!p.melee&&!i.fire&&i.z>0
  const sprintSpeed=p.sprinting&&weaponFor(p).belt?5.9:6.4
  const speed=p.zoom||p.melee?1.25:(p.crouch?(i.aim?1.35:2.25):p.sprinting?sprintSpeed:i.aim?2.25:3.95)
  const yaw=i.bodycamMove?.yaw??p.yaw,s=Math.sin(yaw),c=Math.cos(yaw)
  const x=p.x,z=p.z
  const vx=(s*i.z+c*i.x)*speed,vz=(-c*i.z+s*i.x)*speed
  if(i.bodycamMove)moveBodycam(world,p,i.bodycamMove,vx/l,vz/l,dt)
  else stepPlayer(world,p,vx*dt/l,vz*dt/l,dt)
  p.moving=Math.hypot(p.x-x,p.z-z)/dt
  updateStance(world,p,i,dt)
}
export function aimRay(world,p,yaw=p.yaw,pitch=p.pitch,range=world.terrain.arid?world.sight:130) {
  const from=eyes(p),a=point(from,yaw,range)
  const ya=from.y,yb=ya+Math.tan(pitch)*range
  const t=Math.min(world.trace(from,a,ya,yb),1)
  return {x:lerp(from.x,a.x,t),z:lerp(from.z,a.z,t),y:lerp(ya,yb,t),range:range*t}
}
export function acquire(sim,p,yaw=p.yaw,pitch=p.pitch,extra=0) {
  const range=sim.world.sight
  const from=eyes(p),to={...point(from,yaw,range),y:from.y+Math.tan(pitch)*range}
  const {hit,head,t}=contact(sim.world,from,to,sim.guards,extra)
  return hit?{hit,head,d:range*t}:null
}
// Identification can use an exposed head (as in assisted contact). A shot
// needs the same lower line of sight that engage() checks before firing.
export const seesGuard=(world,u,g)=>seesTarget(world,u,g,.1)
// A designated marksman can work a distant lane on explicit orders.
// Ordinary contact acquisition still uses the kit's unaided range.
function orderedRange(world,u){
  const gun=weaponFor(u)
  return gun.role==='recon'&&world.terrain.sniperRange||gun.range
}
export const focusShot=(world,u,g,drop)=>g?.hp>0&&dist2(u,g)<orderedRange(world,u)**2&&seesTarget(world,u,g,drop)
export function lookPoint(sim,p,yaw=p.yaw,pitch=p.pitch){
  const found=acquire(sim,p,yaw,pitch,.43)
  if(found)return {...pos(found.hit.x,found.hit.z),id:found.hit.id}
  const range=sim.intel?sim.world.sight:95
  const r=aimRay(sim.world,p,yaw,pitch,range)
  const mark=sanitizePoint(r,sim.world.bound)
  // Keep a bearing for Watch and the map, but distinguish it from an
  // actual destination. Looking into the sky must not send a pair 95 m.
  if(r.range>=range||mark.x!==r.x||mark.z!==r.z)mark.offMap=true
  return mark
}
const offset=(p,rgt,back,h)=>pos(p.x+Math.cos(h)*rgt-Math.sin(h)*back,p.z+Math.sin(h)*rgt+Math.cos(h)*back)
function formationPoint(p,j,f,advance=false) {
  const sign=j%2===0?-1:1,idx=j<2?1:2
  if(f==='column')return offset(p,sign*.44,1.95*(j+1),p.yaw)
  if(f==='line')return offset(p,sign*(idx===1?2.6:5.2),1,p.yaw)
  return offset(p,(idx===1?-1:1)*(j%2===0?2.2:4.1),advance?sign*.92:j%2===0?2.4:4.8,p.yaw)
}

// A full wedge puts the rear soldiers outside a small room. Stagger the
// pairs and shorten each offset until it clears the walls and furniture.
function indoorSlot(world,p,j){
  const side=(j<2?-1:1)*(j%2?.75:1.65),back=j%2?1.8:.2
  for(const scale of [1,.75,.5]){
    const q=offset(p,side*scale,back*scale,p.yaw)
    // Match the navigation goal margin so safe() won't shift a slot out
    // of the room when it just brushes a doorway.
    if(!world.blocked(q.x,q.z,.41)&&world.clear(p,q,.35))return q
  }
  return p
}

export class Mission {
  constructor(map,{world,coop=false,jeeps=true,difficulty,squads,night,selection,battleSeed,humanSuppression,aiSuppression}={}){
    if(map.version===5){
      world=deploymentWorld(map,selection,coop)
      map=world.map
    }
    const plan=map.operation
    if(difficulty===undefined)difficulty=plan?.level??'regular'
    this.night=night===undefined?map.version>=3&&map.environment?.time==='night':night===true
    this.world=world instanceof World&&world.map===map?world:new World(map)
    this.jeeps=this.world.resetJeeps(jeeps)
    attachSites(this)
    this.map=map;this.coop=coop;this.difficulty=Object.hasOwn(LEVELS,difficulty)?difficulty:'regular'
    this.dials=VITALS[this.difficulty]
    this.time=0;this.status='live';this.random=rng((plan?.seed??map.seed)+713,!!plan&&!coop)
    this.players=[];this.squads=[[],[]];this.guards=[];this.units=[]
    this.teams=[[orders(),orders()],[orders(),orders()]]
    this.inputs=[neutral(),neutral()];this.pings=[null,null];this.lastFire=[-100,-100];this.quietAt=[0,0]
    this.contacts=[new Map(),new Map()]
    this.sync=[createSync(),createSync()];this.reports=[]
    this.stats={shots:0,hits:0,neutralized:0,takedowns:0,alarms:0,revives:0,commands:0,
      healedHP:0,roundsShared:0,scanTags:0,blastKills:0}
    this.events=[];this.rounds=[];this.alertUntil=0;this.danger=0;this.noise=0;this.seen=false
    this.extract=at(map,'extract');this.saved=false;this.escort=null;this.progress=0;this.release=null;this.execution=null
    const territorial=map.battlefield?.territory
    this.intel=territorial?null:map.intel?.map(site=>({...site,done:false,search:null}))
    const terrain=map.terrain
    const add=(...args)=>{
      const u=unit(this.units.length,...args)
      if(terrain)u.ground=this.world.height
      this.units.push(u);return u
    }
    for(let side=0;side<(coop?2:1);side++){
      const start=at(map,side===0?'alpha':'bravo')
      const goal=territorial??(plan?.story?this.extract:plan?plan.stages[0].goals.find(g=>!g.optional):
        map.collectIntel?map.intel[0]:at(map,'prisoner'))
      const leader=add('leader',side,-1,start,start.heading??bearing(start,map.battlefield?.points[1]??goal))
      this.inputs[side].yaw=leader.yaw;this.inputs[side].pitch=-.115;leader.pitch=-.115
      this.players.push(leader)
      for(let j=0;j<4;j++){
        let p=j%2===0?offset(leader,j===0?-3.2:3.2,-4.45,leader.yaw):formationPoint(leader,j,'wedge')
        p=plan||hasVillage(map)?operationSlot(this.world,start,p,this.units):this.world.safe(p)||start
        this.squads[side].push(add('ally',side,j,p,leader.yaw))
      }
    }
    // Plan the initial patrols while loading. Otherwise a dense editor map
    // can ask for 20 long paths in the first live simulation tick.
    this.firstPatrols=[]
    if(!territorial)for(const o of map.items.filter(o=>actors.includes(o.k))){
      const g=add('guard',2,-1,o,o.to?bearing(o,o.to):o.r*PI/2)
      if(o.lookout)g.lookout=true
      g.cool=this.random()*.4;g.focus=this.random()*10
      if(g.patrol&&!plan?.posts[this.guards.length].stage)this.firstPatrols[g.id]=this.world.nav.path(g,g.patrol)
      this.guards.push(g)
    }
    this.prisoner=territorial||this.intel||plan?null:add('vip',3,-1,at(map,'prisoner'),PI)
    if(this.prisoner)this.prisoner.crouch=true
    this.friendlies=this.units.filter(u=>u.side<2)
    this.rosters=this.players.map(p=>this.friendlies.filter(u=>u.side===p.side))
    this.combatants=[...this.friendlies,...this.guards]
    setSuppression(this,humanSuppression,aiSuppression)
    this.friendsWithVip=this.prisoner?[...this.friendlies,this.prisoner]:this.friendlies
    issueEquipment(this,plan?operationSquads(plan,squads):squads)
    this.thrown=[]
    for(const u of this.friendlies)u.grenades=fullBelt
    if(plan)startOperation(this)
    // Park before randomized armies deploy so both peers start with
    // the same vehicle slots and reinforcement points stay clear.
    startJeeps(this,jeeps)
    if(map.battlefield){
      startTerritory(this)
      startBattle(this,add,battleSeed??plan?.seed??Math.floor(Math.random()*4294967296))
      if(this.territory)countForces(this)
      startMotor(this)
      this.world.setJeeps(this.jeeps)
      startBarrage(this)
      startDirector(this)
      startIncidents(this)
    }
    issueLoads(this)
    this.clock=0
    for(const a of this.friendlies)if(a.slot===0||a.slot===2)a.crouch=a.startLow=true
  }
  emit(type,data={}){
    const e={type,...data}
    if(type==='blast'||type==='alarm'||type==='battle')battlefieldSites(this,e)
    this.events.push(e)
    if(this.events.length>160)this.events.shift()
  }
  message(text,side=-1){this.emit('msg',{text,side})}
  objective(side=0){return this.operation?operationTarget(this,side):this.territory?this.map.battlefield.territory:this.saved?this.extract:this.intel?objectiveSite(this,side):this.prisoner}
  // Bodies, callsigns and equipment stay put. Only the command slot changes.
  // The roster is in stable ID order so repeated switches visit every survivor.
  switchSoldier(side,id=null){
    const p=this.players[side],roster=this.rosters[side]
    if(!p||p.transport!=null||this.status!=='live')return false
    let next
    if(id==null){
      const start=roster.indexOf(p)
      for(let i=1;i<roster.length;i++){
        const candidate=roster[(start+i)%roster.length]
        if(candidate.hp>0){next=candidate;break}
      }
    }else if(Number.isInteger(id))next=this.units[id]
    if(!next||next.side!==side||next.role!=='ally'||next.hp<=0||next.dead){
      if(!p.dead)this.message('No standing soldier available',side)
      return false
    }
    const slot=next.slot
    if(this.intel)for(const site of this.intel){
      const t=site.search
      if(t&&[t.helper,t.lead].some(id=>id===p.id||id===next.id))interruptSearch(this,site)
    }
    const r=this.release
    if(r&&(r.side===side||r.helper===p.id||r.helper===next.id)){
      this.release=null
      this.message('Release interrupted  /  Regroup at the scout and try again')
    }
    p.coverOrder=next.coverOrder;next.coverOrder=null
    this.squads[side][slot]=p;this.players[side]=next
    p.role='ally';p.slot=slot;next.role='leader';next.slot=-1
    transferPressure(this,p,true);transferPressure(this,next,false)
    for(const u of [p,next]){
      interruptVault(u)
      resetStance(u)
      resetSight(u);lowerRifle(u);u.zoom=0;u.sprinting=false;u.startLow=false;u.burst=0;u.trigger=false
      u.target=null;u.rescue=null;u.attending=null;u.aid=null;u.path=[];u.routeTime=0;u.shelter=null;u.coverAfter=0
      for(const v of this.friendlies)if(v.reviver===u.id)this.stopTreatment(v)
    }
    for(const team of this.teams[side])if(team.mode==='follow')team.deployed=true
    this.inputs[side]={...neutral(),yaw:next.yaw,pitch:next.pitch,crouch:next.crouch}
    // A pair keeps its IDs, but the old leader now fills the vacated slot.
    // Recheck its firing lanes before a same-frame trigger can release them.
    updateSync(this,side)
    this.message('Controlling '+next.name,side)
    return true
  }
  vault(side,yaw){
    const p=this.players[side]
    if(!p||p.transport!=null||p.hp<=0||p.vault||p.melee||p.zoom||this.status!=='live')return false
    const path=this.world.vaultPath(p,yaw??p.yaw)
    if(!path){this.message('Face a low barrier, wall or fence with a clear landing',side);return false}
    resetStance(p)
    p.vault=path;p.aim=false;p.sprinting=false;p.burst=0
    return true
  }
  takedown(side,yaw){
    const p=this.players[side]
    if(!p||this.status!=='live')return false
    const g=takedownTarget(this,p,yaw)
    if(!g){this.message('Approach an unaware guard from behind',side);return false}
    resetStance(p)
    p.melee=KNIFE_TIME;p.cool=KNIFE_TIME;p.aim=false;p.burst=0
    this.stats.takedowns++
    this.damage(p,g,MAX_HP,false,'knife')
    this.message('Silent takedown',side)
    return true
  }
  tag(side,yaw,pitch){
    const p=this.players[side]
    if(!p||p.hp<=0||this.status!=='live'||!p.zoom)return false
    const target=acquire(this,p,yaw,pitch,.12)
    if(!target){this.message('Center a visible guard to tag',side);return false}
    this.ping(side,target.hit,'mark',true)
    return true
  }
  inReach(person,other){
    return person?.hp>0&&person.transport==null&&dist2(person,other)<3.35**2&&this.world.visible(person,other,eye(person),.7)
  }
  canHelp(u){
    return u&&u.side<2&&!u.vault&&!u.melee&&u.rescue==null&&u.attending==null&&this.inReach(u,this.prisoner)
  }
  releaseLabel(){
    const u=this.units[this.release.helper]
    return callSign(u)+' freeing scout · '+Math.min(100,Math.floor(this.release.elapsed*50))+'%'
  }
  nextInteraction(side){
    const p=this.players[side]
    if(!p||p.hp<=0||p.vault||p.zoom||p.melee)return null
    if(p.transport!=null)return jeepInteraction(this,p)
    let other=null
    for(const u of this.friendlies){
      if(canTreat(this.world,p,u)&&(!other||dist2(p,u)<dist2(p,other)))other=u
    }
    if(other)return {action:'revive',u:other,label:'Revive '+other.name}
    const vehicle=jeepInteraction(this,p)
    if(this.operation)return operationInteraction(this,p)??vehicle
    if(this.territory)return vehicle
    if(this.intel)return intelInteraction(this,p)??vehicle
    const v=this.prisoner
    if(v.hp<=0||!this.inReach(p,v)||this.saved&&this.escort===side&&vehicle)return vehicle
    if(!this.saved&&this.map.teamRescue){
      if(this.release)return {action:'busy',label:this.releaseLabel()}
      let helper=null
      for(const u of this.friendlies){
        if(u!==p&&this.canHelp(u)&&(!helper||dist2(u,v)<dist2(helper,v)))helper=u
      }
      if(!helper)return {action:'needHelp',label:'Bring a teammate to the scout'}
      return {action:'vip',u:v,helper,label:'Free scout with '+callSign(helper)+' · 2 s'}
    }
    return {action:'vip',u:v,label:!this.saved?'Free prisoner':this.escort===side?'Ask prisoner to wait':'Lead prisoner'}
  }
  releaseScout(side){
    this.release=null;this.execution=null;this.saved=true;this.escort=side
    this.prisoner.crouch=false;this.prisoner.routeTime=0
    this.message('Prisoner free  /  Reach extraction together')
    this.emit('rescue',{side})
  }
  updateRelease(dt){
    const r=this.release
    if(!r)return
    const helper=this.units[r.helper]
    if(!this.inReach(this.players[r.side],this.prisoner)||!this.canHelp(helper)){
      this.release=null
      this.message('Release interrupted  /  Regroup at the scout and try again')
      return
    }
    r.elapsed+=dt
    if(r.elapsed>=2-1e-8)this.releaseScout(r.side)
  }
  interact(side){
    const action=this.nextInteraction(side)
    if(!action){this.message(this.notebook?'Nothing to interact with':this.territory?'Move closer to a casualty':this.operation?'Move closer to an active search, vehicle marker or casualty':this.intel?'Move closer to a casualty or an intel case':'Move closer to a casualty or the prisoner',side);return}
    if(action.action==='drive')return enterJeep(this,side,action.vehicle)
    if(action.action==='exit')return exitJeep(this,this.jeeps[this.players[side].transport])
    if(action.action==='revive')return
    if(action.action==='operation'){beginTask(this,side,action.goal);return}
    if(action.action==='intel'){beginSearch(this,action.site,this.players[side],action.helper);return}
    if(action.action==='needHelp'){this.message(this.intel||this.operation?action.label:'Move a pair to the scout, then try again',side);return}
    if(action.action==='busy')return
    if(!this.saved){
      if(!action.helper){this.releaseScout(side);return}
      this.release={side,helper:action.helper.id,elapsed:0}
      this.message(callSign(action.helper)+' helping  /  Stay close and cover the scout')
    }else{
      this.escort=this.escort===side?null:side
      this.message(this.escort===null?'Prisoner waiting here':'Prisoner following '+leaders[side])
      this.prisoner.routeTime=0
    }
  }
  stopTreatment(u){
    u.reviver=null;u.revive=0;u.treatedAt=-1
  }
  treat(medic,u,dt){
    if(!canTreat(this.world,medic,u)||u.treatedAt===this.time)return false
    if(u.reviver!==medic.id){u.revive=0;u.reviver=medic.id}
    u.treatedAt=this.time;u.revive+=dt
    medic.aim=false;medic.sprinting=false;cancelReload(medic)
    if(u.revive+1e-8<REVIVE_TIME)return true
    this.stopTreatment(u)
    u.hp=MAX_HP;u.hit=0;u.down=0;u.cool=.55;this.stats.revives++
    this.message(u.name+' back on their feet')
    this.emit('revive',{id:u.id})
    return true
  }
  swapWeapon(side){
    const p=this.players[side]
    if(!p?.hp||p.transport!=null||p.vault||p.melee||p.zoom||p.attending!=null||this.status!=='live'||
      this.friendlies.some(v=>v.reviver===p.id))return false
    return this.drawOther(p)
  }
  drawOther(p){
    resetStance(p)
    const {ammo,reserve}=p
    p.ammo=p.stowed;p.reserve=p.spare
    p.stowed=ammo;p.spare=reserve;p.drawn=!p.drawn
    resetSight(p);lowerRifle(p);cancelReload(p);p.flash=0;p.trigger=false
    p.cool=Math.max(p.cool,p.drawn?.22:.33)
    this.emit('swap',{id:p.id})
    return true
  }
  reload(side){this.reloadRifle(this.players[side])}
  useTool(side,yaw,pitch){return useTool(this,side,yaw,pitch)}
  reloadRifle(p){beginReload(this,p)}
  ping(side,p,kind='mark',tagged=false){
    const loc=sanitizePoint(p,this.world.bound),leader=this.players[side]
    if(!loc||!leader||leader.hp<=0)return
    let g=this.units[p.id]
    const valid=g&&g.role==='guard'&&g.hp>0&&dist2(g,p)<9&&(tagged||seesGuard(this.world,leader,g))
    if(valid){
      if(kind==='mark')markGuard(this,side,g)
      if(tagged)g.tagged=TAG_TIME
      g.known=Math.max(g.known,tagged?TAG_TIME:14)
    }
    this.pings[side]={...loc,kind,life:12,id:valid?g.id:null}
    this.emit('ping',{side,enemy:!!valid});this.message(leaders[side]+(kind==='danger'?' marked danger':kind==='rally'?' set a rally point':valid?' marked a guard':' marked a position'))
  }
  // Pairs keep independent fire rules, routes and watch sectors.
  order(...args){return issue(this,...args)}
  soundAt(p,r){
    for(const g of this.guards){
      if(g.hp<=0||dist2(g,p)>r*r||g.phase==='engage')continue
      if(g.phase!=='search'||dist2(p,g.last||p)>16){
        g.last=pos(p.x,p.z);g.routeTime=0;g.phase='search'
      }
      g.look=Math.max(g.look,5);g.alert=Math.max(g.alert,.32)
    }
  }
  loseCasualty(u){
    u.down=BLEED_OUT;u.dead=true;this.stopTreatment(u)
    for(const a of this.friendlies){
      if(a.rescue===u.id)a.rescue=null
      if(a.attending===u.id){a.attending=null;a.routeTime=0;a.path=[]}
    }
    this.message(u.name+' died')
  }
  damage(from,u,amount,head=false,cause='shot'){
    if(this.status!=='live')return
    if(u.hp<=0){
      if(cause==='shot'&&amount>0&&downed(u))this.loseCasualty(u)
      return
    }
    if(cause==='shot')incomingFire(this,from,u)
    if(from.side===2){
      recordIncoming(this,from,u)
      if(u.side<2){
        this.quietAt[u.side]=this.time+AFTER_CONTACT
        this.lastFire[u.side]=this.time
        from.firedUntil=this.time+5
      }
    }
    u.hp=Math.max(0,u.hp-amount);u.hit=.55;u.hurtAngle=bearing(u,from)
    if(u.side===2&&!u.battle&&u.hp>0&&!from.battle)this.alarm(u,from)
    if(u.role!=='leader'){
      u.threat=pos(from.x,from.z);u.injuryTime=1.6;u.stress=Math.max(u.stress,u.injuryTime)
    }
    this.emit('damage',{id:u.id,by:from.id,down:u.hp===0,head,cause,angle:u.hurtAngle})
    if(u.hp===0){
      if(u.transport!=null)exitJeep(this,this.jeeps[u.transport],true)
      interruptVault(u)
      resetStance(u)
      cancelReload(u)
      u.moving=0;u.path=[];u.target=null;u.sprinting=false;u.flash=0;u.burst=0;u.trigger=false
      clearPressure(u);resetSight(u);lowerRifle(u);u.melee=0;u.zoom=0;u.rescue=null;u.attending=null;u.aid=null;u.down=0
      u.shelter=null;u.threat=null;u.clearing=null
      u.dead=u.side>=2
      if(u.battle){
        const f=faction(u)
        u.returnAt=this.time+6
        this.battlefield.stats.losses[f]++
        signal(this,'infantry.loss',{unit:u.id,f,x:u.x,z:u.z})
        if(f&&from.side<2){
          this.stats.neutralized++
          if(this.territory)this.territory.report.kills[from.side]++
        }
        return
      }
      if(u.role==='vip'){
        this.status='lost';this.execution=null;this.release=null;this.progress=0
        this.message('Prisoner killed')
        return
      }
      if(u.side===2){this.stats.neutralized++;return}
      for(const patient of this.friendlies)if(patient.reviver===u.id)this.stopTreatment(patient)
      this.message(u.name+' down  /  '+BLEED_OUT+' s to revive')
    }
  }
  shoot(side){
    const p=this.players[side],first=!p?.burst
    if(p?.transport!=null)return
    const angles=first&&p&&this.sync[side].targets.length?sightAngles(p):null
    const w=discharge(this,p)
    if(!w)return
    p.firedUntil=this.time+.3
    // The trailing rounds of an existing burst cannot authorize a new
    // numbered volley or an On my shot order issued after the trigger.
    if(first){
      for(const o of this.teams[side])if(o.roe==='sync'&&o.preSync==null&&
        (o.mode!=='recon'||o.reconRule==='sync')){
        o.roe='free'
        if(o.mode==='recon')o.reconRule='free'
      }
      releaseSync(this,side,angles)
    }
    this.quietAt[side]=this.time+AFTER_CONTACT
    this.soundAt(p,w.noise)
    if(p.ammo===0&&p.reserve>0)this.reload(side)
  }
  alarm(g,u){
    if(g.hp<=0)return
    if(this.alertUntil<=this.time){this.stats.alarms++;this.emit('alarm',{x:g.x,z:g.z})}
    this.seen=true
    this.alertUntil=this.time+9
    const fresh=g.phase!=='engage'
    if(fresh)g.cool=Math.max(g.cool,.58/this.dials[1])
    g.phase='engage';g.target=u.id;g.alert=1;g.look=5.8;g.last=pos(u.x,u.z)
    // A callout reports a last sighting. Nearby patrols investigate. Sentries
    // cover their assigned posts instead of chasing a live position through walls.
    if(!fresh)return
    for(const h of this.guards){
      if(h!==g&&h.hp>0&&h.phase!=='engage'&&dist2(h,g)<22*22){
        if(h.phase!=='search')h.routeTime=0
        h.phase='search';h.last=g.last;h.alert=Math.max(h.alert,.5);h.look=7.5
      }
    }
  }
  fireAI(u,v,pointTarget=null,syncAim=null,covering=false){
    // Recheck range on every round, including a burst already in progress.
    const guard=u.side===2&&!(u.battle&&this.territory),w=weaponFor(u)
    if(!guard&&u.cool>0||u.reload>0||u.melee>0||u.hp<=0||u.vault||u.zoom)return false
    if(!u.ammo){
      if(!guard&&!u.reserve&&(u.stowed||u.spare))this.drawOther(u)
      else this.reloadRifle(u)
      return false
    }
    if(!syncAim&&!directed(u.role==='ally'&&this.teams[u.side][groupOf(u)])&&!inRange(this,u,v||pointTarget))return false
    const mark=pointTarget||(v.lean?eyes(v):v)
    const targetHeight=v?up(v)-(syncAim==='head'?0:aimDrop(v)):this.world.height(mark.x,mark.z)+1.1
    if(!guard&&!clearShot(this,u,mark,targetHeight))return false
    const d=dist(u,mark)
    const error=v?aimError(this,u,w,d,syncAim,braced(w,u)*loads[loadFor(u)].spread):
      {yaw:(this.random()*2-1)*Math.atan2(1.8,d),pitch:(this.random()*2-1)*Math.atan2(1.33,d)}
    const automatic=covering&&w.automatic&&!syncAim
    const yaw=bearing(u,mark)+error.yaw+(automatic&&u.burst?u.drift||0:0)
    const pitch=aimPitch(w,d,targetHeight-up(u))+error.pitch+
      (automatic&&u.burst?(u.rise||0)+(u.climb||0):0)
    u.cool=guard?Math.max(w.cool,(.45+this.random()*.48)*w.aiCool/(.49*this.dials[1])):Math.max(w.cool,w.aiCool*(1+this.random()*6/7))
    if(u.battle)u.cool=(w.belt?.22:.46)+this.random()*.34
    // A support gunner spends the same average firing time on short bursts
    // and pauses. Every round must still pass the per-tick visibility check.
    // Wounded patrol gunners switch to singles. On the active front the
    // support slot still lays down bursts for its advancing partner pair.
    const specialist=guard||u.battle&&this.territory
    const support=specialist&&u.kit==='support'&&(u.battle||u.hp>=MAX_HP/2)
    if(specialist&&u.kit==='engineer'&&d<14)u.cool*=.78
    // A coordinated volley is a single shot. Otherwise a burst rifle
    // continues only while its target and firing lane stay clear.
    if(automatic){
      // A support gun earns its advantage through volume, not a larger
      // distance threshold. Recheck the firing lane before every round.
      if(!u.burst){
        resetSight(u)
        u.burst=Math.min(w.role==='support'?5:3,u.ammo)
      }
      if(--u.burst){
        startCycle(u,w)
        recoil(u,w,u.ammo-1)
      }else resetSight(u)
    }else if((w.mode==='burst'||support)&&!syncAim){
      u.burst=(u.burst||Math.min(BURST_ROUNDS,u.ammo))-1
      if(u.burst)u.cool=w.cool
      else if(support)u.cool=BURST_ROUNDS*u.cool-(BURST_ROUNDS-1)*w.cool
    }else u.burst=0
    u.flash=.085;u.ammo--
    launch(this,u,yaw,pitch)
    if(v)incomingFire(this,u,v)
    if(u.battle){
      this.battlefield.stats.shots[faction(u)]++
      u.firedUntil=this.time+5
      if(v?.side<2){
        recordIncoming(this,u,v)
        this.lastFire[v.side]=this.time
        this.quietAt[v.side]=this.time+AFTER_CONTACT
      }
      return true
    }
    if(!guard)this.quietAt[u.side]=this.time+AFTER_CONTACT
    else if(v){
      recordIncoming(this,u,v)
      if(v.side<2)this.quietAt[v.side]=this.time+AFTER_CONTACT
    }
    if(guard){
      if(v?.side<2)this.lastFire[v.side]=this.time
      u.firedUntil=this.time+5
    }
    this.soundAt(u,guard?w.noise:w.noise-1)
    return true
  }
  steer(u,p,speed,dt,tolerance=.35,facePath=true){
    const d=dist(u,p)
    if(d<tolerance&&(d<.65||this.world.clear(u,p,.18))){u.path.length=0;return true}
    if(u.routeTime<=0||!u.path.length){
      if(u.routeTime>0&&!u.path.length&&u.failed)return false
      // A sound or alarm may have changed the target before the first step.
      // Draw the seeded replan interval here, in the original simulation order.
      const prepared=this.firstPatrols?.[u.id]
      u.path=prepared&&p===u.patrol&&u.x===u.home.x&&u.z===u.home.z?prepared:this.world.nav.path(u,p)
      u.failed=!u.path.length
      // City sections keep long street routes until orders change. A
      // collision still invalidates the route immediately below.
      u.routeTime=u.battle&&this.territory?(u.failed?1.5:3+this.random()*2):.5+this.random()*.38
      if(u.failed)return false
    }
    let next=u.path[0]
    while(next&&dist2(next,u)<.22**2){u.path.shift();next=u.path[0]}
    if(!next)return d<tolerance+.3
    const yaw=bearing(u,next)
    if(facePath)turn(u,yaw,dt)
    const step=Math.min(dist(u,next),speed*dt),x=u.x,z=u.z
    this.world.move(u,Math.sin(yaw)*step,-Math.cos(yaw)*step)
    const yielding=u.side!==2&&avoidCrossfire(this,u,x,z)
    u.moving=Math.hypot(u.x-x,u.z-z)/dt
    if(!yielding&&u.moving<.035)u.routeTime=0
    return false
  }
  // Sight is directional and slower to acquire on a crouched or concealed squad.
  perceive(g,dt){
    let who=null,best=-1
    const known=g.phase==='engage'||g.phase==='search'
    for(const u of this.friendlies){
      if(u.hp<=0)continue
      const d2=dist2(g,u)
      // An SVD patrol can pick out a standing silhouette at a distance.
      // Keep stealth routes open to a crouched squad before the alarm.
      const recon=g.kit==='recon'&&(known||!u.crouch)
      if(!inRange(this,g,u,d2))continue
      const reply=this.difficulty==='veteran'&&answering(this,g,u)
      if(!reply&&d2>(g.lookout?112:recon?82:52)**2)continue
      const d=Math.sqrt(d2)
      const radius=(u.crouch?20:32)*(g.lookout?2.25:recon?1.55:1)*(known?1.24:1)*(u.sprinting?1.25:1)*this.dials[0]*(u.hidden?(u.crouch?.4:.68):1)
      if(reply?d>weaponFor(g).range:d>radius||(d>3.4||u.crouch&&!known)&&Math.abs(diff(bearing(g,u),g.yaw))>(known?1.42:.91))continue
      if(!seesTarget(this.world,g,u,.15))continue
      const rating=reply?2:(1.45-d/radius)*(u.crouch?.67:1)*(u.sprinting?1.5:1)*(u.hidden?.52:1)+(g.target===u.id?.23:0)
      if(rating>best){best=rating;who=u}
    }
    g.sighted=!!who
    if(who){
      g.alert=clamp(g.alert+dt*best*this.dials[0]*(g.injuryTime>0||g.blastTime>0?.55:1-.45*g.suppression),0,1)
      g.noticed=.23
      if(g.alert>=1||dist2(g,who)<2.8**2||g.phase==='engage')this.alarm(g,who)
      else if(g.alert>.4)g.interest=bearing(g,who)
    }else{
      g.alert=clamp(g.alert-dt*(g.look>0?.095:.31),0,1)
      g.interest=null
      if(g.phase==='engage'){g.phase='search';g.target=null;g.routeTime=0}
    }
  }
  // Turning, settling onto a target, and the interval between shots are
  // independent. Changing targets or breaking sight costs a fresh aim.
  engage(u,v,dt,prepared=false,mark=null,order=null){
    const target=v?.lean?eyes(v):v||mark
    if(!target||!directed(order)&&!inRange(this,u,v||mark)||v&&(!v.hp||!seesTarget(this.world,u,v))){
      lowerRifle(u)
      return false
    }
    const dir=bearing(u,target)
    turn(u,dir,dt,u.side===2||u.battle&&this.territory?undefined:PI*1.35)
    if(Math.abs(diff(dir,u.yaw))>.085){
      lowerRifle(u)
      return true
    }
    const id=v?.id??-1
    if(u.aimTarget!==id){
      u.aimTarget=id;u.aim=true;u.burst=0
      u.settle=u.battle?.33+this.random()*.27:u.side===2?(.55+this.random()*.35)/this.dials[1]:
        (prepared||v?.firedUntil>this.time) ? .14+this.random()*.09 : .24+this.random()*.13
      if(u.side===2||u.battle&&this.territory){
        if(u.kit==='recon')u.settle*=1.32
        if(u.kit==='engineer'&&dist2(u,target)<14**2)u.settle*=.72
      }
    }
    const steady=u.injuryTime>0||u.blastTime>0?(u.side===2&&!this.territory?.63:.84):1
    u.settle=Math.max(0,u.settle-dt*Math.min(steady,1-.42*u.suppression))
    if(!u.settle&&!u.cool&&!supportFire(this,u,order,v)){
      // Crews covering a vehicle leave a firing window for the launcher.
      const covering=order?.mode==='suppress'&&!vehicleAt(this,order.mark,true)
      if(!this.fireAI(u,v,mark,null,covering))u.burst=0
    }
    return true
  }
  // Reserve a protected position only briefly. Reconsider when the angle
  // changes, or when a long detour would pull a follower away from the lead.
  findShelter(u,range){
    if(!u.threat||this.time<u.coverAfter)return
    const spot=coverSpot(this,u,u.threat,range)
    u.coverAfter=this.time+1.6
    if(spot){
      u.shelter={spot,danger:u.threat,phase:'move',until:this.time+(u.side===2?4:2.2)}
      u.routeTime=0
    }
  }
  shelter(u,dt,assault=false){
    const guard=u.side===2
    if(!u.shelter&&u.stress>0)this.findShelter(u,guard?12:4)
    const s=u.shelter
    if(!s)return false
    const leave=()=>{
      u.shelter=null;u.routeTime=0;u.coverAfter=this.time+1.8
      return false
    }
    if(!guard&&!assault&&dist2(s.spot,this.players[u.side])>10**2)return leave()
    if(s.phase==='peek'){
      if(this.time<s.until){
        u.crouch=false
        if(!this.steer(u,s.peek,2.9,dt,.19,false)){
          lowerRifle(u);turn(u,bearing(u,s.danger),dt)
          return true
        }
        return false
      }
      if(!u.stress)return leave()
      s.phase='move';s.until=this.time+1.8;u.routeTime=0
    }
    lowerRifle(u)
    if(s.phase==='move'){
      if(this.time>s.until)return leave()
      if(!this.steer(u,s.spot,4.35,dt,.21))return true
      s.phase='duck';s.until=this.time+.65+this.random()*.45;u.routeTime=0
    }
    u.crouch=true
    turn(u,bearing(u,s.danger),dt)
    if(this.time<s.until)return true
    if(u.stress>.65&&this.time<s.until+1.9)return true
    if(!guard){
      const o=this.teams[u.side][groupOf(u)]
      if(u.hp<=25||o.roe==='hold'||o.roe==='sync'){
        if(u.stress>0)return true
        return leave()
      }
    }
    s.peek=peekSpot(this.world,u,s.danger)
    if(!s.peek)return leave()
    s.phase='peek';s.until=this.time+2.5
    return true
  }
  guardAI(g,dt){
    g.crouch=false
    if(this.execution?.id===g.id&&this.execution.remaining<1&&!g.stress){
      turn(g,bearing(g,this.prisoner),dt);lowerRifle(g)
      return
    }
    if((this.mines.length||g.clearing)&&clearMine(this,g,dt))return
    if(this.shelter(g,dt))return
    const target=this.units[g.target]
    if(g.phase==='engage'&&g.sighted&&target?.hp>0&&g.noticed>0){
      if(this.engage(g,target,dt))return
      g.phase='search';g.target=null;g.routeTime=0
    }
    lowerRifle(g)
    if(g.sighted&&g.interest!=null){
      turn(g,g.interest,dt)
      return
    }
    if(g.look>0&&g.last){
      g.phase='search'
      const engineer=g.kit==='engineer'
      if(g.patrol||dist2(g.last,g.home)<(engineer?15:9)**2){
        const there=this.steer(g,g.last,g.stress>0?1.1:engineer?3.4:2.65,dt,2)
        if(there)g.yaw+=dt*1.2
      }else turn(g,bearing(g,g.last)+Math.sin(this.time*1.8+g.focus)*.38,dt)
      return
    }
    g.phase='idle';g.target=null
    const p=g.patrol&&g.patrolOut?g.patrol:g.home
    const scan=Math.sin(this.time*.91+g.focus)*.7+Math.sin(this.time*1.7+g.focus*.37)*.3
    if(g.wait>0){
      turn(g,g.pauseHeading+scan*.95,dt,1.2)
      return
    }
    if(this.steer(g,p,1.34,dt,.52,false)){
      if(g.patrol){
        g.patrolOut=!g.patrolOut;g.wait=2.6+this.random()*2;g.routeTime=0;g.pauseHeading=g.yaw
      }else turn(g,g.heading+scan*.69,dt,.86)
    }else if(g.path.length)turn(g,bearing(g,g.path[0])+scan*.4,dt)
  }
  squadTarget(a,o){
    if(o.preSync!=null)return null
    if(o.mode==='recon'&&(!o.reconRule||o.reconRule==='return'))return reconTarget(this,a)
    if(o.mode==='focus'){
      const g=this.units[o.target]
      return focusShot(this.world,a,g)?g:null
    }
    if(o.mode!=='suppress'&&(o.roe==='hold'||o.roe==='sync'))return null
    let best=Infinity,which=null
    const aggressive=directed(o),direct=aggressive||o.mode==='watch'
    const reach=direct?orderedRange(this.world,a):weaponFor(a).range
    for(const g of this.guards){
      if(g.hp<=0)continue
      let d=dist2(a,g)
      const firing=g.firedUntil>this.time,active=firing||g.phase==='engage'
      if(d>reach**2||o.mode==='watch'&&Math.abs(diff(bearing(a,g),bearing(a,o.mark)))>1.02||o.mode==='suppress'&&dist2(g,o.mark)>9**2)continue
      if(!aggressive&&!inRange(this,a,g,d))continue
      if(!aggressive&&o.roe==='return'&&!answering(this,a,g))continue
      if(!direct&&d>10**2&&!active&&g.known<=0&&Math.abs(diff(bearing(a,g),a.yaw))>1.88)continue
      // Respond to incoming rounds from any bearing. Prefer an established
      // sight picture over continually switching between similar threats.
      if(active)d*=firing?.18:.4
      if(g.known>5)d*=.55
      if(a.target===g.id)d*=.7
      if(d>=best||!this.world.visible(a,g,eye(a),eye(g)-.32)||!clearShot(this,a,g,up(g)-.32))continue
      best=d;which=g
    }
    return which
  }
  squadAI(side,dt,think){
    const p=this.players[side],squad=this.squads[side]
    const indoors=this.world.roomAt(p.x,p.z)
    // Finish orders and update stance before checking sight lines. Both
    // pairs report contacts before any soldier breaks formation for aid.
    for(let k=0;k<2;k++){
      const o=this.teams[side][k]
      if(o.mode==='recon')updateRecon(this,side,k,dt)
      const expired=o.mode==='suppress'&&this.time>=o.until
      if(expired){o.mode='hold';o.mark=null}
      if(o.mode==='focus'&&!this.units[o.target]?.hp){o.mode='hold';o.mark=null;this.message('Target down  /  Holding fire',side)}
      for(let j=k*2;j<k*2+2;j++){
        const a=squad[j]
        if(a.hp<=0||a.transport!=null)continue
        if(a.startLow&&dist2(a,a.home)>.35)a.startLow=false
        a.crouch=!!(o.sneak||!o.assault&&(p.crouch||a.startLow||a.stress>0&&!a.shelter))
        if(think||expired)a.target=this.squadTarget(a,o)?.id??null
      }
    }
    const clear=this.time>=this.quietAt[side]&&!squad.some(a=>a.hp>0&&
      (a.stress||a.shelter||this.units[a.target]?.hp>0))&&
      !this.guards.some(g=>g.hp>0&&g.phase==='engage'&&this.units[g.target]?.side===side)
    const rescues=autoRescues(this,side,clear)
    for(let k=0;k<2;k++){
      const o=this.teams[side][k]
      let arrived=true,live=0
      for(let j=k*2;j<=k*2+1;j++){
        const a=squad[j]
        if(a.hp<=0||a.transport!=null)continue
        const task=this.release?.helper===a.id?this.prisoner:searchFor(this,a)
        if(task){
          a.crouch=true;a.shelter=null;a.target=null;lowerRifle(a)
          turn(a,bearing(a,task),dt)
          arrived=false
          continue
        }
        if(a.rescue!=null&&!downed(this.units[a.rescue]))a.rescue=null
        let patient=this.units[a.rescue]||rescues?.[j]
        if(patient&&patient.treatedAt!==this.time){
          const exposed=a.stress>0&&a.threat&&this.world.visible(a.threat,a,1.62,1.05)
            ||this.guards.some(g=>g.hp>0&&g.stress<=0&&g.firedUntil>this.time+3.5&&
              dist2(g,patient)<28**2&&this.world.visible(g,patient,eye(g),1.05))
          if(exposed)patient=null
        }else patient=null
        // Paths to a patient and paths to an order are never interchangeable.
        const attending=patient?.id??null
        if(a.attending!==attending){
          a.attending=attending;a.routeTime=0;a.path=[];a.shelter=null;a.aid=null
        }
        if(patient){
          a.target=null;lowerRifle(a)
          if(canTreat(this.world,a,patient)){
            a.crouch=true;a.yaw=bearing(a,patient)
            this.treat(a,patient,dt)
          }else this.steer(a,patient,4.5,dt,1.25)
          arrived=false
          continue
        }
        live++
        // Assigned rifles wait without calling fireAI, which normally reloads
        // an empty magazine. Let them prepare while the leader aims.
        // Never substitute a different weapon in a numbered volley.
        if(o.preSync!=null&&!a.ammo)this.reloadRifle(a)
        // A directed move takes priority. Hold and Watch can duck in place.
        if((o.mode==='follow'||a.shelter)&&this.shelter(a,dt,o.mode==='hold'))continue
        const assigned=a.target==null?assignedGuard(this,a):null
        const vehicle=vehicleTarget(this,a,o)
        if(vehicle||o.preSync!=null)a.target=null
        if(think||a.aid!=null){
          const aid=clear?aidTeam(this,a,o):null
          const id=aid?.id??null
          if(a.aid!==id){a.aid=id;a.routeTime=0;a.path=[]}
          if(aid){
            lowerRifle(a)
            this.steer(a,aid,4.35,dt,1.25)
            continue
          }
          // Stagger routine reloads so the other rifle can cover the pair.
          if(clear&&!a.cool&&!a.reload&&!squad[j^1].reload&&o.preSync==null&&o.roe!=='sync'&&
            (o.mode==='follow'||o.mode==='hold'||o.mode==='watch')&&a.ammo<=weaponFor(a).mag/3)this.reloadRifle(a)
        }
        const target=this.units[a.target],combat=!!assigned||target?.hp>0
        const watch=o.mode==='watch'||o.mode==='suppress'||o.mode==='focus'
        const speed=a.crouch?2.65:4.35
        if(o.mode==='follow'&&!a.shelter){
          let dest
          if(p.transport!=null)dest=boardingPoint(this.world,this.jeeps[p.transport],a)??p
          else if(indoors)dest=indoorSlot(this.world,p,j)
          else{
            const q=!o.deployed&&o.formation==='wedge'&&o.spacing===1&&dist2(p,p.home)<.75?a.home:formationPoint(p,j,o.formation)
            if(q!==a.home)o.deployed=true
            dest=this.world.safe(pos(lerp(p.x,q.x,o.spacing),lerp(p.z,q.z,o.spacing)))||p
          }
          this.steer(a,dest,dist(a,p)>8&&!a.crouch?6.85:speed,dt,indoors?.24:.68,!combat)
          if(!combat&&a.moving<.1)turn(a,p.yaw+(j<2?-1:1)*(j%2===0?.31:1.02),dt)
        }else if(o.mode==='move'&&!o.paused){
          const goal=o.points[0]
          if(goal){
            // Keep formation offsets on the same side of cover as the pin.
            let dest=a.coverOrder
            if(!dest){
              const q=pos(goal.x+(j%2===0?-1.18:1.18)*o.spacing,goal.z+(k===0?-.88:.88)*o.spacing)
              const open=this.world.safe(q)
              dest=open&&this.world.clear(goal,open,.35)?open:goal
            }
            if(!this.steer(a,dest,speed,dt,o.cover?.1:.55,!combat))arrived=false
          }
        }
        if(assigned){
          const dir=bearing(a,assigned)
          turn(a,dir,dt)
          a.aim=Math.abs(diff(dir,a.yaw))<.085;a.aimTarget=assigned.id
        }else if(combat)this.engage(a,target,dt,watch,null,o)
        else if(o.mode==='suppress')this.engage(a,null,dt,true,vehicle||o.mark,o)
        else{
          lowerRifle(a)
          if(o.mode==='recon')turn(a,reconHeading(this,a),dt)
          else if(watch&&o.mark)turn(a,bearing(a,o.mark),dt)
          else if(a.shelter)turn(a,bearing(a,a.shelter.danger),dt)
        }
      }
      if(live&&arrived&&o.mode==='move'&&!o.paused){
        const stop=o.points.shift();o.completed++
        if(stop?.recon){
          beginRecon(this,side,k)
          if(this.intel&&!o.points.length)reconArrival(this,side,k,stop)
        }
        else if(!o.points.length){
          if(o.assault)for(const a of squad)if(groupOf(a)===k&&a.hp>0){
            const enemy=this.units[a.target]
            if(enemy?.hp>0)a.threat=pos(enemy.x,enemy.z)
            if(enemy?.hp>0||a.stress)this.findShelter(a,5)
          }
          o.mode='hold';o.assault=false
          this.emit('arrive',{side,group:k+1});this.message('Pair '+(k+1)+' in position',side)
        }
        for(const a of squad)if(groupOf(a)===k)a.routeTime=0
      }
    }
  }
  prisonerRisk(dt){
    const v=this.prisoner,escort=this.players[this.escort]
    const abandoned=this.saved&&(!escort||escort.hp<=0||dist2(escort,v)>12**2)
    const contact=this.alertUntil>this.time
    const eligible=g=>g?.hp>0&&(g.ammo||g.reserve)&&dist2(g,v)<(this.saved?23:16)**2&&
      ((contact&&g.phase!=='idle')||(abandoned&&Math.abs(diff(bearing(g,v),g.yaw))<.91))&&
      this.world.visible(g,v,eye(g),eye(v)-.15)
    let guard=this.units[this.execution?.id]
    if(!eligible(guard)){
      this.execution=null
      if(!contact&&!abandoned)return
      guard=this.guards.find(eligible)
      if(!guard)return
      this.execution={id:guard.id,remaining:this.saved?6:12}
      this.message(this.saved?'Prisoner exposed  /  Get to cover':'Prisoner in danger  /  Stop the guard')
    }
    // Suppression buys time. Breaking sight, rescuing the captive or
    // neutralizing this particular guard stops their countdown.
    this.execution.pinned=guard.stress>0
    if(this.execution.pinned)return
    if(!guard.ammo){
      if(!guard.reload){guard.reload=weaponFor(guard).reload;this.emit('reload',{id:guard.id})}
      return
    }
    this.execution.remaining-=dt
    if(this.execution.remaining>1e-8)return
    guard.yaw=bearing(guard,v);guard.flash=.085;guard.ammo--
    // Use a real round. A soldier can intercept it, and cover can stop it.
    guard.cool=.75
    launch(this,guard,guard.yaw,aimPitch(weaponFor(guard),dist(guard,v),up(v)-up(guard)),true)
    this.execution=null
  }
  step(dt){
    if(this.status!=='live')return
    this.time+=dt;this.clock+=dt;this.noise=Math.max(0,this.noise-dt*2.3)
    if(this.environmentFx.sites.length){
      this.world.smokeWind=this.wind
      advanceSites(this.environmentFx,dt,this)
    }
    const think=this.clock>=.12,interval=this.clock
    if(think)this.clock=0
    for(const u of this.units){
      u.previous??=pos(u.x,u.z)
      u.previous.x=u.x;u.previous.z=u.z;u.previous.lift=u.lift
      if(u.side<2){u.previous.leanX=u.leanX;u.previous.leanZ=u.leanZ}
      u.moving=0
      // Direct fields avoid dynamic property lookups across every unit at 30 Hz.
      if(u.cool>0||u.carry)tickCooldown(u,dt)
      if(u.role!=='leader'&&u.follow)advanceSight(u,{fire:!!u.burst},dt)
      if(u.toolCool>0)u.toolCool=countdown(u.toolCool,dt)
      if(u.hit>0)u.hit=Math.max(0,u.hit-dt)
      if(u.flash>0)u.flash=Math.max(0,u.flash-dt)
      if(u.wait>0)u.wait=Math.max(0,u.wait-dt)
      if(u.look>0)u.look=Math.max(0,u.look-dt)
      if(u.noticed>0)u.noticed=Math.max(0,u.noticed-dt)
      if(u.stress>0)u.stress=Math.max(0,u.stress-dt)
      if(u.injuryTime>0)u.injuryTime=Math.max(0,u.injuryTime-dt)
      if(u.blastTime>0)u.blastTime=Math.max(0,u.blastTime-dt)
      if(u.suppression||u.pinTime)recoverPressure(this,u,dt)
      if(u.known>0)u.known=Math.max(0,u.known-dt)
      if(u.tagged>0)u.tagged=Math.max(0,u.tagged-dt)
      if(u.routeTime>0)u.routeTime=Math.max(0,u.routeTime-dt)
      if(u.melee>0)u.melee=Math.max(0,u.melee-dt)
      if(u.reload>0)advanceReload(this,u,dt)
      if(downed(u)){
        u.down+=dt
        if(u.down+1e-8>=BLEED_OUT)this.loseCasualty(u)
      }
    }
    for(const p of this.players)if(p.dead&&this.squads[p.side].some(a=>a.hp>0))this.switchSoldier(p.side)
    for(const p of this.players){
      const i=this.inputs[p.side]
      if(i.bodycamMove&&(p.hp<=0||p.transport!=null||p.vault))i.bodycamMove.vx=i.bodycamMove.vz=0
      if(p.hp<=0)continue
      if(p.transport!=null){
        const jeep=this.jeeps[p.transport]
        driveJeep(this,jeep,i,dt)
        if(think&&jeep.speed)this.soundAt(jeep,22+Math.abs(jeep.speed))
        continue
      }
      // The host reconstructs the guest's turret angles from bounded
      // indices. Never accept a launch vector from the peer.
      if(p.side===1&&i.zero&&!p.drawn&&p.primary.power>1&&
        (p.dial?.zero!==i.zero||p.dial.clicks!==i.clicks))
        p.dial=dialFor(p.primary,i.zero,i.clicks)
      movePlayer(this.world,p,i,dt)
      advanceSight(p,i,dt)
      if(shouldFire(p,i))this.shoot(p.side)
      else if(!i.fire&&i.revive!=null&&!p.sprinting)this.treat(p,this.units[i.revive],dt)
      p.trigger=i.fire
      if(think&&p.sprinting&&p.moving>0)this.soundAt(p,11)
    }
    for(const p of this.players)this.squadAI(p.side,dt,think)
    for(const u of this.friendlies)if(u.reviver!=null&&u.treatedAt!==this.time)this.stopTreatment(u)
    if(think)for(const u of this.friendlies)u.hidden=u.transport==null&&this.world.brush(u)
    this.danger=0
    for(const g of this.guards){
      if(g.hp<=0||g.battle)continue
      if(think)this.perceive(g,interval)
      this.guardAI(g,dt)
      this.danger=Math.max(this.danger,g.alert)
    }
    if(this.battlefield){
      advanceDirector(this)
      advanceBattle(this,dt)
      advanceMotor(this,dt)
      advanceBarrage(this)
      advanceIncidents(this,dt)
    }
    advanceRounds(this,dt)
    if(this.status!=='live')return
    advanceEquipment(this,dt)
    if(this.thrown.length)advanceGrenades(this,dt)
    this.updateRelease(dt)
    for(const p of this.players){
      if(think)scanContacts(this,p.side)
      updateSync(this,p.side)
    }
    if(this.reports.length)expireReports(this)
    this.firstPatrols=null
    this.pings.forEach((p,i)=>{if(p&&(p.life-=dt)<=0)this.pings[i]=null})
    if(this.territory){advanceTerritory(this,dt);if(!this.operation)return}
    if(this.operation){advanceOperation(this,dt,EXFIL);return}
    if(this.intel)updateIntel(this,dt,EXFIL)
    else this.prisonerRisk(dt)
    if(this.status!=='live')return
    if(this.saved&&this.prisoner){
      const v=this.prisoner
      let lead=this.players[this.escort]
      if(lead&&lead.hp<=0){
        lead=this.players.find(p=>p.hp>0&&dist2(v,p)<100)
        if(lead){this.escort=lead.side;v.routeTime=0}
      }
      if(lead){
        v.crouch=lead.crouch
        this.steer(v,lead,v.crouch?2.58:5.35,dt,1.9)
      }else v.crouch=true
      const inZone=dist(v,this.extract)<EXFIL&&this.players.some(p=>p.hp>0&&dist(p,this.extract)<EXFIL)
      this.progress=inZone?this.progress+dt:0
      if(this.progress>=1.5)this.status='won'
    }
    if(this.friendlies.every(u=>u.hp<=0))this.status='lost'
  }
}
