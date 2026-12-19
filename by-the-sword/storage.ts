// Keep each practice commission, including named saves and graphics, in its
// own tab. Access browser storage inside the callers’ usual error handlers.
const seed = typeof document !== 'undefined' && document.getElementById('commissionDemo')
export const commissionDemo = seed && seed.dataset.name
export const storage = {
  getItem(key: string) {
    if (!commissionDemo || !seed) return localStorage.getItem(key)
    const saved = sessionStorage.getItem(commissionDemo + '/' + key)
    if (saved !== null) return saved
    if (key === 'makers-career-v2') return seed.textContent
    if (key === 'makers-workshop-graphics') return 'low'
    return null
  },
  setItem(key: string, value: string) {
    if (commissionDemo) sessionStorage.setItem(commissionDemo + '/' + key, value)
    else localStorage.setItem(key, value)
  },
}
