// Metres and simulation seconds. The rendered cloud and sight tests follow
// the same low drifting core. Lofted wisps above it are presentation only.
export function smokeCenter(site,wind,out={}){
  const {age,duration}=site
  const t=Math.min(1,Math.max(0,age/.8))
  const drift=.12*age/(1+.2*age)
  out.radius=site.radius*(.32+.68*t*(2-t))
  out.x=site.x+(wind?.x??0)*drift
  out.y=site.y+Math.min(1.3,out.radius*.55)
  out.z=site.z+(wind?.z??0)*drift
  out.opacity=age>0&&age<duration?Math.min(1,age/.55,(duration-age)/(.3*duration)):0
  return out
}

const center={}
// Integrate 1 - (distance / radius)^2 along the part of the sight line
// inside each sphere. A grazing ray has little depth, even in a large cloud.
// Only sight is affected. Ballistics, navigation and audio use World.trace.
export function smokeBlocks(sites,wind,a,b,ya,yb){
  if(a.side<2&&b.side<2)return false
  const dx=b.x-a.x,dy=yb-ya,dz=b.z-a.z,horizontal=dx*dx+dz*dz
  if(horizontal<=3.5**2)return false
  const length=Math.sqrt(horizontal+dy*dy),inv=1/length
  let depth=0
  for(const site of sites){
    if(site.kind!=='smoke')continue
    const {x,y,z,radius:r,opacity}=smokeCenter(site,wind,center)
    if(!opacity||r<=0)continue
    const u=x-a.x,v=y-ya,w=z-a.z
    const along=(u*dx+v*dy+w*dz)*inv
    if(along<=-r||along>=length+r)continue
    const half2=r*r-(u*u+v*v+w*w-along*along)
    if(half2<=0)continue
    const half=Math.sqrt(half2)
    const lo=Math.max(-half,-along),hi=Math.min(half,length-along)
    if(hi<=lo)continue
    depth+=opacity*(hi-lo)*(half2-(hi*hi+lo*hi+lo*lo)/3)/(r*r)
    if(depth>=1.45)return true
  }
  return false
}

// Billboards crossing the near plane are culled. Blend their remaining
// local density at the eye to keep the middle of a cloud from going clear.
export function smokeHaze(sites,wind,eye){
  let clear=1
  for(const site of sites){
    if(site.kind!=='smoke')continue
    const {x,y,z,radius,opacity}=smokeCenter(site,wind,center)
    const d2=(eye.x-x)**2+(eye.y-y)**2+(eye.z-z)**2,r2=(radius*1.05)**2
    if(d2<r2)clear*=1-opacity*(1-d2/r2)
  }
  return 1-clear
}
