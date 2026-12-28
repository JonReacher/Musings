import {tint} from '../mesh.js'
import {ink,poly,carbon,steel,edge,nickel,black,white,brass,copper,red,rubber,sides} from './parts.js'
import {grip,trigger,magBox,rail,stock,backup,nose,pullTab} from './furniture.js'
import {selector,idPlate,port} from './rifles.js'

// Compact weapons are built around their own support hand and feed position.
// That keeps each magazine on the correct side of the firing hand in a reload.
function mp7(b){
  b.paint(0x424849,0x33393b,poly)
  stock(b,'slide',-54,163)
  b.finish(.73,.19)
  b.face([[106,58],[127,49],[524,49],[539,60],[539,116],[496,127],[335,124],
    [313,133],[262,132],[233,145],[190,139],[175,121],[111,111]],63,b.body,6)
  b.face([[186,105],[256,121],[242,149],[225,246],[178,246],[168,236],[186,146],[174,129]],49,b.stock,5)
  trigger(b,222,123,91,poly)
  b.slab(205,242,63,13,54,poly)
  b.slab(439,120,178,16,56,b.fore)
  rail(b,113,533)
  nose(b,534,85,571,13)
  selector(b,215,111,32)
  if(b.mid){
    b.slab(115,84,23,67,72,b.stock,0,5)
    b.slab(151,91,77,12,68,carbon)
    b.slab(275,74,273,12,68,poly)
    b.slab(438,85,161,31,71,black)
    backup(b,499)
  }
  if(b.near){
    port(b,244,79,34,72)
    idPlate(b,297,91,32,'MP7 A2')
    for(const s of sides){
      b.face([[195,153],[232,153],[216,229],[181,229]],3,tint(b.stock,.78),1,s*24)
      b.strip(268,121,38,7,7,black,s*34)
      for(let i=0;i<10;i++)b.slab(367+i*15,85,9,36,7,carbon,s*37)
      if(!b.fine)continue
      b.slab(178,95,72,5,12,edge,s*33)
      b.slab(116,67,15,12,17,black,s*36)
      b.strip(262,115,19,3,6,tint(b.body,1.31),s*33)
      for(let i=0;i<17;i++)b.strip(215-i*.99,157+i*4.25,27,1.7,1.6,tint(b.stock,1.34),s*26)
      b.strip(444,113,147,2,3,black,s*31)
    }
    b.screw(154,106,32,5);b.screw(329,111,32,5)
    b.screw(367,85,41);b.screw(502,85,41)
    for(let i=0;i<4;i++)b.slot(386+i*34,61,19,6,31)
    b.slab(209,147,31,9,57,black)
    b.label(255,58,32.6,'4.6 X 30',6,white)
  }
  return {tip:571,end:528,hold:437,width:75,floor:127,accessory:459,mag:[189,262],
    drawMag:m=>{
      // Straight extended stick sits inside the pistol grip.
      m.finish(.59,.67)
      m.face([[195,113],[229,113],[197,343],[156,343]],32,carbon,2)
      m.slab(176,343,54,10,41,rubber)
      if(m.near){
        for(const s of sides){
          m.strip(184,294,7,85,3,steel,s*16,.14)
          if(m.fine)for(let i=0;i<4;i++)m.tubeX(197-i*3,264+i*21,2.5,2.2,ink,s*16,8)
        }
        m.label(174,322,17,'40',6)
      }
      if(m.gun.slots.feed==='fast')pullTab(m,176,343,37)
    }}
}

function hoodedPost(b,d){
  b.slab(d,74,22,55,38,black,0,7)
  if(!b.near)return
  b.lathe(31,[[d+7,15],[d+7,19,carbon],[d-7,19,black],[d-7,15,steel],[d+7,15,black]],0,24)
  b.slab(d,39,7,16,4,black)
  b.screw(d,69,18,4)
}
function mp5(b,sd){
  b.paint(0x34393b,0x242a2c,0x262b2b)
  stock(b,'slide',-127,202)
  grip(b,'ergo',222,120,b.stock)
  trigger(b,222,124,85,poly)
  b.finish(.74,.16)
  b.face([[103,87],[370,84],[352,132],[301,128],[248,126],[231,133],[178,124],[155,108],[131,110]],60,b.stock,5)
  b.finish(.5,.82)
  b.slab(272,87,354,46,57,b.body,0,6)
  b.tubeZ(268,77,342,27,b.body,0,24)
  b.slab(106,80,34,65,67,black,0,7)
  b.face([[322,93],[414,90],[396,148],[327,150]],55,b.body,4)
  b.slab(359,146,77,9,59,black)
  b.tubeZ(506,63,224,14,carbon)
  b.slab(299,52,223,16,47,black)
  rail(b,195,407)
  selector(b,221,110,31)
  const end=sd?645:594,tip=sd?822:634
  if(sd){
    b.tubeZ(617,85,tip-412,32,carbon,0,28)
    b.tubeZ(526,86,217,42,b.fore,0,28)
    if(b.near){
      for(let i=0;i<21;i++)b.tubeZ(427+9.9*i,86,5.3,44,tint(b.fore,1.18),0,24)
      b.tubeZ(tip-8,85,16,33,black)
      b.tubeZ(tip-1,85,4,27,steel)
      b.label(tip-56,81,32.5,'MP5 SD',6,edge)
    }
  }else{
    nose(b,580,85,tip,13)
    b.face([[413,69],[589,75],[595,111],[567,121],[449,131],[406,117]],66,b.fore,7)
    if(b.near){
      for(let i=0;i<6;i++)b.slot(442+i*24,101,10,22,33,ink,.18)
      if(b.gun.slots.rail!=='bare')rail(b,429,565)
      b.slab(514,123,141,10,39,black)
    }
  }
  hoodedPost(b,end-1)
  if(b.mid){
    b.slab(142,48,54,15,51,carbon)
    b.tubeY(142,33,23,18,carbon)
    b.slab(328,154,12,32,23,poly)
    b.slab(248,87,270,14,67,steel)
    b.tubeZ(215,89,204,7,carbon,-36)
  }
  if(b.near){
    port(b,324,81,30,83)
    b.slab(548,52,29,13,48,steel,-32)
    b.tubeX(544,51,36,10,poly,-50)
    b.tubeY(142,30,5,19,ink)
    b.slot(381,123,29,12,27)
    b.screw(117,87,33,6);b.screw(307,113,30,5);b.screw(411,99,31)
    if(b.fine){
      b.slab(321,162,13,24,26,carbon)
      b.slab(321,174,15,8,31,poly)
      for(let j=0;j<6;j++)b.tubeX(544,51,2,11,black,-39-j*5)
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8
        b.tubeY(142+Math.cos(a)*18,33,18,1.4,black,Math.sin(a)*18,6)
      }
      for(const s of sides){
        b.strip(259,105,62,2,3,black,s*30)
        b.strip(257,120,54,1.2,3,steel,s*30)
        b.strip(242,75,198,2,4,ink,s*28)
        b.strip(296,81,170,1.6,5,edge,s*27)
        b.slab(375,136,31,6,4,steel,s*27)
      }
      b.label(221,64,26,sd?'MP5 SD6':'MP5 A5',7)
      b.label(367,112,28,'9X19',5.4,edge)
      for(let i=0;i<4;i++)b.strip(236+i*5,104,3,4,2,red,-31)
    }
  }
  return {tip,end,hold:512,width:68,floor:126,accessory:501,mag:[362,226],backup:false,
    drawMag:m=>magBox(m,361,125,57,197,35,'smg',0x41484a,38,-4)}
}
function boxed(b,ump){
  const end=ump?637:557,tip=ump?696:596,mag=ump?386:363
  b.paint(ump?0x353b3e:0x41484b,ump?poly:0x35393b,0x2d3335)
  if(ump){
    b.finish(.78,.19)
    b.face([[-162,55],[111,53],[118,79],[62,85],[-135,82],[-141,175],[-161,175]],46,b.stock,5)
    b.strip(-17,114,271,18,31,b.stock,0,-.301)
    b.slab(-166,112,16,128,53,rubber,0,4)
    b.slab(105,83,53,64,72,b.stock,0,5)
    b.tubeY(109,82,67,13,black,-30)
    b.screw(94,85,37,6)
  }else stock(b,'slide',-57,214)
  grip(b,'straight',222,122,b.stock)
  trigger(b,222,126,ump?95:78,b.stock)
  b.finish(.78,.17)
  b.face([[120,87],[432,96],[419,169],[mag-34,164],[mag-43,136],[264,129],
    [221,136],[181,127],[150,112]],65,b.stock,5)
  b.finish(ump?.68:.5,ump?.28:.72)
  b.slab((end+117)/2,78,end-117,60,66,b.body,0,9)
  b.slab(134,75,34,72,70,b.stock,0,6)
  b.slab((end+424)/2,111,end-421,31,69,b.fore,0,7)
  b.slab(mag,164,80,12,62,b.stock)
  b.slab((end+421)/2,126,end-427,9,36,black)
  rail(b,152,end-5)
  nose(b,end,85,tip,13)
  selector(b,222,110,33)
  port(b,336,83,34,87)
  backup(b,end-36)
  if(b.near){
    b.slot(ump?477:263,65,ump?161:210,10,33)
    const d=ump?555:343
    b.tubeX(d,65,37,8,black,-49)
    b.slab(d-6,65,33,18,22,carbon,-62,5)
    b.screw(164,97,33,6);b.screw(306,115,33,4);b.screw(mag,144,32,6)
    b.screw(end-12,88,33,5)
    idPlate(b,mag,120,33,ump?'UMP 45':'APC 9K')
    for(let j=0;j<(ump?5:3);j++)b.slot(444+j*34,85,19,10,33)
    for(const s of sides){
      b.slab((end+420)/2,110,end-443,20,6,black,s*35)
      if(!b.fine)continue
      b.strip(266,98,198,3,4,tint(b.body,1.36),s*33)
      b.strip(263,77,161,3,4,tint(b.body,.55),s*33)
      b.strip(252,125,61,3,3,black,s*33)
      b.slab(mag-44,142,15,11,9,carbon,s*32)
      for(let j=0;j<(ump?12:7);j++)b.slab(445+j*15,110,9,24,6,carbon,s*41)
    }
    b.label(248,84,34,ump?'.45 ACP':'9X19',6,edge)
  }
  return {tip,end,hold:ump?533:491,accessory:ump?530:490,floor:128,width:74,mag:[mag,239],
    drawMag:m=>magBox(m,mag,129,ump?64:54,ump?219:192,39,'smg',ump?poly:0x554f43,0,ump?3:-19)}
}

function p90(b){
  // The butt, two open hand wells and raised sight bridge make one shell.
  b.paint(0x343c3d,0x292e2f,poly)
  b.finish(.76,.13)
  b.face([[-113,72],[118,72],[164,82],[212,79],[232,124],[188,152],[150,165],
    [127,198],[100,207],[-82,214],[-111,196]],74,b.body,11)
  b.face([[87,79],[512,79],[541,97],[529,128],[505,145],[309,139],[267,126],
    [153,128],[98,147]],71,b.body,7)
  b.face([[176,116],[253,121],[243,165],[242,208],[263,229],[313,235],[357,211],
    [362,177],[345,137],[317,123],[431,126],[429,145],[413,152],[417,188],[437,199],
    [417,216],[381,214],[357,248],[324,260],[220,258],[199,236],[193,169],[155,139]],52,b.stock,7)
  b.face([[426,127],[499,131],[488,144],[491,187],[515,194],[499,206],[478,196],
    [468,162],[455,148],[416,145]],44,b.fore,5)
  b.slab(-118,140,21,137,75,rubber,0,7)
  b.slab(318,94,327,25,83,b.fore,0,6)
  b.slab(468,82,86,67,80,carbon,0,8)
  for(const s of sides){
    b.face([[224,49],[430,49],[447,85],[420,97],[403,63],[262,63],[251,98],[226,98]],10,carbon,2,s*38)
  }
  rail(b,219,509)
  nose(b,515,101,570,13)
  if(b.mid){
    b.slab(62,87,60,26,79,black)
    b.face([[256,131],[284,133],[283,175],[269,179],[272,158]],29,black,3)
    b.slab(472,116,142,25,76,b.fore,0,6)
  }
  if(b.near){
    for(const [d,h,x] of [[-75,112,37],[33,181,37],[105,115,37],[155,105,36],[363,115,36],[464,101,41],[515,115,36]])b.screw(d,h,x,5)
    b.slot(-62,185,52,8,37)
    b.slot(343,96,121,6,41)
    b.slab(426,92,39,18,114,black)
    b.tubeY(255,145,10,18,black)
    if(b.fine){
      for(const s of sides){
        b.strip(-9,167,165,2,2,ink,s*37,-.04)
        b.strip(129,138,47,3,2,tint(b.body,1.28),s*37,-.37)
        b.slab(432,93,36,26,22,black,s*55,4)
        for(let i=0;i<5;i++)b.strip(419+i*6,93,3,19,2,steel,s*66)
        for(let i=0;i<11;i++)b.strip(215+i*.7,162+i*5,29,2,2,tint(b.stock,1.37),s*26)
      }
      b.label(7,119,38,'P90',12)
      b.label(6,137,38,'5.7 X 28',6,edge)
      idPlate(b,83,144,37.4,'FN')
    }
  }
  return {tip:570,end:527,hold:409,backup:false,floor:156,width:83,bore:101,top:true,mag:[149,62],accessory:464,
    drawMag:m=>{
      m.finish(.43,.17)
      m.face([[-87,60],[-81,43],[-67,37],[175,37],[193,48],[416,48],[423,58],[423,80],[59,80],[38,75],[-87,77]],64,0x544e3e,6)
      m.slab(-78,58,25,47,73,black,0,4)
      if(m.near){
        for(const s of sides){
          m.strip(148,62,382,17,2,0x302d26,s*32)
          m.strip(133,70,396,2,2,0x907b57,s*32)
        }
        const n=m.fine?31:12
        for(let i=0;i<n;i++){
          const d=-39+i*365/n
          m.tubeX(d,61,67,5.6,0xa5824c,0,8)
          if(m.fine)m.tubeX(d,61,68,3.2,0x644a31,0,8)
        }
        for(let i=0;i<4;i++)m.slab(-52+i*12,45,4,15,66,0x877862)
        m.slab(186,53,16,33,68,poly)
        m.label(103,40,32.5,'50',7)
      }
      if(m.gun.slots.feed==='fast')m.slab(-72,34,41,13,44,0x79715a)
    }}
}

function m1014(b){
  b.paint(0x45484a,0x2c3131,0x303433)
  b.finish(.57,.72)
  b.tubeZ(52,98,228,17,carbon)
  b.strip(36,104,237,31,37,black,0,-.096)
  b.face([[-145,73],[-52,69],[48,86],[40,123],[-80,141],[-122,197],[-148,195]],52,b.stock,5)
  b.face([[-149,76],[-138,57],[-32,60],[38,75],[12,97],[-122,101]],60,poly,6)
  b.slab(-149,137,21,135,52,rubber,0,6)
  grip(b,'straight',222,127,b.stock)
  trigger(b,222,122,97,b.stock)
  b.finish(.52,.75)
  b.face([[125,93],[182,53],[201,48],[459,48],[508,67],[501,117],[440,132],[321,132],[293,127],[187,127],[147,116]],61,b.body,7)
  b.slab(273,124,161,12,43,black)
  rail(b,212,438)
  nose(b,475,78,1026,16)
  b.tubeZ(735,114,511,16,carbon)
  b.tubeZ(983,114,47,19,black)
  b.face([[486,84],[732,82],[747,105],[720,140],[495,140],[484,128]],69,b.fore,6)
  if(b.mid){
    b.slab(978,94,23,43,46,poly)
    b.slab(1005,55,27,24,23,black)
    b.tubeZ(768,114,28,21,black)
    b.tubeZ(490,79,87,21,black)
  }
  if(b.near){
    b.slab(180,54,44,19,37,black)
    b.tubeY(180,37,16,12,carbon)
    b.slab(365,83,143,32,4,black,31)
    b.slab(367,84,125,26,4,steel,33)
    b.tubeX(345,85,38,8,black,49)
    b.tubeX(345,85,16,12,carbon,70)
    b.screw(226,108,31,4);b.screw(316,112,31)
    b.screw(974,97,23,6)
    b.slot(-94,117,46,9,26)
    b.slot(299,80,139,6,30,black)
    for(let i=0;i<14;i++)for(const s of sides)b.strip(500+i*16,114,7,39,4,tint(b.fore,1.38),s*34,.2)
    b.lathe(78,[[1027,12],[1027,16,edge],[1015,16,steel],[1012,17,carbon],[1004,17,black]])
    if(b.fine){
      for(let j=0;j<9;j++)b.tubeZ(966+j*4,114,1.8,19.6,steel)
      for(const s of sides){
        b.strip(307,119,228,2,2,tint(b.body,1.42),s*30.7)
        b.strip(340,61,161,3,2,black,s*30.7)
        b.slab(1006,46,21,25,4,black,s*9)
      }
      b.slab(1004,39,6,11,4,brass)
      // The underside and left wall face the eye through the shell change.
      b.slab(392,131,111,5,43,black,0,2)
      b.slab(393,133,105,3,37,ink,0,1.2)
      b.slab(386,134,87,2,24,steel,0,.8)
      b.slab(389,135,65,1,13,carbon,0,.45)
      for(const s of sides){
        b.tubeZ(392,134,100,2.45,edge,s*19,10)
        b.slab(389,136,74,1.6,2,edge,s*9,.6)
      }
      b.tubeX(200,129,54,6,black)
      b.tubeX(200,129,2.2,6,red,-26.2)
      b.tubeX(200,129,2,5,steel,-27.8)
      b.tubeX(389,116,2.8,4.4,ink,-31)
      b.tubeX(389,116,2,3.1,steel,-32)
      b.slab(457,87,3,50,1.8,black,-30.6,.6)
      b.slab(461,87,1.3,50,1.8,edge,-30.6,.5)
      idPlate(b,262,99,30.6,'12 GA')
      b.label(373,86,31.6,'M1014',10,white,-1)
      b.label(372,101,31.6,'12 GA',6,edge,-1)
      b.screw(-76,88,30,6)
    }
  }
  return {tip:1026,bore:78,end:744,floor:139,hold:614,backup:false,width:71,mag:[405,124],shell:true,
    drawMag:m=>{
      m.finish(.64,.14)
      m.tubeZ(406,118,65,13,0xa33223)
      m.finish(.42,.68)
      m.tubeZ(376,118,15,13.5,brass)
      m.tubeZ(368,118,3,14.6,copper)
      m.tubeZ(366,118,2,5,nickel)
      if(m.fine){
        m.lathe(118,[[368,9],[365,9,brass],[365,7.8,0xb67e42],[367,7.8,copper]],0,22)
        m.tubeZ(365.5,118,1.4,2.6,edge,0,12)
        for(let j=0;j<3;j++)m.tubeZ(428+3*j,118,1,13.3,0x72211b)
      }
    }}
}

export function compact(b){
  switch(b.gun.id){
    case 'pdw':return mp7(b)
    case 'mp5':case 'sd':return mp5(b,b.gun.id==='sd')
    case 'p90':return p90(b)
    case 'apc':case 'ump':return boxed(b,b.gun.id==='ump')
    case 'm1014':return m1014(b)
  }
}
