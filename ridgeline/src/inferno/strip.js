const states=['Rangers','Hostiles']
export function showFront(sim,node){
  const b=sim.battlefield
  if(!b){node.hidden=true;return}
  if(sim.time<b.nextStrip)return
  b.nextStrip=sim.time+.25;node.hidden=false
  const count=f=>b.teams[f].reduce((n,u)=>n+Number(u.hp>0),0)
  const labels=b.points.map(p=>{
    const side=states[p.owner]
    return p.name+' '+(side?['▲','▼'][p.owner]:'◇')
  })
  const phase=b.director?({lull:'Regroup',rally:'Reinforcing',contact:'Contact',surge:'Offensive'})[b.director.phase]+'   /   ':''
  const text=phase+'Rangers '+count(0)+'   /   '+labels.join('   ·   ')+'   /   Hostiles '+count(1)
  if(text!==node.textContent)node.textContent=text
}
