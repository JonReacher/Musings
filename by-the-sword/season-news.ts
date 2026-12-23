import { rebelSeat } from './atlas/roads'
import { bundles, fenIron } from './billets'
import { alliance, embargo, havenIron, musterPremium, realmName, seasonDays, seasonName } from './seasons'
import type { Shop } from './smithy'
import { fenUnclaimed, localStock } from './supplies'

export function seasonNews(s:Shop) {
  const war = embargo(s), pact = alliance(s), last = s.seasons?.at(-1)
  const season = seasonName(s.day)
  if (war) {
    const {crown,rival,weapon,town,day} = war
    return 'Day '+day+' · '+realmName(crown)+' and '+realmName(rival)+' are at war. '+
      town+' reserves two metal lots each week and pays up to '+musterPremium+' extra for '+
      (weapon===0?'swords':'polearms')+'. Blackfen embargo ends on day '+(day+seasonDays)+'.'
  }
  if (pact) return 'Day '+(pact.day+seasonDays)+' · '+pact.crown+' and '+pact.ally+
    ' form an alliance. Each keeps its flag. '+pact.town+' gains one metal lot a week until winter.'
  if (season==='Winter' && last?.united) return 'Day '+(last.day+2*seasonDays)+' · '+last.ally+
    ' and '+last.crown+' unite under the flag of '+last.crown+'. All roads remain open.'
  if (season==='Spring') return 'Summer begins on day '+(s.day+seasonDays-(s.day-1)%seasonDays)+
    (s.blackfen ? '. Stock up on Blackfen iron before the levy.' : '. The levy can reduce metal supplies.')
  return 'Roads open. Ordinary deliveries and market prices apply.'
}

export function fenRoute(s:Shop) {
  const war = embargo(s)
  const reset = (localStock(s).week+1)*7+1
  const spent = s.blackfen && !fenUnclaimed(s)
  const held = bundles(s,fenIron.id)
  const stock = held ? 'Blackfen in stock · '+held+'. ' : ''
  if (!war) {
    const summer = s.day+seasonDays-(s.day-1)%seasonDays
    const warning = s.independent && seasonName(s.day)==='Spring' ?
      ' Local deliveries stop on day '+summer+'.' : ''
    if (spent && reset===summer && warning) return stock+'This week’s lot is gone.'+warning
    return stock+(spent ? 'Next lot at Trade on day '+reset+'.' :
      'Collect at Trade for '+fenIron.price+' silver.')+warning
  }
  const next = war.day+seasonDays
  const detour = spent && reset===next ? '' : 'Collect in person at '+rebelSeat+' for '+havenIron.price+
    ' silver'+(spent?' from day '+reset:'')+' or wait. '
  return stock+'Embargo · '+detour+'Local Blackfen deliveries resume on day '+next+' at '+fenIron.price+' silver.'
}
