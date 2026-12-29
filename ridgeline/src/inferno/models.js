import {Matrix4,Uint8BufferAttribute} from 'three'
import {Batch} from '../mesh.js'
import {carrier,carrierCupola} from '../scenery.js'
import {slopeMatrix} from '../vehicle-ground.js'

// Mobile geometry has the same colours in both renderers. The carrier's
// static material selectors are unnecessary on the mobile shader.
class Hull extends Batch{
  use(){return this}
}
const sides=[-1,1],half=Math.PI/2
const steel=0x343938,rubber=0x232526,glass=0x20303b
const colours=[
  {plate:0x586a53,edge:0x839075,band:0x45dbc5},
  {plate:0x785f48,edge:0xa18865,band:0xff633b}
]

// Join chamfered cross sections for the glacis, turret cheeks and bustle.
function plates(b,sections){
  let row
  for(const [x,y,nose,rear,cut,c] of sections){
    const next=[[-x+cut,y,nose],[x-cut,y,nose],[x,y,nose+cut],[x,y,rear-cut],
      [x-cut,y,rear],[-x+cut,y,rear],[-x,y,rear-cut],[-x,y,nose+cut]]
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      if(row){
        b.tri(...row[i],...next[i],...next[j],c)
        b.tri(...row[i],...next[j],...row[j],c)
      }else b.tri(0,y,0,...next[i],...next[j],steel)
    }
    row=next
  }
  for(let i=0;i<8;i++)b.tri(0,row[i][1],0,...row[(i+1)%8],...row[i],sections[sections.length-1][5])
}
function tank(b,{plate,edge,band},high){
  plates(b,[
    [1.14,.38,-2.76,3,.21],[1.63,1.04,-3.35,3.31,.23,steel],
    [1.67,1.24,-3.3,3.28,.17,plate],[1.49,1.64,-1.93,3.02,.26,edge]
  ])
  for(const s of sides){
    // Lower track, raised sprockets, road wheels and sectional side armour.
    b.box(s*1.4,.11,0,.62,.19,5.17,rubber)
    b.box(s*1.4,.91,0,.62,.15,6.03,rubber)
    for(const d of sides)b.box(s*1.4,.36,d*2.83,.62,.17,.95,0x282a28,-d*.78)
    for(let i=0;i<8;i++){
      const z=(i-3.5)*.824,y=i===0||i===7?.63:.5
      b.tube(s*1.41,y,z,.379,.53,rubber,1,10,0,0,half)
      b.tube(s*1.676,y,z,.298,.05,plate,1,9,0,0,half)
      if(high)b.tube(s*1.719,y,z,.127,.047,steel,1,8,0,0,half)
      b.box(s*1.677,1.063,z,.16,.627,.797,i===1?band:plate)
      if(high)b.box(s*1.756,1.269,z,.055,.081,.31,edge)
    }
    b.box(s*1.5,1.389,0,.5,.089,6.54,edge)
    b.box(s*1.21,1.263,-3.314,.39,.112,.048,0xe7dfb4)
    b.box(s*1.26,1.214,3.314,.28,.141,.03,0xcc4224)
    b.box(s*.89,1.542,-2.45,.33,.047,1.19,band,-.286)
  }
  for(let i=0;i<7;i++)b.box(0,1.659,2+i*.139,1.75,.045,.079,steel)
}
function turret(b,{plate,edge,band},high){
  b.tube(0,1.7,0,1.09,.2,steel,1,12)
  plates(b,[
    [1.19,1.75,-1.58,1.67,.38],[1.46,2.12,-2.07,1.97,.58,plate],
    [1.26,2.53,-1.47,1.7,.52,edge]
  ])
  b.box(0,2.19,-1.84,.79,.55,.65,plate,.12)
  b.rod(0,2.2,-2,0,2.2,-5.97,.169,plate,.69,10)
  for(const [z,r,l,col] of [[-2.25,.227,.43,steel],[-3.61,.215,.76,edge],
    [-4.09,.169,.1,steel],[-5.89,.158,.319,steel],[-6.054,.085,.018,0x101215]])
    b.tube(0,2.2,z,r,l,col,1,10,half)
  for(const s of sides){
    b.box(s*1.394,2.174,.38,.106,.27,.67,band)
    b.tube(.58*s,2.569,.22,.382,.119,plate,1,10)
    b.box(s*.61,2.598,-.53,.368,.227,.272,plate)
    b.box(s*.61,2.624,-.673,.29,.11,.031,glass)
    if(high)for(let i=0;i<4;i++)b.rod(s*1.33,2.15,-.85+i*.17,s*1.59,2.43,-1.06+i*.17,.071,steel,1,6)
  }
  b.rod(.99,2.337,1.22,1.1,3.89,1.53,.026,steel,.5,5)
  b.box(0,2.249,1.975,1.73,.24,.05,band)
}
function apc(b,{band},high){
  carrier(b,null,false)
  for(const s of sides){
    b.box(s*1.634,1.339,.748,.035,.21,1.39,band)
    b.box(s*.61,1.623,-2.811,.45,.051,.66,band,-.359)
    b.box(s*.6,1.045,3.217,.21,.59,.027,band)
    if(high)for(let j=0;j<4;j++)b.box(s*1.627,1.396,(j-1.5)*1.5,.044,.06,.314,steel)
  }
  b.rod(.99,1.95,2,.99,3.61,2.12,.026,steel,.53,5)
}
function cupola(b,{band}){
  b.at(0,0,.46)
  carrierCupola(b)
  b.box(.22,2.488,-.756,.206,.074,.03,glass)
  b.tube(0,2.308,-.46,.647,.09,band,.954,10)
}
function mg(b,{plate,edge,band}){
  for(const s of sides){
    b.rod(0,.865,0,s*.62,.05,.58,.062,steel)
    b.box(s*.62,.057,.58,.21,.095,.26,steel)
    b.box(s*.53,.18,-.53,.52,.36,.458,plate)
    b.box(s*.53,.354,-.53,.568,.06,.47,edge)
    b.box(s*.53,.22,-.759,.34,.09,.025,band)
  }
  b.rod(0,.865,0,0,.05,-.78,.062,steel)
  b.tube(0,.857,0,.145,.718,plate,1,9)
  b.tube(0,1.148,0,.22,.085,steel)
}
function gun(b,{plate,edge,band}){
  b.box(0,1.31,0,.213,.324,.697,steel)
  b.rod(0,1.4,-.29,0,1.4,-1.25,.073,rubber,.72,8)
  b.tube(0,1.4,-1.212,.079,.18,steel,1,8,half)
  b.box(-.252,1.319,0,.31,.29,.449,plate)
  b.box(.185,1.558,-.139,.19,.19,.216,glass)
  for(const s of sides){
    b.box(s*.335,1.333,-.317,.477,.495,.094,edge,0,-s*.19)
    b.box(s*.335,1.21,-.374,.425,.11,.035,band,0,-s*.19)
    b.rod(s*.133,1.2,.365,s*.133,1.473,.365,.034,steel)
  }
}
function heli(b,{plate,edge,band},high){
  b.oval(0,0,-.44,1.23,1.215,3.18,plate,true)
  b.oval(0,.286,-1.955,1.094,.94,1.444,glass,true)
  b.rod(0,1.195,-1.91,0,1.029,-2.871,.061,edge)
  b.rod(0,1.029,-2.871,0,.491,-3.369,.061,edge)
  b.rod(0,.491,-3.369,0,.014,-3.399,.061,edge)
  b.rod(0,.15,1.45,0,.846,7.353,.71,plate,.269,10)
  b.box(0,1.29,7.118,.156,2.2,.846,edge,.38)
  b.box(0,.967,5.52,3.386,.102,.656,plate)
  b.box(0,.729,6.162,.604,.607,.423,band,.12)
  b.tube(0,1.477,0,.137,.87,steel)
  b.oval(0,-.871,-2.12,.31,.321,.36,steel)
  for(const s of sides){
    b.rod(s*.906,-.152,-2.639,s*.943,.65,-2.485,.057,plate)
    b.rod(s*.943,.65,-2.485,s*.59,1.069,-2.087,.057,plate)
    b.rod(s*.621,.854,-.75,s*.621,.853,1.97,.393,edge,.94,9)
    b.rod(s*.62,.859,1.74,s*.62,.88,2.19,.297,rubber,.88,9)
    b.box(s*1.125,.159,-.274,.258,.77,1.251,glass)
    b.box(s*1.254,.112,-.239,.072,.968,.09,edge)
    b.box(s*1.159,-.41,-.287,.184,.201,1.226,band)
    b.box(s*1.586,-.26,.886,1.777,.16,.971,plate,.03,0,-s*.09)
    b.box(s*2.012,-.377,.906,.146,.31,.664,plate)
    b.rod(s*2.012,-.639,-.173,s*2.012,-.639,1.662,.26,steel,1,9)
    b.tube(s*2.012,-.639,.918,.273,.292,band,1,9,half)
    if(high)for(let i=0;i<6;i++){
      const a=i*Math.PI/3
      b.tube(s*2.012+.159*Math.cos(a),-.639+.159*Math.sin(a),-.184,.054,.033,0x161916,1,6,half)
    }
    b.rod(s*1.157,-1.342,-1.68,s*1.157,-1.342,1.224,.064,steel)
    b.rod(s*1.157,-1.342,-1.68,s*1.157,-1.194,-1.981,.064,steel)
    for(const z of [-1.06,.769])b.rod(s*.579,-.614,z,s*1.157,-1.341,z,.059,steel)
  }
}
function rotor(b){
  b.tube(0,0,0,.348,.141,steel,1,8)
  for(const yaw of [0,half,Math.PI,-half]){
    b.at(0,0,0,yaw)
    b.rod(0,0,0,0,0,-1,.085,steel)
    b.box(0,0,-3.69,.282,.056,5.917,rubber,.008,0,.08)
    b.box(0,.024,-6.669,.28,.057,.228,0xd8bb79)
  }
}
function tail(b){
  b.tube(0,0,0,.087,.39,steel,1,6,0,0,half)
  for(const a of [0,half])b.box(.16,0,0,.067,.145,2.286,rubber,a)
}

const body={tank,apc,heli,mg},mount={tank:turret,apc:cupola,mg:gun}
function geometry(make,f,wreck,high){
  const b=new Hull()
  make(b,colours[f],high)
  if(wreck)for(let i=0;i<b.colors.length;i+=3){
    const ash=.063+b.colors[i]*.165
    b.colors[i]=ash*1.17;b.colors[i+1]=ash;b.colors[i+2]=ash*.92
  }
  const g=b.geometry()
  const heat=new Uint8Array(g.attributes.position.count).fill(wreck?123:54)
  return g.setAttribute('bodyHeat',new Uint8BufferAttribute(heat,1,true))
}

// The same scene pool feeds the software foreground pass and the WebGL
// scene. Resetting FieldEffects hides its old parts, including despawns.
const fleets=new WeakMap(),frames=new WeakMap()
function frame(v,ground){
  let pose=frames.get(v)
  if(!pose){pose={matrix:new Matrix4()};frames.set(v,pose)}
  const {x,y,z,yaw}=v,m=pose.matrix
  if(v.kind==='heli'){
    m.makeRotationY(-yaw)
    if(!v.hp)m.multiply(turn.makeRotationZ(v.crashed?1.17:.54))
    return m.setPosition(x,y,z)
  }
  if(pose.x!==x||pose.z!==z||pose.yaw!==yaw){
    pose.x=x;pose.z=z;pose.yaw=yaw
    const c=Math.cos(yaw),s=Math.sin(yaw)
    const slope=(dx,dz,d)=>(ground(x+dx*d,z+dz*d)-ground(x-dx*d,z-dz*d))/(2*d)
    const dx=slope(c,s,v.kind==='mg'?.55:1.34),dz=slope(-s,c,v.kind==='mg'?.55:2.35)
    m.copy(slopeMatrix({x,z,r:yaw/half,s:1},dx,dz))
  }
  return m.setPosition(x,y,z)
}
const turn=new Matrix4()
export function updateVehicles(sim,effects,clock){
  const vehicles=sim.battlefield?.vehicles
  if(!vehicles?.length)return
  let fleet=fleets.get(effects)
  if(!fleet){fleet=new Map();fleets.set(effects,fleet)}
  for(const variants of fleet.values())for(const pool of variants)if(pool)pool.used=0
  for(const v of vehicles){
    if(!v.active)continue
    const {kind,f}=v,wreck=!v.hp
    const chassis=frame(v,sim.world.height)
    function part(build){
      if(!fleet.has(build))fleet.set(build,[])
      const pool=fleet.get(build)[f*2+Number(wreck)]??={used:0,parts:[],build:high=>geometry(build,f,wreck,high)}
      const mesh=effects.part(pool.parts,pool.used++,pool.build)
      mesh.matrixAutoUpdate=false
      mesh.matrixWorldNeedsUpdate=true
      return mesh.matrix.copy(chassis)
    }
    effects.solids.visible=true
    part(body[kind])
    if(kind==='heli'){
      if(v.crashed)continue
      part(rotor).multiply(turn.makeRotationY(clock*19.3).setPosition(0,1.924,0))
      part(tail).multiply(turn.makeRotationX(clock*49).setPosition(.152,1.376,7.165))
    }else{
      const pivot=kind==='apc'?-.46:0
      const top=part(mount[kind]).multiply(turn.makeRotationY(v.yaw-v.turret).setPosition(0,0,pivot))
      if(wreck)top.multiply(turn.makeRotationX(kind==='mg'?-.54:-.15))
    }
  }
}
