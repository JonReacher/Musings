import * as T from 'three'
import {optics,rayVertex,lensFragment} from './optics.js'
import {nightFragment,nightUniforms,glarePoints} from './night-gl.js'
import {fireFragment,fireUniforms,fireSprites} from './fire-gl.js'
import {combatFragment,combatUniforms,setCombatUniforms} from './combat-gl.js'
import {skyRadius,mistHorizon} from './atmosphere.js'
import {daylightSky,gradeFragment} from './color-grade.js'
import {sampleMist,mistWidth,mistHeight,mistScale} from './mist.js'
import {NORMAL,NIGHT,THERMAL,sensorSeed} from './vision.js'

// Match the software sensor in the existing full-screen pass. The HUD is
// drawn separately, after the final opaque image reaches the canvas.
const aperture=`
  float aperture(){
    vec2 corner=min(st,1.-st)/pixel*max(pixel.x,pixel.y);
    float r=length(max(vec2(.25)-corner,vec2(0.)));
    vec2 v=st*2.-1.;
    return (1.-dot(vec2(.075,.055),v*v))*(1.-.28*smoothstep(.15,.29,r))*(1.-.98*smoothstep(.263,.283,r));
  }`
const sensor=`
  uniform int vision;
  uniform uint seed;
  uniform float gain;
  ${aperture}
  float grain(){
    uint i=uint(gl_FragCoord.y)*uint(1./pixel.x+.5)+uint(gl_FragCoord.x);
    uint a=(i^seed)*0x9e3779b9u;
    uint n=(a^(a>>16u))*0x85ebca6bu;
    return float((n>>24u)+(n&255u))-255.;
  }
  float luminanceOf(vec3 c){return dot(c,vec3(.375,.5,.125));}
  float temperature(vec4 p){
    float fire=max(0.,p.r-p.b-.384)*max(0.,p.r-.831)*7.97;
    float ambient=.055+.5*luminanceOf(p.rgb)+.125*(p.r-p.b);
    return clamp(ambient+(1.-p.a)+fire,0.,1.);
  }
  float bright(vec2 d){
    vec4 p=rgbaAt(d);
    #ifdef AFTER_DARK
    if(abs(p.a-.25)>.004)return 0.;
    #endif
    return max(0.,dot(p.rgb,vec3(.5,.375,.125))-.58);
  }
  vec3 intensify(vec3 c,float transmission){
    float x=luminanceOf(c)*gain;
    #ifdef AFTER_DARK
    x/=1.+4.15*luminanceOf(c);
    #endif
    float level=6.+438.*x/(1.+.95*x);
    vec2 d=vec2(.0063/pixel.y,0.);
    float sum=bright(d)+bright(-d)+bright(d.yx)+bright(-d.yx);
    d=vec2(.0045/pixel.y);
    sum+=bright(d)+bright(-d)+bright(vec2(d.x,-d.y))+bright(vec2(-d.x,d.y));
    float glow=sum*15.9375*transmission;
    float green=aperture()*clamp(level+glow+grain()*(480.-level)/8192.,0.,255.)/255.;
    float top=green*green*green*green;
    return vec3((3.+36.*green+149.*top)/255.,green,(2.+45.*green+109.*top)/255.);
  }`

// At contrast edges only, estimate coverage from the length of the
// stair step on each side. No previous frame or depth reads.
const edgeResolve=`
        if(span>threshold){
          float sw=toneOf(sampleAt(vec2(-1.,-1.))),se=toneOf(sampleAt(vec2(1.,-1.))),
                nw=toneOf(sampleAt(vec2(-1.,1.))), ne=toneOf(sampleAt(vec2(1.,1.)));
          // Estimate orientation from second differences across the edge.
          float h=2.*abs(C+D-2.*E)+abs(sw+nw-2.*A)+abs(se+ne-2.*B);
          float v=2.*abs(A+B-2.*E)+abs(sw+se-2.*C)+abs(nw+ne-2.*D);
          bool horizontal=h>=v;
          bool positive=abs((horizontal?D:B)-E)>abs((horizontal?C:A)-E);
          vec3 other=horizontal?(positive?d:c):(positive?b:a);
          vec2 tangent=horizontal?vec2(1.,0.):vec2(0.,1.);
          // Trace just a third of a pixel across the stronger contrast.
          // A 50/50 sample misses a one-pixel wire when the sides swap.
          vec2 offset=tangent.yx*(positive?1./3.:-1./3.);
          float jump=toneOf(other)-E;
          float scale=sign(jump)/max(abs(jump),.5*span);
          float reference=3.*E+jump;
          // Reuse the 3x3 for the first pair. Each bilinear sample
          // spans both sides of the edge, and the last covers steps 3–4.
          vec2 first=2.*(horizontal?vec2(A,B):vec2(C,D));
          first+=horizontal?(positive?vec2(nw,ne):vec2(sw,se))
                           :(positive?vec2(se,ne):vec2(sw,nw));
          vec2 near=(first-reference)*scale;
          vec2 next=vec2(toneOf(sampleAt(offset-2.*tangent)),toneOf(sampleAt(offset+2.*tangent)));
          vec2 last=vec2(toneOf(sampleAt(offset-3.5*tangent)),toneOf(sampleAt(offset+3.5*tangent)));
          next=(3.*next-reference)*scale;
          last=(3.*last-reference)*scale;
          vec2 keep1=max(1.-abs(near),0.),keep2=max(1.-abs(next),0.);
          vec2 run=.5+keep1*(1.+keep2*(1.+2.*max(1.-abs(last),0.)));
          // Only the end curving toward this pixel can reduce its coverage.
          vec2 toward=clamp(near+keep1*(next+keep2*2.*last),0.,1.);
          float shift=.5*(run.y-run.x)/(run.x+run.y);
          float coverage=abs(shift)*(shift>0.?toward.x:toward.y);
          // A small symmetric component keeps one-pixel lines and glints
          // stable when neither side has a clear direction.
          float residual=abs(E-(A+B+C+D)*.25)/span;
          // Thin leaves change coverage faster than a wall. Stabilise them
          // separately so the rifle sight and architectural edges stay crisp.
          float soft=mix(.46+.27*min(1.,2.*residual),.26+.23*min(1.,2.*residual),step(.25,surface));
          vec3 filtered=mix(base,(a+b+c+d)*.25,soft);
          filtered+=(other-base)*max(0.,coverage-soft*residual);
          base=mix(base,filtered,clamp((span-threshold)/threshold,0.,1.));
        }`

export function createResolve(enhanced=false,night=null,air=null,fire=null,variableAir=false,combat=false,grade=null){
  const cube=grade?new T.Data3DTexture(grade.cube,64,64,64):null
  const sky=grade?new T.DataTexture(grade.sky,256,1):null
  if(grade){
    cube.minFilter=cube.magFilter=T.LinearFilter
    cube.needsUpdate=sky.needsUpdate=true
  }
  // Only Enhanced samples between pixels when tracing an edge.
  const filter=enhanced?T.LinearFilter:T.NearestFilter
  const fog=variableAir||air?.density||grade
  const mist=variableAir||air?.visibility
  const lens=enhanced||night||fog||fire||combat?optics():null
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,
    depthTexture:lens?.uniforms.sceneZ.value??null,minFilter:filter,magFilter:filter})
  const step=new T.Vector2()
  let transientDepth
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  const material=new T.ShaderMaterial({
    depthTest:false,depthWrite:false,defines:night?{AFTER_DARK:1}:{},
    uniforms:{frame:{value:target.texture},pixel:{value:step},...lens?.uniforms,...(night?nightUniforms(night):{}),
      ...(fire?.field?fireUniforms(fire):{}),...(lens?combatUniforms():{}),
      mistGrid:{value:null},mistActive:{value:false},
      colorCube:{value:cube},skyRamp:{value:sky},
      airDensity:{value:air?.density??0},airGain:{value:air?.gain??1},
      airColor:{value:air?new T.Vector3(...air.color).multiplyScalar(1/255):new T.Vector3()},
      vision:{value:NORMAL},seed:{value:0},gain:{value:1}},
    vertexShader:`varying vec2 st;
      ${lens?rayVertex:''}
      void main(){
        ${lens?'setupRay();':''}
        st=position.xy*.5+.5;gl_Position=vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D frame;
      uniform vec2 pixel;
      uniform float airDensity,airGain;
      uniform vec3 airColor;
      ${mist?'uniform sampler2D mistGrid; uniform bool mistActive;':''}
      varying vec2 st;
      float toneOf(vec3 c){return dot(c,vec3(.264,.659,.077));}
      vec4 rgbaAt(vec2 d){return textureLod(frame,st+pixel*d,0.);}
      vec3 sampleAt(vec2 d){return rgbaAt(d).rgb;}
      ${sensor}
      ${lens?lensFragment+combatFragment:''}
      ${night||fire?.field?'uniform mat4 cameraWorld;':''}
      ${grade?gradeFragment:''}
      ${night?nightFragment:''}
      ${fire?.field?fireFragment:''}
      void main(){
        vec4 raw=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
        vec4 left=rgbaAt(vec2(-1.,0.)),right=rgbaAt(vec2(1.,0.)),
             down=rgbaAt(vec2(0.,-1.)),up=rgbaAt(vec2(0.,1.));
        if(vision==${THERMAL}){
          // A slightly softer detector footprint, including at silhouettes.
          float around=temperature(left)+temperature(right)+temperature(down)+temperature(up);
          float level=.72*temperature(raw)+.07*around+grain()/32640.;
          gl_FragColor=vec4(vec3(clamp(level,0.,1.)*aperture()),1.);
          return;
        }
        vec3 base=raw.rgb,a=left.rgb,b=right.rgb,c=down.rgb,d=up.rgb;
        ${enhanced?'float surface=min(raw.a,min(min(left.a,right.a),min(down.a,up.a)));':''}
        float A=toneOf(a),B=toneOf(b),C=toneOf(c),D=toneOf(d),E=toneOf(base);
        float hi=max(E,max(max(A,B),max(C,D))),lo=min(E,min(min(A,B),min(C,D)));
        float span=hi-lo,threshold=.010+.050*hi;
        ${enhanced?edgeResolve:`
        // Weight stair steps and isolated glints more heavily than a long,
        // straight edge. Fade in the filter to avoid a pop during slow pans.
        float corner=min(abs(A-B),abs(C-D));
        float residual=abs(E-(A+B+C+D)*.25);
        float weight=min(.61,.26+(.36*residual+.20*corner)/max(span,threshold));
        weight*=clamp((span-threshold)/threshold,0.,1.);
        base=mix(base,(a+b+c+d)*.25,weight);`}
        ${lens?'base=ripple(base);':''}
        ${night?'base=moonlight(raw,base);':`if(vision!=${NIGHT})${enhanced?'base=develop(base,surface);':'base=base*1.04-vec3(.014,.013,.012);'}`}
        ${fire?.field?'base=fireLight(base);':''}
        ${lens?'base=combatLight(base);':''}
        float transmission=1.;
        ${fog?`
        // Reconstruct camera metres from the same split depth as moonlight.
        // Hands stay clear, sky samples use the panorama radius.
        float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).x;
        ${grade?`if(vision==${NORMAL})base=daylight(base,z);`:''}
        float range=z>=1.?${skyRadius}.:z<handLens.x?0.:worldLens.z/(worldLens.x-z+worldLens.y);
        ${grade?`if(vision==${NORMAL}&&z>=1.)range=${daylightSky}.;`:''}
        vec3 tint=airColor;
        float density=airDensity;
        ${mist?`
        if(mistActive){
          vec2 size=vec2(${mistWidth}.,${mistHeight}.);
          vec2 uv=(vec2(st.x,1.-st.y)*(size-1.)+.5)/size;
          vec4 bank=textureLod(mistGrid,uv,0.);
          if(z>=1.)range=${mistHorizon}.;
          tint=bank.rgb;
          density*=bank.a*(255./${mistScale}.);
        }`:''}
        float t=1./(1.+density*range*range);
        transmission=t*t;
        base=mix(tint,base,transmission);`:''}
        ${air||variableAir?'base*=airGain;':''}
        if(vision==${NIGHT}){
          gl_FragColor=vec4(intensify(base,transmission),1.);
          return;
        }
        // Fixed optical falloff in normal sight.
        vec2 v=(st-.5)*vec2(1.1,1.);
        float vignette=1.-.30*dot(v,v);
        gl_FragColor=vec4(max(base,vec3(.008))*vignette,1.);
      }`
  })
  const tri=new T.Mesh(geometry,material),camera=new T.Camera()
  tri.frustumCulled=false
  const halos=night?glarePoints(night,material.uniforms):null
  const flames=fire?fireSprites(fire,material.uniforms,aperture):null
  let sceneCamera,sceneEnv,texture
  return {
    target,enhanced,
    start(renderer,w,h,cam,hand,env){
      target.setSize(w,h)
      step.set(1/w,1/h)
      sceneCamera=cam;sceneEnv=env
      // A change of stage only updates the depth filter and the light
      // uniforms. Keep the render target and the fire atlas resident.
      if(variableAir&&env.air!==air){
        air=env.air
        const u=material.uniforms
        u.airDensity.value=air?.density??0
        u.airGain.value=air?.gain??1
        if(air)u.airColor.value.set(...air.color).multiplyScalar(1/255)
      }
      if(night)material.uniforms.torch.value=night.torch
      if(lens)setCombatUniforms(material.uniforms,env.combatLights,night)
      lens?.prepare(h,cam,hand,env)
      renderer.setRenderTarget(target)
    },
    draw(renderer,vision=NORMAL,clock=0,gain=1,wind=null){
      // Passes without a lens only need colour. Drop transient depth
      // before switching framebuffers on a tile renderer.
      if(!lens){
        const gl=renderer.getContext()
        gl.invalidateFramebuffer(gl.FRAMEBUFFER,transientDepth??=[gl.DEPTH_ATTACHMENT])
      }
      material.uniforms.vision.value=vision
      material.uniforms.seed.value=sensorSeed(clock)>>>0
      material.uniforms.gain.value=gain
      // Update the fire pulses before sampling their light in the fog.
      fire?.prepare(sceneCamera,target.width,target.height,clock,air,vision,wind)
      if(mist){
        const active=vision!==THERMAL&&!!air?.visibility
        material.uniforms.mistActive.value=active
        if(active){
          const grid=sampleMist(sceneEnv,sceneCamera,clock,wind)
          if(!texture){
            texture=new T.DataTexture(grid,mistWidth,mistHeight)
            texture.magFilter=texture.minFilter=T.LinearFilter
            material.uniforms.mistGrid.value=texture
          }
          texture.image.data=grid
          texture.needsUpdate=true
        }
      }
      renderer.setRenderTarget(null)
      renderer.render(tri,camera)
      halos?.draw(renderer,sceneCamera,vision)
      flames?.draw(renderer,sceneCamera)
    },
    dispose(){cube?.dispose();sky?.dispose();texture?.dispose();flames?.dispose();halos?.dispose();target.dispose();geometry.dispose();material.dispose()}
  }
}
