// Standard Gamepad mapping, in browser button order. Leave LS click free.
const bindings = ['a','b','x','y','lb','rb','lt','rt','view','menu',null,'rs','up','down','left','right'] as const
type Button = typeof bindings[number]
export type PadFrame = {
  press: Button
  direction: number // -1/+1 horizontal, -2/+2 vertical. Only navigation repeats.
  menuDirection: number
  lx: number, ly: number, rx: number, ry: number
  lt: number, rt: number, lift: boolean, xHeld: boolean
  dt: number
}

// Widgets which own continuous input keep their private state and timing rules.
export const padHandlers = new WeakMap<Node, (frame: PadFrame | null) => void>()

function stick(x = 0, y = 0) {
  const radius = Math.hypot(x, y)
  if (radius <= .2) return [0, 0]
  const scale = (Math.min(1, radius) - .2) / (.8 * radius)
  return [x * scale, y * scale]
}

// Use separate repeat clocks. Looking at a station or turning a workpiece
// must never feed a repeat into the hammer or grind controls.
function repeater() {
  let held = 0, repeatAt = 0
  return (now: number, dpad: number, x: number, y: number) => {
    const ax = Math.abs(x), ay = Math.abs(y)
    // Keep the dominant axis on a diagonal until the other axis wins clearly.
    const horizontal = ax > ay + (Math.abs(held) === 1 ? -.12 : held ? .12 : 0)
    const axis = horizontal ? Math.sign(x) : 2*Math.sign(y)
    const dir = dpad || (Math.max(ax,ay) >= (held ? .32 : .45) ? axis : 0)
    const move = dir !== held || now >= repeatAt ? dir : 0
    if (move) repeatAt = now + (dir === held ? 115 : 380)
    held = dir
    return move
  }
}

export function pollGamepad(consume: (frame: PadFrame | null) => void) {
  if (!navigator.getGamepads) return
  let frame = 0, last = 0, device = ''
  const repeat = repeater(), menuRepeat = repeater()
  let down: boolean[] = [], active = false, focused = document.hasFocus()
  function reset() {
    if (active) consume(null)
    active = false
    device = ''
    last = 0
    repeat(0,0,0,0)
    menuRepeat(0,0,0,0)
    down = []
  }
  function poll(now: number) {
    frame = requestAnimationFrame(poll)
    if (document.hidden || !focused) return
    let pad: Gamepad | null | undefined
    try {
      pad = Array.from(navigator.getGamepads()).find(p => p?.connected && p.mapping === 'standard')
    } catch { // The permissions policy of an embedding page can deny gamepads.
      cancelAnimationFrame(frame)
      reset()
      return
    }
    if (!pad) {
      if (device) reset()
      return
    }
    const id = pad.index + ':' + pad.id
    if (device !== id) reset()
    const [lx, ly] = stick(pad.axes[0], pad.axes[1])
    const [rx, ry] = stick(pad.axes[2], pad.axes[3])
    const buttons = bindings.map((name,i) => {
      const b = pad.buttons[i]
      if (!name || !b) return false
      return i === 6 || i === 7 ? b.value >= (down[i] ? .3 : .55) : b.pressed
    })
    const dt = Math.max(0, Math.min(.1, (now - last) / 1000))
    last = now
    // Discovery, reconnect and focus return require a neutral sample. Browsers
    // often expose a controller for the first time while A is already held.
    if (!device) {
      if (!buttons.some(Boolean) && !lx && !ly && !rx && !ry) device = id
      return
    }
    const press = bindings.find((_, i) => buttons[i] && !down[i]) ?? null
    const lift = down[7] && !buttons[7]
    down = buttons
    const x = Number(buttons[15]) - Number(buttons[14])
    const y = Number(buttons[13]) - Number(buttons[12])
    const direction = repeat(now,x || y*2,lx,ly)
    const menuDirection = menuRepeat(now,x || y*2,rx,ry)
    if (press || lx || ly || rx || ry || direction) active = true
    if (active) consume({press, direction, menuDirection, lx, ly, rx, ry, dt, lift,
      lt: buttons[6] ? pad.buttons[6].value : 0, rt: buttons[7] ? pad.buttons[7].value : 0, xHeld: buttons[2]})
  }
  frame = requestAnimationFrame(poll)
  const events = new AbortController()
  const options = {signal:events.signal, capture:true}
  function otherInput() {
    if (!active) return
    // Switching devices clears focus hints and motion. Keep the button history
    // so a held confirmation cannot become a second press.
    active = false
    consume(null)
  }
  window.addEventListener('keydown', otherInput, options)
  window.addEventListener('pointerdown', otherInput, options)
  window.addEventListener('wheel', otherInput, options)
  window.addEventListener('pointermove', otherInput, options)
  window.addEventListener('blur', () => { focused = false; reset() }, {signal:events.signal})
  window.addEventListener('focus', () => { focused = true }, {signal:events.signal})
  document.addEventListener('visibilitychange', reset, options)
  window.addEventListener('gamepaddisconnected', reset, options)
  window.addEventListener('pagehide', e => {
    reset()
    if (!e.persisted) {
      cancelAnimationFrame(frame)
      events.abort()
    }
  }, options)
}
