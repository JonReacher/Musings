import { daggerWait, decline, earliestVisit, stableWork } from './apprenticeship'
import { converse } from './conversation'
import { need } from './craft'
import { practiseHammer } from './hammer-ui'
import { practiseWheel } from './grind-ui'
import { level, type Shop } from './smithy'
import { advanceWork, work } from './shift'
import { produce, sellGoods, toolQuote } from './toolGoods'
import { lessonTiming } from './workpiece'
import { pattern } from './hammer'
import { liftHalfWidth, sweepMs } from './grind'
import type { Aside, Lesson } from './apprenticeship'

const master = {speaker:'Master Blacksmith', portrait:'master' as const, place:'River Gate · Smithy'}
const journal = () => document.getElementById('log')!
const lessonName = {hammer:'The return stroke', grind:'Lifting clear'}
const daggerDifficulty = need(3,1)
const tip = {
  hammer:'Loosen those last two fingers. Feel it come back up? I’ve had that anvil doing half my work for forty years.',
  grind:'See the light along this edge? Set the angle first. Then I’ll show you when to lift.',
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

function wheelReady(s: Shop) {
  return !!s.apprentice?.first || (!daggerWait(s) && level(s) >= daggerDifficulty)
}

// Challenge settings match the next plain dagger. Rehearsals never grant a second step.
export function teach(s: Shop, stage: Lesson, save, refresh) {
  const a = s.apprentice!
  if (stage === 'grind' && !wheelReady(s)) return
  const hammer = stage === 'hammer'
  const portraits = hammer ?
    {show:'master-teaching',hit:'master-proud',miss:'master-wry'} as const :
    {show:'master-edge',hit:'master-edge-proud',miss:'master-edge-wry'} as const
  const teacher = {...master, portrait:portraits.show, place:'River Gate · Practice on scrap'}
  const target = () => document.getElementById('lesson-'+stage) ?? journal()
  const settings = (learned:boolean) => ({
    difficulty:daggerDifficulty, ceiling:1, minutes:0, stamina:0,
    timing:lessonTiming(3,Math.max(0,level(s)-daggerDifficulty),learned),
  })
  const band = (learned:boolean) => {
    const challenge = settings(learned)
    if (!hammer) return Math.round(liftHalfWidth(challenge) * sweepMs(challenge) / 50)
    const plan = pattern(challenge,3)
    return Math.round(2 * plan.tolerance * plan.sweep)
  }
  const before = band(false), after = band(true)
  const change = 'Plain dagger · '+before+' → '+after+' ms for full credit'
  const heading = lessonName[stage]
  converse({...teacher,heading,message:tip[stage],
    terms:a[stage]?['Learned · '+change, 'Practise on scrap as often as you like.'] :
      [change, 'Try it on scrap. Even a miss teaches the technique. You can come back from the journal.'],
    action:a[stage]?'Practise again':hammer?'Try a swing':'Try the wheel',
    back:a[stage]?'Back to work':'Later',confirm:practice,
  },target())

  function practice() {
    const play = hammer ? practiseHammer : practiseWheel
    play({
      title:heading, portrait:portraits.show, settings:settings(true), before, after,
      leave() { target().focus({preventScroll:true}) },
      finish(success,message) {
        const learned = a[stage]
        if (!learned) {
          a[stage] = true
          save()
          refresh()
        }
        converse({...teacher,portrait:success?portraits.hit:portraits.miss,
          heading:heading+(learned?' · Practice':' · Learned'),message,
          terms:[change, 'Applies to new work. Anything already on the bench keeps its timing.'],
          action:'Back to work',confirm(){},option:{label:'Try again',choose:practice}},target())
      },
    })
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
      if (stage === 'grind' && !wheelReady(s)) continue
      if (!a[stage] && (state.active || a.invitation != null)) continue
      text += action((a[stage]?'Practise · ':'Lesson · ')+lessonName[stage],()=>teach(s,stage,save,refresh),
        true,'lesson-'+stage,'link')
    }
  }
  return text
}
