import { accounts } from './accounts'
import { concessionPrice, fenIron, fenPremium } from './billets'
import type { Career } from './career'
import { entryFee } from './contests'
import { fenPrice, masterworkOffer } from './customer-trade'
import { spread } from './journal'
import { confirmAction } from './pad-dialog'
import { fenAvailable, secureIron } from './shift'
import { localStock } from './supplies'
import './account-book.css'

const escape = (text:string) => text.replaceAll('&','&amp;').replaceAll('<','&lt;')
const money = (amount:number) => (amount || 0).toLocaleString('en-GB').replace('-','−')
const row = (label:string, amount:number, total=false) =>
  '<tr'+(total?' class="subtotal"':'')+'><th scope="row">'+escape(label)+'</th><td>'+money(amount)+'</td></tr>'
const table = (title:string, rows:string) => '<table><caption>'+title+'</caption><tbody>'+rows+'</tbody></table>'

export function accountBook(state:Career, action, commit, trade:()=>void) {
  const s = state.shop!
  const {book,stock,inWork,change,yard,transport,upgrades,payroll,wages,debt,
    prepaid,cargo,risk,letters,netWorth} = accounts(state)
  const spare = state.silver-debt-wages
  const remaining = spare-concessionPrice
  const funding = remaining < 0 ? 'Short by '+money(-remaining)+' after payroll.' :
    money(remaining)+' left after payroll.'
  const offers = state.customers?.buyers.flatMap(b=>{
    const job = masterworkOffer(state,b)
    if (!job || job.price >= job.budget) return []
    const price = fenPrice(job)
    return ['<p><strong>'+escape(b.name)+'</strong> · '+job.price+' for Masterwork or '+price+' with Blackfen iron.'+
      (job.budget-price < entryFee ? ' The higher price leaves too little for contest entry.' : '')+'</p>']
  }).join('') ?? ''
  const investment = '<section class="ironRights"><h3>Blackfen iron</h3>'+
    '<p>One extra Tier I billet each week at Trade · '+fenIron.price+' silver per pickup. Unclaimed lots lapse.'+
    (s.independent ? ' Returning buyers can offer up to '+fenPremium+' extra for a Masterwork sword made with this iron.' : '')+'</p>'+
    offers+(s.blackfen ?
      action((fenAvailable(s)?'Collect at Trade':'Next lot · Day '+((localStock(s).week+1)*7+1))+' →',
        trade,true,'fenTrade') :
      action('Buy permanent rights · '+concessionPrice+' silver',()=>confirmAction(
        'Pay '+concessionPrice+' silver once for Blackfen rights? '+funding+' Each weekly billet costs '+
        fenIron.price+' silver. No automatic charges.',()=>{
          if (secureIron(state)) commit('Blackfen rights purchased · Collect your first billet at Trade.')
        }),state.silver>=concessionPrice,'secureIron')+
      '<p>'+funding+'</p>')+'</section>'
  const balances = table('Silver · Since day '+book.day,
    row('Opening purse',book.opening)+row('Sales & final payments',book.sales)+
    row('Deposits received',book.deposits)+row('Supplies less refunds',book.supplies+book.refunds)+
    row('Hiring',book.hiring)+row('Wages paid',book.wages)+row('Meals & carriage',book.expenses)+
    row('Investments',book.investments)+row('Cash change',change,true)+row('In hand',state.silver,true))
  const promises = letters.map(j=>'<p>'+escape(j.title)+' · '+j.deposit+' deposit received · '+
    j.due+' fee still due, plus stock and any bonus.</p>').join('')
  const recent = book.recent.map(e=>row('D'+e.day+' · '+e.label,e.amount)).join('')
  const assets = table('Assets & debts · Silver',
    row('In hand',state.silver)+row('Stock & supplies',stock)+row('Reserved inputs',inWork)+
    row('Horses × '+yard.horses+' · Wagons × '+yard.wagons,transport)+
    row('Bench upgrades & rights',upgrades)+row('Prepaid goods',prepaid)+
    (risk ? row('Wool at risk',risk) : '')+
    row(payroll.some(w=>w.load)?'Weapons & sales on the road':'Sales on the road',cargo)+row('Overdue wages',-debt)+row('Estimated net worth',netWorth,true))
  const staff = payroll.map(w=>'<p><strong>'+w.name+'</strong>'+(w.town?' · '+escape(w.town):'')+
    ' · '+w.debt+' owed'+(w.paid?' · '+w.paid+' prepaid':'')+
    (w.stake?' · '+w.stake+' at risk':'')+(w.load?' · '+w.load+' in weapons':'')+
    (w.proceeds?' · '+w.proceeds+' on return':'')+'</p>').join('')
  return spread(
    ['Cashbook',balances+'<p>Midnight payroll · '+wages+' silver. After wages and arrears, <strong>'+
      money(spare)+' silver</strong>.</p>'+staff+promises+(recent?table('Recent payments',recent):'')],
    ['Workshop',assets+investment+'<p class="recipeNote">Stock uses quick sale prices and standard material costs. '+
      'Equipment and rights use purchase prices. Deliveries count at stock value until accepted. Wool counts at cost until return. '+
      'Future fees and wages stay outside net worth.</p>'],
  )
}
