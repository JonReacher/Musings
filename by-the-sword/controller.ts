import {padHandlers, pollGamepad, type PadFrame} from './gamepad'
import {active, choices, cycle, ensureFocus, focus, navigate, remember, scrollPanel, type Scope} from './pad-focus'
import type {workshop} from './workshop'
import './controller.css'

const byId = (id: string) => document.getElementById(id)!
function currentScope(): Scope {
  const modal = Array.from(document.querySelectorAll('dialog[open]')).at(-1)
  if (modal?.classList.contains('county')) {
    const atlas = modal.querySelector('div')!.shadowRoot!
    return atlas.querySelector<HTMLDialogElement>('dialog[open]') ?? atlas
  }
  if (modal) return modal
  if (!byId('shop').hidden) {
    if (byId('shop').classList.contains('reading')) return byId('desk')
    return byId('world')
  }
  return byId('atelier').hidden ? document.querySelector('main')! : byId('atelier')
}

function promptFor(scope: Scope) {
  if (scope instanceof ShadowRoot)
    return 'D-pad  Choose   ·   A  Select   ·   RS  Pan   ·   LT / RT  Zoom   ·   Y  Book   ·   X  Gifts   ·   B  Back'
  if (scope.dataset.padHint) return scope.dataset.padHint +
    (scope.id === 'anvil' || scope.id === 'grind' ? '   ·   B  Set aside' : '')
  if (scope.id === 'working') return ''
  if (scope.id === 'world') return scope.classList.contains('testing') ?
    'LS  Move   ·   X  Sweep   ·   Y  Rise   ·   RT  Drop   ·   RB  Next item   ·   B  Leave' :
    'A  Use   ·   LB / RB  Stations   ·   X  Inventory   ·   Y  Journal   ·   View  Map   ·   Menu  Help   ·   B  Stop'
  if (scope.id === 'desk')
    return 'D-pad / RS  Move   ·   A  Select   ·   B  Close   ·   LS  Scroll   ·   View  Map   ·   Menu  Help'
  if (scope.querySelector('.padKeys')) return 'D-pad  Move   ·   A  Type   ·   X  Erase   ·   Y  Done   ·   B  Cancel'
  if (scope.matches('.padSheet')) return 'D-pad  Choose   ·   A  Select   ·   B  Cancel'
  if (scope.id === 'journal' || scope.matches('.couriers'))
    return 'LB / RB  Switch   ·   A  Select   ·   LS  Scroll   ·   B  Back'
  if (scope.matches('main') || scope.querySelector('#stock.lit'))
    return 'D-pad / RS  Move   ·   A  Select   ·   X  Hold to inspect   ·   B  Back'
  if (scope.id === 'atelier')
    return 'D-pad / RS  Move   ·   A  Select   ·   B  Back   ·   LS  Scroll'
  if (scope.querySelector('#step')) return 'A  Select   ·   B  Cancel trace'
  return 'D-pad  Choose   ·   A  Select   ·   LS  Scroll   ·   B  Back'
}

function tabs(scope: Scope, step: number, secondary = false) {
  if (scope instanceof ShadowRoot) {
    focus(choices(scope,step > 0 ? '#atRest,#pauseJourney' : '#openGifts')[0])
    return
  }
  let selector = '', selected = ''
  if (scope.id === 'desk' || scope.id === 'atelier') {
    selector = !secondary ? '.categoryBar button' : scope.id === 'desk' ?
      '.leafTitle' : '[data-slot],[data-good],[data-stock]'
    const list = choices(scope,selector)
    if (list.length < 2) return
    const index = list.findIndex(el => el.matches('.lit,[aria-pressed=true]'))
    const next = secondary ? list[index + step] : cycle(list,list[index],step)
    if (!next) return
    // Only non-transactional selectors participate in shoulder navigation.
    next.click()
    if (secondary && scope.id === 'atelier') {
      const selected = choices(scope,'[data-pattern].lit,[data-stock].lit,#makeTools')[0]
      focus(selected ?? choices(scope,'[data-pattern],[data-good].lit')[0])
    } else ensureFocus(scope)
    return
  }
  if (secondary) return
  if (scope.id === 'journal') {
    selector = '#townIndex,#logIndex'
    selected = '[aria-pressed=true]'
  } else if (scope.matches('.couriers')) {
    selector = '[data-region]'
    selected = '[aria-pressed=true]'
  } else return
  const list = choices(scope,selector)
  const next = cycle(list,list.find(el => el.matches(selected)),step)
  next?.click()
  if (scope.id === 'journal') focus(next)
}

function keyboardMenus() {
  const directions: Record<string,number> = {arrowleft:-1, arrowright:1, arrowup:-2, arrowdown:2, a:-1,d:1,w:-2,s:2}
  const mouse = () => document.body.classList.remove('usingKeys')
  window.addEventListener('pointerdown',mouse,true)
  window.addEventListener('pointermove',mouse,true)
  window.addEventListener('wheel',mouse,true)
  document.addEventListener('keydown',e=>{
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return
    const scope = currentScope()
    const target = e.composedPath()[0]
    if (scope instanceof ShadowRoot || scope.id === 'working' || padHandlers.has(scope)) return
    if (scope.id === 'world') {
      if (['e','j'].includes(e.key.toLowerCase())) document.body.classList.add('usingKeys')
      return
    }
    if (e.key === 'Escape' && scope.matches('main')) {
      e.preventDefault()
      byId('bench').click()
      return
    }
    if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input,textarea,select,#scene'))) return
    const key = e.key.toLowerCase()
    const direction = directions[key]
    const primary = key === 'q' || key === 'e'
    const secondary = key === 'z' || key === 'c'
    if (key === 'tab' || key === 'enter' || key === ' ') {
      document.body.classList.add('usingKeys')
      const el = active(scope)
      if (el) remember(scope,el)
      else if (key !== 'tab' && target === document.body) {
        e.preventDefault()
        ensureFocus(scope)
      }
      return
    }
    if (!direction && !primary && !secondary) return
    document.body.classList.add('usingKeys')
    e.preventDefault()
    if (direction) navigate(scope,direction,false)
    else if (!e.repeat) tabs(scope, key === 'q' || key === 'z' ? -1 : 1, secondary)
  },{capture:true}) // Route E before interacting with a station can open its desk.
  // Native Enter and Space fire a click. Restore focus after the view replaces
  // its controls, without intercepting normal Tab order or editing text.
  const observer = new MutationObserver(()=>{
    if (!document.body.classList.contains('usingKeys')) return
    if (document.activeElement !== document.body && !byId('world').contains(document.activeElement)) return
    const scope = currentScope()
    if (scope instanceof HTMLElement && scope.matches('#desk,#atelier,main')) ensureFocus(scope)
  })
  window.addEventListener('resize',()=>{
    if (!document.body.matches('.usingKeys,.usingPad')) return
    const scope = currentScope()
    if (scope instanceof HTMLElement && scope.matches('#desk,#atelier')) focus(active(scope))
  })
  for (const root of [byId('desk'),byId('atelier'),byId('panel')])
    observer.observe(root,{childList:true,subtree:true})
}

export function controller(room: ReturnType<typeof workshop>,
  view: (frame: PadFrame, heat: boolean) => void, sensitivity: () => number) {
  const hint = document.createElement('div')
  hint.id = 'padHint'
  hint.popover = 'manual'
  document.body.append(hint)
  let previous: Scope | undefined
  let blockTriggers = false
  let legend = ''
  function showHint(scope: Scope, changed: boolean, inspect: boolean) {
    const text = inspect ? 'RS  Rotate   ·   LT / RT  Zoom   ·   LS  Pan   ·   X  Release to return' : promptFor(scope)
    if (text === legend && !changed) return
    legend = text
    hint.replaceChildren()
    for (const part of text.split('   ·   ')) {
      if (!part) continue
      const [button, action] = part.split('  ')
      const label = document.createElement('span'), key = document.createElement('kbd')
      key.textContent = button
      label.append(key,action)
      hint.append(label)
    }
    // Keep the legend above the current modal, without taking focus.
    if (hint.matches(':popover-open')) hint.hidePopover()
    if (text) hint.showPopover()
  }
  keyboardMenus()
  pollGamepad(input => {
    const scope = input ? currentScope() : undefined
    const changed = scope !== previous
    if (changed && previous) {
      padHandlers.get(previous)?.(null)
      if (previous === byId('world')) room.pad(null)
      blockTriggers = !!(input?.lt || input?.rt) && input.press !== 'rt' && input.press !== 'lt'
    }
    previous = scope
    if (!input || !scope) {
      document.body.classList.remove('usingPad')
      hint.hidePopover()
      return
    }
    if (changed) {
      document.body.classList.remove('usingKeys')
      document.body.classList.add('usingPad')
      if (scope instanceof HTMLDialogElement && scope.querySelector('#step')) focus(byId('step'))
    }
    if (blockTriggers) {
      if (!input.lt && !input.rt) blockTriggers = false
      else input = {...input, lt:0, rt:0, lift:false, press:input.press === 'rt' || input.press === 'lt' ? null : input.press}
    }
    const inspect = input.xHeld && scope instanceof HTMLElement && (scope.matches('main') || !!scope.querySelector('#stock.lit'))
    showHint(scope,changed,inspect)
    const {press,ly,dt} = input
    const id = scope instanceof HTMLElement ? scope.id : ''
    if (id === 'working') return
    if (id === 'heat') view(input,true)
    const handler = padHandlers.get(scope)
    if (handler) {
      handler(input)
      if (!(scope instanceof ShadowRoot)) return
    }
    if (scope instanceof HTMLDialogElement) {
      if (press === 'b') return scope.close()
      if (press === 'x' && scope.querySelector('#eraseKey')) return byId('eraseKey').click()
      if (press === 'y' && scope.querySelector('#doneKey')) return byId('doneKey').click()
    } else if (scope instanceof ShadowRoot) {
      if (press === 'b') return scope.getElementById('leaveMap')!.click()
      if (press === 'x') return scope.getElementById('openGifts')!.click()
      if (press === 'y') return scope.getElementById('journalOpen')!.click()
    } else {
      if (press === 'menu') return byId('help').click()
      if ((id === 'world' || id === 'desk') && !scope.classList.contains('testing') && press === 'view') return room.map()
      if (id === 'world') {
        if (press === 'down' && !scope.classList.contains('testing')) return byId('library').click()
        return room.pad(input,sensitivity())
      }
      if (press === 'b') return byId(id === 'desk' ? 'shut' : id === 'atelier' ? 'leave' : 'bench').click()
      if (id === 'desk') {
        if (press === 'y') return scope.querySelector<HTMLButtonElement>('.deskNav button')!.click()
        if (press === 'x') return room.inventory()
      }
    }
    if (inspect) return view(input,false)
    if (press === 'lb' || press === 'rb') return tabs(scope,press === 'lb' ? -1 : 1)
    if (!(scope instanceof ShadowRoot) && (press === 'lt' || press === 'rt')) return tabs(scope,press === 'lt' ? -1 : 1,true)
    if (ly && scope instanceof HTMLElement) scrollPanel(scope, ly*dt*620)
    const direction = scope instanceof ShadowRoot ? input.direction : input.menuDirection
    if (direction || press === 'a') navigate(scope, direction, press === 'a')
    else ensureFocus(scope)
  })
}
