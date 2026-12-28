import {tint} from '../mesh.js'
import {ink,black,poly,carbon,steel,edge,white,mud,sand,olive,brass,nickel,rubber,sides,teal,blue} from './parts.js'

// A muzzle's decorative profile also defines the exit used for flashes.
const sleeves={
  rc2:[172,22,0x827561],rc762:[198,24,0x544f43],slx:[174,24,0x726147],slh:[145,24,carbon],
  nt4:[165,23,0x494b48],ultra:[207,24,0x3d4541],ultra338:[227,28,0x4a4b47],qdl:[231,38,0x4b504d],
  qd9:[161,23,carbon],tirant:[186,21,black],mp7can:[160,21,0x3b4141],
  p90can:[152,22,carbon],omega:[117,20,carbon],kac45:[178,21,black]
}
const sleevesLabel={
  rc2:'556 RC2',rc762:'762 RC2',nt4:'NT4',ultra:'ULTRA 9',ultra338:'338 ULTRA',
  mp7can:'ROTEX-II',p90can:'P90 QD',omega:'OMEGA 9K',kac45:'MK 23',qd9:'QD',tirant:'TI-RANT'
}
export function muzzle(b,p){
  const id=b.gun.slots.muzzle,t=p.tip,h=p.bore||85
  b.finish(.51,.73)
  if(id==='plain'||id==='integral'){
    if(b.near)b.tubeZ(t+.65,h,2,id==='integral'?10:b.gun.pellets?13:6,ink)
    return t+2
  }
  if(sleeves[id]){
    const [len,r,metal]=sleeves[id],end=t+len
    if(!b.fine){
      b.tubeZ(t+len*.5,h,len,r,metal)
      if(b.near){
        b.tubeZ(t+12,h,28,r+1,black)
        b.tubeZ(end,h,2,r*.64,ink)
      }
      return end
    }
    const tbac=id.startsWith('ultra'),sig=id==='slx'||id==='slh',soc=id==='rc2'||id==='rc762'
    const pistol=['kac45','omega','tirant'].includes(id),bt=['p90can','mp7can','qd9'].includes(id)
    const rings=tbac?9:id==='omega'?6:sig?1:soc?2:id==='qdl'?4:0
    const face=[[end-9,6],[end,6,ink],[end,r-3,black],[end-2,r-1,steel],[end-7,r-1,metal],[end-8,r,edge]]
    for(let i=0;i<rings;i++){
      const d=end-12-(len-51)*(i+1)/(rings+.35)
      face.push([d+3,r,metal],[d+2,r+.25,tint(metal,1.16)],[d+1,r,tint(metal,.8)],[d,r,tint(metal,.76)])
    }
    face.push([t+24,r,metal],[t+22,r-1,steel],[t+18,r-2,black],[t+16,r,ink],[t+8,r,carbon],[t+6,r-1,edge],[t+5,r-1,ink],[t-5,r-2,carbon],[t-6,10,black])
    b.lathe(h,face,0,b.hero?40:20)
    b.tubeZ(end-4,h,2,7,ink)
    b.lathe(h,[[t+29,r],[t+27,r+1,steel],[t+14,r+1,black],[t+13,r,edge]],0,40,1.2)
    if(!b.hero)return end
    // Preserve the quiet broad panels of the precision cans. Smaller
    // sleeves have richer variation at the front and locking collar.
    const endRing=(d,w,c)=>b.lathe(h,[[d+w,r-1],[d+w-1,r+.8,steel],
      [d+1,r+.8,c],[d,r-1,black]],0,32)
    const studs=(d,n,width,length,c)=>{
      for(let j=0;j<n;j++){
        const a=j*Math.PI*2/n
        b.box(r*.001*Math.sin(a),(.001*r*Math.cos(a)-.001*h),-d*.001,.001*width,.002,.001*length,c,0,0,-a)
      }
    }
    const marks=(n,k,radius,c)=>{
      for(let j=0;j<n;j++){
        const a=(j+.5)*Math.PI*2/n
        b.tubeZ(end+.1,h+Math.cos(a)*k,.5,radius,c,Math.sin(a)*k,10)
      }
    }
    if(soc){
      endRing(t+29,5,metal)
      b.slab(t+16,h-r-1.8,22,5,12,carbon)
      b.slab(t+11,h-r-4.2,9,2,10,steel)
      for(let i=0;i<3;i++)b.strip(t+8+i*3,h-r-5.3,1.4,1,10,black)
      marks(4,r-8,2.1,ink)
    }else if(sig){
      const n=id==='slx'?12:8
      for(let j=0;j<n;j++){
        const a=(j+.5)*Math.PI*2/n
        const point=(d,t)=>[d,h+Math.cos(t)*r,Math.sin(t)*r]
        b.bar(point(t+46,a),point(end-26,a+.15),2.7,tint(metal,.91),8)
        b.bar(point(t+48,a),point(end-27,a+.15),3.1,tint(metal,1.06),8)
      }
      endRing(end-23,8,tint(metal,.83))
      studs(end-13,16,3,7,poly)
      marks(12,r-7,2.4,ink)
    }else if(id==='nt4'){
      for(let i=0;i<9;i++){
        const d=t+44+i*11.8
        for(let j=0;j<12;j++){
          const a=(j+(i%2?.5:0))*Math.PI/6
          if(Math.abs(Math.cos(a))<.27&&i<5)continue
          const x=Math.sin(a)*r,y=Math.cos(a)*r-h
          b.tube(x*.001,y*.001,-d*.001,.0038,.00115,0x242c2c,1,10,0,0,-a)
          b.tube(x*.001,y*.001,-d*.001,.0031,.0014,0x353c3d,1,10,0,0,-a)
        }
      }
      b.slab(t+20,h-r-1,27,6,18,black)
      b.slab(t+10,h-r-4,14,4,12,steel)
      endRing(end-17,6,carbon)
    }else if(id==='qdl'){
      endRing(t+37,12,black)
      endRing(t+58,10,carbon)
      endRing(end-21,10,carbon)
      studs(t+53,20,5,10,steel)
      for(const x of sides)b.slab(t+26,h-r-3,57,18,10,poly,x*9,4)
      b.tubeX(t+51,h-r-1,35,5,steel)
      b.screw(t+51,h-r-1,17,4)
      b.slab(t+15,h-r-10,29,10,23,steel)
      marks(6,r-10,3.7,carbon)
    }else if(pistol||bt){
      const trim=id==='tirant'?0x736043:id==='mp7can'?0x60584e:carbon
      if(id!=='omega')endRing(end-16,7,trim)
      if(bt){
        studs(t+38,14,5,13,poly)
        endRing(t+44,6,steel)
        b.slab(t+15,h-r-2,25,6,11,black)
        b.tubeY(t+16,h-r-6,2,5,nickel)
      }else{
        endRing(t+29,6,trim)
        if(id==='tirant')studs(end-27,18,3,22,carbon)
        if(id==='kac45')for(let j=0;j<4;j++)endRing(t+42+j*5,3,carbon)
      }
      marks(id==='omega'?3:4,r-7,2.5,carbon)
    }else if(tbac){
      endRing(t+31,4,carbon)
      marks(2,r-8,2.3,steel)
    }
    const center=sig?t+37:id==='nt4'?t+62:bt?t+len*.58:t+len*.55
    if(sig){
      for(const s of sides)b.slab(center,h,19,10,3,metal,s*(r-.7))
    }
    b.label(center,h-3,r+(sig?.9:1),sleevesLabel[id]||id.toUpperCase(),sig?5:5.5,white)
    return end
  }
  if(id==='tank'){
    // The characteristic silhouette has two genuinely open vents. A
    // solid lower-detail form keeps the far rig's shadow inexpensive.
    if(!b.near)b.face([[t-2,h-21],[t+114,h-37],[t+114,h+37],[t-2,h+21]],100,black,7)
    else{
      b.tubeZ(t,h,24,25,poly)
      b.slab(t+9,h,27,47,84,poly,0,6)
      for(const s of sides){
        b.face([[t+7,h+s*23],[t+101,h+s*38],[t+114,h+s*38],[t+114,h+s*24],[t+10,h+s*13]],96,carbon,3)
        b.strip(t+47,h+s*18,63,3,95,ink,0,s*.121)
      }
      b.face([[t+46,h-29],[t+62,h-31],[t+53,h+31],[t+39,h+28]],100,poly,4)
      b.slab(t+104,h,20,75,100,black,0,5)
      if(b.fine){
        b.tubeZ(t+24,h,4,15,ink)
        b.tubeZ(t+56,h,9,13,ink)
        b.slab(t+115,h,2,59,81,carbon,0,5)
        b.label(t+104,h-2,50.8,'50',7,edge)
      }
      b.tubeZ(t+116,h,2,16,ink)
    }
    return t+116
  }
  const brake=id==='brake',fork=id==='warcomp',len=brake?78:fork?67:54
  const end=t+len,r=brake?19:15
  if(!b.fine){b.tubeZ(t+len*.5,h,len,r,black);return end}
  // A dark collar, short shoulder and open vents. At inspection scale
  // the gaps show the background and cast a second row of silhouettes.
  const start=t+(fork?30:brake?16:17)
  b.lathe(h,[[start-5,6],[start,6,ink],[start,r-3,black],[start-1,r,edge],[t+14,r,carbon],
    [t+13,r-1,edge],[t+10,r-1,black],[t+9,r+1,steel],[t+3,r+1,black],[t,11,steel],[t,6,ink]],0,32)
  b.tubeZ(start-4,h,2,7,ink)
  const collar=(front,back,rim)=>{
    b.lathe(h,[[back,8],[front,8,ink],[front,r-2,rim],[front-1,r,steel],[back+1,r,carbon],
      [back,r-1,black],[back,8,ink]],0,32)
  }
  if(brake){
    for(let j=0;j<3;j++){
      const d=start+21*j
      for(const s of sides)arc(b,d-1,d+13,h,r,8.8,s>0?0:Math.PI,1.73,carbon)
      collar(Math.min(d+21,end),d+12,steel)
    }
  }else if(fork){
    for(let j=0;j<3;j++){
      arc(b,start-1,end,h,r,9,(j+.5)*Math.PI*2/3,1.49,carbon)
      for(const x of sides){
        const a=x*.48,at=t+16+j*5.5
        b.tube(Math.sin(a)*.015,Math.cos(a)*.015-h*.001,-at*.001,.002,.00075,ink,1,12,0,0,-a)
      }
    }
  }else{
    for(let j=-2;j<=1;j++)arc(b,start-1,end-6,h,r,9,(j+.5)*Math.PI/3,.59,carbon)
    arc(b,start-1,end-6,h,r,9,Math.PI,1.63,carbon)
    collar(end,end-7,carbon)
    b.lathe(h,[[end-2,r],[end-2,r+.4,edge],[end-3,r+.4,poly],[end-3,r,ink]],0,32)
  }
  return end
}
// A section of a hollow curved shell, with smooth outside normals, a
// dark interior, flat sides and a narrow chamfer around the leading edge.
function arc(b,back,front,h,r,inner,center,width,c){
  const n=Math.ceil(width*6)
  const point=(a,d,l)=>[Math.sin(a)*l*.001,(Math.cos(a)*l-h)*.001,-d*.001]
  const axis=(a,k=1)=>[k*Math.sin(a),k*Math.cos(a),0]
  function quad(p,q,u,v,n,m,col){
    const start=b.positions.length/3
    for(const [i,j] of [[p,n],[q,m],[u,m],[v,n]]){
      b.positions.push(...i);b.normals.push(...j)
      b.colors.push((col>>16)/255,(col>>8&255)/255,(col&255)/255)
    }
    b.indices.push(start,start+1,start+2,start+2,start+3,start)
  }
  for(let j=0;j<n;j++){
    const a=center-width/2+width*j/n,e=a+width/n
    const A=point(a,back,r),B=point(e,back,r),C=point(e,front-1,r),D=point(a,front-1,r)
    const E=point(a,back,inner),F=point(e,back,inner),G=point(e,front,inner),H=point(a,front,inner)
    const I=point(a,front,r-1),J=point(e,front,r-1)
    const bevel=t=>[Math.sin(t)*Math.SQRT1_2,Math.cos(t)*Math.SQRT1_2,-Math.SQRT1_2]
    const normal=[0,0,-1]
    quad(A,B,C,D,axis(a),axis(e),c)
    quad(F,E,H,G,axis(e,-1),axis(a,-1),ink)
    quad(D,C,J,I,bevel(a),bevel(e),edge)
    quad(I,J,G,H,normal,normal,steel)
    if(!j){
      const side=axis(a-Math.PI/2)
      quad(E,A,D,I,side,side,black)
      const first=b.positions.length/3
      for(const p of [E,I,H]){
        b.positions.push(...p);b.normals.push(...side)
        b.colors.push(.125,.16,.18)
      }
      b.indices.push(first,first+1,first+2)
    }
    if(j===n-1){
      const side=axis(e+Math.PI/2)
      quad(B,F,J,C,side,side,black)
      const first=b.positions.length/3
      for(const p of [F,G,J]){
        b.positions.push(...p);b.normals.push(...side)
        b.colors.push(.125,.16,.18)
      }
      b.indices.push(first,first+1,first+2)
    }
  }
}
function bipod(b,p){
  const d=p.bipod||p.end-23,h=p.floor||119
  const length=p.legs||202
  const direction=p.reverse?-1:1
  b.finish(.53,.72)
  b.slab(d,h+1,46,34,61,carbon,0,4)
  if(b.mid)b.slab(d,h-9,59,18,65,black)
  if(b.near){
    b.tubeX(d,h+17,83,9,black)
    b.screw(d,h+17,41,6)
  }
  const ranges=[]
  b.legs={d,h,direction,ranges}
  for(const s of sides){
    const first=b.positions.length/3
    const x=s*37,f=s*49,e=d+direction*length
    b.bar([d,h+19,x],[e,h+22,f],8.2,black)
    b.slab(e,h+23,34,24,24,rubber,f,5)
    if(!b.near){
      ranges.push([first,b.positions.length/3])
      continue
    }
    b.bar([d+direction*24,h+19,x],[d+direction*length*.61,h+21,(x+f)/2],10,carbon)
    b.bar([d-direction*12,h+9,s*18],[d+direction*64,h+24,x],4,steel)
    if(b.fine){
      for(let j=0;j<10;j++)b.tubeZ(d+direction*(25+j*7),h+20,2.9,11,steel,x+j*s*.38,12)
      for(let j=0;j<3;j++)b.tubeZ(e+j*5*direction,h+22,3,15,poly,f,12)
      b.tubeZ(d+direction*length*.62,h+21,13,11.5,steel,(x+f)/2)
    }
    ranges.push([first,b.positions.length/3])
  }
}
export function underbarrel(b,p){
  const kind=b.gun.slots.under
  if(kind==='bare')return
  if(kind==='bipod')return bipod(b,p)
  const d=p.handle||p.hold||601,h=p.floor||119
  const c=b.stock
  b.finish(.79,.1)
  b.slab(d,h+3,kind==='angled'?133:56,16,45,black)
  if(kind==='stop'){
    b.face([[d-27,h+6],[d+21,h+6],[d+19,h+12],[d-4,h+14],[d-12,h+38],[d-17,h+41],
      [d-25,h+39],[d-28,h+34]],19,carbon,3)
    if(b.fine){
      b.screw(d-18,h+30,9,3)
      for(let i=0;i<6;i++)b.strip(d-5-i*1.2,h+15+i*3.4,4,1.5,18,steel)
    }
  }else if(kind==='angled'){
    b.face([[d-65,h+10],[d-45,h+9],[d+36,h+42],[d+48,h+6],[d+65,h+10],[d+57,h+55],[d+34,h+56],[d-65,h+21]],37,c,3)
    if(b.near)for(let i=0;i<8;i++)b.strip(d-46+i*11,h+29+i*3.8,5,4,36,black,0,.3)
    if(b.fine){
      b.screw(d+49,h+45,18,4)
      b.face([[d-8,h+37],[d+8,h+39],[d+6,h+55],[d+1,h+54]],32,c,2)
      for(const s of sides)b.strip(d-9,h+30,94,1,1,black,s*18.5,.34)
    }
  }else if(kind==='stub'){
    b.face([[d-25,h+8],[d+22,h+8],[d+17,h+22],[d+24,h+67],[d+16,h+72],
      [d-16,h+72],[d-22,h+65],[d-17,h+27]],38,c,7)
    if(b.near){
      b.slab(d+3,h+68,38,11,37,poly,0,5)
      for(let i=0;i<6;i++){
        const y=h+23+i*7
        b.strip(d+19+.9*i,y,5,3,27,tint(c,.74))
        b.strip(d-18-.52*i,y,5,3,27,tint(c,.74))
      }
    }
    if(b.fine){
      for(const s of sides){
        b.face([[d-10,h+18],[d+11,h+18],[d+16,h+60],[d-10,h+60]],2,tint(c,.7),.4,s*19)
        for(let i=0;i<9;i++)b.strip(d+2,h+22+4*i,23,1.8,1.4,c,s*20)
      }
      b.slab(d+1,h+39,23,11,43,black,0,2)
      b.label(d+1,h+36,21.7,'BCM',6,nickel)
      b.tubeY(d+3,h+74,3,14,black,0,24)
    }
  }else{
    if(!b.fine){
      b.tubeY(d,h+58,103,20,c)
      if(b.near)b.tubeY(d,h+104,19,24,poly)
    }else{
      b.turn(0,-h*.001,-d*.001,[
        [.016,-.105],[.021,-.104,poly],[.021,-.098,c],[.019,-.096,c],[.018,-.029,c],
        [.021,-.023,c],[.024,-.02,c],[.024,-.012,c],[.022,-.01,c],[.022,-.007,black]
      ],28,1)
      for(let j=0;j<10;j++){
        const r=.0195+j*.0001,y=-.001*(h+30+j*7)
        b.turn(0,y,-d*.001,[[r-.002,-.002],[r,-.0009,tint(c,.81)],[r,.001,c],
          [r-.002,.002,tint(c,1.09)]],28,1)
      }
      b.slab(d,h+14,44,12,42,c,0,3)
      b.turn(0,-h*.001,-d*.001,[[0,-.114],[.018,-.114,poly],[.022,-.112,black],
        [.023,-.109,poly],[.023,-.102,c],[.019,-.101,black]],36,1,.00055)
      b.tubeY(d,h+114,2,13,black)
      b.strip(d,h+115,20,1,4,steel)
    }
  }
  if(b.fine){
    for(const s of sides){
      b.strip(d,h+1,52,3,4,carbon,s*22)
      b.strip(d,h-2,54,1.5,3,steel,s*22)
    }
  }
  b.screw(d,h+4,22,3.7)
}
// A small recessed LED, a polished reflecting cone and a dark retaining
// ring read as separate surfaces, even at a grazing inspection angle.
function reflector(b,front,h,x,r){
  if(!b.hero){
    b.tubeZ(front-3,h,2,r+.6,nickel,x,24)
    b.tubeZ(front-2,h,1,r*.68,white,x,16)
    b.tubeZ(front-1,h,1,r*.26,0xf2cf86,x,12)
    return
  }
  b.finish(.21,.89)
  b.lathe(h,[[front-6,r*.18],[front-6,r*.28,black],[front-5.6,r*.32,edge],
    [front-5.4,r*.39,carbon],[front-4.8,r*.56,0x969383],[front-3.3,r*.78,0xa49e8c],
    [front-1.6,r*.92,0x636e75],[front-1.5,r*.97,0xaab5bb],[front-1.5,r+.8,black]],x,32)
  b.tubeZ(front-6.5,h,1.4,r*.19,0xe2ce93,x,16)
  b.slab(front-5.8,h,.5,r*.24,r*.24,0xffebad,x,0)
  b.finish(.46,.76)
}
function flashlight(b,d,h,x){
  b.finish(.46,.8)
  b.slab(d-18,h,47,15,21,black,x*.64)
  if(!b.fine){b.tubeZ(d,h,108,15,poly,x);return}
  b.lathe(h,[[d+64,12],[d+64,17,steel],[d+60,19,carbon],[d+55,19,black],[d+52,17,edge],
    [d+27,17,carbon],[d+22,13,steel],[d-43,13,poly],[d-46,15,steel],[d-58,15,black],[d-61,12,carbon],[d-61,2,black]],x)
  reflector(b,d+64,h,x,12)
  for(let j=0;j<6;j++)b.tubeZ(d+28+j*4,h,2,18,poly,x)
  b.tubeZ(d-61,h,4,9,rubber,x)
  b.slab(d-19,h,55,21,26,poly,x*.65,4)
  b.slab(d-13,h,27,18,17,steel,x*.43,3)
  for(const sign of sides){
    b.tubeY(d-18+sign*18,h-11,3,5,steel,x*.62)
    b.tubeY(d-18+sign*18,h-13,1.6,3,ink,x*.62,6)
  }
  b.lathe(h,[[d-47,14],[d-48,15.4,steel],[d-55,15.4,black],[d-56,14,poly]],x,32,1.3)
  if(b.hero){
    b.slab(d-5,h,50,11,3,carbon,x-12)
    b.label(d-5,h-3,Math.abs(x)+13.6,'SCOUT',5,white,-1)
    for(const y of [-1,1])b.strip(d-5,h+6*y,49,.6,1,edge,x-12)
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5
      b.box((x+18*Math.sin(a))*.001,-(h-18*Math.cos(a))*.001,-(d+57)*.001,.004,.002,.009,poly,0,0,-a)
    }
  }
}
function pistolLight(b,p,rail){
  const lam=rail==='lam',small=rail==='tlr',v=rail==='x400'
  const d=lam?679:small?618:629,h=lam?119:small?109:113
  const front=d+(lam?63:small?37:v?69:62),r=lam?25:small?16:21
  const c=lam?0x343a38:small?0x474e50:poly
  b.finish(.62,.46)
  if(!b.mid){
    b.slab(d,h-7,front-d+45,45,r*2,c)
    return
  }
  b.slab(d-9,93,lam?101:small?55:76,12,45,black)
  b.slab(d-7,h,lam?96:small?52:75,lam?58:small?33:v?49:38,lam?51:42,c,0,6)
  if(!b.fine)b.tubeZ(front-13,h,34,r,carbon)
  else{
    b.finish(.46,.76)
    b.lathe(h,[[front-6,r-5],[front,r-5,ink],[front,r-2,steel],[front-1,r,black],
      [front-7,r,c],[front-8,r-1,edge],[front-10,r-1,ink],[front-11,r,c],
      [front-25,r,c],[front-28,r-3,steel],[d,r-3,carbon],[d,r-5,black]],0,32)
    reflector(b,front,h,0,r-5)
    for(let i=0;i<(small?3:6);i++)b.tubeZ(front-12-i*2.5,h,1.3,r+.7,black,0,24)
  }
  if(!b.near)return
  if(lam){
    b.slab(d-13,h+18,96,31,55,c,0,5)
    b.slab(d-46,h+1,25,68,46,black,0,6)
    b.tubeY(d-3,h+35,7,14,carbon)
    b.tubeZ(d+44,h+26,18,10,black,-11)
  }
  if(b.gun.laser){
    const beam=h+(lam?28:small?20:27),offset=lam?11:0
    const end=front-(lam?9:small?7:17),back=d-(small?25:32)
    b.tubeZ((end+back)/2,beam,end-back,small?6:8,black,offset)
    if(b.fine){
      const radius=small?6.2:8.8
      b.tubeZ(end-11,beam,21,radius,carbon,offset)
      b.lathe(beam,[[end-2,2.6],[end+1,2.6,ink],[end+1,radius-2,poly],
        [end,radius,edge],[end-3,radius,black],[end-4,radius-.5,steel]],offset,18)
      b.tubeZ(end+.25,beam,1,2.7,0xab3928,offset)
      b.tubeZ(end+.8,beam,.4,1.4,0xff5b45,offset,10)
      if(lam){
        b.tubeZ(d+53,h+26,1.8,7,ink,-11)
        b.tubeZ(d+54,h+26,1.5,5.5,blue,-11)
      }
    }
  }
  if(!b.fine)return
  b.finish(.74,.12)
  const rear=lam?d-59:small?d-34:d-44
  for(const s of sides){
    // Protected paddles between the switch body and the trigger guard.
    b.strip(rear-2,h,22,13,10,rubber,s*20,-.23)
    for(let j=0;j<3;j++)b.strip(rear-6+j*4,h,2,9,1.8,steel,s*25,-.23)
    b.slab(d-11,100,small?38:56,8,3,black,s*22)
    if(lam){
      b.strip(d-12,h+16,54,18,1.2,black,s*28)
      for(let i=0;i<7;i++)b.strip(d-31+i*6,h-4,3,17,2,steel,s*26)
    }else{
      b.strip(d-5,h+3,small?38:55,13,1,black,s*21)
      b.strip(d-6,h+7,small?31:40,1,1.6,edge,s*21)
    }
  }
  if(b.hero){
    // Battery-door seam, rocker and two recessed socket heads on the
    // back. Keep this hardware out of the character and shadow meshes.
    const tail=d-(lam?58.5:small?33:44.5)
    b.slab(tail,h+2,2.2,small?25:32,small?34:39,black,0,4)
    b.slab(tail-1.1,h+2,2,small?21:28,small?30:35,c,0,3)
    b.tubeZ(tail-3,h+2,4.3,small?7:10,black)
    b.tubeZ(tail-5,h+2,2,small?6:8,rubber)
    for(const s of sides){
      const x=s*(small?10:13)
      b.tubeZ(tail-2.5,h-6,2,2.8,steel,x,12)
      b.tubeZ(tail-3.1,h-6,1.2,1.7,ink,x,6)
      b.strip(d-9,88,small?46:68,3,6,carbon,s*17)
    }
    for(let k=-1;k<=1;k++)b.strip(tail-6,h+2+k*2,1.3,1.1,small?8:12,steel)
    if(v||lam){
      const x=lam?-9:0
      b.tubeY(d+10,h+(lam?34:26),3,5,steel,x)
      b.tubeY(d+10,h+(lam?36:28),1.2,3,ink,x,6)
    }
  }
  b.screw(d+(small?8:12),97,24,5,steel)
  b.label(d-(lam?12:6),h+(lam?12:0),lam?28.7:21.9,lam?'LAM':v?'X400V':small?'TLR-8':'X300U',6,white)
  if(v)for(let j=0;j<4;j++)b.tubeZ(front-26-j*2,h,1.2,r+1,j===2?0x80634b:carbon,0,24)
}
const forwardEdge={acog:437,elcan:446,exps:448,g33:448,razor:550,atacr:550,mgo:495,mk5:636,pmii:686}
export function accessory(b,p){
  const {rail,optic}=b.gun.slots
  if(rail==='bare')return
  if(b.gun.pistol)return pistolLight(b,p,rail)
  const width=p.width||66
  if(rail==='scout'){
    const d=p.accessory||p.end-65
    if(!b.mid){b.slab(d,84,91,28,26,poly,-width/2-9);return}
    return flashlight(b,d,86,-(width/2+19))
  }
  // Use the flank on a short fore-end or under an overhanging objective.
  // Keep the top of the device clear of the folded front sight.
  const half=rail==='ngal'?56:rail==='mawl'?72:77
  const d=p.accessory||p.end-half-(b.gun.role==='rifleman'||b.gun.id==='m27'?70:12)
  const flank=!!p.accessory||d-half<(forwardEdge[optic]||404)+9
  const start=b.positions.length
  const center=flank?(p.accessory||p.end-half-7):d
  if(!b.mid)b.slab(center,31,91,28,43,poly,-8)
  else laser(b,center,rail)
  if(!flank)return
  const n=b.normals,v=b.positions
  for(let j=start;j<v.length;j+=3){
    const x=v[j],a=n[j]
    v[j]=-v[j+1]-(width*.5+46)*.001
    v[j+1]=x-.082
    n[j]=-n[j+1];n[j+1]=a
  }
}
function laser(b,d,rail){
  if(rail==='mawl'){
    b.slab(d,44,89,12,53,poly,0,2)
    b.tubeZ(d,48,130,20,sand,-39)
    b.tubeZ(d+56,48,27,24,mud,-39)
    if(b.near){
      for(const h of [36,48,60])b.tubeZ(d+71,h,4,6,black,-39)
      for(const k of sides)b.slab(d+k*19,34,28,9,35,black)
      if(b.fine){
        b.tubeZ(d-62,48,13,21,mud,-39,24)
        b.tubeZ(d-69,48,3,16,carbon,-39,24)
        b.tubeZ(d-71,48,3,11,rubber,-39)
        b.tubeZ(d-73,48,2,5,black,-39)
        b.slab(d-3,48,77,25,40,sand,-39,5)
        b.strip(d-9,48,51,15,2,0x6c5d47,-59)
        for(let j=0;j<5;j++){
          b.tubeZ(d+46+j*4,48,2.7,25,j===2?mud:sand,-39,26)
          b.slab(d-34+j*16,29,2,1,26,steel)
        }
        for(const h of [36,48,60])b.tubeZ(d+74,h,2,3.9,h===48?teal:blue,-39)
        b.tubeX(d+24,48,4,8,black,-60)
        b.tubeX(d+24,48,5,5,brass,-60)
        for(const s of sides)b.tubeY(d+s*35,37,7,4,steel,19)
        b.label(d-9,44,60.3,'MAWL',7.5,white,-1)
      }
    }
    return
  }
  const ngal=rail==='ngal',len=ngal?88:124,w=ngal?63:79
  const c=ngal?mud:sand
  b.finish(.72,.26)
  b.slab(d,32,len,26,w,c,-5,6)
  b.slab(d,42,len*.69,12,51,black)
  b.tubeZ(d-1,28,len+6,16,poly,-w*.37)
  b.tubeZ(d+len*.5-8,28,42,17,c,-w*.37)
  if(!b.near)return
  b.tubeZ(d+len*.5+13,28,4,13,ink,-w*.37)
  b.tubeZ(d+len*.5+15,28,2,9,teal,-w*.37)
  b.slab(d+12,18,39,6,w*.48,black,10)
  b.tubeY(d+11,13,6,12,steel,10)
  b.tubeY(d-19,17,8,9,black,6)
  if(!b.fine)return
  b.slab(d+11,9,3,2,9,brass,10,.4)
  const face=d+len/2,x=ngal?12:16,lens=ngal?11:15
  // Off-centre emitters, protective collars and the pressure switch give
  // the two housings their different profiles even at a steep viewing angle.
  b.slab(face-8,29,28,ngal?26:32,ngal?31:40,c,x,5)
  b.tubeZ(face,29,24,lens,ngal?poly:c,x,20)
  b.tubeZ(face+13,29,3,lens-.7,black,x,20)
  b.tubeZ(face+15,29,2,lens-3,steel,x,20)
  b.tubeZ(face+16,29,1.4,lens-4.6,ink,x,20)
  b.tubeZ(face+17,29,1.2,ngal?4.1:5.4,ngal?0x6fad81:0x993829,x)
  b.tubeZ(face+18,27,1,1.4,white,x+1.5,9)
  b.slab(d-17,20,ngal?31:46,10,ngal?29:36,c,8,3)
  b.tubeY(d-19,14,6,10,poly,6,22)
  b.tubeY(d-19,10,2,8,rubber,6,22)
  for(let j=0;j<5;j++)b.strip(d-25+3*j,9,1.3,1.1,8,steel,6)
  b.tubeY(d+11,11,5,11,black,10,24)
  b.strip(d+11,7.6,13,2,5,ngal?nickel:brass,10)
  const edgeX=-w*.37-17
  b.slab(d+4,29,ngal?46:64,21,7,c,edgeX+2,3)
  b.slab(d+5,29,ngal?34:49,14,1.5,poly,edgeX-2)
  b.label(d+5,25.4,2.9-edgeX,ngal?'NGAL':'PEQ-15',7,white,-1)
  if(ngal){
    b.slab(d-27,24,17,23,23,mud,-19,4)
    b.tubeY(d-26,12,5,9,black,-21)
    b.tubeY(d-26,9,2,6,nickel,-21)
    b.strip(d-26,7.9,8,1.2,1.8,ink,-21)
    for(const sign of sides)b.tubeZ(face+8,38,11,3,carbon,13+sign*12,12)
  }else{
    b.tubeZ(face-26,36,60,6,mud,31)
    b.slab(d-38,23,38,12,19,sand,22,4)
    b.tubeY(d-36,16,5,8,black,22)
    b.tubeY(d-36,13,3,6,steel,22)
    for(let j=0;j<4;j++)b.tubeZ(face-12+j*5,28,2,17.6,mud,-w*.37,24)
  }
  if(!ngal){
    b.slab(d-21,12,42,2,16,white,-22,1)
    b.slab(d-29,10.4,19,1.5,14,0xb04630,-22,0)
  }
  b.tubeZ(d-len*.5-4,28,8,17,carbon,-w*.37)
  b.tubeZ(d-len*.5-9,28,3,13,ink,-w*.37)
  b.tubeZ(d-len*.5-11,28,2,9,0x3d4345,-w*.37)
  for(let i=0;i<4;i++)b.strip(d-(ngal?40:52)+i*4,28,2,15,2,black,edgeX+1)
  for(const s of sides)b.tubeZ(d-len/2-2,30,8,4,s<0?brass:ink,15+s*8,9)
  // A flexible pressure lead stays below the optical axis.
  const cable=[[d-len*.5,34,14],[d-len*.5-22,35,21],[d-len*.5-29,43,34],[d-len*.5-35,65,39],[d-len*.5-55,73,35]]
  for(let i=1;i<cable.length;i++)b.bar(cable[i-1],cable[i],2.8,rubber,7)
}
