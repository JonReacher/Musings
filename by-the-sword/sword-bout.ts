import { handling, profile } from './encounters/commissions'
import type { Finished } from './forge-specs'

// The tournament rewards a quick return. Against the rebel, keeping
// distance matters more. Neither missing a beat nor a grade is scored again.
export function swordBout(sport: boolean, finished: Finished, skillMargin = sport ? -8 : 3) {
  const p = finished.values
  const { recovery, nimble, heavy, quick, long, reach } = handling(false, p)
  const edge = sport ? (372 - recovery) / 3 : reach * 2
  const win = skillMargin + Math.max(-12, Math.min(12, edge)) >= 0
  const primary = sport ? nimble : long
  const style = primary ? (sport ? 'counter' : 'reach') :
    heavy ? 'break' : quick ? 'feint' : long ? 'reach' : 'counter'
  const film = {
    men: [
      { ...profile(0, false, p), custom: true },
      sport ? profile(0, false, [86, 1.24, 11, .132]) : profile(1, true, [65, 1.23, 29, .189]),
    ],
    set: sport ? 0 : 1,
    recovery,
    win,
    tech: win ? style : sport ? 'feint' : 'break',
  }
  const action = sport
    ? win ? 'My brother struck back before Beran could raise his shield.'
      : nimble ? 'The sword was quick. My brother fell for Beran’s feint.'
        : 'My brother was still bringing the blade round when Beran scored.'
    : win ? ({
        reach: 'My patrolman kept the rebel at the end of his blade.',
        counter: 'My patrolman had to step in close and counter.',
        break: 'My patrolman stepped in and knocked the shield aside.',
        feint: 'My patrolman slipped a low cut under the shield.',
      })[style]
      : 'I saw the rebel break our patrolman’s guard. He fell in the wood.'
  const fighter = !sport ? undefined
    : win ? 'Your blade came straight back after the block. I caught Beran before he could raise his shield.'
      : nimble ? 'Your blade came back quickly. I fell for Beran’s feint and left my leg open.'
        : 'I was still bringing the blade round when Beran scored. I need a quicker return after a block.'
  const observations = [
    (nimble ? 'Quick return' : 'Slow return') + ' · ' + (recovery / 1000).toFixed(2) + ' s',
    (long ? 'Kept distance' : 'Fought close') + ' · ' + p[0] + ' cm',
    heavy ? 'Enough weight to move a shield' : 'Light against a shield',
    quick ? 'Easy to change direction' : 'Slow to change direction',
    finished.temper >= 90 ? 'Edge held' : finished.temper >= 75 ? 'Edge dulled' : 'Edge nicked',
  ]
  return { film, action, fighter, observations }
}
