// Static scenery outside the editable field. These are ordinary batches,
// never blockers, cover, rooms or actor targets. Keep the original terrain
// through the field boundary and under every placed prop's footprint.
import {clamp,rng,size,TAU} from './world.js'
import {FLAT,PLASTER,ROCK,STEEL,STONE,TILE} from './scenery.js'
import {tint} from './mesh.js'
import {art,panel} from './high/paint.js'

export function regionalRim(map,terrain,settings){
  if(!settings||settings.region==='classic')return terrain
  const {bound,height}=terrain
  let west=-bound-4,east=bound+4,north=west,south=east
  for(const o of map.items){
    if(Math.max(Math.abs(o.x),Math.abs(o.z))<bound-18)continue
    const {w,d}=size(o)
    west=Math.min(west,o.x-.5*w-2);east=Math.max(east,o.x+.5*w+2)
    north=Math.min(north,o.z-.5*d-2);south=Math.max(south,o.z+.5*d+2)
  }
  north=2*Math.floor(north/2)
  const coast=settings.region==='coast'
  let level=Infinity
  if(coast)for(let x=-bound;x<=bound;x+=2)level=Math.min(level,height(x,north)-.42)
  // Replace only the distant alpine ring. Extending its usual high banks
  // behind a flat port would hide the sea beneath 20 metres of hillside.
  return {...terrain,north,level,height:(x,z)=>{
    if(coast&&z<north){
      // Let sand run out into shallow water. Both the profile and foam
      // follow this strandline, but never enter playable terrain.
      const edge=height(clamp(x,west,east),north)
      const t=Math.min(1,(north-z)/beach(x))
      return edge+(level-1.04-edge)*t
    }
    if(x>=west&&x<=east&&z>=north&&z<=south)return height(x,z)
    const u=clamp(x,west,east),v=clamp(z,north,south)
    const distance=Math.max(Math.abs(u-x),Math.abs(v-z))
    const rise=1.7+1.83*Math.sin(.09*x+.03*z)+2.3*Math.sin(.067*z-.035*x)
    return height(u,v)+Math.min(1,distance*.023)*rise
  }}
}

const beach=x=>8+2.5*Math.sin(x*.123)+1.36*Math.sin(x*.33)
function coast(tile,terrain,random,high){
  const {bound,north,level}=terrain
  const extent=bound+156,step=high?6:14
  // Distinct ribbons of backwash, foam, shallows and deep water. Keep
  // neighbouring sections on the exact same vertices at the batch seams.
  const widths=[-2,2.64,3.1,4,7,10,16,24,37,53,85,135,225]
  const colors=[0x73b9ad,0xd2e5ce,0x79b6ac,0x469598,0x33838c,0x247a8a,0x18697e,
    0x215d76,0x235770,0x2c5770,0x37617a,0x426780]
  const reach=(x,z)=>north-z-(beach(x)-8)*.33-.45*Math.sin(x*.211+.123*z)
  for(let x=-extent;x<extent;x+=step){
    const b=tile(x,north).at(0,level,0).use(FLAT)
    for(let j=0;j<colors.length;j++){
      const u=x+step,d=widths[j],t=widths[j+1],color=colors[j]
      const a=reach(x,d),e=reach(u,d),f=reach(x,t),g=reach(u,t)
      b.tri(x,0,a,u,0,e,x,0,f,tint(color,.95+random()*.1))
      b.tri(u,0,e,u,0,g,x,0,f,tint(color,.95+random()*.1))
      if(b.high&&j>1&&j<10){
        // Short, broken lines of reflected sky. Keep the boat and
        // lighthouse random sequence independent of the highlights.
        const t=.52+.37*Math.sin(x*3.47+d*6.1),p=x+t*step
        const v=(a+(e-a)*t)*.48+(f+(g-f)*t)*.52
        const width=.711+1.56*t
        b.tri(p,.048,v,p+width,.046,v+.047,p+.321,.07,v-.121,
          j<5?0xb9d9c3:t<.26?0x79a4b6:0x468b9b)
      }
      if(!high||d<3||d>85||random()<.5)continue
      const h=x+random()*step,z=f+random()*(a-f),w=.6+random()*5
      b.tri(h,.034,z,h+w,.035,z+.11,h+w*.64,.054,z-.19,random()<.24?0xb8d1c5:0x65a4a6)
    }
  }
  // The painted bands, gallery and lantern room provide a bearing without
  // lighting the playable field.
  const gap=Math.min(bound*.53,65)
  for(let x=-gap;x>=-bound;x-=286){
    const b=tile(x,north-49).at(x,level,north-49)
    b.use(ROCK).oval(0,-1.2,0,10.3,4,7.3,0x73675e,true)
    b.use(FLAT).tube(0,10,0,2.34,16.2,0xe7dfcd,.67,12)
    for(const j of [6,12])b.tube(0,j,0,j===6?2.28:1.98,2.58,0xb03c31,.945,12)
    b.tube(0,18,0,2.28,.56,0x373e40,1,12)
    b.tube(0,19.3,0,1.42,2,0x284552,1,10)
    b.tube(0,20.93,0,2.03,1.5,0xb54b40,.03,10)
    if(high)for(let i=0;i<10;i++)b.tube(Math.sin(i*TAU/10)*1.4,19.18,Math.cos(i*TAU/10)*1.4,.071,2.3,0xcfb79a)
    b.tube(0,22.3,0,.082,2.7,0x3e4244)
    if(b.high){
      for(let i=0;i<12;i++){
        const a=i*TAU/12,q=(i+1)*TAU/12,dx=2.123*Math.sin(a),dz=2.123*Math.cos(a)
        b.rod(dx,18.24,dz,dx,19.1,dz,.046,0x393633,1,4,true)
        b.rod(dx,19.1,dz,2.123*Math.sin(q),19.1,2.123*Math.cos(q),.058,0x494c42,1,4,true)
      }
      for(const h of [4,9,15])panel(b,art.window,0,h,2.31-.044*(h-2),.724,1.287)
      panel(b,b.night?art.amber:art.cab,0,19.32,1.444,1.074,1.46)
    }
  }
  for(let x=-gap+27;x<bound;x+=high?41+random()*43:119){
    const z=north-61-random()*92
    const b=tile(x,z).at(x,level,z,.12+random()*.85,.55+random()*.72).use(FLAT)
    b.oval(0,.21,0,5.1,.95,1.41,0x573f33)
    b.tube(0,5.7,0,.091,11.2,0x6f6045)
    b.tri(.13,1.11,.1,3.8,1.41,.1,.13,10.76,.1,0xe9dfc6)
    b.tri(-.14,8.79,.03,-3.8,1.23,.03,-.14,1.6,.03,random()<.56?0xa96747:0x989b95)
    if(b.high){
      b.box(0,.827,0,8.46,.233,1.274,0xe4dec0)
      b.rod(-3.8,1.23,0,0,9.32,0,.046,0x4a4443,1,4,true)
      b.rod(0,10.89,0,4.02,1.19,0,.049,0x6a5840,1,4,true)
      b.tri(0,11.14,.12,0,10.491,.12,-1.328,10.94,.12,0xdc492b)
    }
  }
}

function village(b,r,high,spire){
  const h=6+r()*6,roof=r()>.4?0x8d5241:0x454852,wall=tint(0xc4b295,.8+r()*.34)
  b.use(PLASTER).box(0,h*.5-2,0,14,h+4,9,wall)
  for(const s of [-1,1]){
    b.tri(7*s,h,4.5*s,7*s,h,-4.5*s,7*s,h+2.83,0,wall)
    b.use(TILE).box(0,h+1.27,2.35*s,14.64,.42,5.83,roof,s*.54)
    b.use(PLASTER)
  }
  if(spire){
    b.box(-2,h+3.26,0,4,8,4,0xcfbfa2)
    b.use(FLAT).box(-2,h+5.44,2,1.14,2.38,.12,0x343635)
    b.tube(-2,h+11.8,0,3.21,10,0x3b474b,.02,4)
    b.rod(-2,h+16,0,-2,h+18.1,0,.09,0x3a3931)
  }else b.box(4,h+2.7,1,.87,4,.94,0x614b40)
  b.use(FLAT)
  for(let y=h-1.91;y>1.1;y-=3.16){
    for(let j=-2;j<=2;j++){
      b.box(j*2.4,y,4.56,1.18,1.83,.17,0x403933)
      if(b.high)panel(b,b.night&&(j+Math.floor(y))%3===0?art.amber:art.window,
        j*2.4,y,4.69,1.086,1.734)
    }
    if(!high)break
    b.box(0,y-1.1,4.62,14.3,.15,.39,0xb8ae94)
  }
}
function works(b,r,high){
  b.use(STONE).box(0,1.5,0,17,13,10,0x875d4a)
  for(let j=-1;j<=1;j++){
    b.use(FLAT).box(j*5.7,8.66,0,6.17,.64,11,0x495559,0,0,.34)
    b.box(2.6+j*5.7,8.78,0,.46,1.83,10.6,0x748d8c)
    b.box(j*5.7,5.43,5.05,4.82,2.16,.32,0x2b363d)
    if(b.high)panel(b,b.night&&j===1?art.amber:art.transom,j*5.7,5.43,5.248,4.664,1.966)
  }
  const count=1+Math.floor(2*r())
  for(let j=0;j<count;j++){
    const x=-6+j*4,h=15+13*r(),z=-3
    b.use(STONE).tube(x,h*.5,z,1.26,h,0x804b3b,.67,8)
    b.use(FLAT)
    for(let k=0;k<3;k++)b.tube(x,h-1.3-2.83*k,z,.91+.064*k,1.24,0xd8c9b1,1,8)
    b.tube(x,h,z,.94,.77,0x443f39,1,8)
  }
  if(high){
    b.use(STEEL).tube(12,3,2,3.41,13,0x9c9b87,1,10)
    b.tube(12,10.41,2,3.48,2,0x676a64,.08,10)
    b.rod(12,10.8,2,3,10.8,2,.27,0x777365)
  }
}
function mill(b,high){
  b.use(PLASTER).tube(0,4,0,3.2,16,0xcebb93,.56,9)
  b.use(FLAT).tube(0,13,0,2.56,3.3,0x6e4838,.05,8)
  for(let j=0;j<4;j++){
    const a=.54+j*TAU/4,x=Math.sin(a),y=Math.cos(a)
    b.rod(0,11,2.35,8*x,11+8*y,2.35,.15,0x523627)
    b.box(5*x,11+5*y,2.36,1.03,5.62,.19,0xede0bc,0,0,-a)
    if(b.high)panel(b,art.canvas,5*x,11+5*y,2.471,1.024,5.605,0,0xe4c993,0,-a)
    if(high)for(let k=3;k<=7;k++)b.box(x*k,11+y*k,2.48,1.29,.086,.1,0x755240,0,0,-a)
  }
}

// A receding cross-section around each crest gives ranges their rocky
// shoulder, snow line or broken canopy. There is no billboard facing the
// camera. Even from an oblique angle a ridge keeps its depth.
function hills(b,r,region,high){
  const desert=region==='desert',jungle=region==='tropical',winter=region==='snow',woods=region==='forest'
  const n=high?32:16,width=51+r()*13
  const summit=woods?9+r()*6:desert?16+r()*13:jungle?14+r()*12:19+r()*17
  const colors=desert?[0xa8754e,0xd7975c,0x965038,0xd18a53]:
    woods?[0x41523a,0x425942,0x344835,0x3f583a]:
    jungle?[0x3b5931,0x516450,0x415338,0x386138]:
    winter?[0x7c8a98,0x6d7783,0xc0ced8,0xf2f4fd]:[0x586156,0x585954,0x808581,0xd3dad8]
  const offset=r()*TAU
  let last
  for(let i=0;i<=n;i++){
    const u=i/n*2-1,x=u*width
    const edge=Math.max(0,1-u*u)
    const profile=desert?Math.min(1,edge*2.22):edge*(.78+.19*Math.sin(8*u+offset)+.09*Math.sin(13*u-offset))
    const h=Math.max(.1,summit*profile*(.91+r()*.18))
    const shift=r()*7
    const low=desert?.58:.22+r()*.2,mid=desert?.74:winter?.41+r()*.13:.5+r()*.18
    const top=desert?.83:winter?.55+r()*.13:jungle?.76+r()*.11:.71+r()*.23
    const face=[
      [x,-7,32+shift],[x,h*low,desert?9+shift:22+shift],
      [x,h*mid,desert?7+shift:11+shift],[x,h*top,5+shift],
      [x,h,-2+shift],[x,-8,-18]
    ]
    if(last)for(let j=0;j<5;j++){
      const color=colors[Math.min(j,3)],tone=.91+r()*.17
      b.use(j<3?ROCK:FLAT,4.1)
      b.tri(...last[j],...face[j],...face[j+1],tint(color,tone))
      b.tri(...last[j],...face[j+1],...last[j+1],tint(color,tone*.96))
    }
    if(b.high&&edge>.29&&i%2){
      const shoulder=face[4],hue=colors[3]
      if(woods||jungle){
        const height=2.63+2.18*Math.sin(i*4.69)**2
        b.use(FLAT).tube(x,shoulder[1]+height*.086,shoulder[2],1.774,height,hue,jungle?.68:.077,5)
      }else{
        b.use(ROCK,3).oval(x,shoulder[1]-.613,shoulder[2],2.828,1.638,2.513,
          tint(hue,.89+.093*Math.sin(i)),false,.13,i,.216)
      }
    }
    last=face
  }
}

export function regionalHorizon(map,terrain,tile,settings){
  if(!settings||settings.region==='classic')return
  const {region,detail}=settings,high=detail==='high'
  const {bound,height}=terrain,r=rng(map.seed^0x29a11)
  if(region==='coast'){coast(tile,terrain,r,high);return}
  const town=region==='europe',factory=region==='industry',rural=region==='country'
  const range=!town&&!factory&&!rural
  const count=Math.max(3,Math.ceil(bound/(town?24:48)))
  for(let side=0;side<4;side++)for(let j=0;j<count;j++){
    const a=-side*Math.PI/2
    const u=bound*(2*(j+.25+.5*r())/count-1),v=-bound-(range?86:58)-r()*35
    const x=Math.cos(a)*u+Math.sin(a)*v,z=Math.cos(a)*v-Math.sin(a)*u
    const yaw=range?a:a+(r()-.5)*.93
    const b=tile(x,z).at(x,height(x,z)-1.84,z,yaw,.78+.33*r()).use(FLAT)
    if(town)village(b,r,high,j===1)
    else if(factory)works(b,r,high)
    else if(rural){
      if(j===1)mill(b,high)
      else village(b,r,false,false)
    }else hills(b,r,region,high)
  }
}
