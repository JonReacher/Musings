import type { Career, Piece } from './career'
import { contestReport, courses } from './contests'
import { sources, keyOf, trialOfUse, freshEchoes, type Echo, type Scene, type Source } from './echoes'
import { names } from './marks'
import { dated, patrolSale } from './patrol'
import { treatment } from './rare-stock'
import { materials, slots, types } from './smithy'
import { partName } from './partNames'

// One image per opened letter. A dismounted patrol never illustrates the
// ropes, and the lost cargo and the damaged iron are independent facts.
export const plates:Record<Scene,{alt:string; title:string; voice:string}>={
  bridge:{alt:'Carpenters at the mill bridge',title:'A penny under the plank',voice:'A carpenter’s tally'},
  ford:{alt:'A laden horse picking its way across a ford',title:'The flint road',voice:'Word from the stable'},
  mill:{alt:'A knife and hemp on the mill bench',title:'The miller’s knot',voice:'A flour-dusted letter'},
  road:{alt:'A wagon train approaching a hill fort',title:'The salt wagons',voice:'The carter’s account'},
  ropes:{alt:'A competitor facing the ropes at the fair',title:'At the ropes',voice:'A witness at the fair'},
  muster:{alt:'A shield wall at a river crossing',title:'The shallow ford',voice:'A field dispatch'},
  patrol:{alt:'Two riders through autumn oak woods',title:'The watch in the wood',voice:'The watch report'},
  hunt:{alt:'A stag among the ferns with hunters beyond',title:'The white-footed hart',voice:'A hunt supper'},
  hall:{alt:'An oath feast in a timber hall',title:'The empty seat',voice:'A steward’s letter'},
  show:{alt:'Visitors studying steel on a crimson cloth',title:'On the red cloth',voice:'The guild exhibition'},
  heir:{alt:'Two generations unpacking an heirloom',title:'What the chest held',voice:'A letter in a new hand'},
  mending:{alt:'A smith examines a chip in the firelight',title:'Under the scale',voice:'The smith’s findings'},
  ship:{alt:'An axe and a ship under construction',title:'The last rib',voice:'News from the yard'},
  flood:{alt:'Townsfolk haul goods from a flooded river',title:'When the water rose',voice:'The ferryman’s account'},
  tent:{alt:'A soldier’s arm being dressed in a field tent',title:'The price of the ford',voice:'A healer’s letter'},
  song:{alt:'A player of the lyre sings to a crowded hall',title:'A name in the song',voice:'A song heard on the road'},
}

export type Story={
  key:string; scene:Scene; when:string; minute:number; town:string; title:string
  owner:string; subject:string; text:string[]; detail:string; item?:Piece; event?:Echo; read:boolean
}

const stageName={hammer:'Shaping',quench:'Quench',grind:'Grinding'}
export function makeNote(p:Piece) {
  const extra=treatment(p.treatment)
  const metal=materials[p.material!] ?? ''
  const profile=p.parts && partName(p.type!,0,p.parts[0])
  const h=p.finished?.values
  return [p.quality,extra?.name ?? metal,profile && profile+' '+slots[p.type!][0].toLowerCase(),
    h && h[0]+' cm · '+h[1]+' kg · balance '+h[2]+' cm',names[p.m] && names[p.m]+' mark'+(p.initials?' · '+p.initials:'')]
    .filter(Boolean).join(' · ')
}

function opening(e:Echo,r:Source) {
  const various=(...v:string[])=>v[e.variant%v.length]
  const luck=e.luck
  switch (e.scene) {
    case 'bridge':return various(
      'The mill wheel shakes the boards hard enough to walk a nail clean out. The joiners tried yours on the little bridge beside it.',
      'The carpenter forgot his mallet on the bank. By the time a lad fetched it, three impatient millers were waiting to cross.',
      'A lad has laid a bright penny under the last plank at the mill. He says it buys the river’s goodwill.')
    case 'ford':return various(
      'The mare went first. She always does. A pack of salt on one side and a red blanket on the other, she tested each stone before trusting it.',
      'The carter had counted on dry ground. By noon the river ran level with the axles and all the carts had stopped.',
      'Half a mile out of town the drover heard a familiar clink on the flint. He climbed down and ran a thumb around the mare’s hoof.')
    case 'mill':return various(
      'The rope round the hopper took the miller a morning to knot and a moment to regret. When the sail caught the wind he had to cut it loose.',
      'There was a knot in the last sack, wet and hard as horn. The miller sent for the knife with your mark.',
      'A stray length of hemp wound itself round the spindle. The apprentice took the knife from the windowsill before the miller could shout.')
    case 'road':return various(
      'The toll man had gone to supper when the salt wagons arrived. By dark there were fresh hoofprints on both sides of the road.',
      'The last cart shed its load above the ford. Two strangers came down the bank, each claiming the red wool as his own.',
      'The wagons drew up wheel to wheel in the dusk. The carters were counting bundles when a whistle sounded under the hedge.')
    case 'muster':case 'tent':return various(
      'The river was low enough to stand in. Neither captain allowed for the green weed on the stones when the two lines met.',
      'The first rank heard the horn. The second heard only the river. For a few long breaths there was a gap in the shields.',
      'A red standard went down in the shallows. Six of the levy turned back for it, breaking ranks just as the enemy closed.')
    case 'patrol':return various(
      'A twig snapped in the ditch. Both horses stopped. Across the path someone had stretched a strip of rawhide at the height of a rider’s chest.',
      'A messenger failed to arrive. At dusk the watch found hoofprints leading off the road and into the oaks.',
      'Two scouts came upon a cart blocking the hollow way. It had been turned across the road by hand.')
    case 'hunt':return various(
      'The old hart had one white foot. The hounds lost him in the beech wood, but his tracks showed plainly where the brook ran shallow.',
      'They found the herd in the last of the light. A thorn hedge stood between the huntsmen and a clear path home.',
      'The horns sounded too early. A huntsman turned his mount into the brush, tore a rein and went down hard.')
    case 'ship':return various(
      'One oak rib stood a finger too proud. The shipwright laid your axe along the grain and struck a chalk line with his thumb.',
      'The tide had turned before the last oak plank was fitted. A shipwright reached over three axes to pick up yours.',
      'The shipwright wagers a pot of ale every spring that he can turn a plank without leaving an axe mark. They brought him a knotty one.')
    case 'flood':return various(
      'Half the quay came loose in the night. At first light a whole crowd turned out to cut the cargo free before it dragged the ferry under.',
      'The river got into the storehouse. A coil of wet rope held the last barge fast against the remains of a cart.',
      'The flood found a weak spot in the bank. Barrels started to roll into the current. Someone on the quay called for a blade.')
    case 'show':return various(
      'The judges had covered the makers’ marks with wax. By the time the candles guttered, half the hall had placed a bet on yours.',
      'There was no room left on the velvet. A judge moved his own work aside and asked for yours to be put under the light.',
      'Seven pieces were laid out with the handles facing the wall. The oldest master went straight to yours and turned it over.')
    case 'hall':return various(
      'An empty seat stood at the high table for the old captain. By custom, a piece of fine iron was laid before his untouched cup.',
      'At the oath feast the steward cleared a space among the silver vessels. A place had been saved for your work.',
      'The musicians stopped as the gift was carried across the hall. The youngest page, entrusted with the wrapping, nearly walked into a pillar.')
    case 'heir':return 'A parcel came wrapped in the lining of an old cloak. The letter carries a seal you know, but someone new has written your name.'
    case 'song':return 'A traveller came in humming a tune. Halfway through the second verse you heard the name of the person who bought your work on day '+r.sold+'.'
    default:return luck?'The messenger has come early.':'The messenger arrived after dark.'
  }
}

function result(e:Echo,r:Source) {
  const good=e.held, won=e.luck
  const part=r.item && types[r.item.type!].toLowerCase()
  const named='your '+part
  const shape=r.item && partName(r.item.type!,0,r.item.parts![0]).toLowerCase()
  const held=e.scene==='hunt' && r.item?.type===2?'At the last turn of the track, the point stayed straight in its socket.':
    e.scene==='hunt' && r.item?.type===1?'Your axe cleared the thorns in three strokes. The head stayed firm.':
    e.scene==='hunt'?'The huntsman used the '+shape+' blade to cut a bridle free of the thorns. The edge held.':
    'In the crush, '+named+' took a glancing blow. The fittings held fast.'
  switch (e.scene) {
    case 'bridge':return (good?'The heads sat flush. One of the men walked the length of the bridge in his stockings to prove it.':'Two heads folded. The carpenter turned the planks over and drove the rest into fresh wood.')+
      (won?' The first cart across carried winter flour.':' The miller is still waiting for the approach road to dry.')
    case 'ford':return (good?'Your shoes bit into the stone. Every nail was still in place on the far bank.':'A shoe spread at the heel. They led the mare up the grassy verge to spare her foot.')+
      (won?' The drove made the evening market.':' The buyers had packed up by the time the drove came through.')
    case 'mill':return (good?'The knife went through the twist in a single pull.':'The edge folded on the wet strands. It took a second knife to finish the cut.')+
      (won?' They saved the day’s flour.':' The hopper tipped and a morning’s meal went to the hens.')
    case 'ship':return (good?'Your axe took off a shaving long enough to lace a boot.':'The head shifted on the haft. They finished the cut with a borrowed adze.')+
      (won?' The hull floated free on the last of the tide.':' The ship is still on the stocks, waiting for a tide high enough to lift her.')
    case 'show':case 'hall':return (good?'A thumb passed over the join and found no step. Even in poor light the line of the '+part+' was true.':'They found a little movement at the join. It had been there long enough to leave a dark line.')+
      (won?' The room rang with the sound of cups on the boards.':' The finest seat of the evening went to a visiting goldsmith.')
    case 'heir':return '“I used to be allowed to hold it as long as I kept both hands on it. Now it belongs to me. The metal is dark and the grip is worn down on one side. Would you put it right? Leave the mark where it is.”'
    case 'song':return 'The singer has given the '+part+' a name. It is “'+e.name+'” now, and in the song it takes three people to lift it. You remember carrying it under one arm.'
    case 'flood':return (good?'The blade parted the rope against the bollard.':'A chip came away as the blade struck the iron ring. A boatman cut the last strand.')+
      (won?' Five bales of wool were dragged ashore.':' The boat came free, but the cargo went downriver.')
    default:{
      const proof=good?held:e.scene==='hunt'?
        'A strike against a buried stone shook '+named+' loose at the join. The youngest hunter carried it home wrapped in a cloak.':
        'In the scuffle, a blow shook '+named+' loose at the join. It had to be put aside.'
      const fortune=e.scene==='tent'?' A man of the levy came back with a wounded arm. The healer says he’ll keep the use of his hand.':
        e.scene==='muster'?won?' The levy kept the crossing until dusk.':' The horn sounded a retreat. They left the ford to the other side.':
        e.scene==='hunt'?won?' The party returned with venison enough for three tables.':' Night fell and the hart got away.':
        e.scene==='patrol'?won?' Both scouts reached the watchtower in time to raise the alarm.':' The trail went cold before the watch arrived.':
        won?' The wagon train got through with its load intact.':' The carters were safe. Two bales of wool went missing.'
      return proof+fortune
    }
  }
}

export function finding(e:Echo) {
  if (e.issue==='wear') return 'The steel is sound beneath the scale. A gentle pass will preserve the old line.'
  if (e.issue==='accident') return 'A fresh scar runs across clean metal. The damage came from a blow after delivery. You can decline without losing trust.'
  return {quench:'The metal yielded where it cooled unevenly. Your quench left a weak spot.',
    hammer:'A seam below the surface opened under strain. It dates to the shaping of the blank.',
    grind:'One section was ground too thin to stand the strain. The fault was in the finish.'}[e.focus]
}

function letter(state:Career,e:Echo,r:Source):Story {
  const p=r.item
  const title=e.name ?? plates[e.scene].title
  const sketch=p?.sketch && state.shop?.sketches?.[p.sketch-1]
  const subject=p?(p.honor?.name ?? (sketch?sketch.name:types[p.type!]))+' #'+p.id:
    (r.count?r.count+' ':'')+(r.tool===0?'Nails':'Horseshoes')
  const text=[opening(e,r),result(e,r)]
  const fit=p && trialOfUse(p,e.scene).fit
  const detail=p ? stageName[e.focus]+' '+p.results![e.focus]!.score+'/100'+
    (fit==null?'':fit?' · Well suited to this work':' · An awkward fit for this work') :
    r.grade!=null?['Rough','Common','Fine','Masterwork'][r.grade]+' workmanship':'A lot from your workshop'
  return {key:'e'+e.day,scene:e.scene,title,subject,when:'Day '+e.day,minute:(e.day-1)*1440,
    owner:e.heir ?? e.owner,town:e.town,text,detail,item:p,event:e,read:!!e.read}
}

// The cutting contest and First Light already own a witnessed, dated result.
// Read straight through to those records. Replaying the painting pays nothing.
export function stories(state:Career):Story[] {
  if (!state.customers) return []
  const index=sources(state)
  const result:Story[]=[]
  const seen=new Set(state.echoes?.readNews ?? [])
  for (const e of state.echoes?.letters ?? []) {
    const r=index.get(keyOf(e))
    if (r) result.push(letter(state,e,r))
  }
  for (const c of state.customers.contests ?? []) {
    const news=contestReport(c)
    if (!news) continue
    const item=index.get(c.originalDealId+'/'+c.itemId)?.item
    if (!item) continue
    const key='c'+c.itemId, won=news.outcome==='win', quick=c.course==='double'
    const detail=(quick?news.recovery+' ms recovery':news.length+' cm reach')+' · '+stageName[c.stage]+' '+news.score+'/100'
    result.push({key,read:seen.has(key),item,minute:c.due,scene:'ropes',town:c.town,when:dated(c.due),
      subject:'Sword #'+c.itemId,title:courses[c.course].name,owner:c.owner,
      text:[news.witness.name+' found a place by the rail in '+c.town+'. “I knew that mark the moment '+c.owner+' turned the hilt into the light.”',
        won?quick?'Both ropes fell before the first end touched the ground. The purse was won on the return stroke.':
        'At full stretch the point just cleared the far braid. The judge held up the loose end and called a win.':
        'The ropes gave the verdict before the judge could speak. The cut fell short. The purse went to another hand.'],
      detail:detail+' · '+news.spent+' silver entry · '+(won?'Won':'Lost')})
  }
  const p=patrolSale(state), report=state.patrol
  if (p && report?.standing!=null) {
    const key='p'+report.itemId
    result.push({key,read:seen.has(key),item:p,minute:report.due,scene:'patrol',town:'Blackthorn Wood',
      when:dated(report.due),subject:'First Light #'+p.id,title:'In the blackthorn',owner:'Quartermaster Iven',
      text:['A runner from the night watch left this under your door. The corners are still damp.',report.action],
      detail:(report.win?'Patrol won':'Patrol lost')+' · '+report.standing+' River Gate standing'})
  }
  return result.sort((a,b)=>b.minute-a.minute)
}

export function readStory(state:Career,story:Story) {
  if (story.read) return false
  if (story.event) story.event.read=true
  else {
    const book=state.echoes ??= freshEchoes(state.shop!.day)
    ;(book.readNews ??= []).push(story.key)
  }
  story.read=true
  return true
}

export function newsCount(state:Career) {
  const book=state.echoes
  let unread=0, replies=0
  for (const e of book?.letters ?? []) {
    if (!e.read) unread++
    if (e.issue && !e.reply) replies++
  }
  const seen=new Set(book?.readNews)
  for (const c of state.customers?.contests ?? [])
    if (contestReport(c) && !seen.has('c'+c.itemId)) unread++
  if (state.patrol?.standing!=null && !seen.has('p'+state.patrol.itemId)) unread++
  return {unread,replies}
}
