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
  writeDemo(name, data)
}

// One tab-local career per playtest. Smithing 57 unlocks the shortest
// Tier IV window. Use identical Tier I parts on the six other pages.
for (const level of [12, 22, 37, 52, 62, 57, 100]) {
  const data = career()
  Object.assign(data, {version:14, count:1, skill:1})
  Object.assign(data.shop, {xp:level * 10, end:level > 75 ? 3 : 2, stamina:120})
  writeDemo('proficiency-' + level, data)
}
