import {padHandlers, pollGamepad, type PadFrame} from './gamepad'
import {active, choices, cycle, ensureFocus, focus, navigate, remember, scrollPanel, type Scope} from './pad-focus'
import type {workshop} from './workshop'
import './controller.css'

const byId = (id: string) => document.getElementById(id)!
function currentScope(): Scope {
  const modal = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[open]')).at(-1)
  if (modal?.classList.contains('county')) {
    const atlas = modal.querySelector('div')!.shadowRoot!
    return atlas.querySelector<HTMLDialogElement>('dialog[open]') ?? atlas
  }
  if (modal) return modal
  const title = document.getElementById('titleScreen')
  if (title) return title
  if (!byId('shop').hidden) {
    if (byId('shop').classList.contains('reading')) return byId('desk')
    return byId('world')
  }
  return byId('atelier').hidden ? document.querySelector('main')! : byId('atelier')
}

function tabs(scope: Scope, step: number, secondary = false) {
  if (scope instanceof ShadowRoot) return
  const start = scope.querySelector('#startMenu')
  let selector = '', selected = ''
  if (scope.id === 'desk' || scope.id === 'atelier' || start) {
    selector = !secondary ? '.categoryBar button' : start ? '.guideIndex button' : scope.id === 'desk' ?
      '.leafTitle' : '[data-slot],[data-good],[data-tool-stock],[data-stock]'
    const list = choices(scope,selector)
    if (list.length < 2) return
    const index = list.findIndex(el => el.matches('.lit,[aria-pressed=true],[aria-current=location]'))
    const next = secondary ? list[index + step] : cycle(list,list[index],step)
    if (!next) return
    // Only non-transactional selectors participate in shoulder navigation.
    next.click()
    if (start) focus(next)
    else if (secondary && scope.id === 'atelier') {
      const selected = choices(scope,'[data-pattern].lit,[data-stock].lit,[data-tool-stock].lit,#makeTools')[0]
      focus(selected ?? choices(scope,'[data-pattern],[data-good].lit')[0])
    } else ensureFocus(scope)
    return
  }
  if (secondary) return
  if (scope.id === 'echoBook') {
    scope.querySelector<HTMLButtonElement>(step<0?'#echoPrev':'#echoNext')?.click()
    return
  }
  if (scope.id === 'journal') {
    selector = '#townIndex,#logIndex'
    selected = '[aria-pressed=true]'
  } else if (scope.id === 'ironHouse') {
    selector = '.houseTabs button'
    selected = '[aria-pressed=true]'
  } else if (scope.id === 'proofHearth' || scope.id === 'staffCareer') {
    selector = '.proofTabs button,.staffTabs button'
    selected = '[aria-pressed=true]'
  } else if (scope.id === 'exchangeBook') {
    selector = '.exchangeTabs button'
    selected = '[aria-pressed=true]'
  } else if (scope.id === 'consignmentBook') {
    selector = '.stallTabs button'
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

function move(scope: Scope, direction: number, select: boolean) {
  if (Math.abs(direction) === 2 && scope instanceof HTMLElement) {
    const reading = scope.id === 'desk' && scope.querySelector('.weaponCosts,.ironRights') && active(scope)?.matches('.leafTitle')
    if (reading || scope instanceof HTMLDialogElement && scope.querySelector('#startSettings[hidden]'))
      return scrollPanel(scope,direction*38)
  }
  navigate(scope,direction,select)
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
    if (scope instanceof HTMLElement && scope.inert) return
    const target = e.composedPath()[0]
    if (scope instanceof ShadowRoot || scope.id === 'working' || padHandlers.has(scope)) return
    const key = e.key.toLowerCase()
    const start = scope.querySelector('#startMenu')
    if (key === 'p' && (start || !(scope instanceof HTMLDialogElement)) &&
        !(target instanceof HTMLElement && target.matches('textarea,input,[contenteditable]'))) {
      e.preventDefault()
      if (e.repeat) return
      document.body.classList.add('usingKeys')
      if (scope instanceof HTMLDialogElement) scope.close()
      else byId('help').click()
      return
    }
    if (scope.id === 'world') {
      if (['e','j'].includes(e.key.toLowerCase())) document.body.classList.add('usingKeys')
      return
    }
    if (e.key === 'Escape' && scope.matches('main')) {
      e.preventDefault()
      byId('bench').click()
      return
    }
    if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input:not([data-melt]),textarea,select,#scene')) &&
        !(start && (key === 'q' || key === 'e'))) return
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
    if (direction) move(scope,direction,false)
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

export type PadView = (frame: PadFrame, context: 'heat' | 'stock' | 'viewer') => void

export function controller(getRoom: () => ReturnType<typeof workshop>,
  view: PadView, sensitivity: () => number) {
  // The yard's bumpers move focus only. Opening on every step would trap
  // the second bumper press inside the first dialog.
  const header = byId('bench').parentElement!
  const categories = Array.from(header.querySelectorAll('button'))
  let picked: HTMLButtonElement | undefined
  function highlight(button?: HTMLButtonElement) {
    if (picked === button) return
    picked?.blur()
    picked = button
    header.classList.toggle('choosing', !!button)
    for (const item of categories) item.classList.toggle('active',item === (button ?? categories[0]))
    button?.focus({preventScroll:true})
  }

  let previous: Scope | undefined
  let blockTriggers = false, waitForPanRelease = false
  keyboardMenus()
  pollGamepad(input => {
    const room = getRoom()
    const scope = input ? currentScope() : undefined
    const changed = scope !== previous
    if (changed && previous) {
      waitForPanRelease = false
      padHandlers.get(previous)?.(null)
      if (previous === byId('world')) {
        highlight()
        room.pad(null)
      }
      blockTriggers = !!(input?.lt || input?.rt) && input.press !== 'rt' && input.press !== 'lt'
    }
    previous = scope
    if (!input || !scope) {
      document.body.classList.remove('usingPad')
      return
    }
    if (changed) {
      document.body.classList.remove('usingKeys')
      document.body.classList.add('usingPad')
      if (scope instanceof HTMLDialogElement) {
        if (scope.querySelector('#step')) focus(byId('step'))
        else if (scope.querySelector('#startMenu') && active(scope)?.id === 'close')
          focus(choices(scope,'#fullscreen,#graphics')[0])
      }
    }
    if (blockTriggers) {
      if (!input.lt && !input.rt) blockTriggers = false
      else input = {...input, lt:0, rt:0, lift:false, press:input.press === 'rt' || input.press === 'lt' ? null : input.press}
    }
    const {press,ly,dt} = input
    const id = scope instanceof HTMLElement ? scope.id : ''
    if (id === 'working' || (scope instanceof HTMLElement && scope.inert)) return
    if (id === 'heat') view(input,'heat')
    const handler = padHandlers.get(scope)
    // The atlas owns its spatial selection, camera and road controls.
    if (handler) return handler(input)
    if (scope instanceof HTMLDialogElement) {
      if (press === 'b' && scope.hasAttribute('data-required')) return
      if (press === 'b' && id === 'commissionBoard' && choices(scope, '#allOrders').length) return byId('allOrders').click()
      if (press === 'b' && scope.matches('#specSheet[data-preset-chosen]')) return byId('applySpecs').click()
      if (press === 'b' || (press === 'menu' && scope.querySelector('#startMenu'))) return scope.close()
      if (press === 'x' && scope.querySelector('#eraseKey')) return byId('eraseKey').click()
      if (press === 'y' && scope.querySelector('#doneKey')) return byId('doneKey').click()
    } else {
      if (press === 'menu') return byId('help').click()
      const testing = scope instanceof HTMLElement && scope.classList.contains('testing')
      if ((id === 'world' || id === 'desk') && !testing && press === 'view') return room.map()
      if (id === 'world') {
        if (testing) {
          highlight()
          return room.pad(input,sensitivity())
        } else if (press === 'lb' || press === 'rb') {
          highlight(cycle(categories,picked ?? categories[0],press === 'lb' ? -1 : 1))
        } else if (picked && (press === 'a' || press === 'b')) {
          const button = picked
          highlight()
          if (press === 'a') button.click()
          return
        } else if (picked && (press || input.lx || ly || input.rx || input.ry)) {
          highlight()
        }
        if (press === 'down') return byId('library').click()
        return room.pad(input,sensitivity())
      }
      if (press === 'b' && id !== 'titleScreen') return byId(id === 'desk' ? 'shut' : id === 'atelier' ? 'leave' : 'bench').click()
    }
    // Rotation and menu focus can move on the same frame. X temporarily
    // borrows the left stick for panning and the Stock triggers for zoom.
    const stock = id === 'atelier' && scope.querySelector('[data-stock].lit,[data-tool-stock].lit,#returnForge')
    if (stock || (scope instanceof HTMLElement && scope.matches('main'))) {
      view(input,stock ? 'stock' : 'viewer')
      if (input.xHeld) {
        waitForPanRelease = !!(input.lx || ly)
        return
      }
    } else if (input.ry && scope instanceof HTMLElement) {
      scrollPanel(scope,input.ry*dt*620)
    }
    if (press === 'lb' || press === 'rb') return tabs(scope,press === 'lb' ? -1 : 1)
    if (!(scope instanceof ShadowRoot) && (press === 'lt' || press === 'rt')) return tabs(scope,press === 'lt' ? -1 : 1,true)
    if (!input.lx && !ly) waitForPanRelease = false
    const direction = waitForPanRelease ? 0 : input.direction
    if (direction || press === 'a') move(scope, direction, press === 'a')
    else ensureFocus(scope)
  })
}
