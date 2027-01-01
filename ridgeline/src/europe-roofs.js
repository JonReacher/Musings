// Roofs, broken trusses and the landmarks that remain visible above a
// street. No second, sealed shell is placed over an accessible room.
import {Matrix4} from 'three'
import {PLASTER,STONE,TILE,SLATE,PLANK,STEEL,GLASS,LIT_GLASS,FLAT} from './scenery.js'
import {tint} from './mesh.js'
import {paint} from './village.js'
import {art,panel} from './high/paint.js'

const pi=Math.PI,both=[-1,1],cream=0xe1d2b4,iron=0x353738,beam=0x584237,copper=0x427068
function gable(b,z,w,y,peak,wall,damage,high){
  const side=Math.sign(z),p=peak-y
  // The damaged end loses one rake. Its exposed underside remains visible
  // through the missing quarter of the roof.
  const e=side*w/2
  for(const s of both){
    if(damage&&side*s>0)continue
    b.use(PLASTER).tri(0,y,z,s*e,y,z,0,peak,z,wall)
    b.tri(0,y,z,0,peak,z,s*e,y,z,wall)
    if(high){
      b.use(PLANK).box(s*e*.5,y+p*.5,z+side*.065,Math.hypot(e,p),.166,.19,beam,0,0,-Math.atan(p/(s*e)))
    }
  }
  if(damage){
    // The cantilevered ridge still bears on one half truss.
    b.use(PLANK).box(-w*.246,y-.108,z-side*.087,w*.525,.216,.196,beam)
    b.box(0,(y+peak)/2,z,.157,p+.187,.236,beam)
    b.box(-w*.09,y+p*.23,z-side*.141,Math.hypot(w*.18,p*.46),.191,.188,beam,0,0,Math.atan(p*.46/(w*.18)))
  }
}
function pitched(b,plan,colors,high){
  const {damage,home,family}=plan,{wall,roof,snow}=colors
  const origin=b.location.clone(),w=home?plan.d:plan.w,d=home?plan.w:plan.d,y=plan.h-.04
  const peak=family==='church'?9.06:family==='warehouse'?7.58:family==='terrace'?8.69:8.31
  const e=w/2+.29,z=d/2+.26,slope=Math.atan((peak-y)/(w/2)),angle=Math.tan(slope)
  if(home)b.location.multiply(new Matrix4().makeRotationY(-pi/2))
  const layer=home&&plan.variant%2?TILE:SLATE
  for(const s of both){
    const end=home?-s:s
    gable(b,end*d/2,w,y,peak,wall,damage&&s===1,high)
    // A shell hit removes the roof above the front-right room. A broken
    // purlin and short battens outline the cut without filling the gap.
    const breach=damage&&s===1
    const length=breach?z+.13:2*z,offset=breach?(home?1:-1)*(z-length*.5):0
    const dy=peak-e*angle*.5
    b.use(layer).box(s*e*.5,dy,offset,e/Math.cos(slope),.165,length,roof,0,0,-s*slope)
    if(snow)b.use(PLASTER).box(s*e*.5,dy+.107,offset,e/Math.cos(slope),.082,length+.018,0xeaf4f4,0,0,-s*slope)
    b.use(PLANK).box(s*e,y-.223,offset,.134,.21,length,beam)
    if(high){
      b.use(STEEL).box(s*(e+.087),y-.307,offset,.113,.121,length,iron)
      for(let i=1;i<5;i++){
        const x=e*i*.2
        b.use(layer).box(s*x,peak-x*angle+.058,offset,.099,.091,length,tint(roof,.83),0,0,-s*slope)
      }
    }
    if(breach){
      for(let i=0;i<6;i++){
        const x=e*(i+.43)/6,length=.43+Math.abs(Math.sin(i*3.9))*.69
        b.use(PLANK).box(x,peak-x*angle-.098,(home?-1:1)*length*.41,.147,.181,length,beam,.08*i-.24)
      }
      const run=e*.612,fall=slope+.14
      b.box(run/2,peak-Math.tan(fall)*run/2,home?-1:1,run/Math.cos(fall)+.12,.181,.177,beam,0,0,-fall)
    }
  }
  b.use(layer).box(0,peak+.056,0,.292,.193,d+.63,snow?0xe4eeee:tint(roof,1.23))
  b.location.copy(origin)
}
function dormers(b,plan,{trim,roof,snow},high){
  const {family,damage,w,d}=plan,y=family==='terrace'?9.2:8.6
  const x=-w*.36
  b.use(STONE,.47).box(x,y-1.39,-.92,.76,2.37,.67,0x875a4b)
  b.box(x,y-.29,-.92,.91,.19,.82,0x644840)
  for(const s of both)b.use(PLASTER).tube(x+s*.17,y-.138,-.92,.125,.276,0x624740,1.16,7)
  // A double casement above the shop, paired attic windows on the
  // houses, or a single survivor against a broken roof.
  const single=!damage&&(family==='shop'||plan.variant%3===0)
  for(const s of single?[0]:both){
    if(damage&&s>0)continue
    const x=w*s*.253,z=d*.33,y=plan.h+.91,extra=single?1.18:0
    b.use(PLANK).box(x,y,z,1.39+extra,1.59,1.39,tint(trim,.79))
    for(const u of single?[-.56,.56]:[0]){
      b.use(GLASS).box(x+u,y+.142,z+.704,.93,.84,.077,0x39515e)
      if(b.high)panel(b.fine(),art.window,x+u,y+.142,z+.748,.918,.832)
      b.use(PLANK).box(x+u,y+.142,z+.758,.056,.846,.056,cream)
      b.box(x+u,y+.116,z+.761,.91,.057,.056,cream)
    }
    b.use(SLATE).box(x,y+.823,z,1.64+extra,.135,1.73,snow?0xe5f1f3:roof,.16)
    if(high)for(const q of both)b.use(PLANK).box(x+q*(.603+extra/2),y+.19,z+.731,.081,1.046,.11,cream)
  }
}
function sawtooth(b,plan,{wall,snow,roof},high){
  const {w,d,h,damage}=plan
  const run=w/3,angle=Math.atan(1.3/run)
  for(let i=0;i<3;i++){
    const x=run*(i-1),hit=damage&&i===2,z=hit?-d*.25:0,len=(hit?d*.5:d)+.25
    b.use(SLATE).box(x,h+.651,z,run/Math.cos(angle)+.12,.174,len,snow?0xdceaea:roof,0,0,angle)
    b.use(GLASS).box(x+run*.5-.087,h+.667,z,.153,1.29,len-.09,0x49636c)
    for(const y of [.03,1.29])b.use(STEEL).box(x+run*.5-.077,h+y,z,.221,.139,len,iron)
    if(high)for(let j=0;j<=6;j++)b.box(x+run*.5-.08,h+.655,z+len*(j/6-.5),.216,1.28,.074,iron)
    for(const s of both){
      const end=z+s*(len-.25)/2
      b.use(STONE,.57)
      b.tri(x-run/2,h,end,x+run/2,h,end,x+run/2,h+1.3,end,tint(wall,.91))
      b.tri(x-run/2,h,end,x+run/2,h+1.3,end,x+run/2,h,end,tint(wall,.91))
    }
  }
}
function chimney(b,plan,high){
  const {damage}=plan,y=[13,10,6.8][damage],{x,z}=plan.parts.find(p=>p.kind==='stack')
  b.use(STONE,.56).tube(x,(y+2.46)/2,z,.94,y-2.46,0x8e594a,.658,12)
  for(const h of [2.64,4.01,y-1.28,y-.31,y-.095]){
    const r=.98-.313*(h-2.5)/(y-2.5)
    b.tube(x,h,z,r+.07,.162,0x68433a,1,12)
  }
  b.use(FLAT).tube(x,y+.006,z,.496,.018,0x292328,1,12)
  if(high){
    for(let h=3;h<y-.15;h+=.38){
      const r=.951-.319*(h-2.5)/(y-2.5)
      b.use(STONE).tube(x,h,z,r,.043,0xa27664,1,12)
    }
  }
}
function industrialFront(b,plan,{trim},high){
  const {family,w,d,h,damage}=plan,z=d/2
  if(family==='factory'){
    const x=damage?-2.8:0
    b.use(PLANK).box(x,h-.423,z+.129,4.63,.76,.18,trim)
    paint(b.fine(),'FONDERIE',x,h-.412,z+.23,.434,cream)
  }else{
    b.use(PLANK).box(0,h+.115,z+.213,2.38,1.488,.574,0x5b4036)
    b.use(FLAT).box(0,h+.19,z+.533,1.81,1.136,.064,cream)
    paint(b.fine(),'0'+(1+plan.variant),0,h+.19,z+.59,.764,iron)
    b.use(STEEL).box(0,h+.924,z+.6,.228,.224,1.66,iron)
    if(high){
      b.tube(0,h+.761,z+1.35,.211,.18,iron,1,9,0,0,pi/2)
      b.box(0,4.91,z+1.35,.039,1.63,.039,iron)
    }
  }
  for(const s of both){
    if(damage&&s>0)continue
    const x=s*(w/2-.388)
    b.use(STONE,.53).box(x,h/2,z+.079,.577,h,.277,0x805846)
    for(const y of [.53,h-.31])b.box(x,y,z+.119,.693,.26,.322,0xbca991)
  }
}
function dial(b,y,z,lit,high,broken){
  b.use(STONE).tube(0,y,z,1.134,.174,cream,1,20,pi/2)
  b.use(STEEL).tube(0,y,z+.083,1.04,.13,iron,1,20,pi/2)
  b.use(lit&&b.night?LIT_GLASS:FLAT).tube(0,y,z+.158,.939,.067,0xf1e3c3,1,20,pi/2)
  if(lit)b.night?.add(b,'window',0,y,z+.228,0,1)
  const f=b.fine().use(FLAT)
  // The face replaces the hands, so it must stay with the tower when
  // narrow fittings drop out. Only the pane with a working lamp transmits.
  if(b.high)panel(b,art.clock,0,y,z+.201,1.956,1.956,0,0xffffff,0,0,24,null,lit&&!!b.night)
  else{
    for(let i=0;i<12;i++){
      const a=i*pi/6,r=i%3?.829:.786
      f.box(-r*Math.sin(a),y+r*Math.cos(a),z+.207,.072,i%3?.109:.246,.041,iron,0,0,a,4)
    }
    for(const [a,len] of [[-.98,.665],[1.151,.488]])
      f.box(-.5*len*Math.sin(a),y+.5*len*Math.cos(a),z+.223,.086,len,.04,iron,0,0,a,4)
  }
  if(high&&broken){
    f.box(.432,y-.35,z+.215,.042,.96,.034,iron,0,0,.68,4)
    f.box(.185,y-.19,z+.215,.04,.56,.029,iron,0,0,-1.26,4)
  }
}
function church(b,plan,{snow,wall},high){
  const {w,d,damage}=plan,ruin=damage===2,origin=b.location.clone()
  // The western tower survives the east-wall collapse. The clock stays
  // legible from the side streets and the approach to the main portal.
  const x=-3.16,z=d/2-1.282,h=ruin?8.87:11.67,base=ruin?4.19:5.9
  b.use(STONE).solid(x,(base+h)/2,z,3.32,h-base,3.28,wall)
  for(const y of [base+.31,h-.187])b.box(x,y,z,3.62,.27,3.59,cream)
  for(const s of both){
    b.box(x+s*1.475,base*.5,d/2+.146,.314,base+.05,.387,tint(wall,1.09))
    b.box(x+s*1.475,.277,d/2+.194,.404,.682,.452,cream)
  }
  for(const s of both)for(const v of both){
    b.use(STONE).box(x+s*1.57,(h+base)/2,z+v*1.56,.305,h-base,.318,cream)
    const cap=damage?[.37,1.16,.73,1.76][(s+1)+(v+1)/2]*(ruin?.15:1):1.84
    b.box(x+s*1.295,h+cap/2,z+v*1.3,.593,cap,.612,0xc4b7a2)
  }
  for(let i=0;i<4;i++){
    if(!high&&i>1)break
    b.location.copy(origin).multiply(new Matrix4().makeRotationY(-i*pi/2).setPosition(x,0,z))
    dial(b,h-1.538,1.66,i===0&&!ruin,high,damage)
  }
  b.location.copy(origin)
  if(!damage){
    b.use(PLANK).box(x,h+1.592,z,2.681,.27,.387,beam)
    b.use(STEEL).tube(x,h+.94,z,.62,1.098,0x9a7e59,.478,12)
    b.tube(x,h+.344,z,.671,.182,0xb79e6d,.829,12)
    if(high)b.oval(x,h+.197,z,.126,.223,.126,iron)
    b.use(STONE).box(x,h+1.821,z,3.56,.239,3.56,cream)
    b.use(SLATE).tube(x,15.123,z,2.69,3.086,snow?0xcddada:copper,.084,4,0,pi/4)
    b.use(STEEL).tube(x,16.69,z,.179,.31,0xa78e63,.41,8)
    b.box(x,17.02,z,.097,.96,.114,iron)
    b.box(x,17.163,z,.644,.091,.114,iron)
  }
  if(!ruin){
    const z=d/2+.063,y=5.11
    b.use(STONE).tube(0,y,z,.947,.184,cream,1,16,pi/2)
    b.use(b.night?LIT_GLASS:GLASS).tube(0,y,z+.095,.751,.114,b.night?0x6391b2:0x2d4f61,1,16,pi/2)
    for(let i=0;i<6;i++)b.use(PLASTER).box(0,y,z+.178,.064,1.524,.056,cream,0,0,i*pi/6)
    b.use(FLAT).tube(0,y,z+.219,.235,.066,0xa18160,1,8,pi/2)
    const top=plan.faces[0].top,rise=4.102-top
    for(const s of both){
      b.use(STONE).box(s*.845,top+rise/2,z+.181,Math.hypot(1.69,rise),.144,.281,cream,0,0,-s*Math.atan(rise/1.69))
      if(high)b.use(STEEL).box(s*1.613,top-.196,z+.128,.172,.332,.274,iron)
    }
  }
  for(const s of both){
    if(damage&&s>0)continue
    for(const dz of [-6.96,-4.36,-1.58,1.58,4.36,6.96]){
      if(ruin&&dz>0)continue
      b.use(STONE).box(s*w/2,2.39,dz,.41,4.82,.52,tint(wall,1.16))
      b.box(s*(w/2+.07),.43,dz,.554,.86,.706,cream)
      b.box(s*(w/2+.07),4.79,dz,.562,.223,.61,cream,0,0,-s*.53)
    }
  }
}
function remains(b,{w,d,h,family}){
  // Broken roof seats and an unsupported pair of splintered purlins.
  const y=family==='church'?h-.058:h-.182
  b.use(PLANK)
  for(let i=0;i<5;i++){
    const len=w*(.125+Math.abs(Math.cos(i*7))*.274),a=.133*i
    b.box((len-w)/2,y-Math.tan(a)*len/2,-d*(.452-i*.071),len/Math.cos(a),.176,.195,beam,0,.053,-a)
  }
}
function collapse(b,plan,high){
  const {w,d,h,hall,damage,faces}=plan
  const edge=faces[0].gap/2+.267
  if(damage===1){
    // A diagonal member from the surviving header comes down into the
    // masonry pile, clear of the opening even on a half-scale house.
    const material=hall?STEEL:PLANK,col=hall?iron:beam
    b.use(material).rod(edge,h-.59,d*.467,w*.335,.95,d*.299,.165,col,.862,4)
    if(high){
      b.rod(edge+.263,h-.39,d*.493,w*.336,1.18,d*.324,.087,col,.73,4)
      b.use(STEEL).rod(edge+.19,h-.491,d*.483,edge+.17,h-1.884,d*.417,.027,iron,1,5)
    }
  }else{
    // The last three courses of tiles still cling to a fallen batten.
    for(let i=0;i<3;i++){
      const x=w*.303+i*.13
      b.use(hall?STEEL:TILE).box(x,.783+i*.137,d*.316,.81,.084,.407,hall?iron:0x6d4c42,.22,.514,.913)
    }
  }
}
export function roofline(b,plan,colors,high){
  const {family,damage,home,hall}=plan
  if(damage===2)remains(b,plan)
  else if(family==='factory')sawtooth(b,plan,colors,high)
  else pitched(b,plan,colors,high)
  if(home&&damage!==2)dormers(b,plan,colors,high)
  if(family==='church')church(b,plan,colors,high)
  if(family==='factory')chimney(b,plan,high)
  if(hall&&damage!==2)industrialFront(b,plan,colors,high)
  if(damage)collapse(b,plan,high)
}
