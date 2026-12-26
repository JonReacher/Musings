import {cost,materials,salvageMetal,type Shop} from './smithy'
import {reserved} from './sets'
import {spareStamina} from './opening'

export function protectedPiece(s:Shop,item:Shop['items'][number]){
  if(item.returnDeal)return 'Heirloom · Kept at River Gate'
  if(s.grounds?.display?.includes(item.id))return 'On display in the hall'
  if(reserved(s,item.id))return 'Reserved for a set'
  return ''
}

// Identity also distinguishes two old, unnumbered pieces with the same name.
// XP from these firings stops at 30, below the cost reduction at 125.
export function salvageQuote(s:Shop,items:Shop['items']){
  const stamina=Math.max(0,spareStamina(s))
  const energy=cost(s,16)
  const max=Math.min(s.stock[1],Math.floor(stamina/energy))
  const n=items.length
  const valid=!s.assistant && n>0 && n<=max && new Set(items).size===n &&
    items.every(item=>s.items.includes(item)&&!protectedPiece(s,item))
  const metals=materials.map(()=>0)
  if(valid)for(const item of items)metals[salvageMetal(item)]+=2
  const recovery=metals.map((qty,i)=>qty?qty+' '+materials[i]:'').filter(Boolean).join(' + ')
  return {valid,stamina,energy,max,recovery}
}
