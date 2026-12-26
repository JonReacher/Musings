import { calendarMinute } from './transactions'
import { delay } from './venture'
import { benchJobs } from './specialists'
import { assistants, dailyWage, employed, fire, hire, hireCost, onNotice, payArrears, teamWages, wage, worker, type Assistant } from './assistants'
import { staffAtHome, staffNotice } from './guild-staff'
import { staffCareer } from './guild-staff-book'
import { availability, finishTime, jobs } from './shift'
import { confirmAction } from './pad-dialog'
import { lotLabel, stable, tripActivity } from './trade-trips'
import { planTrip } from './trip-dialog'
import './assistant-roster.css'

export function assistantRoster(state, changed: () => boolean, assign: (person: Assistant) => void) {
  const s = state.shop
  const dialog = document.createElement('dialog')
  dialog.id = 'assistantRoster'
  dialog.setAttribute('aria-labelledby', 'rosterTitle')
  dialog.innerHTML = `
    <div class="rosterHead">
      <div><h2 id="rosterTitle">Assistants</h2><span>Starting pay · ${wage} silver at midnight</span></div>
      <span class="transport"></span>
      <span class="purse"></span>
      <button aria-label="Close assistants">×</button>
    </div>
    <ul aria-label="Workshop assistants"></ul>
    <div class="rosterFoot"><span role="status"></span><span class="payroll"></span></div>`
  document.body.append(dialog)
  const close = dialog.querySelector('button')!
  close.onclick = () => dialog.close()
  dialog.onclose = () => dialog.remove()
  const list = dialog.querySelector('ul')!

  function update(person: Assistant, message: string) {
    const saved = changed()
    render(saved ? message : message + ' · Session only, storage unavailable')
    const next = list.querySelector<HTMLButtonElement>('[data-assistant="' + person.id + '"] .workerActions button:enabled') ?? close
    next.focus({preventScroll:true})
  }

  function row(person: Assistant) {
    const {id, name, role} = person
    const w = worker(s, person)
    const articles=s.guildStaff?.[id]
    const leaving=onNotice(s,person)
    const current = w.queue[0]
    const entry = document.createElement('li')
    entry.dataset.assistant = id
    entry.innerHTML = `
      <div class="likeness" aria-hidden="true"><span>${name[0]}</span><img alt=""></div>
      <div class="workerInfo">
        <h3>${name} <span>${role}</span></h3>
        <div class="activity"></div>
        <div class="details"></div>
      </div>
      <div class="workerActions"></div>`
    const image = entry.querySelector('img')!
    image.onerror = () => image.remove()
    image.src = 'textures/portraits/' + id + '.webp'
    const activity = entry.querySelector('.activity')!
    const details = entry.querySelector('.details')!
    if (current) {
      const job = current.trade ? tripActivity(current) : current.name
        ? current.name.replace(/^Refine /, 'Refining ').replace(/^Smelt /, 'Smelting ')
        : jobs[current.id].activity
      const waiting = current.copyId && current.copyId===benchJobs(s)[1]?.q.copyId
      activity.textContent = (waiting ? 'Waiting · ' : '') + job + (current.trade ? ' · Home ' : ' until ') + finishTime(s, Math.ceil(current.left), true) +
        (current.trade?.venture && current.trade.handover ? ' or '+finishTime(s,Math.ceil(current.left)+delay,true) : '')+
        (w.queue.length > 1 ? ' · ' + (w.queue.length - 1) + ' waiting' : '')
    } else activity.textContent = leaving?'Notice given · No new work':availability(w)
    if (current?.trade) details.textContent = (current.trade.wagon ? 'Horse and wagon' : 'Horse') +
      ' · ' + current.trade.lines.map(line => lotLabel(line,line.quantity)).join(', ')+
      (current.trade.delivery?.receipt ? ' · '+current.trade.delivery.receipt.note :
        current.trade.delivery ? ' · Hand over '+finishTime(s,current.trade.handover-calendarMinute(s),true) : '')
    else if (current) details.textContent = 'Finish work before firing · ' + w.energy + ' stamina'
    else details.textContent = 'Smithing ' + Math.floor(w.xp / 10) + ' · ' + w.energy + ' stamina'
    if (!current && !leaving && !w.debt && (!w.hired || w.energy >= jobs[0].energy)) activity.classList.add('available')
    if (w.debt) details.textContent += ' · '+w.debt + ' silver due · Pay before assigning work or firing'
    if (w.hired && !current && s.shift.receipts?.[id])
      details.textContent += ' · Last trip to ' + s.shift.receipts[id]

    function button(label: string, action: string, run: () => void, enabled = true) {
      const b = document.createElement('button')
      b.dataset.action = action
      b.textContent = label
      b.setAttribute('aria-label', label + ' · ' + name)
      b.disabled = !enabled
      b.onclick = () => { if (dialog.open && b.isConnected) run() }
      entry.querySelector('.workerActions')!.append(b)
    }
    if (w.hired && staffAtHome(state)) {
      const b=document.createElement('button')
      b.className='staffTalk'
      b.dataset.action='career'
      const rank=articles?.rank===2?'Master':articles?'Journeyman':'Apprentice'
      const what=leaving?'Notice given':articles?.bid?'Another offer':rank+' · Career'
      b.textContent=what+' →'
      b.setAttribute('aria-label',name+' · '+what)
      if(articles?.bid)b.classList.add('bid')
      b.onclick=()=>{
        if (!dialog.open || !b.isConnected) return
        const sheet=staffCareer(state,person,news=>{
          const saved=changed()
          render(news)
          return saved
        })
        sheet?.addEventListener('close',()=>{
          const row=list.querySelector('[data-assistant="'+id+'"]')
          const next=row?.querySelector<HTMLButtonElement>('.staffTalk,button:enabled')
          ;(next??close).focus()
        })
      }
      entry.querySelector('.workerInfo')!.append(b)
      details.textContent+=' · '+dailyWage(s,person)+' silver/day'
    }
    if (articles?.away) {
      activity.textContent='Working in '+articles.away.town
      activity.classList.remove('available')
      details.textContent='Due back day '+articles.away.until+' · No wage due'
      button('Away until day '+articles.away.until,'hire',()=>{},false)
    } else if (!w.hired) {
      if (articles) details.textContent+=' · '+dailyWage(s,person)+' silver/day'
      if (articles?.last?.result==='return')
        details.textContent+=' · Back from '+articles.last.town+' with 10 extra '+articles.stage+' XP'
      button('Hire · ' + hireCost + ' silver', 'hire', () => {
        if (hire(state, person)) update(person, name + ' hired')
      }, state.silver >= hireCost)
    } else {
      button(leaving || current || w.debt || w.energy < jobs[0].energy ? 'Manage work' : 'Assign work', 'assign', () => {
        dialog.close()
        assign(person)
      })
      if (w.debt) {
        button('Pay ' + w.debt + ' silver', 'pay', () => {
          if (payArrears(state, person)) update(person, name + ' paid in full')
        }, state.silver >= w.debt)
      } else {
        button('Trade trip', 'trade', () => {
          planTrip(state, person, message => update(person, message))
        }, !leaving && !current && w.energy >= jobs[0].energy)
        button('Fire', 'fire', () => {
          confirmAction('Fire ' + name + '? Daily wages will stop. Hiring again costs ' + hireCost + ' silver.', () => {
            if (fire(state, person)) update(person, name + ' dismissed')
          })
        }, !current && !articles?.bid)
      }
    }
    return entry
  }

  function render(message = '') {
    const team = employed(s)
    const yard = stable(s)
    dialog.querySelector('.transport')!.textContent =
      'Free · Horses ' + yard.freeHorses + '/' + yard.horses + ' · Wagons ' + yard.freeWagons + '/' + yard.wagons
    dialog.querySelector('.purse')!.textContent = state.silver + ' silver'
    dialog.querySelector('.payroll')!.textContent = 'Daily wages · ' + teamWages(s) + ' silver'
    const short = team.length < assistants.length && state.silver < hireCost
    dialog.querySelector('[role=status]')!.textContent = message || staffNotice(s) ||
      (short ? (hireCost - state.silver) + ' silver short to hire' :
        yard.horses ? 'All assistants can work and trade' : 'Buy horses and wagons at Trade')
    list.replaceChildren(...assistants.map(row))
  }
  render()
  dialog.showModal()
}
