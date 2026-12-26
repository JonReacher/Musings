import { industries, property, sites, type Building } from './works'
import { contractAccount } from './contracts'
import { hearthPrice } from './metallurgy'
import { commercePrepaid } from './commerce'
import { treatment } from './rare-stock'
import { outstanding } from './returns'
import { cargoValue } from './cargo'
import { employed, teamWages, worker } from './assistants'
import { billet, billets, bundles, concessionPrice } from './billets'
import { acceptedBriefs, type Career } from './career'
import { benchPrice, openingBalance } from './cashbook'
import { groups } from './commission-work'
import { priceFactor, toolBatches } from './craft'
import { jobs } from './shift'
import { forgeCost, type Shop } from './smithy'
import { stable, stablePrices } from './trade-trips'

// Estimate raw stock at ordinary input cost. One ore and two charcoal make
// two wrought bars. Each further two-bar firing adds another charcoal.
const unit = [1,1,1,1,1.5,2,2.5,3,3.5]
const stockPrice = item => item.value || 5
function inventory(s:Shop) {
  const materials = s.stock.reduce((sum,n,i)=>sum+n*unit[i],0)
  const iron = billets.reduce((sum,b)=>sum+bundles(s,b.id)*b.price,0)
  const weapons = s.items.reduce((sum,item)=>sum+stockPrice(item),0)
  // Read grades without normalising the live lots while browsing.
  const tools = toolBatches.reduce((sum,b,i)=>{
    const count = s.shift.goods[i]
    const grades = s.lots?.[9+i]?.slice(-count) ?? []
    let weight = 0
    for (let j=0;j<count;j++) weight += priceFactor[grades[j] ?? 1]
    return sum+Math.round(weight*b.price/b.count)
  },0)
  const supplies = Object.entries(s.discovery?.supplies ?? {}).reduce(
    (sum,[id,n])=>sum+n*(treatment(id)?.price ?? 0),0)
  return materials+iron+supplies+weapons+tools
}

function reservedInputs(s:Shop) {
  let value = 0
  for (const p of groups(s).flat()) {
    const b = billet(p.source)
    const cost = forgeCost(p.type,p.material-3,!!b)
    value += cost.charcoal + cost.bars*unit[p.material] + (b?.price ?? 0) + (treatment(p.treatment)?.price ?? 0)
  }
  return value
}

export function propertyAccount(state:Career) {
  const shop=state.shop!, house=state.house
  let stock=0, freight=0, equipment=0, prepaid=0, rent=0, tonight=0, debt=0
  for (const key of Object.keys(property) as Building[]) if (shop.grounds?.[key]) equipment+=property[key].price
  for (const k of industries) {
    const holding=house?.works?.[k]
    if (!holding) continue
    equipment+=sites[k].price
    prepaid+=holding.order?.cost ?? 0
  }
  for (const b of house?.branches ?? []) {
    stock+=b.stock.reduce((n,p)=>n+p.value,0)
    prepaid+=b.batch?.cost??0
    equipment+=b.price
    debt+=b.debt??0
    if (!b.shut) {
      rent+=b.rent
      if (b.paidThrough===shop.day) tonight+=b.rent
    }
  }
  for (const w of house?.cargo ?? []) freight+=stockPrice(w.lot)
  return {stock,freight,equipment,prepaid,rent,tonight,debt}
}

// Cash on hand before uncertain receipts or further sales. A shuttered
// shop does not automatically collect arrears. Staff do collect back pay.
export function midnightBills(c:Career) {
  const s=c.shop!
  const payroll=teamWages(s)+employed(s).reduce((n,a)=>n+(worker(s,a).debt||0),0)
  const rent=(c.house?.branches ?? []).reduce((n,b)=>!b.shut && b.paidThrough===s.day?n+b.rent:n,0)
  return {payroll,rent,total:payroll+rent}
}

export function spendingNote(c:Career,cost:number,extraRent=0) {
  const {payroll,rent}=midnightBills(c)
  const left=c.silver-cost, owing=payroll+rent+extraRent, gap=owing-left
  if (left<0 || gap<=0) return ''
  const detail=[payroll && payroll+' wages',rent+extraRent && rent+extraRent+' rent'].filter(Boolean).join(' + ')
  return ' This leaves '+left+' silver. Due at midnight · '+detail+'. You will need '+gap+' more.'
}

export function accounts(state:Career) {
  const s = state.shop!
  const book = state.accounts ?? openingBalance(state)
  const received = book.sales + book.deposits
  const spent = -(book.supplies + book.hiring + book.wages + book.expenses + book.investments + book.refunds + (book.buybacks ?? 0))
  const yard = stable(s)
  const transport = yard.horses*stablePrices.horse + yard.wagons*stablePrices.wagon
  const upgrades = (s.shift.tools ? benchPrice : 0) + (s.blackfen ? concessionPrice : 0) + (s.metallurgy?.hearth ? hearthPrice : 0)
  let inWork = reservedInputs(s), prepaid = commercePrepaid(s), cargo = 0, risk = 0, arrears = 0
  const payroll = employed(s).map(person=>{
    const w = worker(s,person)
    arrears += w.debt
    let pickups = 0
    for (const task of w.queue) {
      if (task.purchase) pickups += task.purchase.price
      else if (!task.trade) {
        if (task.pattern) inWork += billet(task.pattern.source)?.price ?? 0
        if (task.item) inWork += stockPrice(task.item)
        if (task.inputs) for (const [i,n] of task.inputs) inWork += unit[i]*n
        else inWork += jobs[task.id].ore
      }
    }
    // Trips have already removed their pieces and tool lots. The quote
    // replaces that stock until the assistant returns with actual cash.
    const trip = w.queue[0]?.trade
    const stake = trip?.venture ? trip.cost : 0
    const paid = pickups + (trip?.cost ?? 0) - stake
    const proceeds = trip?.income ?? 0
    const load = cargoValue(trip)
    prepaid += paid
    cargo += proceeds + load
    risk += stake
    return {name:person.name,debt:w.debt,paid,proceeds,stake,load,town:trip?.town}
  })
  const creditors = (state.buybacks ?? []).filter(outstanding)
  const credit = creditors.reduce((sum,b)=>sum+b.balance,0)
  const supply = contractAccount(state)
  const property = propertyAccount(state)
  const debt = arrears+credit+supply.debt+property.debt
  const stock = inventory(s) + (state.customers?.stalls ?? []).reduce((total,l)=>total+stockPrice(l.item),0)
  const wages = teamWages(s)
  const assets = stock+inWork+transport+upgrades+prepaid+cargo+risk+
    property.stock+property.freight+property.equipment+property.prepaid
  const letters = acceptedBriefs(state).map(j=>({title:j.title,deposit:j.deposit,due:j.fee-j.deposit}))
  return {book,received,spent,change:received-spent,stock,inWork,yard,transport,upgrades,
    payroll,wages,arrears,creditors,credit,debt,prepaid,cargo,risk,letters,supply,property,netWorth:state.silver+assets+supply.receivable-debt}
}
