import {isMission} from './world.js'
import {localGround} from './grounding.js'

// Step the masonry by whole courses. On shallow sites the original level
// span stays intact. On a bank each run extends below its downhill corner.
const pitch=.862
const course=(fit,x)=>Math.round((fit?.(x,0)??0)/.35)*.35
export function masonry(fit,adobe=false){
  const step=adobe?1:pitch,half=adobe?3.5:2.9925,edge=adobe?.355:.282
  const runs=[],caps=[]
  for(let i=-3;i<=3;i++){
    const x=i*step,y=course(fit,x)
    const left=Math.max(-half,(i-.5)*step),right=Math.min(half,(i+.5)*step)
    let run=runs.at(-1)
    if(!run||run.y!==y)runs.push(run={left,y,drop:0})
    run.right=right
    if(fit)for(const u of [left,x,right])for(const v of [-edge,0,edge])
      run.drop=Math.max(run.drop,y-fit(u,v))
    caps.push({x,y})
  }
  return {runs,caps}
}

// Keep rails level over small bumps. Longer spans follow each post.
export function postLevel(fit,x){
  const y=fit?.(x,0)??0
  return Math.abs(y)<.1?0:y
}

// The vault path and the planted boot can cross different stones or posts.
// 'along' is measured on the long world axis from the object's centre.
export function crossingHeight(world,o,along,post=false){
  if(!isMission(world.map)||o.k!=='wall'&&o.k!=='fence')return o.y
  const fit=localGround(o,o.y,world.meshGround)
  const x=(o.r>=2?-along:along)/o.s
  if(o.k==='wall')return o.y+course(fit,Math.max(-3,Math.min(3,Math.round(x/pitch)))*pitch)*o.s
  const t=Math.max(-2,Math.min(2,x/1.5))
  if(post)return o.y+o.s*postLevel(fit,Math.round(t)*1.5)
  const i=Math.floor(t),a=postLevel(fit,i*1.5),b=postLevel(fit,Math.ceil(t)*1.5)
  return o.y+o.s*(a+(b-a)*(t-i))
}
