// Development pages use the career bundle and start at the requested brief.
const fs = require('node:fs')
const { career } = require('./career-fixture.cjs')
const html = fs.readFileSync('index.html', 'utf8')
function writeDemo(name, data) {
  const seed = `<script type="application/json" id="commissionDemo" data-name="${name}">${JSON.stringify(data)}</script>`
  fs.writeFileSync('dist/' + name + '.html', html.replace('</head>', seed + '</head>'))
}
for (const [name, count] of [['last-crossing', 1], ['first-light', 2]]) {
  const data = career()
  Object.assign(data, { count, skill: count, version: 14 })
  Object.assign(data.shop, { xp: 120, end: 2, stamina: 120, stock: [6, 2, 5, 0, 4, 0, 0, 0, 0] })
  data.shop.parts = data.shop.parts.map(row => row.map(() => [1]))
  data.mail = {day:1,letters:[{index:count,day:1}]}
  writeDemo(name, data)
  if (name === 'first-light') {
    // The same offer with an archived sword for the player to identify.
    data.shop.serial = 2
    data.trust = {mara:2}
    data.shop.shift.rep = 2
    data.archive.push({
      id:2, orderId:'letter-1', patronId:'mara', regionId:'river-gate',
      client:'Lady Mara', title:'Last Crossing', type:0, parts:[1,1,1,1],
      m:16, initials:'', f:2, quality:'Common', paid:101, gain:1, referral:true, trustGain:2, standing:2,
      verdict:'I’ll recommend you to Quartermaster Iven.',
    })
    writeDemo('recommended', data)

    // Sessions 16–18. Start with enough stock to try either introduction
    // and the actual handover. No decision, payment or report is pre-set.
    const piece = (id, type, parts, value) => ({
      id, type, parts, value, m:16, initials:'', f:0, material:4, tier:1,
      name:type ? 'Common Dagger' : 'Common Sword', quality:'Common', wear:.43,
      results:Object.fromEntries(['hammer','quench','grind'].map(key =>
        [key, {score:90, disposition:'continue', reasons:[]}])),
    })
    const plan = [91,1.25,11,.138]
    data.silver = 10
    data.shop.serial = 5
    data.shop.stock[4] = 0
    data.shop.items = [
      {...piece(3,0,[1,6,6,6],85), plan:{intent:1,values:plan}, finished:{values:plan,temper:90}},
      piece(4,3,[1,6,1,1],19), piece(5,3,[1,6,6,1],19),
    ]
    writeDemo('wharf',data)
  }
}

// One tab-local career per playtest. Smithing 57 unlocks the shortest
// Tier IV window. Use identical Tier I parts on the six other pages.
for (const level of [12, 22, 37, 52, 62, 57, 100]) {
  const data = career()
  Object.assign(data, {version:14, count:1, skill:1})
  Object.assign(data.shop, {xp:level * 10, end:level > 75 ? 3 : 2, stamina:120})
  data.mail = {day:1,letters:[{index:1,day:1}]}
  writeDemo('proficiency-' + level, data)
}
