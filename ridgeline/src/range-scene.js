import {THERMAL} from './vision.js'
import {cameraAir,lampGain,thermalReach} from './atmosphere.js'
import {sightAngles} from './handling.js'
import {mesa,bench,landscapeReady} from './mesa.js'
import {PI,rng,clamp} from './world.js'
import {paper,stations,plate,yardLines} from './range-session.js'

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
function hall(c,w,h,f,grain,high){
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
      if(high&&d>2){
        // Safety paint on the lanes and a recessed conduit below the
        // wall lights. These live in the cached room, away from the card.
        for(let j=0;j<6;j++){
          const start=depth+.75*j
          quad(c,1.78,1.62,2.04,1.62,f/(start+.19),f/(start+.44),'#e4a6539e')
          quad(c,1.79,1.62,1.819,1.62,f/(start+.19),f/(start+.44),'#fee4a489')
        }
        quad(c,3.46,-.63,3.46,-.579,k,n,'#0f1d21')
        quad(c,3.46,-.622,3.46,-.611,k,n,'#b1c1b5')
        for(let j=0;j<3;j++){
          const u=depth+.47+j*1.17
          quad(c,3.462,-1.099,3.462,-.914,f/u,f/(u+1.26),'#111718')
          quad(c,3.452,-1.099,3.452,-1.079,f/u,f/(u+1.26),'#859594')
          quad(c,3.45,-.68,3.45,-.53,f/u,f/(u+.08),'#536365')
        }
      }
      quad(c,.95,1.62,2.14,1.62,k,n,fill(c,0,lower,0,1.62*n,'#c6f9ed00','#c6f9ed20','#c6f9ed00'))
      quad(c,3.48,-1.05,3.48,-.96,f/(depth+.48),f/(depth+3.96),'#92a3a1')
      quad(c,3.48,-1.02,3.48,-.98,f/(depth+.48),f/(depth+3.96),'#def9ef')
      const x=3.45*z
      disc(c,x,-z,1.75*z,halo(c,x,-z,1.75*z,'#d4fff053','#8adacf12','#84decb00'))
      rect(c,1.06*z,-2*z,1.02*z,.138*z,'#090f10')
      rect(c,1.13*z,-1.96*z,.9*z,.068*z,'#e5fff9')
      if(high&&z>15){
        rect(c,1.13*z,-1.934*z,.9*z,.009*z,'#82afac')
        for(const x of [1.08,1.36,1.8,2.036])rect(c,x*z,-1.98*z,.021*z,.09*z,'#384343')
      }
      disc(c,1.6*z,-1.9*z,1.2*z,halo(c,1.6*z,-1.9*z,1.2*z,'#efffeaa8','#d7ffef18','#adeaca00'))
      // Vertical returns, wear strips and the reflective lane number.
      rect(c,3.13*k,front,.41*k,lower-front,fill(c,3.13*k,0,3.54*k,0,'#34474a','#19252a','#10171c'))
      rect(c,3.145*k,front,.018*k,lower-front,'#9faea877')
      rect(c,3.21*k,front,.017*k,lower-front,'#01060ae0')
      rect(c,3.21*k,.63*k,.24*k,.92*k,'#070e10')
      for(let j=0;j<3;j++)rect(c,3.23*k,(.7+.15*j)*k,.2*k,.072*k,'#de9954')
      rect(c,3.2*k,-1.14*k,.25*k,.32*k,'#12191a')
      rect(c,3.2*k,-1.14*k,.25*k,.034*k,'#de9954')
      if(high&&k>30){
        for(const y of [-1.42,-.68,.37,1.32]){
          disc(c,3.347*k,y*k,.038*k,'#060f10')
          disc(c,3.34*k,(y-.008)*k,.023*k,'#818c86')
        }
        rect(c,3.29*k,-.443*k,.102*k,.293*k,'#101819')
        rect(c,3.313*k,-.403*k,.054*k,.095*k,'#73dfae')
        rect(c,3.313*k,-.278*k,.054*k,.095*k,'#733b27')
      }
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
    c.fillText('G C    /    '+(session.desert?yardLines[session.station]+' YD':session.distance+' M'),0,-.91)
    c.fillText(String(session.station+1).padStart(2,'0')+'   +   '+String(session.stats.shots).padStart(3,'0'),0,.915)
  }
  c.beginPath();c.rect(-1,-1,2,2);c.clip()
  for(const mark of session.holes){
    const x=mark.x/paper,y=mark.y/paper
    const radius=mini?.038:Math.max(.015,1.3/r)
    disc(c,x,y,radius*1.42,'#ede3bf')
    disc(c,x,y,radius,mark.tint|| (mini?'#df411e':'#121717'))
    if(mini)disc(c,x,y,radius*.5,ink)
  }
  c.restore()
}
export function steelFace(c,session,r,mini=false){
  c.save();c.scale(r,r)
  if(mini)rect(c,-1,-1,2,2,'#192729')
  disc(c,0,0,1,'#252528')
  disc(c,0,-.026,.976,fill(c,-1,-1,1,1,'#fff6dc','#ded9bc','#a3a798'))
  disc(c,0,0,.78,'#bd401b')
  disc(c,0,0,.7,'#e95f23')
  disc(c,0,0,.33,'#2a2928')
  disc(c,0,0,.106,'#fff0ca')
  for(const x of [-.32,.32])disc(c,x,-.8,.047,'#362e27')
  for(const mark of session.holes){
    const x=mark.x/plate,y=mark.y/plate
    disc(c,x,y,.05,'#fff3bf')
    disc(c,x,y,.035,mark.tint||'#161811')
  }
  c.restore()
}
function targetLight(c,k){
  // A hooded strip fixed to the top rail keeps the scoring face readable.
  // The distance markings and the ground immediately below catch some spill.
  rect(c,-.64*k,-.96*k,1.28*k,.14*k,'#14171b')
  rect(c,-.56*k,-.83*k,1.12*k,Math.max(.7,.057*k),'#fff7da')
  c.save()
  c.translate(0,-.82*k)
  c.scale(1,.53)
  disc(c,0,0,1.28*k,halo(c,0,0,1.28*k,'#fff9db8f','#ffe9ab26','#ffe5a900'))
  c.restore()
}
function outdoor(c,w,h,f,session,p,night,high,visibility,layer){
  const {targets,card:focus}=session
  mesa(c,w,h,f,p.yaw,p.pitch,night,high,visibility)
  const air=visibility?cameraAir({visibility},night):null
  const sp=Math.sin(p.pitch),cp=Math.cos(p.pitch)
  // Aim the camera and trace rounds against the same angular target faces.
  for(let i=targets.length-1;i>=0;i--){
    const t=targets[i],angle=t.bearing-p.yaw,depth=Math.cos(angle)*cp
    if(depth<=0)continue
    const k=f/(depth*t.range),x=f*Math.sin(angle)/depth,y=f*sp/cp
    if(Math.abs(x)>w/2+3*k||Math.abs(y)>h/2+3*k)continue
    c.save();c.translate(x,y)
    // Fade a whole stand as one surface. Applying alpha separately to
    // each scoring ring would leave a black bullseye in dense fog.
    if(air){
      const size=Math.ceil(6*k+8)
      if(layer.width<size||layer.height<size)layer.width=layer.height=size
      const target=layer.getContext('2d')
      target.clearRect(0,0,size,size)
      target.save();target.translate(size/2,size/2)
      stand(target,session,t,k,night)
      target.restore()
      c.globalAlpha=lampGain(air,t.range)
      c.drawImage(layer,0,0,size,size,-size/2,-size/2,size,size)
      c.globalAlpha=1
    }else stand(c,session,t,k,night)
    // A lane marker above the selected stand, clear of both scoring faces.
    if(t===focus&&k<35){
      const a=-k*2-12
      c.beginPath();c.moveTo(-6,a-7);c.lineTo(6,a-7);c.lineTo(0,a);c.closePath()
      c.fillStyle='#ffbb5c';c.fill();c.strokeStyle='#4c3520';c.lineWidth=1.4;c.stroke()
    }
    c.restore()
  }
  bench(c,w,h,f,session.bench,p,night,high)
}
function stand(c,session,t,k,night){
  const {wind}=session
  const steel=t.steel,r=(steel?plate:paper)*k
  if(night){
    c.save();c.translate(0,1.62*k);c.scale(1,.19)
    disc(c,0,0,2*k,halo(c,0,0,2*k,'#ffdc8c8a','#ffe9ab2c','#ffe5a900'))
    c.restore()
  }
  c.fillStyle='#45342a80';c.beginPath();c.ellipse(.63*k,1.62*k,1.25*k,.045*k,0,0,PI*2);c.fill()
  for(const side of [-1,1]){
    const dx=side*(steel?.68:.54)*k
    rect(c,dx,-.8*k,Math.max(.7,.07*k),2.42*k,'#352d24')
    rect(c,dx,-.8*k,.023*k,2.42*k,'#bba374')
    if(steel)rect(c,side*.15*k,-.77*k,.027*k,.5*k,'#191b19')
  }
  rect(c,-.784*k,-.85*k,1.568*k,.09*k,'#242326')
  if(steel)steelFace(c,t,r)
  else{
    rect(c,-r*1.05,-r*1.05,r*2.1,r*2.1,'#4e3829')
    card(c,{...t,desert:true,station:t.index,stats:t},r)
    // A visible windsock on each frame, pointing with the crosswind.
    const force=wind.mph/30,dx=clamp((wind.x*t.cos+wind.z*t.sin)/6,-1,1)
    rect(c,-.74*k,-1.87*k,Math.max(.7,.025*k),1.04*k,'#332f29')
    c.save();c.translate(-.725*k,-1.84*k)
    c.rotate(Math.atan2(1-force*.95,dx*1.65))
    c.scale(k*(.53+.47*Math.abs(dx)),k)
    for(let j=0;j<5;j++)rect(c,.22*j,.018*j-.16,.222,.32-.036*j,j%2?'#f4efca':'#ee491c')
    c.restore()
    if(k>11){
      rect(c,-.65*k,.87*k,1.3*k,.45*k,'#20201f')
      c.fillStyle='#fff4d7';c.textAlign='center';c.textBaseline='middle'
      c.font='bold '+.36*k+'px monospace'
      c.fillText(String(yardLines[t.index]),0,1.1*k)
    }
  }
  if(night)targetLight(c,k)
}
export class RangeScene{
  constructor(high=false){
    this.high=high
    this.base=document.createElement('canvas')
    this.grain=texture()
    landscapeReady.then(()=>{this.revision=null})
  }
  draw(renderer,session,fov){
    const {w,h,ctx,baseColor,rgb}=renderer
    // Cache the room independently. Impacts invalidate the paper only.
    const f=Math.round(h*.5/Math.tan(fov*PI/360))
    const sight=sightAngles(session.p)
    sight.yaw-=session.p.freeYaw||0
    sight.pitch-=session.p.freePitch||0
    if(this.yaw!==sight.yaw||this.pitch!==sight.pitch){
      this.yaw=sight.yaw;this.pitch=sight.pitch;this.revision=null
    }
    if(session.desert){
      const night=session.night&&renderer.vision!==THERMAL
      const visibility=(session.fogOverride??0)*(renderer.vision===THERMAL?thermalReach:1)
      if(this.visibility!==visibility||this.night!==night||this.revision!==session.revision||this.f!==f||this.w!==w||this.h!==h||!this.outside){
        this.night=night;this.outside=true;this.visibility=visibility
        this.revision=session.revision;this.f=f;this.w=w;this.h=h
        ctx.save();ctx.translate(w/2,h/2)
        outdoor(ctx,w,h,f,session,sight,night,this.high,visibility,this.base)
        ctx.restore()
        baseColor.set(new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer))
      }
      rgb.set(baseColor)
      return
    }
    // Overscan the cached lane so muzzle rise cannot uncover its edges.
    const pad=Math.ceil(.03*f)
    if(this.outside||this.f!==f||this.w!==w||this.h!==h){
      this.outside=false;this.f=f;this.w=w;this.h=h
      this.base.width=w+2*pad;this.base.height=h+2*pad
      const c=this.base.getContext('2d')
      // Outdoor target layers reuse this canvas at the origin.
      c.save()
      c.translate(w/2+pad,h/2+pad)
      hall(c,this.base.width,this.base.height,f,this.grain,this.high)
      c.restore()
      this.revision=null
    }
    if(this.revision!==session.revision){
      this.revision=session.revision
      const size=f/session.distance,r=size*paper
      const x=-f*Math.tan(sight.yaw),y=f*Math.tan(sight.pitch)
      ctx.drawImage(this.base,x-pad,y-pad)
      ctx.save();ctx.translate(w/2+x,h/2+y)
      for(const s of [-1,1]){
        rect(ctx,s*.27*size,-1.55*size,Math.max(1,.015*size),.84*size,'#141c1c')
        rect(ctx,s*.27*size,-1.55*size,.005*size,.84*size,'#a5b2ae')
      }
      rect(ctx,-.34*size,-1.57*size,.68*size,.12*size,'#111516')
      rect(ctx,-.24*size,-1.54*size,.48*size,.045*size,'#fb954a')
      rect(ctx,-1.04*r,-1.065*r,r*2.08,r*2.106,'#0a1112')
      rect(ctx,-1.04*r,-1.073*r,r*2.08,r*.026,'#899490')
      card(ctx,session,r)
      for(const s of [-1,1]){
        const x=s*.38*r
        rect(ctx,x-.07*r,-1.04*r,.14*r,.096*r,'#25312f')
        if(this.high&&r>28){
          rect(ctx,x-.061*r,-1.04*r,.122*r,.014*r,'#a8b8b1')
          rect(ctx,x-.053*r,-.967*r,.106*r,.011*r,'#495552')
          disc(ctx,x,-.995*r,.016*r,'#cab589')
        }
      }
      ctx.restore()
      baseColor.set(new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer))
    }
    rgb.set(baseColor)
  }
}
