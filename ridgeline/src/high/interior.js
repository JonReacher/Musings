import {PI,TAU} from '../world.js'
import {PLANK,STEEL,FLAT,LAMP} from '../scenery.js'
import {art,panel} from './paint.js'

const sides=[-1,1],brass=0xab936f,iron=0x333439,cream=0xebdcc1,teal=0x366170
const top=(f,id,x,y,z,w,h,c=0xffffff,r=0)=>panel(f,id,x,y,z,w,h,0,c,-PI/2,r)
const inlay=(f,x,y,z,w)=>panel(f,art.tile,x,y,z,w,w,0,0xffffff,0,PI/4)

export function runner(b,z,d,turquoise){
  const f=b.fine(),n=Math.max(1,Math.round(d/2.63))
  const color=turquoise?0xa4dae4:0xefe4ce
  for(let i=0;i<n;i++)top(f,art.rug,0,.05,z+d*((i+.5)/n-.5),1.296,d/n-.112,color)
}

export function room(b,o){
  const f=b.fine(),d=b.detail(),{w,d:length,h}=o.plan
  if(o.k==='tent'){
    // Plywood duckboards down the middle of the tent.
    for(let j=0;j<10;j++)f.use(PLANK).box(0,.012,(j-4.5)*.374,1.29,.032,.362,
      j%3?0x7c715d:0x6f634e,0,0,0,2)
    return
  }
  if(o.k==='bodega'){
    for(const s of sides)for(let j=-1;j<=1;j++){
      top(f,art.hazard,2.003*s,.007,1.93*j,.102,1.79,0xb1aca0)
    }
    return
  }
  if(o.k==='iglesia')panel(f,art.rose,0,2.99,-6.244,1.714,1.714,0,0xe1c9ad,0,0,20)
  // A glazed border along the aisle and small capitals on the beams.
  const beams=o.k==='iglesia'?8:4
  for(const s of sides){
    const count=Math.floor(length-.5)
    for(let i=0;i<count;i++)top(f,art.tile,s*(w/2-.54),.022,
      (length-1)*((i+.5)/count-.5),.296,.296,0xffffff,PI/4)
    for(let j=0;j<beams;j++){
      const z=length*((j+.5)/beams-.5)
      f.use(PLANK).box(s*(w/2-.432),h-.391,z,.261,.124,.296,0x7d5742)
      d.use(PLANK).box(s*(w/2-.364),h-.517,z,.186,.14,.218,0x987159)
    }
  }
}

// These pieces use the room plan's furniture transform. The same drawers,
// seat, keyboard, etc. remain the source of cover at either quality.
export function furnishings(b,{kind,w,d,h,variant:v=0}){
  const f=b.detail()
  switch(kind){
    case 'bed':
      top(f,art.canvas,0,.6,.06,1.55,.541,v%2?0xa8c1bb:0xbcaa8f)
      top(f,art.rug,0,.647,.641,1.507,.435)
      for(const s of sides)f.use(STEEL).oval(.74*s,1.025,-.987,.072,.087,.072,brass)
      break
    case 'nightstand':
      panel(f,art.clock,v%2?-.134:.134,.613,.199,.094,.094,0,0xffffff,0,0,10)
      break
    case 'wardrobe':
      for(const s of sides){
        panel(f,art.shutter,s*.309,1.493,.312,.409,.812,0,v%2?0x9c7b5c:0x886954)
        inlay(f,s*.309,.768,.307,.184)
      }
      break
    case 'kitchen':
      for(let j=-4;j<=4;j++)panel(f,art.tile,j*.296,1.072,-.292,.226,.207)
      for(let i=0;i<3;i++)inlay(f,-.997+.618*i,.474,.341,.153)
      break
    case 'fridge':
      panel(f,art.tile,.187,1.514,.324,.131,.131,0,0xffffff,0,.193)
      panel(f,art.grille,0,.126,.331,.688,.081)
      break
    case 'dining':
      top(f,art.rug,v%2?-.612:.583,.836,0,.317,.881)
      for(const s of sides)top(f,art.tile,s*.091,.864,s*.226,.139,.139)
      break
    case 'sofa':{
      const x=v%2?-.219:.251
      top(f,art.rug,x,.569,.181,.36,.499)
      panel(f,art.rug,x,.371,.446,.361,.372)
      for(const s of sides)panel(f,art.rug,s*.576,.725,.168,.235,.229,0,
        s>0?0xffffff:0xc2b298,-.257,-s*.153,s*.209)
      break
    }
    case 'console':
      for(const s of sides)panel(f,art.grille,s*.581,.35,.258,.127,.209)
      // Reflected window in the dark television.
      panel(f,art.window,0,1.07,.013,1.197,.652,0,0x455264)
      break
    case 'counter':
      for(let j=-1;j<=1;j++)inlay(f,j*.826,.481,.385,.235)
      break
    case 'stock':
      for(let j=0;j<4;j++)for(let i=-1;i<=1;i++){
        f.use(FLAT).box(i*.719,.068+.508*j,.276,.204,.059,.012,cream,0,0,0,4)
        f.box(i*.719,.07+.508*j,.285,.131,.013,.009,iron,0,0,0,4)
      }
      break
    case 'basin':
      for(let j=-1;j<=1;j++)panel(f,art.tile,j*.18,1.015,-.208,.174,.184)
      break
    case 'wc':
      f.use(STEEL).tube(0,.949,-.251,.047,.018,0x919e95,1,8)
      break
    case 'plant':
      for(let i=0;i<6;i++){
        const a=TAU*i/6
        panel(f,art.tile,.211*Math.sin(a),.239,.211*Math.cos(a),.135,.135,a)
      }
      break
    case 'keyRack':
      panel(f,art.clock,0,2.8,.203,.576,.576,0,0xffffff,0,0,16)
      break
    case 'partition':
      for(let j=0;j<8;j++)panel(f,art.tile,(j-3.5)*w/8,.754,d/2+.007,w/8-.012,.198)
      break
    case 'cot':
      top(f,art.canvas,0,.601,.102,.817,.691,v%2?0x856953:0x839268)
      break
    case 'radio':
      panel(f,art.chart,-.41,1.206,-.194,.702,.391,0,0xffffff,-.16)
      for(let i=0;i<4;i++)f.use(FLAT).box(-.409,.989,-.117+i*.061,.613,.009,.042,iron)
      break
    case 'cabinet':
      for(const s of sides)for(let i=0;i<9;i++){
        panel(f,i%4===0?art.chart:art.grille,s*.323-.093,.31+i*.233,.55,.307,.097)
      }
      break
    case 'locker':
      for(const s of sides)panel(f,art.stencil,s*.282,1.424,.339,.226,.155)
      break
    case 'supply':case 'pallet':
      for(const s of sides)for(let i=0;i<2;i++){
        if(i&&v%3===1)continue
        panel(f,art.stencil,s*w*.24,.216+(h-.18)*(i+.5)/2,d*.501,.349,.239)
      }
      break
    case 'barrels':
      for(const s of sides){
        f.use(STEEL).rod(s*.58,.64,.494,s*.58,.64,.621,.049,brass,1,7)
        f.rod(s*.58,.67,.596,s*.58,.501,.596,.031,brass,1,6)
      }
      break
    case 'still':
      f.use(STEEL).tube(0,1.291,.736,.136,.102,iron,1,12,PI/2)
      panel(f,art.clock,0,1.291,.796,.213,.213,0,0xefe3cc,0,0,12)
      break
    case 'fruit':
      for(let j=-1;j<=1;j++)panel(f,art.tile,j*.735,.496,.563,.299,.299,0,0xffffff,0,PI/4)
      break
    case 'chart':
      for(let i=0;i<2;i++)panel(f,art.chart,.591,1.17+i*.52,.199,.461,.371,0,0xffffff,0,i*.318-.058)
      break
    case 'cold':
      for(const s of sides)panel(f,art.window,s*.524,1.04,.476,.956,1.43,0,0x7f9ab8)
      break
    case 'pew':
      for(const s of sides)f.use(STEEL).box(s*.944,.793,-.316,.081,.081,.029,brass,0,0,PI/4,4)
      break
    case 'font':
      f.use(FLAT).tube(0,1.086,0,.403,.057,teal,1.04,10)
      break
    case 'candles':
      panel(f,art.rug,0,.554,.316,.742,.75)
      break
    case 'altar':
      for(const s of sides){
        inlay(f,s*.759,.607,.439,.375)
        f.use(LAMP).oval(s*.994,1.468,0,.033,.079,.034,0xffcf76)
      }
      break
  }
}
