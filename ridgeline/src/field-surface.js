import {groundTones,sandy} from './regions.js'
import {pavingTile} from './paving.js'
import {rng} from './world.js'

// JS and both WebAssembly kernels share these two prefiltered inputs.
// Keep the stock 1024² light / 512² grain allocation and worker protocol.
// A road's distance survives interpolation over a 2 km field. Its stones
// are looked up afterwards at the same world scale on every field.
const clamp=n=>Math.max(0,Math.min(1,n))
const rgb=hex=>[hex>>16,hex>>8&255,hex&255]
// Broad patches of moss, crop or sand underneath the fine photographic
// grain. Layer two scales of value noise to avoid a repeated stripe on
// large, flat fields. Both axes stay continuous across cell boundaries.
function patches(bits,seed){
  const step=1<<bits,side=(1024>>bits)+1,r=rng(seed)
  const values=Float32Array.from({length:side*side},()=>r()-.5)
  const weights=Float32Array.from({length:step},(_,i)=>{
    const t=i/step
    return t*t*(3-2*t)
  })
  return (x,y)=>{
    const k=(x>>bits)+(y>>bits)*side,u=weights[x&(step-1)],v=weights[y&(step-1)]
    const top=values[k]*(1-u)+values[k+1]*u
    const bottom=values[k+side]*(1-u)+values[k+side+1]*u
    return top*(1-v)+bottom*v
  }
}
function lightMap(mask,region,street,soil){
  const [low,high,dirt]=groundTones[region].map(rgb)
  const cold=region==='snow'
  const aggregate=region==='industry'||region==='europe'
  const path=street?[154,153,150]:dirt
  const stone=cold?[125,136,148]:sandy(region)?[165,128,89]:[144,134,124]
  const broad=patches(5,179),fine=patches(3,283)
  const output=new Uint32Array(1024*1024)
  const mid=low.map((v,i)=>(high[i]+v)*.5)
  const delta=low.map((v,i)=>high[i]-v)
  for(let y=0,i=0;y<1024;y++)for(let x=0;x<1024;x++,i++){
    const k=mask[i],profile=k&255,ao=(k>>16&255)/255,sun=(k>>8&255)/255
    const variation=broad(x,y)*.74+fine(x,y)*.32+(ao-1)*.36
    const cliff=(255-(k>>>24))/127
    const road=street?clamp((profile-60)/35):clamp((profile-36)/170)
    const track=road*(1-cliff),verge=(1-road)*(1-cliff)
    const light=(.58+.43*ao)*(1+variation*(aggregate?.26:.11))
    // Leave headroom for fine grain without wrapping a packed channel.
    const limit=cold?218:185
    const r=Math.min(limit,(verge*(mid[0]+delta[0]*variation)+track*path[0]+cliff*stone[0])*(.41+.59*sun)*light)
    const g=Math.min(limit,(verge*(mid[1]+delta[1]*variation)+track*path[1]+cliff*stone[1])*(.49+.49*sun)*light)
    const b=Math.min(limit,(verge*(mid[2]+delta[2]*variation)+track*path[2]+cliff*stone[2])*(.64+.30*sun)*light)
    const code=cliff>.63?255:street?profile:Math.round(254*Math.max(cliff,road))
    if(soil?.[i]){
      const char=clamp((soil[i]-114)/125)
      const t=clamp(soil[i]/90),s=1-t
      const gain=light*(.55+.45*sun)*t
      // Reserve 254 for bare soil on a street. 255 indicates a cliff.
      output[i]=(r*s+(117-85*char)*gain)|((g*s+(87-60*char)*gain)<<8)|
        ((b*s+(60-39*char)*gain)<<16)|((street?254:0)<<24)
    }else output[i]=r|(g<<8)|(b<<16)|(code<<24)
  }
  return output
}
function grainPage(turf,photo,region,roads,high){
  const street=roads!=='trail',paving=street&&pavingTile(roads,region,high)
  const cold=region==='snow',mean=sandy(region)?123:107
  const contrast=cold?.26:region==='forest'?.9:.71
  const limit=cold?149:174
  const page=new Uint32Array(512*512)
  for(let i=0;i<page.length;i++){
    const green=turf[i]>>8&255
    const base=Math.max(58,Math.min(limit,128+(green-mean)*contrast))
    const soil=photo?(photo[7*262144+i]>>8&255):108
    const walk=street?Math.min(limit,paving[i*4+1]*.79):0
    const road=street?Math.min(limit,paving[i*4]*.79):Math.min(limit,Math.max(55,soil+20))
    page[i]=base|(walk<<8)|(road<<16)
  }
  return page
}
export function fieldSurface(settings,mask,turf,photo,previous,soil){
  const {region,roads}=settings,street=roads!=='trail'
  const same=previous?.settings===settings
  const color=same&&previous.mask===mask?previous.color:lightMap(mask,region,street,soil)
  if(same&&color===previous.color&&previous.turf===turf&&previous.photo===photo)return previous
  return {settings,mask,turf,photo,color,street,page:grainPage(turf,photo,region,roads,settings.highAssets)}
}

// Packed luminance, expressed as a multiple of 1/128. The first three
// bands around the carriageway are the drain, raised lip and stone joint.
// The same profile is evaluated by the two pixel kernels.
export function streetTone(profile,tile){
  if(profile>=254||profile<80)return tile&255
  if(profile>=134)return tile>>16&255
  if(profile>=128)return 54
  if(profile>=122)return 149
  if(profile>=119)return 68
  return tile>>8&255
}
