import * as T from 'three'
import {budgets} from './effect-catalog.js'

// Clip the visible streak against the lens before projection, including
// incoming rounds that pass behind us. Linear interpolation in screen space
// is correct for reciprocal depth and keeps the tail behind intervening cover.
const a=new T.Vector3(),b=new T.Vector3()
export const tracerLife=.175
const tints=[[1,.27,.045],[.1,1,.52],[1,.055,.035]]
export function tracerMesh(){
  const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
  g.instanceCount=0
  for(const name of ['path','profile']){
    const attr=new T.InstancedBufferAttribute(new Float32Array(4*budgets.traces),4)
    g.setAttribute(name,attr.setUsage(T.DynamicDrawUsage))
  }
  g.setAttribute('tint',new T.InstancedBufferAttribute(new Float32Array(3*budgets.traces),3).setUsage(T.DynamicDrawUsage))
  const mesh=new T.Mesh(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    // Night resolve reads coverage from the low eighth of the alpha channel.
    // Keep ordinary source-over RGB and depth testing in every mode.
    blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,
    blendSrcAlpha:T.ConstantAlphaFactor,blendDstAlpha:T.ZeroFactor,blendAlpha:.125,
    uniforms:{pixel:{value:new T.Vector2()}},
    vertexShader:`
      uniform vec2 pixel;
      attribute vec4 path,profile;
      attribute vec3 tint;
      varying vec3 halo;
      varying vec2 st;
      varying float opacity;
      void main(){
        float t=position.x*.5+.5;
        vec2 delta=path.zw-path.xy;
        vec2 right=normalize(vec2(-delta.y,delta.x));
        vec2 p=mix(path.xy,path.zw,t)+profile.z*position.y*right;
        float q=mix(profile.x,profile.y,t);
        float depth=projectionMatrix[3][2]*q-projectionMatrix[2][2];
        gl_Position=vec4(p*pixel+vec2(-1.,1.),depth,1.);
        st=vec2(t,position.y);
        opacity=profile.w;
        halo=tint;
      }`,
    fragmentShader:`
      varying vec2 st;
      varying vec3 halo;
      varying float opacity;
      void main(){
        float r=abs(st.y);
        float core=max(0.,1.-r*2.6);
        float heat=(.25+.75*st.x)*min(1.,(1.-r)*(1.-r)+core);
        if(heat*opacity<.01)discard;
        vec3 glow=mix(halo,vec3(1.,.94,.68),core);
        gl_FragColor=vec4(glow,heat*opacity);
      }`
  }))
  // Canvas Y increases downwards, so reverse the triangle winding once.
  g.setIndex([0,1,2,2,1,3])
  mesh.frustumCulled=false
  mesh.renderOrder=2
  return mesh
}

export function projectTracer(mesh,event,cam,h,age,gain){
  const {start,end,local,s,tracer}=event
  // An ordinary bullet leaves only a brief, faint wake. Unspecified
  // ammunition (e.g. a Studio preview) uses the original amber streak.
  const t=age/(tracer?tracerLife:tracer===0?.07:.115)
  if(t>=1)return
  const length=Math.hypot(start.x-end.x,start.y-end.y,start.z-end.z)
  if(length<1)return
  const tail=Math.max(.68/length,(t-.24)*1.23),head=Math.min(1,.27+t*1.26)
  if(tail>=head)return
  a.lerpVectors(start,end,tail).applyMatrix4(cam.matrixWorldInverse)
  b.lerpVectors(start,end,head).applyMatrix4(cam.matrixWorldInverse)
  const near=-.27
  if(a.z>=near&&b.z>=near)return
  if(a.z>near)a.lerp(b,(near-a.z)/(b.z-a.z))
  if(b.z>near)b.lerp(a,(near-b.z)/(a.z-b.z))
  const q=-1/a.z,r=-1/b.z,w=h*cam.aspect,f=h*.5*cam.projectionMatrix.elements[5]
  // In first person the simulation launches just below the eye. Begin the
  // glowing wake at the lower edge of the sight, clear of the sight dot.
  const x=w*.5+f*a.x*q,y=h*.5-f*a.y*q+(local?h*.035*Math.max(0,1-4*t):0)
  let u=w*.5+f*b.x*r,v=h*.5-f*b.y*r
  if(Math.max(x,u)<-10||Math.min(x,u)>w+10||Math.max(y,v)<-10||Math.min(y,v)>h+10)return
  if((x-u)**2+(y-v)**2<2)v=y-1.5
  const g=mesh.geometry,i=g.instanceCount++
  mesh.material.uniforms.pixel.value.set(2/w,-2/h)
  g.attributes.path.setXYZW(i,x,y,u,v)
  g.attributes.tint.setXYZ(i,...tints[tracer||0])
  if(tracer===0)gain*=.42
  const radius=Math.min(8,Math.max(2.85,h*.0052))*(.7+.3*s)*(tracer?1.34:1)
  g.attributes.profile.setXYZW(i,q,r,radius,gain*Math.min(1,(1-t)*4))
}

// Scan a strip along the longer axis. Work is proportional to the visible
// length, even for an oblique shot which nearly crosses the eye.
export function drawTracers({w,h,depth,rgb,night},geometry){
  const path=geometry.attributes.path.array,profile=geometry.attributes.profile.array,tint=geometry.attributes.tint.array
  for(let i=0;i<geometry.instanceCount*4;i+=4){
    const j=i*.75,fr=tint[j]*255,fg=tint[j+1]*255,fb=tint[j+2]*255
    const dx=path[i+2]-path[i],dy=path[i+3]-path[i+1],steep=Math.abs(dy)>Math.abs(dx)
    const a=path[i+Number(steep)],b=path[i+Number(!steep)],du=steep?dy:dx,dv=steep?dx:dy
    const start=Math.max(0,Math.ceil(Math.min(a,a+du)-.5))
    const end=Math.min(steep?h:w,Math.ceil(Math.max(a,a+du)-.5))
    const width=profile[i+2]*Math.sqrt(1+(dv/du)**2),gain=profile[i+3]
    for(let u=start;u<end;u++){
      const t=(u+.5-a)/du,mid=b+dv*t
      const q=profile[i]+(profile[i+1]-profile[i])*t,energy=gain*(.25+.75*t)
      const stop=Math.min(steep?w:h,Math.ceil(mid+width-.5))
      for(let v=Math.max(0,Math.ceil(mid-width-.5));v<stop;v++){
        const k=steep?u*w+v:v*w+u
        if(depth[k]>=q)continue
        const r=Math.abs(v+.5-mid)/width,core=Math.max(0,1-r*2.6)
        const alpha=energy*Math.min(1,(1-r)**2+core)
        const c=rgb[k],inv=1-alpha
        const red=(c&255)*inv+(fr+(255-fr)*core)*alpha
        const green=(c>>8&255)*inv+(fg+(240-fg)*core)*alpha
        const blue=(c>>16&255)*inv+(fb+(173-fb)*core)*alpha
        // Alpha 254 is the renderer's direct-emitter marker at night.
        rgb[k]=(night&&alpha>.48?254:255)<<24|blue<<16|green<<8|red
      }
    }
  }
}
