import * as T from './assets/three.module.js';
const { GLTFLoader, mergeGeometries } = T;
const rockPath = './assets/rock_face_03_diff.webp';
const sandPath = './assets/red_sand_diff.webp';
const gritPath = './assets/coast_sand_03_diff.webp';
const normPath = './assets/red_sand_nor_gl.webp';
const moonPath = './assets/moon.webp';

const $=id=>document.getElementById(id);
const V=T.Vector3, pi=Math.PI, tau=pi*2, {sin,cos,pow,abs,min,max,hypot,sqrt,atan2}=Math;
const {clamp,lerp,smoothstep,damp}=T.MathUtils;
let seed=82250;
const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
const world=$('world'),scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.035,840);
let renderer;
try{
 renderer=new T.WebGLRenderer({canvas:world,antialias:true,alpha:false,powerPreference:'high-performance'});
}catch(e){$('status').textContent="Enable WebGL 2 to explore the basin";throw e}
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
const sunDir=new V(.63,.41,-.8).normalize();
const texLoader=new T.TextureLoader();
function texture(path,srgb=false){
 const t=texLoader.load(path);t.wrapS=t.wrapT=T.RepeatWrapping;
 if(srgb)t.colorSpace=T.SRGBColorSpace;
 t.anisotropy=min(2,renderer.capabilities.getMaxAnisotropy());return t;
}
const moon=texture(moonPath),sand=texture(sandPath,true),rocks=texture(rockPath,true),grit=texture(gritPath,true),normal=texture(normPath);
function mesh(geo,mat,parent=scene){
 const m=new T.Mesh(geo,mat);parent.add(m);return m;
}
const sky=mesh(new T.SphereGeometry(650,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,fog:false,
 uniforms:{luna:{value:moon}},
 vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 ray;
 uniform sampler2D luna;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 f=fract(p);p=floor(p);f=f*f*(3.-2.*f);return mix(mix(h(p),h(p+vec2(1,0)),f.x),mix(h(p+vec2(0,1)),h(p+1.),f.x),f.y);}
 float fb(vec2 p){return .52*n(p)+.27*n(p*2.19)+.13*n(p*4.27)+.07*n(p*8.31)+.035*n(p*17.);}
 void main(){
 vec3 d=normalize(ray);
 float y=max(0.,d.y);
 vec3 sun=normalize(vec3(.575,.215,-1.));
 float r=distance(d,sun),g=pow(max(0.,dot(d,sun)),5.);
 vec3 col=mix(vec3(.045,.14,.23),vec3(.24,.52,.63),exp(-y*3.7));
 col=mix(col,vec3(1.,.786,.57),exp(-y*8.7));
 col+=vec3(.35,.15,.06)*g*(.3+exp(-y*6.));
 vec2 st=d.xy*530.+d.z*vec2(-296.,415.);
 col+=smoothstep(.08,.45,y)*step(.996,h(floor(st)))*pow(1.-length(fract(st)-.5),3.)*.83;
 vec3 c=normalize(vec3(-.323,.208,-1.));
 vec3 right=normalize(cross(c,vec3(0,1,0))),up=cross(right,c);
 vec2 uv=vec2(dot(d,right),dot(d,up))/.182;
 float rad=length(uv);
 float fade=smoothstep(.005,.32,y);
 if(dot(c,d)>.0){
 if(rad<1.002){
 vec3 m=vec3(uv,sqrt(max(0.,1.-rad*rad)));
 vec2 p=vec2(atan(m.x,m.z)*.15915+.36,asin(clamp(m.y,-1.,1.))*.3183+.48);
 float al=texture2D(luna,p).r;
 float light=clamp(dot(m,normalize(vec3(1.,.53,-.11)))*1.55+.16,0.,1.);
 vec3 lit=mix(col*vec3(.72,.80,.9),vec3(1.24,1.05,.84)*(.3+al*1.3),light);
 lit+=vec3(.65,.79,.9)*pow(1.-m.z,3.)*(light+.13);
 col=mix(col,lit,(1.-smoothstep(.992,1.001,rad))*fade*.92);
 }
 vec2 k=mat2(.956,-.293,.293,.956)*uv;k.y*=8.8;
 float b=length(k);
 if(b>1.29&&b<2.17&&(k.y<0.||rad>1.)){
 float a=smoothstep(1.29,1.37,b)*(1.-smoothstep(1.98,2.17,b));
 a*=.13+.11*pow(sin(b*29.),2.)+.15*n(vec2(b*160.,.1));
 if(b>1.83&&b<1.89)a*=.09;
 col=mix(col,vec3(1.,.91,.78),a*fade);
 }}
 vec2 q=d.xz/(y+.035);
 float cloud=fb(q*vec2(1.15,4.)+vec2(28.,fb(q*1.8)*1.3));
 col=mix(col,vec3(1.,.91,.81),smoothstep(.48,.84,cloud)*.48*smoothstep(.03,.22,y));
 col+=vec3(1.,.62,.32)*(.045/(.09+r*r*9.)+.35*exp(-r*13.));
 col+=vec3(1.,.92,.77)*(1.-smoothstep(.026,.031,r));
 gl_FragColor=vec4(col,1.);
 }`
}));
sky.renderOrder=20;
scene.fog=new T.FogExp2(0xf5bc93,.016);
const light=new T.DirectionalLight(0xffdfb0,3.1);
light.castShadow=true;light.shadow.mapSize.set(1024,1024);
Object.assign(light.shadow.camera,{left:-19,right:19,bottom:-19,top:19,near:1,far:105});
light.shadow.normalBias=.018;light.shadow.bias=-.00006;light.shadow.radius=2;
scene.add(light,light.target,new T.HemisphereLight(0xb5ddff,0xffab80,1.47));
const fillLight=new T.DirectionalLight(0xd5edff,1.55);
fillLight.position.set(-4,3,3);scene.add(fillLight);
const table=Float32Array.from({length:65536},rand);
function noise(x,z){
 let a=Math.floor(x),b=Math.floor(z),p=x-a,q=z-b;
 p=p*p*(3-2*p);q=q*q*(3-2*q);
 const t=(i,j)=>table[(i&255)+(j&255)*256];
 return lerp(lerp(t(a,b),t(a+1,b),p),lerp(t(a,b+1),t(a+1,b+1),p),q);
}
function ground(x,z){
 const d=hypot(x,z);
 return (.13*sin(x*.7+z*.29)+.23*sin(z*.38+x*.04)+1.75*(noise(x*.075+9.2,z*.076+4.28)-.46)+.55*sin(.224*x+z*.132)) * smoothstep(d,2,18)
 +smoothstep(d,38,78)*(1+5*noise(.054*x,.049*z))+smoothstep(d,67,105)*(1+6*noise(.064*x,.055*z)+4*noise(.31*x,.33*z)+1.4*noise(.68*x,.77*z));
}
const terrain=new T.PlaneGeometry(258,258,218,218).rotateX(-pi/2);
const pos=terrain.attributes.position,col=[];
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,ground(x,z));
 const patch=noise(x*.146,z*.146)*.65+noise(x*.58,z*.58)*.22+noise(x*1.3,z*1.3)*.13;
 col.push(patch, .83+.36*noise(x*.08,z*.08),smoothstep(hypot(x,z),50,84));
}
terrain.setAttribute('color',new T.Float32BufferAttribute(col,3));terrain.computeVertexNormals();
const landMat=new T.MeshStandardMaterial({map:sand,normalMap:normal,normalScale:new T.Vector2(.43,.43),roughness:1,vertexColors:true});
sand.repeat.set(58,58);normal.repeat.copy(sand.repeat);
landMat.onBeforeCompile=s=>{
 s.uniforms.gravel={value:grit};
 s.fragmentShader='uniform sampler2D gravel;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 vec2 uv=vMapUv;
 float f=smoothstep(.48,.68,vColor.x);
 vec3 pebbles=texture2D(gravel,uv*1.85).rgb;
 vec3 grain=texture2D(map,uv*3.73).rgb;
 float w=uv.y*69.+uv.x*31.+2.1*sin(uv.x*8.+uv.y*4.)+4.*sin(uv.y*3.-uv.x*2.4)+grain.x*5.;
 float ripples=(sin(w)*.6+sin(w*2.+1.2)*.24)*smoothstep(.24,.55,vColor.x)*(1.-f);
 diffuseColor.rgb=mix(diffuseColor.rgb*vec3(2.8,1.78,1.12),pebbles*vec3(1.35,.63,.36),f*.84);
 diffuseColor.rgb*=vColor.y*(.8+grain.r*.92+.125*ripples)*(1.-vColor.z*.52);
 `);
};
const land=mesh(terrain,landMat);land.receiveShadow=true;
const solids=[];
function rockForm(layers,segments){
 let pts=[],colors=[],tex=[],idx=[];
 const edges=Array.from({length:segments},()=>.79+rand()*.39);
 const tilt=rand()*.65-.32,slant=rand()*.26;
 for(let i=0;i<=layers;i++){
  let v=i/layers;
  let width=(.9+rand()*.2)*(1-v*.31)*(i===layers?.76:1);
  const layerColor=.52+rand()*.38;
  for(let j=0;j<=segments;j++){
   const t=j*tau/segments,r=edges[j%segments]*width*(.9+rand()*.16);
   let x=cos(t)*r,z=sin(t)*r;
   let y=v+(rand()-.5)*.61/layers+x*slant;
   pts.push(x+tilt*v,y,z);
   tex.push(j/segments*4.2,y*2.1);
   let k=layerColor*(.45+.55*sqrt(v))*(.68+rand()*.5);
   colors.push(k,k*.92,k*.98);
   let a=i*(segments+1)+j;
   if(i<layers&&j<segments)idx.push(a,a+segments+1,a+1,a+1,a+segments+1,a+segments+2);
   if(i===layers&&j>0&&j<segments-1)idx.push(a-j,a+1,a);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(idx);
 const out=g.toNonIndexed();out.computeVertexNormals();return out;
}
const stone=new T.MeshStandardMaterial({map:rocks,roughness:.97,vertexColors:true,color:0xc99183});
const mountains=new T.MeshStandardMaterial({map:rocks,vertexColors:true,roughness:1,color:0xb57362});
const obj=new T.Object3D();
function scatter(g,m,items,shadow){
 let inst=new T.InstancedMesh(g,m,items.length);
 items.forEach(([x,y,z,sx,sy,sz,angle=0,c=1],i)=>{
  obj.position.set(x,y,z);obj.rotation.set(0,angle,0);obj.scale.set(sx,sy,sz);obj.updateMatrix();
  inst.setMatrixAt(i,obj.matrix);inst.setColorAt(i,new T.Color(c,c,c));
 });
 inst.castShadow=shadow&&items.length<900;inst.receiveShadow=true;scene.add(inst);
}
const mesas=[[-26,-35,9,14],[-18,-34,4.4,9],[-14,-37,2.1,6.4],[24,-48,7,11],[33,-39,10,19],[10,-64,3,9],[4,-64,1.6,6.5],[-7,-55,2.3,5.5],[41,-6,8,16],[-43,8,10,16],[21,39,9,15],[-8,50,5,18]];
for(let i=0;i<35;i++){
 let t=rand()*tau,r=60+rand()*41;
 mesas.push([r*sin(t),r*cos(t),3+rand()*11,4+rand()**2*23]);
}
const cliffs=[[],[],[],[]],chunks=[[],[],[]];
mesas.forEach(([x,z,r,h])=>{
 let y=ground(x,z)-1.4;
 for(let i=0;i<7;i++){
  let t=rand()*tau,dist=i===0?0:r*(.6+rand()*.73),w=i===0?r:r*(.21+rand()*.41);
  let a=x+sin(t)*dist,b=z+cos(t)*dist;
  cliffs[Math.floor(rand()*4)].push([a,y-2,b,w,h*(i===0?1:.32+rand()*.56)+2,w*(.75+rand()*.6),rand()*tau,.72+rand()*.44]);
  if(hypot(a,b)<59)solids.push([a,b,w*.94]);
 }
});
cliffs.forEach(inst=>scatter(rockForm(8,10),mountains,inst,true));
function boulder(x,z,w,h){
 if(hypot(x,z)<3.2)return;
 const bottom=ground(x,z)-.35*h;
 chunks[Math.floor(rand()*3)].push([x,bottom,z,w,h,w*(.6+.6*rand()),rand()*tau,.47+rand()*.76]);
 if(h>.58)solids.push([x,z,w*.89]);
}
for (const [x,z,w,h] of [[-6,-7,2.4,3],[-4.4,-6,1.6,1.5],[6.5,-9,2,1.8],[12,-13,3,5],[-11,-18,3,4.5],[-2.9,-3,.43,.48],[2.6,-1,.34,.4],[-2.4,1.4,.36,.26],[3.9,-4,.74,.64]])boulder(x,z,w,h);
for(let i=0;i<75;i++){
 const t=rand()*tau,r=8+rand()*54,x=r*sin(t),z=r*cos(t);
 if(z<0&&abs(x)<7)continue;
 let size=rand()**3*2.3+.23;
 for(let j=0;j<9;j++){
  let w=j==0?size:(rand()**2*.55+.035)*size;
  boulder(x+(rand()-.5)*3*size,z+(rand()-.5)*3*size,w,w*(.65+rand()*1.12));
 }
}
chunks.forEach(inst=>scatter(rockForm(3,7),stone,inst,true));
for(let j=0;j<3;j++){
 let gravel=[],geo=new T.DodecahedronGeometry(1);
 const p=geo.attributes.position;
 for(let k=0;k<p.count;k++) p.setX(k,p.getX(k)+p.getY(k)*.38);
 for(let i=0;i<1150;i++){
  let r=1+pow(rand(),.84)*54,t=rand()*tau,x=r*cos(t),z=r*sin(t);
  let s=(rand()**5*.148+.018)*(.32+1.25*noise(x*.49,z*.49));
  gravel.push([x,ground(x,z)-s*.13,z,s,s*(.42+.4*rand()),s*(.5+rand()*.6),rand()*tau,.35+rand()*.83]);
 }
 scatter(geo,new T.MeshStandardMaterial({color:[0x733c2b,0x4a3130,0xaf6340][j],flatShading:true}),gravel,true);
}
const keys=new Set();
let yaw=0, pitch=.036,zoom=3.38,range=zoom,touchRun=false,stickId=null,dragId=null,mx=0,my=0,ax=0,az=0,velocity=0;
const player=new T.Group();scene.add(player);player.rotation.y=pi+.29;
const dir=new V(),offset=new V(),look=new V();
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2200000/(innerWidth*innerHeight))));
 renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
}
resize();window.addEventListener('resize',resize);
const aliases={ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD'};
function moveKey(e){
 const code=aliases[e.code]||e.code;
 if(!['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(code))return;
 e.preventDefault();if(e.type==='keydown')keys.add(code);else keys.delete(code);
 $(code.startsWith('Shift')?'shift':code).classList.toggle('on',keys.has(code));
}
addEventListener('keydown',moveKey);addEventListener('keyup',moveKey);
addEventListener('blur',()=>{keys.clear();ax=az=0;document.querySelectorAll('kbd').forEach(e=>e.classList.remove('on'));$('nub').style.transform='none';stickId=dragId=null});
world.onpointerdown=e=>{world.setPointerCapture(e.pointerId);dragId=e.pointerId;mx=e.clientX;my=e.clientY};
world.onpointermove=e=>{
 if(e.pointerId!==dragId)return;
 yaw-=(e.clientX-mx)*.006;
 pitch=clamp(pitch+(e.clientY-my)*.005,-.27,1.15);mx=e.clientX;my=e.clientY;
};
world.onlostpointercapture=e=>{if(dragId===e.pointerId)dragId=null};
world.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(e.deltaY*.001),1.45,7)};
world.ondblclick=()=>{zoom=3.38;pitch=.036;yaw=0};
const stick=$('stick');
function stickPos(e){
 if(e.pointerId!==stickId)return;
 const b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2;
 const length=max(34,hypot(x,y));ax=x/length;az=y/length;$('nub').style.transform='translate('+ax*34+'px,'+az*34+'px)';
}
stick.onpointerdown=e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);stickPos(e)};
stick.onpointermove=stickPos;stick.onlostpointercapture=()=>{ax=az=0;stickId=null;$('nub').style.transform='none'};
$('run').onclick=()=>{$('run').classList.toggle('on',touchRun=!touchRun);$('run').setAttribute('aria-pressed',touchRun)};
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()};
if(!document.fullscreenEnabled)$('full').style.display='none';
document.onfullscreenchange=()=>{$('corners').setAttribute('d',document.fullscreenElement?'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5':'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5')};
const ticks=[];
for(let i=0;i<72;i++){
 let el=document.createElement('b');
 if(i%9===0){el.textContent=['N','NE','E','SE','S','SW','W','NW'][i/9];el.className='major'}
 $('heading').append(el);ticks.push(el);
}
let prevYaw;
function compass(){
 if(yaw===prevYaw)return;prevYaw=yaw;
 ticks.forEach((el,i)=>{const a=i*tau/72+yaw;el.style.left='calc(50% + '+atan2(sin(a),cos(a))*211+'px)'});
}
let ctx,buffer,sound=false;
$('sound').onclick=()=>{
 if(!ctx){ctx=new AudioContext();buffer=ctx.createBuffer(1,ctx.sampleRate*.26,ctx.sampleRate);
 const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=rand()*2-1}
 ctx.resume();sound=!sound;
 $('sound').title=sound?'Mute footsteps':'Enable footsteps';$('sound').setAttribute('aria-label',$('sound').title);
 $('waves').setAttribute('d',sound?'M16 9q3 3 0 6m3-9q6 6 0 12':'M17 10l5 5m0-5-5 5');
};
function step(){
 if(!sound)return;
 const t=ctx.currentTime;
 for(let i=0;i<2;i++){
  const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
  src.buffer=buffer;src.playbackRate.value=.82+rand()*.25;
  filter.type='lowpass';filter.frequency.value=i?1700:130;
  gain.gain.setValueAtTime((i?.033:.65)*(.7+velocity*.17),t);gain.gain.exponentialRampToValueAtTime(.0001,t+(i?.23:.15));
  src.connect(filter).connect(gain).connect(ctx.destination);src.start();
 }
}
function contact(){
 let c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64);
 f.addColorStop(0,'#30151adc');f.addColorStop(.35,'#35171986');f.addColorStop(1,'#56272000');g.fillStyle=f;g.fillRect(0,0,128,128);
 const m=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 m.rotation.x=-pi/2;return m;
}
// Use the two triangles in the ground cell so the contact height agrees with
// the rendered terrain, even when the analytic dune height varies in a cell.
function surface(x,z) {
 const u=clamp((x+129)*218/258,0,217.99999),v=clamp((z+129)*218/258,0,217.99999);
 const i=Math.floor(u),j=Math.floor(v),a=i+219*j,fx=u-i,fz=v-j;
 if (fx+fz<1) return (1-fx-fz)*pos.getY(a)+fx*pos.getY(a+1)+fz*pos.getY(a+219);
 return (fx+fz-1)*pos.getY(a+220)+(1-fx)*pos.getY(a+219)+(1-fz)*pos.getY(a+1);
}
let legRig,bodyRoot;
function rigFeet(root) {
 bodyRoot=root;
 legRig=['Left','Right'].map(side=>{
  const [thigh,shin,ankle,toe]=['UpLeg','Leg','Foot','ToeBase'].map(k=>root.getObjectByName('mixamorig'+side+k));
  return {thigh,shin,ankle,toe,saved:[thigh,shin,ankle].map(j=>[j,new T.Quaternion()])};
 });
}
function restoreLegs(){
 bodyRoot.position.y=0;
 for (const leg of legRig) for (const [bone,q] of leg.saved) bone.quaternion.copy(q);
}
function aimBone(bone,origin,end,target) {
 const old=bone.getWorldQuaternion(new T.Quaternion());
 const delta=new T.Quaternion().setFromUnitVectors(end.clone().sub(origin).normalize(),target.clone().sub(origin).normalize());
 bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(delta).multiply(old);
 bone.updateWorldMatrix(false,true);
}
function fitSteps(y0) {
 player.updateMatrixWorld(true);
 const at=bone=>bone.getWorldPosition(new V());
 let drop=0;
 for(const leg of legRig){
  for(const [bone,q] of leg.saved)q.copy(bone.quaternion);
  const hip=at(leg.thigh),knee=at(leg.shin),foot=at(leg.ankle),toe=at(leg.toe);
  leg.orientation=leg.ankle.getWorldQuaternion(new T.Quaternion());
  leg.L=hip.distanceTo(knee);leg.S=knee.distanceTo(foot);
  const level=surface(foot.x,foot.z),ahead=surface(toe.x,toe.z);
  const support=1-smoothstep(min(toe.y-y0-.009,foot.y-y0-.076),.012,.15);
  // Fade the terrain adjustment away during the swing phase.
  const inc=clamp((level-y0)*.55+(ahead-y0)*.45,-.125,.125);
  const correction=inc*support;
  leg.target=foot.clone();leg.target.y+=correction;
  const dx=hip.x-foot.x,dz=hip.z-foot.z;
  drop=min(drop,leg.target.y+sqrt(max(0,(leg.L+leg.S-.001)**2-dx*dx-dz*dz))-hip.y);
 }
 bodyRoot.position.y=max(drop,-.115);
 bodyRoot.updateMatrixWorld(true);
 for(const leg of legRig){
  const hip=at(leg.thigh),knee=at(leg.shin),foot=at(leg.ankle),to=leg.target;
  if (abs(to.y-foot.y)<.0005)continue;
  const axis=to.clone().sub(hip),dist=clamp(axis.length(),.15,leg.L+leg.S-.0003);
  axis.normalize();
  const oldAxis=foot.clone().sub(hip).normalize(),bend=knee.clone().sub(hip);
  bend.addScaledVector(oldAxis,-bend.dot(oldAxis));
  bend.addScaledVector(axis,-bend.dot(axis)).normalize();
  const along=(leg.L**2+dist**2-leg.S**2)/(2*dist);
  const point=hip.clone().addScaledVector(axis,along).addScaledVector(bend,sqrt(max(0,leg.L**2-along**2)));
  aimBone(leg.thigh,hip,knee,point);
  aimBone(leg.shin,point,at(leg.ankle),to);
  leg.ankle.quaternion.copy(leg.shin.getWorldQuaternion(new T.Quaternion()).invert()).multiply(leg.orientation);
  leg.ankle.updateWorldMatrix(false,true);
 }
}

let phase=.008,gaitMix=0,prevStep=-1,last,walk,run,idle,mixer,feet,stanceBlend=0;
const ao=[contact(),contact(),contact()];ao[2].scale.set(1.34,1.56,1);
function animate(now){
 const dt=last?min(.075,(now-last)/1000):0;last=now;
 const x=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+ax,z=Number(keys.has('KeyS'))-Number(keys.has('KeyW'))+az;
 const sprint=keys.has('ShiftLeft')||keys.has('ShiftRight')||touchRun;
 let amount=clamp(hypot(x,z)*1.23,0,1);if(amount<.1)amount=0;
 const walkSpeed=1.44,runSpeed=3.68;
 let turn=0;
 if(amount){
  const diff=atan2(-x,-z)+yaw-player.rotation.y;
  turn=atan2(sin(diff),cos(diff));
  const pivot=clamp(turn*(1-Math.exp(-16*dt)),-dt*10.8,dt*10.8);
  player.rotation.y+=pivot;
  turn-=pivot;
 }
 // Turn toward the requested direction before committing to the next stride.
 const goal=amount*(sprint?runSpeed:walkSpeed)*(1-smoothstep(abs(turn),.4,2.32));
 velocity=damp(velocity,goal,goal===0?14:9.6,dt);
 if(abs(velocity-goal)<.018)velocity=goal;
 const p=player.position,px=p.x,pz=p.z;
 dir.set(-sin(player.rotation.y),0,-cos(player.rotation.y));
 p.addScaledVector(dir,dt*velocity);
 for(const [a,b,w] of solids){
  let dx=p.x-a,dz=p.z-b,len=hypot(dx,dz),lim=w+.2;
  if(len<lim&&len>.0001){p.x=a+dx*lim/len;p.z=b+dz*lim/len}
 }
 const rad=hypot(p.x,p.z);
 if(rad>50){p.x*=50/rad;p.z*=50/rad}
 p.y=surface(p.x,p.z)-.0035;
 const distance=min(dt*velocity,hypot(p.x-px,p.z-pz));
 const speed=dt>0?distance/dt:0;
 const moving=amount>0&&speed>.065;
 stanceBlend=clamp(stanceBlend+(moving ? dt/.18 : -dt/.235),0,1);
 gaitMix=damp(gaitMix,smoothstep(speed,walkSpeed,runSpeed),12,dt);
 const mw=smoothstep(stanceBlend,0,1)*lerp(.45,1,smoothstep(speed,0,1.12));
 // One phase always represents two steps. Both clips use the same leading leg.
 const stride=lerp(1.55,2.69,gaitMix);
 if(stanceBlend===0&&speed<.075)phase=.008;
 else phase=(phase+distance/stride*(1+.4*(1-mw)))%1;
 idle.setEffectiveWeight(1-mw);walk.setEffectiveWeight(mw*(1-gaitMix));run.setEffectiveWeight(mw*gaitMix);
 walk.time=phase*walk.getClip().duration;
 run.time=((phase+.068)%1)*run.getClip().duration;
 mixer.update(dt);
 const which=Math.floor((phase-lerp(.26,.308,gaitMix)+1)*2)%2;
 if(which!==prevStep&&speed>.46)step();
 prevStep=which;
 fitSteps(p.y);
 feet.forEach((foot,i)=>{
  const m=ao[i];foot.getWorldPosition(m.position);
  const floor=surface(m.position.x,m.position.z);
  m.material.opacity=clamp(1.15-(m.position.y-floor)*3,0,.83);
  m.position.y=floor+.017;m.scale.set(.37,.52,1);m.rotation.order='YXZ';m.rotation.y=player.rotation.y;
 });
 ao[2].position.copy(p);ao[2].position.y+=.019;ao[2].material.opacity=.5;
 range=damp(range,zoom+velocity*.22,4.6,dt);
 const near=clamp((3.1-range)/1.6,0,1);
 look.copy(p);look.y+=.924+.56*near;
 offset.set(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch));
 let dist=range;
 for(const [a,b,w] of solids){
  const dx=a-p.x,dz=b-p.z,proj=dx*offset.x+dz*offset.z;
  if(proj>0&&proj<range+w&&abs(dx*offset.z-dz*offset.x)<w*.96&&w>1&&proj*sin(pitch)<w*.78)dist=min(dist,max(1.3,proj-w*.72));
 }
 camera.position.copy(look).addScaledVector(offset,dist);
 camera.position.y=max(camera.position.y,ground(camera.position.x,camera.position.z)+.24);
 camera.lookAt(look);sky.position.copy(camera.position);
 light.target.position.copy(p);light.position.copy(p).addScaledVector(sunDir,50);
 $('value').textContent=speed.toFixed(1);$('fill').style.width=4+speed*23.8+'px';
 $('state').textContent=speed<.1?'Idle':speed<2.45?'Walk':'Run';
 compass();renderer.render(scene,camera);restoreLegs();requestAnimationFrame(animate);
}
new GLTFLoader().loadAsync('./browser-game-character.glb').then(g=>{
 player.add(g.scene);rigFeet(g.scene);g.scene.traverse(m=>{
  if(!m.isMesh)return;
  m.castShadow=m.receiveShadow=true;m.frustumCulled=false;
  const mat=m.material;
  if (mat.name==='Hair'||mat.name==='Brows') {
   mat.alphaToCoverage=true;
   mat.shadowSide=T.DoubleSide;
  }
  if(mat.name==='Skin')mat.emissive.set(0x0e0502);
 });
 mixer=new T.AnimationMixer(g.scene);
 [idle,walk,run]=['Idle','Walk','Run'].map(n=>mixer.clipAction(T.AnimationClip.findByName(g.animations,n)).play());
 walk.paused=run.paused=true;feet=['Left','Right'].map(s=>g.scene.getObjectByName('mixamorig'+s+'ToeBase'));
 animate(performance.now());$('load').classList.add('done');
}).catch(e=>{$('status').textContent='Loading failed. Refresh to try again.';console.error(e)});
