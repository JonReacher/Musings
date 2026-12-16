import {saveVersion} from './career'
import { offers, eligible, nextVisitor } from './shift'
import { tally, quoteLot, lots } from './craft'
import { fresh, level, materials } from './smithy'
import {
  assignments, assign, cancelAssignment, forecast, minutesPerSecond,
  payments,
  rest,
  jobs,
  clock,
  init,
  delegate,
  deliver,
  duration,
  visitors,
  matching,
  wage,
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
export function ledger(state, action, commit, open, run, visitForge) {
  const s = state.shop
  let n = 1,
    mode = ''
  function production() {
    const x = init(s)
    return (
      (s.helper ? '<hr><small>Mira · repeated jobs</small><div class="row">' +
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
      jobs
        .map((j, i) => {
          if (i === 3)
            return s.helper
              ? action(
                  'Mira · Gather ' +
                    n * 2 +
                    ' hardwood · ' +
                    n * j.energy +
                    ' stamina · ' +
                    ([45,60,30,30][i] * n) +
                    ' min · wage included',
                  () => {
                    if (delegate(s, i, n)) commit('Mira left for the woodlot')
                  },
                  s.energy >= n * j.energy && !x.debt,
                  'assign3',
                )
              : ''
          if (i === 2 && !s.helper) return ''
          const a = i === 2 ? 0 : 2,
            amount = n * j.ore,
            e = n * j.energy,
            qty = n * (i === 2 && level(s) >= 10 ? 4 : j.count),
            secs = n * duration(s, j.seconds)
          const price = i < 2 ? quoteLot(s, i + 9, qty, j.price / j.count) : 0
          const enough = s.stock[a] >= amount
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
            (s.helper
              ? action(
                  'Mira · ' +
                    (i === 2 && s.helperXP >= 100 ? n * 4 : n * j.count) +
                    ' units · ' +
                    ([45,60,30,30][i] * n) +
                    ' min + queue · wage included',
                  () => {
                    if (delegate(s, i, n))
                      commit('Reserved supplies · ' + j.name + ' assigned')
                  },
                  enough && s.energy >= e && !x.debt,
                  'assign' + i,
                )
              : '') +
            (i < 2
              ? action(
                  'Sell ' + qty + ' · ' + price + ' silver',
                  () => {
                    x.goods[i] -= qty
                    state.silver += price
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
    if (!s.helper)
      return '<p>Hire a charcoal burner at Trade for 30 silver and ' + wage + ' silver per day.</p>' + production()
    return (
      portrait(4) +
      '<b>Mira · Charcoal burner</b><p>Smithing ' +
      Math.floor(s.helperXP / 10) +
      ' · ' +
      s.helperXP +
      ' XP · ' +
      s.energy +
      ' stamina · ' +
      wage +
      ' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>' +
      (x.debt
        ? action(
            'Pay arrears · ' + x.debt,
            () => {
              state.silver -= x.debt
              x.debt = 0
              commit('Wages settled')
            },
            state.silver >= x.debt,
          )
        : '') +
      '<p id="queue">' + queue(s) + '</p>' +
      x.queue.map((q,i)=> i ? action('Cancel '+(q.name || jobs[q.id].name)+' · Return supplies',()=>{
        if(cancelAssignment(s,i))commit('Unstarted job cancelled')
      },true,'cancelJob'+i) : '').join('') +
      assignments(s).map((task,i)=>action('Mira · '+task.name+' · '+
        task.inputs.map(([a,n])=>n+' '+materials[a]).join(' + ')+' · '+task.energy+' stamina · '+task.minutes+' min'+
        (task.min?' · Smithing '+task.min:''),
        ()=>{if(assign(s,task))commit('Reserved supplies · '+task.name)},
        !x.debt && s.helperXP>=task.min*10 && s.energy>=task.energy && task.inputs.every(([a,n])=>s.stock[a]>=n),'job'+i)).join('') +
      '<div class="by">' +
      x.message +
      '</div>' +
      production()
    )
  }
  function orders(visitor = null, button = action) {
    const x = init(s)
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
            [name, title, line, num, days, rep] = visitors[i],
            pieces = matching(s, i),
            have = i < 2 ? x.goods[i] : pieces.length
          const pay = o.pay ?? payments[i] + Math.max(0, x.relations[i]) * 2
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
            '”</i></p><b>' +
            Math.min(num, have) +
            ' / ' +
            num +
            ' ' +
            [
              'nails',
              'horseshoes',
              'marked daggers · Common or better',
              'Swept guard sword · Common or better',
            ][i] +
            '</b><p>' +
            pay +
            ' silver · +' +
            rep +
            ' renown · +1 trust<br>' +
            (o.due
              ? 'Deliver by end of day ' + (o.due - 1)
              : days + ' days including today') +
            ' · Late −1 trust & renown</p>' +
            (i < 2
              ? '<p class="by">Forge → Tools → ' +
                jobs[i].name +
                ' · Keep the batch in stock.</p>'
              : '') +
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
                    if (!eligible(s, i) || !x.orders.includes(o) || o.due)
                      return
                    o.due = s.day + days
                    o.pay = pay
                    commit(name + ' expects delivery')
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
        : action('Walk to Forge → Tools', visitForge) +
          action('Production & staff →', () => open(7)))
    )
  }
  function bed(shortcut = false) {
    const key = 'makers-slots-09'
    let slots = []
    try {
      slots = JSON.parse(localStorage.getItem(key) || '[]')
    } catch {
      return '<p>Save library unavailable</p>'
    }
    function write(msg) {
      try {
        localStorage.setItem(key, JSON.stringify(slots))
        commit(msg)
      } catch {
        commit('Storage full · save failed')
      }
    }
    function load(data, backup = false) {
      try {
        if (backup) {
          const previous = record('Before Smithing 100 · ' + new Date().toLocaleString())
          localStorage.setItem(key, JSON.stringify([...slots, previous]))
          slots.push(previous)
        }
        localStorage.setItem('makers-career-v2', JSON.stringify(data))
        state.loading = true
        location.reload()
      } catch {
        commit('Load failed · check browser storage')
      }
    }
    function loadSmith() {
      if (!confirm('Load Smithing 100 with 10,000 silver and 500 of each material? Your current career will be backed up under Rest → Load game.')) return
      const shop = fresh()
      shop.xp = 1000
      shop.end = 4
      shop.practice = 1
      shop.stock.fill(500)
      shop.parts = shop.parts.map(row => row.map(() => [1, 2, 3, 4, 5]))
      init(shop)
      load({
        version: saveVersion, shop, signature: { m: 16, initials: '' },
        silver: 10000, skill: 0, count: 0, archive: [], finish: 0, royal: false,
      }, true)
    }
    function record(name) {
      return {
        name,
        date: Date.now(),
        data: { ...structuredClone(state), version: saveVersion },
      }
    }
    const smithButton = () => action('Load Smithing 100', loadSmith, true, 'loadSmith', 'primary')
    if (shortcut) return smithButton()
    const x = init(s)
    return (
      '<p>Morning at 07:00 · Stamina restored.' +
      (s.helper ? ' Mira works during the hours you skip. Wages ' + wage + ' silver.' : '') +
      '</p>' +
      action(
        'Rest until morning',
        () =>
          run('Until morning', 3, () => {
            rest(state)
            commit('Day ' + s.day + ' · Stamina restored' + (x.message ? ' · ' + x.message : ''), 'rest')
          }),
        true,
        'sleep',
        'primary',
      ) +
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
      action('Return to workshop', () => {
        mode = ''
        document.getElementById('shut').click()
      }) +
      (mode === 'save'
        ? action(
            'Name a new save…',
            () => {
              const name = prompt('Save name')?.trim().slice(0, 48)
              if (!name) return
              const k = slots.findIndex((r) => r.name === name)
              if (k >= 0 && !confirm('Overwrite ' + name + '?')) return
              slots[k < 0 ? slots.length : k] = record(name)
              write('Game saved')
            },
            true,
            'newSave',
          )
        : '') +
      (mode === 'load'
        ? '<hr><small>BUILT-IN SAVE</small><p>10,000 silver · 500 of each material · All patterns learned. Your current career will be backed up below.</p>' +
          smithButton()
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
                (a.shift.tools ? 'Improved' : 'Rented') +
                ' bench · ' +
                (a.helper ? 'Staff employed' : 'Solo') +
                '</p>' +
                action(
                  mode === 'save' ? 'Overwrite' : 'Load',
                  () => {
                    if (
                      !confirm(
                        (mode === 'save'
                          ? 'Overwrite '
                          : 'Restore and replace current progress with ') +
                          r.name +
                          '?',
                      )
                    )
                      return
                    if (mode === 'save') {
                      slots[k] = record(r.name)
                      write('Overwritten')
                    } else {
                      load(r.data)
                    }
                  },
                  true,
                  'slot' + k,
                ) +
                action(
                  'Delete',
                  () => {
                    if (confirm('Delete ' + r.name + '?')) {
                      slots.splice(k, 1)
                      write('Deleted')
                    }
                  },
                  true,
                  'delete' + k,
                  'link',
                )
              )
            })
            .join('') || '<p>No named saves yet.</p>'
        : '')
    )
  }
  return { staff, orders, bed }
}
export const queue = (s) => s.shift.queue.length
  ? 'Finish · ' + forecast(s,Math.ceil(s.shift.queue.reduce((sum,q)=>sum+q.left,0)*minutesPerSecond)) +
    ' · ' + s.shift.queue.map((q,i)=>(i?'Next':'Working')+' · '+(q.name || jobs[q.id].name)).join(' / ')
  : 'Available for work'
