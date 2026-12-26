import * as T from 'three'
import {cartRoads, wheelWear} from './cart-roads'
import {cottage, paneColour, shakes} from './cottages'
import {meadow,castMeadow,hamlet} from './meadow'
import {canvasTex,seeded} from './surfaces'
import {cartAt,cartAngle,leafDrifts,reedEave,timberCart,verges} from './yard'
import type {Daylight} from './lighting'

// The distant flues all burn the same fuel. Keep all eighteen puffs in
// one billboard draw, reusing the glow falloff, daylight and distance fog.
function chimneySmoke(scene: T.Group, stacks: T.Vector3[], glow: T.Texture, sun: Daylight) {
  const p: number[] = [],
    uv: number[] = [],
    puff: number[] = [],
    indices: number[] = []
  stacks.forEach(({ x, y, z }, k) => {
    for (let i = 0; i < 6; i++) {
      const b = p.length / 3
      for (let v = 0; v < 4; v++) {
        p.push(x, y, z)
        puff.push(i, k * 0.13)
      }
      uv.push(0, 0, 1, 0, 1, 1, 0, 1)
      indices.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('puff', new T.Float32BufferAttribute(puff, 2))
  geo.setIndex(indices)
  const material = new T.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, color: 0xc1b7a5 })
  const time = { value: 0 }
  material.onBeforeCompile = shader => {
    shader.uniforms.drift = time
    shader.vertexShader =
      'attribute vec2 puff; uniform float drift; varying float fade;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `
       float f=fract(puff.x/6.+drift*.095+puff.y);
       vec3 wind=vec3(-f*f*1.75+sin(puff.x+drift)*.09, f*3.1, .11*cos(puff.x*drift));
       vec4 mvPosition=modelViewMatrix*vec4(transformed+wind,1.);
       mvPosition.xy+=(uv-.5)*(.86+3.61*f);
       gl_Position=projectionMatrix*mvPosition;
       fade=1.-f;
     `,
      )
    shader.fragmentShader =
      'varying float fade;\n' +
      shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a*=fade;')
  }
  const smoke = new T.Mesh(geo, material)
  // The shader moves the corners beyond the flues. Draw behind the
  // nearer translucent lamp halos and sparks, still testing opaque depth.
  smoke.frustumCulled = false
  smoke.renderOrder = -1
  scene.add(smoke)
  return (t: number) => {
    time.value = t
    material.opacity = 0.65 * sun.windowLight.g
  }
}

// The village uses its own daylight pass. Colour variation and ambient
// occlusion are stored directly on the static geometry.
export function village(scene,load,glow,software,sun:Daylight){
 const rng=seeded(117),tau=Math.PI*2,pi=Math.PI
 const leaves=leafDrifts()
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
 cast(4.04,7.58,2.34,2.62,.54,4,cartAngle)
 cast(4.46,7.07,1.63,2.2,.84,3,cartAngle)
 for(const side of [-1,1]){
   const wheel=cartAt(.91*side,0,0),shaft=cartAt(.6*side,0,1.62)
   cast(wheel.x,wheel.z,.26,.51,.9,1,cartAngle)
   cast(shaft.x,shaft.z,.16,1.28,.71,1,cartAngle)
   cast(side*4.53,4.32,5.92,.24,.62,1)
   cast(side*7.58,7.86,.17,7.25,.76,1)
 }
 cast(0,11.8,16,.81,.76,3)
 cast(0,11.53,15.3,.25,.67,1)
 for(const x of [-.72,.76,2.24])cast(x,11.56,.32,.34,.84,1)
 c.fillStyle='rgba(0,0,0,.44)'
 c.beginPath()
 for(const {x,z,radius:r,angle} of leaves){
   c.moveTo(x-.01+r*Math.cos(angle),z+.014+r*Math.sin(angle))
   c.ellipse(x-.01,z+.014,r,r*.58,angle,0,tau)
 }
 c.fill()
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
 // A little light behind the mullions at dusk. Vary the lit rooms,
 // keeping the stored day, visibility and geometry completely independent.
 const panes:number[]=[]
 // Keep long runs of wattle out of the village-wide timber mesh. Each run
 // can then be culled independently when looking away from the yard.
 const fences:ReturnType<typeof batch>[]=[]
 const V=T.Vector3,dir=new V(.56,.79,.24).normalize()
 let center=new V(),yaw=0
 function at(x,y,z){return new V(x*Math.cos(yaw)+z*Math.sin(yaw)+center.x,y,-x*Math.sin(yaw)+z*Math.cos(yaw)+center.z)}
 function quad(id,c,a,b,d,e,w=1,h=1,ao=1,alongGrain=false){
 const g=groups[id],normal=new V().crossVectors(b.clone().sub(a),e.clone().sub(a)).normalize()
 const light=.24+.92*Math.max(0,normal.dot(dir))+.1*normal.y
 const tint=new T.Color(c).multiplyScalar(light*(id===2?1:.81+rng()*.32))
 const start=rng()*.8
 const points=[a,b,d,e],base=g.p.length/3
 g.indices.push(base,base+1,base+2)
 if(d!==e)g.indices.push(base,base+2,base+3)
 for(let i=0;i<(d===e?3:4);i++){
 const pt=points[i],l=(i>1?ao:1)*(.6+.4*Math.min(1,Math.max(0,pt.y*3)))
 g.p.push(pt.x,pt.y,pt.z)
 if(tex[id]){
   const u=i===1||i===2?w:0,v=i>1?h:0
   if(alongGrain)g.uv.push(start+v,u)
   else g.uv.push(start+u,v)
 }else panes.push(i===1||i===2?1:0,i>1?1:0,c===paneColour ? .31+start*.86 : 0)
 g.c.push(tint.r*l,tint.g*l,tint.b*l)}
 }
 function stick(a,b,r,c,faces=5,cap=false,back?:number){
 const v=b.clone().sub(a).normalize()
 const u=new V().crossVectors(v,Math.abs(v.y)>.92?new V(0,0,1):new V(0,1,0)).normalize()
 const t=new V().crossVectors(v,u)
 const off=i=>u.clone().multiplyScalar(r*Math.cos(tau*i/faces)).addScaledVector(t,r*Math.sin(tau*i/faces))
 for(let i=0;i<faces;i++){
 const p=off(i),q=off(i+1)
 quad(0,c,a.clone().add(p),a.clone().add(q),b.clone().add(q),b.clone().add(p),r*2.5,a.distanceTo(b)*.86)}
 // Cut stakes show the top. The cart's load shows both ends. Close
 // each exposed end with one piece of grain on the same rim as the bark.
 function cut(point:T.Vector3,colour:number){
   const g=groups[0],top=new T.Color(colour).multiplyScalar(.92)
   const base=g.p.length/3
   for(let j=0;j<faces;j++){
     const d=off(j)
     g.p.push(point.x+d.x,point.y+d.y,point.z+d.z)
     g.uv.push(.5+d.dot(u),.5+d.dot(t))
     g.c.push(top.r,top.g,top.b)
   }
   for(let i=1;i<faces-1;i++){
     if(point===a)g.indices.push(base,base+i+1,base+i)
     else g.indices.push(base,base+i,base+i+1)
   }
 }
 if(cap)cut(b,c)
 if(back!==undefined)cut(a,back)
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
 // Split hazel winds around every other stake. Both sides run from a
 // sunlit crown to a dark lower lip. The underside is below eye level
 // throughout the yard; the end cuts disappear into the larger stakes.
 for(let k=0;k<Math.floor(height/.065);k++){
   let prev
   const bark=[0xa5815e,0x976d45,0x866449,0xb5956b,0x916e54][k%5]
   for(let j=0;j<=count*2;j++){
     const u=j*gap/2,y=.042+k*.065+.024*Math.sin(j*.7+k*.26)+rng()*.012
     const v=(j===0||j===count*2 ? .026 : .077)*Math.cos(j*pi/2+k*pi)+rng()*.015
     // Reinvest the old two hidden faces' random samples in a rough
     // profile, keeping all subsequent village detail on the same seed.
     const h=j ? .022+rng()*.012 : .027,depth=j ? .024+rng()*.019 : .033
     const back=j ? .024+rng()*.008 : .027,front=j ? .022+rng()*.012 : .029
     const tilt=j?(rng()-.5)*.016:0
     const top=at(u,y+h,v+tilt),a=at(u,y-depth,v-back),b=at(u,y-depth,v+front)
     if(prev){
       quad(0,bark,top,prev.top,prev.b,b,gap*.35,.048,.29,true)
       quad(0,bark,prev.top,top,a,prev.a,gap*.35,.048,.33,true)
     }
     prev={top,a,b}
   }
 }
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
 reedEave(quad,stick)
 timberCart(quad,stick)
 verges(quad,leaves,wear)
 const grit=load('brown_mud_02Diffuse')
 function mesh(g:ReturnType<typeof batch>,mat:T.MeshBasicMaterial){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(g.c,3))
   if(mat.map)geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2))
   else geo.setAttribute('pane',new T.Float32BufferAttribute(panes,3))
   geo.setIndex(g.indices)
   const layer=new T.Mesh(geo,mat)
   // Give the opaque shed first use of the depth buffer before texturing
   // the distant cottages. The soil, meadow and sky already render later.
   layer.renderOrder=2
   scene.add(layer)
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
 if (!tex[i]) mat.onBeforeCompile=shader=>{
   shader.vertexShader='attribute vec3 pane; varying vec3 windowPane;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\nwindowPane=pane;')
   shader.fragmentShader='varying vec3 windowPane;\n'+shader.fragmentShader.replace(
     '#include <color_fragment>',`
     #include <color_fragment>
     vec2 d=windowPane.xy-vec2(.44,.26);
     float dim=1.-smoothstep(.14,.56,diffuse.g);
     float light=smoothstep(.36,.94,windowPane.z)*dim*(.18+.73*exp(-5.*dot(d,d)));
     diffuseColor.rgb+=vec3(1.,.427,.099)*light;
   `)
 }
 if(i===0)for(const fence of fences)mesh(fence,mat)
 mesh(g,mat)})
 return {shade,grit,update:chimneySmoke(scene,stacks,glow,sun)}
}
