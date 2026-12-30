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
export function showFront(sim,node){
  const b=sim.battlefield
  if(!b){node.hidden=true;return}
  if(sim.time<b.nextStrip)return
  b.nextStrip=sim.time+.25;node.hidden=false
  const count=f=>b.teams[f].reduce((n,u)=>n+Number(u.hp>0),0)
  const labels=b.points.map(p=>{
    const side=states[p.owner]
    return name(p)+' '+(side?['▲','▼'][p.owner]:'◇')
  })
  const phase=b.director?({lull:'Regroup',rally:'Reinforcing',contact:'Contact',surge:'Offensive'})[b.director.phase]+'   /   ':''
  const text=phase+'Rangers '+count(0)+'   /   '+labels.join('   ·   ')+'   /   Hostiles '+count(1)+notice(b,sim.time)
  if(text!==node.textContent)node.textContent=text
}
