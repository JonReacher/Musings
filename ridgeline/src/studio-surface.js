// Fine surface variation for stationary inspections. Keep all scratches,
// milling lines and grain in object space so orbiting the camera never
// slides a detail over the underlying shape. The studio uses the temporary
// alpha byte as a material tag until this pass writes the opaque result.
let samples
function workshop(){
  if(samples)return samples
  let seed=51297
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const dust=new Int8Array(1024*1024),brush=new Int8Array(dust.length)
  for(let y=0;y<1024;y++){
    let v=0
    for(let x=0;x<1024;x++){
      const i=y*1024+x
      v=v*.948+(random()-.5)*4
      brush[i]=v
      dust[i]=(random()-.5)*36
    }
  }
  // Intermittent rubbed patches. A highlight and a dark lip together
  // stay readable on a dark receiver at a glancing angle.
  for(let n=0;n<320;n++){
    const x=random()*1024,y=random()*1024,k=(random()-.5)*(n%4?.65:4)
    const length=4+random()**2*81,amount=10+random()*39
    for(let j=0;j<length;j++){
      const i=(x+j&1023)+((y+j*k&1023)<<10)
      if(random()>.23){
        const a=amount*Math.sin(j/length*Math.PI)
        brush[i]+=a
        brush[(i+1024)&1048575]-=a*.36
      }
    }
  }
  return samples={dust,brush}
}

// Opposed samples cancel the slope of broad panels. The near and wide
// taps catch shadow below rail clamps, recessed pins and lens bezels.
export function develop(rgba,depth,w,scale,cx,cy,angle,tilt,high=false){
  const {dust,brush}=workshop()
  const sa=Math.sin(angle),ca=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt)
  const taps=[1,w],reach=[1,0],sun=[]
  for(const r of [.0026,.008,.021]){
    const k=Math.max(2,Math.round(scale*r))
    taps.push(k,w*k,(w-1)*k,(w+1)*k)
    reach.push(k,0,k,k)
  }
  for(const r of [.003,.006,.01,.016,.023,.033,.049]){
    const d=r*scale
    sun.push(Math.round(d*.39)+w*Math.round(d*.82),r,Math.round(d*.39))
  }
  const dist=Float32Array.from(taps,(_,j)=>1/Math.max(.001,(j<2?1:taps[2+((j-2)>>2)*4])/scale))
  const sharp=Math.min(1,scale/5300)
  for(let i=0;i<depth.length;i++){
    const z=depth[i]
    if(z===-Infinity)continue
    const column=i%w,sideRoom=Math.min(column,w-1-column)
    let occlusion=0,ridge=0,shade=0
    for(let j=0;j<taps.length;j++){
      const k=taps[j]
      if(i<k||i+k>=depth.length||sideRoom<reach[j])continue
      const a=depth[i-k]-z,b=depth[i+k]-z
      const l=a>-.07&&a<.07?a*dist[j]:0,r=b>-.07&&b<.07?b*dist[j]:0
      const crease=l/(1+Math.abs(l))+r/(1+Math.abs(r))
      occlusion+=Math.max(0,crease-.08)
      if(j<2&&crease<-.17)ridge-=crease
    }
    for(let j=0;j<sun.length;j+=3){
      if(i<sun[j]||column<sun[j+2])break
      const dz=depth[i-sun[j]]-z-.7*sun[j+1]
      if(dz>0&&dz<.09)shade+=Math.min(1,dz*280)
    }
    // Invert the orthographic orbit at the depth of this visible sample.
    const u=(column+.5-cx)/scale,v=(cy-(i/w|0)-.5)/scale
    const side=z*ct-v*st
    const x=u*sa-side*ca,y=v*ct+z*st,d=u*ca+side*sa
    const a=(d+x*.43)*4050,b=(y+x*.59)*4050
    const k=(a&1023)+((b&1023)<<10)
    const j=i*4,material=rgba[j+3]
    const grain=dust[k]/36
    let factor=1-Math.min(.52,occlusion*.08)-Math.min(.21,shade*.04)
    let lift=Math.min(.91,ridge)*(12+grain*14)
    if(material===2){
      const s=brush[k]
      const patch=dust[(a>>3&1023)+((b>>3&1023)<<10)]
      factor+=grain*.093+patch*.0009
      lift+=s*(.36+.34*sharp)+grain*5+Math.min(1,ridge)*Math.max(0,s)*.8
    }else if(material===3){
      const wave=148*y+1.24*Math.sin(19*d+16*y)+Math.sin(27*d+48*y)
      const ring=wave+.16*Math.sin(73*d+3*wave)+.13*Math.sin(110*d+35*y)
      const cut=Math.sin(7*ring+Math.sin(wave*3)*2)
      factor+=.046*Math.sin(wave)+.071*Math.sin(2.3*wave)+.042*cut-.083*Math.max(0,cut-.55)
      lift+=grain*5+brush[k]*.21
    }else if(material===4){
      const weave=(((a>>2)^(b>>2))&1)-.5
      factor+=grain*.12+weave*.102*sharp
      lift+=grain*5
    }else if(material===1){
      factor+=grain*.1
      lift+=grain*4
    }
    if(high&&material){
      // Exposed edges lose their coating first. Vary the polishing
      // along a single edge in model space and keep deep recesses matte.
      const patina=dust[(a>>5&1023)+((b>>5&1023)<<10)]/36
      const raised=Math.min(1,ridge)*Math.max(0,1-occlusion*.21)
      factor-=Math.min(.116,occlusion*.023)+Math.min(.065,shade*.014)
      if(material===2){
        lift+=raised*(35+28*patina+grain*33)+brush[k]*(.58+.74*sharp)
        factor+=patina*.06
      }else if(material===1){
        lift+=raised*(16+grain*18)+brush[k]*.18
      }
    }
    for(let c=j;c<j+3;c++)rgba[c]=rgba[c]*Math.max(.31,factor)+lift
    rgba[j+3]=255
  }
}
