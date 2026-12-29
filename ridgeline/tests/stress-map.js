import {dist2,emptyMap,item,MAX_GUARDS,LEGACY_ITEMS,pos,rng} from '../src/world.js'

// Retain the original 640-object benchmark. Crossing patrols force long
// routes through cover, and trails span the whole map without random retries.
export function stressMap(){
  const map=emptyMap(),markers=map.items.slice(),random=rng(190)
  const props=['rock','crate','fir','bush']
  for(let i=0;i<MAX_GUARDS;i++){
    const z=-65+6*i
    map.items.push({...item('patrol',-75,z),to:pos(75,-z)})
  }
  for(let x=-69;x<=69;x+=5.5)for(let z=-70;z<=70&&map.items.length<LEGACY_ITEMS;z+=5.5){
    if(markers.some(o=>dist2(o,{x,z})<16))continue
    map.items.push(item(props[Math.floor(random()*props.length)],x,z))
  }
  for(let i=0;i<12;i++){
    map.roads.push(Array.from({length:20},(_,k)=>pos(-76+k*8,-66+12*i+k%2*2)))
  }
  return map
}

// Same counts with a broad avenue and many buildings. Leave the patrol
// endpoints and the extraction route open. This stresses opaque mesh cost
// separately from the scattered cover and long sightlines in stressMap.
export function villageMap(){
  const map=stressMap()
  map.name='Street test'
  map.items.length=4+MAX_GUARDS
  const markers=map.items.slice(0,4),random=rng(7859)
  for(let z=-65;z<=65;z+=10)for(let side of [-1,1])for(let lane=0;lane<5;lane++){
    const x=(22+lane*11)*side
    if(markers.some(m=>dist2(m,{x,z})<56))continue
    const k=lane===4&&z===-65?'chapel':random()<.72?'cabin':'shed'
    map.items.push(item(k,x,z,random()<.5?0:2,.95))
    for(const [dx,dz,prop] of [[-2.5,4,'bush'],[3,4,'crate'],[4.7,-2,'fir']]){
      map.items.push(item(prop,x+dx,z+dz,0,.8))
    }
  }
  while(map.items.length<LEGACY_ITEMS){
    map.items.push(item('bush',14*(random()>.5?1:-1),random()*138-69))
  }
  return map
}
