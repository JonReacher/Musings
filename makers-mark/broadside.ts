import { paperX, posters } from './layout'
import * as T from 'three'
import { resource } from './atelier'
const text = [
  [0, 'I   Gather thy stores', 'Seek ore and wood at Trade each dawn.'],
  [1, 'II   Tend the coals', 'Visit Refine. Two woods yield three coals.'],
  [4, 'III   Reclaim the old', 'At Smelt, salvage yieldeth metal and designs.'],
  [2, 'IV   Earn thy keep', 'Make nails. Set thy mark at skill five.'],
  [
    5,
    'V   Choose each part',
    'Dagger 10 · Axe 30 · Mace 50',
    'Polearm 70 · Sword 100 · Each tier adds 15.',
  ],
  [
    6,
    'VI   Watch the line',
    'Above, a finer piece. Below, a lesser one.',
    'Each batch taketh the full measure of time.',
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
export function hang(
  scene,
  source = paper,
  { width, height, y, z } = posters[0],
) {
  const map = new T.TextureLoader().load(source)
  map.colorSpace = T.SRGBColorSpace
  const sheet = new T.Mesh(
    new T.PlaneGeometry(width, height),
    new T.MeshBasicMaterial({ map, color: 0xd9c7a5 }),
  )
  sheet.rotation.y = Math.PI / 2
  sheet.position.set(paperX, y, z)
  scene.add(sheet)
}
