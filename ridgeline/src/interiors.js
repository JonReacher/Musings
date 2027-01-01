// Local interior pieces. The world uses these same transforms for cover,
// and both the renderer and the projectile tracer consume this geometry.
import {Matrix4} from 'three'
import {PI} from './world.js'
import {PLASTER,STONE,PLANK,STEEL,GLASS,LAMP,ROCK,FLAT} from './scenery.js'
import {tint} from './mesh.js'
import {furnish} from './furnish.js'
import {furnishings,room,runner} from './high/interior.js'
import {europeanFinishes,europeanPiece} from './europe-interiors.js'
import {europeanRoom,europeanFitting} from './high/europe.js'

const sides=[-1,1],timber=0x694637,oak=0x926a4c,brass=0xc1a877,plaster=0xefe3ca,iron=0x352e2a
const paper=0xebdcbf,steel=0x575b54,tan=0xad9e85,black=0x221f21,light=0xffdb80
const coral=0xa3554a,turquoise=0x306e78,indigo=0x375374

function rug(b,z,d,col){
  b.use(FLAT).box(0,.008,z,1.76,.022,d,col)
  const f=b.fine()
  for(const s of sides){
    f.box(s*.76,.021,z,.042,.012,d-.13,paper)
    f.box(s*.68,.021,z,.064,.012,d-.24,0xcaa97e)
    for(const v of [-1,1])f.box(0,.024,z+s*(d*.5-.18)+v*.047,1.49,.015,.046,paper)
  }
  const n=Math.floor(d/1.6)
  for(let i=0;i<n;i++)for(const [size,y,color] of [[.78,.025,plaster],[.6,.029,indigo],[.39,.034,0xb5885f],[.19,.04,col]])
    f.box(0,y,z+d*((i+.5)/n-.5),size,.01,size,color,0,PI/4)
  if(b.high)runner(b,z,d,col===turquoise)
}

function lantern(b,x,top,z,drop){
  const y=top-drop
  b.use(STEEL).box(x,y+drop/2,z,.035,drop,.035,iron)
  b.tube(x,y+.18,z,.237,.12,0x7d674f,.37,8)
  b.night?.add(b,'pendant',x,y,z)
  b.use(LAMP).tube(x,y,z,.128,.343,light,.87,8)
  b.use(STEEL).tube(x,y-.16,z,.156,.05,iron,.9,8)
}
function finishes(b,o){
  const {w,d,h,variant:v}=o.plan,tent=o.k==='tent',church=o.k==='iglesia',bodega=o.k==='bodega'
  const floor=tent?0x887d61:church?0xd9c2a5:bodega?0xb6a492:[0x986a56,0xba997f,0xab836d,0xd3bea5][v%4]
  b.use(tent?PLASTER:bodega?ROCK:STONE,tent?.64:1.32).box(0,-.067,0,w-.26,.134,d-.26,floor)
  if(tent){
    lantern(b,0,2.87,-1.22,.55)
    return
  }
  // Grout, a tile border and matching ceiling timbers follow the wall grid.
  if(!bodega){
    const f=b.use(FLAT).fine()
    for(let i=1;i<w*1.5;i++)f.box(-w/2+i/1.5,.006,0,.013,.01,d-.54,tint(floor,.63))
    for(let i=1;i<d*1.5;i++)f.box(0,.006,-d/2+i/1.5,w-.54,.01,.013,tint(floor,.62))
    for(const s of sides){
      f.box(s*(w/2-.54),.012,0,.17,.01,d-.88,turquoise)
      f.box(0,.012,s*(d/2-.54),w-1.07,.01,.17,turquoise)
    }
  }
  b.use(PLANK,1.11).box(0,h-.084,0,w-.4,.139,d-.4,bodega?0x7c6a55:0xb09981)
  const beams=church?8:4
  for(let i=0;i<beams;i++)b.box(0,h-.246,d*((i+.5)/beams-.5),w-.53,.217,.186,timber)
  if(church){
    rug(b,.74,9.68,0x8c403d)
    for(const s of sides)for(const z of [-3.55,0,3.55])lantern(b,2.7*s,h,z,1.71)
    // Carved retablo above the sanctuary, gold mouldings and a sunburst.
    const z=-6.57
    b.use(PLANK).box(0,2.32,z,4.35,4.66,.22,timber)
    b.box(0,2.78,z+.13,3.56,3.19,.11,indigo)
    for(const x of [-2,-1.67,1.67,2]){
      b.use(PLASTER).tube(x,2.42,z+.24,.137,4.18,0xc2a880,.87,8)
      for(const y of [.27,1.17,4.38])b.use(STEEL).box(x,y,z+.24,.287,.161,.318,brass)
    }
    for(const y of [.26,1.2,4.43,4.63])b.use(PLANK).box(0,y,z+.22,4.65,.119,.283,brass)
    for(let i=0;i<14;i++)b.use(STEEL).box(0,2.99,z+.22,.056,2.63,.046,brass,0,0,i*PI/14)
    b.use(PLASTER).tube(0,2.99,z+.255,.923,.103,coral,1,16,PI/2)
    b.use(PLANK).box(0,2.76,z+.37,.259,2.48,.149,plaster)
    b.box(0,3.18,z+.37,1.61,.231,.149,plaster)
    return
  }
  if(bodega){
    for(const x of [-3.42,0,3.42]){
      b.use(STEEL).box(x,h-.49,0,.464,.134,1.68,steel)
      b.night?.add(b,'strip',x,h-.564,0)
      for(const s of sides)b.use(LAMP).box(x+s*.114,h-.564,0,.13,.05,1.54,0xf9e9b6)
    }
    return
  }
  if(o.k==='posada'){
    for(const x of [-2.45,2.45])for(const z of [-1.58,1.58])lantern(b,x,h,z,1.3)
    rug(b,0,5.96,v%2?coral:turquoise)
    // Exposed wooden trusses give these tall halls their own silhouette.
    for(const s of sides)for(const z of [-2.5,2.5])
      b.use(PLANK).box(s*3.58,h-.93,z,.18,2.13,.17,timber,0,0,s*.86)
  }else{
    rug(b,-.19,3.86,[turquoise,coral,indigo,0xa66c52][v%4])
    // Punched-tin fan and a glass pendant.
    b.use(STEEL).tube(0,h-.41,0,.057,.53,iron)
    for(let i=0;i<2;i++)b.use(PLANK).box(0,h-.61,0,.207,.049,2.24,timber,0,i*PI/2+v)
    b.use(STEEL).tube(0,h-.603,0,.246,.173,0x7d593c,.79,10)
    b.night?.add(b,'pendant',0,h-.746,0)
    b.use(LAMP).oval(0,h-.746,0,.135,.149,.135,light)
  }
}

function cot(b,v){
  for(const s of sides){
    b.use(STEEL).box(s*.396,.42,0,.059,.066,2.04,iron)
    for(const z of [-.866,.866])b.box(s*.211,.212,z,.051,.581,.059,steel,0,0,s*.81)
  }
  b.use(PLASTER).box(0,.444,0,.784,.131,2.035,0xa2977c)
  b.use(FLAT).box(0,.574,-.681,.601,.15,.428,plaster)
  b.box(0,.53,.343,.843,.127,1.291,[0x5a674a,0x74564d,0x58636b,0x6b604a][v%4])
  for(const z of [.48,.63])b.box(0,.557,z,.857,.138,.057,tan)
  if(v%2){
    b.use(PLASTER).tube(0,.71,.801,.121,.734,steel,1,8,0,0,PI/2)
    for(const s of sides)b.use(FLAT).tube(s*.238,.71,.801,.127,.041,iron,1,8,0,0,PI/2)
  }
}
function comms(b,v){
  b.use(PLANK).box(0,.861,0,1.96,.089,.77,oak)
  for(const s of sides)b.use(STEEL).box(s*.824,.41,0,.156,.819,.635,steel)
  // Field receiver, stacked maps, status lamps and an open laptop.
  b.box(.473,1.081,0,.717,.346,.548,0x424740)
  b.box(.473,1.076,.278,.657,.294,.036,iron)
  b.use(LAMP).box(.351,1.116,.302,.277,.11,.016,0x71ddb3)
  for(let i=0;i<4;i++){
    b.use(STEEL).tube(.255+i*.132,1.014,.307,.033,.059,tan,1,6,PI/2)
    b.use(LAMP).box(.543+i*.056,1.123,.307,.025,.048,.013,i?coral:0xabde81)
  }
  b.use(STEEL).tube(.746,1.447,-.212,.017,.422,iron)
  b.box(-.41,.935,.01,.779,.051,.526,black)
  b.box(-.41,1.205,-.267,.782,.49,.05,iron,-.16)
  b.use(LAMP).box(-.41,1.205,-.235,.706,.405,.025,v%2?0x37858c:0x336690,-.16)
  for(let i=0;i<4;i++)b.use(FLAT).box(-.5,1.312-i*.071,-.232+i*.011,.456-i*.053,.023,.034,0x91d3ce,-.16)
  b.use(STEEL).box(-.408,.973,-.027,.682,.021,.241,0x637476)
}
function cabinet(b,locker){
  const w=locker?1.15:1.32,h=locker?2.05:2.47,d=locker?.592:.884
  b.use(STEEL).box(0,h*.5,0,w,h,d,locker?0x6e735d:0x383f43)
  const z=d/2
  for(const s of sides){
    const x=s*w*.245
    b.box(x,h*.52,z,w*.462,h*.93,.067,locker?0x919078:0x171e23)
    if(locker){
      for(let i=0;i<4;i++)b.box(x,1.84-i*.054,z+.045,.373,.026,.034,iron)
      b.box(s*.136,1.051,z+.06,.061,.28,.07,iron)
    }else for(let i=0;i<9;i++){
      const y=.31+i*.233
      b.use(STEEL).box(x,y,z+.03,.57,.167,.07,i%4===0?0xadb4a9:0x455457)
      b.box(x-.093,y,z+.08,.32,.099,.044,black)
      for(let j=0;j<3;j++)b.use(LAMP).box(x+.133+j*.039,y,z+.075,.023,.035,.027,(i+j)%3?0x80ecb0:0xff9948)
    }
  }
}
function supplies(b,w,d,h,v){
  b.use(PLANK).box(0,.102,0,w,.177,d,oak)
  for(let i=0;i<2;i++)for(const s of sides){
    const x=s*w*.24,y=.18+(h-.18)*(i+.5)/2
    const contents=i?v%3:0
    b.use(PLANK).box(x,y,0,w*.46,(h-.21)*.49,d*.9,contents===1?0x416064:contents===2?0x535746:i?0xa49275:0x70624f)
    b.use(FLAT).box(x,y+.046,d*.458,.34,.128,.024,paper)
    if(contents===1){
      b.box(x,y+.046,d*.479,.083,.027,.019,0x365b5e)
      b.box(x,y+.046,d*.479,.027,.083,.019,0x365b5e)
    }else for(let j=0;j<3;j++)b.box(x,y+.012+j*.034,d*.478,.252-j*.048,.014,.017,steel)
    for(const a of sides)b.use(STEEL).box(x+a*.27*w*.53,y,0,.043,(h-.19)*.51,d*.95,iron)
  }
}
function still(b){
  const copper=0xa37b59
  b.use(STONE).tube(0,.372,0,.804,.774,0x93745f,.96,14)
  b.use(STEEL).tube(0,.85,0,.76,.189,iron,.98,14)
  b.tube(0,1.19,0,.76,.591,copper,.912,14)
  b.tube(0,1.644,0,.693,.337,copper,.418,14)
  b.tube(0,1.975,0,.292,.33,0xbb9975,.54,12)
  b.tube(0,2.27,0,.129,.28,copper)
  b.rod(0,2.39,0,.693,2.56,0,.124,copper,.83,8)
  b.rod(.68,2.56,0,.712,1.14,0,.09,copper,1,8)
  for(const y of [1,1.47,2.14])b.tube(0,y,0,y>2?.2:.754,.066,brass,1,14)
}
function barrels(b){
  for(const s of sides){
    const x=s*.58
    b.use(PLANK,.712).tube(x,.405,0,.495,.819,0x8d5e41,1.104,12)
    b.tube(x,1.146,0,.544,.685,0x82573c,.9,12)
    b.tube(x,1.491,0,.489,.042,oak,1,12)
    for(const y of [.099,.47,1.02,1.39])b.use(STEEL).tube(x,y,0,y<.25||y>1.24?.525:.555,.084,iron,1,12)
    b.use(PLANK).tube(x+.11,1.523,.18,.065,.056,iron)
  }
}
function fruit(b){
  b.use(PLANK).box(0,.456,0,2.291,.91,1.105,oak)
  for(let i=0;i<3;i++){
    const x=(i-1)*.74
    b.box(x,.972,0,.69,.207,1.076,tan)
    for(const z of [-.352,0,.352])for(const dx of [-.16,.16])
      b.use(FLAT).oval(x+dx,1.092,z,.172,.156,.172,[0xb76040,0xcaa670,0x637f44][i],b.high)
  }
}
function chart(b){
  b.use(PLANK).box(0,1.43,.025,2.172,1.361,.144,oak)
  b.use(PLASTER).box(0,1.43,.106,2.031,1.239,.04,paper)
  for(let i=0;i<6;i++){
    const x=i%3*.614-.635,y=1.17+(i>2?.52:0)
    b.use(FLAT).box(x,y,.147,.467,.375,.024,i%3===2?0x99bbaf:plaster,0,0,i*.106-.27)
    b.box(x,y+.14,.173,.063,.059,.022,coral)
    for(const v of sides)b.box(x,y+v*.048,.176,.28,.019,.024,timber)
  }
  b.use(PLANK).box(0,.357,0,2.18,.745,.56,oak)
}
function pew(b){
  b.use(PLANK).box(0,.463,0,2.205,.104,.585,oak)
  b.box(0,.77,-.264,2.215,.538,.086,timber,-.103)
  b.box(0,1.023,-.279,2.215,.071,.103,oak)
  for(const s of sides)b.box(s*.945,.324,0,.141,.673,.621,timber)
}
function candles(b,n,y,z,dx){
  b.night?.add(b,'candle',0,y+.27,z)
  for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*dx,h=.176+((i*7)%4)*.052
    b.use(FLAT).tube(x,y+h/2,z,.047,h,i%2?plaster:coral,1,6)
    b.use(LAMP).oval(x,y+h+.049,z,.032,.083,.032,light)
  }
}
function place(b,p){
  const {kind,w,h,d,variant}=p
  switch(kind){
    case 'keyRack':{
      // Recessed room keys, a wall clock and a ledge for the guest book.
      b.use(PLANK).box(0,1.26,0,w,h,.16,timber)
      b.box(0,1.67,.08,1.78,1.53,.058,oak)
      for(const y of [.92,1.17,1.59,2.03,2.43])b.box(0,y,.12,1.89,.066,.11,timber)
      b.box(0,.925,.146,1.95,.108,.28,oak)
      b.use(FLAT).box(.38,1.019,.164,.61,.071,.229,paper)
      for(let i=0;i<5;i++)for(let j=0;j<3;j++){
        const x=.344*(i-2),y=1.475+j*.426
        b.use(STEEL).box(x,y,.156,.188,.055,.076,brass)
        if((i+j+variant)%4===0)continue
        b.box(x,y-.083,.179,.052,.162,.042,brass)
        b.use(FLAT).box(x,y-.194,.184,.115,.099,.035,(i+j)%2?coral:turquoise)
      }
      b.use(PLANK).box(0,2.8,-.087,.274,.442,.209,timber)
      b.use(STEEL).tube(0,2.8,.06,.343,.144,brass,1,16,PI/2)
      b.use(FLAT).tube(0,2.8,.145,.294,.047,plaster,1,16,PI/2)
      b.box(-.029,2.712,.181,.037,.18,.034,iron,0,0,-.32)
      b.box(-.092,2.74,.181,.025,.246,.032,iron,0,0,-1)
      break
    }
    case 'partition':
      b.use(PLASTER).solid(0,h*.5,0,w,h,d,plaster)
      b.use(PLANK).box(0,h,0,w+.05,.121,d+.073,timber)
      // Glazed Talavera bands in the wash alcove.
      for(const y of [.19,.91,1.02,1.98])b.use(FLAT).box(0,y,d/2,w,.087,.029,y===1.02?brass:indigo)
      for(const s of sides){
        b.use(PLANK).box(s*.491,1.752,-.146,.714,.83,.087,timber)
        b.use(FLAT).box(s*.491,1.752,-.198,.628,.749,.044,plaster)
        for(let j=0;j<3;j++)b.box(s*.491,1.752,-.229-j*.014,.372-j*.12,.372-j*.12,.023,
          [turquoise,coral,brass][j],0,0,PI/4)
      }
      break
    case 'cot':cot(b,variant);break
    case 'radio':comms(b,variant);break
    case 'cabinet':case 'locker':cabinet(b,kind==='locker');break
    case 'supply':case 'pallet':supplies(b,w,d,h,variant);break
    case 'barrels':barrels(b);break
    case 'still':still(b);break
    case 'chart':chart(b);break
    case 'fruit':fruit(b);break
    case 'cold':
      b.use(STEEL).box(0,.942,0,w,1.88,d,0xdbddca)
      for(const s of sides){
        b.use(GLASS).box(s*.524,1.04,.439,.972,1.45,.06,0x294553)
        b.use(STEEL).box(s*.19,1.065,.51,.064,.582,.073,plaster)
      }
      b.use(STEEL).box(0,1.817,d/2,w,.119,.053,coral)
      break
    case 'pew':pew(b);break
    case 'font':
      b.use(ROCK).tube(0,.424,0,.308,.884,0xb99c7f,.46,10)
      b.tube(0,.917,0,.145,.407,plaster,2.87,10)
      b.use(GLASS).tube(0,1.128,0,.339,.03,0x528698,1,10)
      break
    case 'candles':
      b.use(PLANK).box(0,.501,0,1.159,1.005,.62,timber)
      b.box(0,1.028,0,1.199,.087,.669,brass)
      candles(b,5,1.073,.12,.186);candles(b,4,1.073,-.12,.174)
      break
    case 'altar':
      b.use(ROCK).box(0,.559,0,2.247,1.117,.856,0xbaa186)
      b.use(PLASTER).box(0,1.138,0,w,.176,d,plaster)
      b.use(FLAT).box(0,.804,.518,.777,.844,.048,coral)
      b.box(0,.787,.552,.067,.47,.021,brass);b.box(0,.86,.55,.263,.068,.021,brass)
      b.box(0,1.261,0,.72,.039,.424,paper)
      for(const s of sides)b.use(FLAT).box(s*.994,1.31,0,.177,.237,.181,light)
      break
    default:furnish(b,p)
  }
}
export function interior(b,o,high=true){
  const origin=b.location.clone().multiply(new Matrix4().makeTranslation(0,.033,0))
  b.location.copy(origin)
  if(o.plan.family){
    europeanFinishes(b,o.plan,high)
    if(b.high)europeanRoom(b,o.plan)
  }else{
    finishes(b,o)
    if(b.high)room(b,o)
  }
  const part=new Matrix4()
  for(const p of o.plan.parts){
    part.makeRotationY(-p.r*PI/2).setPosition(p.x,0,p.z)
    b.location.copy(origin).multiply(part)
    if(o.plan.family&&europeanPiece(b,p,high)){
      if(b.high)europeanFitting(b,p,high)
    }else{
      place(b,p)
      if(b.high)furnishings(b,p)
    }
  }
}
