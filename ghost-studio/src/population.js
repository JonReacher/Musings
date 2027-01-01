import {dist,dist2,edgeDist,item,mapBound,rng,roadDist,round,TAU} from '../../ridgeline/src/world.js'
import {editableMap,editorFields,mapStatus,place} from '../../ridgeline/src/editor-state.js'
import {streetSurface} from '../../ridgeline/src/theater.js'
import {isFoundation} from '../../ridgeline/src/foundations.js'
import {nearWater} from '../../ridgeline/src/water.js'
import {paintString} from '../../ridgeline/src/landform.js'
import {sharingNotice} from './files.js'
import {footprint,outside,overlaps,reserve,siteGrid,sitePlan,slopeDegrees} from './sites.js'

// Weights refer only to existing Commander props. Low cover is a short
// thicket and still conceals crouching soldiers. Grass remains decorative.
export const biomes={
  pine:{name:'Pine forest',mix:{fir:60,bush:12,rock:8,low:20}},
  scrub:{name:'Rocky scrub',mix:{bush:32,rock:26,low:42}},
  dry:{name:'Desert wash',mix:{cactus:48,rock:28,low:24}},
  palms:{name:'Palm grove',mix:{palm:48,bush:15,rock:7,low:30}},
  low:{name:'Low ground cover',mix:{low:100}},
  europe:{name:'European street debris',mix:{rubble:33,wreck:9,wire:14,sandbags:18,hedgehog:10,crate:7,low:9}},
  block:{name:'Walk-in town block',mix:{terrace:25,terraceHit:15,terraceRuin:9,shop:20,shopHit:11,shopRuin:10,warehouseHit:10}},
  country:{name:'European farmland',mix:{oak:15,poplar:22,hedge:20,hay:8,barn:4,logPile:5,bush:9,low:17}},
  forest:{name:'Temperate woodland',mix:{fir:39,oak:15,poplar:6,logPile:5,rock:6,bush:14,low:15}},
  alpine:{name:'Alpine scree',mix:{scree:19,rock:21,fir:36,logPile:4,bush:7,low:13}},
  snow:{name:'Winter hamlet',mix:{fir:42,cabin:4,terrace:4,logPile:6,oak:6,rock:14,scree:10,low:14}},
  desert:{name:'Desert outpost',mix:{cactus:30,rock:30,gabion:10,tent:5,crate:6,barrier:4,low:15}},
  industry:{name:'Industrial yard',mix:{tank:9,cargo:27,crate:19,truck:4,warehouse:3,factory:2,barrier:8,rubble:8,low:20}},
  tropical:{name:'Tropical understory',mix:{palm:29,banana:24,reeds:14,rock:6,bush:12,low:15}},
  coast:{name:'Harbor shore',mix:{reeds:26,boat:6,bollard:7,cargo:7,palm:11,rock:20,scree:7,low:16}}
}
const scales={fir:[.72,1.2],cactus:[.64,1.15],palm:[.75,1.15],bush:[.8,1.12],rock:[.55,1.08],low:[.5,.67]}
for(const biome of Object.values(biomes))for(const key of Object.keys(biome.mix))
  scales[key]??=isFoundation(key)?[.94,1.05]:[.83,1.12]
export function populationSettings(map){
  const region=map.theater?.region
  return {biome:region&&Object.hasOwn(biomes,region)?region:'pine',seed:map.seed,whole:false,x:0,z:0,radius:32,density:18,spacing:4,slope:28,
    cover:true,keepGrades:true,count:null}
}
export function validatePopulation(s,bound){
  if(typeof s.biome!=='string'||!Object.hasOwn(biomes,s.biome))throw Error('Choose a biome.')
  function range(n,low,high,label,integer=false){
    if(!Number.isFinite(n)||n<low||n>high||integer&&!Number.isInteger(n))
      throw Error(label+' must be '+(integer?'a whole number ':'')+'between '+low+' and '+high+'.')
  }
  range(s.seed,0,4294967295,'Seed',true)
  if(s.count!=null&&(!Number.isSafeInteger(s.count)||s.count<1))throw Error('Target count must be a positive whole number.')
  range(s.density,0,100,'Density')
  range(s.spacing,1,20,'Minimum spacing')
  range(s.slope,0,60,'Maximum slope')
  if(!s.whole){
    range(s.x,-bound,bound,'X')
    range(s.z,-bound,bound,'Z')
    range(s.radius,1,bound,'Radius')
  }
}

export function manualMask(map,bound,protectPaint=false){
  const paint=protectPaint&&paintString(map)
  if(!map.landform?.edits&&!paint)return null
  const side=bound+1,mask=new Uint8Array(side*side)
  for(const run of map.landform?.edits??[])mask.fill(1,run[0],run[0]+run.length-1)
  if(paint)for(let i=0;i<paint.length;i++)if(paint[i]!=='.')mask[i]=1
  // Include the full cells influenced by each manually graded vertex.
  return ({x,z,a,b})=>{
    const left=Math.max(0,Math.floor((x-a+bound)/2)),right=Math.min(bound,Math.ceil((x+a+bound)/2))
    const top=Math.max(0,Math.floor((z-b+bound)/2)),bottom=Math.min(bound,Math.ceil((z+b+bound)/2))
    for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++)if(mask[i+j*side])return true
    return false
  }
}

// Density is a target per 1,000 square metres. A circle clipped by a
// field edge must not compress its entire population into the part left.
export function populationArea(s,bound){
  if(s.whole)return (bound*2)**2
  const {x,z,radius:r}=s
  if(Math.max(Math.abs(x),Math.abs(z))+r<=bound)return Math.PI*r*r
  let sum=0
  const left=Math.max(-bound,x-r),step=(Math.min(bound,x+r)-left)/96
  for(let i=0;i<96;i++){
    const dz=Math.sqrt(r*r-(left+(i+.5)*step-x)**2)
    sum+=Math.min(bound,z+dz)-Math.max(-bound,z-dz)
  }
  return sum*step
}

function candidate(random,s,bound,mix){
  let x,z
  if(s.whole){
    x=(random()*2-1)*bound;z=(random()*2-1)*bound
  }else{
    const angle=random()*TAU,r=Math.sqrt(random())*s.radius
    x=s.x+Math.cos(angle)*r;z=s.z+Math.sin(angle)*r
  }
  let roll=random()*mix.total
  const [key]=mix.entries.find(([,weight])=>(roll-=weight)<0)
  const [min,max]=scales[key]
  return item(key==='low'?'bush':key,round(x),round(z),Math.floor(random()*4),round(min+random()*(max-min)))
}

// Scatter and the single-asset brush share exclusion rules. The latter
// deliberately allows planting on a manually graded site.
export function plantingSites(map,{spacing,keepGrades,slope,exclude}){
  const {ground,grid,patrols,orders,terrain}=sitePlan(map),bound=mapBound(map)
  const mask=keepGrades&&manualMask(map,bound)
  // The base grid is immutable and shared between hover previews.
  // Only this stroke or scatter sees its own additions.
  const pending=siteGrid()
  return (o,circle)=>{
    const box=footprint(o,ground),p=reserve(o,box)
    // Reserve every possible doorway of a new building. A bodega's
    // secondary door depends on preceding structures in the file.
    if(isFoundation(o.k)){p.a=box.a+5;p.b=box.b+5}
    // A diagonal trail or circular boundary can touch a corner before
    // reaching the half-width of the plant along either map axis.
    const r=Math.max(p.a,p.b,Math.hypot(box.a,box.b))
    if(outside(p,bound)||Math.max(Math.abs(o.x),Math.abs(o.z))>bound-1)return false
    if(circle&&dist(circle,o)+r>circle.radius)return false
    const a=Math.max(p.a+.4,spacing),b=Math.max(p.b+.4,spacing)
    const occupied=q=>dist2(p,q)<spacing**2||overlaps(p,q,.4)
    if(grid.some(p,a,b,q=>occupied(q.space)||q.doors.some(occupied))||pending.some(p,a,b,occupied))return false
    if(orders?.some(p,a,b,occupied))return false
    if(mask&&mask(p))return false
    if(exclude?.(p))return false
    if(nearWater(terrain.waters,o.x,o.z,r))return false
    if(patrols.some(q=>edgeDist(q,q.to,o.x,o.z)<r+2))return false
    if(roadDist(map.roads,o.x,o.z)<r+(streetSurface(map)?4.2:2.2))return false
    if(slope!=null&&slopeDegrees(box,ground)>slope)return false
    pending.add(p,p)
    return true
  }
}

function* scatter(map,s,target,area){
  const bound=mapBound(map),accept=plantingSites(map,s)
  const entries=Object.entries(biomes[s.biome].mix).filter(([k])=>k!=='low'||s.cover||s.biome==='low')
  const mix={entries,total:entries.reduce((sum,[,weight])=>sum+weight,0)}
  const random=rng(s.seed),items=[]
  // Bound unsuccessful searches by the space available, even if a
  // user requests a million trees in a tiny or fully excluded patch.
  const attempts=32*Math.min(target,Math.ceil(2*area/s.spacing**2))+64
  for(let i=0;i<attempts&&items.length<target;i++){
    const o=candidate(random,s,bound,mix)
    if(accept(o,s.whole?null:s))items.push(o)
    // Yield on attempts, even on dense sites where no new plant fits.
    // The iterator owns the random stream and the pending spatial grid.
    if((i+1)%512===0)yield items.length
  }
  return items
}

// Only new items get this editor-only annotation. It travels through the
// existing extra fields mechanism, never through the simulation or network.
// If an author moves, resizes or annotates an item, batch cleanup leaves it.
const original=o=>[o.k,o.x,o.z,o.r,o.s]
const vegetation={trees:'Trees',shrubs:'Undergrowth',rocks:'Boulders'}
function batchTag(o){
  const record=editorFields('',o),tag=record.studioScatter
  if(tag?.v!==1||!Number.isSafeInteger(tag.batch)||tag.batch<1||typeof tag.biome!=='string'||
    !(Object.hasOwn(biomes,tag.biome)||Object.hasOwn(vegetation,tag.biome))||Object.keys(tag).length!==4||!Array.isArray(tag.placed)||
    Object.keys(record).length!==6||!Object.hasOwn(scales,o.k))return null
  return tag.placed.length===5&&original(o).every((n,i)=>n===tag.placed[i])?tag:null
}

// Automatic features may make space by transplanting their own untouched
// plants only. A hand edit or an attached effect permanently opts one out.
export function movableCover(map,kind){
  const planted=new Set(),attached=new Set(map.studioEffects?.cues.map(c=>c.item))
  const kinds=['bush','rock','fir','cactus','palm','oak','poplar','banana','reeds','scree']
  map.items.forEach((o,i)=>{
    if(!kinds.includes(o.k)||attached.has(i))return
    const source=batchTag(o)?.biome
    if(Object.hasOwn(vegetation,source)&&(!kind||source===kind))planted.add(i)
  })
  return planted
}
export function transplant(o,p){
  const plant={...o,x:p.x,z:p.z}
  return {...plant,studioScatter:{...batchTag(o),placed:original(plant)}}
}
export function populationBatch(map,index){
  const tag=map.items[index]&&batchTag(map.items[index])
  if(!tag)return null
  const indices=[]
  map.items.forEach((o,i)=>{
    const other=batchTag(o)
    if(other?.batch===tag.batch&&other.biome===tag.biome)indices.push(i)
  })
  return {name:biomes[tag.biome]?.name??vegetation[tag.biome],indices}
}
export function removePopulation(map,index){
  const batch=populationBatch(map,index)
  if(!batch)throw Error('Select an unchanged member of the batch.')
  const indices=new Set(batch.indices)
  map.items=map.items.filter((_,i)=>!indices.has(i))
}

export function previewPopulation(map,settings){
  const work=populationSteps(map,settings)
  let step
  do step=work.next()
  while(!step.done)
  return step.value
}

// Recipe batches consume exactly the editor's candidate stream and defer
// file tagging and route validation until the whole operation is assembled.
export function* populationItems(map,settings){
  const bound=mapBound(map)
  validatePopulation(settings,bound)
  const area=populationArea(settings,bound)
  const target=settings.count??Math.round(area*settings.density/1000)
  const items=target?yield* scatter(map,settings,target,area):[]
  const result={items,target}
  if(!items.length){
    result.error=!target?'Increase the density or area to place at least one object.':
      'No suitable sites. Try a larger area, closer spacing or a higher slope limit.'
  }
  return result
}

export function appendBatch(map,items,biome){
  const used=new Set(map.items.map(o=>editorFields('',o).studioScatter?.batch))
  let batch=1
  while(used.has(batch))batch++
  // Append in sampling order so Commander consumes its normal scenery
  // random stream for all existing geometry before the new additions.
  const draft=editableMap(map)
  for(const o of items){
    place(draft,o.k,o,o.r,o.s)
    draft.items.at(-1).studioScatter={v:1,batch,biome,placed:original(o)}
  }
  return editableMap(draft)
}

export function* populationSteps(map,settings){
  const result=yield* populationItems(map,settings)
  const {items}=result
  if(result.error)return result
  const next=appendBatch(map,items,settings.biome)
  const status=mapStatus(next)
  if(!status.ok)result.error=status.message+' Change the preview or cancel to repair the mission.'
  else result.warning=[next.version>map.version?'Apply upgrades to version 4 for new scenery.':'',sharingNotice(next)].filter(Boolean).join(' ')||undefined
  result.map=next
  return result
}
