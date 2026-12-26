// Run manually with Node and ImageMagick 7. Sheet order is left to right, then down.
const { execFileSync } = require('node:child_process')
const assert = require('node:assert/strict')
const path = require('node:path')
const { buyers } = require('../CHARACTERS.json')

const sheets = [
  'earl markus alda beran wyn hroth osric enid edwin abbess roan saewyn agnes ulf thea matthias sable beorn',
  'cenric maud edric githa leof collector wystan wynfrith damon ysabel jory runa will adela ewan tansy steward grim',
  'gervase fara cuthred wulf alf candida oger rusk tobin alys piers ulfstan aldred lark keld halvar anselm stig',
  'adam frida guthlac cadan baldric fenna swithin vane hughred bea sigurd lucan giles elflaed orm goran perrin brand',
  'aldhelm ida aldous rolf bram letta eirik moss ned linnet wade taran hugh freyda orman bryn ansgar veig',
  'dunstan tilly bennet bjarni eadmund mildred garin odd wat petra ralph felix martin osyth osbert kitt everard torvald',
  'elsin wynneth corwin kenelm garth salome bryce swan aethel signe simon radulf oswin nesta robert odo remy marn',
  'othen brida durand lewin gunn bess conrad sybil aedan tova wilmot osmund reynold audrey morgan barden ivor hakon',
  'meriel adela alys guthlac lucan everard', // Sheet 9 uses only the first row.
  'iven mara nell wren wulfric master',
  'mira aldwin hild godric edith leofric',
  'master-teaching master-proud master-wry master-edge master-edge-proud master-edge-wry',
  'rival-hemma rival-cuthred rival-una rival-alwyn rival-sigrun rival-wiga',
  'rival-burga rival-dene rival-frida rival-godwine rival-orri rival-eadgyth',
  'pupil-bess pupil-gytha pupil-arve pupil-osgar pupil-idis pupil-leofrun',
  'pupil-wistan pupil-mildred pupil-ebbe pupil-elfric pupil-svala pupil-winne',
  'eadric clerk scout', // Only the first row is used in game.
]

// A later appearance on sheet 9 replaces the earlier pose.
const portraits = new Map()
sheets.forEach((sheet, i) => {
  const number = i + 1
  const columns = number <= 9 ? 6 : 3
  const ids = sheet.split(' ')
  assert.equal(ids.length, number <= 8 ? 18 : number === 17 ? 3 : 6)
  ids.forEach((id, j) => {
    const col = j % columns
    const row = Math.floor(j / columns)
    // Keep the 3:4 frame inside the thin dividers on both sheet formats.
    // Sheet 14 has its centre divider at y=578. Take a slightly tighter 3:4 crop.
    const crop = number === 14
      ? `429x572+${443 * col + 7}+${row ? 583 : 3}`
      : columns === 6
      ? `252x336+${256 * col + 2}+${341 * row + 3}`
      : `438x584+${443 * col + 3}+${591 * row + 4}`
    portraits.set(id, { number, crop })
  })
})
for (const { id, portraitBasis } of buyers) {
  assert.equal('Sheet ' + portraits.get(id)?.number, portraitBasis, id)
}
assert.equal(portraits.size, buyers.length + 6 + 7 + 12 + 12 + 3)

let count=0
for (const [id, { number, crop }] of portraits) {
  if (process.argv.includes('--house') && number < 13) continue
  count++
  const source = path.join(__dirname, 'Sheet-' + String(number).padStart(2, '0') + '.png')
  const target = path.join(__dirname, '../../textures/portraits', id + '.webp')
  const resize = number >= 10 ? ['-resize', '540x720'] : []
  execFileSync('magick', [source, '-crop', crop, '+repage', ...resize, '-strip',
    '-quality', '90', '-define', 'webp:method=6', target])
}
console.log('Exported', count, 'portraits')
