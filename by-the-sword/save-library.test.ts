import assert from 'node:assert/strict'
import { portable, supplierYears } from './long-career-fixture'
import { packSave, unpackSave } from './save-packing'
import { parseSave, serializeSave } from './save-file'
import { details, readSlot, ShelfChanged, summary, writeLibrary } from './save-library'
import { careerKey, slotsKey, storage } from './storage'

async function run() {
  const raw=new Map<string,string>()
  let limit=Infinity
  Object.assign(globalThis,{localStorage:{
    getItem:(k:string)=>raw.get(k)??null,
    setItem:(key:string,text:string)=>{
      if (text.length>limit) throw new DOMException('Full','QuotaExceededError')
      raw.set(key,text)
    },
  }})
  const simple='{"silver":8}'
  storage.setItem(careerKey,simple)
  assert.equal(raw.get(careerKey),simple)
  assert.equal(storage.getItem(careerKey),simple)
  assert.equal(unpackSave(null),null)
  assert.equal(unpackSave('hello'),'hello')
  assert.throws(()=>unpackSave('BTS:z1:4999999999:AA=='))
  const data=supplierYears(Number(process.env.CAREER_DAYS)||730)
  const slot={name:'Ælf & ash · ᛒ',date:0,data}
  const plain=serializeSave(slot)
  const compressed=packSave(plain)
  assert(compressed.startsWith('BTS:z1:'))
  assert(compressed.length<plain.length/2)
  assert.equal(unpackSave(compressed),plain)
  assert.throws(()=>unpackSave(compressed.slice(0,-4)))
  const cut=compressed.indexOf(':',8)
  const broken=compressed.slice(0,cut+1)+'AAAA'+compressed.slice(cut+5)
  assert.throws(()=>unpackSave(broken))
  const ids=data.contracts!.history.flatMap(q=>q.loads.flatMap(load=>load.ids))
  assert.equal(ids.length,new Set(ids).size)
  const loads=new Set(data.contracts!.history.flatMap(q=>q.loads.map(l=>l.dealId)))
  const bearers=new Map<string,number>()
  for (const l of [...data.echoes!.pending,...data.echoes!.letters]) {
    if (!loads.has(l.ref)) continue
    assert(!bearers.has(l.ref) || bearers.get(l.ref)===l.id,'Two weapons reported for one wagon')
    bearers.set(l.ref,l.id!)
  }
  assert(bearers.size>0 && bearers.size<loads.size)
  assert.deepEqual(parseSave(unpackSave(compressed)!).data,portable(data))
  assert.match(summary(data),new RegExp('Day '+data.shop!.day))
  assert.match(details(data),/Smithing/)
  const json=JSON.stringify(data)
  limit=Math.ceil(plain.length*.72)
  storage.setItem(careerKey,json)
  assert.equal(storage.getItem(careerKey),json)
  assert(raw.get(careerKey)!.startsWith('BTS:z1:'))
  // IndexedDB is deliberately absent. Recovery and an overwrite still
  // round-trip in a small store, even after an interrupted write.
  await writeLibrary(null,[slot])
  const saved=storage.getItem(slotsKey)!
  assert.equal(saved,JSON.stringify([slot]))
  assert.equal((await readSlot(JSON.parse(saved)[0])).name,slot.name)
  await assert.rejects(writeLibrary(null,[]),ShelfChanged)
  limit=5
  assert.throws(()=>storage.setItem(careerKey,simple))
  assert.equal(storage.getItem(careerKey),json)
  await assert.rejects(writeLibrary(saved,[{...slot,name:'Will not fit'}]))
  assert.equal(storage.getItem(slotsKey),saved)
  console.log(data.shop!.day,'days ·',data.archive.length,'receipts ·',data.echoes!.letters.length,'letters ·',
    plain.length,'→',compressed.length,'characters · interrupted save, fallback, stale list, damaged data and JSON passed')
}
run().catch(e=>{console.error(e);process.exitCode=1})
