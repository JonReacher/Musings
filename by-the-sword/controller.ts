import {padHandlers, pollGamepad, type PadFrame} from './gamepad'
import {choices, cycle, ensureFocus, focus, navigate, scrollPanel, type Scope} from './pad-focus'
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
    return 'A  Select   ·   B  Close   ·   LB / RB  Tabs   ·   RS  Scroll   ·   View  Map   ·   Menu  Help'
  if (scope.querySelector('.padKeys')) return 'D-pad  Move   ·   A  Type   ·   X  Erase   ·   Y  Done   ·   B  Cancel'
  if (scope.matches('.padSheet')) return 'D-pad  Choose   ·   A  Select   ·   B  Cancel'
  if (scope.id === 'journal' || scope.matches('.couriers'))
    return 'LB / RB  Switch   ·   A  Select   ·   RS  Scroll   ·   B  Back'
  if (scope.matches('main') || scope.querySelector('#stock.lit'))
    return 'A  Select   ·   RS  Rotate   ·   LT / RT  Zoom   ·   X + RS  Pan   ·   B  Back'
  if (scope.querySelector('#toolsFamily.lit')) return 'A  Select   ·   LB / RB  Tools   ·   RS  Scroll   ·   B  Back'
  if (scope.id === 'atelier')
    return 'A  Select   ·   LB / RB  Change part   ·   RS  Scroll   ·   B  Back'
  if (scope.querySelector('#step')) return 'A  Select   ·   B  Cancel trace'
  return 'D-pad  Choose   ·   A  Select   ·   RS  Scroll   ·   B  Back'
}

function tabs(scope: Scope, step: number) {
  if (scope instanceof ShadowRoot) {
    focus(choices(scope,step > 0 ? '#atRest,#pauseJourney' : '#openGifts')[0])
    return
  }
  let selector = '', selected = ''
  if (scope.id === 'desk') {
    const tabs = choices(scope,'.deskNav button').slice(0,3)
    const index = ['-1','5','6'].indexOf(byId('shop').dataset.station!)
    cycle(tabs, tabs[index], step)?.click()
    return
  }
  if (scope.id === 'atelier') {
    selector = scope.querySelector('[data-slot]') ? '[data-slot]' :
      scope.querySelector('[data-good]') ? '[data-good]' : '[data-stock]'
    selected = '.lit'
  } else if (scope.id === 'journal') {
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
  if (scope.id === 'atelier') focus(choices(scope,'[data-pattern],[data-stock].lit,[data-good].lit')[0])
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
  function showHint(scope: Scope, changed: boolean) {
    const text = promptFor(scope)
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
      document.body.classList.add('usingPad')
      if (scope instanceof HTMLDialogElement && scope.querySelector('#step')) focus(byId('step'))
    }
    if (blockTriggers) {
      if (!input.lt && !input.rt) blockTriggers = false
      else input = {...input, lt:0, rt:0, lift:false, press:input.press === 'rt' || input.press === 'lt' ? null : input.press}
    }
    showHint(scope,changed)
    const {press,direction,ry,dt} = input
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
    if (press === 'lb' || press === 'rb') return tabs(scope,press === 'lb' ? -1 : 1)
    const model = scope instanceof HTMLElement && (scope.matches('main') || scope.querySelector('#stock.lit'))
    if (model) view(input,false)
    else if (ry && scope instanceof HTMLElement) scrollPanel(scope, ry*dt*620)
    if (direction || press === 'a') navigate(scope, direction, press === 'a')
    else ensureFocus(scope)
  })
}
