import type { Career } from './career'
import { dyes, houseSign, type Lot } from './estates'
import { emblems } from './marks'

// One read-only snapshot at exhibit time. Nothing from the room renderer
// is needed to buy a deed, run a mill or change a display. An absent wall
// means automatic stock. An empty wall is a deliberate curatorial choice.
export function estateDisplay(state:Career) {
  const s=state.shop!, g=s.grounds
  const sign=houseSign(state)
  const wall=g?.display?.flatMap(id=>{
    const piece=s.items.find(item=>item.id===id)
    return piece?[piece as Lot]:[]
  })
  return {
    arms:sign && {...sign,...dyes[sign.dye],path:emblems[sign.m]},
    wall, mill:!!g?.mill, powered:!!g?.belt, warehouse:!!g?.depot,
    hearth:!!s.metallurgy?.hearth, estate:!!g?.estate,
  }
}

export function standard(view:ReturnType<typeof estateDisplay>) {
  const a=view.arms
  if (!a?.path) return ''
  // The stamp is the same closed line used by the maker at the anvil.
  // Render text safely even for an old mark read from a portable save.
  const monogram=a.initials.replace(/[^\p{L}\p{N} .-]/gu,'').slice(0,5)
  return '<svg class="houseStandard" role="img" aria-label="Maker’s standard · '+a.label+'" viewBox="0 0 104 150" '+
    'style="--dye:'+a.cloth+';--thread:'+a.trim+'">'+
    '<path fill="var(--dye)" stroke="var(--thread)" stroke-width="3" d="M4 3H100V113L52 146L4 113Z"/>'+
    '<path fill="none" stroke="var(--thread)" d="M10 10H94V109L52 138L10 109Z M17 17H87 M17 19H87"/>'+
    '<path d="M17 27l4 -4 4 4-4 4Z M79 27l4 -4 4 4-4 4Z M47 125l5-5 5 5-5 5Z"/>'+
    '<path transform="translate(14 22) scale(.76)" d="M'+a.path.join(' L')+'" fill="none" stroke="var(--thread)" stroke-width="5"/>'+
    '<text text-anchor="middle" x="52" y="111">'+monogram+'</text></svg>'
}
