import {forceHashes,placeForces} from './forces.mjs'
import {isDeepStrictEqual} from 'node:util'
import {actors,singles} from '../../ridgeline/src/world.js'
import {editableMap,editorJSON,editorFields,configureOperations,configureMission,configureTheater} from '../../ridgeline/src/editor-state.js'
import {readMission} from '../src/files.js'
import {draftForces} from '../src/territory-draft.js'
import {terrainSettings} from '../src/terrain.js'
import {ground} from './ground.mjs'
import {orders,planRecipe,digest} from './recipe.mjs'
import {generateSite,generateScatter} from './sites.mjs'

const raw=map=>JSON.parse(editorJSON(map))
const actorsOrStarts=o=>actors.includes(o.k)||singles.includes(o.k)
const groupKey=k=>typeof k==='string'&&/^(props|sites|scatter)\./.test(k)
const optional=['studioEffects','battlefield','firefight']
const common=['name','seed','description','environment','theater','roads','deployment']
function hashes(data){
  const groups=new Map()
  for(const item of data.items)if(groupKey(item.gs)){
    if(!groups.has(item.gs))groups.set(item.gs,[])
    // A binding belongs to the force layer. Adding one to a generated
    // building must not mark an unrelated scenery lot as manually moved.
    if(data.forces&&item.forceId){
      const {forceId,...placement}=item
      groups.get(item.gs).push(placement)
    }else groups.get(item.gs).push(item)
  }
  const result={terrain:digest([data.landform,data.terrainPaint]),
    operations:digest(data.operations??[]),
    mission:digest([data.items.filter(actorsOrStarts),data.teamRescue,data.collectIntel,data.initialRoe])}
  for(const field of common)result[field]=digest(data[field]??null)
  for(const k of optional)if(Object.hasOwn(data,k))result[k]=digest(data[k])
  for(const [key,items] of groups)result[key]=digest(items)
  forceHashes(data,digest,result)
  return result
}

export function open(text){
  return readMission(text,{confirmedLarge:true,onNormalize(){
    throw Error('Studio would normalize authored values. Check coordinates, name and precision in a copy first.')
  }})
}
export function provenance(map){
  const {studioRecipe}=editorFields('',map)
  if(studioRecipe?.version!==1||!studioRecipe.recipe||!studioRecipe.hashes)
    throw Error('No recipe history. Use adopt for a manual mission, or start from the original generated JSON.')
  return studioRecipe
}

// Attach a recipe to a hand-built scene without trying to infer its lots,
// brush history or operation templates. The imported layers stay read-only
// for recipe updates. Direct, explicit editor changes remain possible.
export function adopt(source){
  const map=open(source)
  if(Object.hasOwn(editorFields('',map),'studioRecipe'))throw Error('This mission already contains studioRecipe. Use update or edit.')
  if(map.version<4)configureTheater(map)
  const data=raw(map)
  if(data.items.some(o=>groupKey(o.gs)))throw Error('A custom gs tag conflicts with recipe ownership. Rename it in a copy.')
  const {size,...terrain}=terrainSettings(map),{region:pack,...theater}=map.theater
  const recipe={name:map.name,seed:map.seed,size,terrain,pack,theater,environment:map.environment}
  const imported=['seed','terrain','mission','roads','description']
  if(map.version===5||Object.hasOwn(data,'operations')||Object.hasOwn(data,'deployment'))imported.push('operations','deployment')
  for(const k of [...optional,'forces'])if(Object.hasOwn(data,k))imported.push(k)
  // An opaque legacy field must never be discarded by a pack replacement.
  for(const k of ['environment','theater'])if(editorFields('',map[k])!==map[k])imported.push(k)
  data.studioRecipe={version:1,recipe,imported,hashes:hashes(data)}
  return editableMap(data)
}

function changes(plan,previous,regenerate){
  const keys=new Set([...common,'terrain','mission','operations',...Object.keys(previous?.groups??{}),...Object.keys(plan.groups)])
  for(const k of [...optional,'forces'])if(plan[k]||previous?.[k])keys.add(k)
  const changed=new Set()
  for(const k of keys)if(!previous||!isDeepStrictEqual(plan[k]??plan.groups[k],previous[k]??previous.groups[k]))changed.add(k)
  for(const k of regenerate){
    if(k.startsWith('regions.')&&plan.terrain.regions.some(s=>s.id===k.slice(8))){
      changed.add('terrain')
      continue
    }
    if(!keys.has(k))throw Error('Cannot regenerate '+k+'. Choose '+[...keys].join(', ')+'.')
    changed.add(k)
    if(k==='forces')for(const id of plan.forces?.ids??[])changed.add('forces.'+id)
  }
  if(changed.has('mission')&&plan.operations.length)changed.add('operations')
  if(previous&&!plan.operations.length&&!previous.operations.length){
    changed.delete('operations')
    changed.delete('deployment')
  }
  return changed
}

export function produce(recipe,{source,regenerate=[],forceDefaults}={}){
  const start=performance.now()
  const map=source?(typeof source==='string'?open(source):editableMap(source)):null
  const history=map&&provenance(map)
  // A sparse recipe must rebuild the same way after the city is retuned.
  // Pre-existing histories without a snapshot use the legacy file defaults.
  const old=history&&planRecipe(history.recipe,history.forceDefaults??null)
  if(old?.battlefield?.territory)forceDefaults=history.forceDefaults??null
  if(recipe?.battlefield?.territory&&forceDefaults===undefined)forceDefaults=draftForces()
  const p=planRecipe(recipe,forceDefaults)
  const changed=changes(p,old,regenerate)
  const data=map?raw(map):{version:4,items:[]}
  const previous=history?.hashes??{}
  const current=map&&hashes(data)
  if(map){
    for(const k of changed)if(history.imported?.includes(k))
      throw Error('Imported '+k+' belongs to the original author. Use edit to change it explicitly.')
    for(const k of changed)if(previous[k]!==current[k])
      throw Error('Manual edit in '+k+'. Preserved the original. Edit a copy directly or reconcile with the source recipe before regenerating this part.')
  }
  for(const k of common)if(changed.has(k))data[k]=p[k]
  // Intermediate layouts have incomplete item arrays. Keep attachments
  // out of validation until all groups are back in their final order.
  const priorForces=data.forces
  if(map?.forces)delete data.forces
  // Keep the explicit deployment flag during partial layouts so a v5
  // operation does not accidentally opt into the legacy Story-only rules.
  if(p.forces||map?.forces&&!changed.has('forces')){
    const groups=map?.forces?priorForces.groups:[]
    // Reserve the known authored pins before sites and foliage are placed.
    // Newly generated posts will instead fit around the finished scenery.
    const ids=changed.has('forces')?p.forces.ids:groups.map(g=>g.id)
    data.forces={version:1,groups:ids.map(id=>changed.has('forces.'+id)?
      p.groups['forces.'+id].spec:groups.find(g=>g.id===id))}
  }
  const priorEffects=data.studioEffects
  delete data.studioEffects
  for(const key of ['battlefield','firefight'])if(changed.has(key)){
    if(p[key])data[key]=p[key]
    else delete data[key]
  }
  if(data.version===5&&changed.has('operations')&&Object.hasOwn(data,'battlefield')&&!p.battlefield)
    throw Error('Rename custom battlefield data before regenerating operations.')
  if(p.battlefield&&!data.forces&&data.version===5&&!changed.has('operations')&&!data.operations.every(op=>op.story))
    throw Error('Battlefields require a classic mission without staged operations.')
  const terrainPass=changed.has('terrain')?ground(p.terrain,old?.terrain,data,regenerate):undefined
  const existing=changed.has('mission')||regenerate.includes('operations')?undefined:data.operations
  if(changed.has('operations')){
    data.version=4
    delete data.operations
  }
  const deployment=data.deployment
  if(data.version===4&&changed.has('operations'))delete data.deployment
  const before=data.items
  const replacing=o=>groupKey(o.gs)&&changed.has(o.gs)
  data.items=before.filter(o=>!replacing(o)&&!(changed.has('mission')&&actorsOrStarts(o)))
  if(changed.has('mission'))data.items.unshift(...p.mission.items)
  // Insert new lots into their previous slot. Studio's interior variants and
  // intel case order depend on the ordering of physical objects.
  const positions=new Map()
  for(let i=before.length-1,next=null;i>=0;i--){
    const o=before[i]
    if(replacing(o))positions.set(o.gs,next)
    else if(!actorsOrStarts(o))next=o
  }
  const notes=[]
  function insert(key,items){
    const index=data.items.indexOf(positions.get(key))
    const start=index<0?data.items.length:index
    const batch=items.map(o=>({...o,gs:key}))
    data.items=data.items.slice(0,start).concat(batch,data.items.slice(start))
  }
  for(const [key,s] of Object.entries(p.groups))if(changed.has(key)&&key.startsWith('props.'))insert(key,[s])
  if(changed.has('mission')||changed.has('operations')){
    const draft=editableMap(data)
    if(changed.has('mission'))configureMission(draft,p.mission.settings)
    if(changed.has('operations')){
      const plans=orders(editableMap(draft),p.operations,old?.operations,existing)
      configureOperations(draft,plans,deployment)
    }
    const authored=raw(draft)
    for(const k of ['version','operations','deployment','collectIntel','teamRescue','initialRoe']){
      if(Object.hasOwn(authored,k))data[k]=authored[k]
      else delete data[k]
    }
  }
  for(const [key,s] of Object.entries(p.groups)){
    if(!changed.has(key)||key.startsWith('props.')||key.startsWith('forces.'))continue
    const generate=key.startsWith('sites.')?generateSite:generateScatter
    try{
      const {items,warnings}=generate(editableMap(data),s)
      for(const warning of warnings)notes.push({key,warning})
      insert(key,items)
    }catch(e){throw Error(key+' · '+e.message)}
  }
  placeForces(data,before,map?.forces?priorForces:null,p,changed,notes)
  let reindexed=false
  if(changed.has('studioEffects')){
    if(p.studioEffects){
      data.studioEffects=structuredClone(p.studioEffects)
      if(recipe.effects)for(const cue of data.studioEffects.cues)if(cue.prop){
        cue.item=data.items.findIndex(o=>o.gs==='props.'+cue.prop)
        delete cue.prop
      }
    }
  }else if(priorEffects!==undefined){
    data.studioEffects=priorEffects
    if(map.studioEffects)for(const cue of priorEffects.cues)if(cue.mode==='attached'){
      const oldItem=before[cue.item]
      let index=data.items.indexOf(oldItem)
      if(index<0&&typeof oldItem.gs==='string'&&oldItem.gs.startsWith('props.'))index=data.items.findIndex(o=>o.gs===oldItem.gs)
      if(index<0)throw Error('A replaced item carries an effect. Move the effect or revise the effects layer in this update.')
      cue.item=index
      reindexed=true
    }
  }
  const final=raw(editableMap(data)),next=hashes(final),baseline={...previous}
  if(reindexed&&previous.studioEffects===current.studioEffects)baseline.studioEffects=next.studioEffects
  // Never adopt a manual change merely because another field was updated.
  for(const k of changed){
    if(Object.hasOwn(next,k))baseline[k]=next[k]
    else delete baseline[k]
  }
  final.studioRecipe={...history,version:1,recipe:structuredClone(recipe),hashes:baseline}
  if(p.battlefield?.territory&&forceDefaults)final.studioRecipe.forceDefaults=structuredClone(forceDefaults)
  else delete final.studioRecipe.forceDefaults
  const result=editableMap(final)
  return {map:result,changed:[...changed],terrainPass,notes,generationMs:Math.round((performance.now()-start)*100)/100}
}

// Opt-in because a fresh reconstruction can be much more expensive than
// an edit. A mismatch can be intentional. Never adopt, move or delete it.
export function verify(map){
  const history=provenance(map)
  if(history.imported)throw Error('An adopted recipe requires the original mission. Keep the editable file.')
  const {map:rebuilt,generationMs}=produce(history.recipe,{forceDefaults:history.forceDefaults??null})
  const a=raw(map),b=raw(rebuilt)
  delete a.studioRecipe
  delete b.studioRecipe
  const ok=isDeepStrictEqual(a,b)
  const result={ok,mode:'rebuild',generationMs}
  if(!ok){
    const before=hashes(a),after=hashes(b)
    const keys=new Set([...Object.keys(before),...Object.keys(after)])
    result.differences=[...keys].filter(k=>before[k]!==after[k])
    if(!result.differences.length)result.differences.push('manual content or placement order')
    result.runtimeMatches=isDeepStrictEqual(JSON.parse(JSON.stringify(map)),JSON.parse(JSON.stringify(rebuilt)))
    result.fix='Preserve the editable file. Compare a fresh build separately if you need a self-contained recipe.'
  }
  return result
}
