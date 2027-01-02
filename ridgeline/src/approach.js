// Resolve the playable copy only. Both peers can derive the same approaches
// before the first snapshot, independently of the host's combat random stream.
import {actors,at,bearing,deploymentWorld,dist,dist2,edgeDist,item,point,pos,rng,roadDist,round,Scenario,World} from './world.js'
import {nearWater} from './water.js'
import {ENEMY_RANGE} from './engagement.js'

// The safety test uses the same heading and initial wedge as Mission.
export const offset=(p,rgt,back,h)=>pos(p.x+Math.cos(h)*rgt-Math.sin(h)*back,p.z+Math.sin(h)*rgt+Math.cos(h)*back)
export function formationPoint(p,j,heading,spacing=1){
  const side=j<2?-1:1
  return offset(p,side*(j%2?4.1:2.2)*spacing,(j%2?4.8:2.4)*spacing,heading)
}

export function startHeading(map,p){
  const plan=map.operation
  const goal=map.battlefield?.points[1]??(plan?.story?at(map,'extract'):plan?
    plan.stages[0].goals.find(g=>!g.optional):map.collectIntel?map.intel[0]:at(map,'prisoner'))
  return p.heading??bearing(p,goal)
}
export function startSlot(p,j,yaw,coop){
  return coop||j%2===0?offset(p,j===0?-3.2:3.2,-4.45,yaw):formationPoint(p,j,yaw)
}

function opposition(map){
  const threats=[],sites=[],battle=map.battlefield
  function add(p,spread=0,height=1.62){
    threats.push({x:p.x,z:p.z,spread,height})
    if(p.to)add(p.to)
  }
  for(const [i,o] of map.items.filter(o=>actors.includes(o.k)).entries()){
    if(map.operation?.posts[i].stage||battle?.territory&&!map.forces)continue
    add(o)
    if(!sites.some(p=>dist2(p,o)<55**2))sites.push(o)
  }
  if(map.forces){
    for(const g of map.forces.groups)if(g.enabled&&g.faction==='enemy'){
      sites.push(g.area)
      if(g.posts)for(const p of g.posts)add(p)
      else if(g.start)for(const p of g.starts)add(p,10)
    }
  }else if(battle){
    sites.push(...battle.points)
    if(battle.territory){
      for(const p of battle.territory.sides[1].starts)add(p,10)
    }else{
      const base=battle.bases[1]
      for(const p of battle.points)add({x:p.x+(base.x-p.x)*.32,z:p.z+(base.z-p.z)*.56},14)
    }
  }
  for(const v of battle?.vehicles??[])if(v.f===1&&!v.delay)add(v.from,0,v.kind==='heli'?22:2.2)
  return {threats,sites}
}

// Leave a run-in beyond rifle range even in clear weather. A compact field
// can instead use a reverse slope or solid cover that hides the whole wedge.
function insertion(w,start,other,threats){
  const rear=bearing(threats.reduce((a,b)=>dist2(a,start)<dist2(b,start)?a:b),start)
  function safe(p,margin=20){
    let wedge
    for(const t of threats){
      const d=dist(p,t)-t.spread
      if(d>ENEMY_RANGE+margin)continue
      if(d<38||t.spread&&margin>8)return false
      if(!wedge){
        const yaw=start.heading??startHeading(w.map,p)
        wedge=[p,...[0,1,2,3].map(j=>w.safe(startSlot(p,j,yaw,false))??p)]
      }
      if(wedge.some(q=>w.visible(t,q,t.height,1.75)))return false
    }
    return true
  }
  if(safe(start))return
  for(const margin of [20,8])for(let r=6;r<=Math.min(210,w.bound*2);r+=6){
    for(let j=0;j<24;j++){
      const p=point(start,rear+(j%2?1:-1)*Math.ceil(j/2)*Math.PI/12,r)
      p.x=round(p.x);p.z=round(p.z)
      if(Math.max(Math.abs(p.x),Math.abs(p.z))>w.bound-7||dist2(p,other)<7**2||
        w.blocked(p.x,p.z,1)||w.roomAt(p.x,p.z)||nearWater(w.terrain.waters,p.x,p.z,3)||
        !safe(p,margin)||!w.nav.reachable(start,p))continue
      Object.assign(start,p)
      return
    }
  }
}

// Supplement bare approaches only. Keep some lanes exposed across the
// field, and leave authored roads, doors, vehicles and all mission pins free.
function approaches(w,starts,sites){
  const {map}=w,extra=[],random=rng(map.seed^0x8ad9)
  const pins=[...map.items,...(map.operation?.stages.flatMap(s=>s.goals)??[])]
  if(map.operation?.rally)pins.push(map.operation.rally)
  for(const g of [...(map.forces?.groups??[]),...(map.battlefield?.territory?.sides??[])]){
    pins.push(...(g.posts??g.starts),...(g.gates??[]),...(g.route??[]),...(g.destinations??[]))
  }
  const lanes=map.battlefield?.vehicles??[]
  for(const site of sites)for(const start of starts){
    const yaw=bearing(site,start),length=dist(site,start)
    if(length<65||random()<.2||extra.length>=36)continue
    const end=point(site,yaw,Math.min(95,length-9)),near=point(site,yaw,18)
    const onLane=p=>edgeDist(near,end,p.x,p.z)<14
    let cover=w.solids.filter(s=>s.h>=1.15&&Math.max(s.w,s.d)>=1.6&&onLane(s)).length+extra.filter(onLane).length
    for(let j=0;j<18&&cover<3;j++){
      const along=24+(j%3+random()*.65)*(Math.min(92,length-10)-24)/3
      const p=point(point(site,yaw,along),yaw+Math.PI/2,(random()<.5?-1:1)*(4+random()*8))
      if(roadDist(map.roads,p.x,p.z)<5||nearWater(w.terrain.waters,p.x,p.z,3)||
        w.blocked(p.x,p.z,4)||w.roomAt(p.x,p.z,4)||w.solids.some(s=>p.x>s.left-5&&p.x<s.right+5&&p.z>s.top-5&&p.z<s.bottom+5)||
        pins.some(q=>dist2(p,q)<8**2||q.to&&dist2(p,q.to)<8**2)||
        lanes.some(v=>edgeDist(v.from,v.to,p.x,p.z)<7)||extra.some(q=>dist2(q,p)<12**2)||
        !w.nav.reachable(start,p))continue
      extra.push(item('rock',round(p.x),round(p.z),j%4,round(.74+random()*.21)))
      cover++
    }
  }
  return extra
}

export function playWorld(source,selection,coop=false){
  const input=source instanceof Scenario?Object.assign(new Scenario(source.name,source.seed,source.terrain),
    source,{items:source.items.map(o=>({...o}))}):source
  const w=deploymentWorld(input,selection,coop),{map}=w
  const {threats,sites}=opposition(map)
  const starts=['alpha','bravo'].map(k=>at(map,k))
  if(threats.length)for(const [i,p] of starts.entries())insertion(w,p,starts[1-i],threats)
  const extra=approaches(w,starts,sites)
  if(!extra.length)return w
  map.items.push(...extra)
  return new World(map)
}
