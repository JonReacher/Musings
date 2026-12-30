// Portable presentation cues. Fail closed on invalid settings, copy only
// recognized fields, and keep the source free of clocks and runtime handles.
import {defaultEffect,effectById,validEffect} from './studio-effects.js'
import {actors,singles,mapBound,round} from './world.js'

export const MAX_CUES=96
export const canAttach=o=>!!o&&!actors.includes(o.k)&&!singles.includes(o.k)
export function cueModes(id){
  const fields=effectById(id)?.fields
  if(!fields)return []
  return ['point','area',...('direction' in fields?['direction']:[]),'path','global','attached']
}

export function defaultCue(id,{x=0,z=0}={}){
  const effect=defaultEffect(id)
  if(!effect)throw Error('Choose an effect from the library.')
  return {...effect,x,z,mode:'point',height:0,delay:0,interval:0,until:0,jitter:0,chance:100,time:'any',disabled:false}
}

function cleanCue(raw,map,edge){
  if(!validEffect(raw))throw Error('Unknown effect or invalid effect settings.')
  const cue=defaultCue(raw.id)
  for(const key of Object.keys(effectById(raw.id).fields))if(Object.hasOwn(raw,key))cue[key]=raw[key]
  const read=(k,initial=cue[k])=>Object.hasOwn(raw,k)?raw[k]:initial
  function number(key,value,lo,hi){
    if(!Number.isFinite(value)||value<lo||value>hi)throw Error(key+' must be between '+lo+' and '+hi+'.')
    return value
  }
  const point=p=>({x:round(number('X',p?.x,-edge,edge)),z:round(number('Z',p?.z,-edge,edge))})
  cue.mode=read('mode')
  if(!cueModes(cue.id).includes(cue.mode))throw Error('Choose a supported placement mode.')
  if(cue.mode==='attached'){
    const item=map.items[raw.item]
    if(!Number.isSafeInteger(raw.item)||!canAttach(item))throw Error('Attach to an existing scenery object.')
    cue.item=raw.item
    Object.assign(cue,point(item))
  }else if(cue.mode!=='global'||'x' in raw||'z' in raw)Object.assign(cue,point(raw))
  if(cue.mode==='area'||cue.mode==='path'){
    cue.count=number('Count',read('count',3),1,12)
    if(!Number.isInteger(cue.count))throw Error('Use a whole number of instances.')
    if(cue.mode==='area')cue.spread=number('Spread',read('spread',8),1,100)
    else{
      cue.to=point(raw.to)
      if(Math.hypot(cue.to.x-cue.x,cue.to.z-cue.z)<1)throw Error('Extend the path to at least one metre.')
    }
  }
  for(const key of ['delay','interval','until'])cue[key]=number(key,read(key),0,3600)
  if(cue.interval&&cue.interval<.5)throw Error('Repeat every half second or longer.')
  if(cue.until&&cue.until<cue.delay)throw Error('Stop time precedes the first cue.')
  cue.height=number('Height',read('height'),0,60)
  for(const key of ['jitter','chance'])cue[key]=number(key,read(key),0,100)
  cue.time=read('time')
  if(!['any','day','night'].includes(cue.time))throw Error('Choose day, night or either.')
  cue.disabled=read('disabled')
  if(typeof cue.disabled!=='boolean')throw Error('Choose whether this cue is enabled.')
  if(Object.hasOwn(raw,'group')){
    const group=raw.group
    if(typeof group!=='string'||!group.trim()||group.trim().length>32||/[\x00-\x1f\x7f]/.test(group))
      throw Error('Give the group a name of 1–32 characters on one line.')
    cue.group=group.trim()
  }
  if(Object.hasOwn(raw,'trigger')){
    const t=raw.trigger,kind=t?.kind
    if(!['enter','alarm','capture','loss','destroyed','wave','threshold','impact'].includes(kind))
      throw Error('Choose a supported effect trigger.')
    cue.trigger={kind}
    if(kind==='enter'){
      if(cue.mode==='global')throw Error('Give the entry region a fixed location.')
      cue.trigger.radius=number('Entry radius',t.radius,1,100)
    }
    if(kind==='capture'||kind==='loss'){
      if(Object.hasOwn(t,'point')){
        if(!Number.isInteger(t.point)||t.point<0||t.point>2)throw Error('Choose one of the three battlefield points.')
        cue.trigger.point=t.point
      }
    }
    if(kind==='threshold')cue.trigger.threshold=number('Director threshold',t.threshold,.1,2)
  }
  return cue
}

export function cleanStudioEffects(raw,map,bound=mapBound(map)){
  if(raw?.version!==1||!Array.isArray(raw.cues)||raw.cues.length>MAX_CUES)
    throw Error('Use Studio effects version 1 with up to '+MAX_CUES+' cues.')
  return {version:1,cues:Array.from(raw.cues,(cue,i)=>{
    try{return cleanCue(cue,map,bound-1)}
    catch(e){throw Error('Effect '+(i+1)+' · '+e.message)}
  })}
}

// Item offsets are portable, object references are local to one edit. Capture
// before erasing or filtering scenery so an index never targets its successor.
export function trackAttachments(map){
  const refs=map.studioEffects?.cues.filter(c=>c.mode==='attached').map(c=>[c,c.item,map.items[c.item]])
  if(!refs?.length)return
  return items=>{
    for(const [cue,old,item] of refs){
      if(cue.mode!=='attached'||cue.item!==old)continue
      const index=items[old]===item?old:items.indexOf(item)
      if(index<0){
        cue.mode='point'
        delete cue.item
      }else{
        cue.item=index
        cue.x=item.x;cue.z=item.z
      }
    }
  }
}
