import type { Career } from './career'
import { playMusic, stopMusic } from './soundtrack'
import { requestStartFullscreen } from './start-menu'
import { storage, slotsKey } from './storage'
import { downloadStatus, maxSaveBytes, onDownload, parseSave } from './save-file'
import { readSlot, summary, type BookCard, type ShelfEntry } from './save-library'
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
        <span>Choose your own work and take free lessons whenever you like.</span></button>
      <button id="guided">${emblem('poster')}Learn with the master
        <span>Follow the apprenticeship from ten nails for the mill to your first blade.</span></button>
      <p>Both paths lead to your own forge. News of your work travels with the people who use it.</p>`
    for (const route of ['independent','guided'] as const)
      document.getElementById(route)!.onclick = () => begin(newCareer(route))
    if (!dialog.open) dialog.showModal()
    document.getElementById('independent')!.focus()
  }

  function choose(career?: Career, preview?: string) {
    const proceed = () => career ? begin(career) : chooseRoute()
    if (!preview && (!current || career === current)) return proceed()
    article.className = 'titlePage'
    article.innerHTML = `<h2>${preview ? 'Import saved game' : career ? 'Load game' : 'New game'}</h2>
      ${preview ? '<p class="savePreview"></p>' : ''}
      <p>${current ? 'This will replace your current autosave.' : 'This will become your autosave.'} Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${career ? 'Load Game' : 'New Game'}</button></div>`
    if (preview) article.querySelector('.savePreview')!.textContent = preview
    document.getElementById('cancelStart')!.onclick = preview ? loadMenu : () => dialog.close()
    document.getElementById('confirmStart')!.onclick = proceed
    if (!dialog.open) dialog.showModal()
    document.getElementById('cancelStart')!.focus()
  }

  function loadMenu() {
    article.className = 'titlePage'
    article.innerHTML = `<h2>Load game</h2>
      <div class="saveList"></div>
      <button id="importSave">Import JSON…</button>
      <input type="file" hidden accept=".json,application/json">
      <p role="alert"></p>`
    const list = article.querySelector('.saveList')!
    function entry(name:string, data?:Career, date?:number, card?:BookCard) {
      const row = document.createElement('div')
      row.className = 'saveRow'
      const button = document.createElement('button')
      button.id = 'loadSave' + list.childElementCount
      button.textContent = name
      const detail = document.createElement('span')
      detail.textContent = card ? card.summary+'\n'+new Date(card.date).toLocaleString() : summary(data!,date)
      button.append(detail)
      button.onclick = async () => {
        if (!card) return choose(data)
        button.disabled=true
        try {
          const slot=await readSlot(card)
          if (dialog.open && button.isConnected) choose(slot.data)
        } catch {
          error.textContent='Could not read this save in browser storage. Try a different save or a downloaded copy.'
        } finally {button.disabled=false}
      }
      const download = document.createElement('button')
      download.textContent = 'Download JSON'
      download.setAttribute('aria-describedby',button.id)
      download.onclick = onDownload(() => card?readSlot(card):{name, data:data!, date:date ?? Date.now()})
      row.append(button,download)
      row.insertAdjacentHTML('beforeend',downloadStatus)
      list.append(row)
    }
    if (current) entry('Autosave', current)
    try {
      const slots:ShelfEntry[] = JSON.parse(storage.getItem(slotsKey) || '[]')
      for (const slot of slots) {
        if (!slot) continue
        if ('volume' in slot) entry(slot.name,undefined,slot.date,slot)
        else if (slot.data?.shop) entry(slot.name,slot.data,slot.date)
      }
      if (!list.childElementCount) list.innerHTML = '<p>No saved games yet.</p>'
    } catch {
      list.insertAdjacentHTML('beforeend','<p>Save library unavailable.</p>')
    }
    const picker = article.querySelector('input')!
    const error = article.querySelector('[role=alert]')!
    const openFile = article.querySelector<HTMLButtonElement>('#importSave')!
    openFile.onclick = () => picker.click()
    picker.onchange = async () => {
      const file = picker.files?.[0]
      if (!file) return
      picker.value = ''
      if (file.size > maxSaveBytes) {
        error.textContent = 'This file is too large. Choose a save up to 10 MB.'
        return
      }
      openFile.disabled = true
      try {
        const {name, data, date} = parseSave(await file.text())
        if (dialog.open && picker.isConnected) choose(data, name + '\n' + summary(data,date))
      } catch {
        error.textContent = 'Could not open this file. Choose a By The Sword JSON save.'
      } finally {
        openFile.disabled = false
      }
    }
    if (!dialog.open) dialog.showModal()
    article.querySelector('button')!.focus()
  }

  start.onclick = () => choose()
  document.getElementById('titleLoad')!.onclick = loadMenu
  document.getElementById('titleSettings')!.onclick = () => document.getElementById('help')!.click()
}
