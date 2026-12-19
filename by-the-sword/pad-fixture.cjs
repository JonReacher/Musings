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
    // Steer toward the visible target, one real pad press at a time. A change
    // of journal leaf uses a trigger. Atlas pins keep their reading order.
    const seen = []
    for (let i=0; i<50; i++) {
      const el = document.activeElement.shadowRoot?.activeElement ?? document.activeElement
      if (el.matches(selector)) return
      const target = Array.from(el.getRootNode().querySelectorAll(selector)).find(b=>b.checkVisibility())
      if (!target || seen.includes(el)) break
      seen.push(el)
      const from = el.getBoundingClientRect(), to = target.getBoundingClientRect()
      if (el.closest('.leaf') && target.closest('.leaf') && el.closest('.leaf') !== target.closest('.leaf'))
        await window.tap(target.closest('.leaf').previousElementSibling ? 'rt' : 'lt')
      else if (el.getRootNode() instanceof ShadowRoot && !el.closest('dialog'))
        await window.tap('down')
      else if (el.closest('#catalog') && target.closest('#purchase'))
        await window.tap('down')
      else if (to.bottom <= from.top+1) await window.tap('up')
      else if (to.top >= from.bottom-1) await window.tap('down')
      else await window.tap(to.left < from.left ? 'left' : 'right')
    }
    const name = el=>el.id || el.getAttribute('aria-label') || el.textContent.slice(0,24)
    throw Error('Unreachable ' + selector + ' via ' + seen.map(name).join(', ')+' to '+name(document.activeElement))
  }
  window.tap = async key => {
    await window.sample(key)
    await window.sample(key, 0)
  }
}
module.exports = {installPad}
