// Install before navigation. The game sees only the standard browser interface.
// A sample completes after the game's animation frame has consumed the pad.
function installPad() {
  const pad = {index: 1, id: 'Simulated Xbox', connected: true, mapping: 'standard',
    buttons: Array.from({length:17}, () => ({value:0,pressed:false})), axes:[0,0,0,0]}
  const keys = 'a b x y lb rb lt rt view menu ls rs up down left right'.split(' ')
  let resolve
  Object.defineProperty(navigator, 'getGamepads', {value() {
    if (resolve) {
      queueMicrotask(resolve)
      resolve = undefined
    }
    return [null, pad.connected ? pad : null]
  }})
  window.sample = (key, value = 1) => new Promise((done, reject) => {
    if (key === 'axes') pad.axes = value
    else if (key === 'connected') pad.connected = value
    else if (key) {
      const i = keys.indexOf(key)
      if (i < 0) throw Error('Unknown button ' + key)
      pad.buttons[i] = {pressed:value >= .5, value}
    }
    const timeout = setTimeout(() => reject(Error('Gamepad was not polled')), 15000)
    resolve = () => { clearTimeout(timeout); done() }
  })
  window.seek = async selector => {
    const seen = []
    for (let i=0; i<70; i++) {
      const el = document.activeElement.shadowRoot?.activeElement ?? document.activeElement
      if (el.matches(selector)) return
      if (seen.includes(el)) break
      seen.push(el)
      await window.tap('down')
    }
    throw Error('Unreachable ' + selector + ' via ' + seen.map(el=>el.id || el.textContent.slice(0,24)).join(', '))
  }
  window.tap = async key => {
    await window.sample(key)
    await window.sample(key, 0)
  }
}
module.exports = {installPad}
