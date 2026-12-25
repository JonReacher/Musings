import { firstWeapon, daggerWait, decline, earliestVisit, guidedLesson, nextLesson, nextTool, passSection, stablePay, stableWork, toolTask } from './apprenticeship'
import { lessonXP } from './opening'
import { converse } from './conversation'
import { buyerPortrait } from './buyer-portraits'
import { knifeType, need, nominal } from './craft'
import { quenchWindow } from './heat'
import type { Practice } from './station-lesson'
import { practiseHammer } from './hammer-ui'
import { practiseWheel } from './grind-ui'
import { forgeCost, level, ready, type Shop } from './smithy'
import { localStock, forageOffer, nellOrder } from './supplies'
import { billets, bundles } from './billets'
import { jobs, offers, orderCount } from './shift'
import { sellGoods, toolQuote } from './toolGoods'
import { lessonTiming, stages } from './workpiece'
import { pattern } from './hammer'
import { wheelBands, sweepMs } from './grind'
import type { Aside, Lesson } from './apprenticeship'

const master = {speaker:'Master Blacksmith', portrait:'master' as const, place:'River Gate · Smithy'}
const journal = () => document.getElementById('log')!
export const lessonName = {hammer:'The return stroke', quench:'The quench', grind:'Lifting clear'}
const knifeDifficulty = need(knifeType,1)
const daggerDifficulty = need(3,1)
const instruction = {
  hammer:{
    name:'Forging · The return stroke',
    message:'First, I’ll teach you to let the hammer bounce back off the anvil. Catch it on the rise and you’ll have half the strength of your next blow for free.',
    goal:'Land a Great strike on the base, middle and tip, in that order. Strike as the white line crosses the gold bracket.',
    action:'Take up the hammer',
  },
  quench:{
    name:'Heat treatment · The quench',
    message:'The blade has its shape. Now we’ll harden the edge. Plunge it too soon and it stays soft. Wait too long and you’ll spoil it.',
    goal:'Choose Heat Treat to start heating the steel. Quench when the arrow reaches the gold band to earn Excellent.',
    action:'Begin heat treatment',
  },
  grind:{
    name:'Grinding · Lifting clear',
    message:'Now for the edge. Hold the blade steady against the stone. Lift it clear at the right moment or you’ll grind away the work you’ve just done.',
    goal:'Grind the base, center and tip. Aim for gold at 16–24° and lift at 50. Bronze passes the lesson with a lower score.',
    action:'Begin grinding',
  },
}

export function workshopTask(s: Shop): [number,string] | undefined {
  if (s.apprentice?.morning === 'forge')
    return [3,'Walk to the anvil. Open Forge → Tools and choose Make to forge ten nails for Osric.']
  const lesson = guidedLesson(s)
  if (lesson) return [3,'Open the Forge to practise on scrap. Next up is '+lessonName[lesson]+'.']
  const phase = s.apprentice?.training
  if (phase !== 'tools' && phase !== 'charcoal' && phase !== 'nails') return
  const fuel = phase === 'charcoal'
  const {energy,ore} = jobs[fuel ? 2 : nextTool(s)]
  const missing = s.stock[fuel ? 0 : 2] < ore
  if (s.stamina < energy)
    return [4,'Sleep at the bed (Rest) to recover stamina.']
  if (missing) return [2,'Visit Trade to buy more ' + (fuel ? 'hardwood.' : 'iron ore.')]
  if (phase === 'nails') return [3,'Three lessons passed · +'+lessonXP+' Smithing XP. Make ten nails at Forge → Tools. Use one ore and eight stamina, then rest.']
  return fuel ? [0,'Walk to Refine. Turn 2 hardwood into charcoal.'] :
    [3,'Walk to the Forge. Open Tools and make ' + toolTask(s) + '.']
}

type Task = [number,string,string?]

// Project the next step from the actual workshop. Selling goods or restoring
// a save should never erase a paid visit or a completed lesson.
export function apprenticeTask(state): Task | undefined {
  const s:Shop = state.shop, a = s.apprentice
  if (!firstWeapon(s) || !a || state.active || s.pending.length) return
  if (a.training) return workshopTask(s)
  const rest:Task = [4,'Sleep at Rest to recover your stamina.','rest']
  const iron = billets.find(b=>bundles(s,b.id))
  const beginner = level(s) < daggerDifficulty
  const cost = forgeCost(beginner ? knifeType : 3,1,!!iron)
  const needsBars = s.stock[4] < cost.bars
  const skill = level(s)
  const shoes = !a.shoes && !a.replacement
  const practice = shoes || skill < knifeDifficulty || !ready(s)
  const batch = jobs[Number(shoes)]
  const crude = s.stock[3] >= 2
  const salvage = s.items.some(item=>!item.id)
  function buy(fuel=false,tools=false): Task {
    if (!state.silver && s.shift.goods.some((n,i)=>n>=jobs[i].count))
      return [5,'Sell a spare batch in Inventory to pay for supplies.']
    if (forageOffer(state).allowed) return [2,'Go foraging at Trade to gather supplies for your first blade.','forage']
    return fuel ? [2,'Buy charcoal at Trade. Keep one for the Forge.','coal'] :
      [2,'Buy iron ore at Trade for '+(tools ? 'Tools.' : 'your first blade.'),'ore']
  }
  function prepareIron(): Task {
    if (!s.stock[1]) return s.stock[0] >= 2 ?
      [0,'Turn two hardwood into charcoal at Refine.','ref0'] : buy(true)
    if (crude) return [0,'Refine two crude iron into two wrought bars.','ref2']
    if (salvage) return s.stamina < 16 ? rest : [1,'Smelt the worn dagger for two wrought bars.','smelt']
    if (!s.stock[2]) return buy()
    return [0,'Refine one ore into two crude iron. Then refine those into wrought bars.','ref1']
  }
  const wait = daggerWait(s,state.travel)
  if (a.nellVisit && wait) return [2,wait,'nell']
  const lesson = nextLesson(s)
  if (lesson && bladeLessonsReady(s))
    return [3,'Open the Forge to practise '+lessonName[lesson].toLowerCase()+' with me on scrap.','lesson']
  const small = offers(s).filter(o => o.batches)
  const delivery = small.find(o => o.due && s.shift.goods[o.id] >= orderCount(o))
  if (delivery) return [8,'Deliver the '+jobs[delivery.id].name.toLowerCase()+' in Orders. Trade will restock the ore.']
  if (s.stamina < jobs[0].energy) return rest
  const order = nellOrder(state)
  if (order) {
    const need = 'spare' in order ? 'You have enough for the blade. Practise buying '+order.list+'. ' :
      'You’re short of '+order.list+' for your first blade. '
    if (state.silver < order.price) {
      const short = need+'You need '+(order.price-state.silver)+' more silver. '
      const spare = jobs.slice(0,2).find((job,i)=>s.shift.goods[i]>=job.count)
      if (spare) return [5,short+'In Inventory, sell '+spare.count+' '+spare.name.toLowerCase()+' for the trip to Nell.','sellBatch']
      if (s.stock[2]) return [3,short+'Make ten nails at Forge → Tools and sell them.','nails']
      return [2,short+'Go foraging at Trade for the missing supplies.','forage']
    }
    return [2,need+'Take '+order.price+' silver to Nell in Wulfhamstead. Choose Buy supplies.','nell']
  }
  // Prepare the blade first so its iron is safe during the tool orders.
  if (!shoes && needsBars && a.lessonCredit) return s.stamina < 10 ? rest : prepareIron()
  if (practice && !shoes && a.lessonCredit) {
    const order = small.find(o => o.due) ?? small.find(o => s.shift.goods[o.id] >= orderCount(o)) ?? small[0]
    if (order) {
      const job = jobs[order.id]
      if (!order.due && s.shift.goods[order.id] >= orderCount(order))
        return [8,'Open Orders to take and deliver the '+job.name.toLowerCase()+'. Trade will restock the ore.']
      if (!order.due) return [8,'Take a local tool order. Keep working until Smithing '+knifeDifficulty+' for a knife.']
      if (s.stamina < job.energy) return rest
      if (s.stock[2] < job.ore) return buy(false,true)
      return [3,'Make '+(orderCount(order)-s.shift.goods[order.id])+' '+job.name.toLowerCase()+' at Forge → Tools. Deliver in Orders.',order.id ? 'shoes' : 'nails']
    }
  }
  if (practice) {
    if (s.stamina < batch.energy) return rest
    if (s.stock[2] < batch.ore) return buy(false,true)
    return shoes ? [3,'Make four horseshoes at Forge → Tools. You’ll need two ore.','shoes'] :
      [3,'Make ten nails at Forge → Tools. Each batch takes one ore.','nails']
  }
  if (s.stamina < 10) return rest
  if (needsBars || !s.stock[1]) return prepareIron()
  if (!state.signature) return [3,'Choose your mark at the Forge. Trace it or use the step button.','mark']
  if (s.stamina < cost.energy) return [4,'Rest to recover stamina. Your blade needs '+cost.energy+'.','rest']
  const blade = beginner ? 'Knife' : 'Dagger'
  return [3,'Open the Forge. Fit four Tier I '+blade.toLowerCase()+' parts'+
    (iron && s.stock[4]<2 ? ' and select your '+iron.name+' billet' : '')+'. Then choose Forge '+blade+'.',blade.toLowerCase()]
}

export function supplyTrip(state, task: Task) {
  if (task[2]==='nell') return task[1]
  const s:Shop = state.shop
  const {metal,fuel,week} = localStock(s)
  const [station,,step]=task
  if (station!==2 || step==='forage') return
  const coal = step==='coal'||step!=='ore'&&!s.stock[1]&&s.stock[0]<2&&s.apprentice?.training!=='tools'
  if (coal ? fuel : metal) return
  const trip = state.travel
  const here = trip?.destinations.at(-1)
  const spent = here && here!=='Acworth' && state.marketVisit===trip.destinations.length
  const route = trip?.underway ? 'Finish your journey, then open Trade at your destination.' :
    spent ? 'You’ve bought here. Travel to another town for a fresh basket.' :
    here==='Wulfhamstead' ? 'Choose Buy supplies at Nell’s stall.' :
    here && here!=='Acworth' ? 'Open the map and choose Buy supplies in your current town.' :
    'Travel to Wulfhamstead. Choose Buy supplies at Nell’s stall.'
  return 'Acworth is out of '+(coal?'fuel':'metal')+' until day '+((week+1)*7+1)+'. '+route
}

// A player can ask about the whole job even when the next task is a single station.
export function benchGuide(state, opener: HTMLElement) {
  const s: Shop = state.shop, a = s.apprentice, progress = (a ?? s.independent)!
  const pages = [
    {
      heading:'A day’s work', portrait:'master-teaching',
      message:'The first thing a smith learns is how to eat tomorrow. A sack of nails will do it.',
      terms:!a ? [
        'At Forge → Tools, make nails for one ore or horseshoes for two. You can sell them in Inventory.',
        'Choose your mark at Smithing 5. Forge knives at 7, daggers at 10 and swords at 12. Nails train to 10 and shoes to 25.',
        'Smithing '+level(s)+' · '+s.stock[2]+' ore · '+state.silver+' silver',
      ] : [
        'Make nails and four horseshoes at Forge → Tools. The three scrap lessons together earn '+lessonXP+' Smithing XP once.',
        'Buy supplies from Nell in Wulfhamstead and refine your iron at home. Fill tool orders to reach Smithing 7 for a knife or 10 for a dagger.',
        'Day '+s.day+' · Smithing '+level(s)+' · '+(a.shoes?'Shoes made':'Shoes still needed'),
      ],
    },
    {
      heading:'Fuel and iron', portrait:'master',
      message:'A worn dagger can give you two good bars. Save a piece of charcoal for the forge.',
      terms:[
        'Buy supplies at Trade. Local stock covers two swords each week. For more, travel to Wulfhamstead.',
        'Refine two hardwood into charcoal. Smelt a worn dagger with one charcoal for two wrought bars, or refine ore twice with a charcoal each time.',
        'On hand · '+s.stock[0]+' hardwood · '+s.stock[1]+' charcoal · '+s.stock[4]+' wrought iron',
      ],
    },
    {
      heading:'Your mark and design', portrait:'master-edge',
      message:'My hammer, your mark. If the guard rattles, I’ll know who to send them to.',
      terms:[
        'At Smithing 5, choose your mark at the Forge. Trace it or use the step button.',
        'Open Forge → Knife or Dagger. Choose a Tier I blade, guard, grip and pommel. Keep two wrought bars, one charcoal and '+forgeCost(3,1).energy+' stamina for the job.',
        (state.signature?'Mark chosen':'Mark still needed')+' · '+s.stamina+' stamina available',
      ],
    },
    {
      heading:'From anvil to wheel', portrait:'master-teaching',
      message:'Try all three on my scrap first. The mistakes are cheaper that way.',
      terms:[
        'Strike each zone twice on a plain knife or dagger. Start Heat Treat, then Quench in gold. Outside bronze you lose the blade.',
        'Grind all three sections. Start at 18° on the base and tip, 22° in the center. Lift at 50. Bronze gives a lower score. Finish & stock puts the blade on your rack.',
        'Lessons passed · '+stages.filter(key=>progress[key]).length+' of 3',
      ],
    },
    {
      heading:'Your first buyer', portrait:'master-edge-proud',
      message:'A blade hanging in the shop tells one man your name. A blade out working tells the whole village.',
      terms:[
        !a ? 'Sell a marked Common or better knife or dagger from stock for local renown, or compare commission fees and terms before selling.' :
          'Finish two knives or daggers. Sell a marked Common or better knife or dagger from Stock or Inventory to earn your first renown.',
        'When a letter arrives, check the request and time allowed. Accept to start the clock. Hand over a commission through Inventory → Inspect → Deliver.',
        progress.sale?'Your mark went out on blade #'+progress.sale.id+'.':'Your first public knife or dagger sale earns one renown.',
      ],
    },
  ] as const
  function show(index: number) {
    const page = pages[index], next = pages[index+1]
    converse({...master,...page,terms:[...page.terms],place:'From ore to sale · '+(index+1)+' of '+pages.length,
      action:next?'Next':'Back to work',confirm(){if(next)show(index+1)},
      option:index?{label:'Previous',choose:()=>show(index-1)}:undefined,
      back:next?'Close':undefined},opener)
  }
  show(0)
}

// Each step owns its transaction. Reload resumes at the first uncommitted step.
export function firstMorning(state, save, refresh, arrive: () => void) {
  const s: Shop = state.shop, a = s.apprentice!
  const opening = {...master, place:'River Gate · First Morning', required:true}
  function next() {
    save()
    refresh()
    arrive()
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
    converse({...opening, heading:'Ten nails for the mill',
      message:'Our first customer is Osric the village carpenter. The mill door’s hanging by one hinge. He’ll need ten nails with broad heads to set it right.',
      terms:['Make ten nails at Forge → Tools. When the sale opens, sell the batch to Osric there.',
        'Any grade will do. A Common batch pays '+jobs[0].price+' silver. Better nails earn more, Rough nails earn less. No deadline.',
        'You’ve spent the morning hauling ore. The master sets aside six pieces for you.'],
      action:'Take the job',
      confirm() {
        a.morning = 'forge'
        next()
      },
    },journal())
  } else if (a.morning === 'pay') {
    const {sale} = toolQuote(s,0,1)
    converse({...opening, speaker:'Osric', portrait:'osric', place:'River Gate · Village carpenter', heading:'Your first pay',
      message:'That head sits flat against the hinge. Good. Leave the rest by the mill door.',
      terms:['Hand over ten nails here. Osric pays '+sale+' silver for the batch. No deadline.',
        'The master nods. “Go on, take your pay.”',
        'Next, make nails and horseshoes. Nails stop giving XP at Smithing 10. Horseshoes train to 25.',
        'Learn on scrap, buy supplies from Nell and come home to refine the iron. Knives start at Smithing 7, daggers at 10 and swords at 12.'],
      action:'Sell the ten nails',
      confirm() {
        if (!sellGoods(state,0,1)) return
        delete a.morning
        a.training = 'tools'
        next()
      },
    },journal())
  } else if (a.training === 'fuel') {
    converse({...master, required:true, heading:'Refining · Making charcoal',
      message:'Can’t forge a blade without fuel. Learn to burn your own charcoal and you’ll never be at a merchant’s mercy, paying good silver to keep your fire alight.',
      terms:['At Refine, turn two pieces of hardwood into one batch of charcoal. Keep it for the forge.'],
      action:'Back to the workshop',
      confirm() {
        a.training = 'charcoal'
        next()
      },
    },journal())
  } else if (a.training === 'begin') {
    converse({...master, portrait:'master-teaching', required:true, heading:'Your first blade',
      message:'So, you still mean to be a bladesmith? Now I’ll teach you how to forge. Learn your trade at my anvil and you’ll be one of the best.',
      terms:['Open the Forge to shape a blade with the hammer. We’ll quench it, grind the edge and finish with ten more nails.','We’ll practise on scrap. Keep one ore and eight stamina for the nails.'],
      action:'Back to the anvil',
      confirm() {
        a.training = 'hammer'
        next()
      },
    },journal())
  }
}

export function bladeLessonsReady(s: Shop) {
  const a = s.apprentice
  return !!a?.first || (!!a && !a.training && (a.shoes || a.replacement || a.firstLightDelivered) && level(s) >= knifeDifficulty)
}

// Challenge settings match the next plain dagger. Rehearsals never grant a second step.
export function teach(s: Shop, stage: Lesson, save, refresh, heat: (lesson: Practice)=>void, opener: HTMLElement) {
  const a = s.apprentice ?? s.independent
  const training = s.apprentice?.training
  if (!a || s.apprentice?.morning || s.pending.length) return
  if (!s.independent && (training ? training !== stage : !a[stage] && stage !== 'hammer' && !bladeLessonsReady(s))) return
  const hammer = stage === 'hammer'
  const portrait = hammer ? 'master-teaching' as const : 'master-edge' as const
  const number = stages.indexOf(stage) + 1
  const teacher = {...master, portrait, place:'Forging lesson ' + number + ' of 3 · Practice on scrap'}
  const settings = (learned:boolean) => ({
    difficulty:daggerDifficulty, ceiling:Math.max(1,nominal(level(s),daggerDifficulty)), minutes:0, stamina:0,
    wideWheel:true as const, timing:lessonTiming(3,Math.max(0,level(s)-daggerDifficulty),learned),
  })
  const band = (learned:boolean) => {
    const challenge = settings(learned)
    if (stage === 'quench') return quenchWindow(challenge)
    if (!hammer) return Math.round(wheelBands(challenge).lift * sweepMs(challenge) / 50)
    const plan = pattern(challenge,3)
    return Math.round(2 * plan.tolerance * plan.sweep)
  }
  const before = band(false), after = band(true)
  const page = instruction[stage]
  const replay = !!a[stage]
  converse({...teacher,heading:page.name,message:page.message,
    terms:[page.goal, ...(replay ? ['Learned · Practise on scrap as often as you like.'] : [])],
    action:replay?'Practise again':page.action,
    required:!!training, back:training ? undefined : 'Back to work',
    dismiss:refresh,
    confirm() {
      const demo: Practice = {
        title:lessonName[stage], portrait, settings:settings(true), before, after,
        canLeave:replay || !!s.independent, guided:!!training, start:a.sectionsDone?.[stage] ?? 0,
        pass(index) {
          if (passSection(s,stage,index)) save()
        },
        leave:refresh,
      }
      if (stage === 'quench') heat(demo)
      else if (hammer) practiseHammer(demo)
      else practiseWheel(demo)
    },
  },opener)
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
    recovery ? ['The iron is spent. Buy supplies at Trade or use your own bars for the next attempt.'] : []
  const portrait = letter ? 'master' : key === 'even' ? 'master-proud' :
    key === 'shape' ? 'master-teaching' : 'master-wry'
  converse({...master,portrait,heading,message:remarks[key],terms,action:'Back to work',
    confirm(){},
    option:recovery ? {label:'How did you lose yours?',choose(){
      converse({...master,heading,terms,action:'Back to work',confirm(){},
        message:'I was watching my master to see if he was watching me. He was. Neither of us was watching the colour of the steel.',
      },journal())
    }} : undefined,
  },journal())
}

export function apprenticePage(state, action, commit, study: (stage: Lesson) => void) {
  const s: Shop = state.shop, a = s.apprentice
  if (s.independent && !s.pending.length) {
    return '<hr><small>Optional lessons · Free scrap</small><div class="by">Choose a lesson to walk to the anvil. Open the Forge there.</div>' +
      stages.map(stage => {
        const progress = a ?? s.independent!
        const label = progress[stage] ? 'Practise' : progress.sectionsDone?.[stage] ? 'Resume' : 'Learn'
        return action(label+' · '+lessonName[stage],()=>study(stage),true,'lesson-'+stage,'link')
      }).join('')
  }
  if (!a || a.training) return ''
  const stable = a.invitation === 'shoes' || a.edwin === 'accepted'
  const deliver = a.edwin === 'accepted'
  let text = ''
  if (stable) {
    const have = s.shift.goods[1]
    const ready = have >= 4
    const next = ready ? (deliver ? 'Hand over four shoes now.' : 'Take the stable work, then hand over four shoes.') :
      'Make one batch of Horseshoes with '+jobs[1].ore+' iron ore and '+jobs[1].energy+' stamina.'
    text = buyerPortrait('edwin')+'<small>Edwin · Four horseshoes</small><p>“Just the mare today. The other one won’t let me near him.”</p>'+
      '<div>Bring Edwin four horseshoes. Make them at Forge → Tools, then hand them over here for '+stablePay+' silver. No deadline.'+
      '<br><strong>'+have+' / 4 in stock</strong> · '+next+'</div>'+
      action(deliver?'Hand over four shoes':'Take the stable work',()=>{
        if (stableWork(state,deliver)) commit(deliver?
          'Four hooves clatter past the gate. “Held all the way down the cart road!” Edwin calls. · +'+stablePay+' silver':
          ready ? 'Edwin is ready to collect. Hand over four shoes here.' : 'Edwin will wait. Make a batch at Forge → Tools.')
      },!deliver||ready,'stableWork')+
      (!deliver?pass('shoes'):'')
  }
  function pass(which:'shoes'|0|1|2) {
    return action('Decline · At least three days clear',()=>{
      if (decline(s,which)) commit('Declined · No silver or standing lost.')
    },true,'declineLead','link')
  }
  if (typeof a.invitation === 'number') text += pass(a.invitation)
  if (!state.active && !a.firstLightDelivered && a.invitation == null && !deliver) {
    const wait = daggerWait(s,state.travel)
    if (wait || !bladeLessonsReady(s)) {
      text += '<small>At the master’s bench</small><p>'+(wait || 'Reach Smithing 7 for your first knife.')+'</p>'
    } else if (!a.first && nextLesson(s)) {
      text += '<small>Before your first blade</small><p>Pass the three lessons on scrap. Retry any missed section for free.</p>'
    } else if (!a.first) {
      text += '<small>Your first blades</small><p>Finish two knives or daggers. Sell one of Common quality or better from Stock.</p>'
    } else if (a.first && !a.swordDelivery) {
      text += '<small>Edges at the wheel</small><p>#'+a.first.id+' · '+a.first.grind+'/100'+
        (a.second?' &nbsp; → &nbsp; #'+a.second.id+' · '+a.second.grind+'/100':' · Try a second blade')+'</p>'
    }
    if (a.second && !a.sale)
      text += '<div class="by">A public sale of a Common or better knife or dagger will get your mark seen.</div>'
    if (a.sale && !a.accepted)
      text += '<p>Day '+a.sale.day+' · Your mark on #'+a.sale.id+' is making the rounds. +'+(a.sale.renown??1)+' renown.</p>'
    if (a.sale && a.second && !s.pending.length) {
      const next = earliestVisit(a,!!state.trust?.osric)
      text += '<div class="by">'+(s.day < next ? 'Quiet at the gate until at least day '+next+'. ' : '')+
        (a.lateKnives && !state.trust?.osric ? 'The mill needs a knife delivered on time.' :
          state.trust?.osric && !a.swordDelivery ? 'A sword buyer needs Smithing 12.' : 'The bench is yours.')+'</div>'
    }
  }
  if (!s.pending.length && !a.morning) {
    text += '<div class="by">Choose a lesson to walk to the anvil. Open the Forge there.</div>'
    for (const stage of stages) {
      if (!a[stage] && stage !== 'hammer' && !bladeLessonsReady(s)) continue
      if (!a[stage] && !nextLesson(s) && (state.active || a.invitation != null)) continue
      text += action((a[stage]?'Practise · ':'Lesson · ')+lessonName[stage],()=>study(stage),
        true,'lesson-'+stage,'link')
    }
  }
  return text
}
