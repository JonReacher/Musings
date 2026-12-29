// Keep these fittings out of the collision and vaulting geometry. All
// heights follow the exact same runs and posts as their structural models.
import {BufferGeometry,Float32BufferAttribute} from 'three'
import {PI,rng} from '../world.js'
import {PLANK,ROCK,STONE,STEEL,FLAT,PLASTER,TILE} from '../scenery.js'
import {art,panel} from './paint.js'

const both=[-1,1],steel=0x53544b,brass=0xbb965d,iron=0x323430

export function rails(b,levels){
  const f=b.fine(),d=b.detail()
  for(let i=0;i<levels.length;i++){
    const x=(i-2)*1.5,y=levels[i]
    f.use(STEEL).box(x,y+1.191,0,.169,.065,.193,steel)
    f.use(PLANK).box(x,y+.133,0,.163,.283,.197,0x4f3f2b)
    for(const h of [.44,.88]){
      d.use(STEEL).box(x,y+h,-.127,.125,.162,.025,steel)
      for(const s of both)d.box(x,y+h,s>0?.086:-.145,.042,.043,.024,brass,0,0,.72,4)
    }
    if(!i)continue
    const dy=y-levels[i-1]+(i%2?.61:-.61)
    f.use(PLANK).box(x-.75,(y+levels[i-1])/2+.66,.025,Math.hypot(1.5,dy)-.084,
      .12,.078,i%2?0x8a6c4b:0x715539,0,0,Math.atan2(dy,1.5))
  }
}

// A dressed stone with four chipped returns. Omit the hidden back. The
// original wall underneath shows through the narrow, staggered joints.
const stones=[]
function ashlar(index){
  if(stones[index])return stones[index]
  const r=rng(index*34167+29),v=[],t=[]
  const inset=()=>.014+.049*r()
  const corners=[[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]]
  const front=corners.map(([x,y])=>[x*(1-inset()),y*(1-inset()*2.5),.69+.31*r()])
  function face(a,b,c,d){
    const i=v.length/3
    v.push(...a,...b,...c,...d)
    t.push(i,i+1,i+2,i,i+2,i+3)
  }
  face(...front)
  for(let j=0;j<4;j++){
    const k=(j+1)%4
    face(corners[j],corners[k],front[k],front[j])
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(v,3))
  g.setIndex(t)
  g.computeVertexNormals()
  return stones[index]=g
}

export function stonework(b,runs){
  const f=b.fine(),d=b.detail(),roll=rng(387)
  const palette=[0x88816f,0xaaa08c,0x928976,0x958d7e,0x938875,0x978b77,0x827a67]
  for(const {left,right,y} of runs){
    const x=(left+right)*.5,w=right-left
    f.use(STONE,.79).box(x,y+1.296,0,w,.145,.601,0x635e53,0,0,0,5)
    f.use(ROCK).box(x,y+.076,0,w,.264,.642,0x716959)
    for(const s of both){
      d.use(ROCK)
      for(let j=0;j<4;j++){
        const h=y+.339+j*.254
        for(let p=left;p<right-.001;){
          let len=p===left&&j%2?.342:.548+.227*roll()
          if(p+len+.239>right)len=right-p
          const col=palette[Math.floor(roll()*palette.length)]
          d.put(ashlar(Math.floor(roll()*7)),p+len/2,h,s*.279,len-.009,.247,.031+.023*roll(),
            col,0,s<0?PI:0,(roll()-.5)*.016)
          p+=len
        }
      }
    }
  }
}

export function courtyard(b,x,y,w){
  const f=b.fine(),d=b.detail()
  f.use(PLASTER).box(x,y+.535,0,w,.085,.754,0x894536,0,0,0,6)
  f.box(x,y+2.347,0,w,.149,.658,0xffd49b)
  f.box(x,y+2.269,0,w,.048,.639,0xa55339,0,0,0,4)
  const n=Math.max(1,Math.round(w/.369))
  for(let i=0;i<n;i++){
    const u=x+((i+.5)/n-.5)*w
    d.use(TILE).rod(u,y+2.597,-.404,u,y+2.597,.404,.093,i%3?0xd07447:0xb95229,1,6)
  }
  for(const s of both){
    for(let i=0;i<w;i+=2){
      const u=x-w/2+i+.49
      panel(f,art.tile,u,y+.819,s*.316,.289,.289,s<0?PI:0)
    }
  }
}

export function supplies(b,x,y,top){
  const f=b.fine(),d=b.detail()
  f.use(PLANK).box(x,y+.292,0,1.034,.105,1.395,0x998661)
  for(const s of both){
    // The runners and recessed handles wrap onto the sides. The diagonal
    // planks on the original end faces still show around the stencil.
    const face=s<0?PI:0
    f.use(STEEL).box(x,y-.24,.47*s,1.055,.093,.084,steel)
    f.box(x,y+.135,.716*s,.329,.115,.044,iron)
    d.use(STEEL).box(x,y+.14,.749*s,.261,.04,.048,brass)
    panel(f,art.stencil,x+.162*s,y-.063,.739*s,.338,.233,face)
    for(const q of both){
      f.use(STEEL).box(x+q*.43,y,s*.727,.085,.678,.032,steel)
      f.box(x+q*.43,y+.334,s*.637,.106,.063,.213,iron)
      for(const h of [-.274,.273]){
        d.use(STEEL).box(x+q*.43,y+h,s*.753,.048,.05,.024,brass,0,0,0,4)
      }
    }
    panel(f,art.stencil,x+s*.52,y+.029,.136,.458,.301,s*PI/2,top?0xffffff:0xe6d4a9)
    f.use(STEEL).box(x+s*.521,y+.199,-.407,.041,.193,.098,iron)
    d.use(STEEL).box(x+s*.546,y+.186,-.407,.02,.082,.061,brass)
  }
  if(top)panel(f,art.stencil,x,y+.352,-.173,.556,.356,0,0xe9d9bf,-PI/2,.12)
}

export function checkpointTrim(b){
  const f=b.fine(),d=b.detail()
  f.use(PLASTER).box(0,.079,0,4.08,.153,.818,0x887a64)
  f.box(0,.556,0,4.03,.133,.784,0xbba688)
  for(const s of both){
    panel(f,art.hazard,2.009*s,.838,0,.401,.428,s*PI/2)
    for(const q of both){
      panel(b,art.hazard,q*.997,.835,s*.215,1.981,.469,s<0?PI:0)
      const x=q*1.742
      f.use(STEEL).box(x,.366,s*.369,.273,.236,.037,steel)
      f.use(FLAT).box(x,.373,s*.391,.218,.161,.024,0xad4223)
      d.use(FLAT).box(x,.377,s*.407,.193,.057,.021,0xffcc87)
      f.use(FLAT).box(q*.78,.139,s*.414,.432,.163,.025,0x4a443b)
      d.use(STEEL).box(x,.859,s*.252,.037,.043,.028,brass)
    }
    const x=s*1.298
    for(const q of both)d.use(STEEL).box(x+.099*q,1.12,0,.039,.143,.056,steel)
    d.box(x,1.181,0,.229,.035,.056,iron)
  }
}

export function roadSign(b,width,stop){
  const f=b.fine(),d=b.detail()
  if(stop)panel(b,art.stop,0,2.41,.168,1.334,1.334,0,0xffffff,0,0,8)
  f.use(STEEL).tube(0,.145,0,.17,.348,0x6b6551,.78,8)
  for(const y of [.366,.57,.774])f.tube(0,y,0,.096,.108,0xe69536,1,8)
  f.tube(0,1.221,0,.094,.694,0x646459,1,8)
  for(const y of [.889,1.548])f.tube(0,y,0,.105,.048,0x9a8f73,1,8)
  for(const s of both){
    if(!stop){
      f.box(0,2.41+s*.383,.163,width-.131,.032,.016,0xc3bfa1)
      f.box(s*(width/2-.08),2.41,.163,.032,.767,.016,0xc3bfa1)
    }
    f.box(0,2.41+s*.281,-.072,width*.744,.074,.072,steel)
    d.use(STEEL).box(0,2.41+s*.277,-.113,.215,.119,.061,0x91876f)
    for(const q of both)d.box(.077*q,2.41+s*.277,-.15,.037,.048,.031,iron)
    d.tube(0,2.41+s*(stop?.459:.321),.176,.022,.021,0xf0dcad,1,6,PI/2)
  }
}

export function terminal(b,code){
  const f=b.fine(),d=b.detail()
  f.use(STEEL).box(0,.138,0,2.034,.139,1.098,iron)
  for(const s of both){
    panel(f,art.stencil,s*1.002,.48,.016,.518,.349,s*PI/2)
    f.use(STEEL).box(0,.619,.554*s,.642,.159,.059,iron)
    f.box(0,.642,.589*s,.49,.064,.051,brass)
    for(const q of both){
      f.box(.702*q,.715,.56*s,.194,.228,.061,steel)
      d.use(STEEL).box(.702*q,.711,.598*s,.088,.165,.042,brass)
    }
    f.box(.18+.341*s,1.121,-.146,.167,.064,.107,iron)
    f.box(.18+.476*s,1.345,-.201,.069,.625,.119,iron,-.17)
    f.box(.18+.45*s,1.009,.42,.083,.17,.08,iron)
  }
  // Reinforced corners, recessed latches and a folding handle. The seal
  // and grip stay readable on approach. Keep the small catches and ports
  // in the close batch alongside the keyboard.
  const rubber=0x232926,satin=0xc1c2aa
  f.use(STEEL).box(.18,1.043,.425,.909,.019,.018,rubber)
  f.box(.18,1.001,.51,.351,.043,.041,rubber)
  f.box(.18,1.614,-.202,.878,.023,.032,steel,-.17)
  for(const s of both){
    const catchX=.18+.35*s,gripX=.18+.174*s
    f.box(.18+.489*s,1.043,.083,.014,.019,.621,rubber)
    f.box(catchX,1.022,.459,.071,.089,.024,satin)
    f.box(gripX,1.002,.463,.047,.071,.105,steel)
    d.use(STEEL).box(catchX,1.034,.475,.052,.025,.009,rubber,0,0,0,4)
    d.box(catchX,.986,.473,.053,.017,.02,brass)
    d.box(gripX,1.003,.519,.026,.026,.012,satin,0,0,PI/4,4)
    d.box(.18+.464*s,1.349,-.138,.028,.028,.017,satin,-.17,0,PI/4,4)
    panel(d,art.grille,.18+.493*s,.993,.082,.253,.061,s*PI/2)
    panel(d,art.grille,.18+.457*s,1.085,.079,.041,.281,0,0xffffff,-PI/2)
  }
  for(let i=0;i<3;i++)d.use(FLAT).box(.553,1.109,.21+i*.034,.041,.009,.018,
    i===2?0xe2b753:0x71b891,0,0,0,2)
  // The small adjacent display and the paperwork leave the objective
  // letter and status bars legible from the approach to each site.
  panel(f,art.chart,.311,1.332,-.09,.369,.301,0,0xffffff,-.17)
  panel(f,art.chart,-.49,1.019,.131,.244,.397,0,0xece9cd,-PI/2,.11)
  for(let i=0;i<12;i++){
    d.use(FLAT).box(-.128+.055*i,1.121,.071,.006,.009,.226,iron,0,0,0,2)
  }
  d.use(STEEL).box(.183,1.109,.299,.241,.012,.104,0x777462)
  f.use(STEEL).box(.18,1.348,-.274,.704,.41,.051,0x5f4829,-.17)
  panel(f,art.stencil,.18,1.348,-.306,.503,.303,PI,0xffffff,-.17)
  if(code==='C')panel(f,art.grille,-.79,1.207,.103,.192,.293)
  else panel(f,art.stencil,-.782,1.129,-.267,.231,.18,0,0xffffff,-PI/2,-.13)
}
