import * as T from 'three'

// The first-person view and world share a depth buffer, with separate
// perspective projections. Convert depth back to camera metres in each
// range. No extra geometry, normals buffer, depth copy or frame history.
function projection(out,camera,h,min,max){
  const b=(max-min)*camera.near/(camera.far-camera.near)
  out.set(max,b,b*camera.far,h*.5*camera.projectionMatrix.elements[5])
}

export function optics(){
  const uniforms={
    sceneZ:{value:new T.DepthTexture(1,1,T.UnsignedIntType)},
    worldLens:{value:new T.Vector4(1,0,0,0)},
    handLens:{value:new T.Vector4(0,0,0,0)},
    cameraWorld:{value:new T.Matrix4()},
    lensToEye:{value:new T.Matrix4()},
    toSun:{value:new T.Matrix4()},
    direction:{value:new T.Vector3()},
    sunDepth:{value:null}
  }
  return {
    uniforms,
    prepare(h,cam,hand,env){
      const split=hand ? .125 : 0
      projection(uniforms.worldLens.value,cam,h,split,1)
      if(hand)projection(uniforms.handLens.value,hand,h,0,split)
      else uniforms.handLens.value.set(0,0,0,0)
      uniforms.cameraWorld.value=cam.matrixWorld
      uniforms.lensToEye.value=cam.projectionMatrixInverse
      uniforms.toSun.value=env.uniforms.sunMatrix.value
      uniforms.direction.value=env.uniforms.lightDir.value
      uniforms.sunDepth.value=env.uniforms.sunDepth.value
    }
  }
}

export const rayVertex=`
  uniform mat4 cameraWorld;
  uniform mat4 lensToEye;
  uniform mat4 toSun;
  varying vec3 eyeRay;
  varying vec3 sunOrigin;
  varying vec3 sunRay;
  void setupRay(){
    // Unproject a direction (w = 0), then the eye position (w = 1).
    // No texture accesses in the vertex shader on ANGLE / D3D11.
    eyeRay=mat3(cameraWorld)*(lensToEye*vec4(position.xy,1.,1.)).xyz;
    sunOrigin=(toSun*cameraWorld[3]).xyz*.5+.5;
    sunRay=(toSun*vec4(eyeRay,0.)).xyz*.5;
  }`

export const lensFragment=`
  uniform highp sampler2D sceneZ;
  uniform highp sampler2DShadow sunDepth;
  uniform vec4 worldLens,handLens;
  uniform vec3 direction;
  varying vec3 eyeRay;
  varying vec3 sunOrigin;
  varying vec3 sunRay;

  // On a flat plane, opposing depth slopes cancel. At joints and creases
  // both neighbours slope towards the eye. Reject distant silhouettes and
  // samples across the boundary between the sight and the scene behind it.
  float crease(vec2 offset,float centre,float slope,float cutoff,bool hand){
    vec2 coord=pixel*offset;
    vec2 z=vec2(textureLod(sceneZ,st-coord,0.).x,textureLod(sceneZ,st+coord,0.).x);
    vec2 delta=centre-z;
    vec2 weight=1.-smoothstep(vec2(.24),vec2(1.),abs(delta)*cutoff);
    vec2 world=step(vec2(handLens.x),z);
    weight*=hand?1.-world:world;
    vec2 grad=delta*slope;
    vec2 arc=grad*inversesqrt(1.+grad*grad);
    return max(0.,arc.x+arc.y-.09)*min(weight.x,weight.y);
  }

  float contact(float z,vec4 lens,float distanceToEye,bool hand){
    float nearField=1.-smoothstep(hand?.55:15.,hand?1.6:46.,distanceToEye);
    if(nearField<=0.)return 1.;
    float reciprocal=1./(lens.x-z+lens.y);
    float cutoff=distanceToEye*reciprocal*(hand?8.5:1.43);
    float unit=max(1.,floor(.5+1./(pixel.y*360.)));
    float slope=reciprocal*lens.w/unit;
    float local=crease(vec2(unit,0.),z,slope,cutoff,hand)
               +crease(vec2(0.,unit),z,slope,cutoff,hand);
    float wide=crease(vec2(unit,unit)*2.,z,slope*.35355,cutoff,hand)
              +crease(vec2(-unit,unit)*2.,z,slope*.35355,cutoff,hand);
    return 1.-min(.24,(local*.071+wide*.056)*nearField);
  }

  // Integrate forward-scattered light through the static sun atlas. The
  // sample planes stay fixed in camera metres, even at a depth break.
  float scatter(float range){
    float forward=dot(normalize(eyeRay),direction);
    float gain=smoothstep(.77,1.,forward);
    if(gain<=0.||range<1.)return 0.;
    float lit=0.;
    for(int i=0;i<6;i++){
      float d=float(i)+1.;
      float at=1.4*d+.57*d*d;
      vec3 point=sunOrigin+sunRay*at;
      float vis=textureLod(sunDepth,point,0.);
      lit+=vis*smoothstep(at-.85,at+1.7,range);
    }
    return gain*gain*lit*.014;
  }

  vec3 develop(vec3 c,float surface){
    float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).x;
    bool hand=z<handLens.x;
    vec4 lens=hand?handLens:worldLens;
    float d=lens.z/(lens.x-z+lens.y);
    // Colour alpha distinguishes vegetation (0), terrain (.5) and solids (1).
    if(surface>.75)c*=contact(z,lens,d,hand);
    if(!hand)c+=vec3(1.,.52,.155)*scatter(d)*(1.-c);
    // A fixed, gentle S-curve leaves the reticle and window lights intact.
    float y=toneOf(c);
    c+=(c-y)*.066;
    c+=.54*c*(1.-c)*(c-.39);
    return c*vec3(1.007,1.008,1.01)+vec3(.002,.006,.011);
  }`
