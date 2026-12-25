import { courier } from './assistants'
import { learning } from './apprenticeship'
import { stockPass, improvementLimit } from './grind'
import { acceptPair, buyers, negotiatingStanding, pairAvailable, pairTerms, quoteSet, sellSet, terms } from './set-trade'
import { assemble, availableMember, dismantle, members, memberWeight, pairing, setValue, type WeaponSet } from './sets'
import { confirmAction, typeText } from './pad-dialog'
import { partName } from './partNames'
import type { Shop } from './smithy'
import './set-book.css'

export function setBook(state, studio, changed: (message:string)=>void, stored: ()=>boolean, visitWheel:(id:number)=>void, atTrade=false) {
  const s: Shop = state.shop
  const book = document.createElement('dialog')
  book.id = 'setBook'
  book.setAttribute('aria-labelledby','setTitle')
  book.onclose = () => book.remove()
  document.body.append(book)
  const picked: number[] = []
  let reviewing: number | undefined
  const tasks: (()=>void)[] = []
  function button(text: string, run: ()=>void, attrs = '') {
    return '<button data-set-action="'+(tasks.push(run)-1)+'" '+attrs+'>'+text+'</button>'
  }
  function card(item) {
    const weight = memberWeight(item)
    return studio.image(item)+'<b>#'+item.id+' · '+(item.honor?.name??item.name)+(item.returnDeal?' · Heirloom':'')+'</b><span>'+
      partName(item.type,1,item.parts[1])+' guard · '+partName(item.type,3,item.parts[3])+
      ' pommel'+(weight?' · '+weight.toFixed(2)+' kg':'')+'</span><strong>'+(item.value||5)+' silver</strong>'
  }
  function describe(items) {
    if (items.every(item=>item.type===0)) return '<p>Replace one sword with a dagger.</p>'
    if (items.some(item=>item.returnDeal)) return '<p>'+(pairing(items)||'Choose a shared guard or pommel')+
      ' · Heirloom set for display. No sale or matching bonus.</p>'
    return '<p>'+(pairing(items) || 'Choose a shared guard or pommel')+
      ' · Individual sales total '+setValue(items)+' silver</p>'
  }
  function commission() {
    if (!atTrade || learning(s)) return ''
    const order = state.pairOrder
    const rider = order && courier(s,order.orderId)
    if (rider) return '<h3>Aldith’s commission</h3><p>On the road with '+rider.name+' · See Assistants</p>'
    if (order) return '<h3>Aldith’s commission</h3><p>Two daggers with matching guards · '+order.price+
      ' silver · '+order.minimum+' or better on both. Choose Review offers on the set, then Deliver here for the agreed total. Or use Assistants → Trade trip → Wulfhamstead. No deadline.</p>'+
      button('Release commission',()=>confirmAction('Give up the agreed price? Your sets stay intact.',()=>{
        if (state.pairOrder!==order || courier(s,order.orderId)) return
        delete state.pairOrder
        changed('Pair commission released')
        render()
      }))
    if (!pairAvailable(state)) return ''
    return '<h3>Pair commission · Woolford</h3><p>Aldith wants two daggers with matching guards. Forge both for stock and reserve them as a set. Choose Review offers, then Deliver here for the fixed total. No deadline.</p>'+
      '<div class="setGrid">'+[false,true].map(higher=>{
        const offer = pairTerms(state,higher)
        return button('Accept · '+offer.price+' silver<br>'+offer.minimum+' or better'+
          (offer.unlocked?'':'<br>Standing '+offer.standing+' / '+negotiatingStanding),()=>{
          if (!acceptPair(state,higher)) return
          changed('Accepted Aldith’s pair commission')
          render('Agreed · '+offer.price+' silver for two '+offer.minimum+' or better daggers.')
        },'data-contract="'+offer.price+'" '+(offer.unlocked?'':'disabled'))
      }).join('')+'</div>'
  }
  function offers(set: WeaponSet) {
    return (['collector','iven'] as const).map(key=>{
      const buyer = buyers[key]
      const offers = [false,true].map(higher=>quoteSet(state,set.id,key,higher)).filter(Boolean)
      if (!offers.length) return '<p>Check both members and their reservations.</p>'
      const fixed = offers[0].orderId
      if(atTrade && !fixed)return ''
      if(!atTrade && fixed)return '<p>Deliver this pair at Trade → Commissions.</p>'
      const reason = fixed ? 'Agreed total for two daggers' : key==='collector' ?
        'Matching guards earn 25% extra' : 'Same tier · Dagger weights within 0.05 kg · No matching bonus'
      return '<h3>'+buyer.name+'</h3><p>'+buyer.town+' · Standing '+terms(state,key,false).standing+
        ' · '+reason+'</p><div class="setGrid">'+offers.map(offer=>{
        const onRoad = !!courier(s,offer.orderId)
        const delta = offer.adjustment
        const label = (fixed?'Deliver':'Sell')+' · '+offer.price+' silver · '+offer.minimum+'+'
        return '<div>'+button(label,()=>confirmAction('Hand both pieces to '+buyer.name+' for '+offer.price+' silver?',()=>{
          if (!sellSet(state,offer)) return render('The quote changed. Review the pieces again.')
          const message = 'Sold '+offer.name+' to '+buyer.name+' · +'+offer.price+' silver · +'+state.setSales[0].standing+' standing in '+buyer.town
          reviewing = undefined
          changed(message)
          render(message)
        }),'data-buyer="'+key+'" data-price="'+offer.price+'" '+(offer.reason || onRoad?'disabled':''))+
          '<span>'+(delta>0?'+':'')+delta+' vs separate sales · '+(onRoad?'Already on the road':offer.reason||'Both qualify')+'</span></div>'
      }).join('')+'</div>'
    }).join('')
  }
  function display(set: WeaponSet) {
    const items = members(s,set.members)
    const release = button('Dismantle',()=>confirmAction('Release both members of '+set.name+' to Stock?',()=>{
      if (dismantle(s,set.id)) {
        changed('Dismantled '+set.name)
        render('The pieces are available separately.')
      }
    }),'data-release="'+set.id+'"')
    const displayOnly = items?.some(item=>item.returnDeal)
    const weakest = items && quoteSet(state,set.id,'iven',false)?.weakest
    const rework = items?.map(item=>{
      const pass = stockPass(s,item)
      if (!pass) return ''
      return '<p>Edge '+item.results.grind.score+'/100 · One extra pass · Gain up to '+improvementLimit+
        ' points. '+pass.warning+'</p>'+button('Walk to Forge · '+pass.text,()=>{
          book.close()
          visitWheel(item.id)
        },'data-regrind="'+item.id+'" '+(pass.eligible?'':'disabled'))
    }).join('') ?? ''
    const cards = items?.map(item=>button(card(item),()=>{
      book.close()
      studio.browse(item.id)
    },'class="setCard" aria-label="Inspect #'+item.id+'"')).join('')
    return '<section><h3>'+set.name+'</h3>'+(cards?'<div class="setGrid">'+cards+'</div>'+describe(items)+(weakest?'<p>Lowest grade · #'+weakest+' · '+items.find(item=>item.id===weakest).quality+'</p>':''):
      '<p>Missing member. Dismantle to release any remaining piece.</p>')+
      rework+(items && !displayOnly ? button(reviewing===set.id?'Hide offers':'Review offers',()=>{
        reviewing = reviewing===set.id ? undefined : set.id
        render('', '[data-review="'+set.id+'"]')
      },'data-review="'+set.id+'"') : '')+release+
      (items && reviewing===set.id ? offers(set) : '')+'</section>'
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
      (stored()?'':'<p role="alert">Storage unavailable. Changes last for this session only.</p>')+
      (note?'<p role="status">'+note+'</p>':'')+
      (s.sets??[]).map(display).join('')+
      '<h3>Build a set</h3><p>Choose two daggers or a sword and dagger with the same guard or pommel. Use stock free of commissions. Reserving a piece unequips it.</p>'+
      '<div class="setGrid">'+available.map(item=>button(card(item),()=>{
        const i = picked.indexOf(item.id)
        if (i>=0) picked.splice(i,1)
        else if (picked.length<2) picked.push(item.id)
        render('', '[data-member="'+item.id+'"]')
      },'class="setCard" data-member="'+item.id+'" aria-pressed="'+picked.includes(item.id)+'" '+
        (items&&!picked.includes(item.id)?'disabled':''))).join('')+'</div>'+
      (items?describe(items):'<p>'+picked.length+' / 2 selected</p>')+
      button('Name & reserve',namePair,'id="nameSet" class="primary" '+(pairing(items)?'':'disabled'))+commission()
    for (const b of book.querySelectorAll<HTMLButtonElement>('[data-set-action]'))
      b.onclick = tasks[Number(b.dataset.setAction)]
    if (!book.open) book.showModal()
    book.querySelector<HTMLButtonElement>(focus||'#closeSets')?.focus()
  }
  render()
}
