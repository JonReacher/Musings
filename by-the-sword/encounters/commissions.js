import { fightReply } from './feedback.js'
const moves = ['counter', 'reach', 'break', 'feint']
import { clamp, round, abs, min, max, sqrt } from './math.js'
const types = ['Knight', 'Rebel', 'Townsperson'],
  places = ['Marl Ford', 'Blackthorn Wood', 'Tanners’ Lane'],
  titles = ['Counterattack', 'Long reach', 'Break guard', 'Quick changes']
const jobs = [
  [
    'Sir Aldred',
    'Will Fen',
    0,
    1,
    1,
    1,
    0,
    2,
    73,
    62,
    'A six-flanged head on an ash haft, with a leather grip. I need enough weight up front to knock a buckler aside.',
    'Edwin, his squire',
    1,
  ],
  [
    'Sir Hugh',
    'Sir Beran',
    0,
    0,
    0,
    0,
    0,
    0,
    39,
    81,
    'A blunted blade, a straight guard and a wheel pommel. I want to strike back before Beran can get his shield up.',
    'The marshal',
    2,
  ],
  [
    'Adam Cooper',
    'Hugh the Red',
    2,
    1,
    2,
    0,
    1,
    1,
    55,
    49,
    'A long blade with a straight guard and a leather grip. If trouble finds me on my walk home, I want to keep it at arm’s length.',
    'A watchman',
    3,
  ],
  [
    'Wat Miller',
    'Sir Reynold',
    1,
    0,
    1,
    0,
    1,
    3,
    71,
    68,
    'A light sword with a wheel pommel and a short grip. I’ll show him a high cut, then go under his shield.',
    'His brother Ned',
    4,
  ],
  [
    'Sir Tobin',
    'Sir Martin',
    0,
    0,
    0,
    0,
    0,
    3,
    76,
    69,
    'A blunt tournament blade with a wheel pommel and a straight guard. I need to change direction in the middle of a cut.',
    'The marshal',
    5,
  ],
  [
    'Simon the Carter',
    'Ralph Ward',
    2,
    2,
    2,
    1,
    0,
    0,
    51,
    54,
    'An ash haft with a small flanged head and a leather grip. I need to swing back quickly after a block.',
    'The innkeeper',
    6,
  ],
  [
    'Ned Clay',
    'Robert Pike',
    1,
    2,
    1,
    1,
    0,
    2,
    59,
    59,
    'Six iron flanges and a stout ash haft. I need to hit hard enough to put his guard out of the way.',
    'A woodcutter',
    7,
  ],
  [
    'Sir Oswin',
    'Sir Giles',
    0,
    0,
    0,
    0,
    0,
    1,
    68,
    67,
    'A long, rebated blade with a straight crossguard and a wheel pommel. I want to reach his sword arm from a step away.',
    'The marshal',
    0,
  ],
].map(([name, opp, role, foe, set, mace, other, request, skill, rival, quote, witness, next]) => ({
  name,
  opp,
  role,
  foe,
  set,
  mace,
  other,
  request,
  skill,
  rival,
  quote,
  witness,
  next,
}))
// Estimate the second moment at the centre of mass from the length and
// family. Translate to the hand with the parallel-axis theorem. Gameplay
// calibration uses a broader distribution for a mace's haft and crown.
function inertia(mace, [length, mass, balance]) {
  const radius = balance / 100 + (mace ? 0 : .074)
  const span = (length - (mace ? 10 : 0)) / 100
  return Number((mass * (radius ** 2 + (mace ? .17 : .092) * span ** 2)).toFixed(3))
}
const presets = [
    [[77, 1.1, 8], [91, 1.25, 11], [83, 1.44, 15], [76, 1.04, 7]],
    [[60, 1.05, 24], [73, 1.21, 31], [67, 1.36, 33], [57, .97, 22]],
  ].map((family, mace) => family.map(p => [...p, inertia(mace, p)])),
  fields = ['Blade length', 'Mass', 'Balance', 'Inertia'],
  units = ['cm', 'kg', 'cm', 'kg·m²'],
  digits = [0, 2, 0, 3],
  steps = [1, 0.01, 1, 0.001],
  tolerance = [
    [5, 0.13, 3, 0.038],
    [5, 0.15, 5, 0.057],
  ]
const roundN = (x, n = 0) => Number(x.toFixed(n)),
  value = (x, i) => x.toFixed(digits[i]) + ' ' + units[i],
  weap = (m, s = 0) => (m ? 'Mace' : s ? 'Sword' : 'Blunt sword'),
  nameOf = (j, i) => (i === 0 ? (j.mace ? 'Overall length' : 'Blade length') : fields[i])
function limits(m, p) {
  const [l, w, b] = p
  const mid = m
    ? w * (0.31 * ((l - 10) / 100) ** 2 + 0.36 * (b / 100) ** 2 + 0.016)
    : w * (0.105 * (l / 100) ** 2 + 0.012 + 0.26 * (b / 100 - 0.075))
  return [
    m ? [53, 76] : [68, 94],
    m ? [0.88, 1.6] : [0.94, 1.58],
    m ? [18, 38] : [6, 18],
    [roundN(mid * 0.68, 3), roundN(mid * 1.4, 3)],
  ]
}
function clean(m, p) {
  const a = p.map((x, k) => roundN(clamp(x, ...limits(m, p)[k]), digits[k]))
  a[3] = clamp(a[3], ...limits(m, a)[3])
  return a
}
function forgeResult(j, plan, flags) {
  const [a, b, c, q, g] = flags,
    m = j.mace
  const hit = (a + b + c) / 3,
    err = (abs(a) + abs(b) + abs(c)) / 3,
    quality = round(100 * (1 - err * 0.4 - abs(q) * 0.29 - abs(g) * 0.31))
  const [l, w, bal, I] = plan
  const spec = clean(m, [
    l + hit * (m ? 5 : 7) - abs(q),
    w + 0.185 * g - 0.055 * abs(q),
    bal + (m ? 5 : 3.8) * g + a - c * 0.68,
    I + (m ? 0.057 : 0.036) * g + hit * 0.023 - 0.009 * abs(q),
  ])
  return { p: spec, quality, temper: round(100 * (1 - abs(q))) }
}
function profile(role, mace, p) {
  return { role, mace, p, arm: mace ? p[0] / 100 - 0.11 : p[0] / 100 + 0.074 }
}
// Career measurements already include the effects of the smith's work.
// Only the five-action demo adds an abstract craftsmanship modifier.
function handling(m, [l, w, b, I], craft = 100) {
  const recovery = round(
    174 +
      162 * sqrt(I / (m ? 0.116 : 0.086)) +
      47 * (w - 1.1) +
      2.8 * (b - (m ? 24 : 8)) +
      0.72 * (100 - craft),
  )
  const force = w * sqrt(b / (m ? 31 : 12)) * (0.78 + 0.0022 * craft),
    reach = l - (m ? 68 : 86)
  const nimble = recovery <= (m ? 383 : 372),
    heavy = force >= (m ? 1.23 : 1.36),
    long = reach >= 0,
    quick = recovery <= (m ? 349 : 339)
  return { recovery, force, reach, nimble, heavy, long, quick }
}
function simulate(orderId, plan, finished) {
  const j = jobs[orderId],
    m = j.mace,
    made = finished || { p: plan, quality: 100, temper: 100 },
    p = made.p
  const miss = (arr) =>
    p.reduce((sum, x, k) => sum + min(1.0, (abs(x - arr[k]) / tolerance[m][k]) * 0.5), 0) / 4
  const fit = 1 - miss(presets[m][j.request]),
    craft = made.quality,
    req = j.request
  const { recovery, force, reach, nimble, heavy, long, quick } = handling(m, p, craft)
  const primary = [nimble, long, heavy, quick][req]
  const advantage = j.skill - j.rival + 15 * (fit - 0.62) + 0.28 * (craft - 74) + (primary ? 8 : -9)
  const win = advantage >= 0
  const technique = primary ? req : heavy ? 2 : quick && !m ? 3 : long ? 1 : 0
  const tech = win ? moves[technique] : moves[[1, 3, 2, 0, 0, 1, 0, 2][orderId]]
  const other = j.other ? [65, 1.23, 29, 0.189] : [86, 1.24, 11, 0.132]
  const wear = round((100 - made.temper) * 0.29 + (100 - craft) * 0.12 + 3)
  const good = primary && fit > 0.64 && craft >= 61
  const reward = max(0, round((fit - 0.36) * 4 + (craft - 48) * 0.041 + (primary ? 2 : 0) + (win ? 1 : 0)))
  const referral = good && reward >= 4
  return {
    set: j.set,
    men: [profile(j.role, m, p), profile(j.foe, j.other, other)],
    win,
    tech,
    fit,
    craft,
    req,
    recovery,
    force,
    reach,
    primary,
    nimble,
    heavy,
    long,
    quick,
    wear,
    good,
    reward,
    referral,
  }
}
function describe(orderId, intent, a) {
  const j = jobs[orderId],
    m = j.mace,
    dead = !a.win && j.set !== 0
  let report = a.primary
    ? [
        'I could bring it straight back after a block.',
        j.set
          ? 'I reached him before he could get in close.'
          : 'I caught his sword arm before he could reach me.',
        'One good blow knocked his guard aside.',
        'I showed him a high cut and changed direction before he saw it coming.',
      ][j.request]
    : [
        'By the time I could swing back, his shield was in the way.',
        'I had to take another step to reach him.',
        'I hit his guard hard and barely moved it.',
        'It was slow to turn. He saw the low cut coming.',
      ][j.request]
  if (dead)
    report = a.primary
      ? [
          'He got a quick return in, but the next blow caught him.',
          'He kept the man at a distance until he slipped past the point.',
          'He knocked the guard aside, then left himself open.',
          'He changed his cut quickly, but the other man saw through it.',
        ][j.request]
      : [
          'He could not get it back up in time.',
          'He stepped too close trying to reach the other man.',
          'His blow bounced off the guard and left him open.',
          'The blade turned too slowly to get past the shield.',
        ][j.request]
  else if (!a.win)
    report += a.primary
      ? a.tech === 'feint'
        ? ' I fell for his feint. That was my fault.'
        : ' I left myself open. That was my fault.'
      : ' I lost the deciding point.'
  else if (a.primary && a.wear > 18) report += m ? ' The head took a dent.' : ' The edge picked up a nick.'
  else if (a.win && a.primary && j.request === 2)
    report += a.nimble ? ' It came back easily, too.' : ' I needed both feet planted to swing it again.'
  else if (a.win && a.primary && j.request === 1 && !a.nimble)
    report += ' I felt that extra length when I tried to turn it.'
  else if (a.win && !a.primary)
    report +=
      ' ' +
      {
        counter: 'I had to wait and hit back.',
        reach: 'The extra reach saved me.',
        break: 'I had to knock his guard away.',
        feint: 'A feint got me through.',
      }[a.tech]
  else if (a.win && j.set && a.primary) report += ' That saved my life.'
  let stats = [
    [
      m ? 'Return swing' : 'Return after a block',
      (a.recovery / 1000).toFixed(2) + ' s · ' + (a.nimble ? 'Quick' : 'Slow'),
      a.nimble,
    ],
    ['Reach', a.long ? 'Kept distance' : 'Had to close', a.long],
    ['Against a shield', a.heavy ? 'Moved it aside' : 'Little impact', a.heavy],
    ['Changing direction', a.quick ? 'Easy' : 'Sluggish', a.quick],
    [m ? 'Mace head' : 'Blade', a.wear <= 18 ? 'Held up' : m ? 'Dented' : 'Nicked', a.wear <= 18],
  ]
  const order = [intent, intent === j.request ? [1, 0, 0, 2][intent] : j.request, 4]
  const audience = dead
    ? 'the men who rode with him'
    : !j.set
      ? 'the other knights'
      : ['my men', 'the others in camp', 'the men at the market'][j.role]
  report = fightReply(report, a.reward, a.referral ? jobs[j.next].name : null, audience)
  return { speaker: dead ? j.witness : j.name, report, stats: order.map((i) => stats[i]), dead }
}

export {
  types,
  places,
  titles,
  jobs,
  presets,
  inertia,
  steps,
  roundN,
  value,
  weap,
  nameOf,
  limits,
  clean,
  forgeResult,
  profile,
  handling,
  simulate,
  describe,
}
