// Finishes for the accessible ground storey. Suspended lamps hang from
// surviving joists. The exposed floor plate stops at the roof breach.
import {PLASTER,STONE,PLANK,STEEL,GLASS,FLAT,LAMP} from './scenery.js'
import {tint} from './mesh.js'

const timber=0x644737,iron=0x383b3d,brass=0xc29952,ivory=0xe2d2ad
const sides=[-1,1]
function pendant(b,x,y,z,factory){
  if(factory){
    b.use(STEEL).box(x,y+.077,z,.394,.167,1.904,iron)
    b.night?.add(b,'strip',x,y,z)
    b.use(LAMP).box(x,y-.025,z,.268,.095,1.724,0xffefc2)
  }else{
    b.use(STEEL).tube(x,y+.172,z,.232,.174,iron,.28,8)
    b.night?.add(b,'pendant',x,y,z)
    b.use(LAMP).tube(x,y,z,.143,.224,0xffd791,.951,8)
    b.use(STEEL).tube(x,y-.147,z,.144,.066,brass,1,8)
  }
}
function exposedRoom(b,{w,d,upper,damage,variant},high){
  // The remaining wall and floor plate form a cross-section seen from
  // street level. A broken cornice and bookcase show the height of the
  // upper storey without suggesting another playable stair or balcony.
  if(damage===2){
    b.use(PLANK).box(-w*.341,upper+.202,-d*.284,w*.217,.404,.569,0x42342c,0,.176,.06)
    return
  }
  const z=.348-d/2,x=.09*w
  b.use(PLASTER).box(0,upper+.393,z,w-.727,.784,.067,variant%2?0x807459:0x63574c)
  b.use(PLANK).box(0,upper+.803,z,w-.687,.128,.129,timber)
  b.box(x,upper+.826,z+.041,1.359,1.708,.124,0x3e3027)
  for(const y of [.088,.453,.846,1.242,1.66])b.box(x,upper+y,z+.221,1.412,.081,.412,0x795336)
  for(const s of sides)b.box(x+s*.67,upper+.846,z+.207,.096,1.637,.394,0x5c4030)
  if(!high)return
  for(let i=0;i<18;i++){
    const j=i%7,a=j*.137-.47
    const col=[0x546664,0x8d5036,0xb19d71,0x725945][(i+variant)%4]
    b.use(FLAT).box(x+a,upper+.247+.387*Math.floor(i/7),z+.319,.127,.271+i%3*.041,.204,col,0,0,j===6?-.28:0)
  }
  // One curtain still hangs beside the open sash.
  for(let i=0;i<4;i++){
    const h=1.19+.267*Math.sin(i*1.7)
    b.use(PLASTER).box(w*.407-i*.096,upper+1.614-h/2,z+.117+i%2*.054,.135,h,.069,
      i%2?0x806354:0x9f8168,0,0,.091)
  }
}
function ash(b,{w,d,variant},high){
  // Embedded chips, soot and shards around the larger pile. Keep the
  // scatter on the slab instead of raising walkable clutter above it.
  const n=high?23:9
  for(let i=0;i<n;i++){
    const a=i*2.39+variant*.73
    const x=w*(.329+.131*Math.sin(a)),z=d*(.304+.121*Math.cos(a))
    const col=[0x734630,0x675348,0x3b322f,0x8b7361][i%4]
    b.use(STONE).box(x,.027,z,.226+.109*Math.sin(a*.7),.066,.154,col,.038,a,.093)
  }
}
export function europeanFinishes(b,plan,high){
  const {home,hall,damage,family,w,d,h,upper,scale}=plan
  const church=family==='church',shop=family==='shop'
  b.use(home&&!shop?PLANK:STONE,home?.68:1.16).box(0,-.067,0,w-.16,.134,d-.16,
    hall?0xa29a8d:church?0xc5bca8:shop?0xd0be98:0xb68353)
  if(damage)ash(b,plan,high)
  if(church||shop){
    const wide=church?2.43:1.87
    b.use(FLAT).box(0,.007,0,wide,.016,d-.752,church?0x8a342c:0x545650)
    for(const s of sides)b.box(s*(wide/2-.131),.018,0,.07,.011,d-.849,ivory)
    if(high&&church)for(let i=-4;i<=4;i++)b.fine().box(0,.016,i*1.34,.52,.017,.52,0xb77243,0,Math.PI/4,0,2)
  }
  if(high&&hall){
    for(const s of sides)b.use(FLAT).box(s*2.222,.007,0,.102,.017,d-.54,0xc29849)
    for(let i=-2;i<=2;i++)for(const s of sides)
      b.box(s*1.964,.008,i*(d-2.4)*.217,.377,.017,.118,0xc29849,0,s*.51)
  }
  const y=home?upper-.107:h-.14
  if(home){
    if(!damage)b.use(PLANK).box(0,y,0,w-.44,.185,d-.44,timber)
    else{
      // Leave burn marks and the underside of the ruptured joists visible.
      const ratio=damage===1?.625:.237
      b.use(PLANK).box(w*(ratio-1)/2+.09,y,0,w*ratio-.21,.188,d-.56,0x564137)
      if(damage===1)b.box(w*ratio/2-.14,y,-d/4,w*(1-ratio)-.24,.189,d*.5-.31,0x674d40)
      if(high)for(let i=0;i<6;i++){
        const len=.15+Math.abs(Math.sin(i*33))*.53
        b.box(w*(ratio-.5)+len*.39,y-.079,d*(i*.059+.075),len,.132,.37,timber,0,.013,-.38)
      }
      exposedRoom(b,plan,high)
    }
  }
  const n=home?4:6
  for(let i=0;i<n;i++){
    const z=d*((i+.5)/n-.5)
    if(damage===2&&(!home||i>1))continue
    const end=damage===2?-w*.18:damage&&i>=n/2?w*.131:w/2-.16
    const start=-w/2+.16
    b.use(hall?STEEL:PLANK).box((start+end)/2,y-.17,z,end-start,.19,.211,hall?iron:timber)
    if(!home&&high){
      for(const s of sides){
        if(s>0&&end<w*.25)continue
        b.box(s*(w/2-.874),y-.699,z,1.681,.157,.161,hall?iron:timber,0,0,-s*.746)
      }
    }
  }
  if(damage===2)return
  const py=home?Math.max(y-.847,1.973/scale):church?y-2.19:y-.847
  if(py>y-.28)return
  for(const s of sides){
    if(damage&&s>0)continue
    const x=s*w*.231,z=-d*.5/n
    b.use(STEEL).box(x,(py+y)/2,z,.038,y-py,.038,iron)
    pendant(b,x,py,z,hall)
  }
}

function debris(b,{w,d,h,variant},high){
  // Broken joists lean on a solid base of fallen masonry. All large debris
  // shares this one compact collision footprint, clear of the through lane.
  b.use(STONE,.49).box(0,h*.248,0,w*.91,h*.534,d*.92,0x715748)
  for(let i=0;i<7;i++){
    const a=i*2.4+variant
    const x=Math.cos(a)*w*.272,z=Math.sin(a)*d*.27
    b.use(STONE,.42).box(x,h*(.325+.27*(i%3)/2),z,w*.344,h*.41,d*.37,
      [0x804639,0xada28f,0x826956][i%3],.42*Math.sin(i),a,.47)
  }
  b.use(PLANK).box(0,h*.74,0,w*.93,.152,.21,0x47372f,0,.28,.17)
  b.box(.11*w,h*.664,0,.197,.164,d*.992,timber,.76,.46)
  if(!high)return
  for(let i=0;i<13;i++){
    const a=i*2.417+variant,j=i%3
    const x=w*.313*Math.cos(a),z=d*.31*Math.sin(a)
    b.use(STONE,.34).box(x,h*(.58+.102*j),z,.289,.123,.152,
      [0x8c4e35,0xba7f62,0x48382e][j],i*.23,a,a*.11)
  }
  for(const s of sides)b.use(STEEL).rod(s*.18*w,h*.6,0,s*.24*w,h*1.06,.117*d,.025,iron,1,5)
}
function press(b,high){
  const enamel=0x45625e
  b.use(STEEL).box(0,.162,0,2.63,.324,1.344,iron)
  for(const s of sides){
    b.box(s*1.039,1.27,-.037,.296,2.234,1.161,enamel)
    b.box(s*.791,1.41,.449,.118,1.763,.122,0x989b8d)
  }
  b.box(0,.769,0,2.12,.378,1.171,iron)
  b.box(0,2.14,0,2.54,.664,1.351,enamel)
  b.tube(0,1.63,0,.351,.481,0x8d8f83,1,10)
  b.box(0,1.386,0,1.311,.161,.921,iron)
  if(high){
    for(let i=-4;i<=4;i++)b.use(FLAT).box(i*.236,.782,.597,.113,.31,.021,0xecac45,0,0,-.44)
    b.use(STEEL).tube(.647,2.19,.684,.222,.116,iron,1,12,Math.PI/2)
    b.use(FLAT).tube(.647,2.19,.751,.175,.037,ivory,1,12,Math.PI/2)
    b.box(.616,2.216,.776,.034,.171,.016,iron,0,0,.647)
    for(let i=0;i<5;i++)b.use(STEEL).box(-.719,1.951+i*.094,.684,.681,.039,.039,iron)
  }
}
export function europeanPiece(b,p,high){
  switch(p.kind){
    case 'wreck':debris(b,p,high);break
    case 'stack':
      b.use(STONE,.53).solid(0,1.29,0,p.w,2.62,p.d,0x8a4e3d)
      b.use(STEEL).box(0,.928,1.03,1.513,1.59,.089,iron)
      for(let i=-3;i<=3;i++)b.box(i*.176,1.25,1.106,.071,.523,.08,0x292021)
      break
    case 'press':press(b,high);break
    case 'partition':
      b.use(PLASTER).solid(0,p.h/2,0,p.w,p.h,p.d,0xb9b798)
      b.use(PLANK).box(0,.397,0,p.w,.811,p.d+.062,timber)
      b.box(0,.821,0,p.w,.124,p.d+.124,tint(timber,1.24))
      b.box(0,p.h/2,0,.157,p.h,p.d+.062,timber)
      if(high){
        // Two framed landscapes hang above the wainscot.
        for(const s of sides){
          b.use(PLANK).box(.569*s,1.658,.118,.814,.622,.083,timber)
          b.use(FLAT).box(.569*s,1.658,.163,.732,.536,.027,ivory)
          b.use(GLASS).box(.569*s,1.658,.183,.649,.454,.033,0x607786)
          b.use(FLAT).box(.569*s,1.526,.209,.652,.182,.037,0x6d7552)
        }
      }
      break
    default:return false
  }
  return true
}
