import {Shape,Path,ShapeGeometry,Float32BufferAttribute} from 'three'
import {PI,TAU} from '../world.js'
import {FLAT,STEEL,PLANK,PLASTER,ROCK,STONE,TILE,LAMP} from '../scenery.js'
import {tint} from '../mesh.js'
import {art,panel} from './paint.js'

const sides=[-1,1],cedar=0x69422f,iron=0x353635,brass=0xd29c51,cream=0xffe4ad

// Lamp hardware sits around the existing emitters. Keep the small
// fittings in the nearest scenery band, including all wire guards.
export function porchCage(b,y,z){
  const f=b.fine().use(STEEL),n=b.detail().use(STEEL)
  f.tube(0,y+.036,z,.201,.026,0x8b6940,.96,10)
  f.tube(0,y-.111,z,.091,.046,0x4a3d2b,.87,8)
  n.tube(0,y+.173,z,.062,.084,0x936532,.75,8)
  for(let i=0;i<6;i++){
    const a=i*TAU/6,x=Math.cos(a),s=Math.sin(a)
    n.rod(.117*x,y+.038,z+.117*s,.08*x,y-.106,z+.08*s,.009,iron,1,4,true)
  }
  n.rod(0,y+.045,z-.42,0,y+.186,z-.16,.016,0x60492e,1,5,true)
}

export function streetShade(b,x,y,z){
  const f=b.fine().use(STEEL),n=b.detail().use(STEEL)
  f.tube(x,y+.064,z,.343,.036,0x30433b,.98,12)
  f.tube(x,y+.089,z,.338,.025,0xb3a478,.97,12)
  f.tube(x,y+.243,z,.111,.092,0x363c39,.83,8)
  for(const dy of [-.473,-.188])n.tube(x+1.74,y+dy,z,.145,.045,0x947b50,1,8)
  for(const s of sides)n.rod(x,y-.055,z+s*.175,x,y+.054,z+s*.27,.014,iron,1,4,true)
}

export function solarFrame(b){
  const f=b.fine().use(STEEL),n=b.detail().use(STEEL),rim=0x948d75
  // Frame and cell separators lie on the tilted upper face.
  for(const s of sides){
    f.box(s*.406,3.25,-.07,.029,.07,.473,rim,-.32)
    f.box(0,3.25+s*.071,-.07+s*.215,.813,.07,.023,rim,-.32)
    n.box(s*.681,3.018,.49,.057,.161,.229,iron)
  }
  for(let i=-2;i<=2;i++)n.box(i*.131,3.276,-.079,.008,.006,.429,0x7c98a0,-.32)
  n.box(0,3.277,-.079,.786,.006,.009,0x8099a2,-.32)
}

export function floodGuard(b){
  const f=b.fine().use(STEEL),n=b.detail().use(STEEL)
  for(const s of sides){
    f.box(1.55+s*.315,3.204,0,.049,.287,.064,0x6b6752)
    f.box(1.55+s*.276,3.235,.094,.036,.317,.047,iron,.69)
    n.tube(1.55+s*.344,3.319,0,.048,.029,brass,1,6,0,0,PI/2)
    n.box(1.55,3.23+s*.113,.102+s*.093,.532,.018,.023,0x847352,.69)
  }
  f.box(1.55,3.077,0,.666,.046,.072,0x625d50)
  for(let j=-2;j<=2;j++)n.box(1.55+j*.095,3.231,.109,.012,.283,.011,iron,.69)
}

// Perforated paper. Let the sky and church show through the cutouts
// using a single reusable outline, with no blended, sorted layers.
let paper
export function cutPaper(b,swing,col){
  if(!paper){
    const shape=new Shape()
    shape.moveTo(-.363,0)
    shape.lineTo(-.363,-.47)
    for(const x of [-.242,0,.242]){
      shape.lineTo(x-.088,-.555)
      shape.lineTo(x,-.612)
      shape.lineTo(x+.088,-.555)
      shape.lineTo(x+.121,-.47)
    }
    shape.lineTo(.363,0)
    shape.closePath()
    for(const [x,y,w,h] of [[0,-.247,.124,.14],[-.229,-.247,.062,.077],[.229,-.247,.062,.077],
      [0,-.48,.051,.05],[-.242,-.48,.051,.05],[.242,-.48,.051,.05]]){
      const hole=new Path()
      hole.moveTo(x-w,y);hole.lineTo(x,y+h);hole.lineTo(x+w,y);hole.lineTo(x,y-h)
      hole.closePath()
      shape.holes.push(hole)
    }
    paper=new ShapeGeometry(shape)
    const p=paper.attributes.position,light=[]
    for(let i=0;i<p.count;i++){
      const fold=Math.cos(p.getX(i)*26)
      p.setZ(i,.048*p.getY(i)*Math.sin(p.getX(i)*26))
      light.push(1.099+.15*fold+p.getY(i)*.114)
    }
    paper.computeVertexNormals()
    paper.setAttribute('shade',new Float32BufferAttribute(light,1))
  }
  b.put(paper,0,0,0,1,1,1,col,swing)
  b.put(paper,0,0,0,1,1,1,tint(col,1.16),swing,PI)
}

export function campFlag(b){
  const f=b.fine()
  for(const s of sides){
    panel(f,art.canvas,.857,3.31,.033*s,1.713,1.066,s<0?PI:0,0xb03729)
    f.use(STEEL).tube(0,3.31+s*.458,0,.079,.098,brass,1,7)
  }
  f.use(STEEL).oval(0,3.981,0,.085,.148,.085,brass)
  f.tube(0,.09,0,.246,.33,0x554938,.74,8)
}

export function market(b,kind,stripe){
  const f=b.fine(),d=b.detail()
  for(let j=-4;j<=4;j++){
    const x=.43*j,col=j%2?cream:stripe
    for(const s of sides){
      const face=s<0?PI:0
      panel(f,art.canvas,x,2.741,.592*s-.46,.427,1.263,0,tint(col,1.21),s*.389-PI/2)
      panel(f,art.canvas,x,2.291,s*1.188-.46,.429,.309,face,tint(col,1.24))
      // Individual scallops hang from the hem and pick up the sun.
      f.use(FLAT).tube(x,2.157,s*1.147-.46,.185,.063,col,1,10,PI/2)
      d.use(FLAT).tube(x,2.088,s*1.149-.46,.078,.081,j%2?stripe:cream,1,8,PI/2)
    }
  }
  f.use(PLANK).box(0,.253,.555,3.486,.112,.096,cedar)
  f.box(0,.703,.555,3.486,.111,.096,cedar)
  for(const s of sides){
    for(const z of [-.49,.49]){
      f.use(STEEL).box(s*1.61,1.188,z,.133,.134,.144,iron)
      f.box(s*1.61,2.295,z,.129,.084,.141,brass)
    }
    f.use(PLANK).box(s*1.409,2.196,.521,.114,.732,.097,cedar,0,0,-s*.673)
    if(kind!==1)panel(f,art.tile,s*1.286,.48,.541,.304,.304,0,0xffffff,0,PI/4)
  }
  if(kind===1){
    panel(f,art.rug,-.86,.533,.652,.918,.811)
    for(let i=-1;i<=1;i++)panel(f,art.rug,i*.94,1.338,0,.818,.923,0,0xffffff,-PI/2)
  }else if(kind===2){
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.52,z=(i%2-.5)*.43,h=1.13+i%2*.063
      panel(f,art.tile,x,h+.002,z+.259,.144,.144,0,0xffffff,0,PI/4)
      d.use(PLASTER).tube(x,h+.164,z,.164,.025,brass,1,10)
    }
  }else{
    panel(f,art.rug,0,.482,.613,1.534,.584)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.771
      f.use(PLANK).box(x,1.061,.508,.744,.037,.061,cedar)
      for(const s of sides)d.use(PLANK).box(x+s*.314,.992,.524,.037,.159,.073,cedar)
      d.use(FLAT).oval(x+.048,1.457,.014,.079,.027,.039,0x476230,false,0,.323,.362)
      for(const s of sides)d.oval(x+.165*s,1.303,.307,.078,.027,.046,0x456027,false,0,.45,.12)
    }
  }
}

function ripple(b,x,z,r,y,col,n){
  const point=(i,k)=>[x+Math.sin(i*TAU/n)*k,y,z+Math.cos(i*TAU/n)*k]
  for(let j=0;j<n;j++){
    if(j%7===4)continue
    const a=point(j,r),v=point(j+1,r),w=point(j+1,r-.027),u=point(j,r-.027)
    b.tri(...a,...v,...w,col)
    b.tri(...a,...w,...u,col)
  }
}

export function fountainTrim(b){
  const f=b.fine(),d=b.detail(),blue=0x296879
  f.use(ROCK).tube(0,.296,0,1.991,.11,0xa16d44,1,16)
  f.use(PLASTER).tube(0,.474,0,1.932,.257,blue,1,16)
  f.tube(0,.916,0,.659,.123,blue,.933,16)
  f.tube(0,1.227,0,.637,.204,0xd2985a,1.272,16)
  f.tube(0,1.491,0,.735,.044,0x328d97,1,16)
  f.tube(0,1.834,0,.293,.171,blue,1.521,16)
  f.use(STEEL).tube(0,2.036,0,.187,.127,brass,.87,12)
  // Static pool caustics and rings, with a bright core at the splash.
  // These use the same opaque, depth-tested material as the stone rim.
  f.use(FLAT).tube(0,.756,0,1.771,.012,0x338389,1,16)
  ripple(f,0,0,.728,.768,0x68beb5,24)
  ripple(f,0,0,1.614,.768,0x57a5a1,32)
  for(let i=0;i<16;i++){
    const a=TAU*(i+.5)/16,x=Math.sin(a),z=Math.cos(a)
    panel(f,art.tile,1.905*x,.472,1.905*z,.273,.247,a)
    const u=i*TAU/16
    // Mortared rim, high enough to recess the pool below its coping.
    f.use(ROCK).box(1.798*x,.753,1.798*z,.723,.145,.265,i%2?cream:0xe4be91,0,a)
    f.box(1.846*Math.sin(u),.742,1.846*Math.cos(u),.083,.175,.318,0xf8d29a,0,u)
    if(i%2)continue
    const point=t=>[x*(.795+.43*t),1.456+.476*t-1.171*t*t,z*(.795+.43*t)]
    f.use(STEEL).rod(x*.712,1.437,z*.712,...point(0),.069,brass,.868,6)
    for(let j=0;j<5;j++)f.use(FLAT).rod(...point(j*.2),...point((j+1)*.2),.028,
      j%2?0xb0dfd7:0x90c6cc,.817,4,true)
    const [p,,q]=point(1)
    f.oval(p,.783,q,.101,.047,.103,0xe0f3db)
    d.use(FLAT)
    ripple(d,p,q,.183,.771,0x95d9c7,11)
    ripple(d,p,q,.263,.77,0x61b5b5,13)
    for(let j=-1;j<=1;j++)d.oval(p+j*.075,.829+.038*Math.cos(a+j),q+j*.077,.024,.033,.019,0xc6eddf)
  }
}

export function relay(b){
  const f=b.fine(),d=b.detail()
  for(const s of sides){
    f.use(STEEL).box(0,.722,1.807*s,2.772,.14,.043,iron)
    panel(f,art.hazard,0,.722,1.838*s,2.705,.131,s<0?PI:0)
    for(const q of sides){
      f.use(STEEL).box(1.375*q,1.097,1.375*s,.366,.353,.359,0x777366)
      d.use(STEEL).box(1.375*q,1.276,1.375*s,.395,.058,.398,iron)
    }
    f.rod(.215*s,1,0,.215*s,18.538,0,.039,0x776d5b,1,5,true)
  }
  for(let i=0;i<45;i++)d.use(STEEL).box(0,1.15+i*.38,0,.506,.043,.061,0xa09d8d)
  for(let i=0;i<3;i++){
    const y=5.974+i*5.06,w=2.28-.56*i
    f.use(STEEL).box(0,y,0,w,.098,w,iron)
    for(const s of sides)f.box(0,y+.112,w*s*.484,w,.151,.071,brass)
  }
  for(const [y,s] of [[7,-1],[12.5,1],[16,1]]){
    const x=1.83*s
    f.use(STEEL).tube(x,y,.469,.72,.072,0xd5d0bf,.901,16,PI/2)
    f.tube(x,y,.927,.123,.338,0x765e44,.735,8,PI/2)
    for(let j=0;j<4;j++){
      const a=j*PI/2
      f.rod(x+Math.sin(a)*.72,y+Math.cos(a)*.72,.441,x,y,.881,.022,0x645b51,1,4,true)
    }
  }
  f.tube(0,20.73,0,.251,.096,iron,1,10)
  f.use(LAMP).tube(0,20.981,0,.192,.369,0xff6039,.801,10)
}

export function chimney(b){
  const f=b.fine(),d=b.detail()
  f.use(STONE).box(0,2.79,0,2.978,.312,2.978,0x854c35)
  f.use(ROCK).box(0,.19,0,2.852,.47,2.852,0x775640)
  f.use(STEEL).box(0,1.276,1.397,1.548,1.648,.166,0x3f302c)
  panel(f,art.grille,0,1.284,1.493,1.273,1.355,0,0xd98c5e)
  for(const s of sides){
    f.use(STONE).box(.86*s,1.27,1.423,.198,1.739,.239,0xe1a565)
    d.use(STEEL).box(.639*s,1.244,1.53,.078,.159,.111,brass)
    f.rod(.201*s,3.014,-1.311,.201*s,13.065,-.721,.041,iron,1,5)
  }
  for(let j=0;j<7;j++){
    const a=(j-3)*.336
    f.use(STONE).box(Math.sin(a)*.987,1.646+Math.cos(a)*.779,1.431,.338,.258,.231,
      j%2?0xf2b477:0xdf8e5c,0,0,-a)
  }
  for(let j=0;j<26;j++)d.use(STEEL).box(0,3.18+.377*j,-1.302+.022*j,.471,.046,.059,0x5a4741)
  for(const h of [3.35,5.46,7.948,10.203,12.289]){
    const r=1.463-.0628*h
    f.use(STEEL).tube(0,h,0,r,.132,iron,1,14)
    for(const s of sides)d.box(0,h,r*s,.15,.193,.099,0x916949)
  }
  f.use(TILE).tube(0,12.729,0,.817,.149,0x7a3525,1,14)
  f.use(FLAT).tube(0,13.044,0,.58,.022,0x2a2120,1,14)
}
