// Only the memory adapter and intrinsics differ between Wasm and the JS fallback.
import {read, color, write, paint, min, max, abs, pixel} from './memory'

let width:i32, height:f32, span:f32, rgba:i32, depth:i32, lines:bool
let f:f32, cx:f32, cy:f32
const near:f32=.4

// Pixel-centre coverage with perspective-correct inverse Z. Sorted vertices
// let each row walk a single continuous span, including very thin triangles.
function triangle(ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,dx:f32,dy:f32,dz:f32,col:u32):void {
  az=1/az; bz=1/bz; dz=1/dz
  ax=cx+ax*az*f; bx=cx+bx*bz*f; dx=cx+dx*dz*f
  if(min(ax,min(bx,dx))>span||max(ax,max(bx,dx))<0)return
  ay=cy-ay*az*f; by=cy-by*bz*f; dy=cy-dy*dz*f
  if(min(ay,min(by,dy))>height||max(ay,max(by,dy))<0)return
  let tmp:f32
  if(ay>by){
    tmp=ay;ay=by;by=tmp; tmp=ax;ax=bx;bx=tmp; tmp=az;az=bz;bz=tmp
  }
  if(by>dy){
    tmp=dy;dy=by;by=tmp; tmp=dx;dx=bx;bx=tmp; tmp=dz;dz=bz;bz=tmp
  }
  if(ay>by){
    tmp=ay;ay=by;by=tmp; tmp=ax;ax=bx;bx=tmp; tmp=az;az=bz;bz=tmp
  }
  const start=pixel(max(0,ay)), end=pixel(min(height,dy))
  if(start>=end)return
  const area=(bx-ax)*(dy-ay)-(dx-ax)*(by-ay)
  if(abs(area)<.00001)return
  const zx=((bz-az)*(dy-ay)-(dz-az)*(by-ay))/area
  const slope=(dx-ax)/(dy-ay), slope1=(bx-ax)/(by-ay), slope2=(dx-bx)/(dy-by)
  const zSlope=(dz-az)/(dy-ay)
  const lineWidth=lines?.69*(1+abs(slope)):0
  for(let y=start;y<end;y++){
    const row:f32=(y as f32)+.5
    const left=ax+(row-ay)*slope, first=row<by
    const right=first?ax+(row-ay)*slope1:bx+(row-by)*slope2
    const lo=pixel(max(0,min(left,right))), hi=pixel(min(span,max(left,right)))
    const shortWidth=lines?.69*(1+abs(first?slope1:slope2)):0
    let z=az+(row-ay)*zSlope+((lo as f32)+.5-left)*zx
    let i=y*width+lo
    for(let x=lo;x<hi;x++,i++,z+=zx){
      if(z<read(depth+i))continue
      write(depth+i,z)
      if(lines){
        const line=abs((x as f32)+.5-left)<lineWidth||abs((x as f32)+.5-right)<shortWidth
        paint(rgba+i,line?0xffe0eeff:((col>>2)&0x003f3f3f)|0xff000000)
      }else paint(rgba+i,col)
    }
  }
}

// Rotate the three vertices to put the single vertex on the other side
// first, then cut the two intersected edges at the near plane.
function clip(ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,dx:f32,dy:f32,dz:f32,c:u32):void {
  const u=(near-az)/(bz-az), v=(near-az)/(dz-az)
  const px=ax+(bx-ax)*u, py=ay+(by-ay)*u, qx=ax+(dx-ax)*v, qy=ay+(dy-ay)*v
  if(az>=near)triangle(ax,ay,az,px,py,near,qx,qy,near,c)
  else{
    triangle(bx,by,bz,dx,dy,dz,px,py,near,c)
    triangle(dx,dy,dz,qx,qy,near,px,py,near,c)
  }
}

export function draw(p:i32,end:i32,output:i32,w:i32,h:i32,focal:f32,wire:bool,
  rx:f32,ry:f32,rz:f32,rw:f32, ux:f32,uy:f32,uz:f32,uw:f32,
  fx:f32,fy:f32,fz:f32,fw:f32):void {
  width=w; height=h as f32; span=w as f32; cx=span*.5; cy=height*.5; f=focal
  rgba=output; depth=output+w*h; lines=wire
  for(;p<end;p+=10){
    const x=read(p),y=read(p+1),z=read(p+2)
    const l=read(p+3),m=read(p+4),n=read(p+5)
    const a=read(p+6),b=read(p+7),d=read(p+8)
    const az=x*fx+y*fy+z*fz+fw,bz=l*fx+m*fy+n*fz+fw,dz=a*fx+b*fy+d*fz+fw
    if(max(az,max(bz,dz))<near)continue
    const ax=x*rx+y*ry+z*rz+rw,bx=l*rx+m*ry+n*rz+rw,dx=a*rx+b*ry+d*rz+rw
    const ay=x*ux+y*uy+z*uz+uw,by=l*ux+m*uy+n*uz+uw,dy=a*ux+b*uy+d*uz+uw
    const c=color(p+9)
    if(min(az,min(bz,dz))>=near)triangle(ax,ay,az,bx,by,bz,dx,dy,dz,c)
    else if((bz<near)==(dz<near))clip(ax,ay,az,bx,by,bz,dx,dy,dz,c)
    else if((az<near)==(dz<near))clip(bx,by,bz,dx,dy,dz,ax,ay,az,c)
    else clip(dx,dy,dz,ax,ay,az,bx,by,bz,c)
  }
}
