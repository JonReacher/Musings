import {cleanForces,DEFAULT_CAP,forceId,forceBudget,groupFields,policies} from '../../ridgeline/src/forces/format.js'
import {staging,supportOwner} from '../../ridgeline/src/forces/territorial.js'
import {deploymentIssues} from '../../ridgeline/src/forces/geometry.js'
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {forceScene,candidates,suggest,populatePosts,presetCounts} from '../src/force-draft.js'

export const recipeFields={
  forces:['version','cap','groups'],
  garrison:[...groupFields.common,...groupFields.garrison,'preset','visible','patrols','auto','site'],
  territorial:[...groupFields.common,...groupFields.territorial]
}

// A recipe may embed the portable form verbatim or resolve each pin
// against the same named sites and landmarks as mission markers.
export function resolveForces(r,point,fields,digest,groups){
  const v=r.forces
  if(v===undefined)return
  fields(v,recipeFields.forces,'forces')
  if(v.version!==undefined&&v.version!==1||!Array.isArray(v.groups))throw Error('Use forces version 1 with a groups array.')
  const pin=(p,allowed=[])=>{
    if(p&&Object.hasOwn(p,'at')){
      fields(p,['at',...allowed],'force pin')
      const {at,...attrs}=p
      return {...point(at),...attrs}
    }
    if(p?.x!==undefined||p?.z!==undefined)return {...p}
    return point(p)
  }
  const ids=[]
  for(const raw of v.groups){
    if(!Object.hasOwn(policies,raw?.policy))throw Error('Choose garrison or territorial for each force group.')
    const id=forceId(raw.id,'forces.groups.id'),key='forces.'+id
    fields(raw,recipeFields[raw.policy],key)
    if(ids.includes(id))throw Error('Duplicate force ID '+id+'.')
    ids.push(id)
    const g={seed:parseInt(digest([r.seed,key]).slice(0,8),16),...raw,area:pin(raw.area,['radius'])}
    let {preset,visible,patrols,auto,site}=g
    for(const k of ['preset','visible','patrols','auto','site'])delete g[k]
    if(g.policy==='garrison'){
      if(preset!==undefined){
        const counts=presetCounts(preset,g.seed)
        if(visible===undefined&&!g.posts)visible=counts.visible
        if(g.reserve===undefined)g.reserve=counts.reserve
        if(auto===undefined&&!g.shelters)auto=true
        if(g.cap===undefined)g.cap=Math.max(12,(visible??g.posts.length)+4)
      }
      if(auto!==undefined&&typeof auto!=='boolean'||auto&&g.shelters!==undefined)
        throw Error(key+' · Choose automatic allocation or an explicit shelters list.')
      if(site!==undefined&&(!auto||typeof site!=='string'||!Object.hasOwn(r.sites,site)))
        throw Error(key+' · Use a named site with automatic allocation.')
      if(g.posts!==undefined&&visible!==undefined||patrols!==undefined&&visible===undefined)
        throw Error(key+' · Choose explicit posts or generated visible and patrols counts.')
      if(g.posts!==undefined&&!Array.isArray(g.posts))throw Error(key+'.posts must be a list.')
      if(g.posts!==undefined)g.posts=g.posts.map(p=>{
        const q=pin(p,['to','r'])
        if(q.to!==undefined)q.to=pin(q.to)
        return q
      })
    }else for(const k of ['starts','gates','route','destinations']){
      if(g[k]!==undefined&&!Array.isArray(g[k]))throw Error(key+'.'+k+' must be a list.')
      if(g[k]!==undefined)g[k]=g[k].map(p=>pin(p,k==='gates'||k==='destinations'?['radius']:[]))
    }
    const spec=cleanForces({version:1,groups:[g]},r.size/2).groups[0]
    groups[key]={spec,visible,patrols,auto,site}
  }
  return {version:1,cap:v.cap===undefined?DEFAULT_CAP:v.cap,ids}
}

export function forceHashes(data,digest,result){
  const layer=data.forces
  if(!Array.isArray(layer?.groups))return
  result.forces=digest({version:layer.version,cap:layer.cap,ids:layer.groups.map(g=>g.id)})
  for(const g of layer.groups)result['forces.'+g.id]=digest(g)
}

export function placeForces(data,before,prior,plan,changed,notes){
  const reconfigure=changed.has('forces'),settings=plan.forces
  if(!settings&&reconfigure)return
  if(!settings&&!prior)return
  const old=new Map(prior?.groups.map(g=>[g.id,g])??[])
  const ids=reconfigure?settings.ids:[...old.keys()]
  const groups=ids.map(id=>changed.has('forces.'+id)?structuredClone(plan.groups['forces.'+id].spec):old.get(id))
  const layer=data.forces={version:1,cap:reconfigure?settings.cap:prior.cap,groups}
  // A named standalone prop can change position or orientation and keep
  // its ID. Replacing an entire generated site requires explicit repair.
  for(const item of before)if(item.forceId&&!data.items.includes(item)){
    const next=typeof item.gs==='string'&&item.gs.startsWith('props.')&&data.items.find(o=>o.gs===item.gs)
    if(next&&!next.forceId)next.forceId=item.forceId
    else for(const g of groups)if(g.shelters?.some(s=>s.building===item.forceId)&&!changed.has('forces.'+g.id))
      throw Error('Replacing '+item.forceId+' affects '+g.name+'. Reassign the building or use --regen forces.'+g.id+' with automatic allocation.')
  }
  // A removed binding on an untouched group is a repairable error, not
  // permission to attach the next prop that happens to have its old name.
  const requested=groups.filter(g=>changed.has('forces.'+g.id)&&g.policy==='garrison')
  for(const g of requested)for(const s of g.shelters??[]){
    if(data.items.some(o=>o.forceId===s.building))continue
    const item=data.items.find(o=>o.gs==='props.'+s.building)
    if(item&&!item.forceId)item.forceId=s.building
  }
  if(!requested.length)return
  const scene=forceScene(editableMap(data))
  for(const g of requested){
    const key='forces.'+g.id,{visible,patrols,auto,site}=plan.groups[key]
    if(visible!==undefined)populatePosts(scene,layer,g,visible,patrols)
    if(auto){
      const missing=suggest(scene,layer,g,site)
      if(missing)notes.push({key,warning:missing+' reserves lack a usable shelter.'})
    }
  }
  for(const [i,id] of Object.entries(scene.ids))data.items[i].forceId=id
}

export function inspectForces(map){
  const scene=forceScene(map)
  const rooms=scene.rooms.map(({index,o,gs})=>({index,building:o.forceId,owner:gs,k:o.k,x:o.x,z:o.z}))
  if(!map.forces)return {rooms}
  const field=map.forces.groups.filter(g=>g.policy==='territorial')
  const positions=(g,opening)=>staging(scene.world,g,opening).map(({gate,points})=>({...gate,positions:points.length}))
  return {layer:map.forces,budget:forceBudget(map),rooms,issues:deploymentIssues(scene.world),
    formations:field.map(g=>({id:g.id,assembly:positions(g,true),gates:positions(g,false),
      support:(map.battlefield?.vehicles??[]).flatMap((v,i)=>supportOwner(map.forces,v)===g?[i]:[])})),
    sectors:map.forces.groups.filter(g=>g.policy==='garrison').map(g=>({id:g.id,
      shelters:candidates(scene,map.forces,g).map(({index,id,capacity,exits,used})=>({index,id,capacity,exits,used}))}))}
}
