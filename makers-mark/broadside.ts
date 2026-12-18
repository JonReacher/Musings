import * as T from 'three'
function resource(i){
 const color=['#a8794b','#424140','#8c6350','#6c6053','#948478','#aaa9a4','#b6c2cb','#fce4b6','#d7ccf5'][i]
 return '<svg viewBox="0 0 60 36" width="47"><g fill="'+color+'">'+(i===0?
 '<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':
 i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':
 '<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+'</g></svg>'}
const text = [
  [0, 'I   Gather thy stores', 'Seek ore and wood at Trade each dawn.'],
  [1, 'II   Tend the coals', 'Visit Refine. Two woods yield three coals.'],
  [4, 'III   Reclaim the old', 'At Smelt, salvage yieldeth metal and designs.'],
  [2, 'IV   Earn thy keep', 'Make nails. Set thy mark at skill five.'],
  [
    5,
    'V   Choose each part',
    'Dagger 10 · Axe 30 · Mace 50',
    'Polearm 70 · Sword 12 · Each tier adds 15.',
  ],
  [
    6,
    'VI   Watch the line',
    'Above, a finer piece. Below, a lesser one.',
    'Each piece taketh the full measure of time.',
  ],
  [
    7,
    'VII   Bring thy work to market',
    'Sell thy stock or fulfil an order.',
    'At the cot, save thy day and take thy rest.',
  ],
]
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith’s Calling</text>' +
  text
    .map(
      ([i, title, line, more], k) =>
        '<g transform="translate(42 ' +
        (164 + k * 105) +
        ')">' +
        resource(i).replace('<svg ', '<svg y="-16" height="45" ') +
        '<text x="70" font-size="31" fill="#702c18" font-weight="bold">' +
        title +
        '</text><text x="70" y="32" font-size="24">' +
        line +
        '</text><text x="70" y="60" font-size="24">' +
        (more || '') +
        '</text></g>',
    )
    .join('') +
  '</g></svg>'
export const paper =
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
export function hang(scene) {
  const map = new T.TextureLoader().load(paper)
  map.colorSpace = T.SRGBColorSpace
  const sheet = new T.Mesh(
    new T.PlaneGeometry(1.12, 1.63),
    new T.MeshBasicMaterial({ map, color: 0xd9c7a5 }),
  )
  sheet.rotation.y = Math.PI / 2
  sheet.position.set(-5.03, 1.77, 1.85)
  scene.add(sheet)
}
