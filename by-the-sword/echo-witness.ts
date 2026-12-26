import type { Career, Piece } from './career'
import type { Buyer } from './customers'
import type { Echo } from './echoes'

// These helpers have no runtime dependencies. They can be used by the
// arrival draw, custody checks and price quotes without loading the reader.
export function echoReferral(state:Career,buyer:Buyer) {
  const letters=state.echoes?.letters
  if (!letters?.length || buyer.sale) return ''
  const day=state.shop!.day
  for (let i=letters.length-1;i>=0;i--) {
    const e=letters[i]
    if (e.day<day-28) break
    if (e.word===buyer.id && e.id && e.day<day)
      return 'Word from '+e.owner+' · '+(e.name ?? 'your mark')+' #'+e.id
  }
  return ''
}

export function storyOf(state:Career,p:Pick<Piece,'id'|'dealId'>) {
  if (!p.id || !p.dealId) return []
  return state.echoes?.letters.filter(e=>e.id===p.id && e.ref===p.dealId) ?? []
}

// Build once for an open book or a handover pass. Never retain this
// across player choices, a change of custody, or a save restore.
export function storyIndex(state:Career) {
  const rows=new Map<number,Echo[]>()
  for (const e of state.echoes?.letters ?? []) if (e.id) {
    const previous=rows.get(e.id)
    if (previous) previous.push(e)
    else rows.set(e.id,[e])
  }
  return (p:Pick<Piece,'id'|'dealId'>)=>p.id && p.dealId ? rows.get(p.id)?.filter(e=>e.ref===p.dealId) ?? [] : []
}

export function bequest(state:Career,p:Pick<Piece,'id'|'dealId'>,minute=Infinity) {
  return storyOf(state,p).find(e=>e.heir && (e.day-1)*1440<=minute)
}

export function openClaim(e:Echo) {
  return e.issue && !e.reply
}

export function underRepair(state:Career,p:Pick<Piece,'id'|'dealId'>) {
  return storyOf(state,p).some(openClaim)
}
