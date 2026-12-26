import type { Career } from './career'
import { employed } from './assistants'
import { level } from './smithy'
import { clock } from './shift'
import { commissionDemo, slotsKey, storage } from './storage'
import { parseSave, serializeSave, type SaveSlot } from './save-file'

// The active game can always be saved synchronously before unloading.
// Keep small saves inline, but don't inflate a whole library of decades
// to draw the Rest screen. A card is enough to show either load menu.
export type BookCard={
  name:string; date:number; volume:string; summary:string; details:string
}
export type ShelfEntry=SaveSlot|BookCard
export const libraryLimit=384*1024
const database='by-the-sword', store='careers'

export function summary(data:Career,date?:number) {
  const s=data.shop
  let text=s?'Day '+s.day+' · Smithing '+level(s)+' · '+data.silver+' silver':'Original collection'
  if (data.succession) text+=' · Eadric'
  else if (s?.independent) text+=' · Independent'
  else if (s?.apprentice) text+=' · Apprenticeship'
  if (date) text+='\n'+new Date(date).toLocaleString()
  return text
}

export function details(data:Career) {
  const a=data.shop!
  return 'Day '+a.day+' · '+clock(a)+'\nSmithing '+level(a)+' · '+data.silver+' silver · Renown '+a.shift!.rep+
    '\n'+(data.succession?'Eadric · ':'')+(a.shift!.tools?'Improved':'Rented')+' bench · '+(employed(a).length?'Staff employed':'Solo')
}

function openLibrary():Promise<IDBDatabase> {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(database,1)
    req.onupgradeneeded=()=>req.result.createObjectStore(store)
    req.onerror=()=>reject(req.error)
    req.onblocked=()=>{
      req.onsuccess=()=>req.result.close()
      reject(Error('Save library in use'))
    }
    req.onsuccess=()=>resolve(req.result)
  })
}

async function transaction<T>(mode:IDBTransactionMode,run:(s:IDBObjectStore)=>IDBRequest<T>) {
  const db=await openLibrary()
  try {
    return await new Promise<T>((resolve,reject)=>{
      const tx=db.transaction(store,mode)
      tx.onabort=()=>reject(tx.error ?? Error('Interrupted save'))
      try {
        const req=run(tx.objectStore(store))
        tx.oncomplete=()=>resolve(req.result)
      } catch (e) {tx.abort();reject(e)}
    })
  } finally {db.close()}
}

export function readSlot(slot:ShelfEntry):SaveSlot|Promise<SaveSlot> {
  if ('data' in slot) return slot
  return transaction<string>('readonly',s=>s.get(slot.volume)).then(text=>{
    const copy=parseSave(text)
    if (copy.name!==slot.name || copy.date!==slot.date) throw Error('Unknown save')
    return copy
  })
}

function card({name,date,data}:SaveSlot):BookCard {
  const volume=Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(36)).join('-')
  return {name,date,volume,summary:summary(data),details:details(data)}
}

function prune(ids:string[]) {
  if (!ids.length) return
  // A crash here can leave an orphan, never a dangling live reference.
  return transaction('readwrite',s=>{
    for (let i=1;i<ids.length;i++) s.delete(ids[i])
    return s.delete(ids[0])
  }).catch(()=>{})
}

export class ShelfChanged extends Error {}

// Write immutable volumes first. Publishing the small index is a single
// synchronous write. A failed or stale overwrite leaves the prior index
// and every volume that it points to intact. Only then retire old copies.
export async function writeLibrary(before:string|null,slots:ShelfEntry[]) {
  const previous:ShelfEntry[]=JSON.parse(before || '[]')
  const old=previous.flatMap(r=>'volume' in r?[r.volume]:[])
  const added:string[]=[]
  let entries=slots, text=JSON.stringify(entries)
  const check=()=>{
    if (storage.getItem(slotsKey)!==before) throw new ShelfChanged()
  }
  check()
  try {
    if (!commissionDemo && text.length>=libraryLimit && typeof indexedDB!=='undefined') {
      try {
        const volumes:{id:string; text:string}[]=[]
        const cards=slots.map(slot=>{
          if ('volume' in slot) return slot
          const info=card(slot)
          volumes.push({id:info.volume,text:serializeSave(slot)})
          return info
        })
        if (volumes.length) {
          await transaction('readwrite',s=>{
            const save=({id,text}:typeof volumes[number])=>s.add(text,id)
            for (let i=1;i<volumes.length;i++) save(volumes[i])
            return save(volumes[0])
          })
          added.push(...volumes.map(v=>v.id))
          entries=cards
          text=JSON.stringify(entries)
        }
      } catch {
        // In a browser with private storage restrictions the synchronous
        // fallback can still save. Leave pre-existing references unchanged.
      }
    }
    check()
    storage.setItem(slotsKey,text)
  } catch (error) {
    void prune(added)
    throw error
  }
  const kept=new Set(entries.flatMap(r=>'volume' in r?[r.volume]:[]))
  void prune(old.filter(id=>!kept.has(id)))
}
