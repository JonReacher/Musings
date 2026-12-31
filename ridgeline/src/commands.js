import {groupName} from './squad.js'
import {actions,targeted,draftEdits,MAX_STOPS,sameRoute,canStage,stagedLabel,hasRoute,routeRule,canChangeStop} from './orders.js'
import {nearCase} from './intel.js'
import {beginReload} from './firing.js'
import {identify,clearSync,dropSyncPair} from './sync.js'
import {leaders,sanitizePoint,formations,roes,cycle,groupOf,eye,seesGuard,focusShot} from './sim.js'
import {pos,dist2,clamp,PI} from './world.js'
import {chooseMedic,clearShot,downed,up} from './combat.js'
import {coverSpot,flankPoint,waypoint} from './tactics.js'
import {throwGrenade} from './grenades.js'

const moves=['move','moveRoute','slip','push','flankL','flankR','cover']
const replaces=[...moves,'hold','follow','watch','suppress','focus']
const copyRoute=points=>points.map(({x,z,recon})=>recon?{x,z,recon:true}:{x,z})
export function liveSoldiers(sim,side,group){
  return sim.squads[side].filter(a=>a.hp>0&&(!group||groupOf(a)===group-1))
}
export function livePairs(sim,side,group){
  return sim.teams[side].filter((_,k)=>(!group||group===k+1)&&
    sim.squads[side].some(a=>groupOf(a)===k&&a.hp>0))
}
export function holdOrder(sim,side,group){
  const live=liveSoldiers(sim,side,group)
  return live.length&&live.every(a=>sim.teams[side][groupOf(a)].mode==='hold')?'follow':'hold'
}

export function quickFocus(sim,side,live,g){
  // A protected pair must never fire because the other pair can shoot.
  return !live.some(a=>['hold','sync'].includes(sim.teams[side][groupOf(a)].roe))&&
    live.some(a=>focusShot(sim.world,a,g)&&clearShot(sim,a,g,up(g)-.32))
}

function reachable(w,actors,points){
  return points.length&&actors.every(a=>w.nav.reachable(a,points[0]))&&
    points.every((p,i)=>i===0||w.nav.reachable(points[i-1],p))
}

function editDraft(w,o,actors,cmd,loc){
  if(cmd==='route'||cmd==='recon'){
    const stop=waypoint(w,loc)
    if(!stop)return 'That position is blocked'
    const prev=o.draft.at(-1)
    if(canChangeStop(o,cmd,stop)){
      if(cmd==='recon')prev.recon=true
      else delete prev.recon
      return ''
    }
    if(o.draft.length>=MAX_STOPS)return 'Six waypoints per route'
    if(prev&&dist2(prev,stop)<.25)return 'Choose a different waypoint'
    if(!reachable(w,prev?[prev]:actors,[stop]))return 'No route to that position'
    if(cmd==='recon')stop.recon=true
    o.draftRoe=routeRule(o)
    o.draft.push(stop)
  }else if(!o.draft.length&&!(cmd==='clearDraft'&&o.draftRoe))return 'No planned stops'
  else if(cmd==='undoPoint')o.draft.pop()
  else{o.draft=[];o.draftRoe=null}
  return ''
}

// Check a replacement before overwriting a valid standby order. Recheck on
// Execute because the soldiers and their available cover may have changed.
function planMove(sim,o,actors,cmd,loc,staged){
  const w=sim.world,from=actors[0],spots=[]
  let list=[]
  if(cmd==='moveRoute'){
    list=copyRoute(staged?.points||o.draft)
    if(!list.length)return {error:'Add a waypoint first'}
  }else if(cmd==='cover'){
    for(const a of actors){
      const spot=coverSpot(sim,a,loc,17,spots)
      spots.push(spot)
    }
    const first=spots.find(Boolean)
    if(!first)return {error:'No nearby cover from that direction'}
    list=[first]
  }else{
    const goal=w.safe(loc)
    if(!goal)return {error:'That position is blocked'}
    if(cmd==='flankL'||cmd==='flankR'){
      const via=flankPoint(w,from,goal,cmd==='flankR')
      if(via)list.push(via)
    }
    list.push(goal)
  }
  if(!reachable(w,actors,list))return {error:'No route to that position'}
  return {list,spots,roe:staged?.roe??routeRule(o)}
}

function startMove(o,actors,cmd,{list,spots,roe}){
  if(cmd==='moveRoute'){
    // An edited plan survives the execution of an older frozen copy, even
    // if the only change was the travel rule or a recon stop.
    if(sameRoute(o.draft,list)&&routeRule(o)===roe){o.draft=[];o.draftRoe=null}
    if(o.preSync!=null)o.preSync=roe
    else o.roe=roe
  }
  if(cmd==='slip'){o.sneak=true;o.roe='hold'}
  if(cmd==='push'){o.sneak=false;o.roe='free'}
  if(cmd==='cover')o.sneak=true
  o.points=list;o.mode='move';o.mark=null;o.cover=cmd==='cover';o.assault=cmd==='push'
  // If only one position is protected, leave the second soldier in place
  // instead of stacking both character models on the same spot.
  actors.forEach((a,i)=>{a.coverOrder=cmd==='cover'?spots[i]||pos(a.x,a.z):null})
}

function sendMedic(sim,side,group,p){
  const available=liveSoldiers(sim,side,group)
  if(!available.length){
    sim.message((group?groupName(sim,side,group):'Squad')+'  /  No soldier available',side)
    return false
  }
  let wounded=sim.friendlies.filter(downed)
  // A stale aimed order must not redirect a medic to a different casualty.
  if(p?.id!=null){
    const lead=sim.players[side],target=wounded.find(u=>u.id===p.id)
    if(!target||!sanitizePoint(p,sim.world.bound)||dist2(target,p)>3**2||!sim.world.visible(lead,target,eye(lead),eye(target))){
      sim.message('Aim at a visible wounded teammate',side)
      return false
    }
    wounded=[target]
  }
  if(!wounded.length){sim.message('No wounded teammates',side);return false}
  let rescuer,casualty,best=Infinity
  for(const v of wounded){
    const a=chooseMedic(sim,v,available)
    if(a&&dist2(a,v)<best){rescuer=a;casualty=v;best=dist2(a,v)}
  }
  if(!casualty){sim.message('No soldier can reach the casualty in time',side);return false}
  const assisting=available.find(a=>a.rescue===casualty.id)
  if(assisting){
    sim.message(assisting.name+' already assisting '+casualty.name,side)
    return true
  }
  rescuer.rescue=casualty.id;rescuer.routeTime=0;rescuer.shelter=null
  sim.message(rescuer.name+' moving to revive '+casualty.name,side)
  sim.emit('order',{side,cmd:'help',group:groupOf(rescuer)+1,actor:rescuer.id})
  sim.stats.commands++
  return true
}

export function focusTarget(sim,lead,loc){
  if(!loc)return null
  let target=null,nearest=8**2
  for(const g of sim.guards){
    // A point order picks the nearest guard. An identified target must never
    // jump to another guard, including when a staged order is executed later.
    if(loc.id!=null&&g.id!==loc.id)continue
    const d=dist2(loc,g)
    if(g.hp>0&&d<=nearest&&(g.known>0||seesGuard(sim.world,lead,g))){target=g;nearest=d}
  }
  return target
}

// Resolve intent in the authoritative simulation. A guest can press Down
// twice or change fire rules before the first state update arrives.
export const commandTypes=['reload','ammo','interact','order','standby','quick','toggleHold','identify','clearSync','planRoe',
  'swap','switch','vault','takedown','tag','tool','throw']
export function applyCommand(sim,side,type,args){
  const lead=sim.players[side]
  if(!lead||sim.status!=='live'||!Array.isArray(args)||!commandTypes.includes(type))return
  if(lead.transport!=null&&type!=='interact'){
    sim.message('Exit the jeep first',side)
    return false
  }
  if(type==='swap')return !args.length&&sim.swapWeapon(side)
  if(type==='reload'){sim.reload(side);return}
  if(type==='throw')return args.length===3&&throwGrenade(sim,lead,...args)
  if(type==='ammo')return !args.length&&beginReload(sim,lead,true)
  if(type==='tool'){
    const [yaw,pitch]=args
    if(args.length!==2||!Number.isFinite(yaw)||Math.abs(yaw)>2*PI||!Number.isFinite(pitch)||pitch< -1.37||pitch>1.29)return false
    return sim.useTool(side,yaw,pitch)
  }
  if(type==='interact'){sim.interact(side);return}
  if(type==='switch'){
    if(args[0]==null||Number.isSafeInteger(args[0]))return sim.switchSoldier(side,args[0])
    return false
  }
  if(type==='vault'||type==='takedown'||type==='tag'){
    const yaw=Number.isFinite(args[0])?clamp(args[0],-2*PI,2*PI):lead.yaw
    if(type==='vault')return sim.vault(side,yaw)
    if(type==='takedown')return sim.takedown(side,yaw)
    return sim.tag(side,yaw,Number.isFinite(args[1])?clamp(args[1],-1.37,1.29):lead.pitch)
  }
  const [group,id,p,queue]=args
  if(![0,1,2].includes(group))return
  if(type==='toggleHold')return sim.order(side,group,holdOrder(sim,side,group))
  if(type==='clearSync')return clearSync(sim,side,group)
  if(type==='planRoe'){
    if(typeof id!=='string'||!Object.hasOwn(roes,id))return false
    if(!sim.players[side].hp){sim.message('Wait for a revive to plan orders',side);return false}
    const pairs=livePairs(sim,side,group)
    if(!pairs.length){sim.message('No soldier available',side);return false}
    for(const o of pairs)o.draftRoe=id
    const who=pairs.length===2?'Squad':groupName(sim,side,sim.teams[side].indexOf(pairs[0])+1)
    sim.message(who+'  /  Travel · '+roes[id]+(pairs.some(o=>o.staged)?' · Staged orders unchanged':''),side)
    sim.emit('ping',{side})
    return true
  }
  const point=sanitizePoint(p,sim.world.bound)
  if(p?.id!=null){
    if(!point||!Number.isSafeInteger(p.id))return
    point.id=p.id
  }
  if(type==='identify')return identify(sim,side,group,point)
  return sim.order(side,group,id,point,queue===true,type)
}

export function issue(sim,side,group,cmd,p=null,queue=false,intent='order'){
  const lead=sim.players[side],loc=sanitizePoint(p,sim.world.bound)
  if(!lead||![0,1,2].includes(group)||typeof cmd!=='string'||!Object.hasOwn(actions,cmd)||cmd.startsWith('@'))return false
  if(targeted.includes(cmd)&&!loc)return false
  if(lead.hp<=0){sim.message('Wait for a revive to issue orders',side);return false}
  if(cmd==='focus'&&Number.isInteger(p.id))loc.id=p.id
  if(cmd==='move'&&queue)cmd='route'
  if(intent==='standby'&&!canStage(cmd))return false
  if(intent==='quick'&&(!['focus','move','help','watch'].includes(cmd)||!loc||
    cmd!=='move'&&!Number.isSafeInteger(p.id)))return false
  if(['mark','danger','rally','ready'].includes(cmd)){
    if(cmd==='ready'){sim.message(leaders[side]+' in position  /  Ready');sim.emit('ping',{side});return true}
    sim.ping(side,p,cmd);return true
  }
  if(cmd==='help')return sendMedic(sim,side,group,p)
  if(cmd==='go'){
    let count=0
    const executed=[0,0]
    const blocked=[]
    for(const leader of sim.players)for(const [k,t] of sim.teams[leader.side].entries()){
      const order=t.staged
      if(!order)continue
      const result=leader.hp>0?applyOrder(sim,leader.side,k+1,order.cmd,order.p,{executing:order,quick:order.quick}):{text:groupName(sim,leader.side,k+1)+' · Leader down'}
      if(result.voice){
        t.staged=null;t.ready=false;count++
        executed[leader.side]|=1<<k
      }else blocked.push(leaders[leader.side]+' '+result.text)
    }
    if(!count&&!blocked.length){
      const teams=sim.teams[side]
      const hint=teams.some(o=>o.ready)?'Give an order after Stand by.':
        teams.some(o=>o.draft.length)?'Use Move route for drafts.':'Use Stand by before an order.'
      sim.message('Nothing staged. '+hint,side)
      return false
    }
    const status=count?leaders[side]+'  /  Execute · '+count+(sim.coop?' soldier':' pair')+(count===1?'':'s'):'Cannot execute'
    sim.message(status+(blocked.length?'  /  '+blocked[0]+(blocked.length>1?' +'+(blocked.length-1):''):''))
    if(!count)return false
    sim.emit('order',{side:-1,cmd:'go',group:0,executed});return true
  }
  const result=applyOrder(sim,side,group,cmd,loc,{standby:intent==='standby',quick:intent==='quick'})
  if(result.voice)sim.emit('order',{side,group:result.recipient,requested:group,cmd:result.voice})
  sim.message(result.text,side)
  return !!result.voice
}

function applyOrder(sim,side,group,cmd,loc,{standby,executing,quick}){
  const selected=group?[group-1]:[0,1],teams=sim.teams[side]
  const alive=liveSoldiers(sim,side,group)
  const rule=cmd==='roe'&&alive.length?cycle(Object.keys(roes),teams[groupOf(alive[0])].roe):null
  const resume=alive.some(a=>hasRoute(teams[groupOf(a)])&&teams[groupOf(a)].paused)
  const target=cmd==='focus'?focusTarget(sim,sim.players[side],loc):null
  if(quick&&target&&!quickFocus(sim,side,alive,target))cmd='watch'
  const results=[]
  for(const k of selected){
    const o=teams[k],actors=alive.filter(a=>groupOf(a)===k)
    let label=actions[cmd][0],voice=cmd
    const reject=reason=>results.push({k,label:reason})
    if(!actors.length&&cmd!=='clear'){reject('No soldier available');continue}
    if(cmd==='focus'&&!target){reject('Aim at a visible or marked guard');continue}
    if(cmd==='pauseRoute'&&!hasRoute(o)){reject('No active route');continue}
    const move=moves.includes(cmd)?planMove(sim,o,actors,cmd,loc,executing):null
    if(move?.error){reject(move.error);continue}
    // Planning, staging and cancelling never reset a path, target or medic job.
    if(draftEdits.includes(cmd)){
      const pin=cmd==='recon'?nearCase(sim,loc,4)??loc:loc
      const error=editDraft(sim.world,o,actors,cmd,pin)
      if(error){reject(error);continue}
      label=o.draft.length?o.draft.length+' planned'+(cmd==='recon'?' · Recon':'')+' · '+roes[routeRule(o)]:cmd==='undoPoint'?'Last stop removed':'Draft cleared'
    }else if(cmd==='stage'){
      o.ready=true;o.staged=null;label='Next order waits for Execute'
    }else if(cmd==='clear'){
      o.ready=false;o.staged=null;label='Standby cleared'
    }else if((o.ready||standby)&&!executing){
      // Freeze the decision for All four together. Execute runs per pair,
      // so toggling again then could send the two pairs opposite orders.
      const resolved=cmd==='roe'?(rule==='hold'?'silent':rule):cmd
      o.staged={cmd:resolved,p:targeted.includes(cmd)?loc:null}
      if(cmd==='moveRoute'){o.staged.points=move.list;o.staged.roe=move.roe}
      if(cmd==='pauseRoute')o.staged.paused=!resume
      if(cmd==='focus'){
        o.staged.p={x:target.x,z:target.z,id:target.id}
        if(quick)o.staged.quick=true
      }
      o.ready=false;label=stagedLabel(o.staged)+' on standby';voice='stage'
      if(cmd==='moveRoute')label+=' · '+roes[move.roe]
    }else if(cmd==='pauseRoute'){
      o.paused=executing?.paused??!resume
      label=o.paused?'Route paused':'Route resumed'
      for(const a of actors)a.routeTime=0
    }else{
      // Confirming On my shot must not turn an assigned volley into open fire.
      const keepIDs=o.preSync!=null&&(cmd==='sync'||cmd==='roe'&&rule==='sync')
      if(!keepIDs&&['roe','free','return','silent','slip','push','suppress','focus'].includes(cmd))dropSyncPair(sim,side,k)
      if(move){
        startMove(o,actors,cmd,move)
        if(cmd==='moveRoute'){
          label+=' · '+roes[move.roe]
          if(o.staged?.cmd==='moveRoute'&&!executing)o.staged=null
        }
      }
      else switch(cmd){
        case 'follow':case 'hold':
          o.mode=cmd;o.points=[];o.mark=null;o.staged=null;o.ready=false;break
        case 'watch':case 'suppress':
          o.mode=cmd;o.points=[];o.mark=loc;o.until=sim.time+7;label=cmd==='watch'?'Watching sector':'Suppressing for 7 s';break
        case 'focus':
          o.mode='focus';o.target=target.id;o.mark=pos(target.x,target.z);o.points=[];o.roe='hold';target.known=Math.max(target.known,10)
          if(sim.intel&&!actors.some(a=>focusShot(sim.world,a,target)&&clearShot(sim,a,target,up(target)-.32)))
            label='Focus · Waiting for a clear shot'
          break
        case 'roe':case 'free':case 'return':case 'silent':case 'sync':
          o.roe=cmd==='roe'?rule:cmd==='silent'?'hold':cmd;label=roes[o.roe]
          if(o.mode==='recon'&&!keepIDs)o.reconRule=o.roe
          voice=o.roe==='hold'?'silent':o.roe
          if(o.mode==='focus'||o.mode==='suppress'){o.mode='hold';o.mark=null}
          break
        case 'line':case 'column':case 'wedge':o.formation=cmd;label=formations[cmd]+' on follow';break
        case 'tight':case 'normal':case 'spread':o.spacing=cmd==='tight'?.64:cmd==='normal'?1:1.55;break
        case 'sneak':case 'match':o.sneak=cmd==='sneak';break
        default:reject('Order unavailable');continue
      }
      if(replaces.includes(cmd)){
        o.paused=false;o.completed=0;o.reconRule=null;o.reconUntil=0
        if(o.mode!=='move')o.cover=o.assault=false
      }
      if(o.mode==='move'||['follow','column','line','wedge','tight','normal','spread'].includes(cmd))o.deployed=true
      for(const a of sim.squads[side])if(groupOf(a)===k){
        if(cmd==='match'||cmd==='push')a.startLow=false
        if(['roe','return','silent','sync','free'].includes(cmd)){a.target=null;a.aimTarget=null;a.aim=false}
        if(replaces.includes(cmd)){
          a.rescue=null;a.shelter=null;a.routeTime=0;a.path=[];a.target=null;a.aimTarget=null;a.aim=false
          if(cmd!=='cover')a.coverOrder=null
        }
      }
    }
    results.push({k,label,voice})
  }
  // The map has a single notification slot. Report partial success and split
  // standby orders together, prioritizing the immediate action on the radio.
  const changed=results.filter(r=>r.voice)
  const voice=(changed.find(r=>r.voice!=='stage')||changed[0])?.voice
  const answering=changed.filter(r=>r.voice===voice)
  const recipient=answering.length===1?answering[0].k+1:group
  const text=results.every(r=>r.label===results[0].label)?
    (group?groupName(sim,side,group):'Squad')+'  /  '+results[0].label:
    results.map(r=>groupName(sim,side,r.k+1)+' · '+r.label).join('  /  ')
  if(voice)sim.stats.commands++
  return {text,voice,recipient}
}
