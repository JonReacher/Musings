import {add,sub,scale,TAU,unit,cross,rgb} from './math.js'
import {pack} from './geometry.js'

const dark=0x28222a, red=0xc94123, timber=0x704336, trim=0xe68d4c
const bulb=pack(rgb(0xffdd82))
const rotorLocations=[[11,9.8,0,15],[-28,2,-21,20],[24,6,-15,11]]
function tower(m){
  // Cabin local axes make the two visible walls read distinctly from the lake.
  const a=-.46,c=Math.cos(a),s=Math.sin(a)
  const at=(x,y,z)=>[12+c*x-s*z,y,s*x+c*z]
  const box=(x,y,z,w,h,d,color)=>m.box(at(x,y,z),w,h,d,color,a)
  const beam=(p,q,w,color,h=w)=>m.beam(at(...p),at(...q),w,color,h)
  const ring=(x,y,side)=>[[-x,y,-x],[x,y,-x],[x,y,x],[-x,y,x]][side%4]
  for(let i=0;i<4;i++) {
    const [x,,z]=ring(2.56,10,i)
    box(x,10.22,z,.87,.75,.87,0x988070)
    beam(ring(2.56,10.34,i),ring(1.94,22.15,i),.38,dark)
    for(let j=0;j<3;j++) {
      const r=2.56-j*.204,y=10.65+j*3.78
      const A=ring(r,y,i),B=ring(r,y,i+1),C=ring(r-.2,y+3.78,i+1),D=ring(r-.2,y+3.78,i)
      beam(A,B,.19,timber)
      beam(A,C,.18,timber)
      beam(B,D,.19,timber)
    }
    beam(ring(2,19.92,i),ring(3.73,22.12,i),.24,dark)
    beam(ring(3.86,22.1,i),ring(3.86,22.1,i+1),.26,red,.36)
    beam(ring(3.81,23.49,i),ring(3.81,23.49,i+1),.11,trim)
    beam(ring(3.81,22.78,i),ring(3.81,22.78,i+1),.07,dark)
    for(let j=0;j<7;j++) {
      const x=ring(3.81,22.8,i),z=ring(3.81,22.8,i+1),p=add(x,scale(sub(z,x),j/7))
      box(...p,.085,1.35,.085,dark)
    }
  }
  for(let stage=0;stage<4;stage++){
    const dir=stage%2===0?1:-1
    const z=dir*.7, y=10.25+stage*3
    for(let k=0;k<13;k++)box(dir*(-1.95+k*.3),y+k*3/13,z,.31,.12,1.29,0x724633)
    box(dir*2,y+3,0,.82,.16,2.73,dark)
    for(let q of [z-.61,z+.61]){
      beam([-dir*2,y,q],[dir*2,y+3,q],.13,dark)
      beam([-dir*2,y+.88,q],[dir*2,y+3.88,q],.07,timber)
    }
  }
  box(0,22.1,0,7.8,.32,7.8,dark)
  box(0,22.98,0,5.39,1.56,5.4,red)
  box(0,24.8,0,5.22,2.13,5.22,m.l.time==='day'?0x324c5c:bulb)
  box(0,23.74,0,5.58,.19,5.58,dark)
  for(let i=-3;i<=3;i++){
    for(let side of [-1,1]){
      const x=i*.884, width=Math.abs(i)===3?.21:.093
      box(x,24.74,side*2.64,width,2.08,.14,dark)
      box(side*2.64,24.74,x,.14,2.08,width,dark)
      if(i<3&&m.l.time!=='day'){
        const gold=pack(rgb((i+side)%3===0?0xff9944:0xffc05e))
        box(x+.45,24.1,side*2.613,.8,.56,.02,gold)
        box(side*2.613,24.1,x+.45,.02,.56,.8,gold)
      }
    }
  }
  box(0,25.8,0,5.74,.33,5.74,red)
  box(0,26.04,0,6.83,.25,6.83,dark)
  for(let j=0;j<4;j++){
    const p=ring(3.45,26.16,j),q=ring(3.45,26.16,j+1)
    m.face(at(...p),at(...q),at(0,27.6,0),0xd74220)
    beam(p,q,.16,red)
  }
  box(.95,27.42,-1.53,.56,2.29,.6,0x422f2b)
  box(.95,28.62,-1.53,.78,.15,.83,dark)
  box(-2.92,27.46,-2.4,.105,10.5,.105,dark)
  for(let k=0;k<4;k++)box(-2.92,29.2+.58*k,-2.4,1.76-k*.25,.074,.08,dark)
  beam([-2.92,30,-2.4],[-.8,26,2.1],.037,dark)
  box(-2.92,32.76,-2.4,.19,.28,.18,bulb)
  box(3.42,25.6,2.48,.11,7,.11,timber)
  // Landline on timber poles running down the right flank.
  let previous=at(3.45,23.08,3.46)
  for(const p of [[18.8,17.6,8.3],[22,15.6,14.9],[36,14,21]]){
    m.beam(add(p,[0,-10,0]),p,.18,dark)
    m.box(p,1.65,.15,.16,timber)
    for(let j of [-1,1]){
      let last=add(previous,[.63*j,0,0])
      for(let k=1;k<=9;k++){
        const q=k/9,pt=add(add(previous,scale(sub(p,previous),q)),[.63*j,-Math.sin(Math.PI*q)*1.09,0])
        m.beam(last,pt,.034,dark)
        last=pt
      }
    }
    previous=p
  }
}

function turbine(m,x,y,z,h){
  m.pole([x,y-2,z],[x,y+h,z],h*.057,h*.025,0xe1d9cc)
  m.box([x,y+h,z],h*.084,h*.087,h*.17,0xf8e9d4)
  m.box([x,y+h*1.05,z],h*.03,h*.023,h*.03,pack([255,74,35]))
}
function blades(m,x,y,z,h,t) {
  const hub=[x,y+h,z+h*.1]
  m.pole(hub,add(hub,[0,0,h*.058]),h*.053,0,0xf2ede2)
  for(let j=0;j<3;j++){
    const a=j*TAU/3+t*.64+x
    const p=(r,v,d=0)=>add(hub,scale([Math.cos(a)*r-Math.sin(a)*v,Math.sin(a)*r+Math.cos(a)*v,d],h))
    const base=p(0,0),tip=p(.61,.004),left=p(.16,-.042),right=p(.13,.031),front=p(.18,0,.019)
    m.face(base,left,front,0xe4ebee);m.face(base,front,right,0xf6edda)
    m.face(front,left,tip,0xe3e8e6);m.face(front,tip,right,0xfffbef)
    m.face(p(.53,-.006),p(.53,.01),p(.613,.004),0xff5522)
  }
}

function dish(m,origin,r,angle) {
  const dir=unit([Math.sin(angle),.94,Math.cos(angle)]),u=unit(cross(dir,[0,1,0])),v=cross(u,dir)
  const point=(i,k)=>add(origin,add(scale(dir,2.1*k*k),add(scale(u,r*k*Math.cos(i)),scale(v,r*k*Math.sin(i)))))
  const focus=add(origin,scale(dir,6))
  for(let i=0;i<32;i++){
    const a=i*TAU/32,b=(i+1)*TAU/32
    for(let k=0;k<4;k++){
      const p=point(a,k/4),q=point(b,k/4),s=point(a,(k+1)/4),t=point(b,(k+1)/4)
      m.face(p,q,s,0xd5dfe7);m.face(q,s,t,0xf3e9df)
      if(i%2===0)m.beam(p,s,.06,0x797576)
    }
    if(i%8===0)m.beam(point(a,.84),focus,.085,0x322d32)
    m.beam(point(a,1),point(b,1),.11,0xc3593f)
  }
  m.beam(focus,add(focus,scale(dir,.93)),.56,0xb93b26)
  m.box(focus,.68,.68,.68,bulb)
}

export function landmark(m,id) {
  if(id==='lookout')tower(m)
  if(id==='wind')for(const p of rotorLocations)turbine(m,...p)
  if(id==='signal'){
    m.box([12,10,0],9,1,8,0x929299)
    m.pole([12,10,0],[12,18,0],3,2.2,0xb3b5c8,16)
    for(let i=0;i<3;i++){
      const y=12+2*i
      m.pole([12,y,0],[12,y+.22,0],3.05,3.05,0xbc6243,16)
      m.box([12,y+.62,2.81],1.15,.58,.25,bulb)
    }
    for(let x of [6,17]){
      m.box([x,16,-3],.2,12,.2,dark)
      m.box([x,22,-3],.33,.27,.33,pack([255,33,23]))
    }
  }
}
export function animate(m,id,t){
  if(id==='wind')for(const p of rotorLocations)blades(m,...p,t)
  if(id==='signal')dish(m,[12,18,0],7.2,-.32+.64*Math.sin(t*.33))
  if(id==='lookout'){
    const pt=(k,y)=>[16.17+k*.6,29-y-.18*k+Math.sin(t*2-k)*.15,.7+Math.sin(t*3-k*.71)*.4]
    for(let k=0;k<6;k++)m.quad(pt(k,0),pt(k+1,0),pt(k+1,1.04-.15*(k+1)),pt(k,1.04-.15*k),m.l.paint(k%2?0xff9128:0xff5832,.72))
  }
  for(let i=0;i<8;i++){
    const q=Math.sin(t*.052+i*.14)*.57-.45
    const x=q*83, y=35.5+Math.sin(i*1.21+t*.63)*1.57, z=-58+Math.cos(i*2)*5
    for(const j of [-1,1]){
      const wing=Math.sin(i*1.27+t*3.4)*.49+.42
      m.tri([x,y,z],[x+j*.56,y+.32,z+.21],[x+j*1.17,y+wing,z+.12],pack([46,34,57]))
    }
  }
}
