// Display-space gradients indexed by luminance. Keep the existing cloud and
// mountain detail but give the panorama its own blue aerial perspective.
function ramp(stops){
  const table=new Uint8Array(256*4)
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],b=stops[i]
    for(let n=a[0];n<=b[0];n++){
      const t=(n-a[0])/(b[0]-a[0])
      for(let j=0;j<3;j++)table[n*4+j]=Math.round(a[j+1]+t*(b[j+1]-a[j+1]))
      table[n*4+3]=255
    }
  }
  return table
}

const sat=x=>Math.max(0,Math.min(1,x))
const luma=(r,g,b)=>Math.round((2*r+5*g+b)/8)
let daylight

// Both renderers sample the same 64³ colour lookup table. Bake it once,
// only for graded daytime scenes. The neutral curve protects stone and
// timber, with separate keys for yellow-green vegetation and blue water.
export function larkspurDay(){
  if(daylight)return daylight
  const neutral=ramp([[0,10,13,18],[48,52,53,56],[112,112,110,106],[184,176,173,171],[255,246,244,240]])
  const grass=ramp([[0,15,18,23],[38,49,50,46],[78,89,85,70],[130,146,133,106],[200,200,177,129],[255,233,216,178]])
  const water=ramp([[0,10,15,22],[64,60,69,79],[120,101,117,139],[185,159,177,205],[255,235,243,250]])
  const sky=ramp([[0,113,129,154],[95,129,147,178],[140,133,160,211],[190,159,188,234],[222,198,216,241],[255,234,241,250]])
  const cube=new Uint8Array(64*64*64*4)
  for(let i=0;i<cube.length;i+=4){
    // Each cell represents four adjacent values in each colour channel.
    const r=(i&252)+1.5,g=(i>>6&252)+1.5,b=(i>>12&252)+1.5,y=luma(r,g,b)
    const leaf=sat(Math.min(g-r+20,g-b-2)/22)
    const cool=sat(Math.min(g-r,b-r)/21)
    // Roll back bright lime crowns more than the sunlit grass below.
    const shade=Math.min(.43*y,.66*Math.max(0,g-b-16))
    const dry=4*Math.round(y-shade)
    const keep=Math.max(.08,.4-.3*leaf-.17*cool-.28*sat((r-g)/35)*sat((y-96)/56))
    for(let j=0;j<3;j++){
      const base=neutral[4*y+j],warm=base+leaf*(grass[dry+j]-base)
      const residual=keep*((j===0?r:j===1?g:b)-y)
      const value=warm+cool*(water[4*y+j]-warm)+residual
      // Reserve two levels for the software renderer's luma residual.
      cube[i+j]=Math.max(2,Math.min(253,Math.round(value)))
    }
    cube[i+3]=255
  }
  return daylight={cube,sky,colors:new Uint32Array(cube.buffer),backdrop:new Uint32Array(sky.buffer)}
}

// Limit additional uniform haze over the already graded panorama. Terrain
// distances, animated weather, optics and night lighting keep their settings.
export const daylightSky=56

export function gradeFrame({rgb,depth},{colors,backdrop}){
  for(let i=0;i<rgb.length;i++){
    if(depth[i]>=64)continue // separate weapon projection
    const c=rgb[i],r=c&255,g=c>>8&255,b=c>>16&255
    if(!depth[i]){
      rgb[i]=backdrop[luma(r,g,b)]
      continue
    }
    // Preserve fine surface contrast between the four levels in a cell.
    const index=(r>>2)|((g&252)<<4)|((b&252)<<10)
    const delta=(2*(r&3)+5*(g&3)+(b&3)-8)>>3
    rgb[i]=colors[index]+delta*0x010101
  }
}

export const gradeFragment=`
  uniform highp sampler3D colorCube;
  uniform sampler2D skyRamp;
  vec3 daylight(vec3 c,float z){
    if(z<handLens.x)return c;
    vec3 rgb=clamp(c,0.,1.)*255.;
    if(z>=1.){
      int y=int(dot(rgb,vec3(.25,.625,.125))+.5);
      return texelFetch(skyRamp,ivec2(y,0),0).rgb;
    }
    return textureLod(colorCube,(rgb+.5)/256.,0.).rgb;
  }`
