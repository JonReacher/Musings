import {editableMap,editorJSON,fileWarning} from '../../ridgeline/src/editor-state.js'
import {fieldTypes,isMission,LEGACY_ITEMS} from '../../ridgeline/src/world.js'
import {transferLimit} from '../../ridgeline/src/network.js'

export {exportMission} from '../../ridgeline/src/editor-state.js'

// Disk size includes the author's fields. Only the validated runtime data
// travels in a co-op manifest, measured in UTF-16 code units.
export function sharingNotice(map){
  const bytes=new Blob([editorJSON(map)]).size
  const large=bytes>fileWarning,older=map.items.length>LEGACY_ITEMS
  const online=bytes>transferLimit(map)&&JSON.stringify(map).length>transferLimit(map)
  return [large?'Over 512 KiB. Confirm when opening the file.':'',
    online?'Too large for co-op. Reduce objects or terrain edits to share online.':
    older?'Use the updated Commander for this many objects.':''].filter(Boolean).join(' ')
}

// Compare the significant digits and decimal point, allowing 1.20, 12e-1
// and 1.2 to round-trip as the same value. Number() already keeps the sign.
function decimal(text){
  const [mantissa,power=0]=text.toLowerCase().split('e')
  const [whole,fraction='']=mantissa.replace('-','').split('.')
  const digits=(whole+fraction).replace(/^0+/,'')
  if(!digits)return '0'
  let end=digits.length
  while(digits[end-1]==='0')end--
  return digits.slice(0,end)+'e'+(digits.length-fraction.length+Number(power))
}

export function parse(text,maxDepth=64){
  let raw
  try{raw=JSON.parse(text)}catch{throw Error('Choose a valid JSON mission file.')}
  // JSON.parse accepts duplicate keys, overflowing numbers and rounded IDs.
  // Check tokens in the validated source, skipping all quoted string values.
  const stack=[]
  for(const [token,colon] of text.matchAll(/"(?:[^"\\]|\\.)*"(\s*:)?|-?\d[\d.eE+-]*|[{}[\]]/g)){
    if(token==='{'||token==='['){
      if(stack.length>=maxDepth)throw Error('Mission data is nested too deeply to edit safely.')
      stack.push(token==='{'?new Set():null)
    }else if(token==='}'||token===']')stack.pop()
    else if(colon){
      const key=JSON.parse(token.slice(0,-1)),keys=stack.at(-1)
      if(keys.has(key))throw Error('Duplicate JSON property. Give each field in an object a unique name.')
      keys.add(key)
    }else if(token[0]!=='"'){
      const n=Number(token)
      if(!Number.isFinite(n)||Math.abs(n)>Number.MAX_SAFE_INTEGER||
         token!==String(n)&&decimal(token)!==decimal(String(n)))
        throw Error('A number would lose precision. Store long IDs or exact values as quoted text.')
    }
  }
  return raw
}

export function readMission(text,{draft=false,confirmedLarge=false,onNormalize}={}){
  if(typeof text!=='string')throw Error('Choose a valid JSON mission file.')
  if(!draft&&!confirmedLarge&&new Blob([text]).size>fileWarning)throw Error('Confirm before opening a mission over 512 KiB.')
  const raw=parse(text.replace(/^\uFEFF/,''))
  if(!isMission(raw)||raw.version===2&&!raw.landform)
    throw Error('Choose a Ghost Commander version 1 mission, version 2 with terrain, version 3 with environment settings, version 4 with a scenery pack, or version 5 with operations.')
  if(!Array.isArray(raw.items)||!Array.isArray(raw.roads))throw Error('A mission needs items and roads arrays.')
  if(Object.hasOwn(raw,'name')&&typeof raw.name!=='string')throw Error('Mission name must be text.')
  if(Object.hasOwn(raw,'seed')&&(!Number.isInteger(raw.seed)||raw.seed<0||raw.seed>4294967295))
    throw Error('Scenery seed must be an integer between 0 and 4294967295.')
  for(const [i,o] of raw.items.entries()){
    if(typeof o?.k!=='string'||o.k==='road'||!Object.hasOwn(fieldTypes,o.k))
      throw Error('Unsupported mission object at position '+(i+1)+'. Check its kind in the original file.')
  }
  const map=editableMap(raw)
  if(onNormalize&&!preserved(raw,JSON.parse(editorJSON(map))))onNormalize()
  return map
}

// Preserve every saved field, including metadata. Property order can change
// and Commander can add defaults for omitted fields such as the seed.
function preserved(before,after){
  if(before===after)return true
  if(!before||!after||typeof before!=='object'||typeof after!=='object')return false
  if(Array.isArray(before)!==Array.isArray(after))return false
  return Object.keys(before).every(k=>Object.hasOwn(after,k)&&preserved(before[k],after[k]))
}

export function protectedLibrary(rawText,library,readable=null){
  if(rawText===null)return false
  try{
    const raw=parse(rawText,65) // One extra level for the library array.
    // reloadMaps() skips invalid entries and keeps First Light in slot zero.
    if(!Array.isArray(raw))return true
    if(raw.length===library.length-1&&preserved(raw,JSON.parse(editorJSON(library.slice(1)))))return false
    // Never let a normalized row masquerade as a safe original. If one
    // entry was skipped, unchanged neighbors may still be opened and exported.
    if(readable){
      const safe=new Set()
      for(const entry of raw){
        try{
          const copy=editorJSON(editableMap(entry))
          if(preserved(entry,JSON.parse(copy)))safe.add(copy)
        }catch{}
      }
      library.forEach((m,i)=>{if(safe.has(editorJSON(m)))readable.add(i)})
    }
    return true
  }catch{return true}
}
