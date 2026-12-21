import type { Career } from './career'
import { playMusic, stopMusic } from './soundtrack'
import { requestStartFullscreen } from './start-menu'
import { storage, slotsKey } from './storage'
import { level } from './smithy'
import { emblem } from './journal'
import { newCareer } from './new-career'
import './title-screen.css'

function fade(element: HTMLElement, duration: number) {
  return element.animate([{opacity: 1}, {opacity: 0}], {
    duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration,
    easing: 'ease-in-out', fill: 'forwards',
  }).finished
}

export function titleScreen(
  current: Career | undefined,
  prepare: (career?: Career) => Promise<void>,
  enter: () => void,
) {
  const title = document.createElement('div')
  title.id = 'titleScreen'
  title.innerHTML = `<div class="titleScene">
    <img src="textures/title.webp" fetchpriority="high" alt="By The Sword">
    <div id="titleActions" role="group" aria-label="Main menu">
      <button id="newGame">New Game</button>
      <button id="titleLoad">Load Game</button>
      <button id="titleSettings">Settings</button>
    </div>
  </div>`
  const game = document.querySelectorAll<HTMLElement>('body > header, #shop, main, #atelier')
  game.forEach(el => el.inert = true)
  document.body.append(title)
  const actions = document.getElementById('titleActions')!
  const artwork = title.querySelector('img')!
  const dialog = document.querySelector('dialog')!
  const article = dialog.querySelector('article')!
  const start = document.getElementById('newGame')!
  start.focus({preventScroll:true})

  const lifetime = new AbortController()
  const options = {signal:lifetime.signal, capture:true}
  let exitedFullscreen = false
  document.addEventListener('fullscreenchange', () => {
    exitedFullscreen = !document.fullscreenElement
  }, options)
  // Try immediately, and retry during real user gestures on autoplay-restricted browsers.
  playMusic()
  for (const event of ['pointerdown','keydown','click'])
    document.addEventListener(event, playMusic, options)
  window.addEventListener('pagehide', event => {
    if (!event.persisted) stopMusic()
  }, options)

  async function begin(career?: Career) {
    if (title.inert) return
    title.inert = true
    title.setAttribute('aria-busy','true')
    if (dialog.open) dialog.close()
    playMusic()
    // Use the launch gesture before the first await. Respect an exit on the title screen.
    if (!exitedFullscreen) void requestStartFullscreen()
    try {
      // Let the buttons finish fading before synchronous scene construction.
      await fade(actions, 320)
      await Promise.all([prepare(career), artwork.decode().catch(() => {})])
      await fade(title, 550)
    } catch (error) {
      console.error(error)
      title.inert = false
      title.removeAttribute('aria-busy')
      actions.getAnimations().forEach(animation => animation.cancel())
      actions.innerHTML = '<p role="alert">Could not open the workshop. Check WebGL 2 and try again.</p><button>Reload</button>'
      const reload = actions.querySelector('button')!
      reload.onclick = () => location.reload()
      reload.focus()
      return
    }
    lifetime.abort()
    article.replaceChildren()
    title.remove()
    game.forEach(el => el.inert = false)
    enter()
  }

  function chooseRoute() {
    article.className = 'titlePage routes'
    article.innerHTML = `<small>New game</small><h2>River Gate</h2>
      <button id="independent" autofocus>${emblem('forge')}Work independently
        <span>Choose your buyers or make stock for sale. Take free lessons whenever you like.</span></button>
      <button id="guided">${emblem('poster')}Learn with the master
        <span>Follow the apprenticeship from ten nails for the mill to your first blade.</span></button>`
    for (const route of ['independent','guided'] as const)
      document.getElementById(route)!.onclick = () => begin(newCareer(route))
    if (!dialog.open) dialog.showModal()
    document.getElementById('independent')!.focus()
  }

  function choose(career?: Career) {
    const proceed = () => career ? begin(career) : chooseRoute()
    if (!current || career === current) return proceed()
    article.className = 'titlePage'
    article.innerHTML = `<h2>${career ? 'Load game' : 'New game'}</h2>
      <p>This will replace your current autosave. Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${career ? 'Load Game' : 'New Game'}</button></div>`
    document.getElementById('cancelStart')!.onclick = () => dialog.close()
    document.getElementById('confirmStart')!.onclick = proceed
    if (!dialog.open) dialog.showModal()
    document.getElementById('cancelStart')!.focus()
  }

  function loadMenu() {
    article.className = 'titlePage'
    article.innerHTML = '<h2>Load game</h2>'
    function entry(name: string, data: Career, date?: number) {
      const button = document.createElement('button')
      button.textContent = name
      const detail = document.createElement('span')
      if (data.shop) detail.textContent = 'Day ' + data.shop.day + ' · Smithing ' + level(data.shop) + ' · ' + data.silver + ' silver'
      if (data.shop?.independent) detail.textContent += ' · Independent'
      else if (data.shop?.apprentice) detail.textContent += ' · Apprenticeship'
      if (date) detail.textContent += ' · ' + new Date(date).toLocaleString()
      button.append(detail)
      button.onclick = () => choose(data)
      article.append(button)
    }
    if (current) entry('Autosave', current)
    try {
      const slots = JSON.parse(storage.getItem(slotsKey) || '[]')
      for (const slot of slots) if (slot?.data?.shop) entry(slot.name, slot.data, slot.date)
      if (!article.querySelector('button')) article.insertAdjacentHTML('beforeend','<p>No saved games yet.</p>')
    } catch {
      article.insertAdjacentHTML('beforeend','<p>Save library unavailable.</p>')
    }
    dialog.showModal()
    article.querySelector('button')?.focus()
  }

  start.onclick = () => choose()
  document.getElementById('titleLoad')!.onclick = loadMenu
  document.getElementById('titleSettings')!.onclick = () => document.getElementById('help')!.click()
}
