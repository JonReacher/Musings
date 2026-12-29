import * as T from 'three'
import {STREAK} from './embers.js'
import {fireAtlas} from './fire-art.js'

export function fireUniforms(fire){
  const {cell,w,h,x0,z0,floorOrigin,floorUnit,step,texture}=fire.field
  return {fireField:{value:texture},pulse:{value:fire.pulses},warmth:{value:fire.night?1:.31},
    fireGrid:{value:new T.Vector4(x0-cell/2,z0-cell/2,1/(cell*w),1/(cell*h))},
    fireFloor:{value:new T.Vector3(floorOrigin,floorUnit*255,step)}}
}

export const fireFragment=`
  uniform highp sampler2DArray fireField;
  uniform vec4 fireGrid;
  uniform vec3 fireFloor,pulse;
  uniform float warmth;

  vec3 fireLight(vec3 color){
    float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).r;
    if(z>=1.)return color;
    float d=z<handLens.x?.48:worldLens.z/(worldLens.x+worldLens.y-z);
    vec3 p=cameraWorld[3].xyz+eyeRay*d;
    vec2 uv=(p.xz-fireGrid.xy)*fireGrid.zw;
    vec4 ground=textureLod(fireField,vec3(uv,0.),0.);
    float layer=max(0.,(p.y-fireFloor.x-ground.a*fireFloor.y)/fireFloor.z);
    if(ground.a==0.||layer>=5.)return color;
    float slice=floor(layer);
    vec3 a=slice==0.?ground.rgb:textureLod(fireField,vec3(uv,slice),0.).rgb;
    vec3 b=slice==4.?vec3(0.):textureLod(fireField,vec3(uv,slice+1.),0.).rgb;
    float power=min(1.55,dot(mix(a,b,fract(layer)),pulse));
    float energy=power*warmth*(.184314+min(.541176,luminanceOf(color)*4.8))/(1.+.26*power*power);
    if(z<handLens.x)energy*=.56;
    return color+energy*vec3(1.,.32+.1*power,.074)*(1.-color);
  }`

// One instanced, premultiplied pass. Inverse depth zero means sky only.
// Sample the combined depth texture directly, including in Low quality.
export function fireSprites(fire,uniforms,aperture){
  const atlas=new T.DataTexture(new Uint8Array(fireAtlas(fire.highAssets).buffer),1024,1024)
  atlas.minFilter=atlas.magFilter=T.LinearFilter
  atlas.needsUpdate=true
  const geometry=new T.InstancedBufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,-1,1,0,1,1,0,1,-1,0],3))
  geometry.setIndex([0,1,2,0,2,3])
  const data=new T.InstancedInterleavedBuffer(fire.particles,12,1)
  data.setUsage(T.DynamicDrawUsage)
  for(const [i,name] of ['bounds','shape','tint'].entries())
    geometry.setAttribute(name,new T.InterleavedBufferAttribute(data,4,4*i))
  const material=new T.ShaderMaterial({
    depthWrite:false,depthTest:false,transparent:true,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
    blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
    uniforms:{...uniforms,fireArt:{value:atlas}},
    vertexShader:`
      attribute vec4 bounds,shape,tint;
      uniform vec2 pixel;
      uniform vec4 worldLens;
      varying vec2 uvFire,st;
      varying vec3 emission;
      varying float layerDepth,cover,softness;
      varying vec4 trail;
      void main(){
        vec2 size=bounds.zw;
        bool streak=shape.y==${STREAK}.;
        trail=vec4(0.);
        if(streak){
          size=abs(bounds.zw)*.5+shape.w;
          trail=vec4(bounds.zw/shape.w,1./(dot(bounds.zw,bounds.zw)+.000001)*shape.w*shape.w,1.);
        }
        vec2 point=(bounds.xy+position.xy*size)*pixel;
        st=vec2(point.x,1.-point.y);
        gl_Position=vec4(st*2.-1.,0.,1.);
        vec2 tile=vec2(mod(shape.y,8.),floor(shape.y/8.));
        uvFire=(tile*128.+64.+63.5*position.xy)/1024.;
        layerDepth=shape.x==0.?1.:worldLens.x+worldLens.y-worldLens.z*shape.x;
        emission=tint.rgb*shape.z;
        if(streak)uvFire=position.xy*size/shape.w;
        cover=streak?0.:(1.-shape.w)*shape.z;
        softness=tint.w/worldLens.z;
      }`,
    fragmentShader:`
      uniform highp sampler2D sceneZ;
      uniform sampler2D fireArt;
      uniform int vision;
      uniform vec2 pixel;
      uniform vec4 handLens;
      varying vec2 uvFire,st;
      varying vec3 emission;
      varying float layerDepth,cover,softness;
      varying vec4 trail;
      ${aperture}
      void main(){
        float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).r;
        if(z<layerDepth||z<handLens.x)discard;
        if(trail.w>.5){
          float a=clamp(dot(uvFire,trail.xy)*trail.z,-.5,.5);
          vec2 e=uvFire-a*trail.xy;
          float r=dot(e,e);
          if(r>=1.)discard;
          float edge=min(1.,(z-layerDepth)*softness);
          float level=(1.-r)*(1.-r)*(.63+.74*a)/(1.+21.*r);
          if(vision!=0)level*=aperture();
          gl_FragColor=vec4(emission*level*edge,0.);
          return;
        }
        vec4 texel=textureLod(fireArt,uvFire,0.);
        vec3 signal=vision==0?texel.rgb:texel.rrr*aperture();
        float edge=softness==0.?1.:min(1.,(z-layerDepth)*softness);
        gl_FragColor=vec4(signal*emission,texel.a*cover)*edge;
      }`
  })
  const quads=new T.Mesh(geometry,material)
  quads.frustumCulled=false
  return {
    draw(renderer,camera){
      if(!fire.count)return
      data.clearUpdateRanges()
      data.addUpdateRange(0,fire.count*12)
      data.needsUpdate=true
      geometry.instanceCount=fire.count
      renderer.render(quads,camera)
    },
    dispose(){geometry.dispose();material.dispose();atlas.dispose()}
  }
}
