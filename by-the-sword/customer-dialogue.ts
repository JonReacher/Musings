import { contrastPurchase, type Buyer, type CustomerRequest } from './customers'
import { profiles } from './roster'
import { openingLine, readings } from './commission-dialogue'
import { partName } from './partNames'
import { slots, types } from './smithy'

// The three groups per buyer follow their A, B and C purposes in the roster.
// Match the actual type and fitting before selecting any of these readings.
const personal = {
  osric: [
    [
      'My old knife’s been ground so thin you could shave with it. A straight blade for the mill, if you please.',
      'A straight blade for cutting reeds. The last knife left more gaps in the thatch than the sparrows did.',
      'I’ve a chalk line down the length of that beam. Give me a straight blade and I’ll show you how little wood I waste.'],
    [
      'A short guard for carving pegs. By the hundredth peg I know just where the guard rubs.',
      'I work left-handed. A short guard suits me. Half the smiths in the shire think we’re a rumour.',
      'Cut the guard short. I get my hand into the mill wheel easily enough. I’d like to get it out again.'],
    [
      'A flax grip for the mill knife. Drop a brown one in the sawdust and you’ll find it barefoot.',
      'I’ll take a flax grip. Saw a lad looking for his knife by running a hand through the shavings. Once was enough.',
      'We mend the sluice by lantern light. Give me a flax grip I can see when the lantern goes out.'],
  ],
  edwin: [
    [
      'A knife with a bright flax grip. I’ve lost two in the hay and I’m not feeding it a third.',
      'A flax grip, mind. I want the stable lad to spot it in the straw before the mare does.',
      'By dawn every hand in the yard has borrowed my knife. A flax grip might help me get it back by supper.'],
    [
      'A plain pommel for my lad out in the far pasture. He’s taken to opening gates with the butt of his knife.',
      'Plain pommel, please. Last time I leaned over the saddle I came home with a fine pattern in my ribs.',
      'A knife with a plain pommel. If it looks dear, my wife’ll think I sold the pony.'],
    [
      'The foals keep getting tangled in the hedge. I want a curved blade to cut them loose without cutting them.',
      'A curved blade, like my thumb here. It’ll slip under a wet girth where my fingers won’t.',
      'A curved blade for cutting hobbles. When a horse starts to kick, I’ve no time to saw.'],
  ],
  matthias: [
    [
      'A curved blade to catch the eye from across the stall. The man who stops to look is halfway to buying.',
      'A curved blade for a toll keeper. Memorable, you understand, but just short of a bribe.',
      'A lady at the wool fair buys anything she thinks came from far away. How far east can you make a curved blade look?'],
    [
      'A compact head for my carter’s axe. It has to fit under his seat alongside everything he swears he hasn’t stolen.',
      'Make me an axe with a compact head for the southern road. Good ones sell before I’ve unpacked.',
      'A compact head, please. My carter broke a whole crate of cups getting at the straw they were packed in.'],
    [
      'A short guard so it sits under my cloak. For bread, naturally. Very dangerous bread.',
      'The road to market isn’t what it was. A dagger with a short guard, and let’s call it a bread knife.',
      'A short guard for the fair. A man should be able to reach for his purse without catching his cuff on his knife.'],
  ],
  agnes: [
    [
      'My lord’s son takes his oath beside his cousin. A stepped pommel, please. The cousin’s is plain.',
      'A sword with a stepped pommel. My lord chose it himself, once I’d told him what he liked.',
      'Our neighbour counts the steps on every sword he sees. A stepped pommel, please. Give him something to do.'],
    [
      'My lady wants a plain guard. My lord wants his guests impressed. You’ll give it a plain guard and I’ll seat him well away from it.',
      'A sword with a plain guard for the abbey. The abbot is easily distracted, even at an oath taking.',
      'A plain guard for the door warden. The gold on the last one came off on the guests.'],
    [
      'A straight blade for the man at the door. He’ll hold it aloft all evening and the court has nothing to do but look.',
      'A straight blade. My lord says his house has carried no other since before there was a village here.',
      'The hall sword must have a straight blade. I have to hang it beside a plumb line of a doorpost.'],
  ],
  mara: [
    [
      'A chestnut grip, like the sword my father wore. His never fitted my hand. You’ll keep that to yourself.',
      'My daughter sits in my place when I’m away. Give her a sword with our chestnut grip, in case a guest forgets.',
      'My brother could pick out our chestnut grip from the far bank. I want him to know who holds the ford.'],
    [
      'A short guard for my rider. The last one caught the reins and gave the horse a vote in where they went.',
      'My escort rides two abreast over the ford. A short guard would save a good deal of quarrelling.',
      'A sword for myself, with a short guard. My husband’s hangs idle and I see no reason mine should.'],
    [
      'Put a stepped pommel on it. Look at the steps on my seal. My eldest used to trace them before she could write.',
      'My son takes his oath beside his cousin. He will not do it with the lesser sword. A stepped pommel, I think.',
      'A stepped pommel like my grandfather’s. He lost his lands twice and that sword never once left his side.'],
  ],
  iven: [
    [
      'A straight blade for the first watch. Give one man a different sword and I’ll have a mutiny of nineteen.',
      'The last one bent on a shield rim. A straight blade this time. I mean to see the man holding it walk home.',
      'A straight blade for the gate. No brave words needed. My men supply their own.'],
    [
      'I want a flax grip I can see in the wet. It’s seldom only rain.',
      'Give the relief a flax grip. In the dark I count pale hilts to see who’s come back.',
      'The new lad’s to stand watch in the fog. A flax grip might save me saluting him twice on the same round.'],
    [
      'Short guard for the stairwell. There’s no room up there for heroics.',
      'A short guard. Last muster, one fellow drew his sword and the man beside him lost a belt.',
      'Cut the guard short. My gate watch spend half their lives squeezing past one another in a doorway.'],
  ],
  wren: [
    [
      'A short guard so it comes out of a boot quietly. The last one told the whole room.',
      'Cut the guard short. My sleeve still bears the scar from the last time my dagger introduced itself early.',
      'A short guard. I’ve run far enough to know what catches in a cloak.'],
    [
      'A plain pommel. Make it look like any drover’s knife. That’s the finest work you’ll ever do for me.',
      'Plain pommel, please. Moonlight is a terrible gossip.',
      'Your mark on the blade, a plain pommel above my belt. Anyone close enough to read the mark knows me already.'],
    [
      'A curved blade for parting purse strings. My own purse, obviously.',
      'I want a curved blade for cutting rope. Mine, if it comes to that.',
      'A curved blade. My sister thinks I’m a drover. For her sake we’ll say it’s for the sheep.'],
  ],
  nell: [
    [
      'The first knife on the stall has to stop a woman on her way to buy wool. A curved blade ought to do it.',
      'A curved blade for the wool fair. Let it catch the eye from across the green.',
      'A curved blade, please. Watch a buyer trace that curve with a finger. That’s when I name my price.'],
    [
      'A straight blade for opening fine bales. One nick in the cloth and I’ve bought myself a dress.',
      'Give me a straight blade. The wool buyer likes to sight along it as if he knew a thing about iron.',
      'A straight blade for the stall. When buyers compare knives I’d like them to run out of faults before I run out of daylight.'],
    [
      'Bind the grip in flax. Dye comes off on white wool and so does half my price.',
      'A flax grip this year. The black ones sat at Lammas looking like a funeral.',
      'A flax grip for my counting table. I can see a pale handle walking off against a dark coat.'],
  ],
  collector: [
    [
      'A dagger with a stepped pommel for my cabinet. Every woman wants one thing her neighbour hasn’t.',
      'My niece knows the feel of a stepped pommel with her eyes shut. I’d like to see whether she can pick out yours.',
      'A stepped pommel, please. The fellow who sold me its twin swore there wasn’t another in England.'],
    [
      'A sword with a plain guard. My father wore one to court and brought it home with a duke’s wine on it.',
      'A plain guard for the oath sword. Let there be nothing on it a man would be ashamed to kiss.',
      'The rarest thing in a rich man’s hall is a sword with a plain guard. I ought to know. I’ve looked.'],
    [
      'A sword with a stepped pommel for above the great hearth. It should cast a shadow worth remarking.',
      'My brother’s debts cost us a sword with a stepped pommel. The hook is still there.',
      'A stepped pommel for the hall sword. At supper I like to see my guests counting the steps.'],
  ],
  wyn: [
    [
      'A curved blade for the loom. Lift one thread, snick, done. The other hundred can stay where they are.',
      'The border curls round my thumb just so. I want a curved blade to follow it.',
      'A curved blade for cutting knots. The last knife took a day’s weaving with it.'],
    [
      'A flax grip for the loft. I trim cloth by lamplight and I’d like to find the knife before the wick burns down.',
      'Bind the grip in flax. A spot of dye on a wedding veil can turn two families against you.',
      'A flax grip, please. I’m forever winding the weft over my knife and losing the thing till I sell the cloth.'],
    [
      'A short guard for working at the loom. I spend half my day teasing threads loose from the old one.',
      'Cut the guard short. I’ve enough hooks in the weaving shed without wearing one at my belt.',
      'A short guard for my apprentice. I’d like her to finish her first bolt with all her fingers.'],
  ],
  ulf: [
    [
      'Give me an axe with a twin head. When one edge dulls I can turn it. It’s a long walk home to the stone.',
      'A twin head for the drove road. One edge for the hurdles and one for whatever’s been worrying the flock.',
      'An axe with a twin head. We’ve a winter’s wood still standing and the old axe has given up on both of us.'],
    [
      'The ewes keep tangling in the briars. A knife with a plain guard, so I can cut them loose without cutting them.',
      'A plain guard for lambing time. Clean edge, mind. The ewes are particular.',
      'A knife with a plain guard for bread, twine and toenails. Not in that order, I promise.'],
    [
      'Wolf had two of my hens and looked at my youngest. Give the axe a flax binding so I can find it half asleep.',
      'An axe with a flax binding for the fold. I’d rather see the haft in the dark than learn what a wolf’s breath smells like.',
      'A flax binding on the axe, please. I put the last one down in the hay and found it three fields later in the cart.'],
  ],
  wulfric: [
    [
      'An axe with a compact head for breaking open crates. I want the lid off without putting a hole in the bottom.',
      'A compact head for the wagon axe. I’m paying freight by the inch, even on my own tools.',
      'Give it a compact head. There’s barely room to swing an axe between the iron stacks.'],
    [
      'A straight blade for cutting cords at the wharf. Every bundle I open tells me what sort of man I’ve bought from.',
      'A straight blade. I can tell a bad quench by the ring of it. No offence. I listen to iron all day.',
      'A straight blade for the tally sticks. My clerk’s cuts wander and somehow it’s always in his favour.'],
    [
      'A flax binding on the axe. My carter keeps selling the tools along with the iron.',
      'Put a flax binding on it. When a sling parts on the quay I need to see where the axe is.',
      'I want a flax binding. The charcoal men borrow our axes and bring back whatever’s handy.'],
  ],
  cenric: [
    [
      'A twin head for squaring beams. One edge to rough it out and the other to leave the oak looking as if it grew that way.',
      'Make it a twin head. I’ll turn the axe between cuts before I’ll climb out of the hull to fetch another.',
      'A twin head, like the one on this offcut. Yes, that’s an axe. My brother got the gift for drawing.'],
    [
      'I’ve shaped keels with the same axe for twelve years. Give this one a chestnut binding. I’ll not launch a hull with a stranger in my hand.',
      'A chestnut binding, please. The little lad who passes me my tools knows his colours better than his letters.',
      'A chestnut binding on the axe. The cooper and I share a shed and he’s very free with what he thinks is his.'],
    [
      'A compact head for the tight spots below deck. There’s no room to swing, only to mean it.',
      'I need a compact head for splitting staves. Swing too wide and you’re making kindling.',
      'Make me an axe with a compact head. The boy’s grown a foot since we laid the keel and still has to duck.'],
  ],
  saewyn: [
    [
      'Give the knife a curved blade, like my thumb here. That’s where the canvas always snags.',
      'A curved blade to slip under the stitching. Thirty sails a month go under my knife. I’d like to keep my thumb.',
      'I need a curved blade for trimming bolt ropes. Pull, snick, done, with no sawing about.'],
    [
      'A straight blade for the loft. Cloth costs too much to cut the same edge twice.',
      'A straight blade to replace the knife my apprentice dropped down the well. I’m thinking of a chain. For the apprentice.',
      'A straight blade, smooth as a bishop’s cheek along the edge. The last knife left a fringe on every sail.'],
    [
      'A stepped pommel for the loft knife. When a sail covers the bench I find my tools by feel.',
      'Put a stepped pommel on it. There’s a boy in my loft who swears every knife he picks up is his.',
      'A stepped pommel for my girl’s wedding knife. She’s marrying a fool, so give it a keen edge.'],
  ],
  leof: [
    [
      'A stepped pommel so I keep my sword in hand. Two of my fingers retired before I did.',
      'A stepped pommel for the quay. Lose your footing and you get wet. Lose your sword and you get the sack.',
      'Make it a stepped pommel. The boatmen grease the ropes and then they shake your hand.'],
    [
      'I want a chestnut grip for the night watch. A pale hilt shows up halfway across the water.',
      'A sword with a chestnut grip. The harbour mud would turn a pale one brown before breakfast.',
      'Bind it in chestnut for the night boat. The last time the smugglers saw us first, we rowed till dawn.'],
    [
      'A short guard for the customs boat. It’s a long drop from the ladder and the tide won’t wait.',
      'Cut the guard short. I’m to board a ship at dawn and I’d sooner the net didn’t board me.',
      'A short guard. The master of the customs boat charges me for every rope I snag. He’s doing well out of it.'],
  ],
}

// One-off details belong only to the person whose trade or family explains
// them. The keys are the A, B and C positions in that person's profile.
const individual:Record<string,Partial<Record<number,string>>> = {
  brida: {
    0:'A spear with a winged head. I want that boar stopped at arm’s length, not sliding down to say hello.',
    2:'A compact axe for the pig pens. I’ve saved enough since the litter went to market.',
  },
  earl: {
    0:'I’ll have a straight knife like the miller’s. Only don’t tell him I said so.',
    1:'A short guard, please. I’ve a blister on my sickle hand and I’d like to keep the other hand sweet.',
    2:'A flax grip for my boy in the far field. I can’t spend another afternoon looking for a knife in the stubble.',
  },
  fara: {
    0:'I want a knife with a curved blade for cutting reeds. My last one had more gap than edge.',
    2:'A stepped pommel for my sister. She’ll lose a mitten in the marsh before she lets go of a good knife.',
  },
  frida: {0:'A straight knife for trimming quills. My last one tore the vellum and the brother very nearly wept.'},
  wynfrith: {
    0:'The ewes keep tangling in the briars. Give me a curved blade to cut them loose without cutting them.',
    1:'Wolf had two of my lambs and looked at the rest. Make me a compact axe I can swing half asleep.',
    2:'A plain guard for lambing time. I’m the only pair of hands the ewes will suffer.',
  },
  wynneth: {1:'A compact axe for kindling. I got the last of the silver selling eggs. The hens are trying their best.'},
  gervase: {1:'A knife with a short guard for my lad out with the hounds. I’d like him to keep all his fingers.'},
  maud: {0:'A short guard, please. My hawk’s had the tassel off my glove and now she’s taken a fancy to my knife.'},
  tilly: {0:'A straight blade. I’ve promised the reeve a comb of honey. The bees have other plans.'},
  ida: {2:'A curved blade for pruning the pear trees. Pull, snick, done, with no sawing about.'},
  adam: {1:'A compact axe for splitting staves. Sound quench, please. A cooper knows a cracked thing when he hears it.'},
  dunstan: {0:'Make me the compact axe I’ve drawn on this offcut. Yes, that’s an axe. The wheelwright is not the artist in the family.'},
  fenna: {
    0:'Thirty hides a week go under my curved blade. If the edge turns by midweek, I don’t eat by Sunday.',
    2:'A chestnut grip for the tannery. A pale one wouldn’t stay pale past breakfast.',
  },
  mildred: {1:'A curved knife for splitting leather. Thinner than you’re thinking. No, thinner.'},
  bess: {0:'A knife with a short guard for cutting cord. Every hook on the last one came home with a little of the King’s linen.'},
  aldhelm: {1:'A mace with a 2-band shaft for the paymaster. One band for each crew of masons. He likes to point with it.'},
  salome: {2:'A curved knife for the lad carving letters. Half the saints in the abbey have an O in their names.'},
  sigurd: {0:'A twin head for the keel. I rough it out with one edge and keep the other keen for fitting.'},
  alda: {0:'A curved blade for the willow traps. A clean split keeps the eels in and the splinters out.'},
  roan: {0:'A straight blade for the exhibition. Seven masters will judge it, and six can be fed.'},
  githa: {2:'A mace with a 5-fluted crown for my carter. Sturdy enough to discourage thieves and ugly enough to keep.'},
  grim: {2:'A spear with a winged head for the barge guard. You see how reasonable I am? I’ve already come down from two.'},
  linnet: {1:'Give my knife a short guard. If it catches under the saddle flap I’ll have to ask the thief for a moment.'},
  ralph: {0:'A straight sword for the toll house. A man will swear himself penniless with his hand on a book. Try a blade.'},
  runa: {0:'An axe with a flax binding. When the river freezes, there’s just enough light to see the haft and none to see the ice.'},
  simon: {1:'A twin head, if you please. I get paid by the mile and a broken axle pays me nothing.'},
  wilmot: {1:'A compact axe for the northern road. No one ever warns the King’s messenger about the low branches.'},
  bram: {0:'A mace of office with a 10-fluted crown. I’ll carry it all day and, God willing, never use it.'},
  robert: {2:'A spear with a leaf head. Give one man a grander one and I’ll have a mutiny of nineteen.'},
  keld: {0:'A spear with a flax banner for the customs boat. I want to see who turns round when they spot it.'},
  baldric: {1:'A plain guard for the prize sword. Let the whole field see whose hand won it.'},
  wystan: {1:'A short guard for the turn after a block. I’ve retired from the guard. My wrist hasn’t.'},
  ulfstan: {0:'A sword with a stepped pommel so it stays in my hand. Two of my fingers retired before I did.'},
  aldred: {0:'A mace with a 5-fluted crown for my squire. He says he’s ready. Make it forgiving.'},
  morgan: {1:'A flax grip for the sword. Our new captain’s changed our colours. Paying us would have done as well.'},
  beran: {0:'A short guard. Watch my shoulder. See? You looked up, too. The stroke comes from below.'},
  oger: {2:'A short guard for the tower stair. There’s no room up there for heroics.'},
  torvald: {0:'A mace with a 10-fluted crown. One flute for every cart that owes me a toll. I count the empty ones too.'},
  audrey: {2:'A plain pommel. The last one snagged when I drew it. You’d be surprised how lightly a stable boy sleeps.'},
  hroth: {0:'A chestnut grip. I’ve worn silver and I’ve worn gold. No one ever cut a sleeping man’s throat for his brown leather.'},
  hughred: {2:'A flax binding on the mace. My lads will rob each other given half a chance. They’ve had the practice.'},
  tansy: {1:'A short guard, so it slips out with the spoons. Half my living comes from folk who never count them.'},
  brand: {0:'A plain guard, like a thane’s man carries. I was one once, before they gave my land to another.'},
  lark: {2:'A short guard under my cloak. I’ve run far enough to know what catches.'},
  adela: {0:'A treaty sword with a stepped pommel. I’ll be arguing the number of steps until the ships come in.'},
  aethel: {1:'A knife with a plain pommel. Half the court studies the linen for signs of treason. I give them wine stains enough.'},
  elflaed: {2:'A dagger with a stepped pommel for the guildmaster. He is retiring, as he has mentioned so often.'},
  meriel: {1:'A spear with a leaf head for the hunt. Last season’s boar got away, and my brother by marriage still tells it at supper.'},
  markus: {2:'A mace with a 10-fluted crown for the guilds. Ten guilds, ten flutes, and each one will want to know which is his.'},
  ysabel: {2:'A sword with a plain guard for the captain. He’ll accept nothing of value. We shall see.'},
  enid: {1:'The gardener saved my apple trees. Give him a curved blade for pruning and I’ll see he gets the first fruit.'},
  steward: {0:'A sword with a plain guard. The King’s door wardens have been known to strike a guest with the fancy ones by accident.'},
  edric: {0:'I desire a straight sword worthy of the oath hall. My steward will advise you against asking me to elaborate.'},
  abbess: {1:'An oath sword with a plain guard. The abbot is easily distracted, even during the swearing.'},
  aedan: {2:'A chestnut binding for the porter’s mace. His Grace believes one may break heads where one may not spill blood.'},
  cuthred: {0:'A knife with a plain guard. At the alms table folk notice if the last slice is thinner than the first.'},
  ewan: {1:'A straight knife. I mark the pilgrim road on sticks. If a man gets lost, it’s my door he comes knocking on.'},
  guthlac: {1:'A spear with a leaf head for the procession. Humble, mind, but finer than St Cuthman’s.'},
}

// The previous fitting can be one the smith chose freely. Use the actual
// receipt, even when the buyer has bought another kind of weapon since.
type Recollection = (weapon:string, fitting:string, before:string, after:string) => string
const remember:Record<keyof typeof personal,Recollection> = {
  osric: (weapon,fit,old,next) =>
    `The last ${weapon} had ${old}. Give this one ${next} and ${fit}. The lads at the mill can tell them apart that way.`,
  edwin: (weapon,fit,old,next) =>
    `I bought a ${weapon} with ${old} from you. For the far stable I’ll have ${next} and ${fit}.`,
  matthias: (weapon,fit,old,next) =>
    `The last ${weapon} you sold me had ${old}. Try ${next} and ${fit}. I’d like my buyers to have something to argue over.`,
  agnes: (weapon,fit,old,next) =>
    `The last ${weapon} had ${old}. My lord remembers it differently. Make this one with ${next} and ${fit} and we may both be right.`,
  mara: (weapon,fit,old,next) =>
    `My brother liked the ${weapon} with ${old}. I’d like ${next} and ${fit}. Let him guess which I paid more for.`,
  iven: (weapon,fit,old,next) =>
    `The ${weapon} I bought had ${old}. Give the relief ${next} and ${fit}. I want to know who’s on watch at a glance.`,
  wren: (weapon,fit,old,next) =>
    `If anyone asks, I bought a ${weapon} with ${old}. This one has ${next} and ${fit}. See the difference?`,
  nell: (weapon,fit,old,next) =>
    `I’ve had a ${weapon} with ${old} from you. Let’s see what ${next} and ${fit} will fetch at the fair.`,
  collector: (weapon,fit,old,next) =>
    `I’ve already bought a ${weapon} with ${old}. Find me ${next} and ${fit}. I do dislike an empty hook.`,
  wyn: (weapon,fit,old,next) =>
    `The ${weapon} for my loom had ${old}. Give me ${next} and ${fit} for the cutting table.`,
  ulf: (weapon,fit,old,next) =>
    `The last ${weapon} had ${old}. I’ll have ${next} and ${fit} for the other fold. Saves a walk when I fetch the wrong one.`,
  wulfric: (weapon,fit,old,next) =>
    `The ${weapon} on my tally had ${old}. Put ${next} and ${fit} on this one. I keep separate tallies for the two boats.`,
  cenric: (weapon,fit,old,next) =>
    `My last ${weapon} had ${old}. Give the lad ${next} and ${fit}. If he drops it overboard I’ll know whose it was.`,
  saewyn: (weapon,fit,old,next) =>
    `I bought a ${weapon} with ${old} for the loft. Give me ${next} and ${fit} for the one I take aboard.`,
  leof: (weapon,fit,old,next) =>
    `I took a ${weapon} with ${old} last time. Give me ${next} and ${fit} for the night watch. We share a rack.`,
}

const recall:Recollection = (weapon,fit,old,next) =>
  `The last ${weapon} you sold me had ${old}. This time I’d like ${next} and ${fit}.`
const tradeMemory:Record<string,Recollection> = {
  'Farm and woodland': (weapon,fit,old,next) =>
    `I’ve got the ${weapon} with ${old} at home. Give this one ${next} and ${fit} for the days I’m out in the fields.`,
  'Craft and labour': (weapon,fit,old,next) =>
    `Remember the ${weapon} with ${old}? I’ve drawn another with ${next} and ${fit}. Come here, I’ll show you.`,
  'Trade and travel': (weapon,fit,old,next) =>
    `The ${weapon} with ${old} caught a buyer’s eye. He wants ${next} and ${fit}. He can’t very well have mine.`,
  'Guard and levy': (weapon,fit,old,next) =>
    `I took the ${weapon} with ${old} on duty. Now the next watch wants one with ${next} and ${fit}.`,
  'Knights and fighters': (weapon,fit,old,next) =>
    `I’ve tried your ${weapon} with ${old}. I want to try ${next} and ${fit} before I decide which to carry.`,
  'Outlaws and rebels': (weapon,fit,old,next) =>
    `People remember the ${weapon} with ${old}. Give me ${next} and ${fit}. Let them find something else to talk about.`,
  'Court and household': (weapon,fit,old,next) =>
    `The ${weapon} with ${old} has been much admired. I want one with ${next} and ${fit}. One ought to tell them apart.`,
  'Church and charity': (weapon,fit,old,next) =>
    `The parish has seen the ${weapon} with ${old}. We’ve taken a collection for another, with ${next} and ${fit}.`,
}

function fitting(type:number, slot:number, part:number) {
  const style = partName(type,slot,part).toLowerCase()
  if (!style) return ''
  const name = slots[type][slot].toLowerCase()
  if (name === 'shaft') return 'a '+parseInt(style)+'-band shaft'
  if (name === 'crown') return 'a '+parseInt(style)+'-fluted crown'
  return (/^[aeiou]/.test(style) ? 'an ' : 'a ')+style+' '+name
}

// Reserve each shared opening for at most one purpose in its trade. Other
// speakers get their own catalogue or individual line. This is independent of the order
// in which the player opens books, and doesn't need a saved speech log.
const groups = new Map<string,Buyer['need'][]>()
for (const profile of profiles.values()) {
  if (Object.hasOwn(personal,profile.id)) continue
  for (const need of profile.needs) {
    const key = profile.category+need.type
    if (!groups.has(key)) groups.set(key,[])
    groups.get(key)!.push(need)
  }
}

export function customerLine(seed:number, buyer:Buyer, need:Buyer['need'], change?:CustomerRequest['contrast']) {
  const profile = profiles.get(buyer.id)
  if (!profile) return need.line
  const {type,slot,part} = need
  const index = profile.needs.findIndex(n => n.type === type && n.slot === slot && n.part === part)
  if (index < 0) return need.line

  const id = buyer.id as keyof typeof personal
  const own = Object.hasOwn(personal,id) ? personal[id][index] : undefined
  const purchases = buyer.sale ? 1+(buyer.repeats?.length ?? 0) : 0
  const round = Math.floor(purchases / (buyer.laterNeeds ? buyer.laterNeeds.length+1 : profile.needs.length))
  // Four ordinary readings and one memory of a previous purchase. Any
  // stride from 1 to 4 visits all five before repeating a reading.
  const offset = (openingLine(seed,id,4)+index) % 4
  let start = offset
  if (!own) {
    const key = profile.category+type
    const group = groups.get(key)!
    const size = Math.max(4,group.length)
    const position = (group.indexOf(profile.needs[index])+openingLine(seed,key,size)) % size
    start = position < 4 ? position : individual[id]?.[index] ? offset % 2 : 0
  }
  const choice = (start+round*(own ? 1 : offset+1)) % 5
  if (!choice) return need.line
  const fit = fitting(type,slot,part)
  if (choice === 1 && individual[id]?.[index]) return individual[id][index]!
  if (choice < 4) return own?.[choice-1] ?? readings(profile.category,type)?.[choice-1](fit) ?? need.line
  if (change) {
    const prior = contrastPurchase(buyer,change)
    if (prior?.type === type && prior.parts) {
      const old = fitting(type,change.slot,prior.parts[change.slot])
      const next = fitting(type,change.slot,change.part)
      const weapon = types[type].toLowerCase()
      if (old && next) {
        if (own) return remember[id](weapon,fit,old,next)
        return (tradeMemory[profile.category] ?? recall)(weapon,fit,old,next)
      }
    }
  }
  return need.line
}
