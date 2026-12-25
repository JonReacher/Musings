// Start each speaker at a different point in their lines without consuming a
// world or forge roll. A career without a customer seed keeps its opening.
export function openingLine(seed:number | undefined, speaker:string, count:number) {
  if (seed == null) return 0
  let n = seed
  for (const c of speaker) n = Math.imul(n ^ c.charCodeAt(0), 16777619)
  return ((n ^ (n >>> 16)) >>> 0) % count
}

// Each group has its own reasons for buying the same weapon. The numbers in
// these rows are smithy family IDs. Use the selected part, never a second roll.
type Reading = (fit:string) => string
const voices:Record<string,Partial<Record<number,Reading[]>>> = {
  'Farm and woodland': {
    5: [
      fit => `A knife with ${fit}. I cut baling twine all day and sharpen the knife all evening.`,
      fit => `Put ${fit} on my knife. I want to know it by touch before the sun comes up.`,
      fit => `The old knife went into the hayrick. Give the new one ${fit}.`,
    ],
    1: [
      fit => `An axe with ${fit}. The hens have finally earned their keep. I sold the eggs to buy it.`,
      fit => `Frost took the old axe and there’s a winter’s wood still standing. I’ll have ${fit} on this one.`,
      fit => `An axe with ${fit} for the door. There’s been men on the drove road again.`,
    ],
    2: [
      fit => `A spear with ${fit} for that boar in the turnips. I only mean to ask him once.`,
      fit => `I want ${fit} on my spear. I’d rather not learn what a wolf’s breath smells like.`,
      fit => `A spear with ${fit}. The dogs will find the boar. After that they seem to think it’s my turn.`,
    ],
    3: [
      fit => `A knife with ${fit}. I’ve had the silver ready since the pig went to market.`,
      fit => `A knife with ${fit} for bread, twine and toenails. Not in that order, I promise.`,
      fit => `I’ll have ${fit} on my knife. Every soul in the parish wants one thing their neighbour hasn’t got.`,
    ],
  },
  'Craft and labour': {
    5: [
      fit => `I need a bench knife with ${fit}. The last one took a little of my bench with every cut.`,
      fit => `A knife with ${fit}, please. I spend half my time sharpening the old one.`,
      fit => `Make mine a knife with ${fit}. The apprentice can have the old one.`,
    ],
    0: [
      fit => `A sword with ${fit}. Let the folk who come into the yard after dark find out I’ve a trade besides my own.`,
      fit => `I’d like ${fit} on the sword. Every hand in the shop will be along to see your work.`,
      fit => `I know a good join when I see one. A sword with ${fit}, please.`,
    ],
    1: [
      fit => `An axe with ${fit}, like the one I’ve drawn on this offcut. Yes, that’s an axe.`,
      fit => `I’ll take ${fit} on the axe. I can tell a bad quench by the ring. No offence. It’s a habit.`,
      fit => `An axe with ${fit}. I’ve an apprentice who thinks every job is a job for a hammer.`,
    ],
    3: [
      fit => `A knife with ${fit} for the bench. If the edge turns by midweek, I don’t eat by Sunday.`,
      fit => `A knife with ${fit}. My apprentice dropped the old one down the well. I’m thinking of a chain. For the apprentice.`,
      fit => `I work by the window till the light goes. Give me ${fit} on the knife and an edge I can trust by feel.`,
    ],
    4: [
      fit => `A mace with ${fit}. There’ll be more craftsmen looking at it than you’d think.`,
      fit => `Give it ${fit}. A man with a mace gets a good deal more room in a crowd than an honest tradesman.`,
      fit => `A mace with ${fit}. I’d sooner pay a smith than explain to the guild where the money went.`,
    ],
  },
  'Trade and travel': {
    0: [
      fit => `A sword with ${fit}. A sound blade at the scales does wonders for a man’s arithmetic.`,
      fit => `I want ${fit} on the sword. The road to market isn’t what it was.`,
      fit => `A sword with ${fit}. If it catches an eye across the fair, all the better.`,
    ],
    1: [
      fit => `An axe with ${fit}. I’d like to open a crate without selling the contents as kindling.`,
      fit => `Give me ${fit} on the axe. I know exactly what a broken wheel costs a day.`,
      fit => `An axe with ${fit}, please. There’s always a use for an axe before I’ve even unpacked.`,
    ],
    2: [
      fit => `A spear with ${fit}. One good point at the head of a load saves a deal of bargaining.`,
      fit => `I want a spear with ${fit} to guard the goods. That load’s worth a year of my life.`,
      fit => `A spear with ${fit}. A thief ought to have time to reconsider before he gets near the goods.`,
    ],
    3: [
      fit => `A dagger with ${fit} for the road. For bread, naturally. Very dangerous bread.`,
      fit => `I want ${fit} on the knife. The last one sold twice before I got to use it.`,
      fit => `A knife with ${fit}. Your price sounds very reasonable for two. Ah. Just the one then.`,
    ],
    4: [
      fit => `A mace with ${fit}. Sturdy enough to discourage thieves, I hope, and ugly enough to keep.`,
      fit => `Give me ${fit} on the mace. Plenty of men want a share of the takings and few want to work for it.`,
      fit => `A mace with ${fit} for the road. I’d like my purse to arrive with me for a change.`,
    ],
  },
  'Guard and levy': {
    0: [
      fit => `A sword with ${fit}. Plain work suits me so long as I’m the one walking home.`,
      fit => `Give me ${fit} on the sword. The last one bent on a shield rim. The man holding it isn’t here to complain, so I am.`,
      fit => `I’ll take a sword with ${fit}. It’s mostly carrying, until it very much isn’t.`,
    ],
    1: [
      fit => `An axe with ${fit}. If there’s a tree down I can clear it. If there’s a man behind it, so much the better.`,
      fit => `Give the axe ${fit}. There’s never a woodman to hand when the watch fire sinks.`,
      fit => `An axe with ${fit}. I want them to see it and reconsider their afternoon.`,
    ],
    2: [
      fit => `A spear with ${fit}. I’d like to meet a horseman while he’s still over there.`,
      fit => `Give it ${fit}. A sentry with a spear can mind a gate twice his width.`,
      fit => `A spear with ${fit}. Make it easy to spot above a crowd. I’m tired of shouting.`,
    ],
    3: [
      fit => `A dagger with ${fit} for when the sword’s gone. I hope you’ve wasted your time.`,
      fit => `I’ll have ${fit} on my knife. On watch I cut a hundred crusts for every cord.`,
      fit => `A knife with ${fit}. I’m forever lending mine to the relief and borrowing it back again.`,
    ],
    4: [
      fit => `A mace with ${fit} for the gate. If a man falls I’d like him to stay for supper in the cells.`,
      fit => `I’ll have ${fit} on the mace. Mail turns an edge. I want him to feel it anyway.`,
      fit => `A mace with ${fit}. A man generally remembers his manners when he sees one.`,
    ],
  },
  'Knights and fighters': {
    0: [
      fit => `A sword with ${fit}. The last fellow recited a verse before we crossed blades. I never heard the end of it.`,
      fit => `I’ll have ${fit} on the sword. Let the other fellow see what he’s up against.`,
      fit => `A sword with ${fit}. The first pass tells me all I need to know about a smith.`,
    ],
    1: [
      fit => `An axe with ${fit}. My shoulder knows what a day’s march costs, even if my captain doesn’t.`,
      fit => `I want ${fit} on the axe. My opponent’s fond of hiding behind a wooden shield.`,
      fit => `An axe with ${fit}. Between bouts there’s still a fire to lay and a camp to strike.`,
    ],
    2: [
      fit => `A spear with ${fit}. Let him try to get close enough to tell me his name.`,
      fit => `I’ll take ${fit} on the spear. A straight run at a mounted man is quite enough excitement for me.`,
      fit => `A spear with ${fit}. I want my friends to pick me out before my enemies do.`,
    ],
    3: [
      fit => `A dagger with ${fit}. When the sword’s in the mud, nobody asks what happened to good form.`,
      fit => `Make me a dagger with ${fit}. A bout is short. Cutting the straps off a battered shield takes all evening.`,
      fit => `A dagger with ${fit}. I’ve won more wagers with a knife than I ever did with a sword.`,
    ],
    4: [
      fit => `Mail turns an edge. Give me a mace with ${fit} and I’ll make him feel it anyway.`,
      fit => `A mace with ${fit} for my next bout. I mean to win and be seen doing it.`,
      fit => `I want ${fit} on the mace. Even the back row ought to hear the first blow.`,
    ],
  },
  'Outlaws and rebels': {
    0: [
      fit => `A sword with ${fit}, like a thane’s man carries. It helps to look as if I belong.`,
      fit => `I want ${fit} on the sword. The fellow who’s looking for me carries a sword and I’d hate to be rude.`,
      fit => `A sword with ${fit}. The reeve’s men buy here too, don’t they? I’ll see myself out.`,
    ],
    1: [
      fit => `An axe with ${fit} for the greenwood. Most nights it’ll only meet trees.`,
      fit => `An axe with ${fit}. It’s for opening a chest. Lost the key. Dreadfully careless of me.`,
      fit => `Give it ${fit}. All the world sees an honest woodcutter when you’ve an axe on your shoulder.`,
    ],
    2: [
      fit => `A spear with ${fit}. From a distance it might pass for a walking staff. Quite a distance.`,
      fit => `I’ll have ${fit} on the spear. My lads should know where to rally if it all goes wrong.`,
      fit => `A spear with ${fit}. We’ve a narrow crossing to mind and no great love for the reeve’s horses.`,
    ],
    3: [
      fit => `A dagger with ${fit}. Small enough to hide in a boot and big enough to matter.`,
      fit => `A knife with ${fit}. You’ll see the silver when I see the knife. If you see me after that, you didn’t.`,
      fit => `Give me ${fit} on the dagger. I lost the last one somewhere awkward.`,
    ],
    4: [
      fit => `A mace with ${fit}. Quieter than you’d think if the fellow isn’t wearing a helmet.`,
      fit => `I’ll take ${fit} on the mace. The reeve’s man carries one and everybody steps aside for him.`,
      fit => `A mace with ${fit}. If anybody asks, I’m here about a frying pan.`,
    ],
  },
  'Court and household': {
    0: [
      fit => `A sword with ${fit} as a peace offering. It must be splendid and it must not look eager.`,
      fit => `I want ${fit} on the sword. A flaw in a treaty blade will be read abroad as a message.`,
      fit => `A sword with ${fit}. The court has nothing to do all morning but look at it.`,
    ],
    1: [
      fit => `An axe with ${fit} for the household. The hearth consumes a small forest at every feast.`,
      fit => `An axe with ${fit}. The steward accounts for every log and none of the work of splitting it.`,
      fit => `I’ll have ${fit} on the axe. We lose a remarkable number of tools when the household moves.`,
    ],
    2: [
      fit => `A spear with ${fit} for the hunt. Last season’s boar escaped. I still hear about it at supper.`,
      fit => `I require ${fit} on the spear. A guard at the door is the first thing a guest sees.`,
      fit => `A spear with ${fit} for the procession. If it bows in the wind, pray do not be found.`,
    ],
    3: [
      fit => `A dagger with ${fit}. The bearer speaks for the house. Our visitors may need reminding.`,
      fit => `I’d like ${fit} on the dagger. Everyone at the high table will want to know who made it.`,
      fit => `A dagger with ${fit}. A small gift is often remembered longer than a grand speech.`,
    ],
    4: [
      fit => `A mace of office with ${fit}. The bearer should carry it all day and never need to use it.`,
      fit => `I desire ${fit} on the mace. The ushers have never struck anyone, though they have longed to.`,
      fit => `A mace with ${fit}. Impressive enough for court, since no one is to be hit with it.`,
    ],
  },
  'Church and charity': {
    0: [
      fit => `An oath sword with ${fit}. Let there be nothing on it a soul would be ashamed to kiss.`,
      fit => `A sword with ${fit}. Humble enough for the abbey, and finer than St Cuthman’s.`,
      fit => `I want ${fit} on the sword. It’ll be held aloft while we sing. Our longest hymn, I fear.`,
    ],
    1: [
      fit => `An axe with ${fit}. A cold hearth makes poor company for a traveller.`,
      fit => `Give me ${fit} on the axe. An hour’s splitting before matins does wonders for the appetite.`,
      fit => `An axe with ${fit}. Our roof leaks, and so far prayer has only moved the drip.`,
    ],
    2: [
      fit => `A processional spear with ${fit}. It must be humble and also finer than St Cuthman’s.`,
      fit => `A spear with ${fit}. A pilgrim should be able to see the head of the procession from the tail.`,
      fit => `Give the spear ${fit}. A little iron lends weight to a blessing on a lonely road.`,
    ],
    3: [
      fit => `A knife with ${fit}. At our table the last slice ought to be as thick as the first.`,
      fit => `Give me ${fit} on the knife. I cut a great many crusts for folk who haven’t the teeth for them.`,
      fit => `A knife with ${fit}. Our old one makes a penance of peeling an apple.`,
    ],
    4: [
      fit => `A mace with ${fit}. His Grace says it’s lawful to break heads where one may not spill blood. So he tells me.`,
      fit => `Give the mace ${fit}. Our porter has a very gentle voice and very little luck with it.`,
      fit => `A mace with ${fit} for the gate. I pray we’ll only use it to knock.`,
    ],
  },
}

export function readings(category:string, type:number) {
  return voices[category]?.[type]
}
