import * as T from 'three'
import {PI,TAU,lerp,clamp} from './world.js'
import {tint} from './mesh.js'
import {Hardware,sightZ,itemModel} from './weapon-models.js'
import {uniforms,animate} from './infantry.js'
import {markers} from './rig.js'
import {KITS,weaponFor} from './kits.js'
import {KNIFE_TIME} from './combat.js'
import {outfit} from './scout.js'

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
  lens.position.z=sightZ+.018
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
  red.position.z=sightZ+.023
  red.renderOrder=2
  return red
}

function sleeve(b,side){
  const cloth=side?[0x5a6859,0x33453e,0x8b9279,0x4d5043,0x4e6656]:
    [0x767858,0x3b4937,0x978f69,0x624d3b,0x5d6947]
  const a=new T.Vector3(-.398,-.294,-.087),w=new T.Vector3(-.115,-.14,-.501)
  const axis=w.clone().sub(a).normalize(),u=axis.clone().cross(new T.Vector3(0,1,0)).normalize(),v=axis.clone().cross(u)
  const N=20,M=25,grid=[]
  b.finish(.89,.01)
  // Tailored sleeve with slant folds. Split colours at the dye boundaries,
  // keeping continuous normals so each fold catches light as one surface.
  for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
    const t=j/M,angle=i*TAU/N
    const wave=t*29+Math.sin(angle*2+5*t)*1.74
    const r=.101-t*.037+.005*Math.sin(wave)+.0026*Math.sin(7*angle+11*t)-.0026*Math.cos(1.9*wave)-.014*smooth(t,.72,.94)
    const p=a.clone().lerp(w,t).addScaledVector(u,r*Math.cos(angle)).addScaledVector(v,r*.96*Math.sin(angle))
    grid.push(p)
  }
  const get=(i,j)=>grid[(i+N)%N+clamp(j,0,M)*N]
  const normals=grid.map((_,k)=>{
    const i=k%N,j=Math.floor(k/N)
    return get(i+1,j).clone().sub(get(i-1,j)).cross(get(i,j+1).clone().sub(get(i,j-1))).normalize()
  })
  const id=(i,j)=>(i+N)%N+j*N
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    const noise=Math.sin(i*1.24+Math.sin(j*.68)*1.87)+Math.cos(j*.82+i*.89)+Math.sin(i*2.71-j*.87)*.58
    const color=cloth[noise>1.23?2:noise<-.98?1:noise<-.45?3:noise>.4?0:4]
    const start=b.positions.length/3
    for(const k of [id(i,j),id(i+1,j),id(i+1,j+1),id(i,j+1)]){
      const p=grid[k],n=normals[k]
      b.positions.push(p.x,p.y,p.z);b.normals.push(n.x,n.y,n.z)
      const strength=.95+.05*Math.sin(i*2+j*1.3)-.22*smooth(j,21,25)
      b.colors.push((color>>16)*strength/255,(color>>8&255)*strength/255,(color&255)*strength/255)
    }
    b.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  const band=(lo,hi,r,c,end=1)=>{
    const l=a.clone().lerp(w,lo),h=a.clone().lerp(w,hi)
    b.rod(l.x,l.y,l.z,h.x,h.y,h.z,r,c,end,18)
  }
  b.finish(.79,0)
  band(.78,.88,.076,0x3c4231,.94)
  band(.793,.806,.076,tint(cloth[2],.86))
  band(.852,.866,.073,0x9c916f)
  band(.88,.999,.069,0x282b25,.93)
  band(.89,.915,.069,0x4f5344)
  band(.928,.942,.069,markers[side])
  band(.97,.986,.066,0x4c5140)
  band(.983,1.092,.058,0x3a3c31,.91)
  // A tab stitched to the upper surface of the cuff.
  b.location.makeBasis(u,v,axis).setPosition(a.clone().lerp(w,.833))
  b.box(0,-.0725,0,.047,.008,.023,0x403e31)
  b.box(0,-.076,0,.039,.003,.016,0x66634b)
  b.finish(.69,.08)
  b.box(-.013,-.078,0,.006,.001,.01,0x262c25)
  b.box(.004,-.078,0,.015,.001,.002,0x383b32)
  b.location.identity()
}

// Loft the glove from wrist to knuckles. Neighbouring profiles share their
// shading normals, with separate dye boundaries for suede and rubber panels.
function leather(b,rows,N,colors){
  const points=[]
  for(const [x,y,z,w,d] of rows)for(let i=0;i<N;i++){
    const a=TAU*i/N
    points.push(new T.Vector3(x+w*Math.cos(a),y+d*Math.sin(a),z))
  }
  const index=(i,j)=>clamp(j,0,rows.length-1)*N+(i+N)%N
  const get=(i,j)=>points[index(i,j)]
  const norm=points.map((p,k)=>{
    const i=k%N,j=Math.floor(k/N)
    return get(i,j+1).clone().sub(get(i,j-1)).cross(get(i+1,j).clone().sub(get(i-1,j))).normalize()
  })
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){
    const start=b.positions.length/3
    const [col,type]=colors(i,j)
    const r=(col>>16)/255,g=(col>>8&255)/255,a=(col&255)/255
    for(const k of [index(i,j),index(i,j+1),index(i+1,j+1),index(i+1,j)]){
      const p=points[k],n=norm[k]
      b.positions.push(p.x,p.y,p.z);b.normals.push(n.x,n.y,n.z)
      b.colors.push(r,g,a)
      b.surface.push(type,.015)
    }
    b.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  return (i,j,offset=.0006)=>get(i,j).clone().addScaledVector(norm[index(i,j)],offset)
}
function glove(b,side){
  sleeve(b,side)
  const fabric=0x766c55,rubber=0x363730,hide=0x615942,seam=0x9d906d
  b.finish(.8,.02)
  const palm=leather(b,[
    [-.128,-.149,-.46,.05,.051],
    [-.115,-.138,-.492,.062,.058],
    [-.103,-.126,-.511,.064,.058],
    [-.098,-.119,-.523,.063,.058],
    [-.09,-.114,-.535,.062,.055],
    [-.084,-.111,-.549,.059,.054],
    [-.076,-.113,-.564,.058,.052],
    [-.068,-.113,-.581,.053,.047],
    [-.063,-.116,-.594,.051,.045],
    [-.056,-.119,-.614,.047,.039],
    [-.049,-.121,-.635,.042,.031],
    [-.041,-.122,-.65,.024,.016],
    [-.04,-.122,-.654,.001,.001]
  ],20,(i,j)=>{
    if(j<2)return [0x353832,.77]
    if(i<3||i>12)return [hide,.76]
    if(j===2||j===8||i>9)return [0x39392f,.69]
    if(j>3&&j<8&&i>=6&&i<=8)return [0x474b3b,.87]
    return [0x69654d,.89]
  })
  const thumb=leather(b,[
    [-.102,-.116,-.487,.018,.01],
    [-.094,-.099,-.499,.024,.024],
    [-.087,-.085,-.517,.029,.031],
    [-.079,-.074,-.535,.031,.031],
    [-.072,-.066,-.552,.029,.028],
    [-.067,-.061,-.565,.026,.025],
    [-.063,-.058,-.578,.023,.022],
    [-.059,-.055,-.586,.023,.021],
    [-.055,-.052,-.594,.02,.02],
    [-.05,-.05,-.606,.019,.019],
    [-.043,-.048,-.622,.019,.016],
    [-.036,-.046,-.633,.014,.013],
    [-.033,-.045,-.64,.005,.007],
    [-.032,-.045,-.641,.0001,.0001]
  ],16,(i,j)=>{
    if(i<2||i>7)return [0x474437,.71]
    if(j>9||j===7)return [0x414437,.69]
    if(i===7||i===2)return [0x554e3a,.79]
    return [j<4?0x786f50:0x75684a,.81]
  })
  const stitch=(a,c,r,col)=>b.rod(a.x,a.y,a.z,c.x,c.y,c.z,r,col,1,5)
  for(let j=3;j<9;j++){
    stitch(thumb(6,j),thumb(6,j+1),.00065,seam)
    stitch(palm(9,j),palm(9,j+1),.00085,seam)
  }
  for(let i=3;i<6;i++)for(const j of [5,6,7]){
    stitch(thumb(i,j),thumb(i+1,j),.00135,0x4b4534)
  }
  b.finish(.66,.018)
  for(const j of [4,5,6])for(let i=6;i<9;i++){
    stitch(palm(i,j,.00095),palm(i+1,j,.00095),.0023,0x292e26)
  }
  for(let i=0;i<4;i++){
    const z=-.642+.028*i,y=-.135+.003*Math.cos(i*1.31)
    b.rod(-.055,y,z,.021,y+.006,z+.003,.0147,fabric,.92,8)
    b.rod(.021,y+.006,z+.003,.042,-.109,z+.004,.0138,hide,.96,8)
    b.rod(.042,-.109,z+.004,.041,-.082,z+.002,.013,0x484337,.93,8)
    b.oval(.04,-.081,z+.002,.012,.014,.012,rubber,true)
  }
}
function grip(b){
  b.finish(.79,.03)
  b.rod(.073,-.181,-.186,.215,-.312,.044,.065,0x454738,1.26,10)
  b.oval(.048,-.168,-.205,.058,.072,.062,0x615941,true,-.2)
  b.oval(.061,-.165,-.222,.05,.052,.052,0x3c3c30,true)
  b.rod(.023,-.142,-.211,-.017,-.149,-.232,.022,0x675e48,.8,9)
  for(let i=0;i<3;i++){
    const y=-.165-i*.024
    b.rod(.039,y,-.234,-.028,y-.003,-.239,.013,0x605640,.9,8)
    b.rod(-.028,y-.003,-.239,-.027,y,-.206,.012,0x494638,.9,8)
  }
}

function combatKnife(mat,side){
  const knife=itemModel('knife',mat),b=new Hardware()
  // Glove, curled fingers and sleeve stay on the hilt throughout the draw.
  b.finish(.75,.04)
  b.rod(.047,-.046,.01,.176,-.196,.151,.051,0x434637,1.25,12)
  b.rod(.082,-.087,.05,.094,-.101,.061,.059,markers[side],1,12)
  b.oval(.028,-.009,.009,.046,.061,.043,0x585540,true)
  for(let j=0;j<4;j++){
    const y=.031-j*.024
    b.rod(-.017,y,.019,.033,y-.006,.036,.013,0x746d52,.94,9)
    b.rod(-.017,y,.019,-.014,y-.001,-.015,.012,0x474739,.88,8)
  }
  b.rod(.04,.009,.039,-.014,.04,.028,.016,0x615d48,.85,10)
  knife.add(b.mesh(mat))
  return knife
}

// Keep one copy of each model used on this map. Inactive meshes stay
// hidden under gear so disposeTree can release them on exit. In software
// the opaque models must be traversed before the glass and emitter.
export function weapon(mat,side=0,id='carbine'){
  const group=new T.Group(),gear=new T.Group(),support=new Hardware(),right=new Hardware()
  glove(support,side);grip(right)
  const hand=support.mesh(mat),trigger=right.mesh(mat)
  const round=glass(),panel=glass(true),red=emitter()
  const flare=new T.Mesh(new T.IcosahedronGeometry(.022),new T.MeshBasicMaterial({color:0xffce84,transparent:true,opacity:.74,depthWrite:false}))
  const knife=combatKnife(mat,side)
  knife.visible=red.visible=flare.visible=round.visible=panel.visible=false
  group.add(gear,hand,trigger,round,panel,red,flare,knife)
  group.userData={gear,models:new Map(),knife,flare,round,panel,red,hand,trigger,sprint:0,previous:0,followX:0,followY:0}
  equip(group,id)
  return group
}
function equip(g,id){
  const state=g.userData
  if(id===state.id)return
  if(state.main)state.main.visible=false
  state.round.visible=state.panel.visible=state.red.visible=state.flare.visible=false
  state.id=id
  if(!state.models.has(id)){
    const model=itemModel(id,state.hand.material)
    state.models.set(id,model)
    state.gear.add(model)
  }
  state.main=state.models.get(id)
  state.main.visible=true
  const {handheld,lens,muzzle}=state.main.userData
  state.box=state.main.getObjectByName('Magazine')
  if(muzzle)state.flare.position.set(0,id==='sniper'?-.092:-.085,muzzle)
  state.optics=state[lens]
  if(state.optics)state.optics.visible=true
  if(handheld&&!state.other){
    // Both renderers expect positive winding, including the mirrored glove.
    const geometry=state.hand.geometry.clone().scale(-1,1,1),idx=geometry.index.array
    for(let i=0;i<idx.length;i+=3){
      const previous=idx[i];idx[i]=idx[i+1];idx[i+1]=previous
    }
    state.other=new T.Mesh(geometry,state.hand.material)
    state.other.position.set(.078,.056,.578)
    g.add(state.other)
  }
}

const eyeRay=new T.Vector3(),inverse=new T.Quaternion()
export function positionWeapon(g,aim,kick,walk,t,p,time,swayX,swayY,tool=false){
  const spec=weaponFor(p)
  equip(g,tool?KITS[p.kit].tool:spec.id)
  const state=g.userData,{main,knife,red,hand,box,flare,optics,other,trigger}=state
  const dt=clamp(time-state.previous,0,.2)
  state.previous=time
  knife.visible=p.melee>0
  const handheld=main.userData.handheld
  main.visible=hand.visible=!knife.visible
  trigger.visible=!knife.visible&&!handheld
  if(other)other.visible=!knife.visible&&handheld
  if(optics)optics.visible=!knife.visible
  if(knife.visible){
    red.visible=flare.visible=false
    const phase=1-p.melee/KNIFE_TIME
    const draw=smooth(phase,0,.23)*(1-smooth(phase,.71,1))
    const drive=smooth(phase,.24,.48)*(1-smooth(phase,.48,.82))
    g.position.set(.19-.115*drive,-.37+.26*draw+.05*drive,-.39-.21*drive)
    g.rotation.set(-.23-.81*drive,-.24,.42+.39*drive,'YXZ')
    return
  }
  state.sprint=lerp(state.sprint,p.sprinting?clamp(p.moving/5,0,1):0,1-Math.exp(-dt*11))
  state.followX=lerp(state.followX,swayX||0,1-Math.exp(-dt*21))
  state.followY=lerp(state.followY,swayY||0,1-Math.exp(-dt*21))
  if(handheld){
    hand.position.set(-.078,.056,.578)
    hand.rotation.z=0
    g.position.set(.188-.047*aim+.009*Math.sin(t)*walk,-.155+.022*aim+.007*Math.cos(2*t)*walk,-.578-.047*aim)
    g.rotation.set(-.24,-.24,-.09+.012*Math.sin(time*1.93),'YXZ')
    return
  }
  // The launcher uses the projected impact point on the HUD. Keep the
  // sight housing below that point even with the aim trigger held.
  if(tool){aim*=.24;kick=0}
  const hip=1-aim,sprint=state.sprint*hip
  const pace=walk*(hip+.035),breath=hip*Math.sin(time*1.93)
  const phase=tool?1:clamp(1-(p.reload||0)/spec.reload,0,1)
  const reload=p.reload>0?smooth(phase,0,.24)*(1-smooth(phase,.74,1)):0
  const release=smooth(phase,.16,.33)*(1-smooth(phase,.67,.88))
  const draw=smooth(phase,.28,.46)*(1-smooth(phase,.53,.705))
  const reach=Math.sin(PI*release)
  const seat=Math.exp(-Math.pow((phase-.71)*35,2))
  const mx=state.followX*hip,my=state.followY*hip
  // Short rearward impulse with a delayed rise. The return passes just below
  // neutral, then settles. Reloading and sprinting use eased shoulder arcs.
  const rear=kick*kick, lift=kick*(1.57-.57*kick)-.23*(Math.sqrt(kick)-kick)
  const step=Math.sin(t),heel=Math.cos(2*t-.3)
  g.position.set(
    .176*hip+.011*step*pace+.013*sprint-.021*reload+mx*.00012,
    -.126*hip+.006*heel*pace-.0025*breath-.028*sprint+.036*reload+.008*draw+my*.00011+.006*lift-.005*seat,
    -.053*hip+.093*aim+.035*rear+.021*reload+.004*pace*heel)
  g.rotation.set(
    .033*hip+.03*lift+.049*reload-.085*sprint-.005*heel*pace+my*.00013+.005*seat,
    .104*hip+.009*step*pace+.35*sprint+.34*reload-.016*draw+mx*.00014+.004*lift,
    -.116*hip-.013*Math.cos(t)*pace-.93*reload-.34*sprint-.092*aim*hip-.003*breath+.008*lift,'YXZ')
  if(p.lift){g.position.y-=p.lift*.056;g.rotation.z-=p.lift*.35}
  hand.position.set(-.008*release-.021*draw-.032*reach,-.076*release-.193*draw+.012*seat-.042*reach,.141*release+.013*draw)
  hand.rotation.z=.128*release
  if(box)box.position.set(-.021*draw,-.193*draw+.01*seat,.013*draw)
  flare.visible=!!main.userData.muzzle&&kick>.57
  if(flare.visible)flare.scale.setScalar(.81+kick*.27)
  // A collimated dot follows the camera axis, while the tube and lens are
  // free to move. Let the dot appear only when the eye is inside the bore.
  red.visible=false
  if(optics&&aim>.77){
    eyeRay.set(0,0,sightZ+.023).applyQuaternion(g.quaternion).add(g.position)
    eyeRay.x=eyeRay.y=0
    red.position.copy(eyeRay).sub(g.position).applyQuaternion(inverse.copy(g.quaternion).invert())
    red.visible=red.position.x**2+red.position.y**2<.029**2
  }
}

export function soldierModels(sim,material){
  const soldier=uniforms(material)
  return sim.units.map(u=>u.side===3?outfit(soldier(u),material):soldier(u))
}
export function pose(model,u,dt,time,level){
  animate(model,u,dt,time,level)
}
