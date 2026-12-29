// Clip the projected enclosing box conservatively. Only nearby lights
// cross the eye plane. Pixels outside the sphere's depth slab exit before
// reconstructing a receiver. Keep the JS fallback in sync with pixels.ts.
function edge(x,d,r){
  return d<=r?-Infinity:x/(x<0?d-r:d+r)
}
function illuminate({w,h,cx,cy,rgb,depth,fast},f,u,v,d,inv,power){
  const r=Math.sqrt(1/inv)
  const x0=Math.max(0,Math.floor(cx+f*edge(u-r,d,r))),x1=Math.min(w,Math.ceil(cx-f*edge(-u-r,d,r)))
  const y0=Math.max(0,Math.floor(cy+f*edge(v-r,d,r))),y1=Math.min(h,Math.ceil(cy-f*edge(-v-r,d,r)))
  if(x0>=x1||y0>=y1)return
  const near=1/Math.max(.09,d-r),far=1/(d+r)
  if(fast)return fast.combatLight(x0,x1,y0,y1,near,far,f,u,v,d,inv,power)
  for(let y=y0;y<y1;y++){
    const ay=(y+.5-cy)/f
    for(let x=x0,k=y*w+x0;x<x1;x++,k++){
      const q=depth[k]
      if(q<far||q>near&&q<64)continue
      const z=q>=64?.48:1/q,dx=(x+.5-cx)/f*z-u,dy=ay*z-v,dz=z-d
      const t=(dx*dx+dy*dy+dz*dz)*inv
      if(t>=1)continue
      const a=power*(1-t)*(1-t)/(1+4*t)*(q>=64?.56:1)
      const c=rgb[k],red=c&255,g=c>>8&255,b=c>>16&255
      rgb[k]=0xff000000|Math.round(red+a*(255-red))|Math.round(g+a*.58*(255-g))<<8|Math.round(b+a*.21*(255-b))<<16
    }
  }
}

// Read toward the epicentre, writing the outside edge first. Both halves
// of each row walk inward too, so no scratch frame or GPU readback is needed.
function ripple({w,h,cx,cy,rgb,depth},f,u,v,radius,power,cutoff){
  const px=cx+u*f-.5,py=cy+v*f-.5,r=radius*f,inv=1/(r*r)
  if(r*power<.5)return
  for(let vertical=-1;vertical<=1;vertical+=2){
    const y0=vertical===1?Math.max(0,Math.ceil(py-r*1.2)):Math.min(h-1,Math.floor(py+r*1.2))
    const y1=vertical===1?Math.min(h,Math.ceil(py)):Math.max(-1,Math.ceil(py)-1)
    for(let y=y0;y*vertical<y1*vertical;y+=vertical){
      const dy=y-py,outer=Math.sqrt(Math.max(0,1.4*r*r-dy*dy))
      const inner=Math.sqrt(Math.max(0,.6*r*r-dy*dy))
      for(let step=-1;step<=1;step+=2){
        const x0=step===1?Math.max(0,Math.ceil(px-outer)):Math.min(w-1,Math.floor(px+outer))
        const x1=step===1?Math.min(w,Math.ceil(px-inner)):Math.max(-1,Math.ceil(px+inner)-1)
        for(let x=x0,k=y*w+x;x*step<x1*step;x+=step,k+=step){
          if(depth[k]>cutoff)continue
          const dx=x-px,edge=1-2.5*Math.abs((dx*dx+dy*dy)*inv-1)
          const shift=power*edge*edge
          const a=x-Math.round(dx*shift),b=y-Math.round(dy*shift)
          if(a>=0&&b>=0&&a<w&&b<h&&depth[b*w+a]<=cutoff)rgb[k]=rgb[b*w+a]
        }
      }
    }
  }
}
export function combatLight(renderer,camera,lights){
  const {sources:s,powers,waves:w,cutoffs}=lights
  const f=renderer.cy*camera.projectionMatrix.elements[5]
  for(let i=0;i<lights.count;i++){
    const j=i*4
    illuminate(renderer,f,s[j],s[j+1],s[j+2],s[j+3],powers[i]*(renderer.night?1:.58))
  }
  for(let i=0;i<lights.waveCount;i++){
    const j=i*4
    ripple(renderer,f,w[j],w[j+1],w[j+2],w[j+3],cutoffs[i])
  }
}
