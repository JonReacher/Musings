import assert from 'node:assert/strict'
import {navigation} from './first'
import {riverGate} from './riverGate'
import {stations} from './stations'

const {free,route}=navigation(riverGate)
const {position,yaw}=riverGate.spawn
assert.deepEqual(riverGate.spawn,{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058})
assert.deepEqual(stations.map(({id})=>riverGate.equipment[id]?.stand),[
 [-3.22,-2.13],[0,-1.62],[3.28,-2.18],[-1.72,1.85],[2.68,1.19],
 [-3.42,1.85],[-3.16,-1.88],[-3.23,.55],[1.02,2.12],[-3.7,8.12],
])
const gate=[position[0],position[2]] as const
assert(free(...gate))
for(let z=3.3;z<=5.1;z+=.025)assert(free(0,z))
for(let x of [-6,-4,-2,2,4,6])assert(!free(x,4.29))
assert(!free(4.45,7))
for(const start of [[-7,6],[7,7],gate,[0,11],[3,10],[6,10]] as const){
 for(const {id} of stations){
 const end=riverGate.equipment[id]!.stand
 const points=route(...start,...end)
 assert(points.length>0,id)
 assert.deepEqual(points.at(-1),{x:end[0],z:end[1]})
 assert(points.every(p=>free(p.x,p.z)))
 if(id!=='knight')assert(points.some(p=>Math.abs(p.x)<1.2&&Math.abs(p.z-4.29)<.1))
 }}
// Hold forward from the default viewpoint, then back out again.
let [x,z]=gate
for(let sign of [1,-1]){
 for(let i=0;i<85;i++){
 const a=x+Math.sin(-yaw)*sign*.1,b=z-Math.cos(yaw)*sign*.1
 if(free(a,z))x=a
 if(free(x,b))z=b
 }
 assert(sign===1?z<3:z>10)}
assert(!free(-3.7,6.5))
for(const start of [[0,-1.62],gate,[6,10]] as const){
 const path=route(...start,-3.7,8.64)
 assert(path.length&&path.every(p=>free(p.x,p.z)))
}

// A fixture can change the floor and equipment without mutating River Gate.
const testRoom=navigation({
 ...riverGate,
 floor:[[-3,3,-2,4]],
 obstacles:[[1,2,-1,1]],
 equipment:{forge:{at:[0,1.32,1],stand:[0,2.4],obstacle:[-.9,.62,.56,1.44]}},
})
assert(testRoom.free(-1.72,.46)&&!free(-1.72,.46))
assert(!testRoom.free(0,1)&&free(0,1))
assert(!testRoom.free(1.5,0)&&!testRoom.free(...gate))
assert.deepEqual(testRoom.route(0,3,0,1),[])
assert(testRoom.route(0,3,0,2.4).length)
console.log('Yard entry, collision, exit, 60 station routes and alternate floor passed')
