// Local detailing for the village kit. Openings are supplied by the room
// planner. A folded shutter, inset tile or arch stone always sits on the
// surrounding masonry, never a glass plane across a firing lane.
import {PI,TAU} from '../world.js'
import {FLAT,PLANK,ROCK,PLASTER,STEEL,TILE} from '../scenery.js'
import {tint} from '../mesh.js'
import {art,panel} from './paint.js'

const sides=[-1,1],cream=0xffe5af,ochre=0xd19b61,brick=0xb4492f,cedar=0x633b28,iron=0x38322d

export function tentcloth(b,x,y,z,w,h,color){
  if(w<.15||h<.42)return
  const f=b.fine()
  panel(f,art.canvas,x,y,z+.009,w,h,0,tint(color,1.24))
  panel(f,art.canvas,x,y,z-.218,w,h,PI,tint(color,1.11))
}

export function facadeTrim(b,o,face,top,base,trim){
  const {width,z,gap,windows,r}=face,{h}=o.plan
  const church=o.k==='iglesia',house=o.k==='casa',shop=o.k==='posada'
  const f=b.fine(),d=b.detail()
  // Projecting cornice with a painted shadow line and a short, stepped
  // socle. End the latter at the door, including on the loading side.
  f.use(PLASTER).box(0,h-.239,z+.049,width+.064,.074,.161,tint(base,.856),0,0,0,6)
  for(const s of sides){
    const w=(width-gap)*.5
    f.box(s*(gap+w)/2,.234,z+.041,w,.092,.093,tint(base,.734),0,0,0,6)
    if(!church){
      f.box(s*(width/2-.115),.543,z+.035,.234,.785,.106,tint(base,1.137))
      panel(f,art.tile,s*(width/2-.122),.746,z+.095,.216,.216)
    }
  }
  if(gap){
    const radius=gap/2+.102
    for(let j=-4;j<=4;j++){
      const a=j*.304,stone=j===0
      f.use(PLASTER).box(Math.sin(a)*radius,top+Math.cos(a)*radius,z+.203,.28*radius,
        stone?.342:.223,stone?.177:.108,stone?ochre:j%2?0xf5ce96:cream,0,0,-a)
    }
    panel(f,art.tile,0,top+radius,z+.301,.218,.218)
    for(const s of sides){
      const x=s*(gap*.5+.114)
      f.use(ROCK).box(x,.247,z+.129,.25,.461,.199,ochre)
      if(church||r%2)continue
      const leaf=gap*.36,u=s*(gap*.5+leaf*.5+.23)
      for(const y of [.26,.74]){
        d.use(PLANK).box(u,y*top,z+.244,leaf-.224,top*.341,.026,trim,0,0,0,4)
        for(const q of sides)d.box(u+q*(leaf/2-.071),y*top,z+.241,.039,top*.406,.041,tint(trim,1.54))
      }
      panel(f,art.tile,u,top*.551,z+.275,.188,.188,0,0xffffff,0,PI/4)
    }
  }
  for(const {x,w,bottom,top:hi} of windows){
    const h=hi-bottom,y=(hi+bottom)*.5
    f.use(PLASTER).box(x,hi+.13,z+.094,w+.428,.086,.259,ochre)
    f.use(PLASTER).box(x,bottom-.138,z+.054,w+.314,.066,.181,tint(base,1.24))
    for(const s of sides){
      const u=x+s*(w*.5+.05)
      panel(f,art.tile,u,hi+.051,z+.122,.148,.148)
      if(!church&&r%2===0&&h>1.2&&s*x>0){
        panel(f,art.shutter,x+s*(w*.5+.37),y,z+.171,.449,h,0,tint(trim,1.93))
      }
      if(church){
        // Enamel strips on the narrow, already solid coloured sidelights.
        const n=Math.floor(h/.337)
        for(let j=0;j<n;j++)panel(d,art.rose,x+s*w*.4,bottom+(j+.5)*h/n,
          z-.108,w*.18,h/n)
      }
    }
    if(house&&r%2===0&&bottom<1.6){
      // Terracotta boxes below the sill, on the street side of the grille.
      f.use(PLASTER).box(x,bottom-.18,z+.186,w*.92,.219,.26,brick)
      f.box(x,bottom-.077,z+.192,w*.965,.068,.294,0xe68c50)
      for(let j=-2;j<=2;j++){
        const u=x+j*w*.155
        d.use(FLAT).oval(u,bottom-.026,z+.256,.133,.121,.096,0x475d2b)
        d.oval(u+.032,bottom+.04,z+.317,.07,.081,.072,j%2?0xf8b739:0xca4128)
      }
    }else if(!church&&(!r||shop)){
      for(let j=-1;j<=1;j++)panel(d,art.tile,x+j*.243,bottom-.254,z+.04,.206,.206)
    }
  }
}

export function houseTrim(b,o,flat,sign,trim){
  const {w,d,h,site,variant}=o.plan,shop=o.k==='posada'
  const f=b.fine(),near=b.detail(),z=d*.5
  if(flat){
    // Shallow roof parapet and a drain spout at the rear.
    for(const s of sides){
      f.use(PLASTER).box(s*(w/2-.061),h+.557,0,.18,.143,d+.156,0xc7603b)
      f.box(0,h+.557,s*(z-.037),w-.224,.142,.217,0xc7603b)
    }
    f.use(STEEL).rod(w*.417,.323,-z-.109,w*.417,h+.416,-z-.109,.075,0x826951,1,6)
    f.rod(w*.417,h+.412,-z-.174,w*.417,h+.412,-z+.222,.073,0x826951,1,6)
    if(!site&&(shop||variant===4)){
      const x=-w*.23,v=-d*.23
      f.use(STEEL).tube(x,h+1.655,v,.612,.089,iron,.604,12)
      for(const y of [.765,1,1.235])near.use(STEEL).tube(x,h+y,v,.709-(y-.653)*.08,.043,0x584e44,1,12)
      f.rod(x+.78,h+.45,v,x+.78,h+1.39,v,.049,ochre,1,6)
      f.rod(x+.78,h+1.39,v,x+.539,h+1.39,v,.049,ochre,1,6)
    }
  }else{
    for(const s of sides){
      const edge=w/2+.46,a=-s*.25
      for(const face of sides){
        f.use(PLANK).box(s*edge/2,h+(w-edge)*.5*Math.tan(.25)-.12,face*(z+.369),
          edge/Math.cos(.25),.14,.139,cedar,0,0,a)
        if(s>0)panel(f,art.tile,0,h+.391,face*(z+.015),.411,.411,face<0?PI:0,0xffffff,0,PI/4)
      }
      const count=Math.ceil((d+.84)/.323)
      for(let i=0;i<count;i++){
        const u=(d+.84)*((i+.5)/count-.5)
        near.use(TILE).rod(s*(edge-.334),h+.069,u,s*(edge+.033),h-.027,u,.092,
          i%3?0xd97046:0xe48953,.81,6)
      }
    }
  }
  if(sign){
    const y=shop?4.095:site==='A'?4.129:3.792,edge=(sign.length>7?5.71:4.79)/2
    const front=z+(site==='A'?.33:0)
    for(const s of sides){
      f.use(PLANK).box(s*(edge+.069),y,front+.239,.154,.849,.202,trim)
      panel(f,art.tile,s*(edge+.068),y,front+.351,.181,.181)
      f.use(STEEL).box(s*(edge-.237),y+.452,front+.191,.084,.148,.456,iron)
    }
  }
  if(shop){
    for(let j=-5;j<=5;j++){
      const x=j*.783
      f.use(PLASTER).box(x,2.998,z+1.657,.77,.151,.087,j%2?cream:trim)
      near.use(PLANK).box(x,3.079,z+1.722,.079,.236,.09,cedar)
    }
  }
  if(site==='B'){
    for(let i=-9;i<=9;i++)panel(near,art.canvas,i*.57,2.799,z+2.024,.557,.318,
      0,i%2?0xef4a38:0xffebba)
  }
}

export function missionTrim(b){
  const f=b.fine(),d=b.detail(),blue=0x236f7d,gold=0xcb8837
  panel(b,art.rose,0,4.92,7.336,1.18,1.18,0,0xffffff,0,0,24)
  for(const s of sides){
    const x=s*3.45
    // Twin domes with segmented glazed ribs, brass finials and bells.
    for(let j=0;j<8;j++){
      const a=TAU*j/8,dx=Math.cos(a),dz=Math.sin(a)
      d.use(STEEL).rod(x+dx,12.22,5.73+dz,x+dx*.78,13.02,5.73+dz*.78,.043,gold,.87,4,true)
      d.rod(x+dx*.78,13.02,5.73+dz*.78,x,13.499,5.73,.038,gold,.77,4,true)
    }
    f.use(STEEL).tube(x,9.583,5.73,.464,.063,gold,1,12)
    f.tube(x,10.14,5.73,.348,.068,iron,1,12)
    f.tube(x,13.35,5.73,.343,.204,blue,.646,10)
    f.use(PLASTER).box(x,8.528,5.73,2.38,.166,2.43,blue)
    panel(f,art.tile,x,6.94,7.055,.685,.685,0,0xffffff,0,PI*.25)
    f.use(PLASTER).box(x,2.68,7.032,.8,5.39,.151,cream)
    f.box(x,.39,7.071,1.012,.777,.265,ochre)
    f.box(x,5.1,7.072,1.038,.29,.283,ochre)
    for(const y of [1.45,2.445,3.44,4.435]){
      panel(f,art.tile,x,y,7.118,.446,.446,0,0xffffff,0,PI*.25)
    }
    for(const z of [-5.76,-3.24,3.24,5.76]){
      f.use(PLASTER).box(s*4.6,.51,z,.57,.993,.877,ochre)
      f.box(s*4.6,4.78,z,.562,.22,.902,blue)
      panel(f,art.tile,s*4.775,3.867,z,.361,.361,s*PI/2)
    }
  }
  for(let j=0;j<16;j++){
    const a=TAU*j/16,dx=Math.sin(a),dz=Math.cos(a)
    const point=t=>[2.74*Math.cos(t)*dx,8.065+2.37*Math.sin(t),-2.44+2.74*Math.cos(t)*dz]
    for(let i=0;i<4;i++)f.use(TILE).rod(...point(i*PI/8),...point((i+1)*PI/8),.061,ochre,.937,4,true)
    panel(f,art.tile,2.74*dx,7.023,-2.44+2.74*dz,.632,.774,a)
  }
  f.use(PLASTER).tube(0,10.352,-2.44,.711,.333,blue,.631,12)
  f.use(STEEL).tube(0,10.522,-2.44,.482,.18,gold,.751,12)
  panel(f,art.tile,0,7.863,7.016,.549,.549,0,0xffffff,0,PI*.25)
}

export function fieldTent(b,color){
  const f=b.fine(),d=b.detail(),edge=0x4e472e
  for(const s of sides){
    for(let i=-1;i<=1;i++){
      panel(f,art.canvas,s*1.312,2.568,i*1.435,2.792,1.43,s*.366,tint(color,1.197),-PI/2)
    }
    f.use(PLANK).rod(s*2.58,2.021,-2.171,s*2.58,2.021,2.171,.061,edge,1,6)
    f.rod(s*2.581,1.775,-.866,s*2.581,1.775,.866,.152,color,1,9)
    f.use(STEEL).box(s*2.512,1.112,0,.109,.064,1.624,edge)
    for(const q of sides){
      // Rolled window with belt straps, corner tensioners and skirting.
      d.use(PLANK).tube(s*2.578,1.775,q*.552,.164,.088,edge,1,8,PI/2)
      f.rod(s*2.531,2.021,q*2.04,s*2.924,-.059,q*2.44,.021,cream,1,4)
      f.use(STEEL).box(s*2.89,.104,q*2.408,.063,.29,.068,iron,0,0,-s*.31)
      f.use(PLANK).box(s*1.78,.089,q*2.006,1.456,.162,.068,edge)
      f.box(s*1.289,1.134,q*2.131,.36,.084,.063,edge)
      d.use(STEEL).box(s*1.294,1.077,q*2.181,.106,.14,.038,ochre)
    }
  }
  f.use(PLANK).rod(0,3.039,-2.205,0,3.039,2.205,.073,edge,1,6)
}
