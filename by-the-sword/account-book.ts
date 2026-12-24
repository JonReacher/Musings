import { successionLink } from './succession-ui'
import { fenRoute } from './season-news'
import { embargo } from './seasons'
import { repay } from './returns'
import { accounts } from './accounts'
import { concessionPrice, fenPremium } from './billets'
import type { Career } from './career'
import { entryFee } from './contests'
import { fenPrice, masterworkOffer } from './customer-trade'
import { spread } from './journal'
import { confirmAction } from './pad-dialog'
import { fenAvailable, secureIron } from './shift'
import './account-book.css'

const escape = (text:string) => text.replaceAll('&','&amp;').replaceAll('<','&lt;')
const money = (amount:number) => (amount || 0).toLocaleString('en-GB').replace('-','−')
const row = (label:string, amount:number, total=false) =>
  '<tr'+(total?' class="subtotal"':'')+'><th scope="row">'+escape(label)+'</th><td>'+money(amount)+'</td></tr>'
const table = (title:string, rows:string) => '<table><caption>'+title+'</caption><tbody>'+rows+'</tbody></table>'

export function accountBook(state:Career, action, commit, trade:()=>void, review:()=>void) {
  const s = state.shop!
  const {book,stock,inWork,change,yard,transport,upgrades,payroll,wages,arrears,debt,creditors,credit,
    prepaid,cargo,risk,letters,netWorth} = accounts(state)
  const spare = state.silver-debt-wages
  const remaining = spare-concessionPrice
  const after = credit ? ' after payroll and debts.' : ' after payroll.'
  const funding = (remaining < 0 ? 'Short by '+money(-remaining) : money(remaining)+' left')+after
  const offers = state.customers?.buyers.flatMap(b=>{
    const job = masterworkOffer(state,b)
    if (!job || job.price >= job.budget) return []
    const price = fenPrice(job)
    return ['<p><strong>'+escape(b.name)+'</strong> · '+job.price+' for Masterwork or '+price+' with Blackfen iron.'+
      (job.budget-price < entryFee ? ' The higher price leaves too little for contest entry.' : '')+'</p>']
  }).join('') ?? ''
  const war = embargo(s)
  const investment = '<section class="ironRights"><h3>Blackfen iron</h3>'+
    '<p>One extra Tier I billet each week. '+fenRoute(s)+' Unclaimed lots lapse.'+
    (state.customers ? ' Returning buyers can offer up to '+fenPremium+' extra for a Masterwork sword made with this iron.' : '')+'</p>'+
    offers+(s.blackfen ?
      action((war?'Travel from Trade':fenAvailable(s)?'Collect at Trade':'Visit Trade')+' →',
        trade,true,'fenTrade') :
      action('Buy permanent rights · '+concessionPrice+' silver',()=>confirmAction(
        'Pay '+concessionPrice+' silver once for Blackfen rights? '+funding+' '+fenRoute(s)+' No automatic charges.',()=>{
          if (secureIron(state)) commit('Blackfen rights purchased · '+fenRoute(s))
        }),state.silver>=concessionPrice,'secureIron')+
      '<p>'+funding+'</p>')+'</section>'
  const loans = creditors.map(b=>{
    const quote = {...b}
    return '<p><strong>'+escape(b.from)+' · #'+b.itemId+'</strong> · '+b.dealId+
      ' · '+b.paid+' paid · '+b.balance+' owed. No deadline.</p>'+
      action('Repay '+escape(b.from)+' · '+b.balance+' silver',()=>confirmAction(
        'Pay '+b.from+' the '+b.balance+' silver balance for #'+b.itemId+'? You will have '+
          (state.silver-b.balance)+' left.',()=>{
          if (repay(state,quote)) commit('Paid '+b.from+' in full for #'+b.itemId)
        }),state.silver>=b.balance,'repay'+b.itemId)
  }).join('')
  const balances = table('Silver · Since day '+book.day,
    row('Opening purse',book.opening)+row('Sales & final payments',book.sales)+
    row('Deposits received',book.deposits)+row('Supplies less refunds',book.supplies+book.refunds)+
    row('Hiring',book.hiring)+row('Wages paid',book.wages)+row('Meals & carriage',book.expenses)+
    row('Investments',book.investments)+(book.buybacks ? row('Buybacks & repayments',book.buybacks) : '')+
    row('Cash change',change,true)+row('In hand',state.silver,true))
  const promises = letters.map(j=>'<p>'+escape(j.title)+' · '+j.deposit+' deposit received · '+
    j.due+' fee still due, plus stock and any bonus.</p>').join('')
  const recent = book.recent.map(e=>row('D'+e.day+' · '+e.label,e.amount)).join('')
  const assets = table('Assets & debts · Silver',
    row('In hand',state.silver)+row('Stock & supplies',stock)+row('Reserved inputs',inWork)+
    row('Horses × '+yard.horses+' · Wagons × '+yard.wagons,transport)+
    row('Bench upgrades & rights',upgrades)+row('Prepaid goods',prepaid)+
    (risk ? row('Wool at risk',risk) : '')+
    row(payroll.some(w=>w.load)?'Weapons & sales on the road':'Sales on the road',cargo)+row('Overdue wages',-arrears)+
    (credit ? row('Buyback debt',-credit) : '')+row('Estimated net worth',netWorth,true))
  const staff = payroll.map(w=>'<p><strong>'+w.name+'</strong>'+(w.town?' · '+escape(w.town):'')+
    ' · '+w.debt+' owed'+(w.paid?' · '+w.paid+' prepaid':'')+
    (w.stake?' · '+w.stake+' at risk':'')+(w.load?' · '+w.load+' in weapons':'')+
    (w.proceeds?' · '+w.proceeds+' on return':'')+'</p>').join('')
  return spread(
    ['Cashbook',balances+'<p>Midnight payroll · '+wages+' silver. After wages and '+(credit?'all debts':'arrears')+', <strong>'+
      money(spare)+' silver</strong>.</p>'+staff+promises+(recent?table('Recent payments',recent):'')],
    ['Workshop',assets+loans+successionLink(state,action,review,trade)+investment+'<p class="recipeNote">Stock uses quick sale prices and standard material costs. '+
      'Equipment and rights use purchase prices. Deliveries count at stock value until accepted. Wool counts at cost until return. '+
      'Future fees and wages stay outside net worth.</p>'],
  )
}
