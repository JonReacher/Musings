import type { Shop } from './smithy'
import type { Workpiece } from './workpiece'

// A stage resolves one reserved group at a time. Moving a group off the
// bench must preserve its ID, paid materials, settings and completed stages.
export function groups(s: Shop): Workpiece[][] {
  return [s.pending, ...(s.held ?? [])].filter(group => group?.length)
}

export function setBench(s: Shop, orderId?: string, pieceId?: number) {
  const work = groups(s)
  const group = work.find(g => pieceId != null ? g[0].id === pieceId : g[0].commission?.orderId === orderId)
  s.pending = group ?? []
  const held = work.filter(g => g !== group)
  if (held.length) s.held = held
  else delete s.held
}

export function unlink(s: Shop, orderId: string) {
  if (!orderId) return
  for (const piece of [...s.items, ...groups(s).flat()]) {
    if (piece.commission?.orderId === orderId) delete piece.commission
  }
  if (s.forgeOrder === orderId) s.forgeOrder = null
}
