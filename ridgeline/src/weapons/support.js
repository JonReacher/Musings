import {tint} from '../mesh.js'
import {ink,black,poly,carbon,steel,edge,nickel,brass,copper,wood,sides} from './parts.js'
import {trigger,grip,rail,stock,nose} from './furniture.js'
import {port,selector,idPlate} from './rifles.js'

// In hand the linked rounds come clear of the tray before the box moves.
// Other detail levels keep the belt and container in a single batch.
function feed(b,d,large,metal,detached=false){
  const wide=b.gun.slots.feed==='box'
  const w=(wide?204:154)+(large?18:0),len=large?152:120,height=wide?172:133
  const x=metal?-9:-24,c=metal?0x565e44:b.stock
  b.finish(.84,metal?.5:.04)
  b.face([[d-len*.5,132],[d+len*.5,132],[d+len*.5,height+114],[d+len*.4,height+133],
    [d-len*.4,height+133],[d-len*.5,height+110]],w,c,metal?4:13,x)
  b.slab(d,151,len+6,46,w+5,tint(c,.77),x,6)
  if(!b.mid)return
  b.slab(d,169,len+8,11,w+7,poly,x)
  if(!b.near)return
  b.slab(d,128,len+7,12,w+8,carbon,x)
  if(metal){
    for(const s of sides){
      const xx=x+s*w*.5
      b.strip(d,137+height*.5,len*.75,9,5,tint(c,1.27),xx,.55)
      b.strip(d,137+height*.5,len*.75,9,5,tint(c,1.27),xx,-.55)
      for(let j=0;j<4;j++)b.slab(d-len*.5,180+j*19,5,6,w*.8,tint(c,1.22),x)
    }
  }else{
    for(const s of sides){
      const xx=x+s*(w/2-25)
      b.slab(d,137+height*.5,len+9,height-11,24,tint(c,.52),xx,4)
      b.slab(d,126+height,len+12,13,28,tint(c,.73),xx)
      b.slab(d-len*.5-7,191,11,26,29,black,xx)
      b.slab(d-len*.5-13,191,3,16,20,steel,xx)
      if(b.fine){
        b.slab(d,134+height*.5,len+11,height-15,16,tint(c,.61),xx)
        for(let j=0;j<6;j++)b.slab(d-len*.5-5.8,205+j*8,2,4,2,tint(c,1.14),xx-8,0)
      }
    }
    b.slab(d-len*.5-.8,204,2,33,62,tint(c,.69),x)
    if(b.fine)for(let i=0;i<7;i++)b.slab(d-len*.5-2,200,1,9,i%3?4:6,0xc4b982,x-21+i*7,0)
  }
  if(detached){
    b.slab(d,144,len-5,12,23,black,x-w*.5)
    for(const s of sides)b.slab(d+s*(len*.5-12),143,12,24,19,steel,x-w*.5)
    return
  }
  b.finish(.37,.8)
  const radius=large?8:6.75,n=wide?11:9
  const start=large?60:55,span=w*.5-x-start+7,tip=d+(large?58:48)
  for(let i=0;i<n;i++){
    const a=i/(n-1)*Math.PI*.5
    const x=-start-span*Math.sin(a),y=148-63*Math.cos(a)
    if(!b.fine){
      b.lathe(y,[[tip,0],[tip-19,radius,brass],[d-41,radius,0xc59751],[d-41,0,brass]],x)
      b.slab(d-8,y,17,radius*2+1,2*radius+1,black,x)
      continue
    }
    const rows=[[tip,0],[tip-12,3.7,0xb77842],[tip-20,4.6,0xd39358],[tip-25,5.1,brass],
      [tip-30,radius,brass],[d-37,radius,0xbaa064],[d-39,radius-.7,nickel],
      [d-41,radius,ink],[d-44,radius,brass],[d-44,radius*.52,0xebca8e],[d-44.5,0,0x968060]]
    b.lathe(y,rows,x,b.hero?13:7)
    for(const z of [d-22,d+9])b.tubeZ(z,y,12,radius+1,black,x,9)
    b.box(x*.001,-y*.001-.0055,-d*.001,.015,.005,.042,carbon,0,0,a)
  }
}

// A lacquered copper jacket, turned neck and rim, primer and two blackened
// link loops. The brass is visible through the real gap between the bands.
function round(b,d,h,x,large,roll){
  const r=large?8:6.75,tip=d+(large?58:48)
  b.finish(.36,.77)
  b.lathe(h,[[tip,0],[tip-6,2.7,copper],[tip-17,4.7,0xd68c52],[tip-19,5,brass],
    [tip-25,5.3,brass],[tip-30,r,0xe5b469],[d-36,r,0xc49a59],[d-38,r-1,nickel],
    [d-40,r-1,ink],[d-41,r,brass],[d-44,r,0xca9046],[d-44,r*.55,0xeaba76],
    [d-44.2,r*.4,0x856442],[d-44.5,0,nickel]],x,9)
  b.finish(.52,.78)
  for(const z of [d-24,d+8]){
    b.tubeZ(z,h,11,r+1,black,x,10)
    b.tubeZ(z-5.1,h,1.2,r+1.2,steel,x,10)
  }
  // Tops of adjacent links overlap like shingles as the belt curves.
  const tab=(a,k,w,t,len,c)=>{
    const u=a*Math.cos(roll)+k*Math.sin(roll)
    const v=a*Math.sin(roll)-k*Math.cos(roll)
    b.box((x+u)*.001,(v-h)*.001,(8-d)*.001,w*.001,t*.001,len*.001,c,0,0,roll)
  }
  tab(0,-r,9,3,42,carbon)
  tab(-r,-2,6,6,21,black)
  tab(-r,-5,5,2,9,edge)
}

// Short moving run over the feedway. A second run bends into the pouch.
// Draw from the chamber out so a nearly spent belt can lose its tail.
function links(b,d,large,metal,lead){
  const wide=b.gun.slots.feed==='box',start=large?60:55
  if(lead){
    for(let j=0;j<4;j++)round(b,d,85,(large?7:4)-j*start*.275,large,0)
    return
  }
  const span=(wide?102:77)+(large?9:0)+(metal?9:24)-start+7
  const pitch=large?18:16
  let a=0
  while(a<=Math.PI*.53){
    const x=span*Math.sin(a),y=63*Math.cos(a)
    round(b,d,148-y,-start-x,large,Math.atan2(63*Math.sin(a),span*Math.cos(a)))
    a+=pitch/Math.hypot(span*Math.cos(a),63*Math.sin(a))
  }
}

// The fixed receiver has a recessed raceway beneath the cover. The raised
// shoulders guide the brass, leaving the cartridge noses and bases visible.
function tray(b,d,join,w,large){
  const x=w*.5,front=d+(large?64:54),back=d-51,mid=(front+back)*.5
  b.finish(.63,.71)
  b.face([[84,67],[108,55],[153,56],[166,74],[back-11,74],[back-3,97],
    [front,97],[front+9,74],[join-8,74],[join+17,84],[join,135],[177,135],
    [160,118],[88,111]],w,b.body,6)
  b.slab(131,86,46,74,w+5,tint(b.body,.81),0,6)
  b.slab(149,74,13,10,w+10,black)
  b.slab(148,65,14,8,31,steel)
  const len=back-161
  b.slab(158+len*.5,74,len,4,w-11,ink)
  b.slab(166+len*.5,75,len-14,13,28,carbon)
  b.slab(173+len*.5,69,len-38,4,12,steel)
  for(const s of sides){
    b.slab(163+len*.5,72,len-6,8,6,steel,s*(x-7))
    b.tubeZ(163+len*.5,70,len-8,3.4,edge,s*24,9)
    b.slab(216,72,61,7,12,black,s*23)
    b.tubeY(192,68,4,4,steel,s*24,10)
    b.tubeY(192,65.6,1.1,2,ink,s*24,6)
  }
  b.finish(.45,.84)
  b.slab(mid,100,front-back+22,13,w+35,black)
  b.slab(mid,95,front-back+13,5,w+29,steel)
  b.slab(mid,92.5,front-back-8,2,w+14,carbon)
  b.slab(mid,92,front-back-14,2,31,ink)
  b.slab(mid,91.8,front-back-23,2,12,black)
  for(const z of [front,back]){
    b.slab(z,84,8,20,w+32,steel,-3)
    b.slab(z,74,5,1.3,w+26,edge,-4)
    b.slab(z,92,15,6,w+37,black,-4)
    for(const at of [-x+2,x-4]){
      b.tubeY(z,74,2,3.5,black,at,10)
      b.tubeY(z,72.8,1,1.8,nickel,at,6)
    }
  }
  for(const z of [d-21,d+16]){
    b.slab(z,92,13,3,w-10,steel,-22)
    b.slab(z,87,17,12,24,black,x-10)
    b.tubeZ(z,82,18,4,edge,x-17,9)
    b.slab(z,80,10,6,10,carbon,x-13)
  }
  b.slab(d-1,87,83,10,9,edge,x+4)
  b.slab(join-13,86,27,49,w+12,black,0,6)
}

// Cam track, feed pawls and the latch are on the inside of the lid. Their
// contrasting finishes make the moving parts legible against the receiver.
function cover(b,d,join,w,mg,sig){
  const x=w*.5
  b.finish(.56,.69)
  b.face([[157,58],[183,46],[join-32,46],[join-15,61],[join-19,67],
    [d-73,67],[d-89,64],[163,64]],w+11,mg?b.fore:tint(b.body,1.19),5)
  rail(b,192,join-50)
  b.slab(166,62,16,19,w+17,black,0,3)
  for(const s of sides){
    b.slab(175,59,42,18,11,steel,s*(x+7),3)
    for(let j=0;j<6;j++)b.slab(162+j*5,59,2,14,2,black,s*(x+12.6),0)
    b.slab(242,63,96,5,6,black,s*(x+4))
    b.slab(d,65,106,9,6,carbon,s*(x+4))
    b.slab((join+174)*.5,67,join-212,6,5,steel,s*(x-2))
  }
  b.screw(171,61,x+12,5)
  for(let i=0;i<8;i++)b.slab(213+i*9,48,5,5,w-7,steel)
  b.slab((join+142)*.5,66,join-208,6,w-19,ink)
  b.slab(185,68,26,13,37,carbon)
  b.tubeX(183,73,47,4,edge,0,10)
  for(let j=0;j<7;j++)b.tubeX(183,73,2.3,5.3,steel,(j-3)*3.2,8)
  b.finish(.42,.78)
  b.slab(216,69,25,5,31,carbon,-16)
  b.slab(216,72,19,3,17,steel,-16)
  b.slab(221,74,11,2,11,ink,-16)
  // The follower turns along the offset race between the two rails.
  b.slab(d-52,69,19,7,31,carbon,17)
  for(const s of sides){
    b.bar([221,71,-16+s*9],[d-51,71,17+s*9],3.7,s<0?steel:edge)
    b.slab(282,68,92,5,5,carbon,s*(x-14))
    for(const z of [202,d-73]){
      b.tubeY(z,69,5,4.8,steel,s*(x-15),9)
      b.tubeY(z,72,2,2.6,black,s*(x-15),6)
    }
  }
  b.tubeY(209,74,5,6.4,black,-16,12)
  b.tubeY(209,77,2,4.2,nickel,-16,9)
  b.tubeY(d-54,74,5,6,edge,17,10)
  b.tubeY(d-54,77,2,3,black,17,6)
  b.slab(d,69,93,5,w-15,carbon)
  b.slab(d,71,87,4,13,steel,13)
  b.tubeY(d,72,6,12,black,12,14)
  b.tubeY(d,76,2,7,edge,12,10)
  b.tubeY(d,77,1.5,4,ink,12,6)
  for(const z of [d-31,d+23]){
    b.slab(z,71,18,6,w-22,ink)
    b.slab(z,73,11,4,52,steel,-6)
    for(const at of [-21,-3,15]){
      b.slab(z,76,12,5,9,carbon,at)
      b.tubeZ(z,78,12,3,edge,at,9)
    }
  }
  if(sig)for(let j=0;j<3;j++)b.tubeZ(233+j*115,65,52,9,steel,x+7)
  else b.tubeX(join-21,65,w-19,12,steel)
}
// Matching gas system, receiver, stock and feed cover are authored per
// family. Longitudinal breaks stay visible when individual pins disappear.
const types={
  // rear, guard end, barrel end, box centre, width, body, guard, furniture
  lmg:[-113,764,877,414,101,0x464d4d,0x444b41,0x5d614c],
  m240:[-172,808,1068,435,108,0x383e40,0x353938,0x535742],
  mk46:[-104,733,847,403,94,0x404548,0x696044,0x70664a],
  mk48:[-141,787,912,424,101,0x484b4a,0x605a48,0x514e40],
  m250:[-118,791,885,408,92,0x766951,0x998566,0x776f53],
  mg5:[-181,857,1006,432,115,0x464c49,0x65705a,0x5c6654],
  negev:[-147,755,951,405,98,0x424645,0x3a3f3e,0x535844],
  pkm:[-164,734,999,396,96,0x393e3e,0x4b5353,0x505540]
}
export function support(b){
  const {id}=b.gun,[rear,end,tip,mag,width,body,fore,furniture]=types[id]
  const large=!['lmg','mk46'].includes(id),mag58=id==='m240',mg=id==='mg5'
  const sig=id==='m250',ng=id==='negev',pk=id==='pkm'
  const moving=b.level===1&&!pk
  const mk=id==='mk46'||id==='mk48',x=width*.5,join=mag+(large?136:118)
  b.paint(body,fore,furniture)
  if(pk){
    b.finish(.69,.09)
    b.face([[-167,54],[126,61],[152,76],[137,116],[69,110],[-21,81],[-143,98],[-144,172],[-167,173]],52,wood,5)
    b.strip(-31,136,250,24,38,wood,0,-.265)
    b.slab(-170,114,15,128,58,steel)
    b.slab(-58,53,135,19,55,0xab683a)
  }else if(id==='lmg'){
    stock(b,'slide',rear,171)
    for(const s of sides)b.slab(79,84,151,27,14,black,s*48)
    b.strip(-74,136,98,18,39,poly,0,-.84)
  }else stock(b,mag58?'fixed':sig||ng?'wire':mg?'fold':'sopmod',rear,142)
  grip(b,'straight',222,132,pk?wood:poly)
  trigger(b,222,131,79,carbon)
  b.finish(.55,.68)
  if(moving){
    tray(b,mag,join,width,large)
    if(sig){
      b.tubeZ((join+159)*.5,65,join-179,6,black,x+7)
      for(let j=0;j<3;j++)b.slab(179+j*115,76,34,29,12,carbon,x+5)
    }else for(const s of sides)b.slab(join-20,73,19,22,14,carbon,s*(x-1))
  }else{
    b.face([[84,67],[108,55],[join-9,58],[join+17,83],[join,135],[177,135],[160,118],[88,111]],width,b.body,8)
    b.slab(131,86,46,74,width+5,tint(b.body,.81),0,6)
    b.slab(mag,93,large?168:140,19,width+29,black,0,5)
    b.face([[158,58],[187,46],[join-32,46],[join,66],[join-19,82],[310,82],[285,70],[168,70]],width+11,mg?b.fore:tint(b.body,1.19),6)
    b.slab(join-11,82,32,59,width+12,black,0,6)
    if(!pk)rail(b,192,join-50)
    else b.slab(226,53,112,21,47,black)
  }
  const guard=(join+end)/2,glen=end-join
  b.finish(.65,.39)
  if(!pk){
    b.slab(guard,99,glen,72,77,b.fore,0,13)
    b.slab(guard,69,glen,28,69,tint(b.fore,1.16),0,9)
    if(mk||sig||ng)rail(b,join+16,end-12,49)
    else b.slab(guard,56,glen-21,18,54,carbon,0,7)
  }else{
    b.tubeZ(guard,85,glen+36,17,black)
    b.tubeZ(guard+47,117,glen+92,13,black)
  }
  nose(b,end-18,85,tip,large?16:14)
  const gas=pk?847:mag58?908:ng?845:end+29
  b.tubeZ((gas+end)/2,119,gas-end+35,13,steel)
  b.slab(gas,96,48,72,37,black,0,8)
  b.tubeZ(gas+29,118,39,17,carbon)
  if(!sig&&!mk){
    const front=pk||mag58?tip-67:gas
    b.slab(front,61,23,56,19,carbon)
    b.tubeZ(front,32,23,13,poly)
    if(b.near)for(const s of sides)b.slab(front,22,21,19,5,steel,s*12)
  }
  const carry=mag58||mg||pk||ng||id==='lmg'
  if(carry){
    // Fold the carry handle out of the way of the opening lid.
    const d=join+22,y=moving?35:9,at=moving?x+41:44
    if(moving)b.bar([d+8,85,35],[d-7,y,at],10,steel)
    else b.strip(d-13,42,87,17,17,steel,44,1.16)
    b.slab(d-80,y,154,25,28,pk?wood:poly,at,8)
    if(b.fine)for(let j=0;j<13;j++)b.slab(d-19-j*10,y,4,27,28,pk?0x784223:black,at,7)
  }
  if(b.near){
    port(b,246,99,x,124)
    for(const s of sides){
      b.slab(204,98,109,17,4,ink,s*x)
      b.slab(186,98,52,10,5,steel,s*(x+2))
      if(b.fine){
        if(!moving)b.slab(330,73,345,3,4,black,s*x)
        b.strip(mag-22,114,151,3,2,edge,s*x)
      }
    }
    b.slab(203,99,21,16,39,black,x+16)
    b.slab(184,99,49,19,15,carbon,x+35,4)
    if(!moving||!sig){
      b.tubeX(join-21,65,width+27,11,carbon)
      b.screw(join-21,65,x+14,7)
    }
    b.screw(144,100,x+3,5)
    b.screw(mag-70,118,x+1,6)
    if(!moving)b.screw(171,65,x+5,5)
    b.screw(267,115,x+1)
    selector(b,215,127,x)
    if(!pk){
      const count=Math.max(4,Math.round(glen/35))
      for(let j=0;j<count;j++){
        const d=join+21+(glen-42)*j/(count-1)
        b.slot(d,72,mg||sig?21:17,mg?17:12,35,ink,ng||mag58?-.28:0)
        if(mk||sig)b.slot(d,95,24,10,38.5)
        else for(const s of sides)b.slab(d,106,18,37,8,poly,s*39)
      }
      if(!mk&&!sig)for(let i=0;i<count;i++)b.slab(join+25+i*(glen-54)/(count-1),55,18,8,51,black)
    }
    if(b.fine){
      for(let i=0;i<6;i++)b.tubeZ(gas+33+i*4,118,1.9,18,steel,0,10)
      for(let i=0;i<5;i++)b.slab(101+i*7,58,4,16,width-35,poly)
      if(!moving)for(let i=0;i<8;i++)b.slab(213+i*9,48,5,5,width-7,steel)
      b.slab(mag-12,96,140,20,6,black,-x-5)
      b.label(222,76,x+1,id==='lmg'?'M249':mag58?'M240B':ng?'NG7':id.toUpperCase(),8)
      idPlate(b,mg?286:293,110,x+1.6,pk?'PKM':mg?'MG5':ng?'NG7':'U S')
      b.tubeX(gas,109,47,6,steel)
      b.screw(gas,85,19,4.7)
    }
  }
  return {tip,end,bipod:pk?839:gas-6,legs:pk?171:Math.min(243,glen-21),reverse:true,
    floor:135,width:79,hold:pk?585:join+64,handle:join+59,mag:[mag,217,-119],
    drawMag:m=>{m.paint(body,fore,furniture);feed(m,mag,large,pk||mag58,moving)},
    lid:moving&&{
      hinge:sig?[(x+7)*.001,-.065,0]:[0,-.065,-(join-21)*.001],
      latch:[-(x+10)*.001,-.059,-.175],
      link:[large?-.06:-.055,-.085,-mag*.001],
      draw:m=>cover(m,mag,join,width,mg,sig),
      belt:m=>links(m,mag,large,mag58,false),
      lead:m=>links(m,mag,large,mag58,true)
    }}
}
