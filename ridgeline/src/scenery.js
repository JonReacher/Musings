// Rendering and collision use the same seeded geometry, including the
// rotations of irregular rocks. Foliage and decorative grass stay permeable.
import * as T from 'three'
import {height,PI,TAU,types} from './world.js'
import {tint} from './mesh.js'

export const BARK=0,ROCK=1,PLANK=2,PLASTER=3,STONE=4,TILE=5,SLATE=6
export const FLAT=-1,GLASS=-2,LAMP=-3,STEEL=-4,BEAM=-5

export function populate(map,random,tile,trees=[],bushes=[],lights=[]){
  for(const o of map.items){
    const {k,x,z,s}=o
    const y=height(x,z)
    const batch=tile(x,z).use(FLAT).at(x,y,z,-o.r*PI*.5,s)
    if(k==='fir'){
      trees.push({x,y,z,s,angle:random()*PI})
      // The ends are buried in the terrain and the crown.
      batch.use(BARK).rod(0,-.59,0,0,7.01,0,.323,0x735d4c,.48,8,true)
      for(let i=0;i<2;i++){
        const h=2+random()*3,az=random()*TAU
        batch.fine().rod(0,h,0,.62*Math.cos(az),h+.13,.62*Math.sin(az),.055,0x513d2d,.3,4,true)
      }
    }
    if(k==='bush')bushes.push(o)
    if(k==='rock')boulder(batch,random)
    if(['wall','fence','crate','truck'].includes(k))prop(batch,k,random)
    if(['chapel','cabin','barn','shed'].includes(k))building(batch,k,random,lights)
  }
}

// Reuse this small collection of creased boulder shapes throughout the valley.
const forms=[]
function outcrop(seed){
  if(forms[seed])return forms[seed]
  const g=new T.IcosahedronGeometry(1,1)
  const v=g.attributes.position
  for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
    const d=1+.105*Math.sin(x*8+z*5+seed*2)+.054*Math.sin(y*13+z*4+seed)
    v.setXYZ(i,x*d+.14*y,Math.min(.79+.11*x-.07*z,y*d),z*d)
  }
  g.computeVertexNormals()
  const normals=g.attributes.normal
  // Average adjacent faces on the deformed rock, retaining a little of
  // each facet. Keep the split vertices for the texture seam.
  const shared=new Map(),corners=[],face=new T.Vector3(),smooth=new T.Vector3()
  for(let j=0;j<v.count;j++){
    const key=v.getX(j)+','+v.getY(j)+','+v.getZ(j)
    if(!shared.has(key))shared.set(key,new T.Vector3())
    corners.push(shared.get(key).add(face.fromBufferAttribute(normals,j)))
  }
  for(let j=0;j<v.count;j++){
    smooth.copy(corners[j]).normalize().lerp(face.fromBufferAttribute(normals,j),.32).normalize()
    normals.setXYZ(j,smooth.x,smooth.y,smooth.z)
  }
  forms[seed]=g
  return g
}
function boulder(b,r){
  const col=[0x9c9689,0x7e8074,0x7d817e,0xa49c8f][Math.floor(r()*4)]
  b.use(ROCK)
  const seed=Math.floor((Math.abs(b.location.elements[12])+71)%6)
  b.put(outcrop(seed),0,.49,0,1.88,1.94,1.51,col,.06+r()*.27,r()*2,.13+r()*.26)
  b.put(outcrop((seed+1)%6),.91,.31,.63,1.03,1.23,.96,tint(col,.88),.15,.31,.63)
  b.put(outcrop((seed+3)%6),-.78,.17,-.71,.99,1.42,.92,tint(col,.95),.4,.8,.1)
  for(let i=0;i<6;i++){
    const a=r()*Math.PI*2
    b.oval(Math.sin(a)*1.7,.04,Math.cos(a)*1.64,.15+r()*.35,.14+r()*.4,.22+r()*.39,tint(col,.7+r()*.5))
  }
  b.use(FLAT)
}

function prop(b,k,r){
  if(k==='fence'){
    b.use(PLANK)
    for(let i=-3;i<=3;i+=1.5)b.box(i,.4,0,.13,1.62,.16,0x64523e)
    for(const h of [.44,.88])b.box(0,h,-.08,6.08,.205,.085,0x795c42)
  }else if(k==='wall'){
    b.use(STONE)
    b.solid(0,.426,0,5.985,1.876,.564,0x928775)
    for(let j=0;j<7;j++)b.use(ROCK).box((j-3)*.862,1.429,0,.854,.154,.661,tint(0x9b9182,.9+r()*.17))
  }else if(k==='crate'){
    b.use(PLANK)
    for(let i=0;i<3;i++){
      const x=i===0?-.54:i===1?.54:-.38,y=i===2?1.04:.35
      b.box(x,y,0,1.02,.69,1.37,i%2?0x685136:0x766448)
      for(const z of [-.69,.69]){
        for(const h of [-.27,.27])b.box(x,y+h,z,1.02,.1,.08,0x958265)
        b.box(x,y,z,.99,.084,.064,0x978366,0,0,.51)
      }
      for(const dx of [-.43,.43])b.box(x+dx,y,0,.08,.725,1.43,0x36342b)
    }
  }else if(k==='truck'){
    b.box(0,.64,0,2.12,.49,5.74,0x2a3030)
    b.box(0,1.49,-1.65,2.28,1.31,1.68,0x4e593d)
    b.use(GLASS).box(0,1.68,-1.65,2.33,.64,1.75,0x26353a)
    b.use(STEEL)
    b.box(0,2.09,-1.65,2.36,.11,1.82,0x596145)
    b.box(0,1.25,-2.47,2.29,.52,.85,0x565c3b)
    b.box(0,1.59,1,2.31,1.82,3.6,0x515448)
    b.box(0,2.46,1,1.98,.32,3.59,0x5b6050)
    b.box(0,1.75,2.818,1.9,1.44,.065,0x282e2b)
    b.box(0,1.03,2.85,2.3,.69,.087,0x50543d)
    for(const s of [-1,1]){
      b.box(s*.77,1.23,-2.91,.33,.183,.06,0xcebc8a)
      for(const z of [-1.99,.97,2.08]){
        b.tube(s*1.06,.52,z,.54,.39,0x202421,1,12,0,0,PI/2)
        b.tube(s*1.258,.52,z,.263,.084,0x494b42,1,12,0,0,PI/2)
      }
      for(let j=0;j<4;j++)b.box(s*1.17,1.76,-.53+j, .031,1.54,.06,0x363b36)
    }
    b.box(0,1.18,-2.918,.85,.44,.04,0x212823)
  }
}


function building(b,k,r,lights){
  const [,w,d,roof]=types[k],church=k==='chapel',barn=k==='barn',h=church?5.6:roof-w*.20
  const stucco=[0xd1b891,0xc7baa4,0xb78f70,0xb3a489][Math.floor(r()*4)]
  const wall=church?0xd9c7aa:barn?0x77503b:stucco
  const wood=0x503b2f, dark=0x302c29,glaze=0x29393e
  const tile=church?0x4c5659:[0x884d39,0x95523e,0x624c43,0x615554][Math.floor(r()*4)]
  b.use(STONE).box(0,-.4,0,w+.24,1.67,d+.26,0x766f62)
  b.use(barn?PLANK:PLASTER).solid(0,h*.5,0,w,h,d,wall)
  if(!barn)b.use(STONE).box(0,.43,0,w+.12,.62,d+.12,0x948c80)
  for(let s of [-1,1]){
    b.use(church?ROCK:PLANK)
    for(let t of [-1,1])b.box(s*w/2,h*.5,t*d/2,.18,h,.18,church?0x93816b:wood)
    if(barn)for(let i=-w/2+.34;i<w/2;i+=.38)b.box(i,h*.5,s*d*.5,.043,h,.048,0x423025)
    b.box(0,h-.14,s*d*.5,w,.16,.119,wood)
    b.box(s*w*.5,h*.5,0,.076,.11,d,barn?0x34261c:wall)
    const slope=church?.64:.425, rise=w*.5*Math.tan(slope),len=(w*.5+.54)/Math.cos(slope)
    const peak=h+rise
    b.use(barn?PLANK:PLASTER)
    if(s===1)b.tri(-w*.5,h,d*.5,w*.5,h,d*.5,0,peak,d*.5,wall)
    else b.tri(w*.5,h,-d*.5,-w*.5,h,-d*.5,0,peak,-d*.5,wall)
    b.use(church||tile===0x615554?SLATE:TILE)
    b.box(s*(w*.25+.27),peak-rise*.5-.27*Math.tan(slope),0,len,.18,d+1.05,tile,0,0,-s*slope)
    b.use(PLANK)
    b.box(s*(w*.5+.48),h-.271,0,.12,.245,d+1.16,wood)
    b.box(s*(w*.25+.25),peak-rise*.5-.07,d*.5+.564,len,.24,.113,wood,0,0,-s*slope)
    if(!church){
      const front=s*(d*.5+.07)
      b.box(0,h+.37,front,.58,.64,.075,0x493629)
      b.use(GLASS).box(0,h+.37,front+s*.05,.46,.55,.04,0x2e383e)
      b.use(PLANK)
      for(let k=0;k<3;k++)b.box(0,h+.216+k*.147,front+s*.115,.51,.07,.105,0x684836,-s*.35)
      if(w>5)for(const t of [-1,1]){
        b.box(t*.97,h+.5,front,.112,1.54,.136,wood,0,0,-t*.97)
      }
    }
    // Window recesses and shutters.
    for(let zz=-d*.5+1.4;zz<d*.5-.6;zz+=2.58){
      const y=church?2.39:1.88,sh=church?2.48:1.29
      b.box(s*(w*.5+.04),y,zz,.133,sh+.18,1.16,wood)
      const lit=r()<.19
      b.use(lit?LAMP:GLASS).box(s*(w*.5+.11),y,zz,.09,sh,.98,lit?0xeaa860:glaze)
      b.use(PLANK)
      b.box(s*(w*.5+.165),y,zz,.04,sh,.067,wood)
      b.box(s*(w*.5+.175),y+.13,zz,.04,.05,1.04,wood)
      b.box(s*(w*.5+.1),y-sh*.5-.035,zz,.28,.114,1.32,church?0xc4b79e:wood)
    }
    if(w>5.2)for(const t of [-1,1]){
      const x=t*w*.31,z=s*(d*.5+.04),y=church?2.64:2.01
      b.box(x,y,z,1.34,1.69,.11,wood)
      const lit=r()<.27
      b.use(lit?LAMP:GLASS).box(x,y,z+s*.071,1.12,1.42,.072,lit?0xf4ad66:glaze)
      b.use(PLANK)
      b.box(x,y,z+s*.118,.075,1.43,.042,wood)
      b.box(x,y+.135,z+s*.119,1.19,.068,.04,wood)
      for(const dx of [-1,1]){
        if(church){
          b.use(ROCK).box(x+dx*.64,y,z+s*.08,.14,1.62,.148,0xbcab90)
          continue
        }
        const sx=x+dx*.86
        const color=stucco===0xb78f70?0x49615c:stucco===0xc7baa4?0x674436:0x596050
        b.box(sx,y,z+s*.064,.429,1.64,.095,color)
        for(const yy of [-.6,.6])b.box(sx,y+yy,z+s*.129,.42,.101,.064,tint(color,.7))
        b.box(sx,y,z+s*.131,.074,1.24,.052,tint(color,.82),0,0,dx*.255)
      }
      b.use(ROCK).box(x,y-.851,z+s*.075,1.55,.138,.36,0xb0a188)
      b.use(PLANK)
    }
  }
  b.use(ROCK).box(0,h+w*.5*Math.tan(church?.64:.425)+.059,0,.18,.15,d+1.16,tint(tile,1.18))
  const dw=barn?3.47:church?1.64:1.13,dh=barn?3.17:2.36
  b.use(PLANK).box(0,dh*.5,d*.5+.09,dw+.27,dh+.18,.18,dark)
  b.box(0,dh*.5,d*.5+.194,dw,dh,.08,church?0x71432a:wood)
  for(let x=-dw/2+.14;x<dw/2;x+=.155)b.box(x,dh*.5,d*.5+.237,.014,dh,.02,0x342a22)
  for(const y of [.37,dh-.21])b.box(0,y,d*.5+.25,dw,.094,.051,dark)
  if(!church){
    b.use(STEEL).box(.425,1.13,d*.5+.276,.08,.23,.043,0x3f3830)
    b.box(.37,1.16,d*.5+.32,.17,.045,.071,0xb29461)
    b.use(PLANK).box(0,dh+.12,d*.5+.14,dw+.47,.146,.35,0x604939)
  }
  b.use(ROCK).box(0,.05,d*.5+.24,dw+.35,.33,.58,0x9a8773)
  if(!church){
    b.use(STONE,.52).box(-w*.28,h+.73,-d*.28,.64,2.66,.67,0x835a48)
    b.box(-w*.28,h+2.01,-d*.28,.77,.165,.78,0x9c8067)
  }else{
    chapelFront(b,d*.5,dh,lights)
    b.use(PLASTER).box(0,6.12,3.37,2.95,8.25,2.93,0xcaba9d)
    b.box(0,8.4,3.37,3.21,.28,3.21,0x847864)
    b.box(0,10.63,3.37,2.86,2.28,2.86,0xdac6a7)
    for(const s of [-1,1]){
      b.box(s*1.44,10.68,3.37,.1,1.54,1.09,0x363735)
      b.box(0,10.68,3.37+s*1.438,1.08,1.54,.102,0x363735)
      b.use(PLANK)
      for(let j=0;j<6;j++){
        b.box(s*1.515,10.03+j*.24,3.37,.1,.091,1.1,0x605243,0,0,-s*.3)
        b.box(0,10.03+j*.24,3.37+s*1.52,1.12,.091,.101,0x645447,s*.3)
      }
      b.use(ROCK)
    }
    b.use(SLATE).box(0,11.78,3.37,3.34,.22,3.34,0x3e4848)
    b.tube(0,13.78,3.37,2.27,4.16,0x485259,.019,4,0,PI*.25)
    b.use(STEEL).tube(0,16.18,3.37,.052,1.26,0x292b26)
    b.box(0,16.48,3.37,.7,.083,.1,0x292b26)
  }
}
function chapelFront(b,z,lintel,lights){
  const iron=0x363632,stone=0xc0b199
  // A rounded fanlight, individually cut stones and raised forged hinges.
  b.use(PLANK).tube(0,lintel,z+.12,.912,.18,0x3d2f26,1,24,PI/2)
  b.use(GLASS).tube(0,lintel,z+.144,.78,.151,0x303e3e,1,24,PI/2)
  b.use(ROCK).box(0,.122,z+.285,2.22,.211,.63,0xaa9d89)
  for(const side of [-1,1]){
    for(let j=0;j<6;j++){
      const k=(lintel-.22)/6
      b.box(side*.99,.22+(j+.5)*k,z+.15,.293,k-.011,.34-(j%3)*.014,tint(stone,.87+(j%4)*.039))
    }
    b.box(side*.99,lintel,z+.175,.373,.177,.355,0xdacdb8)
  }
  for(let j=0;j<=12;j++){
    const theta=(j+.5)*PI/13
    b.box(Math.cos(theta)*.99,lintel+Math.sin(theta)*.99,z+.155,.32+(j===6?.11:0),.237,j===6?.413:.329,tint(stone,.9+(j%3)*.065),0,0,theta)
  }
  b.use(PLANK).box(0,lintel,z+.234,1.72,.114,.106,0x422e22)
  b.use(STEEL)
  for(let j=1;j<6;j++){
    const t=PI*j/6
    b.rod(0,lintel,z+.24,Math.cos(t)*.79,lintel+Math.sin(t)*.79,z+.24,.018,iron,1,5)
  }
  for(const s of [-1,1]){
    for(const y of [.57,1.92]){
      b.box(.581*s,y,z+.27,.515,.087,.035,iron)
      b.box(.254*s,y,z+.27,.107,.112,.038,iron,0,0,.785)
      for(const pos of [.26,.477,.694])b.oval(s*pos,y,z+.29,.023,.024,.011,0x8d7c5b)
    }
    b.box(s*.116,1.14,z+.256,.13,.275,.034,iron)
    b.tube(s*.116,1.19,z+.31,.039,.096,0xa48b55,1,10,PI/2)
    b.rod(s*.116,1.19,z+.361,s*.116,1.026,z+.361,.024,0xa78651)
  }
  b.box(0,1.27,z+.246,.02,2.17,.026,0x1c1c18)
  // Local warm light on the sheltered side of the court.
  const lx=1.338,ly=1.93,lz=z+.365
  b.box(lx,ly+.08,z+.07,.176,.356,.151,iron)
  b.box(lx,ly+.224,z+.216,.058,.059,.41,iron)
  b.tube(lx,ly+.158,lz,.191,.133,iron,.31,6)
  b.tube(lx,ly-.174,lz,.097,.105,iron,1.51,6)
  b.use(LAMP).tube(lx,ly-.011,lz,.123,.253,0xffb559,1,6)
  for(const j of [-1,1])b.use(STEEL).box(lx+j*.079,ly,lz+.096,.017,.263,.022,iron)
  lights.push(new T.Vector3(lx,ly,lz).applyMatrix4(b.location))
  b.use(ROCK).tube(0,4.59,z+.059,.743,.23,0xc8bca7,1,24,PI/2)
  b.use(GLASS).tube(0,4.59,z+.17,.625,.083,0x26373a,1,24,PI/2)
  for(let j=0;j<6;j++)b.use(PLANK).box(0,4.59,z+.234,1.251,.061,.062,0x5d5041,0,0,j*PI/6)
  b.use(ROCK).tube(0,4.59,z+.25,.153,.074,0xb4966d,1,12,PI/2)
}
