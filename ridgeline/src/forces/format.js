// Portable, opt-in force layer. Layouts without it keep their historical
// battlefield defaults. Only validated runtime data crosses the co-op link.
export const FORCE_VERSION=1
export const MAX_GROUPS=24, MAX_SLOTS=112, DEFAULT_CAP=96
export const policies={garrison:'Reactive Garrison',territorial:'Territorial Warfare'}
export const garrisonPresets={
  checkpoint:{name:'Small checkpoint',visible:[2,3],reserve:[2,4]},
  camp:{name:'Small camp',visible:[3,5],reserve:[5,10]},
  farmstead:{name:'Farmstead',visible:[2,4],reserve:[4,8]},
  village:{name:'Village',visible:[4,8],reserve:[12,24]},
  base:{name:'Large military camp',visible:[8,12],reserve:[20,40]},
  district:{name:'Urban district',visible:[8,15],reserve:[25,50]}
}
// Numeric controls, the reader and Level CLI catalog share these ranges.
// [minimum, maximum, default]. Counts and seconds are whole numbers.
export const forceRanges={
  common:{seed:[0,4294967295,1],cap:[1,50,12],reserve:[0,1000,0],wave:[1,50,2],interval:[1,600,5]},
  garrison:{response:[1,1000,150],delay:[0,120,2],alertFor:[1,600,35],clearance:[2,150,6]},
  territorial:{start:[0,50,8],clearance:[8,500,24],setback:[8,500,24],replacements:[0,100,0]}
}
// Version 1 field formations start with the same small detachment in
// both authoring tools and sparse mission files. A missing garrison
// reserve still means zero, so manual posts never invent an allocation.
export const fieldDefaults={start:forceRanges.territorial.start[2],cap:forceRanges.common.cap[2],reserve:24,interval:18,wave:3}
export const groupFields={
  common:['id','name','policy','faction','enabled','director','area',...Object.keys(forceRanges.common)],
  garrison:['posts','shelters',...Object.keys(forceRanges.garrison)],
  territorial:['starts','gates','route','destinations','vehicles','includeSquads',...Object.keys(forceRanges.territorial)]
}
export const forceLimits={groups:MAX_GROUPS,slots:MAX_SLOTS,cap:[1,100,DEFAULT_CAP],posts:24,shelters:64,
  area:[3,1000],gate:[1,30,5],destination:[2,50,10],starts:8,gates:8,route:12,destinations:8}
export const identifier=/^[a-zA-Z][a-zA-Z0-9_-]{0,47}$/
export function forceError(field,cause,fix='Check the field in AI & Forces or run catalog forces.',code='force.format',point){
  const issue={severity:'error',code,location:{field},cause,fix}
  if(point)Object.assign(issue.location,{x:point.x,z:point.z})
  return Object.assign(Error(field+' · '+cause),{issue,point})
}
function record(value,keys,path){
  if(!value||typeof value!=='object'||Array.isArray(value))throw forceError(path,'Expected an object.')
  for(const key of Object.keys(value))if(!keys.includes(key))throw forceError(path+'.'+key,'Unknown force field.')
}
function number(value,[min,max,fallback],path){
  if(value===undefined&&fallback!==undefined)return fallback
  if(!Number.isInteger(value)||value<min||value>max)
    throw forceError(path,'Expected a whole number from '+min+' to '+max+'.')
  return value
}
function flag(value,fallback,path){
  if(value===undefined)return fallback
  if(typeof value!=='boolean')throw forceError(path,'Choose true or false.')
  return value
}
export function forceId(value,path){
  if(typeof value!=='string'||!identifier.test(value))throw forceError(path,'Use a letter followed by up to 47 letters, digits, underscores or hyphens.')
  return value
}
function list(value,key,path,read){
  if(value===undefined)value=[]
  if(!Array.isArray(value)||value.length>forceLimits[key])
    throw forceError(path,'Use a list of up to '+forceLimits[key]+' '+key+'.')
  return value.map((v,i)=>read(v,path+'.'+i))
}

export function cleanForces(raw,bound){
  record(raw,['version','cap','groups'],'forces')
  if(raw.version!==FORCE_VERSION)throw forceError('forces.version','Unsupported force deployment version.')
  const cap=number(raw.cap,forceLimits.cap,'forces.cap')
  if(!Array.isArray(raw.groups))throw forceError('forces.groups','Provide a list of force groups.')
  const ids=new Set()
  function xy(v,path,extra=[]){
    record(v,['x','z',...extra],path)
    for(const key of ['x','z'])if(!Number.isFinite(v[key])||Math.abs(v[key])>bound-1||Math.round(v[key]*100)/100!==v[key])
      throw forceError(path+'.'+key,'Use metres inside the field with at most two decimal places.')
    return {x:v.x,z:v.z}
  }
  function area(v,path,range=forceLimits.area){
    return {...xy(v,path,['radius']),radius:number(v.radius,range,path+'.radius')}
  }
  const groups=list(raw.groups,'groups','forces.groups',(v,path)=>{
    if(!Object.hasOwn(policies,v?.policy))throw forceError(path+'.policy','Choose garrison or territorial.')
    const {policy}=v,local=policy==='garrison'
    record(v,[...groupFields.common,...groupFields[policy]],path)
    const id=forceId(v.id,path+'.id')
    if(ids.has(id))throw forceError(path+'.id','Duplicate group ID '+id+'.','Give every group its own ID.','force.owner')
    ids.add(id)
    const name=v.name===undefined?id:v.name
    if(typeof name!=='string'||name.trim()!==name||!name||name.length>40)
      throw forceError(path+'.name','Use a name of 1–40 characters without outer spaces.')
    const faction=v.faction===undefined?'enemy':v.faction
    if(faction!=='enemy'&&(local||faction!=='friendly'))
      throw forceError(path+'.faction',local?'A garrison defends enemy posts.':'Choose friendly or enemy.')
    const g={id,name,policy,faction,enabled:flag(v.enabled,true,path+'.enabled'),director:flag(v.director,false,path+'.director'),
      area:area(v.area,path+'.area')}
    for(const [key,range] of Object.entries({...forceRanges.common,...forceRanges[policy]}))
      g[key]=number(!local&&v[key]===undefined?fieldDefaults[key]:v[key],range,path+'.'+key)
    if(local){
      g.posts=list(v.posts,'posts',path+'.posts',(p,k)=>({...xy(p,k,['r','to']),r:number(p.r,[0,3,0],k+'.r'),
        ...(p.to===undefined?{}:{to:xy(p.to,k+'.to')})}))
      g.shelters=list(v.shelters,'shelters',path+'.shelters',(p,k)=>{
        record(p,['building','count'],k)
        return {building:forceId(p.building,k+'.building'),count:number(p.count,[1,50],k+'.count')}
      })
    }else{
      g.vehicles=flag(v.vehicles,true,path+'.vehicles')
      g.includeSquads=flag(v.includeSquads,false,path+'.includeSquads')
      for(const key of ['starts','route'])g[key]=list(v[key],key,path+'.'+key,xy)
      g.gates=list(v.gates,'gates',path+'.gates',(p,k)=>area(p,k,forceLimits.gate))
      g.destinations=list(v.destinations,'destinations',path+'.destinations',(p,k)=>area(p,k,forceLimits.destination))
    }
    return g
  })
  return {version:FORCE_VERSION,cap,groups}
}

export const strength=g=>g.policy==='garrison'?g.posts.length:g.start
// Dedicated posts never turn into anonymous replacement slots on death.
export const slots=g=>g.policy==='garrison'?g.posts.length+Math.min(g.cap,g.reserve):Math.min(g.cap,g.start+g.reserve)
export const inside=(p,area)=>(p.x-area.x)**2+(p.z-area.z)**2<=area.radius**2

// Include all operation slots in the wire limit, and all authored AI in
// the live budget. Player squads and the prisoner have dedicated seats.
export function forceBudget(map){
  const {groups,cap}=map.forces
  const guards=map.items.filter(v=>v.k==='guard'||v.k==='patrol').length
  const plans=map.operations??[]
  const count=Math.max(guards,...plans.map(op=>op.posts.length))
  const authored=Math.max(guards,...plans.map(op=>Math.min(op.cap,op.posts.length)))
  const opening=Math.max(guards,...plans.map(op=>op.posts.filter(p=>!p.stage).length))
  let initial=opening,allocated=count,peak=authored
  for(const g of groups)if(g.enabled){
    // A migrated city formation counts the players in its authored
    // strength. A solo operation may initially deploy just one pair.
    const shared=g.includeSquads?(plans.some(op=>op.support!==1)?3:5):0
    initial+=Math.max(0,strength(g)-shared)
    allocated+=slots(g)
    peak+=Math.min(g.cap,strength(g)+g.reserve)
  }
  return {cap,initial,peak,slots:allocated,authored}
}
