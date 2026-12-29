import {develop} from './studio-surface.js'
import {coatingMap} from './weapons/coating.js'

// Shared by the immediate preview, the final inspection worker, and
// the offline catalog tool. Inputs stay in normalized projection space.
let x=new Float32Array(),y=new Float32Array(),depth=new Float32Array()
export function render({parts,w,h,scale,cx,cy,angle,tilt},detail=true){
  const pixels=new Uint8ClampedArray(w*h*4)
  if(depth.length<w*h)depth=new Float32Array(w*h)
  depth.fill(-Infinity,0,w*h)
  for(const part of parts)raster(part,pixels,depth,w,h,scale,cx,cy,angle,tilt,detail)
  if(detail)develop(pixels,depth.subarray(0,w*h),w,scale,cx,cy,angle,tilt,parts[0]?.high)
  return pixels
}

// A coated, slightly convex lens reflects the two overhead softboxes. The
// reflection travels across the aperture as the viewer turns the assembly.
function glass(rgba,o,u,v,x,y,fresnel,round,high){
  const radial=round?u*u+v*v:Math.max(u*u,v*v)
  const falloff=Math.max(.08,1-.77*radial*radial)
  const s=u-.33*v+x,t=v+.27*u+y
  const band=t+.086*s*s
  const top=Math.max(0,Math.min(1,.55+band))
  const stripe=Math.min(1,Math.max(0,(.081-Math.abs(band-.55))*43))
    +.36*Math.min(1,Math.max(0,(.024-Math.abs(band-.695))*56))
  const end=Math.min(1,Math.max(0,(-s+.27)*12))
  const core=(s+.36)*(s+.36)+(t-.53)*(t-.53)
  const glow=1/(1+core*9)
  const shine=(stripe*(.4+.6*end)*104+glow*56+fresnel*46)*falloff
  const lower=Math.max(0,-band-.34)*falloff
  const rim=Math.max(0,1-Math.abs(radial-.91)*23)
  rgba[o]=7+shine*.81+8*falloff+lower*74+rim*9
  rgba[o+1]=16+shine+falloff*(18+top*25)+lower*29+rim*23
  rgba[o+2]=20+shine*1.07+falloff*(25+top*31)+lower*6+rim*21
  if(high){
    const offset=band+.17+s*.54,flare=glow*falloff
    const film=falloff/(1+offset*offset*24)
    const lip=Math.max(0,1-Math.abs(radial-.77)*26)
    rgba[o]+=flare*55+lip*16
    rgba[o+1]+=film*49+flare*32+lip*13
    rgba[o+2]+=film*34+flare*23+lip*28
  }
}
function raster(part,rgba,depth,w,h,scale,cx,cy,angle,tilt,detail){
  const {z,indices,lit,uv,shine,paint,decals}=part
  const texture=part.painted&&coatingMap(part.high)
  const gx=Math.cos(angle)*.56,gy=Math.sin(tilt)*.54
  const fresnel=(1-Math.abs(Math.sin(angle)*Math.cos(tilt)))**2
  if(x.length<z.length){
    x=new Float32Array(z.length)
    y=new Float32Array(z.length)
  }
  for(let i=0;i<z.length;i++){x[i]=cx+part.x[i]*scale;y[i]=cy-part.y[i]*scale}
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2],ax=x[a],ay=y[a]
    const dx=x[b]-ax,dy=y[b]-ay,ex=x[c]-ax,ey=y[c]-ay
    const area=dx*ey-dy*ex
    if(area>=-.003)continue
    const x0=Math.max(0,Math.floor(Math.min(ax,x[b],x[c]))),x1=Math.min(w,Math.ceil(Math.max(ax,x[b],x[c])))
    const y0=Math.max(0,Math.floor(Math.min(ay,y[b],y[c]))),y1=Math.min(h,Math.ceil(Math.max(ay,y[b],y[c])))
    if(x0>=x1||y0>=y1)continue
    const za=z[a],dz=z[b]-za,ez=z[c]-za
    const u=a*3,v=b*3,t=c*3
    const r=lit[u],g=lit[u+1],blue=lit[u+2]
    const dr=lit[v]-r,dg=lit[v+1]-g,db=lit[v+2]-blue
    const er=lit[t]-r,eg=lit[t+1]-g,eb=lit[t+2]-blue
    const layer=uv?uv[u+2]:-1
    const decal=paint&&decals[u+2]
    const wood=part.patrol&&part.c[u]>.26&&part.c[u]>1.48*part.c[u+1]&&part.c[u]<.8
    const tag=!detail?255:layer<=-2?0:wood?3:part.s[a*2+1]>.54?2:part.s[a*2]>.83?4:1
    const ds=ey/area,dt=-dy/area
    for(let j=y0;j<y1;j++){
      const vy=j+.5-ay
      let l=(x0+.5-ax)*ds-vy*ex/area,m=(x0+.5-ax)*dt+vy*dx/area
      for(let k=j*w+x0,stop=j*w+x1;k<stop;k++,l+=ds,m+=dt){
        if(l<0||m<0||l+m>1)continue
        const d=za+dz*l+ez*m
        if(depth[k]>=d)continue
        depth[k]=d
        const o=k*4
        const R=r+l*dr+m*er,G=g+l*dg+m*eg,B=blue+l*db+m*eb
        if(decal){
          const f=1-l-m
          const tx=(f*decals[u]+l*decals[v]+m*decals[t])*1024|0
          const ty=(f*decals[u+1]+l*decals[v+1]+m*decals[t+1])*1024|0
          const j=(tx+ty*1024)*4
          rgba[o]=R*paint[j]/255;rgba[o+1]=G*paint[j+1]/255;rgba[o+2]=B*paint[j+2]/255
        }else if(layer<=-2){
          const f=1-l-m
          const s=f*uv[u]+l*uv[v]+m*uv[t],q=f*uv[u+1]+l*uv[v+1]+m*uv[t+1]
          glass(rgba,o,s,q,part.n[u+2]*gx,gy,fresnel,layer===-2,part.high)
        }else if(layer>=0){
          const f=1-l-m
          const tx=(f*uv[u]+l*uv[v]+m*uv[t])*512|0
          const ty=(f*uv[u+1]+l*uv[v+1]+m*uv[t+1])*512|0
          const j=(tx+ty*512)*4,gloss=f*shine[a]+l*shine[b]+m*shine[c]
          rgba[o]=(R-gloss)*texture[j]/255+gloss
          rgba[o+1]=(G-gloss)*texture[j+1]/255+gloss
          rgba[o+2]=(B-gloss)*texture[j+2]/255+gloss
        }else{
          rgba[o]=R;rgba[o+1]=G;rgba[o+2]=B
        }
        rgba[o+3]=tag
      }
    }
  }
}
