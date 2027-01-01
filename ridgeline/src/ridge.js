// Reuse a proof through head bob and small steps. Enlarge the cone to
// cover every eye in this cube, including the depth to the tested slice.
const travel=.125

// The tile builder already sampled the whole mesh, including all canal
// cuts and foundations. Keep its regular interior for WebGL without
// cloning the grid or attaching a large typed array to Three's userData.
const tiles=new WeakMap()
export function registerTiles(root,heights,n,edge){
  if(!Number.isInteger(edge))return
  const offset=(n-edge)/2
  for(let row=0;row<=edge;row++){
    const start=(row+offset)*(n+1)+offset
    heights.copyWithin(row*(edge+1),start,start+edge+1)
  }
  tiles.set(root,new RidgeView({edge,heights:heights.subarray(0,(edge+1)**2)}))
}
export const tileRidges=root=>tiles.get(root)

function planeGrid(geometry){
  const edge=geometry.userData.gridEdge
  const n=geometry.parameters.widthSegments,offset=(n-edge)/2
  const p=geometry.attributes.position,heights=new Float32Array((edge+1)**2)
  for(let z=0,k=0;z<=edge;z++)for(let x=0;x<=edge;x++)
    heights[k++]=p.getY((offset+z)*(n+1)+offset+x)
  return {edge,heights}
}

// A complete row or column of the rendered heightfield can hide an
// entire scenery tile. Only use the regular 2 m interior. Every segment
// along a grid line is an actual edge of the triangle mesh, including
// the lips of water basins, graded sites and hand-sculpted ridges.
export class RidgeView {
  constructor(source){
    const {edge,heights}=source.isBufferGeometry?planeGrid(source):source
    this.edge=edge
    this.heights=heights
    this.peak=-Infinity
    for(let i=0;i<heights.length;i++)if(heights[i]>this.peak)this.peak=heights[i]
    this.cache=new WeakMap()
    this.eye={x:Infinity,y:Infinity,z:Infinity}
    this.version=0
  }
  prepare(camera,diagonal){
    // The entire near plane must be above the ground. Otherwise the only
    // intersection with the hill could be behind the clipping plane.
    const {edge,heights}=this,{x,y,z}=camera.position
    const pad=camera.near*diagonal+.12
    if(pad>1||Math.max(Math.abs(x),Math.abs(z))+pad>edge)return null
    const right=Math.ceil((x+pad+edge)*.5),bottom=Math.ceil((z+pad+edge)*.5)
    for(let j=Math.floor((z-pad+edge)*.5);j<=bottom;j++)
      for(let i=Math.floor((x-pad+edge)*.5);i<=right;i++)
        if(heights[j*(edge+1)+i]>=y-pad)return null
    const e=this.eye
    if(Math.abs(e.x-x)>travel||Math.abs(e.y-y)>travel||Math.abs(e.z-z)>travel){
      e.x=x;e.y=y;e.z=z
      this.version++
    }
    return this
  }
  // Only immutable terrain and prop boxes are submitted to this cache.
  hidden(box){
    // Flat districts have no ridge above the sight line to most props.
    if(this.peak<=Math.min(this.eye.y,box.max.y))return false
    let memo=this.cache.get(box)
    if(!memo)this.cache.set(box,memo={})
    if(memo.version!==this.version){
      memo.hidden=this.occluded(box)
      memo.version=this.version
    }
    return memo.hidden
  }
  occluded({min,max}){
    const {eye,edge,heights}=this
    const x0=min.x-eye.x,x1=max.x-eye.x,z0=min.z-eye.z,z1=max.z-eye.z
    // Project all corners onto a plane perpendicular to the dominant
    // horizontal axis. Enlarge the bounds and round the span outwards.
    const across=Math.max(x0,-x1)>Math.max(z0,-z1)
    const a=across?x0:z0,b=across?x1:z1,sign=a>0?1:-1
    const pad=.15+travel,near=(sign>0?a:-b)-pad,far=(sign>0?b:-a)+pad
    if(near<8)return false
    const l=(across?z0:x0)-pad,r=(across?z1:x1)+pad,h=max.y-eye.y+pad
    const left=l/(l<0?near:far),right=r/(r>0?near:far),top=h/(h>0?near:far)
    const forward=(across?eye.x:eye.z)+edge,side=(across?eye.z:eye.x)+edge
    const along=across?1:edge+1,step=across?edge+1:1
    const low=side-travel*(1+Math.abs(left)),high=side+travel*(1+Math.abs(right))
    const ceiling=eye.y+.10+travel*(1+Math.abs(top))
    let row=sign>0?Math.ceil((forward+1.25)*.5):Math.floor((forward-1.25)*.5)
    // A single low vertex keeps the whole box for this slice. Skipping
    // some more distant rows can only leave extra objects in the draw.
    for(;row>=0&&row<=edge;row+=sign){
      const d=sign*(2*row-forward)
      if(d>=near)break
      const first=Math.floor((low+d*left)*.5),last=Math.ceil((high+d*right)*.5)
      if(first<0||last>edge)break
      const y=ceiling+d*top,end=row*along+last*step
      let i=row*along+first*step
      while(i<=end&&heights[i]>y)i+=step
      if(i>end)return true
      if(d>40)row+=sign*2
    }
    return false
  }
}
