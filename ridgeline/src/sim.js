import {canRecover,recoverPrimary,wound,advanceBlood,dressWound,stabilize} from './injury.js'
import {fireDefaults,mobility,handlingCost} from './firefight.js'
import {targetConfidence,assessExposure,sighting} from './exposure.js'
import {formationPoint,offset,startHeading,startSlot} from './approach.js'
import {listen,observe,reassess,defensive,fireMark,boundGoal} from './response.js'
import {heardShot,recordLoss,recentLoss} from './investigation.js'
import {localEvent,witnessLoss} from './forces/garrison.js'
import {COOP_ROSTER_SIZE,groupOf,groupName} from './squad.js'
import {hasVillage} from './canal-village.js'
import {startJeeps,jeepInteraction,enterJeep,exitJeep,driveJeep,boardingPoint} from './jeeps.js'
import {startTerritory,advanceTerritory,countForces} from './inferno/territory.js'
import {startIncidents,advanceIncidents} from './inferno/incidents.js'
import {startDirector,advanceDirector} from './inferno/director.js'
import {startBarrage,advanceBarrage} from './inferno/barrage.js'
import {advanceMotor,startMotor} from './inferno/motor.js'
import {startBattle,advanceBattle,faction,signal} from './inferno/front.js'
import {recoverPressure,clearPressure,setSuppression,transferPressure} from './suppression.js'
import {advanceSight,resetSight,sightAngles} from './handling.js'
import {resetStance,updateStance} from './stance.js'
import {dialFor} from './scope.js'
import {World, deploymentWorld, BOUND, at, actors, clamp, eyes, lerp, pos, round, point, bearing, dist, dist2, diff, rng, PI} from './world.js'
import {beginSearch,intelInteraction,interruptSearch,objectiveSite,reconArrival,updateIntel} from './intel.js'

import {advanceOperation,beginTask,operationInteraction,operationSlot,operationSquads,operationTarget,startOperation} from './operation.js'
import {attentionCost,settleScale,scanHeading,watchHeading} from './awareness.js'
import {issue} from './commands.js'
import {createSync,assignedGuard,updateSync,releaseSync,markGuard,markContact,ageMarks} from './sync.js'
import {beginRecon,updateRecon,reconHeading,expireReports} from './recon.js'
import {eye,base,up,launch,contact,advanceRounds} from './ballistics.js'
import {attachSites,advanceSites,battlefieldSites} from './environment-sites.js'
import {aimPitch} from './trajectory.js'
import {aimError,trackAim,aimChance,answering,ENEMY_RANGE,incomingFire,inRange,normalizeSquadRange,sightLimit} from './engagement.js'
import {braced} from './arsenal.js'
import {BURST_ROUNDS,beginReload,cancelReload,countdown,tickCooldown,advanceReload,shouldFire,discharge} from './firing.js'
import {issueLoads,loads,loadFor} from './ammunition.js'
import {WEAPONS,weaponFor} from './kits.js'
import {issueEquipment,advanceEquipment,clearMine,aidTeam,useTool} from './equipment.js'
import {advanceGrenades,fullBelt} from './grenades.js'
import {avoidCrossfire,coverSpot,peekSpot} from './tactics.js'
import {autoRescues,MAX_HP,BLEED_OUT,REVIVE_TIME,secondsLeft,RELOAD,KNIFE_TIME,OPTICS,TAG_TIME,downed,
  takedownTarget,canTreat,advanceVault,interruptVault,clearShot,seesTarget,searchFor} from './combat.js'
export {eye,base,up,RELOAD}
export const leaders=['Alpha','Bravo']
export const names=[['Vega','Pike','Sato','Reed'],['Vale','Knox','Moss','Dunn']]
const callSign=u=>u.name
const AFTER_CONTACT=2
export {groups,groupOf} from './squad.js'
export const modes={follow:'Follow',hold:'Hold',move:'Move',recon:'Recon'}
export const roes={hold:'Hold fire',free:'Weapons free'}
export const activeRule=o=>roes[o.roe]
export const EXFIL=4.8
export {BURST_ROUNDS,BURST_RECOVERY} from './firing.js'
export const cycle=(choices,value)=>choices[(choices.indexOf(value)+1)%choices.length]
export const neutral=()=>({x:0,z:0,yaw:0,pitch:0,aim:false,sprint:false,fire:false,crouch:false,prone:false,bandage:false,revive:null,zoom:0})
export const orders=(roe='hold')=>({mode:'follow',roe:roe==='free'?'free':'hold',points:[],draft:[],completed:0,paused:false,reconUntil:0})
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
  if(p.blood<100)p.woundTime+=dt
  p.yaw=i.yaw;p.pitch=i.pitch
  if(p.vault){advanceVault(p,dt);return}
  p.zoom=OPTICS.includes(i.zoom)&&!p.melee?i.zoom:0
  const forced=p.prone&&world.village?.lowCeiling(world,p)
  p.prone=!!forced||!!i.prone&&!p.melee&&(!!world.village||world.crawlClear(p.x,p.z,p.yaw))
  p.crouch=p.prone||i.crouch;p.aim=i.aim&&!p.zoom&&!p.melee
  const l=Math.max(1,Math.hypot(i.x,i.z))
  p.sprinting=i.sprint&&!p.crouch&&!p.aim&&!p.zoom&&!p.melee&&!i.fire&&i.z>0
  const sprintSpeed=p.sprinting&&weaponFor(p).belt?5.9:6.4
  const speed=mobility(p)*(p.prone?.85:p.zoom||p.melee?1.25:(p.crouch?(i.aim?1.35:2.25):p.sprinting?sprintSpeed:i.aim?2.25:3.95))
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
// Routine acquisition uses the squad skill setting.
function orderedRange(world,u){
  const gun=weaponFor(u)
  return gun.role==='recon'&&world.terrain.sniperRange||gun.range
}
export const focusShot=(world,u,g,drop,skill=0)=>g?.hp>0&&
  dist2(u,g)<=Math.max(skill,orderedRange(world,u))**2&&seesTarget(world,u,g,drop)
export function lookPoint(sim,p,yaw=p.yaw,pitch=p.pitch){
  const found=acquire(sim,p,yaw,pitch,.43)
  if(found)return {...pos(found.hit.x,found.hit.z),id:found.hit.id}
  const range=sim.intel?sim.world.sight:95
  const r=aimRay(sim.world,p,yaw,pitch,range)
  const mark=sanitizePoint(r,sim.world.bound)
  // Keep a bearing for the map, but distinguish it from an
  // actual destination. Looking into the sky must not send a pair 95 m.
  if(r.range>=range||mark.x!==r.x||mark.z!==r.z)mark.offMap=true
  return mark
}
// Following the leader's position and turning the wedge are independent.
// Wait for a steady bearing, allowing small aiming corrections. Only a
// stride toward that bearing (not a strafe or a backstep) speeds it up.
const newFormation=p=>({heading:p.yaw,look:p.yaw,elapsed:0,crouch:p.crouch})
function updateFormation(f,p,dt){
  const tolerance=PI/12
  let changed=f.crouch!==p.crouch
  f.crouch=p.crouch
  if(Math.abs(diff(p.yaw,f.heading))<tolerance){
    f.elapsed=0;f.look=f.heading
  }else{
    if(Math.abs(diff(p.yaw,f.look))>=tolerance){f.look=p.yaw;f.elapsed=0}
    const advancing=p.moving>.25&&p.previous&&Math.abs(diff(bearing(p.previous,p),p.yaw))<PI/3
    f.elapsed+=dt*(advancing?7.5:1)
    if(f.elapsed>=3-1e-8){f.heading=p.yaw;f.elapsed=0;changed=true}
  }
  return changed
}

// A full wedge puts the rear soldiers outside a small room. Stagger the
// pairs and shorten each offset until it clears the walls and furniture.
function indoorSlot(world,p,j,heading,spacing){
  const side=(j<2?-1:1)*(j%2?.75:1.65),back=j%2?1.8:.2
  for(const scale of [1,.75,.5]){
    const q=offset(p,side*scale*spacing,back*scale*spacing,heading)
    // Match the navigation goal margin so safe() won't shift a slot out
    // of the room when it just brushes a doorway.
    if(!world.blocked(q.x,q.z,.41)&&world.clear(p,q,.35))return q
  }
  return p
}

// Existing city crews use symmetric equipment and fire rules regardless
// of the selected objective. Dedicated guards keep their patrol rules.
const fieldSoldier=(sim,u)=>u.battle&&(u.force?u.force.spec.policy==='territorial':sim.territory)
export class Mission {
  constructor(map,{world,coop=false,jeeps=true,difficulty,squads,night,selection,battleSeed,forceDebug=false,humanSuppression,aiSuppression,squadRange}={}){
    if(map.version===5||map.forces&&!map.operation&&world?.map!==map){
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
    this.firefight={...fireDefaults,...map.firefight}
    this.time=0;this.status='live';this.random=rng((plan?.seed??map.seed)+713,!!plan&&!coop)
    this.players=[];this.squads=[[],[]];this.guards=[];this.units=[]
    this.teams=[[orders(),orders()],[orders(),orders()]]
    this.inputs=[neutral(),neutral()];this.pings=[null,null];this.lastFire=[-100,-100];this.quietAt=[0,0]
    this.formation=[];this.squadRange=normalizeSquadRange(squadRange)
    this.losses=[];this.hearing=null;this.coverBudget=2
    this.reports=[]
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
    const count=coop?COOP_ROSTER_SIZE-1:4
    this.sync=[createSync(count),createSync(count)]
    for(let side=0;side<(coop?2:1);side++){
      const start=at(map,side===0?'alpha':'bravo')
      const leader=add('leader',side,-1,start,startHeading(map,start))
      this.inputs[side].yaw=leader.yaw;this.inputs[side].pitch=-.115;leader.pitch=-.115
      this.players.push(leader);this.formation.push(newFormation(leader))
      for(let j=0;j<count;j++){
        let p=startSlot(leader,j,leader.yaw,coop)
        p=plan||hasVillage(map)?operationSlot(this.world,start,p,this.units):this.world.safe(p)||start
        this.squads[side].push(add('ally',side,j,p,leader.yaw))
      }
    }
    // Plan the initial patrols while loading. Otherwise a dense editor map
    // can ask for 20 long paths in the first live simulation tick.
    this.firstPatrols=[]
    if(!territorial||map.forces)for(const o of map.items.filter(o=>actors.includes(o.k))){
      const g=add('guard',2,-1,o,o.to?bearing(o,o.to):o.r*PI/2)
      if(o.lookout)g.lookout=true
      g.cool=this.random()*.4;g.focus=this.random()*10
      if(g.patrol&&!plan?.posts[this.guards.length].stage)this.firstPatrols[g.id]=this.world.nav.path(g,g.patrol)
      this.guards.push(g)
    }
    this.prisoner=territorial||this.intel||plan?null:add('vip',3,-1,at(map,'prisoner'),PI)
    if(this.prisoner)this.prisoner.crouch=true
    this.friendlies=this.units.filter(u=>u.side<2)
    for(const u of this.friendlies)u.groupSize=count/2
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
    if(map.battlefield||map.forces){
      if(map.battlefield)startTerritory(this)
      startBattle(this,add,battleSeed??plan?.seed??(map.forces?map.seed:Math.floor(Math.random()*4294967296)),forceDebug)
      if(this.territory)countForces(this)
      startMotor(this)
      this.world.setJeeps(this.jeeps)
      startBarrage(this)
      startDirector(this)
      startIncidents(this)
    }
    issueLoads(this)
    this.clock=0
    for(const a of this.friendlies)if(a.slot>=0&&a.slot%a.groupSize===0)a.crouch=a.startLow=true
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
    this.formation[side]=newFormation(next)
    this.squads[side][slot]=p;this.players[side]=next
    p.role='ally';p.slot=slot;next.role='leader';next.slot=-1
    transferPressure(this,p,true);transferPressure(this,next,false)
    for(const u of [p,next]){
      interruptVault(u)
      u.bandage=0
      resetStance(u)
      resetSight(u);lowerRifle(u);u.zoom=0;u.sprinting=false;u.startLow=false;u.burst=0;u.trigger=false
      u.target=null;u.attention=null;u.rescue=null;u.attending=null;u.aid=null;u.path=[];u.routeTime=0;u.shelter=null;u.coverAfter=0
      for(const v of this.friendlies)if(v.reviver===u.id)this.stopTreatment(v)
    }
    for(const team of this.teams[side])if(team.mode==='follow')team.deployed=true
    this.inputs[side]={...neutral(),yaw:next.yaw,pitch:next.pitch,crouch:next.crouch,prone:next.prone}
    // A pair keeps its IDs, but the old leader now fills the vacated slot.
    // Recheck its firing lanes before a same-frame trigger can release them.
    updateSync(this,side)
    this.message('Controlling '+next.name,side)
    return true
  }
  vault(side,yaw){
    const p=this.players[side]
    if(!p||p.bandage||p.transport!=null||p.hp<=0||p.vault||p.melee||p.zoom||this.status!=='live')return false
    if(p.prone&&this.world.village?.lowCeiling(this.world,p))return false
    const path=this.world.vaultPath(p,yaw??p.yaw)
    if(!path){this.message('Face a low barrier, wall or fence with a clear landing',side);return false}
    resetStance(p)
    p.prone=false;p.vault=path;p.aim=false;p.sprinting=false;p.burst=0
    return true
  }
  takedown(side,yaw){
    const p=this.players[side]
    if(!p||this.status!=='live'||p.prone&&this.world.village?.lowCeiling(this.world,p))return false
    const g=takedownTarget(this,p,yaw)
    if(!g){this.message('Approach an unaware guard from behind',side);return false}
    resetStance(p)
    p.prone=false;p.melee=KNIFE_TIME;p.cool=KNIFE_TIME;p.aim=false;p.burst=0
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
    return u&&u.side<2&&!u.bandage&&!u.vault&&!u.melee&&u.rescue==null&&u.attending==null&&this.inReach(u,this.prisoner)
  }
  releaseLabel(){
    const u=this.units[this.release.helper]
    return callSign(u)+' freeing scout · '+Math.min(100,Math.floor(this.release.elapsed*50))+'%'
  }
  nextInteraction(side){
    const p=this.players[side]
    if(!p||p.bandage||p.hp<=0||p.vault||p.zoom||p.melee)return null
    if(p.transport!=null)return jeepInteraction(this,p)
    let other=null
    for(const u of this.friendlies){
      if(canTreat(this.world,p,u)&&(!other||dist2(p,u)<dist2(p,other)))other=u
    }
    if(other)return {action:'revive',u:other,label:'Revive '+other.name}
    if(canRecover(this,p))return {action:'recover',label:'Recover '+p.primary.name}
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
    if(action.action==='recover')return recoverPrimary(this,this.players[side])
    if(action.action==='drive')return enterJeep(this,side,action.vehicle)
    if(action.action==='exit')return exitJeep(this,this.jeeps[this.players[side].transport])
    if(action.action==='revive')return
    if(action.action==='operation'){beginTask(this,side,action.goal);return}
    if(action.action==='intel'){beginSearch(this,action.site,this.players[side],action.helper);return}
    if(action.action==='needHelp'){this.message(this.intel||this.operation?action.label:'Bring a teammate to the scout, then try again',side);return}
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
    if(u.bleeding)stabilize(this,u)
    u.hp=MAX_HP;u.hit=0;u.down=0;u.cool=.55;this.stats.revives++
    this.message(u.name+' back on their feet')
    this.emit('revive',{id:u.id})
    return true
  }
  swapWeapon(side){
    const p=this.players[side]
    if(!p?.hp||p.bandage||p.transport!=null||p.vault||p.melee||p.zoom||p.attending!=null||this.status!=='live'||
      this.friendlies.some(v=>v.reviver===p.id))return false
    return this.drawOther(p)
  }
  drawOther(p){
    if(p.drop)return false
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
    const g=Number.isSafeInteger(p.id)&&this.units[p.id]
    const valid=g&&g.role==='guard'&&g.hp>0&&dist2(g,p)<9&&(tagged||seesGuard(this.world,leader,g))
    if(valid){
      markContact(g,side,tagged?TAG_TIME:14,tagged)
      if(kind==='mark')markGuard(this,side,g)
    }
    this.pings[side]={...loc,kind,life:12,id:valid?g.id:null}
    this.emit('ping',{side,enemy:!!valid});this.message(leaders[side]+(kind==='danger'?' marked danger':kind==='rally'?' set a rally point':valid?' marked a guard':' marked a position'))
  }
  // Each recipient keeps independent fire rules and routes.
  order(...args){return issue(this,...args)}
  soundAt(p,r,kind='disturbance'){
    if(this.forces)localEvent(this,p,kind,r)
    const shot=kind==='shot'||kind==='quietShot'
    if(shot&&(p.side===2||p.f===1))return
    for(const g of this.guards){
      if(!g.hp)continue
      const reach=kind==='shot'&&g.force?.spec.policy==='garrison'?g.force.spec.response:r
      if(dist2(g,p)>reach**2)continue
      if(shot){listen(this,g,p,kind==='quietShot');continue}
      if(g.battle||g.phase==='engage'||this.time<g.heardUntil)continue
      if(g.phase!=='search'||dist2(p,g.last||p)>16){
        g.last=p.side<2?heardShot(this,g,p):pos(p.x,p.z)
        g.routeTime=0;g.phase='search'
      }
      g.look=Math.max(g.look,5);g.alert=Math.max(g.alert,.32)
    }
  }
  loseCasualty(u){
    u.bleeding=u.bandage=0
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
      if(u.side<2){
        this.quietAt[u.side]=this.time+AFTER_CONTACT
        this.lastFire[u.side]=this.time
        from.firedUntil=this.time+5
      }
    }
    if(u.side<2&&amount>0){
      u.bandage=0
      // Only hostile small arms get the reduced trauma curve. Surviving
      // a blast or friendly bullet can still open a bleeding wound.
      const hostile=from.side===2&&cause==='shot'&&(head||amount<2*MAX_HP)
      if(hostile||amount<u.hp&&(cause==='shot'||cause==='blast'))amount=wound(this,u,amount,head,hostile)
    }
    u.hp=Math.max(0,u.hp-amount)
    if(cause!=='blood'){u.hit=.55;u.hurtAngle=bearing(u,from)}
    let estimate
    const hostileHit=u.side===2&&u.hp>0&&(from.side<2||from.side===4)&&cause==='shot'
    if(hostileHit&&(!inRange(this,u,from)||targetConfidence(this.world,u,from)<.5)){
      estimate=this.time<u.heardUntil?u.suspected?.point:null
      estimate??=heardShot(this,u,from)
      if(!u.battle&&u.phase!=='engage'){
        u.phase='search';u.last=estimate;u.look=7;u.routeTime=0;u.heardUntil=this.time+this.firefight.silenceSeconds
        if(this.forces)localEvent(this,u,'alarm')
      }
    }else if(hostileHit&&!u.battle&&!from.battle&&from.side<2)this.alarm(u,from)
    if(u.role!=='leader'&&cause!=='blood'){
      u.threat=estimate??pos(from.x,from.z);u.injuryTime=1.6;u.stress=Math.max(u.stress,u.injuryTime)
    }
    if(cause!=='blood')this.emit('damage',{id:u.id,by:from.id,down:u.hp===0,head,cause,angle:u.hurtAngle})
    if(u.hp===0){
      if(u.role==='guard'){
        u.known=u.tagged=0;u.marks=null
        for(const ping of this.pings)if(ping?.id===u.id)ping.id=null
      }
      if(u.side===2&&from.side<2)recordLoss(this,u)
      if(this.forces&&u.side===2&&from.side<2)witnessLoss(this,u)
      if(u.transport!=null)exitJeep(this,this.jeeps[u.transport],true)
      interruptVault(u)
      u.prone=false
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
      if(u.side===2){
        if(this.territory?.limits&&from.side<2)this.territory.report.kills[from.side]++
        this.stats.neutralized++;return
      }
      for(const patient of this.friendlies)if(patient.reviver===u.id)this.stopTreatment(patient)
      if(u.blood===0){this.loseCasualty(u);return}
      this.message(u.name+' down  /  '+secondsLeft(u)+' s to revive')
    }
  }
  shoot(side){
    const p=this.players[side],first=!p?.burst
    if(p?.transport!=null)return
    const angles=first&&p&&this.sync[side].targets.length?sightAngles(p):null
    const w=discharge(this,p)
    if(!w)return
    p.firedUntil=this.time+.3
    // Trailing rounds of an existing burst cannot release a new volley.
    if(first)releaseSync(this,side,angles)
    this.quietAt[side]=this.time+AFTER_CONTACT
    this.soundAt(p,w.noise,w.suppressed?'quietShot':'shot')
    if(p.ammo===0&&p.reserve>0)this.reload(side)
  }
  alarm(g,u,confidence=1){
    if(g.hp<=0)return
    if(this.alertUntil<=this.time){this.stats.alarms++;this.emit('alarm',{x:g.x,z:g.z})}
    this.seen=true
    this.alertUntil=this.time+9
    const fresh=g.phase!=='engage'
    if(fresh)g.cool=Math.max(g.cool,.58/this.dials[1])
    g.phase='engage';g.target=u.id;g.alert=1;g.look=5.8;observe(this,g,sighting(u,confidence))
    // A callout reports a last sighting. Nearby patrols investigate. Sentries
    // cover their assigned posts instead of chasing a live position through walls.
    if(!fresh)return
    if(this.forces)localEvent(this,g,'alarm')
    for(const h of this.guards){
      if(h!==g&&(!this.forces||!h.battle)&&h.hp>0&&h.phase!=='engage'&&dist2(h,g)<22*22){
        if(h.phase!=='search')h.routeTime=0
        h.phase='search';h.last=g.last;h.alert=Math.max(h.alert,.5);h.look=7.5
      }
    }
  }
  fireAI(u,v,pointTarget=null,syncAim=null){
    // Recheck range on every round, including a burst already in progress.
    const guard=u.side===2&&!(fieldSoldier(this,u)),w=weaponFor(u)
    if(u.bandage||!guard&&u.cool>0||u.reload>0||u.melee>0||u.hp<=0||u.vault||u.zoom)return false
    if(!u.ammo){
      if(!guard&&!u.reserve&&(u.stowed||u.spare))this.drawOther(u)
      else this.reloadRifle(u)
      return false
    }
    if(syncAim?dist2(u,v)>sightLimit(this)**2:!inRange(this,u,v||pointTarget))return false
    const lane=v&&assessExposure(this.world,u,v,{aim:syncAim})
    const mark=v?lane.mark:pointTarget
    if(!mark){u.settle=.18;return false}
    const targetHeight=v?mark.y:this.world.height(mark.x,mark.z)+1.1
    if(!v&&(u.battle||u.side===2)&&this.world.protected(u,mark,up(u)-w.sightHeight,targetHeight)||
      (!guard||!v)&&!clearShot(this,u,mark,targetHeight)){u.settle=.12;return false}
    const origin=eyes(u),d=dist(origin,mark)
    const error=v?aimError(this,u,w,d,syncAim,handlingCost(u)*braced(w,u)*loads[loadFor(u)].spread,aimChance(this,u,v,lane.confidence),v.prone):
      {yaw:(this.random()*2-1)*Math.atan2(1.8,d),pitch:(this.random()*2-1)*Math.atan2(1.33,d)}
    const yaw=bearing(origin,mark)+error.yaw
    const pitch=aimPitch(w,d,targetHeight-up(u))+error.pitch
    u.cool=guard?Math.max(w.cool,(.45+this.random()*.48)*w.aiCool/(.49*this.dials[1])):Math.max(w.cool,w.aiCool*(1+this.random()*6/7))
    if(u.battle)u.cool=(w.belt?.22:.46)+this.random()*.34
    // A support gunner spends the same average firing time on short bursts
    // and pauses. Every round must still pass the per-tick visibility check.
    // Wounded patrol gunners switch to singles. On the active front the
    // support slot still lays down bursts for its advancing partner pair.
    const specialist=guard||fieldSoldier(this,u)
    const support=specialist&&u.kit==='support'&&(u.battle||u.hp>=MAX_HP/2)
    if(specialist&&u.kit==='engineer'&&d<14)u.cool*=.78
    // A coordinated volley is a single shot. Otherwise a burst rifle
    // continues only while its target and firing lane stay clear.
    if((w.mode==='burst'||support)&&!syncAim){
      u.burst=(u.burst||Math.min(BURST_ROUNDS,u.ammo))-1
      if(u.burst)u.cool=w.cool
      else if(support)u.cool=BURST_ROUNDS*u.cool-(BURST_ROUNDS-1)*w.cool
    }else u.burst=0
    u.flash=.085;u.ammo--
    launch(this,u,yaw,pitch)
    if(v)incomingFire(this,u,v)
    if(u.battle){
      if(u.side!==2)this.soundAt(u,w.noise,w.suppressed?'quietShot':'shot')
      else if(this.forces&&u.force?.spec.policy!=='garrison')localEvent(this,u,w.suppressed?'quietShot':'shot',w.noise)
      this.battlefield.stats.shots[faction(u)]++
      u.firedUntil=this.time+5
      if(v?.side<2){
        this.lastFire[v.side]=this.time
        this.quietAt[v.side]=this.time+AFTER_CONTACT
      }
      return true
    }
    if(!guard)this.quietAt[u.side]=this.time+AFTER_CONTACT
    else if(v){
      if(v.side<2)this.quietAt[v.side]=this.time+AFTER_CONTACT
    }
    if(guard){
      if(v?.side<2)this.lastFire[v.side]=this.time
      u.firedUntil=this.time+5
    }
    this.soundAt(u,guard?w.noise:w.noise-1,w.suppressed?'quietShot':'shot')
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
      u.routeTime=u.battle&&(this.territory||u.force)?(u.failed?1.5:3+this.random()*2):.5+this.random()*.38
      if(u.failed)return false
    }
    let next=u.path[0]
    while(next&&dist2(next,u)<.22**2){u.path.shift();next=u.path[0]}
    if(!next)return d<tolerance+.3
    const yaw=bearing(u,next)
    if(facePath)turn(u,yaw,dt)
    const step=Math.min(dist(u,next),(u.prone?.85:speed)*mobility(u)*dt),x=u.x,z=u.z
    this.world.move(u,Math.sin(yaw)*step,-Math.cos(yaw)*step)
    const yielding=u.side!==2&&avoidCrossfire(this,u,x,z)
    u.moving=Math.hypot(u.x-x,u.z-z)/dt
    if(!yielding&&u.moving<.035)u.routeTime=0
    return false
  }
  // Sight is directional and slower to acquire on a crouched or concealed squad.
  perceive(g,dt){
    let who=null,best=-1,confidence=0
    const known=g.phase==='engage'||g.phase==='search'
    const acuity=g.lookout?2.25:g.kit==='recon'?1.55:1
    for(const u of this.battlefield?.targets[1]??this.friendlies){
      if(u.hp<=0)continue
      const d2=dist2(g,u)
      if(!inRange(this,g,u,d2))continue
      const reply=this.difficulty==='veteran'&&answering(this,g,u)
      const d=Math.sqrt(d2)
      // Clear sight has the same reach on every difficulty. Low silhouettes
      // are harder to notice peripherally, and brush still conceals them.
      const radius=u.hidden?(u.crouch?8:22)*acuity*(known?1.24:1)*this.dials[0]:ENEMY_RANGE
      const cone=known?1.42:u.crouch&&d>20*this.dials[0]?PI/12:.91
      if(!reply&&d>radius)continue
      if(!reply&&(d>3.4||u.crouch&&!known)&&Math.abs(diff(bearing(g,u),g.yaw))>cone)continue
      const contrast=targetConfidence(this.world,g,u)
      if(!contrast)continue
      const rating=contrast*(reply?2:(1.45-d/radius)*(u.crouch?.67:1)*(u.sprinting?1.5:1)*(u.hidden?.52:1)*Math.sqrt(acuity)+(g.target===u.id?.23:0))
      if(rating>best){best=rating;who=u;confidence=contrast}
    }
    g.sighted=!!who;g.confidence=confidence
    if(who){
      g.alert=clamp(g.alert+dt*best*this.dials[0]*(g.injuryTime>0||g.blastTime>0?.55:1-.45*g.suppression),0,1)
      g.noticed=.23
      if(g.alert>=1||dist2(g,who)<2.8**2||g.phase==='engage')this.alarm(g,who,confidence)
      // Don't let an idle scan sweep past a clear target during recognition.
      else if(!who.hidden||g.alert>.4)g.interest=bearing(g,who)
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
    const confidence=v&&v.hp&&inRange(this,u,v)?targetConfidence(this.world,u,v):0
    if(!target||(v?!confidence:!inRange(this,u,mark))||
      order&&(order.preSync!=null||order.roe==='hold'&&!answering(this,u,v))){
      lowerRifle(u)
      return false
    }
    const dir=bearing(u,target)
    turn(u,dir,dt,u.side===2||fieldSoldier(this,u)?undefined:PI*1.35)
    if(Math.abs(diff(dir,u.yaw))>.085){
      lowerRifle(u)
      return true
    }
    if(v&&u.side>=2)trackAim(this,u,v,dt,confidence)
    const id=v?.id??-1
    if(u.aimTarget!==id){
      u.aimTarget=id;u.aim=true;u.burst=0
      u.settle=u.battle?.33+this.random()*.27:u.side===2?(.55+this.random()*.35)/this.dials[1]:
        (prepared||v?.firedUntil>this.time) ? .14+this.random()*.09 : .24+this.random()*.13
      if(order?.watch!=null)u.settle*=settleScale(order.watch,dir)
      if(u.side===2||fieldSoldier(this,u)){
        if(u.kit==='recon')u.settle*=1.32
        if(u.kit==='engineer'&&dist2(u,target)<14**2)u.settle*=.72
      }
    }
    // A pinned rifleman can still see and report the contact, but is
    // slower to commit to a shot. Use the stronger of flinch and pressure.
    const composure=1-.42*u.suppression
    u.confidence=confidence*composure
    const steady=u.injuryTime>0||u.blastTime>0?(u.side===2&&!(this.forces?fieldSoldier(this,u):this.territory)?.63:.84):1
    u.settle=Math.max(0,u.settle-dt*(v?Math.sqrt(confidence):1)*Math.min(steady,composure))
    if(!u.settle&&!u.cool&&!this.fireAI(u,v,mark))u.burst=0
    return true
  }
  // Reserve a protected position only briefly. Reconsider when the angle
  // changes, or when a long detour would pull a follower away from the lead.
  findShelter(u,range){
    if(!u.threat||this.time<u.coverAfter)return
    if(u.side===2){
      if(!this.coverBudget)return
      this.coverBudget--
    }
    const spot=coverSpot(this,u,u.threat,range,[],u.side===2)
    u.coverAfter=this.time+1.6
    if(spot){
      u.shelter={spot,danger:u.threat,phase:'move',until:this.time+(u.side===2?4:2.2)}
      u.routeTime=0
    }
  }
  shelter(u,dt,holding=false){
    const guard=u.side===2
    const exposed=guard&&u.target!=null&&this.time-u.exposedSince>1.2
    if(!u.shelter&&(u.stress>0||guard&&!u.bound&&(exposed||defensive(this,u))))this.findShelter(u,guard?12:4)
    const s=u.shelter
    if(!s)return false
    const leave=()=>{
      u.shelter=null;u.routeTime=0;u.coverAfter=this.time+1.8
      return false
    }
    if(guard&&u.arrival&&recentLoss(this,s.peek??s.spot))return leave()
    if(!guard&&!holding&&dist2(s.spot,this.players[u.side])>10**2)return leave()
    if(s.phase==='peek'){
      const pinned=guard&&(u.pinTime>.8||u.hit||u.reload)
      if(!pinned&&this.time<s.until){
        u.prone=u.crouch=false
        if(!this.steer(u,s.peek,2.9,dt,.19,false)){
          lowerRifle(u);turn(u,bearing(u,s.danger),dt)
          return true
        }
        return false
      }
      if(!pinned&&!u.stress&&!exposed&&!(guard&&defensive(this,u)))return leave()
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
      if(u.hp<=25||o.roe==='hold'||o.preSync!=null){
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
    const low=defensive(this,g)
    g.prone=!!(g.suppression>=.6&&!g.shelter&&(g.phase==='engage'||low)&&!g.clearing&&this.world.crawlClear(g.x,g.z,g.yaw))
    g.crouch=low||g.prone
    if(this.execution?.id===g.id&&this.execution.remaining<1&&!g.stress){
      turn(g,bearing(g,this.prisoner),dt);lowerRifle(g)
      return
    }
    if((this.mines.length||g.clearing)&&clearMine(this,g,dt))return
    if(this.shelter(g,dt))return
    const move=boundGoal(this,g)
    if(move){
      lowerRifle(g);g.crouch=true
      this.steer(g,move,3.15,dt,.75,false)
      turn(g,bearing(g,g.bound.mark),dt)
      return
    }
    const target=this.units[g.target]
    if(g.phase==='engage'&&g.sighted&&target?.hp>0&&g.noticed>0){
      if(this.engage(g,target,dt))return
      g.phase='search';g.target=null;g.routeTime=0;g.sighted=false;g.confidence=0
    }
    const mark=fireMark(this,g)
    if(mark&&!g.sighted&&this.engage(g,null,dt,true,mark))return
    lowerRifle(g)
    if(g.sighted&&g.interest!=null){
      turn(g,g.interest,dt)
      return
    }
    if(g.look>0&&g.last){
      g.phase='search'
      const engineer=g.kit==='engineer'
      if(!g.shelter&&(g.patrol||dist2(g.last,g.home)<(engineer?15:9)**2)&&(!(g.arrival||g.force)||!recentLoss(this,g.last))){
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
    // Keep looking at a sighting even when the fire rule or a teammate
    // in the lane prevents the shot. Tags never authorize fire by themselves.
    let best=Infinity,which=null,nearest=Infinity
    a.attention=null
    for(const g of this.guards){
      if(g.hp<=0)continue
      const d=dist2(a,g),reply=answering(this,a,g),near=d<=this.squadRange**2
      const tagged=(this.coop?g.marks?.[a.side]>0:g.known>0||g.tagged>0)||o.preSync!=null&&
        this.sync[a.side].targets.some(t=>t.id===g.id&&t.mask & (1<<groupOf(a)))
      if(d>sightLimit(this)**2||!near&&!reply&&!tagged)continue
      if(!seesTarget(this.world,a,g))continue
      const focus=o.watch==null?1:attentionCost(o.watch,bearing(a,g))
      const priority=d*focus*(reply?.18:tagged?.55:1)
      if(priority<nearest){nearest=priority;a.attention=g.id}
      if(o.preSync!=null||!reply&&(o.roe!=='free'||!near))continue
      if(!near&&d>orderedRange(this.world,a)**2)continue
      const score=priority*(a.target===g.id?.7:1)
      if(score>=best||!clearShot(this,a,g,up(g)-.32))continue
      best=score;which=g
    }
    return which
  }
  squadAI(side,dt,think){
    const p=this.players[side],squad=this.squads[side],formation=this.formation[side]
    const indoors=this.world.roomAt(p.x,p.z),size=squad.length/2
    const changed=updateFormation(formation,p,dt),spacing=p.crouch?.64:1
    for(let k=0;k<2;k++){
      const o=this.teams[side][k]
      if(o.mode==='recon')updateRecon(this,side,k,dt)
      if(changed&&o.mode==='follow')o.deployed=true
      for(let j=k*size;j<(k+1)*size;j++){
        const a=squad[j]
        if(a.hp<=0||a.transport!=null)continue
        if(changed&&o.mode==='follow')a.routeTime=0
        if(a.startLow&&dist2(a,a.home)>.35)a.startLow=false
        const crawl=p.prone&&o.mode==='follow'||a.bleeding&&a.stress
        a.prone=!!crawl&&!a.shelter&&this.world.crawlClear(a.x,a.z,a.yaw)
        a.crouch=!!(a.prone||p.crouch||a.startLow||a.stress>0&&!a.shelter)
        if(think)a.target=this.squadTarget(a,o)?.id??null
      }
    }
    const clear=this.time>=this.quietAt[side]&&!squad.some(a=>a.hp>0&&
      (a.stress||a.shelter||this.units[a.target]?.hp>0))&&
      !this.guards.some(g=>g.hp>0&&g.phase==='engage'&&this.units[g.target]?.side===side)
    const rescues=autoRescues(this,side,clear)
    for(let k=0;k<2;k++){
      const o=this.teams[side][k]
      let arrived=true,live=0
      for(let j=k*size;j<(k+1)*size;j++){
        const a=squad[j]
        if(a.hp<=0||a.transport!=null)continue
        const task=this.release?.helper===a.id?this.prisoner:searchFor(this,a)
        if(task){
          a.prone=false;a.bandage=0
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
              dist2(g,patient)<Math.min(sightLimit(this),28)**2&&this.world.visible(g,patient,eye(g),1.05))
          if(exposed)patient=null
        }else patient=null
        // Paths to a patient and paths to an order are never interchangeable.
        const attending=patient?.id??null
        if(a.attending!==attending){
          a.attending=attending;a.routeTime=0;a.path=[];a.shelter=null;a.aid=null
        }
        if(patient){
          a.prone=false;a.bandage=0
          a.target=null;lowerRifle(a)
          if(canTreat(this.world,a,patient)){
            a.crouch=true;a.yaw=bearing(a,patient)
            this.treat(a,patient,dt)
          }else this.steer(a,patient,4.5,dt,1.25)
          arrived=false
          continue
        }
        live++
        if(a.bleeding&&!a.stress&&(clear||a.shelter?.phase==='duck'||a.blood<=a.medical.criticalBlood)){
          lowerRifle(a);a.crouch=true;arrived=false
          dressWound(this,a,dt)
          continue
        }
        a.bandage=0
        if(a.drop)recoverPrimary(this,a)
        // Assigned rifles wait without calling fireAI, which normally reloads
        // an empty magazine. Let them prepare while the leader aims.
        // Never substitute a different weapon in a numbered volley.
        if(o.preSync!=null&&!a.ammo)this.reloadRifle(a)
        // A directed move takes priority over a detour to cover.
        if((o.mode==='follow'||a.shelter)&&this.shelter(a,dt,o.mode==='hold'))continue
        const assigned=a.target==null?assignedGuard(this,a):null
        if(o.preSync!=null)a.target=null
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
          if(clear&&!a.cool&&!a.reload&&!squad[j^1].reload&&o.preSync==null&&
            (o.mode==='follow'||o.mode==='hold')&&a.ammo<=weaponFor(a).mag/3)this.reloadRifle(a)
        }
        const target=this.units[a.target],combat=!!assigned||target?.hp>0
        const speed=a.crouch?2.65:4.35
        if(o.mode==='follow'&&!a.shelter){
          // Use the left and right front positions for a two-soldier wedge.
          const flank=this.coop?j*2:j
          let dest
          if(p.transport!=null)dest=boardingPoint(this.world,this.jeeps[p.transport],a)??p
          else if(indoors)dest=indoorSlot(this.world,p,flank,formation.heading,spacing)
          else{
            if(dist2(p,p.home)>=.75)o.deployed=true
            const q=o.deployed?formationPoint(p,flank,formation.heading,spacing):a.home
            dest=this.world.safe(q)||p
          }
          this.steer(a,dest,dist(a,p)>8&&!a.crouch?6.85:speed,dt,indoors?.24:.68,false)
        }else if(o.mode==='move'&&!o.paused){
          const goal=o.points[0]
          if(goal){
            // Keep formation offsets on the same side of cover as the pin.
            const q=pos(goal.x+(j%2===0?-1.18:1.18)*spacing,goal.z+(k===0?-.88:.88)*spacing)
            const open=this.world.safe(q)
            const dest=open&&this.world.clear(goal,open,.35)?open:goal
            if(!this.steer(a,dest,speed,dt,.55,false))arrived=false
          }
        }
        // Let the eyes settle on the last step or contact before sweeping.
        if(a.moving>.1||combat||this.units[a.attention]?.hp>0)a.scanAfter=this.time+1
        if(assigned){
          const dir=bearing(a,assigned)
          turn(a,dir,dt)
          a.aim=Math.abs(diff(dir,a.yaw))<.085;a.aimTarget=assigned.id
        }else if(combat)this.engage(a,target,dt,false,null,o)
        else{
          lowerRifle(a)
          const contact=this.units[a.attention]
          // Travel, cover and live fire take precedence over idle observation.
          if(a.moving>.1&&a.previous&&!a.shelter)a.heading=a.yaw=bearing(a.previous,a)
          else if(a.shelter)turn(a,bearing(a,a.shelter.danger),dt)
          else if(o.watch!=null)turn(a,watchHeading(a,o.watch,this.time,contact?.hp>0?bearing(a,contact):null),dt)
          else if(contact?.hp>0)turn(a,bearing(a,contact),dt)
          else if(o.mode==='recon')turn(a,reconHeading(this,a),dt)
          else if(this.time>(a.scanAfter??1))turn(a,scanHeading(a,this.time),dt,1.6)
        }
      }
      if(live&&arrived&&o.mode==='move'&&!o.paused){
        const stop=o.points.shift();o.completed++
        if(stop?.recon){
          beginRecon(this,side,k)
          if(this.intel&&!o.points.length)reconArrival(this,side,k,stop)
        }
        else if(!o.points.length){
          o.mode='hold'
          this.emit('arrive',{side,group:k+1});this.message(groupName(this,side,k+1)+' in position',side)
        }
        for(const a of squad)if(groupOf(a)===k)a.routeTime=0
      }
    }
  }
  prisonerRisk(dt){
    const v=this.prisoner,escort=this.players[this.escort]
    const abandoned=this.saved&&(!escort||escort.hp<=0||dist2(escort,v)>12**2)
    const contact=this.alertUntil>this.time
    const eligible=g=>g?.hp>0&&(g.ammo||g.reserve)&&dist2(g,v)<Math.min(sightLimit(this),this.saved?23:16)**2&&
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
    // A guard crossing to safety or ducked behind cover cannot also
    // prepare the execution shot. Peeking restores the normal countdown.
    if(this.execution.pinned||guard.shelter&&guard.shelter.phase!=='peek')return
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
      if(u.force&&u.waiting)continue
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
      if(u.known>0||u.tagged>0)ageMarks(u,dt)
      if(u.routeTime>0)u.routeTime=Math.max(0,u.routeTime-dt)
      if(u.melee>0)u.melee=Math.max(0,u.melee-dt)
      if(u.reload>0)advanceReload(this,u,dt)
      if(u.bleeding)advanceBlood(this,u,dt)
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
      if(p.bleeding&&i.bandage&&!i.fire&&!i.aim&&!i.tool&&!i.zoom&&i.revive==null&&
        !p.vault&&!p.melee&&!p.sprinting&&p.moving<.1&&!i.x&&!i.z){
        dressWound(this,p,dt)
        continue
      }
      p.bandage=0
      advanceSight(p,i,dt)
      if(shouldFire(p,i))this.shoot(p.side)
      else if(!i.fire&&i.revive!=null&&!p.sprinting)this.treat(p,this.units[i.revive],dt)
      p.trigger=i.fire
      if(think&&p.sprinting&&p.moving>0)this.soundAt(p,11)
    }
    for(const p of this.players)this.squadAI(p.side,dt,think)
    for(const u of this.friendlies)if(u.reviver!=null&&u.treatedAt!==this.time)this.stopTreatment(u)
    if(think)for(const u of this.friendlies)u.hidden=u.transport==null&&this.world.concealed(u)
    this.danger=0;this.coverBudget=2
    for(const g of this.guards){
      if(g.hp<=0||g.battle)continue
      if(think){this.perceive(g,interval);reassess(this,g)}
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
    for(const p of this.players)updateSync(this,p.side)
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
