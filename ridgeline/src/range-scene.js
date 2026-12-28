import {PI,rng} from './world.js'
import {paper,stations} from './range-session.js'

const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
function gradient(g,...colors){
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
const fill=(c,x,y,a,b,...colors)=>gradient(c.createLinearGradient(x,y,a,b),...colors)
const halo=(c,x,y,r,...colors)=>gradient(c.createRadialGradient(x,y,0,x,y,r),...colors)
function disc(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
}
function quad(c,x,y,w,h,f,t,col){
  c.beginPath()
  c.moveTo(x*f,y*f);c.lineTo(w*f,h*f);c.lineTo(w*t,h*t);c.lineTo(x*t,y*t)
  c.closePath();c.fillStyle=col;c.fill()
}
function texture(){
  const sheet=document.createElement('canvas')
  sheet.width=sheet.height=256
  const c=sheet.getContext('2d'),raw=c.createImageData(256,256),random=rng(127)
  for(let i=0;i<raw.data.length;i+=4){
    const v=random()<.48?20:244
    raw.data[i]=raw.data[i+1]=raw.data[i+2]=v
    raw.data[i+3]=random()*16
  }
  c.putImageData(raw,0,0)
  for(let j=0;j<106;j++)rect(c,random()*256,random()*256,2+random()*12,1,random()<.5?'#ebe8cc0c':'#060e130e')
  return c.createPattern(sheet,'repeat')
}

// Project the lane in the same vertical field of view as the game camera.
// Each quadrilateral joins the same two points at successive depth planes.
// Recessed lighting continues into the painted reflections on the floor.
function hall(c,w,h,f,grain){
  const left=-w/2,top=-h/2
  rect(c,left,top,w,h,fill(c,0,top,0,-top,'#080f11','#273436','#0f1618'))
  for(let i=Math.ceil(stations.at(-1)/4.5);i>=0;i--){
    const depth=1.7+i*4.5,k=f/depth,n=f/(depth+4.5),d=k-n
    if(n>Math.max(w/6.4,h/3))continue
    const front=-1.98*k,back=-1.98*n,lower=1.62*k
    const light=fill(c,0,front,0,back,'#11181c','#293133','#3b4747','#283134','#141e21')
    quad(c,-3.5,-1.98,3.5,-1.98,k,n,light)
    quad(c,-3.5,1.62,3.5,1.62,k,n,fill(c,0,lower,0,1.62*n,
      '#1a2226','#394142','#4d5553','#3f4749','#20282c'))
    for(const s of [-1,1]){
      c.save()
      c.scale(s,1)
      for(const x of [.54,.592,1.6,2.12,2.2,3.02])quad(c,x,-1.98,x+.036,-1.98,k,n,'#0c1518')
      quad(c,3.5,-1.98,3.5,1.62,k,n,fill(c,3.5*n,0,3.5*k,0,
        '#101a1d','#314247','#39494d','#2b383d','#11191d'))
      quad(c,3.5,-1.98,3.5,-1.24,k,n,'#040a0d70')
      quad(c,3.5,.33,3.5,1.62,k,n,'#05090d6b')
      quad(c,3.5,.295,3.5,.33,k,n,'#acc3bc45')
      quad(c,3.5,.39,3.5,.49,k,n,'#ba7541')
      quad(c,3.5,.54,3.5,.551,k,n,'#d3ad72')
      quad(c,3.5,1.42,3.5,1.62,k,n,'#070e10')
      if(d>2){
        for(let j=1;j<32;j++){
          const z=depth+4.5*j/32
          quad(c,3.497,-1.98,3.497,1.58,f/z,f/(z+.05),'#030b0e80')
        }
      }
      for(const x of [.43,.95,1.48,2,2.48,3])quad(c,x,1.62,x+.011,1.62,k,n,'#121a1c98')
      quad(c,1.56,1.62,1.61,1.62,k,n,'#c28d59')
      quad(c,1.64,1.62,1.65,1.62,k,n,'#ece3c78a')
      quad(c,1.78,1.62,2.04,1.62,k,n,'#10191e9c')
      quad(c,3.05,1.62,3.5,1.62,k,n,'#000a118c')
      const z=f/(depth+2.3)
      quad(c,.95,1.62,2.14,1.62,k,n,fill(c,0,lower,0,1.62*n,'#c6f9ed00','#c6f9ed20','#c6f9ed00'))
      quad(c,3.48,-1.05,3.48,-.96,f/(depth+.48),f/(depth+3.96),'#92a3a1')
      quad(c,3.48,-1.02,3.48,-.98,f/(depth+.48),f/(depth+3.96),'#def9ef')
      const x=3.45*z
      disc(c,x,-z,1.75*z,halo(c,x,-z,1.75*z,'#d4fff053','#8adacf12','#84decb00'))
      rect(c,1.06*z,-2*z,1.02*z,.138*z,'#090f10')
      rect(c,1.13*z,-1.96*z,.9*z,.068*z,'#e5fff9')
      disc(c,1.6*z,-1.9*z,1.2*z,halo(c,1.6*z,-1.9*z,1.2*z,'#efffeaa8','#d7ffef18','#adeaca00'))
      // Vertical returns, wear strips and the reflective lane number.
      rect(c,3.13*k,front,.41*k,lower-front,fill(c,3.13*k,0,3.54*k,0,'#34474a','#19252a','#10171c'))
      rect(c,3.145*k,front,.018*k,lower-front,'#9faea877')
      rect(c,3.21*k,front,.017*k,lower-front,'#01060ae0')
      rect(c,3.21*k,.63*k,.24*k,.92*k,'#070e10')
      for(let j=0;j<3;j++)rect(c,3.23*k,(.7+.15*j)*k,.2*k,.072*k,'#de9954')
      rect(c,3.2*k,-1.14*k,.25*k,.32*k,'#12191a')
      rect(c,3.2*k,-1.14*k,.25*k,.034*k,'#de9954')
      if(k>31){
        c.save();c.translate(3.325*k,-.958*k);c.scale(s,.98)
        c.font='bold '+.154*k+'px monospace';c.textAlign='center';c.textBaseline='middle'
        c.fillStyle='#f0ebde';c.fillText(String(i+1).padStart(2,'0'),0,0)
        c.restore()
      }
      c.restore()
    }
    rect(c,-3.5*k,front,7*k,.346*k,fill(c,0,front,0,front+.346*k,
      '#10191c','#243134','#0f1619','#070e10'))
    rect(c,-3.5*k,-1.68*k,7*k,.024*k,'#617277')
    rect(c,-3.5*k,-1.655*k,7*k,.055*k,'#090f10')
    rect(c,-2.1*k,-1.616*k,4.2*k,.008*k,'#98b2ac')
    for(const x of [-.085,.055])quad(c,x,-1.51,x+.031,-1.51,k,n,'#819592')
    quad(c,-.055,-1.51,.055,-1.51,k,n,'#0a1314')
    rect(c,-3.5*k,lower-.012*k,7*k,.012*k,'#10171980')
  }
  rect(c,left,top,w,h,halo(c,0,0,f*.83,'#dceddb39','#78ada70a','#00000000'))
  rect(c,left,top,w,h,grain)
  const edge=halo(c,0,0,Math.hypot(w,h)*.52,'#040b1000','#040b1015','#020509db')
  rect(c,left,top,w,h,edge)
}

// A printed target and its last group can be drawn at different scales.
// Keep the readout and the holes in the lane on the same coordinate system.
export function card(c,session,r,mini=false){
  c.save();c.scale(r,r)
  const ink='#19201f',stock='#e7e5d5',orange='#e66a35'
  rect(c,-1,-1,2,2,fill(c,0,-1,0,1,'#e1e4d6','#f3f1df','#c5c8ba'))
  for(const x of [-1,1])for(const y of [-1,1]){
    rect(c,x*.81,y*.81,-x*.12,y*.012,ink)
    rect(c,x*.81,y*.81,x*.012,-y*.12,ink)
    rect(c,x*.91,y*.91,-x*.146,y*.045,orange)
  }
  for(let i=9;i>0;i--){
    const r=i*.092
    const col=i<=2?orange:i<=5?ink:stock
    disc(c,0,0,r,i<=5&&i>=2?stock:ink)
    disc(c,0,0,r-(i===9?.019:.009),col)
  }
  disc(c,0,0,.044,stock)
  for(const s of [-1,1]){
    rect(c,s*.86,-.005,s*.081,.01,ink)
    rect(c,-.005,s*.86,.01,s*.081,ink)
  }
  if(r>100){
    c.font='bold .053px monospace';c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle'
    c.fillText('G C    /    '+session.distance+' M',0,-.91)
    c.fillText('0'+(session.station+1)+'   +   '+String(session.stats.shots).padStart(3,'0'),0,.915)
  }
  c.beginPath();c.rect(-1,-1,2,2);c.clip()
  for(const mark of session.holes){
    const x=mark.x/paper,y=mark.y/paper
    const radius=mini?.038:Math.max(.015,1.3/r)
    disc(c,x,y,radius*1.42,'#ede3bf')
    disc(c,x,y,radius,mini?'#df411e':'#121717')
    if(mini)disc(c,x,y,radius*.5,ink)
  }
  c.restore()
}
export class RangeScene{
  constructor(){
    this.base=document.createElement('canvas')
    this.grain=texture()
  }
  draw(renderer,session,fov){
    const {w,h,ctx,baseColor,rgb}=renderer
    // Cache the room independently. Impacts invalidate the paper only.
    const f=Math.round(h*.5/Math.tan(fov*PI/360))
    if(this.f!==f||this.base.width!==w||this.base.height!==h){
      this.f=f
      this.base.width=w;this.base.height=h
      const c=this.base.getContext('2d')
      c.translate(w/2,h/2)
      hall(c,w,h,f,this.grain)
      this.revision=null
    }
    if(this.revision!==session.revision){
      this.revision=session.revision
      const size=f/session.distance,r=size*paper
      ctx.drawImage(this.base,0,0)
      ctx.save();ctx.translate(w/2,h/2)
      for(const s of [-1,1]){
        rect(ctx,s*.27*size,-1.55*size,Math.max(1,.015*size),.84*size,'#141c1c')
        rect(ctx,s*.27*size,-1.55*size,.005*size,.84*size,'#a5b2ae')
      }
      rect(ctx,-.34*size,-1.57*size,.68*size,.12*size,'#111516')
      rect(ctx,-.24*size,-1.54*size,.48*size,.045*size,'#fb954a')
      rect(ctx,-1.04*r,-1.065*r,r*2.08,r*2.106,'#0a1112')
      rect(ctx,-1.04*r,-1.073*r,r*2.08,r*.026,'#899490')
      card(ctx,session,r)
      for(const s of [-1,1])rect(ctx,s*.38*r-.07*r,-1.04*r,.14*r,.096*r,'#25312f')
      ctx.restore()
      baseColor.set(new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer))
    }
    rgb.set(baseColor)
  }
}
