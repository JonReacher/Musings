import {mobileLabel} from './inferno/hulls.js'
import {dist,dist2,pos} from './world.js'
import {eye,groupOf,lookPoint,up} from './sim.js'
import {nearCase} from './intel.js'
import {downed,seesTarget} from './combat.js'
import {actions,canStage,selectedPairs,unavailable} from './orders.js'
import {waypoint} from './tactics.js'
import {focusTarget,livePairs,liveSoldiers,quickFocus} from './commands.js'
import {vehicleAt} from './equipment.js'

// The wheel can promise a type of support, never a guaranteed hit. The host
// checks sight, danger and movement again when the soldier actually fires.
export function specialistHint(sim,side,group,id,point){
  if(id!=='watch'&&id!=='suppress')return ''
  const live=liveSoldiers(sim,side,group)
  const has=kit=>live.some(a=>a.kit===kit&&a.charges>0)
  if(id==='watch')return has('recon')?'Switch to Recon to tag guards with the spotting scope.':''
  const vehicle=point&&vehicleAt(sim,point)
  if(vehicle){
    if(!has('engineer')&&!has('heavy'))return 'No AT rocket in this selection. Suppress for 7 s.'
    if(vehicle.kind)return 'AT rocket at this '+mobileLabel[vehicle.kind]+' if clear.'
    if(vehicle.k==='armor'){
      if(vehicle.integrity===1&&has('engineer'))return 'One light rocket can disable the damaged carrier.'
      return has('heavy')?'Heavy AT can disable this carrier if the area is clear.':
        'A light rocket can damage this carrier. Two hits disable it.'
    }
    return 'AT rocket at this truck if clear. Suppress for 7 s.'
  }
  return has('grenadier')?'May fire a grenade at a visible guard if allies are clear.':''
}

// Match the host's selection rules. A mark, Execute and team signals are
// still useful when the selected pair is down. Partial orders remain legal.
export function orderProblem(sim,side,group,id,point){
  if(id.startsWith('@'))return ''
  if(!sim.players[side].hp)return 'Wait for a revive.'
  if(id==='go')return sim.teams.some(team=>team.some(o=>o.staged))?'':'No staged orders. Stage an order first.'
  if(['mark','rally','danger','ready'].includes(id))return ''
  if(id==='clear')return selectedPairs(sim.teams[side],group).some(o=>o.ready||o.staged)?'':'Nothing on standby.'
  const pairs=livePairs(sim,side,group)
  if(!pairs.length)return 'No soldier available. Select another pair.'
  if(id==='help'&&!sim.friendlies.some(downed))return 'No wounded teammates.'
  if(point?.offMap&&['move','route','recon','slip','push','flankL','flankR','suppress','focus'].includes(id))return 'Aim inside the mission area.'
  const guard=sim.units[point?.id]
  if(id==='focus'&&(!point||!focusTarget(sim,sim.players[side],guard?.role==='guard'?guard:point))){
    return 'Aim at a visible or marked guard.'
  }
  return unavailable(id,pairs,point&&(id==='route'||id==='recon')?waypoint(sim.world,point):null)
}

// A small, visibility-tested cone helps with prone casualties and the scout.
// This is only used for orders. It never modifies weapon aiming.
function aimedAt(sim,p,u,yaw,pitch){
  const dx=u.x-p.x-(p.leanX||0),dz=u.z-p.z-(p.leanZ||0),s=Math.sin(yaw),c=Math.cos(yaw)
  const along=dx*s-dz*c
  if(along<=0||Math.abs(dx*c+dz*s)>.85)return false
  const h=up(p)+Math.tan(pitch)*along-up(u)
  return h> -eye(u)-.3&&h<.55&&seesTarget(sim.world,p,u,0)
}

// The full wheel and the one-click shortcut must send a medic to the same
// person. Capture a position and ID so a revive during selection is safe.
export function aimedCasualty(sim,side,yaw,pitch,target){
  const p=sim.players[side]
  let casualty=null
  for(const u of sim.friendlies){
    if(!downed(u)||!aimedAt(sim,p,u,yaw,pitch))continue
    if(!casualty||dist2(p,u)<dist2(p,casualty))casualty=u
  }
  if(!casualty||target.id!=null&&dist2(p,casualty)>=dist2(p,target))return null
  const {name,x,z,id}=casualty
  return {point:{x,z,id},label:'Revive '+name}
}

// A quick order and its HUD preview share the same recipient, target and
// verb. A protected fire rule is never overridden by a contextual attack.
export function quickOrder(sim,side,group,yaw,pitch){
  const p=sim.players[side],live=liveSoldiers(sim,side,group)
  if(!p.hp)return {reason:'Wait for a revive'}
  if(!live.length)return {reason:'No soldier available'}
  const orders=live.map(a=>sim.teams[side][groupOf(a)])
  const result=(id,point,label=actions[id][0])=>{
    const waiting=canStage(id)&&orders.some(o=>o.ready)
    const prefix=!waiting?'':orders.every(o=>o.ready)?'Stage ':'Split · '
    return {id,point,label:prefix+label,range:Math.round(dist(p,point))}
  }
  const target=lookPoint(sim,p,yaw,pitch)
  const casualty=aimedCasualty(sim,side,yaw,pitch,target)
  if(casualty)return result('help',casualty.point,casualty.label)
  if(target.id!=null){
    const g=sim.units[target.id]
    return quickFocus(sim,side,live,g)?result('focus',target):result('watch',target,'Watch guard')
  }
  const site=nearCase(sim,target,4)??nearCase(sim,p)
  const scout=sim.prisoner
  const assist=sim.map.teamRescue&&!sim.saved&&scout?.hp>0&&
    (aimedAt(sim,p,scout,yaw,pitch)||sim.nextInteraction(side)?.action==='needHelp')
  if(!assist&&!site&&target.offMap)return {reason:'Aim at terrain'}
  const goal=site?pos(site.x,site.z):assist?pos(scout.x,scout.z):waypoint(sim.world,target)
  if(!goal)return {reason:'Position blocked'}
  const blocked=new Set(live.filter(a=>!sim.world.nav.reachable(a,goal)).map(groupOf))
  if(live.every(a=>blocked.has(groupOf(a))))return {reason:'No route'}
  return result('move',goal,site?'Move to case':assist?'Move to scout':'Move here')
}
