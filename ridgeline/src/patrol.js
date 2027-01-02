import {ARMORY,issueGuard} from './arsenal.js'
import {equipGuard} from './kits.js'
import {dist2,point} from './world.js'

// Issue from the same static terrain on both peers. Favor posts that can
// actually watch a long approach. No marksmanship slot goes to a room.
function lanes(world,g){
  if(world.roomAt(g.x,g.z))return 0
  let clear=0
  for(const turn of [0,-.38,.38,-.78,.78,-1.25,1.25]){
    const end=point(g,g.heading+turn,52)
    if(Math.max(Math.abs(end.x),Math.abs(end.z))>=world.bound)continue
    // Probe the static footprint and ridge line. Editor drafts may not
    // have renderable building plans yet, so avoid baking collision meshes.
    if(world.trace(g,end,null,null,0,true,true)<=1)continue
    const h=world.height(g.x,g.z),rise=world.height(end.x,end.z)-h
    let blocked=false
    for(let i=1;i<10;i++){
      const q=point(g,g.heading+turn,5.2*i)
      if(world.height(q.x,q.z)>h+1.4+rise*i/10){blocked=true;break}
    }
    if(!blocked)clear++
  }
  return clear
}

// Limit marksmen per deployment, including delayed reserves. A compact
// engagement area with no long approaches favors short carbines instead.
export function issuePatrol(sim,guards=sim.guards,op=sim.map.operation){
  const {world}=sim
  if(!guards.length)return
  const count=guards.length
  const slots=guards.map((g,i)=>{
    const slot=op?.posts[i].slot??i
    if(op?.opposition==='rifles')return {g,gun:ARMORY[slot%2?'ak74':'ak47']}
    if(op?.opposition==='mobile')return {g,gun:ARMORY[slot%3?'aks':'ak74']}
    const open=lanes(world,g)
    const base=issueGuard(slot,op?8:count)
    const close=!open||world.bound<75
    const gun=close&&base.id==='ak74'?ARMORY.aks:base.id==='svd'?ARMORY.ak74:base
    const score=close||g.patrol?0:open+(g.lookout?10:0)+(base.id==='svd'?3:0)
    return {g,gun,score}
  })
  const limit=Math.min(3,Math.floor(count/8),Math.floor(world.bound/80))
  const nests=[]
  for(const post of slots.filter(v=>v.score>0).sort((a,b)=>b.score-a.score)){
    if(nests.length>=limit)break
    if(nests.some(g=>dist2(g,post.g)<75**2))continue
    post.gun=ARMORY.svd
    nests.push(post.g)
  }
  for(const {g,gun} of slots)equipGuard(g,gun)
}
