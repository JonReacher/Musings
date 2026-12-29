import {Matrix4} from 'three'
import {Batch} from '../mesh.js'

// Bind-space dimensions in mm, matching tools/operator. These mounts are
// batched into the closest existing skin. A sleeve, an eye or a magazine
// never has to carry a rigid detail across two independently moving joints.
const head=5,chest=3
const sides=[-1,1],graphite=0x282c2b,olive=0x616344,web=0x858261,edge=0xb3aa7b

function helmet(group){
  const cloth=group(head,'strap'),rubber=group(head,'rubber'),metal=group(head,'iron')
  // Woven retention band, contoured to the scallops over the ear cups.
  const point=(i,dy)=>{
    const a=i*Math.PI/12,c=Math.cos(a)
    return [111*Math.sin(a),1787+25*Math.min(0,c)+dy,-53-(129+Math.max(0,c)*3)*c]
  }
  for(let i=0;i<24;i++){
    const a=point(i,-6),b=point(i,6),c=point(i+1,6),d=point(i+1,-6)
    cloth.tri(...a,...b,...d,olive)
    cloth.tri(...b,...c,...d,olive)
    if(i===0||i===23)continue
    cloth.rod(...b,...c,1.3,web,1,3,true)
  }
  for(const s of sides){
    // Keeper, reflective tabs and a short length of shock cord drawn
    // taut between the side rail and the front release.
    rubber.box(s*110,1787,-61,6,19,10,graphite,0,s*.064)
    for(const z of [-48,-35])cloth.box(s*111,1787,z,3,7,8,edge,0,s*.12)
    const path=[[22,1776,-191],[57,1778,-175],[89,1774,-139],[108,1770,-99]]
    for(let i=1;i<path.length;i++){
      const [x,y,z]=path[i-1],[u,v,w]=path[i]
      rubber.rod(s*x,y,z,s*u,v,w,2.1,graphite,1,4,true)
    }
    // A metal retaining wheel and enamel indicator at each headset pivot.
    metal.tube(117*s,1704,-16,7,4,0x8f8e71,1,6,0,0,Math.PI/2)
    rubber.box(119*s,1704,-16,2,2,8,graphite,.7)
    metal.box(115*s,1722,-47,3,5,8,0xb88746)
    cloth.box(22*s,1748,95,16,9,2,edge)
  }
}

function carrier(group){
  const fabric=group(chest,'strap'),rubber=group(chest,'rubber'),iron=group(chest,'iron')
  // A reinforced compression harness across the hydration bladder.
  for(const s of sides){
    const x=10+s*51
    fabric.box(x,1323,274,17,262,4,olive)
    for(const y of [1217,1396]){
      rubber.box(x,y,278,26,29,7,graphite)
      fabric.box(x,y,282,16,14,4,web)
      for(const dy of [-10,10])iron.box(x,y+dy,283,20,3,4,0x89846b)
    }
    // Small stitch stops and drain eyelets along the side webbing.
    for(let i=0;i<3;i++){
      const y=1266+i*44
      for(const z of [-54,5,58])fabric.box(s*203,y,z,3,19,4,web)
    }
    iron.tube(s*226,1164,18,6,3,0x827862,1,6,0,0,Math.PI/2)
  }
  // Rubber hose comes around the right shoulder. A clip holds the
  // bite valve clear of the shouldered rifle and the moving upper arm.
  const hose=[[58,1492,214],[86,1547,158],[115,1566,60],[129,1564,-41],
              [135,1527,-109],[126,1445,-161],[88,1388,-209],[64,1360,-216]]
  for(let i=1;i<hose.length;i++)rubber.rod(...hose[i-1],...hose[i],6.2,0x454c39,1,6,true)
  rubber.rod(...hose.at(-1),50,1345,-218,8,graphite,1,6)
  iron.box(115,1424,-187,21,11,14,0x968963,.35,-.17,-.41)
  fabric.box(57,1354,-218,5,9,18,0xc19652,0,0,-.8)

  // Radio buttons, channel display, a knurled dial and whip ferrule.
  rubber.box(-131,1461,225,60,22,6,0x191e1b)
  iron.box(-142,1462,229,26,11,2,0x83a39a)
  for(const x of [-148,-142,-136])rubber.box(x,1462,230,2,7,2,graphite,0,0,-.21)
  for(let i=0;i<3;i++)iron.box(-125+i*8,1461,229,5,8,3,i===2?0xe38a42:0x93917d)
  iron.tube(-113,1493,199,14,5,0xa4935d,1,8)
  iron.tube(-151,1513,185,9,9,0x726b56,1,7)
  rubber.tube(-154,1676,192,6,17,graphite,1,6)
  for(let i=0;i<4;i++)rubber.box(-177,1447+i*8,174,4,4,48,0x141917)

  // Press studs and the folded tabs on four individual pouch flaps.
  for(const i of [-1.5,-.5,.5,1.5]){
    const a=-.171*i,x=76*i-55*Math.sin(a),z=-209+11*i*i-55*Math.cos(a)
    fabric.box(x,1229,z,20,37,5,web,.07,a)
    iron.tube(x-4*Math.sin(a),1237,z-4*Math.cos(a),6,4,0xaea17b,1,6,Math.PI/2,a)
    rubber.box(x,1208,z,17,6,4,graphite,0,a)
  }
}

function rescue(group){
  const wool=group(head,'cloth'),trim=group(chest,'rim'),zip=group(chest,'iron')
  // Contrasting spun ribs on the watch cap. The front half rises over
  // the brows, following the cuff.
  for(let i=0;i<56;i++){
    const a=i*Math.PI/28,c=Math.cos(a),s=Math.sin(a)
    wool.rod(90*s,1741+18*c,-56-123*c,90*s,1774+15*c,-56-122*c,1.7,
      i%2?0x596264:0x262d33,1,3,true)
  }
  // Retroreflective rescue tape with dark breaks at the centre zip.
  for(const s of sides){
    trim.box(69*s,1361,-142,101,12,5,0xdcc894,0,-s*.31)
    trim.box(69*s,1351,-142,101,4,5,0xf4b448,0,-s*.31)
  }
  zip.box(0,1463,-149,9,7,7,0xd6b275)
  zip.box(5,1446,-154,6,31,5,0xd99745,0,0,.33)
}

export function uniformTrim(channels,scout){
  const parts=[]
  function group(bone,name){
    const batch=new Batch().at(0,0,0,0,.001)
    parts.push({batch,bone,dye:channels.indexOf(name)})
    return batch
  }
  if(scout)rescue(group)
  else{helmet(group);carrier(group)}
  const matrix=new Matrix4()
  return parts.map(({batch,bone,dye})=>({geometry:batch.geometry(),matrix,bone,dye}))
}
