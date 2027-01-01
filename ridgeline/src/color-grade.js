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
const strength=.8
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
  // Flatten the cube and keep the panorama in one extra row. One direct
  // fetch per pixel works in the existing WebGL resolve and Wasm fog pass.
  const atlas=new Uint8Array(1024*257*4)
  const cube=atlas.subarray(0,64**3*4)
  atlas.set(sky,cube.length)
  for(let i=0;i<cube.length;i+=4){
    // Each cell represents four adjacent values in each colour channel.
    const r=(i&252)+1.5,g=(i>>6&252)+1.5,b=(i>>12&252)+1.5,y=luma(r,g,b)
    const leaf=sat(Math.min(g-r+20,g-b-2)/22)
    const cool=sat(Math.min(g-r,b-r)/21)
    // Roll back bright lime crowns more than the sunlit grass below.
    const shade=Math.min(.43*y,.66*Math.max(0,g-b-16))
    const dry=4*Math.round(y-shade)
    // Target green-dominant foliage. Fade the correction out on dry
    // straw, neutral stone and highlights so the sun stays warm.
    const foliage=leaf*sat((g-r+8)/24)*sat((g-b)/36)
    const keep=Math.max(.08,.4-.3*leaf-.17*cool-.28*sat((r-g)/35)*sat((y-96)/56))
    for(let j=0;j<3;j++){
      const base=neutral[4*y+j],warm=base+leaf*(grass[dry+j]-base)
      const input=j===0?r:j===1?g:b
      const graded=warm+cool*(water[4*y+j]-warm)+keep*(input-y)
      const olive=foliage*(j===0?-14:j===1?8:2)
      const value=input+strength*(graded-input)+olive
      // Reserve two levels for the software renderer's luma residual.
      cube[i+j]=Math.max(2,Math.min(253,Math.round(value)))
    }
    cube[i+3]=255
  }
  return daylight={atlas,colors:new Uint32Array(atlas.buffer)}
}

// Blend the previous blue panorama and the original haze in display
// space. Convert the resulting sky transmission to one distance at setup.
// World depths, sight distance and moving mist are independent of this.
export function daylightSky(density,radius){
  if(!density)return radius
  const through=d=>1/(1+density*d*d)**2
  const t=strength*through(56)+(1-strength)*through(radius)
  return Math.sqrt((1/Math.sqrt(t)-1)/density)
}

export function gradePixel(c,depth,colors){
  if(depth>=64)return c // separate weapon projection
  if(!depth)return colors[64**3+luma(c&255,c>>8&255,c>>16&255)]
  const index=(c>>2&63)|(c>>4&4032)|(c>>6&258048)
  // Recover the low bits of luminance without interpolating eight texels.
  const delta=(2*(c&3)+5*(c>>8&3)+(c>>16&3)-8)>>3
  return colors[index]+delta*0x010101
}

export const gradeFragment=`
  uniform sampler2D daylightTable;
  uniform float skyDistance;
  vec3 daylight(vec3 c,float z){
    if(z<handLens.x)return c;
    vec3 rgb=clamp(c,0.,1.)*255.;
    if(z>=1.){
      int y=int(dot(rgb,vec3(.25,.625,.125))+.5);
      return texelFetch(daylightTable,ivec2(y,256),0).rgb;
    }
    ivec3 cell=ivec3(rgb*.25);
    ivec2 uv=ivec2(cell.r+((cell.g&15)<<6),(cell.g>>4)+(cell.b<<2));
    float detail=dot(rgb-vec3(cell)*4.,vec3(.25,.625,.125))-1.5;
    return texelFetch(daylightTable,uv,0).rgb+detail/255.;
  }`
