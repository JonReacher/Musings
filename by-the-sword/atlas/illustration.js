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
// The device and field travel together when two crowns unite. The
// crossed blades of Bastards Reach keep their original black flag.
const devices = {
  Acworth: 'M12 12H31V15H12ZM20 9H23V24H20Z',
  Wulfhamstead: 'M11 14L16 10L22 16L28 11L33 15L22 25Z',
  Thorncastel: 'M13 20L11 10L17 15L22 8L27 15L33 11L30 21ZM13 22H30V24H13Z',
  Hrafnaburh: 'M10 11L19 14L22 11L31 11L26 15L33 20L24 18L19 24L14 23L18 17Z',
  Thornburh: 'M22 8L30 17L22 25L14 17Z',
  Brackenford: 'M10 13Q16 8 22 13T34 13V17Q28 22 22 17T10 17ZM10 19Q16 14 22 19T34 19V22Q28 27 22 22T10 22Z',
  Dunstanmere: 'M13 10H17V23H13ZM21 10H25V24H21ZM29 12H33V23H29Z',
  Stanburh: 'M11 22V11H16V14H20V10H25V14H29V11H34V22H25V17H20V22Z',
  Eorlstan: 'M11 17H19L22 8L25 17H34L26 20L29 26L22 22L15 26L18 20Z',
  'Ashwold Keep': 'M12 12L17 9L32 21L28 24ZM13 21L28 9L32 13L17 24Z',
  Oakhaven: 'M22 8L31 17H27L33 22H24V25H20V22H11L17 17H13Z',
}
export function banner(crown) {
  return `<svg class="royal-flag" viewBox="0 0 54 47" aria-hidden="true">
    <path d="M4 45V4" stroke="#492913" stroke-width="3"/>
    <circle cx="4" cy="4" r="3" fill="#ffdf88" stroke="#492913"/>
    <path d="M5 6Q15 3 29 7T51 6L42 17L50 28Q39 31 27 27T5 27Z" fill="${provinces[crown][0]}" stroke="#462512" stroke-width="1.8"/>
    <path d="${devices[crown]}" fill="#fff2ba" stroke="#472817" stroke-width="1"/>
  </svg>`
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
// Realm names lie on the land. Each entry is a baseline curve and a type size,
// fitted inside the border and clear of the town art. Refit after moving either.
const names = {
  'Bastards Haven': ['M225,158Q562,384 740,20', 36],
  'Eorlstan': ['M657,135Q872,258 1087,135', 51],
  'Stanburh': ['M196,576Q454,506 524,248', 52],
  'Ashwold Keep': ['M516,274Q681,500 883,306', 28],
  'Dunstanmere': ['M879,502Q858,202 1158,223', 31],
  'Thorncastel': ['M1117,558Q1408,577 1389,286', 33],
  'Brackenford': ['M557,688Q491,504 659,406', 25],
  'Thornburh': ['M576,631Q816,651 879,418', 36],
  'Acworth': ['M938,518Q1098,447 1147,615', 28],
  'Oakhaven': ['M29,928Q263,696 533,884', 56],
  'Wulfhamstead': ['M467,771Q720,916 909,693', 32],
  'Hrafnaburh': ['M879,688Q1055,895 1291,760', 37],
}
export function drawNames(layer) {
  const NS = 'http://www.w3.org/2000/svg'
  return Object.fromEntries(Object.entries(names).map(([name, [d, size]]) => {
    const path = document.createElementNS(NS, 'path')
    path.id = 'name' + name.replaceAll(' ', '')
    path.setAttribute('d', d)
    path.setAttribute('fill', 'none')
    const text = document.createElementNS(NS, 'text')
    text.style.fontSize = size + 'px'
    const along = document.createElementNS(NS, 'textPath')
    along.setAttribute('href', '#' + path.id)
    along.setAttribute('startOffset', '50%')
    // Small capitals: each word opens with a taller letter.
    for (const word of name.split(/(?= )/)) {
      const at = word.search(/\S/)
      const initial = document.createElementNS(NS, 'tspan')
      initial.setAttribute('font-size', '1.32em')
      initial.textContent = word.slice(0, at + 1).toUpperCase()
      along.append(initial, word.slice(at + 1).toUpperCase())
    }
    text.append(along)
    layer.append(path, text)
    return [name, text]
  }))
}
