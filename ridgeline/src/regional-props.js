// Extend the existing material atlas with repeated orchard, farm, depot
// and shoreline assemblies. Dimensions are in local metres before scaling.
import {BARK,FLAT,PLANK,ROCK,SLATE,STEEL} from './scenery.js'
import {regionalFoliage} from './regions.js'
import {tint} from './mesh.js'
import {endgrain,fruit,cattail} from './high/regional.js'
import {clumpMesh} from './high/canopy.js'
import {plantain,rush} from './high/grove.js'
const pi=Math.PI,tau=2*pi
const cone=0x573f2e,iron=0x44473e

// Irregular sprays break up the crown silhouette at walking distance. Each
// folded spray shares a stem and follows the outside of the larger clump.
function leaves(b,x,y,z,w,h,col,seed,count){
  const f=b.fine().use(FLAT)
  for(let i=0;i<count;i++){
    const a=i*2.4+seed,c=Math.cos(a),s=Math.sin(a)
    const dy=(i+.5)/count*1.83-.84,span=Math.sqrt(1-dy*dy)
    const u=x+.84*c*span*w,v=z+.84*s*span*w,top=y+h*dy*.82
    const reach=(.31+Math.sin(seed+4*i)*.09)*Math.min(1.53,w)
    for(let j=-1;j<=1;j++){
      const size=reach*(j?.81:1.27),side=size*j*.72
      const ex=u+c*size-s*side,ez=v+s*size+c*side,t=top+size*(j*.72+dy*.58-.18)
      const mx=(u+ex)*.5,mz=(v+ez)*.5,my=(top+t)*.5+size*.13
      const lx=mx-s*size*.48,lz=mz+c*size*.48,rx=mx+s*size*.49,rz=mz-c*size*.49
      const tintK=.96+dy*.135+.17*Math.cos(1.88*i+j*4.2)
      f.tri(u,top,v,lx,my,lz,rx,my,rz,tint(col,tintK))
      f.tri(ex,t,ez,rx,my,rz,lx,my,lz,tint(col,tintK+.13))
    }
  }
}

function deciduous(b,o,rnd,high,region){
  const narrow=o.k==='poplar',r=narrow?.29:.465,spread=narrow?1.36:3.38
  const {leaf,tip,shade}=regionalFoliage(region)
  b.use(BARK).rod(0,-.498,0,0,6.74,0,r,cone,.42,high?8:6,true)
  if(high&&!b.collision)for(let i=0;i<7;i++){
    const x=Math.cos(2.4*i)*r,z=Math.sin(2.4*i)*r
    b.rod(x*.65,1.78-i*.15,z*.65,x*1.68,-.23,z*1.68,.057,0x63482c,3.3,5,true)
  }
  for(let i=0;i<6;i++){
    const a=i*2.4+rnd()*.36,y=2.23+i*.65
    const x=Math.cos(a)*spread*.64,z=Math.sin(a)*spread*.64
    b.rod(0,y,0,x,y+1.73,z,r*.39,0x70533b,.4,5,true)
    if(high)b.rod(x*.61,y+1.07,z*.61,x+.36,y+2.16,z+.65,.076,cone,.09,4,true)
  }
  // Hide behind the trunk or limbs. A canopy is permeable like a pine.
  if(b.collision)return
  b.use(FLAT)
  const colors=[shade,leaf,tint(leaf,1.1),tip]
  for(let j=0;j<(high?17:8);j++){
    const a=2.4*j+o.x,level=j%4,d=spread*(.68-level*.145)
    const x=Math.cos(a)*d,z=Math.sin(a)*d
    const y=narrow?4.14+level*1.89:4.51+level*1.04
    const col=tint(colors[level],.85+rnd()*.24)
    const w=spread*(.71+rnd()*.18)
    const h=narrow?2.39:1.84
    if(b.high){
      // Tuck the opaque core inside the outer sprays. The Basic pack
      // decoration has no cutouts and still needs the full silhouette.
      if(high){
        clumpMesh(b,x*.563,y+.113,z*.563,w*.476,h*.613,w*.479,col,a)
        clumpMesh(b,x*.61,y+.627,z*.602,w*.33,.64,w*.373,tint(col,1.1),a+.73)
      }else clumpMesh(b,x*.841,y,z*.841,w*.673,h*.786,w*.676,col,a)
      continue
    }
    b.oval(x,y,z,w*.82,h*.94,w*.85,col,false,.2,a,.19)
    if(high){
      b.oval(x*1.3,y+.66,z*1.38,w*.53,.824,w*.57,tint(col,1.06),false,0,a,.6)
      leaves(b,x,y,z,w,h,col,a,narrow?7:14)
    }
  }
}
function hedge(b,rnd,high,region,ground){
  const {leaf,tip,shade}=regionalFoliage(region)
  for(let i=-3;i<=3;i++){
    const x=i*.79,z=(rnd()-.5)*.35,y=ground(x,z)
    b.use(BARK).rod(x,y-.2,z,x+.09,y+1.56,z,.108,cone,.45,5,true)
    if(b.high){
      clumpMesh(b,x,y+.682,z,.748,.848,.727,tint(shade,.85+rnd()*.25),i*.567)
      clumpMesh(b,x,y+1.19,z,.846,.683,.71,tint(leaf,.9+rnd()*.22),i*3.31)
      if(high)clumpMesh(b,x-.17,y+1.466,z+.088,.588,.338+rnd()*.172,.579,tint(tip,.82+rnd()*.22),i)
      continue
    }
    b.use(FLAT).oval(x,y+.747,z,.826,.923,.88,tint(shade,.85+rnd()*.25))
    b.oval(x,y+1.265,z,.845,.688,.792,tint(leaf,.9+rnd()*.22))
    if(high){
      b.oval(x-.17,y+1.614,z+.088,.601,.376+rnd()*.172,.582,tint(tip,.82+rnd()*.22))
      leaves(b,x,y+1.12,z,.98,1,leaf,i*1.1,17)
    }
  }
}
function grove(b,rnd,high,region,reed,ground){
  const {shade,leaf,tip}=regionalFoliage(region)
  const far=b.high&&b.distant?.()
  b.use(b.high&&!reed?BARK:FLAT)
  for(let i=0;i<(reed?(high?52:21):3);i++){
    const x=reed?(rnd()-.5)*3.27:Math.sin(i*2.095)*.9
    const z=reed?(rnd()-.5)*1.95:Math.cos(i*2.095)*.9
    const y=ground(x,z),h=(.61+rnd()*.4)*(reed?1.6:3.17)
    const a=i*2.4,dx=Math.sin(a)*.2,dz=Math.cos(a)*.2
    b.rod(x,y-.175,z,x+dx,y+h,z+dz,reed?.041:.19,reed?0x9b924f:0x756242,.41,5,true)
    if(reed){
      if(high||i%2)b.oval(x+dx,y+h,z+dz,.043,.181,.043,0x765034)
      b.tri(x-.04,y,z-.066,x+.058,y,z+.06,x+dx*3,y+h*.87,z+dz*3,leaf)
      if(b.high&&i%2===0)cattail(b,x,y,z,h,dx,dz,i)
      if(far)rush(far,x,y,z,h,dx,dz,i%3?leaf:tip,high||i%2)
      continue
    }
    if(b.high)fruit(b,i,x+dx,y+h,z+dz)
    if(far)far.use(BARK).rod(x,y-.175,z,x+dx,y+h,z+dz,.19,0x756242,.41,4,true)
    for(let j=0;j<(high?14:8);j++){
      const ang=j*2.4+i,reach=1.27+rnd()*.663,hue=[shade,leaf,tip][j%3]
      const u=x+dx,v=z+dz,top=y+h-((j%3===0)?.399:0)
      if(b.high){
        plantain(b,far,u,top,v,ang,reach,j,hue)
        continue
      }
      const c=Math.cos(ang),s=Math.sin(ang),tilt=(j%3-.65)*.731
      const back=[u,top,v],mid=[u+c*reach*.61,top+.54+tilt*.57,v+s*reach*.61],end=[u+c*reach,top+.11+tilt,v+s*reach]
      for(const dir of [-1,1]){
        const side=[mid[0]-dir*s*.331,mid[1]-.154,mid[2]+dir*c*.331]
        // Both surfaces show when approaching from under the canopy.
        b.tri(...back,...mid,...side,hue);b.tri(...back,...side,...mid,hue)
        if(high){
          let prev=side
          const point=t=>mid.map((v,k)=>v+(end[k]-v)*t)
          for(let h=0;h<4;h++){
            const j=h/4,t=(h+1)/4,r=.31*dir*Math.sqrt(1-t)
            const start=point(j),next=point(t),edge=[next[0]-s*r,next[1]-Math.abs(r)*.52,next[2]+c*r]
            const color=tint(hue,.94+.17*(h%2))
            const tip=prev.map((v,k)=>v+(edge[k]-v)*.88)
            b.tri(...start,...prev,...tip,color);b.tri(...start,...tip,...prev,color)
            b.tri(...start,...tip,...next,color);b.tri(...start,...next,...tip,color)
            prev=edge
          }
        }else{
          b.tri(...end,...side,...mid,tint(hue,1.11));b.tri(...end,...mid,...side,tint(hue,1.11))
        }
      }
      if(high)b.rod(...back,...mid,.035,tip,.31,4,true)
    }
    if(b.high)b.use(BARK)
  }
}
function stack(b,rnd,high,hay,snow){
  if(hay){
    b.use(PLANK)
    for(let j=0;j<3;j++){
      const x=j===2?0:j*1.86-.93,y=j===2?1.794:.665
      b.tube(x,y,0,.783,1.72,0xb5904d,1,high?14:9,pi*.5)
      for(const z of [-.52,.52])b.tube(x,y,z,.797,.067,0x927347,1,high?14:9,pi*.5)
      if(high)for(const s of [-1,1])for(let i=0;i<3;i++)
        b.tube(x,y,s*(.864+i*.009),.648-i*.19,.012,i%2?0xd1ae60:0xc09a51,1,13,pi*.5)
      if(b.high)endgrain(b,x,y,0,true)
    }
  }else{
    for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
      const z=(i-(3-j)*.5)*.414,y=.153+j*.366
      const length=3.45+rnd()*.32
      b.use(BARK).rod(-length/2,y,z,length/2,y,z,.219,tint(0x63422e,.9+rnd()*.24),1,high?10:6)
      if(high)for(const s of [-1,1])b.use(PLANK).tube(s*length*.5,y,z,.176,.019,0xbc946a,1,8,0,0,pi*.5)
      if(b.high)endgrain(b,length*.5+.015,y,z,false)
    }
    for(const s of [-1,1])b.use(PLANK).box(s*1.13,.526,.887,.15,1.41,.12,cone)
  }
  if(snow)b.use(SLATE).oval(0,hay?2.417:1.042,0,hay?1.1:2,.186,.691,0xe3e9e2)
}
function outcrop(b,rnd,high,snow){
  b.use(ROCK)
  for(let j=0;j<(high?11:5);j++){
    const a=j*2.403,d=j===0?0:(j<5?.4:.79)
    const x=Math.sin(a)*d*2.27,z=Math.cos(a)*d*1.38,r=1.08-d
    const h=(2.47+rnd()*.486)*r
    b.oval(x,h*.28,z,1.77*r,h*.735,1.316*r,tint(0x908c85,.8+rnd()*.35),false,-.1,a,.15)
    if(snow)b.oval(x,h*.886,z,1.17*r,h*.17,r*.84,0xe1ebee,false,0,a,.18)
  }
}
function gabion(b,rnd,high){
  for(let i=-1;i<=1;i++){
    const x=i*1.222
    b.use(PLANK).box(x,.827,0,1.194,1.798,1.194,0xaa956d)
    b.use(ROCK).oval(x,1.712,0,.59,.17,.61,0xc7a775)
    b.use(STEEL)
    for(const y of [.12,1.624])b.box(x,y,0,1.22,.049,1.22,0x6a6555)
    if(high)for(let j=-3;j<=3;j++){
      const f=b.fine().use(STEEL)
      f.box(x+j*.181,.808,0,.016,1.791,1.21,0x76694d)
      f.box(x,.819+j*.218,0,1.212,.018,1.212,0x76694d)
    }
  }
}
function tank(b,high){
  const count=high?22:14
  b.use(STEEL).tube(0,2.415,0,2.24,5.036,0x999a8c,1,count)
  b.tube(0,5.142,0,2.288,.461,0x5a6058,.25,count)
  b.tube(0,5.42,0,.62,.14,iron,1,count)
  for(const y of [.224,1.59,3.27,4.837])b.tube(0,y,0,2.27,.091,0x565a51,1,count)
  b.tube(0,3.971,0,2.255,.36,0x9a4d31,1,count)
  for(const x of [-.251,.251])b.rod(x,.092,2.3,x,5.408,2.3,.037,iron)
  for(let i=0;i<15;i++)b.rod(-.25,i*.343+.326,2.3,.25,i*.343+.326,2.3,.025,iron)
  if(high)for(let i=0;i<18;i++){
    const a=tau*i/18,x=2.258*Math.cos(a),z=2.258*Math.sin(a)
    b.fine().rod(x,4.885,z,x,5.5,z,.022,iron)
    b.fine().rod(x,5.49,z,2.258*Math.cos(a+tau/18),5.49,2.258*Math.sin(a+tau/18),.024,iron)
  }
}
function container(b,high,col){
  b.use(STEEL).solid(0,1.26,0,2.33,2.59,5.982,col)
  for(const s of [-1,1]){
    for(const y of [.047,2.497])b.box(0,y,s*.016,2.459,.15,6.063,tint(col,.68))
    for(const x of [-1.13,1.13])b.box(x,1.265,s*2.97,.151,2.63,.153,tint(col,.82))
    for(const x of [-.584,.584]){
      b.box(x,1.29,s*2.993,1.077,2.281,.055,tint(col,.87))
      b.rod(x,.245,s*3.064,x,2.32,s*3.064,.043,0x9c9c88)
    }
    if(high)for(let j=-12;j<=12;j++)b.box(s*1.18,1.268,j*.223,.078,2.374,.119,tint(col,.91))
  }
}
function skiff(b,high){
  const red=0x8a392b,blue=0x345c64,cream=0xd8cea6
  b.use(PLANK).box(0,.273,-.34,1.58,.484,4.494,red)
  b.box(0,.482,-2.587,1.919,.934,.167,blue)
  for(const s of [-1,1]){
    b.box(s*.886,.638,-.69,.17,.921,3.936,blue,0,0,-s*.182)
    b.box(s*.439,.683,1.94,.188,.891,1.842,blue,-.133,-s*.52,-s*.18)
    b.box(s*.998,1.073,-.689,.122,.12,3.992,cream)
    b.box(s*.506,1.184,1.928,.123,.109,1.947,cream,-.137,-s*.534)
    b.box(s*.242,.334,2.108,.469,.425,1.245,red,-.225,-s*.34)
  }
  for(const z of [-1.95,-.626,.707])b.box(0,1.01,z,1.823,.104,.315,0x956d42)
  b.use(STEEL).box(0,.974,-2.696,.411,1.239,.303,0x333a36)
  if(high){
    b.use(PLANK).rod(-.826,1.05,-1.89,.82,1.25,1.49,.041,0x997147)
    for(const s of [-1,1])for(const z of [-1.973,.089]){
      b.use(FLAT).tube(s*1.03,.711,z,.253,.136,0x313130,1,12,0,0,pi/2)
      b.use(PLANK).rod(s*.924,1.132,z+.192,s*1.056,.916,z,.02,cream)
    }
  }
}
export function regionalProp(b,o,rnd,high,region,ground){
  ground??=()=>0
  const snow=region==='snow'
  switch(o.k){
    case 'oak':case 'poplar':deciduous(b,o,rnd,high,region);break
    case 'hedge':hedge(b,rnd,high,region,ground);break
    case 'banana':case 'reeds':grove(b,rnd,high,region,o.k==='reeds',ground);break
    case 'hay':case 'logPile':stack(b,rnd,high,o.k==='hay',snow);break
    case 'scree':outcrop(b,rnd,high,snow);break
    case 'gabion':gabion(b,rnd,high);break
    case 'tank':tank(b,high);break
    case 'cargo':container(b,high,[0x8e4e38,0x3c626c,0x63715b][Math.floor(rnd()*3)]);break
    case 'boat':skiff(b,high);break
    case 'bollard':
      b.use(STEEL).tube(0,.347,0,.194,1.04,iron,1,high?12:7)
      b.tube(0,.89,0,.301,.112,iron,1,high?12:7)
      if(high)for(let j=0;j<3;j++)b.use(PLANK).tube(0,.518+j*.102,0,.231,.096,0xb2a383,1,12)
      break
    default:return false
  }
  return true
}
