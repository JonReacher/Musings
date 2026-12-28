import {tint} from '../mesh.js'
import {ink,black,poly,carbon,steel,edge,wood,rubber,sides} from './parts.js'
import {grip,trigger,magBox,nose} from './furniture.js'

// The opposition has its own weapons and finishes. Thin irregular slivers
// pick out the laminations in the stock and handguard under a grazing light.
function grain(b,start,end,h,t,x,c,seed=0){
  if(!b.near)return
  b.finish(.72,.13)
  const steps=b.fine?9:4
  for(const s of sides){
    for(let j=0;j<(b.hero?14:b.fine?7:4);j++){
      const u=j*.21+seed+s,v=b.fine?(j*7%13)/13:(j+.5)/4
      const top=h+t*v
      const left=start+(end-start)*(.19+.18*Math.cos(u*7))
      const len=(end-left)*(.71+.28*Math.sin(u*15))
      const path=[],band=[]
      for(let i=0;i<=steps;i++){
        const f=i/steps,d=left+f*len
        const y=top+1.7*Math.sin(f*5.85+j)+.7*Math.cos(23.4*f+u)
        path.push([d,y])
        band.unshift([d,y+.2+Math.sin(f*Math.PI)*(b.fine?j%2?1.9:1.1:2.7)])
      }
      const color=tint(c,j%3===0?1.19:.83)
      if(b.fine)b.face(path.concat(band),.18,color,0,s*(x+.08))
      else{
        // A field lamination is a single strip facing out of the stock.
        const p=([d,h])=>[s*(x+.23)*.001,-h*.001,-d*.001]
        for(let k=0;k<steps;k++){
          const a=p(path[k]),c=p(band[steps-k-1])
          const d=p(path[k+1]),e=p(band[steps-k])
          b.tri(...a,...(s<0?d:e),...c,color)
          b.tri(...a,...c,...(s<0?e:d),color)
        }
      }
    }
  }
}
const cherry=0x9a4b26,plum=0x4b3634,timber=0xaa5a29
function traditional(b,long,modern){
  const d=long?-215:-158,c=b.stock
  b.finish(.69,.13)
  b.face([[d,71],[d+37,66],[d+98,67],[41,71],[93,79],[153,68],[178,76],[178,115],
    [112,117],[74,113],[52,121],[d+108,154],[d+25,187],[d,188]],57,c,8)
  b.slab(d-5,129,13,125,57,black,0,4)
  if(long){
    b.face([[d+37,128],[-14,106],[39,120],[31,148],[-72,196],[d+61,199],[d+34,184]],61,c,6)
    b.slab(d+64,68,124,19,57,tint(c,1.08),0,4)
    grain(b,d+83,-58,141,24,30.5,c)
  }
  if(!b.near)return
  b.slab(144,91,19,56,61,black,0,6)
  if(modern)b.slot(-54,103,117,12,28.5)
  else{
    grain(b,d+17,116,83,26,28.5,c)
    grain(b,d+13,d+111,111,23,28.5,c,1.9)
  }
  b.screw(d+41,129,29,3.5)
  for(const s of sides)b.slab(116,83,41,8,5,steel,s*28)
  if(b.fine){
    b.bar([d+51,149,-23],[d+23,164,-32],3.1,black)
    b.bar([d+23,164,-32],[d+52,166,-32],3.1,steel)
    b.bar([d+52,166,-32],[d+51,149,-23],3.1,black)
  }
}
function frontPost(b,d){
  b.face([[d-22,98],[d-24,66],[d-13,55],[d-12,27],[d+4,29],[d+13,75],[d+11,100]],22,carbon,3)
  if(b.mid){
    for(const s of sides)b.slab(d-9,28,18,26,5,black,s*13)
    b.slab(d-8,29,4,17,4,black)
    b.tubeX(d-6,42,35,8,steel)
    b.tubeZ(d-9,86,37,18,black)
    b.tubeZ(d-19,105,24,7,black)
  }
  if(b.fine)b.screw(d-6,42,17,4)
}
function cover(b,small,right){
  b.finish(.48,.75)
  b.face([[137,83],[155,56],[193,49],[398,53],[431,71],[430,95],[158,98]],57,b.body,8)
  b.tubeZ(290,66,223,18,b.body)
  b.slab(415,68,49,47,59,carbon,0,6)
  if(!b.mid)return
  b.slab(296,88,247,14,5,ink,29)
  b.slab(383,85,84,13,8,steel,32)
  b.tubeX(360,81,39,8,carbon,50)
  b.slab(171,60,34,13,19,steel)
  if(!b.near)return
  if(!right)for(let i=0;i<3;i++)b.slab(224+i*71,68,8,39,60,tint(b.body,1.17),0,11)
  // Tangent sight and sight leaf.
  const d=small?241:428
  b.strip(d-8,46,61,8,24,steel,0,.09)
  b.slab(d-17,37,21,13,31,black)
  b.tubeX(d+9,48,38,6,carbon)
  b.strip(284,97,238,2.4,1.7,ink,-30.2)
  if(b.fine){
    b.strip(288,77,227,2,2,steel,-29.4)
    b.strip(291,81,213,3.5,2,black,-29.4)
    b.tubeX(370,106,5,6,poly,-31)
    b.tubeX(370,106,3,3,steel,-33)
    b.slab(206,56,59,9,31,poly)
    if(right){
      b.label(292,86,30.5,'7.62X39',5.5,edge,-1)
      b.label(213,104,30.8,'047',5.5,edge,-1)
    }
    // The safety lever sits on the far flank of the receiver.
    b.tubeX(227,102,12,12,poly,34)
    b.tubeX(227,102,4,6,steel,41)
    b.strip(305,103,153,13,6,carbon,35,.016)
    b.strip(311,101,142,3,3,steel,38,.016)
    b.strip(370,104,31,6,20,black,42,.05)
    for(let j=0;j<4;j++)b.strip(360+j*6,100,3,2,16,edge,43)
    b.slab(347,81,29,15,10,black,70)
    for(let i=0;i<8;i++)b.strip(d-30+i*6,40+i*.56,1,1,14,edge)
    b.screw(d+9,48,19)
    b.label(312,59,29.3,small?'74 U':'AK',7,edge)
  }
}
function kalashnikov(b){
  const {id}=b.gun,small=id==='aks',long=id==='rpk',modern=id==='ak74'
  const end=small?591:long?691:663,tip=small?688:long?1086:modern?962:919,c=modern?0x35383b:small?cherry:wood
  b.paint(0x3b3e40,c,c)
  if(!small)traditional(b,long,modern)
  else{
    b.finish(.56,.7)
    b.strip(-2,79,319,16,31,carbon,0,.034)
    b.strip(2,137,327,17,28,carbon,0,-.283)
    b.slab(-155,132,19,138,32,carbon,0,4)
    b.slab(-162,132,11,135,44,poly)
    b.slab(145,99,48,42,47,black)
    b.tubeY(145,96,60,12,black,-29)
    if(b.near){
      b.strip(-5,78,271,3,33,steel,0,.034)
      b.strip(1,137,298,3,30,steel,0,-.283)
      b.screw(-154,95,22)
    }
  }
  grip(b,'ergo',223,125,modern?poly:id==='ak47'?0x6b3522:plum)
  trigger(b,222,125,89,carbon)
  b.finish(.54,.72)
  b.face([[150,68],[465,68],[466,120],[423,130],[353,134],[309,129],[195,124],[149,112]],60,b.body,3)
  cover(b,small,id==='ak47')
  b.slab(324,144,17,34,26,black)
  b.slab(380,122,93,12,61,carbon)
  nose(b,447,85,tip,12)
  b.tubeZ((455+end)/2,53,end-448,14,steel)
  b.tubeZ(end-9,53,37,17,black)
  b.finish(.71,.12)
  const v=(457+end)/2,len=end-456
  b.face([[445,72],[end-4,72],[end+3,99],[end-22,111],[521,119],[475,121],[444,110]],64,c,7)
  b.face([[454,65],[462,42],[end-12,41],[end-7,66],[end-32,74],[490,73]],53,tint(c,1.15),6)
  b.slab(end-3,84,18,56,58,black,0,9)
  b.slab(451,77,16,75,63,black,0,7)
  b.strip(v,68,len-13,5,58,ink)
  b.finish(.52,.74)
  if(small){
    b.slab(612,71,42,73,39,carbon,0,8)
    frontPost(b,624)
    b.lathe(85,[[688,10],[688,24,black],[684,24,steel],[657,16,carbon],[637,16,black],[635,20,steel],[611,20,carbon]],0,24)
  }else{
    const gas=end+68,post=tip-(modern||long?93:47)
    frontPost(b,post)
    b.tubeZ(end+29,54,61,12,carbon)
    b.strip(gas-10,65,62,19,25,carbon,0,modern?1.49:.74)
    b.tubeZ(gas,85,42,16,black)
    b.tubeZ((post+end)*.5,105,post-end+14,3.6,steel)
    if(modern||long){
      b.lathe(85,[[tip,7],[tip,16,black],[tip-3,16,steel],[tip-63,16,carbon],[tip-67,14,steel],[tip-78,14,black]])
      b.slot(tip-17,85,15,19,15)
      b.slot(tip-40,85,7,16,15)
    }else b.tubeZ(tip-12,85,25,14,black)
    if(b.fine){
      b.tubeZ(gas,108,28,6,carbon)
      b.tubeZ(gas-22,54,21,15,black)
      for(let i=0;i<4;i++)b.tubeZ(gas-31+i*5,54,3,16,steel)
      b.screw(gas,79,15)
    }
  }
  if(b.near){
    for(const [d,h] of [[169,100],[207,110],[263,109],[289,110],[422,95],[433,106]])b.screw(d,h,30,3.8)
    b.slot(382,105,55,13,30)
    // Long right-hand safety lever, opposed by the side mount on the 74.
    b.strip(307,102,189,13,5,black,34,-.12)
    b.tubeX(211,113,11,11,carbon,33)
    b.slab(395,91,39,10,12,steel,37)
    if(modern||small){
      b.slab(254,100,138,18,7,black,-33)
      b.slab(263,97,62,17,12,carbon,-38)
    }
    if(!modern){
      grain(b,479,end-21,83,19,32,c,.4)
      grain(b,473,end-21,50,9,26.5,tint(c,1.15))
    }
    for(let j=0;j<(small?2:3);j++)b.slot(v-24+j*22,70,12,9,30)
    if(b.fine){
      b.screw(452,97,32,5.8)
      for(const s of sides)b.strip(v,65,len-37,3,2,tint(c,1.56),s*27)
      b.slab(313,151,12,11,29,steel)
      if(modern)for(let i=0;i<7;i++)for(const s of sides)b.strip(538+i*15,95,7,29,5,carbon,s*32,-.2)
      b.label(387,88,31.8,long?'RPK 74':small?'74 U':modern?'74 M':'47',5,edge)
    }
  }
  const magColor=modern?0x37363a:small||long?timber:0x42484b
  return {end,tip,hold:small?521:564,width:65,floor:long?101:115,bipod:969,legs:249,reverse:true,mag:[403,231],
    drawMag:m=>magBox(m,388,117,94,long?260:193,43,'stanag',magColor,modern?32:small?46:long?82:62,0)}
}

function svd(b){
  b.paint(0x373d40,0x99532c,0x8b4927)
  b.finish(.69,.15)
  // Laminated thumbhole butt and raised cheek piece.
  b.face([[-195,70],[72,67],[139,80],[195,79],[221,103],[192,123],[104,110],
    [36,96],[-139,110],[-156,127],[-164,181],[-198,181]],57,b.stock,7)
  b.face([[-176,147],[-99,143],[107,194],[153,193],[171,180],[191,118],[201,104],
    [249,120],[211,211],[190,228],[126,227],[-124,177],[-177,180]],46,b.stock,5)
  b.slab(-203,122,18,133,61,rubber,0,6)
  b.slab(-47,59,181,36,73,0x543a27,0,11)
  b.slab(-41,79,192,13,75,black)
  b.slab(-131,90,13,46,70,black)
  b.slab(43,85,15,37,67,black)
  grain(b,106,178,207,8,23,b.stock)
  grain(b,-135,39,87,8,28.5,b.stock)
  trigger(b,222,119,93,black)
  b.finish(.47,.78)
  b.face([[164,82],[186,58],[488,58],[502,77],[493,117],[463,127],[357,131],
    [332,122],[259,119],[218,130],[172,116]],64,b.body,6)
  b.slab(316,70,270,34,63,carbon,0,9)
  b.slab(373,84,161,26,4,ink,33)
  b.slab(380,85,124,21,4,steel,35)
  b.slab(314,103,198,25,8,black,-34)
  b.tubeX(352,86,45,8,carbon,52)
  b.slab(490,57,52,34,45,black)
  b.strip(475,40,64,8,20,steel,0,.08)
  nose(b,470,85,1165,13)
  b.finish(.62,.26)
  b.slab(629,88,276,63,66,b.fore,0,10)
  b.tubeZ(643,60,234,18,tint(b.fore,1.17))
  b.slab(505,87,21,71,68,black,0,9)
  b.slab(765,83,21,63,66,black,0,7)
  for(let i=0;i<6;i++)b.slot(541+i*37,78,15,14,33)
  grain(b,530,747,94,12,33,b.fore)
  b.tubeZ(815,58,94,11,carbon)
  b.strip(855,69,56,18,26,carbon,0,.7)
  b.tubeZ(866,85,41,17,black)
  frontPost(b,1067)
  b.tubeZ(1120,85,93,17,carbon)
  if(b.near){
    b.slot(1119,85,55,8,17)
    b.tubeZ(1093,85,8,20,black)
    b.tubeZ(1159,85,12,19,black)
    for(const d of [195,271,423,454])b.screw(d,109,32,4.6)
    b.slot(336,70,184,6,32)
    b.slot(439,108,41,9,32)
    b.tubeX(352,86,15,11,black,68)
    b.screw(211,146,23,4)
    b.screw(-131,96,35,4);b.screw(43,91,34,4)
    if(b.fine){
      for(let i=0;i<7;i++)b.tubeZ(817+i*6,58,2,14,steel)
      for(const s of sides)b.strip(632,87,241,3,2,ink,s*33)
      b.label(226,69,33,'SVD',7)
      b.label(384,99,33,'7.62',5.5,edge)
    }
  }
  return {tip:1166,end:769,mag:[397,170],hold:606,drawMag:m=>{
    magBox(m,391,109,120,107,48,'stanag',0x383c3e,12,0)
    if(m.near)for(const s of sides){
      m.strip(393,177,101,6,3,steel,s*27,.49)
      m.strip(393,177,101,6,3,steel,s*27,-.7)
    }
  }}
}
export const opposition=b=>b.gun.id==='svd'?svd(b):kalashnikov(b)
