import * as T from 'three'
import {cartRoads, wheelWear} from './cart-roads'
import {cottage, shakes} from './cottages'
import {meadow,castMeadow,hamlet} from './meadow'
import {canvasTex,seeded} from './surfaces'
import type {Daylight} from './lighting'

// The village uses its own daylight pass. Colour variation and ambient
// occlusion are stored directly on the static geometry.
export function village(scene,load,glow,software,sun:Daylight){
 const rng=seeded(117),tau=Math.PI*2,pi=Math.PI
 const shade=canvasTex(1024,1024,c=>{
 c.fillStyle='#fff';c.fillRect(0,0,1024,1024)
 const pixelsPerMetre=16
 c.translate(512,512);c.scale(pixelsPerMetre,pixelsPerMetre)
 function cast(x,z,w,d,alpha,blur,angle=0){
   c.save()
   c.translate(x,z)
   c.rotate(angle)
   // Canvas blur is in pixels. Include four standard deviations around
   // the shadow so each small cast avoids filtering the entire 1024² mask.
   const pad=4*blur/pixelsPerMetre
   c.beginPath()
   c.rect(-w/2-pad,-d/2-pad,w+2*pad,d+2*pad)
   c.clip()
   c.filter='blur('+blur+'px)'
   c.fillStyle='rgba(0,0,0,'+alpha+')'
   c.fillRect(-w/2,-d/2,w,d)
   c.restore()
 }
 cast(0,1,10.7,10,.42,5)
 cast(-1.32,2.83,10.7,8.6,.38,2)
 for(let x of [-4.8,-1.68,1.68,4.8])cast(x-.51,5.52,.22,3.35,.52,1,.38)
 for(let s of [-1,1]){
 cast(s*3.13-.22,4.74,3.6,.93,.61,2)
 cast(s*7.58,7.86,.63,7,.72,3)
 cast(s*4.92,0,.68,9,.62,4)}
 cast(4.04,7.58,2.34,2.62,.65,4,-.38);cast(4.38,7.1,2.2,1.22,.83,4,-.36)
 cast(0,11.8,16,.81,.76,3)
 castMeadow(c,cast)
 for(let i=0;i<550;i++){
 const x=rng()*26-13,z=rng()*27-13
 if(Math.abs(x)<5||Math.abs(x)<7&&z>6)continue
 c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.ellipse(x,z,rng()*.88,rng()*.4,0,0,tau);c.fill()}
 cartRoads(c)
 })
 const wear=wheelWear(shade.image)
 meadow(scene,wear,sun)
 // Shared triangle streams keep the woven fences and roof fringes inexpensive.
 const tiles=shakes()
 if(software)shade.anisotropy=tiles.anisotropy=1
 const tex=[load('rough_woodDiffuse'),load('plastered_wall_03Diffuse'),load('reed_roof_04Diffuse'),load('old_stone_wallDiffuse'),null,tiles]
 const batch=()=>({p:[] as number[],uv:[] as number[],c:[] as number[],indices:[] as number[]})
 const groups=tex.map(batch)
 // Keep long runs of wattle out of the village-wide timber mesh. Each run
 // can then be culled independently when looking away from the yard.
 const fences:ReturnType<typeof batch>[]=[]
 const V=T.Vector3,dir=new V(.56,.79,.24).normalize()
 let center=new V(),yaw=0
 function at(x,y,z){return new V(x*Math.cos(yaw)+z*Math.sin(yaw)+center.x,y,-x*Math.sin(yaw)+z*Math.cos(yaw)+center.z)}
 function quad(id,c,a,b,d,e,w=1,h=1,ao=1){
 const g=groups[id],normal=new V().crossVectors(b.clone().sub(a),e.clone().sub(a)).normalize()
 const light=.24+.92*Math.max(0,normal.dot(dir))+.1*normal.y
 const tint=new T.Color(c).multiplyScalar(light*(id===2?1:.81+rng()*.32))
 const start=rng()*.8
 const points=[a,b,d,e],base=g.p.length/3
 g.indices.push(base,base+1,base+2)
 if(d!==e)g.indices.push(base,base+2,base+3)
 for(let i=0;i<(d===e?3:4);i++){
 const pt=points[i],l=(i>1?ao:1)*(.6+.4*Math.min(1,Math.max(0,pt.y*3)))
 g.p.push(pt.x,pt.y,pt.z);g.uv.push(start+(i===1||i===2?w:0),i>1?h:0)
 g.c.push(tint.r*l,tint.g*l,tint.b*l)}
 }
 function stick(a,b,r,c,faces=5,cap=false){
 const v=b.clone().sub(a).normalize()
 const u=new V().crossVectors(v,Math.abs(v.y)>.92?new V(0,0,1):new V(0,1,0)).normalize()
 const t=new V().crossVectors(v,u)
 const off=i=>u.clone().multiplyScalar(r*Math.cos(tau*i/faces)).addScaledVector(t,r*Math.sin(tau*i/faces))
 for(let i=0;i<faces;i++){
 const p=off(i),q=off(i+1)
 quad(0,c,a.clone().add(p),a.clone().add(q),b.clone().add(q),b.clone().add(p),r*2.5,a.distanceTo(b)*.86)}
 // The player looks down on the cut stakes. Close the exposed ends with
 // one continuous piece of end grain, using the same rim as the sides.
 if(!cap)return
 const g=groups[0],top=new T.Color(c).multiplyScalar(.92)
 const base=g.p.length/3
 for(let j=0;j<faces;j++){
 const d=off(j)
 g.p.push(b.x+d.x,b.y+d.y,b.z+d.z)
 g.uv.push(.5+d.dot(u),.5+d.dot(t))
 g.c.push(top.r,top.g,top.b)}
 for(let i=1;i<faces-1;i++)g.indices.push(base,base+i,base+i+1)
 }
 function fence(x,z,length,angle,height=1){
 const timber=groups[0]
 groups[0]=batch()
 center.set(x,0,z);yaw=angle
 const count=Math.round(length/.51),gap=length/count
 for(let j=0;j<=count;j++){
 const end=j===0||j===count
 const h=height+.065+rng()*.17
 const a=at(j*gap,-.08,0),b=at(j*gap+rng()*.13-.065,h,rng()*.04)
 stick(a,b,end?.085:.043,0x967457,5,true)
 stick(b,b.clone().add(new V(.008,.05,0)),end?.066:.031,0xbaa384,5,true)}
 for(let k=0;k<Math.floor(height/.065);k++){
 let a
 for(let j=0;j<=count*2;j++){
 const b=at(j*gap/2,.044+k*.065+.021*Math.sin(j*.7+k*.26)+rng()*.012,.069*Math.cos(j*pi/2+k*pi)+rng()*.015)
 if(a)stick(a,b,.026+rng()*.012,[0xab8a66,0x947155,0x755e4a,0x9e866e][k%4],4)
 a=b}}
 fences.push(groups[0])
 groups[0]=timber
 }
 fence(-5,4.29,3.52,0,1.13);fence(1.48,4.29,3.52,0,1.13)
 fence(-7.6,4.31,2.6,0);fence(5,4.31,2.6,0)
 fence(7.6,4.3,7.26,-pi/2,.86);fence(-7.6,4.3,7.26,-pi/2,.86)
 // The lane continues under a shut, braced hurdle across the wheel marks.
 fence(-7.6,11.56,6.86,0,.89);fence(2.26,11.56,5.34,0,.89)
 center.set(.76,0,11.56);yaw=0
 for(const sign of [-1,1]){
 const x=1.48*sign
 stick(at(x,-.06,0),at(x,1.18,0),.116,0x755339,6)
 stick(at(x,1.16,0),at(x,1.23,0),.127,0x534942,6,true)
 stick(at(0,.15,.04),at(x,.88,.04),.057,0x95724c,4)
 for(const y of [.19,.54,.87]){
 stick(at(-.02*sign,y,0),at(x,y,0),.087,0x997955,4)
 stick(at(x*.82,y,-.048),at(x,y,-.048),.064,0x4a443a,4)}
 }
 stick(at(0,.08,0),at(0,.99,0),.073,0x865d40,5,true)
 fence(5.08,-4.22,4.27,-pi/2,.86)
 fence(-1,-7.2,9,0,.83)
 const stacks=hamlet.map(home=>cottage(home,quad,stick)).filter(p=>p!==undefined)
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
 if(Math.abs(x)>8.8||z< -8||z>12.8||Math.abs(x)<5.28&&z<4.21&&z>-4.83)continue
 if(Math.abs(z-4.48)<.63&&Math.abs(x)>1.58||Math.abs(Math.abs(x)-7.6)<.57||Math.abs(z-11.56)<.81||Math.abs(x)>8||z<-6.8||z>11.2||z>5&&Math.abs(x)>3.4&&rng()<.24){
 if(wear(x+.08,z+.08)>.13)continue
 const h=.06+rng()**2*.32
 for(let j=0;j<8;j++){
 const a=new V(x+rng()*.16,-.01,z+rng()*.17),b=a.clone().add(new V(.016+rng()*.017,0,.014))
 const tip=a.clone().add(new V(rng()*.38-.14,h*(.54+rng()*.78),rng()*.27-.11))
 quad(4,[0x756835,0x746934,0x9f8541,0x60582d][j%4],a,b,tip,tip,1,1,2.05)}
 }}
 const grit=load('brown_mud_02Diffuse')
 function mesh(g:ReturnType<typeof batch>,mat:T.MeshBasicMaterial){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(g.c,3))
   if(mat.map)geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2))
   geo.setIndex(g.indices)
   scene.add(new T.Mesh(geo,mat))
 }
 groups.forEach((g,i)=>{
 const mat=new T.MeshBasicMaterial({vertexColors:true,map:tex[i],side:T.DoubleSide})
 mat.color=sun.outside
 if(tex[i]){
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
 ${i===5?`diffuseColor.rgb*=gl_FrontFacing ? clamp(.39+stain*1.8+speck,.58,1.4) : .16;`:''}
 ${i===3?'diffuseColor.rgb*=clamp(.24+2.6*stain+1.65*speck,.52,1.74);':''}
 ${i===2?'diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);':''}
 ${i===1?'diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));':''}
 `)}}
 if(i===0)for(const fence of fences)mesh(fence,mat)
 mesh(g,mat)})
 const smoke=stacks.flatMap((p,k)=>Array.from({length:6},(_,i)=>{
 const o=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,color:0xc1b7a5}))
 scene.add(o);return {p,k,i,o}}))
 return {shade,grit,update(t){
 for(const {p,k,i,o} of smoke){
 const f=(i/6+t*.095+k*.13)%1
 o.position.set(p.x-f*f*1.75+Math.sin(i+t)*.09,p.y+f*3.1,p.z+.11*Math.cos(i*t))
 o.scale.setScalar(.86+3.61*f);o.material.opacity=.65*(1-f)*sun.windowLight.g}
 }}
}
