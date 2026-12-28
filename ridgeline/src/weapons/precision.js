import {tint} from '../mesh.js'
import {ink,poly,carbon,steel,edge,black,nickel,rubber,sides} from './parts.js'
import {grip,trigger,magBox,rail,stock,nose,gasBlock} from './furniture.js'
import {selector,idPlate,port} from './rifles.js'

// Long actions use a swept handle and a separate moving bolt. Keep every
// animated surface on this node, including its rear cap and flutes.
function bolt(b,ai,mrad){
  b.finish(.41,.81)
  const end=ai?165:mrad?144:179
  b.tubeZ(end+133,85,272,17,steel)
  b.tubeZ(end,85,48,20,black)
  b.bar([end+43,86,16],[end+28,113,75],6.7,carbon)
  b.tubeX(end+29,113,34,16,poly,80)
  if(!b.near)return
  b.tubeX(end+28,113,22,18,black,83)
  b.tubeZ(end-23,85,9,16,steel)
  b.tubeZ(end-29,85,9,10,poly)
  if(b.fine){
    b.tubeZ(end-34,85,2,6,0xad4834)
    b.lathe(85,[[end+85,16],[end+79,18,nickel],[end+30,18,steel],[end+27,21,black],[end+24,21,edge]])
    for(let i=0;i<7;i++)b.tubeX(end+28,113,2.1,i===0||i===6?16:19,carbon,68+i*4)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      b.bar([end+52,85+17*Math.cos(a),17*Math.sin(a)],[end+221,85+17*Math.cos(a+.31),17*Math.sin(a+.31)],1.4,edge,6)
    }
  }
}

// The L115's green thumbhole furniture flows from butt to barrel channel.
function awStock(b){
  b.finish(.8,.12)
  b.face([[-201,64],[-166,58],[22,62],[59,72],[114,75],[132,87],[187,89],[213,106],
    [193,121],[115,114],[69,94],[-46,111],[-126,126],[-173,169],[-199,166]],68,b.stock,8)
  b.face([[-151,76],[73,83],[156,104],[193,116],[175,129],[120,121],[89,128],
    [75,151],[101,172],[158,192],[200,190],[185,224],[120,217],[16,186],
    [-53,158],[-143,179],[-172,165]],62,b.body,6)
  b.face([[-168,75],[-157,45],[-5,45],[20,61],[20,78],[-10,87],[-149,84]],73,tint(b.stock,1.12),6)
  b.slab(-210,111,27,138,59,rubber,0,7)
  b.slab(-187,115,17,130,62,black,0,4)
  if(b.near){
    for(let i=0;i<3;i++)b.slab(-192+4*i,117,2,124,64,steel)
    for(const [d,h] of [[-138,111],[-11,132],[51,95],[47,161],[132,201]])b.screw(d,h,33,6)
    b.slot(-62,109,61,8,34)
    b.slab(-93,158,39,22,40,black)
    if(b.fine){
      for(const s of sides)for(let i=0;i<5;i++)b.strip(66+i*7,171+i*5,3,17,3,tint(b.body,.7),s*31,.29)
      b.screw(-91,163,21,6)
    }
  }
}

export function precision(b){
  const {id}=b.gun,ai=id==='l115',mrad=id==='mk22'
  const tip=mrad?1151:ai?1179:1129,end=mrad?856:ai?763:814
  if(ai)b.paint(0x687154,0x5d674b,0x5b674e)
  else if(mrad)b.paint(0x997e5c,0xac9067,0x806c51)
  else b.paint(0x897653,0x957e58,0x665941)
  if(ai)awStock(b)
  else stock(b,mrad?'prs':'ai',mrad?-208:-190,154)
  grip(b,mrad?'straight':'ergo',222,125,b.stock)
  trigger(b,222,123,108,b.stock)
  b.finish(.59,.46)
  b.face([[128,83],[503,80],[512,123],[461,133],[450,145],[340,146],[325,132],
    [251,129],[243,141],[191,135],[165,111],[134,113]],69,b.body,4)
  b.slab(396,145,124,10,69,tint(b.body,.74))
  b.slab(334,146,14,34,24,poly)
  b.finish(.48,.78)
  b.slab(337,84,325,47,59,ai?carbon:tint(b.body,.78),0,8)
  b.tubeZ(341,76,304,26,ai?carbon:b.body)
  b.slab(344,60,314,22,46,ai?carbon:b.body)
  b.slab(379,84,143,31,9,ink,27,4)
  b.slab(372,85,127,21,5,steel,30)
  nose(b,481,85,tip,mrad?18:16)
  if(ai){
    b.finish(.75,.24)
    b.face([[440,84],[737,84],[766,100],[759,126],[542,133],[465,136],[442,113]],72,b.fore,6)
    b.slab(618,103,267,30,72,b.fore)
    rail(b,192,501)
    if(b.gun.slots.rail!=='bare'){
      b.slab(677,85,121,72,69,b.body,0,14)
      rail(b,620,736)
    }
    for(const d of [525,638,727])b.screw(d,111,37,5.6)
    if(b.fine){
      for(const s of sides)b.strip(622,96,248,4,2,tint(b.fore,1.28),s*36)
      b.strip(616,121,221,3,5,black)
      b.label(578,108,37,'L115 A3',8)
    }
  }else{
    const start=489,len=end-start,mid=(end+start)/2
    b.finish(.53,.7)
    b.slab(mid,86,len,75,76,b.fore,0,mrad?9:18)
    b.slab(475,88,55,81,80,b.body,0,11)
    b.slab(mid,120,len-22,12,46,black)
    rail(b,169,end-4)
    if(b.near){
      const count=mrad?9:10
      for(let i=0;i<count;i++){
        const d=518+i*(end-538)/(count-1)
        b.slot(d,84,mrad?26:19,mrad?12:9,38)
        if(!mrad)b.tubeX(d+8,84,81,8,ink,0,10)
        if(b.fine)for(const s of sides){
          b.box(s*.032,-.056,-d*.001,.012,.003,.018,ink,0,0,-s*.68)
          b.box(s*.032,-.114,-d*.001,.012,.003,.018,ink,0,0,s*.68)
        }
      }
      b.screw(466,97,40,5);b.screw(487,97,40,5)
      b.screw(end-12,105,38,4)
      for(const s of sides){
        b.strip(mid,103,len-31,3,3,tint(b.fore,.62),s*37)
        if(!b.fine)continue
        b.slab(end-67,105,96,23,4,poly,s*39)
        for(let j=0;j<7;j++)b.slab(end-110+j*14,105,8,26,4,carbon,s*43)
      }
    }
  }
  if(b.near){
    b.tubeZ(end+16,85,36,mrad?21:19,black)
    b.tubeZ(tip-39,85,37,mrad?20:18,steel)
    b.screw(180,108,35,6);b.screw(324,118,35,4.6);b.screw(452,119,35,5.7)
    b.slot(290,75,133,8,30)
    b.slab(256,91,49,13,6,poly,-31,2)
    b.slab(192,92,32,13,14,black,-36)
    idPlate(b,394,121,35.3,mrad?'MK22':ai?'L115':'MK13')
    if(b.fine){
      for(const s of sides){
        b.strip(286,98,251,3,3,tint(b.body,.67),s*34)
        b.slab(302,109,15,8,7,steel,s*35)
        b.slab(394,138,92,3,3,tint(b.body,1.31),s*34)
        for(let i=0;i<7;i++)b.strip(187+i*3,92,1.5,10,3,steel,-42)
      }
      if(mrad){
        for(let j=0;j<10;j++){
          const a=j*Math.PI/5
          b.bar([end+43,85+17*Math.cos(a),17*Math.sin(a)],[tip-65,85+17*Math.cos(a),17*Math.sin(a)],2.5,black,6)
        }
      }
      b.label(323,86,35.2,mrad?'MRAD':ai?'AW':'MK13 MOD 7',7)
    }
  }
  return {end,tip,hold:617,width:76,floor:ai?129:124,bipod:end-47,legs:231,mag:[398,178],
    drawMag:m=>magBox(m,398,122,103,mrad?124:74,51,mrad?'poly':'stanag',mrad?b.stock:carbon,0,2),
    bolt:[.083,-.113,-.001*((ai?165:mrad?144:179)+28)],drawBolt:m=>bolt(m,ai,mrad)}
}

// Matte metal chassis and parallel sliding stock of the EBR.
export function ebr(b){
  const end=773,tip=1048
  b.paint(0x686f70,0x404448,0x434949)
  stock(b,'slide',-177,193)
  b.finish(.7,.19)
  b.slab(-95,75,143,56,62,b.stock,0,10)
  b.slab(-85,50,153,16,63,poly,0,6)
  b.slab(-175,148,39,68,48,b.stock)
  for(const s of sides)b.bar([-144,150,s*18],[-33,102,s*11],7,steel)
  b.finish(.55,.73)
  b.slab(119,85,139,57,69,b.body,0,5)
  b.slab(268,102,271,46,72,b.body,0,5)
  b.face([[285,86],[473,80],[502,121],[485,133],[405,131],[388,142],[321,139]],69,b.body,3)
  b.slab(326,81,318,47,62,black,0,8)
  b.slab(378,61,253,17,52,carbon,0,5)
  b.slab(175,64,76,38,63,carbon,0,7)
  b.slab(197,45,51,20,42,black)
  b.tubeX(188,59,82,17,carbon)
  grip(b,'straight',218,123,poly)
  trigger(b,218,122,95,black)
  b.finish(.55,.65)
  b.slab(609,87,335,68,71,b.fore,0,9)
  b.slab(637,116,274,29,74,b.stock,0,7)
  b.slab(532,120,162,22,80,b.body,0,4)
  rail(b,224,760)
  nose(b,772,85,tip,15)
  b.tubeZ(840,108,147,13,carbon)
  b.tubeZ(955,113,112,16,black)
  gasBlock(b,957,92)
  b.slab(997,66,22,49,26,black)
  for(const s of sides)b.slab(996,41,17,17,4,black,s*12)
  if(b.near){
    port(b,369,81,37,121)
    b.slot(304,88,98,18,36)
    b.screw(163,109,36,5.6);b.screw(243,112,36,4.8)
    b.screw(450,119,37,6);b.screw(493,116,40,4)
    b.screw(581,116,40,4)
    b.tubeX(123,86,80,12,poly)
    b.slab(337,153,14,33,23,black)
    for(let i=0;i<9;i++)b.slot(476+33*i,64,17,9,36)
    for(const s of sides){
      b.slab(628,86,281,27,7,black,s*36)
      if(!b.fine)continue
      for(let j=0;j<18;j++)b.slab(498+j*15,86,9,29,8,carbon,s*42)
      for(let j=0;j<4;j++)b.strip(630+j*28,114,13,17,4,carbon,s*37,-.33)
      b.strip(295,101,123,2,1,edge,s*36)
    }
    b.label(392,115,35.5,'MK14 EBR',7)
    idPlate(b,531,118,41,'EBR')
  }
  return {end,tip,hold:610,floor:130,width:79,mag:[401,211],bipod:724,
    drawMag:m=>magBox(m,401,118,118,159,51,'stanag',carbon,7,1)}
}
export function m107(b){
  // Continuous long upper, triangular vents, deeply fluted barrel and
  // a broad recoil pad give the big Barrett its distinctive silhouette.
  const tip=1266,end=926
  b.paint(0x716453,0x796953,0x4b4842)
  b.finish(.63,.58)
  b.face([[-216,66],[-169,51],[905,51],[926,66],[926,123],[547,123],[522,136],
    [70,137],[46,166],[-168,170],[-215,183]],88,b.body,8)
  b.slab(-219,114,35,154,91,rubber,0,9)
  b.slab(-47,57,294,28,87,b.stock,0,8)
  b.slab(245,123,233,36,74,tint(b.body,.75),0,4)
  b.slab(440,133,206,45,84,tint(b.body,.86),0,5)
  b.slab(705,88,428,76,89,b.fore,0,8)
  rail(b,123,905)
  grip(b,'ar',222,135,b.stock)
  trigger(b,222,138,97,carbon)
  b.finish(.45,.78)
  nose(b,915,85,tip,24)
  b.tubeZ(941,85,49,34,carbon)
  b.tubeZ(1229,85,66,27,carbon)
  if(b.mid){
    b.slab(-67,181,71,33,38,poly)
    b.tubeY(-90,195,59,14,black)
    b.slab(-90,226,45,11,39,black)
    b.tubeZ(909,85,38,40,black)
    b.slab(708,124,347,12,51,carbon)
    b.slot(291,87,244,23,44)
    for(let j=0;j<(b.near?8:5);j++){
      const d=511+j*(b.near?51:81)
      for(const s of sides)b.face([[d,73],[d+29,73],[d+35,80],[d+21,102],[d+14,102],[d,81]],3,ink,1,s*44)
    }
  }
  if(b.near){
    port(b,389,86,45,182)
    selector(b,223,118,44)
    b.slab(376,86,52,20,3,steel,-46)
    b.slab(311,95,17,29,8,black,-46)
    b.tubeX(335,87,63,11,black,68)
    b.tubeX(335,87,32,14,carbon,92)
    b.slab(331,159,14,31,28,black)
    for(const d of [-155,76,161,468,819,897])b.screw(d,111,45,7)
    b.screw(289,122,44,5)
    b.slot(-126,135,65,13,44)
    b.slot(47,88,68,17,44)
    if(b.fine){
      for(const s of sides){
        b.strip(255,60,441,3,2,tint(b.body,1.36),s*44)
        b.strip(255,66,441,3,2,tint(b.body,.6),s*44)
        for(let j=0;j<5;j++)b.strip(547+j*62,113,23,6,2,tint(b.body,1.33),s*45)
        for(let j=0;j<8;j++)b.strip(-218,55+j*17,28,5,3,black,s*45)
      }
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        b.bar([965,85+23*Math.cos(a),23*Math.sin(a)],[1201,85+23*Math.cos(a),23*Math.sin(a)],3,black,7)
      }
      b.label(75,117,45.2,'M107 A1',10)
      b.label(431,112,45.2,'.50 BMG',7)
      idPlate(b,412,136,42.4,'M107')
    }
  }
  return {end,tip,width:91,hold:634,floor:130,bipod:805,legs:266,reverse:true,mag:[432,217],
    drawMag:m=>magBox(m,432,127,168,174,65,'stanag',tint(b.body,.55),3,-4)}
}
