// European facades follow the same surviving spans, door lintels and
// window cuts as the original kit. Raised trim sits outside the wall.
// Leave the clear part of each downstairs sash and all doorways open.
import {FLAT,PLANK,STEEL,STONE} from '../scenery.js'
import {tint} from '../mesh.js'
import {art,panel} from './paint.js'

const sides=[-1,1],pi=Math.PI,iron=0x363738,brass=0xc29554,ivory=0xe2cda8
const circle=(b,id,x,y,z,d,c=0xffffff)=>panel(b,id,x,y,z,d,d,0,c,0,0,20)
const floor=(b,id,x,y,z,w,h,c)=>panel(b,id,x,y,z,w,h,0,c,-pi/2)

export function streetFace(b,plan,face,colors,decorated,worn){
  const f=b.fine(),q=b.detail()
  const {family,damage,home,hall,h,scale,upper}=plan
  const {gap,top,z,depth,r,width,lintel,windows}=face
  const church=family==='church',shop=family==='shop',front=r===0
  const intact=!damage||damage===1&&(r===1||r===2)
  const mid=z-depth/2
  const trim=tint(colors.trim,1.56)
  for(const {x,w,bottom,top:hi} of windows){
    const cut=Math.max(1.83/scale,hi-(church?1.97:hall?1.04:.37))
    if(hi-cut>.11){
      const lit=r<=1&&hall&&x<0&&!damage&&!!b.night
      const motif=church?art.rose:lit?art.amber:hall?art.transom:art.cab
      for(const s of sides){
        panel(church?b:f,motif,x,(hi+cut)/2,mid+s*(church?.045:.038),w-.102,hi-cut-.023,s<0?pi:0)
      }
    }
    if(church){
      circle(f,art.medallion,x,hi+.219,z+.063,.316)
    }else if(hall){
      for(const s of sides){
        q.use(STEEL).box(x+s*(w/2-.076),hi+.072,z+.103,.123,.192,.049,iron)
        q.box(x+s*(w/2-.076),hi+.072,z+.137,.065,.065,.03,brass,0,0,pi/4,4)
      }
    }else if(!shop&&r%2===0&&decorated){
      for(const s of sides)panel(f,art.shutter,x+s*(w/2+.292),(hi+bottom)/2,z+.151,.404,hi-bottom-.027,0,trim)
    }
    // Lead drip groove and fluted underside to each sill.
    f.use(STONE).box(x,bottom-.094,z+.14,w+.395,.059,.075,0x978673)
    for(const s of sides)q.use(STONE).box(x+s*w*.342,bottom-.198,z+.042,.121,.176,.117,ivory,.15)
  }

  if(intact||damage===1&&front){
    const x=-width/2+(hall?.417:.531)
    // The European street kit already supplies the front rain pipe.
    if(r%2===0&&!(front&&home&&worn)){
      f.use(STEEL).tube(x,h*.499,z+.339,.076,h-.48,0x5c5549,1,6)
      for(const y of [.598,h*.503,h-.728])q.use(STEEL).box(x,y,z+.186,.204,.071,.406,iron)
      f.rod(x,.241,z+.339,x,.112,z+.532,.079,0x645d54,1,6)
    }
    if(home){
      const length=intact?width:width/2+gap/2+.298
      f.use(PLANK).box((length-width)*.5,h-.412,z+.098,length,.086,.214,trim)
      for(let i=0;i<Math.floor(length/.565);i++)
        q.use(STONE).box(-width/2+.34+i*.565,h-.501,z+.102,.156,.145,.152,ivory)
    }
  }
  if(gap&&lintel){
    for(const s of sides){
      if(front&&damage&&s>0)continue
      const x=s*(gap/2+.091)
      for(const y of [.336,top-.127]){
        f.use(hall?STEEL:STONE).box(x,y,z+.086,.254,.203,.161,hall?iron:ivory)
        q.use(FLAT).box(x,y,z+.171,.113,.112,.026,hall?brass:colors.trim,0,0,pi/4,4)
      }
      if(hall&&r%2===0){
        panel(f,art.iron,s*(gap/2+.56),top/2,z+.239,.797,top-.143,0,0xb2ae97)
        panel(f,art.hazard,s*(gap/2+.201),top/2,z+.277,.108,top-.192)
      }
    }
    if(front&&!hall&&family!=='shop'){
      const x=-gap/2-.453
      f.use(STEEL).box(x,1.571,z+.087,.372,.495,.107,iron)
      panel(f,church?art.medallion:art.poster,x,1.574,z+.148,.316,.426)
    }
    if(front&&!shop&&!church&&!hall&&top+.807<upper){
      f.use(STONE).box(0,top+.31,z+.158,.465,.42,.224,ivory,0,0,pi/4)
      circle(f,art.medallion,0,top+.31,z+.278,.358)
    }
  }
  // Weathering is confined to real wall fragments. Never bridge a
  // missing course in a breach or a doorway to the street.
  for(const {a,b:end,broken,h:height} of face.spans){
    const length=end-a
    if(broken&&length>.27){
      const x=(a+end)/2
      panel(f,art.brick,x,height*.53,z+.031,length*.93,Math.min(1.22,height*.59),0,0xc3a88f)
      for(let j=-1;j<2;j++)
        q.use(STONE).box(x+j*length*.214,height+.1,z-.086,.193,.132,.228,
          j?0xa47052:0x674434,.26,j*.22,.17+j*.36)
    }else if(hall&&length>1.202){
      const n=Math.ceil(length/1.78)
      for(let j=0;j<n;j++)panel(f,art.brick,a+length*(j+.5)/n,.471,z+.023,length/n,.426,
        0,family==='factory'?0xe4cbac:0xffe3c6)
    }
  }
}

export function townFront(b,plan,colors){
  const f=b.fine(),q=b.detail()
  const {family,w,d,h,upper,damage,hall,variant,scale}=plan
  const z=d/2
  if(family==='shop'&&damage!==2){
    const y=Math.max(2.54,1.95/scale)
    for(const s of sides){
      if(damage&&s>0)continue
      const x=s*(w/2+1.24)/2
      for(let j=-3;j<=3;j++){
        const col=j%2?(variant%2?0xc15b46:0x539a96):0xfff0dd
        panel(f,art.canvas,x+j*.45,y+.127,z+.681,.451,1.406,0,col,.28-pi/2)
        panel(f,art.canvas,x+j*.45,y-.216,z+1.374,.444,.226,0,col)
        q.use(PLANK).tube(x+j*.45,y-.307,z+1.332,.218,.079,tint(col,.87),1,8,pi/2)
      }
      if(scale>.66){
        f.use(STEEL).rod(x-.812,upper-.09,z+.174,x-.812,upper-.09,z+1.119,.036,iron,1,5)
        f.rod(x-.812,upper+.316,z+.12,x-.812,upper-.083,z+.866,.028,iron,1,5)
        f.use(PLANK).box(x-.812,upper-.481,z+.759,.137,.738,.676,colors.trim)
        for(const sign of sides)
          panel(f,art.poster,x-.812+sign*.078,upper-.481,z+.759,.584,.654,sign*pi/2)
      }
    }
  }
  if(family==='church'){
    if(damage!==2)circle(b,art.rose,0,5.11,z+.219,1.48)
    const height=damage===2?8.87:11.67
    for(const s of sides){
      f.use(STONE).box(-3.16+s*1.19,height-1.601,z+.389,.122,2.444,.133,ivory)
      q.use(STEEL).box(-3.16+s*1.19,height-.502,z+.472,.156,.122,.057,brass)
    }
    if(!damage)for(const y of [12.046,12.271,12.71])
      f.use(STEEL).tube(-3.16,y,z-1.282,y<12.25?.669:y<12.5?.562:.452,.056,brass,1,12)
  }
  if(hall&&damage!==2){
    for(const s of sides){
      if(damage&&s>0)continue
      const x=s*(w/2-.388),n=Math.floor(h/1.47),step=(h-.998)/n
      for(let i=0;i<n;i++)panel(f,art.brick,x,.621+(i+.5)*step,z+.224,.549,step,0,0xf7d7c9)
      f.use(STEEL).box(x,1.719,z+.263,.439,.583,.087,iron)
      panel(f,art.plate,x,1.717,z+.318,.385,.535)
    }
    if(family==='warehouse'){
      panel(f,art.hazard,0,h-.442,z+.578,1.79,.111)
      q.use(STEEL).tube(0,4.001,z+1.344,.151,.164,0xaf8443,1,8)
    }else{
      const x=damage?-2.8:0
      for(const s of sides)circle(f,art.gauge,x+s*2.021,h-.426,z+.236,.414)
    }
  }
}

export function europeanRoom(b,plan){
  const f=b.fine(),{hall,home,family,damage,d,w,upper}=plan
  if(family==='church'||family==='shop'){
    const n=Math.floor(d/1.74),step=(d-1.13)/n
    for(let i=0;i<n;i++){
      const z=step*(i+.5-n/2)
      floor(f,family==='church'?art.rug:art.tile,0,.032,z,family==='church'?1.915:1.38,step-.039,
        family==='church'?0xffecd7:0xacc6ba)
    }
  }else if(hall){
    for(const sign of sides)for(const y of [-1,1])
      floor(f,art.hazard,sign*2.22,.022,y*(d/2-1.523),.156,2.33,0xd4b78d)
  }else if(home){
    floor(f,art.rug,0,.016,0,2.02,2.83)
    if(damage===1)for(let j=0;j<4;j++)
      panel(f,art.tile,-w/2+.942+j*.981,upper+.391,.396-d/2,.982,.734,0xba9f71)
  }
}

export function europeanFitting(b,p,decorated){
  const f=b.detail()
  if(p.kind==='press'){
    circle(f,art.gauge,.647,2.19,decorated?.794:.687,.349)
    panel(f,art.plate,-.692,2.154,.745,.596,.344)
    panel(f,art.hazard,0,1.389,.473,1.231,.125)
  }else if(p.kind==='stack'){
    panel(f,art.grille,0,.728,1.091,1.268,.982)
    for(const s of sides)panel(f,art.brick,s*(p.w/2+.011),1.55,0,p.d*.946,1.916,s*pi/2)
  }else if(p.kind==='partition'){
    for(const s of sides){
      const w=(p.w-.191)/2
      panel(f,art.canvas,s*(w/2+.091),(p.h+.864)/2,p.d/2+.008,w,p.h-.878,0xd5cdb2)
      if(decorated)panel(f,s>0?art.poster:art.window,s*.569,1.658,.238,.668,.477)
    }
  }
}
