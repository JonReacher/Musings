const states=['Rangers','Hostiles']
const actions={capture:'Capture',defend:'Defend',advance:'Advance to',recover:'Retake',respond:'Respond at',resupply:'Resupply at'}
const incidents={
  breakthrough:'Armored breakthrough',overrun:'Position overrun',emergency:'Reinforcements',
  crash:'Helicopter down',barrage:'Artillery',convoy:'Armored convoy',counterattack:'Counterattack',
  outage:'Power outage',smoke:'Smoke',resupply:'Ammo shortage',contested:'Contested'
}
const name=p=>p.name.replace(/\s+/g,' ')
export function fieldTask(b,time){
  const t=b?.task
  if(!t||t.until<=time)return
  const point=b.points[t.point]
  return {point,title:actions[t.kind]+' '+name(point),active:t.status==='active'}
}
function notice(b,time){
  const {incident:i,task:t}=b,goal=fieldTask(b,time),parts=[]
  if(i&&i.until>time){
    const where=goal&&i.point===t.point?'':' at '+name(b.points[i.point])
    parts.push(incidents[i.kind]+where)
  }
  if(goal){
    parts.push(goal.title)
    if(goal.active){
      if(t.kind==='respond'||t.kind==='resupply')parts.push('Hold 3s with 1 soldier')
      parts.push(Math.floor(t.progress*100)+'%',Math.ceil(t.until-time)+'s left')
    }else parts.push(t.status==='secured'?'Secured':'Lost')
  }
  return parts.length?'\n'+parts.join('  ·  '):''
}
export const territoryLegend='<div class="legend row wrap"><span class="orange">◯ Control zone</span><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>'
export function territoryBrief({ratio,hold,minimum,timeLimit,resolution}){
  const floor=minimum>1?' At least '+minimum+' soldiers must hold the zone.':''
  const clock=timeLimit?' After '+timeLimit+' s, '+(resolution==='majority'?'the larger force inside wins. A tie is a draw.':'the battle ends in a draw.'):''
  return 'Keep a '+ratio+':1 infantry advantage inside the ring for '+hold+' s. Either side can win.'+floor+clock
}
export function territoryForces({sides},forces){
  if(forces)sides=forces.groups.filter(g=>g.enabled&&g.policy==='territorial')
  if(!sides)return ''
  return sides.map(({start,reserve,cap,wave,interval,faction,includeSquads},i)=>{
    const enemy=faction?faction==='enemy':i,title=enemy?'Enemy':'Friendly'
    const arrival=reserve?'Up to '+Math.min(reserve,wave)+' every '+interval+' s':'No reinforcement waves'
    return '<div class="row"><div><strong class="'+(enemy?'red':'sea')+'">'+title+' · '+start+' starting + '+reserve+
      ' reserves</strong><p>'+arrival+' · '+cap+' active at most'+(includeSquads?' including your squads':'')+'</p></div></div>'
  }).join('')
}
export function territoryStatus(sim){
  const {leader,held,counts}=sim.territory
  if(leader===-1)return !counts[0]&&!counts[1]?'Zone empty':counts[0]&&counts[1]?'City contested':'Below minimum'
  const seconds=Math.max(0,Math.ceil(sim.map.battlefield.territory.hold-held-1e-8))
  return (leader?'Enemy':'Friendly')+' superiority · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
// One small readout replaces both the three-point strip and rescue orders.
// Widths come from the host's eligible counts, never from interpolated poses.
function territoryStrip(sim,node){
  const {counts:[ours,theirs],reserves,leader}=sim.territory,total=ours+theirs
  if(node.className!=='territory'){
    node.className='territory'
    node.innerHTML='<strong></strong><div><span class="sea"></span><span class="red"></span></div><i></i><div></div><small></small>'
  }
  const [status,forces,bar,stock,incident]=node.children
  const write=(el,t)=>{if(el.textContent!==t)el.textContent=t}
  status.className=leader===-1?'orange':leader?'red':'sea'
  write(status,territoryStatus(sim))
  write(forces.firstChild,'Friendly '+ours)
  write(forces.lastChild,theirs+' Enemy')
  bar.style.background=total?'linear-gradient(to right,var(--sea) '+100*ours/total+'%,var(--red) 0)':'#81918970'
  write(stock,(sim.forces?'Field reserves  ':'Reserves  ')+reserves[0]+'  /  '+reserves[1])
  const {timeLimit}=sim.map.battlefield.territory
  const remaining=Math.max(0,Math.ceil(timeLimit-sim.time))
  const clock=timeLimit?'Limit '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):''
  write(incident,[clock,notice(sim.battlefield,sim.time).trim()].filter(Boolean).join(' · '))
}
export function showFront(sim,node,level='full'){
  const b=sim.battlefield
  if(!b||!level||sim.notebook||sim.forces&&!sim.map.battlefield){node.hidden=true;return}
  // A preset change or a temporary reveal must be visible immediately,
  // even between updates of the battle clock.
  if(!node.hidden&&b.stripLevel===level&&sim.time<b.nextStrip)return
  b.stripLevel=level;b.nextStrip=sim.time+.25;node.hidden=false
  const count=f=>b.teams[f].reduce((n,u)=>n+Number(u.hp>0),0)
  if(level==='simple'){
    const task=fieldTask(b,sim.time)
    const text=sim.territory?territoryStatus(sim)+'   '+sim.territory.counts.join(' / '):
      task?.active?task.title+' · '+Math.ceil(b.task.until-sim.time)+'s':
        'Rangers '+count(0)+'   /   Hostiles '+count(1)
    node.className=sim.territory?'simple zone':'simple'
    if(node.textContent!==text)node.textContent=text
    return
  }
  if(sim.territory)return territoryStrip(sim,node)
  if(node.className)node.className=''
  const labels=b.points.map(p=>{
    const side=states[p.owner]
    return name(p)+' '+(side?['▲','▼'][p.owner]:'◇')
  })
  const phase=b.director?({lull:'Regroup',rally:'Reinforcing',contact:'Contact',surge:'Offensive'})[b.director.phase]+'   /   ':''
  const text=phase+'Rangers '+count(0)+'   /   '+labels.join('   ·   ')+'   /   Hostiles '+count(1)+notice(b,sim.time)
  if(text!==node.textContent)node.textContent=text
}
