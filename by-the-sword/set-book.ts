import { assemble, availableMember, dismantle, members, pairing, setValue, type WeaponSet } from './sets'
import { confirmAction, typeText } from './pad-dialog'
import { partName } from './partNames'
import type { Shop } from './smithy'
import './set-book.css'

export function setBook(state, studio, changed: (message:string)=>void) {
  const s: Shop = state.shop
  const book = document.createElement('dialog')
  book.id = 'setBook'
  book.setAttribute('aria-labelledby','setTitle')
  book.onclose = () => book.remove()
  document.body.append(book)
  const picked: number[] = []
  const tasks: (()=>void)[] = []
  function button(text: string, run: ()=>void, attrs = '') {
    return '<button data-set-action="'+(tasks.push(run)-1)+'" '+attrs+'>'+text+'</button>'
  }
  function card(item) {
    return studio.image(item)+'<b>#'+item.id+' · '+item.name+'</b><span>'+
      partName(item.type,1,item.parts[1])+' guard · '+partName(item.type,3,item.parts[3])+
      ' pommel</span><strong>'+(item.value||5)+' silver</strong>'
  }
  function describe(items) {
    return '<p>'+(pairing(items) || 'Choose a shared guard or pommel')+
      ' · Individual sales total '+setValue(items)+' silver</p>'
  }
  function display(set: WeaponSet) {
    const items = members(s,set.members)
    const release = button('Dismantle',()=>confirmAction('Release both members of '+set.name+' to Stock?',()=>{
      if (dismantle(s,set.id)) {
        changed('Dismantled '+set.name)
        render('The pieces are available separately.')
      }
    }),'data-release="'+set.id+'"')
    const cards = items?.map(item=>button(card(item),()=>{
      book.close()
      studio.open(true,-1,item.id)
    },'class="setCard" aria-label="Inspect #'+item.id+'"')).join('')
    return '<section><h3>'+set.name+'</h3>'+(cards?'<div class="setGrid">'+cards+'</div>'+describe(items):
      '<p>Missing member. Dismantle to release any remaining piece.</p>')+release+'</section>'
  }
  function namePair() {
    const finish = (title:string) => {
      const set = assemble(s,[picked[0],picked[1]],title)
      if (!set) return render('Use up to 32 letters, numbers, spaces, apostrophes or hyphens.')
      picked.length = 0
      changed('Reserved both pieces for '+set.name)
      render('Both pieces reserved. No silver changed hands.')
    }
    if (document.body.classList.contains('usingPad')) return typeText(null,finish,true)
    const title = prompt('Name this set (up to 32 characters)')
    if (title) finish(title)
  }
  function render(note='', focus='') {
    tasks.length = 0
    const items = members(s,picked)
    const available = s.items.filter(item=>availableMember(s,item))
    book.innerHTML = '<div class="setHeading"><h2 id="setTitle">Matched sets</h2>'+
      button('Close',()=>book.close(),'id="closeSets"')+'</div>'+
      (note?'<p role="status">'+note+'</p>':'')+
      (s.sets??[]).map(display).join('')+
      '<h3>Build a pair</h3><p>Choose two uncommitted daggers with the same guard or pommel. Reserving a piece unequips it.</p>'+
      '<div class="setGrid">'+available.map(item=>button(card(item),()=>{
        const i = picked.indexOf(item.id)
        if (i>=0) picked.splice(i,1)
        else if (picked.length<2) picked.push(item.id)
        render('', '[data-member="'+item.id+'"]')
      },'class="setCard" data-member="'+item.id+'" aria-pressed="'+picked.includes(item.id)+'" '+
        (items&&!picked.includes(item.id)?'disabled':''))).join('')+'</div>'+
      (items?describe(items):'<p>'+picked.length+' / 2 selected</p>')+
      button('Name & reserve',namePair,'id="nameSet" class="primary" '+(pairing(items)?'':'disabled'))
    for (const b of book.querySelectorAll<HTMLButtonElement>('[data-set-action]'))
      b.onclick = tasks[Number(b.dataset.setAction)]
    if (!book.open) book.showModal()
    book.querySelector<HTMLButtonElement>(focus||'#closeSets')?.focus()
  }
  render()
}
