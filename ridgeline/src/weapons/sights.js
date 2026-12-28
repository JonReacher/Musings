import {PI} from '../world.js'
import {tint} from '../mesh.js'
import {black,poly,carbon,edge,ink,white,steel,brass,blue,nickel,red,sides,rubber} from './parts.js'
import {backup} from './furniture.js'
const oxide=0x34393b,alloy=0x464949
const sightZ=-.348
function comp(b){
  const z=sightZ
  b.finish(.52,.69)
  b.block(0,-.041,z,.07,.017,.104,black,.004)
  b.block(0,-.0345,z,.065,.009,.074,0x40443e,.003)
  b.block(0,-.038,z+.047,.047,.009,.017,0x181e1c,.003)
  for(const s of [-1,1]){
    b.box(s*.031,-.027,z,.009,.027,.045,0x363c3d,0,0,-s*.41)
    b.block(s*.033,-.045,z,.012,.019,.089,oxide,.003)
    for(const x of [-.026,.026]){
      b.tube(s*.04,-.045,z+x,.009,.006,ink,1,10,0,0,PI/2)
      b.tube(s*.043,-.045,z+x,.0068,.003,0x6c6f65,1,10,0,0,PI/2)
      b.tube(s*.045,-.045,z+x,.0039,.001,ink,1,6,0,0,PI/2)
    }
    b.barrel(s*.029,-.041,z+.052,.0038,.004,edge,12)
    b.barrel(s*.029,-.041,z+.0546,.0022,.0014,ink,6)
  }
  b.finish(.465,.72)
  // Hollow annulus. The diagonal interior wall expands toward the target.
  b.turn(0,0,z,[
    [.037,-.036],[.040,-.036,black],[.0415,-.034,edge],[.0415,-.029,oxide],
    [.0408,-.028,ink],[.0408,.016,0x30363a],[.0419,.017,0x555c60],[.042,.021,black],
    [.0408,.022,ink],[.0408,.023,steel],[.042,.024,0x626967],[.042,.029,0x393f40],
    [.0402,.0308,0x777c77,.47,.69],[.0365,.0308,0x3b4143],[.0353,.0293,black],
    [.0353,.027,ink,.72,.29],[.034,.0267,0x454b50,.58,.48],[.0335,.024,0x182226,.67,.37],
    [.0339,.020,0x131c21,.81,.17],[.036,-.014,0x171e22,.85,.13],[.036,-.016,black,.81,.17],[.037,-.036,ink,.84,.15]
  ],44)
  // Small elevation and windage caps with a milled grip and recessed seals.
  b.block(0,.039,z-.004,.039,.009,.035,black,.002)
  b.block(.04,0,z-.004,.011,.035,.037,0x2b3235,.004)
  b.finish(.51,.57)
  for(const axis of [0,1]){
    b.turn(0,0,z-.004,[[.014,.042],[.0165,.043,edge],[.0165,.045,0x394045],[.014,.046,ink],[.014,.048,ink]],24,axis)
    b.turn(0,0,z-.004,[[.0138,.047],[.016,.048,steel],[.016,.055,0x383e40],[.014,.056,steel],[0,.056,0x2c3337]],24,axis,.00083)
  }
  b.box(0,.0565,z-.004,.019,.0009,.0027,ink)
  b.box(.0565,0,z-.004,.001,.003,.018,ink)
  // A protected brightness dial faces the player on the left flank.
  b.finish(.57,.51)
  b.turn(0,0,z,[[.014,-.057],[.014,-.05,oxide],[.017,-.048,0x4c5358],[.017,-.043,black],[.013,-.043,steel],[.013,-.037,oxide]],20,0)
  b.turn(0,0,z,[[0,-.064],[.016,-.064,0x303538],[.018,-.062,steel],[.018,-.051,0x383e42],[.016,-.05,alloy]],30,0,.00078)
  b.turn(0,0,z,[[0,-.0649],[.013,-.0649,0x1d2529],[.013,-.064,oxide]],20,0)
  b.box(-.0653,0,z,.001,.004,.017,0x474e50)
  b.box(-.0654,0,z,.001,.017,.004,0x474e50)
  b.finish(.63,.22)
  b.box(-.054,.0005,z+.0193,.005,.0019,.001,0xd0b36d)
  b.box(-.045,.0005,z+.0173,.003,.0014,.001,0xd6d0bd)
  for(let i=-3;i<=3;i++){
    const a=i*.36
    b.box(i===0?0:.016*Math.sin(a),.0439,z-.004+.016*Math.cos(a),.0011,.00165,.001,i?0xa19e93:0xe6a655,0,a)
  }
  // Engraved witness marks on the rear bezel, with a tiny alpine crest.
  for(const sign of [-1,1]){
    for(let j=0;j<4;j++){
      const a=sign*(.24+.125*j)
      b.box(Math.sin(a)*.0385,Math.cos(a)*.0385,z+.0311,.00087,j===3?.0027:.00175,.00034,0xbcb9a2,0,0,-a)
    }
    b.box(.0011*sign,.0386,z+.0311,.00093,.0035,.00042,white,0,0,sign*.65)
    b.box(sign*.0384,0,z+.03103,.0025,.00093,.0005,0x9f9e88)
  }
  b.box(0,-.038,z+.0558,.013,.0012,.0007,black)
  b.box(0,-.038,z+.0563,.0058,.00086,.0007,0xa4735a)
}

// The live sight projects a clear lens in the mission. The rack uses
// the same aperture with a reflective face on each side. Negative UV
// layers stay independent of the finish texture and the field atlas.
function glass(b,d,rx,ry,sign,round){
  const steps=round?48:4
  const start=b.positions.length/3
  b.finish(.13,.44)
  for(let j=0;j<steps;j++){
    const a=j*2*PI/steps
    const u=round?Math.cos(a):j===0||j===3?1:-1
    const v=round?Math.sin(a):j<2?1:-1
    b.positions.push(u*rx*.001,v*ry*.001,-d*.001)
    b.normals.push(0,0,sign)
    b.colors.push(.087,.214,.253)
    b.map(sign*u,v,round?-2:-3)
    if(j>1)b.indices.push(start,start+j-(sign>0?1:0),start+j-(sign>0?0:1))
  }
}
function windows(b,back,front,w,t){
  if(b.level===1||b.open||!b.mid)return
  if(!b.hero){b.slab(back,0,2,t*2,w*2,blue);return}
  glass(b,back,w,t,1,false)
  glass(b,front,w,t,-1,false)
}
function lenses(b,back,front,r,rf=r){
  if(b.level===1||b.open||!b.mid)return
  if(!b.hero){b.tubeZ(back,0,3,r,blue);b.tubeZ(front,0,3,rf,blue);return}
  glass(b,back,r,r,1,true)
  glass(b,front,rf,rf,-1,true)
}
function base(b,d,len,w,h=40,c=carbon){
  b.finish(.51,.76)
  b.slab(d,h,len,14,w,c,0,3)
  if(!b.near)return
  for(const s of sides)b.slab(d,h+5,len-4,14,10,black,s*(w/2-2))
  for(const t of [-1,1])b.screw(d+t*len*.316,h+3,w*.5+2,5,steel)
  if(b.fine){
    b.strip(d-8,h-1,len*.55,6,4,steel,-w*.5-5,.04)
    b.tubeX(d-len*.31,h,6,3.6,nickel,-w*.5-8)
  }
}
function turret(b,d,r,h,axis=1,c=black,marks=true){
  if(!b.near)return
  b.finish(.45,.74)
  if(!b.fine){
    if(axis===0)b.tubeX(d,0,h,r,c,h*.5)
    else b.tubeY(d,-h*.5,h,r,c)
    return
  }
  // A short saddle bridges the cap to the tube on tall precision scopes.
  if(h>=54)b.tubeY(d,-30,13,r*.78,c)
  const scale=.001
  b.turn(0,0,-d*scale,[[r*.7,h-20],[r,h-17,steel],[r,h-13,carbon],[r-.7,h-12,ink],
    [r-.7,h-11,steel],[r,h-10,c],[r,h-2,c],[r-1.6,h,nickel],[0,h,c]].map(([a,y,k])=>[a*scale,y*scale,k]),32,axis,.0008)
  if(axis===1){
    b.slab(d,-h-.28,r,1.4,2.5,ink)
    if(marks)for(let i=-9;i<=9;i++){
      const a=i*.169
      b.box(r*scale*Math.sin(a),h*scale+.00022,-d*scale+r*scale*Math.cos(a),.00125,.00075,i%3?.0026:.005,i?white:brass,0,a)
    }
  }else b.strip(d,0,r,2,1,ink,h+.5)
}
// The three compact dots share a riser. Their housings have distinct
// profiles, from the MRO's tapered bell to the solar panel on the 4T.
function micro(b,id){
  const mro=id==='mro',four=id==='romeo',r=mro?31:28,d=348,len=mro?81:four?86:68
  const c=four?0x515756:carbon
  const f=d+len/2,t=d-len/2
  base(b,d,len+18,53)
  b.slab(d-1,31,len*.65,17,42,black,0,4)
  if(!b.fine){
    b.tubeZ(d,0,len,r+5,c)
    if(b.near&&mro)b.tubeZ(f-10,0,20,r+12,c)
    if(b.near&&four)b.slab(d,-r-3,49,12,35,poly)
  }else{
    b.lathe(0,[
      ...(mro?[[f,r+6],[f,r+10,carbon],[f-2,r+12,steel],[f-6,r+12,c],[f-7,r+11,ink],
        [f-11,r+11,c],[f-12,r+12,steel],[f-21,r+12,c],[d-5,r+5,c]]:
        [[f,r+1],[f,r+6,steel],[f-2,r+7,c],[f-7,r+7,c],[f-8,r+6,ink],[d+6,r+5,c]]),
      [d-9,r+5,c],[t+11,r+4,c],[t+10,r+6,steel],[t+6,r+6,black],[t+5,r+4,edge],
      [t+2,r+4,c],[t,r+3,edge],[t,r,black],[t+3,r-1,ink],[t+5,r-1,steel],[t+6,r,ink],
      [d,r-1,ink],[f-5,r+(mro?5:1),ink],[f-4,r+(mro?5:1),steel],[f,r+(mro?6:1),ink]],0,44)
    for(const s of sides){
      b.tubeZ(t-1,22,6,4.5,black,s*23,12)
      b.tubeZ(t-4,22,1,2,nickel,s*23,8)
    }
    if(four){
      b.slab(d,-r,57,14,37,c,0,4)
      b.slab(d,-r-7,48,3,30,black)
      b.finish(.27,.34)
      for(let j=-2;j<=2;j++)b.slab(d+j*8,-r-8.8,7.4,1,23,0x223137,0,0)
      b.strip(d,-r-9.4,40,.6,1,steel)
      b.finish(.71,.31)
      for(const s of sides){
        b.tubeZ(d,-r+3,len*.8,6,c,s*19)
        b.tubeZ(t+7,-r+3,2,4,ink,s*19)
      }
      b.slab(d-1,0,len*.72,30,13,poly,-r-4)
      for(const h of [-7,7]){
        b.slab(d,h,23,11,4,black,-r-12)
        b.strip(d,h,8,1.4,1.1,nickel,-r-14)
      }
      b.strip(d,-7,1.4,7,1.1,nickel,-r-14)
      b.slab(d-2,17,26,10,5,c,-27)
      b.label(d-2,14,29.7,'4T',6,nickel,-1)
    }else if(mro){
      b.face([[t+8,12],[d-10,-11],[d+12,-16],[f-12,-10],[f-12,21],[t+14,21]],12,c,3,-33)
      b.slab(d,0,35,15,4,poly,-39)
      b.label(d,-4,41.3,'MRO',7)
      b.tubeY(d-5,-r-3,9,21,black)
      b.tubeY(d-6,-r-12,12,18,poly,0,32)
      b.strip(d-6,-r-21,15,2.6,18,black)
      b.strip(d-6,-r-22,7,2,4,white)
    }else{
      b.slab(d,0,31,29,9,poly,-31)
      b.tubeX(d,0,11,14,c,-37,22)
      b.tubeX(d,0,2,13,edge,-43,22)
      b.tubeX(d,0,1.5,11,black,-44.5,22)
      b.label(d,-4,45.4,'T-2',7)
      for(const s of sides){
        b.slab(d+1,-r-3,35,14,6,c,s*13,2)
        b.strip(d+1,19,37,3,5,poly,s*26)
      }
    }
  }
  if(!four)turret(b,mro?d-5:d,mro?20:11,r+(mro?21:13),1,c)
  turret(b,mro?d-8:d,mro?11:15,r+(mro?10:19),0)
  lenses(b,t+6,f-4,r,mro?r+6:r)
  return {lens:'round',lensD:t+8,lensR:r}
}
// Raised shoulders protect the exposed glass on open emitters. The ACRO has
// a much deeper, enclosed body. These shoes move with the pistol slide.
function reflex(b,id){
  const closed=id==='acro',rmr=id==='rmr'
  const d=closed?475:rmr?487:489,depth=closed?57:rmr?16:18
  const w=closed?16.5:rmr?18:20,t=rmr?12:closed?14:15
  const c=closed?0x303739:rmr?0x43474a:0x4d5355
  const rear=d-depth*.5,x=w+2.5
  b.finish(.52,.67)
  b.slab(471,18,68,8,45,black,0,2)
  b.slab(471,14,64,6,2*w+5,c,0,1)
  for(const s of sides){
    b.slab(d,0,depth,t*2+5,5,c,s*x,1.5)
    if(!b.near)continue
    b.slab(d,0,depth+1,t*2+2,2,ink,s*w)
    b.tubeZ(rear-1,t,2,2.7,steel,s*x,10)
  }
  b.slab(d,-t-1.5,depth,4,w*2+5,c)
  b.slab(d,t,depth,5,w*2+5,poly)
  if(b.near){
    if(closed){
      b.slab(d,0,33,24,4,poly,-x-3)
      b.slab(d,-t-4,depth-7,3,2*w+1,black)
      b.tubeX(d+3,0,5,13,black,x+3,24)
      b.tubeX(d+3,0,3,11,steel,x+6,24)
      b.strip(d+3,0,17,2,1.3,ink,x+8)
    }else{
      b.slab(452,10,25,9,36,black,0,3)
      b.slab(459,8,17,5,18,poly)
      b.tubeZ(468,8,3,2,red)
      for(const s of sides){
        if(rmr){
          b.slab(d,-t-3,depth,7,8,c,s*(x-1))
          b.box(.013*s,.015,-d*.001,.012,.004,.016,c,0,0,s*.22)
        }else{
          b.slab(d+2,0,depth,2*t+6,3,black,s*(x+2.8))
          b.box(.018*s,.016,-d*.001,.012,.004,.017,c,0,0,-.44*s)
        }
        b.slab(458,11,24,9,6,poly,s*19)
      }
      b.slab(473,8,19,5,14,c)
    }
  }
  if(b.fine){
    const buttons=closed?[-7,7]:[0]
    for(const y of buttons){
      const u=closed?d:460,k=closed?-x-6:-23
      b.slab(u,y+(closed?0:11),closed?23:16,closed?10:8,2,rubber,k)
      b.strip(u,y+(closed?0:11),7,1,1,white,k-1)
      if(y<=0)b.strip(u,y+(closed?0:11),1,6,1,white,k-1)
    }
    for(const s of sides){
      if(!closed)b.tubeY(449,7,3,4,steel,s*13,12)
      b.tubeX(478,16,2,3,nickel,s*22,14)
      b.tubeX(478,16,2,1.7,ink,s*23,6)
      if(closed){
        b.strip(rear+8,0,3,25,1,edge,s*(x+2.6))
        b.strip(rear+10,0,2,26,1,black,s*(x+2.6))
      }
    }
    if(!closed)b.label(486,-3,x+2.7,rmr?'R':'D',5,white)
    else b.label(d,4,x+2.8,'P-2',5,nickel,1)
  }
  windows(b,rear+3,d+depth*.5-2,w,t)
  return {lens:'panel',lensD:rear+4,lensR:w,lensH:t}
}
function hood(b){
  const d=348,depth=52,w=35,t=26,c=carbon,k=7,rear=d-depth/2
  base(b,d+19,138,75,40,black)
  b.slab(d+26,28,146,14,73,poly,0,4)
  b.tubeZ(d+57,34,60,13,black,-26)
  b.slab(d+57,35,56,19,44,poly,6)
  b.slab(d,2,67,44,9,black,-42)
  if(b.near)b.screw(d+58,35,39,6)
  for(const s of sides){
    b.slab(d,-1,depth,t*2+k,k,c,s*(w+k/2))
    if(!b.near)continue
    b.slab(d-1,1,depth+1,t*2,k*.57,ink,s*(w+.75))
    b.strip(d,-t+2,depth+1,6,k,poly,s*(w-1))
    if(b.fine){
      b.slab(rear-1,0,2.6,t*1.93,k*.75,steel,s*(w+k*.53),1)
      b.slab(rear-2.5,0,.8,1,k*.66,white,s*(w+k*.53),0)
      b.tubeZ(rear-3,t+4,2.4,k*.78,carbon,s*(w+2),12)
      b.tubeZ(rear-4,t+4,1.6,k*.39,ink,s*(w+2),6)
      b.tubeX(d+10,7,7,7,steel,s*(w+9))
    }
  }
  b.slab(d,-t-k/2,depth,k,w*2+2*k,c)
  b.slab(d,t+k/2,depth,k,w*2+2*k,poly)
  if(b.fine){
    b.slab(d-2,-t,depth-2,k*.43,w*2,ink)
    b.slab(d,t,depth-2,k*.5,w*2,ink)
    b.slab(d-2,-t-k,depth*.71,1,w*1.56,tint(c,1.12))
    // The electronics sit beneath the clear rectangle. A narrow inner
    // rail, chamfered corners and two captive screws face the eye.
    b.slab(rear-8,33,25,18,54,black)
    b.slab(rear-2,-t-3,2,2,74,steel)
    for(const s of sides){
      b.tubeZ(rear-2.5,-t+4,3.2,3.4,carbon,s*38,12)
      b.tubeZ(rear-4.2,-t+4,1.5,2,ink,s*38,6)
      b.slab(rear-1.8,0,1.8,39,1.5,black,s*34)
      b.slab(rear-2,-t-3,1.4,2,8,white,s*33)
      b.slab(rear-6,40,18,8,13,carbon,s*31)
    }
    for(const s of sides){
      b.slab(rear-21,32,2,14,19,carbon,s*12)
      b.slab(rear-22.5,32,1,1.8,9,white,s*12,0)
      b.slab(d,8*s,23,10,4,carbon,-48)
      for(let j=0;j<4;j++)b.strip(d-7+j*5,s*8,1.9,8,1.2,edge,-50.4)
    }
    b.slab(rear-22.5,32,1,9,1.8,white,12,0)
    b.label(d+56,29,41,'3',9,brass)
  }
  windows(b,d-17,d+17,w,t)
  return {lens:'panel',lensD:d,lensR:w,lensH:t}
}
function prism(b,id){
  const big=id==='mgo',acog=id==='acog',elcan=id==='elcan'
  const c=elcan?mudBronze:big?0x424743:carbon
  const start=big?238:257,end=big?495:acog?437:446
  const mid=(start+end)*.5,r=big?46:acog?36:38
  base(b,mid,big?185:144,big?74:68)
  b.slab(mid,32,big?132:104,20,47,c)
  if(!b.fine){
    b.tubeZ(mid,0,end-start,34,c)
    if(b.near&&big)b.tubeZ(end-30,0,60,r,c)
  }else{
    b.lathe(0,[[end,r-6],[end,r-2,black],[end-2,r,edge],[end-8,r,c],[end-9,r-1,ink],[end-11,r-1,steel],
      [end-12,r,c],[end-(big?56:24),r,c],[mid+10,31,c],[mid-29,32,c],[start+56,27,carbon],[start+45,27,ink],
      [start+43,34,c],[start+31,34,c],[start+26,35,steel],[start+10,35,black],
      [start+6,36,steel],[start+2,36,rubber],[start,33,edge],[start,29,rubber],
      [start+6,27,ink],[start+12,26,steel],[start+17,26,ink],[end-72,27,ink],[end-9,r-6,ink],[end,r-6,black]],0,44)
    for(let i=0;i<28;i++){
      const a=i*PI/14
      b.box(.035*Math.sin(a),.035*Math.cos(a),-(start+18)*.001,.003,.002,.016,poly,0,0,-a)
    }
    // A separate power lever and two marked detents on the Specter.
    if(elcan){
      for(const s of sides){
        b.slab(mid,0,103,48,12,c,s*33,5)
        b.strip(mid,-11,77,3,2,0xa39371,s*39)
        b.strip(mid,-15,83,2,2,0x584935,s*39)
      }
      for(const i of [-39,39])b.screw(mid+i,10,40,4.8)
      b.strip(mid,26,72,9,13,poly,-41,.12)
      b.tubeX(mid-2,1,18,24,black,-46,28)
      b.tubeX(mid-2,1,3,20,steel,-56,28)
      b.tubeX(mid-2,1,4,16,c,-58,28)
      b.label(mid-2,-5,60.1,'4X',9,white,-1)
      b.tubeX(mid-31,29,9,7,nickel,-47)
      b.bar([mid-32,29,-50],[mid-8,35,-55],4.4,carbon)
      b.slab(mid,35,28,9,12,black,-54)
      for(let j=0;j<5;j++)b.strip(mid-9+4*j,35,2,7,1.8,steel,-60)
      for(const s of sides)b.label(mid+36*s,22,48,s>0?'4':'1',5.3,white,-1)
    }else{
      for(const s of sides){
        const flare=big?22:0
        b.face([[mid-42,-8],[mid-27,-25],[mid+16+flare,-23],[mid+37+flare,2],[mid+28+flare,25],
          [mid-29,25],[mid-42,13]],14,c,4,s*29)
        b.strip(mid-2,1,53,21,2,poly,s*36)
        b.strip(mid-2,1,50,18,1.5,c,s*37)
        b.strip(mid-2,19,58,4,6,black,s*29)
        if(big){
          b.slab(mid+37,-3,12,38,8,black,s*34)
          for(let j=0;j<4;j++)b.strip(mid+37,-15+j*8,11,2,2,steel,s*38)
        }
      }
      b.screw(mid-25,16,34,3.4)
      b.screw(mid+20,16,34,3.4)
      b.label(mid-1,-3,38.1,big?'MGO 6X':'ACOG 4X',6.8)
      // Clip and translucent red collector follow the casing profile.
      const line=[[mid-51,-31,-17],[mid-45,-38,-17],[mid+26,-38,-17],
        big?[end-66,-46,-17]:[end-26,-38,-17],big?[end-31,-46,-17]:[end-16,-34,-17]]
      for(let i=1;i<line.length;i++){
        const p=line[i-1],q=line[i],offset=([d,h,x],y)=>[d,h+y,x]
        b.bar(offset(p,4),offset(q,4),4.8,black)
        b.bar(p,q,3.2,0xbd3424)
        b.bar(offset(p,-2.6),offset(q,-2.6),1,0xf68751,6)
      }
      for(const i of [1,3]){
        const [d,h,x]=line[i]
        b.slab(d,h+1,4,10,10,steel,x)
      }
      if(big){
        b.slab(mid+71,-44,64,11,31,poly,9)
        for(let i=0;i<6;i++)b.slab(mid+47+i*10,-51,6.5,5,35,black,9)
        b.lathe(0,[[end-32,r],[end-33,r+2,steel],[end-42,r+2,poly],[end-43,r,ink]],0,40)
      }
    }
  }
  turret(b,mid+4,14,48,1,c)
  turret(b,mid+4,14,48,0)
  lenses(b,start+8,end-6,28,r-5)
  return {lens:'round',lensD:start+10,lensR:27}
}
const mudBronze=0x847353
function scope(b,id){
  const compact=id==='razor'||id==='atacr',long=id==='pmii'
  const c=id==='razor'?0x786858:id==='mk5'?0x585959:carbon
  const back=compact?206:184,front=compact?550:long?686:636
  const radius=compact?28:long?45:42,mid=(back+front)*.5
  b.finish(.52,.73)
  if(!b.fine){
    if(b.near){
      b.lathe(0,[[front,0],[front,radius,black],[front-9,radius,black],[front-12,radius+1,steel],
        [front-(compact?49:98),radius,c],[front-(compact?87:151),23,c],[back+116,23,c],
        [back+80,31,c],[back+71,34,black],[back+46,34,c],[back+43,31,steel],[back,31,black],[back,0,black]])
      b.tubeX(mid,0,65,18,black,-10)
      b.tubeY(mid,-(compact?37:48),6,compact?17:22,poly)
    }else{
      b.tubeZ(mid,0,front-back,21,c)
      b.tubeZ(front-59,0,118,radius,c)
      if(b.mid)b.tubeZ(back+45,0,90,31,black)
    }
  }else{
    b.lathe(0,[[front,radius-5],[front,radius-1,black],[front-2,radius,edge],[front-9,radius,c],
      [front-11,radius-.8,black],[front-14,radius-.8,steel],[front-16,radius,c],
      [front-(compact?56:98),radius,c],[front-(compact?78:155),23,c],[mid+34,23,c],[mid+29,27,steel],
      [mid-29,27,c],[mid-33,23,steel],[back+124,23,c],[back+87,31,c],[back+74,31,c],
      [back+70,30,black],[back+17,30,c],[back+16,28,ink],[back+12,31,steel],
      [back+3,31,rubber],[back,29,edge],[back,26,rubber],[back+6,23,ink],[back+11,22,steel],
      [back+22,22,ink],[back+119,20,ink],[front-150,20,ink],[front-94,radius-5,ink],[front,radius-5,ink]],0,48)
    b.lathe(0,[[back+82,30],[back+79,34,edge],[back+43,34,c],[back+41,30,black]],0,60,1.4)
    b.slab(back+69,-32,17,27,11,c,13)
    b.slab(back+69,-46,14,2,8,edge,13)
    for(let j=-12;j<=12;j++){
      const a=j*Math.PI/18
      b.box(.031*Math.sin(a),.031*Math.cos(a),-(back+39)*.001,.0016,j%3?.003:.005,.001,j?white:brass,0,0,-a)
    }
    b.tubeX(mid,0,21,20,poly,-30,28)
    b.tubeX(mid,0,4,19,steel,-42,28)
    b.tubeX(mid,0,4,17,c,-44,32)
    b.label(mid,-6,46.2,compact?id==='atacr'?'1-8':'1-6':'MR',8)
  }
  const offset=compact?62:76
  for(const d of (b.mid?[mid-offset,mid+offset]:[mid])){
    b.slab(d,33,44,31,53,black,0,4)
    if(!b.near)continue
    b.lathe(0,[[d+16,22],[d+16,29,edge],[d+14,30,carbon],[d-14,30,carbon],[d-16,29,steel],[d-16,22,black]],0,28)
    b.screw(d,34,30,5)
    if(b.fine)for(const s of sides){
      b.slab(d,0,31,11,18,black,s*30)
      for(const k of [-1,1]){
        b.tubeY(d+k*8,-6,3,4,steel,s*34,9)
        b.tubeY(d+k*8,-8,2,2,ink,s*34,6)
      }
    }
  }
  base(b,mid,offset*2+59,61,42)
  turret(b,mid,compact?17:22,compact?41:54,1,c)
  turret(b,mid,20,45,0,c)
  lenses(b,back+13,front-8,24,radius-4)
  return {lens:'round',lensD:back+15,lensR:23}
}
// PSO-1 has a side bracket, a short flared objective and ribbed rubber
// eyecup. Keep the silhouette distinct from a NATO rail-mounted prism.
function pso(b){
  const c=0x626e62
  b.finish(.53,.72)
  b.slab(316,93,191,29,19,black,-40)
  b.face([[246,92],[267,35],[279,21],[374,21],[401,77],[412,93],[375,93],
    [351,53],[299,53],[284,94]],16,c,3,-42)
  b.slab(324,27,105,25,66,c,-16)
  b.slab(382,83,88,24,12,poly,-52)
  if(!b.fine){
    b.tubeZ(334,0,367,22,c)
    b.tubeZ(489,0,103,31,c)
    b.tubeZ(165,0,92,32,black)
  }else{
    b.lathe(0,[[557,24],[557,31,steel],[554,32,black],[526,32,c],[523,34,steel],[474,34,c],
      [467,32,black],[442,32,c],[410,21,c],[404,22,edge],[332,22,c],[328,27,carbon],[294,27,c],
      [288,22,steel],[246,22,c],[220,27,carbon],[206,27,c],[201,29,black],[194,27,rubber],
      [172,25,rubber],[160,26,poly],[146,31,rubber],[120,37,poly],[114,36,black],[114,33,carbon],
      [148,27,ink],[168,21,ink],[200,18,black],[438,18,ink],[504,24,black],[557,24,ink]],0,36)
    for(let i=0;i<5;i++)b.tubeZ(169+i*7,0,3,28,black)
    b.tubeX(316,0,38,14,steel,-32)
    b.tubeX(316,0,21,21,black,-44)
    b.tubeX(316,0,2,20,c,-55)
    b.tubeZ(405,26,71,14,c,-29)
    b.tubeZ(370,26,13,16,black,-29)
    b.screw(346,87,51,7)
    b.screw(271,85,51,5)
    b.label(316,-4,56.4,'4X',7)
  }
  turret(b,316,18,49,1,black)
  turret(b,316,17,45,0)
  lenses(b,203,531,21,26)
  return {lens:'round',lensD:175,lensR:20}
}
// The magnifier pivots off axis about the right knuckle. Keep the shoe and
// the direct-view sight fixed to the receiver as the tube moves away.
export function flipSight(mesh,phase){
  const a=-1.76*phase,x=.031,y=-.036,c=Math.cos(a),s=Math.sin(a)
  mesh.position.set(x*(1-c)+y*s,y*(1-c)-x*s,0)
  mesh.rotation.z=a
}
function flipMount(b){
  base(b,242,80,56,41,black)
  if(!b.mid)return
  b.slab(243,37,62,10,54,steel,5)
  b.tubeZ(241,36,76,7.8,carbon,31)
  if(b.near){
    b.tubeZ(201,36,7,7.2,steel,31)
    b.tubeZ(197,36,2.1,3.8,ink,31,6)
    b.slab(244,42,41,16,10,poly,-34)
  }
}
export function magnifier(b){
  const g33=b.gun.slots.optic==='g33'
  const c=g33?0x454c4f:poly,d=g33?245:233,start=g33?173:163
  const end=g33?296:287
  b.finish(.54,.73)
  if(!b.fine){
    b.tubeZ((start+end)/2,0,end-start,32,c)
    if(b.mid){
      b.slab(241,28,51,14,47,black,8)
      b.tubeZ(start+18,0,28,36,rubber)
    }
    lenses(b,start+3,end-3,30)
    return
  }
  b.lathe(0,[[end,24],[end,29,edge],[end-2,31,black],[end-7,31,carbon],[end-9,28,ink],
    [d+19,28,c],[d+18,30,steel],[d-15,30,c],[d-16,31,ink],
    [start+33,32,rubber],[start+31,33,black],[start+30,35,steel],[start+6,35,poly],
    [start+4,34,rubber],[start+3,34,carbon],[start,33,rubber],[start,27,black],
    [start+2,26,steel],[start+6,26,ink],[start+7,27,carbon],[start+9,25,ink],
    [d,23,ink],[end,24,ink]],0,40)
  b.finish(.75,.08)
  for(let i=0;i<32;i++){
    const a=Math.PI*i/16
    b.box(.035*Math.sin(a),.035*Math.cos(a),-.001*(start+18),.0034,.0021,.021,i%4?rubber:carbon,0,0,-a)
    if(!(i%4))b.box(.03*Math.sin(a),.03*Math.cos(a),-.001*(start-.2),.001,.003,.0007,i===0?brass:edge,0,0,-a)
  }
  b.finish(.47,.66)
  b.slab(241,28,51,14,47,black,8,3)
  b.slab(241,33,38,18,20,poly,28,4)
  b.tubeZ(241,36,38,10,black,31)
  b.screw(d,27,24,4.6)
  if(g33){
    for(const s of sides){
      b.slab(d,-2,57,28,8,c,s*27,2)
      b.slab(d,0,34,21,7,black,s*28)
    }
    b.tubeX(d,0,3,10,steel,32)
    b.strip(d,0,11,2,2,ink,33)
    b.label(d,-4,32.2,'G33',8,white,-1)
    turret(b,d,13,42,1,c,false)
    for(const s of sides)for(let j=0;j<3;j++)b.strip(d-7+j*7,-10,2,3,1,edge,s*32)
  }else{
    b.lathe(0,[[d+21,28],[d+21,31,steel],[d+18,32,poly],[d-14,32,black],[d-15,30,edge],[d-15,28,ink]],0,34)
    for(const s of sides){
      b.slab(d,16,27,10,16,black,s*24)
      b.tubeY(d,10,4,5,steel,s*28,12)
    }
    b.label(d,-4,32.4,'3X-C',8,white)
  }
  lenses(b,start+8,end-7,26,25)
  return start+8
}
export function sight(b,p){
  const id=b.gun.slots.optic
  if(id==='iron'){
    if(b.gun.pistol&&b.near){
      for(const s of sides){
        b.slab(453,8,18,19,9,black,s*10,1)
        b.tubeZ(443,3.5,1.6,1.85,white,s*10,10)
      }
      b.slab(p.frontSight,12,15,23,5,black)
      b.slab(p.frontSight,18,16,7,13,black)
      b.tubeZ(p.frontSight-8,4,2,2,brass,0,10)
    }
    return {}
  }
  if(b.gun.sight.flip){
    flipMount(b)
    if(!p.detachedMagnifier)magnifier(b)
    return id==='g33'?hood(b):micro(b,'micro')
  }
  if(b.gun.pistol)return reflex(b,id)
  if(id==='exps')return hood(b)
  if(b.near&&!b.gun.sight.power&&p.backup!==false)backup(b,200)
  if(id==='comp'){
    if(b.fine)comp(b)
    else{
      base(b,348,95,63);b.tubeZ(348,0,77,39,black)
      if(b.near){
        b.tubeY(350,-46,19,16,carbon)
        b.tubeX(348,0,110,17,carbon)
        b.tubeZ(319,0,12,41,steel)
        b.tubeZ(378,0,8,41,poly)
      }
    }
    lenses(b,325,377,34)
    return {lens:'round',lensD:330,lensR:35}
  }
  if(!b.gun.sight.power)return micro(b,id)
  if(id==='pso')return pso(b)
  if(['acog','elcan','mgo'].includes(id))return prism(b,id)
  return scope(b,id)
}
