import * as T from 'three'

// One fixed-cost spatial pass. No jitter or previous frames, so rapid pans and
// the holographic sight stay responsive. Only edges pay for directional taps.
export function createResolve(){
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false})
  const step=new T.Vector2()
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  const material=new T.ShaderMaterial({
    depthTest:false,depthWrite:false,
    uniforms:{frame:{value:target.texture},pixel:{value:step}},
    vertexShader:`varying vec2 st;
      void main(){st=position.xy*.5+.5;gl_Position=vec4(position,1.);}`,
    fragmentShader:`
      uniform sampler2D frame;
      uniform vec2 pixel;
      varying vec2 st;
      float toneOf(vec3 c){return dot(c,vec3(.264,.659,.077));}
      vec3 sampleAt(vec2 d){return texture2D(frame,st+pixel*d).rgb;}
      void main(){
        vec3 base=texture2D(frame,st).rgb;
        vec3 a=sampleAt(vec2(-.65,-.65)),b=sampleAt(vec2(.65,-.65)),
             c=sampleAt(vec2(-.65,.65)),d=sampleAt(vec2(.65,.65));
        float A=toneOf(a),B=toneOf(b),C=toneOf(c),D=toneOf(d),E=toneOf(base);
        float hi=max(max(A,B),max(C,D)),lo=min(min(A,B),min(C,D));
        float range=max(hi,E)-min(lo,E);
        if(range>max(.032,hi*.114)){
          vec2 along=vec2((A+B)-(C+D),(B+D)-(A+C));
          float peak=max(abs(along.x),abs(along.y));
          along/=max(.0001,peak);
          vec3 smoothEdge=(sampleAt(along*.603)+sampleAt(-along*.603))*.5;
          vec3 neighbors=(a+b+c+d)*.25;
          float tiny=clamp(abs(E-toneOf(neighbors))/max(.001,range),0.,1.);
          vec3 aa=mix(smoothEdge,neighbors,.085+tiny*.41);
          base=mix(base,aa,.85);
        }
        // Fixed optical falloff. No exposure variation or temporal grain.
        vec2 v=(st-.5)*vec2(1.1,1.);
        float vignette=1.-.36*dot(v,v);
        base=(base-vec3(.36,.36,.37))*1.06+vec3(.36,.36,.37);
        gl_FragColor=vec4(max(base,vec3(.008))*vignette,1.);
      }`
  })
  const tri=new T.Mesh(geometry,material),camera=new T.Camera()
  tri.frustumCulled=false
  return {
    target,
    start(renderer,w,h){
      target.setSize(w,h)
      step.set(1/w,1/h)
      renderer.setRenderTarget(target)
    },
    draw(renderer){
      renderer.setRenderTarget(null)
      renderer.render(tri,camera)
    },
    dispose(){target.dispose();geometry.dispose();material.dispose()}
  }
}
