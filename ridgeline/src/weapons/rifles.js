import {tint} from '../mesh.js'
import {ink,black,carbon,poly,steel,edge,nickel,white,sand,mud,olive,brass,red,rubber,sides} from './parts.js'
import {grip,magBox,trigger,rail,backup,nose,gasBlock,stock} from './furniture.js'

export function selector(b,d=222,h=106,x=31){
  if(!b.near)return
  for(const s of sides){
    b.tubeX(d,h,7,8,black,s*x)
    b.strip(d-9,h+3,24,8,5,carbon,s*(x+4.5),-.32)
    if(b.fine){
      b.tubeX(d,h,2,4,steel,s*(x+7),12)
      b.tubeX(d,h,2,2.3,ink,s*(x+8),6)
      for(let j=0;j<4;j++)b.strip(d-19+j*3,h+6-j,1.5,6,1,edge,s*(x+7),-.32)
      for(let i=0;i<3;i++){
        const a=i*Math.PI/2
        b.strip(d-16*Math.cos(a),h-15*Math.sin(a),5,2,1,i===1?red:white,s*(x+.8),a)
      }
    }
  }
}
export function idPlate(b,d,h,x,label){
  if(!b.fine)return
  for(const s of sides){
    b.slab(d,h,52,21,1.3,ink,x*s,.7)
    b.strip(d,h-.8,42,.55,.8,steel,s*(x+1))
    for(let i=0;i<10;i++)b.strip(d-18+i*3.9,h+3.8,i%3?1:2,5,.7,0xaaa99b,s*(x+1))
  }
  b.label(d,h-8.6,x+1.6,label,6.3)
}
export function port(b,d,h,x,len=113){
  if(!b.mid)return
  // Right-hand ejection window and a separate left-side bolt catch.
  b.slab(d,h,len+9,24,4,carbon,x)
  b.slab(d,h,len,17,3,ink,x+2)
  b.slab(d+len*.08,h,len*.73,12,2,steel,x+3)
  if(!b.fine)return
  b.slab(d+len*.12,h+2,len*.54,3,1.5,black,x+4)
  b.tubeX(d+len*.34,h,2,5,black,x+4,12)
  b.strip(d-6,h+13,len+14,3,4,edge,x+4)
  b.slab(d-11,h+22,len+5,16,4,tint(b.body,.81),x+4)
  b.slab(d-15,h+22,len*.7,11,2,black,x+7)
  b.screw(d+len*.45,h+28,x,3.3)
}

function barrelGuard(b,start,end,pattern='slot',width=65){
  const c=b.fore,d=(start+end)*.5,len=end-start,x=width*.5
  const quad=pattern==='quad',round=pattern==='round'
  b.finish(.53,.59)
  if(round)b.tubeZ(d,85,len,x+1,c,0,20)
  else b.slab(d,85,len,68,width,c,0,14)
  if(b.mid){
    b.slab(start+6,85,14,72,width+4,black,0,12)
    b.slab(end-6,85,14,68,width+1,tint(c,.83),0,12)
    if(quad)b.slab(d,121,len-13,10,38,black)
  }
  if(!b.near)return
  const n=Math.floor(len/(round?24:quad?25:35))
  for(const s of sides){
    if(quad){
      b.slab(d,85,len-15,38,7,tint(c,.63),s*x)
      for(let i=0;i<Math.floor((len-16)/15);i++){
        const a=start+16+i*15
        b.slab(a,85,9,41,6,carbon,s*(x+5))
        if(b.fine&&i%5===1)b.strip(a,85,3,9,2,edge,s*(x+8))
      }
      const cover= Math.min(125,len*.55)
      b.slab(start+cover*.73,85,cover,46,9,b.stock,s*(x+11),3)
      if(b.fine)for(let i=0;i<Math.floor(cover/10);i++)b.slab(start+cover*.23+5+i*10,85,5,42,3,tint(b.stock,1.28),s*(x+16))
    }
    for(let i=0;i<n;i++){
      const z=start+20+(len-40)*i/(n-1)
      if(round)b.tubeX(z,81,4,8.5,ink,s*x,12)
      else if(!quad){
        const w=pattern==='hk'?21:26
        b.strip(z,86,w+2,12,1,tint(c,1.28),s*x)
        b.strip(z,85,w,10,1.4,ink,s*(x+.4))
        if(b.hero)for(const k of sides)b.tubeX(z+k*(w/2-1),85,2,5,ink,s*(x+.5),8)
      }
      if(b.fine){
        for(const k of sides)b.box(s*(x-7)*.001,-.085+k*.027,-z*.001,.013,.0025,.019,ink,0,0,-s*k*.75)
        if(!quad)b.strip(z,100,23,2,1.9,tint(c,.71),s*x)
      }
    }
  }
  if(b.fine){
    b.screw(start+19,96,x+1,3.6)
    b.screw(start+42,96,x+1,3.6)
    for(let i=0;i<4;i++)b.slab(start+4+i*3,85,1.4,74,width+5,steel,0,12)
  }
}
function arLower(b,mag,heavy=false){
  const c=tint(b.body,.83),w=heavy?71:62,depth=heavy?120:103
  grip(b,'ar',222,123,b.stock)
  trigger(b,222,123,mag-depth*.5-243,c)
  b.finish(.56,.58)
  b.face([[141,79],[mag+depth*.55,79],[mag+depth*.55,153],[mag-depth*.52,166],
    [mag-depth*.54,134],[330,128],[253,128],[245,137],[199,133],[194,115],[159,100]],w,c,4)
  b.strip(mag,161,depth+13,11,w+5,tint(c,.78),0,-.099)
  if(!b.near)return
  const x=w*.5
  for(const s of sides){
    b.slab(307,117,67,10,6,tint(c,1.12),s*x)
    b.slab(331,117,16,13,8,black,s*(x+1))
    if(b.fine){
      for(let j=0;j<4;j++)b.strip(326+j*3,117,1,8,1,tint(steel,.95),s*(x+5.1))
      b.strip(320,103,8,25,5,tint(c,1.09),s*x,.07)
      b.strip(362,119,4,53,3,tint(c,1.15),s*x,.06)
    }
  }
  b.screw(183,94,x,5)
  b.screw(259,107,x,2.8);b.screw(286,107,x,2.8)
  b.screw(mag+depth*.42,101,x,5.1)
  selector(b,221,109,x+1)
  idPlate(b,mag+5,136,x+.8,({carbine:'M4A1',m16:'M16A4',rattler:'MCX',hk416:'HK416A5'})[b.gun.id]||b.gun.id.toUpperCase())
}
function arUpper(b,start,end,pattern){
  const c=b.body,tan=b.gun.slots.finish==='fde'
  b.finish(.52,.58)
  b.slab((start+128)/2,76,start-118,57,64,c,0,10)
  b.slab(156,75,53,59,65,c,0,12)
  barrelGuard(b,start,end,pattern)
  rail(b,147,end-4)
  if(!b.mid)return
  b.slab(161,62,18,21,87,black,0,5)
  for(const s of sides)b.slab(156,63,32,13,21,poly,s*39,3)
  if(!b.near)return
  port(b,324,81,33)
  b.slab(303,87,18,32,9,poly,-34)
  b.slab(302,79,25,19,6,carbon,-40)
  b.strip(240,81,78,6,3,tint(c,1.1),-32)
  b.slab(311,67,131,6,5,tan?mud:steel,-32)
  b.slab(326,69,92,3,6,black,-32)
  b.slab(255,83,20,24,14,carbon,37,6)
  b.bar([215,85,32],[174,93,50],9,black)
  if(b.fine){
    b.tubeZ(172,93,7,13,poly,51)
    for(let i=0;i<4;i++){
      b.slab(302,72+i*4,19,1.8,1.6,steel,-43)
      for(const s of sides)b.slab(145+i*7,63,3,9,3,steel,s*49)
    }
    b.slab(138,62,5,16,46,poly)
    for(let j=0;j<8;j++)b.slab(134,62,2,8,2,steel,j*5-18)
    for(const s of sides){
      b.strip(254,99,184,1.3,2,black,s*32)
      for(const [z,w] of [[184,9],[211,13],[315,11],[381,19],[432,6]])b.strip(z,56,w,1,1.3,tint(c,1.52),s*30)
    }
    b.label(245,69,32.6,b.gun.id==='m110'?'7.62':b.gun.id==='rattler'?'.300 BLK':'5.56',6.5,edge)
  }
}

// Receiver family, handguard and furniture vary independently. A shared
// frame keeps the trigger, hand stop, bolt and magazine in register.
const ar={
  // rear, rail end, shoulder, stock, handguard, receiver, rail, stock
  carbine:[-106,729,850,'sopmod','slot',0x44484a,0x918062,0x5f5949],
  mk18:[-81,665,704,'sopmod','quad',0x3c4144,0x655743,0x7d694d],
  hk416:[-114,766,828,'ctr','hk',0x57544b,0x877357,0x554e41],
  m16:[-189,792,969,'fixed','quad',0x383d3f,poly,poly],
  m27:[-156,763,903,'sopmod','quad',0x454a4e,0x42484a,0x484940],
  mk12:[-171,808,949,'fixed','round',0x4c5051,0x565843,0x505346],
  m110:[-194,857,1000,'prs','quad',0x988664,0x8e7e5b,0x847150],
  rattler:[-43,582,633,'wire','slot',0x42494c,0x474e4f,poly]
}
export function arRifle(b){
  const {id}=b.gun,[rear,end,tip,style,pattern,body,fore,furniture]=ar[id]
  const heavy=id==='m110',short=id==='rattler',start=heavy?485:451
  const mag=heavy?410:396
  b.paint(body,fore,furniture)
  stock(b,style,rear)
  arLower(b,mag,heavy)
  arUpper(b,start,end,pattern)
  nose(b,end-6,85,tip,heavy?15:13)
  if(tip-end>61){
    gasBlock(b,end+21,85,id==='m16')
    if(id==='m27'||id==='mk12')b.tubeZ(end+58,85,36,16,black)
    if(b.fine&&id==='carbine')b.tubeZ(tip-29,85,21,12,steel)
  }
  if(id!=='m16')backup(b,end-43)
  return {tip,end,hold:short?522:601,bipod:end-83,legs:159,mag:[mag,231],
    drawMag:m=>magBox(m,mag,130,heavy?108:93,heavy?160:170,49,id==='m16'||id==='mk12'?'stanag':'poly',id==='m110'?mud:carbon,heavy?7:26,heavy?5:2)}
}
const monolithic={
  scar:[-154,706,870,'fold',0xa3906b,0x978461,0x95805f],
  mk20:[-198,878,1014,'prs',0x9f8a60,0x998052,0x887456],
  bren:[-107,741,793,'fold',0x444a4c,0x394043,0x393e3f],
  m7:[-108,724,828,'wire',0x7a6d58,0x9c865c,0x71634c]
}
export function monolith(b){
  const {id}=b.gun,[rear,end,tip,style,body,fore,furniture]=monolithic[id]
  const light=id==='bren',sig=id==='m7',mag=light?391:406
  b.paint(body,fore,furniture)
  stock(b,style,rear,138)
  if(sig)arLower(b,mag,true)
  else{
    grip(b,'straight',222,123,b.stock)
    trigger(b,222,121,102,poly)
    b.finish(.76,.21)
    b.face([[118,97],[471,95],[464,143],[445,158],[352,166],[343,133],[292,125],[243,129],[173,121],[139,119]],68,tint(b.body,.81),4)
    b.strip(mag,160,light?104:117,10,70,tint(b.body,.62),0,-.06)
    selector(b,211,110,35)
    b.screw(162,110,34);b.screw(329,114,34,6)
    idPlate(b,mag,135,34.4,id.toUpperCase())
  }
  b.finish(.54,.67)
  b.face([[122,55],[137,47],[end-9,47],[end,56],[end,110],[459,110],[444,104],[131,104]],73,b.body,6)
  b.slab((459+end)/2,109,end-456,24,62,b.fore,0,5)
  if(sig)barrelGuard(b,467,end,'slot',76)
  rail(b,137,end-5)
  nose(b,end,85,tip,14)
  if(!light)gasBlock(b,end+20,85)
  backup(b,end-37)
  b.slot(339,64,268,10,36.7)
  port(b,319,83,37.8,115)
  if(b.near){
    b.slab(361,65,31,14,37,carbon,-52)
    b.slab(368,65,27,19,23,black,-72,4)
    for(const s of sides){
      b.strip(330,96,294,3,2,tint(b.body,.72),s*36.6)
      if(!sig)b.slab(end-88,97,145,26,6,black,s*37)
      if(b.fine&&!sig)for(let i=0;i<10;i++)b.slab(end-151+i*14,97,9,31,9,carbon,s*41)
    }
    if(!sig){
      const count=Math.floor((end-466)/30)
      for(let i=0;i<count;i++)b.slot(481+i*30,light?78:66,light?17:22,light?13:9,37,ink,light?.22:0)
      for(const d of [153,181,389,427,454,end-29])b.screw(d,87,37)
    }
    if(b.fine){
      for(let i=0;i<4;i++)b.slab(358+i*6,65,2,13,2,steel,-84)
      b.label(261,78,37,id==='mk20'?'MK 20 SSR':id==='scar'?'MK 17':sig?'M7 6.8':'BREN 2',9,light?nickel:ink)
    }
  }
  return {tip,end,width:sig?76:73,bipod:end-92,legs:173,mag:[mag,223],
    drawMag:m=>magBox(m,mag,131,light?94:106,light?168:158,48,light?'poly':'stanag',light?black:tint(b.body,.76),light?24:9,0)}
}
export function aug(b){
  b.paint(0x4d5541,0x646950,0x464e39)
  b.finish(.77,.14)
  b.face([[-143,55],[216,54],[249,62],[320,65],[402,88],[389,126],[255,137],[229,150],
    [196,145],[177,130],[120,127],[92,156],[-38,163],[-102,177],[-143,176]],72,b.body,8)
  b.slab(-148,115,21,131,68,rubber,0,7)
  b.slab(361,81,210,50,63,carbon,0,8)
  b.slab(317,62,194,20,43,black)
  b.slab(178,62,61,17,47,black)
  rail(b,142,463)
  b.slab(446,99,96,50,54,b.fore,0,11)
  nose(b,472,85,690,14);gasBlock(b,527)
  grip(b,'ar',222,132,b.stock)
  b.face([[304,122],[381,120],[351,141],[279,250],[256,258],[191,258],[187,246],[250,242],[319,135]],27,b.body,4)
  if(b.mid)b.strip(274,149,11,32,11,black,0,.31)
  b.slot(32,86,102,22,36)
  if(b.near){
    b.slab(371,74,48,19,27,poly,-41)
    b.screw(141,100,36,7);b.screw(216,111,36,6)
    for(let i=0;i<4;i++)b.slot(254+i*28,86,19,11,36)
    idPlate(b,116,79,36.4,'AUG A3')
  }
  return {tip:690,end:494,hold:467,accessory:456,mag:[35,223],behind:true,
    drawMag:m=>magBox(m,36,131,97,173,51,'poly',0x5f5847,25,0)}
}
