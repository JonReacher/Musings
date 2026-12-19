import {confirmAction, typeText} from './pad-dialog'

export type Scope = HTMLElement | ShadowRoot
type Control = HTMLButtonElement | HTMLSelectElement | HTMLInputElement

function enabled(el: HTMLElement) {
  return !el.matches(':disabled') && el.checkVisibility({visibilityProperty:true})
}

export function choices(scope: Scope, selector = 'button,select,input') {
  return Array.from(scope.querySelectorAll<Control>(selector)).filter(enabled)
}

function active(scope: Scope) {
  const root = scope.getRootNode() as Document | ShadowRoot
  const el = root.activeElement
  if (el instanceof HTMLElement && scope.contains(el) && el.matches('button,select,input') && enabled(el))
    return el as Control
}

export function focus(el?: HTMLElement) {
  if (!el) return
  el.focus({preventScroll:true})
  // Town focus moves the atlas camera. Scrolling the host would shift the painting.
  if (!el.matches('.town,.post-office')) el.scrollIntoView({block:'nearest',inline:'nearest'})
}

// Many panels replace all their controls after one transaction. Restore by
// identity where possible. Avoid restoring destructive or indexed actions.
const remembered = new WeakMap<Scope, string>()
function identity(el: Control) {
  if (/^(sell|smelt|delete|slot|decline|scrap|releaseBrief)/.test(el.id)) return ''
  if (el.id) return '#' + CSS.escape(el.id)
  for (const key of ['family','slot','tier','pattern','good','stock','region','stop']) {
    if (el.dataset[key] != null) return '[data-' + key + '="' + CSS.escape(el.dataset[key]!) + '"]'
  }
  return ''
}

export function ensureFocus(scope: Scope) {
  const current = active(scope)
  if (current) return current
  const saved = remembered.get(scope)
  const previous = saved ? scope.querySelector<Control>(saved) : null
  const preferred = scope instanceof ShadowRoot ? '#pauseJourney,#atRest' :
    scope.id === 'desk' ? '#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#regionalMap' :
    scope.id === 'atelier' ? '#makeTools,[data-pattern],[data-stock].lit,#newA' :
    scope.matches('main') ? '#panel .choice,#back,#keepPiece' : '#step,[autofocus]'
  const target = previous && enabled(previous) ? previous : choices(scope, preferred)[0] ?? choices(scope)[0]
  focus(target)
  return target
}

export function cycle(list: Control[], selected: Control | undefined, step: number) {
  const i = selected ? list.indexOf(selected) : -1
  return list[(i < 0 ? (step > 0 ? 0 : list.length-1) : i + step + list.length) % list.length]
}

function adjust(el: Control, step: number) {
  if (el instanceof HTMLSelectElement) {
    const options = Array.from(el.options).filter(o => !o.disabled)
    const i = options.indexOf(el.selectedOptions[0])
    const next = options[(i + step + options.length) % options.length]
    if (next) {
      el.selectedIndex = next.index
      el.dispatchEvent(new Event('change',{bubbles:true}))
    }
    return true
  }
  if (el instanceof HTMLInputElement && el.type === 'range') {
    el.stepUp(step * 5)
    el.dispatchEvent(new Event('input',{bubbles:true}))
    return true
  }
  return false
}

export function navigate(scope: Scope, direction: number, select: boolean) {
  // Let a player see the selection before a first A can spend anything.
  if (select && !active(scope)) {
    ensureFocus(scope)
    return
  }
  const el = ensureFocus(scope)
  if (!el) return
  if (select) {
    remembered.set(scope,identity(el))
    if (el instanceof HTMLInputElement && el.id === 'letters') {
      typeText(el, value => {
        el.value = value
        el.dispatchEvent(new Event('input',{bubbles:true}))
      })
    } else if (el.matches('[id^=sell]:not(#sellTools),#releaseBrief,[id^=decline]:not(#declineAction),[id^=smelt]')) {
      const message = el.id.startsWith('decline') ? 'Decline this order and lose one trust?' :
        el.id.startsWith('smelt') ? 'Smelt this piece? It will be consumed.' :
        el.id === 'releaseBrief' ? 'Release this brief?' : 'Sell this piece? It will leave your stock.'
      confirmAction(message, () => el.click())
    } else if (!adjust(el,1)) {
      el.click()
      if (el.hasAttribute('data-stock')) focus(choices(scope,'#commission,#sellA')[0])
    }
    return
  }
  const step = Math.sign(direction)
  if (Math.abs(direction) === 1 && adjust(el,step)) return
  const list = choices(scope)
  let next = cycle(list,el,step)
  if (el.hasAttribute('data-letter') && Math.abs(direction) === 2) {
    const i = list.indexOf(el) + 6*step
    next = list[i] ?? (step < 0 ? list.at(-1)! : scope.querySelector<Control>('#eraseKey')!)
  }
  focus(next)
  remembered.set(scope,identity(next))
}

export function scrollPanel(scope: HTMLElement, pixels: number) {
  const panel = scope.querySelector<HTMLElement>('.scrollDesk,#catalog,#journalPage') ?? scope
  if (panel.scrollHeight > panel.clientHeight && /auto|scroll/.test(getComputedStyle(panel).overflowY))
    panel.scrollTop += pixels
  else window.scrollBy(0, pixels)
}
