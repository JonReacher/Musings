import {GpuTimer,webglOptions,emulated} from '../../src/index.js'
import {dot} from './math.js'

const vertex=`#version 300 es
in vec3 position;
in vec4 tint;
uniform vec4 rightAxis, upAxis, forwardAxis;
uniform vec2 scale;
out vec4 shade;
out vec3 edge;
void main(){
  vec4 p=vec4(position,1.);
  float z=dot(p,forwardAxis);
  const float near=.4, far=600.;
  gl_Position=vec4(scale*vec2(dot(p,rightAxis),dot(p,upAxis)),
    ((far+near)*z-2.*near*far)/(far-near), z);
  edge=vec3(0.);
  edge[gl_VertexID%3]=1.;
  shade=tint;
}`
const fragment=`#version 300 es
precision highp float;
uniform bool wire;
in vec4 shade;
in vec3 edge;
out vec4 result;
void main(){
  vec3 dist=edge/max(fwidth(edge),vec3(.000001));
  float k=smoothstep(.1,1.22,min(dist.x,min(dist.y,dist.z)));
  result=wire?mix(vec4(1.,.93,.87,1.),vec4(shade.rgb*.25,1.),k):shade;
}`

function program(gl){
  const p=gl.createProgram()
  for(const [kind,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const s=gl.createShader(kind)
    gl.shaderSource(s,src)
    gl.compileShader(s)
    gl.attachShader(p,s)
    gl.deleteShader(s)
  }
  gl.linkProgram(p)
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('WebGL shader link failed')
  gl.useProgram(p)
  return p
}

// Interleave xyz and four normalized colour bytes. Static geometry only
// crosses the CPU/GPU boundary when the scene or lighting changes.
class Triangles {
  constructor(gl,shader,dynamic){
    this.gl=gl
    this.dynamic=dynamic
    this.vao=gl.createVertexArray()
    gl.bindVertexArray(this.vao)
    this.buffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer)
    for(const [name,components,type,offset] of [
      ['position',3,gl.FLOAT,0],['tint',4,gl.UNSIGNED_BYTE,12]
    ]){
      const index=gl.getAttribLocation(shader,name)
      gl.vertexAttribPointer(index,components,type,offset!==0,16,offset)
      gl.enableVertexAttribArray(index)
    }
  }
  draw(mesh){
    const gl=this.gl
    gl.bindVertexArray(this.vao)
    if(this.dynamic||this.mesh!==mesh){
      const n=mesh.count*12
      if(!this.words||this.words.length<n)this.words=new Uint32Array(n)
      const v=this.words,d=mesh.words
      for(let i=0,j=0;i<mesh.length;i+=10){
        for(let k=i;k<i+9;k+=3){
          v[j++]=d[k];v[j++]=d[k+1];v[j++]=d[k+2];v[j++]=d[i+9]
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer)
      gl.bufferData(gl.ARRAY_BUFFER,v,this.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW,0,n)
      this.mesh=mesh
    }
    gl.drawArrays(gl.TRIANGLES,0,mesh.count*3)
  }
}

export class WebGL {
  constructor(canvas,forced,enhanced,onLost){
    // The transparent layer composites over the same procedural sky as software.
    const gl=canvas.getContext('webgl2',{...webglOptions(forced),alpha:true,antialias:enhanced})
    if(!gl)throw Error('WebGL 2 unavailable')
    this.gl=gl
    try{
      const ext=gl.getExtension('WEBGL_debug_renderer_info')
      this.driver=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):''
      this.emulated=emulated(this.driver)
      if(this.emulated&&!forced)throw Error('Emulated WebGL driver')
      this.name=this.emulated?'WebGL 2 · emulated':'WebGL 2'
      this.software=false
      const shader=program(gl)
      this.static=new Triangles(gl,shader,false)
      this.moving=new Triangles(gl,shader,true)
      this.uniforms={}
      for(const key of ['rightAxis','upAxis','forwardAxis','scale','wire'])
        this.uniforms[key]=gl.getUniformLocation(shader,key)
      gl.enable(gl.DEPTH_TEST)
      gl.depthFunc(gl.LEQUAL)
      this.msaa=!!gl.getContextAttributes()?.antialias
      this.resetTiming()
      this.lost=onLost
      canvas.addEventListener('webglcontextlost',this.lost)
    }catch(err){
      this.dispose()
      throw err
    }
  }
  resetTiming(){
    this.timer?.dispose()
    this.timer=new GpuTimer(this.gl)
  }
  render(scene,cam,wire){
    const {gl,uniforms:u,timer}=this
    if(gl.isContextLost())throw Error('WebGL context lost')
    const {width:w,height:h,origin,focal}=cam
    timer.poll()
    timer.begin('scene')
    gl.viewport(0,0,w,h)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    for(const key of ['right','up','forward']){
      const axis=cam[key]
      gl.uniform4f(u[key+'Axis'],...axis,-dot(axis,origin))
    }
    gl.uniform2f(u.scale,2*focal/w,2*focal/h)
    gl.uniform1i(u.wire,wire)
    this.static.draw(scene.mesh)
    this.moving.draw(scene.moving)
    timer.end()
  }
  dispose(){
    const {gl}=this
    if(this.lost)gl.canvas.removeEventListener('webglcontextlost',this.lost)
    this.timer?.dispose()
    if(!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
