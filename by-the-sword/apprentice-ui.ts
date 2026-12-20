import { daggerWait, decline, earliestVisit, stableWork } from './apprenticeship'
import { converse, portraitDialog } from './conversation'
import { padHandlers } from './gamepad'
import { level, type Shop } from './smithy'
import { advanceWork, work } from './shift'
import { produce, sellGoods, toolQuote } from './toolGoods'
import { lessonTiming } from './workpiece'
import { cue, pattern } from './hammer'
import { liftHalfWidth, sweepMs } from './grind'
import type { Aside, Lesson } from './apprenticeship'
import './apprentice.css'

const master = {speaker:'Master Blacksmith', portrait:'master' as const, place:'River Gate · Smithy'}
const journal = () => document.getElementById('log')!
const lessonName = {hammer:'The return stroke', grind:'Lifting clear'}
const tip = {
  hammer:'Loosen those last two fingers. Feel it come back up? I’ve had that anvil doing half my work for forty years.',
  grind:'Watch my wrist when the point comes round. See? I’m already lifting.',
}

// Each step owns its transaction. Reload resumes at the first uncommitted step.
export function firstMorning(state, save, refresh, tone) {
  const s: Shop = state.shop, a = s.apprentice!
  const opening = {...master, place:'River Gate · First Morning', required:true}
  function next() {
    save()
    refresh()
    firstMorning(state,save,refresh,tone)
  }
  if (a.morning === 'welcome') {
    converse({...opening, heading:'Your first day',
      message:'Two rules. Put my tools back where you found them. And nobody touches my good hammer.',
      terms:['He looks at the handle in his hand, then holds it out to you.','“Well? It won’t swing itself.”'],
      action:'Take the hammer',
      confirm() {
        s.stock[2] += 6
        a.morning = 'nails'
        next()
      },
    },journal())
  } else if (a.morning === 'nails') {
    const q = toolQuote(s,0,1)
    converse({...opening, heading:'Ten nails for the mill',
      message:'The mill door’s hanging by one hinge. Give me ten broad heads. Osric’s thumb’s only just come right.',
      terms:['The master sets aside six iron ore for you.',
        'One batch at the anvil · 1 ore · 8 stamina · 45 minutes'],
      action:'Make ten nails',
      confirm:() => work(s,'Ten nails',q.seconds,tone,()=>{
        if (!produce(s,0,1)) return
        advanceWork(state,45)
        a.morning = 'pay'
        next()
      }),
    },journal())
  } else if (a.morning === 'pay') {
    const {sale} = toolQuote(s,0,1)
    converse({...opening, heading:'Your first pay',
      message:'That’s the first time I’ve seen him try a nail without shutting his eyes.',
      terms:['Osric drives one into a board. “That held. Leave the rest by the door.”',
        'Stock · 10 nails · '+sale+' silver for the batch'],
      action:'Sell the ten nails',
      confirm() {
        if (!sellGoods(state,0,1)) return
        delete a.morning
        save()
        refresh()
        teach(s,'hammer',save,refresh)
      },
    },journal())
  }
}

// A single free attempt uses the same sweep and full-credit widths as a new
// plain dagger. The wheel lesson isolates the lift, with the master holding the angle.
export function teach(s: Shop, stage: Lesson, save, refresh) {
  const a = s.apprentice!
  if (stage === 'grind' && !a.first) return
  const hammer = stage === 'hammer'
  const portraits = hammer ?
    {show:'master-teaching',hit:'master-proud',miss:'master-wry'} as const :
    {show:'master-edge',hit:'master-edge-proud',miss:'master-edge-wry'} as const
  const teacher = {...master, portrait:portraits.show, place:'River Gate · Practice on scrap'}
  const target = () => document.getElementById('lesson-'+stage) ?? journal()
  const settings = (learned:boolean) => ({
    difficulty:10, ceiling:1, minutes:0, stamina:0,
    timing:lessonTiming(3,Math.max(0,level(s)-10),learned),
  })
  const plan = pattern(settings(true),3)
  const sweep = hammer ? plan.sweep : sweepMs(settings(true))
  const width = (learned:boolean) => hammer ? 2*pattern(settings(learned),3).tolerance : liftHalfWidth(settings(learned))/50
  const band = (learned:boolean) => Math.round(width(learned)*sweep)
  const change = 'Plain dagger · '+band(false)+' → '+band(true)+' ms for full credit'
  const heading = lessonName[stage]
  const message = tip[stage]
  if (a[stage]) {
    converse({...teacher,heading,message,terms:['Learned · '+change],action:'Back to work',confirm(){}},target())
    return
  }
  converse({...teacher,heading,message,
    terms:[change, 'Try it on scrap. Even a miss teaches the technique. You can come back from the journal.'],
    action:hammer?'Try a swing':'Try the last pass',back:'Later',confirm:practice,
  },target())

  function practice() {
    const d = portraitDialog({...teacher,heading, message:hammer ?
      'Let the hammer rise. Strike as the white line crosses the gold.' :
      'I’ll steady the blade. Hold it to the wheel, then lift as the white line crosses the gold.'})
    d.id = 'scrapLesson'
    d.querySelector('h3')!.id = 'scrapHeading'
    d.setAttribute('aria-labelledby','scrapHeading')
    d.querySelector('blockquote')!.id = 'scrapTip'
    d.setAttribute('aria-describedby','scrapTip')
    d.querySelector('.conditions')!.innerHTML = `
      <div class="lessonTrack"><b style="width:${100*width(true)}%"></b><i style="width:${100*width(false)}%"></i><span></span></div>
      <div class="bands"><span>Before · ${band(false)} ms</span><span>With lesson · ${band(true)} ms</span></div>`
    d.querySelector('.answers')!.innerHTML = `
      <button autofocus class="primary">${hammer?'Strike':'Hold and release'} · Space / RT</button>
      <button>Later</button>`
    const [button,later] = d.querySelectorAll('button')
    const marker = d.querySelector<HTMLElement>('.lessonTrack span')!
    let start = performance.now(), frame = 0, held = ''
    function position() {
      const elapsed = performance.now()-start
      return hammer ? cue(elapsed,sweep) : held ? Math.min(1,elapsed/sweep) : 0
    }
    function draw() {
      marker.style.left = position()*100+'%'
      frame = requestAnimationFrame(draw)
    }
    let showResult: (() => void) | undefined
    function attempt() {
      if (!d.open || a[stage]) return
      const offset = position()-.5
      const hit = Math.abs(offset) <= width(true)/2
      const feedback = hammer ?
        hit ? 'There. Hear that ring? Next time, let it come back the same way.' :
        offset < 0 ? 'Left of the band. Give the head time to rise before you bring it down.' :
        'Right of the band. You’re steering it all the way down. Let its weight do the work.' :
        hit ? 'Clean away. Run a nail along that edge and it won’t catch.' :
        offset < 0 ? 'A little early. Feel that ridge at the point? Give it another breath.' :
        'Too late. You’ve taken the point off. Good thing it was my scrap.'
      a[stage] = true
      save()
      showResult = () => {
        refresh()
        converse({...teacher,portrait:hit?portraits.hit:portraits.miss,heading:heading+' · Learned',message:feedback,
          terms:[change,'Applies to new work. Anything already on the bench keeps its timing.'],
          action:'Back to work',confirm(){}},target())
      }
      d.close()
    }
    function begin(source:string) {
      if (held) return
      if (hammer) return attempt()
      held = source
      start = performance.now()
    }
    function release(source:string) {
      if (held === source) attempt()
    }
    const cancel = () => { held = '' }
    button.onpointerdown = e => {
      if (e.button || !e.isPrimary) return
      button.setPointerCapture(e.pointerId)
      begin('pointer')
    }
    button.onpointerup = () => release('pointer')
    button.onpointercancel = cancel
    button.onkeydown = e => {
      if (e.key !== ' ' && e.key !== 'Enter') return
      e.preventDefault()
      if (!e.repeat) begin(e.key)
    }
    button.onkeyup = e => release(e.key)
    button.onblur = cancel
    later.onclick = () => d.close()
    padHandlers.set(d, input => {
      if (!input) { if (held === 'pad') cancel(); return }
      if (input.press === 'b') d.close()
      if (input.press === 'rt') begin('pad')
      if (input.lift) release('pad')
    })
    window.addEventListener('blur',cancel)
    d.onclose = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('blur',cancel)
      d.remove()
      if (showResult) showResult()
      else target().focus()
    }
    document.body.append(d)
    d.showModal()
    draw()
  }
}

const remarks:Record<Aside,string> = {
  deposit:'You got money out of Osric before you started? Here, sit on my stool. I’ll stand and learn.',
  price:'You did put a price on it, I hope. I made my first set of hinges for a very handsome thank-you.',
  point:'What did the point do to offend you? Feel that lump by the guard. Next heat, start there.',
  even:'Well, that’s a nuisance. I had a lovely long lecture ready. Put it here, beside mine.',
  shape:'Run your thumb along the flat. Where it rises, start there next time. Leave the edge alone.',
  shutter:'You’ve seen my first sword. That crooked bit of iron holding the shutter open.',
  broken:'Put it down. Tomorrow you’ll see where it went wrong. Today you’ll only see the time you spent on it.',
}

export function aside(s:Shop,save) {
  const a = s.apprentice
  if (!a?.asides.length || s.pending.length || document.querySelector('dialog[open]')) return
  const key = a.asides.shift()!
  save()
  const letter = key === 'price' || key === 'deposit'
  const heading = letter ? 'Your first commission' : 'Your first sword'
  const recovery = key === 'shutter'
  const terms = letter ? ['He slides the order book across to your side of the bench.'] :
    recovery ? ['Your next blank is ready · 2 wrought iron and 1 charcoal.'] : []
  const portrait = letter ? 'master' : key === 'even' ? 'master-proud' :
    key === 'shape' ? 'master-teaching' : 'master-wry'
  converse({...master,portrait,heading,message:remarks[key],terms,action:recovery?'Fetch another blank':'Back to work',
    confirm(){},
    option:recovery ? {label:'How did you lose yours?',choose(){
      converse({...master,heading,terms,action:'Fetch another blank',confirm(){},
        message:'I was watching my master to see if he was watching me. He was. Neither of us was watching the colour of the steel.',
      },journal())
    }} : undefined,
  },journal())
}

export function apprenticePage(state, action, commit, save, refresh) {
  const s: Shop = state.shop, a = s.apprentice
  if (!a) return ''
  const stable = a.invitation === 'shoes' || a.edwin === 'accepted'
  const deliver = a.edwin === 'accepted'
  let text = ''
  if (stable) {
    text = '<small>Edwin · Four horseshoes</small><p>“Just the mare today. The other one won’t let me near him.”</p>'+
      '<div class="by">9 silver · '+s.shift.goods[1]+' / 4 in stock · No deadline</div>'+
      action(deliver?'Hand over four shoes':'Take the stable work',()=>{
        if (stableWork(state,deliver)) commit(deliver?
          'Four hooves clatter past the gate. “Held all the way down the cart road!” Edwin calls. · +9 silver':
          'Edwin will collect four horseshoes here. Make a batch at Forge → Tools.')
      },!deliver||s.shift.goods[1]>=4,'stableWork')+
      (!deliver?pass('shoes'):'')
  }
  function pass(which:'shoes'|0|1|2) {
    return action('Decline · At least three days clear',()=>{
      if (decline(s,which)) commit('Declined · No silver or standing lost.')
    },true,'declineLead','link')
  }
  if (typeof a.invitation === 'number') text += pass(a.invitation)
  if (!state.active && !a.firstLightDelivered && a.invitation == null && !deliver) {
    if (!a.first && daggerWait(s)) {
      text += '<small>At the master’s bench</small><p>Nails and horseshoes · '+a.toolDays.length+
        ' / 3 workdays'+(a.shoes?' · Horseshoes made':' · Include four horseshoes')+'</p>'+
        '<div class="by">Dagger practice from day 8 · Smithing 10</div>'
    } else if (!a.first) {
      text += '<small>Your first blades</small><p>Finish two practice daggers. Sell one of Common quality or better from Stock.</p>'
    } else if (a.first && !a.swordDelivery) {
      text += '<small>Edges at the wheel</small><p>#'+a.first.id+' · '+a.first.grind+'/100'+
        (a.second?' &nbsp; → &nbsp; #'+a.second.id+' · '+a.second.grind+'/100':' · Try a second dagger')+'</p>'
    }
    if (a.second && !a.sale)
      text += '<div class="by">A public sale of a Common or better dagger will get your mark seen.</div>'
    if (!a.first && a.replacement)
      text += '<p>The master put back two wrought iron and a charcoal after you lost #'+a.replacement+'.</p>'
    if (a.sale && !a.accepted)
      text += '<p>Day '+a.sale.day+' · Your mark on #'+a.sale.id+' is making the rounds. +1 renown.</p>'
    if (a.sale && a.second && !s.pending.length) {
      const next = earliestVisit(a,!!state.trust?.osric)
      text += '<div class="by">'+(s.day < next ? 'Quiet at the gate until at least day '+next+'. ' : '')+
        (a.lateKnives && !state.trust?.osric ? 'The mill needs a knife delivered on time.' :
          state.trust?.osric && !a.swordDelivery ? 'A sword buyer needs Smithing 12.' : 'The bench is yours.')+'</div>'
    }
  }
  if (!s.pending.length && !a.morning) {
    for (const stage of ['hammer','grind'] as const) {
      if (stage === 'grind' && !a.first) continue
      if (!a[stage] && (state.active || a.invitation != null)) continue
      text += action((a[stage]?'Reread · ':'Lesson · ')+lessonName[stage],()=>teach(s,stage,save,refresh),
        true,'lesson-'+stage,'link')
    }
  }
  return text
}
