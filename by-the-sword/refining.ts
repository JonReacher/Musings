import {spareStamina,spareStock} from './opening'
import {materials,refine,refiningCosts,skill,type Shop} from './smithy'

// Only stock, stamina and XP change in refine(). Project on a private bench,
// without rolling grades, advancing the calendar or touching the save.
export function refiningQuote(s:Shop,i:number) {
  const recipe=refiningCosts(s)[i]
  const {input:[a,n],output:[b],min,energy,charcoal}=recipe
  const lesson=i===0 && s.apprentice?.training==='charcoal'
  const stock=lesson?s.stock[a]:spareStock(s,a)
  const stamina=Math.max(0,lesson?s.stamina:spareStamina(s))
  const copy={...s,stock:[...s.stock]}
  const yields=[0]
  if(!s.assistant) {
    while(refine(copy,i)) {
      yields.push(copy.stock[b]-s.stock[b])
      if(lesson)break // the master's dialogue takes over after this firing
    }
  }
  const max=yields.length-1
  const limits=[
    skill(s)<min && 'Smithing '+min,
    stock<(max+1)*n && materials[a],
    s.stock[1]<(max+1)*charcoal && 'Charcoal',
    stamina<(max+1)*energy && 'Stamina',
    lesson && max===1 && 'One lesson batch',
  ].filter(Boolean).join(' · ')
  return {recipe,stock,stamina,yields,max,limits}
}
