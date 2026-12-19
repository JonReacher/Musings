// Development pages use the career bundle and start at the requested brief.
const fs = require('node:fs')
const { career } = require('./career-fixture.cjs')
const html = fs.readFileSync('index.html', 'utf8')
for (const [name, count] of [['last-crossing', 1], ['first-light', 2]]) {
  const data = career()
  Object.assign(data, { count, skill: count, version: 14 })
  Object.assign(data.shop, { xp: 120, end: 2, stamina: 120, stock: [6, 2, 5, 0, 4, 0, 0, 0, 0] })
  data.shop.parts = data.shop.parts.map(row => row.map(() => [1]))
  const seed = `<script type="application/json" id="commissionDemo" data-name="${name}">${JSON.stringify(data)}</script>`
  fs.writeFileSync('dist/' + name + '.html', html.replace('</head>', seed + '</head>'))
}
