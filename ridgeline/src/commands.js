import {actions,targeted,draftEdits,MAX_STOPS,sameRoute} from './orders.js'
import {groups,leaders,sanitizePoint,formations,roes,cycle,groupOf,eye} from './sim.js'
import {pos,dist2} from './world.js'
import {chooseMedic,downed} from './combat.js'
import {coverSpot,flankPoint,waypoint} from './tactics.js'

const moves=['move','moveRoute','slip','push','flankL','flankR','cover']
const replaces=[...moves,'hold','follow','watch','suppress','focus']
const copyRoute=points=>points.map(p=>pos(p.x,p.z))
function reachable(w,actors,points){
  return points.length&&actors.every(a=>w.nav.reachable(a,points[0]))&&
    points.every((p,i)=>i===0||w.nav.reachable(points[i-1],p))
}

function editDraft(w,o,actors,cmd,loc){
  if(cmd==='route'){
    if(o.draft.length>=MAX_STOPS)return 'Six waypoints per pair'
    const stop=waypoint(w,loc)
    if(!stop)return 'That position is blocked'
    const prev=o.draft.at(-1)
    if(prev&&dist2(prev,stop)<.25)return 'Choose a different waypoint'
    if(!reachable(w,prev?[prev]:actors,[stop]))return 'No route to that position'
    o.draft.push(stop)
  }else if(!o.draft.length)return 'No planned stops'
  else if(cmd==='undoPoint')o.draft.pop()
  else o.draft=[]
  return ''
}

function startMove(sim,o,actors,cmd,loc,staged){
  const w=sim.world,from=actors[0],spots=[]
  let list=[]
  if(cmd==='moveRoute'){
    list=copyRoute(staged?.points||o.draft)
    if(!list.length)return 'Add a waypoint first'
  }else if(cmd==='cover'){
    for(const a of actors){
      const spot=coverSpot(sim,a,loc,17,spots)
      spots.push(spot)
    }
    const first=spots.find(Boolean)
    if(!first)return 'No nearby cover from that direction'
    list=[first]
  }else{
    const goal=w.safe(loc)
    if(!goal)return 'That position is blocked'
    if(cmd==='flankL'||cmd==='flankR'){
      const via=flankPoint(w,from,goal,cmd==='flankR')
      if(via)list.push(via)
    }
    list.push(goal)
  }
  if(!reachable(w,actors,list))return 'No route to that position'
  if(cmd==='moveRoute'&&sameRoute(o.draft,list))o.draft=[]
  if(cmd==='slip'){o.sneak=true;o.roe='hold'}
  if(cmd==='push'){o.sneak=false;o.roe='free'}
  if(cmd==='cover')o.sneak=true
  o.points=list;o.mode='move';o.mark=null;o.cover=cmd==='cover';o.assault=cmd==='push'
  // If only one position is protected, leave the second soldier in place
  // instead of stacking both character models on the same spot.
  actors.forEach((a,i)=>{a.coverOrder=cmd==='cover'?spots[i]||pos(a.x,a.z):null})
  return ''
}

function sendMedic(sim,side,selected){
  const available=sim.squads[side].filter(a=>a.hp>0&&selected.includes(groupOf(a)))
  const wounded=sim.friendlies.filter(downed)
  if(!wounded.length)return 'No wounded teammates'
  let rescuer,casualty,best=Infinity
  for(const v of wounded){
    const a=chooseMedic(sim,v,available)
    if(a&&dist2(a,v)<best){rescuer=a;casualty=v;best=dist2(a,v)}
  }
  if(!casualty)return 'No soldier can reach the casualty in time'
  rescuer.rescue=casualty.id;rescuer.routeTime=0;rescuer.shelter=null
  return ''
}

export function issue(sim,side,group,cmd,p=null,queue=false,executing=null){
  const lead=sim.players[side],loc=sanitizePoint(p)
  if(!lead||lead.hp<=0||![0,1,2].includes(group)||typeof cmd!=='string'||!Object.hasOwn(actions,cmd)||cmd.startsWith('@'))return false
  if(targeted.includes(cmd)&&!loc)return false
  if(cmd==='move'&&queue)cmd='route'
  const selected=group?[group-1]:[0,1],teams=sim.teams[side]
  const rule=cycle(Object.keys(roes),teams[selected[0]].roe)
  let label=actions[cmd][0]
  if(['mark','danger','rally','ready'].includes(cmd)){
    if(cmd==='ready'){sim.message(leaders[side]+' in position  /  Ready');sim.emit('ping',{side});return true}
    sim.ping(side,p,cmd);return true
  }
  if(cmd==='go'){
    let count=0
    for(const leader of sim.players)for(const [k,t] of sim.teams[leader.side].entries()){
      const order=t.staged
      if(!order)continue
      if(issue(sim,leader.side,k+1,order.cmd,order.p,false,order)){
        t.staged=null;t.ready=false;count++
      }
    }
    if(!count){sim.message('No staged orders ready. Use Move route for planned stops.',side);return false}
    sim.message(leaders[side]+'  /  Execute · '+count+(count===1?' pair':' pairs'))
    sim.emit('order',{side:-1,cmd:'go',group:0});return true
  }
  if(cmd==='help'){
    const error=sendMedic(sim,side,selected)
    if(error){sim.message(error,side);return false}
    sim.message('Medic heading to casualty',side);sim.emit('order',{side,cmd,group});sim.stats.commands++;return true
  }
  const changed=[],failures=[]
  const resume=selected.some(k=>teams[k].mode==='move'&&teams[k].paused)
  let staging=false
  for(const k of selected){
    const o=teams[k],actors=sim.squads[side].filter(a=>groupOf(a)===k&&a.hp>0)
    const reject=reason=>failures.push((group?'':'Pair '+(k+1)+' · ')+reason)
    if(!actors.length){reject('No soldier available');continue}
    // Planning, staging and cancelling never reset a path, target or medic job.
    if(draftEdits.includes(cmd)){
      const error=editDraft(sim.world,o,actors,cmd,loc)
      if(error){reject(error);continue}
      label=o.draft.length?o.draft.length+' planned · Move route to start':'Draft cleared'
    }else if(cmd==='stage'){
      o.ready=true;o.staged=null;label='Next order waits for Execute'
    }else if(cmd==='clear'){
      o.ready=false;o.staged=null;label='Standby cleared'
    }else if(o.ready&&!executing){
      if(cmd==='moveRoute'&&!o.draft.length){reject('Add a waypoint first');continue}
      o.staged={cmd,p:targeted.includes(cmd)?loc:null}
      if(cmd==='moveRoute')o.staged.points=copyRoute(o.draft)
      o.ready=false;label=actions[cmd][0]+' on standby';staging=true
    }else if(cmd==='pauseRoute'){
      if(o.mode!=='move'||!o.points.length){reject('No active route');continue}
      o.paused=executing?!o.paused:!resume
      label=o.paused?'Route paused':'Route resumed'
      for(const a of actors)a.routeTime=0
    }else{
      if(moves.includes(cmd)){
        const error=startMove(sim,o,actors,cmd,loc,executing)
        if(error){reject(error);continue}
      }else switch(cmd){
        case 'follow':case 'hold':
          o.mode=cmd;o.points=[];o.mark=null;o.staged=null;o.ready=false;break
        case 'watch':case 'suppress':
          o.mode=cmd;o.points=[];o.mark=loc;o.until=sim.time+7;label=cmd==='watch'?'Watching sector':'Suppressing for 7 s';break
        case 'focus':{
          let target=null,nearest=8**2
          for(const g of sim.guards){
            const d=dist2(loc,g)
            if(g.hp>0&&d<=nearest&&(g.known>0||sim.world.visible(lead,g,eye(lead)))){target=g;nearest=d}
          }
          if(!target){reject('Aim at a visible or marked guard');continue}
          o.mode='focus';o.target=target.id;o.mark=pos(target.x,target.z);o.points=[];o.roe='hold';target.known=Math.max(target.known,10)
          break
        }
        case 'roe':case 'free':case 'return':case 'silent':case 'sync':
          o.roe=cmd==='roe'?rule:cmd==='silent'?'hold':cmd;label=roes[o.roe]
          if(o.mode==='focus'||o.mode==='suppress'){o.mode='hold';o.mark=null}
          break
        case 'line':case 'column':case 'wedge':o.formation=cmd;label=formations[cmd]+' on follow';break
        case 'tight':case 'normal':case 'spread':o.spacing=cmd==='tight'?.64:cmd==='normal'?1:1.55;break
        case 'sneak':case 'match':o.sneak=cmd==='sneak';break
        default:return false
      }
      if(replaces.includes(cmd)){
        o.paused=false;o.completed=0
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
    changed.push(k)
  }
  for(const reason of failures)sim.message(reason,side)
  if(!changed.length)return false
  sim.stats.commands++
  if(!executing){
    const recipient=changed.length===2?0:changed[0]+1
    sim.emit('order',{side,group:recipient,cmd:staging?'stage':cmd})
    sim.message((recipient?groups[recipient]:'Squad')+'  /  '+label,side)
  }
  return true
}
