import { packAt, packSave, unpackSave } from './save-packing'

// Keep each practice commission, including named saves and graphics, in its
// own tab. Access browser storage inside the callers’ usual error handlers.
const seed = typeof document !== 'undefined' && document.getElementById('commissionDemo')
export const commissionDemo = seed && seed.dataset.name
export const careerKey = 'makers-career-v2'
export const slotsKey = 'makers-slots-09'
const gameData=(key:string)=>key===careerKey || key===slotsKey
export const storage = {
  getItem(key: string) {
    if (!commissionDemo || !seed) {
      const text=localStorage.getItem(key)
      return gameData(key)?unpackSave(text):text
    }
    const saved = sessionStorage.getItem(commissionDemo + '/' + key)
    if (saved !== null) return gameData(key)?unpackSave(saved):saved
    if (key === careerKey) return seed.textContent
    if (key === 'makers-workshop-graphics') return 'low'
    return null
  },
  setItem(key: string, value: string) {
    const store=commissionDemo?sessionStorage:localStorage
    const target=commissionDemo?commissionDemo+'/'+key:key
    const pack=gameData(key) && value.length>=packAt
    try {
      store.setItem(target,pack?packSave(value):value)
    } catch (e) {
      if (pack || !gameData(key) || !(e instanceof DOMException) || e.name!=='QuotaExceededError') throw e
      // Some browsers share space with other games on the same origin.
      // Never clear another key to make room for this one.
      const smaller=packSave(value)
      if (smaller===value) throw e
      store.setItem(target,smaller)
    }
  },
}
