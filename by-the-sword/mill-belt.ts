import { assistants } from './assistants'
import type { Shop } from './smithy'

export const beltFee=16, beltLife=12

// A worker leaves the laced belt with the miller. It is still there after
// a change of staff. A manual repair and the nightly fitting share one belt.
export function staffSpare(s:Shop) {
  return s.guildStaff && assistants.find(p=>s.guildStaff![p.id]?.spare)
}

export function takeSpare(s:Shop) {
  const smith=staffSpare(s)
  if (!smith || !s.grounds?.mill || s.grounds.belt!==0) return false
  delete s.guildStaff![smith.id]!.spare
  return true
}
