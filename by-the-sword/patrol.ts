import { witnessedResult } from './identity'
import type { Career } from './career'
import { partName } from './partNames'
import { calendarMinute, changeReputation, reputation, river } from './transactions'
import { replayBout } from './sword-bout'

export const secondWatch = 9
export type Patrol = {
  id: string
  orderId: string
  itemId: number
  sold: number
  due: number
  win: boolean
  action: string
  standing?: number
  completed?: string
}

// One incident per career. Only a new handover can start the clock.
export function dispatchPatrol(state: Career, piece): Patrol | undefined {
  if (state.patrol || piece.patronId !== 'iven' || piece.title !== 'First Light' ||
      piece.type !== 0 || !piece.orderId || !piece.id || piece.parts?.length !== 4 ||
      !piece.parts.every((p,i) => partName(0,i,p))) return state.patrol
  const sold = calendarMinute(state.shop)
  const { film, action } = replayBout(false, piece)
  return {
    id:'patrol-' + piece.orderId, orderId:piece.orderId, itemId:piece.id,
    sold, due:sold + 360, win:film.win, action,
  }
}

export function patrolSale(state: Career) {
  const report = state.patrol
  if (!report) return
  return state.archive.find(p => p.id === report.itemId && p.orderId === report.orderId &&
    p.title === 'First Light' && p.patronId === 'iven')
}

// An actual delta of zero is a settled result too. Reading a letter is free.
export function settlePatrol(state: Career, through: number) {
  const report = state.patrol
  if (!report || report.standing != null || report.due > through || !patrolSale(state)) return
  witnessedResult(state,report.itemId,report.win,'Patrol')
  const before = reputation(state,river)
  report.standing = changeReputation(state,river,report.win ? 1 : -1) - before
}

export const fittings = (parts:number[]) =>
  parts.map((p,i) => partName(0,i,p) + ' ' + ['blade','guard','grip','pommel'][i]).join(' · ')

export const matchTerms = job => 'Match First Light #' + job.originalId + ' · ' + fittings(job.matchParts)

export function dated(minute: number) {
  const clock = [Math.floor(minute / 60) % 24, Math.floor(minute % 60)]
    .map(n => String(n).padStart(2,'0')).join(':')
  return 'Day ' + (1 + Math.floor(minute / 1440)) + ' · ' + clock
}
