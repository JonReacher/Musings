import {at,clamp,deploymentWorld,dist,edgeDist,mapBound,pos,round,singles,World} from '../../ridgeline/src/world.js'
import {editableMap,configureTheater,editorFields} from '../../ridgeline/src/editor-state.js'
import {mapSizes} from '../../ridgeline/src/landform.js'
import {cleanBattlefield,barrageKinds,incidentKinds} from '../../ridgeline/src/inferno/config.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {presets,startDirector,advanceDirector} from '../../ridgeline/src/inferno/director.js'
import {mobileLabel} from '../../ridgeline/src/inferno/hulls.js'

// Exercise the actual transitions without mission pressure or gameplay.
export function directorPreview(preset){
  if(!Object.hasOwn(presets,preset))throw Error('Choose a Director preset.')
  const b={config:{preset},seed:0,points:[],groups:[],units:[],vehicles:[],batteries:[],nextWave:[]}
  const sim={battlefield:b,time:0,players:[],friendlies:[{hp:100}],emit(){}}
  startDirector(sim)
  const stages=[]
  for(let i=0;i<4;i++){
    const {phase,until,infantry,armor,reinforcements,artillery,events,ambient,environment,audio}=b.director
    stages.push({phase,seconds:presets[preset][phase],infantry,armor,reinforcements,artillery,events,ambient,environment,audio})
    sim.time=until
    if(i<3)advanceDirector(sim)
  }
  return stages
}

// A panel holds its own copy until Apply. Never turn author fields into an
// active battlefield, change pack settings or discard the operation layer.
export function battleMap(map,battle){
  const draft=editableMap(map)
  if(draft.version===5&&!draft.forces&&!draft.operations.every(op=>op.story))throw Error('A battlefield requires a classic mission. Remove staged operations in a copy first.')
  if(!draft.battlefield&&Object.hasOwn(editorFields('',draft),'battlefield'))
    throw Error('Rename custom “battlefield” data in a copy before enabling combat.')
  if(battle===null){
    delete draft.battlefield
    return draft
  }
  if(draft.version<4)configureTheater(draft)
  draft.battlefield=battle
  return editableMap(draft)
}

// A saved setup can come from a larger map. Recheck actual bounds and
// routes on the destination, before it can replace the working copy.
export function battlePreset(battle){
  if(battle?.vehicles!==undefined&&!Array.isArray(battle.vehicles))throw Error('Choose a list of support vehicles.')
  const edge=Math.max(...mapSizes)/2-1
  return cleanBattlefield(battle,p=>{
    if(!Number.isFinite(p?.x)||!Number.isFinite(p?.z)||Math.max(Math.abs(p.x),Math.abs(p.z))>edge)
      throw Error('Place battlefield markers within the supported map size.')
    return pos(round(p.x)||0,round(p.z)||0)
  },true)
}

function protectedSites(map){
  return [...map.items.filter(o=>singles.includes(o.k)),...(map.intel??[])]
}

// Search expanding square rings, keeping placement deterministic across
// visits. Try a wider lane first, without assuming a road is walkable.
export function near(origin,limit,test){
  const x=Math.round(origin.x),z=Math.round(origin.z)
  for(let r=0;r<=limit;r++)for(let i=-r;i<=r;i++){
    for(const sign of [1,-1]){
      const p=test(pos(x+i,z+sign*r))||test(pos(x+sign*r,z+i))
      if(p)return p
    }
  }
}

function layoutWorld(map){
  // Territory ignores the rescue, cases and classic guards. Their old
  // marker positions must not block work on a new infantry deployment.
  const layout=battleMap(map,null)
  planInteriors(layout)
  return new World(layout)
}

export function startBattle(map,territorial=false){
  const w=territorial?layoutWorld(map):deploymentWorld(battleMap(map,null)),alpha=at(w.map,'alpha')
  const used=[],safe=protectedSites(w.map)
  const across=Math.abs(alpha.x)>Math.abs(alpha.z)
  const side=Math.sign(across?alpha.x:alpha.z)||1
  const names=across?['North','Centre','South']:['West','Centre','East']
  function site(offset,depth){
    const origin=across?pos(depth*side,offset):pos(offset,depth*side)
    for(const margin of [2.5,.5]){
      const found=near(origin,42,p=>{
        if(w.blocked(p.x,p.z,margin)||w.roomAt(p.x,p.z)||safe.some(q=>dist(p,q)<10)||
          used.some(q=>dist(p,q)<18)||!w.nav.reachable(alpha,p))return
        return p
      })
      if(found){used.push(found);return found}
    }
    throw Error('No clear battle position near the centre. Clear a route from Alpha before starting a battle.')
  }
  return {preset:'frontline',squads:3,waveSeconds:18,
    points:names.map((name,i)=>({...site((i-1)*24,0),name,radius:9})),
    bases:[site(0,32),site(0,-32)],vehicles:[],barrages:[],events:[]}
}

function vehicleRoute(map,battle,kind,f){
  const base=battle.bases[f],middle=battle.points[1],edge=mapBound(map)-1
  const vertical=Math.abs(base.z-middle.z)>Math.abs(base.x-middle.x)
  const sign=Math.sign(vertical?middle.z-base.z:middle.x-base.x)||1
  const forward=(p,step)=>vertical?pos(p.x,p.z+sign*step):pos(p.x+sign*step,p.z)
  if(kind==='heli'){
    const pass=step=>{
      const p=forward(middle,step)
      return pos(clamp(p.x,-edge,edge),clamp(p.z,-edge,edge))
    }
    return {from:pass(-50),to:pass(50)}
  }
  const w=battle.territory?layoutWorld(map):deploymentWorld(battleMap(map,null)),fixed=protectedSites(w.map)
  const mg=kind==='mg',pad=mg?1:2.1
  const used=battle.vehicles??[]
  // Tanks and carriers need space beyond each endpoint for the hull.
  for(const length of mg?[14]:[24,14,7]){
    const route=near(mg?forward(base,14):base,40,from=>{
      const to=forward(from,length)
      if(Math.max(Math.abs(to.x),Math.abs(to.z))>edge||w.blocked(from.x,from.z,pad)||
        battle.bases.some(p=>dist(p,from)<7)||used.some(v=>dist(v.from,from)<8)||
        fixed.some(p=>edgeDist(from,to,p.x,p.z)<7))return
      // Avoid setting a gun or another starting hull in a moving lane.
      if(used.some(v=>v.kind!=='heli'&&(edgeDist(from,mg?from:to,v.from.x,v.from.z)<5||
        edgeDist(v.from,v.kind==='mg'?v.from:v.to,from.x,from.z)<5)))return
      if(!mg){
        const rear=forward(from,-3.5),nose=forward(to,3.5)
        if(w.blocked(rear.x,rear.z,pad)||w.blocked(nose.x,nose.z,pad)||!w.clear(rear,nose,pad))return
      }
      return {from,to}
    })
    if(route)return route
  }
  throw Error('Clear a straight lane beside the reinforcement base or move the base before adding ground support.')
}

export function supportRow(section,kind,map,battle){
  const n=battle[section]?.length??0
  if(section==='events'&&incidentKinds.includes(kind))return {kind,delay:6+n*5,interval:60}
  if(section==='vehicles'&&Object.hasOwn(mobileLabel,kind)){
    const f=n%2
    return {kind,f,...vehicleRoute(map,battle,kind,f),delay:n*4,respawn:36}
  }
  if(section==='barrages'&&barrageKinds.includes(kind)){
    const {x,z}=battle.points[(n+1)%3],flare=kind==='flare'
    return {kind,x,z,cosmetic:kind==='distant',radius:flare?31:kind==='artillery'?8:5,
      spread:9,delay:8+n*5,interval:45,rounds:flare?1:3,spacingMs:1100,duration:12}
  }
  throw Error('Choose a supported battlefield entry.')
}
