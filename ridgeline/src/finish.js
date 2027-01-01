// Close-range finishes for the original valley and village props. Fittings
// follow the placed batch, including terrain and suspension. They add no
// colliders, night sources, or draws from the original random stream.
import {BARK,ROCK,PLANK,PLASTER,STONE,FLAT,STEEL} from './scenery.js'
import {fieldTypes} from './world.js'
import {masonry,postLevel} from './wall-ground.js'
import {wheelSpecs} from './vehicle-ground.js'
import {tint} from './mesh.js'

const iron=0x383b38,steel=0x74716b,timber=0x5c402f,ivory=0xe4d3ae,snow=0xe1edef
const sides=[-1,1],pi=Math.PI
function gutters(b,w,d,h,overhang){
  b.use(STEEL)
  for(const s of sides){
    const x=s*(w/2+overhang),z=s*(d/2-.33),pipe=s*(w/2+.091)
    b.box(x,h,0,.114,.126,d+overhang*2,iron)
    b.rod(x,h,z,pipe,h-.327,z,.067,steel,1,5)
    b.rod(pipe,h-.317,z,pipe,.417,z,.068,steel,1,5)
    for(const y of [.531,h-.431])b.box(pipe,y,z,.161,.067,.165,iron)
  }
}
function alpine(b,k,frost){
  const [,w,d,roof]=fieldTypes[k],church=k==='chapel'
  const h=church?5.6:roof-w*.2,slope=church?.64:.425
  const edge=w*.5+.54,len=edge/Math.cos(slope),peak=h+w*.5*Math.tan(slope)
  if(!b.high)gutters(b,w,d,h-.357,.562)
  for(const s of sides){
    const y=peak-edge*.5*Math.tan(slope)
    if(frost)b.use(PLASTER).box(s*edge/2,y+.154,0,len,.109,d+1.08,snow,0,0,-s*slope)
    if(b.high)continue
    for(let i=0;i<5;i++){
      const z=(d+.47)*(i/4-.5)
      b.use(PLANK).box(s*(w/2+.207),h-.326,z,.607,.142,.156,timber,0,0,-s*slope)
    }
    if(church){
      for(let i=0;i<6;i++)b.use(ROCK).box(s*(w/2-.136),.86+i*.772,d/2+.021,.511,.326,.194,0xb9aa91)
      b.use(STONE).box(1.411*s,8.781,4.833,.151,.652,.134,0x8d7c68)
      b.box(s*1.429,11.464,4.812,.172,.497,.217,0x918372)
    }else if(k==='barn'||k==='cabin'){
      b.use(PLANK).box(s*w*.237,h+.51,d/2+.062,.118,1.556,.135,timber,0,0,-s*.658)
      if(k==='barn'){
        for(const v of sides)b.use(STEEL).box(s*1.333,1.618+1.135*v,d/2+.279,.697,.104,.077,iron)
        b.box(s*.181,1.47,d/2+.305,.068,.313,.08,iron)
      }
    }
  }
  if(b.high){
    if(frost&&church)b.use(PLASTER).box(0,11.926,3.37,3.43,.109,3.43,snow)
  }else if(church){
    b.use(STEEL).tube(0,15.746,3.37,.168,.317,0xb19153,.76,7)
    if(frost)b.use(PLASTER).box(0,11.926,3.37,3.43,.109,3.43,snow)
  }else{
    const x=-w*.28,z=-d*.28
    for(const s of sides){
      b.use(STONE,.42).tube(x+s*.175,h+2.252,z,.133,.354,0x975b44,1,7)
      b.use(FLAT).tube(x+s*.175,h+2.446,z,.115,.049,iron,1,7)
    }
  }
}
function village(b,o,frost){
  const {k,plan}=o,{w,d,h,variant}=plan
  if(k==='tent'){
    for(const s of sides){
      if(!b.high)for(const z of [-1.887,-.613,.613,1.887]){
        b.use(FLAT).box(s*1.29,2.57,z,2.82,.054,.062,0x504c39,0,0,-s*.366)
        b.box(s*2.49,1.871,z,.118,.427,.062,0x615941)
      }
      for(const z of [-2,2])b.use(STEEL).box(s*2.467,.123,z,.172,.296,.164,iron)
      if(frost)b.use(PLASTER).box(s*1.29,2.61,0,2.79,.116,4.33,snow,0,0,-s*.366)
    }
    return
  }
  if(k==='iglesia'){
    for(const s of sides){
      b.use(PLASTER).box(s*3.45,7.965,d/2-.024,1.92,.081,.213,ivory)
      for(let j=0;j<6;j++)b.use(FLAT).box(s*3.45+(j-2.5)*.284,7.795,d/2+.059,.167,.167,.029,
        j%2?0x985f41:0x3b6b79,0,0,.785,4)
    }
  }
  const flat=k==='posada'||k!=='iglesia'&&variant%3===1
  if(flat){
    // Covered intake and small service tank above a flat roof.
    const z=-d*.329,x=-w*.311
    b.use(STEEL).box(x,h+.482,z,1.636,.173,1.473,iron)
    b.tube(x,h+.947,z,.627,.817,0x66716b,.942,10)
    for(const y of [.624,1.249])b.tube(x,h+y,z,.648,.061,iron,1,10)
    b.box(x+.461,h+1.42,z,.073,.176,.071,iron)
    b.box(x+.642,h+1.492,z,.426,.071,.071,iron)
    b.box(x+.829,h+.946,z,.073,1.117,.071,iron)
    if(frost)b.use(PLASTER).box(0,h+.553,0,w+.244,.161,d+.221,snow)
  }else{
    const slope=.25,width=k==='iglesia'?8.68:w,edge=width/2+.45
    if(!b.high)gutters(b,w,d,h-.235,.448)
    if(frost)for(const s of sides)b.use(PLASTER).box(s*edge*.5,h+(width-edge)*Math.tan(slope)*.5+.133,0,
      edge/Math.cos(slope),.095,d+.86,snow,0,0,-s*slope)
  }
  if(k!=='iglesia'&&!b.high){
    const z=d/2+.077,blue=variant%2?0x396170:0x844e41
    for(const s of sides){
      const x=s*(w/2-.286)
      b.use(PLASTER).box(x,.526,z,.36,.688,.116,ivory)
      for(const dy of [-.157,.157])b.use(FLAT).box(x,.526+dy,z+.068,.194,.194,.036,blue,0,0,.785,4)
    }
  }
}
function wall(b,k,r,profile,frost){
  if(k==='fence'){
    for(let i=-2;i<=2;i++){
      const x=i*1.5,y=postLevel(profile,x)
      if(b.high){
        if(frost)b.use(PLASTER).box(x,y+1.234,0,.19,.052,.213,snow)
        continue
      }
      b.use(STEEL).box(x,y+1.191,0,.167,.073,.192,frost?snow:iron)
      for(const z of [-.137,.085])for(const h of [.44,.88])
        b.use(FLAT).box(x,y+h,z,.052,.052,.022,iron,0,0,.78,4)
      b.use(BARK).box(x,y+.527+r()*.241,.081,.057,.092,.006,0x392819,0,0,.21,4)
    }
    return
  }
  const adobe=k==='adobe',z=adobe?.318:.285,pitch=adobe?1:.859
  for(const {x,y} of masonry(profile,adobe).caps){
    if(frost)b.use(PLASTER).box(x,y+(adobe?2.688:1.543),0,pitch,.099,adobe?.839:.676,snow)
    if(b.high)continue
    for(const s of sides){
      const col=adobe?0x926955:0x685c4f
      if(adobe){
        b.use(PLANK).box(x,y+2.27,s*.329,.134,.147,.157,timber)
        b.use(FLAT).box(x,y+2.102,s*.339,.162,.161,.04,col,0,0,.785,4)
      }else for(let i=0;i<2;i++){
        const dy=.412+i*.51+r()*.18
        b.use(FLAT).box(x-.227+r()*.43,y+dy,s*z,.214+r()*.196,.026,.014,tint(col,.8+r()*.32),0,0,r()*.19-.1,4)
      }
    }
  }
}
function crate(b,r){
  for(const [x,y] of [[-.54,.35],[.54,.35],[-.38,1.04]]){
    for(const s of sides){
      b.use(STEEL).box(x+s*.43,y,.727,.133,.18,.052,iron)
      b.box(x+s*.43,y+.043,.758,.088,.048,.018,steel,0,0,0,4)
    }
    const left=x-.135+r()*.172
    b.use(FLAT).box(left,y,.742,.405,.237,.026,ivory,0,0,0,4)
    for(let i=-1;i<=1;i++)b.box(left-.024,y+i*.046,.762,.147+r()*.139,.023,.014,iron,0,0,0,4)
  }
}
function vehicle(b,k,fit){
  const truck=k==='truck',{axles,radius}=wheelSpecs[k],x=truck?1.308:1.625
  let n=0
  for(const s of sides){
    for(const z of axles){
      const y=fit?.wheels?.[n++]??radius
      for(let i=0;i<5;i++){
        const a=i*pi*.4,r=truck?.176:.253
        b.use(STEEL).box(s*x,y+Math.sin(a)*r,z+Math.cos(a)*r,.029,.059,.059,0x888473,a,0,0,1)
      }
      if(!truck)b.box(s*1.634,1.336,z,.051,.09,.301,iron)
    }
    if(truck){
      b.use(STEEL).box(s*1.164,1.187,-1.552,.058,.052,.263,iron)
      b.box(s*1.169,1.755,-1.947,.028,.586,.062,iron)
      b.box(s*.499,1.693,-2.545,.032,.469,.04,iron,0,0,s*.77)
      b.box(s*.989,.801,-2.901,.46,.172,.134,iron)
      b.use(FLAT).box(s*.886,1.127,2.917,.14,.222,.047,0x84413c)
    }else{
      b.use(STEEL).box(s*.536,1.03,3.22,.256,.055,.063,iron)
      for(let j=0;j<5;j++)b.box(s*.806,.82+.223*j,3.229,.091,.098,.044,steel)
      b.box(s*1.044,1.842,2.02,.064,.35,.066,iron)
      b.box(s*1.044,2.056,2.02,.111,.114,.109,steel)
    }
  }
  if(truck)for(let i=-3;i<=3;i++)b.use(STEEL).box(i*.102,1.182,-2.946,.029,.413,.033,steel)
}
function plants(b,k,r,profile,frost){
  if(k==='fir'||k==='palm'){
    const col=k==='fir'?0x5c3c2b:0x71512f
    for(let i=0;i<4;i++){
      const a=r()*.4+i*pi*.5,x=.517*Math.cos(a),z=.517*Math.sin(a)
      b.use(BARK).rod(0,.478,0,x,profile(x,z)-.071,z,.116,col,.32,4,true)
    }
    if(k==='palm'){
      for(let i=0;i<8;i++){
        const y=1.251+i*.504
        b.use(BARK).rod(0,y,0,0,y+.066,0,.307-i*.01,0x65482c,.936,6,true)
      }
    }else{
      for(let i=0;i<3;i++){
        const radius=.297-i*.011
        b.use(BARK).box(i%2?-radius:radius,.774+i*.476,.018,.032,.163,.106,0x473227,.68,0,0,1)
      }
    }
  }else if(k==='bush'){
    for(let i=0;i<5;i++){
      const a=i*2.4+r(),x=.851*Math.cos(a),z=.851*Math.sin(a),y=profile(x,z)
      const tip=1.045+r()*.461
      // Two slender spikes among five tapering stalks. The rounded tips
      // cost the same forty triangles as five open-ended boxes.
      const head=i===0||i===3,u=x*1.105,v=y+tip,w=z*1.116
      b.use(FLAT).rod(x,y-.054,z,u,v,w,.012,0x68673b,head?.42:.06,3,true)
      if(head)b.oval(u,v,w,.023,.072+.028*tip,.023,frost?snow:i?0xbd9a5b:0xa78144,
        false,.16*z,a,-.16*x)
    }
  }else if(k==='rock'){
    // A handful of angular scree chips on the bank, sampled independently.
    for(let i=0;i<3;i++){
      const a=i*2.4+r(),x=1.737*Math.cos(a),z=1.59*Math.sin(a)
      b.use(ROCK).oval(x,profile(x,z)+.029,z,.176+r()*.146,.146,.162,frost?snow:0x68675f,false,r()*.71,a)
    }
  }else{
    // A low agave rosette tucked against the main cactus stem.
    const x=.278,y=profile(x,0)
    for(let i=0;i<7;i++){
      const a=i*pi*2/7,x1=x+Math.cos(a)*.311,z=Math.sin(a)*.311
      b.use(FLAT).rod(x,y-.037,0,x1,y+.431+r()*.17,z,.086,i%2?0x4e755c:0x768a5b,.036,4,true)
    }
  }
}
function accessory(b,k){
  switch(k){
    case 'desk':
      b.use(STEEL).box(.178,.989,.44,.331,.105,.049,iron)
      for(const s of sides)b.box(.178+s*.216,1.029,.446,.067,.094,.062,steel)
      for(let i=0;i<4;i++)b.use(FLAT).box(-.498,.999,.073+i*.044,.213,.013,.013,iron,0,.241,0,2)
      break
    case 'kiosk':
      for(const s of sides){
        b.use(PLANK).box(s*1.593,1.673,.568,.211,.292,.082,0x6f604a)
        b.use(FLAT).box(s*1.593,1.678,.617,.153,.248,.041,ivory)
        b.box(s*1.593,1.678,.647,.098,.098,.023,0xa26145,0,0,.785,4)
      }
      b.use(PLANK).box(0,2.118,.679,3.789,.066,.087,timber)
      break
    case 'fountain':
      for(let i=0;i<16;i++){
        const a=i*pi/8
        b.use(FLAT).box(1.91*Math.sin(a),.499,1.91*Math.cos(a),.166,.166,.044,
          i%2?0x3a6c77:ivory,0,a,.785,4)
      }
      b.use(STEEL).tube(0,1.792,0,.258,.064,0xa9906a,1,12)
      break
    case 'mast':
      b.use(STEEL).box(0,1.493,1.047,.837,1.137,.416,0x4e594c)
      for(let i=0;i<4;i++)b.box(0,1.371+i*.091,1.261,.648,.041,.046,iron)
      for(const s of sides)b.rod(s*.266,2.049,1.047,s*.276,6.034,.746,.031,iron,1,4,true)
      break
    case 'kiln':
      b.use(STEEL).box(0,1.683,1.388,1.42,2.151,.116,iron)
      for(let i=0;i<7;i++)b.box((i-3)*.177,1.899,1.451,.068,1.371,.069,steel)
      b.box(0,1.153,1.472,1.322,.076,.069,0x28231f)
      break
    case 'barrier':
      for(const s of sides)for(const v of sides){
        b.use(FLAT).box(s*1.744,.387,v*.37,.281,.127,.052,iron)
        b.box(s*1.744,.387,v*.401,.202,.077,.019,0xebd8c0,0,0,0,4)
      }
      break
    case 'sign':
      for(const s of sides){
        b.use(STEEL).box(0,2.414+s*.424,.168,.062,.062,.052,steel,0,0,.785)
        b.box(0,2.414+s*.284,-.039,.316,.084,.099,steel)
      }
      b.use(STONE).tube(0,.116,0,.184,.313,0x817b69,.84,8)
  }
}
export function finish(b,o,r,region,fit,profile){
  const {k}=o,frost=region==='snow'
  // The local High builders already supply the roots, fasteners, running
  // gear and trim. Only add distinct pack details and snow above them.
  if(b.high&&!(o.plan||k==='rock'||k==='bush'||k==='cactus'||frost))return
  switch(k){
    case 'cabin':case 'barn':case 'chapel':case 'shed':alpine(b,k,frost);break
    case 'casa':case 'posada':case 'bodega':case 'tent':case 'iglesia':if(o.plan)village(b,o,frost);break
    case 'fence':case 'wall':case 'adobe':wall(b,k,r,profile,frost);break
    case 'truck':case 'armor':if(!b.high)vehicle(b,k,fit);break
    case 'fir':case 'palm':if(!b.high)plants(b,k,r,profile,frost);break
    case 'rock':case 'bush':case 'cactus':plants(b,k,r,profile,frost);break
    case 'crate':if(!b.high)crate(b,r);break
    default:if(!b.high)accessory(b,k)
  }
}
