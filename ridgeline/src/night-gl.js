import * as T from 'three'
import {THERMAL} from './vision.js'
import {budgets} from './effect-catalog.js'

const circuits=`
  uniform vec4 outage[${budgets.circuits}];
  uniform int outages;
  float voltage(vec2 xz){
    float v=1.;
    for(int i=0;i<outages;i++){
      vec4 zone=outage[i];
      vec2 delta=xz-zone.xy;
      float r=dot(delta,delta)*zone.z;
      v=min(v,1.-zone.w*clamp(2.-2.*r,0.,1.));
    }
    return v;
  }`

// The deferred pass uses the same world rays and two depth ranges as
// Enhanced. Keep the thermal branch ahead of this visible-light response.
export const nightFragment=`
  ${circuits}
  uniform highp sampler2DArray lampField;
  uniform vec4 fieldGrid;
  uniform vec2 floorHeight;
  uniform bool torch;

  vec3 nightSky(float l,vec3 ray){
    vec3 p=normalize(ray);
    vec3 delta=p-vec3(.3564,.1892,-.9149);
    float d=dot(delta,delta);
    float light=194.*clamp((.000093-d)*38000.,0.,1.)+40./(1.+610.*d)+19./(1.+63.*d);
    if(p.y>.12&&l>.412){
      vec2 q=p.xz*73./(1.+p.y);
      uvec2 cell=uvec2(ivec2(floor(q)));
      uint hash=(cell.x*1597334677u)^(cell.y*3812015801u);
      hash=(hash^(hash>>16u))*2246822507u;
      hash^=hash>>13u;
      if((hash&31u)==0u){
        vec2 uv=fract(q)-.19-vec2((hash>>8u)&255u,(hash>>16u)&255u)*.0024;
        float sharpness=90.+float((hash>>24u)&31u)*4.;
        light+=max(0.,1.-dot(uv,uv)*sharpness)*(46.+float(hash>>27u)*3.)*min(1.,(p.y-.12)*5.);
      }
    }
    float mist=l*(.53+max(0.,1.-p.y*1.55)*.47);
    return (vec3(3.,6.,13.)+light)/255.+vec3(.082,.15,.241)*mist;
  }

  vec3 moonlight(vec4 raw,vec3 color){
    // Match the software tracer core threshold (48% coverage). A tracer
    // emits its own light even against the sky or during a power outage.
    if(raw.a>.06&&raw.a<.13)return raw.rgb;
    float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).r;
    float l=luminanceOf(color);
    if(z>=1.)return nightSky(l,eyeRay);
    float d=z<handLens.x?.48:worldLens.z/(worldLens.x+worldLens.y-z);
    vec3 p=cameraWorld[3].xyz+eyeRay*d;
    if(abs(raw.a-.25)<.004)return raw.rgb*max(.042,voltage(p.xz));
    if(raw.r>.995&&raw.r-raw.b>.345&&raw.g<.635)return color;
    vec2 uv=(p.xz-fieldGrid.xy)*fieldGrid.zw;
    vec3 ambient=vec3(.084,.126,.192)*l+vec3(.038,.059,.094)*color;
    // An array keeps the long desert axis inside WebGL 2's guaranteed
    // 2D limits, including phones with a small 3D texture limit.
    vec4 ground=textureLod(lampField,vec3(uv,0.),0.);
    float layer=max(0.,(p.y-floorHeight.x-ground.a*floorHeight.y)/1.5);
    vec3 light=vec3(0.);
    if(ground.a>0.&&layer<5.){
      float slice=floor(layer);
      vec3 a=slice==0.?ground.rgb:textureLod(lampField,vec3(uv,slice),0.).rgb;
      vec3 b=slice==4.?vec3(0.):textureLod(lampField,vec3(uv,slice+1.),0.).rgb;
      light=mix(a,b,fract(layer))*1.9921875*voltage(p.xz);
    }
    if(torch&&d<23.&&z>=handLens.x){
      vec2 v=(st-.5)/pixel/worldLens.w;
      float a=dot(v,v),reach=(1.-d*d/529.)*max(0.,1.-a/.16);
      light+=vec3(1.,.98,.88)*2.453125*reach*reach/((1.+51.*a)*(1.+.029*d*d));
    }
    return ambient+(.44*l+.0353+.56*color)*min(light,vec3(1.9921875));
  }`

export function nightUniforms(field){
  const {cell,w,h,x0,z0}=field
  const grid=field.circuits??={count:0,zones:new Float32Array(4*budgets.circuits)}
  return {lampField:{value:field.texture},torch:{value:false},
    outage:{value:grid.zones},outages:{get value(){return grid.count}},
    floorHeight:{value:new T.Vector2(field.floorOrigin,field.floorUnit*255)},
    fieldGrid:{value:new T.Vector4(x0-cell/2,z0-cell/2,1/(cell*w),1/(cell*h))}}
}

// Render compact additive sprites. Sampling depth at the light's centre,
// not across the whole sprite, keeps hidden lamps from glowing through walls.
export function glarePoints(field,uniforms){
  const geometry=new T.BufferGeometry(),xyz=[],rgb=[],shape=[]
  for(const l of field.lights){
    xyz.push(l.x,l.y,l.z)
    rgb.push(l.r,l.g,l.b)
    shape.push(l.bulb,l.glare)
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('lightColor',new T.Float32BufferAttribute(rgb,3))
  geometry.setAttribute('lampShape',new T.Float32BufferAttribute(shape,2))
  const material=new T.ShaderMaterial({
    depthWrite:false,depthTest:false,transparent:true,blending:T.AdditiveBlending,
    uniforms,
    vertexShader:`
      ${circuits}
      attribute vec2 lampShape;
      attribute vec3 lightColor;
      uniform vec4 worldLens;
      uniform vec2 pixel;
      uniform float airDensity,airGain;
      uniform bool mistActive;
      varying vec3 source,light;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float d=-p.z;
        if(d<.25||d>155.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
        gl_Position=projectionMatrix*p;
        float t=1.+airDensity*d*d;
        float spread=mistActive?1.+1.65*(1.-1./t):1.;
        gl_PointSize=min(.47/pixel.y,(8.*lampShape.x*worldLens.w/d+.024/pixel.y)*spread);
        source=vec3(.5+.5*gl_Position.xy/gl_Position.w,worldLens.x+worldLens.y-worldLens.z/(d-.21));
        light=voltage(position.xz)*lightColor*lampShape.y*min(1.,36./d)/255.*(airGain/(t*t));
      }`,
    fragmentShader:`
      uniform highp sampler2D sceneZ;
      uniform int vision;
      varying vec3 source,light;
      void main(){
        if(textureLod(sceneZ,source.xy,0.).r<source.z)discard;
        vec2 uv=gl_PointCoord*2.-1.;
        float r=dot(uv,uv);
        if(r>=1.)discard;
        float weight=(1.-r)*(1.-r)/(1.+11.*r);
        vec3 color=vision==0?light:vec3(.44,1.32,.39)*light.g;
        gl_FragColor=vec4(color*weight,1.);
      }`
  })
  const points=new T.Points(geometry,material)
  points.frustumCulled=false
  return {
    draw(renderer,cam,mode){if(mode!==THERMAL)renderer.render(points,cam)},
    dispose(){geometry.dispose();material.dispose()}
  }
}
