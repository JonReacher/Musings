import {hasVillage,buildVillage} from './canal-village.js'
// Rendering and collision use the same seeded geometry, including the
// rotations of irregular rocks. Foliage and decorative grass stay permeable.
import * as T from 'three'
import {fieldTypes,height,isMission,PI,TAU,types,rng} from './world.js'
import {isTheaterProp,passable} from './theater.js'
import {europeBuilding} from './europe.js'
import {streetProp} from './street-props.js'
import {spalls} from './street-wear.js'
import {regionalProp} from './regional-props.js'
import {finish} from './finish.js'
import {streetFittings} from './high/streets.js'
import {regionalFittings} from './high/regional.js'
import {interior} from './interiors.js'
import {villageProp} from './village.js'
import {sandstone} from './desert.js'
import {masonry,postLevel} from './wall-ground.js'
import {tint} from './mesh.js'
import {previewJeep} from './jeep-model.js'
import {wheelSpecs} from './vehicle-ground.js'
import {meshGround,placement,localGround} from './grounding.js'
import {alpineTrim,glazing} from './high/alpine.js'
import {carrierTrim,logisticsTruck} from './high/vehicles.js'
import {rails,stonework,supplies} from './high/cover.js'
import {trunk,shrub,fissures} from './high/nature.js'

export const BARK=0,ROCK=1,PLANK=2,PLASTER=3,STONE=4,TILE=5,SLATE=6
export const FLAT=-1,GLASS=-2,LAMP=-3,STEEL=-4,BEAM=-5
// Use the same UVs as LAMP, with a separate thermal response for the glass.
export const LIT_GLASS=-3.25
// Visual finishes only. Keep STEEL as the surface for impact sounds.
export const CARGO=-6,FLAP=-7,TAILGATE=-8,LASHING=-9
export const CARDON=-10

// A private stream per prop. Inserting a fire or changing detail must
// not rotate old trees, alter rocks or change the next room.
function variation(seed,x,z){
  return rng(seed^Math.imul(Math.round(x*100),73856093)^Math.imul(Math.round(z*100),19349663))
}
export function populate(map,random,tile,trees=[],bushes=[],lights=[],showJeeps=true){
  const terrain=map.terrain,ground=isMission(map)?meshGround(terrain):null
  if(hasVillage(map))buildVillage(tile,map)
  for(const o of map.items){
    const {k,x,z,s}=o
    const fit=ground?placement(o,ground):null
    const y=fit?.y??(terrain?.height??height)(x,z)
    const profile=ground&&localGround(o,y,ground)
    const batch=tile(x,z,k,o,y).use(FLAT).at(x,y,z,-o.r*PI*.5,s)
    if(fit?.matrix)batch.location.copy(fit.matrix)
    if(k==='jeep'){
      if(showJeeps&&!batch.collision)previewJeep(batch.use(STEEL),fit)
      continue
    }
    if(isTheaterProp(k)){
      if(batch.collision&&passable(k))continue
      const rand=variation(map.seed,x,z)
      // Pack decoration belongs to the map. Local mesh detail belongs to
      // the display and must never be used for ballistics or placements.
      const region=map.theater?.region??'europe',decorated=map.theater?.detail!=='basic'
      if(europeBuilding(batch,o,decorated,region,rand)){
        if(o.plan)interior(tile(x,z,'interior').at(x,y,z,-o.r*PI*.5,s),o,decorated)
      }else if(streetProp(batch,k,rand,decorated,profile)){
        if(k==='rubble'&&region==='europe'&&decorated&&!batch.collision)spalls(batch.fine(),rand,profile)
        if(batch.high)streetFittings(batch,k,rand,profile,decorated)
      }else{
        regionalProp(batch,o,rand,decorated,region,profile)
        if(batch.high)regionalFittings(batch,k,rand,region,profile,decorated)
      }
      continue
    }
    if(map.version>=4&&map.theater?.detail==='high'&&!batch.collision&&fieldTypes[k]?.[3]){
      // Work on the trim batch before the village kit applies any of
      // its room-local transforms. Inspector batches can be their own trim.
      finish(batch.fine(),o,variation(map.seed,x,z),map.theater.region,fit,profile)
      batch.use(FLAT)
    }
    if(villageProp(batch,o,random,profile,fit?.skirt)){
      if(o.plan)interior(tile(x,z,'interior').at(x,y,z,-o.r*PI*.5,s),o)
      continue
    }
    if(k==='fir'){
      trees.push({x,y,z,s,angle:random()*PI})
      // The High crown includes the upper trunk. Let the 3D trunk taper
      // into it so an opaque pole cannot stand in front of the needles.
      const stem=batch.stems??batch
      if(stem!==batch)stem.location.copy(batch.location)
      stem.use(BARK).rod(0,-.59,0,0,batch.high?3.71:7.01,0,.323,0x735d4c,.48,8,true)
      for(let i=0;i<2;i++){
        const h=2+random()*(batch.high?1.58:3),az=random()*TAU
        batch.fine().use(BARK).rod(0,h,0,.62*Math.cos(az),h+.13,.62*Math.sin(az),.055,0x513d2d,.3,4,true)
      }
      if(batch.high)trunk(batch,profile)
    }
    if(k==='bush'){
      bushes.push(o)
      if(batch.high)shrub(batch,profile)
    }
    if(k==='rock')boulder(batch,random,terrain,profile)
    if(k==='armor')carrier(batch,fit)
    if(['wall','fence','crate','truck'].includes(k))prop(batch,k,random,k==='truck'?fit:profile)
    if(['chapel','cabin','barn','shed'].includes(k))building(batch,k,random,lights,fit?.skirt)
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
function boulder(b,r,terrain,fit){
  const arid=terrain?.arid
  const palette=arid?[0x9e785f,0x977664,0xb2937b,0x8e6653]:[0x9c9689,0x7e8074,0x7d817e,0xa39986]
  const col=palette[Math.floor(r()*4)]
  b.use(ROCK)
  const far=b.high&&b.distant?.()
  const e=b.location.elements,seed=Math.floor((Math.abs(e[12])+71)%6)
  const rx=.06+r()*.27,ry=r()*2,rz=.13+r()*.26
  if(arid&&e[5]>4){
    // Keep the cliff beds nearly horizontal and break the skyline with
    // offset shoulders. Retain the original cover on the playable tracks.
    const kind=Math.floor(Math.abs(e[12]*7+e[14]*13))%24
    b.put(sandstone(kind),0,.43,0,1.84,1.95,1.53,col,rx*.34,ry,rz*.27)
    b.put(sandstone((kind+7)%24),.91,.08,.63,1.03,1.34,.96,tint(col,.87),-.11,.31,.18)
    b.put(sandstone((kind+13)%24),-.78,.17,-.71,.99,1.56,.92,tint(col,.96),.13,.8,-.09)
    if(far){
      far.put(sandstone(kind,true),0,.43,0,1.84,1.95,1.53,col,rx*.34,ry,rz*.27)
      far.put(sandstone((kind+7)%24,true),.91,.08,.63,1.03,1.34,.96,tint(col,.87),-.11,.31,.18)
      far.put(sandstone((kind+13)%24,true),-.78,.17,-.71,.99,1.56,.92,tint(col,.96),.13,.8,-.09)
    }
  }else{
    const shape=(i,main=false)=>b.high?fissures(outcrop(i),i,arid,main):outcrop(i)
    b.put(shape(seed,true),0,.49,0,1.88,1.94,1.51,col,rx,ry,rz)
    b.put(shape((seed+1)%6),.91,.31,.63,1.03,1.23,.96,tint(col,.88),.15,.31,.63)
    b.put(shape((seed+3)%6),-.78,.17,-.71,.99,1.42,.92,tint(col,.95),.4,.8,.1)
    if(far){
      far.put(shape(seed),0,.49,0,1.88,1.94,1.51,col,rx,ry,rz)
      far.oval(.91,.31,.63,1.03,1.23,.96,tint(col,.88),false,.15,.31,.63)
      far.oval(-.78,.17,-.71,.99,1.42,.92,tint(col,.95),false,.4,.8,.1)
    }
  }
  for(let i=0;i<6;i++){
    const a=r()*TAU,x=Math.sin(a)*1.7,z=Math.cos(a)*1.64
    // Seat loose stones individually. Siesta's authored outcrops keep
    // their top edge of cover and stretch the foot to the downhill side.
    const ground=arid?(terrain.height(e[12]+x*e[0]+z*e[8],e[14]+x*e[2]+z*e[10])-e[13])/e[5]:0
    const w=.15+r()*.35,h=.14+r()*.4
    const sink=Math.max(0,.04-ground-h*.72)*.5
    b.oval(x,.04+(fit?fit(x,z):-sink),z,w,h+sink,.22+r()*.39,tint(col,.7+r()*.5))
  }
  b.use(FLAT)
}

function prop(b,k,r,fit){
  if(k==='fence'){
    b.use(PLANK)
    const levels=[]
    for(let x=-3;x<=3;x+=1.5){
      const y=postLevel(fit,x)
      levels.push(y)
      b.box(x,y+.4,0,.13,1.62,.16,0x615344)
    }
    if(levels.every(y=>y===0)){
      for(const h of [.44,.88])b.box(0,h,-.08,6.08,.205,.085,0x715d49)
    }else for(let i=0;i<4;i++){
      const a=levels[i],dy=levels[i+1]-a,len=Math.hypot(1.5,dy)
      for(const h of [.44,.88])b.box((i-1.5)*1.5,a+dy/2+h,-.08,
        len+.08,.205*1.5/len,.085,0x715d49,0,0,Math.atan2(dy,1.5))
    }
    if(b.high)rails(b,levels)
  }else if(k==='wall'){
    b.use(STONE)
    const {runs,caps}=masonry(fit)
    for(const {left,right,y,drop} of runs)
      b.solid((left+right)/2,y+.426-drop/2,0,right-left,1.876+drop,.564,0x908675)
    for(const {x,y} of caps)b.use(ROCK).box(x,y+1.429,0,.854,.154,.661,tint(0x998f7d,.9+r()*.17))
    if(b.high)stonework(b,runs)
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
      if(b.high)supplies(b,x,y,i===2)
    }
  }else if(k==='truck'){
    b.box(0,.64,0,2.12,.49,5.74,0x2a3030)
    b.box(0,1.49,-1.65,2.28,1.31,1.68,0x48584a)
    b.use(GLASS).box(0,1.68,-1.65,2.33,.64,1.75,0x26353a)
    b.use(STEEL)
    b.box(0,2.09,-1.65,2.36,.11,1.82,0x516057)
    b.box(0,1.25,-2.47,2.29,.52,.85,0x48594e)
    b.use(STEEL,1,CARGO).box(0,1.59,1,2.31,1.82,3.6,0x515448)
    b.box(0,2.46,1,1.98,.32,3.59,0x5b6050)
    b.use(STEEL,1,FLAP).box(0,1.75,2.818,1.9,1.44,.065,0x282e2b)
    b.use(STEEL,1,TAILGATE).box(0,1.03,2.85,2.3,.69,.087,0x48554a)
    b.use(STEEL)
    const {track,axles,radius,width}=wheelSpecs.truck
    let wheel=0
    for(const s of [-1,1]){
      b.box(s*.77,1.23,-2.91,.33,.183,.06,0xc1b491)
      for(const z of axles){
        const h=fit?.wheels[wheel++]??.52
        if(h<.36)b.rod(s*.86,.62,z,s*track,h,z,.095,0x292e2e)
        b.tube(s*track,h,z,radius,width,0x202421,1,12,0,0,PI/2)
        b.tube(s*1.258,h,z,.263,.084,0x494b42,1,12,0,0,PI/2)
      }
      b.use(STEEL,1,LASHING)
      for(let j=0;j<4;j++)b.box(s*1.17,1.76,-.53+j, .031,1.54,.06,0x363b36)
      b.use(STEEL)
    }
    b.box(0,1.18,-2.918,.85,.44,.04,0x212823)
    if(b.high)logisticsTruck(b,fit)
  }
}

// The sloped plates are shared by collision, scenery and the charred
// overlay. Each horizontal profile runs from the nose (-Z) to the ramp.
export function carrierHull(b,burnt=false,cupola=true){
  const plate=burnt?0x282325:0x596d67,trim=burnt?0x342e2b:0x657e75
  const panel=(a,c,d,e,color)=>{
    b.tri(...a,...c,...d,color)
    b.tri(...a,...d,...e,color)
  }
  const ring=(x,y,f,r)=>[[-x,y,f],[x,y,f],[x,y,r],[-x,y,r]]
  let row=ring(1.08,.48,-2.69,2.97)
  panel(...row,0x303630)
  for(const [next,color] of [[ring(1.56,1.15,-3.23,3.16),burnt?0x232123:0x424b40],
    [ring(1.56,1.47,-3.19,3.1),plate],[ring(1.205,1.95,-1.91,2.88),trim]]){
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      panel(row[i],next[i],next[j],row[j],color)
    }
    row=next
  }
  panel(...row.reverse(),plate)
  if(cupola)carrierCupola(b,burnt)
}
export function carrierCupola(b,burnt=false){
  const plate=burnt?0x282325:0x596d67,trim=burnt?0x342e2b:0x657e75
  // Low closed cupola, sensor hood and commander's hatch.
  b.tube(0,1.98,-.46,.79,.115,0x353c34,1,12)
  b.tube(0,2.195,-.46,.706,.36,plate,.77,10)
  b.tube(0,2.39,-.46,.446,.081,trim,1,12)
  b.box(.22,2.464,-.57,.26,.172,.35,plate)
  b.box(-.08,2.228,-1.11,.42,.28,.43,trim)
  b.rod(-.08,2.23,-1.27,-.08,2.28,-2.23,.091,0x2e3433,.84,8)
}
export function carrier(b,fit,cupola=true){
  b.use(STEEL)
  carrierHull(b,false,cupola)
  b.box(0,1.2,3.132,1.76,1.31,.092,0x424b40)
  b.box(0,1.2,3.186,1.52,1.12,.026,0x5a6453)
  b.box(0,1.452,3.202,.85,.16,.048,0x272e2b)
  b.box(0,1.452,3.227,.694,.078,.018,0x485655)
  b.box(0,.61,3.196,1.89,.148,.108,0x2f342e)
  if(cupola)b.use(GLASS).box(.22,2.488,-.756,.206,.074,.03,0x263739)
  const {track,axles,radius,width}=wheelSpecs.armor
  let wheel=0
  for(const s of [-1,1]){
    b.use(FLAT)
    for(const z of axles){
      const h=fit?.wheels[wheel++]??radius
      if(h<.44)b.rod(s*.95,.76,z,s*track,h,z,.13,0x292e2e)
      b.tube(s*track,h,z,radius,width,0x222521,1,12,0,0,PI/2)
      b.tube(s*1.573,h,z,.344,.086,0x505843,1,10,0,0,PI/2)
      b.box(s*1.607,h,z,.036,.202,.202,0x333a33,PI/4)
    }
    b.use(STEEL)
    for(let i=0;i<4;i++){
      const z=-2.25+i*1.5
      b.box(s*1.577,1.335,z,.09,.265,1.436,0x485245)
      if(i)b.box(s*1.389,1.714,z-.14,.082,.485,1.33,i===2?0x49605b:0x576d68,0,0,s*.637)
    }
    for(const z of [-1.13,-.869])b.box(s*1.431,1.745,z,.012,.319,.131,0xccc6a3,0,0,s*.637)
    b.box(s*.594,1.835,-2.34,.89,.073,.395,0x383e37,-.36)
    b.use(GLASS).box(s*.594,1.872,-2.356,.741,.048,.27,0x243038,-.36)
    b.use(STEEL).box(s*1.08,1.32,-3.201,.415,.174,.08,0x393f36)
    b.box(s*1.08,1.32,-3.24,.294,.092,.018,0xd2c6a4)
    b.box(s*1.154,1.3,3.138,.23,.126,.069,0xab4931)
    b.box(s*.56,.69,3.187,.305,.193,.122,0x333a32)
    b.box(s*.635,1.21,3.212,.084,.299,.044,0x393e36)
    b.box(s*.54,1.971,1.75,.86,.08,1.51,0x4d5746)
    for(let j=0;j<4;j++)b.box(s*.54,2.014,1.26+.31*j,.727,.037,.115,0x373f37)
  }
  if(b.high)carrierTrim(b,fit)
}


function building(b,k,r,lights,skirt=1.235){
  const [,w,d,roof]=types[k],church=k==='chapel',barn=k==='barn',h=church?5.6:roof-w*.20
  const stucco=[0xd1b891,0xc7baa4,0xb78f70,0xb3a489][Math.floor(r()*4)]
  const wall=church?0xd9c7aa:barn?0x77503b:stucco
  const wood=0x503b2f, dark=0x302c29,glaze=0x29393e
  const litPane=b.night?LIT_GLASS:LAMP
  const tile=church?0x4c5659:[0x884d39,0x95523e,0x624c43,0x615554][Math.floor(r()*4)]
  // Keep the top course at its original height. Only the stone below the
  // floor grows, so windows, trim and the roof stay at their authored scale.
  b.use(STONE).box(0,(.435-skirt)/2,0,w+.24,.435+skirt,d+.26,0x766f62)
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
      if(lit)b.night?.add(b,'window',s*(w*.5+.2),y,zz,s,0)
      b.use(lit?litPane:GLASS).box(s*(w*.5+.11),y,zz,.09,sh,.98,lit?0xeaa860:glaze)
      if(b.high)glazing(b,s*(w*.5+.161),y,zz,.98,sh,s*PI/2,lit,church)
      b.use(PLANK)
      b.box(s*(w*.5+.165),y,zz,.04,sh,.067,wood)
      b.box(s*(w*.5+.175),y+.13,zz,.04,.05,1.04,wood)
      b.box(s*(w*.5+.1),y-sh*.5-.035,zz,.28,.114,1.32,church?0xc4b79e:wood)
    }
    if(w>5.2)for(const t of [-1,1]){
      const x=t*w*.31,z=s*(d*.5+.04),y=church?2.64:2.01
      b.box(x,y,z,1.34,1.69,.11,wood)
      const lit=r()<.27
      if(lit)b.night?.add(b,'window',x,y,z+s*.18,0,s)
      b.use(lit?litPane:GLASS).box(x,y,z+s*.071,1.12,1.42,.072,lit?0xf4ad66:glaze)
      if(b.high)glazing(b,x,y,z+s*.114,1.12,1.42,s===1?0:PI,lit,church)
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
    b.night?.porch(b,dh+.44,d*.5)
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
  if(b.high)alpineTrim(b,k,w,d,h,wall,tile)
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
  b.night?.add(b,'lantern',lx,ly,lz)
  lights.push(new T.Vector3(lx,ly,lz).applyMatrix4(b.location))
  b.use(ROCK).tube(0,4.59,z+.059,.743,.23,0xc8bca7,1,24,PI/2)
  b.use(GLASS).tube(0,4.59,z+.17,.625,.083,0x26373a,1,24,PI/2)
  for(let j=0;j<6;j++)b.use(PLANK).box(0,4.59,z+.234,1.251,.061,.062,0x5d5041,0,0,j*PI/6)
  b.use(ROCK).tube(0,4.59,z+.25,.153,.074,0xb4966d,1,12,PI/2)
}
