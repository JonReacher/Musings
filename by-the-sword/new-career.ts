import { customerWorld } from './customers'
import type { Career } from './career'
import { apprentice } from './apprenticeship'
import { openingBudget } from './opening'
import { fresh, type Shop } from './smithy'
import { init, jobs } from './shift'

// A prototype collection has neither opening. Restore it via the legacy shop in main.
export function blankCareer(): Career {
  return {signature:null, skill:0, silver:0, count:0, archive:[], finish:0, royal:false}
}

export function newCareer(route: 'independent' | 'expanded' | 'guided' = 'independent', seed?:number) {
  const shop: Shop = {...fresh(), stock:[jobs[2].ore,0,0,0,0,0,0,0,0], items:[]}
  if (route === 'guided') {
    // The master hands over the ore during First Morning, after the early shift.
    shop.apprentice = apprentice()
    shop.stamina = openingBudget(shop).energy
  } else {
    // The same raw materials, a full shift and no work credited in advance.
    shop.stock[2] = 6
    shop.independent = {}
  }
  init(shop)
  const state = {...blankCareer(), shop}
  if (shop.independent) state.customers = customerWorld(seed ?? Math.floor(Math.random() * 2**32),route === 'expanded')
  return state
}
