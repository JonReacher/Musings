// Adjacent kingdoms share the same inked boundary, traced in opposite directions.
// The edges stay registered with the coastline even on narrow screens.
export const provinces = {
  'Bastards Haven': ['#531f38', 'a b e f h g'],
  Eorlstan: ['#4b92d5', 'b c r d e'],
  Stanburh: ['#9473ca', 'g h k l m n'],
  'Ashwold Keep': ['#f8ad21', 'e d i j k h f'],
  Dunstanmere: ['#aa68bc', 'd r s t u j i'],
  Thorncastel: ['#26ad76', 'r A B J C s'],
  Brackenford: ['#20a09c', 'l k j o p q v m'],
  Thornburh: ['#76b849', 'j u w x p o'],
  Acworth: ['#e2464d', 'u t s C D E F x w'],
  Oakhaven: ['#e8803c', 'n m v q G H'],
  Wulfhamstead: ['#daa128', 'q p x F I G'],
  Hrafnaburh: ['#6465c9', 'E D C J K I F'],
}
const vertices = {
  a: [0, -20],
  b: [698, -20],
  c: [1170, -20],
  d: [931, 209],
  e: [689, 203],
  f: [636, 263],
  g: [-10, 226],
  h: [538, 294],
  i: [888, 280],
  j: [822, 423],
  k: [572, 399],
  l: [445, 434],
  m: [409, 628],
  n: [-10, 613],
  o: [576, 501],
  p: [605, 634],
  q: [496, 703],
  r: [1125, 174],
  s: [1134, 493],
  t: [1027, 458],
  u: [892, 480],
  v: [441, 677],
  w: [828, 554],
  x: [797, 641],
  A: [1596, 160],
  B: [1596, 549],
  C: [1171, 620],
  D: [1150, 643],
  E: [1101, 670],
  F: [889, 721],
  G: [464, 1012],
  H: [-10, 1012],
  I: [1002, 1012],
  J: [1596, 601],
  K: [1596, 1012],
}
export function drawTerritories(realms) {
  const NS = 'http://www.w3.org/2000/svg'
  const boundaries = new Map()
  function edge(a, b) {
    if (a > b) return edge(b, a).slice().reverse()
    const id = a + b
    if (!boundaries.has(id)) {
      let seed = a.charCodeAt(0) * 5569 + b.charCodeAt(0) * 5791
      function divide([x, y], [X, Y]) {
        if (Math.hypot(X - x, Y - y) < 10)
          return [
            [x, y],
            [X, Y],
          ]
        seed = (seed * 16807) % 2147483647
        const n = (seed / 2147483647 - 0.5) * 0.28
        const mid = [(x + X) / 2 + (Y - y) * n, (y + Y) / 2 - (X - x) * n]
        return [...divide([x, y], mid).slice(0, -1), ...divide(mid, [X, Y])]
      }
      boundaries.set(id, divide(vertices[a], vertices[b]))
    }
    return boundaries.get(id)
  }
  for (const [name, [color, outline]] of Object.entries(provinces)) {
    const keys = outline.split(' ')
    const points = keys.flatMap((a, i) => edge(a, keys[(i + 1) % keys.length]).slice(0, -1))
    const shape = document.createElementNS(NS, 'path')
    shape.setAttribute(
      'd',
      'M' + points.map((pair) => pair.map((x) => x.toFixed(1)).join(' ')).join('L') + 'Z',
    )
    shape.setAttribute('fill', color)
    shape.style.setProperty('--ink', color)
    shape.dataset.realm = name
    realms.append(shape)
  }
  for (const points of boundaries.values()) {
    const line = document.createElementNS(NS, 'polyline')
    line.setAttribute('points', points.map((p) => p.join(',')).join(' '))
    realms.append(line)
  }
}
export const parchment = (n, red) => {
  const id = 'shade' + n.replaceAll(' ', '')
  const c = red
    ? ['#54100c', '#a72317', '#c63c25', '#7b1610', '#ffdf88', '#761d10']
    : ['#8a4b22', '#e7b773', '#ffebbe', '#cf8943', '#633116', '#c48d4c']
  return `<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${c[3]}"/><stop offset=".11" stop-color="${c[2]}"/><stop offset=".29" stop-color="${c[red ? 1 : 2]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${c[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${c[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${id})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${c[4]}" stroke-width="1" opacity=".8"/>
 </svg>`
}
