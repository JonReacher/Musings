import {budgets} from './effect-catalog.js'
import {CombatLights} from './combat-light.js'
const dark=new CombatLights()
export function combatUniforms(){
  return {
    flashCount:{value:0},flashSources:{value:null},flashPower:{value:null},
    waveCount:{value:0},waveRings:{value:null},waveDepth:{value:null},
    flashGain:{value:1}
  }
}
export function setCombatUniforms(u,lights=dark,night){
  u.flashCount.value=lights.count
  u.flashSources.value=lights.sources
  u.flashPower.value=lights.powers
  u.flashGain.value=night?1:.58
  u.waveCount.value=lights.waveCount
  u.waveRings.value=lights.waves
  u.waveDepth.value=lights.cutoffs
}

// In the existing resolve pass, use the same eye-space volumes, falloff
// and depth limits as combat-raster.js. The thermal sensor bypasses both.
export const combatFragment=`
  uniform int flashCount,waveCount;
  uniform vec4 flashSources[${budgets.lights}],waveRings[${budgets.waves}];
  uniform float flashPower[${budgets.lights}],waveDepth[${budgets.waves}],flashGain;
  vec3 ripple(vec3 color){
    if(waveCount==0)return color;
    float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).x;
    if(z<handLens.x)return color;
    vec2 ray=(st-.5)*vec2(1.,-1.)/pixel/worldLens.w;
    for(int i=0;i<waveCount;i++){
      vec4 w=waveRings[i];
      vec2 delta=ray-w.xy;
      float edge=1.-2.5*abs(dot(delta,delta)/(w.z*w.z)-1.);
      if(edge<=0.)continue;
      float limit=worldLens.x+worldLens.y-worldLens.z*waveDepth[i];
      if(z<limit)continue;
      vec2 uv=st-delta*vec2(1.,-1.)*pixel*(worldLens.w*w.w*edge*edge);
      if(textureLod(sceneZ,uv,0.).r>=max(handLens.x,limit))color=textureLod(frame,uv,0.).rgb;
    }
    return color;
  }
  vec3 combatLight(vec3 color){
    if(flashCount==0)return color;
    float z=texelFetch(sceneZ,ivec2(gl_FragCoord.xy),0).x;
    if(z>=1.)return color;
    bool hand=z<handLens.x;
    float d=hand?.48:worldLens.z/(worldLens.x-z+worldLens.y);
    vec3 receiver=vec3((st-.5)*vec2(1.,-1.)/pixel/worldLens.w,1.)*d;
    for(int i=0;i<flashCount;i++){
      vec4 src=flashSources[i];
      vec3 delta=receiver-src.xyz;
      float t=dot(delta,delta)*src.w;
      if(t>=1.)continue;
      float a=flashPower[i]*flashGain*(1.-t)*(1.-t)/(1.+4.*t)*(hand?.56:1.);
      color+=a*vec3(1.,.58,.21)*(1.-color);
    }
    return color;
  }`
