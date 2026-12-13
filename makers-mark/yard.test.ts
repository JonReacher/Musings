import assert from 'node:assert/strict'
import {free,route} from './first'
for(let z=3.3;z<=5.1;z+=.025)assert(free(0,z))
for(let x of [-6,-4,-2,2,4,6])assert(!free(x,4.29))
assert(!free(4.45,7))
for(let start of [[-7,6],[7,7],[-1.48,10.43],[0,11],[3,10],[6,10]]){
 for(let end of [[-3.22,-2.13],[0,-1.62],[3.28,-2.18],[-1.72,1.85],[2.68,1.19],[-3.42,1.85],[-3.16,-1.88],[-3.23,.55],[1.02,2.12]]){
 const points=route(...start,...end)
 assert(points.length>0)
 assert(points.every(p=>free(p.x,p.z)))
 assert(points.some(p=>Math.abs(p.x)<1.2&&Math.abs(p.z-4.29)<.1))
 }}
// Hold forward from the default viewpoint, then back out again.
let x=-1.48,z=10.43
for(let sign of [1,-1]){
 for(let i=0;i<85;i++){
 const a=x+Math.sin(.202)*sign*.1,b=z-Math.cos(.202)*sign*.1
 if(free(a,z))x=a
 if(free(x,b))z=b
 }
 assert(sign===1?z<3:z>10)}
console.log('Yard entry, collision, exit and 54 routes passed')
assert(!free(-3.7,6.5))
for(const start of [[0,-1.62],[-1.48,10.43],[6,10]]){
 const path=route(...start,-3.7,8.64)
 assert(path.length&&path.every(p=>free(p.x,p.z)))
}
