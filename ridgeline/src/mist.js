// The air varies slowly compared with the depth of a blade of grass. Sample
// it on a small grid of camera rays, then resolve transmission at the exact
// depth of every pixel. The portable and WebGL paths share these samples.
// RGB is scattered light. Alpha stores a multiplier for the reference density.
export const mistWidth=81,mistHeight=47,mistScale=100

function plane(data,stride,i,u,v){
  const a=data[i]+(data[i+1]-data[i])*u
  const b=data[i+stride]+(data[i+stride+1]-data[i+stride])*u
  return a+(b-a)*v
}

// Periodic value noise with a private seed. Bake the small eddies once so
// camera motion, frame rate and playtest order can't change the pattern.
let clouds
function noise(a,x,y){
  const i=Math.floor(x),j=Math.floor(y)
  return plane(a,257,(i&255)+(j&255)*257,x-i,y-j)
}
function cloudTile(){
  const base=new Float32Array(257*257),tile=new Float32Array(base.length)
  let seed=718
  for(let i=0;i<base.length;i++){
    seed=Math.imul(seed,1664525)+1013904223|0
    base[i]=seed/2147483648
  }
  for(let y=0;y<=256;y++)for(let x=0;x<=256;x++){
    let sum=0
    for(let size=32;size>=2;size>>=1){
      const a=x/size,b=y/size,i=a|0,j=b|0,mask=256/size-1,u=a-i,v=b-j
      const s=u*u*(3-2*u),t=v*v*(3-2*v)
      const top=(j&mask)*257,bottom=((j+1)&mask)*257,l=i&mask,r=(i+1)&mask
      sum+=((base[top+l]*(1-s)+base[top+r]*s)*(1-t)+
            (base[bottom+l]*(1-s)+base[bottom+r]*s)*t)*Math.sqrt(size/32)
    }
    tile[y*257+x]=sum
  }
  return tile
}

// A soft version of the terrain lets the banks settle in gullies without
// tracing every trench or popping over the edge of a ridge. Bound the cost
// even on the 2 km maps. Created only for scenes that actually use fog.
function groundField(land){
  const extent=land?.bound??80
  const n=Math.min(256,Math.ceil(extent/2)),stride=n+1
  const data=new Float32Array(stride*stride),scale=n/(2*extent)
  if(land)for(let z=0,i=0;z<=n;z++)for(let x=0;x<=n;x++)
    data[i++]=land.height(x/scale-extent,z/scale-extent)
  return (x,z)=>{
    const a=Math.max(0,Math.min(n,x*scale+n/2)),b=Math.max(0,Math.min(n,z*scale+n/2))
    const i=Math.min(n-1,a|0),j=Math.min(n-1,b|0)
    return plane(data,stride,i+j*stride,a-i,b-j)
  }
}

export function sampleMist(env,camera,clock=0,wind){
  const {air,night,land,infernoGlow,fire}=env
  if(!air?.visibility)return null
  const firelight=infernoGlow&&fire?.field
  const {grid,ground}=env.mist??={grid:new Uint8ClampedArray(mistWidth*mistHeight*4),ground:groundField(land)}
  clouds??=cloudTile()
  const m=camera.matrixWorld.elements,p=camera.projectionMatrix.elements
  const [r,g,b]=air.color
  const warm=!night&&land?.arid
  // Trace through the part of the column that contributes most of the
  // scattered light. Wind is in metres/second. A little shear keeps the
  // low layer moving gently in calm conditions.
  const reach=Math.min(84,14+air.visibility*.32)
  const dx=clock*(.27+(wind?.x??0)*.18),dz=clock*(.09+(wind?.z??0)*.18)
  const steps=6
  for(let row=0,k=0;row<mistHeight;row++){
    const v=(1-2*row/(mistHeight-1))/p[5]
    for(let col=0;col<mistWidth;col++){
      const u=(2*col/(mistWidth-1)-1)/p[0],len=Math.sqrt(1+u*u+v*v)
      const x=(m[0]*u+m[4]*v-m[8])/len,y=(m[1]*u+m[5]*v-m[9])/len,z=(m[2]*u+m[6]*v-m[10])/len
      let column=0,eddies=0,heat=0
      for(let i=0;i<steps;i++){
        const d=reach*(i+.5)/steps,px=m[12]+d*x,pz=m[14]+d*z,py=m[13]+d*y
        const height=Math.max(0,py-ground(px,pz))
        const band=noise(clouds,1.35*(px-dx)+py*2.3,1.35*(pz-dz)-py*3.7)
        const curl=noise(clouds,2.8*(pz-.72*dz)+py*8,2.8*(px-.72*dx)+py*5)
        const billow=band*.65+curl*.35
        const weight=1/(1+.055*height*height)
        column+=weight*Math.max(.2,1+billow*.85)
        eddies+=billow*weight
        if(firelight)heat+=fire.radiance(px,py,pz)*weight
      }
      // The broad shoulder follows the same direction as the sun and moon.
      const sun=Math.max(0,x*.3564+y*.1892-z*.9149)
      const glow=sun**10,core=1/(1+155*(1-sun)),up=Math.min(1,Math.max(0,y*1.8))
      const wisp=eddies/steps
      if(infernoGlow){
        // Low smoke catches the orange skyline. Keep the upper sky dark
        // and roll off into amber near a fire to leave the flame cores hot.
        const bank=Math.min(1,column/steps),lit=heat/(.8+heat)
        if(night){
          const ember=45*bank+35*wisp+88*lit+22*core
          grid[k++]=77+ember-53*up
          grid[k++]=34+.44*ember-17*up
          grid[k++]=23+.13*ember+3*up
        }else{
          const amber=26*bank+43*wisp+42*lit+32*glow+66*core
          grid[k++]=186+amber-60*up
          grid[k++]=117+.62*amber-12*up
          grid[k++]=76+.22*amber+26*up
        }
      }else if(night){
        const light=glow*12+core*34+wisp*14
        grid[k++]=r+8+light-up*17
        grid[k++]=g+13+light*1.16-up*25
        grid[k++]=b+15+light*1.27-up*32
      }else{
        const light=wisp*31+core*42
        grid[k++]=r+light+glow*68-up*47+(warm?18:0)
        grid[k++]=g+light+glow*24-up*28+(warm?6:0)
        grid[k++]=b+light-glow*17-up*9-(warm?13:0)
      }
      grid[k++]=mistScale*(.045+1.13*column/steps)*len*len
    }
  }
  return grid
}
