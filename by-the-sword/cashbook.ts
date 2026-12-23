import type { Career } from './career'

export const benchPrice = 45
const categories = {
  deposits:0, sales:0, refunds:0, supplies:0, hiring:0, wages:0, expenses:0, investments:0, buybacks:0,
}
type Category = keyof typeof categories
type Entry = { day:number; label:string; amount:number }
export type Cashbook = typeof categories & { opening:number; day:number; recent:Entry[] }

// Old saves have receipts but no complete spending history. Start with the
// actual purse at the first transaction. Reading the ledger never opens it.
export function openingBalance(state:Career):Cashbook {
  return {...categories,opening:state.silver,day:state.shop!.day,recent:[]}
}

// Only post at the point silver changes hands. Keep the existing order,
// queue or item as the authority for whether it can happen again.
export function post(state:Career, category:Category, amount:number, label:string) {
  if (!amount) return
  const book = state.accounts ?? openingBalance(state)
  const entry = {day:state.shop!.day,label,amount}
  state.accounts = {...book,[category]:(book[category] ?? 0)+amount,recent:[entry,...book.recent.slice(0,11)]}
  state.silver += amount
}
