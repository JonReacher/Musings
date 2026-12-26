import {storage} from './storage'
import * as T from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'

export const graphicsKey = 'makers-workshop-graphics'
export function quality() {
  try { return storage.getItem(graphicsKey) || 'auto' }
  catch { return 'auto' }
}

// A small HDR reflection probe. The open front faces +Z and the hearth faces -Z.
// Prefilter once so rough iron sees wide highlights and polished edges see the doors.
export function workshopProbe(renderer: T.WebGLRenderer) {
  const data = new Uint16Array(256 * 128 * 4)
  for (let i = 0; i < 256 * 128; i++) {
    const u = (i % 256) / 256, v = Math.floor(i / 256) / 128
    const front = Math.abs(u - .75) < .126 && v > .42 && v < .68
    const window = Math.abs(u - .5) < .056 && v > .46 && v < .64
    const sky = front ? 2.6 : window ? 4.2 : .065
    const ember = 8 * Math.exp(-350*(u-.25)**2 - 180*(v-.46)**2)
    const oak = v < .42 ? .22 : .095
    const rgb = [sky*.81 + ember + oak, sky + ember*.24 + oak*.59, sky*1.22 + ember*.04 + oak*.33, 1]
    for (let j=0;j<4;j++) data[4*i+j] = T.DataUtils.toHalfFloat(rgb[j])
  }
  const map = new T.DataTexture(data,256,128,T.RGBAFormat,T.HalfFloatType)
  map.mapping = T.EquirectangularReflectionMapping
  map.needsUpdate = true
  const filter = new T.PMREMGenerator(renderer)
  const probe = filter.fromEquirectangular(map)
  filter.dispose()
  map.dispose()
  return probe
}

// One fullscreen pass for local contact shading, highlight diffusion and exposure.
export function optics(renderer: T.WebGLRenderer, camera: T.PerspectiveCamera) {
  const target = new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType, depthTexture:new T.DepthTexture(1,1)
  })
  const pixel = new T.Vector2()
  const quad = new FullScreenQuad(new T.ShaderMaterial({
    depthTest:false, depthWrite:false,
    uniforms:{
      frame:{value:target.texture}, depthMap:{value:target.depthTexture},
      pixel:{value:pixel}, clip:{value:new T.Vector2(camera.near,camera.far)}
    },
    vertexShader:`
      varying vec2 st;
      void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame,depthMap;
      uniform vec2 pixel,clip;
      float distanceAt(vec2 p){
        return clip.x*clip.y/mix(clip.y,clip.x,texture2D(depthMap,p).r);
      }
      float contact(float delta){
        return smoothstep(.008,.06,delta)*(1.-smoothstep(.08,.42,abs(delta)));
      }
      // High resolves its single-sample HDR target here. Follow high
      // contrast edges along the grain, leaving flat areas and the fine
      // writing on the ledger alone. Work in a bounded luminance range.
      float value(vec3 c){
        float y = dot(c,vec3(.24,.67,.09));
        return y/(.32+y);
      }
      vec3 edgeColour(vec2 uv){
        vec3 centre=texture2D(frame,uv).rgb;
        float nw=value(texture2D(frame,uv+pixel*vec2(-.6,.6)).rgb);
        float ne=value(texture2D(frame,uv+pixel*vec2( .6,.6)).rgb);
        float sw=value(texture2D(frame,uv+pixel*vec2(-.6,-.6)).rgb);
        float se=value(texture2D(frame,uv+pixel*vec2( .6,-.6)).rgb);
        float high=max(max(nw,ne),max(sw,se)), low=min(min(nw,ne),min(sw,se));
        float range=high-low;
        if(range<max(.055,high*.21))return centre;
        vec2 along=vec2((nw+ne)-(sw+se),(nw+sw)-(ne+se));
        vec2 d=pixel*along/(max(abs(along.x),abs(along.y))+.019);
        vec3 nearPair=.5*(texture2D(frame,uv+d*.55).rgb+texture2D(frame,uv-d*.55).rgb);
        vec3 farPair=.5*(texture2D(frame,uv+d*1.42).rgb+texture2D(frame,uv-d*1.42).rgb);
        vec3 filtered=mix(nearPair,farPair,.37);
        float mid=value(filtered);
        if(mid<low||mid>high)filtered=nearPair;
        return mix(centre,filtered,.82*smoothstep(.055,.21,range));
      }
      void main(){
        float z=distanceAt(st);
        vec3 color=edgeColour(st);
        vec3 bloom=vec3(0.);
        float shade=0.;
        vec2 dir=vec2(1.,0.);
        for(int i=0;i<8;i++){
          float radius=(float(i)+1.)*.125;
          vec2 offset=dir*pixel*clamp(.075/max(z,.5)/pixel.y,3.,24.)*radius;
          float a=z-distanceAt(st+offset), b=z-distanceAt(st-offset);
          // Opposing samples cancel on sloping planes.
          shade+=contact(max(a,b))*smoothstep(.004,.045,a+b);
          vec3 tap=texture2D(frame,st+dir*pixel*radius*.023/pixel.y).rgb;
          bloom+=min(max(tap-vec3(.85),vec3(0.)),vec3(4.));
          dir=mat2(-.737,.676,-.676,-.737)*dir;
        }
        // Transparent flames and lamp halos have no depth of their own.
        // Keep joints in the wall behind them out of the luminous core.
        float lit=smoothstep(.31,1.13,max(color.r,max(color.g,color.b)));
        color*=1.-.057*shade*(1.-lit);
        color+=.036*bloom;
        color*=1.19-.54*dot(st-.5,st-.5);
        // Ease into the shadows. A hard black cutoff crushed all of
        // the wicker fence and the underside of the anvil at dusk.
        color*= (color+.005)/(color+.01);
        color=color*(1.+color*.16)/(1.+color*.69);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  }))
  function draw(scene:T.Scene){
    const {width,height}=renderer.domElement
    target.setSize(width,height)
    pixel.set(1/width,1/height)
    renderer.setRenderTarget(target)
    renderer.render(scene,camera)
    renderer.setRenderTarget(null)
    quad.render(renderer)
  }
  return Object.assign(draw, {
    dispose() {
      target.dispose()
      quad.material.dispose()
      quad.dispose()
    },
  })
}
