// Material work for the field rig. All these operations run on a new
// texture or a new set of vertex colours. The shared rig stays pristine.
export function fieldTexture(data){
  const size=512,page=size*size*4
  let seed=9321
  for(let i=0;i<6;i++){
    const start=i*page
    const face=i===3,patch=i===4
    const source=data.slice(start,start+page)
    for(let y=0,j=0;y<size;y++)for(let x=0;x<size;x++,j+=4){
      const centre=source[j+1]
      const detail=centre-.25*(source[(j+1-4)&(page-1)]+source[(j+5)&(page-1)]+
        source[(j+1-size*4)&(page-1)]+source[(j+1+size*4)&(page-1)])
      seed=Math.imul(seed,1664525)+1013904223|0
      const grain=seed/2147483648
      // Double threads every 16 texels on the ripstop. The patch has
      // diagonal embroidery and the portrait keeps the original tones.
      const twill=((x+2*y)&3)<2?1:-1
      const warp=(x&15)===0||(y&15)===0?1:(x&15)===1||(y&15)===1?-1:0
      const light=face?.33*detail+1.9*grain:
        .49*detail+grain*4.6+centre*(patch?twill*.073:twill*.034+warp*.118)
      for(let c=0;c<3;c++)data[start+j+c]=source[j+c]+light
    }
  }
}

const metal=new Set(['gun','rail','iron','metal','bronze'])
const canvas=new Set(['camo','strap','pad','rig','glove','seam','harness','cloth','trousers','boot'])
export function tailor(channels,source,colors){
  const {position:p,normals:n,dyes}=source
  // Use the contact data already baked into the rig, in its rest pose.
  // This carries through every animation without touching the skinning loop.
  for(let j=0,k=0;j<colors.length;j+=3,k+=4){
    const name=channels[dyes[k]],up=n[j+1]
    const contact=dyes[k+1]?Math.max(-.62,Math.min(.41,dyes[k+1]/64-1)):0
    let gain=1,wear=0
    if(canvas.has(name)){
      gain=1.04+.34*contact+.079*up
      // Sun-bleached raised seams, dust along the cuffs and boot toes.
      wear=(name==='seam'?.038:.009)*Math.max(0,up)+.083*Math.max(0,1-p[j+1]*3.32)
    }else if(metal.has(name)){
      gain=.96+.29*contact+.14*up
      wear=.052*Math.max(0,up)
    }else if(name==='rim'||name==='patch'||name==='id'||name==='patch2'){
      gain=1.096+.19*contact
    }else continue
    colors[j]=colors[j]*gain+wear
    colors[j+1]=colors[j+1]*gain+wear*.915
    colors[j+2]=colors[j+2]*gain+wear*.689
  }
  return colors
}

// Bake contact at the roots of rails, fasteners and grooves. Look up the
// deepest and shallowest vertices in each of three orthographic projections.
// Six small depth maps are reused for every part. No new GPU attributes,
// triangles, textures or passes are needed for equipment.
const side=160,square=side*side
let depths,points
function gather(p){
  const count=p.length
  depths??=new Uint8Array(6*square)
  depths.fill(0)
  if(!points||points.length<count)points=new Uint8Array(count)
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  for(let j=0;j<count;j+=3){
    x0=Math.min(x0,p[j]);x1=Math.max(x1,p[j])
    y0=Math.min(y0,p[j+1]);y1=Math.max(y1,p[j+1])
    z0=Math.min(z0,p[j+2]);z1=Math.max(z1,p[j+2])
  }
  const scale=(side-5)/Math.max(.034,x1-x0,y1-y0,z1-z0)
  for(let j=0;j<count;j+=3){
    const x=points[j]=2+Math.round((p[j]-x0)*scale)
    const y=points[j+1]=2+Math.round((p[j+1]-y0)*scale)
    const z=points[j+2]=2+Math.round((p[j+2]-z0)*scale)
    const a=y*side+z,b=2*square+z*side+x,c=4*square+x*side+y
    depths[a]=Math.max(depths[a],x);depths[a+square]=Math.max(depths[a+square],side-x)
    depths[b]=Math.max(depths[b],y);depths[b+square]=Math.max(depths[b+square],side-y)
    depths[c]=Math.max(depths[c],z);depths[c+square]=Math.max(depths[c+square],side-z)
  }
}
function occlusion(n,k,d){
  if(n<0){k+=square;d=side-d}
  const q=d+1
  const raised=(depths[k-1]>q)+(depths[k+1]>q)+(depths[k-side]>q)+(depths[k+side]>q)
  return n*n*(Math.min(1,(depths[k]-d)*.47)*.26+raised*.042)
}

export function finishHardware(model){
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    const {position,normal,color,surface}=mesh.geometry.attributes
    if(!surface||!position.count)return
    const p=position.array,n=normal.array,c=color.array,s=surface.array
    gather(p)
    for(let j=0,i=0;j<p.length;j+=3,i+=2){
      const x=points[j],y=points[j+1],z=points[j+2]
      const ao=occlusion(n[j],y*side+z,x)+occlusion(n[j+1],2*square+z*side+x,y)+
        occlusion(n[j+2],4*square+x*side+y,z)
      const bevel=1-Math.max(Math.abs(n[j]),Math.abs(n[j+1]),Math.abs(n[j+2]))
      const rubbed=(.048+.61*bevel)*s[i+1]*(1-ao*2)
      const light=(.99+.078*n[j+1]+.041*s[i+1])*(1-ao)
      c[j]=c[j]*light+rubbed*.317
      c[j+1]=c[j+1]*light+rubbed*.351
      c[j+2]=c[j+2]*light+rubbed*.39
      s[i]=Math.max(.15,Math.min(1,s[i]+ao*.37-rubbed*.61))
    }
  })
  return model
}
