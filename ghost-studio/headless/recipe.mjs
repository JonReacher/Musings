// Resolve the small authoring language before touching any map. The resulting
// records are also the inputs we compare for incremental production.
import {cleanFirefight,fireFields} from '../../ridgeline/src/firefight.js'
import {recipeFields,resolveForces} from './forces.mjs'
import {createHash} from 'node:crypto'
import {emptyMap,fieldTypes,round,singles,actors,dist} from '../../ridgeline/src/world.js'
import {effectById} from '../../ridgeline/src/studio-effects.js'
import {MAX_CUES} from '../../ridgeline/src/studio-cues.js'
import {effectPresets,stampPreset} from '../src/effect-presets.js'
import {battlePreset} from '../src/battle-draft.js'
import {draftForces} from '../src/territory-draft.js'
import {place} from '../../ridgeline/src/editor-state.js'
import {cleanLandform,minGrade,maxGrade} from '../../ridgeline/src/landform.js'
import {cleanEnvironment,environmentDefaults} from '../../ridgeline/src/environment.js'
import {cleanTheater,theaterDefaults} from '../../ridgeline/src/theater.js'
import {createGoal,createStage,createOperation,createPost,zone,goalKinds} from '../../ridgeline/src/operation-plan.js'
import {populationSettings} from '../src/population.js'
import {packPreset} from '../src/packs.js'
import {checkBudget,budgetKeys} from './validate.mjs'
import {checkSite,checkScatter,siteOptions} from './sites.mjs'

const defaults={seed:1,size:224,pack:'classic',landmarks:{},terrain:{},regions:{},roads:{},sites:{},scatter:{},props:{},
  environment:{},theater:{},mission:{},operations:[],deployment:{},budget:{},description:''}
// Expose the same field lists for catalog discovery and input checks.

export const schema={
  ...recipeFields,
  recipe:['name',...Object.keys(defaults),'effects','studioEffects','battlefield','forces','firefight'],
  firefight:Object.keys(fireFields),
  effects:['id','mode','at','height','count','spread','to','prop','delay','interval','until','jitter','chance','time','disabled','group','trigger'],
  battlefield:['points','bases','preset','squads','waveSeconds','vehicles','barrages','events','territory'],
  territory:['x','z','radius','ratio','hold','minimum','timeLimit','resolution','sides'],
  sides:['start','reserve','interval','wave','cap','starts','spawns','route','vehicles','replacements'],
  terrain:['base','seed','relief','wallSmoothing','range','site','grassDensity','grassZones','waterBodies'],
  environment:Object.keys(environmentDefaults),
  theater:Object.keys(theaterDefaults).filter(k=>k!=='region'),
  regions:['brush','radius','step','at','path','elevation'],
  roads:['path','grade','heights'],
  props:['k','at','r','s','board'],
  mission:[...singles,'teamRescue','initialRoe','collectIntel','enemies'],
  enemies:['at','to','r'],
  operations:['name','brief','story','template','level','limit','cap','interval','jitter','recovery','time','visibility','mist','issue','opposition','vehicles','alpha','bravo','exit','support','rally','posts','stages'],
  area:['at','radius','other','alternates'],
  posts:['at','to','r','stage','trigger','delay','coop'],
  stages:['name','mode','when','visibility','goals'],
  goals:['name','kind','intel','at','seconds','optional','after','holdPoint'],
  deployment:['index','seed'],
  sites:['type','at','seed','buildings',...Object.keys(siteOptions)],
  scatter:['at',...Object.keys(populationSettings({seed:1})).filter(k=>k!=='x'&&k!=='z')],
  budget:budgetKeys
}
export const brushes={hill:'h',ridge:'r',valley:'v',basin:'b',cliff:'c',canyon:'y',flat:'f',smooth:'s',raise:'+',lower:'-',unpaint:'.'}
export const digest=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0,24)
export function fields(o,allowed,where){
  if(!o||typeof o!=='object'||Array.isArray(o))throw Error(where+' must be an object.')
  for(const k of Object.keys(o))if(!allowed.includes(k))throw Error(where+'.'+k+' is unknown. Choose '+allowed.join(', ')+'.')
}
function list(a,where){
  if(!Array.isArray(a))throw Error(where+' must be a list.')
  return a
}
function range(n,min,max,where,integer=false){
  if(!Number.isFinite(n)||n<min||n>max||integer&&!Number.isInteger(n))
    throw Error(where+' must be '+(integer?'an integer ':'')+'in '+min+'..'+max+'.')
  return n
}
const text=(name,max,where)=>{
  if(typeof name!=='string'||!name.trim()||name.length>max||/[\x00-\x1f]/.test(name))throw Error(where+' needs 1–'+max+' characters on one line.')
  return name.trim()
}
function entries(o,where){
  fields(o,Object.keys(o??{}),where)
  return Object.entries(o).map(([id,s])=>{
    if(!/^[a-z][\w-]{0,39}$/i.test(id)||['constructor','prototype'].includes(id))throw Error('Invalid '+where+' id '+id+'. Use letters, digits, _ and -.')
    if(s===null)throw Error(where+'.'+id+' cannot be null. Use --patch with a null value to delete a named entry.')
    return [id,s]
  })
}
function locations(r,bound){
  const anchors=new Map(),active=new Set(),cache=new Map()
  function add(id,v){
    if(anchors.has(id))throw Error('Duplicate landmark, site or region '+id+'.')
    anchors.set(id,v)
  }
  for(const [id,v] of entries(r.landmarks,'landmarks'))add(id,v)
  for(const [id,s] of [...entries(r.regions,'regions'),...entries(r.sites,'sites')])add(id,s?.at??s?.path?.[0])
  function pair(a,label){
    if(!Array.isArray(a)||a.length!==2||!a.every(Number.isFinite))throw Error(label+' needs [x,z] in metres.')
    return a
  }
  function point(p){
    if(typeof p==='string'){
      if(cache.has(p))return cache.get(p)
      if(!anchors.has(p))throw Error('Unknown location '+p+'. Define a landmark, site or region.')
      if(active.has(p))throw Error('Circular location reference at '+p+'.')
      active.add(p)
      const v=point(anchors.get(p))
      active.delete(p);cache.set(p,v)
      return v
    }
    let x,z
    if(Array.isArray(p))[x,z]=pair(p,'Location')
    else{
      fields(p,p?.between?['between','fraction','offset']:['from','offset'],'Location')
      const [dx,dz]=pair(p.offset??[0,0],'offset')
      let start
      if(p.between){
        if(!Array.isArray(p.between)||p.between.length!==2)throw Error('between needs two locations.')
        const [a,b]=p.between.map(point),t=range(p.fraction??.5,0,1,'fraction')
        start={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}
      }else start=point(p.from)
      x=start.x+dx;z=start.z+dz
    }
    if(Math.max(Math.abs(x),Math.abs(z))>bound)throw Error('Location ['+x+','+z+'] exceeds ±'+bound+' m.')
    return {x:round(x),z:round(z)}
  }
  for(const id of anchors.keys())point(id)
  return point
}

// Resolve compact recipes to the same grouped sources that Studio places.
// Named prop indices are assigned after procedural scenery is finalized.
function resolveEffects(r,point,landform){
  if(r.studioEffects!==undefined){
    if(r.effects!==undefined)throw Error('Choose effects or studioEffects, not both.')
    if(r.studioEffects?.version!==1||!Array.isArray(r.studioEffects.cues))
      throw Error('Use studioEffects version 1 with a cues array.')
    return r.studioEffects
  }
  if(r.effects===undefined)return
  const layer={version:1,cues:[]},map={version:4,landform,studioEffects:layer}
  for(const input of list(r.effects,'effects')){
    if(input?.preset!==undefined){
      fields(input,['preset','at'],'preset')
      const preset=effectPresets.find(p=>p.name===input.preset)
      if(!preset)throw Error('Unknown effect preset. See catalog presets.')
      layer.cues.push(...stampPreset(preset,point(input.at),map))
      continue
    }
    const spec=effectById(input?.id)
    if(!spec)throw Error('Unknown effect. See catalog effects.')
    fields(input,[...schema.effects,...Object.keys(spec.fields)],'effect')
    const {at,prop,to,...cue}=input
    if(prop!==undefined){
      if(typeof prop!=='string'||!Object.hasOwn(r.props,prop)||at!==undefined||cue.mode&&cue.mode!=='attached')
        throw Error('Use an existing prop name on an attached effect without at.')
      cue.mode='attached'
      cue.prop=prop
    }else if(cue.mode!=='global'||at!==undefined)Object.assign(cue,point(at))
    if(to!==undefined){
      if(cue.mode!=='path')throw Error('Only path effects have a destination.')
      cue.to=point(to)
    }
    if((cue.count!==undefined&&!['area','path'].includes(cue.mode))||cue.spread!==undefined&&cue.mode!=='area')
      throw Error('Use count only for paths and areas, and spread only for areas.')
    if(cue.trigger!==undefined){
      const kind=cue.trigger?.kind
      const extra=kind==='enter'?['radius']:kind==='threshold'?['threshold']:['capture','loss'].includes(kind)?['point']:[]
      fields(cue.trigger,['kind',...extra],'trigger')
    }
    layer.cues.push(cue)
    if(layer.cues.length>MAX_CUES)throw Error('Limit a mission to '+MAX_CUES+' effects.')
  }
  return layer
}

function classic(m,point){
  fields(m,schema.mission,'mission')
  const map=emptyMap()
  for(const kind of singles)if(Object.hasOwn(m,kind))place(map,kind,point(m[kind]))
  list(m.enemies??[],'mission.enemies').forEach((p,i)=>{
    if(Array.isArray(p)||typeof p==='string')p={at:p}
    fields(p,schema.enemies,'mission.enemies.'+i)
    const to=Object.hasOwn(p,'to')?point(p.to):null
    place(map,to?'patrol':'guard',point(p.at),range(p.r??2,0,3,'facing',true),1,to)
  })
  const {teamRescue=false,initialRoe='free',collectIntel=false}=m
  return {items:map.items,settings:{teamRescue,initialRoe,collectIntel}}
}

function resolveOperations(ops,point){
  function area(p,search=false){
    if(p&&Object.hasOwn(p,'at')){
      fields(p,schema.area,'area')
      if(p.alternates!==undefined&&!search)throw Error('Alternate lists require a Story search.')
      return {...zone(point(p.at),p.radius),
        ...(p.alternates!==undefined?{alternates:list(p.alternates,'alternates').map(a=>zone(point(a)))}:{}),...(p.other!==undefined?{other:zone(point(p.other))}:{})}
    }
    return zone(point(p))
  }
  if(list(ops,'operations').length>8)throw Error('Use at most 8 operations.')
  return ops.map(input=>{
    fields(input,schema.operations,'operation')
    if(input.template!==undefined&&typeof input.template!=='string')throw Error('Choose an operation template.')
    const op={...input}
    for(const k of ['alpha','bravo','exit','rally'])if(Object.hasOwn(op,k))op[k]=area(op[k])
    if(Object.hasOwn(op,'posts'))op.posts=list(op.posts,'posts').map(p=>{
      fields(p,schema.posts,'post')
      const at=area(p.at)
      return {...createPost(at),...p,at,to:p.to==null?null:area(p.to)}
    })
    if(Object.hasOwn(op,'stages'))op.stages=list(op.stages,'stages').map(s=>{
      fields(s,schema.stages,'stage')
      return {...s,goals:list(s.goals,'goals').map(g=>{
        fields(g,schema.goals,'goal')
        if(typeof g.kind!=='string'||!Object.hasOwn(goalKinds,g.kind))throw Error('Unknown goal. Choose '+Object.keys(goalKinds).join(', ')+'.')
        if(g.kind==='extract'&&g.at!==undefined)throw Error('Set operation.exit for extraction. Commander ignores an extract task location.')
        if(g.intel&&!op.story)throw Error('Intel requires Story settings.')
        return g.at===undefined?g:{...g,at:area(g.at,op.story&&g.kind==='search')}
      })}
    })
    return op
  })
}
export function orders(map,plans,prior=[],existing=[]){
  return plans.map((plan,i)=>{
    // Keep inferred positions, including default vehicle targets, stable on
    // difficulty-only edits. Removing an override needs fresh template defaults.
    const previous=prior[i]
    const reuse=previous&&existing[i]&&previous.template===plan.template&&
      Object.keys(previous).every(k=>Object.hasOwn(plan,k))
    const op={...(reuse?existing[i]:createOperation(map,plan.template)),...plan}
    if(plan.stages)op.stages=plan.stages.map(s=>({...createStage(map),...s,
      goals:s.goals.map(g=>({...createGoal(map,g.kind),...g,...(g.kind==='extract'?{at:op.exit}:{})}))}))
    return op
  })
}

export function planRecipe(input,forceDefaults){
  fields(input,schema.recipe,'recipe')
  const r={...defaults,...input},name=text(r.name,32,'name'),seed=range(r.seed,0,4294967295,'seed',true)
  if(typeof r.description!=='string'||r.description.length>1200)throw Error('description must be at most 1200 characters.')
  fields(r.terrain,schema.terrain,'terrain')
  if('site' in r.terrain&&r.terrain.site!=='canal-village')throw Error('Unknown terrain.site.')
  const landform=cleanLandform({size:r.size,base:'rolling',seed,relief:100,...r.terrain})
  const limits=r.terrain.range
  if(limits!==undefined&&(!Array.isArray(limits)||limits.length!==2||!limits.every(Number.isFinite)||limits[0]<minGrade/100||limits[1]>maxGrade/100||limits[0]>=limits[1]))
    throw Error('terrain.range needs [min,max] metres within -50..70.')
  fields(r.environment,schema.environment,'environment')
  fields(r.theater,schema.theater,'theater')
  if(typeof r.pack!=='string')throw Error('Choose an environment pack.')
  const preset=packPreset({},r.pack)
  const look=r.environment.time==='dusk'?{time:'day',exposure:r.environment.exposure??68}:{}
  const environment=cleanEnvironment({...preset.environment,...r.environment,...look})
  const theater=cleanTheater({...preset.theater,...r.theater})
  const point=locations(r,r.size/2)
  function path(a,id){
    const line=list(a,id).map(point)
    if(!line.length||line.some((p,i)=>i&&dist(p,line[i-1])<1))throw Error(id+' needs points at least 1 m apart.')
    return line
  }
  const regions=entries(r.regions,'regions').map(([id,s])=>{
    fields(s,schema.regions,'regions.'+id)
    if(typeof s.brush!=='string'||!Object.hasOwn(brushes,s.brush))throw Error('Choose a terrain brush for '+id+'.')
    if((s.at===undefined)===(s.path===undefined))throw Error(id+' needs exactly one of at or path.')
    if(s.elevation!==undefined&&s.brush!=='flat')throw Error(id+' elevation is only for flat pads.')
    return {id,brush:s.brush,radius:range(s.radius??16,2,r.size/2,id+'.radius'),
      step:range(s.step??1,.01,120,id+'.step'),line:path(s.path??[s.at],id),
      elevation:s.elevation===undefined?undefined:range(s.elevation,-50,70,id+'.elevation')}
  })
  const roads=entries(r.roads,'roads').map(([id,s])=>{
    if(Array.isArray(s))s={path:s}
    fields(s,schema.roads,'roads.'+id)
    const line=path(s.path,id)
    if(line.length<2)throw Error(id+' needs at least two road points.')
    if(s.heights!==undefined&&(!s.grade||!Array.isArray(s.heights)||s.heights.length!==line.length||!s.heights.every(n=>Number.isFinite(n)&&n>=-50&&n<=70)))
      throw Error(id+' needs grade and one height (-50..70 m) per road point.')
    return {id,line,grade:range(s.grade??0,0,r.size/2,id+'.grade'),heights:s.heights}
  })
  const groups={}
  for(const type of ['props','sites','scatter'])for(const [id,s] of entries(r[type],type)){
    const key=type+'.'+id
    try{
      if(type==='props'){
        fields(s,schema.props,'prop')
        if(typeof s.k!=='string'||!Object.hasOwn(fieldTypes,s.k)||[...singles,...actors,'road'].includes(s.k))throw Error('Choose a scenery asset.')
        groups[key]={k:s.k,...point(s.at),r:range(s.r??0,0,3,'r',true),s:range(s.s??1,.5,2,'s')}
        if(Object.hasOwn(s,'board')){
          if(s.k!=='sign')throw Error('Only road signs take board text.')
          groups[key].board=s.board
        }
      }else{
        const {at,...options}=s
        if(['x','z','id'].some(k=>Object.hasOwn(options,k)))throw Error('Use at for location and a named entry for id.')
        const spec={id,seed:parseInt(digest([seed,key]).slice(0,8),16),...options,...point(at??(s.whole?[0,0]:undefined))}
        if(type==='sites')checkSite(spec)
        else checkScatter(spec)
        groups[key]=spec
      }
    }catch(e){throw Error(key+' · '+e.message)}
  }
  const mission=classic(r.mission,point),operations=resolveOperations(r.operations,point)
  fields(r.deployment,schema.deployment,'deployment')
  if(!operations.length&&Object.keys(r.deployment).length)throw Error('Add operations before setting deployment.')
  const studioEffects=resolveEffects(r,point,landform)
  let battlefield
  if(r.battlefield!==undefined){
    if(!r.forces&&operations.some(op=>!op.story))throw Error('Battlefields require a classic mission or Story operations.')
    fields(r.battlefield,schema.battlefield,'battlefield')
    const zone=r.battlefield.territory
    if(zone!==undefined){
      fields(zone,schema.territory,'battlefield.territory')
      if(zone.sides!==undefined)for(const [i,side] of list(zone.sides,'battlefield.territory.sides').entries())
        fields(side,schema.sides,'battlefield.territory.sides.'+i)
    }
    battlefield=battlePreset(zone&&forceDefaults!==null?
      {...r.battlefield,territory:{...zone,sides:draftForces(zone.sides,forceDefaults)}}:r.battlefield)
  }
  const forces=resolveForces(r,point,fields,digest,groups)
  checkBudget(r.budget)
  const deployment=operations.length?{index:1,seed,...r.deployment}:null
  const firefight=Object.hasOwn(r,'firefight')?cleanFirefight(r.firefight):undefined
  return {name,description:r.description,seed,firefight,environment,theater,mission,operations,deployment,studioEffects,battlefield,forces,
    terrain:{landform,limits,regions,grades:roads.filter(o=>o.grade)},roads:roads.map(s=>s.line),groups,budget:r.budget}
}
