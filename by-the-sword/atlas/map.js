import { hasTrade } from '../discovery'
import { padHandlers } from '../gamepad'
import { cycle } from '../pad-focus'
import template from './atlas.html' with { type: 'text' }
import styles from './atlas.css' with { type: 'text' }
import { names, rebelSeat, towns, roads, nextTown, routeBetween, journeyMinutes, journeyState } from './roads'
import { advanceMinutes, finishTime } from '../shift'
import { alliance, banners, embargo, havenIron, realmName, seasonDays, seasonName } from '../seasons'
import { banner, provinces, drawTerritories, drawNames } from './illustration'
import { mapMusic } from './music'
import { destinations, letters, namedContact } from '../gifts'
import { nellOrder } from '../supplies'
import { ironMerchant, wharf } from '../contacts'

// Keep the workshop's global controls and styles out of the illustrated sheet.
export function mountAtlas(host, { state, save, dialog, post, openPost, visitNell, visitWulfric, buySupplies, localTrade, openStalls, exchange, stallVisit }) {
  const root = host.attachShadow({ mode: 'open' })
  root.innerHTML = '<style>' + styles + '</style>' + template
  const $ = (id) => root.getElementById(id)
  const lifetime = new AbortController()
  const listen = (event, handler) =>
    window.addEventListener(event, handler, { signal: lifetime.signal })
  const NS = 'http://www.w3.org/2000/svg'
  const W = 1586,
    H = 992
  const clamp = (v, a, b) => Math.min(b, Math.max(v, a))
  const ease = (r) => r * r * (3 - 2 * r)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const world = $('world'),
    viewport = $('viewport'),
    traveler = $('traveler'),
    journal = $('journal')
  const icon = (name) => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>'
  const label = (button, name, symbol) => {
    button.setAttribute('aria-label', name)
    button.querySelector('use').setAttribute('href', '#' + symbol)
  }
  root.querySelectorAll('.page-border,.framed').forEach((p) => {
    p.insertAdjacentHTML(
      'beforeend',
      '<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4),
    )
  })

  const music = mapMusic($('audio'), label, dialog)
  drawTerritories($('realms'))
  const realmNames = drawNames($('names'))
  const nodes = {}
  const trips = []
  const visited = new Set(['Acworth'])
  let current = 'Acworth',
    journey = null,
    hover = null
  const arrival = miles => finishTime(state.shop,journeyMinutes(miles),true)
  const routeTo = (name) => routeBetween(current, name)
  function record(name, route) {
    trips.push({ from: current, stops: route.legs.map((leg) => leg.to), miles: route.miles })
    for (const leg of route.legs) visited.add(leg.to)
    current = name
  }
  // Only trusted place names enter journal markup, even for hand-edited saves.
  const { completed, underway } = journeyState(state.travel)
  // Keep the proposed handover through an interrupted journey. The
  // weapon remains available until the smith confirms at the destination.
  if (underway?.stallVisit && underway.stallVisit.town===underway.target) stallVisit = underway.stallVisit
  for (const name of completed) record(name, routeTo(name))
  let selected = current
  const usingPad = () => document.body.classList.contains('usingPad')
  const market = destinations.find(stop => stop.patron === 'nell')
  const contact = n => n === market.kingdom ? market.contact : n === wharf && state.supplier ? ironMerchant.name : ''
  let pendingVisit = !underway && !!contact(current) && state.travel?.pendingVisit === current
  $('current').textContent = current
  $('restLabel').textContent = current === rebelSeat ? 'Bastards Reach' : 'Current location'
  traveler.setAttribute('aria-label', 'Your horse and wagon in ' + current)
  function persist() {
    state.travel = { destinations: completed }
    if (pendingVisit) state.travel.pendingVisit = current
    if (journey)
      state.travel.underway = {
        target: journey.dest,
        ...(stallVisit && {stallVisit}),
        progress: journey.elapsed / journey.duration,
        paused: journey.paused && !pausedByDialog,
      }
    save()
  }
  let stopHover = false,
    ignoreClickUntil = 0
  const position = (el, x, y) => {
    el.style.left = (x / W) * 100 + '%'
    el.style.top = (y / H) * 100 + '%'
  }
  const spriteStyle = (n) =>
    '--pos:' + ((towns[n][4] % 4) / 3) * 100 + '% ' + Math.floor(towns[n][4] / 4) * 50 + '%'
  const chooseBanner = (n, active) => {
    const town = nodes[n]
    town.classList.toggle('here', active)
    town.setAttribute(
      'aria-label',
      !active ? (hasTrade(state,n) ? 'Travel to ' : 'Trading rights for ') + n : contact(n)
        ? n + ', current location. Visit ' + contact(n)
        : n + ', current location. Open travel journal',
    )
  }
  for (const n of names) {
    const [x, y, w, h] = towns[n]
    const town = (nodes[n] = document.createElement('button'))
    town.className = 'town'
    town.dataset.seat = n
    town.style.cssText = '--tw:' + w + 'em;--th:' + h + 'em;' + spriteStyle(n)
    position(town, x, y)
    town.innerHTML =
      '<span class="town-inner"><span class="sprite"></span></span>'
    if (n === rebelSeat) {
      town.classList.add('rebel')
      town.title = 'Bastards Haven · Seat of Bastards Reach'
      town.querySelector('.town-inner').insertAdjacentHTML(
        'beforeend',
        `<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`,
      )
    }
    chooseBanner(n, n === current)
    $('towns').append(town)
    town.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !usingPad() && !pointers.size && !stopHover) peek(n)
    })
    town.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && !usingPad() && !pointers.size && !stopHover && hover !== n) peek(n)
    })
    town.addEventListener('pointerleave', () => {
      if (!usingPad() && hover === n) peek(null)
    })
    town.addEventListener('focus', () => {
      if ((town.matches(':focus-visible') || usingPad()) && !journey) {
        selected = n
        lookAt(n)
        peek(n)
      }
    })
    town.addEventListener('blur', () => {
      if (hover === n) peek(null)
    })
    town.addEventListener('click', (e) => {
      if (journey || performance.now() < ignoreClickUntil || e.detail > 1) return
      if (n === current && contact(n)) meetContact()
      else if (n === current) openJournal(false)
      else travel(n)
    })
  }
  let flags = banners(state.shop)
  function realmNote(n) {
    if (n === rebelSeat) {
      const s = state.shop, war = embargo(s)
      const label = 'Bastards Reach · Independent'
      if (!war || !s.blackfen) return label
      const day = s.day + Math.floor((s.shift.minute + journeyMinutes(routeTo(n).miles)) / 1440)
      if (day >= war.day + seasonDays) return label + ' · Embargo ends before arrival'
      if (s.blackfen.collectedWeek === Math.floor((day-1)/7)) return label + ' · Billet already collected'
      return label + ' · Blackfen billet ' + havenIron.price + ' silver'
    }
    if (!state.shop.independent) return ''
    const crown = flags[n], war = embargo(state.shop), pact = alliance(state.shop)
    const notes = []
    if (crown !== n || names.some(t => t !== n && flags[t] === crown)) notes.push('Flag of ' + crown)
    if (war && (crown === war.crown || crown === war.rival))
      notes.push('War with ' + realmName(crown === war.crown ? war.rival : war.crown))
    if (pact && (crown === pact.crown || crown === pact.ally))
      notes.push('Allied with ' + (crown === pact.crown ? pact.ally : pact.crown))
    return notes.join(' · ')
  }
  function refreshFlags() {
    flags = banners(state.shop)
    for (const n of names) {
      const town = nodes[n], crown = flags[n]
      if (state.shop.independent && n !== rebelSeat && town.dataset.crown !== crown) {
        town.querySelector('.royal-flag')?.remove()
        town.querySelector('.town-inner').insertAdjacentHTML('beforeend', banner(crown))
        const land = root.querySelector('[data-realm="' + n + '"]')
        land.setAttribute('fill', provinces[crown][0])
        land.style.setProperty('--ink', provinces[crown][0])
      }
      town.dataset.crown = crown
      const note = realmNote(n)
      town.setAttribute('aria-description', [note, n === wharf ? town.title : contact(n)].filter(Boolean).join(' · '))
    }
  }
  function drawRoad(group, d) {
    let line
    for (const cls of ['dirt', 'track']) {
      line = document.createElementNS(NS, 'path')
      line.setAttribute('d', d)
      line.setAttribute('class', cls)
      group.append(line)
    }
    return line
  }

  const strokes = roads.map(([a, b, , curve]) => {
    const [x, y] = towns[a]
    const d = 'M' + x + ' ' + y + curve
    const line = drawRoad($('roads'), d)
    return { a, b, d, line, length: line.getTotalLength() }
  })
  function highlight(route) {
    $('highlight').replaceChildren()
    for (const leg of route?.legs || []) drawRoad($('highlight'), strokes[leg.index].d)
  }
  const travelHint = () => current === 'Acworth' && nellOrder(state)
    ? 'Visit Nell in Wulfhamstead' : 'Select a town to travel'
  function peek(n) {
    if (journey) return
    if (hover) {
      nodes[hover].classList.remove('over')
      realmNames[hover].classList.remove('lit')
    }
    hover = n === current ? null : n
    if (hover) {
      nodes[hover].classList.add('over')
      realmNames[hover].classList.add('lit')
    }
    const route = hover ? routeTo(hover) : null
    highlight(route)
    const preview = $('routePreview')
    preview.hidden = !route
    preview.textContent = route ? '→ ' + route.legs.map(leg => leg.to).join(' → ') : ''
    const note = hover && realmNote(hover)
    if (hover && !hasTrade(state,hover)) preview.textContent='Seal required · Select for trading rights'
    else if (note) preview.textContent += ' · ' + note
    $('instruction').textContent = route
      ? route.miles + ' mi · Arrive ' + arrival(route.miles)
      : travelHint()
    quietBar()
  }
  // The bar stays out of the way until it has something to say.
  function quietBar() {
    $('atRest').classList.toggle('quiet', !usingPad() && !hover && $('instruction').textContent === 'Select a town to travel')
  }

  // Camera. The frame adapts to the aspect ratio before applying user zoom.
  // A single transform moves the land, town controls, and road network together.
  let width,
    height,
    baseW,
    baseH,
    topInset = 0,
    u,
    zoom = 1,
    tx = 0,
    ty = 0,
    camFrame,
    token = { x: 0, y: 0 },
    follow = true
  const pointers = new Map()
  let beforeDrag, pinching, moved
  const wide = () => width >= height * 1.17
  function camera(x, y, z) {
    zoom = clamp(z, 1, 3.5)
    tx = clamp(x, width - baseW * zoom, 0)
    ty = clamp(y, height - (baseH + topInset) * zoom, 0)
    world.style.transform =
      'translate3d(' + tx + 'px,' + (ty + topInset * zoom) + 'px,0) scale(' + zoom + ')'
    $('out').disabled = zoom <= 1.001
    $('in').disabled = zoom >= 3.499
  }
  function stopFlight() {
    cancelAnimationFrame(camFrame)
    viewport.removeAttribute('aria-busy')
  }
  function fly(x, y, z, time = 300) {
    stopFlight()
    const start = performance.now(),
      x0 = tx,
      y0 = ty,
      z0 = zoom
    x = clamp(x, width - baseW * z, 0)
    y = clamp(y, height - (baseH + topInset) * z, 0)
    if (!time || reducedMotion.matches || (x === x0 && y === y0 && z === z0))
      return camera(x, y, z)

    // The frame timestamp can predate input or a slow atlas paint. Sample
    // elapsed time when we actually move the map, and signal the final paint.
    viewport.setAttribute('aria-busy', 'true')
    function step() {
      const progress = (performance.now() - start) / time
      if (progress >= 1 || reducedMotion.matches) {
        camera(x, y, z)
        viewport.removeAttribute('aria-busy')
        return
      }
      const v = ease(progress)
      camera(x0 + (x - x0) * v, y0 + (y - y0) * v, z0 + (z - z0) * v)
      camFrame = requestAnimationFrame(step)
    }
    camFrame = requestAnimationFrame(step)
  }
  function toPoint(x, y, z = zoom, time = 300) {
    fly(width / 2 - ((x * baseW) / W) * z, height / 2 - (topInset + (y * baseH) / H) * z, z, time)
  }
  function lookAt(n, z = zoom, time = 300) {
    const [x, y] = towns[n]
    toPoint(x + (n === 'Eorlstan' || n === 'Bastards Haven' ? 25 : 0), y - 50, z, time)
  }
  function resting(n) {
    const [x, y] = towns[n]
    return { x, y }
  }
  function tokenAt(x, y) {
    token = { x, y }
    position(traveler, x, y)
  }
  function placeAtRest() {
    const p = resting(current)
    tokenAt(p.x, p.y)
  }
  function measure(first = false) {
    const oldFocus = width
      ? [
          ((width / 2 - tx) * W) / (baseW * zoom),
          ((height / 2 - ty - topInset * zoom) * H) / (baseH * zoom),
        ]
      : null
    width = viewport.clientWidth
    height = viewport.clientHeight
    const aspect = width / height
    const phone = aspect < 0.7
    const compact = aspect < 1.2
    topInset = compact ? Math.min(61, Math.max(38, height * 0.063)) : 0
    const fitWidth = phone
      ? Math.min(height * 1.5, width * 2.98)
      : Math.min(height * 1.26, width * 1.53)
    baseW = Math.max(width, fitWidth, Math.min(860, width * 1.81))
    baseH = Math.max(height, baseW / 2.01, 530) - topInset
    world.style.setProperty('--topInset', topInset + 'px')
    u = Math.min((baseH / H) * 1.09, (baseW / W) * 1.13, (baseH / H + baseW / W) / 2)
    world.style.width = baseW + 'px'
    world.style.height = baseH + 'px'
    world.style.fontSize = u + 'px'
    world.style.setProperty('--minLabel', Math.min(17, 31 * u) + 'px')
    positionOffices()
    if (!journey) placeAtRest()
    else if (journey.paused) advance(journey.elapsed / journey.duration)
    if (first && current !== 'Acworth') lookAt(current, 1, 0)
    else if (first || !oldFocus || (zoom === 1 && current === 'Acworth' && !journey)) {
      toPoint(wide() ? W / 2 : phone ? towns[current][0] : 852, 480, 1, 0)
    } else toPoint(...oldFocus, zoom, 0)
  }
  function zoomAround(x, y, newZoom, ms = 220) {
    peek(null)
    const z = clamp(newZoom, 1, 3.5)
    fly(x - ((x - tx) * z) / zoom, y - ((y - ty) * z) / zoom, z, ms)
  }
  function findTraveler() {
    follow = true
    if (journey) toPoint(token.x, token.y - 50)
    else lookAt(current)
  }
  $('in').onclick = () => zoomAround(width / 2, height / 2, zoom * 1.33)
  $('out').onclick = () => zoomAround(width / 2, height / 2, zoom / 1.33)
  $('center').onclick = findTraveler
  // Directions stay on the painting. Bumpers explicitly select controls,
  // keeping the current market accessible even after a cancelled basket.
  const tools = ['atRest', 'townMarket', 'townContact', 'townConsign', 'townExchange', 'center', 'audio', 'openGifts'].map($)
  let entering = true
  padHandlers.set(root, input => {
    if (!input) {
      entering = true
      return
    }
    const { press, directionStart, rx, ry, lt, rt, dt } = input
    const focus = button => button.focus({ preventScroll: true })
    if (entering || !root.activeElement?.matches('button:enabled')) {
      entering = false
      focus(journey ? $('pauseJourney') : nodes[selected])
    }
    if (press === 'b') return leaveMap()
    if (press === 'x') return $('openGifts').click()
    if (press === 'y') return $('journalOpen').click()
    if (press === 'lb' || press === 'rb') {
      const list = journey ? [$('pauseJourney'), $('skipJourney')] : tools.filter(b => b.checkVisibility())
      return focus(cycle(list, root.activeElement, press === 'lb' ? -1 : 1))
    }
    if (directionStart) {
      if (journey) focus($(directionStart > 0 ? 'skipJourney' : 'pauseJourney'))
      else {
        const next = nextTown(selected, directionStart)
        if (root.activeElement === nodes[next]) lookAt(next)
        else focus(nodes[next])
      }
    } else if (press === 'a') return root.activeElement.click()

    if (!rx && !ry && !lt && !rt) return
    if (journey) follow = false
    stopFlight()
    if (lt || rt) {
      const z = clamp(zoom * Math.exp((rt - lt) * dt), 1, 3.5)
      if (!journey && root.activeElement === nodes[selected]) lookAt(selected, z, 0)
      else zoomAround(width / 2, height / 2, z, 0)
    }
    if (rx || ry) camera(tx - rx * 560 * dt, ty - ry * 560 * dt, zoom)
  })
  viewport.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.deltaY) {
        e.preventDefault()
        const delta = e.deltaY * (e.deltaMode ? 18 : 1)
        zoomAround(e.clientX, e.clientY, zoom * Math.exp(-delta * 0.002), 0)
        if (journey) follow = false
      }
    },
    { passive: false },
  )
  viewport.addEventListener('dblclick', (e) => {
    if (!e.target.closest('button')) zoomAround(e.clientX, e.clientY, zoom > 1.5 ? 1 : 2)
  })
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
  function pinchData() {
    const [a, b] = pointers.values()
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, distance(a, b)) }
  }
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    stopFlight()
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.size === 1) {
      moved = false
      beforeDrag = { x: e.clientX, y: e.clientY, tx, ty }
    } else if (pointers.size === 2) {
      pinching = { ...pinchData(), tx, ty, zoom }
      moved = true
    }
  })
  listen('pointermove', (e) => {
    if (e.pointerType === 'mouse') stopHover = false
    if (!pointers.has(e.pointerId)) return
    const p = { x: e.clientX, y: e.clientY }
    pointers.set(e.pointerId, p)
    if (!moved && distance(p, beforeDrag) < 5) return
    moved = true
    follow = false
    peek(null)
    viewport.classList.add('dragging')
    if (pointers.size >= 2) {
      const { d, x, y } = pinchData(),
        s = pinching,
        z = clamp((s.zoom * d) / s.d, 1, 3.5)
      camera(x - ((s.x - s.tx) * z) / s.zoom, y - ((s.y - s.ty) * z) / s.zoom, z)
    } else camera(beforeDrag.tx + p.x - beforeDrag.x, beforeDrag.ty + p.y - beforeDrag.y, zoom)
  })
  function release(e) {
    if (!pointers.delete(e.pointerId)) return
    if (pointers.size === 1) beforeDrag = { ...[...pointers.values()][0], tx, ty }
    if (pointers.size === 0) viewport.classList.remove('dragging')
    if (moved) ignoreClickUntil = performance.now() + 120
  }
  listen('pointerup', release)
  listen('pointercancel', release)
  listen('resize', () => measure())
  root.addEventListener('keydown', (e) => {
    if (root.querySelector('dialog[open]') || e.ctrlKey || e.altKey || e.metaKey) return
    const shifts = {
      ArrowLeft: [95, 0],
      ArrowUp: [0, 95],
      ArrowRight: [-95, 0],
      ArrowDown: [0, -95],
    }
    if (e.key in shifts) {
      e.preventDefault()
      follow = false
      const [x, y] = shifts[e.key]
      fly(tx + x, ty + y, zoom, 110)
    }
    if (e.key === '+' || e.key === '=') $('in').click()
    if (e.key === '-') $('out').click()
    if (e.key === '0' || e.key === 'Home') {
      e.preventDefault()
      lookAt(current, 1)
    }

    if (e.key === ' ' && journey && !e.target.closest('button')) {
      e.preventDefault()
      togglePause()
    }
  })

  // Scale each leg by game miles. getPointAtLength keeps the token on the exact
  // same Bezier curve as the painted road, in either direction.
  let arrivalTimer
  function travel(dest, resume) {
    if (journey || dest === current) return
    if (!resume && !hasTrade(state,dest)) {
      if (journal.open) journal.close()
      exchange(nodes[dest],dest)
      return
    }
    const route = routeTo(dest)
    clearTimeout(arrivalTimer)
    peek(null)
    highlight(route)
    ;[...$('highlight').querySelectorAll('.track')].forEach((path, i) => {
      if (route.legs[i].reverse) path.style.animationDirection = 'reverse'
    })
    $('highlight').classList.add('tracing')
    const duration = reducedMotion.matches ? 950 : Math.min(14500, 2200 + route.miles * 36)
    const progress = Number.isFinite(resume?.progress) ? clamp(resume.progress, 0, 1) : 0
    journey = { ...route, dest, duration, elapsed: progress * duration, paused: false, last: 0 }
    follow = true
    stopHover = true
    chooseBanner(current, false)
    for (const node of Object.values(nodes)) node.disabled = true
    world.classList.add('moving')
    $('tradeOptions').hidden = true
    $('atRest').hidden = true
    $('onRoad').hidden = false
    $('leaveMap').setAttribute('aria-label', 'Pause journey')
    $('target').textContent = dest
    $('via').textContent = 'Traveling to'
    $('announce').textContent =
      'Traveling from ' + current + ' to ' + dest + ', ' + route.miles + ' miles. Arrive ' + arrival(route.miles) + '.'
    traveler.setAttribute('aria-label', 'Traveling to ' + dest)
    label($('pauseJourney'), 'Pause', 'pause')
    const [x, y] = towns[current]
    if (
      (x / W) * baseW * zoom + tx < 40 ||
      (x / W) * baseW * zoom + tx > width - 40 ||
      (topInset + (y / H) * baseH) * zoom + ty < 60 ||
      (topInset + (y / H) * baseH) * zoom + ty > height - 65
    )
      lookAt(current, 1, 0)
    viewport.focus({ preventScroll: true })
    if (!resume) music.playDeparture()
    advance(progress)
    if (resume?.paused) togglePause(false)
    else journey.frame = requestAnimationFrame(tick)
    if (!resume) persist()
  }
  function tick(now) {
    if (!journey || journey.paused) return
    if (journey.last) journey.elapsed += Math.min(80, now - journey.last)
    journey.last = now
    const r = Math.min(1, journey.elapsed / journey.duration)
    advance(r)
    if (r >= 1) arrive()
    else journey.frame = requestAnimationFrame(tick)
  }
  function advance(r) {
    const j = journey
    const edge = clamp(460 / j.duration, 0.035, 0.12)
    const progress = clamp((r - edge) / (1 - 2 * edge), 0, 1)
    const miles = progress * j.miles
    // The wagon rolls out of one town gate and into the next.
    const shown = clamp(Math.min(progress, 1 - progress) / 0.14, 0, 1)
    traveler.style.opacity = shown
    traveler.style.scale = 0.35 + 0.65 * shown
    let remaining = miles,
      leg
    for (leg of j.legs) {
      if (remaining <= leg.miles || leg.to === j.dest) break
      remaining -= leg.miles
    }
    const portion = clamp(remaining / leg.miles, 0, 1)
    const stroke = strokes[leg.index]
    traveler.classList.toggle(
      'west',
      towns[leg.to][0] < towns[leg.reverse ? stroke.b : stroke.a][0],
    )
    let { x, y } = stroke.line.getPointAtLength(
      (leg.reverse ? 1 - portion : portion) * stroke.length,
    )
    if (r < edge || r > 1 - edge) {
      const rest = resting(r < edge ? current : j.dest)
      const mix = ease(clamp(Math.min(r, 1 - r) / edge, 0, 1))
      x = rest.x + (x - rest.x) * mix
      y = rest.y + (y - rest.y) * mix
    }
    if (!reducedMotion.matches) tokenAt(x, y)
    if (follow && !reducedMotion.matches) {
      const px = ((x * baseW) / W) * zoom + tx,
        py = (topInset + (y * baseH) / H) * zoom + ty
      const margin = Math.min(140 * zoom, width * 0.32)
      const pad = Math.min(118 * u * zoom + 40, height * 0.36)
      const padBottom = Math.min(170, height * 0.32)
      const offX = px - clamp(px, margin, width - margin),
        offY = py - clamp(py, pad, height - padBottom)
      if (offX || offY) {
        stopFlight()
        camera(tx - offX, ty - offY, zoom)
      }
    }
    $('progress').firstElementChild.style.transform = 'scaleX(' + progress + ')'
    $('progress').setAttribute('aria-valuenow', Math.round(progress * 100))
    const remainingMiles = Math.max(0, Math.ceil(j.miles - miles))
    const message = remainingMiles + ' mi · Arrive ' + arrival(j.miles)
    if ($('miles').textContent !== message) $('miles').textContent = message
  }
  function togglePause(saveChange = true) {
    if (!journey) return
    journey.paused = !journey.paused
    traveler.firstElementChild.style.animationPlayState = journey.paused ? 'paused' : 'running'
    const paused = journey.paused
    label($('pauseJourney'), paused ? 'Resume' : 'Pause', paused ? 'play' : 'pause')
    $('via').textContent = paused ? 'Paused en route to' : 'Traveling to'
    $('highlight').classList.toggle('tracing', !paused)
    if (paused) cancelAnimationFrame(journey.frame)
    else {
      journey.last = 0
      journey.frame = requestAnimationFrame(tick)
    }
    if (saveChange) persist()
  }
  function markSupplier() {
    const town = nodes[wharf]
    if (!state.supplier || town.querySelector('.supplier')) return
    const pin = document.createElement('span')
    pin.className = 'supplier'
    pin.textContent = ironMerchant.name
    town.title = ironMerchant.name + ' · Iron merchant'
    town.setAttribute('aria-description', [realmNote(wharf), town.title].filter(Boolean).join(' · '))
    town.querySelector('.town-inner').append(pin)
  }
  markSupplier()
  // Render options on every arrival and restored visit, independently of
  // the one-time greeting. Opening a stall never starts another journey.
  function tradeOptions() {
    refreshFlags()
    const local = current === 'Acworth'
    if (!hover) $('instruction').textContent = travelHint()
    const collected = !local && state.marketVisit === completed.length
    const seller = contact(current)
    if (!journey) $('leaveMap').setAttribute('aria-label', local ? 'Back to workshop journal' : 'Return to Acworth or stay here')
    $('tradeOptions').hidden = !!journey
    for (const n of names) chooseBanner(n,n===current)
    $('townConsign').hidden = !state.customers
    $('townMarket').hidden = collected
    const lesson = current === market.kingdom && nellOrder(state)
    $('townMarket').textContent = local ? 'Trade at River Gate' : lesson ? 'Nell · Buy supplies' : 'Trade · Buy supplies'
    $('collected').textContent = state.shop.apprentice?.nellVisit === completed.length
      ? 'Supplies collected · Choose Acworth to travel home.'
      : 'Supplies collected · One basket per visit'
    $('townContact').hidden = !seller
    $('townContact').textContent = 'Visit ' + seller
    $('collected').hidden = !collected
    quietBar()
  }
  // A bumper can open the local stall while previewing another destination.
  const returnPin = () => nodes[usingPad() ? selected : current]
  $('townMarket').onclick = () => {
    if (journey) return
    if (current === 'Acworth') localTrade()
    else buySupplies(returnPin())
  }
  $('townExchange').onclick = () => { if (!journey) exchange(returnPin()) }
  $('townConsign').onclick = () => { if (!journey) openStalls(returnPin()) }
  $('townContact').onclick = () => { if (!journey && contact(current)) meetContact() }
  host.addEventListener('marketclose', () => { markSupplier(); tradeOptions() }, { signal:lifetime.signal })
  function meetContact() {
    function leave(changed = false) {
      if (!pendingVisit && !changed) return
      pendingVisit = false
      if (changed) {
        markSupplier()
        const message = current === wharf ? 'Bought two wrought iron' :
          state.supplier?.by === 'nell' && state.supplier.minute === state.woolfordTrade.last
            ? 'Charcoal bought · ' + ironMerchant.name + ' in ' + wharf : 'Bought two charcoal'
        $('announce').textContent = message
        $('instruction').textContent = message
        quietBar()
      }
      persist()
    }
    if (current === wharf) visitWulfric(returnPin(), leave)
    else visitNell(market, returnPin(), leave, () => showPost(market))
  }
  function arrive() {
    if (!journey) return
    cancelAnimationFrame(journey.frame)
    // Charge only a new arrival. History reconstruction also calls record().
    advanceMinutes(state, journeyMinutes(journey.miles))
    record(journey.dest, journey)
    selected = current
    completed.push(current)
    journey = null
    const visiting = stallVisit?.town === current
    pendingVisit = !visiting && !!contact(current)
    persist()
    $('highlight').classList.remove('tracing')
    highlight(null)
    chooseBanner(current, true)
    world.classList.remove('moving')
    traveler.firstElementChild.style.animationPlayState = 'running'
    placeAtRest()
    for (const node of Object.values(nodes)) node.disabled = false
    $('atRest').hidden = false
    $('onRoad').hidden = true
    $('current').textContent = current
    $('restLabel').textContent = 'Arrived in'
    $('announce').textContent = 'You have arrived in ' + current
    traveler.setAttribute('aria-label', 'Your horse and wagon in ' + current)
    arrivalTimer = setTimeout(
      () =>
        ($('restLabel').textContent =
          current === rebelSeat ? 'Bastards Reach' : 'Current location'),
      3000,
    )
    if (!wide() || zoom > 1 || baseH + topInset > height) lookAt(current, zoom, 380)
    tradeOptions()
    if (visiting) {
      openStalls(nodes[current],stallVisit)
      stallVisit = undefined
    } else if (pendingVisit) meetContact()
    else if (current !== 'Acworth') buySupplies(nodes[current])
    music.playArrival()
    // Home is the workshop: the map has nothing more to do there.
    if (current === 'Acworth') dialog.close()
  }
  $('pauseJourney').onclick = () => togglePause()
  $('skipJourney').onclick = arrive

  function renderJournal(log) {
    $('townIndex').setAttribute('aria-pressed', String(!log))
    $('logIndex').setAttribute('aria-pressed', String(log))
    $('summary').textContent =
      (state.shop.independent ? seasonName(state.shop.day) + ' · Day ' + state.shop.day + ' · ' : '') +
      visited.size +
      ' of ' +
      names.length +
      ' kingdoms visited   ·   ' +
      trips.reduce((m, t) => m + t.miles, 0) +
      ' miles traveled'
    const page = $('journalPage')
    page.replaceChildren()
    if (log) {
      if (!trips.length) {
        page.innerHTML =
          '<div class="empty">Your journey begins in ' +
          current +
          '.<br>Choose a town to take to the road.</div>'
      }
      for (const t of trips.slice().reverse()) {
        const row = document.createElement('div')
        row.className = 'journal-row log'
        row.innerHTML =
          icon('pin') +
          '<span class="name">' +
          [t.from, ...t.stops].join(' → ') +
          '</span><small>' +
          t.miles +
          ' mi</small>'
        page.append(row)
      }
    } else {
      const choices = names
        .map((n) => ({ name: n, miles: routeTo(n).miles }))
        .sort((a, b) => a.miles - b.miles)
      for (const { name, miles } of choices) {
        const row = document.createElement('button')
        row.className = 'journal-row'
        row.style.borderLeft = '4px solid ' + provinces[flags[name]][0]
        const note = realmNote(name)
        const sealed = !hasTrade(state,name)
        if (note) row.setAttribute('aria-description', note)
        row.innerHTML =
          '<span class="sprite" style="' +
          spriteStyle(name) +
          '"></span><span class="name">' +
          name +
          (note ? '<small class="realm-note' + (name === rebelSeat ? ' rebel-note' : '') + '">' + note + '</small>' : '') +
          (name === wharf && state.supplier ? '<small>' + ironMerchant.name + ' · Iron merchant</small>' : '') +
          '</span><small>' +
          (sealed ? 'Seal required' : miles ? miles + ' mi · ' + arrival(miles) : 'You are here') +
          '</small>' +
          icon(miles ? 'next' : 'pin')
        if (journey) row.disabled = true
        row.setAttribute(
          'aria-label',
          sealed ? 'Trading rights for ' + name : miles ? 'Travel to ' + name + ', ' + miles + ' miles, arrive ' + arrival(miles) :
            contact(name) ? 'Visit ' + contact(name) : 'Find ' + name,
        )
        row.onclick = () => {
          journal.close()
          if (miles) travel(name)
          else if (contact(name)) meetContact()
          else findTraveler()
        }
        page.append(row)
      }
    }
    page.scrollTop = 0
  }
  let pausedByDialog = false
  function pauseForPanel() {
    peek(null)
    pausedByDialog = journey && !journey.paused
    if (pausedByDialog) togglePause(false)
  }
  function openJournal(log) {
    pauseForPanel()
    renderJournal(log)
    journal.showModal()
  }
  function resumePanel() {
    if (pausedByDialog && journey?.paused) togglePause(false)
    pausedByDialog = false
  }
  journal.addEventListener('close', resumePanel)
  journal.addEventListener('click', (e) => {
    // Keyboard clicks on tab buttons have (0, 0) coordinates.
    if (e.target !== journal) return
    const b = journal.getBoundingClientRect()
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      journal.close()
  })
  $('journalClose').onclick = () => journal.close()
  $('journalOpen').onclick = () => openJournal(true)
  $('atRest').onclick = () => openJournal(false)
  $('townIndex').onclick = () => renderJournal(false)
  $('logIndex').onclick = () => renderJournal(true)

  // The original courier addresses remain valid inside their host kingdoms.
  const offices = destinations.map((stop) => {
    const button = document.createElement('button')
    button.className = 'post-office'
    button.dataset.stop = stop.id
    button.innerHTML = icon('mail')
    button.onclick = () => {
      if (performance.now() >= ignoreClickUntil) showPost(stop)
    }
    button.onfocus = () => {
      if (button.matches(':focus-visible') || document.body.classList.contains('usingPad')) lookAt(stop.kingdom)
    }
    $('towns').append(button)
    return { stop, button }
  })
  function positionOffices() {
    for (const { stop, button } of offices) {
      const [x, y, w, h] = towns[stop.kingdom]
      position(button, x + (w * 0.39 * u * W) / baseW, y - (h * 0.56 * u * H) / baseH)
    }
  }
  function updatePost() {
    for (const { stop, button } of offices) {
      button.title = [stop.name, namedContact(state, stop), 'Gifts and letters'].filter(Boolean).join(' · ')
      button.setAttribute('aria-label', button.title)
      const pending = letters(state).some((g) => g.regionId === stop.id && g.status !== 'answered')
      button.classList.toggle('pending', pending)
    }
  }
  function showPost(stop) {
    pauseForPanel()
    openPost(stop)
  }
  post.addEventListener('close', () => {
    updatePost()
    resumePanel()
  })
  $('openGifts').onclick = () =>
    showPost(destinations.find((stop) => stop.kingdom === current) ?? destinations[0])
  const returnTrip = $('returnTrip')
  function leaveMap() {
    if (journey) {
      if (!journey.paused) togglePause()
      $('pauseJourney').focus({ preventScroll: true })
      return
    }
    if (current === 'Acworth') return dialog.close()
    const { miles } = routeTo('Acworth')
    $('returnHeading').textContent = 'Leave ' + current + '?'
    $('returnTime').textContent = miles + ' mi · Arrive in Acworth at ' + arrival(miles)
    returnTrip.showModal()
  }
  // Escape, the close button and B all exit just the top layer.
  listen('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented || !dialog.open) return
    if (root.querySelector('dialog[open]') || document.querySelector('dialog[open]:not(.county)')) return
    event.preventDefault()
    leaveMap()
  })
  $('leaveMap').onclick = leaveMap
  $('stayHere').onclick = () => returnTrip.close()
  $('travelHome').onclick = () => {
    if (!returnTrip.open) return
    returnTrip.close()
    travel('Acworth')
  }
  updatePost()
  measure(true)
  viewport.focus({ preventScroll: true })
  tradeOptions()
  if (pendingVisit) meetContact()
  else if (underway) travel(underway.target, underway)
  else if (stallVisit) travel(stallVisit.town)
  listen('pagehide', () => {
    if (journey) persist()
  })
  return () => {
    lifetime.abort()
    clearTimeout(arrivalTimer)
    stopFlight()
    music.close()
    if (journey) {
      cancelAnimationFrame(journey.frame)
      persist()
    }
  }
}
