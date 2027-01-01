// AssemblyScript inner loop. Addresses are offsets into this module's own
// linear memory. Sky projection, texture setup, filtering and particle
// rendering run at different times, so they can share the same first page.
const SCRATCH:i32=7168
const SKY:i32=65536
const PINE:i32=SKY+2048*2048*4
const COVER:i32=PINE+1024*1024*4
const GRASS:i32=COVER+1024*1024*4
const TUFT:i32=GRASS+512*512*4
const SURFACE:i32=TUFT+256*256*4
const SCRUB:i32=SURFACE+9*512*512*4
// Each chain holds /2, /4, /8, /16 and /32, packed largest first.
const CHAIN:i32=256+64+16+4+1
const FIR_MIPS:i32=SCRUB+512*512*4
const SCRUB_MIPS:i32=FIR_MIPS+32*32*4*CHAIN
const TUFT_MIPS:i32=SCRUB_MIPS+16*16*4*CHAIN
const TURF_MIPS:i32=TUFT_MIPS+8*8*4*CHAIN
// The seven field atlas pages follow the scenery mip chains. Keep their
// mipmaps independent so a receding face never samples the next uniform.
const FIELD:i32=TURF_MIPS+16*16*4*CHAIN
const FIELD_MIP:i32=FIELD+7*512*512*4
const PAGE_MIP:i32=16*16*4*CHAIN
// A 1080p frame needs 32,400 depth tiles. Keep the table immediately
// before the framebuffer so the fixed texture upload offsets don't move.
const TILES:i32=FIELD_MIP+7*PAGE_MIP
const RGB:i32=TILES+128*1024
let fieldReady:bool=false
export function fieldAddress():i32{return FIELD}
export function fieldLimit():i32{return TILES}
// The optional High atlas lives in the mesh arena, so Basic keeps the
// previous fixed memory footprint. The worker borrows unused field pages.
let paint:i32=0
let fullDetail:f32=.034
let fadeEnd:f32=.024
export function preparePaint(base:i32):void{
  paint=base
  // Keep the roof courses and larger timber faces legible across a
  // street. The same reciprocal-depth interval preserves the fade slope.
  fullDetail=base?.022:.034
  fadeEnd=base?.012:.024
  if(base)mipChain(base,base+4194304,1024,0,true)
}
// The site atlas lives in the optional scene arena. All nine full-size
// layers come first, followed by the separate five-level mip chains.
let village:i32=0,villageSide:i32=0
export function prepareVillage(base:i32,side:i32):void{
  village=base
  villageSide=side
  if(!base)return
  const bytes=side*side*4
  for(let i=0;i<9;i++)mipChain(base+i*bytes,base+9*bytes+i*(bytes>>10)*341,side,0,true)
}
export function prepareField():void{
  for(let layer=0;layer<7;layer++){
    mipChain(FIELD+(layer<<20),FIELD_MIP+layer*PAGE_MIP,512,0,true)
  }
  fieldReady=true
}
// Keep 32 grain texels across each of the 1024 light-map cells.
let grainRate:f32=167.18368
let grainScale:f32=1.
let wideField:bool=false
let arid:bool=false
let generated:bool=false
// 0 = original, 1 = regional trails, 2 = cobbled, damaged or paved street.
let fieldMode:i32=0
export function terrainSpan(m:f32,desert:bool,sculpted:bool,surface:i32):void{
  grainRate=32768./m
  grainScale=desert?m/196.:1.
  arid=desert
  generated=sculpted
  fieldMode=surface
  wideField=fieldMode==2||!desert&&m>260.
}
let DEPTH:i32=0
let width:i32=0
let height:i32=0
let firstRow:i32=0
let endRow:i32=0
let haze:u32=0
let ready:bool=false
// Static scenery is submitted near to far. After the foreground has
// established coverage, a conservative depth summary can be reused across
// later meshes because depth only increases within the same pass.
let staticIndices:i32=0
let staticCols:i32=0
@inline function resetTiles():void{staticIndices=staticCols=0}

let terrainDirty:bool=false
let focal:f32=400
export function materials(v:bool):void{
  if(v==ready&&!terrainDirty)return
  ready=v;terrainDirty=false
  if(fieldMode){
    // The host already baked the RGB field and packed ground, pavement
    // and carriageway grain in three channels. Keep all three in the mips.
    mipChain(GRASS,TURF_MIPS,512,0,true)
    return
  }
  // Pack grass and both soil photographs into one lookup. Preserve the
  // source green channel when a photograph finishes loading out of order.
  for(let i=0;i<512*512*4;i+=4){
    const g=load<u8>(GRASS+i+1)
    // The packed multiplier wraps at 256. Reserve headroom for the hotter
    // highlights of Sonora's sand and the brightest baked sun texels.
    const grass=arid?min<i32>(160,48+((i32(g)*5)>>3)):min<i32>(174,i32(g)+21)
    const dirt=ready?i32(load<u8>(SURFACE+7*1048576+i+1)):108
    const peat=ready?i32(load<u8>(SURFACE+8*1048576+i+1)):53
    const trail=min(arid?142:174,max(64,dirt+20+((peat-53)>>2)))
    store<u32>(GRASS+i,grass|(i32(g)<<8)|(trail<<16))
  }
  mipChain(GRASS,TURF_MIPS,512,0)
}
export function init(w:i32,h:i32):i32{
  resetTiles()
  width=w;height=h;firstRow=0;endRow=h;DEPTH=RGB+4*w*h
  let pages:i32=((DEPTH+w*h*4+65535)>>16)-memory.size()
  if(pages>0)memory.grow(pages)
  return RGB
}
// tint marks the start of a fresh world frame, even when the sky colour
// did not change. Never carry the previous camera's occluders across it.
export function tint(t:u32):void{haze=t;resetTiles()}
// Both halves use the same projection, interpolation and mip decisions.
// Only the rows we visit change. Near-clipped faces and the weapon can
// still cross the split on the main thread.
export function rows(first:i32,end:i32):void{
  firstRow=first;endRow=end
}
// Worker depth wins ties, so an untouched prefix can be copied straight
// into the framebuffer, including the sky at depth zero.
export function cleanPrefix(count:i32):i32{
  let i=0
  if(ASC_FEATURE_SIMD){
    for(;i+16<=count;i+=16){
      const p=DEPTH+(i<<2)
      const a=v128.or(v128.load(p),v128.load(p,16))
      const b=v128.or(v128.load(p,32),v128.load(p,48))
      if(v128.any_true(v128.or(a,b)))break
    }
  }
  while(i<count&&load<u32>(DEPTH+(i<<2))==0)i++
  return i
}
export function composite(source:i32,count:i32,first:i32):void{
  const z=source+count*4
  let i=first*4
  if(ASC_FEATURE_SIMD){
    for(;i+16<=count*4;i+=16){
      const a=v128.load(DEPTH+i),b=v128.load(z+i)
      const nearer=f32x4.ge(b,a)
      v128.store(DEPTH+i,v128.bitselect(b,a,nearer))
      v128.store(RGB+i,v128.bitselect(v128.load(source+i),v128.load(RGB+i),nearer))
    }
  }
  for(;i<count*4;i+=4){
    if(load<f32>(z+i)>=load<f32>(DEPTH+i)){
      store<f32>(DEPTH+i,load<f32>(z+i))
      store<u32>(RGB+i,load<u32>(source+i))
    }
  }
}
@inline function average(a:u32,b:u32):u32{
  return (a|b)-(((a^b)&0xfefefefe)>>1)
}

// Smooth high-contrast steps after all opaque and transparent fragments.
// Two rows of original pixels fit in the sky scratch space (width < 6900).
// The still cache, inverse depth and full-resolution HUD stay untouched.
export function resolve(thermal:bool):void{
  resetTiles()
  if(width<3||height<3)return
  const stride=width*4
  // A warm silhouette can have exactly the same visible luminance as
  // its backdrop. Also resolve its edge when heat changes by 16 levels.
  const channels=thermal?0xf000ff00:0xff00
  let up=SCRATCH,mid=up+stride
  memory.copy(up,RGB,stride)
  for(let y=1;y<height-1;y++){
    const row=RGB+y*stride
    memory.copy(mid,row,stride)
    let x=4
    if(ASC_FEATURE_SIMD){
      for(;x+16<=stride-4;x+=16){
        const c=v128.load(mid+x)
        const h=i8x16.avgr_u(v128.load(mid+x-4),v128.load(mid+x+4))
        const v=i8x16.avgr_u(v128.load(up+x),v128.load(row+stride+x))
        const mean=i8x16.avgr_u(h,v)
        // Green dominates perceived brightness. Testing just that byte
        // gives all four lanes an edge decision without unpacking RGB.
        const delta=i8x16.sub(i8x16.max_u(c,mean),i8x16.min_u(c,mean))
        const edge=i32x4.gt_u(v128.and(delta,int4(channels)),int4(5<<8))
        v128.store(row+x,v128.bitselect(i8x16.avgr_u(mean,c),c,edge))
      }
    }
    for(;x<stride-4;x+=4){
      const c=load<u32>(mid+x)
      const h=average(load<u32>(mid+x-4),load<u32>(mid+x+4))
      const v=average(load<u32>(up+x),load<u32>(row+stride+x))
      const mean=average(h,v)
      if(abs(i32(c&0xff00)-i32(mean&0xff00))>(5<<8)||thermal&&abs(i32(c>>24)-i32(mean>>24))>=16)
        store<u32>(row+x,average(mean,c))
    }
    const saved=up;up=mid;mid=saved
  }
}
// Four pixels at a time. The two lookup tables, aperture and sparse
// highlights are generated once per frame by the same code as the JS
// fallback. Pack the tables into the scratch area after the last draw.
@inline function grain4(i:i32,seed:i32):v128{
  const index=i32x4.add(int4(i),i32x4(0,1,2,3))
  const a=i32x4.mul(v128.xor(index,int4(seed)),int4(0x9e3779b9))
  const n=i32x4.mul(v128.xor(a,i32x4.shr_u(a,16)),int4(0x85ebca6b))
  return i32x4.sub(i32x4.add(i32x4.shr_u(n,24),v128.and(n,int4(255))),int4(255))
}
@inline function read4(table:i32,index:v128):v128{
  return sample4(i32x4.add(int4(table),i32x4.shl(index,2)))
}
@inline function expose(i:i32,mask:i32,seed:i32,hot:bool,sky:bool,glow:v128):v128{
  const p=v128.load(RGB+(i<<2)),noise=grain4(i,seed)
  const red=v128.and(p,int4(255)),green=v128.and(i32x4.shr_u(p,8),int4(255))
  const blue=v128.and(i32x4.shr_u(p,16),int4(255))
  const light=i32x4.add(i32x4.shl(green,2),i32x4.add(i32x4.mul(red,int4(3)),blue))
  let level:v128
  if(hot){
    const warm=i32x4.sub(red,blue)
    const fire=i32x4.mul(i32x4.max_s(int4(0),i32x4.sub(warm,int4(98))),i32x4.max_s(int4(0),i32x4.sub(red,int4(212))))
    const ambient=i32x4.add(int4(14),i32x4.add(i32x4.shr_u(light,4),i32x4.shr_s(warm,3)))
    level=i32x4.add(ambient,i32x4.shr_u(fire,5))
    if(sky)level=v128.bitselect(i32x4.sub(int4(57),i32x4.shr_u(light,5)),level,i32x4.eq(v128.load(DEPTH+(i<<2)),int4(0)))
    const heat=i32x4.sub(int4(255),i32x4.shr_u(p,24))
    level=i32x4.add(level,i32x4.add(heat,i32x4.shr_s(noise,7)))
  }else{
    const signal=read4(mask-1024,i32x4.shr_u(light,3))
    const grain=i32x4.shr_s(i32x4.mul(noise,i32x4.sub(int4(480),signal)),13)
    level=i32x4.add(signal,i32x4.add(glow,grain))
  }
  const m=v128.load32_zero(mask+i)
  const aperture=i8x16.shuffle(m,m,0,4,4,4,1,4,4,4,2,4,4,4,3,4,4,4)
  const out=i32x4.shr_u(i32x4.add(i32x4.mul(bounded4(level,255),aperture),int4(128)),8)
  return hot?v128.or(int4(0xff000000),i32x4.mul(out,int4(0x010101))):read4(mask-2048,out)
}
@inline function put4(i:i32,rgba:v128,remaining:i32):void{
  const p=RGB+(i<<2)
  if(remaining>=4)v128.store(p,rgba)
  else{
    v128.store32_lane(p,rgba,0)
    if(remaining>1)v128.store32_lane(p+4,rgba,1)
    if(remaining>2)v128.store32_lane(p+8,rgba,2)
  }
}
export function whiteHot(mask:i32,seed:i32,sky:bool):void{
  if(!ASC_FEATURE_SIMD)return
  const end=width*height
  for(let i=0;i<end;i+=4)put4(i,expose(i,mask,seed,true,sky,int4(0)),end-i)
}
export function intensify(mask:i32,seed:i32,shift:i32,cols:i32):void{
  if(!ASC_FEATURE_SIMD)return
  const step=1<<shift,grid=mask+width*height
  for(let y=0;y<height;y++){
    const row=grid+(y>>shift)*cols,t=y&(step-1)
    let right=i32(load<u8>(row))*(step-t)+i32(load<u8>(row+cols))*t
    let j=row+1
    for(let x=0;x<width;x+=step,j++){
      const left=right
      right=i32(load<u8>(j))*(step-t)+i32(load<u8>(j+cols))*t
      const delta=right-left
      let glow=i32x4.add(int4(left<<shift),i32x4.mul(i32x4(0,1,2,3),int4(delta)))
      const end=min(width-x,step),start=y*width+x
      for(let k=0;k<end;k+=4){
        put4(start+k,expose(start+k,mask,seed,false,false,i32x4.shr_u(glow,2*shift)),end-k)
        glow=i32x4.add(glow,int4(delta<<2))
      }
    }
  }
}

@inline function mix(a:u32,b:u32,t:u32):u32{
  // Distribute the 256 term so each packed channel pair needs one multiply.
  const rb=a&0xff00ff,g=a&0xff00
  return 0xff000000|((((rb<<8)+((b&0xff00ff)-rb)*t)>>8)&0xff00ff)|((((g<<8)+((b&0xff00)-g)*t)>>8)&0xff00)
}
@inline function dim(col:u32,k:u32):u32{
  return 0xff000000|((((col&0xff00ff)*k)>>8)&0xff00ff)|((((col&0xff00)*k)>>8)&0xff00)
}
// Paired taps in reciprocal depth cancel the slope on a flat receiver.
// Foreground and field have independent frusta. The scale accounts for
// the early weapon pass that reserves the near end of the depth buffer.
@inline function stepRelief(i:i32,z:f32,k:f32,cutoff:f32):f32{
  const q=load<f32>(DEPTH+i)
  if(q<=cutoff)return -.32
  const delta=(q-z)*k
  return delta/(1+Mathf.abs(delta))
}
@inline function relief4(i:i32,z:v128,k:v128,cut:v128):v128{
  const q=v128.load(DEPTH+i),d=f32x4.mul(f32x4.sub(q,z),k)
  const step=f32x4.div(d,f32x4.add(float4(1),f32x4.abs(d)))
  return v128.bitselect(step,float4(-.32),f32x4.gt(q,cut))
}
@inline function reliefPair(i:i32,offset:i32,z:v128,k:v128,cut:v128):v128{
  return f32x4.add(relief4(i+offset,z,k,cut),relief4(i-offset,z,k,cut))
}
@inline function positive4(x:v128,y:v128):v128{
  return f32x4.add(f32x4.pmax(float4(0),x),f32x4.pmax(float4(0),y))
}
// A group may straddle the gun silhouette or a thermal boundary. Keep
// the original colour and the heat byte for every unshaded lane.
@inline function handFinish4(i:i32,stride:i32,across:i32,down:i32,f:f32,spread:f32,cutoff:f32):void{
  const z=v128.load(DEPTH+i),cut=float4(cutoff),active=f32x4.gt(z,cut)
  if(!v128.any_true(active))return
  const k=f32x4.div(float4(f),z),far=f32x4.mul(k,float4(spread))
  const a=reliefPair(i,4,z,k,cut),b=reliefPair(i,stride,z,k,cut)
  const c=reliefPair(i,across,z,far,cut),d=reliefPair(i,down,z,far,cut)
  const rim=positive4(f32x4.neg(a),f32x4.neg(b))
  const crease=positive4(a,b),cavity=positive4(c,d)
  const seed=i32x4.mul(i32x4.add(int4(i),i32x4(0,4,8,12)),int4(0x9e3779b9))
  const h=i32x4.mul(v128.xor(seed,i32x4.shr_u(seed,16)),int4(0x85ebca6b))
  const wear=f32x4.mul(f32x4.convert_i32x4_s(i32x4.shr_u(h,24)),float4(.00392157))
  const shade=f32x4.add(f32x4.mul(crease,float4(50)),f32x4.mul(cavity,float4(40)))
  const shadow=f32x4.pmin(float4(133),f32x4.add(shade,f32x4.mul(wear,float4(17))))
  const edge=f32x4.add(float4(18),f32x4.mul(wear,float4(38)))
  const lift=f32x4.add(f32x4.mul(f32x4.pmin(float4(.96),rim),edge),f32x4.mul(wear,float4(9)))
  const m=v128.load(RGB+i)
  const base=mix4(m,int4(0xff0a0906),i32x4.trunc_sat_f32x4_s(shadow))
  const col=mix4(base,int4(0xffe9e1d9),i32x4.trunc_sat_f32x4_s(lift))
  v128.store(RGB+i,v128.bitselect(col,m,v128.and(active,int4(0xffffff))))
}
export function handFinish(f:f32,early:bool):void{
  const cutoff:f32=early?64:0
  const radius=min<i32>(14,max<i32>(2,rounded(f*.013)))
  const stride=width*4,across=radius*4,down=radius*stride
  const start=radius*stride,end=(height-radius)*stride
  const spread:f32=.91/f32(radius)
  for(let row=start;row<end;row+=stride){
    for(let i=row+across;i<row+stride-across;i+=4){
      if(ASC_FEATURE_SIMD&&!(i&63)&&i+64<=row+stride-across){
        // Large portions of most views contain no hand geometry.
        const c=f32x4.max(v128.load(DEPTH+i),v128.load(DEPTH+i+16))
        const d=f32x4.max(v128.load(DEPTH+i+32),v128.load(DEPTH+i+48))
        if(!v128.any_true(f32x4.gt(f32x4.max(c,d),float4(cutoff)))){i+=60;continue}
      }
      if(ASC_FEATURE_SIMD&&!(i&15)&&i+16<=row+stride-across){
        handFinish4(i,stride,across,down,f,spread,cutoff)
        i+=12;continue
      }
      const z=load<f32>(DEPTH+i)
      if(z<=cutoff)continue
      const k=f/z
      const a=stepRelief(i+4,z,k,cutoff)+stepRelief(i-4,z,k,cutoff)
      const b=stepRelief(i+stride,z,k,cutoff)+stepRelief(i-stride,z,k,cutoff)
      const far=k*spread
      const c=stepRelief(i+across,z,far,cutoff)+stepRelief(i-across,z,far,cutoff)
      const d=stepRelief(i+down,z,far,cutoff)+stepRelief(i-down,z,far,cutoff)
      const rim=max<f32>(0,-a)+max<f32>(0,-b)
      const crease=max<f32>(0,a)+max<f32>(0,b)
      const cavity=max<f32>(0,c)+max<f32>(0,d)
      const seed=u32(i)*0x9e3779b9
      const wear=f32(((seed^(seed>>16))*0x85ebca6b)>>24)*.00392157
      const m=load<u32>(RGB+i)
      const shadow=min<f32>(133,crease*50+cavity*40+17*wear)
      let col=mix(m,0xff0a0906,u32(shadow))
      const lift=min<f32>(.96,rim)*(18+38*wear)+wear*9
      col=mix(col,0xffe9e1d9,u32(lift))
      store<u32>(RGB+i,(col&0xffffff)|(m&0xff000000))
    }
  }
}
// Adding 1.5 * 2^23 rounds a bounded float to an integer in the low mantissa
// bits. Screen coordinates, texel indices and colours are well within 2^22.
@inline function rounded(q:f32):i32{
  return reinterpret<i32>(q+12582912.)-0x4b400000
}
// Atlas coordinates and vertex light need truncation at the lower texel or
// channel boundary. Avoid a saturating 32-bit conversion for each sample.
@inline function sampleFloor(q:f32):i32{return max(0,rounded(Mathf.floor(q)))}

// Accumulate the original alpha through the whole chain. Thresholding
// each intermediate level would thicken or erase the most distant needles.
@inline function levelAddress(full:i32,tail:i32,side:i32,level:i32):i32{
  if(!level)return full
  // 1 + 1/4 + ... + 1/4^(level-2), in bytes of half-sized pixels.
  const bytes=side*side
  return tail+((bytes-(bytes>>((level-1)*2)))*4/3)
}
function mipChain(full:i32,tail:i32,side:i32,lighting:u32,cloth:bool=false):void{
  let from=full
  for(let level=0;level<=5;level++){
    const size=side>>level, to=levelAddress(full,tail,side,level+1)
    if(level<5)for(let y=0;y<size;y+=2)for(let x=0;x<size;x+=2){
      const i=from+(y*size+x)*4, j=i+size*4
      const a=load<u32>(i),b=load<u32>(i+4),c=load<u32>(j),d=load<u32>(j+4)
      let color:u32
      if(lighting){
        const p=a>>24,q=b>>24,r=c>>24,s=d>>24,n=p+q+r+s
        color=0
        if(n){
          const red=((a&255)*p+(b&255)*q+(c&255)*r+(d&255)*s)/n
          const green=((a>>8&255)*p+(b>>8&255)*q+(c>>8&255)*r+(d>>8&255)*s)/n
          const blue=((a>>16&255)*p+(b>>16&255)*q+(c>>16&255)*r+(d>>16&255)*s)/n
          color=(((n+2)>>2)<<24)|(blue<<16)|(green<<8)|red
        }
      }else{
        const sum=(a&0xff00ff)+(b&0xff00ff)+(c&0xff00ff)+(d&0xff00ff)
        color=((sum+0x20002)>>2)&0xff00ff
        // Terrain packs coverage and grain in R/B. The field atlas
        // contains full RGB albedo, including the green channel.
        if(cloth)color|=(((a&0xff00)+(b&0xff00)+(c&0xff00)+(d&0xff00)+0x200)>>2)&0xff00
      }
      store<u32>(to+y*size+x*2,color)
    }
    // This level is now safe to bake. A zero texel never writes depth.
    if(lighting)for(let y=0;y<size;y++){
      const begin=from+y*size*4
      const k=lighting+25-u32(y*53/size)
      for(let i=begin;i<begin+size*4;i+=4){
        const c=load<u32>(i)
        store<u32>(i,c>>24<109?0:dim(c,k))
      }
    }
    from=to
  }
}
// Convert once at texture upload instead of decoding every sampled pixel.
export function prepare(id:i32,ao:bool):void{
  resetTiles()
  if(id==2&&!fieldMode){
    // Low-frequency colour variation across the valley. Tabulate the
    // waves once using the workspace also used by skybox and resolve.
    for(let t=0;t<3072;t++)store<i32>(SCRATCH+t*4,i32(12.*Mathf.sin(f32(t)*.101)+7.*Mathf.sin(f32(t)*.26)))
    for(let i=COVER;i<GRASS;i+=4){
      // Bake the fixed light and colour once per map, including the cool
      // sky in shadow and warm sunlit verges. Alpha selects the grain.
      const k=load<u32>(i),sun=k>>8&255,ambient=ao?k>>16&255:255
      const road=arid?u32(min(255,max(0,(i32(k&255)-52)*3))):u32(min(255,max(0,(i32(k&255)-36)*3/2)))
      const x=((i-COVER)>>2)&1023,y=(i-COVER)>>12
      const wave=load<i32>(SCRATCH+4*(x+y*2))+load<i32>(SCRATCH+4*(1023+x-y))
      const verge=arid?mix(0xff517fa2,0xff76a3bd,128+wave*3):mix(0xff457968,0xff4c8499,128+wave*3)
      const grass=mix(arid?0xff534752:0xff393226,verge,sun)
      const earth=arid?mix(0xff64738f,0xff7eabd0,sun):mix(0xff555353,0xff698ba8,sun)
      const ridge=min(112,max(0,max(abs(x-512),abs(y-512))-(arid?468:393)))
      const stone=mix(0xff4d4745,0xff8098a4,sun)
      const cliff=min<u32>(255,(255-(k>>24))*2)
      const color=dim(mix(mix(grass,earth,road),stone,cliff),159+ambient*95/255+(wave>>1)-ridge)
      // Retain Siesta's centreline distance for sub-texel wheel tracks.
      // Reserve 255 to project the boulder photo on generated cliff faces.
      const grain=generated?(cliff>=160?255:min<u32>(254,max(road,cliff))):arid?k&255:road
      store<u32>(i,(color&0xffffff)|(grain<<24))
    }
  }
  if(id==1)mipChain(PINE,FIR_MIPS,1024,198)
  if(id==4)mipChain(TUFT,TUFT_MIPS,256,198)
  if(id==6)mipChain(SCRUB,SCRUB_MIPS,512,186)
  if(id==3||id==5)terrainDirty=true
  if(id==5){
    // Reclaim half of each photo for three smaller mipmaps. Store the
    // finished light and shade factors together in each 16-bit texel.
    for(let j=0;j<7;j++){
      const addr=SURFACE+(j<<20)
      const mean=<i32>load<u8>(4256+j)
      for(let i=0;i<262144;i++){
        const rgb=load<u32>(addr+(i<<2))
        const y=<i32>((rgb&255)*54+(rgb>>8&255)*183+(rgb>>16&255)*19)
        store<u16>(addr+(i<<1),min(480,max(55,y/mean)))
      }
      let base=addr
      for(let size=256;size>=64;size>>=1){
        const next=base+size*size*8
        for(let y=0;y<size;y++)for(let x=0;x<size;x++){
          const i=base+y*size*8+x*4,j=i+size*4
          const total=<i32>load<u16>(i)+load<u16>(i+2)+load<u16>(j)+load<u16>(j+2)
          store<u16>(next+((y*size+x)<<1),total>>2)
        }
        base=next
      }
      // Worn plaster has lower contrast than stone, timber and tile.
      const strength=j==3?110:j==1?172:202
      for(let i=addr;i<base+64*64*2;i+=2){
        const delta=((i32(load<u16>(i))-256)*strength)>>8
        const add=max(delta,0)>>1
        store<u16>(i,(add<<8)|(add-min(0,delta)))
      }
    }
  }
}
export function backdrop(inclination:f32,scale:f32,yaw:f32):void{
  resetTiles()
  const cx:f32=f32(width)*.5,cy:f32=f32(height)*.5
  // Scratch storage in the first page, above the module's constants.
  // Separate U indices and V scales allow consecutive four-column loads.
  const coords=SCRATCH,factors=coords+width*4
  for(let x:i32=0;x<width;++x){
    const dx:f32=(f32(x)-cx)/scale
    const angle:f32=(yaw+Mathf.atan(dx))*.15915494+.24
    const u:f32=1.-Mathf.abs((angle-Mathf.floor(angle))*2.-1.)
    store<i32>(coords+4*x,min(2047,i32(u*2047.)))
    store<f32>(factors+4*x,2190.29/Mathf.sqrt(1.+dx*dx))
  }
  // Beyond Siesta's sight range, ease into the panoramic mountains at
  // the same distance as the WebGL sky dome. Never change depth here.
  const far:f32=paint&&arid?1./260.:0.
  const scaleAir:f32=256./(1./260.-1./290.)
  for(let y:i32=firstRow;y<endRow;++y){
    const el:f32=Mathf.atan((cy-f32(y))/scale)+inclination
    const sky=el>=-.22
    const threshold:f32=sky?far:0.
    let i=0,row=y*width*4
    if(ASC_FEATURE_SIMD){
      for(;i+16<=4*width;i+=16){
        const depth=v128.load(DEPTH+row+i)
        const empty=f32x4.le(depth,float4(threshold))
        if(!v128.any_true(empty))continue
        let col=int4(0xff7a837d)
        if(sky){
          const v=v128.load(factors+i)
          const j=bounded4(round4(f32x4.sub(float4(1813.142),f32x4.mul(float4(el),v))),2047)
          col=sample4(texel4(SKY,v128.load(coords+i),j,11))
        }
        const previous=v128.load(RGB+row+i)
        if(threshold>0.&&v128.any_true(v128.and(depth,empty))){
          const t=bounded4(round4(f32x4.mul(f32x4.sub(float4(far),depth),float4(scaleAir))),256)
          col=mix4(previous,col,t)
        }
        v128.store(RGB+row+i,v128.bitselect(col,previous,empty))
      }
    }
    for(;i<width*4;i+=4){
      const offset=row+i
      const z=load<f32>(DEPTH+offset)
      if(z>threshold)continue
      if(!sky){store<u32>(RGB+offset,0xff7a837d);continue}
      const v:f32=load<f32>(factors+i)
      const j:i32=min(2047,max(0,rounded(1813.142-el*v)))
      const col:u32=load<u32>(SKY+((j*2048+load<i32>(coords+i))<<2))
      store<u32>(RGB+offset,z>0.?mix(load<u32>(RGB+offset),col,min<u32>(256,rounded((far-z)*scaleAir))):col)
    }
  }
}

// Per-fragment mip selection keeps long walls continuous at triangle
// boundaries. Zoom and adaptive resolution change the texel footprint.
@inline function densityScale(mode:i32):f32{
  return focal*(mode==9||mode>=11?1.45:1.)
}
@inline function mipSize(density:f32):i32{
  return density>=144?512:density>=72?256:density>=36?128:64
}
@inline function mipOffset(side:i32):i32{
  return side==512?0:side==256?524288:side==128?655360:688128
}
@inline function surface(mode:i32,color:u32,z:f32,u:f32,v:f32,fixed:i32=0,cliff:bool=false):u32{
  const side=fixed?fixed:mipSize(densityScale(mode)*z)
  const page=SURFACE+((mode-6)<<20)+mipOffset(side)
  const s=f32(side)/z
  const x=rounded(u*s)&(side-1),t=rounded(v*s)&(side-1)
  const light=u32(load<u16>(page+((t*side+x)<<1)))
  const k=!cliff&&z<fullDetail?max(0,rounded((z-fadeEnd)*25600.)):256
  const add=((light>>8)*k)>>8
  return light>>8?mix(color,0xffcadce6,add):dim(color,256-((light*k)>>8))
}

// Near a pixel center, check the edge in the original horizontal direction.
// Inverting a steep slope can move a nearest-even tie across a shared edge.
@inline function edgeY(x:i32,ax:f32,ay:f32,bx:f32,by:f32,sy:f32):i32{
  const y=ay+(f32(x)+.5-ax)*sy
  const row=rounded(y)
  if(Mathf.abs(y-f32(row))<.49||sy==0)return row
  const yi=i32(Mathf.floor(y))
  const left=rounded(ax+(f32(yi)+.5-ay)*((bx-ax)/(by-ay)))<=x
  return yi+i32(left==(sy>0))
}

// Tall, narrow faces often have dozens of rows but only one or two columns.
// Scan across their shorter axis. Keep y interpolants relative to the original
// vertex so a long vertical run never accumulates depth or UV drift.
@inline function columns(color:u32,ax:f32,ay:f32,az:f32,bx:f32,by:f32,cx:f32,cy:f32,
    y0:i32,y1:i32,dzdx:f32,dzdy:f32,mode:i32=0,au:f32=0,av:f32=0,
    dudx:f32=0,dudy:f32=0,dvdx:f32=0,dvdy:f32=0):bool{
  const ix=rounded(ax),jx=rounded(bx),kx=rounded(cx)
  const x0=max(0,min(ix,min(jx,kx))),x1=min(width,max(ix,max(jx,kx)))
  if((x1-x0)*4>=y1-y0)return false
  // A vertex on a column center can belong to two edges at once. Keep
  // those faces on the horizontal path so both neighbors resolve it alike.
  if(Mathf.abs(ax-f32(ix))==.5||Mathf.abs(bx-f32(jx))==.5||Mathf.abs(cx-f32(kx))==.5)return false
  const sy1=(by-ay)/(bx-ax),sy2=(cy-ay)/(cx-ax),sy3=(cy-by)/(cx-bx)
  for(let x=x0;x<x1;x++){
    const dx=f32(x)+.5-ax
    const a=(ix<=x)!=(jx<=x)?edgeY(x,ax,ay,bx,by,sy1):edgeY(x,ax,ay,cx,cy,sy2)
    const b=(jx<=x)!=(kx<=x)?edgeY(x,bx,by,cx,cy,sy3):edgeY(x,ax,ay,cx,cy,sy2)
    const top=max(firstRow,max(y0,min(a,b))),bottom=min(endRow,min(y1,max(a,b)))
    for(let y=top;y<bottom;y++){
      const i=(y*width+x)<<2,dy=f32(y)+.5-ay
      const z=az+dy*dzdy+dx*dzdx
      if(z<=load<f32>(DEPTH+i))continue
      const lit=mode?surface(mode,color,z,au+dy*dudy+dx*dudx,av+dy*dvdy+dx*dvdx):color
      store<f32>(DEPTH+i,z);store<u32>(RGB+i,lit)
    }
  }
  return true
}

// The majority of submitted triangles are small opaque faces. A dedicated
// depth-and-colour loop avoids computing texture gradients for them.
function opaque(color:u32,ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cy:f32,cz:f32,area:f32):void{
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const y0=max(0,min(iy,min(jy,ky))),y1=min(height,max(iy,max(jy,ky)))
  if(y0>=y1)return
  const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay
  const inv:f32=1./area
  const dzdx=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy=((cz-az)*dx1-(bz-az)*dx2)*inv
  if(y1-y0>6&&columns(color,ax,ay,az,bx,by,cx,cy,y0,y1,dzdx,dzdy))return
  const sx1=dx1/dy1,sx2=dx2/dy2,sx3=(cx-bx)/(cy-by)
  const stride=width
  for(let y=max(firstRow,y0),last=min(endRow,y1);y<last;y++){
    const ys=f32(y)+.5,offset=ys-ay
    let a:f32,b:f32
    // Select edges using the same rounded endpoints as the loop bounds.
    // Otherwise an odd half-pixel at the bottom may extrapolate an edge.
    if((iy<=y)!=(jy<=y)){
      a=ax+offset*sx1
      b=(iy<=y)!=(ky<=y)?ax+offset*sx2:bx+(ys-by)*sx3
    }else{a=ax+offset*sx2;b=bx+(ys-by)*sx3}
    const ix=rounded(a),jx=rounded(b)
    const left=max(0,min(ix,jx)),end=min(stride,max(ix,jx))
    if(left>=end)continue
    let q=az+offset*dzdy+(f32(left)+.5-ax)*dzdx
    const stop=(y*stride+end)<<2
    for(let i=(y*stride+left)<<2;i<stop;i+=4,q+=dzdx){
      if(q>load<f32>(DEPTH+i)){store<f32>(DEPTH+i,q);store<u32>(RGB+i,color)}
    }
  }
}

// Four adjacent fragments, with exactly the same textures and lighting
// rules as the scalar tail. ASC_FEATURE_SIMD removes these routines from
// the fallback binary. Wasm SIMD has no gather instruction, so calculate
// addresses in parallel and use four lane loads from the packed atlas.
@inline function sample4(address:v128):v128{
  let c=v128.load32_zero(i32x4.extract_lane(address,0))
  c=v128.load32_lane(i32x4.extract_lane(address,1),c,1)
  c=v128.load32_lane(i32x4.extract_lane(address,2),c,2)
  return v128.load32_lane(i32x4.extract_lane(address,3),c,3)
}
@inline function int4(n:i32):v128{return i32x4.splat(n)}
@inline function float4(n:f32):v128{return f32x4.splat(n)}
@inline function span4(start:f32,step:f32):v128{
  return f32x4.add(float4(start),f32x4.mul(f32x4(0,1,2,3),float4(step)))
}
@inline function round4(x:v128):v128{
  return i32x4.sub(f32x4.add(x,float4(12582912.)),int4(0x4b400000))
}
@inline function bounded4(x:v128,n:i32):v128{
  return i32x4.min_s(int4(n),i32x4.max_s(int4(0),x))
}
@inline function mul4(c:v128,k:v128,mask:i32):v128{
  return i32x4.mul(v128.and(c,int4(mask)),k)
}
@inline function rgb4(rb:v128,g:v128):v128{
  return v128.or(int4(0xff000000),v128.or(v128.and(i32x4.shr_u(rb,8),int4(0xff00ff)),v128.and(i32x4.shr_u(g,8),int4(0xff00))))
}
@inline function mix4(a:v128,b:v128,t:v128):v128{
  // As in mix(), fold the weight of the first colour into the delta.
  const rb=v128.and(a,int4(0xff00ff)),g=v128.and(a,int4(0xff00))
  return rgb4(i32x4.add(i32x4.shl(rb,8),i32x4.mul(i32x4.sub(v128.and(b,int4(0xff00ff)),rb),t)),
              i32x4.add(i32x4.shl(g,8),i32x4.mul(i32x4.sub(v128.and(b,int4(0xff00)),g),t)))
}
@inline function dim4(a:v128,t:v128):v128{return rgb4(mul4(a,t,0xff00ff),mul4(a,t,0xff00))}
@inline function texel4(tex:i32,x:v128,y:v128,logSize:i32):v128{
  return i32x4.add(int4(tex),i32x4.shl(i32x4.add(i32x4.shl(y,logSize),x),2))
}
@inline function mirror4(a:v128):v128{
  // Sign-extend bit 9 to flip every other 512-texel repeat.
  return v128.and(v128.xor(a,i32x4.shr_s(i32x4.shl(a,22),31)),int4(511))
}
// Filter the baked colour and the road profile in 1/32-cell coordinates.
// On large fields a single light texel covers up to two metres. High
// filters the meadow and shadows even on small maps, where the nearest
// wheel tracks can still stretch across dozens of screen pixels.
function coverSample(k:u32,x:i32,z:i32):u32{
  if(!wideField&&!paint&&!(k>>24))return k
  if(wideField||paint){
    x=max(-16368,min(16351,x));z=max(-16368,min(16351,z))
  }
  const mx=max(0,min(1022,512+((x-16)>>5))),mz=max(0,min(1022,512+((z-16)>>5)))
  const p=COVER+((mz*1024+mx)<<2)
  const a=load<u32>(p),b=load<u32>(p+4),c=load<u32>(p+4096),d=load<u32>(p+4100)
  const u=u32((x-16)&31),v=u32((z-16)&31)
  const color=mix(mix(a,b,u*8),mix(c,d,u*8),v*8)
  if(!wideField&&!((a|b|c|d)>>24))return color&0xffffff
  const top=(a>>24)*(32-u)+(b>>24)*u,bottom=(c>>24)*(32-u)+(d>>24)*u
  const profile=(top*(32-v)+bottom*v+512)>>10
  // Keep cliff and excavation codes out of street interpolation.
  const edge=fieldMode==2&&(a>>24>=254||b>>24>=254||c>>24>=254||d>>24>=254)
  if(edge)return (color&0xffffff)|(k&0xff000000)
  // The rock projection flag belongs to the nearest texel. Keep its
  // colour smooth without letting interpolation erase steep cliff faces.
  if(wideField||!arid)return (color&0xffffff)|((k>>24==255?255:min<u32>(254,profile))<<24)
  // A value of 187 is 0.85 m from the centre, matching the WebGL ruts.
  const offset=abs(i32(profile)-187)
  const rut=max(0,min(44,52-offset*2)),lip=max(0,9-abs(offset-21))
  return (dim(color,256-rut+lip)&0xffffff)|(min<u32>(255,profile*2)<<24)
}

// Bilinear filter packed red/blue and green/profile pairs independently.
// Each horizontal sum is at most 255*32, well within a 16-bit lane.
// Keep all ten fractional bits in the road profile until the final blend.
@inline function pairMix(a:v128,b:v128,u:v128):v128{
  return i16x8.add(i16x8.shl(a,5),i16x8.mul(i16x8.sub(b,a),u))
}
@inline function rowMix(a:v128,b:v128,v:v128):v128{
  return pairMix(i16x8.shr_u(a,5),i16x8.shr_u(b,5),v)
}
// A four-pixel version of the filtered paths in coverSample. Keep the
// two independent RGB truncations and the ten-bit road interpolation.
// In a meadow with no road or cliff the upper bytes are all zero.
@inline function cover4(x:v128,z:v128):v128{
  const px=bounded4(i32x4.add(x,int4(16368)),32719)
  const pz=bounded4(i32x4.add(z,int4(16368)),32719)
  const u=v128.and(px,int4(31)),v=v128.and(pz,int4(31))
  const p=texel4(COVER,i32x4.shr_u(px,5),i32x4.shr_u(pz,5),10)
  // Each horizontal tap and its neighbour form one adjacent 64-bit pair.
  const p0=i32x4.extract_lane(p,0),p1=i32x4.extract_lane(p,1)
  const p2=i32x4.extract_lane(p,2),p3=i32x4.extract_lane(p,3)
  const ab0=v128.load64_lane(p1,v128.load64_zero(p0),1)
  const ab1=v128.load64_lane(p3,v128.load64_zero(p2),1)
  const cd0=v128.load64_lane(p1+4096,v128.load64_zero(p0+4096),1)
  const cd1=v128.load64_lane(p3+4096,v128.load64_zero(p2+4096),1)
  const a=i32x4.shuffle(ab0,ab1,0,2,4,6),b=i32x4.shuffle(ab0,ab1,1,3,5,7)
  const c=i32x4.shuffle(cd0,cd1,0,2,4,6),d=i32x4.shuffle(cd0,cd1,1,3,5,7)
  const U=v128.or(u,i32x4.shl(u,16)),V=v128.or(v,i32x4.shl(v,16)),rb=int4(0xff00ff)
  const rt=pairMix(v128.and(a,rb),v128.and(b,rb),U)
  const rs=pairMix(v128.and(c,rb),v128.and(d,rb),U)
  const gt=pairMix(i16x8.shr_u(a,8),i16x8.shr_u(b,8),U)
  const gs=pairMix(i16x8.shr_u(c,8),i16x8.shr_u(d,8),U)
  const redBlue=i16x8.shr_u(rowMix(rt,rs,V),5)
  const green=v128.and(i16x8.shl(rowMix(gt,gs,V),3),int4(0xff00))
  const rgb=v128.or(green,redBlue)
  const high=i32x4.max_u(i32x4.max_u(a,b),i32x4.max_u(c,d))
  if(!v128.any_true(i32x4.shr_u(high,24)))return rgb
  const top=i32x4.shr_u(gt,16),bottom=i32x4.shr_u(gs,16)
  const delta=i32x4.mul(i32x4.sub(bottom,top),v)
  const profile=i32x4.shr_u(i32x4.add(int4(512),i32x4.add(i32x4.shl(top,5),delta)),10)
  if(!wideField&&arid){
    const offset=i32x4.abs(i32x4.sub(profile,int4(187)))
    const rut=bounded4(i32x4.sub(int4(52),i32x4.shl(offset,1)),44)
    const lip=i32x4.max_s(int4(0),i32x4.sub(int4(9),i32x4.abs(i32x4.sub(offset,int4(21)))))
    const shade=dim4(rgb,i32x4.add(i32x4.sub(int4(256),rut),lip))
    return v128.or(v128.and(shade,int4(0xffffff)),i32x4.shl(i32x4.min_s(int4(255),i32x4.shl(profile,1)),24))
  }
  let alpha=i32x4.shl(i32x4.min_u(profile,int4(254)),24)
  const flags=i32x4.ge_u(high,int4(0xfe000000))
  if(v128.any_true(flags)){
    const mx=bounded4(i32x4.add(int4(512),i32x4.shr_s(x,5)),1023)
    const mz=bounded4(i32x4.add(int4(512),i32x4.shr_s(z,5)),1023)
    const nearest=v128.and(sample4(texel4(COVER,mx,mz,10)),int4(0xff000000))
    alpha=v128.bitselect(nearest,alpha,fieldMode==2?flags:i32x4.eq(nearest,int4(0xff000000)))
  }
  return v128.or(rgb,alpha)
}
// Distance profile shared with streetTone() in field-surface.js.
@inline function pavingTone(profile:u32,tile:u32):i32{
  if(profile>=254||profile<80)return tile&255
  if(profile>=134)return tile>>16&255
  if(profile>=128)return 54
  if(profile>=122)return 149
  if(profile>=119)return 68
  return tile>>8&255
}
// World height is eyeY + rayY / inverse depth. Retain the ground's two
// interpolants for the light mask and recover height only on cliff pixels.
let eyeY:f32=0,upX:f32=0,upY:f32=0,upOrigin:f32=0
let eyeX:f32=0,eyeZ:f32=0,eastX:f32=0,eastY:f32=0,eastOrigin:f32=0
@inline function rayY(i:i32,y:i32):f32{
  return upOrigin+f32(y)*upY+f32((i>>2)-y*width)*upX
}
// Deflect the two texture axes by up to 32 texels (~19 cm). A smooth
// quadratic wave has zero derivative at each fold. Its diagonals cross
// both rotated lattices without requiring any extra texture reads.
@inline function bend(k:i32):i32{
  const a=abs<i32>((k&1023)-512)-256
  return (a*(512-abs<i32>(a)))>>11
}
// Pack the two diagonals in one pair of signed shorts per pixel.
@inline function warp4(x:v128,z:v128):v128{
  const coords=v128.or(v128.and(x,int4(65535)),i32x4.shl(z,16))
  const diagonal=v128.or(v128.and(i32x4.sub(x,z),int4(65535)),i32x4.shl(i32x4.add(x,z),16))
  const r=i16x8.sub(v128.and(diagonal,i16x8.splat(1023)),i16x8.splat(512))
  const a=i16x8.sub(i16x8.abs(r),i16x8.splat(256))
  const product=i16x8.mul(a,i16x8.sub(i16x8.splat(512),i16x8.abs(a)))
  // Quotient on division by 65536 is -1 when negative, 1 at a=256,
  // zero otherwise. Restore those bits after the unsigned shift.
  const upper=i16x8.shl(i16x8.shr_s(a,8),5)
  return i16x8.add(coords,i16x8.add(upper,i16x8.shr_u(product,11)))
}
// Two differently scaled and rotated samples remove the mirrored axes.
// Apply the exact same fixed-point transforms to scalar tails and SIMD.
// A 512-wide page uses just bits shift..shift+8 of each dot product.
// Since shift <= 7, signed 16-bit coordinates wrap exactly even at 2 km.
// Retain the native UVs of paving, which has a direction and joint width.
@inline function rotateTile4(pair:v128,a:i32,b:i32,shift:i32,page:i32,level:i32):v128{
  const u=i32x4.dot_i16x8_s(pair,int4(a|(b<<16)))
  const v=i32x4.dot_i16x8_s(pair,int4((-b&65535)|(a<<16)))
  const mask=int4(511>>level)
  return sample4(texel4(page,v128.and(i32x4.shr_u(u,shift+level),mask),
    v128.and(i32x4.shr_u(v,shift+level),mask),9-level))
}
@inline function rotateTile(x:i32,t:i32,a:i32,b:i32,shift:i32,page:i32,level:i32):u32{
  const u=(((x*a+t*b)>>shift)&511)>>level,v=(((t*a-x*b)>>shift)&511)>>level
  return load<u32>(page+(((v<<(9-level))+u)<<2))
}
@inline function field4(q:v128,u:v128,v:v128,page:i32,level:i32,i:i32,y:i32):v128{
  const d=f32x4.div(float4(1),q), scale=f32x4.mul(float4(grainRate),d)
  let x=round4(f32x4.mul(u,scale)),t=round4(f32x4.mul(v,scale))
  let mask:v128
  if(wideField||paint)mask=cover4(x,t)
  else{
    const mx=bounded4(i32x4.add(int4(512),i32x4.shr_s(x,5)),1023)
    const mz=bounded4(i32x4.add(int4(512),i32x4.shr_s(t,5)),1023)
    mask=sample4(texel4(COVER,mx,mz,10))
    if(arid&&v128.any_true(i32x4.shr_u(mask,24))){
      mask=i32x4.replace_lane(mask,0,coverSample(i32x4.extract_lane(mask,0),i32x4.extract_lane(x,0),i32x4.extract_lane(t,0)))
      mask=i32x4.replace_lane(mask,1,coverSample(i32x4.extract_lane(mask,1),i32x4.extract_lane(x,1),i32x4.extract_lane(t,1)))
      mask=i32x4.replace_lane(mask,2,coverSample(i32x4.extract_lane(mask,2),i32x4.extract_lane(x,2),i32x4.extract_lane(t,2)))
      mask=i32x4.replace_lane(mask,3,coverSample(i32x4.extract_lane(mask,3),i32x4.extract_lane(x,3),i32x4.extract_lane(t,3)))
    }
  }
  // The light mask covers the entire field. Keep the grain itself at
  // alpine scale even when that mask spans two kilometres.
  if(wideField||fieldMode==1){
    const close=f32x4.mul(float4(fieldMode==2?80.:167.18368),d)
    x=round4(f32x4.mul(u,close));t=round4(f32x4.mul(v,close))
  }
  const profile=i32x4.shr_u(mask,24)
  const road=fieldMode==2?v128.and(i32x4.ge_s(profile,int4(80)),i32x4.lt_s(profile,int4(254))):int4(0)
  // A fully paved group only samples the street. Keep both finishes on
  // mixed groups along a verge, kerb, excavation or rock outcrop.
  let tile:v128
  if(i32x4.all_true(road))tile=int4(0)
  else if(fieldMode){
    const shift=fieldMode==2?6:7
    const pair=warp4(x,t)
    tile=rotateTile4(pair,119,53,shift,page,level)
    // Red and blue are independent luminance channels. Blend them in
    // parallel, leaving green available for pavement on the street path.
    if(paint){
      const b=rotateTile4(pair,37,-89,shift,page,level),rb=int4(0xff00ff)
      const sum=i16x8.add(i16x8.mul(v128.and(tile,rb),i16x8.splat(5)),i16x8.mul(v128.and(b,rb),i16x8.splat(3)))
      tile=i16x8.shr_u(i16x8.add(sum,i16x8.splat(4)),3)
    }
  }else{
    const sx=i32x4.shr_u(mirror4(x),level),sz=i32x4.shr_u(mirror4(t),level)
    tile=sample4(texel4(page,sx,sz,9-level))
  }
  const grass=v128.and(tile,int4(255))
  let col:v128
  if(fieldMode==2){
    let tone=grass
    if(v128.any_true(road)){
      const sx=i32x4.shr_u(v128.and(x,int4(511)),level),sz=i32x4.shr_u(v128.and(t,int4(511)),level)
      tile=sample4(texel4(page,sx,sz,9-level))
      const trail=v128.and(i32x4.shr_u(tile,16),int4(255))
      const walk=v128.and(i32x4.shr_u(tile,8),int4(255))
      const curb=v128.bitselect(int4(149),int4(68),i32x4.ge_s(profile,int4(122)))
      const street=v128.bitselect(trail,int4(54),i32x4.ge_s(profile,int4(134)))
      const edge=v128.bitselect(curb,walk,i32x4.ge_s(profile,int4(119)))
      tone=v128.bitselect(v128.bitselect(street,edge,i32x4.ge_s(profile,int4(128))),grass,road)
    }
    col=dim4(mask,i32x4.shl(tone,1))
  }else{
    const trail=v128.and(i32x4.shr_u(tile,16),int4(255))
    const blend=i32x4.mul(i32x4.sub(trail,grass),profile)
    col=dim4(mask,i32x4.add(i32x4.shl(grass,1),i32x4.shr_s(blend,7)))
  }
  if(generated&&ready){
    const rock=i32x4.eq(i32x4.shr_u(mask,24),int4(255))
    if(v128.any_true(rock)){
      const h=f32x4.add(span4(rayY(i,y),upX),f32x4.mul(float4(eyeY),q))
      // Cross two projections so the grain stays visible when a curved
      // bank runs straight down the axis of either one.
      const a=dot4(u,h,v,145./512.,31./512.,50./512.,0.)
      const b=dot4(h,u,v,140./512.,-26./512.,16./512.,0.)
      const c=dot4(v,h,u,106./512.,24./512.,-42./512.,0.)
      const e=dot4(h,u,v,72./512.,21./512.,34./512.,0.)
      const side=512>>min(3,level)
      const east=surface4(q,a,b,7,mask,side,mipOffset(side),true)
      const north=surface4(q,c,e,7,mask,side,mipOffset(side),true)
      col=v128.bitselect(mix4(east,north,int4(128)),col,rock)
    }
  }
  const fog=bounded4(round4(f32x4.mul(f32x4.sub(d,float4(4)),float4(.97))),176)
  return mix4(col,int4(haze),fog)
}
@inline function surface4(q:v128,u:v128,v:v128,mode:i32,color:v128,fixed:i32,pageBase:i32,cliff:bool=false):v128{
  let side:v128,offset:v128
  if(fixed){
    side=int4(fixed)
    offset=int4(pageBase)
  }else{
    const p=f32x4.mul(q,float4(densityScale(mode)))
    const near=f32x4.ge(p,float4(144)),middle=f32x4.ge(p,float4(72)),far=f32x4.ge(p,float4(36))
    side=v128.bitselect(int4(512),v128.bitselect(int4(256),v128.bitselect(int4(128),int4(64),far),middle),near)
    offset=v128.bitselect(int4(0),v128.bitselect(int4(524288),v128.bitselect(int4(655360),int4(688128),far),middle),near)
  }
  const scale=f32x4.div(f32x4.convert_i32x4_s(side),q)
  const mask=i32x4.sub(side,int4(1))
  const x=v128.and(round4(f32x4.mul(u,scale)),mask),t=v128.and(round4(f32x4.mul(v,scale)),mask)
  const page=i32x4.add(offset,int4(SURFACE+((mode-6)<<20)))
  const addr=i32x4.add(page,i32x4.shl(i32x4.add(i32x4.mul(t,side),x),1))
  // The final 16-bit texel is still inside its 1 MiB layer when read as a word.
  const light=sample4(addr)
  let sub=v128.and(light,int4(255))
  let add=v128.and(i32x4.shr_u(light,8),int4(255))
  if(!cliff&&v128.any_true(f32x4.lt(q,float4(fullDetail)))){
    const k=bounded4(round4(f32x4.mul(f32x4.sub(q,float4(fadeEnd)),float4(25600))),256)
    sub=i32x4.shr_u(i32x4.mul(sub,k),8)
    add=i32x4.shr_u(i32x4.mul(add,k),8)
  }
  const mul=i32x4.sub(int4(256),sub)
  return rgb4(i32x4.add(mul4(color,mul,0xff00ff),i32x4.mul(int4(0xca00e6),add)),
              i32x4.add(mul4(color,mul,0xff00),i32x4.mul(int4(0xdc00),add)))
}
@inline function leaves4(q:v128,u:v128,v:v128,tex:i32,side:i32):v128{
  const mul=f32x4.div(float4(f32(side)),q)
  const x=bounded4(round4(f32x4.mul(u,mul)),side)
  const y=bounded4(round4(f32x4.sub(float4(f32(side)),f32x4.mul(v,mul))),side)
  return sample4(i32x4.add(int4(tex),i32x4.shl(i32x4.add(i32x4.mul(y,int4(side+1)),x),2)))
}
// Four packed triples occupy three 128-bit registers. Gather the same
// component from each triple for projection and vertex lighting.
@inline function tripleX(a:v128,b:v128,c:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,0,3,6,6),c,0,1,2,5)
}
@inline function tripleY(a:v128,b:v128,c:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,1,4,7,7),c,0,1,2,6)
}
@inline function tripleZ(a:v128,b:v128,c:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,2,5,5,5),c,0,1,4,7)
}
@inline function dot4(x:v128,y:v128,z:v128,a:f32,b:f32,c:f32,d:f32):v128{
  const xy=f32x4.add(f32x4.mul(float4(a),x),f32x4.mul(float4(b),y))
  return f32x4.add(f32x4.add(xy,f32x4.mul(float4(c),z)),float4(d))
}

// Interpolate display-space vertex lighting across cloth and skin instead
// of assigning a whole triangle the first corner's colour. The channel
// weights use 128 for white, leaving room for sunlit fabric above unity.
@inline function illuminate(tex:u32,r:f32,g:f32,b:f32):u32{
  const red=min<u32>(255,((tex&255)*u32(sampleFloor(r)))>>7)
  const green=min<u32>(255,((tex>>8&255)*u32(sampleFloor(g)))>>7)
  const blue=min<u32>(255,((tex>>16&255)*u32(sampleFloor(b)))>>7)
  return 0xff000000|red|(green<<8)|(blue<<16)
}

// Apply the same texture addressing and 128-based colour weights to
// four adjacent fragments, including any untextured kit between panels.
@inline function sampleFloor4(value:v128):v128{
  return i32x4.max_s(int4(0),round4(f32x4.floor(value)))
}
@inline function channel4(value:v128,c:v128):v128{
  return i32x4.min_u(int4(255),i32x4.shr_u(i32x4.mul(v128.and(c,int4(255)),sampleFloor4(value)),7))
}
@inline function illuminate4(color:v128,r:v128,g:v128,b:v128):v128{
  const red=channel4(r,color),green=channel4(g,i32x4.shr_u(color,8)),blue=channel4(b,i32x4.shr_u(color,16))
  return v128.or(v128.or(red,int4(0xff000000)),v128.or(i32x4.shl(green,8),i32x4.shl(blue,16)))
}
@inline function fieldAtlas4(z:v128,u:v128,v:v128,page:i32,size:i32):v128{
  const scale=f32x4.div(float4(f32(size)),z),last=int4(size-1)
  const s=i32x4.min_u(last,sampleFloor4(f32x4.mul(u,scale)))
  const t=i32x4.min_u(last,sampleFloor4(f32x4.mul(v,scale)))
  const address=i32x4.add(int4(page),i32x4.shl(i32x4.add(s,i32x4.mul(t,int4(size))),2))
  return sample4(address)
}

// Pack one pixel's interpolants and transpose four successive pixels.
// The paired shuffles for columns 0 and 1 share the same low halves.
@inline function vector3(x:f32,y:f32,z:f32):v128{
  const xy=f32x4.replace_lane(float4(x),1,y)
  return f32x4.replace_lane(xy,2,z)
}
@inline function column0(a:v128,b:v128,c:v128,d:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,0,4,1,5),i32x4.shuffle(c,d,0,4,1,5),0,1,4,5)
}
@inline function column1(a:v128,b:v128,c:v128,d:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,0,4,1,5),i32x4.shuffle(c,d,0,4,1,5),2,3,6,7)
}
@inline function column2(a:v128,b:v128,c:v128,d:v128):v128{
  return i32x4.shuffle(i32x4.shuffle(a,b,2,6,3,7),i32x4.shuffle(c,d,2,6,3,7),0,1,4,5)
}

@inline function dressed(layer:i32,ca:u32,cb:u32,cc:u32,
    ax:f32,ay:f32,az:f32,au:f32,av:f32,bx:f32,by:f32,bz:f32,bu:f32,bv:f32,
    cx:f32,cy:f32,cz:f32,cu:f32,cv:f32,area:f32,fog:u32,heat:u32=0):void{
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const y0=max(firstRow,min(iy,min(jy,ky))),y1=min(endRow,max(iy,max(jy,ky)))
  if(y0>=y1)return
  const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay
  const inv:f32=1./area
  const ux=dy2*inv,vx=-dy1*inv,uy=-dx2*inv,vy=dx1*inv
  const dzdx=(bz-az)*ux+(cz-az)*vx,dzdy=(bz-az)*uy+(cz-az)*vy
  const dudx=(bu-au)*ux+(cu-au)*vx,dudy=(bu-au)*uy+(cu-au)*vy
  const dvdx=(bv-av)*ux+(cv-av)*vx,dvdy=(bv-av)*uy+(cv-av)*vy
  const ar=f32(ca&255),ag=f32(ca>>8&255),ab=f32(ca>>16&255)
  const br=f32(cb&255)-ar,bg=f32(cb>>8&255)-ag,bb=f32(cb>>16&255)-ab
  const cr=f32(cc&255)-ar,cg=f32(cc>>8&255)-ag,bl=f32(cc>>16&255)-ab
  const rx=br*ux+cr*vx,gx=bg*ux+cg*vx,bxStep=bb*ux+bl*vx
  const ry=br*uy+cr*vy,gy=bg*uy+cg*vy,byStep=bb*uy+bl*vy
  const sx1=dx1/dy1,sx2=dx2/dy2,sx3=(cx-bx)/(cy-by)
  const textured=layer>=0&&layer<7&&fieldReady
  let page:i32=0,size:i32=1
  let swatch:u32=0xffffffff
  if(textured){
    // Estimate the UV footprint from the local gradients at vertex A.
    const d:f32=1./az
    const footprint=max(max(Mathf.abs(dudx-au*d*dzdx),Mathf.abs(dudy-au*d*dzdy)),
      max(Mathf.abs(dvdx-av*d*dzdx),Mathf.abs(dvdy-av*d*dzdy)))*d*512.
    const shift=footprint<1.8?0:footprint<3.6?1:footprint<7.2?2:footprint<14.4?3:footprint<28.8?4:5
    size=512>>shift
    page=levelAddress(FIELD+(layer<<20),FIELD_MIP+layer*PAGE_MIP,512,shift)
  }else if(layer>=0){
    swatch=layer==0?0xff49695c:layer==1?0xff585e50:layer==2?0xff4e6881:
      layer==3?0xff5c7aa9:layer==4?0xff3b524f:layer==6?0xff556f76:0xffe8e8e8
  }
  for(let y=y0;y<y1;y++){
    const ys=f32(y)+.5,dy=ys-ay
    let a:f32,b:f32
    if((iy<=y)!=(jy<=y)){
      a=ax+dy*sx1;b=(iy<=y)!=(ky<=y)?ax+dy*sx2:bx+(ys-by)*sx3
    }else{a=ax+dy*sx2;b=bx+(ys-by)*sx3}
    const ix=rounded(a),jx=rounded(b)
    const left=max(0,min(ix,jx)),end=min(width,max(ix,jx))
    if(left>=end)continue
    const dx=f32(left)+.5-ax,stop=(y*width+end)<<2
    let z=az+dy*dzdy+dx*dzdx,u=au+dy*dudy+dx*dudx,v=av+dy*dvdy+dx*dvdx
    let r=ar+dx*rx+dy*ry,g=ag+dx*gx+dy*gy,blue=ab+dx*bxStep+dy*byStep

    let i=(y*width+left)<<2
    if(ASC_FEATURE_SIMD&&i+16<=stop){
      // Step depth, UVs and RGB one pixel at a time in two registers.
      // This keeps all six sums bit-identical to the scalar path, even
      // after a fully occluded group and across the final partial span.
      let coord=vector3(z,u,v),light=vector3(r,g,blue)
      const step=vector3(dzdx,dudx,dvdx),gain=vector3(rx,gx,bxStep)
      for(;i+16<=stop;i+=16){
        const a0=coord,a1=f32x4.add(a0,step),a2=f32x4.add(a1,step),a3=f32x4.add(a2,step)
        const b0=light,b1=f32x4.add(b0,gain),b2=f32x4.add(b1,gain),b3=f32x4.add(b2,gain)
        coord=f32x4.add(a3,step);light=f32x4.add(b3,gain)
        const zz=column0(a0,a1,a2,a3),previous=v128.load(DEPTH+i),pass=f32x4.gt(zz,previous)
        if(!v128.any_true(pass))continue
        const uu=column1(a0,a1,a2,a3),vv=column2(a0,a1,a2,a3)
        const tex=textured?fieldAtlas4(zz,uu,vv,page,size):int4(swatch)
        let color=illuminate4(tex,column0(b0,b1,b2,b3),column1(b0,b1,b2,b3),column2(b0,b1,b2,b3))
        if(fog)color=mix4(color,int4(haze),int4(fog))
        v128.store(DEPTH+i,v128.bitselect(zz,previous,pass))
        v128.store(RGB+i,v128.bitselect(v128.xor(color,int4(heat)),v128.load(RGB+i),pass))
      }
      z=f32x4.extract_lane(coord,0);u=f32x4.extract_lane(coord,1);v=f32x4.extract_lane(coord,2)
      r=f32x4.extract_lane(light,0);g=f32x4.extract_lane(light,1);blue=f32x4.extract_lane(light,2)
    }
    for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx,r+=rx,g+=gx,blue+=bxStep){
      if(z<=load<f32>(DEPTH+i))continue
      if(textured){
        const scale=f32(size)/z
        const s=min(size-1,sampleFloor(u*scale)),t=min(size-1,sampleFloor(v*scale))
        swatch=load<u32>(page+((s+t*size)<<2))
      }
      const color=illuminate(swatch,r,g,blue)
      store<f32>(DEPTH+i,z)
      store<u32>(RGB+i,(fog?mix(color,haze,fog):color)^heat)
    }
  }
}

// AssemblyScript emits a separate loop for each of these type arguments.
// The tags are compile-time constants, with no allocations. Dispatch once
// per triangle so the inner loops keep only one shader's inputs live.
class Ground{}
class Cutout{}
class Photo{}
class Painted{}
class Tiled{}
class Water{}
// The full-resolution alpha channel contains a periodic field of small
// disturbances. Cross stretched samples so the wave trains do not repeat.
@inline function ripple(x:f32,t:f32):f32{
  const i=((rounded(t)&511)<<9)+(rounded(x)&511)
  return (f32(load<u8>(GRASS+4*i+3))-128.)*(1./60.)
}
// Mirror the panorama already loaded for the sky. A cubic approximation
// to atan on [0,1] keeps the azimuth error below a single small ripple.
@inline function waterSky(east:f32,north:f32,c:f32,a:f32,r:f32):u32{
  const x=Mathf.abs(east),z=Mathf.abs(north)
  const k=min<f32>(x,z)/max<f32>(.001,max<f32>(x,z))
  let angle:f32=k*(.97239-.191947*k*k)
  if(x>z)angle=1.570796-angle
  if(north<0)angle=3.141593-angle
  const s:f32=.24+(east<0?-angle:angle)*.15915494+.006*a+.009*r
  const u:i32=rounded((1.-Mathf.abs(2.*(s-Mathf.floor(s))-1.))*2047.)
  const v:i32=min(2047,max(0,rounded(1813.-2190.*c+85.*a+111.*r)))
  return load<u32>(SKY+((v*2048+u)<<2))
}
@inline function poolColor(x:f32,t:f32,bed:f32,d:f32,up:f32):u32{
  const a=ripple(5.*x+3.1*t,8.7*t-2.*x),b=ripple(14.*x+6.*t,64.*t-22.*x+4.*a)
  const r=(b+.6*ripple(37.*x-19.*t,115.*t+44.*x+3.*b))
    *min<f32>(1.,24./d)*min<f32>(1.,max<f32>(0.,bed*12.))
  const dx=x-eyeX,dz=t-eyeZ,dy=Mathf.abs(d*up)
  const c=dy/Mathf.sqrt(dx*dx+dy*dy+dz*dz+.0001),f:f32=1.-c,spec=f*f*f*f
  const deep=min<f32>(1.,max<f32>(0.,bed/(.27+.36*c)+.042*a))
  const body=mix(0xff436477,0xff574e1e,u32(256.*deep))
  const sky=waterSky(dx,-dz,c,a,r)
  const amount=min<f32>(225.,max<f32>(0.,37.+140.*spec+r*(28.+32.*spec)))
  const lit=mix(body,sky,u32(amount*min<f32>(1.,bed*14.)))
  return mix(lit,haze,min<u32>(168,u32(max<f32>(0.,(d-3.)*.96))))
}
@inline function ripple4(x:v128,t:v128):v128{
  const texel=texel4(GRASS,v128.and(round4(x),int4(511)),v128.and(round4(t),int4(511)),9)
  const alpha=i32x4.sub(i32x4.shr_u(sample4(texel),24),int4(128))
  return f32x4.mul(f32x4.convert_i32x4_s(alpha),float4(1./60.))
}
@inline function waterSky4(east:v128,north:v128,c:v128,a:v128,r:v128):v128{
  const x=f32x4.abs(east),z=f32x4.abs(north)
  const k=f32x4.div(f32x4.pmin(x,z),f32x4.pmax(float4(.001),f32x4.pmax(x,z)))
  let angle=f32x4.mul(k,f32x4.sub(float4(.97239),f32x4.mul(float4(.191947),f32x4.mul(k,k))))
  angle=v128.bitselect(f32x4.sub(float4(1.570796),angle),angle,f32x4.gt(x,z))
  angle=v128.bitselect(f32x4.sub(float4(3.141593),angle),angle,f32x4.lt(north,float4(0)))
  angle=v128.bitselect(f32x4.neg(angle),angle,f32x4.lt(east,float4(0)))
  const s=dot4(angle,a,r,.15915494,.006,.009,.24)
  const mirror=f32x4.abs(f32x4.sub(f32x4.mul(float4(2),f32x4.sub(s,f32x4.floor(s))),float4(1)))
  const u=round4(f32x4.mul(float4(2047),f32x4.sub(float4(1),mirror)))
  const v=bounded4(round4(dot4(c,a,r,-2190.,85.,111.,1813.)),2047)
  return sample4(texel4(SKY,u,v,11))
}
// Water can fill the screen at a ford. Only shade depth-tested groups,
// reusing the same four-pixel span and colour operations as the ground.
@inline function pool4(q:v128,u:v128,v:v128,i:i32,j:i32):v128{
  const d=f32x4.div(float4(1),q),t=f32x4.mul(v,d),bed=f32x4.mul(u,d)
  const east=eastOrigin+f32(j)*eastY+f32((i>>2)-j*width)*eastX
  const dx=f32x4.mul(d,span4(east,eastX)),x=f32x4.add(float4(eyeX),dx)
  const dy=f32x4.abs(f32x4.mul(d,span4(rayY(i,j),upX))),north=f32x4.sub(float4(eyeZ),t)
  const norm=f32x4.sqrt(f32x4.add(float4(.0001),dotPairs(dx,dy,north,dx,dy,north)))
  const c=f32x4.div(dy,norm),f=f32x4.sub(float4(1),c),f2=f32x4.mul(f,f),spec=f32x4.mul(f2,f2)
  const a=ripple4(dot4(x,t,t,5.,3.1,0.,0.),dot4(t,x,x,8.7,-2.,0.,0.))
  const b=ripple4(dot4(x,t,t,14.,6.,0.,0.),dot4(t,x,a,64.,-22.,4.,0.))
  const b2=ripple4(dot4(x,t,t,37.,-19.,0.,0.),dot4(t,x,b,115.,44.,3.,0.))
  const fade=f32x4.mul(sat4(f32x4.mul(q,float4(24))),sat4(f32x4.mul(bed,float4(12))))
  const r=f32x4.mul(fade,f32x4.add(b,f32x4.mul(float4(.6),b2)))
  const depth=f32x4.div(bed,f32x4.add(float4(.27),f32x4.mul(float4(.36),c)))
  const deep=sat4(f32x4.add(depth,f32x4.mul(float4(.042),a)))
  const body=mix4(int4(0xff436477),int4(0xff574e1e),round4(f32x4.mul(float4(256),deep)))
  const sky=waterSky4(dx,north,c,a,r)
  const amount=dot4(spec,r,f32x4.mul(spec,r),140.,28.,32.,37.)
  const strength=f32x4.pmin(float4(225),f32x4.pmax(float4(0),amount))
  const lit=mix4(body,sky,round4(f32x4.mul(strength,sat4(f32x4.mul(float4(14),bed)))))
  const water=mix4(lit,int4(haze),bounded4(round4(f32x4.mul(float4(.96),f32x4.sub(d,float4(3)))),168))
  if(!v128.any_true(f32x4.lt(bed,float4(.2))))return water
  const f5=sat4(f32x4.mul(bed,float4(5)))
  const wet=f32x4.mul(f32x4.mul(f5,f5),f32x4.sub(float4(3),f32x4.add(f5,f5)))
  const opacity=v128.bitselect(round4(f32x4.mul(float4(256),wet)),int4(256),f32x4.gt(v128.load(DEPTH+i),float4(0)))
  return mix4(v128.load(RGB+i),water,opacity)
}
class Boulder{}
class Overlay{}
// Curved rocks share the standard material sampler. Only their close faces
// interpolate baked lighting. Offsets are signed RGB steps about the mean.
@inline function offsetColor(c:u32,d:i32):u32{
  const r=min(255,max(0,i32(c&255)+d))
  const g=min(255,max(0,i32(c>>8&255)+d))
  const b=min(255,max(0,i32(c>>16&255)+d))
  return 0xff000000|(b<<16)|(g<<8)|r
}
// Lens UV is in [0,1]. Keep the sight line clear and pick up a soft
// reflection toward the upper edge, without a second image or scene pass.
@inline function coatedGlass(base:u32,u:f32,v:f32):u32{
  const x=u*2.-1.,y=v*2.-1.
  const rim=max<f32>(0.,x*x+y*y-.38)
  const band=max<f32>(0.,1.-Mathf.abs(y-.26*x-.48)*2.7)
  const sky=mix(0xff281b0c,0xffa89556,u32(v*255.))
  // The coated sight transmits the scene's thermal signal as well as RGB.
  return (mix(base,sky,11+u32(min<f32>(68.,rim*62.+band*27.)))&0xffffff)|(base&0xff000000)
}
export function triangle(mode:i32,color:u32, ax:f32,ay:f32,az:f32,au:f32,av:f32, bx:f32,by:f32,bz:f32,bu:f32,bv:f32, cx:f32,cy:f32,cz:f32,cu:f32,cv:f32):void{
  if(mode==1)return raster<Ground>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  if(mode==2||mode==3||mode==15)return raster<Cutout>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  if(mode>=24&&mode<=32)return raster<Tiled>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  if(mode==33)return raster<Water>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  if(mode==13||mode==14)return raster<Painted>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  if(mode>=6)return raster<Photo>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
  raster<Overlay>(mode,color,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv)
}
function raster<T>(mode:i32,color:u32, ax:f32,ay:f32,az:f32,au:f32,av:f32, bx:f32,by:f32,bz:f32,bu:f32,bv:f32, cx:f32,cy:f32,cz:f32,cu:f32,cv:f32,stops:u32=0):void{
  const ground=idof<T>()==idof<Ground>()
  const card=idof<T>()==idof<Cutout>()
  const tiled=idof<T>()==idof<Tiled>()
  const water=idof<T>()==idof<Water>()
  const painted=tiled||idof<T>()==idof<Painted>()
  const curved=idof<T>()==idof<Boulder>()
  const photo=idof<T>()==idof<Photo>()||curved
  const overlay=idof<T>()==idof<Overlay>()
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const y0=max(0,min(iy,min(jy,ky))),y1=min(height,max(iy,max(jy,ky)))
  if(y0>=y1)return
  const dx1:f32=bx-ax,dx2:f32=cx-ax,dy1:f32=by-ay,dy2:f32=cy-ay,area:f32=dx1*dy2-dy1*dx2
  if(Mathf.abs(area)<.1)return
  if(mode>=16&&!painted&&!water){
    // Only near-plane clipped triangles enter here from the JS wrapper.
    const tint=(color&0xfefefe)>>1
    dressed(mode-17,tint,tint,tint,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv,area,0,(~color)&0xff000000)
    return
  }
  const inv:f32=1./area
  const dzdx:f32=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy:f32=((cz-az)*dx1-(bz-az)*dx2)*inv
  const dudx:f32=((bu-au)*dy2-(cu-au)*dy1)*inv,dudy:f32=((cu-au)*dx1-(bu-au)*dx2)*inv
  const dvdx:f32=((bv-av)*dy2-(cv-av)*dy1)*inv,dvdy:f32=((cv-av)*dx1-(bv-av)*dx2)*inv
  if(photo&&!curved&&mode<13&&y1-y0>6&&
      columns(color,ax,ay,az,bx,by,cx,cy,y0,y1,dzdx,dzdy,mode,au,av,dudx,dudy,dvdx,dvdy))return
  let light:f32=0,lx:f32=0,ly:f32=0
  if(curved){
    const a=f32(stops&255),b=f32(stops>>8&255),c=f32(stops>>16&255)
    const mean=(a+b+c)/3.
    // Fade into the distant flat shade along with the texture.
    const strength=min<f32>(.86,max<f32>(0.,(az+bz+cz-.1)*9.))
    light=(a-mean)*strength*az
    const l1=(b-mean)*strength*bz-light,l2=(c-mean)*strength*cz-light
    lx=(l1*dy2-l2*dy1)*inv;ly=(l2*dx1-l1*dx2)*inv
  }
  const sx1:f32=dx1/dy1,sx2:f32=dx2/dy2,sx3:f32=(cx-bx)/(cy-by)
  // Select once per face in projected pixels per metre. The first vertex
  // is shared by both halves of a card, even when looking along the plane.
  let page=0,level=0,tex=0,texSide=0,fog:u32=0
  // Inverse depth is affine. If both extrema lie in the same mip, the
  // whole face can share it. Pad the range for floating point drift and
  // retain per-pixel selection on faces crossing a transition.
  let fixed=0,pageBase=0
  if(photo){
    const d=densityScale(mode)
    const lo=mipSize(min<f32>(az,min<f32>(bz,cz))*d-.1)
    const hi=mipSize(max<f32>(az,max<f32>(bz,cz))*d+.1)
    if(lo==hi){fixed=lo;pageBase=mipOffset(lo)}
  }
  let paintWidth:i32=0
  const glowing=painted&&mode==14&&color>>>24==253
  if(tiled){
    if(!village)return
    const u=au/az,v=av/az,layer=mode-24,bytes=villageSide*villageSide*4
    const ratio=Mathf.abs(((bu/bz-u)*(cv/cz-v)-(bv/bz-v)*(cu/cz-u))/area)*f32(bytes/4)
    level=ratio<3?0:ratio<12?1:ratio<48?2:ratio<192?3:ratio<768?4:5
    page=levelAddress(village+layer*bytes,village+9*bytes+layer*(bytes>>10)*341,villageSide,level)
    texSide=villageSide>>level
    fog=min<u32>(158,u32(2.61/(az+bz+cz+.001)))
  }else if(painted){
    // Estimate the texel footprint from the projected area. All of a
    // planar quad uses one of six filtered levels. Clamp the footprint
    // to the 4 x 4 atlas cell so even a tiny clock never samples a tyre.
    if(!paint)return
    const u=au/az,v=av/az
    const ratio=Mathf.abs(((bu/bz-u)*(cv/cz-v)-(bv/bz-v)*(cu/cz-u))/area)*1048576.
    level=ratio<3?0:ratio<12?1:ratio<48?2:ratio<192?3:ratio<768?4:5
    page=levelAddress(paint,paint+4194304,1024,level)
    texSide=1024>>level
    const labels=v>=.75||u>=.5&&v>=.5
    paintWidth=texSide>>(labels?3:2)
    const cells:f32=labels?8.:4.
    tex=sampleFloor(u*cells)*paintWidth
    pageBase=sampleFloor(v*cells)*paintWidth
    fog=min<u32>(158,u32(2.61/(az+bz+cz+.001)))
  }else if(ground){
    // Siesta stretches the same 512px tile over 3.6 times the distance.
    // Select the mip from its world size as well as the projected depth.
    const density=focal*(az+bz+cz)/3.*(paint?grainScale:1.)
    level=density>180?0:density>90?1:density>45?2:density>22.5?3:density>11?4:5
    page=levelAddress(GRASS,TURF_MIPS,512,level)
  }else if(card){
    const scale=focal*az*(mode==2?2.5:mode==15?.8:1.14)
    level=scale>100?0:scale>50?1:scale>25?2:scale>12.5?3:scale>6.25?4:5
    const size=mode==2?1024:mode==15?512:256
    const source=mode==2?PINE:mode==15?SCRUB:TUFT
    const tail=mode==2?FIR_MIPS:mode==15?SCRUB_MIPS:TUFT_MIPS
    tex=levelAddress(source,tail,size,level)
    texSide=(size>>level)-1
    fog=mode==3?color:min<u32>(158,u32(3.65/(az+bz+cz+.001)))
  }
  const air=mode==3?0xff2b2619:haze
  for(let y=max(firstRow,y0),last=min(endRow,y1);y<last;y++){
    const yCtr:f32=f32(y)+.5,offset:f32=yCtr-ay
    let q1:f32,q2:f32
    // Match the tie handling of opaque() for shared edges.
    if((iy<=y)!=(jy<=y)){
      q1=ax+offset*sx1
      q2=(iy<=y)!=(ky<=y)?ax+offset*sx2:bx+(yCtr-by)*sx3
    }else{q1=ax+offset*sx2;q2=bx+(yCtr-by)*sx3}
    const ix=rounded(q1),jx=rounded(q2)
    const left=max(0,min(ix,jx)),end=min(width,max(ix,jx))
    if(left>=end)continue
    const dx:f32=f32(left)+.5-ax
    let z:f32=az+offset*dzdy+dx*dzdx,u:f32=au+offset*dudy+dx*dudx,v:f32=av+offset*dvdy+dx*dvdx
    const stop:i32=(y*width+end)<<2
    let i:i32=(y*width+left)<<2
    // Keep the tiny glass and shadow overlays scalar. Never read the
    // next scanline to fill a vector, including at odd adaptive widths.
    if(ASC_FEATURE_SIMD&&!overlay&&(!painted||tiled)&&i+16<=stop){
      let zz=span4(z,dzdx),uu=span4(u,dudx),vv=span4(v,dvdx)
      const stepZ=float4(4*dzdx),stepU=float4(4*dudx),stepV=float4(4*dvdx)
      for(;i+16<=stop;i+=16,zz=f32x4.add(zz,stepZ),uu=f32x4.add(uu,stepU),vv=f32x4.add(vv,stepV)){
        const prev=v128.load(DEPTH+i)
        let pass=f32x4.gt(zz,prev)
        // Skip the entire shader for a hidden group. Mask partial groups
        // again after alpha testing so transparent leaves never write depth.
        if(!v128.any_true(pass))continue
        let out:v128
        if(ground)out=field4(zz,uu,vv,page,level,i,y)
        else if(water)out=pool4(zz,uu,vv,i,y)
        else if(tiled){
          // The village covers most of the frame. Reuse the depth mask
          // and light four neighbouring texels together, including at
          // wrapped UVs below zero. The scalar tail handles odd widths.
          const scale=f32x4.div(float4(f32(texSide)),zz),mask=int4(texSide-1)
          const x=v128.and(mask,round4(f32x4.floor(f32x4.mul(uu,scale))))
          const t=v128.and(mask,round4(f32x4.floor(f32x4.mul(vv,scale))))
          const samples=sample4(texel4(page,x,t,ctz(texSide)))
          out=illuminate4(samples,float4(f32(color&255)*.56),float4(f32(color>>8&255)*.56),float4(f32(color>>16&255)*.56))
          out=mix4(out,int4(haze),int4(fog))
        }else if(card){
          out=leaves4(zz,uu,vv,tex,texSide)
          pass=v128.and(pass,i32x4.ne(out,int4(0)))
          if(!v128.any_true(pass))continue
          if(fog)out=mix4(out,int4(air),int4(fog))
        }else{
          out=surface4(zz,uu,vv,mode,int4(color),fixed,pageBase)
          if(curved){
            const l=light+offset*ly+(f32(i>>2)-f32(y*width)+.5-ax)*lx
            const d=round4(f32x4.div(span4(l,lx),zz))
            const add=i32x4.mul(i32x4.max_s(int4(0),d),int4(0x010101))
            const sub=i32x4.mul(i32x4.max_s(int4(0),i32x4.neg(d)),int4(0x010101))
            out=i8x16.sub_sat_u(i8x16.add_sat_u(out,add),sub)
          }
        }
        v128.store(DEPTH+i,v128.bitselect(zz,prev,pass))
        v128.store(RGB+i,v128.bitselect(out,v128.load(RGB+i),pass))
      }
      z=f32x4.extract_lane(zz,0);u=f32x4.extract_lane(uu,0);v=f32x4.extract_lane(vv,0)
    }
    if(overlay&&mode==0){
      for(;i<stop;i+=4,z+=dzdx)if(z>load<f32>(DEPTH+i)){store<f32>(DEPTH+i,z);store<u32>(RGB+i,color)}
    }else if(water){
      // Grain carries water depth and world Z. Recover X and the
      // incidence angle using the same world ray as cliff mapping.
      let east=eastOrigin+f32(y)*eastY+f32((i>>2)-y*width)*eastX,up=rayY(i,y)
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx,east+=eastX,up+=upX){
        if(z<=load<f32>(DEPTH+i))continue
        const d:f32=1./z,x=eyeX+d*east,t=v*d,bed=u*d
        const waterColor=poolColor(x,t,bed,d,up)
        const wet=min<f32>(1.,max<f32>(0.,bed*5.))
        const out=wet<1.&&load<f32>(DEPTH+i)>0.?mix(load<u32>(RGB+i),waterColor,u32(256.*wet*wet*(3.-2.*wet))):waterColor
        store<u32>(RGB+i,out);store<f32>(DEPTH+i,z)
      }
    }else if(painted){
      const lastU=tex+paintWidth-1,lastV=pageBase+paintWidth-1
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const scale=f32(texSide)/z
        const x=tiled?i32(Mathf.floor(u*scale))&(texSide-1):max(tex,min(lastU,sampleFloor(u*scale)))
        const t=tiled?i32(Mathf.floor(v*scale))&(texSide-1):max(pageBase,min(lastV,sampleFloor(v*scale)))
        const sample=load<u32>(page+((x+t*texSide)<<2))
        const value=illuminate(sample,f32(color&255)*.56,f32(color>>8&255)*.56,f32(color>>16&255)*.56)
        store<u32>(RGB+i,glowing?value^0x02000000:mix(value,haze,fog))
        store<f32>(DEPTH+i,z)
      }
    }else if(card){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const mult:f32=f32(texSide)/z
        const sx:i32=max(0,min(texSide,rounded(u*mult))),sy:i32=max(0,min(texSide,rounded(f32(texSide)-v*mult)))
        const src:u32=load<u32>(tex+((sy*(texSide+1)+sx)<<2))
        if(!src)continue
        store<f32>(DEPTH+i,z);store<u32>(RGB+i,fog?mix(src,air,fog):src)
      }
    }else if(ground){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const d:f32=1./z,scale:f32=grainRate*d
        let x=rounded(u*scale),t=rounded(v*scale)
        const mx=max(0,min(512+(x>>5),1023)),mz=max(0,min(512+(t>>5),1023))
        let k=load<u32>(COVER+(((mz<<10)+mx)<<2))
        if(wideField||arid||paint)k=coverSample(k,x,t)
        if(wideField||fieldMode==1){
          const close:f32=(fieldMode==2?80.:167.18368)*d
          x=rounded(u*close);t=rounded(v*close)
        }
        let tile:u32
        if(fieldMode&&!(fieldMode==2&&k>>24>=80&&k>>24<254)){
          const shift=fieldMode==2?6:7
          const wx=x+bend(x-t),wt=t+bend(t+x)
          const a=rotateTile(wx,wt,119,53,shift,page,level)&0xff00ff
          tile=a
          if(paint){
            const b=rotateTile(wx,wt,37,-89,shift,page,level)&0xff00ff
            tile=((5*a+3*b+0x40004)>>3)&0xff00ff
          }
        }else{
          const sx=((fieldMode==2?x:x^(-((x>>9)&1)))&511)>>level
          const sz=((fieldMode==2?t:t^(-((t>>9)&1)))&511)>>level
          tile=load<u32>(page+(((sz<<(9-level))+sx)<<2))
        }
        const grass=i32(tile&255),trail=i32(tile>>16&255)
        let c=dim(k,fieldMode==2?pavingTone(k>>24,tile)*2:grass*2+(((trail-grass)*i32(k>>24))>>7))
        if(generated&&ready&&k>>24==255){
          const h=rayY(i,y)+eyeY*z
          const side=512>>min(3,level)
          const east=surface(7,k,z,(145.*u+31.*h+50.*v)/512.,(140.*h-26.*u+16.*v)/512.,side,true)
          const north=surface(7,k,z,(106.*v+24.*h-42.*u)/512.,(72.*h+21.*u+34.*v)/512.,side,true)
          c=mix(east,north,128)
        }
        store<u32>(RGB+i,mix(c,haze,min<u32>(176,rounded(max<f32>(0,(d-4.)*.97)))))
        store<f32>(DEPTH+i,z)
      }
    }else if(photo){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        let lit=surface(mode,color,z,u,v,fixed)
        if(curved)lit=offsetColor(lit,rounded((light+offset*ly+(f32(i>>2)-f32(y*width)+.5-ax)*lx)/z))
        store<f32>(DEPTH+i,z);store<u32>(RGB+i,lit)
      }
    }else if(overlay&&mode==5){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const inv:f32=1./z
        store<u32>(RGB+i,coatedGlass(load<u32>(RGB+i),u*inv,v*inv))
      }
    }else if(overlay&&mode==-1){
      // Sample two adjacent pairs at the same 8-bit fractional offset.
      // Alpha only affects colour. Keep opaque depth for later overlays.
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const factor:f32=16384./z
        const x=rounded(u*factor)-128,y=rounded(v*factor*2.)-128
        if(u32(x)>=63*256||u32(y)>=127*256)continue
        const p=SCRATCH+((y>>8)<<6)+(x>>8)
        const a=i32(load<u16>(p)),b=i32(load<u16>(p+64))
        if(!(a|b))continue
        const tx=x&255,ty=y&255
        const l=(a&255)*(256-tx)+(a>>8)*tx
        const h=(b&255)*(256-tx)+(b>>8)*tx
        store<u32>(RGB+i,dim(load<u32>(RGB+i),256-((l*(256-ty)+h*ty+32768)>>16)))
      }
    }else if(overlay&&mode==4){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const xx:f32=u/z-.5,yy:f32=v/z-.5,t:f32=xx*xx+yy*yy
        if(t<.25)store<u32>(RGB+i,dim(load<u32>(RGB+i),u32(117.+t*550.)))
      }
    }
  }
}

// Intact and near-clipped tufts share a corner. Match the cool shadow or
// warm verge beneath it using the ground colour already in memory.
export function tuftShade(wx:f32,wz:f32):u32{
  const x=min(1023,max(0,512+rounded(wx*(grainRate/32.))))
  const y=min(1023,max(0,512+rounded(wz*(grainRate/32.))))
  const green=i32(load<u8>(COVER+((y*1024+x)<<2)+1))
  return max(0,220-2*green)
}

// One cached draw buffer per mesh, a shared projection buffer at its tail.
// The CPU side owns the memory and sends only changed animation buffers.
@inline function matrix(col:i32):f32{return load<f32>(4096+(col<<2))}
@inline function surfaceColor(kind:i32,src:i32,normal:i32,gain:f32=255):u32{
  const a=load<f32>(normal),b=load<f32>(normal+4),c=load<f32>(normal+8)
  const x=matrix(16)*a+matrix(20)*b+matrix(24)*c
  const y=matrix(17)*a+matrix(21)*b+matrix(25)*c
  const z=matrix(18)*a+matrix(22)*b+matrix(26)*c
  const l:f32=max<f32>(0,matrix(19)*x+matrix(23)*y+matrix(27)*z)
  const sky:f32=(kind==2?.68:.74)+y*.19,spot:f32=.91*l*matrix(31)+.075
  const glint:f32=kind==2?(5+max<f32>(0,y)*(9+18*matrix(31)))*(gain/255):0
  const r:u32=min<u32>(255,u32(load<f32>(src)*(sky*.79+spot)*gain+glint))
  const g:u32=min<u32>(255,u32(load<f32>(src+4)*(sky*.927+spot*.75)*gain+glint))
  const bl:u32=min<u32>(255,u32(load<f32>(src+8)*(sky*1.13+spot*.5)*gain+glint))
  return 0xff000000|(bl<<16)|(g<<8)|r
}

// On High the close weapon gets a view-dependent highlight and a two-tone
// environment reflection. Evaluate the roughness and metal channels once
// per vertex. Textiles keep the lower-frequency lighting of the field rig.
@inline function sat4(x:v128):v128{
  return f32x4.pmin(float4(1),f32x4.pmax(float4(0),x))
}
@inline function dotPairs(x:v128,y:v128,z:v128,a:v128,b:v128,c:v128):v128{
  return f32x4.add(f32x4.add(f32x4.mul(x,a),f32x4.mul(y,b)),f32x4.mul(z,c))
}
@inline function handChannel4(rgb:v128,wrap:v128,beam:v128,spec:v128,sky:v128,w:f32,b:f32,s:f32):v128{
  const lit=f32x4.add(f32x4.mul(wrap,float4(w)),f32x4.mul(beam,float4(b)))
  const surface=f32x4.mul(f32x4.mul(rgb,lit),float4(128))
  const value=f32x4.add(f32x4.add(surface,spec),f32x4.mul(sky,float4(s)))
  return i32x4.min_u(i32x4.trunc_sat_f32x4_u(value),int4(255))
}
@inline function handLights4(p:i32,rgb:i32,normal:i32,surface:i32):v128{
  const na=v128.load(normal),nb=v128.load(normal,16),nc=v128.load(normal,32)
  const a=tripleX(na,nb,nc),b=tripleY(na,nb,nc),c=tripleZ(na,nb,nc)
  const x=dot4(a,b,c,matrix(16),matrix(20),matrix(24),0)
  const y=dot4(a,b,c,matrix(17),matrix(21),matrix(25),0)
  const z=dot4(a,b,c,matrix(18),matrix(22),matrix(26),0)
  const pa=v128.load(p),pb=v128.load(p,16),pc=v128.load(p,32)
  const u=tripleX(pa,pb,pc),v=tripleY(pa,pb,pc),w=tripleZ(pa,pb,pc)
  const px=dot4(u,v,w,matrix(16),matrix(20),matrix(24),matrix(28))
  const py=dot4(u,v,w,matrix(17),matrix(21),matrix(25),matrix(29))
  const pz=dot4(u,v,w,matrix(18),matrix(22),matrix(26),matrix(30))
  const norm=f32x4.sqrt(f32x4.add(dotPairs(px,py,pz,px,py,pz),float4(.000001)))
  const k=f32x4.div(float4(-1),norm)
  const facing=sat4(f32x4.mul(k,dotPairs(px,py,pz,x,y,z)))
  const edge=f32x4.sub(float4(1),facing)
  const fresnel=f32x4.mul(f32x4.mul(edge,edge),edge)
  const reflect=f32x4.sub(f32x4.mul(f32x4.add(y,y),facing),f32x4.mul(py,k))
  const sky=sat4(f32x4.add(f32x4.mul(reflect,float4(1.5)),float4(.39)))
  const l=v128.load(surface),r=v128.load(surface,16)
  const metal=i32x4.shuffle(l,r,1,3,5,7),rough=i32x4.shuffle(l,r,0,2,4,6)
  const sun=f32x4.pmax(float4(0),dot4(x,y,z,matrix(19),matrix(23),matrix(27),0))
  const wrap=f32x4.add(f32x4.add(float4(.64),f32x4.mul(float4(.23),y)),f32x4.mul(float4(.1),sky))
  const beam=f32x4.mul(f32x4.add(f32x4.mul(float4(.8),sun),float4(.048)),float4(matrix(31)))
  const smooth=f32x4.mul(f32x4.add(float4(.19),f32x4.mul(float4(.81),metal)),f32x4.sub(float4(1.13),rough))
  const spec=f32x4.mul(smooth,float4(.57+.43*matrix(31)))
  const key=f32x4.mul(k,dot4(px,py,pz,matrix(19),matrix(23),matrix(27),0))
  const hot=f32x4.pmax(float4(0),f32x4.sub(f32x4.mul(f32x4.add(facing,facing),sun),key))
  const h2=f32x4.mul(hot,hot),h4=f32x4.mul(h2,h2),h8=f32x4.mul(h4,h4)
  const pin=f32x4.mul(f32x4.mul(h8,h8),float4(61))
  const shine=f32x4.mul(spec,f32x4.add(f32x4.add(pin,f32x4.mul(fresnel,float4(18))),float4(4)))
  const blue=f32x4.mul(f32x4.mul(spec,sky),f32x4.add(float4(17),f32x4.mul(fresnel,float4(27))))
  const d=v128.load(rgb),e=v128.load(rgb,16),f=v128.load(rgb,32)
  const red=handChannel4(tripleX(d,e,f),wrap,beam,shine,blue,.84,1,.74)
  const green=handChannel4(tripleY(d,e,f),wrap,beam,shine,blue,.95,.8,.91)
  const azure=handChannel4(tripleZ(d,e,f),wrap,beam,shine,blue,1.1,.56,1.14)
  return v128.or(v128.or(int4(0xff000000),red),v128.or(i32x4.shl(green,8),i32x4.shl(azure,16)))
}
function handLights(start:i32,base:i32,n:i32,surface:i32,lights:i32,grain:i32):void{
  for(let i=0;i<n;i++){
    const rgb=base+i*12,normal=rgb+n*12
    if(grain&&load<f32>(grain+i*12+8)>=0){
      store<u32>(lights+4*i,surfaceColor(2,rgb,normal,128))
      continue
    }
    // Do not cross the edge of a textile group. Mixed groups and the
    // final one to three vertices use the scalar calculation below.
    if(ASC_FEATURE_SIMD&&i+4<=n&&(!grain||(
      load<f32>(grain+i*12+20)<0&&load<f32>(grain+i*12+32)<0&&load<f32>(grain+i*12+44)<0))){
      v128.store(lights+4*i,handLights4(start+i*12,rgb,normal,surface+i*8))
      i+=3;continue
    }
    const a=load<f32>(normal),b=load<f32>(normal+4),c=load<f32>(normal+8)
    const x=matrix(16)*a+matrix(20)*b+matrix(24)*c
    const y=matrix(17)*a+matrix(21)*b+matrix(25)*c
    const z=matrix(18)*a+matrix(22)*b+matrix(26)*c
    const p=start+i*12,u=load<f32>(p),v=load<f32>(p+4),w=load<f32>(p+8)
    const px=matrix(16)*u+matrix(20)*v+matrix(24)*w+matrix(28)
    const py=matrix(17)*u+matrix(21)*v+matrix(25)*w+matrix(29)
    const pz=matrix(18)*u+matrix(22)*v+matrix(26)*w+matrix(30)
    const k:f32=-1/Mathf.sqrt(px*px+py*py+pz*pz+.000001)
    const facing=min<f32>(1,max<f32>(0,k*(px*x+py*y+pz*z)))
    const edge:f32=1-facing
    const fresnel=edge*edge*edge
    const sky=min<f32>(1,max<f32>(0,(2*y*facing-py*k)*1.5+.39))
    const metal=load<f32>(surface+i*8+4),rough=load<f32>(surface+i*8)
    const sun=max<f32>(0,matrix(19)*x+matrix(23)*y+matrix(27)*z)
    const wrap:f32=.64+.23*y+.1*sky
    const beam:f32=(.8*sun+.048)*matrix(31)
    const spec:f32=(.19+.81*metal)*(1.13-rough)*(.57+.43*matrix(31))
    const hot=max<f32>(0,2*facing*sun-k*(px*matrix(19)+py*matrix(23)+pz*matrix(27)))
    const h2=hot*hot,h4=h2*h2,h8=h4*h4
    const shine=spec*(h8*h8*61+fresnel*18+4)
    const blue=spec*sky*(17+fresnel*27)
    const r=min<u32>(255,u32(load<f32>(rgb)*(wrap*.84+beam)*128+shine+blue*.74))
    const g=min<u32>(255,u32(load<f32>(rgb+4)*(wrap*.95+beam*.8)*128+shine+blue*.91))
    const d=min<u32>(255,u32(load<f32>(rgb+8)*(wrap*1.1+beam*.56)*128+shine+blue*1.14))
    store<u32>(lights+4*i,0xff000000|(d<<16)|(g<<8)|r)
  }
}

@inline function litChannel4(base:v128,sky:v128,spot:v128,glint:v128,fill:f32,key:f32):v128{
  const lit=f32x4.add(f32x4.mul(sky,float4(fill)),f32x4.mul(spot,float4(key)))
  const value=f32x4.add(f32x4.mul(f32x4.mul(base,lit),float4(128)),glint)
  return i32x4.min_u(i32x4.trunc_sat_f32x4_u(value),int4(255))
}

// The same light and glint as surfaceColor for four shared vertices at
// once. The scalar path also handles the final one to three vertices.
function fieldLights(kind:i32,colors:i32,n:i32,lights:i32):void{
  let k=0
  if(ASC_FEATURE_SIMD){
    const shade=matrix(31),fill:f32=kind==2?.68:.74
    for(;k+4<=n;k+=4){
      const rgb=colors+k*12,normal=rgb+12*n
      const a=v128.load(normal),b=v128.load(normal,16),c=v128.load(normal,32)
      const nx=tripleX(a,b,c)
      const ny=tripleY(a,b,c)
      const nz=tripleZ(a,b,c)
      const x=dot4(nx,ny,nz,matrix(16),matrix(20),matrix(24),0)
      const y=dot4(nx,ny,nz,matrix(17),matrix(21),matrix(25),0)
      const z=dot4(nx,ny,nz,matrix(18),matrix(22),matrix(26),0)
      const l=f32x4.max(float4(0),dot4(x,y,z,matrix(19),matrix(23),matrix(27),0))
      const sky=f32x4.add(float4(fill),f32x4.mul(y,float4(.19)))
      const spot=f32x4.add(f32x4.mul(f32x4.mul(l,float4(.91)),float4(shade)),float4(.075))
      let glint=float4(0)
      if(kind==2){
        const top=f32x4.mul(f32x4.max(float4(0),y),float4(9+18*shade))
        glint=f32x4.mul(f32x4.add(float4(5),top),float4(128./255))
      }
      const d=v128.load(rgb),e=v128.load(rgb,16),f=v128.load(rgb,32)
      const r=litChannel4(tripleX(d,e,f),sky,spot,glint,.79,1)
      const g=litChannel4(tripleY(d,e,f),sky,spot,glint,.927,.75)
      const blue=litChannel4(tripleZ(d,e,f),sky,spot,glint,1.13,.5)
      v128.store(lights+4*k,v128.or(v128.or(int4(0xff000000),r),v128.or(i32x4.shl(g,8),i32x4.shl(blue,16))))
    }
  }
  for(;k<n;k++)store<u32>(lights+k*4,surfaceColor(kind,colors+12*k,colors+12*(n+k),128))
}

// A full 8x8 tile records the farthest visible inverse depth. Summarize
// only tiles touched by candidate faces, avoiding multiple full reads of
// a large depth buffer. Empty pixels hold zero, so a single hole keeps a
// face alive. Nonnegative float depths preserve their order as integers.
const TILE_SHIFT:i32=3
const TILE_SIZE:i32=1<<TILE_SHIFT
function depthTiles():i32{
  const cols=width>>TILE_SHIFT,rows=height>>TILE_SHIFT
  if(cols*rows>(RGB-TILES)/4)return 0
  memory.fill(TILES,255,cols*rows*4) // -1 means this tile has not been visited.
  return cols
}
function tileDepth(x:i32,y:i32):i32{
  const stride=width<<2
  let addr=DEPTH+((y*width+x)<<(TILE_SHIFT+2))
  let d=int4(0x7f800000)
  for(let row=0;row<TILE_SIZE;row++,addr+=stride){
    d=i32x4.min_u(d,i32x4.min_u(v128.load(addr),v128.load(addr,16)))
  }
  d=i32x4.min_u(d,i32x4.shuffle(d,d,2,3,0,1))
  d=i32x4.min_u(d,i32x4.shuffle(d,d,1,0,3,2))
  return i32x4.extract_lane(d,0)
}
@inline function occluded(cols:i32,ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cy:f32,cz:f32):bool{
  const ix=rounded(ax),jx=rounded(bx),kx=rounded(cx)
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const x0=max(0,min(ix,min(jx,kx)))>>TILE_SHIFT,x1=(min(width,max(ix,max(jx,kx)))-1)>>TILE_SHIFT
  const y0=max(0,min(iy,min(jy,ky)))>>TILE_SHIFT,y1=(min(height,max(iy,max(jy,ky)))-1)>>TILE_SHIFT
  // Leave the partial right and bottom tiles to the regular depth test.
  if(x1>=cols||y1>=(height>>TILE_SHIFT))return false
  // Inverse depth is linear over a projected triangle. Pad the maximum
  // vertex value to tolerate rounding in the fragment interpolator.
  const q=max<f32>(az,max<f32>(bz,cz))+.0001
  for(let y=y0;y<=y1;y++){
    const row=TILES+((y*cols)<<2)
    for(let x=x0;x<=x1;x++){
      const addr=row+(x<<2)
      let farthest=load<i32>(addr)
      if(farthest<0){
        farthest=tileDepth(x,y)
        store<i32>(addr,farthest)
      }
      if(farthest<reinterpret<i32>(q))return false
    }
  }
  return true
}

// The high byte is inverse heat until the final opaque resolve. Garment
// and engine panel boundaries split vertices, so one value covers a face.
@inline function heatAt(source:i32,vertex:i32,fog:i32):u32{
  return source?((u32(load<u8>(source+vertex))*(256-(fog>>1)))>>8)<<24:0
}

// Keep both crossed planes at walking distance. At range, lower the
// second plane first. Taller tufts, reeds and views through an optic
// retain detail farther away. No new buffers or sorts.
@inline function tuftFade(h:f32,zoom:f32,vertex:i32):f32{
  return min<f32>(18.,max<f32>(5.,h*zoom*((vertex&4)?13.:24.)))
}
@inline function tuftEnd(h:f32,fadeAt:f32):f32{
  return min<f32>(28.,fadeAt+1.8+h*10.)
}

export function batch(mode:i32,kind:i32,start:i32,n:i32,length:i32,scratch:i32,near:f32,f:f32,grain:i32,lighting:i32,bodyHeat:i32):i32{
  focal=f
  const uv:i32=start+n*12,indices:i32=uv+((mode==2||mode==3||mode==15)?n*8:0)
  const colors:i32=indices+length*4,clip:i32=scratch+n*24
  const m0=matrix(0),m4=matrix(4),m8=matrix(8),m12=matrix(12)
  const m1=matrix(1),m5=matrix(5),m9=matrix(9),m13=matrix(13)
  const m2=matrix(2),m6=matrix(6),m10=matrix(10),m14=matrix(14)
  const midX:f32=f32(width)*.5,midY:f32=f32(height)*.5
  if(mode==1&&generated||mode==0&&kind==0&&grain&&load<f32>(grain+8)==27.){
    eyeY=-(m4*m12+m5*m13+m6*m14)
    upX=m4/f;upY=-m5/f
    upOrigin=(.5-midX)*upX+(.5-midY)*upY-m6
    eyeX=-(m0*m12+m1*m13+m2*m14)
    eyeZ=-(m8*m12+m9*m13+m10*m14)
    eastX=m0/f;eastY=-m1/f
    eastOrigin=(.5-midX)*eastX+(.5-midY)*eastY-m2
  }
  // Mark whole triangles beyond our split as part of the existing side
  // rejection. A vertex behind the near plane must never suppress a clip.
  const half=firstRow!=0||endRow!=height
  // Each live meadow card uses six consecutive indices and four private
  // corners. Its reserved tail still sets the UV and index addresses.
  // Non-card test meshes can have a final shared vertex.
  const active=mode==3&&(n&3)==0?min(n,length/6*4):n
  const meadow=mode==3&&fieldMode!=0&&(n&3)==0
  const zoom=meadow?max<f32>(1.,f/f32(height)):1.
  const sink:f32=meadow?.1:.068
  let fadeAt:f32=18.,endAt:f32=28.
  let i=0
  if(ASC_FEATURE_SIMD){
    // Defer UV projection until after the frustum, facing and depth tests.
    for(;i+4<=active;i+=4){
      const src=start+i*12,dest=scratch+i*16
      const a=v128.load(src),b=v128.load(src,16),c=v128.load(src,32)
      const x=tripleX(a,b,c)
      let y=tripleY(a,b,c)
      const z=tripleZ(a,b,c)
      const d=f32x4.neg(dot4(x,y,z,m2,m6,m10,m14))
      if(mode==3){
        if(meadow){
          const h=f32x4.extract_lane(y,2)-f32x4.extract_lane(y,1)
          fadeAt=tuftFade(h,zoom,i)
          endAt=tuftEnd(h,fadeAt)
        }
        // Keep the scalar card test and depth. Fade only the projection.
        const first=f32x4.extract_lane(d,0)
        if(first>endAt+2.||first< -2.){
          store<i32>(dest,32);store<i32>(dest+16,32);store<i32>(dest+32,32);store<i32>(dest+48,32)
          continue
        }
        const fade=f32x4.max(float4(0),f32x4.sub(d,float4(fadeAt)))
        y=f32x4.sub(y,f32x4.mul(fade,float4(sink)))
      }
      const sx=f32x4.mul(dot4(x,y,z,m0,m4,m8,m12),float4(f))
      const sy=f32x4.mul(dot4(x,y,z,m1,m5,m9,m13),float4(-f))
      const hx=f32x4.mul(float4(midX),d),hy=f32x4.mul(float4(midY),d)
      const maskX=v128.or(v128.and(f32x4.lt(sx,f32x4.neg(hx)),int4(1)),v128.and(f32x4.ge(sx,hx),int4(2)))
      const maskY=v128.or(v128.and(f32x4.lt(sy,f32x4.neg(hy)),int4(4)),v128.and(f32x4.ge(sy,hy),int4(8)))
      let mask=v128.or(v128.or(maskX,maskY),v128.and(f32x4.lt(d,float4(near)),int4(16)))
      const q=f32x4.div(float4(1),d)
      const xx=f32x4.add(float4(midX),f32x4.mul(sx,q)),yy=f32x4.add(float4(midY),f32x4.mul(sy,q))
      if(half){
        const outside=firstRow?f32x4.lt(yy,float4(f32(firstRow))):f32x4.ge(yy,float4(f32(endRow)))
        mask=v128.or(mask,v128.and(v128.and(outside,f32x4.ge(d,float4(near))),int4(64)))
      }
      if(mode==3)mask=v128.bitselect(int4(32),mask,f32x4.gt(d,float4(endAt)))
      const ab=i32x4.shuffle(mask,xx,0,4,1,5),cd=i32x4.shuffle(mask,xx,2,6,3,7)
      const ef=i32x4.shuffle(yy,q,0,4,1,5),gh=i32x4.shuffle(yy,q,2,6,3,7)
      v128.store(dest,i32x4.shuffle(ab,ef,0,1,4,5))
      v128.store(dest,i32x4.shuffle(ab,ef,2,3,6,7),16)
      v128.store(dest,i32x4.shuffle(cd,gh,0,1,4,5),32)
      v128.store(dest,i32x4.shuffle(cd,gh,2,3,6,7),48)
    }
  }
  // The clip list still starts at scratch + n*24 for the calling code.
  const stride=16
  for(let src:i32=start+i*12,dest:i32=scratch+i*stride;i<active;i++,src+=12,dest+=stride){
    const x=load<f32>(src),z=load<f32>(src+8)
    let y=load<f32>(src+4)
    const d:f32=-(m2*x+m6*y+m10*z+m14)
    if(mode==3){
      // Grass uses groups of four unshared vertices. Reject distant cards
      // together and progressively lower the remaining ones into the ground.
      if(meadow&&(i&3)==0){
        const h=load<f32>(src+28)-load<f32>(src+16)
        fadeAt=tuftFade(h,zoom,i)
        endAt=tuftEnd(h,fadeAt)
      }
      if((i&3)==0&&i+3<n&&(d>endAt+2.||d< -2.)){
        store<i32>(dest,32);store<i32>(dest+16,32);store<i32>(dest+32,32);store<i32>(dest+48,32)
        i+=3;src+=36;dest+=48;continue
      }
      if(d>endAt){store<i32>(dest,32);continue}
      y-=max<f32>(0,d-fadeAt)*sink
    }
    const sx:f32=(m0*x+m4*y+m8*z+m12)*f,sy:f32=-(m1*x+m5*y+m9*z+m13)*f
    // Homogeneous side tests reject triangles behind the camera even when
    // they cross the near plane. This matters on the 216 m ground mesh.
    const hx=midX*d,hy=midY*d
    const mask=i32(sx< -hx)|(i32(sx>=hx)<<1)|(i32(sy< -hy)<<2)|(i32(sy>=hy)<<3)
    if(d<near){store<i32>(dest,mask|16);continue}
    const q:f32=1./d
    const yy=midY+sy*q
    const outside=half&&(firstRow?yy<f32(firstRow):yy>=f32(endRow))
    store<i32>(dest,outside?mask|64:mask)
    store<f32>(dest+4,midX+sx*q);store<f32>(dest+8,yy);store<f32>(dest+12,q)
  }
  // Small meshes cost less to draw directly than to prepare a tile table.
  let cols=0
  if(ASC_FEATURE_SIMD){
    if(mode==0&&kind==0){
      // Amortize at most two tile resets over the village. The first
      // ~5k faces are usually the closest rocks and trees. Refresh once
      // more at ~15k faces to include the buildings just behind them.
      const refresh=staticIndices<3*15000&&staticIndices+length>=3*15000
      if((!staticCols&&staticIndices>=3*5000)||refresh)staticCols=depthTiles()
      staticIndices+=length
      cols=staticCols
    }else{
      resetTiles()
      // A 720p-sized forest still pays for its table at 1080p because
      // the projected trees cover more pixels and we scan only touched tiles.
      // A close operator can overlap a weapon, cover and earlier squad
      // members. Only the near mesh pays for a fresh visibility table.
      if((mode==1||mode==2)&&length>min(3600,width*height>>8)||kind==1&&length>3*6000)cols=depthTiles()
    }
  }
  // Field vertices share the existing projection scratch. The SIMD flat
  // projection uses 16 of the 24 bytes per vertex, including scalar tails.
  const detailed=mode==0&&kind==2&&lighting!=0
  const field=mode==0&&kind!=0&&grain!=0
  const lights=scratch+n*16
  if(detailed)handLights(start,colors,n,lighting,lights,grain)
  else if(field)fieldLights(kind,colors,n,lights)
  let clipped:i32=0
  const reverse=mode==1&&m10>0
  for(let j:i32=0;j<length;j+=3){
    const src=indices+((reverse?length-j-3:j)<<2)
    const vid=load<i32>(src)
    if(mode==3&&load<i32>(scratch+stride*vid)==32&&j%6==0){j+=3;continue}
    const a=scratch+stride*vid,b=scratch+stride*load<i32>(src+4),c=scratch+stride*load<i32>(src+8)
    const af=load<i32>(a),bf=load<i32>(b),cf=load<i32>(c)
    if(af&bf&cf)continue
    const flags=af|bf|cf
    if(flags&32)continue
    if(flags&16){store<i32>(clip+clipped*4,reverse?length-j-3:j);clipped++;continue}
    const x1=load<f32>(a+4),y1=load<f32>(a+8),x2=load<f32>(b+4),y2=load<f32>(b+8),x3=load<f32>(c+4),y3=load<f32>(c+8)
    const area:f32=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1)
    if(mode<=1?area>=-.1:Mathf.abs(area)<.1)continue
    const z1=load<f32>(a+12),z2=load<f32>(b+12),z3=load<f32>(c+12)
    let shade:u32=0
    if(rounded(y1)==rounded(y2)&&rounded(y2)==rounded(y3))continue
    if(mode==0){
      if(rounded(x1)==rounded(x2)&&rounded(x2)==rounded(x3))continue
      if(ASC_FEATURE_SIMD&&cols&&occluded(cols,x1,y1,z1,x2,y2,z2,x3,y3,z3))continue
      if(detailed&&!field){
        const ib=load<i32>(src+4),ic=load<i32>(src+8)
        dressed(-1,load<u32>(lights+vid*4),load<u32>(lights+ib*4),load<u32>(lights+ic*4),
          x1,y1,z1,0,0,x2,y2,z2,0,0,x3,y3,z3,0,0,area,0)
        continue
      }
      if(field){
        const ib=load<i32>(src+4),ic=load<i32>(src+8)
        const va=grain+12*vid,vb=grain+12*ib,vc=grain+12*ic
        const fog=kind==2?0:min<i32>(158,max(0,rounded((3./(z1+z2+z3)-2.)*.87)))
        dressed(i32(load<f32>(va+8)),load<u32>(lights+vid*4),load<u32>(lights+ib*4),load<u32>(lights+ic*4),
          x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
          x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,
          x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3,area,fog,heatAt(bodyHeat,vid,fog))
        continue
      }
      shade=kind?surfaceColor(kind,colors+12*vid,colors+12*(n+vid)):load<u32>(colors+(j/3)*4)
      if(kind==0&&grain&&load<f32>(grain+12*vid+8)>=7.&&(paint||village||load<f32>(grain+12*vid+8)==27.)){
        const va=grain+12*vid,vb=grain+12*load<i32>(src+4),vc=grain+12*load<i32>(src+8)
        triangle(6+i32(load<f32>(va+8)),shade,x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
          x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3)
        continue
      }
      if(kind!=2&&(shade>>>24)==255){
        const d:f32=3./(z1+z2+z3)
        const fog=min<u32>(158,u32(max<f32>(0,(d-2.)*.87)))
        shade=mix(shade,haze,fog)^heatAt(bodyHeat,vid,fog)
        if(grain&&ready&&(d<30.||(area< -16.&&max<f32>(z1,max<f32>(z2,z3))>fadeEnd))){
          const va=grain+12*vid
          const layer=<i32>load<f32>(va+8)
          if(layer>=0&&layer<7){
            const vb=grain+12*load<i32>(src+4),vc=grain+12*load<i32>(src+8)
            const stops=lighting&&layer==1&&d<30.?load<u32>(lighting+(j/3)*4):0
            if(stops){
              raster<Boulder>(7,shade,x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
                x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3,stops)
            }else triangle(6+layer,shade,x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
              x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3)
            continue
          }
        }
      }
      opaque(shade,x1,y1,z1,x2,y2,z2,x3,y3,z3,area)
      continue
    }
    if(ASC_FEATURE_SIMD&&cols&&occluded(cols,x1,y1,z1,x2,y2,z2,x3,y3,z3))continue
    if(mode==3){
      const v=start+12*vid
      shade=tuftShade(load<f32>(v),load<f32>(v+8))
    }
    // The terrain uses world x/z. Cards use a separate packed UV array.
    const ground=mode==1, ubase=ground?start:uv, step=ground?12:8, off=ground?8:4
    const va=ubase+step*vid,vb=ubase+step*load<i32>(src+4),vc=ubase+step*load<i32>(src+8)
    triangle(mode,shade,x1,y1,z1,load<f32>(va)*z1,load<f32>(va+off)*z1,
      x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+off)*z2,x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+off)*z3)
  }
  return clipped
}

// A 64 by 128 single-channel mask fits in the page used by the sky pass.
export function shadowAddress():i32{return SCRATCH+16384}
export function castShadow(n:i32,count:i32,strength:i32,contact:f32,u:f32,v:f32,du:f32,dv:f32):void{
  const p=shadowAddress(),idx=p+n*8,t=SCRATCH+8192
  memory.fill(t,0,8192)
  for(let i=idx;i<idx+2*count;i+=6){
    const a=p+8*i32(load<u16>(i)),b=p+8*i32(load<u16>(i+2)),c=p+8*i32(load<u16>(i+4))
    const ax=load<f32>(a),ay=load<f32>(a+4),bx=load<f32>(b),by=load<f32>(b+4),cx=load<f32>(c),cy=load<f32>(c+4)
    const ia=rounded(ay),ib=rounded(by),ic=rounded(cy)
    const lo=max(0,min(ia,min(ib,ic))),hi=min(128,max(ia,max(ib,ic)))
    if(lo>=hi)continue
    const ab=(bx-ax)/(by-ay),ac=(cx-ax)/(cy-ay),bc=(cx-bx)/(cy-by)
    for(let k=lo;k<hi;k++){
      const y=f32(k)+.5
      const l=(ay<=y)!=(by<=y)?ax+(y-ay)*ab:bx+(y-by)*bc
      const r=(ay<=y)!=(cy<=y)?ax+(y-ay)*ac:bx+(y-by)*bc
      const q=rounded(l),s=rounded(r)
      const x0=max(0,min(q,s)),x1=min(64,max(q,s))
      for(let j=t+(k<<6)+x0;j<t+(k<<6)+x1;j++)store<u8>(j,strength)
    }
  }
  // Blur the union of all triangles once, then add contact occlusion.
  // This keeps the shadow continuous under overlapping limbs.
  memory.fill(SCRATCH,0,8192)
  for(let j=1;j<127;j++){
    const y=v-(f32(j)+.5)*dv
    for(let k=1;k<63;k++){
      const i=(j<<6)+k,a=t+i
      const sum=i32(load<u8>(a-65))+i32(load<u8>(a-64))+i32(load<u8>(a-63))+
        i32(load<u8>(a-1))+i32(load<u8>(a))+i32(load<u8>(a+1))+
        i32(load<u8>(a+63))+i32(load<u8>(a+64))+i32(load<u8>(a+65))
      const x=u+(f32(k)+.5)*du
      store<u8>(SCRATCH+i,max(sum/9,rounded(contact*(1.-x*x-y*y))))
    }
  }
}

// Deferred moonlight, mirroring moonlight.js. A texel holds three incident
// light channels and the bottom slice also encodes the ground height.
// Spread R, B and G into consecutive 16-bit slots. A channel times the
// two weights sums to at most 255*256, so one 64-bit multiply handles
// all three deltas. Truncate after each axis as in the packed RGB mix.
@inline function lampChannels(p:i32):u64{
  const n=u64(load<u32>(p))
  return (n|(n<<24))&0xff00ff00ff
}
@inline function lampBlend(a:u64,b:u64,t:u64):u64{
  return (((a<<8)+(b-a)*t)>>8)&0xff00ff00ff
}
@inline function lampRGB(c:u64):u32{
  return u32(c|(c>>24))
}
@inline function lightPlane(p:i32,row:i32,s:u64,t:u64):u64{
  const a=lampBlend(lampChannels(p),lampChannels(p+4),s)
  const b=lampBlend(lampChannels(p+row),lampChannels(p+row+4),s)
  return lampBlend(a,b,t)
}
// Two rows of RGB at once. Each 16-bit lane holds at most
// 255 * 256. Truncate between axes to match the scalar light field.
@inline function mixLight16(a:v128,b:v128,t:i32):v128{
  return i16x8.shr_u(i16x8.add(i16x8.shl(a,8),i16x8.mul(i16x8.sub(b,a),i16x8.splat(i16(t)))),8)
}
@inline function lampRows(p:i32,row:i32,s:i32):v128{
  const pair=v128.load64_lane(p+row,v128.load64_zero(p),1)
  const top=i16x8.extend_low_i8x16_u(pair),bottom=i16x8.extend_high_i8x16_u(pair)
  return mixLight16(i64x2.shuffle(top,bottom,0,2),i64x2.shuffle(top,bottom,1,3),s)
}
@inline function lampCube(q:i32,row:i32,size:i32,s:i32,t:i32,z:i32):u32{
  const a=lampRows(q,row,s),b=size?lampRows(q+size,row,s):i16x8.splat(0)
  const v=mixLight16(i64x2.shuffle(a,b,0,2),i64x2.shuffle(a,b,1,3),t)
  const r=mixLight16(v,i64x2.shuffle(v,v,1,0),z)
  return i32x4.extract_lane(i8x16.narrow_i16x8_u(r,r),0)&0xffffff
}
@inline function lampField(base:i32,w:i32,h:i32,u:f32,v:f32,y:f32,floorUnit:f32):u32{
  const i=rounded(Mathf.floor(u)),j=rounded(Mathf.floor(v))
  if(u32(i)>=u32(w-1)||u32(j)>=u32(h-1))return 0
  const p=base+4*(i+j*w),floor=load<u8>(p+3)
  if(!floor)return 0
  const raw:f32=(y-f32(floor)*floorUnit)/1.5
  const level:f32=raw>0.?raw:0.
  if(level>=5.)return 0
  const layer=rounded(Mathf.floor(level)),size=w*h*4,q=p+layer*size
  const s=rounded(255.*(u-f32(i))),t=rounded(255.*(v-f32(j)))
  const weight=rounded(255.*(level-f32(layer)))
  if(ASC_FEATURE_SIMD&&weight)return lampCube(q,w*4,layer==4?0:size,s,t,weight)
  const a=lightPlane(q,w*4,s,t)
  // A quantized zero weight makes the next four texels irrelevant.
  if(!weight)return lampRGB(a)
  const b:u64=layer==4?0:lightPlane(q+size,w*4,s,t)
  return lampRGB(lampBlend(a,b,weight))
}
@inline function exposed(r:f32,g:f32,b:f32):u32{
  return 0xff000000|min(255,rounded(r))|(min(255,rounded(g))<<8)|(min(255,rounded(b))<<16)
}
@inline function unpackChannel4(c:v128):v128{
  return f32x4.convert_i32x4_s(v128.and(c,int4(255)))
}
@inline function exposed4(r:v128,g:v128,b:v128):v128{
  const red=i32x4.min_u(int4(255),round4(r))
  const green=i32x4.min_u(int4(255),round4(g))
  const blue=i32x4.min_u(int4(255),round4(b))
  return v128.or(v128.or(int4(0xff000000),red),v128.or(i32x4.shl(green,8),i32x4.shl(blue,16)))
}
function nightSky(l:f32,rx:f32,ry:f32,rz:f32):u32{
  const k:f32=1./Mathf.sqrt(rx*rx+ry*ry+rz*rz)
  const x=rx*k,y=ry*k,z=rz*k
  const mx=x-.3564,my=y-.1892,mz=z+.9149
  const d=mx*mx+my*my+mz*mz
  let light:f32=194.*max<f32>(0,min<f32>(1,(.000093-d)*38000.))+40./(1.+610.*d)+19./(1.+63.*d)
  if(y>.12&&l>105.){
    const u=x*73./(1.+y),v=z*73./(1.+y),i=Mathf.floor(u),j=Mathf.floor(v)
    let seed:u32=(rounded(i)*1597334677)^(rounded(j)*3812015801)
    seed=(seed^(seed>>16))*2246822507
    seed^=seed>>13
    if(!(seed&31)){
      const dx=u-i-.19-f32((seed>>8)&255)*.0024,dz=v-j-.19-f32((seed>>16)&255)*.0024
      const sharpness:f32=90.+f32((seed>>24)&31)*4.
      light+=max<f32>(0,1.-(dx*dx+dz*dz)*sharpness)*(46.+f32(seed>>27)*3.)*min<f32>(1,(y-.12)*5.)
    }
  }
  const mist:f32=l*(.53+max<f32>(0,1.-y*1.55)*.47)
  return exposed(3.+.082*mist+light,6.+.15*mist+light,13.+.241*mist+light)
}
// Most four-pixel spans fit inside a light texel. Fold the ambient and
// local response into one pair of coefficients for each display channel.
// Keep full-resolution albedo and preserve the scalar path at silhouettes.
@inline function nightChannel4(l:v128,c:v128,light:i32,grey:i32,color:i32):v128{
  const k=light&255
  const a=i32x4.mul(l,int4(grey+113*k))
  const b=i32x4.mul(c,int4(color+143*k))
  const sum=i32x4.add(i32x4.add(a,b),int4(2304*k+16384))
  return i32x4.min_u(int4(255),i32x4.shr_u(sum,15))
}
@inline function nightColor4(c:v128,light:u32):v128{
  const r=v128.and(c,int4(255)),g=v128.and(i32x4.shr_u(c,8),int4(255))
  const b=v128.and(i32x4.shr_u(c,16),int4(255))
  const sum=i32x4.add(i32x4.shl(g,2),i32x4.add(i32x4.mul(r,int4(3)),b))
  const l=i32x4.shr_u(i32x4.add(sum,int4(4)),3)
  const red=nightChannel4(l,r,light,2753,1245)
  const green=nightChannel4(l,g,light>>8,4129,1933)
  const blue=nightChannel4(l,b,light>>16,6291,3080)
  return v128.or(v128.or(red,int4(0xff000000)),v128.or(i32x4.shl(green,8),i32x4.shl(blue,16)))
}
@inline function flashlight(light:u32,x:f32,y:f32,d:f32):u32{
  const a=x*x+y*y
  if(a>=.16||d>=23.)return light
  const reach:f32=(1.-d*d/529.)*(1.-a/.16)
  const beam:f32=314.*reach*reach/((1.+51.*a)*(1.+.029*d*d))
  return min<u32>(255,(light&255)+u32(beam))|(min<u32>(255,((light>>8)&255)+u32(beam*.98))<<8)
    |(min<u32>(255,((light>>16)&255)+u32(beam*.88))<<16)
}
// Adjacent clear panorama samples use the same sky equations. Keep each
// lane's ray, cell hash and lunar response independent through the resolve.
function nightSky4(c:v128,rx:v128,ry:v128,rz:v128):v128{
  const r=unpackChannel4(c),g=unpackChannel4(i32x4.shr_u(c,8)),b=unpackChannel4(i32x4.shr_u(c,16))
  const l=f32x4.mul(float4(.125),f32x4.add(f32x4.add(f32x4.mul(float4(3.),r),f32x4.mul(float4(4.),g)),b))
  const norm=f32x4.add(f32x4.add(f32x4.mul(rx,rx),f32x4.mul(ry,ry)),f32x4.mul(rz,rz))
  const k=f32x4.div(float4(1.),f32x4.sqrt(norm))
  const x=f32x4.mul(rx,k),y=f32x4.mul(ry,k),z=f32x4.mul(rz,k)
  const mx=f32x4.sub(x,float4(.3564)),my=f32x4.sub(y,float4(.1892)),mz=f32x4.add(z,float4(.9149))
  const d=f32x4.add(f32x4.add(f32x4.mul(mx,mx),f32x4.mul(my,my)),f32x4.mul(mz,mz))
  const disc=f32x4.mul(f32x4.sub(float4(.000093),d),float4(38000.))
  const moon=f32x4.mul(float4(194.),f32x4.pmax(float4(0.),f32x4.pmin(float4(1.),disc)))
  const ring=f32x4.div(float4(40.),f32x4.add(float4(1.),f32x4.mul(float4(610.),d)))
  const glow=f32x4.div(float4(19.),f32x4.add(float4(1.),f32x4.mul(float4(63.),d)))
  let light=f32x4.add(f32x4.add(moon,ring),glow)
  const stars=v128.and(f32x4.gt(y,float4(.12)),f32x4.gt(l,float4(105.)))
  if(v128.any_true(stars)){
    const divisor=f32x4.add(float4(1.),y)
    const u=f32x4.div(f32x4.mul(x,float4(73.)),divisor),v=f32x4.div(f32x4.mul(z,float4(73.)),divisor)
    const i=f32x4.floor(u),j=f32x4.floor(v)
    let seed=v128.xor(i32x4.mul(round4(i),int4(1597334677)),i32x4.mul(round4(j),int4(3812015801)))
    seed=i32x4.mul(v128.xor(seed,i32x4.shr_u(seed,16)),int4(2246822507))
    seed=v128.xor(seed,i32x4.shr_u(seed,13))
    const lit=v128.and(stars,i32x4.eq(v128.and(seed,int4(31)),int4(0)))
    if(v128.any_true(lit)){
      const du=f32x4.mul(unpackChannel4(i32x4.shr_u(seed,8)),float4(.0024))
      const dv=f32x4.mul(unpackChannel4(i32x4.shr_u(seed,16)),float4(.0024))
      const dx=f32x4.sub(f32x4.sub(f32x4.sub(u,i),float4(.19)),du)
      const dz=f32x4.sub(f32x4.sub(f32x4.sub(v,j),float4(.19)),dv)
      const radius=f32x4.add(f32x4.mul(dx,dx),f32x4.mul(dz,dz))
      const sharp=i32x4.add(int4(90),v128.and(i32x4.shr_u(seed,22),int4(124)))
      const fade=f32x4.sub(float4(1.),f32x4.mul(radius,f32x4.convert_i32x4_s(sharp)))
      const brightness=i32x4.add(int4(46),i32x4.mul(i32x4.shr_u(seed,27),int4(3)))
      const signal=f32x4.mul(f32x4.pmax(float4(0.),fade),f32x4.convert_i32x4_s(brightness))
      const weight=f32x4.pmin(float4(1.),f32x4.mul(f32x4.sub(y,float4(.12)),float4(5.)))
      light=f32x4.add(light,v128.and(lit,f32x4.mul(signal,weight)))
    }
  }
  const low=f32x4.pmax(float4(0.),f32x4.sub(float4(1.),f32x4.mul(y,float4(1.55))))
  const mist=f32x4.mul(l,f32x4.add(float4(.53),f32x4.mul(low,float4(.47))))
  const red=f32x4.add(f32x4.add(float4(3.),f32x4.mul(mist,float4(.082))),light)
  const green=f32x4.add(f32x4.add(float4(6.),f32x4.mul(mist,float4(.15))),light)
  const blue=f32x4.add(f32x4.add(float4(13.),f32x4.mul(mist,float4(.241))),light)
  return exposed4(red,green,blue)
}
// The second matrix slot is idle during moonlight. Four radial outage
// records use that 64-byte span for both the main thread and the worker.
function voltage(x:f32,z:f32,n:i32):f32{
  let v:f32=1.
  for(let i=16;i<16+n*4;i+=4){
    const u=x-matrix(i),w=z-matrix(i+1),r=(u*u+w*w)*matrix(i+2)
    if(r<1.)v=min<f32>(v,1.-matrix(i+3)*min<f32>(1.,2.-2.*r))
  }
  return v
}
@inline function dimLight(light:u32,x:f32,z:f32,n:i32):u32{
  const v=voltage(matrix(12)+x,matrix(14)+z,n)
  if(v==1.)return light
  return exposed(f32(light&255)*v,f32((light>>8)&255)*v,f32((light>>16)&255)*v)
}
export function moonlight(base:i32,w:i32,h:i32,x0:f32,z0:f32,cell:f32,f:f32,torch:bool,
    floorOrigin:f32,floorUnit:f32,circuits:i32):void{
  const ax:f32=(.5-f32(width)*.5)/f,sx=matrix(0)/f,sy=matrix(1)/f,sz=matrix(2)/f
  const scale:f32=1./cell,ox=(matrix(12)-x0)*scale,oy=matrix(13)-floorOrigin,oz=(matrix(14)-z0)*scale
  for(let row=firstRow;row<endRow;row++){
    const ay:f32=(f32(height)*.5-f32(row)-.5)/f
    const rx=matrix(0)*ax+matrix(4)*ay-matrix(8)
    const ry=matrix(1)*ax+matrix(5)*ay-matrix(9)
    const rz=matrix(2)*ax+matrix(6)*ay-matrix(10)
    for(let col=0,i=row*width*4;col<width;col++,i+=4){
      if(ASC_FEATURE_SIMD&&col+4<=width){
        const z=v128.load(DEPTH+i),q=f32x4.extract_lane(z,1)
        // A very close surface can group with the last zero-depth
        // sample when q*(.003+.078*q) >= q. Keep that boundary scalar.
        if(!v128.any_true(z)&&(col+4>=width||load<f32>(DEPTH+i+16)<12.)){
          const c=v128.load(RGB+i)
          const special=v128.or(i32x4.ne(i32x4.shr_u(c,24),int4(255)),i32x4.eq(c,int4(0xff98dcfe)))
          if(!v128.any_true(special)){
            const u=span4(f32(col),1.)
            const rx4=f32x4.add(float4(rx),f32x4.mul(float4(sx),u))
            const ry4=f32x4.add(float4(ry),f32x4.mul(float4(sy),u))
            const rz4=f32x4.add(float4(rz),f32x4.mul(float4(sz),u))
            store<v128>(RGB+i,nightSky4(c,rx4,ry4,rz4))
            col+=3;i+=12
            continue
          }
        }
        if(q>0.){
          const hand=q>=64.,delta=f32x4.abs(f32x4.sub(z,float4(q)))
          const same=hand?f32x4.ge(z,float4(64.)):f32x4.le(delta,float4(q*(.003+.078*q)))
          const c=v128.load(RGB+i)
          // A pane or emitter has reserved alpha 253/254 or saturated red.
          const lamp=v128.or(i32x4.ne(i32x4.shr_u(c,24),int4(255)),i32x4.ge_u(v128.and(c,int4(255)),int4(254)))
          if(!v128.any_true(v128.or(v128.not(same),lamp))){
            const d:f32=hand?.48:1./q
            const center:f32=f32(col)+1.5
            const x=rx+sx*center,y=ry+sy*center,z=rz+sz*center
            let light=lampField(base,w,h,ox+x*d*scale,oz+z*d*scale,oy+y*d,floorUnit)
            if(circuits&&light)light=dimLight(light,x*d,z*d,circuits)
            if(torch&&!hand)light=flashlight(light,ax+center/f,ay,d)
            store<v128>(RGB+i,nightColor4(c,light))
            col+=3;i+=12
            continue
          }
        }
      }
      const c=load<u32>(RGB+i),q=load<f32>(DEPTH+i)
      const r=f32(c&255),g=f32((c>>8)&255),b=f32((c>>16)&255)
      if((c>>24)==253||(c>>24)==254){
        let factor:f32=(c>>24)==253?1.5:1.
        if(circuits&&q>0.){
          const x=matrix(12)+(rx+sx*f32(col))/q,z=matrix(14)+(rz+sz*f32(col))/q
          factor*=max<f32>(.042,voltage(x,z,circuits))
        }
        store<u32>(RGB+i,exposed(r*factor,g*factor,b*factor))
        continue
      }
      if((q>0&&r>=254.&&r-b>88.&&g<162.)||c==0xff98dcfe){
        store<u32>(RGB+i,c|0xff000000)
        continue
      }
      const l:f32=(3.*r+4.*g+b)*.125
      const x=rx+sx*f32(col),y=ry+sy*f32(col),z=rz+sz*f32(col)
      if(q==0){
        store<u32>(RGB+i,nightSky(l,x,y,z))
        continue
      }
      const d:f32=q>=64.?.48:1./q
      let light=lampField(base,w,h,ox+x*d*scale,oz+z*d*scale,oy+y*d,floorUnit)
      if(circuits&&light)light=dimLight(light,x*d,z*d,circuits)
      if(torch&&q<64)light=flashlight(light,ax+f32(col)/f,ay,d)
      const a:f32=.44*l+9.
      const red:f32=.084*l+.038*r+(a+.56*r)*f32(light&255)*.0078125
      const green:f32=.126*l+.059*g+(a+.56*g)*f32((light>>8)&255)*.0078125
      const blue:f32=.192*l+.094*b+(a+.56*b)*f32((light>>16)&255)*.0078125
      store<u32>(RGB+i,exposed(red,green,blue))
    }
  }
}

// Same 64³ table, sky row and low-bit luminance as color-grade.js.
// Fold into the existing atmosphere read, including mixed hand/sky edges.
@inline function gradePixel(c:u32,depth:f32,table:i32):u32{
  if(depth>=64.)return c
  if(depth==0.){
    const y=(2*(c&255)+5*(c>>8&255)+(c>>16&255)+4)>>3
    return load<u32>(table+1048576+(y<<2))
  }
  const offset=(c&252)|(c>>2&0x3f00)|(c>>4&0xfc000)
  const delta=(i32(2*(c&3)+5*(c>>8&3)+(c>>16&3))-8)>>3
  return load<u32>(table+offset)+delta*0x010101
}
@inline function grade4(c:v128,depth:v128,table:i32):v128{
  return i32x4(gradePixel(i32x4.extract_lane(c,0),f32x4.extract_lane(depth,0),table),
    gradePixel(i32x4.extract_lane(c,1),f32x4.extract_lane(depth,1),table),
    gradePixel(i32x4.extract_lane(c,2),f32x4.extract_lane(depth,2),table),
    gradePixel(i32x4.extract_lane(c,3),f32x4.extract_lane(depth,3),table))
}

// Match atmosphere.js after the complete frame has been assembled. An
// inverse depth of zero is the panorama. Values of 64 and above reserve
// the hand range and yield effectively unit transmission at all settings.
@inline function airChannel(c:v128,source:v128,mist:v128,color:f32):v128{
  const value=unpackChannel4(c)
  const out=f32x4.add(f32x4.mul(value,source),f32x4.mul(float4(color),mist))
  return i32x4.min_u(int4(255),round4(out))
}
export function atmosphere(density:f32,gain:f32,sky:f32,r:f32,g:f32,b:f32,table:i32):void{
  let i=0
  const end=4*width*height
  if(ASC_FEATURE_SIMD)for(;i+16<=end;i+=16){
    const depth=v128.load(DEPTH+i)
    const q=v128.bitselect(float4(sky),depth,f32x4.eq(depth,float4(0.)))
    const qq=f32x4.mul(q,q),k=f32x4.div(qq,f32x4.add(qq,float4(density)))
    const source=f32x4.mul(float4(gain),f32x4.mul(k,k)),mist=f32x4.sub(float4(gain),source)
    const raw=v128.load(RGB+i),c=table?grade4(raw,depth,table):raw
    const red=airChannel(c,source,mist,r)
    const green=airChannel(i32x4.shr_u(c,8),source,mist,g)
    const blue=airChannel(i32x4.shr_u(c,16),source,mist,b)
    store<v128>(RGB+i,v128.or(v128.or(int4(0xff000000),red),v128.or(i32x4.shl(green,8),i32x4.shl(blue,16))))
  }
  for(;i<end;i+=4){
    const raw=load<u32>(RGB+i),depth=load<f32>(DEPTH+i),c=table?gradePixel(raw,depth,table):raw
    const q=depth==0?sky:depth,qq=q*q,k=qq/(qq+density),source=gain*(k*k),mist=gain-source
    store<u32>(RGB+i,exposed(f32(c&255)*source+r*mist,
      f32((c>>8)&255)*source+g*mist,f32((c>>16)&255)*source+b*mist))
  }
}

// Depth tiles are no longer needed after the worker merge and opaque
// passes. Reuse their storage for the small RGBA grid shared with WebGL.
export function mistAddress():i32{return TILES}
@inline function mistEdge(i:i32,stride:i32,v:f32):f32{
  const a=f32(load<u8>(i))
  return a+(f32(load<u8>(i+stride))-a)*v
}
@inline function mistChannel(c:v128,a:v128,b:v128,left:f32,delta:f32,u:v128):v128{
  const color=f32x4.add(float4(left),f32x4.mul(u,float4(delta)))
  return f32x4.add(f32x4.mul(unpackChannel4(c),a),f32x4.mul(color,b))
}
export function mist(density:f32,gain:f32,sky:f32,w:i32,h:i32,table:i32):void{
  const stride=w*4,sx=f32(w-1)/f32(width),sy=f32(h-1)/f32(height)
  // Interpolate the two edges once per span. Four adjacent pixels still
  // have independent world depths, including across actors and foliage.
  for(let row=0,i=0;row<height;row++){
    const y=(f32(row)+.5)*sy,v=y-f32(i32(y))
    let p=TILES+i32(y)*stride
    let r=mistEdge(p,stride,v),g=mistEdge(p+1,stride,v)
    let b=mistEdge(p+2,stride,v),d=mistEdge(p+3,stride,v)*density
    for(let cell=0,col=0;cell<w-1;cell++){
      p+=4
      const rr=mistEdge(p,stride,v),gg=mistEdge(p+1,stride,v)
      const bb=mistEdge(p+2,stride,v),dd=mistEdge(p+3,stride,v)*density
      const end=((cell+1)*width+(w-1)/2)/(w-1)
      if(ASC_FEATURE_SIMD)for(;col+4<=end;col+=4,i+=16){
        const u=span4((f32(col)+.5)*sx-f32(cell),sx)
        const depth=v128.load(DEPTH+i)
        const q=v128.bitselect(float4(sky),depth,f32x4.eq(depth,float4(0.)))
        const qq=f32x4.mul(q,q),rho=f32x4.add(float4(d),f32x4.mul(u,float4(dd-d)))
        const k=f32x4.div(qq,f32x4.add(qq,rho))
        const a=f32x4.mul(float4(gain),f32x4.mul(k,k)),t=f32x4.sub(float4(gain),a)
        const raw=v128.load(RGB+i),c=table?grade4(raw,depth,table):raw
        store<v128>(RGB+i,exposed4(mistChannel(c,a,t,r,rr-r,u),
          mistChannel(i32x4.shr_u(c,8),a,t,g,gg-g,u),mistChannel(i32x4.shr_u(c,16),a,t,b,bb-b,u)))
      }
      for(;col<end;col++,i+=4){
        const u=(f32(col)+.5)*sx-f32(cell),depth=load<f32>(DEPTH+i)
        const raw=load<u32>(RGB+i),c=table?gradePixel(raw,depth,table):raw
        const q=depth==0?sky:depth,qq=q*q,k=qq/(qq+d+(dd-d)*u),a=gain*k*k,t=gain-a
        store<u32>(RGB+i,exposed(f32(c&255)*a+(r+(rr-r)*u)*t,
          f32((c>>8)&255)*a+(g+(gg-g)*u)*t,f32((c>>16)&255)*a+(b+(bb-b)*u)*t))
      }
      r=rr;g=gg;b=bb;d=dd
    }
  }
}

// Projected flash volume in camera metres. Most receivers of a rifle
// flash are beyond its reach. Reject entire spans on inverse depth alone.
export function combatLight(x0:i32,x1:i32,y0:i32,y1:i32,near:f32,far:f32,f:f32,
    u:f32,v:f32,d:f32,inv:f32,power:f32):void{
  const ax:f32=.5-f32(width)*.5,ay:f32=.5-f32(height)*.5
  for(let y=y0;y<y1;y++){
    const slope:f32=(f32(y)+ay)/f
    for(let x=x0,k=4*(width*y+x0);x<x1;x++,k+=4){
      if(ASC_FEATURE_SIMD&&!(x&15)&&x+16<=x1){
        const a=f32x4.max(v128.load(DEPTH+k),v128.load(DEPTH+k,16))
        const b=f32x4.max(v128.load(DEPTH+k,32),v128.load(DEPTH+k,48))
        if(!v128.any_true(f32x4.ge(f32x4.max(a,b),float4(far)))){x+=15;k+=60;continue}
      }
      const q=load<f32>(DEPTH+k)
      if(q<far||q>near&&q<64.)continue
      const z:f32=q>=64.?.48:1./q,dx:f32=(f32(x)+ax)/f*z-u,dy=slope*z-v,dz=z-d
      const t:f32=(dx*dx+dy*dy+dz*dz)*inv
      if(t>=1.)continue
      const a:f32=power*(1.-t)*(1.-t)/(1.+4.*t)*(q>=64.?.56:1.)
      const c=load<u32>(RGB+k),r=f32(c&255),g=f32((c>>8)&255),b=f32((c>>16)&255)
      store<u32>(RGB+k,exposed(r+a*(255.-r),g+a*.58*(255.-g),b+a*.21*(255.-b)))
    }
  }
}

// Shared fire transfer field. Scale vertical coordinates to lampField's
// 1.5-metre slices. Larger intervals carry the warmth up a damaged facade.
@inline function firePower(l:u32,a:f32,b:f32,c:f32):f32{
  const power:f32=(f32(l&255)*a+f32((l>>8)&255)*b+f32((l>>16)&255)*c)/255.
  return power>1.55?1.55:power
}
@inline function fireScreen4(c:v128,light:v128):v128{
  return f32x4.add(c,f32x4.mul(light,f32x4.sub(float4(1.),f32x4.mul(c,float4(1./255.)))))
}
@inline function fireLight4(color:v128,power:f32,gain:f32):v128{
  const r=unpackChannel4(color),g=unpackChannel4(i32x4.shr_u(color,8)),b=unpackChannel4(i32x4.shr_u(color,16))
  const sum=f32x4.add(b,f32x4.add(f32x4.mul(r,float4(3.)),f32x4.mul(g,float4(4.))))
  const level=f32x4.add(float4(47.),f32x4.pmin(float4(138.),f32x4.mul(sum,float4(.6))))
  const warmth=f32x4.mul(level,float4(power*gain/(1.+.26*power*power)))
  return exposed4(fireScreen4(r,warmth),fireScreen4(g,f32x4.mul(warmth,float4(.32+.1*power))),
    fireScreen4(b,f32x4.mul(warmth,float4(.074))))
}
export function fireLight(base:i32,w:i32,h:i32,x0:f32,z0:f32,cell:f32,f:f32,
    floorOrigin:f32,floorUnit:f32,step:f32,a:f32,b:f32,c:f32,gain:f32):void{
  const ax:f32=(.5-f32(width)*.5)/f,sx=matrix(0)/f,sy=matrix(1)/f,sz=matrix(2)/f
  const scale:f32=1./cell,ox=(matrix(12)-x0)*scale,oy=matrix(13)-floorOrigin,oz=(matrix(14)-z0)*scale
  const vertical:f32=1.5/step
  const coherent:f32=3./(f*cell)
  for(let row=firstRow;row<endRow;row++){
    const ay:f32=(f32(height)*.5-f32(row)-.5)/f
    const rx=matrix(0)*ax+matrix(4)*ay-matrix(8)
    const ry=matrix(1)*ax+matrix(5)*ay-matrix(9)
    const rz=matrix(2)*ax+matrix(6)*ay-matrix(10)
    for(let col=0,i=row*width*4;col<width;col++,i+=4){
      // Share an irradiance lookup only where the whole four-pixel
      // footprint fits within one field cell and depth stays continuous.
      // Keep texture response and reflectance separate for all four pixels.
      if(ASC_FEATURE_SIMD&&col+4<=width){
        const z4=v128.load(DEPTH+i)
        if(!v128.any_true(z4)){col+=3;i+=12;continue}
        const q=f32x4.extract_lane(z4,1)
        if(q>coherent){
          const hand=q>=64.,different=f32x4.abs(f32x4.sub(z4,float4(q)))
          const same=hand?f32x4.ge(z4,float4(64.)):f32x4.le(different,float4(q*(.002+.052*q)))
          if(i32x4.all_true(same)){
            const d:f32=hand?.48:1./q,center:f32=f32(col)+1.5
            const x=rx+sx*center,y=ry+sy*center,z=rz+sz*center
            const l=lampField(base,w,h,ox+x*d*scale,oz+z*d*scale,(oy+y*d)*vertical,floorUnit*vertical)
            if(l)store<v128>(RGB+i,fireLight4(v128.load(RGB+i),firePower(l,a,b,c),hand?gain*.56:gain))
            col+=3;i+=12
            continue
          }
        }
      }
      const q=load<f32>(DEPTH+i)
      if(q==0)continue
      const d:f32=q>=64.?.48:1./q
      const x=rx+sx*f32(col),y=ry+sy*f32(col),z=rz+sz*f32(col)
      const l=lampField(base,w,h,ox+x*d*scale,oz+z*d*scale,(oy+y*d)*vertical,floorUnit*vertical)
      if(!l)continue
      const power=firePower(l,a,b,c)
      const color=load<u32>(RGB+i),r=f32(color&255),g=f32((color>>8)&255),blue=f32((color>>16)&255)
      const level:f32=(3.*r+4.*g+blue)*.125
      const warmth=power*gain*(47.+min<f32>(138.,level*4.8))/(1.+.26*power*power)*(q>=64.?.56:1.)
      store<u32>(RGB+i,exposed(r+warmth*(1.-r/255.),g+warmth*(.32+.1*power)*(1.-g/255.),blue+warmth*.074*(1.-blue/255.)))
    }
  }
}

@inline function fireBlend(a:u32,b:u32,t:u32):u32{
  const rb=a&0xff00ff,ga=(a>>8)&0xff00ff
  return (((rb*256+((b&0xff00ff)-rb)*t+0x800080)>>8)&0xff00ff)|
    ((ga*256+(((b>>8)&0xff00ff)-ga)*t+0x800080)&0xff00ff00)
}
// Broad halos can cover an entire frame at close range. Evaluate the
// radial falloff from fire-art.js directly, four pixels at a time.
function fireGlow(x:f32,y:f32,rx:f32,ry:f32,q:f32,softness:f32,mask:i32,
    x0:i32,x1:i32,y0:i32,y1:i32,red:f32,green:f32,blue:f32,opaque:bool):void{
  const scale:f32=1./rx
  // Halos add light to an opaque integer image. Bound the disk where
  // even the strongest channel could change a rounded byte. Solve
  // d² / (8 - 7d) = threshold with d = 1 - r² and pad for rounding.
  let radius2:f32=1.
  if(opaque){
    const maxLight:f32=255.*max(red,max(green,blue))
    if(maxLight<.48)return
    const v:f32=.48/maxLight,k:f32=7.*v
    radius2=1.-.5*(Mathf.sqrt(k*k+32.*v)-k)
  }
  // Reuse the horizontal part of the squared distance for each row.
  const limit=min(x1,x0+((SKY-SCRATCH)>>2))
  if(ASC_FEATURE_SIMD)for(let col=x0;col+4<=limit;col+=4){
    const dx=f32x4.mul(span4(f32(col)+.5-x,1.),float4(scale))
    store<v128>(SCRATCH+((col-x0)<<2),f32x4.mul(dx,dx))
  }
  for(let j=y0;j<y1;j++){
    const dy:f32=(f32(j)+.5-y)/ry,dy2=dy*dy
    // Skip the corners without changing the SIMD alignment or moving
    // the scalar tail. Pad both ends for rounding at the silhouette.
    if(dy2>=radius2)continue
    const radius:f32=rx*Mathf.sqrt(radius2-dy2)
    const start=x0+max(0,(rounded(x-radius)-2-x0)&~3)
    const end=min(x1,x0+((rounded(x+radius)+5-x0)&~3))
    let col=start,i=j*width+start
    if(ASC_FEATURE_SIMD)for(;col+4<=min(end,limit);col+=4,i+=4){
      const z=v128.load(DEPTH+i*4),visible=f32x4.le(z,float4(q))
      if(!v128.any_true(visible))continue
      const dx2=v128.load(SCRATCH+((col-x0)<<2))
      const r=f32x4.add(dx2,float4(dy2))
      const e=f32x4.pmax(float4(0.),f32x4.sub(float4(1.),r))
      if(!v128.any_true(e))continue
      const fall=f32x4.div(f32x4.mul(e,e),f32x4.add(float4(1.),f32x4.mul(float4(7.),r)))
      const soft=f32x4.pmin(float4(1.),f32x4.mul(f32x4.sub(float4(q),z),float4(softness)))
      const edge=v128.and(visible,softness==0.?float4(1.):soft)
      const lens=mask?f32x4.convert_i32x4_s(i32x4.extend_low_i16x8_u(i16x8.extend_low_i8x16_u(v128.load32_zero(mask+i)))):float4(255.)
      const level=f32x4.mul(f32x4.mul(fall,edge),lens)
      const c=v128.load(RGB+i*4)
      const a=f32x4.add(unpackChannel4(c),f32x4.mul(level,float4(red)))
      const b=f32x4.add(unpackChannel4(i32x4.shr_u(c,8)),f32x4.mul(level,float4(green)))
      const d=f32x4.add(unpackChannel4(i32x4.shr_u(c,16)),f32x4.mul(level,float4(blue)))
      store<v128>(RGB+i*4,v128.bitselect(exposed4(a,b,d),c,f32x4.gt(level,float4(0.))))
    }
    for(;col<end;col++,i++){
      const z=load<f32>(DEPTH+i*4)
      if(z>q)continue
      const dx:f32=(f32(col)+.5-x)*scale,r=dx*dx+dy2
      if(r>=1.)continue
      const edge:f32=softness==0.?1.:min<f32>(1.,(q-z)*softness)
      const level:f32=(1.-r)*(1.-r)/(1.+7.*r)*edge*(mask?f32(load<u8>(mask+i)):255.)
      const c=load<u32>(RGB+i*4)
      store<u32>(RGB+i*4,exposed(f32(c&255)+level*red,f32((c>>8)&255)+level*green,f32((c>>16)&255)+level*blue))
    }
  }
}
// One 16-bit lane per channel. The rounded blend is in [0, 255*256+128]
// for weights 0..256, so wrapping the intermediate product is exact.
@inline function firePair4(a:v128,b:v128,t:v128):v128{
  const mask=int4(0xff00ff),rb=v128.and(a,mask)
  const r=i16x8.mul(i16x8.sub(v128.and(b,mask),rb),t)
  return i16x8.shr_u(i16x8.add(i16x8.shl(rb,8),i16x8.add(r,int4(0x800080))),8)
}
@inline function fireBlend4(a:v128,b:v128,t:v128):v128{
  const rb=firePair4(a,b,t)
  const ga=i16x8.shr_u(a,8)
  const g=i16x8.mul(i16x8.sub(i16x8.shr_u(b,8),ga),t)
  const green=i16x8.add(i16x8.shl(ga,8),i16x8.add(g,int4(0x800080)))
  return v128.or(rb,v128.and(green,int4(0xff00ff00)))
}
@inline function fireOver4(c:v128,through:v128,texel:v128,gain:f32,factor:v128):v128{
  return f32x4.add(f32x4.mul(unpackChannel4(c),through),f32x4.mul(f32x4.mul(texel,float4(gain)),factor))
}

// A streak uses the same instance buffer as the flame quads. Resolve
// its narrow footprint analytically so diagonal lines stay smooth in
// both kernels. All channels are additive, including through the optics.
function fireStreak(p:i32,x:f32,y:f32,dx:f32,dy:f32,q:f32,mask:i32):void{
  const radius=load<f32>(p+28)
  const rx:f32=abs(dx)*.5+radius,ry:f32=abs(dy)*.5+radius
  const x0=sampleFloor(Mathf.ceil(x-rx-.5)),x1=min(width,sampleFloor(Mathf.ceil(x+rx-.5)))
  const y0=sampleFloor(Mathf.ceil(y-ry-.5)),y1=min(height,sampleFloor(Mathf.ceil(y+ry-.5)))
  const rate:f32=1./(dx*dx+dy*dy+.000001),inv:f32=1./(radius*radius)
  const power=load<f32>(p+24),r=load<f32>(p+32)*power,g=load<f32>(p+36)*power
  const b=load<f32>(p+40)*power,soft=load<f32>(p+44)
  for(let j=y0;j<y1;j++){
    const v:f32=f32(j)+.5-y
    for(let col=x0,k=j*width+x0;col<x1;col++,k++){
      const z=load<f32>(DEPTH+k*4)
      if(z>=q)continue
      const u:f32=f32(col)+.5-x
      const a=min<f32>(.5,max<f32>(-.5,(u*dx+v*dy)*rate))
      const ex=u-a*dx,ey=v-a*dy,d=(ex*ex+ey*ey)*inv
      if(d>=1.)continue
      const edge=min<f32>(1.,(q-z)*soft)
      const level:f32=(1.-d)*(1.-d)*(.63+.74*a)/(1.+21.*d)*edge*(mask?f32(load<u8>(mask+k)):255.)
      const c=load<u32>(RGB+k*4)
      store<u32>(RGB+k*4,exposed(f32(c&255)+level*r,f32((c>>8)&255)+level*g,f32((c>>16)&255)+level*b))
    }
  }
}

export function fireParticles(atlas:i32,instances:i32,count:i32,mask:i32,ranges:i32,opaque:bool,high:bool):void{
  for(let p=instances;p<instances+count*48;p+=48){
    const x=load<f32>(p),y=load<f32>(p+4),rx=load<f32>(p+8),ry=load<f32>(p+12)
    const q=load<f32>(p+16),id=rounded(load<f32>(p+20))
    if(id==62){
      fireStreak(p,x,y,rx,ry,q,mask)
      continue
    }
    const x0=sampleFloor(Mathf.ceil(x-rx-.5)),x1=min(width,sampleFloor(Mathf.ceil(x+rx-.5)))
    const y0=sampleFloor(Mathf.ceil(y-ry-.5)),y1=min(height,sampleFloor(Mathf.ceil(y+ry-.5)))
    const src=atlas+((id&7)<<9)+((id>>3)<<19),du:f32=63.5/rx,dv:f32=63.5/ry
    const opacity=load<f32>(p+24),cover:f32=(1.-load<f32>(p+28))*opacity/255.
    const red=load<f32>(p+32)*opacity,green=load<f32>(p+36)*opacity,blue=load<f32>(p+40)*opacity
    const softness=load<f32>(p+44)
    // Only Basic smoke and the shared sparks have equal RGB. High smoke
    // has warmer upper edges and cool shadows, so retain all channels.
    const grey=id==57||(!high&&id>=48&&id<56)
    if(id==56){
      fireGlow(x,y,rx,ry,q,softness,mask,x0,x1,y0,y1,red,green,blue,opaque)
      continue
    }
    // A cropped scanline still starts on one of the same four-column
    // groups. Cache its atlas offsets and interpolation weights once per
    // sprite. Oversized targets can finish the row with the scalar tail.
    const limit=min(x1,x0+((SKY-SCRATCH)>>3))
    if(ASC_FEATURE_SIMD)for(let col=x0;col+4<=limit;col+=4){
      const a=SCRATCH+((col-x0)<<3)
      const coord=f32x4.sub(span4(f32(col)+.5,1.),float4(x))
      const u=f32x4.add(float4(63.5),f32x4.mul(coord,float4(du)))
      const iu=bounded4(i32x4.trunc_sat_f32x4_s(u),126)
      store<v128>(a,i32x4.shl(iu,2))
      const weight=round4(f32x4.mul(f32x4.sub(u,f32x4.convert_i32x4_s(iu)),float4(256.)))
      // Duplicate each weight into both channel lanes of its pixel.
      store<v128>(a+16,i16x8.shuffle(weight,weight,0,0,2,2,4,4,6,6))
    }
    // Reuse the horizontal interpolation where several screen rows
    // share a source row. Cache only four-pixel groups that passed the
    // depth test. All spans start at a multiple of four relative to x0.
    // Per four pixels, use one row index and two RGBA-sized vectors.
    // Leave eight bytes per column for the offsets and weights above.
    const span=(x1-x0+3)&~3
    const cache=ASC_FEATURE_SIMD&&ry>106.&&span>28&&span<=(SKY-SCRATCH)/17
    const stride=span<<2,rows=SCRATCH+(span<<3),pairs=rows+span
    if(cache)memory.fill(rows,255,span)
    for(let j=y0;j<y1;j++){
      const v:f32=63.5+(f32(j)+.5-y)*dv,iv=min(126,sampleFloor(v))
      const row=src+(iv<<12),t=rounded((v-f32(iv))*256.)
      let start=x0,end=x1
      // Preserve the original group boundaries when cropping by atlas
      // coverage. Leave a conservative two-pixel margin at each edge.
      if(ranges){
        const span=ranges+((id*128+iv)<<1)
        const lo=i32(load<u8>(span)),hi=i32(load<u8>(span+1))
        if(!hi)continue
        const radius:f32=rx/63.5
        const a=rounded((f32(lo)-63.5)*radius+x)-2
        const b=rounded((f32(hi)-63.5)*radius+x)+2
        start=x0+max(0,(a-x0)&~3)
        end=min(x1,x0+((b+3-x0)&~3))
      }
      let col=start,k=j*width+start
      if(ASC_FEATURE_SIMD)for(;col+4<=min(end,limit);col+=4,k+=4){
        const i=k<<2
        const z=v128.load(DEPTH+i),visible=f32x4.le(z,float4(q))
        if(!v128.any_true(visible))continue
        const column=col-x0,slot=pairs+column*4
        let top:v128,bottom:v128
        if(cache&&load<i32>(rows+column)==iv){
          top=v128.load(slot)
          bottom=v128.load(slot+stride)
        }else{
          const uv=SCRATCH+((col-x0)<<3)
          const at=i32x4.add(int4(row),v128.load(uv)),s=v128.load(uv+16)
          // Fetch each horizontal pair with one load and deinterleave.
          const a0=i32x4.extract_lane(at,0),a1=i32x4.extract_lane(at,1)
          const a2=i32x4.extract_lane(at,2),a3=i32x4.extract_lane(at,3)
          const topA=v128.load64_lane(a1,v128.load64_zero(a0),1)
          const topB=v128.load64_lane(a3,v128.load64_zero(a2),1)
          const bottomA=v128.load64_lane(a1+4096,v128.load64_zero(a0+4096),1)
          const bottomB=v128.load64_lane(a3+4096,v128.load64_zero(a2+4096),1)
          const left=i32x4.shuffle(topA,topB,0,2,4,6),right=i32x4.shuffle(topA,topB,1,3,5,7)
          const lowLeft=i32x4.shuffle(bottomA,bottomB,0,2,4,6),lowRight=i32x4.shuffle(bottomA,bottomB,1,3,5,7)
          if(!cache&&!v128.any_true(v128.or(v128.or(left,right),v128.or(lowLeft,lowRight))))continue
          if(grey){
            top=firePair4(i32x4.shr_u(left,8),i32x4.shr_u(right,8),s)
            bottom=firePair4(i32x4.shr_u(lowLeft,8),i32x4.shr_u(lowRight,8),s)
          }else{
            top=fireBlend4(left,right,s)
            bottom=fireBlend4(lowLeft,lowRight,s)
          }
          if(cache){
            store<i32>(rows+column,iv)
            v128.store(slot,top)
            v128.store(slot+stride,bottom)
          }
        }
        const mix=i16x8.splat(i16(t))
        let texel:v128
        if(grey){
          const value=firePair4(top,bottom,mix)
          texel=v128.or(v128.and(value,int4(255)),i32x4.shl(v128.and(value,int4(0xff0000)),8))
        }else texel=fireBlend4(top,bottom,mix)
        const alpha=f32x4.convert_i32x4_s(i32x4.shr_u(texel,24))
        const soft=f32x4.pmin(float4(1.),f32x4.mul(f32x4.sub(float4(q),z),float4(softness)))
        const edge=v128.and(visible,softness==0.?float4(1.):soft)
        const through=f32x4.sub(float4(1.),f32x4.mul(f32x4.mul(alpha,float4(cover)),edge))
        let factor=edge
        if(mask){
          const mask4=i32x4.extend_low_i16x8_u(i16x8.extend_low_i8x16_u(v128.load32_zero(mask+k)))
          factor=f32x4.div(f32x4.mul(edge,f32x4.convert_i32x4_s(mask4)),float4(255.))
        }
        const color=v128.load(RGB+i)
        const r=unpackChannel4(texel)
        const g=mask||grey?r:unpackChannel4(i32x4.shr_u(texel,8))
        const b=mask||grey?r:unpackChannel4(i32x4.shr_u(texel,16))
        const out=exposed4(fireOver4(color,through,r,red,factor),
          fireOver4(i32x4.shr_u(color,8),through,g,green,factor),
          fireOver4(i32x4.shr_u(color,16),through,b,blue,factor))
        store<v128>(RGB+i,v128.bitselect(out,color,v128.and(visible,i32x4.ne(texel,int4(0)))))
      }
      for(;col<end;col++,k++){
        const i=k<<2
        if(load<f32>(DEPTH+i)>q)continue
        const u:f32=63.5+(f32(col)+.5-x)*du
        const iu=min(126,sampleFloor(u)),at=row+(iu<<2),s=rounded((u-f32(iu))*256.)
        const top=fireBlend(load<u32>(at),load<u32>(at+4),s)
        const bottom=fireBlend(load<u32>(at+4096),load<u32>(at+4100),s)
        const texel=fireBlend(top,bottom,t),alpha=texel>>24
        if(!alpha)continue
        const edge:f32=softness==0.?1.:min<f32>(1.,(q-load<f32>(DEPTH+i))*softness)
        const c=load<u32>(RGB+i),through:f32=1.-f32(alpha)*cover*edge,r=f32(texel&255)
        const factor:f32=mask?edge*f32(load<u8>(mask+k))/255.:edge
        const g=mask?r:f32((texel>>8)&255),b=mask?r:f32((texel>>16)&255)
        store<u32>(RGB+i,exposed(f32(c&255)*through+r*red*factor,
          f32((c>>8)&255)*through+g*green*factor,f32((c>>16)&255)*through+b*blue*factor))
      }
    }
  }
}
