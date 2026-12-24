import {confirmAction, typeText} from './pad-dialog'

export type Scope = HTMLElement | ShadowRoot
type Control = HTMLButtonElement | HTMLSelectElement | HTMLInputElement

function enabled(el: HTMLElement) {
  return !el.matches(':disabled') && el.checkVisibility({visibilityProperty:true})
}

export function choices(scope: Scope, selector = 'button,select,input') {
  return Array.from(scope.querySelectorAll<Control>(selector)).filter(enabled)
}

export function active(scope: Scope) {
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
const remembered = new WeakMap<Scope, Map<string,string>>()
function page(scope: Scope) {
  const selected = scope.querySelector('.categoryBar .lit')
  return selected?.id || selected?.textContent || ''
}
export function remember(scope: Scope, el: Control) {
  if (el.closest('.categoryBar,.slotbar,.toolKinds') || el.matches('.leafTitle,#shut,#leave')) return
  if (!remembered.has(scope)) remembered.set(scope,new Map())
  remembered.get(scope)!.set(page(scope),identity(el))
}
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
  const saved = remembered.get(scope)?.get(page(scope))
  const previous = saved ? scope.querySelector<Control>(saved) : null
  const preferred = scope instanceof ShadowRoot ? '#pauseJourney,#atRest' :
    scope.id === 'desk' && scope.querySelector('#scrap') && scope.querySelector('#forgeStudio') ? '#forgeStudio' :
    scope.id === 'desk' && scope.querySelector('#forgeRework,#forgeLesson,#openTools.primary') ? '#forgeRework,#forgeLesson,#openTools.primary' :
    scope.id === 'desk' && scope.querySelector('#recipeBook.lit,#accounts.lit') ? '.leafTitle' :
    scope.id === 'desk' ? '#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#raise,[data-melt],#ref0,#buy2,#forage,#advice button' :
    scope.id === 'atelier' && scope.querySelector('#resumePiece:enabled') ? '#resumePiece' :
    scope.id === 'atelier' ? '#makeTools,[data-pattern],[data-stock].lit,#newA' :
    scope.matches('main') ? '#panel .choice,#back,#keepPiece' : '#step,[autofocus]'
  const first = choices(scope,preferred)[0]
  const fallback = choices(scope,'.scrollDesk button:not(.leafTitle),[data-good].lit')[0] ?? choices(scope,'.categoryBar .lit')[0]
  const target = previous && enabled(previous) ? previous : first ?? fallback ?? choices(scope)[0]
  focus(target)
  return target
}

export function cycle<T extends Control>(list: T[], selected: T | undefined, step: number) {
  const i = selected ? list.indexOf(selected) : -1
  return list[(i < 0 ? (step > 0 ? 0 : list.length-1) : i + step + list.length) % list.length]
}

function adjust(el: Control, step: number) {
  if (el.matches('#batchCount')) {
    document.getElementById(step>0?'more':'less')?.click()
    return true
  }
  if (el.matches('.market input[data-count]')) {
    el.parentElement!.querySelector<HTMLButtonElement>(step > 0 ? '[data-add]' : '[data-remove]')!.click()
    return true
  }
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
    el.stepUp(step * (el.closest('#specSheet') ? 1 : 5))
    el.dispatchEvent(new Event('input',{bubbles:true}))
    return true
  }
  return false
}

// Measure the unscrolled layout. Otherwise items below a clipped list can
// appear behind the footer, and pressing down would skip them entirely.
function bounds(el: Control) {
  const rect = el.getBoundingClientRect()
  let y = rect.top
  for (let node = el.parentElement; node && node !== document.body; node = node.parentElement)
    y += node.scrollTop
  const list = el.closest('#purchase') ? document.getElementById('catalog') :
    el.closest('.tripFoot') ? document.querySelector('#tradeTrip .cargo') :
    el.closest('.market [data-buy]') ? el.closest('.market')!.querySelector('.marketRows') : null
  if (list) {
    y += list.scrollHeight - list.clientHeight
  }
  return {el, x:rect.left + rect.width/2, y:y+rect.height/2, w:rect.width, h:rect.height,
    // Moving down a request should never select a name in the other column.
    group:el.closest('.leaf,#panel,section,#customerBook .orderList,#customerBook .orderDetail')}
}

// Keep the preferred column through short rows and full-width buttons.
let column = 0, verticalTarget: Control | undefined
function neighbor(scope: Scope, current: Control, direction: number) {
  if (current.matches('[data-melt]') && direction===2) {
    const boxes=choices(scope,'[data-melt]')
    return boxes[boxes.indexOf(current)+1] ?? choices(scope,'#meltNow')[0]
  }
  if (current.id==='meltNow'&&direction===-2)return choices(scope,'[data-melt]').at(-1)
  if (direction === -1 && current.closest('#commissionBoard .orderDetail'))
    return choices(scope,'[aria-expanded=true]')[0]
  if (direction === 1 && current.matches('#commissionBoard [data-brief]'))
    return choices(scope,'.orderDetail button')[0] ?? choices(scope,'#pastOrders')[0]
  // The first request action can sit below the entire visible list of names.
  // Cross into the request even when no button lines up with this buyer.
  if (direction === 1 && current.matches('#customerBook [data-buyer]'))
    return choices(scope,'.orderDetail button,.orderDetail select,.orderDetail input')[0]
  const from = bounds(current), horizontal = Math.abs(direction) === 1
  const sign = Math.sign(direction)
  if (horizontal || current !== verticalTarget) column = from.x
  const list = choices(scope)
  let best: Control | undefined, score = Infinity
  for (const el of list) {
    if (el === current) continue
    const to = bounds(el)
    const dx = (to.x-from.x)*sign, dy = (to.y-from.y)*sign
    const sameRow = Math.abs(dy) < (from.h+to.h)/2 - 1
    let cost: number
    if (horizontal) {
      if (dx < (from.w+to.w)/2-1) continue
      // Never spill over the edge of a grid into the next row.
      if (!sameRow && (!from.group || !to.group || from.group === to.group)) continue
      cost = dx + Math.abs(dy)*2 + (sameRow ? 0 : 1000)
    } else {
      if (sameRow || dy <= 0) continue
      if (from.group && to.group && from.group !== to.group) {
        const a = from.group.getBoundingClientRect(), b = to.group.getBoundingClientRect()
        if (a.left >= b.right || b.left >= a.right) continue
      }
      cost = dy*3 + Math.abs(to.x-column)
    }
    if (cost < score) { score = cost; best = el }
  }
  if (!best && horizontal && current.closest('#consignmentBook')) {
    if (direction===1 && current.closest('#stallOffer')) return choices(scope,'#stallAside button')[0]
    if (direction===-1 && current.closest('#stallAside')) return choices(scope,'[data-ask][aria-pressed=true]')[0]
  }
  if (direction === -1 && current.closest('#customerBook .orderDetail') && !best?.closest('.orderDetail'))
    return choices(scope,'[data-buyer][aria-pressed=true]')[0]
  if (best) verticalTarget = horizontal ? undefined : best
  return best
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
    if (el.matches('[id^=visit],#next')) remembered.get(scope)?.delete(page(scope))
    else remember(scope,el)
    if (el instanceof HTMLInputElement && el.id === 'letters') {
      typeText(el, value => {
        el.value = value
        el.dispatchEvent(new Event('input',{bubbles:true}))
      })
    } else if (el.matches('#sellA,[id^=sellBatch],[id^=cash]:not(#cashNow),#releaseBrief') || /^decline\d+$/.test(el.id)) {
      // Only the numbered village orders cost trust. Passing on a brief is free.
      const message = el.id.startsWith('decline') ? 'Decline this order and lose one trust?' :
        el.id === 'releaseBrief' ? 'Release this brief?' : 'Sell this piece? It will leave your stock.'
      confirmAction(message, () => el.click())
    } else if (el.id==='stallRider' && choices(scope,'#sendPiece').length) {
      focus(choices(scope,'#sendPiece')[0])
    } else if (!adjust(el,1)) {
      el.click()
      if (el.hasAttribute('data-stock')) focus(choices(scope,'#commission,#sellA')[0])
    }
    return
  }
  const step = Math.sign(direction)
  if (Math.abs(direction) === 1 && adjust(el,step)) return
  const next = neighbor(scope,el,direction)
  if (next) {
    focus(next)
    remember(scope,next)
  } else if (scope instanceof HTMLElement && scope.id === 'assistantRoster' && Math.abs(direction) === 2) {
    // A new smith has no silver. The disabled Hire buttons still need to be readable.
    scrollPanel(scope,direction*38)
  }
}

export function scrollPanel(scope: HTMLElement, pixels: number) {
  const panel = scope.querySelector<HTMLElement>('#commissionBoard .orderDetail,.scrollDesk,#catalog,#journalPage,.startPage,.account,#assistantRoster ul,#tradeTrip .cargo,.marketRows') ?? scope
  if (panel.scrollHeight > panel.clientHeight && /auto|scroll/.test(getComputedStyle(panel).overflowY))
    panel.scrollTop += pixels
  else window.scrollBy(0, pixels)
}
