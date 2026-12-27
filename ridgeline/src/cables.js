import * as T from 'three'
import {atmosphere} from './light.js'

// The old three-sided rods broke into dots below one pixel. A strip follows
// the same sagging centreline, with half a pixel of coverage on either side.
export const cableRadius=.015
export function cables(spans,lightDir){
  if(!spans.length)return null
  const position=[],axis=[],index=[]
  for(const [a,b] of spans){
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
    if(!dx&&!dz)continue
    for(let i=0;i<=5;i++){
      const t=i/5,angle=t*Math.PI
      const j=position.length/3
      for(const side of [-1,1]){
        position.push(a.x+t*dx,a.y+t*dy-.52*Math.sin(angle),a.z+t*dz)
        axis.push(dx,dy-.52*Math.PI*Math.cos(angle),dz,side)
      }
      if(i)index.push(j-2,j-1,j,j,j-1,j+1)
    }
  }
  if(!index.length)return null
  const geometry=new T.BufferGeometry(),size=new T.Vector2()
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geometry.setAttribute('axis',new T.Float32BufferAttribute(axis,4))
  geometry.setIndex(index)
  const material=new T.ShaderMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
    uniforms:{lightDir,viewport:{value:size}},
    vertexShader:`${atmosphere}
      uniform vec2 viewport;
      attribute vec4 axis;
      varying vec2 strip;
      varying vec3 color;
      void main(){
        vec3 p=(viewMatrix*vec4(position,1.)).xyz;
        vec3 tangent=mat3(viewMatrix)*axis.xyz;
        vec2 line=tangent.xy*(-p.z)+p.xy*tangent.z;
        vec2 across=vec2(-line.y,line.x)*inversesqrt(max(1e-10,dot(line,line)));
        gl_Position=projectionMatrix*vec4(p,1.);
        float r=${cableRadius}*.5*viewport.y*projectionMatrix[1][1];
        float offset=axis.w*(r+.5*abs(p.z));
        gl_Position.xy+=across*offset*2./viewport;
        strip=vec2(offset,r);
        vec3 ray=position-cameraPosition;
        vec4 mist=haze(position.y,length(ray),max(0.,dot(normalize(ray),lightDir)));
        color=vec3(.115,.127,.134)*mist.w+mist.rgb;
      }`,
    fragmentShader:`
      varying vec2 strip;
      varying vec3 color;
      void main(){
        vec2 pixels=strip*gl_FragCoord.w;
        float cover=min(pixels.y*2.,pixels.y+.5-abs(pixels.x));
        gl_FragColor=vec4(color,clamp(cover,0.,1.));
      }`
  })
  const wires=new T.Mesh(geometry,material)
  wires.onBeforeRender=renderer=>renderer.getDrawingBufferSize(size)
  return wires
}
