// Stable numeric design IDs remain in saves. Labels describe the visible style.
const blade = [
  'Straight',
  'Slender',
  'Broad',
  'Tapered',
  'Flared',
  'Curved',
  'Swept',
  'Recurved',
  'Arched',
  'Crescent',
]
const guard = [
  'Plain',
  'Swept',
  'Downswept',
  'Compact',
  'Wide',
  'Short',
  'Hooked',
  'Long',
  'Upswept',
  'Bow',
]
// Same order as the ten cloth and leather dyes in the renderer.
const dye = ['Chestnut','Russet','Teal','Ochre','Indigo','Flax','Olive','Black','Crimson','Blue']
const grip = dye
const pommel = [
  'Plain',
  'Rimmed',
  'Twin rim',
  'Engraved',
  'Gilded',
  'Stepped',
  'Ridged',
  'Inlaid',
  'Ornate',
  'Regal',
]
const shaft = Array.from({length:10},(_,i)=>(i+2)+' bands')
const wrap = dye
const axe = [
  'Compact',
  'Short',
  'Broad',
  'Wide',
  'Great',
  'Twin',
  'Twin short',
  'Twin broad',
  'Twin wide',
  'Twin great',
]
const pole = [
  'Leaf',
  'Broad leaf',
  'Wide leaf',
  'Great leaf',
  'Slim leaf',
  'Winged',
  'Broad wing',
  'Wide wing',
  'Great wing',
  'Slim wing',
]
const banner = dye
const crown = Array.from({ length: 10 }, (_, i) => i + 5 + ' flutes')
const knife = [
  'Sheepsfoot', 'Paring', 'Butcher', 'Utility', 'Cleaver',
  'Drop point', 'Skinning', 'Clip point', 'Belly', 'Trailing point',
]
const designs = [
  [blade, guard, grip, pommel],
  [axe, shaft, wrap],
  [pole, shaft, banner],
  [blade, guard, grip, pommel],
  [crown, shaft, wrap],
  [knife, guard, grip, pommel],
]
export function partName(family: number, slot: number, id: number) {
  return designs[family]?.[slot]?.[id - 1] || ''
}
