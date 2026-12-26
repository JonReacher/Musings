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
const RGB:i32=TURF_QUARTER+128*128*4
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
  const u:u32=256-t
  return 0xff000000|(((((a&0xff00ff)*u)+((b&0xff00ff)*t))>>8)&0xff00ff)|(((((a&0xff00)*u)+((b&0xff00)*t))>>8)&0xff00)
}
@inline function dim(col:u32,k:u32):u32{
  return 0xff000000|((((col&0xff00ff)*k)>>8)&0xff00ff)|((((col&0xff00)*k)>>8)&0xff00)
}
// Adding 1.5 * 2^23 rounds a bounded float to an integer in the low mantissa
// bits. All inputs here are screen or texture coordinates well within 2^22.
@inline function rounded(q:f32):i32{
  return reinterpret<i32>(q+12582912.)-0x4b400000
}
@inline function screen(q:f32,n:i32):i32{
  return max(0,min(n,rounded(q)))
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
  for(let x:i32=0;x<width;++x){
    const dx:f32=(f32(x)-cx)/scale
    const angle:f32=(yaw+Mathf.atan(dx))*.15915494+.24
    const u:f32=1.-Mathf.abs((angle-Mathf.floor(angle))*2.-1.)
    store<i32>(8192+8*x,min(2047,i32(u*2047.)))
    store<f32>(8196+8*x,2190.29/Mathf.sqrt(1.+dx*dx))
  }
  for(let y:i32=0;y<height;++y){
    const el:f32=Mathf.atan((cy-f32(y))/scale)+inclination
    const sky=el>=-.22
    for(let x:i32=0;x<width;++x){
      const offset=(y*width+x)<<2
      if(load<f32>(DEPTH+offset)>0)continue
      if(!sky){store<u32>(RGB+offset,0xff7a837d);continue}
      const v:f32=load<f32>(8196+8*x)
      const j:i32=min(2047,max(0,rounded(1813.142-el*v)))
      const col:u32=load<u32>(SKY+((j*2048+load<i32>(8192+8*x))<<2))
      store<u32>(RGB+offset,col)
    }
  }
}
// The majority of submitted triangles are small opaque faces. A dedicated
// depth-and-colour loop avoids computing texture gradients for them.
function opaque(color:u32,ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cy:f32,cz:f32,area:f32):void{
  const y0=screen(min(ay,min(by,cy)),height),y1=screen(max(ay,max(by,cy)),height)
  if(y0>=y1)return
  const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay
  const inv:f32=1./area
  const dzdx=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy=((cz-az)*dx1-(bz-az)*dx2)*inv
  const sx1=dx1/dy1,sx2=dx2/dy2,sx3=(cx-bx)/(cy-by)
  const stride=width
  for(let y=y0;y<y1;y++){
    const ys=f32(y)+.5,offset=ys-ay
    let a:f32,b:f32
    if((ay<=ys)!=(by<=ys)){
      a=ax+offset*sx1
      b=(ay<=ys)!=(cy<=ys)?ax+offset*sx2:bx+(ys-by)*sx3
    }else{a=ax+offset*sx2;b=bx+(ys-by)*sx3}
    const left=screen(min(a,b),stride),end=screen(max(a,b),stride)
    if(left>=end)continue
    let q=az+offset*dzdy+(f32(left)+.5-ax)*dzdx
    const stop=(y*stride+end)<<2
    for(let i=(y*stride+left)<<2;i<stop;i+=4,q+=dzdx){
      if(q>load<f32>(DEPTH+i)){store<f32>(DEPTH+i,q);store<u32>(RGB+i,color)}
    }
  }
}
export function triangle(mode:i32,color:u32, ax:f32,ay:f32,az:f32,au:f32,av:f32, bx:f32,by:f32,bz:f32,bu:f32,bv:f32, cx:f32,cy:f32,cz:f32,cu:f32,cv:f32):void{
  const y0=screen(min(ay,min(by,cy)),height),y1=screen(max(ay,max(by,cy)),height)
  if(y0>=y1)return
  const dx1:f32=bx-ax,dx2:f32=cx-ax,dy1:f32=by-ay,dy2:f32=cy-ay,area:f32=dx1*dy2-dy1*dx2
  if(Mathf.abs(area)<.1)return
  const inv:f32=1./area
  const dzdx:f32=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy:f32=((cz-az)*dx1-(bz-az)*dx2)*inv
  const dudx:f32=((bu-au)*dy2-(cu-au)*dy1)*inv,dudy:f32=((cu-au)*dx1-(bu-au)*dx2)*inv
  const dvdx:f32=((bv-av)*dy2-(cv-av)*dy1)*inv,dvdy:f32=((cv-av)*dx1-(bv-av)*dx2)*inv
  const sx1:f32=dx1/dy1,sx2:f32=dx2/dy2,sx3:f32=(cx-bx)/(cy-by)
  const pixels=focal*az
  const texSide:i32=mode==2?(pixels>32?1023:pixels>16?511:pixels>8?255:127):mode==15?511:255
  const fog:u32=(mode==2||mode==15)?min<u32>(148,u32(3.3/(az+bz+cz+.001))):0
  const tex:i32=mode==2?(texSide==1023?PINE:texSide==511?FIR_HALF:texSide==255?FIR_QUARTER:FIR_EIGHTH):mode==15?SCRUB:TUFT
  for(let y:i32=y0;y<y1;y++){
    const yCtr:f32=f32(y)+.5,offset:f32=yCtr-ay
    let q1:f32,q2:f32
    if((ay<=yCtr)!=(by<=yCtr)){
      q1=ax+offset*sx1
      q2=(ay<=yCtr)!=(cy<=yCtr)?ax+offset*sx2:bx+(yCtr-by)*sx3
    }else{q1=ax+offset*sx2;q2=bx+(yCtr-by)*sx3}
    const left=screen(min(q1,q2),width),end=screen(max(q1,q2),width)
    if(left>=end)continue
    const dx:f32=f32(left)+.5-ax
    let z:f32=az+offset*dzdy+dx*dzdx,u:f32=au+offset*dudy+dx*dudx,v:f32=av+offset*dvdy+dx*dvdx
    const stop:i32=(y*width+end)<<2
    let i:i32=(y*width+left)<<2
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
        const detail=z<.091?2:z<.25?1:0
        const side=512>>detail
        const page=SURFACE+((mode-6)<<20)+(detail==2?655360:detail==1?524288:0)
        const s=f32(side)/z
        const strength=detail<2?218:min(218,max(0,rounded(420.-s*.109375)))
        const x=rounded(u*s)&(side-1),t=rounded(v*s)&(side-1)
        const delta=((<i32>load<u16>(page+((t*side+x)<<1))-256)*strength)>>8
        const lit=delta>0?mix(color,0xffcadce6,delta>>1):dim(color,256+delta)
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
@inline function surfaceColor(kind:i32,src:i32,normal:i32):u32{
  const a=load<f32>(normal),b=load<f32>(normal+4),c=load<f32>(normal+8)
  const x=matrix(16)*a+matrix(20)*b+matrix(24)*c
  const y=matrix(17)*a+matrix(21)*b+matrix(25)*c
  const z=matrix(18)*a+matrix(22)*b+matrix(26)*c
  const l:f32=max<f32>(0,kind==2?-.49*x+.76*y-.52*z:.3564*x+.1892*y-.9149*z)
  const sky:f32=(kind==2?.65:.71)+y*.19,spot:f32=.85*l*matrix(31)+.075
  const glint:f32=kind==2?4:0
  const r:u32=min<u32>(255,u32(load<f32>(src)*(sky*.84+spot)*255+glint))
  const g:u32=min<u32>(255,u32(load<f32>(src+4)*(sky*.935+spot*.787)*255+glint))
  const bl:u32=min<u32>(255,u32(load<f32>(src+8)*(sky*1.055+spot*.56)*255+glint))
  return 0xff000000|(bl<<16)|(g<<8)|r
}
export function batch(mode:i32,kind:i32,start:i32,n:i32,length:i32,scratch:i32,near:f32,f:f32,grain:i32):i32{
  focal=f
  const uv:i32=start+n*12,indices:i32=uv+((mode==2||mode==3||mode==15)?n*8:0)
  const colors:i32=indices+length*4,clip:i32=scratch+n*24
  const m0=matrix(0),m4=matrix(4),m8=matrix(8),m12=matrix(12)
  const m1=matrix(1),m5=matrix(5),m9=matrix(9),m13=matrix(13)
  const m2=matrix(2),m6=matrix(6),m10=matrix(10),m14=matrix(14)
  const midX:f32=f32(width)*.5,midY:f32=f32(height)*.5
  for(let i:i32=0,src:i32=start,dest:i32=scratch;i<n;i++,src+=12,dest+=24){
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
  let clipped:i32=0
  const reverse=mode==1&&m10>0
  for(let j:i32=0;j<length;j+=3){
    const src=indices+((reverse?length-j-3:j)<<2)
    const vid=load<i32>(src)
    if(mode==3&&load<i32>(scratch+24*vid)==32&&j%6==0){j+=3;continue}
    const a=scratch+24*vid,b=scratch+24*load<i32>(src+4),c=scratch+24*load<i32>(src+8)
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
    triangle(mode,shade,x1,y1,z1,load<f32>(a+16),load<f32>(a+20),
      x2,y2,z2,load<f32>(b+16),load<f32>(b+20),x3,y3,z3,load<f32>(c+16),load<f32>(c+20))
  }
  return clipped
}
