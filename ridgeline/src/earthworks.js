// A crater or a firing step edits the same two-metre vertex lattice as
// a Studio terrain brush. Removing the prop exposes the original grades.
// Merge intersecting depressions by depth so painting twice cannot turn
// them into an impassable pit. Nearby walk-in foundations take priority.
const last=new WeakMap()
export const reshapesGround=k=>k==='crater'||k==='redoubt'||k==='casemate'
const ease=q=>q<=0?0:q>=1?1:q*q*(3-2*q)
export function earthworks(base,items){
  const features=items.filter(o=>reshapesGround(o.k))
  if(!features.length)return base
  const key=JSON.stringify(features),cached=last.get(base)
  if(cached?.key===key)return cached.terrain
  const {bound}=base,half=bound/2+16,n=half*2+1
  const low=new Float32Array(n*n),high=new Float32Array(n*n)
  for(const o of features){
    const crater=o.k==='crater',roof=o.k==='casemate',radius=(crater?4.5:roof?10:6)*o.s
    for(let j=Math.max(-half,Math.ceil((o.z-radius)/2));j<=Math.min(half,(o.z+radius)/2);j++)
      for(let i=Math.max(-half,Math.ceil((o.x-radius)/2));i<=Math.min(half,(o.x+radius)/2);i++){
        const ix=(j+half)*n+i+half,x=Math.abs(i*2-o.x)/radius,z=Math.abs(j*2-o.z)/radius
        if(crater){
          const q=Math.hypot(x,z)
          low[ix]=Math.min(low[ix],-1.55*o.s*ease((.77-q)/.63))
          high[ix]=Math.max(high[ix],.39*o.s*ease(1-Math.abs(q-.79)/.21))
        }else{
          const edge=1-Math.max(x,z)
          // Walkable armoured shelter. The sloping faces and roof share
          // the exact heights used for sight, rounds and movement.
          const y=roof?5*Math.min(1,edge/.6):2.2*ease(edge/.68)
          high[ix]=Math.max(high[ix],y*o.s)
        }
      }
  }
  for(let i=0;i<low.length;i++)low[i]+=high[i]
  function height(x,z){
    const y=base.height(x,z)
    const a=x*.5+half,b=z*.5+half
    if(a<0||b<0||a>=n-1||b>=n-1)return y
    const i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,t=i+n*j
    if(u+v<=1)return y+low[t]*(1-u-v)+u*low[t+1]+v*low[t+n]
    return y+low[t+n+1]*(u+v-1)+(1-u)*low[t+n]+(1-v)*low[t+1]
  }
  const terrain={...base,undisturbed:base,height}
  last.set(base,{key,terrain})
  return terrain
}
