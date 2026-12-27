// AssemblyScript inner loop. Addresses are offsets into this module's own
// linear memory. One region per texture followed by RGBA and inverse depth.
const SKY:i32=65536
const PINE:i32=SKY+2048*2048*4
const COVER:i32=PINE+1024*1024*4
const GRASS:i32=COVER+1024*1024*4
const TUFT:i32=GRASS+512*512*4
const SURFACE:i32=TUFT+256*256*4
const SCRUB:i32=SURFACE+9*512*512*4
const FIR_HALF:i32=SCRUB+512*512*4
const FIR_QUARTER:i32=FIR_HALF+512*512*4
const FIR_EIGHTH:i32=FIR_QUARTER+256*256*4
const TURF_HALF:i32=FIR_EIGHTH+128*128*4
const TURF_QUARTER:i32=TURF_HALF+256*256*4
// The six field atlas pages follow the scenery mip chains. Keep their
// mipmaps independent so a receding face never samples the next uniform.
const FIELD:i32=TURF_QUARTER+128*128*4
const FIELD_MIP:i32=FIELD+6*512*512*4
const PAGE_MIP:i32=(256*256+128*128+64*64+32*32)*4
const RGB:i32=FIELD_MIP+6*PAGE_MIP
let fieldReady:bool=false
export function fieldAddress():i32{return FIELD}
export function prepareField():void{
  for(let layer=0;layer<6;layer++){
    let src=FIELD+(layer<<20),dst=FIELD_MIP+layer*PAGE_MIP
    for(let n=256;n>=32;n>>=1){
      mip(src,dst,n,false)
      src=dst;dst+=n*n*4
    }
  }
  fieldReady=true
}
let DEPTH:i32=0
let width:i32=0
let height:i32=0
let haze:u32=0
let ready:bool=false
let focal:f32=400
export function materials(v:bool):void{ready=v}
export function init(w:i32,h:i32):i32{
  width=w;height=h;DEPTH=RGB+4*w*h
  let pages:i32=((DEPTH+w*h*4+65535)>>16)-memory.size()
  if(pages>0)memory.grow(pages)
  return RGB
}
export function tint(t:u32):void{haze=t}
@inline function mix(a:u32,b:u32,t:u32):u32{
  // Distribute the 256 term so each packed channel pair needs one multiply.
  const rb=a&0xff00ff,g=a&0xff00
  return 0xff000000|((((rb<<8)+((b&0xff00ff)-rb)*t)>>8)&0xff00ff)|((((g<<8)+((b&0xff00)-g)*t)>>8)&0xff00)
}
@inline function dim(col:u32,k:u32):u32{
  return 0xff000000|((((col&0xff00ff)*k)>>8)&0xff00ff)|((((col&0xff00)*k)>>8)&0xff00)
}
// Adding 1.5 * 2^23 rounds a bounded float to an integer in the low mantissa
// bits. All inputs here are screen or texture coordinates well within 2^22.
@inline function rounded(q:f32):i32{
  return reinterpret<i32>(q+12582912.)-0x4b400000
}

// Downsample cutouts using only covered samples. Averaging in transparent
// black would put dark fringes on the tree silhouettes.
function mip(from:i32,to:i32,size:i32,cutout:bool):void{
  for(let row=0;row<size;row++)for(let x=0;x<size;x++){
    const i=from+row*size*16+x*8,j=i+size*8
    const a=load<u32>(i),b=load<u32>(i+4),c=load<u32>(j),d=load<u32>(j+4)
    const n=cutout?u32(a!=0)+u32(b!=0)+u32(c!=0)+u32(d!=0):4
    let color:u32=0
    if(n>=2){
      const r=((a&255)+(b&255)+(c&255)+(d&255))/n
      const g=(((a>>8)&255)+((b>>8)&255)+((c>>8)&255)+((d>>8)&255))/n
      const bl=(((a>>16)&255)+((b>>16)&255)+((c>>16)&255)+((d>>16)&255))/n
      color=0xff000000|(bl<<16)|(g<<8)|r
    }
    store<u32>(to+(row*size+x)*4,color)
  }
}
// Convert once at texture upload instead of decoding every sampled pixel.
export function prepare(id:i32,ao:bool):void{
  if(id==2){
    for(let i=COVER;i<GRASS;i+=4){
      const k=load<u32>(i),road=k&255,sun=k>>8&255,ambient=ao?k>>16&255:255
      const light=((110+sun*115/255)*(166+ambient*90/255))>>8
      store<u32>(i,(road>10?road*205>>8:0)|(light<<8)|(sun<<16)|(ambient<<24))
    }
  }
  if(id==1||id==4||id==6){
    const stop=id==1?COVER:id==4?SURFACE:FIR_HALF
    const lighting:u32=id==1?205:id==4?162:192
    for(let i=id==1?PINE:id==4?TUFT:SCRUB;i<stop;i+=4){
      const c=load<u32>(i)
      store<u32>(i,c>>24<105?0:dim(c,lighting))
    }
    if(id==1){
      mip(PINE,FIR_HALF,512,true)
      mip(FIR_HALF,FIR_QUARTER,256,true)
      mip(FIR_QUARTER,FIR_EIGHTH,128,true)
    }
  }
  if(id==3){
    mip(GRASS,TURF_HALF,256,false)
    mip(TURF_HALF,TURF_QUARTER,128,false)
  }
  if(id==5){
    // Convert photo luminance to a multiplier around each layer's measured
    // mean. The freed high half of each RGB layer holds two smaller mipmaps.
    for(let j=0;j<7;j++){
      const addr=SURFACE+(j<<20)
      const mean=<i32>load<u8>(4256+j)
      for(let i=0;i<262144;i++){
        const rgb=load<u32>(addr+(i<<2))
        const y=<i32>((rgb&255)*54+(rgb>>8&255)*183+(rgb>>16&255)*19)
        store<u16>(addr+(i<<1),min(480,max(55,y/mean)))
      }
      let base=addr
      for(let size=256;size>=128;size>>=1){
        const next=base+size*size*8
        for(let y=0;y<size;y++)for(let x=0;x<size;x++){
          const i=base+y*size*8+x*4,j=i+size*4
          const total=<i32>load<u16>(i)+load<u16>(i+2)+load<u16>(j)+load<u16>(j+2)
          store<u16>(next+((y*size+x)<<1),total>>2)
        }
        base=next
      }
    }
  }
}
export function backdrop(inclination:f32,scale:f32,yaw:f32):void{
  const cx:f32=f32(width)*.5,cy:f32=f32(height)*.5
  // Scratch storage in the first page, above the module's constants.
  // Separate U indices and V scales allow consecutive four-column loads.
  const coords=8192,factors=coords+width*4
  for(let x:i32=0;x<width;++x){
    const dx:f32=(f32(x)-cx)/scale
    const angle:f32=(yaw+Mathf.atan(dx))*.15915494+.24
    const u:f32=1.-Mathf.abs((angle-Mathf.floor(angle))*2.-1.)
    store<i32>(coords+4*x,min(2047,i32(u*2047.)))
    store<f32>(factors+4*x,2190.29/Mathf.sqrt(1.+dx*dx))
  }
  for(let y:i32=0;y<height;++y){
    const el:f32=Mathf.atan((cy-f32(y))/scale)+inclination
    const sky=el>=-.22
    let i=0,row=y*width*4
    if(ASC_FEATURE_SIMD){
      for(;i+16<=4*width;i+=16){
        const empty=i32x4.eq(v128.load(DEPTH+row+i),int4(0))
        if(!v128.any_true(empty))continue
        let col=int4(0xff7a837d)
        if(sky){
          const v=v128.load(factors+i)
          const j=bounded4(round4(f32x4.sub(float4(1813.142),f32x4.mul(float4(el),v))),2047)
          col=sample4(texel4(SKY,v128.load(coords+i),j,11))
        }
        v128.store(RGB+row+i,v128.bitselect(col,v128.load(RGB+row+i),empty))
      }
    }
    for(;i<width*4;i+=4){
      const offset=row+i
      if(load<f32>(DEPTH+offset)>0)continue
      if(!sky){store<u32>(RGB+offset,0xff7a837d);continue}
      const v:f32=load<f32>(factors+i)
      const j:i32=min(2047,max(0,rounded(1813.142-el*v)))
      const col:u32=load<u32>(SKY+((j*2048+load<i32>(coords+i))<<2))
      store<u32>(RGB+offset,col)
    }
  }
}

@inline function surface(mode:i32,color:u32,z:f32,u:f32,v:f32):u32{
  const detail=z<.091?2:z<.25?1:0
  const side=512>>detail
  const page=SURFACE+((mode-6)<<20)+(detail==2?655360:detail==1?524288:0)
  const s=f32(side)/z
  const strength=detail<2?218:min(218,max(0,rounded(420.-s*.109375)))
  const x=rounded(u*s)&(side-1),t=rounded(v*s)&(side-1)
  const delta=((<i32>load<u16>(page+((t*side+x)<<1))-256)*strength)>>8
  return delta>0?mix(color,0xffcadce6,delta>>1):dim(color,256+delta)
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
    const top=max(y0,min(a,b)),bottom=min(y1,max(a,b))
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
  for(let y=y0;y<y1;y++){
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
  const u=i32x4.sub(int4(256),t)
  return rgb4(i32x4.add(mul4(a,u,0xff00ff),mul4(b,t,0xff00ff)),i32x4.add(mul4(a,u,0xff00),mul4(b,t,0xff00)))
}
@inline function dim4(a:v128,t:v128):v128{return rgb4(mul4(a,t,0xff00ff),mul4(a,t,0xff00))}
@inline function texel4(tex:i32,x:v128,y:v128,logSize:i32):v128{
  return i32x4.add(int4(tex),i32x4.shl(i32x4.add(i32x4.shl(y,logSize),x),2))
}
@inline function mirror4(a:v128):v128{
  // Sign-extend bit 9 to flip every other 512-texel repeat.
  return v128.and(v128.xor(a,i32x4.shr_s(i32x4.shl(a,22),31)),int4(511))
}
@inline function field4(q:v128,u:v128,v:v128):v128{
  const d=f32x4.div(float4(1),q), scale=f32x4.mul(float4(83.59184),d)
  const x=round4(f32x4.mul(u,scale)),t=round4(f32x4.mul(v,scale))
  const sx=mirror4(x),sz=mirror4(t)
  const near=texel4(GRASS,sx,sz,9)
  const medium=texel4(TURF_HALF,i32x4.shr_u(sx,1),i32x4.shr_u(sz,1),8)
  const far=texel4(TURF_QUARTER,i32x4.shr_u(sx,2),i32x4.shr_u(sz,2),7)
  let col=sample4(v128.bitselect(near,v128.bitselect(medium,far,f32x4.lt(d,float4(14))),f32x4.lt(d,float4(6))))
  const mx=bounded4(i32x4.add(int4(512),i32x4.shr_s(x,4)),1023)
  const mz=bounded4(i32x4.add(int4(512),i32x4.shr_s(t,4)),1023)
  const mask=sample4(texel4(COVER,mx,mz,10))
  const brightness=v128.and(i32x4.shr_u(mask,8),int4(255)),road=v128.and(mask,int4(255))
  if(v128.any_true(f32x4.gt(d,float4(16)))){
    const farFade=bounded4(round4(f32x4.mul(f32x4.sub(d,float4(16)),float4(5))),212)
    col=mix4(col,int4(0xff485b59),farFade)
  }
  if(v128.any_true(road)){
    let path=int4(0xff526a84)
    if(ready){
      const tile=i32x4.add(near,int4(SURFACE+7*1048576-GRASS))
      const amount=bounded4(i32x4.shl(i32x4.sub(road,int4(32)),1),256)
      path=mix4(sample4(i32x4.add(tile,int4(1048576))),sample4(tile),amount)
    }
    col=mix4(col,path,road)
  }
  const fog=bounded4(round4(f32x4.mul(f32x4.sub(d,float4(4)),float4(.97))),176)
  return mix4(dim4(col,brightness),int4(haze),fog)
}
@inline function surface4(q:v128,u:v128,v:v128,mode:i32,color:u32):v128{
  const near=f32x4.ge(q,float4(.25)), far=f32x4.lt(q,float4(.091))
  const side=v128.bitselect(int4(512),v128.bitselect(int4(128),int4(256),far),near)
  const offset=v128.bitselect(int4(0),v128.bitselect(int4(655360),int4(524288),far),near)
  const scale=f32x4.div(f32x4.convert_i32x4_s(side),q)
  const mask=i32x4.sub(side,int4(1))
  const x=v128.and(round4(f32x4.mul(u,scale)),mask),t=v128.and(round4(f32x4.mul(v,scale)),mask)
  const page=i32x4.add(offset,int4(SURFACE+((mode-6)<<20)))
  const addr=i32x4.add(page,i32x4.shl(i32x4.add(i32x4.mul(t,side),x),1))
  // A packed mip ends inside its reserved 1 MiB page. Even its final
  // 16-bit texel can be loaded as a word and masked.
  const lum=v128.and(sample4(addr),int4(65535))
  let strength=int4(218)
  if(v128.any_true(far))strength=v128.bitselect(bounded4(round4(f32x4.sub(float4(420),f32x4.mul(scale,float4(.109375)))),218),int4(218),far)
  const delta=i32x4.shr_s(i32x4.mul(i32x4.sub(lum,int4(256)),strength),8)
  // Positive deltas mix toward the highlight, negative deltas only dim.
  const add=i32x4.shr_u(i32x4.max_s(delta,int4(0)),1)
  const mul=i32x4.sub(i32x4.add(int4(256),i32x4.min_s(delta,int4(0))),add)
  return rgb4(i32x4.add(mul4(int4(color),mul,0xff00ff),i32x4.mul(int4(0xca00e6),add)),
              i32x4.add(mul4(int4(color),mul,0xff00),i32x4.mul(int4(0xdc00),add)))
}
@inline function leaves4(q:v128,u:v128,v:v128,tex:i32,side:i32):v128{
  const mul=f32x4.div(float4(f32(side)),q)
  const x=bounded4(round4(f32x4.mul(u,mul)),side)
  const y=bounded4(round4(f32x4.sub(float4(f32(side)),f32x4.mul(v,mul))),side)
  return sample4(i32x4.add(int4(tex),i32x4.shl(i32x4.add(i32x4.mul(y,int4(side+1)),x),2)))
}
@inline function dot4(x:v128,y:v128,z:v128,a:f32,b:f32,c:f32,d:f32):v128{
  const xy=f32x4.add(f32x4.mul(float4(a),x),f32x4.mul(float4(b),y))
  return f32x4.add(f32x4.add(xy,f32x4.mul(float4(c),z)),float4(d))
}

// Interpolate display-space vertex lighting across cloth and skin instead
// of assigning a whole triangle the first corner's colour. The channel
// weights use 128 for white, leaving room for sunlit fabric above unity.
@inline function illuminate(tex:u32,r:f32,g:f32,b:f32):u32{
  const red=min<u32>(255,((tex&255)*u32(r))>>7)
  const green=min<u32>(255,((tex>>8&255)*u32(g))>>7)
  const blue=min<u32>(255,((tex>>16&255)*u32(b))>>7)
  return 0xff000000|red|(green<<8)|(blue<<16)
}

function dressed(layer:i32,ca:u32,cb:u32,cc:u32,
    ax:f32,ay:f32,az:f32,au:f32,av:f32,bx:f32,by:f32,bz:f32,bu:f32,bv:f32,
    cx:f32,cy:f32,cz:f32,cu:f32,cv:f32,area:f32,fog:u32):void{
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const y0=max(0,min(iy,min(jy,ky))),y1=min(height,max(iy,max(jy,ky)))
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
  const textured=layer>=0&&layer<6&&fieldReady
  let page:i32=0,size:i32=1
  let swatch:u32=0xffffffff
  if(textured){
    // Estimate the UV footprint from the local gradients at vertex A.
    const d:f32=1./az
    const footprint=max(max(Mathf.abs(dudx-au*d*dzdx),Mathf.abs(dudy-au*d*dzdy)),
      max(Mathf.abs(dvdx-av*d*dzdx),Mathf.abs(dvdy-av*d*dzdy)))*d*512.
    const shift=footprint<1.8?0:footprint<3.6?1:footprint<7.2?2:footprint<14.4?3:4
    size=512>>shift
    page=shift==0?FIELD+(layer<<20):FIELD_MIP+layer*PAGE_MIP+
         (shift==1?0:shift==2?262144:shift==3?327680:344064)
  }else if(layer>=0){
    swatch=layer==0?0xff49695c:layer==1?0xff585e50:layer==2?0xff4e6881:
      layer==3?0xff5c7aa9:layer==4?0xff3b524f:0xffe8e8e8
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
    for(let i=(y*width+left)<<2;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx,r+=rx,g+=gx,blue+=bxStep){
      if(z<=load<f32>(DEPTH+i))continue
      if(textured){
        const scale=f32(size)/z
        const s=min(size-1,max(0,i32(u*scale))),t=min(size-1,max(0,i32(v*scale)))
        swatch=load<u32>(page+((s+t*size)<<2))
      }
      const color=illuminate(swatch,r,g,blue)
      store<f32>(DEPTH+i,z)
      store<u32>(RGB+i,fog?mix(color,haze,fog):color)
    }
  }
}

export function triangle(mode:i32,color:u32, ax:f32,ay:f32,az:f32,au:f32,av:f32, bx:f32,by:f32,bz:f32,bu:f32,bv:f32, cx:f32,cy:f32,cz:f32,cu:f32,cv:f32):void{
  const iy=rounded(ay),jy=rounded(by),ky=rounded(cy)
  const y0=max(0,min(iy,min(jy,ky))),y1=min(height,max(iy,max(jy,ky)))
  if(y0>=y1)return
  const dx1:f32=bx-ax,dx2:f32=cx-ax,dy1:f32=by-ay,dy2:f32=cy-ay,area:f32=dx1*dy2-dy1*dx2
  if(Mathf.abs(area)<.1)return
  if(mode>=16){
    // Only near-plane clipped triangles enter here from the JS wrapper.
    const tint=(color&0xfefefe)>>1
    dressed(mode-17,tint,tint,tint,ax,ay,az,au,av,bx,by,bz,bu,bv,cx,cy,cz,cu,cv,area,0)
    return
  }
  const inv:f32=1./area
  const dzdx:f32=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy:f32=((cz-az)*dx1-(bz-az)*dx2)*inv
  const dudx:f32=((bu-au)*dy2-(cu-au)*dy1)*inv,dudy:f32=((cu-au)*dx1-(bu-au)*dx2)*inv
  const dvdx:f32=((bv-av)*dy2-(cv-av)*dy1)*inv,dvdy:f32=((cv-av)*dx1-(bv-av)*dx2)*inv
  if(mode>=6&&mode<13&&y1-y0>6&&
      columns(color,ax,ay,az,bx,by,cx,cy,y0,y1,dzdx,dzdy,mode,au,av,dudx,dudy,dvdx,dvdy))return
  const sx1:f32=dx1/dy1,sx2:f32=dx2/dy2,sx3:f32=(cx-bx)/(cy-by)
  const pixels=focal*az
  const texSide:i32=mode==2?(pixels>32?1023:pixels>16?511:pixels>8?255:127):mode==15?511:255
  const fog:u32=(mode==2||mode==15)?min<u32>(148,u32(3.3/(az+bz+cz+.001))):0
  const tex:i32=mode==2?(texSide==1023?PINE:texSide==511?FIR_HALF:texSide==255?FIR_QUARTER:FIR_EIGHTH):mode==15?SCRUB:TUFT
  for(let y:i32=y0;y<y1;y++){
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
    if(ASC_FEATURE_SIMD&&mode&&mode!=4&&mode!=5&&i+16<=stop){
      let zz=span4(z,dzdx),uu=span4(u,dudx),vv=span4(v,dvdx)
      const stepZ=float4(4*dzdx),stepU=float4(4*dudx),stepV=float4(4*dvdx)
      for(;i+16<=stop;i+=16,zz=f32x4.add(zz,stepZ),uu=f32x4.add(uu,stepU),vv=f32x4.add(vv,stepV)){
        const prev=v128.load(DEPTH+i)
        let pass=f32x4.gt(zz,prev)
        // Skip the entire shader for a hidden group. Mask partial groups
        // again after alpha testing so transparent leaves never write depth.
        if(!v128.any_true(pass))continue
        let out:v128
        if(mode==1)out=field4(zz,uu,vv)
        else if(mode==2||mode==3||mode==15){
          out=leaves4(zz,uu,vv,tex,texSide)
          pass=v128.and(pass,i32x4.ne(out,int4(0)))
          if(!v128.any_true(pass))continue
          if(fog)out=mix4(out,int4(haze),int4(fog))
        }else out=surface4(zz,uu,vv,mode,color)
        v128.store(DEPTH+i,v128.bitselect(zz,prev,pass))
        v128.store(RGB+i,v128.bitselect(out,v128.load(RGB+i),pass))
      }
      z=f32x4.extract_lane(zz,0);u=f32x4.extract_lane(uu,0);v=f32x4.extract_lane(vv,0)
    }
    if(mode==0){
      for(;i<stop;i+=4,z+=dzdx)if(z>load<f32>(DEPTH+i)){store<f32>(DEPTH+i,z);store<u32>(RGB+i,color)}
    }else if(mode==2||mode==3||mode==15){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const mult:f32=f32(texSide)/z
        const sx:i32=max(0,min(texSide,rounded(u*mult))),sy:i32=max(0,min(texSide,rounded(f32(texSide)-v*mult)))
        const src:u32=load<u32>(tex+((sy*(texSide+1)+sx)<<2))
        if(!src)continue
        store<f32>(DEPTH+i,z);store<u32>(RGB+i,fog?mix(src,haze,fog):src)
      }
    }else if(mode==1){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const d:f32=1./z,scale:f32=83.59184*d
        const x=rounded(u*scale),t=rounded(v*scale)
        const sx=(x^(-((x>>9)&1)))&511,sz=(t^(-((t>>9)&1)))&511
        const index=(sz<<9)+sx
        const field=d<6?load<u32>(GRASS+(index<<2)):d<14?load<u32>(TURF_HALF+((((sz>>1)<<8)+(sx>>1))<<2)):load<u32>(TURF_QUARTER+((((sz>>2)<<7)+(sx>>2))<<2))
        const mx=max(0,min(512+(x>>4),1023)),mz=max(0,min(512+(t>>4),1023))
        const k=load<u32>(COVER+(((mz<<10)+mx)<<2))
        const brightness:u32=k>>8&255,road:u32=k&255
        let c:u32=field
        if(d>16)c=mix(c,0xff485b59,min<u32>(rounded((d-16.)*5.),212))
        if(road){
          let path:u32=0xff526a84
          if(ready){
            const tile=SURFACE+((7*262144+index)<<2)
            const amount=min<i32>(256,max<i32>(0,(i32(road)-32)*2))
            path=mix(load<u32>(tile+1048576),load<u32>(tile),amount)
          }
          c=mix(c,path,road)
        }
        c=dim(c,brightness)
        store<u32>(RGB+i,mix(c,haze,min<u32>(176,rounded(max<f32>(0,(d-4.)*.97)))))
        store<f32>(DEPTH+i,z)
      }
    }else if(mode>=6){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const lit=surface(mode,color,z,u,v)
        store<f32>(DEPTH+i,z);store<u32>(RGB+i,lit)
      }
    }else if(mode==5){
      for(;i<stop;i+=4,z+=dzdx)if(z>load<f32>(DEPTH+i))store<u32>(RGB+i,mix(load<u32>(RGB+i),color,23))
    }else if(mode==4){
      for(;i<stop;i+=4,z+=dzdx,u+=dudx,v+=dvdx){
        if(z<=load<f32>(DEPTH+i))continue
        const xx:f32=u/z-.5,yy:f32=v/z-.5,t:f32=xx*xx+yy*yy
        if(t<.25)store<u32>(RGB+i,dim(load<u32>(RGB+i),u32(117.+t*550.)))
      }
    }
  }
}

// One cached draw buffer per mesh, a shared projection buffer at its tail.
// The CPU side owns the memory and sends only changed animation buffers.
@inline function matrix(col:i32):f32{return load<f32>(4096+(col<<2))}
@inline function surfaceColor(kind:i32,src:i32,normal:i32,gain:f32=255):u32{
  const a=load<f32>(normal),b=load<f32>(normal+4),c=load<f32>(normal+8)
  const x=matrix(16)*a+matrix(20)*b+matrix(24)*c
  const y=matrix(17)*a+matrix(21)*b+matrix(25)*c
  const z=matrix(18)*a+matrix(22)*b+matrix(26)*c
  const l:f32=max<f32>(0,kind==2?-.49*x+.76*y-.52*z:.3564*x+.1892*y-.9149*z)
  const sky:f32=(kind==2?.65:.71)+y*.19,spot:f32=.85*l*matrix(31)+.075
  const glint:f32=kind==2?4:0
  const r:u32=min<u32>(255,u32(load<f32>(src)*(sky*.84+spot)*gain+glint))
  const g:u32=min<u32>(255,u32(load<f32>(src+4)*(sky*.935+spot*.787)*gain+glint))
  const bl:u32=min<u32>(255,u32(load<f32>(src+8)*(sky*1.055+spot*.56)*gain+glint))
  return 0xff000000|(bl<<16)|(g<<8)|r
}

// Reuse the sky's scratch space while drawing large terrain and fir batches.
// Each full 16x16 tile records the farthest visible inverse depth. Empty
// pixels hold zero, so even one hole keeps a potentially visible face alive.
// Nonnegative float depths preserve their order as unsigned integers.
const TILES:i32=8192
const TILE_SHIFT:i32=4
const TILE_SIZE:i32=1<<TILE_SHIFT
function depthTiles():i32{
  const cols=width>>TILE_SHIFT,rows=height>>TILE_SHIFT
  if(cols*rows>(SKY-TILES)/4)return 0
  const stride=width<<2
  let dest=TILES
  for(let ty=0;ty<rows;ty++)for(let tx=0;tx<cols;tx++){
    let addr=DEPTH+((ty*width+tx)<<(TILE_SHIFT+2))
    let d=int4(0x7f800000)
    for(let y=0;y<TILE_SIZE;y++,addr+=stride){
      const row=i32x4.min_u(v128.load(addr),v128.load(addr,16))
      const next=i32x4.min_u(v128.load(addr,32),v128.load(addr,48))
      d=i32x4.min_u(d,i32x4.min_u(row,next))
    }
    d=i32x4.min_u(d,i32x4.shuffle(d,d,2,3,0,1))
    d=i32x4.min_u(d,i32x4.shuffle(d,d,1,0,3,2))
    store<i32>(dest,i32x4.extract_lane(d,0));dest+=4
  }
  return cols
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
    for(let x=x0;x<=x1;x++)if(load<f32>(row+(x<<2))<q)return false
  }
  return true
}

export function batch(mode:i32,kind:i32,start:i32,n:i32,length:i32,scratch:i32,near:f32,f:f32,grain:i32):i32{
  focal=f
  const uv:i32=start+n*12,indices:i32=uv+((mode==2||mode==3||mode==15)?n*8:0)
  const colors:i32=indices+length*4,clip:i32=scratch+n*24
  const m0=matrix(0),m4=matrix(4),m8=matrix(8),m12=matrix(12)
  const m1=matrix(1),m5=matrix(5),m9=matrix(9),m13=matrix(13)
  const m2=matrix(2),m6=matrix(6),m10=matrix(10),m14=matrix(14)
  const midX:f32=f32(width)*.5,midY:f32=f32(height)*.5
  let i=0
  if(ASC_FEATURE_SIMD&&mode==0){
    // Four consecutive xyz triples, transposed into lanes. The output uses
    // 16-byte blocks (mask, x, y, 1/z) instead of reserving two unused UVs.
    for(;i+4<=n;i+=4){
      const src=start+i*12,dest=scratch+i*16
      const a=v128.load(src),b=v128.load(src,16),c=v128.load(src,32)
      const x=i32x4.shuffle(i32x4.shuffle(a,b,0,3,6,6),c,0,1,2,5)
      const y=i32x4.shuffle(i32x4.shuffle(a,b,1,4,7,7),c,0,1,2,6)
      const z=i32x4.shuffle(i32x4.shuffle(a,b,2,5,5,5),c,0,1,4,7)
      const d=f32x4.neg(dot4(x,y,z,m2,m6,m10,m14))
      const sx=f32x4.mul(dot4(x,y,z,m0,m4,m8,m12),float4(f))
      const sy=f32x4.mul(dot4(x,y,z,m1,m5,m9,m13),float4(-f))
      const hx=f32x4.mul(float4(midX),d),hy=f32x4.mul(float4(midY),d)
      const maskX=v128.or(v128.and(f32x4.lt(sx,f32x4.neg(hx)),int4(1)),v128.and(f32x4.ge(sx,hx),int4(2)))
      const maskY=v128.or(v128.and(f32x4.lt(sy,f32x4.neg(hy)),int4(4)),v128.and(f32x4.ge(sy,hy),int4(8)))
      const mask=v128.or(v128.or(maskX,maskY),v128.and(f32x4.lt(d,float4(near)),int4(16)))
      const q=f32x4.div(float4(1),d)
      const xx=f32x4.add(float4(midX),f32x4.mul(sx,q)),yy=f32x4.add(float4(midY),f32x4.mul(sy,q))
      const ab=i32x4.shuffle(mask,xx,0,4,1,5),cd=i32x4.shuffle(mask,xx,2,6,3,7)
      const ef=i32x4.shuffle(yy,q,0,4,1,5),gh=i32x4.shuffle(yy,q,2,6,3,7)
      v128.store(dest,i32x4.shuffle(ab,ef,0,1,4,5))
      v128.store(dest,i32x4.shuffle(ab,ef,2,3,6,7),16)
      v128.store(dest,i32x4.shuffle(cd,gh,0,1,4,5),32)
      v128.store(dest,i32x4.shuffle(cd,gh,2,3,6,7),48)
    }
  }
  // The clip list remains at scratch + n*24 in both formats.
  const stride=mode?24:16
  for(let src:i32=start+i*12,dest:i32=scratch+i*stride;i<n;i++,src+=12,dest+=stride){
    let x=load<f32>(src),y=load<f32>(src+4),z=load<f32>(src+8)
    const d:f32=-(m2*x+m6*y+m10*z+m14)
    if(mode==3){
      // Grass uses groups of four unshared vertices. Reject distant cards
      // together and progressively lower the remaining ones into the ground.
      if((i&3)==0&&i+3<n&&(d>30.||d< -2.)){
        store<i32>(dest,32);store<i32>(dest+24,32);store<i32>(dest+48,32);store<i32>(dest+72,32)
        i+=3;src+=36;dest+=72;continue
      }
      if(d>28.){store<i32>(dest,32);continue}
      y-=max<f32>(0,d-18.)*.068
    }
    const sx:f32=(m0*x+m4*y+m8*z+m12)*f,sy:f32=-(m1*x+m5*y+m9*z+m13)*f
    // Homogeneous side tests reject triangles behind the camera even when
    // they cross the near plane. This matters on the 216 m ground mesh.
    const hx=midX*d,hy=midY*d
    const mask=i32(sx< -hx)|(i32(sx>=hx)<<1)|(i32(sy< -hy)<<2)|(i32(sy>=hy)<<3)
    if(d<near){store<i32>(dest,mask|16);continue}
    const q:f32=1./d
    store<i32>(dest,mask)
    store<f32>(dest+4,midX+sx*q);store<f32>(dest+8,midY+sy*q);store<f32>(dest+12,q)
    if(mode){
      if(mode!=1){x=load<f32>(uv+i*8);z=load<f32>(uv+i*8+4)}
      store<f32>(dest+16,x*q);store<f32>(dest+20,z*q)
    }
  }
  // Field vertices share the existing projection scratch. The SIMD flat
  // projection uses 16 of the 24 bytes per vertex, including scalar tails.
  const field=mode==0&&kind!=0&&grain!=0
  const lights=scratch+n*16
  if(field){
    for(let k=0;k<n;k++){
      store<u32>(lights+k*4,surfaceColor(kind,colors+12*k,colors+12*(n+k),128))
    }
  }
  // Small meshes cost less to draw directly than to scan the depth buffer.
  const cols=ASC_FEATURE_SIMD&&(mode==1||mode==2)&&length>(width*height>>8)?depthTiles():0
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
    if(mode==0){
      if(rounded(y1)==rounded(y2)&&rounded(y2)==rounded(y3))continue
      if(rounded(x1)==rounded(x2)&&rounded(x2)==rounded(x3))continue
      if(field){
        const ib=load<i32>(src+4),ic=load<i32>(src+8)
        const va=grain+12*vid,vb=grain+12*ib,vc=grain+12*ic
        const fog=kind==2?0:min<i32>(158,max(0,rounded((3./(z1+z2+z3)-2.)*.87)))
        dressed(i32(load<f32>(va+8)),load<u32>(lights+vid*4),load<u32>(lights+ib*4),load<u32>(lights+ic*4),
          x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
          x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,
          x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3,area,fog)
        continue
      }
      shade=kind?surfaceColor(kind,colors+12*vid,colors+12*(n+vid)):load<u32>(colors+(j/3)*4)
      if(kind!=2){
        const d:f32=3./(z1+z2+z3)
        shade=mix(shade,haze,min<u32>(158,u32(max<f32>(0,(d-2.)*.87))))
        if(grain&&ready&&d<30.){
          const va=grain+12*vid
          const layer=<i32>load<f32>(va+8)
          if(layer>=0&&layer<7){
            const vb=grain+12*load<i32>(src+4),vc=grain+12*load<i32>(src+8)
            triangle(6+layer,shade,x1,y1,z1,load<f32>(va)*z1,load<f32>(va+4)*z1,
              x2,y2,z2,load<f32>(vb)*z2,load<f32>(vb+4)*z2,x3,y3,z3,load<f32>(vc)*z3,load<f32>(vc+4)*z3)
            continue
          }
        }
      }
      opaque(shade,x1,y1,z1,x2,y2,z2,x3,y3,z3,area)
      continue
    }
    if(cols&&occluded(cols,x1,y1,z1,x2,y2,z2,x3,y3,z3))continue
    triangle(mode,shade,x1,y1,z1,load<f32>(a+16),load<f32>(a+20),
      x2,y2,z2,load<f32>(b+16),load<f32>(b+20),x3,y3,z3,load<f32>(c+16),load<f32>(c+20))
  }
  return clipped
}
