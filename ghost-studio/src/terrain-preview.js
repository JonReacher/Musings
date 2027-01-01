import {baseHeight,maxGrade,minGrade} from '../../ridgeline/src/landform.js'
import {groundTones} from '../../ridgeline/src/regions.js'
import {noise2,ramp} from '../../ridgeline/src/terrain-noise.js'

// Interpolate the lit vertices directly into a small bitmap. Adjacent
// triangles share their edge, without antialiasing cracks or WebGL setup.
function triangle({width,data},a,b,c){
  const dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y,area=dx*ey-dy*ex
  if(area<=0)return
  const left=Math.ceil(Math.min(a.x,b.x,c.x)),right=Math.max(a.x,b.x,c.x)
  const top=Math.ceil(Math.min(a.y,b.y,c.y)),bottom=Math.max(a.y,b.y,c.y)
  for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const u=((x-a.x)*ey-(y-a.y)*ex)/area,v=((y-a.y)*dx-(x-a.x)*dy)/area,t=1-u-v
    if(u<0||v<0||t<0)continue
    const k=(y*width+x)*4
    data[k]=a.r*t+b.r*u+c.r*v
    data[k+1]=a.g*t+b.g*u+c.g*v
    data[k+2]=a.b*t+b.b*u+c.b*v
    data[k+3]=255
  }
}

// Sample the entire base, independently of its real grid allocation.
// Even in the kilometre overview, measure slopes over the local 2 m grid.
export function terrainPreview(canvas,recipe,region,centre,gentle){
  const {width,height}=canvas,ctx=canvas.getContext('2d')
  const {size,seed,relief}=recipe,span=centre?Math.min(size,160):size
  const n=Math.min(span/2,144),step=span/n,stride=n+1
  const points=[],rise=Math.max(1,Math.min(2.3,Math.sqrt(span/248)))
  const [green,dry]=groundTones[region]
  const altitude=(x,z)=>Math.max(minGrade,Math.min(maxGrade,baseHeight(recipe,x,z)*relief))/100
  let min=Infinity,max=-Infinity,top=Infinity,flat=0
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const x=i*step-span/2,z=j*step-span/2,h=altitude(x,z)
    const y=(.36*x+z)*.5-rise*h
    min=Math.min(min,h);max=Math.max(max,h)
    top=Math.min(top,y)
    points.push({x:x-.36*z,y,h})
  }
  const base=.34*span-rise*min+span*.026
  const scale=Math.min((width-24)/(1.36*span),(height-20)/(base-top))
  const image=ctx.createImageData(width,height)
  for(let j=0,k=0;j<=n;j++)for(let i=0;i<=n;i++,k++){
    const a=points[k],x=i*step-span/2,z=j*step-span/2
    const dx=step===2?(points[i<n?k+1:k].h-points[i?k-1:k].h)/(i&&i<n?4:2):(altitude(x+1,z)-altitude(x-1,z))/2
    const dz=step===2?(points[j<n?k+stride:k].h-points[j?k-stride:k].h)/(j&&j<n?4:2):(altitude(x,z+1)-altitude(x,z-1))/2
    const slope=Math.sqrt(dx*dx+dz*dz),level=slope<=.21256 // tan(12°)
    if(level)flat++
    let shade=0
    for(let t=1;t<=10&&t<=i&&t<=j;t++){
      const horizon=(points[k-t*(stride+1)].h-a.h)/(step*t)
      shade=Math.max(shade,ramp((horizon-.55)*1.4))
    }
    const sun=Math.max(0,(.64*dx+.54*dz+.54)/Math.sqrt(1+slope*slope))
    const light=.54+.91*sun*(1-.68*shade)+.13*(a.h-min)/Math.max(.1,max-min)
    const grain=noise2(seed+7,x,z,14),rock=ramp((slope-.38+grain*.11)/.52)
    const patch=ramp(.37+grain*.4+.2*noise2(seed,x,z,45))
    const tint=gentle&&level?.78:0
    function channel(shift,stone,highlight){
      const field=(green>>shift&255)*(1-patch)+(dry>>shift&255)*patch
      return ((field*(1-rock)+stone*rock)*(1-tint)+highlight*tint)*light
    }
    a.r=channel(16,160,47);a.g=channel(8,152,229);a.b=channel(0,139,197)
    a.x=width/2+scale*a.x
    a.y=height/2+scale*(a.y-(top+base)*.5)
    // The two front edges form a shallow, darker cutaway.
    if(j===n||i===n){
      const m=j===n?1:stride
      for(const offset of i===n&&j===n?[1,stride]:[m]){
        if(offset===1?!i:!j)continue
        const b=points[k-offset],tone=offset===1?1:.74
        const foot=p=>({x:p.x,y:p.y+scale*((p.h-min)*rise+span*.026),r:23,g:32,b:31})
        const edge=p=>({...p,r:85*tone,g:77*tone,b:60*tone})
        const l=a.x<b.x?a:b,r=l===a?b:a
        triangle(image,edge(l),edge(r),foot(r))
        triangle(image,edge(l),foot(r),foot(l))
      }
    }
    if(i&&j){
      const north=points[k-stride],west=points[k-1]
      triangle(image,points[k-stride-1],north,west)
      triangle(image,west,north,a)
    }
  }
  ctx.putImageData(image,0,0)
  return {min:Math.round(min),max:Math.round(max),gentle:Math.round(100*flat/points.length)}
}
