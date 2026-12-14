import * as T from 'three'
import {canvasTex,seeded} from './surfaces'

// The village uses its own daylight pass. Colour variation and ambient
// occlusion are stored directly on the static geometry.
export function village(scene,load,glow){
 const rng=seeded(117),tau=Math.PI*2,pi=Math.PI
 const sky=new T.TextureLoader().load('textures/vale.png')
 sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.x=4
 const horizon=new T.Mesh(new T.CylinderGeometry(48,48,25,96,1,true),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false}))
 horizon.renderOrder=12;horizon.position.y=2.1;scene.add(horizon)
 const overhead=new T.Mesh(new T.SphereGeometry(63,32,24),new T.MeshBasicMaterial({color:0xa9b1b4,side:T.BackSide,fog:false}))
 overhead.renderOrder=13;scene.add(overhead)
 const tree=new T.TextureLoader().load('textures/oak.png')
 tree.colorSpace=T.SRGBColorSpace
 for(const [x,z,h] of [[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){
 const o=new T.Mesh(new T.PlaneGeometry(h,h),new T.MeshBasicMaterial({map:tree,transparent:false,alphaTest:.44,side:T.DoubleSide,color:0xdad4bf}))
 o.renderOrder=9;o.position.set(x,h*.47,z);o.rotation.y=Math.atan2(-x,4-z);scene.add(o)}
 const shade=canvasTex(1024,1024,c=>{
 c.fillStyle='#fff';c.fillRect(0,0,1024,1024)
 c.translate(512,512);c.scale(16,16)
 function cast(x,z,w,d,alpha,blur,angle=0){
 c.save();c.translate(x,z);c.rotate(angle);c.filter='blur('+blur+'px)';c.fillStyle='rgba(0,0,0,'+alpha+')'
 c.fillRect(-w/2,-d/2,w,d);c.restore()}
 cast(0,1,10.7,10,.42,5)
 cast(-1.32,2.83,10.7,8.6,.38,2)
 for(let x of [-4.8,-1.68,1.68,4.8])cast(x-.51,5.52,.22,3.35,.52,1,.38)
 for(let s of [-1,1]){
 cast(s*3.13-.22,4.74,3.6,.93,.61,2)
 cast(s*7.58,7.86,.63,7,.72,3)
 cast(s*4.92,0,.68,9,.62,4)}
 cast(4.04,7.58,2.34,2.62,.65,4,-.38);cast(4.38,7.1,2.2,1.22,.83,4,-.36)
 cast(0,11.8,16,.81,.76,3)
 for(const [x,z] of [[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]]){
 cast(x-.8,z+1.37,8.6,7,.74,7);cast(x,z,8.4,5.6,.52,4)}
 for(let i=0;i<550;i++){
 const x=rng()*26-13,z=rng()*27-13
 if(Math.abs(x)<5||Math.abs(x)<7&&z>6)continue
 c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.ellipse(x,z,rng()*.88,rng()*.4,0,0,tau);c.fill()}
 })
 // Shared triangle streams keep the woven fences and roof fringes inexpensive.
 const groups=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]}))
 const tex=[load('rough_woodDiffuse'),load('plastered_wall_03Diffuse'),load('reed_roof_04Diffuse'),load('old_stone_wallDiffuse'),null]
 const V=T.Vector3,dir=new V(.56,.79,.24).normalize()
 let center=new V(),yaw=0
 function at(x,y,z){return new V(x*Math.cos(yaw)+z*Math.sin(yaw)+center.x,y,-x*Math.sin(yaw)+z*Math.cos(yaw)+center.z)}
 function quad(id,c,a,b,d,e,w=1,h=1,ao=1){
 const g=groups[id],normal=new V().crossVectors(b.clone().sub(a),e.clone().sub(a)).normalize()
 const light=.24+.92*Math.max(0,normal.dot(dir))+.1*normal.y
 const tint=new T.Color(c).multiplyScalar(light*(id===2?1:.81+rng()*.32))
 const start=rng()*.8
 for(const i of [0,1,2,0,2,3]){
 const pt=[a,b,d,e][i],l=(i>1?ao:1)*(.6+.4*Math.min(1,Math.max(0,pt.y*3)))
 g.p.push(pt.x,pt.y,pt.z);g.uv.push(start+(i===1||i===2?w:0),i>1?h:0)
 g.c.push(tint.r*l,tint.g*l,tint.b*l)}
 }
 function stick(a,b,r,c,faces=5){
 const v=b.clone().sub(a).normalize()
 const u=new V().crossVectors(v,Math.abs(v.y)>.92?new V(0,0,1):new V(0,1,0)).normalize()
 const t=new V().crossVectors(v,u)
 const off=i=>u.clone().multiplyScalar(r*Math.cos(tau*i/faces)).addScaledVector(t,r*Math.sin(tau*i/faces))
 for(let i=0;i<faces;i++){
 const p=off(i),q=off(i+1)
 quad(0,c,a.clone().add(p),a.clone().add(q),b.clone().add(q),b.clone().add(p),r*2.5,a.distanceTo(b)*.86)}
 }
 // At the yard corners adjacent panels share one upright. In the shed
 // the existing posts take the ends of the weave instead of extra stakes.
 const corners=new Set<string>()
 function fence(x,z,length,angle,height=1,framed=false,abut=false){
 center.set(x,0,z);yaw=angle
 const count=Math.round(length/.51),gap=length/count
 for(let j=0;j<=count;j++){
 const end=j===0||j===count
 const a=at(j*gap,-.08,0)
 if(end){
 const id=a.x.toFixed(2)+','+a.z.toFixed(2)
 if(framed||(abut&&j===0)||corners.has(id))continue
 corners.add(id)}
 const b=at(j*gap,height+.11+rng()*.09,0)
 stick(a,b,end?.084:.04,0x967457,8)
 stick(b,b.clone().add(new V(0,.04,0)),end?.064:.03,0xbaa384,8)}
 const trim=framed?0:.084
 for(let k=0;k<Math.floor(height/.065);k++){
 const y=.049+k*.065
 let a=at(abut?0:trim,y,0)
 for(let j=1;j<=count*4;j++){
 const t=j/4
 const end=j===count*4
 // Turn around each stake, with a straight return into the end post.
 const offset=end?0:.082*Math.cos((t+k)*pi)
 const b=at(end?length-trim:t*gap,y+.018*Math.sin(t*1.42+k*.27),offset)
 stick(a,b,.027,[0xab8a66,0x947155,0x755e4a,0x9e866e][k%4],4)
 a=b}}
 }
 for(const side of [-1,1]){
 const angle=side===1?0:pi
 fence(side*1.89,4.29,2.96,angle,1.13,true)
 fence(side*5.15,4.29,2.45,angle,1,false,true)
 fence(side*7.6,4.29,7.27,-pi/2,.86)}
 fence(-7.6,11.56,15.2,0,.89)
 fence(5,-4.14,3.95,-pi/2,.86,true)
 fence(-1,-7.2,9,0,.83)
 // Thick hipped thatch over low limewashed walls.
 const stacks=[]
 function cottage(x,z,angle,w,high){
 center.set(x,0,z);yaw=angle
 const beam=0x635041,top=2.25+high
 const plank=(x,y,z,X,Y,Z,r=.074)=>stick(at(x,y,z),at(X,Y,Z),r,beam,6)
 for(let k=0;k<4;k++){
 yaw=angle+k*pi/2
 const a=k%2?2.09:w,b=k%2?w:2.09
 const face=(x1,x2,y1,y2,z,id,c,shade=1)=>quad(id,c,at(x1,y1,z),at(x2,y1,z),at(x2,y2,z),at(x1,y2,z),(x2-x1)*.48,(y2-y1)*.48,shade)
 face(-a,a,0,.46,b,3,0x85796a)
 face(-a,a,.46,top,b,1,0xd1c4a5,.32)
 for(let i of [-a,-a*.46,a*.46,a])plank(i,.15,b+.01,i+.03,top,b)
 for(let y of [.42,top-.19])plank(-a,y,b+.01,a,y,b+.01)
 for(let sign of [-1,1])plank(a*sign,.54,b+.015,(a-.77)*sign,top-.3,b+.015,.05)
 if(k%2===0){
 const ox=k===0?-.62:.66
 for(let j=0;j<7;j++)face(ox-.53+j*.154,ox-.374+j*.154,.02,1.9,b+.079,0,0x6e5238)
 for(let y of [.32,1.57,1.93])plank(ox-.56,y,b+.115,ox+.56,y,b+.115,.044)
 for(let i of [-1,1])plank(ox+i*.56,.02,b+.105,ox+i*.56,1.96,b+.105)
 const wx=ox<0?1.1:-1.1
 face(wx-.43,wx+.43,.94,1.73,b+.104,4,0x1e1912)
 for(let j=-2;j<=2;j++)plank(wx+j*.15,.94,b+.149,wx+j*.15,1.73,b+.149,.021)
 for(let y of [.91,1.75])plank(wx-.51,y,b+.158,wx+.51,y,b+.158,.058)}
 }
 yaw=angle
 const roof=(x,z,s)=>at(x,top-.12+s*2.67+.054*Math.cos(x*1.6)+.03*Math.sin(z*4),z)
 for(let side of [-1,1]){
 const left=roof(-(w+.51),2.72*side,0),right=roof(w+.51,2.72*side,0)
 const lt=roof(1.41-w,0,1),rt=roof(w-1.41,0,1)
 for(const [a,b,c,d] of side===1?[[left,right,rt,lt],[right,roof(w+.51,-2.72,0),rt,rt]]:[[right,left,lt,rt],[left,roof(-w-.51,2.72,0),lt,lt]]){
 const length=a.distanceTo(b),n=Math.ceil(length*3)
 // Interpolate every course from the same corner points to seal the hips.
 function roofPoint(u,v){
 const q=a.clone().lerp(b,u).lerp(d.clone().lerp(c,u),v)
 q.y+=.24-.117*Math.sin(pi*v)+.035*Math.sin(q.x*4+q.z*2)*(1-v)
 return q}
 for(let i=0;i<n;i++){
 const f=i/n,t=(i+1)/n,P=roofPoint(f,0),Q=roofPoint(t,0)
 for(let j=0;j<5;j++){
 const v=j/5,u=(j+1)/5
 const A=roofPoint(f,v),B=roofPoint(t,v),C=roofPoint(t,u),D=roofPoint(f,u)
 const id=groups[2];let k=id.uv.length
 quad(2,j===4?0xafa07c:0xada48e,A,B,C,D)
 for(const h of [A,B,C,A,C,D]){
 id.uv[k++]=((h.x-a.x)*(b.x-a.x)+(h.z-a.z)*(b.z-a.z))/length*.46
 id.uv[k++]=.08+.73*(h===A||h===B?v:u)
 }}
 const low=P.clone(),low2=Q.clone()
 low.y-=.29;low2.y-=.29
 quad(2,0x6c5034,low,low2,Q,P,.16,.15)
 for(let j=0;j<13;j++){
 const h=rng(),base=P.clone().lerp(Q,h),tip=base.clone()
 tip.y-=.19+rng()*.21;tip.x+=rng()*.09-.045;tip.z+=rng()*.09-.045
 quad(4,0xa88d60,tip,tip,base.clone().lerp(Q,.143),base)}
 }
 stick(a.clone().add(new V(0,.26,0)),d.clone().add(new V(0,.26,0)),.046,0x775535)
 }}
 stick(roof(1.41-w,0,1).add(new V(0,.23,0)),roof(w-1.41,0,1).add(new V(0,.23,0)),.158,0xa1906e,8)
 const flue=at(w*.35,top+3.02,.48)
 stick(at(w*.35,top+1.24,.48),flue,.18,0x70503b,8)
 stacks.push(flue)
 }
 cottage(-3,16,pi+.07,3.52,.12);cottage(5.4,16.1,pi-.11,3.08,0)
 cottage(-11.85,6,1.45,3.3,.32);cottage(12.4,6,-1.46,3.66,.16)
 cottage(12.75,-4,-1.62,3.69,.02);cottage(4.1,-12,.09,4,.17);cottage(-5.22,-12.6,-.19,3.51,.04)
 // Frayed reed bundles over the low front eave.
 center.set(0,0,0);yaw=0
 for(let i=0;i<42;i++){
 const x=-5.46+i*.26,y=3.86+.037*Math.cos(i*.81)
 quad(2,0x9f8353,at(x,y,5.22),at(x+.27,y,5.22),at(x+.27,4.31,5.11),at(x,4.31,5.11),.147,.34)
 for(let j=0;j<13;j++){
 const v=x+rng()*.26,tip=at(v,y-.043-rng()*.185,5.244)
 quad(4,0x87683d,tip,tip,at(v+.026,y+.05,5.23),at(v,y+.05,5.23))}}
 // A cart beside the entrance with spoked wheels, iron rims and a low bed.
 center.set(4.46,0,7.07);yaw=-.36
 for(let side of [-1,1]){
 const x=side*.91
 const hub=at(x,.62,0)
 for(let j=0;j<24;j++){
 const edge=(i,r)=>at(x,.62+r*Math.cos(i*tau/24),r*Math.sin(i*tau/24))
 stick(edge(j,.574),edge(j+1,.574),.058,0x8a623b)
 stick(edge(j,.624),edge(j+1,.624),.017,0x383536)
 if(j%2===0)stick(hub,edge(j,.57),.034,0xad8252)}
 stick(at(x-.19,.62,0),at(x+.19,.62,0),.12,0x876043,8)
 stick(at(x*.66,.68,-1.01),at(x*.66,.147,2.19),.057,0x705136)
 for(let k=0;k<5;k++){
 const Y=.64+.133*k
 const v=side*(.538+k*.048)
 quad(0,0x926f51,at(v,Y,-.92),at(v,Y,1.05),at(v+side*.04,Y+.113,1.05),at(v+side*.04,Y+.113,-.92),.88,.09)
 if(k<4)quad(0,0x926e4e,at(-.565,Y,side*.928),at(.565,Y,side*.928),at(.62,Y+.116,side*.928),at(-.62,Y+.116,side*.928),.8,.08)}
 for(let z of [-.79,.79])stick(at(.5*side,.53,z),at(.778*side,1.4,z),.046,0x74563e)}
 quad(0,0x795533,at(-.57,.61,-1),at(-.57,.61,1),at(.57,.61,1),at(.57,.61,-1))
 stick(at(-.94,.62,0),at(.94,.62,0),.082,0x523728)
 // Seed individual tufts along wattle, away from the worn route.
 for(let i=0;i<5900;i++){
 const x=rng()*28-14,z=rng()*26-13
 if(Math.abs(x)<5.28&&z<4.21&&z>-4.83)continue
 if(Math.abs(z-4.48)<.63&&Math.abs(x)>1.58||Math.abs(Math.abs(x)-7.6)<.57||Math.abs(z-11.56)<.81||Math.abs(x)>8||z<-6.8||z>11.2||z>5&&Math.abs(x)>3.4&&rng()<.24){
 const h=.06+rng()**2*.32
 for(let j=0;j<8;j++){
 const a=new V(x+rng()*.16,-.01,z+rng()*.17),b=a.clone().add(new V(.016+rng()*.017,0,.014))
 const tip=a.clone().add(new V(rng()*.38-.14,h*(.54+rng()*.78),rng()*.27-.11))
 quad(4,[0x756835,0x746934,0x9f8541,0x60582d][j%4],a,b,tip,tip,1,1,2.05)}
 }}
 const grit=load('brown_mud_02Diffuse')
 groups.forEach((g,i)=>{
 const geo=new T.BufferGeometry()
 for(const [attr,src,size] of [['position',g.p,3],['color',g.c,3],['uv',g.uv,2]] as const)geo.setAttribute(attr,new T.Float32BufferAttribute(src,size))
 const mat=new T.MeshBasicMaterial({vertexColors:true,map:tex[i],side:T.DoubleSide})
 if(i<4){
 mat.customProgramCacheKey=()=> 'weather'+i
 mat.onBeforeCompile=shader=>{
 shader.uniforms.grit={value:grit}
 shader.vertexShader='varying vec3 wPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',  '#include <begin_vertex>\nwPos=position;')
 shader.fragmentShader='uniform sampler2D grit;varying vec3 wPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${i===2?'diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);':''}
 ${i===1?'diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));':''}
 `)}}
 scene.add(new T.Mesh(geo,mat))})
 const smoke=stacks.flatMap((p,k)=>Array.from({length:12},(_,i)=>{
 const o=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,color:0xc1b7a5}))
 scene.add(o);return {p,k,i,o}}))
 return {shade,update(t){
 for(const {p,k,i,o} of smoke){
 const f=(i/12+t*.14+k*.13)%1
 o.position.copy(p).add(new V(f*f*2+Math.sin(i+t)*.09,f*3.1,.11*Math.cos(i*t)))
 o.scale.setScalar(.86+3.61*f);o.material.opacity=.56*(1-f)}
 }}
}
