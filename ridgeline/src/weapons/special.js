// Fixed-issue game props. Their poses follow a shoulder or two-hand grasp,
// and share the armory's surface and shape builders with the small arms.
import {tint} from '../mesh.js'
import {ink,black,poly,carbon,steel,edge,nickel,white,olive,mud,brass,rubber,blue,sides} from './parts.js'
import {grip,stock,trigger,rail} from './furniture.js'
import {idPlate} from './rifles.js'

const amber=0xe3af43,od=0x656b46,pine=0x47533f
function ring(b,d,h,len,r,c=black,x=0){
  b.lathe(h,[[d+len/2,r-6],[d+len/2,r-3,steel],[d+len/2-3,r,c],
    [d-len/2+3,r,c],[d-len/2,r-3,carbon],[d-len/2,r-6,black]],x,32)
}
function sling(b,h,x,from,to,hang,c=olive){
  b.finish(.88,.06)
  for(const d of [from,to]){
    b.slab(d,h,24,23,22,black,x+8,4)
    b.tubeX(d,h,19,7,edge,x)
  }
  const path=(k,y=0)=>[from+(to-from)*k,h+hang*4*k*(1-k)+y]
  for(let j=0;j<13;j++){
    const t=j/13,u=(j+1)/13
    b.face([path(t),path(u),path(u,19),path(t,19)],6,c,1,x)
    if(b.fine)for(const offset of [3,15])b.face([path(t,offset),path(u,offset),path(u,offset+1.6),path(t,offset+1.6)],.6,tint(c,.65),0,x-3)
  }
  const d=from+(to-from)*.5
  b.slab(d,h+hang+10,33,28,12,black,x)
  b.slab(d,h+hang+10,24,16,13,c,x)
  b.slab(d,h+hang+10,6,21,16,steel,x)
}

export function at4(b){
  const h=93
  b.finish(.74,.24)
  b.tubeZ(430,h,1061,64,od,0,40)
  b.tubeZ(121,h,389,67,0x596347,0,36)
  b.tubeZ(466,h,322,65,0x6d724e,0,36)
  for(const d of [-74,329,615,900,963]){
    ring(b,d,h,d===963?46:35,d===963||d<0?79:70,d===963?rubber:poly)
    ring(b,d+6,h,9,d===963||d<0?80:72,carbon)
  }
  b.tubeZ(-104,h,24,73,black,0,32)
  b.tubeZ(-117,h,5,58,ink,0,32)
  b.tubeZ(978,h,9,61,black,0,32)
  b.tubeZ(985,h,7,59,ink,0,32)
  b.tubeZ(846,h,27,65,amber,0,32)
  b.tubeZ(869,h,9,65,amber,0,32)
  for(let i=0;i<5;i++)b.tubeZ(-83+i*12,h,5,78,i%2?carbon:black,0,32)
  for(const d of [352,738]){
    b.slab(d,38,151,36,71,pine,0,8)
    b.slab(d,21,135,14,63,poly)
    b.slab(d-2,13,122,11,48,0x58614b)
    b.slab(d+33,-4,46,44,31,carbon,0,7)
    b.tubeX(d+24,2,54,10,steel)
    b.screw(d+24,2,27)
    for(let i=0;i<5;i++)for(const s of sides)b.strip(d-60+i*9,17,4,14,6,carbon,s*26)
    for(const s of sides)b.slab(d+36,-35,22,51,6,poly,s*16)
    b.slab(d+36,-58,22,7,35,poly)
    b.slab(d+36,-34,6,31,3,d===738?amber:steel)
  }
  // Rear pad and folding forward support.
  b.slab(65,157,242,33,96,poly,0,11)
  b.face([[228,139],[299,133],[280,208],[257,222],[210,206]],62,pine,5)
  b.slab(249,159,64,28,66,carbon)
  b.screw(250,159,36,9)
  b.slab(627,156,117,24,61,black)
  b.slab(630,163,81,19,43,olive)
  b.finish(.49,.61)
  b.slab(432,64,195,23,14,carbon,-60)
  b.slab(460,63,79,15,16,pine,-65)
  b.slab(378,62,35,17,19,0x983528,-65)
  b.slab(316,54,26,23,17,steel,-54)
  b.slab(181,85,150,52,4,0x2d3429,-66)
  b.slab(699,90,125,38,3,0x7d825a,64)
  b.label(177,70,69,'M136 AT4',13,amber)
  b.label(177,93,69,'84 MM',9,white)
  b.label(693,84,66.4,'AT4',13,black)
  for(let i=0;i<6;i++)b.strip(162+13*i,107,8,2,2,edge,-68)
  for(let i=0;i<6;i++)b.slab(468+51*i,28,43,4,12,steel,7)
  sling(b,125,-64,114,760,85,0x747151)
}
export function maaws(b){
  const h=107
  b.finish(.49,.6)
  b.tubeZ(500,h,1072,64,0x566045,0,40)
  b.lathe(h,[[146,64],[126,72,carbon],[104,70,black],[84,66,pine],[6,64,olive],
    [-26,73,pine],[-35,77,steel],[-54,77,carbon],[-63,51,black],[-77,48,pine],
    [-169,93,od],[-174,97,steel],[-189,97,black],[-193,93,steel],[-193,86,ink],
    [-179,86,carbon],[-90,42,ink],[-67,41,black]],0,42)
  b.tubeZ(-68,h,11,42,ink,0,32)
  b.tubeZ(393,h,461,68,poly,0,36)
  b.tubeZ(406,h,264,69,0x3b4140,0,36)
  for(let i=0;i<21;i++)b.tubeZ(284+12*i,h,4,70,0x464b49,0,32)
  for(const d of [41,161,551,650,936,1042])ring(b,d,h,39,75,carbon)
  b.tubeZ(1029,h,37,62,carbon,0,32)
  b.tubeZ(1054,h,10,55,black,0,32)
  b.tubeZ(1061,h,6,47,ink,0,32)
  b.slab(80,170,206,44,96,olive,0,12)
  b.slab(63,196,161,19,83,poly,0,9)
  b.slab(287,164,194,39,76,pine,0,6)
  grip(b,'straight',234,177,poly)
  trigger(b,227,165,87,black)
  b.slab(642,161,88,46,81,pine,0,8)
  grip(b,'straight',651,178,pine)
  b.slab(436,53,100,41,76,carbon,-36)
  b.slab(378,38,246,25,53,pine,-49)
  b.slab(408,17,141,42,76,black,-54,7)
  b.lathe(-9,[[591,32],[591,44,steel],[533,44,pine],[515,40,black],[504,36,olive],
    [378,30,pine],[313,35,carbon],[306,39,steel],[284,39,black],[279,34,black],
    [248,37,rubber],[233,48,rubber],[227,48,steel],[221,46,rubber],[221,39,black],[228,35,ink]],-58,36)
  b.tubeZ(583,-9,9,34,blue,-58,32)
  b.tubeZ(226,-9,7,36,blue,-58,32)
  for(const s of sides){
    b.slab(221,-9+s*19,2,15,2,white,-58)
    b.slab(221,-9,2,2,19,white,-58+s*18)
  }
  b.tubeZ(220,-9,3,3,amber,-58)
  b.tubeY(390,-48,35,23,black,-58)
  b.tubeX(389,-9,39,22,pine,-99)
  for(let j=0;j<7;j++){
    b.tubeZ(259+j*4,-9,2,38,carbon,-58)
    b.tubeX(390,-9,2,23,steel,-97-j*3.5)
  }
  // Raised carrying handle and transport clamps.
  b.slab(788,-19,183,27,41,black,0,8)
  for(const s of sides){
    b.strip(788+s*88,13,98,21,29,pine,0,s*1.18)
    b.screw(788+s*75,-18,21,6)
    b.slab(788+s*101,49,49,29,48,black)
  }
  b.slab(755,109,152,46,4,black,-64)
  b.label(755,89,66.5,'M3 MAAWS',13,white)
  b.label(754,111,66.5,'84 MM',10,amber)
  b.slab(273,109,122,27,13,olive,-67)
  idPlate(b,276,110,74,'M3')
  b.slab(14,111,56,44,29,steel,-67,5)
  b.tubeY(23,106,71,17,carbon,-76)
  b.screw(14,106,90,9)
  b.tubeZ(959,h,11,65,amber,0,32)
}

export function mgl(b){
  b.paint(0x83785b,0x665b42,0x3b3a32)
  stock(b,'ctr',-131,163)
  grip(b,'ar',224,123,b.fore)
  trigger(b,222,124,86,b.fore)
  b.finish(.55,.64)
  b.face([[127,61],[254,51],[322,72],[353,137],[309,130],[246,134],[176,117],[145,113]],71,b.body,6)
  b.slab(404,62,461,39,75,b.body,0,6)
  b.slab(334,152,28,192,96,black,0,7)
  b.slab(551,145,38,173,106,b.fore,0,9)
  b.slab(437,157,241,25,63,black,0,9)
  b.tubeZ(692,90,274,38,black,0,28)
  for(let i=0;i<9;i++)b.tubeZ(626+i*17,90,8,44,carbon,0,24)
  b.tubeZ(784,90,78,42,black,0,24)
  b.tubeZ(821,90,29,45,carbon,0,24)
  b.tubeZ(837,90,5,35,ink,0,26)
  rail(b,245,783)
  b.slab(697,125,187,28,46,poly,0,5)
  for(const s of sides){
    b.slab(677,90,201,29,12,poly,s*41)
    for(let j=0;j<13;j++)b.slab(587+j*15,90,9,36,8,carbon,s*51)
  }
  b.tubeY(681,184,107,22,black)
  for(let j=0;j<9;j++)b.tubeY(681,150+j*10,4,23,carbon)
  b.tubeY(681,237,9,26,black)
  b.slab(388,36,135,23,64,black)
  b.slab(386,21,64,19,41,carbon)
  b.lathe(-7,[[435,26],[435,32,steel],[423,32,black],[338,32,carbon],[332,33,steel],
    [327,31,carbon],[327,26,black],[434,26,ink]],0,34)
  b.tubeX(394,-8,29,17,carbon,-37)
  b.tubeZ(342,-7,1,26,blue)
  b.tubeZ(340,-7,4,2,amber)
  b.tubeY(392,-40,18,15,black)
  for(const d of [161,190,276,312])b.screw(d,91,36,5)
  b.label(227,99,36.7,'M32 A1',8)
  b.tubeX(548,150,211,14,black)
  b.tubeX(334,150,222,13,carbon)
  b.slab(566,157,28,145,44,b.body,0,6)
}
export function cylinder(b){
  b.finish(.55,.63)
  // The fluted six-lobed cylinder turns as a unit between shots.
  b.tubeZ(440,161,177,73,black,0,32)
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3,x=72*Math.sin(a),h=161-72*Math.cos(a)
    b.tubeZ(440,h,175,39,0x72674e,x,20)
    b.tubeZ(355,h,17,40,0x574e39,x,20)
    b.tubeZ(343,h,9,31,brass,x,20)
    b.tubeZ(338,h,7,25,0xaa8247,x,20)
    b.tubeZ(334,h,4,8,nickel,x,14)
    b.tubeZ(522,h,19,40,0x5f553e,x,20)
    b.tubeZ(533,h,5,32,ink,x,20)
  }
  for(const d of [372,509])ring(b,d,161,19,112,carbon)
  for(const s of sides)b.slab(452,157,62,22,9,0xb7a379,s*103)
  b.label(452,152,108,'40 MM',8,black)
}

// Both of these props are authored broadside, then turned to face the
// viewer. The knife's hilt is centred on the origin of the hand.
export function okc(b){
  const leather=0x805738
  b.finish(.46,.77)
  b.face([[-17,-66],[-17,-205],[-10,-228],[1,-241],[13,-262],[15,-230],
    [15,-189],[21,-177],[21,-139],[16,-123],[16,-66]],8,0x3e4546,2)
  for(const s of sides){
    b.face([[-16,-82],[-16,-206],[-8,-229],[12,-258],[0,-224],[-6,-202],[-6,-82]],1.4,steel,.46,s*3.6)
    b.face([[-19,-118],[-19,-200],[-13,-221],[12,-260],[-11,-214],[-16,-197],[-16,-118]],1,nickel,.25,s*3.2)
    b.face([[2,-112],[2,-195],[6,-209],[9,-201],[9,-112]],1,black,.5,s*4)
  }
  for(let i=0;i<9;i++)b.strip(-18,-81-i*4,7,2.3,8,edge,0,-.4)
  b.label(3,-104,4.8,'OKC',5)
  b.slab(5,-66,93,13,32,black,0,4)
  b.slab(-29,-61,18,13,24,poly)
  b.tubeY(40,-66,12,13,carbon)
  b.tubeY(40,-66,14,8,ink)
  b.finish(.78,.13)
  b.tubeY(0,2,128,22,leather,0,24)
  for(let j=0;j<7;j++){
    const y=-51+j*17
    b.tubeY(0,y,6,23,0x4e3626,0,24)
    b.tubeY(0,y+8,10,24,0x77533c,0,24)
    for(const s of sides)b.slab(0,y+6,21,3,2,0x976746,s*23)
  }
  b.tubeY(0,-54,13,25,black)
  b.tubeY(0,59,21,24,mud)
  b.tubeY(0,74,12,25,black)
  b.tubeY(0,82,7,19,steel)
  b.screw(3,59,24,6)
}
// Separate 6Kh5 pattern for the patrol. The two sides of the blade
// meet around the cutter eye, so the opening survives a silhouette.
export function patrolBlade(b){
  b.finish(.44,.79)
  b.face([[-15,-62],[-15,-163],[-3,-195],[1,-216],[8,-195],[7,-164],
    [3,-159],[2,-138],[7,-132],[7,-62]],7,0x535b5e,1.5)
  b.face([[7,-62],[7,-132],[12,-138],[12,-159],[7,-164],[8,-195],
    [15,-173],[15,-62]],7,steel,1.2)
  for(const s of [-1,1]){
    b.face([[-15,-77],[-15,-164],[-2,-196],[1,-216],[-9,-163],[-9,-77]],1,0xc1c3b6,.3,s*3.5)
  }
  for(let i=0;i<10;i++)b.strip(14,-80-i*4,6,2,8,edge,0,-.4)
  b.slab(1,-60,66,10,26,black)
  b.tubeY(32,-60,11,12,black)
  b.tubeY(32,-60,12,8,ink)
  b.finish(.76,.14)
  b.slab(0,0,43,114,32,0x41312f,0,8)
  for(let i=0;i<5;i++)b.slab(0,37-i*18,46,7,36,0x2e2322,0,3)
  b.finish(.47,.67)
  b.slab(0,61,45,17,37,black,0,4)
  b.screw(0,60,19,5)
  if(b.fine){
    for(const s of sides){
      b.strip(-8,-128,8,113,1,edge,s*3.5)
      b.slab(2,53,18,17,4,poly,s*18)
      for(let i=0;i<5;i++)b.strip(0,35-i*18,35,1,1,0x5a493b,s*18)
    }
    b.label(0,-75,4,'6',5,nickel)
    b.tubeX(0,51,43,3,steel)
    b.tubeX(0,51,44,2,ink)
  }
}

export function pdm(b){
  b.finish(.81,.17)
  const shell=[[-101,55],[-94,11],[-26,-69],[7,-77],[38,-64],[94,11],[102,55],
    [94,66],[68,73],[0,78],[-68,73],[-94,66]]
  b.face(shell,82,pine,9)
  b.face(shell.map(([x,y])=>[x*.996,y*.996]),12,poly,3)
  b.face(shell.map(([x,y])=>[x*.96,y*.96]),7,0x66704b,3,42)
  b.face([[-74,52],[-70,27],[-16,-41],[18,-41],[70,27],[74,52],[67,56],[-66,56]],4,olive,2,46)
  b.face([[-28,-55],[-14,-68],[9,-69],[28,-52],[24,-7],[-24,-7]],13,carbon,3,47)
  b.tubeX(0,-38,17,19,od,51)
  b.tubeX(0,-38,7,15,black,57)
  b.tubeX(0,-38,6,8,amber,60)
  b.slab(0,14,83,25,3,pine,49)
  b.label(0,7,51,'M86',12,white)
  b.label(0,35,49,'PDM',8,white)
  for(const s of sides){
    b.strip(58*s,-7,103,8,6,0x85815a,47,s*.97)
    b.screw(82*s,51,45,6,carbon)
    b.screw(47*s,-13,45,4,carbon)
    b.strip(47*s,41,9,11,6,tint(pine,.79),51)
  }
  b.slab(0,71,105,9,79,black)
}
