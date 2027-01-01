import {dist,edgeDist,item,mapBound,rng,roadDist,round,TAU} from '../../ridgeline/src/world.js'
import {configureTheater,editableMap,editorJSON,mapStatus,place} from '../../ridgeline/src/editor-state.js'
import {trackAttachments} from '../../ridgeline/src/studio-cues.js'
import {biomes,habitat,maxGrassZones,species} from '../../ridgeline/src/ecology.js'
import {basin,maxWaters,waterReach,waterSizes} from '../../ridgeline/src/water.js'
import {villageStreet} from '../../ridgeline/src/canal-village.js'
import {appendBatch,manualMask,movableCover,plantingSites,transplant} from './population.js'
import {overlaps,sitePlan} from './sites.js'
import {planSite} from './site-recipes.js'
import {linkStreets} from './site-links.js'
import {configureTerrain,gradeSites,terrainSettings} from './terrain.js'
import {sharingNotice} from './files.js'

export const featureTypes={
  trees:  {name:'Trees',group:'nature',count:48,max:3000},
  shrubs: {name:'Undergrowth',group:'nature',count:60,max:3000},
  rocks:  {name:'Boulders',group:'nature',count:12,max:500},
  camp:   {name:'Camp',group:'site',count:1,max:12,width:32,depth:28,front:9,lots:3},
  village:{name:'Village',group:'site',count:1,max:12,width:54,depth:42,front:13,lots:4},
  town:   {name:'Town',group:'site',count:1,max:12,width:78,depth:54,front:16,lots:7},
  pond:   {name:'Pond',group:'water',count:1,max:24},
  lake:   {name:'Lake',group:'water',count:1,max:12},
  creek:  {name:'Creek',group:'water',count:1,max:12},
  grass:  {name:'Grass',group:'grass',count:100,min:0,max:150}
}
const naturalScales={bush:[.51,1.12],rock:[.6,1.38],fir:[.63,1.28],oak:[.72,1.04],palm:[.76,1.2]}
const regionFor=map=>map.theater?.region??'classic'
export function featureSpacing(region,kind){
  return kind==='trees'?biomes[region].spacing:kind==='rocks'?2.6:1.8
}
export function featureSettings(map,kind='trees'){
  const {count,group}=featureTypes[kind],rules=biomes[regionFor(map)]
  const scale=group==='nature'?Math.min(6,mapBound(map)/80):1
  const factor=kind==='trees'?(3.9/rules.spacing)**2:kind==='shrubs'?rules.fertility/.78:1
  return {kind,count:kind==='grass'?map.landform?.grassDensity??100:Math.round(count*factor*scale),
    seed:map.seed,whole:true,x:0,z:0,radius:Math.min(mapBound(map),kind==='grass'?24:64),build:true,replant:true,links:true}
}

function checkSettings(s,bound){
  if(!Object.hasOwn(featureTypes,s.kind))throw Error('Select a feature.')
  const {min=1,max}=featureTypes[s.kind]
  if(!Number.isInteger(s.count)||s.count<min||s.count>max)throw Error('Choose a whole quantity from '+min+' to '+max+'.')
  if(s.waterRadius!=null&&(!Number.isInteger(s.waterRadius)||s.waterRadius<7||s.waterRadius>48))
    throw Error('Choose a water radius from 7 to 48 m.')
  if(s.kind!=='grass'&&(!Number.isInteger(s.seed)||s.seed<0||s.seed>4294967295))
    throw Error('Use a whole seed from 0 to 4294967295.')
  if(!s.whole&&(![s.x,s.z,s.radius].every(Number.isFinite)||s.radius<1||Math.max(Math.abs(s.x),Math.abs(s.z),s.radius)>bound))
    throw Error('Keep the search centre inside the map and the radius between 1 and '+bound+' m.')
}

function point(random,s,bound,margin=0){
  if(s.whole)return {x:(2*random()-1)*(bound-margin),z:(2*random()-1)*(bound-margin)}
  const r=Math.sqrt(random())*s.radius,angle=random()*TAU
  return {x:s.x+r*Math.sin(angle),z:s.z+r*Math.cos(angle)}
}
function choose(random,weights){
  let t=random()*Object.values(weights).reduce((sum,w)=>sum+w,0)
  for(const k of Object.keys(weights))if((t-=weights[k])<0)return k
}

// Establish stands from the same field as the ground finish and grass.
// A fixed share of independent candidates gives clearings a few strays.
function* vegetation(map,s,random){
  const {kind,count}=s,region=regionFor(map),bound=mapBound(map)
  const trees=kind==='trees',rocks=kind==='rocks'
  // Opt in per preview. A desert cactus can belong to the tree or shrub
  // pass, so identify it by its original batch, never by species alone.
  let replaced=0
  if(s.replace){
    const indices=movableCover(map,kind)
    if(!s.whole)for(const i of indices)if(dist(map.items[i],s)>s.radius)indices.delete(i)
    replaced=indices.size
    if(!replaced)return {items:[],found:0,error:'No unchanged generated '+kind+' here. Widen the circle or turn off Replace.'}
    const draft=editableMap(map),reconcile=trackAttachments(draft)
    draft.items=draft.items.filter((o,i)=>!indices.has(i))
    reconcile?.(draft.items)
    map=editableMap(draft)
  }
  const read=habitat(map,sitePlan(map).terrain)
  const spacing=featureSpacing(region,kind)
  const accept=plantingSites(map,{spacing,keepGrades:true,slope:rocks?48:trees?33:37})
  const items=[],limit=Math.min(120000,160*count+200)
  for(let i=0;i<limit&&items.length<count;i++){
    if(i&&i%384===0)yield items.length
    let p=point(random,s,bound)
    if(items.length&&random()<.73){
      const centre=items[Math.floor(random()*items.length)],angle=TAU*random()
      const r=(trees?5:2)+random()*(trees?14:7)
      p={x:centre.x+r*Math.cos(angle),z:centre.z+r*Math.sin(angle)}
    }
    const x=round(p.x),z=round(p.z)
    if(Math.max(Math.abs(x),Math.abs(z))>bound-1||villageStreet(map,x,z))continue
    const site=read(x,z)
    if(site.wet||random()>(rocks?.19+site.grade*1.6:trees?site.grove:site.grass))continue
    const k=choose(random,species(region,kind,site)),[lo,hi]=naturalScales[k]??[.71,1.08]
    const o=item(k,x,z,Math.floor(random()*4),round(lo+(hi-lo)*random()))
    if(accept(o,s.whole?null:s))items.push(o)
  }
  return {items,found:items.length,replaced,map:items.length?appendBatch(map,items,kind):null,
    sites:[],focus:items[0]}
}

// A candidate has an inner level footprint plus a reserved transition.
// Test the whole footprint against hand work, doors and mission markers.
function reservations(map,movable){
  const {grid,orders,patrols,terrain}=sitePlan(map),bound=mapBound(map)
  const mask=manualMask(map,bound,true)
  return (p,moves,reuse=false)=>{
    const {x,z,a,b}=p,r=Math.hypot(a,b)
    if(!reuse&&mask?.(p))return true
    if(grid.some(p,a+1,b+1,q=>{
      if(!overlaps(p,q.space,1)&&!q.doors.some(d=>overlaps(p,d,1)))return false
      if(!movable?.has(q.index))return true
      moves.add(q.index)
      return false
    }))return true
    if(orders?.some(p,a,b,q=>overlaps(p,q)))return true
    if(roadDist(map.roads,x,z)<r+4||patrols.some(q=>edgeDist(q,q.to,x,z)<r+2))return true
    if(terrain.waters?.some(w=>Math.hypot(w.x-x,w.z-z)<w.reach+r))return true
    if(map.landform?.site)for(let j=-b;j<=b;j+=3)for(let i=-a;i<=a;i+=3)
      if(villageStreet(map,x+i,z+j))return true
    return false
  }
}

function measure(ground,p,water){
  let sum=0,min=Infinity,max=-Infinity,square=0,rim=0
  // Survey the actual winding bed. An adjacent hillside need not be
  // level along a creek that can wind around its foot.
  const creek=p.kind==='creek'&&basin(p)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const q=creek?creek.course(i*.42*p.radius,j*1.85):{x:p.x+p.a*i/2,z:p.z+p.b*j/2}
    const y=ground(q.x,q.z)
    min=Math.min(min,y);max=Math.max(max,y)
    sum+=y;square+=y*y
    if(Math.abs(i)===2||Math.abs(j)===2)rim+=y
  }
  const mean=sum/25,spread=Math.sqrt(Math.max(0,square/25-mean*mean))
  // Favour gentle benches. Prefer a low, inward-draining basin for water.
  const hollow=rim/16-ground(p.x,p.z)
  const level=round(water?Math.max(-49,Math.min(69,mean-.38)):mean)
  const score=spread+.17*(max-min)+(water?.08*mean-.61*hollow:0)
  return {level,score,rise:max-min}
}

// Look at the centre of equal-height runs first. Reuse a hand-painted
// clearing only if every vertex supporting the new footprint is level.
// The compact layouts fit a 24 m camp disk and a 60 m village disk.
const compact={camp:[14,19],village:[44,38],town:[64,48]}
function preparedSites(map,s,blocked,random){
  const {width,depth}=featureTypes[s.kind],bound=mapBound(map)
  const side=bound+1,ground=sitePlan(map).ground,runs=map.landform?.edits
  const candidates=[]
  if(!runs?.length||!s.build)return candidates
  const centres=[],marked=manualMask(map,bound)
  if(!s.whole&&marked({x:s.x,z:s.z,a:1,b:1}))centres.push(s)
  for(const r of runs){
    for(let i=1;i<r.length;){
      const start=i,first=r[0]+i-1,end=Math.min(r.length,i+side-first%side)
      while(i<end&&r[i]===r[start])i++
      if(i-start<compact[s.kind][0]/2+1)continue
      const z=2*Math.floor(first/side)-bound
      if(!s.whole&&Math.abs(z-s.z)>s.radius)continue
      centres.push({x:2*Math.round(first%side+(i-start-1)/2)-bound,z})
    }
  }
  for(const centre of centres){
    const x=round(centre.x),z=round(centre.z)
    const level=round(ground(x,z)),orientation=Math.floor(random()*4)
    for(const [w,d] of [[width,depth],compact[s.kind]])for(let j=0;j<2;j++){
      const turn=(orientation+j)%4,a=(turn%2?d:w)/2,b=(turn%2?w:d)/2
      if(Math.max(Math.abs(x)+a,Math.abs(z)+b)>bound-2)continue
      const radius=Math.hypot(a,b)
      if(!s.whole&&Math.hypot(x-s.x,z-s.z)+radius>s.radius+.001)continue
      let flat=true
      const u=2*Math.ceil((x+a)/2),v=2*Math.ceil((z+b)/2)
      for(let j=2*Math.floor((z-b)/2);j<=v&&flat;j+=2)for(let i=2*Math.floor((x-a)/2);i<=u;i+=2)
        if(Math.abs(ground(i,j)-level)>.006){flat=false;break}
      if(!flat)continue
      const box={x,z,a:a+2,b:b+2},moves=new Set()
      if(blocked(box,moves,true))continue
      const score=-100+(w===width?0:1)+random()*.5+(s.whole?0:dist(centre,s)*.1)+moves.size*.2
      candidates.push({x,z,a,b,turn,width:w,depth:d,level,box,score,moves,reuse:true,seed:Math.floor(random()*4294967296)})
    }
  }
  return candidates
}

function* findSites(map,s,random){
  const config=featureTypes[s.kind],water=config.group==='water'
  const bound=mapBound(map),blocked=reservations(map,s.replant?movableCover(map):null),{ground}=sitePlan(map)
  const preferred=water&&(s.waterRadius??Math.min(waterSizes[s.kind],Math.floor(bound*.25)))
  const candidates=water?[]:preparedSites(map,s,blocked,random),sites=[]
  let target=s.count
  if(water){
    target=Math.min(target,maxWaters-(map.landform?.waterBodies?.length??0))
    if(!target)throw Error('Remove a water feature in Terrain first. The limit is '+maxWaters+'.')
  }else if(s.build&&s.kind!=='camp'){
    const points=map.roads.reduce((n,r)=>n+r.length,0)
    target=Math.min(target,46-map.roads.length,Math.floor((240-points)/2))
    if(!target)throw Error('No space for a street. Remove a trail or turn off buildings.')
  }
  const samples=420+target*120
  function select(){
    candidates.sort((a,b)=>a.score-b.score)
    for(const p of candidates){
      if(sites.some(q=>overlaps(p.box,q.box,3)))continue
      sites.push(p)
      if(sites.length===target)break
    }
    candidates.length=0
  }
  // Try a more compact footprint only after full-size candidates.
  // Count independent sites, since dozens of good survey points can
  // all describe a single valley. Explicit water radii never shrink.
  const passes=water&&s.waterRadius?1:water?3:2
  for(let i=0;i<samples*passes;i++){
    if(i&&i%samples===0){
      select()
      if(sites.length===target)return sites
    }
    if(i&&i%160===0)yield sites.length
    const pass=Math.floor(i/samples)
    const turn=Math.floor(random()*4)
    const radius=water&&Math.max(7,Math.round(preferred*(1-pass*.2)))
    const width=water?0:Math.min(pass?compact[s.kind][0]:config.width,Math.floor(bound*(pass?.71:.79)))
    const depth=water?0:Math.min(pass?compact[s.kind][1]:config.depth,Math.floor(bound*(pass?.54:.65)))
    const a=water?radius:(turn%2?depth:width)/2+2,b=water?radius:(turn%2?width:depth)/2+2
    const blend=water?waterReach(radius)-radius:s.kind==='camp'?8:12
    const pos=!s.whole&&i%samples===0?s:point(random,s,bound,water?radius+blend:Math.min(a,b))
    const x=Math.round(pos.x/2)*2,z=Math.round(pos.z/2)*2
    if(Math.max(Math.abs(x)+a,Math.abs(z)+b)+(water?blend:3)>bound)continue
    if(!s.whole&&dist(s,{x,z})+(water?radius:Math.hypot(a,b))>s.radius)continue
    const p={x,z,a,b,turn,blend,width,depth,radius,kind:s.kind}
    const box={x,z,a:a+blend,b:b+blend}
    if(sites.some(q=>overlaps(box,q.box,3)))continue
    const moves=new Set()
    if(blocked(box,moves))continue
    if(s.kind==='creek')p.seed=Math.floor(random()*4294967296)
    const {score,level,rise}=measure(ground,p,water)
    if(rise>(water?Math.max(5,radius*(s.kind==='creek'?.26:.42)):Math.max(12,(a+b)*.37)))continue
    const weight=score+random()*.68+moves.size*.57+pass*2.5+(s.whole?0:dist(p,s)*.075)
    candidates.push({...p,box,moves,score:weight,level,seed:p.seed??Math.floor(random()*4294967296)})
  }
  select()
  return sites
}

function* replant(map,draft,sites,random){
  const indices=new Set(sites.flatMap(p=>[...p.moves]))
  if(!indices.size)return 0
  const bound=mapBound(map),read=habitat(map,sitePlan(map).terrain),region=regionFor(map)
  const accept=plantingSites(map,{spacing:biomes[region].spacing,keepGrades:true,slope:33,
    exclude:p=>sites.some(q=>overlaps(p,q.box,1))})
  const moved=[]
  for(const i of indices){
    const o=map.items[i]
    let replacement
    for(let j=0;j<480;j++){
      if(j&&j%160===0)yield sites.length
      // Try nearby habitat first, then any free ground in the map.
      const p=point(random,{...o,radius:48,whole:j>=120},bound)
      const x=round(p.x),z=round(p.z)
      if(Math.max(Math.abs(x),Math.abs(z))>bound-1||villageStreet(map,x,z))continue
      const site=read(x,z)
      if(site.wet||o.k==='reeds'&&!site.bank||region==='desert'&&o.k==='palm'&&!site.bank)continue
      const rock=o.k==='rock'||o.k==='scree'
      if(!rock&&random()>site.grove)continue
      if(!accept({...o,x,z}))continue
      replacement=transplant(o,{x,z})
      break
    }
    if(!replacement)return null
    draft.items[i]=replacement
    moved.push(replacement)
  }
  return moved.length
}

function* buildSites(draft,sites,kind){
  if(draft.version<4)configureTheater(draft)
  const region=regionFor(draft),{front,lots}=featureTypes[kind]
  const style={snow:'winter',desert:'desert',alpine:'alpine',tropical:'tropical',coast:'tropical'}[region]
  const type=kind==='camp'?'outpost':style??kind
  const pending=[]
  for(const p of sites){
    // Computing foundations and approaches can take a whole frame on
    // large maps. Let the author cancel between layouts, even after the
    // search has found all requested clearings.
    yield sites.length
    const {turn,x,z,seed,width,depth}=p
    if(kind!=='camp'){
      const dx=turn%2?0:width/2,dz=turn%2?width/2:0
      draft.roads.push([{x:x-dx,z:z-dz},{x:x+dx,z:z+dz}])
    }
    const overrides=kind==='camp'?{buildings:['tent','tent','tent'],layout:'compound'}:{layout:'street'}
    const plan={type,seed,x,z,width,depth,turn,front:width===14?6.9:front,plot:width*depth/lots,...overrides}
    const layout=planSite(draft,plan)
    if(!layout.buildings)throw Error('No buildings fit this clearing. Reroll or choose a larger site.')
    pending.push(...layout.items)
  }
  for(const o of pending)place(draft,o.k,o,o.r,o.s)
  return pending
}

function* features(map,s,random){
  const sites=yield* findSites(map,s,random)
  const result={sites,found:sites.length,items:[],focus:sites[0]}
  if(!sites.length)return result
  const draft=editableMap(map),kind=s.kind
  result.moved=yield* replant(map,draft,sites,random)
  if(result.moved===null)return {sites:[],found:0,items:[],error:'No room to move all generated cover. Enlarge the map or try a different site.'}
  if(featureTypes[kind].group==='water'){
    configureTerrain(draft,terrainSettings(map))
    const list=draft.landform.waterBodies??=[]
    for(const {x,z,level,seed,radius} of sites)list.push({kind,x,z,radius,level,seed})
    result.water=true
  }else{
    gradeSites(map,draft,sites)
    if(s.build){
      result.items=yield* buildSites(draft,sites,kind)
      if(s.links&&kind!=='camp'&&(map.roads.length||sites.length>1))
        result.links=linkStreets(map,draft,sites)
    }
  }
  result.map=editableMap(draft)
  return result
}

function grassCover(map,s){
  const draft=editableMap(map),current=map.landform?.grassDensity??100
  const result={found:s.count,items:[],sites:[],grass:true}
  if(s.whole&&s.count===current)return {...result,map,idle:'Set a new density or choose Circle to edit one area.'}
  configureTerrain(draft,{...terrainSettings(map),grassDensity:s.whole?s.count:current})
  if(!s.whole){
    const zones=draft.landform.grassZones??=[]
    const {x,z,radius,count:density,zone}=s
    const circle={x,z,radius,density}
    result.focus={x,z}
    if(zone!=null){
      const before=zones[zone]
      if(!Number.isInteger(zone)||!before)throw Error('Choose an existing grass circle.')
      if(s.eraseZone){
        zones.splice(zone,1)
        if(!zones.length)delete draft.landform.grassZones
        result.removed=true
      }else{
        if(Object.keys(circle).every(k=>before[k]===circle[k]))return {...result,map,idle:'Move, resize or change this circle.'}
        Object.assign(before,circle)
      }
    }else{
      if(zones.length>=maxGrassZones)throw Error('Edit or remove a circle first. The limit is '+maxGrassZones+'.')
      zones.push(circle)
    }
  }
  return {...result,map:editableMap(draft)}
}

export function* featureSteps(map,s){
  const original=map
  if(s.size>mapBound(map)*2){
    const copy=editableMap(map)
    configureTerrain(copy,{...terrainSettings(map),size:s.size})
    map=editableMap(copy)
  }
  checkSettings(s,mapBound(map))
  if(s.kind==='grass'){
    const result=grassCover(map,s)
    if(result.map.version>original.version)result.warning='Upgrades to version '+result.map.version+'.'
    return result
  }
  const random=rng(s.seed^0xf367ac9b)
  const natural=featureTypes[s.kind].group==='nature'
  const result=yield* (natural?vegetation(map,s,random):features(map,s,random))
  if(result.error)return result
  if(!result.found)return {...result,error:'No open sites fit. '+(s.whole?'Enlarge the terrain or try a smaller feature.':'Move or widen the search circle.')}
  yield result.found
  if(result.replaced&&editorJSON(result.map)===editorJSON(original)){
    result.idle='Same planting. Try another quantity, placement seed or biome.'
    return result
  }
  const status=mapStatus(result.map)
  if(!status.ok)result.error=status.message+' Reroll or move the search area.'
  else result.warning=[result.replaced?'Replaces '+result.replaced+' generated '+s.kind+' with '+result.found+'.':'',
    result.moved?'Replants '+result.moved+' generated objects.':'',
    result.links==null?'':result.links?'Road links added · '+result.links+'.':'No clear road link nearby.',
    result.sites.some(p=>p.reuse)?'Uses existing level ground.':'',result.found<s.count?'Only '+result.found+' of '+s.count+' fit.':'',
    result.map.version>original.version?'Upgrades to version '+result.map.version+'.':'',sharingNotice(result.map)].filter(Boolean).join(' ')
  return result
}

export function previewFeatures(map,settings){
  const work=featureSteps(map,settings)
  let step
  do step=work.next()
  while(!step.done)
  return step.value
}
