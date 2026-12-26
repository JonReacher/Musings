import { supportingPortrait } from './buyer-portraits'
import { accounts } from './accounts'
import { employed, worker } from './assistants'
import type { Career, Signature } from './career'
import { benchPrice } from './cashbook'
import { groups } from './commission-work'
import { spread } from './journal'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'
import { outstanding } from './returns'
import { jobs } from './shift'
import { bladeName, firstLetter, heirlooms, marks, preview } from './succession'
import { handOver } from './succession-save'
import { emblems, names } from './sword'
import { tripActivity } from './trade-trips'

export type Selection = {itemId?:number; mark?:number}
const escape = (s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const stamp = ({m,initials}:Signature)=>names[m]+(initials?' · '+escape(initials):'')
const symbol = (m:number)=>'<svg aria-hidden="true" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="6" d="M'+emblems[m].join(' L')+'"/></svg>'

export function successionLink(state:Career,action,review,trade) {
  if (!state.shop?.independent || !state.signature || !heirlooms(state).length) return ''
  if (state.succession) return action('Succession · Read the first letter',review,true,'succession')
  if (!state.shop.shift.tools) return '<p>To pass on the forge, buy the master’s hammer with Improve bench at Trade.</p>'+
    action('Visit Trade · Bench costs '+benchPrice+' silver',trade,true,'hammerTrade')
  return action('Review succession →',review,true,'succession')
}

function obligations(state:Career) {
  const s = state.shop!
  const {yard,creditors,wages,arrears,debt,cargo,prepaid,risk,letters,supply,property} = accounts(state)
  const loans = creditors.map(b=>escape(b.from)+' · #'+b.itemId+' · '+b.balance+' silver').join('<br>')
  const staff = employed(s).map(a=>{
    const w = worker(s,a)
    const tasks = w.queue.map(q=>q.copyId ? '#'+q.copyId+' '+q.skills.join(', ') : q.trade ? tripActivity(q)+' · Horse'+(q.trade.wagon?' & wagon':'')+
      (q.trade.delivery?' · '+q.trade.delivery.label:'') : q.name || jobs[q.id].name)
    const minutes = w.queue.reduce((n,q)=>n+q.left,0)
    return '<tr><th>'+a.name+(w.debt?' · '+w.debt+' owed':'')+'</th><td>'+escape((w.queue[0]?.copyId?'Copy ':'')+(tasks.join(' / ') || 'Idle'))+
      '</td><td>'+(minutes ? Math.ceil(minutes)+' min' : '')+'</td></tr>'
  }).join('')
  const jobsOpen = letters.length+Number(!!supply.due)+(state.pairOrder?1:0)+s.shift.orders.filter(o=>o.due).length+
    state.customers!.buyers.filter(b=>b.accepted).length
  const promises = [
    property.rent && 'Shop rent · '+property.rent+' silver a week. Due tonight · '+property.tonight+'.',
    property.debt && 'Unpaid rent · '+property.debt+' silver outstanding on shuttered shops.',
    property.prepaid && 'Paid work in progress · '+property.prepaid+' silver.',
    property.freight && 'Stock in transit between workshops · '+property.freight+' silver.',
    supply.due && escape(supply.client!)+' · Next lot by day '+supply.due+' · '+supply.deposit+' silver advanced.',
    supply.debt && 'Return '+supply.debt+' silver to '+escape(supply.client!)+' at Trade.',
    supply.receivable && 'Supply invoices · '+supply.receivable+' silver due to the forge. Next payment day '+supply.paymentDay+'.',
  ].filter(Boolean)
  return '<div class="obligations"><p><strong>'+state.silver+' silver in hand · '+debt+' owed</strong><br>'+
    (loans ? loans+'<br>' : '')+'Wages in arrears · '+arrears+' silver. Midnight payroll · '+wages+'.</p>'+
    (promises.length ? '<p>'+promises.join('<br>')+'</p>' : '')+
    '<p>Open orders · '+jobsOpen+' &nbsp; Paid blanks · '+groups(s).flat().length+
    '<br>Free horses · '+yard.freeHorses+'/'+yard.horses+' &nbsp; Free wagons · '+yard.freeWagons+'/'+yard.wagons+'</p>'+
    (staff ? '<table><caption>Staff · Time remaining</caption><tbody>'+staff+'</tbody></table>'+
      '<p>Prepaid · '+prepaid+' silver &nbsp; Cargo & proceeds · '+cargo+(risk?' &nbsp; Wool at risk · '+risk:'')+'</p>' : '')+
    '</div>'
}

export function successionPage(state:Career, choice:Selection, action, image, review, back, changed:()=>boolean) {
  const swords = heirlooms(state)
  const d = state.succession
  const item = swords.find(i=>i.id===(d?.itemId ?? choice.itemId)) ?? swords[0]
  const b = state.buybacks!.find(r=>r.dealId===item.returnDeal)!
  const blade = escape(bladeName(item))
  const from = escape(b.from)
  const portrait = '<div class="bequest">'+image(item)+'<div><b>'+blade+'</b>'+
    (item.honor?' · Rank '+item.honor.rank:'')+'<br>Original mark · '+stamp(item)+'</div></div>'
  const receipt = '<p>'+dated(b.minute)+' · '+b.dealId+'<br>'+from+' received '+b.paid+' silver'+
    (b.balance?' up front. '+(outstanding(b)?b.balance+' owed.':'Balance paid · '+b.balance+'.'):' in full.')+'</p>'
  const tool = '<p><strong>Master’s hammer</strong> · Improved bench<br>Routine work stays 10% faster.</p>'
  if (d) {
    return spread(['Eadric’s forge',supportingPortrait('eadric')+tool+portrait+
      '<p>'+dated(d.minute)+' · '+d.dealId+'<br>Former mark · '+stamp(d.previous)+'<br>Eadric’s first mark · '+names[d.mark]+'</p>'+
      receipt+action('Back to Accounts',back,true,'backAccounts')],
      ['First letter · '+from,'<div class="heirLetter"><p>'+escape(firstLetter(state))+'</p><b>— '+from+'</b></div>'+
       '<p>'+(outstanding(b)?'Repay in Accounts when you choose. ':'')+'Take a job or keep making your own designs.</p>'+
       '<p>Review received offers at Trade → Commissions.</p>'])
  }

  const options = marks(state.signature!,item.m)
  const mark = options.find(m=>m===choice.mark) ?? options[0]
  const shown = preview(state,item.id,mark)
  const select = (id:string,selection:Selection)=>{
    review(selection)
    document.getElementById(id)?.focus()
  }
  const choose = swords.length>1 ? '<div class="heirChoices">'+swords.map(i=>{
    const id = 'heirloom'+i.id
    return action(escape(bladeName(i)),()=>select(id,{itemId:i.id}),true,id,i===item?'action lit':'action')
  }).join('')+'</div>' : ''
  const symbols = options.map(m=>{
    const id = 'heirMark'+m
    return action(symbol(m)+names[m],()=>select(id,{itemId:item.id,mark:m}),true,id,m===mark?'action lit':'action')
  }).join('')
  const confirm = ()=>confirmAction('Save the old career and continue as Eadric? The master’s hammer, '+
    bladeName(item)+' and all debts pass with the forge. New personal work will bear '+names[mark]+'.',()=>{
      if (!shown) return
      const result = handOver(state,shown)
      review({itemId:item.id,mark},result.message)
    })
  return spread(['Succession', supportingPortrait('eadric')+'<p>Your former apprentice <strong>Eadric</strong> can take over River Gate. '+(swords.length>1?'Choose his sword and mark.':'Choose his mark for new work.')+'</p>'+
    choose+portrait+receipt+tool+'<div class="heirChoices">'+symbols+'</div>'+
    '<p>Blanks and patterns keep their marks. Skills, standing, stock and promises carry over.</p>'+
    '<p class="recipeNote">We’ll save your career first. Restore it from Load Game. The handover costs no time or silver.</p>'],
    ['What passes with the forge', obligations(state)+
    '<div class="heirChoices">'+action('Stay as smith',back,true,'staySmith')+
    action('Pass on the forge',confirm,!!shown,'passForge')+'</div>'])
}
