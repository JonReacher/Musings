import { benchJobs } from './specialists'
import { specialistBook } from './specialist-book'
import { spareStock } from './opening'
import { post } from './cashbook'
import { employed, payArrears, worker, wage, type Assistant } from './assistants'
import { tripActivity } from './trade-trips'
import { supplies, supplyOffer, supplyQuantity, collect, pickupMinutes } from './supplies'
import { learning } from './apprenticeship'
import {storage, careerKey, slotsKey, commissionDemo} from './storage'
import {downloadStatus, onDownload, type SaveSlot} from './save-file'
import {spread} from './journal'
import {confirmAction, nameSave} from './pad-dialog'
import {saveVersion} from './career'
import { offers, acceptOrder, nextVisitor } from './shift'
import { villageTerms } from './job-terms'
import { tally, quoteLot, lots } from './craft'
import { level, materials } from './smithy'
import {
  assignments, assign, availability, cancelAssignment, forecast,
  restBlock, rest,
  jobs,
  clock,
  init,
  delegate,
  deliver,
  visitors,
} from './shift'
const escape = (name: string) =>
  name.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const portrait = (
  i,
) => `<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${['#956443', '#495f56', '#88453a', '#514665', '#43626a'][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i === 1 ? '#aaa092' : '#56321f'}" d="${i < 3 ? 'M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z' : 'M16 18L22 22L17 54L9 57Z'}"/>
<path fill="${['#66372b', '#362b22', '#915326', '#c9b897', '#997143'][i]}" d="M12 28L16 ${12 + i * 2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`
export function ledger(state, action, commit, open, sleep, visitForge, showAssistants) {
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
          const price = i < 2 ? quoteLot(s, i + 9, qty, j.price / j.count) : 0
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
            (j.price ? ' · Base sale ' + n * j.price + ' silver' : '') +
            '</p>' +
            (i < 2
              ? action(
                  'Walk to Forge → Tools',
                  visitForge,
                  true,
                  'walkTools' + i,
                )
              : '') +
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
              : '') +
            (i < 2
              ? action(
                  'Sell ' + qty + ' · ' + price + ' silver',
                  () => {
                    x.goods[i] -= qty
                    post(state,'sales',price,j.name+' × '+qty)
                    commit('Stock sold')
                  },
                  x.goods[i] >= qty,
                  'goods' + i,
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
      wage + ' silver/day</p><div class="by">At Smithing 10 a batch yields four charcoal.</div>' +
      (w.debt ? action('Pay arrears · ' + w.debt, () => {
        if (payArrears(state, person)) commit('Wages settled')
      }, state.silver >= w.debt) : '') +
      '<p id="queue">' + queue(s,person,waitingId) + '</p>' + cancellations.join('') +
      roster + toggle +
      assignments(s).map((task,i)=>action(person.name+' · '+task.name+' · '+
        task.inputs.map(([a,n])=>n+' '+materials[a]).join(' + ')+' · '+task.energy+' stamina · '+task.minutes+' min'+
        (task.min?' · Smithing '+task.min:''),
        ()=>{if(assign(s,task,person))commit('Reserved supplies · '+task.name)},
        !w.debt && w.xp>=task.min*10 && w.energy>=task.energy && task.inputs.every(([a,n])=>spareStock(s,a)>=n),'job'+i)).join('') +
      '<div class="by">' + x.message + '</div>'], ['Production',production(person)]
    )
  }
  function orders(visitor = null, button = action) {
    const x = init(s)
    if (!visitor && learning(s)) return '<p>Village orders follow First Light. Check Overview for work at the master’s bench.</p>'+action('Overview',()=>open(-1))
    if (!visitor && !offers(s).length)
      return (
        '<p>' +
        (level(s) < 30
          ? 'Customers begin visiting at Smithing 30.'
          : 'Renown ' +
            x.rep +
            ' · ' +
            nextVisitor(s) +
            '. Check back tomorrow.') +
        '</p>' +
        action('Plan production →', () => open(7))
      )
    return (
      '<small>RIVER GATE · RENOWN ' +
      x.rep +
      '</small><p>' +
      (visitor ? '' : nextVisitor(s) + '<br>') +
      x.message +
      '</p>' +
      (visitor ? [visitor] : offers(s))
        .map((o) => {
          const i = o.id,
            [name, title, line] = visitors[i],
            {lines, pieces, have, count:num} = villageTerms(s,o)
          return (
            '<hr>' +
            portrait(i) +
            '<b>' +
            name +
            '</b><p>' +
            title +
            ' · Trust ' +
            x.relations[i] +
            '</p><p style="clear:both"><i>“' +
            line +
            '”</i></p><p class="villageTerms">' + lines.join('<br>') + '</p>' +
            (o.due
              ? button(
                  'Deliver from stock' +
                    (i >= 2
                      ? ' · ' +
                        pieces
                          .slice(0, num)
                          .map((a) => '#' + a.id)
                          .join(', ')
                      : ''),
                  () => commit(deliver(state, o)),
                  have >= num,
                  'deliver' + i,
                )
              : button(
                  'Accept order',
                  () => {
                    if (acceptOrder(s, o)) commit(name + ' expects delivery')
                  },
                  true,
                  'accept' + i,
                ) +
                button(
                  'Decline',
                  () => {
                    x.orders.splice(x.orders.indexOf(o), 1)
                    x.relations[i]--
                    commit('Declined · −1 trust')
                  },
                  true,
                  'decline' + i,
                  'link',
                ))
          )
        })
        .join('') +
      (visitor
        ? ''
        : action('Production & staff →', () => open(7)))
    )
  }
  function bed() {
    const download = commissionDemo ? '' : action(
      'Download current game (.json)',
      onDownload(() => record('Current game')),
      true,
      'downloadGame',
    ) + downloadStatus
    let slots:SaveSlot[] = []
    try {
      slots = JSON.parse(storage.getItem(slotsKey) || '[]')
      if (!Array.isArray(slots)) throw Error()
    } catch {
      return '<p>Save library unavailable</p>' + download
    }
    function write(msg) {
      try {
        storage.setItem(slotsKey, JSON.stringify(slots))
        commit(msg)
      } catch {
        commit('Storage full · save failed')
      }
    }
    function load(data) {
      try {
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
    const payroll = employed(s).length * wage
    return spread(['Recovery',
      '<p>Morning at 07:00 · Stamina restored.' +
      (payroll ? ' Your assistants keep working while you sleep. Daily wages · ' + payroll + ' silver.' : '') +
      '</p>' + (blocked ? '<p role="status">' + blocked + '</p>' : '') +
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
              const a = r.data.shop
              return (
                '<hr><b>' +
                escape(r.name) +
                '</b><p>' +
                new Date(r.date).toLocaleString() +
                '<br>Day ' +
                a.day +
                ' · ' +
                clock(a) +
                '<br>Smithing ' +
                level(a) +
                ' · ' +
                r.data.silver +
                ' silver · Renown ' +
                a.shift.rep +
                '<br>' +
                (r.data.succession ? 'Eadric · ' : '') + (a.shift.tools ? 'Improved' : 'Rented') +
                ' bench · ' +
                (employed(a).length ? 'Staff employed' : 'Solo') +
                '</p>' +
                action(
                  mode === 'save' ? 'Overwrite' : 'Load',
                  () => confirmAction(
                    (mode === 'save' ? 'Overwrite ' : 'Restore and replace current progress with ') + r.name + '?',
                    () => {
                      if (mode === 'save') {
                        slots[k] = record(r.name)
                        write('Overwritten')
                      } else load(r.data)
                    },
                  ),
                  true,
                  'slot' + k,
                ) +
                (commissionDemo ? '' : action(
                  'Download JSON', onDownload(() => r), true, 'downloadSlot' + k, 'link',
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
  return { staff, orders, bed, select }
}
function queue(s, person: Assistant, waitingId?:number) {
  const w = worker(s, person)
  if (!w.queue.length) return availability(w)
  return 'Finish · ' + forecast(s,Math.ceil(w.queue.reduce((sum,q)=>sum+q.left,0)),true) +
    ' · ' + w.queue.map((q,i)=>(i?'Next':waitingId && q.copyId===waitingId?'Waiting':'Working')+' · '+(q.trade ? tripActivity(q) : q.name || jobs[q.id].name)).join(' / ')
}
