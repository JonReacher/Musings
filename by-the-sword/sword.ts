import { treatment, type Technique } from './rare-stock'
import { knifeType, shortBlade } from './craft'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import { emblems } from './marks'
export { emblems }
export const sun={value:0}
export { names } from './marks'
// Tile of scuffs, pits and fine directional grain, fixed to the object.
function wearMap(){
const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
const ctx=canvas.getContext('2d'),d=ctx.createImageData(1024,1024)
let seed=77
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<d.data.length;i+=4){
d.data[i]=d.data[i+1]=d.data[i+2]=80+rand()*96
d.data[i+3]=255}
ctx.putImageData(d,0,0)
for(let i=0;i<22000;i++){
let x=rand()*1024,y=rand()*1024
ctx.strokeStyle=rand()>.5?'#0005':'#fff6';ctx.lineWidth=.3+rand()*.9
ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()**4*160,y+(rand()-.5)*(i<20000?3:68));ctx.stroke()}
let t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const wear={value:wearMap()}
const age={value:0}
const grain:Record<Technique,number>={braid:1,seam:2,shell:3,bands:4,lattice:5,twist:6,serpent:7,raven:8,river:9}
function alloy(hex,mode=0){
return new T.ShaderMaterial({side:T.DoubleSide,userData:{rackFinish:true},uniforms:{age,tint:{value:new T.Color(hex)},sun,mode:{value:mode},wear,grain:{value:0}},
vertexShader:`varying vec3 n,p;varying float across;
#ifdef FORGING
varying float along;
#endif
#ifdef ON_RACK
uniform vec3 rackLamp;
varying vec3 lampRay;
#endif
#ifdef RACK_BATCH
attribute vec4 partPosition;
attribute vec4 partFinish;
varying vec4 finish;
#endif
void main(){
n=normalMatrix*normal;
#ifdef FORGING
along=(modelMatrix*vec4(position,1.)).x;
#endif
#ifdef ON_RACK
lampRay=mat3(viewMatrix)*(rackLamp-(modelMatrix*vec4(position,1.)).xyz);
#endif
#ifdef RACK_BATCH
p=partPosition.xyz;across=partPosition.w;finish=partFinish;
#else
p=position;across=uv.y;
#endif
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 n,p;varying float across;uniform float sun,age;uniform sampler2D wear;
#ifdef FORGING
varying float along;
uniform float heat;
#endif
#ifdef ON_RACK
uniform vec3 windowLight;
varying vec3 lampRay;
#endif
#ifdef RACK_BATCH
varying vec4 finish;
#else
uniform vec3 tint;uniform float mode,grain;
#endif
float band(float x,float w){return exp(-x*x*w);}
void main(){
#ifdef RACK_BATCH
vec3 tint=finish.rgb;
float packedFinish=floor(finish.a+.5);
float mode=mod(packedFinish,4.);
float grain=floor(packedFinish*.25);
#endif
vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
vec2 uv=(p.xy+p.z*vec2(.23,.71));
float a=texture2D(wear,uv*.54).r-.5;
float b=texture2D(wear,uv*.145).r-.5;
float c=texture2D(wear,uv*.046).r-.5;
float scuff=a+.52*b+.28*c;
vec3 R=reflect(vec3(0.,0.,-1.),N);
float x=R.y+.28*R.x+sun*.62+p.x*.114+p.y*.18+.12*scuff+.007*sin(p.x*18.);
float v=.024+.047*(1.+N.y)+.18*band(x+.1,8.)+1.08*band(x-.54,29.)+.8*band(x+.87,33.)+.74*band(x-.87,95.)+.9*band(x+.43,280.);
v+=1.1*band(x-.31,890.)+.55*band(x+1.28,47.);
float fire=band(x+.65,280.)*.88+band(x-1.07,95.)*.56+.32*pow(abs(R.x),6.);
if(mode==2.)v*=.82+.14*sin(p.y*380.+sin(p.x*21.));
if(mode==3.)v*=.86+.21*sin(p.y*185.+sin(p.x*6.+sin(p.y*39.))*4.);
vec3 col=tint*v*max(.12,1.+scuff*1.25)+vec3(1.,.31,.07)*fire;
if(mode==1.)col=tint*(.32+.82*max(.0,N.y+.4))*(1.+scuff*2.9)+vec3(.11,.12,.13)*band(x-.45,13.)*(.45+scuff*2.)+vec3(.11,.033,.008)*fire;
// All markings follow the object and share its existing draw call.
// The transverse coordinate follows a curved blade, axe or spearhead.
if(grain>0.){
 float l=p.x, y=across, t=l*35., h=p.y*42.;
 float cut=0.;
 if(grain==1. || grain==5.) {
   float crossed=max(cos(t+h),cos(t-h));
   cut=grain==1. ? sin(t+sin(h)*3.) : crossed;
   col=mix(col*.21,tint*(.47+v),smoothstep(-.36,.8,cut));
 }else if(grain==2.){
   float line=abs(y)-.186+.014*sin(l*10.)+.009*sin(l*23.);
   col=col*(.66+.53*smoothstep(-.02,.02,line))+vec3(.42,.53,.62)*band(line,5200.);
 }else if(grain==3.){
   float flutes=cos(atan(p.z,l)*19.+p.y*3.);
   col=col*(.74+.28*flutes)+tint*.44*smoothstep(.6,.93,flutes);
 }else if(grain==4.){
   float ring=abs(abs(p.y)-.14);
   col=col*(1.-.82*smoothstep(.055,.078,ring))+tint*.5*band(ring-.066,5000.);
 }else if(grain==8.){
   float distance=abs(y-.12*sin(p.y*3.));
   float feather=cos(abs(h)-5.3*distance+.4*sin(h));
   col*=.14+smoothstep(-.56,.25,feather)*smoothstep(.034,.115,distance);
   col+=tint*.23*band(distance-.082,820.);
 }else{
   if(grain==6.) cut=cos(l*16.+abs(y)*46.+.25*sin(t));
   if(grain==7.) cut=cos(y*76.+5.*sin(l*5.)+.4*sin(t));
   if(grain==9.) cut=cos(y*99.+6.*sin(l*3.+sin(y*22.))+1.5*sin(l*12.+y*65.));
   col=col*(.85+.42*cut)+vec3(.61,.71,.85)*.37*smoothstep(.42,.98,cut);
 }
}
float tarnish=clamp(.45+2.2*c+1.2*b+.14*sin(p.x*27.+sin(p.y*44.)),0.,1.);
vec3 patina=mix(vec3(.103,.095,.085),vec3(.042,.021,.012),tarnish);
if(mode!=1.)col=mix(col,(patina+.22*col)*(1.+scuff*1.9),age);
#ifdef ON_RACK
col*=windowLight*vec3(.54,.63,.73)+vec3(.14,.072,.039);
vec3 L=normalize(lampRay);
float glint=mode==1. ? .024 : .92*band(1.-dot(R,L),59.)*(1.-age*.76);
vec3 brassLight=tint*.31*max(0.,dot(N,L))+glint;
col+=vec3(1.,.39,.093)*brassLight/(.61+.82*dot(lampRay,lampRay));
#endif
#ifdef FORGING
// Fire scale and the dark welds remain visible through the hot metal.
// The part of the blank under the hammer is hottest.
float hot=heat*(.43+.57*band(along,25.));
col=col*(1.-hot*.82)+vec3(1.57,.56*hot,.092*hot*hot)*hot*(1.+.78*scuff);
#endif
gl_FragColor=vec4(max(col,vec3(0.)),1.);
#include <colorspace_fragment>
}`})}
const silver=alloy(0xbab9b6),bright=alloy(0xf4f1e9),dark=alloy(0x434044),leather=alloy(0x282627,1),steel=alloy(0xc1c7ce),edge=alloy(0xf5f5f4),channel=alloy(0x565454)
export const sword=new T.Group()
function add(g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);sword.add(o);return o}
function disc(x,y,z,r,d,m){
add(new T.CylinderGeometry(r,r,d,48),m,x,y,z).rotation.x=Math.PI/2}
function ring(x,y,z,r,w,m){add(new T.TorusGeometry(r,w,9,52),m,x,y,z)}
function oval(x,y,z,w,h,d,m){add(new T.SphereGeometry(1,32,16),m,x,y,z).scale.set(w,h,d)}
const slices=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]]
const knifeCross=[[-.32,0],[-.22,.046],[-.08,.07],[0,.076],[.07,.08],[.19,.085],[.28,.084],[.28,0]]
const cross=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]]
// Each strip shares vertices along its length, keeping the transverse creases crisp.
function ribbon(rows:number[][]){
 const geometry=new T.BufferGeometry(),indices=[]
 for(let i=2;i<rows.length;i+=2)indices.push(i-2,i,i-1,i-1,i,i+1)
 geometry.setAttribute('position',new T.Float32BufferAttribute(rows.flat(),3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

// All strips on both faces share the same transform. Preserve their separate
// normals at the creases, but submit just one mesh per finish.
const bladeSurfaces=[edge,steel,channel].map(m=>add(new T.BufferGeometry(),m))
const bands=[0,1,0,2,0,1,0]
let lastProfile=0
function profile(id:number,short=false,knife=false,surfaces=bladeSurfaces){
 const key=knife?10+id:short?-id:id
 if(surfaces===bladeSurfaces&&key===lastProfile)return
 const broad=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][id-1]
 const curve=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][id-1]
 const flare=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][id-1]
 // Retain the original four straight designs, including their faceted tips.
 const samples=curve||knife ? Array.from({length:97},(_,i)=>{
   const t=i/96
   return [-2.39+7.39*t,(1-.34*t-.18*t*t-.48*t**10)]
 }) : short ? [slices[0],[-2.02,1-.03*.37/.84],...slices.slice(1)] : slices
 const strips=surfaces.map(()=>[] as T.BufferGeometry[])
 for(const face of [-1,1])for(let j=0;j<bands.length;j++){
   const points=[],uv=[]
   for(const [x,s] of samples){
     const t=(x+2.39)/7.39
     const center=curve*(id===8?t*t*(4*t-3):t*t)
     // Hide the root inside compact guards, meeting the original outline just beyond them.
     const width=s*(broad+flare*t*t)
     const scale=short?T.MathUtils.lerp(Math.min(.48,width),width,T.MathUtils.smoothstep(x,-2.39,-2.02)):width
     // Knives have a blunt spine and one bevel. The first design drops
     // the spine to meet a straight cutting edge at the sheepsfoot tip.
     const tip=knife ? t**[7,2,5,3,12,3,2,5,3,2][id-1] : 0
     const offset=knife ? [-.28,0,-.12,.09,-.1,.06,.12,.18,.12,.25][id-1]*tip : 0
     const span=knife ? (1-tip)*(broad+flare*t*t)*(.54+.46*T.MathUtils.smoothstep(t,0,.08)) : scale
     const section=knife ? knifeCross : cross
     for(const [y,z] of [section[j],section[j+1]]){
       points.push([x,center+offset+y*span,z*face*s])
       uv.push((.32-Math.abs(y))*scale,y)
     }
   }
   const g=ribbon(points)
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   strips[knife && j>0 ? (j===6?2:1) : bands[j]].push(g)
 }
 surfaces.forEach((o,i)=>{
   o.geometry.dispose()
   const merged=mergeGeometries(strips[i])
   o.geometry=curve||knife?merged:merged.toNonIndexed()
   if(!curve&&!knife)o.geometry.computeVertexNormals()
 })
 if(surfaces===bladeSurfaces)lastProfile=key
}
// Measure cosmetic wear from the actual outline, including flares and bends.
edge.userData.rackFinish=false
edge.vertexShader='varying float margin;\n'+edge.vertexShader.replace('n=normalMatrix','margin=uv.x;n=normalMatrix')
edge.fragmentShader='varying float margin;\n'+edge.fragmentShader.replace('vec3 N=',`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`)
profile(1)
const bladeEnd=sword.children.length
// Rounded, swept silverwork
function spun(profile,m,x=0,z=0,face=false){
const g=new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),80)
const mesh=add(g,m,x,0,z)
if(face)mesh.rotation.x=Math.PI/2
else mesh.rotation.z=-Math.PI/2
}
spun([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],leather)
const strip=[]
for(let i=0;i<=880;i++){
let t=i/880,x=-4.4+t*1.87,theta=t*Math.PI*28
for(let j=0;j<=10;j++){
let u=j/10,r=.156+.038*t+.015*Math.sin(u*Math.PI)+.003*Math.sin(theta*3.7)
strip.push(x+u*.135,r*Math.cos(theta),r*Math.sin(theta))}}
function grid(verts,n,m,across,along,caps=0){
let g=new T.BufferGeometry(),idx=[]
for(let i=n;i<verts.length/3;i++)if(i%n)idx.push(i-n-1,i-1,i,i-n-1,i,i-n)
// The wall display can sample a coarser grid from the shaped fitting.
g.userData.rackGrid={width:n,height:verts.length/3/n,across,along,caps}
g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();add(g,m)}
grid(strip,11,leather,2,168)
for(let x of [-4.395,-2.536]){
spun([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],silver,x)}
const guardStart=sword.children.length
const arc=y=>-2.37+.205*y*y
const width=y=>.096+.134*Math.exp(-y*y*3.1)+.038*Math.pow(y/1.58,12)
let guard=[],guardUV=[]
for(let j=-90;j<=90;j++){
let y=j*1.58/90,r=width(y),cap=Math.min(1,(90-Math.abs(j))*.46)
for(let i=0;i<=48;i++){
let t=i*Math.PI/24,curve=x=>Math.sign(x)*Math.pow(Math.abs(x),.52)
guardUV.push(0,curve(Math.cos(t)))
guard.push(arc(y)+r*curve(Math.cos(t))*cap,y,(r*.62+.048)*curve(Math.sin(t))*cap)}}
grid(guard,49,silver,12,24,3)
;(sword.children[guardStart] as T.Mesh).geometry.setAttribute('uv',new T.Float32BufferAttribute(guardUV,2))
const wires:T.TubeGeometry[]=[]
for(let f of [-1,1]){
for(let side of [-1,1]){
for(let i=0;i<14;i++){
let y=(.41+i*.078)*side
let pts=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([dx,dy])=>[arc(y+dy)+dx,y+dy,f*(width(y+dy)*.62+.048)])
const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
wires.push(new T.TubeGeometry(path,pts.length*5,.005,7,false))}
}
}
const engraving=add(mergeGeometries(wires),dark)
engraving.userData.engraving=true
const {radialSegments,tubularSegments}=wires[0].parameters
engraving.geometry.userData.rackGrid={width:radialSegments+1,height:tubularSegments+1,across:3,along:4}
const sealStart=sword.children.length
spun([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],silver,-4.7,0,true)
const seal=document.createElement('canvas');seal.width=seal.height=512
const tex=new T.CanvasTexture(seal);tex.colorSpace=T.SRGBColorSpace
for(let f of [-1,1]){
ring(-4.7,0,.22*f,.219,.013,bright)
const face=add(new T.CircleGeometry(.209,64),new T.MeshBasicMaterial({map:tex}),-4.7,0,.232*f)
// Rotate the lettering inside the rim before stretching the pommel.
face.geometry.rotateZ(.53*f)
face.rotation.y=f===1?0:Math.PI
}

const originals=sword.children.slice() as T.Mesh[]
const accents=alloy(0xe2aa58),cloth=alloy(0x72241e,1),socket=alloy(0xb3c4bc)
const hues=[0x49312b,0x783520,0x245451,0x674624,0x272343,0x98917b,0x343d20,0x171620,0x861e0e,0x224372]
const trim=[0xbab9b6,0xb9ac99,0x859497,0xb39564,0xd7c294,0x988b77,0xbb7445,0x505a75,0xce7643,0xffd776]
const faces=[0xc1c7ce,0x829595,0xa1b2bc,0xd6bf97,0xe6d5aa,0x989fa7,0xb8a388,0x565877,0xce9478,0xdadced]
const guardBase=originals[guardStart].geometry.attributes.position.array.slice()
let lastGuard=0, lastSeal=''

// Model coordinates at the guard and metres per unit of the reference blade.
export const guardX = -2.39, metresPerUnit = .82 / (5 - guardX)
function drawBlade(b:number,short:boolean,knife:boolean,values:number[]|undefined,surfaces:typeof bladeSurfaces){
 const cut=knife?-2.12:short?-1.36:0
 profile(b,short,knife,surfaces)
 // Keep the root at the guard while drawing. At fixed mass a longer
 // blade has a slimmer section. Keep the existing profile and fittings.
 const draw=!short&&values?values[0]/82:1
 const section=!short&&values?T.MathUtils.clamp(Math.sqrt(values[1]/1.2/draw),.84,1.16):1
 for(const o of surfaces){
   o.scale.set(knife?.55:short?.81:draw,knife?1.22:short?1.36:section,section)
   o.position.x=knife?guardX*(1-o.scale.x)-cut:short?.93:guardX*(1-draw)
 }
 return cut
}

const metals={steel,leather,silver,accents,cloth,channel,socket,edge,bright}
function finishMetal(finish:number,parts:number[],classic:boolean,extra?:string,materials=metals){
const [b,g,h,a=1]=parts
const {steel,leather,silver,accents,cloth,channel,socket}=materials
leather.uniforms.tint.value.set(hues[(classic?h:g)-1])
silver.uniforms.tint.value.set(trim[g-1])
accents.uniforms.tint.value.set(trim[(classic?a:h)-1])
cloth.uniforms.tint.value.set(hues[h-1])
steel.uniforms.tint.value.set([faces[b-1],0x647589,0xb6aa94][finish])
steel.uniforms.mode.value=[0,2,3][finish]
const facing=treatment(extra)
for(const material of [steel,leather,silver,accents,channel,socket])material.uniforms.grain.value=0
if(facing){
 const material={Edge:steel,Head:socket,Grip:leather,Guard:silver,Pommel:accents}[facing.use]
 material.uniforms.tint.value.set(facing.tint)
 if(extra&&Object.hasOwn(grain,extra))material.uniforms.grain.value=grain[extra as Technique]
 if(classic&&material===steel&&extra!=='seam')channel.uniforms.grain.value=steel.uniforms.grain.value
}
}

// The viewer and its portrait queue can change selection at any time. Build
// slot zero with their generators but independent buffers and uniforms.
export function bareMetal(type:number,parts:number[],finish:number,wearAmount:number,values?:number[],extra?:string){
 const model=new T.Group(),short=shortBlade(type),classic=!type||short
 const materials={...metals}
 for(const key of Object.keys(materials) as (keyof typeof metals)[]){
   const copy=metals[key].clone()
   copy.uniforms.wear=wear
   copy.uniforms.age.value=wearAmount
   copy.uniforms.sun.value=0
   materials[key]=copy
 }
 finishMetal(finish,parts,classic,extra,materials)
 if(classic){
   const surfaces=[materials.edge,materials.steel,materials.channel].map(m=>new T.Mesh(new T.BufferGeometry(),m))
   drawBlade(parts[0],short,type===knifeType,values,surfaces)
   model.add(...surfaces)
   for(const o of surfaces)o.userData.slot=0
 }else buildRelic(type,parts[0],parts[1],parts[2],extra==='bands',model,materials)
 return model
}

export function style(finish,mark,initials='',wearAmount=0,parts=[1,1,1,1],type=0,values?: number[],extra?:string){
age.value=wearAmount
const [b,g,h,a=1]=parts,knife=type===knifeType,short=shortBlade(type),classic=!type||short
while(sword.children.length>originals.length){
 const obj=sword.children.at(-1) as T.Mesh;sword.remove(obj);obj.geometry.dispose()}
for(const [i,o] of originals.entries()){
 o.visible=classic
 o.userData.slot=i<bladeEnd?0:i<guardStart?2:i<sealStart?1:3
}
if(classic){
 const cut=drawBlade(b,short,knife,values,bladeSurfaces)
 const sweep=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][g-1]
 const guard=originals[guardStart],pos=guard.geometry.attributes.position
 if(lastGuard!==g){
   for(let k=0;k<pos.count;k++){
     const y=guardBase[k*3+1]
     pos.setX(k,guardBase[k*3]+.205*y*y*(sweep-1))
   }
   pos.needsUpdate=true
   guard.geometry.computeVertexNormals()
   guard.geometry.computeBoundingSphere()
   guard.geometry.computeBoundingBox()
   lastGuard=g
 }
 for(const o of originals.slice(guardStart,sealStart)){
 o.visible=o===guard||(!knife&&g===1)
 o.position.x=-cut;o.scale.y=(knife?.32:short?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][g-1]}
 // Map both local axes between the same two end points. The lathe
 // is rotated, so its longitudinal axis is local Y, not local X.
 const rear=-4.395+(knife?1.4:short?1:0),front=-2.665-cut
 const stretch=(front-rear)/(-2.395+4.395)
 const [core,wrap,backBand,frontBand]=originals.slice(bladeEnd,guardStart)
 core.scale.y=stretch
 wrap.scale.x=stretch
 core.position.x=wrap.position.x=rear+4.395*stretch
 backBand.position.x=rear
 frontBand.position.x=front
 for(const o of originals.slice(sealStart)){
 o.position.x=knife?-3.3:short?-3.7:-4.7
 // The lathe is rotated onto its face. Stretch its height with the seal,
 // keeping the signed disc clear of the metal on all ten pommels.
 if(o===originals[sealStart]){o.scale.z=.94+a*.06;o.material=accents}
 else o.scale.y=.94+a*.06}
 for(let i=1;i<=h%4;i++){
 const x=(front+rear)/2+(i-(h%4+1)/2)*.28
 ring(x,0,0,.2,.018,bright);sword.children.at(-1).rotation.y=1.57;sword.children.at(-1).userData.slot=2}
 if(g>1)for(const side of [-1,1]){
 oval(-2.37+.51*sweep-cut,side*guard.scale.y*1.56,0,.15,.13,.14,accents);sword.children.at(-1).userData.slot=1}
}else buildRelic(type,b,g,h,extra==='bands')
finishMetal(finish,parts,classic,extra)
const sealKey=JSON.stringify([mark,initials,parts[3]])
if(lastSeal===sealKey)return
lastSeal=sealKey
const ctx=seal.getContext('2d')
ctx.drawImage(wear.value.image,0,0,512,512)
let gradient=ctx.createLinearGradient(0,0,300,510)
gradient.addColorStop(0,'#09090bed');gradient.addColorStop(.47,'#413c36e0');gradient.addColorStop(1,'#100f0ef2')
ctx.fillStyle=gradient;ctx.fillRect(0,0,512,512)
ctx.save();ctx.beginPath();ctx.arc(256,256,235,0,7);ctx.strokeStyle='#a39680';ctx.lineWidth=3;ctx.stroke()
for(let k=1;k<parts[3];k++){ctx.beginPath();ctx.arc(256,256,235-k*6,0,7);ctx.stroke()}
ctx.translate(256,initials?193:256);let s=initials?3.24:4.48;ctx.scale(s,s)
ctx.beginPath();emblems[mark].forEach(([x,y])=>ctx.lineTo(x-50,y-50))
ctx.shadowColor='#000';ctx.shadowOffsetY=5;ctx.shadowBlur=4;ctx.lineJoin='round'
ctx.strokeStyle='#e4d6bf';ctx.lineWidth=4;ctx.stroke()
ctx.fillStyle='#eee2cc';ctx.font='bold 31px Georgia,serif';ctx.textAlign='center';ctx.fillText(initials,0,61,87)
ctx.restore();tex.needsUpdate=true}

// Keep prior symbol indices stable for pieces saved before the career update.

// Miniature fantasy props. Each mesh carries its gallery slot for isolated renders.
function buildRelic(type,b,g,h,banded=false,target=sword,materials=metals){
 const {steel,leather,silver,accents,cloth,socket,bright}=materials
 const fitted=target===sword
 const staff=type===2
 const stem=staff?2.24:3.94
 function mesh(geo,m,x,y,slot,z=0){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.userData.slot=slot
 target.add(o)
 return o}
 function band(x,r,w,m,slot=1){
 const o=mesh(new T.CylinderGeometry(r,r,w,32),m,x,0,slot)
 o.rotation.z=1.571;return o}
 function gem(x,y,r,m,slot=0,z=0){
 return mesh(new T.IcosahedronGeometry(r,1),m,x,y,slot,z)}
 function relief(path,m,slot,z=0){
 const shape=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)))
 return mesh(new T.ExtrudeGeometry(shape,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),m,0,0,slot,z-.012)}
 const r=(staff?.117:.17)+.012*(g%4)
 if(fitted){
   band((stem-4.82)/2,r,stem+4.82,leather)
   band(-4.79,r+.055,.27,silver)
   for(let i=0;i<g+1;i++)band(-4.38+i*.29,r+.018,.056,silver)
   band(-1.76,r+.065,.21,silver)
 }
 if(banded)band(staff?1.78:type===1?2.78:2.16,r+.101,.50,socket,0)
 else if(fitted)band(stem-.18,r+.065,.21,silver)
 // Loft paired faces between two outlines, with a separate highlight band.
 // All bands share exact boundary samples so they stay joined when rotated.
 function panel(sample,sections,materials,angle=0){
   const rows=Array.from({length:65},(_,i)=>sample(i/64))
   for(const face of [-1,1])for(let j=0;j<materials.length;j++){
     const points=[],uv=[]
     for(const [x,y,X,Y,z] of rows){
       for(const [t,height] of [sections[j],sections[j+1]]){
         points.push([x+(X-x)*t,y+(Y-y)*t,face*z*height])
         uv.push(0,t*.32)
       }
     }
     const surface=ribbon(points)
     surface.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
     mesh(surface,materials[j],0,0,0).rotation.x=angle
   }
 }
 function cubic(a,b,c,d,t){
   const u=1-t
   return a*u**3+3*b*u*u*t+3*c*u*t*t+d*t**3
 }
 if(staff){
   const v=.35+(b%5)*.08
   for(const side of [-1,1]){
     panel(t=>{
       const x=2.08+2.81*t
       const f=Math.sin(Math.PI*t**.72)
       return [x,0,x,side*v*f,.15*(1-t**2)]
     },[[0,1],[.15,.73],[.8,.36],[1,0]],[silver,steel,bright])
     if(b>5)panel(t=>{
       const x=2.08+.69*t
       return [x,0,x-.24*(1-t),side*(.94-.71*t**.55),.084*Math.sin(Math.PI*t)]
     },[[0,0],[.45,1],[.87,.43],[1,0]],[steel,steel,bright])
   }
   band(2.13,r+.086,.19,silver,0)
   if(!fitted)return
   const len=.86+.13*h
   relief([[1.95,-.1],[1.19,-.1],[1.13,-len],[1.51,-len+.34],[1.94,-len-.06]],cloth,2)
   gem(1.56,-.57,.18,accents,2,.02)
 }else{
   if(fitted){
     for(let i=0;i<7+h;i++){
       const wrap=band(-1.39+i*.165,r+.035,.149,cloth,2);wrap.rotation.z+=.07}
     for(const x of [-1.52,-1.39+(7+h)*.165])band(x,r+.07,.1,accents,2)
   }
   if(type===1){
     const v=1.1+.14*((b-1)%5)
     for(const side of b>5?[1,-1]:[1]){
       panel(t=>{
         const u=Math.abs(2*t-1)
         const span=t<.5?1.54:1.34
         const reach=t<.5?v-.35:v-.09
         const x=3.61+Math.sign(t-.5)*cubic(0,.89,.21,span,u)
         const y=.05+(reach-.05)*u*u*(3-2*u)
         const X=cubic(2.07,2.81,4.24,4.95,t)
         const Y=cubic(v-.35,v+.46,v+.48,v-.09,t)
         return [x,y*side,X,Y*side,.135*Math.sin(Math.PI*t)]
       },[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[steel,steel,silver,bright])
     }
     band(3.61,r+.057,1.12,silver,0)
     for(const face of [-1,1])gem(3.61,0,.128,accents,0,face*(r+.037)).scale.z=.53
   }else{
     gem(3.46,0,.7,steel).scale.x=1.53
     for(let i=0;i<b+4;i++){
       panel(t=>{
         const x=2.38+2.16*t,f=Math.sin(Math.PI*t)
         return [x,.12,x,.12+(b>5?1.17:.92)*f**.58,.1*f]
       },[[0,0],[.43,1],[.89,.66],[1,0]],[steel,i%2?steel:silver,bright],i*Math.PI*2/(b+4))
     }
     gem(4.59,0,.32,accents)
   }
 }
}

// Display samples for the two graded tool lots. Use the same metal shader,
// camera, rotation and geometry disposal as the weapon viewer.
export function displayTool(kind:number){
 style(0,16)
 for(const part of sword.children)part.visible=false
 if(kind===0){
   for(const y of [-.82,0,.82]){
     const shank=add(new T.CylinderGeometry(.19,.018,5.2,4),steel,0,y)
     shank.rotation.z=Math.PI/2
     const head=add(new T.CylinderGeometry(.37,.32,.18,8),silver,-2.64,y)
     head.rotation.z=Math.PI/2
   }
   return
 }
 const shoe=new T.Shape()
 shoe.moveTo(-1.46,-1.64)
 shoe.bezierCurveTo(-3.02,2.8,3.02,2.8,1.46,-1.64)
 shoe.lineTo(.89,-1.51)
 shoe.bezierCurveTo(2.21,1.9,-2.21,1.9,-.89,-1.51)
 shoe.closePath()
 for(const side of [-1,1])for(const [x,y] of [[1.3,-1.05],[1.38,-.45],[1.29,.15],[1,.67]]){
   const hole=new T.Path()
   hole.absarc(side*x,y,.092,0,2*Math.PI)
   shoe.holes.push(hole)
 }
 const geometry=new T.ExtrudeGeometry(shoe,{depth:.16,bevelSegments:3,bevelSize:.035,bevelThickness:.04})
 geometry.center()
 add(geometry,steel)
}
