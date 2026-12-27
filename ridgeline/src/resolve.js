import * as T from 'three'

// One five-sample spatial pass. The four axial neighbours catch one-pixel
// features (e.g. the sight bezel) even when all four diagonals miss them.
export function createResolve(){
  // All four neighbours land on pixel centres. Use point sampling for
  // those taps, matching the centre texelFetch without blending across edges.
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,
    minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  const step=new T.Vector2()
  let transientDepth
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
      vec3 sampleAt(vec2 d){return textureLod(frame,st+pixel*d,0.).rgb;}
      void main(){
        vec3 base=texelFetch(frame,ivec2(gl_FragCoord.xy),0).rgb;
        vec3 a=sampleAt(vec2(-1.,0.)),b=sampleAt(vec2(1.,0.)),
             c=sampleAt(vec2(0.,-1.)),d=sampleAt(vec2(0.,1.));
        float A=toneOf(a),B=toneOf(b),C=toneOf(c),D=toneOf(d),E=toneOf(base);
        float hi=max(E,max(max(A,B),max(C,D))),lo=min(E,min(min(A,B),min(C,D)));
        float span=hi-lo,threshold=.010+.050*hi;
        // Weight stair steps and isolated glints more heavily than a long,
        // straight edge. Fade in the filter to avoid a pop during slow pans.
        float corner=min(abs(A-B),abs(C-D));
        float residual=abs(E-(A+B+C+D)*.25);
        float weight=min(.61,.26+(.36*residual+.20*corner)/max(span,threshold));
        weight*=clamp((span-threshold)/threshold,0.,1.);
        base=mix(base,(a+b+c+d)*.25,weight);
        // Fixed optical falloff. No exposure variation or temporal grain.
        vec2 v=(st-.5)*vec2(1.1,1.);
        float vignette=1.-.30*dot(v,v);
        base=base*1.04-vec3(.014,.013,.012);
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
      // The final pass only reads colour. A tile renderer can now drop
      // the full-resolution depth buffer before switching framebuffers.
      const gl=renderer.getContext()
      gl.invalidateFramebuffer(gl.FRAMEBUFFER,transientDepth??=[gl.DEPTH_ATTACHMENT])
      renderer.setRenderTarget(null)
      renderer.render(tri,camera)
    },
    dispose(){target.dispose();geometry.dispose();material.dispose()}
  }
}
