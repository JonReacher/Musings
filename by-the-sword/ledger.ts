import { benchJobs } from './specialists'
import { specialistBook } from './specialist-book'
import { spareStock } from './opening'
import { dailyWage, employed, onNotice, payArrears, teamWages, worker, type Assistant } from './assistants'
import { staffNotice } from './guild-staff'
import { toolBid } from './merchant'
import { tripActivity } from './trade-trips'
import { supplies, supplyOffer, supplyQuantity, collect, pickupMinutes } from './supplies'
import { learning } from './apprenticeship'
import {storage, careerKey, slotsKey, commissionDemo} from './storage'
import {downloadStatus, onDownload} from './save-file'
import {details, readSlot, writeLibrary, ShelfChanged, type ShelfEntry} from './save-library'
import {spread} from './journal'
import {confirmAction, nameSave} from './pad-dialog'
import {saveVersion} from './career'
import { tally, lots } from './craft'
import { level, materials } from './smithy'
import { assignments, assign, availability, cancelAssignment, forecast, restBlock, rest, jobs, init, delegate } from './shift'
const escape = (name: string) =>
  name.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
export function ledger(state, action, commit, open, sleep, showAssistants) {
  const s = state.shop
  let n = 1,
    mode = ''
  let specialists = false
  let selected: Assistant | undefined
  function select(person: Assistant, training=false) {
    specialists = training
    selected = person
    n = 1
    open(7)
  }
  function production(person?: Assistant) {
    if (person && onNotice(s,person)) return '<p>'+person.name+' has given notice. See Assistants to settle the rival offer. Existing work will be finished.</p>'
    const w = person && worker(s, person)
    const x = init(s)
    return (
      (person ? '<hr><small>' + person.name + ' · repeated jobs</small><div class="row">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        .map((k) =>
          action(
            (k === n ? '◆ ' : '') + k,
            () => {
              n = k
              open(7)
            },
            true,
            'qty' + k,
            'link',
          ),
        )
        .join('') +
      '</div>' : '') +
      (person ? '<small>Collect from Trade · weekly stock</small>' + supplies.map(good => {
        const {price, energy, available, allowed} = supplyOffer(state,good,n,person)
        return action(person.name + ' · ' + supplyQuantity(good,n) + ' · ' + price + ' silver' +
          '<div class="by">' + available + ' lots available · ' + energy + ' stamina · ' +
          n * pickupMinutes + ' min + queue</div>', () => {
            if (collect(state,good.id,n,person)) commit(person.name + ' assigned · Paid ' + price + ' silver')
          }, allowed, 'collect-' + good.id)
      }).join('') : '') +
      jobs
        .map((j, i) => {
          if (i === 3) return ''
          if (i === 2 && !person) return ''
          const a = i === 2 ? 0 : 2,
            amount = n * j.ore,
            e = n * j.energy,
            qty = n * (i === 2 && level(s) >= 10 ? 4 : j.count)
          const enough = spareStock(s,a) >= amount
          return (
            '<hr><b>' +
            j.name +
            ' · ' +
            (i === 2 ? s.stock[1] : x.goods[i]) +
            ' in stock</b><div class="by">' +
            tally(lots(s)[i === 2 ? 1 : i + 9]) +
            '</div><p>' +
            amount +
            (a ? ' ore' : ' hardwood') +
            ' of ' +
            s.stock[a] +
            ' · ' +
            e +
            ' stamina' +
            (j.price ? ' · Today’s base · ' + n * toolBid(s,i,1).base + ' silver before grade and demand' : '') +
            '</p>' +
            (person
              ? action(
                  person.name + ' · ' +
                    (i === 2 && w.xp >= 100 ? n * 4 : n * j.count) +
                    ' units · ' +
                    ([45,60,30,30][i] * n) +
                    ' min + queue · wage included',
                  () => {
                    if (delegate(s, i, n, person))
                      commit('Reserved supplies · ' + j.name + ' assigned')
                  },
                  enough && w.energy >= e && !w.debt,
                  'assign' + i,
                )
              : '')
          )
        })
        .join('')
    )
  }
  function staff() {
    const x = init(s)
    const team = employed(s)
    const roster = action('Manage assistants', showAssistants, true, 'manageAssistants')
    if (!team.length) {
      n = 1
      return '<p>Hire help in Assistants to delegate work.</p>' + roster + production()
    }
    const person = selected && team.includes(selected) ? selected : team[0]
    const w = worker(s, person)
    const picker = team.length < 2 ? '' : '<div class="row">' + team.map(p =>
      action((person === p ? '◆ ' : '') + p.name, () => select(p,specialists), true, 'choose-' + p.id, 'link')
    ).join('') + '</div>'
    const toggle = learning(s) ? '' : action(specialists ? '← Production and queues' : 'Specialists and patterns',
      ()=>select(person,!specialists),true,'specialists')
    if (specialists && !learning(s)) return specialistBook(state,person,picker,toggle,action,commit,()=>open(5))
    const waitingId = benchJobs(s)[1]?.q.copyId
    const cancellations = w.queue.map((q,i)=>{
      if (!i && (!waitingId || q.copyId!==waitingId)) return ''
      const refund = q.purchase ? 'Refund '+q.purchase.price+' silver' :
        q.lesson ? 'Keep paid blade' : 'Return supplies'
      return action('Cancel '+(q.name || jobs[q.id].name)+' · '+refund,()=>{
        if (w.queue[i]===q && cancelAssignment(state,i,person)) commit('Unstarted job cancelled')
      },true,'cancelJob'+i)
    })
    return spread(['Staff',
      picker +
      '<img class="staffPortrait" src="textures/portraits/' + person.id + '.webp" alt="">' +
      '<b>' + person.name + ' · ' + person.role + '</b><p>Smithing ' +
      Math.floor(w.xp / 10) + ' · ' + w.xp + ' XP · ' + w.energy + ' stamina · ' +
      dailyWage(s,person) + ' silver/day</p><div class="by">At Smithing 10 a batch yields four charcoal.</div>' +
      (w.debt ? action('Pay arrears · ' + w.debt, () => {
        if (payArrears(state, person)) commit('Wages settled')
      }, state.silver >= w.debt) : '') +
      '<p id="queue">' + queue(s,person,waitingId) + '</p>' + cancellations.join('') +
      roster + toggle +
      assignments(s).map((task,i)=>action(person.name+' · '+task.name+' · '+
        task.inputs.map(([a,n])=>n+' '+materials[a]).join(' + ')+' · '+task.energy+' stamina · '+task.minutes+' min'+
        (task.min?' · Smithing '+task.min:''),
        ()=>{if(assign(s,task,person))commit('Reserved supplies · '+task.name)},
        !onNotice(s,person) && !w.debt && w.xp>=task.min*10 && w.energy>=task.energy && task.inputs.every(([a,n])=>spareStock(s,a)>=n),'job'+i)).join('') +
      '<div class="by">' + x.message + '</div>'], ['Production',production(person)]
    )
  }
  function bed() {
    const download = commissionDemo ? '' : action(
      'Download current game (.json)',
      onDownload(() => record('Current game')),
      true,
      'downloadGame',
    ) + downloadStatus
    let slots:ShelfEntry[] = [], before:string|null
    try {
      before=storage.getItem(slotsKey)
      slots=JSON.parse(before || '[]')
      if (!Array.isArray(slots)) throw Error()
    } catch {
      return '<p>Save library unavailable</p>' + download
    }
    async function write(msg:string) {
      try {
        await writeLibrary(before,[...slots])
        commit(msg)
      } catch (e) {
        commit(e instanceof ShelfChanged?'Save list changed. Review it before trying again.':'Storage full · save failed')
      }
    }
    async function load(slot:ShelfEntry) {
      try {
        const file=readSlot(slot)
        const {data}=file instanceof Promise?await file:file
        if (state.loading || storage.getItem(slotsKey)!==before) throw Error('Changed')
        storage.setItem(careerKey, JSON.stringify(data))
        // The player already chose a save at Rest. Skip the title for this reload only.
        history.replaceState({...history.state, restoreCareer:true}, '')
        state.loading = true
        location.reload()
      } catch {
        commit('Load failed · check browser storage')
      }
    }
    function record(name) {
      return {
        name,
        date: Date.now(),
        data: { ...structuredClone(state), version: saveVersion },
      }
    }
    const x = init(s)
    const blocked = restBlock(s)
    const payroll = teamWages(s), staffNews=staffNotice(s)
    return spread(['Recovery',
      '<p>Morning at 07:00 · Stamina restored.' +
      (payroll ? ' Your assistants keep working while you sleep. Daily wages · ' + payroll + ' silver.' : '') +
      '</p>' + (staffNews ? '<p><strong>'+staffNews+'</strong></p>' : '') +
      (blocked ? '<p role="status">' + blocked + '</p>' : '') +
      action(
        'Rest until morning',
        () =>
          sleep(() => {
            if (!rest(state)) return
            commit('Day ' + s.day + ' · Stamina restored' + (x.message ? ' · ' + x.message : ''), 'rest')
          }),
        !blocked,
        'sleep',
        'primary',
      )], ['Save & load',
      action(
        'Save game',
        () => {
          mode = 'save'
          open(4)
        },
        true,
        'saveGame',
      ) +
      action(
        'Load game',
        () => {
          mode = 'load'
          open(4)
        },
        true,
        'loadGame',
      ) +
      download +
      action('Return to workshop', () => {
        mode = ''
        document.getElementById('shut').click()
      }) +
      (mode === 'save'
        ? action(
            'Name a new save…',
            () => nameSave(name => {
              const k = slots.findIndex((r) => r.name === name)
              const store = () => {
                slots[k < 0 ? slots.length : k] = record(name)
                write('Game saved')
              }
              if (k < 0) store()
              else confirmAction('Overwrite ' + name + '?', store)
            }),
            true,
            'newSave',
          )
        : '') +
      (mode
        ? slots
            .map((r, k) => {
              const note='volume' in r?r.details:details(r.data)
              return (
                '<hr><b>' +
                escape(r.name) +
                '</b><p>' +
                new Date(r.date).toLocaleString() +
                '<br>' + escape(note).replaceAll('\n','<br>') +
                '</p>' +
                action(
                  mode === 'save' ? 'Overwrite' : 'Load',
                  () => confirmAction(
                    (mode === 'save' ? 'Overwrite ' : 'Restore and replace current progress with ') + r.name + '?',
                    () => {
                      if (mode === 'save') {
                        slots[k] = record(r.name)
                        write('Overwritten')
                      } else load(r)
                    },
                  ),
                  true,
                  'slot' + k,
                ) +
                (commissionDemo ? '' : action(
                  'Download JSON', onDownload(() => readSlot(r)), true, 'downloadSlot' + k, 'link',
                ) + downloadStatus) +
                action(
                  'Delete',
                  () => confirmAction('Delete ' + r.name + '?', () => {
                    slots.splice(k, 1)
                    write('Deleted')
                  }),
                  true,
                  'delete' + k,
                  'link',
                )
              )
            })
            .join('') || '<p>No named saves yet.</p>'
        : '')]
    )
  }
  return { staff, bed, select }
}
function queue(s, person: Assistant, waitingId?:number) {
  const w = worker(s, person)
  if (!w.queue.length) return onNotice(s,person)?'Notice given · No new work':availability(w)
  return 'Finish · ' + forecast(s,Math.ceil(w.queue.reduce((sum,q)=>sum+q.left,0)),true) +
    ' · ' + w.queue.map((q,i)=>(i?'Next':waitingId && q.copyId===waitingId?'Waiting':'Working')+' · '+(q.trade ? tripActivity(q) : q.name || jobs[q.id].name)).join(' / ')
}
