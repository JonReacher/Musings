import {actions,targeted} from './orders.js'
import {groups, leaders, sanitizePoint, formations, roes, cycle, groupOf, eye} from './sim.js'
import {pos,dist,dist2,bearing,point,clamp,PI} from './world.js'

// Pick nearby cover which actually breaks line of sight, preferring a short route.
function coverSpot(sim,origin,danger){
  const world=sim.world, dir=bearing(danger,origin)
  let best=null,score=1e6
  for(const s of world.solids){
    if(s.h<1.35||dist2(s,origin)>17**2)continue
    for(let i=-1;i<=1;i++){
      const h=dir+i*.68
      const d=Math.min(s.w*.5/Math.abs(Math.sin(h)||.0001),s.d*.5/Math.abs(Math.cos(h)||.0001))
      const p=world.safe(point(s,h,d+.78))
      if(!p||world.visible(danger,p,1.65,.95))continue
      const ds=dist(origin,p)+dist(p,danger)*.045
      if(ds<score&&world.nav.path(origin,p).length){score=ds;best=p}
    }
  }
  return best
}
function flank(sim,from,goal,right){
  const d=dist(from,goal)
  const mid=point(from,bearing(from,goal),d*.52)
  const side=point(mid,bearing(from,goal)+(right?1:-1)*PI/2,clamp(d*.41,7,21))
  return sim.world.safe(side)
}
const pairs=g=>g===0?[0,1]:[g-1]
function addRoute(sim,group,o,cmd,loc,side,k,queue){
  const actors=sim.squads[side].filter(a=>a.hp>0&&groupOf(a)===k)
  const from=actors[0]
  if(!from)return false
  const append=(queue||cmd==='route')&&o.mode==='move'
  const start=append?o.points.at(-1)||from:from
  const list=append?[...o.points]:[]
  const goal=cmd==='cover'?coverSpot(sim,from,loc):sim.world.safe(loc)
  if(!goal){sim.message(cmd==='cover'?'No nearby cover in that direction':'That position is blocked',side);return false}
  if(cmd==='flankL'||cmd==='flankR'){
    const via=flank(sim,start,goal,cmd==='flankR')
    if(via)list.push(via)
  }
  list.push(goal)
  if(list.length>6){sim.message('Six waypoints per pair',side);return false}
  let prev=start
  for(let i=append?o.points.length:0;i<list.length;i++){
    if(!sim.world.nav.path(prev,list[i]).length){sim.message('No route to that position',side);return false}
    prev=list[i]
  }
  if(cmd==='slip'){o.sneak=true;o.roe='hold'}
  if(cmd==='push'){o.sneak=false;o.roe='free'}
  if(cmd==='cover')o.sneak=true
  o.points=list;o.mode='move';o.mark=null;o.cover=cmd==='cover'
  return true
}
export function issue(sim,side,group,cmd,p=null,queue=false,executing=false){
  const lead=sim.players[side],loc=sanitizePoint(p)
  if(!lead||lead.hp<=0||![0,1,2].includes(group)||!Object.hasOwn(actions,cmd)||cmd.startsWith('@'))return false
  if(targeted.includes(cmd)&&!loc)return false
  const selected=pairs(group)
  const first=sim.teams[side][selected[0]]
  const rule=cycle(Object.keys(roes),first.roe)
  let label=actions[cmd][0]
  if(['mark','danger','rally','ready'].includes(cmd)){
    if(cmd==='ready'){sim.message(leaders[side]+' in position  /  Ready');sim.emit('ping',{side});return true}
    sim.ping(side,p,cmd);return true
  }
  if(cmd==='go'){
    let count=0
    for(const leader of sim.players)for(const [k,t] of sim.teams[leader.side].entries()){
      if(!t.staged)continue
      const {cmd,p,queue}=t.staged
      t.staged=null;t.ready=false
      if(issue(sim,leader.side,k+1,cmd,p,queue,true))count++
    }
    sim.message(leaders[side]+'  /  Execute'+(count?'  ·  '+count+' pairs':' now'))
    sim.emit('order',{side:-1,cmd:'go',group:0});return true
  }
  if(cmd==='help'){
    const available=sim.squads[side].filter(a=>a.hp>0&&selected.includes(groupOf(a)))
    const wounded=sim.friendlies.filter(a=>a.hp<=0)
    let rescuer,casualty,best=Infinity
    for(const a of available)for(const v of wounded)if(dist2(a,v)<best){rescuer=a;casualty=v;best=dist2(a,v)}
    if(!casualty){sim.message(available.length?'No wounded teammates':'No soldier available',side);return false}
    rescuer.rescue=casualty.id;rescuer.routeTime=0;rescuer.medTime=0
    sim.message('Medic heading to casualty',side);sim.emit('order',{side,cmd,group});sim.stats.commands++;return true
  }
  let changed=false,staging=false
  for(const k of selected){
    const o=sim.teams[side][k]
    if(!sim.squads[side].some(a=>groupOf(a)===k&&a.hp>0))continue
    if(o.ready&&!executing&&cmd!=='stage'&&cmd!=='clear'){
      o.staged={cmd,p:loc,queue:!!queue};o.ready=false
      label=actions[cmd][0]+' on standby';changed=true;staging=true;continue
    }
    if(['follow','move','push','slip','route','flankL','flankR','cover','column','line','wedge','tight','normal','spread'].includes(cmd))o.deployed=true
    switch(cmd){
      case 'stage':o.ready=true;o.staged=null;label='Next order waits for Execute';break
      case 'clear':o.ready=false;o.staged=null;label='Standby cleared';break
      case 'follow':case 'hold':
        o.mode=cmd;o.points=[];o.mark=null;o.staged=null;o.ready=false;break
      case 'route':case 'move':case 'slip':case 'push':case 'flankL':case 'flankR':case 'cover':
        if(!addRoute(sim,group,o,cmd,loc,side,k,queue))continue
        if(queue||cmd==='route')label='Waypoint added'
        if(cmd==='move'&&!queue)label='Moving'
        break
      case 'watch':case 'suppress':
        o.mode=cmd;o.points=[];o.mark=loc;o.until=sim.time+7;label=cmd==='watch'?'Watching sector':'Suppressing for 7 s';break
      case 'focus':{
        let target=null,nearest=8**2
        for(const g of sim.guards){
          const d=dist2(loc,g)
          if(g.hp>0&&d<=nearest&&(g.known>0||sim.world.visible(lead,g,eye(lead)))){target=g;nearest=d}
        }
        if(!target){sim.message('Aim at a visible or marked guard',side);return false}
        o.mode='focus';o.target=target.id;o.mark=pos(target.x,target.z);o.points=[];o.roe='hold';target.known=10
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
    for(const a of sim.squads[side])if(groupOf(a)===k){
      a.routeTime=0;a.path=[];a.target=null
      if(cmd==='match')a.startLow=false
      if(['hold','follow','move','watch','suppress','focus','flankL','flankR','push','slip','cover'].includes(cmd))a.rescue=null
    }
    changed=true
  }
  if(!changed){if(!selected.some(k=>sim.squads[side].some(a=>groupOf(a)===k&&a.hp>0)))sim.message('No soldier available',side);return false}
  sim.stats.commands++
  if(!executing){
    sim.emit('order',{side,group,cmd:staging?'stage':cmd})
    sim.message((group?groups[group]:'Squad')+'  /  '+label,side)
  }
  return true
}
