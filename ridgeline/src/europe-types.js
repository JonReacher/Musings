// Keep footprints stable across damage states so buildings can be swapped in
// place without moving the foundation or changing the streets around them.
const buildings={
  terrace:['Townhouse',9,8,9.2,9.2,6.5],
  shop:['Corner shop',10,8,8.6,8.6,6.3],
  church:['Parish church',10,15,17.5,13.6,9.2],
  factory:['Brick factory',14,11,13,10,6.8],
  warehouse:['Warehouse',12,16,7.8,7.8,5.5]
}
export const europeanTypes={}
const forms={}
for(const [family,[label,w,d,...heights]] of Object.entries(buildings)){
  for(const [damage,suffix] of ['','Hit','Ruin'].entries()){
    const k=family+suffix
    europeanTypes[k]=[label+['',' · damaged',' · ruined'][damage],w,d,heights[damage]]
    forms[k]={family,damage}
  }
}
export const europeanForm=k=>Object.hasOwn(forms,k)?forms[k]:undefined
