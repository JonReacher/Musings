// Tests of payouts, fit and later consequences can schedule a particular
// qualified visitor without waiting through a random number of payrolls.
// The arrival tests use the production functions directly.
import { learning } from './apprenticeship'
import { acceptCommission, acceptedBriefs, declineOffer, eligibleLetters } from './career'
import { hasRoom, received } from './commission-slots'
import { acceptRequest } from './customer-trade'
import { acceptPair } from './set-trade'
import { addVisit, visitorChoices } from './shift'

export function possibleLetters(state) {
  const active = acceptedBriefs(state)
  return [...active,...eligibleLetters(state).filter(j=>!active.some(a=>a.index===j.index))]
}

export const sampleLetter = state => possibleLetters(state)[0]

// Long comparisons deliberately book one specific job. Remove unrelated
// random offers from the setup if all places filled while time advanced.
export function clearUnsigned(state) {
  if (state.contracts && !state.contracts.current?.terms) delete state.contracts.current
  const mail = state.mail
  if (mail) {
    mail.letters = []
    delete mail.pair
  }
  state.shop.shift.orders = state.shop.shift.orders.filter(o=>o.due)
  for (const b of state.customers?.buyers ?? []) {
    delete b.enquiry
    delete b.visit
  }
}

export function scheduleLetter(state,index:number) {
  if (!hasRoom(state)) clearUnsigned(state)
  if (learning(state.shop) || !eligibleLetters(state).some(j=>j.index===index) ||
      acceptedBriefs(state).some(j=>j.index===index) || !hasRoom(state)) return
  const mail = state.mail ??= {day:state.shop.day,letters:[]}
  if (!mail.letters.some(l=>l.index===index)) mail.letters.push({index,day:state.shop.day})
}

export function takeLetter(state,index=sampleLetter(state)?.index) {
  scheduleLetter(state,index)
  return acceptCommission(state,index)
}

export function passLetter(state,job,day) {
  if (state.shop.day===day) scheduleLetter(state,job.index)
  return declineOffer(state,job,day)
}

export function takePair(state,higher:boolean) {
  const mail = state.mail ??= {day:state.shop.day,letters:[]}
  if (!hasRoom(state)) clearUnsigned(state)
  if (!state.pairOrder && hasRoom(state)) mail.pair ??= state.shop.day
  return acceptPair(state,higher)
}

export function takeRequest(state,job) {
  const b = state.customers.buyers.find(b=>b.id===job.patronId)
  if (!hasRoom(state) && b && !received(b)) clearUnsigned(state)
  if (b && !received(b) && hasRoom(state)) b.enquiry = state.shop.day
  return acceptRequest(state,job)
}

export function visit(s,id:number) {
  if (!s.shift.orders.some(o=>o.id===id)) {
    const choice = visitorChoices(s).find(o=>o.id===id)
    if (choice) addVisit(s,choice)
  }
  return s.shift.orders.find(o=>o.id===id)
}
