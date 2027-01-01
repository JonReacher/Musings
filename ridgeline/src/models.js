import * as T from 'three'
import {PI,TAU,lerp,clamp} from './world.js'
import {tint} from './mesh.js'
import {Hardware,itemModel} from './weapon-models.js'
import {canister} from './weapons/canister.js'
import {finishHardware} from './high/gear.js'
import {braceTarget,setBipod} from './weapons/bipod.js'
import {flipSight} from './weapons/sights.js'
import {muzzleFlash,shapeFlash} from './flash.js'
import {Ejections} from './ejections.js'
import {KITS,TOOLS,weaponFor} from './kits.js'
import {ARMORY,braced} from './arsenal.js'
import {KNIFE_TIME} from './combat.js'

const steel=0x525957
const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}

// The same glass geometry is recognized by the software renderer. The GPU
// shades a low-contrast AR coating, with its sky reflection strongest off-axis.
function glass(rectangular=false){
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 st;varying vec3 eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        st=uv*2.-1.;
        eye=(-p.xyz)*mat3(modelViewMatrix);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec2 st;varying vec3 eye;
      void main(){
        vec3 ray=normalize(eye);
        float rim=smoothstep(.62,1.,length(st));
        float tilt=1.-ray.z;
        float band=abs(st.y-.26*st.x-.48+ray.x*.62);
        float sheen=(1.-smoothstep(.01,.34,band))*.35;
        vec3 sky=mix(vec3(.036,.09,.114),vec3(.32,.51,.56),smoothstep(-.44,.7,st.y));
        vec3 c=mix(sky,vec3(.09,.30,.35),rim)+vec3(.18,.275,.36)*sheen;
        gl_FragColor=vec4(c,.045+rim*.175+tilt*.78+sheen*(.12+tilt*.9));
      }`
  })
  mat.color=new T.Color(0x568f97)
  const lens=new T.Mesh(rectangular?new T.PlaneGeometry(.07,.053):new T.CircleGeometry(.035,48),mat)
  lens.renderOrder=1
  return lens
}
function emitter(){
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st;
      void main(){
        st=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 st;
      void main(){
        float r=length(st);
        float a=1.-smoothstep(.37,.57,r);
        float halo=.45*(1.-smoothstep(.17,1.,r));
        gl_FragColor=vec4(1.,.085+.28*a,.028+.08*a,min(1.,a+halo));
      }`
  })
  mat.color=new T.Color(0xff451c)
  const red=new T.Mesh(new T.CircleGeometry(.00129,16),mat)
  red.renderOrder=2
  return red
}

// Generate one indexed strip per panel. The duplicated UV seam is under the
// arm, but both sides use the same wrapped tangent so it lights continuously.
function loft(b,rows,n,layer,sample,color,closed=false){
  const first=b.positions.length/3
  const grid=rows.map((row,j)=>Array.from({length:n},(_,i)=>sample(row,TAU*i/n+PI/2,j)))
  const at=(j,i)=>grid[clamp(j,0,rows.length-1)][(i+n)%n]
  for(let j=0;j<rows.length;j++)for(let i=0;i<=n;i++){
    const p=at(j,i),normal=at(j,i+1).clone().sub(at(j,i-1))
    normal.cross(at(j+1,i).clone().sub(at(j-1,i))).normalize()
    const rgb=color(rows[j],i%n,j)
    b.positions.push(p.x,p.y,p.z)
    b.normals.push(normal.x,normal.y,normal.z)
    b.colors.push((rgb>>16)/255,(rgb>>8&255)/255,(rgb&255)/255)
    b.map(.14+.72*i/n,.1+.79*j/(rows.length-1),layer)
    if(i<n&&j+1<rows.length){
      const k=first+j*(n+1)+i
      b.indices.push(k,k+1,k+n+2,k,k+n+2,k+n+1)
    }
  }
  if(closed){
    const last=first+(rows.length-1)*(n+1)
    for(let i=1;i<n-1;i++)b.indices.push(first,first+i+1,first+i,last,last+i,last+i+1)
  }
  return (j,i,depth)=>{
    const k=3*(first+j*(n+1)+i)
    return new T.Vector3().fromArray(b.positions,k).addScaledVector(new T.Vector3().fromArray(b.normals,k),depth)
  }
}

const canvas=0x7c745b,suede=0x665f48,guard=0x444536,welt=0x36382e
// Transport the cross-section down a bent finger. Rows give the centre,
// width, optional thickness and colour of each successive knuckle.
function glovePart(b,rows,color,n=9,axis=[0,0,1]){
  const points=rows.map(row=>new T.Vector3().fromArray(row))
  let cross=new T.Vector3(...axis)
  const frames=points.map((p,j)=>{
    const dir=points[Math.min(j+1,points.length-1)].clone().sub(points[Math.max(0,j-1)]).normalize()
    const up=dir.clone().cross(cross).normalize()
    cross=up.clone().cross(dir)
    return [cross,up]
  })
  return loft(b,rows,n,5,(row,a,j)=>{
    const [x,y]=frames[j]
    return points[j].clone().addScaledVector(x,row[3]*Math.cos(a)).addScaledVector(y,(row[4]??row[3])*Math.sin(a))
  },row=>row[5]??color,true)
}

function stitching(b,path,r,color){
  for(let i=1;i<path.length;i++){
    const p=path[i-1],q=path[i]
    b.rod(p.x,p.y,p.z,q.x,q.y,q.z,r,color,1,5,true)
  }
}

// The face uses the same atlas inset and orientation as the field uniform.
function watch(b,center,forward,normal){
  const right=forward.clone().cross(normal)
  b.location.makeBasis(right,forward,normal).setPosition(center)
  b.finish(.65,.24)
  b.box(0,0,.002,.044,.051,.012,0x353930)
  b.box(0,0,.008,.04,.048,.006,0x484c3c)
  b.tube(0,0,.011,.023,.009,0x242a25,.965,24,PI/2)
  b.finish(.45,.3)
  b.tube(0,0,.015,.021,.002,0x656756,1,24,PI/2)
  for(const sign of [-1,1]){
    b.tube(sign*.022,.008,.006,.0038,.004,steel,1,8,0,0,PI/2)
    b.box(0,sign*.025,0,.03,.003,.008,0x222820)
    for(const x of [-.017,.017]){
      b.tube(x,sign*.021,.011,.002,.0014,0x898978,1,6,PI/2)
    }
  }
  const first=b.positions.length/3
  b.finish(.24,.1)
  for(let i=0;i<24;i++){
    const x=Math.cos(i*TAU/24),y=Math.sin(i*TAU/24)
    const p=new T.Vector3(x*.0198,y*.0198,.0162).applyMatrix4(b.location)
    b.positions.push(p.x,p.y,p.z);b.normals.push(normal.x,normal.y,normal.z)
    b.colors.push(1,1,1)
    b.map((422.5+70*x)/512,(425.5-70*y)/512,4)
    if(i>1)b.indices.push(first,first+i-1,first+i)
  }
  b.location.identity()
}

function sleeve(b,side,start,end,detailed=false,showWatch=false){
  const elbow=new T.Vector3(...start),wrist=new T.Vector3(...end)
  const axis=wrist.clone().sub(elbow),length=axis.length()
  axis.normalize()
  const u=axis.clone().cross(new T.Vector3(0,1,0)).normalize(),v=axis.clone().cross(u)
  const point=(d,a,r)=>wrist.clone().addScaledVector(axis,d).addScaledVector(u,r*Math.cos(a)).addScaledVector(v,r*.93*Math.sin(a))
  // Draw the cloth into the cuff, stacking diagonal folds above the strap.
  const steps=detailed?22:10,sides=detailed?16:10
  const rows=Array.from({length:steps},(_,i)=>1-(1-i/(steps-1))**1.23)
  b.finish(.9,0)
  loft(b,rows,sides,side,(t,a)=>{
    const wave=34*t+1.58*Math.sin(2*a+5*t)+.64*Math.sin(3*a-6*t)
    const fold=.0054*Math.sin(wave)-.0021*Math.sin(2*wave+.4)+.0025*Math.cos(6*a-7*t)
    const r=.083-.024*t+fold*(1-.87*smooth(t,.77,.936))+.006*Math.sin(t*PI)-.013*smooth(t,.8,.98)
    return point((t-1)*length-.064,a,r)
  },(t,i)=>tint(0xffffff,.916+.05*Math.cos(2*i+13*t)-.22*smooth(t,.84,1)))
  b.finish(.83,0)
  const band=[
    [-.09,.055,guard],[-.086,.061,welt],[-.081,.061,suede],[-.076,.059,suede],
    [-.073,.059,guard],[-.07,.056,welt],[-.067,.057,guard],[-.041,.055,guard],
    [-.038,.054,welt],[-.035,.053,0x282b24],[-.012,.05,welt],[-.007,.051,guard],
    [.003,.051,guard],[.007,.047,welt],[.01,.039,welt]
  ]
  loft(b,band,sides,5,([d,r],a)=>point(d,a,r),row=>row[2],true)
  if(showWatch){
    const n=u.clone().multiplyScalar(.43).addScaledVector(v,-.903).normalize()
    watch(b,wrist.clone().addScaledVector(axis,-.054).addScaledVector(n,.05),axis,n)
  }
  b.finish(.8,.01)
}

function glove(b,side,showWatch=true){
  sleeve(b,side,[-.348,-.221,-.179],[-.106,-.131,-.509],true,showWatch)
  // Cupped palm against the left side of the fore-end.
  glovePart(b,[
    [-.123,-.138,-.486,.041,.042,welt],[-.107,-.13,-.507,.045,.044,guard],
    [-.096,-.125,-.524,.043,.044,suede],[-.085,-.12,-.538,.038,.045],
    [-.072,-.115,-.557,.034,.046],[-.065,-.111,-.579,.028,.044],
    [-.061,-.111,-.602,.024,.041],[-.057,-.114,-.621,.022,.037],
    [-.051,-.118,-.638,.016,.026],[-.046,-.124,-.649,.005,.008]
  ],canvas,16,[1,0,0])
  glovePart(b,[
    [-.067,-.127,-.542,.014,.01],[-.048,-.133,-.551,.023,.014],
    [-.039,-.137,-.565,.031,.016],[-.036,-.138,-.595,.037,.017],
    [-.031,-.137,-.628,.033,.015],[-.033,-.134,-.643,.014,.008]
  ],suede,10,[1,0,0])
  fingers(b,false)
}
function fingers(b,loading){
  // Articulated thumb hooked over the bevel, with a rubber tip and
  // a raised knuckle panel. Keep the top edge below the sight line.
  const thumb=glovePart(b,loading?[
    [-.104,-.104,-.52,.015,.018],[-.096,-.093,-.528,.023,.022],
    [-.085,-.084,-.536,.024,.025],[-.072,-.077,-.544,.022,.024],
    [-.059,-.072,-.552,.019,.02],[-.046,-.07,-.56,.018,.018],
    [-.035,-.069,-.568,.016,.016,suede],[-.029,-.068,-.577,.015,.015,suede],
    [-.025,-.067,-.587,.014,.013,guard],[-.024,-.065,-.597,.012,.012,guard],
    [-.022,-.064,-.603,.008,.009,welt],[-.02,-.064,-.606,.002,.002,welt]
  ]:[
    [-.104,-.104,-.52,.015,.018],[-.096,-.093,-.528,.023,.022],
    [-.086,-.08,-.539,.024,.025],[-.077,-.07,-.55,.022,.024],
    [-.066,-.062,-.563,.019,.02],[-.058,-.057,-.578,.018,.018],
    [-.052,-.055,-.589,.016,.016,suede],[-.046,-.052,-.602,.015,.015,suede],
    [-.041,-.05,-.612,.014,.013,guard],[-.035,-.048,-.621,.012,.012,guard],
    [-.032,-.048,-.626,.008,.009,welt],[-.031,-.048,-.629,.002,.002,welt]
  ],canvas,13,[1,0,0])
  // Reinforcement runs along the outside of the thumb. Leave a flexible
  // gap across the joint, with short protective ribs above the crease.
  b.finish(.66,.02)
  for(const i of [4,8])stitching(b,[1,2,3,4,5,6,7,8].map(j=>thumb(j,i,.0006)),.00082,0xaaa083)
  for(const j of [2,3,4,7]){
    stitching(b,[4,5,6,7,8].map(i=>thumb(j,i,.001)),.0027,j===7?welt:guard)
  }
  b.finish(.78,0)
  glovePart(b,[
    [-.126,-.115,-.529,.009,.003],[-.118,-.105,-.543,.023,.007],
    [-.104,-.102,-.558,.023,.008],[-.093,-.101,-.579,.019,.006],
    [-.087,-.101,-.589,.011,.003]
  ],guard,10,[0,1,0])
  for(let i=0;i<4;i++){
    const z=-.633+i*.024,tip=[-.087,-.081,-.089,-.101][i]
    const pad=[-.077,-.069,-.071,-.082][i]
    glovePart(b,loading?[
      [-.045,-.136,z,.011],[-.021,-.134,z,.013],[-.008,-.124,z,.0126],
      [.003,-.113,z+.001,.012],[.012,-.099,z+.002,.0128,null,suede],
      [.021,-.091,z+.002,.011,null,guard],[.023,pad-.009,z+.002,.011,null,guard],
      [.021,pad,z+.003,.009,null,welt],[.018,pad+.006,z+.003,.003,null,welt]
    ]:[
      [-.045,-.136,z,.011],[-.017,-.14,z,.013],[.003,-.136,z,.0126],
      [.019,-.132,z+.001,.012], [.031,-.125,z+.002,.0128,null,suede],
      [.039,-.118,z+.004,.011,null,guard],[.045,tip-.012,z+.006,.011,null,guard],
      [.046,tip,z+.007,.009,null,welt],[.045,tip+.006,z+.007,.003,null,welt]
    ],canvas)
  }
}

// The tube-fed reload needs a much narrower grasp than the fore-end.
// Only the final glove panels change shape, including their seams. Keep
// the original streams to restore the hand exactly on a cancelled reload.
function cupShell(state,weight){
  if((state.curl||0)===weight)return
  const geometry=state.hand.geometry
  const {position,normal}=geometry.attributes
  if(!state.shellPose){
    const bent=new Hardware()
    fingers(bent,true)
    const start=position.array.length-bent.positions.length
    state.shellPose={start,points:position.array.slice(start),normals:normal.array.slice(start),
      target:new Float32Array(bent.positions),directions:new Float32Array(bent.normals)}
  }
  const {start,points,normals,target,directions}=state.shellPose
  const p=position.array,n=normal.array
  if(weight===0||weight===1){
    p.set(weight?target:points,start)
    n.set(weight?directions:normals,start)
  }else{
    for(let i=0;i<points.length;i++){
      p[start+i]=lerp(points[i],target[i],weight)
      n[start+i]=lerp(normals[i],directions[i],weight)
    }
    for(let i=start;i<n.length;i+=3)offset.fromArray(n,i).normalize().toArray(n,i)
  }
  for(const a of [position,normal]){
    a.clearUpdateRanges()
    a.addUpdateRange(start,points.length)
    a.needsUpdate=true
  }
  geometry.boundingBox=geometry.boundingSphere=null
  state.curl=weight
}

// The pistol grip and the blade both close in the right palm. Keep the
// index finger separate on the rifle and curl all four around the hilt.
function grip(b,side,knife=false){
  if(knife)sleeve(b,side,[.275,-.345,-.109],[.065,-.035,.035])
  else sleeve(b,side,[.228,-.334,.106],[.068,-.184,-.168])
  const y=knife?0:-.183,z=knife?0:-.223,w=knife?.02:.024
  const part=(rows,c,n,dir)=>glovePart(b,rows.map(([x,h,d,...r])=>[x,y+h,z+d,...r]),c,n,dir)
  part([knife?[.079,-.055,.026,.036,.038,welt]:[.073,0,.057,.04,.042,welt],
    [.062,knife?-.023:-.005,.036,.038,.042,suede],[.057,-.007,.03,.042,.045],
    [.044,0,.006,.031,.052],[.037,0,-.013,.026,.049],[.027,0,-.024,.015,.04]
  ],suede,12,[1,0,0])
  const thumb=part([[.052,.001,.024,.016],[.04,.019,.033,.019],[.022,.029,.033,.017],
    [.004,.037,.029,.016],[-.014,.037,.019,.014,null,guard],
    [-.024,.03,.007,.011,null,guard],[-.025,.028,.003,.004]],canvas,9,[0,1,0])
  if(knife){
    for(const j of [1,2,3])stitching(b,[3,4,5,6].map(i=>thumb(j,i,.001)),.002,guard)
  }
  if(!knife)part([[.044,.026,-.013,.013],[.036,.034,-.033,.013],[.023,.042,-.047,.011],
    [.006,.044,-.047,.01],[-.006,.041,-.042,.008,null,guard]],suede,8,[0,1,0])
  for(let j=knife?0:1;j<4;j++){
    const h=.033-j*.023,d=knife?0:h*.24
    part([[.045,h,-.011+d,.01],[.031,h,-.024+d,.012],[.016,h,-w-.008+d,.012],
      [-.005,h,-w-.01+d,.012],[-w,h,-.022+d,.011],[-w-.007,h,-.008+d,.011,null,suede],
      [-w-.006,h,.011+d,.01,null,guard],[-w+.001,h,.022+d,.009,null,guard],
      [-w+.007,h,.025+d,.003,null,guard]
    ],canvas,8,[0,1,0])
  }
}

// Author the fingers around their grasp point. The replacement model
// supplies the placement and rotation of that point, never the sleeve.
const foreEnd=new T.Vector3(0,-.076,-.604),pistolGrip=new T.Vector3(0,-.183,-.223)
const offset=new T.Vector3(),turn=new T.Quaternion()
const overhand=new T.Quaternion().setFromEuler(new T.Euler(0,-.86,-.68,'ZYX'))
const cradle=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),.15)
function fit(hand,anchor,centre){
  hand.quaternion.fromArray(anchor,3)
  hand.position.fromArray(anchor)
  if(centre)hand.position.sub(offset.copy(centre).applyQuaternion(hand.quaternion))
}
// The sleeve and glove retain some body heat. Leave the watch, hardware
// and anything held in the hand at the temperature of the environment.
function handMesh(parts,mat){
  const mesh=parts.mesh(mat),fabric=mesh.geometry.attributes.grain
  if(mat.userData?.highAssets)finishHardware(mesh)
  const heat=new Uint8Array(fabric.count)
  for(let i=0;i<heat.length;i++){
    const layer=fabric.getZ(i)
    heat[i]=layer===5?97:layer===0||layer===1?116:0
  }
  mesh.geometry.setAttribute('bodyHeat',new T.BufferAttribute(heat,1,true))
  return mesh
}
function combatKnife(mat,side){
  const knife=itemModel('knife',mat),b=new Hardware()
  grip(b,side,true)
  const hand=handMesh(b,mat)
  fit(hand,knife.userData.grips.GripRight)
  knife.add(hand)
  return knife
}

// Use the closed right-hand grasp for the canister. Follow through empty
// after release while the actual grenade is already travelling in the world.
function grenadePose(group,index,age,walk,step,time){
  const state=group.userData,mat=state.hand.material
  if(!state.throwing){
    const glove=new Hardware()
    grip(glove,state.side,true)
    state.throwing=handMesh(glove,mat)
    state.canisters=[]
    group.add(state.throwing)
  }
  const hand=state.throwing
  if(index!=null&&!state.canisters[index]){
    const mesh=state.canisters[index]=canister(index).mesh(mat)
    hand.add(mesh)
  }
  state.canisters.forEach((mesh,i)=>{mesh.visible=i===index})
  hand.visible=true
  group.position.y=state.down=0;group.rotation.set(0,0,0)
  state.rifle.visible=state.knife.visible=false
  const reach=age==null?0:smooth(age,0,.12),lower=age==null?0:smooth(age,.12,.36)
  hand.position.set(.133-.09*reach+.008*walk*Math.sin(step),
    -.128+.094*reach-.56*lower+.005*walk*Math.cos(2*step),-.348-.226*reach)
  hand.rotation.set(-.2-.95*reach,-.28+.15*reach,.14+.018*Math.sin(time*1.9),'YXZ')
}

// Keep one copy of each model used on this map. Inactive meshes stay
// hidden under gear so disposeTree can release them on exit. In software
// the opaque models must be traversed before the glass and emitter.
export function weapon(mat,side=0,id='carbine'){
  const group=new T.Group(),rifle=new T.Group(),gear=new T.Group(),support=new Hardware(),right=new Hardware()
  glove(support,side);grip(right,side)
  const hand=handMesh(support,mat),trigger=handMesh(right,mat)
  const round=glass(),rearLens=round.clone(),panel=glass(true),red=emitter()
  rearLens.scale.setScalar(26/35)
  const flare=muzzleFlash()
  const knife=combatKnife(mat,side)
  knife.visible=red.visible=flare.visible=round.visible=rearLens.visible=panel.visible=false
  rifle.add(gear,hand,trigger,round,panel,rearLens,red,flare)
  const cases=new Ejections(mat)
  group.add(cases.root,rifle,knife)
  group.userData={cases,rifle,gear,rearLens,side,low:0,models:new Map(),knife,flare,round,panel,red,hand,trigger,sprint:0,previous:0,followX:0,followY:0}
  equip(group,id)
  return group
}
function identity(item){
  return item.key||(Object.hasOwn(ARMORY,item)?ARMORY[item].key:item)
}
function equip(g,item){
  const state=g.userData,key=identity(item)
  if(key===state.key)return
  cupShell(state,0)
  if(state.main)state.main.visible=false
  state.round.visible=state.panel.visible=state.red.visible=state.flare.visible=false
  state.id=item.id||item
  state.key=key
  if(!state.models.has(key)){
    // A squad can change between restarts. Release old configurations,
    // keeping the common gun material shared with the rest of the rig.
    if(state.models.size>=16){
      const first=state.models.keys().next().value
      const model=state.models.get(first)
      state.gear.remove(model)
      model.traverse(part=>part.geometry?.dispose())
      state.models.delete(first)
    }
    const model=itemModel(item,state.hand.material,1)
    state.models.set(key,model)
    state.gear.add(model)
  }
  state.main=state.models.get(key)
  state.main.visible=true
  const {handheld,lens,lensD,lensR,lensH,muzzle,muzzleHeight,grips}=state.main.userData
  state.box=state.main.getObjectByName('Magazine')
  state.slide=state.main.getObjectByName('Slide')
  state.bolt=state.main.getObjectByName('Bolt')
  state.cycling=false
  state.cover=state.main.getObjectByName('Cover')
  state.belt=state.main.getObjectByName('Belt')
  state.links=state.main.getObjectByName('Links')
  state.flip=state.main.getObjectByName('Magnifier')
  state.rearLens.visible=!!state.flip
  state.rearLens.quaternion.identity()
  state.open=state.brace=undefined
  state.drum=state.main.getObjectByName('Cylinder')
  if(muzzle)state.flare.position.set(0,muzzleHeight,muzzle)
  state.optics=state[lens]
  if(state.optics){
    state.optics.visible=true
    state.optics.position.set(0,0,-.001*lensD)
    state.optics.quaternion.identity()
    state.optics.scale.set(lensR/35,lensH?lensH/26.5:lensR/35,1)
    state.red.scale.setScalar(lensD/330)
  }
  if(handheld&&!state.other){
    // Mirror a bare cuff so only the left wrist carries a watch. Both
    // renderers expect positive winding, including the reflected glove.
    const right=new Hardware()
    glove(right,state.side,false)
    state.other=handMesh(right,state.hand.material)
    const geometry=state.other.geometry.scale(-1,1,1),idx=geometry.index.array
    for(let i=0;i<idx.length;i+=3){
      const previous=idx[i];idx[i]=idx[i+1];idx[i+1]=previous
    }
    state.rifle.add(state.other)
  }
  fit(state.hand,grips.GripLeft,foreEnd)
  if(handheld)fit(state.other,grips.GripRight,foreEnd)
  else fit(state.trigger,grips.GripRight,pistolGrip)
}

const eyeRay=new T.Vector3(),inverse=new T.Quaternion()

// Stow a tool or a primary below the camera before exchanging meshes.
// Reversing the command mid-draw retraces the arc. Switching soldiers,
// firing and reduced motion all bypass the visual delay.
function exchange(group,id,dt,animate){
  const key=identity(id)
  const state=group.userData
  let down=state.down||0
  if(!animate){
    down=0
    equip(group,id)
  }else if(state.key!==key){
    const stow=(1-down)*.08
    if(dt<stow)down+=dt/.08
    else{
      equip(group,id)
      down=Math.max(0,1-(dt-stow)/.14)
    }
  }else down=Math.max(0,down-dt/.14)
  if(down||state.down){
    const bend=smooth(down,0,1)
    group.position.y=-.4*bend
    group.rotation.set(-.26*bend,0,-.17*bend)
    state.red.visible=state.flare.visible=false
  }
  state.down=down
  return state.key===key
}
export function positionWeapon(group,aim,kick,walk,t,p,time,swayX,swayY,tool=false,motion=false,lowPower=false,visuals=1,input,kickScale=1){
  const spec=weaponFor(p),id=tool?KITS[p.kit].tool:spec
  const {previous,owner}=group.userData
  const dt=clamp(time-previous,0,.2)
  const animate=motion&&previous&&owner===p.id&&!p.melee&&kick<.04&&dt>0
  if(owner!==p.id||time<previous)group.userData.cycling=false
  group.userData.owner=p.id
  group.userData.previous=time
  if(input?.grenade!=null||motion&&input?.throwAge!=null&&!tool&&!p.reload&&!p.melee)
    return grenadePose(group,input.grenade,input.throwAge,walk,t,time)
  if(group.userData.throwing?.visible){
    group.userData.throwing.visible=false
    group.userData.rifle.visible=true
    if(animate)group.userData.down=1
  }
  if(!exchange(group,id,dt,animate))return
  const state=group.userData,{rifle:g,main,knife,red,hand,box,flare,optics,other,trigger}=state
  const handheld=main.userData.handheld
  trigger.visible=!handheld
  if(other)other.visible=handheld
  if(!tool&&spec.slots.under==='bipod'){
    const target=braceTarget(spec,p)
    const phase=state.brace=motion&&previous&&owner===p.id&&dt>0&&state.brace!=null?
      state.brace+clamp(target-state.brace,-dt*5,dt*5):target
    setBipod(main,smooth(phase,0,1))
  }
  if(state.flip){
    // Swing the glass sideways, keeping the hinge stationary. The open
    // sight remains functional while switching magnifications.
    const target=Number(lowPower)
    const phase=state.open=animate&&state.open!=null?state.open+clamp(target-state.open,-dt*7,dt*7):target
    flipSight(state.flip,smooth(phase,0,1))
  }
  const low=p.crouch?1:0
  state.low=previous&&owner===p.id?lerp(state.low,low,1-Math.exp(-dt*11)):low
  knife.visible=p.melee>0
  let lower=0
  if(knife.visible){
    const phase=1-p.melee/KNIFE_TIME
    // Drop the carbine out of the way before the wrist rises. Both
    // exchanges happen below the frame, with no one-frame equipment cut.
    lower=smooth(phase,0,.2)*(1-smooth(phase,.79,1))
    const draw=smooth(phase,.008,.29)*(1-smooth(phase,.69,.981))
    const drive=smooth(phase,.28,.49)*(1-smooth(phase,.51,.79))
    knife.position.set(.205-.115*drive,-.536+.399*draw+.054*drive,-.338-.264*drive)
    knife.rotation.set(-.22-1.01*drive,.07+.2*drive,.24-.056*drive,'YXZ')
  }
  g.visible=lower<1
  state.sprint=lerp(state.sprint,p.sprinting?clamp(p.moving/5,0,1):0,1-Math.exp(-dt*11))
  state.followX=lerp(state.followX,swayX||0,1-Math.exp(-dt*21))
  state.followY=lerp(state.followY,swayY||0,1-Math.exp(-dt*21))
  if(handheld){
    g.position.set(.188-.047*aim+.009*Math.sin(t)*walk,-.155+.022*aim+.007*Math.cos(2*t)*walk-.51*lower,-.578-.047*aim)
    g.rotation.set(-.24,-.24,-.09+.012*Math.sin(time*1.93),'YXZ')
    return
  }
  // The launcher uses the projected impact point on the HUD. Keep the
  // sight housing below that point even with the aim trigger held.
  if(tool){
    aim*=.24
    kickScale=1
    const remaining=p.toolCool||0
    const grenades=KITS.grenadier.charges
    const duration=TOOLS[state.id].cool
    const t=clamp(duration-remaining,0,duration)
    kick=motion?Math.exp(-t*16)*(state.drum?.89:1.7):0
    if(state.drum){
      const index=grenades-(p.charges??grenades)
      const angle=(index-(motion?1-smooth(t,.08,.27):0))*TAU/6
      state.drum.rotation.z=angle
      state.drum.position.set(-.161*Math.sin(angle),-.161*(1-Math.cos(angle)),0)
    }
  }
  const hip=1-aim,sprint=state.sprint*hip
  const pace=walk*(hip+.035)*(1-.22*state.low),breath=hip*Math.sin(time*1.93)
  const phase=tool?1:clamp(1-(p.reload||0)/spec.reload,0,1)
  const reload=p.reload>0?smooth(phase,0,.24)*(1-smooth(phase,.74,1)):0
  const release=smooth(phase,.105,.305)*(1-smooth(phase,.72,.91))
  const draw=smooth(phase,.306,.46)*(1-smooth(phase,.55,.697))
  const reach=Math.sin(PI*release)
  const seat=Math.exp(-Math.pow((phase-.71)*35,2))
  const mx=state.followX*hip,my=state.followY*hip
  // Short rearward impulse with a delayed rise. The return passes just below
  // neutral, then settles. Reloading and sprinting use eased shoulder arcs.
  // Scale motion after the curve. Flash, bolt and slide timings below
  // depend on the full shot cycle even when the player selects zero kick.
  const rear=kick*kick*kickScale, lift=(kick*(1.57-.57*kick)-.23*(Math.sqrt(kick)-kick))*kickScale
  const step=Math.sin(t),heel=Math.cos(2*t-.3)
  g.position.set(
    .176*hip+.011*step*pace+.013*sprint+.009*reload+mx*.00012,
    (-.126+.009*state.low)*hip+.006*heel*pace-.0025*breath-.028*sprint+.062*reload+.008*draw+my*.00011+.006*lift-.005*seat-.51*lower,
    -.053*hip+.093*aim+.035*rear-.025*reload+.004*pace*heel)
  g.rotation.set(
    .033*hip+.03*lift+.049*reload-.085*sprint-.005*heel*pace+my*.00013+.005*seat-.26*lower,
    .104*hip+.009*step*pace+.35*sprint+.34*reload-.016*draw+mx*.00014+.004*lift,
    -.116*hip-.013*Math.cos(t)*pace-.84*reload-.34*sprint-.092*aim*hip-.003*breath+.008*lift-.3*lower,'YXZ')
  if(p.lift){g.position.y-=p.lift*.056;g.rotation.z-=p.lift*.35}
  const {shell,top,behind,grips,lensR,lensH}=main.userData
  if(top){
    // The P90 feed sits behind the bridge. Extend the arms and roll the
    // receiver towards the left hand so the cuff stays outside the eye.
    g.position.z-=.23*reload
    g.position.y-=.046*reload
    g.rotation.z+=1.28*reload
    g.rotation.y-=.13*reload
  }
  if(shell){
    cupShell(state,release)
    g.position.x+=.043*reload
    g.position.z-=.12*reload
    g.rotation.y+=.105*reload
    g.rotation.z-=.38*reload
  }
  if(state.cover){
    // Brace the stock under the shoulder and let the muzzle dip. Keep
    // the opening lid to the right of the sight line.
    const lateral=main.userData.lid.hinge[0]!==0
    const inspect=smooth(phase,.194,.34)*(1-smooth(phase,.678,.763))
    g.position.x+=(lateral?.028:.132)*reload
    g.position.z-=.16*reload
    g.position.y+=.098*inspect-.112*reload
    g.rotation.z+=.573*reload+.64*inspect
    g.rotation.x-=.029*reload
    g.rotation.y-=.128*reload
  }
  const recoil=kick/(spec.kick*braced(spec,p))
  // A top feed lifts out above the frame. A tube-fed gun receives a single
  // shell per cycle. Its cartridge is concealed until the hand picks it up.
  if(box){
    box.visible=!shell||phase>=.305&&phase<.81
    if(state.cover)box.position.set(-.059*draw,-.26*draw+.006*seat,.071*draw)
    else if(top)box.position.set(-.051*draw,.087*draw-.004*seat,.107*draw)
    else if(shell){
      const load=1-smooth(phase,.42,.77),pickup=1-smooth(phase,.305,.45)
      box.position.set(-.051*load,-.124*load+.004*seat-.24*pickup,.092*load)
    }else box.position.set(-.021*draw,-(spec.pistol?.16:.193)*draw+.01*seat,(behind?-.029:.013)*draw)
  }
  // Slides and attached pistol glass cycle as one piece. On an empty gun
  // the slide stays locked back until the new magazine seats.
  if(state.slide){
    const locked=p.ammo===0&&(p.reload<=0||phase<.74)
    const z=.037*(locked?1:smooth(recoil,.12,.93))
    state.slide.position.z=z
    if(optics)optics.position.z=-.001*main.userData.lensD+z
  }
  if(state.bolt)cycleBolt(state,p,spec,recoil,phase)

  // Rotate around the grasp point rather than the weapon origin. The
  // support glove tracks the magazine through extraction and reseating.
  const {GripLeft,GripReload}=grips
  if(state.cover)feedBelt(state,p,spec,phase)
  else if(release&&GripReload){
    hand.quaternion.fromArray(GripLeft,3).slerp(top?overhand:shell?cradle:turn.fromArray(GripReload,3),release)
    hand.rotateZ(-.12*reach)
    hand.position.fromArray(GripLeft).lerp(offset.fromArray(GripReload),release)
    hand.position.sub(offset.copy(foreEnd).applyQuaternion(hand.quaternion))
    if(box)hand.position.addScaledVector(box.position,release)
    hand.position.x-=(.117+Math.abs(GripReload[0]-GripLeft[0])*.51)*reach
    hand.position.y+=(top?.031:-.103)*reach
  }else fit(hand,GripLeft,foreEnd)
  if(state.flip){
    // The second piece of glass follows both its knuckle and the feed
    // cover. Keep the reflected sky upright as the circular lens rolls.
    const {rearLens,flip,cover}=state
    rearLens.position.set(0,0,-.001*main.userData.magnifierD).applyQuaternion(flip.quaternion).add(flip.position)
    if(cover){
      rearLens.position.applyQuaternion(cover.quaternion).add(cover.position)
      rearLens.quaternion.copy(cover.quaternion)
    }
  }
  flare.visible=!!main.userData.muzzle&&recoil>.55&&!knife.visible&&visuals>0
  if(flare.visible){
    flare.quaternion.identity()
    shapeFlash(flare,spec,spec.flash*visuals*(.8+recoil*.27),time*97)
  }
  // A collimated dot follows the camera axis, while the tube and lens are
  // free to move. Let the dot appear only when the eye is inside the bore.
  red.visible=false
  if(optics&&aim>.77&&!knife.visible&&!state.down&&!p.reload){
    eyeRay.set(0,0,optics.position.z+.004).applyQuaternion(g.quaternion).add(g.position)
    eyeRay.x=eyeRay.y=0
    red.position.copy(eyeRay).sub(g.position).applyQuaternion(inverse.copy(g.quaternion).invert())
    const x=red.position.x/(lensR*.00084),y=red.position.y/((lensH||lensR)*.00084)
    red.visible=lensH?Math.max(Math.abs(x),Math.abs(y))<1:x*x+y*y<1
  }
}

// Positions are authored in the closed bind pose. Preserve the hinge in
// parent space, including on the side-opening M250 and flip-away optics.
const hingePin=new T.Vector3(),latch=new T.Vector3(),pouch=new T.Vector3()
const graspLid=new T.Quaternion().setFromEuler(new T.Euler(.91,.2,.65))
const fingertips=new T.Vector3(.043,-.025,.009).applyQuaternion(graspLid)
function rotateAt(part,pivot,axis,radians){
  part.quaternion.setFromAxisAngle(axis,radians)
  hingePin.fromArray(pivot)
  part.position.copy(hingePin).applyQuaternion(part.quaternion).negate().add(hingePin)
}
function feedBelt(state,p,spec,phase){
  const {main,box,cover,links,belt,optics,hand}=state
  const {lid,grips,lensD}=main.userData
  const {hinge,link}=lid
  const opened=smooth(phase,.094,.198)*(1-smooth(phase,.737,.823))
  const lateral=hinge[0]!==0
  rotateAt(cover,hinge,lateral?axisZ:axisX,-opened*(lateral?1.89:1.39))
  if(optics){
    optics.quaternion.copy(cover.quaternion)
    optics.position.set(0,0,-.001*lensD).applyQuaternion(cover.quaternion).add(cover.position)
  }
  // The lead swings out before extraction and lies flat again after
  // insertion. A nearly spent belt visibly shortens back to the pouch.
  const lifted=smooth(phase,.196,.296)*(1-smooth(phase,.65,.735))
  rotateAt(links,link,axisZ,2.53*lifted)
  let rounds=p.ammo??spec.mag
  if(p.reload&&phase>.5)rounds=Math.min(spec.mag,rounds+(p.reserve??spec.reserve))
  const perRound=links.geometry.index.count/4
  links.visible=rounds>0
  belt.visible=rounds>4
  links.geometry.setDrawRange(0,Math.min(4,rounds)*perRound)
  belt.geometry.setDrawRange(0,clamp(rounds-4,0,belt.geometry.index.count/perRound)*perRound)

  // Take the latch, follow the rising lid, then cup the box from below.
  // After the box seats, palm the lid shut before returning to the fore-end.
  const {GripLeft,GripReload}=grips
  const close=phase>.5
  const reach=close?1-smooth(phase,.839,.96):smooth(phase,.01,.091)
  const hold=close?1-smooth(phase,.685,.78):smooth(phase,.147,.302)
  // Start on the release catch and slide forward along the left lip so
  // the forearm can follow the opening cover below the line of sight.
  latch.fromArray(lid.latch)
  latch.z=lerp(latch.z,link[2],smooth(opened,0,.405))
  latch.applyQuaternion(cover.quaternion).add(cover.position).sub(fingertips)
  pouch.fromArray(GripReload).add(box.position)
  hand.quaternion.fromArray(GripLeft,3).slerp(graspLid,reach).slerp(turn.fromArray(GripReload,3),hold)
  hand.position.fromArray(GripLeft).lerp(latch,reach).lerp(pouch,hold)
  hand.position.x-=.042*Math.sin(reach*PI)+.05*Math.sin(hold*PI)
  hand.position.sub(offset.copy(foreEnd).applyQuaternion(hand.quaternion))
}

const actionPin=new T.Vector3()
function cycleBolt(state,p,spec,recoil,reloadPhase){
  const {bolt,trigger,main}=state
  const {grips,muzzleHeight}=main.userData
  // A draw, tool use or revive can also set cool. Start only on a shot
  // and keep the bolt to the rear through an empty magazine change.
  if(p.reload||p.melee||p.vault||p.zoom||p.hp===0)state.cycling=false
  else if(p.flash>0||recoil>.18)state.cycling=true
  else if(!p.cool)state.cycling=false
  const empty=p.reload>0&&p.ammo===0
  const phase=empty?reloadPhase:state.cycling?1-clamp((p.cool||0)/spec.cool,0,1):1
  const reach=empty?smooth(phase,.02,.096)*(1-smooth(phase,.87,.96)):smooth(phase,.08,.25)*(1-smooth(phase,.77,.95))
  const angle=.95*(empty?smooth(phase,.094,.15)*(1-smooth(phase,.8,.85)):smooth(phase,.24,.34)*(1-smooth(phase,.68,.78)))
  const travel=.106*(empty?smooth(phase,.15,.24)*(1-smooth(phase,.72,.8)):smooth(phase,.34,.49)*(1-smooth(phase,.54,.69)))
  bolt.rotation.z=angle
  // Rotate about the centre of the action, below the sight line.
  bolt.position.set(muzzleHeight*Math.sin(angle),muzzleHeight*(1-Math.cos(angle)),travel)
  const point=grips.GripRight
  trigger.quaternion.fromArray(point,3)
  if(reach&&main.userData.bolt){
    actionPin.fromArray(main.userData.bolt).applyQuaternion(bolt.quaternion).add(bolt.position)
    trigger.quaternion.setFromAxisAngle(axisZ,angle*.81)
    trigger.position.fromArray(point).lerp(actionPin,reach)
    trigger.position.x+=.034*Math.sin(reach*PI)
    trigger.position.sub(offset.copy(pistolGrip).applyQuaternion(trigger.quaternion))
  }else fit(trigger,point,pistolGrip)
}
const axisX=new T.Vector3(1,0,0),axisZ=new T.Vector3(0,0,1)
