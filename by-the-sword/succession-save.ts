import { saveVersion, type Career } from './career'
import { parseSave, serializeSave, type SaveSlot } from './save-file'
import { careerKey, slotsKey, storage } from './storage'
import { heir, inheritance, preview, type Preview } from './succession'

// Use the normal named library so recovery works from the title and the cot,
// including when the heir's autosave no longer fits in browser storage.
function protect(data:Career, store:typeof storage) {
  const slots:SaveSlot[] = JSON.parse(store.getItem(slotsKey) ?? '[]')
  if (!Array.isArray(slots)) throw Error()
  const base = 'Before '+heir+' · Day '+data.shop!.day
  // If the last attempt ran out of space on the autosave, retry without
  // spending another slot on the identical recovery.
  const last = slots.at(-1)
  const names = new Set(slots.map(s=>s.name))
  let name = base
  for (let n=2; names.has(name); n++) {
    if (last?.name===name && JSON.stringify(last.data)===JSON.stringify(data))
      return parseSave(serializeSave(last))
    name = base+' ('+n+')'
  }
  const slot = {name,date:Date.now(),data}
  const encoded = JSON.stringify([...slots,slot])
  store.setItem(slotsKey,encoded)
  const saved = store.getItem(slotsKey)
  if (saved!==encoded) throw Error()
  return parseSave(serializeSave(JSON.parse(saved)[slots.length]))
}

export function handOver(state:Career, shown:Preview, store=storage) {
  const current = preview(state,shown.deed.itemId,shown.deed.mark)
  if (!current || current.snapshot!==shown.snapshot || JSON.stringify(current.deed)!==JSON.stringify(shown.deed))
    return {ok:false,message:'The workshop has changed. Review the transfer again.'}
  const {deed} = current
  let recovery = ''
  try {
    // Validate before touching the library, then start from the verified readback.
    const original = {...state,version:saveVersion}
    parseSave(serializeSave({name:'River Gate',date:0,data:original}))
    const slot = protect(original,store)
    recovery = slot.name
    const next = slot.data
    const item = next.shop!.items.find(i=>i.id===deed.itemId)!
    item.history.push(inheritance(deed))
    const change = {succession:deed,signature:{m:deed.mark,initials:''},dealSerial:Number(deed.dealId.slice(5)),version:saveVersion}
    Object.assign(next,change)
    parseSave(serializeSave(slot))
    store.setItem(careerKey,JSON.stringify(next))
    // Preserve object references held by the workshop and the Forge.
    Object.assign(state,change)
    state.shop!.items.find(i=>i.id===deed.itemId)!.history = item.history
    return {ok:true,message:'Former career saved as “'+recovery+'”. Restore it from Load Game.'}
  } catch {
    return {ok:false,message:(recovery ? 'Recovery saved as “'+recovery+'”. Could not save the heir’s game.' :
      'Could not secure a recovery save.')+' You still run the forge. Check browser storage and your save library.'}
  }
}
