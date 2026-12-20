import assert from 'node:assert/strict'
import {navigation} from './first'
import {follow} from './walking'
import {apprenticeSpawn,riverGate} from './riverGate'
import {stations} from './stations'
import './scenery.test'

const yard = navigation(riverGate)
const {free,clear,route} = yard
const {position,yaw} = riverGate.spawn
const stands = stations.map(({id}) => riverGate.equipment[id]!.stand)
assert.deepEqual(riverGate.spawn,{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058})
assert.deepEqual(stands,[
  [-3.22,-2.13],[0,-1.62],[3.28,-2.18],[-1.72,1.85],[2.68,1.19],
  [-3.42,1.85],[-3.16,-1.88],[-3.23,.55],[1.02,2.12],[-3.7,8.12],
])
const gate = [position[0],position[2]] as const
const doorway = [apprenticeSpawn.position[0],apprenticeSpawn.position[2]] as const
assert(free(...doorway))
assert(doorway[1] < riverGate.floor[0][3] && doorway[1] > riverGate.floor[0][2])
assert(free(...gate))
for (let z=3.3; z<=5.1; z+=.025) assert(free(0,z))
for (const x of [-6,-4,-2,2,4,6]) assert(!free(x,4.29))
assert(!free(4.45,7))
assert(!free(-3.7,6.5))

type Point = {x: number, z: number}
const point = ([x,z]: readonly number[]) => ({x,z})
// Check every leg independently of the planner's visibility test, including
// the first step from the actual start and the last step onto the stand.
function sample(room: typeof yard, a: Point, b: Point) {
  const n = Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.005))
  for (let i=0; i<=n; i++) {
    const x = a.x+(b.x-a.x)*i/n, z = a.z+(b.z-a.z)*i/n
    if (!room.free(x,z)) assert.fail(`Blocked at ${x},${z} between ${a.x},${a.z} and ${b.x},${b.z}`)
  }
}

function checkRoute(room: typeof yard, start: readonly [number,number], end: readonly [number,number]) {
  const path = room.route(...start,...end)
  assert.deepEqual(path.at(-1),point(end),`No route from ${start} to ${end}`)
  let previous = point(start), length = 0, crossed = false
  for (const p of path) {
    sample(room,previous,p)
    length += Math.hypot(p.x-previous.x,p.z-previous.z)
    // A single long leg can pass through the doorway without a waypoint there.
    if ((previous.z-4.29)*(p.z-4.29)<=0 && previous.z!==p.z) {
      const t = (4.29-previous.z)/(p.z-previous.z)
      assert(Math.abs(previous.x+t*(p.x-previous.x))<1.2)
      crossed = true
    }
    previous = p
  }
  if ((start[1]-4.29)*(end[1]-4.29)<0) assert(crossed)

  // Sample the actual motion between rendered frames too. A 420 ms frame
  // can cover several curve vertices. Stops and footfalls use arc length.
  for (const dt of [1/60,.2,.42]) {
    const step = follow(point(start),path,room.clear)
    let last = point(start), travelled = 0
    for (let frame=0; ; frame++) {
      assert(frame<1500,`Stalled between ${start} and ${end}`)
      const state = step(dt)
      sample(room,last,state.position)
      // Reproduce lateral camera movement at the left doorpost. Even
      // opposite extremes of the stride must leave a clear sightline.
      for (const sign of [-1,1]) {
        const a = {x:last.x+sign*room.swayRadius(last), z:last.z}
        const b = {x:state.position.x-sign*room.swayRadius(state.position), z:state.position.z}
        assert(room.clear(a,b), 'head sway clipped a corner')
      }
      assert(state.travelled<=1.9*dt+1e-8)
      travelled += state.travelled
      assert(Math.abs(state.remaining+travelled-length)<1e-8)
      last = state.position
      if (state.arrived) {
        assert.deepEqual(last,point(end))
        assert.equal(state.remaining,0)
        break
      }
      assert(state.travelled>0)
    }
  }
}

// All six yard starts, the apprentice entrance and every station pair,
// including the return to the knight and selecting the current station again.
for (const start of [[-7,6],[7,7],gate,doorway,[0,11],[3,10],[6,10],...stands] as const) {
  for (const end of stands) checkRoute(yard,start,end)
}
for (const start of [stands[1],gate,[6,10]] as const) checkRoute(yard,start,[-3.7,8.64])

// A clear line through all three floor rectangles needs no grid steps.
// Forge is behind the jamb. A gentle turn should replace the sharp corner.
assert.deepEqual(route(...gate,...stands[1]),[point(stands[1])])
assert.equal(yard.swayRadius({x:0,z:8}),.018)
assert(!clear(point(gate),point(stands[3])))
const forge = [point(gate),...route(...gate,...stands[3])]
assert(forge.length<12)
const headings = forge.slice(1).map((p,i) => Math.atan2(p.x-forge[i].x,forge[i].z-p.z))
const turns = headings.slice(1).map((h,i) => Math.abs(h-headings[i]))
assert(turns.filter(turn => turn>.01).length>=3)
assert(Math.max(...turns)<.15)

// A diagonal grid edge on the old route clipped the jamb despite both ends
// being walkable. Test both directions, including a long, slow frame.
const outside = {x:-1.08,z:4.08}, inside = {x:-1.24,z:3.92}
assert(free(outside.x,outside.z) && free(inside.x,inside.z))
assert(!clear(outside,inside) && !clear(inside,outside))
checkRoute(yard,[-1.08,4.08],[-1.24,3.92])
checkRoute(yard,[-1.24,3.92],[-1.08,4.08])

// Same route with unevenly spaced nodes. Look 1.35 m along the bend, then
// clamp to the destination when fewer than 1.35 m remain.
for (const path of [
  [{x:0,z:1},{x:3,z:1}],
  [{x:0,z:.3},{x:0,z:.9},{x:0,z:1},{x:.04,z:1},{x:2,z:1},{x:3,z:1}],
]) {
  const step = follow({x:0,z:0},path,clear)
  const first = step(.1)
  assert(Math.abs(first.ahead.x-.41)<1e-8 && first.ahead.z===1)
  let state = first
  for (let i=0; state.remaining>1.35 && i<30; i++) state = step(.1)
  assert(state.remaining<=1.35)
  assert.deepEqual(state.ahead,{x:3,z:1})
}

// Hold forward from the default viewpoint, then back out again.
let pos = point(gate)
for (const sign of [1,-1]) {
  for (let i=0; i<85; i++) {
    const next = {x:pos.x+Math.sin(-yaw)*sign*.1,z:pos.z-Math.cos(yaw)*sign*.1}
    assert(clear(pos,next))
    pos = next
  }
  assert(sign===1 ? pos.z<3 : pos.z>10)
}

// An alternate floor and equipment leave River Gate alone.
const testRoom = navigation({
  ...riverGate,
  floor:[[-3,3,-2,4]],
  obstacles:[[1,2,-1,1]],
  equipment:{forge:{at:[0,1.32,1],stand:[0,2.4],obstacle:[-.9,.62,.56,1.44]}},
})
assert(testRoom.free(-1.72,.46) && !free(-1.72,.46))
assert(!testRoom.free(0,1) && free(0,1))
assert(!testRoom.free(1.5,0) && !testRoom.free(...gate))
assert.deepEqual(testRoom.route(0,3,0,1),[])
checkRoute(testRoom,[0,3],[0,2.4])
checkRoute(testRoom,[0,3],[0,-1])

// A gap narrower than a grid step must still separate disconnected floors.
const gap = navigation({...riverGate,floor:[[-2,-.001,-1,1],[.001,2,-1,1]],obstacles:[],equipment:{}})
assert.deepEqual(gap.route(-1,0,1,0),[])
assert.deepEqual(gap.route(-.05,0,.05,0),[])
console.log('170 station routes, doorway turns, frame motion at 60/5 fps and 420 ms, look-ahead and alternate floors passed')
