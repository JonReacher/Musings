import type {WorkshopDefinition} from './room'

type Point = {x: number, z: number}
type Rect = WorkshopDefinition['floor'][number]
type Visible = (from: Point, to: Point) => boolean

export const walkLimits = {speed:1.9, frame:.42}

const distance = (a: Point, b: Point) => Math.hypot(b.x-a.x, b.z-a.z)
const mix = (a: Point, b: Point, t: number) => ({x:a.x+(b.x-a.x)*t, z:a.z+(b.z-a.z)*t})
const inside = (x: number, z: number, [l,r,b,f]: Rect) => x>l && x<r && z>b && z<f

// Open interval on the line inside a rectangle. The segment runs from t=0 to 1.
// A line running along an edge stays outside, just as it does in free().
function interval({x,z}: Point, dx: number, dz: number, [l,r,b,f]: Rect) {
  if ((!dx && (x<=l || x>=r)) || (!dz && (z<=b || z>=f))) return
  const enter = Math.max(dx ? ((dx>0 ? l:r)-x)/dx : -Infinity, dz ? ((dz>0 ? b:f)-z)/dz : -Infinity)
  const exit = Math.min(dx ? ((dx>0 ? r:l)-x)/dx : Infinity, dz ? ((dz>0 ? f:b)-z)/dz : Infinity)
  if (enter<exit && enter<1 && exit>0) return {enter,exit}
}

export function navigation({floor, obstacles, equipment}: WorkshopDefinition) {
  const blocks = [...obstacles]
  for (const station of Object.values(equipment)) {
    if (station?.obstacle) blocks.push(station.obstacle)
  }
  const padded = blocks.map(([l,r,b,f]): Rect => [l-.22,r+.22,b-.22,f+.22])
  function free(x: number, z: number) {
    return floor.some(rect => inside(x,z,rect)) && !padded.some(rect => inside(x,z,rect))
  }

  // Even a full frame plus the opposite head offset must fit in a safe
  // square around the camera. Fade lateral sway before a tight turn.
  function swayRadius({x,z}: Point) {
    let space = 0
    for (const [l,r,b,f] of floor) space = Math.max(space, Math.min(x-l,r-x,z-b,f-z))
    for (const [l,r,b,f] of padded) space = Math.min(space, Math.max(l-x,x-r,b-z,z-f))
    const radius = .018
    const spare = space - walkLimits.speed*walkLimits.frame - radius
    return radius * Math.max(0,Math.min(1,spare/.25))
  }

  function clear(from: Point, to: Point) {
    const dx = to.x-from.x, dz = to.z-from.z
    const left = Math.min(from.x,to.x), right = Math.max(from.x,to.x)
    const back = Math.min(from.z,to.z), front = Math.max(from.z,to.z)
    for (const rect of padded) {
      if (right<=rect[0] || left>=rect[1] || front<=rect[2] || back>=rect[3]) continue
      if (interval(from,dx,dz,rect)) return false
    }
    for (const rect of floor) {
      if (left>rect[0] && right<rect[1] && back>rect[2] && front<rect[3]) return true
    }
    // A doorway can span several overlapping floor rectangles in any order.
    // Grow the covered interval from the start until the end or the first gap.
    let reach = 0
    while (true) {
      const before = reach
      for (const rect of floor) {
        const span = interval(from,dx,dz,rect)
        if (span && span.enter<reach && span.exit>reach) reach = span.exit
        if (reach>1) return true
      }
      if (reach===before) return false
    }
  }

  function route(x: number, z: number, tx: number, tz: number): Point[] {
    if (!free(x,z) || !free(tx,tz)) return []
    const start = {x,z}, end = {x:tx,z:tz}
    if (clear(start,end)) return [end]

    // Keep the 16 cm flood fill for obstructed walks. Check diagonals and
    // the final off-grid step as well as the endpoints.
    type Node = Point & {id: number, prev: Node | null}
    const step = .16
    const width = Math.max(...floor.map(r => r[1])) - Math.min(...floor.map(r => r[0]))
    const columns = Math.ceil(width/step)+1
    const queue: Node[] = [{x,z,id:0,prev:null}]
    const seen = new Set<number>([0])
    for (let i=0; i<queue.length; i++) {
      const u = queue[i]
      if (distance(u,end)<.5 && clear(u,end)) {
        const path = [end]
        for (let p=u; p.prev; p=p.prev) path.push({x:p.x,z:p.z})
        path.push(start)
        return smooth(path.reverse(),clear)
      }
      for (let dx=-1; dx<=1; dx++) for (let dz=-1; dz<=1; dz++) {
        const id = u.id+dx+dz*columns
        if (seen.has(id)) continue
        const next = {x:u.x+step*dx,z:u.z+step*dz,id,prev:u}
        if (!clear(u,next)) continue
        seen.add(id)
        queue.push(next)
      }
    }
    return []
  }
  return {free,clear,swayRadius,route}
}

function smooth(path: Point[], clear: Visible) {
  // Keep only the furthest visible stop from each bend.
  const corners = [path[0]]
  for (let i=0; i<path.length-1;) {
    let j = path.length-1
    while (j>i+1 && !clear(path[i],path[j])) j--
    corners.push(path[j])
    i = j
  }

  // Round each turn with a quadratic Bézier. Limit the trim on both sides
  // so neighbouring bends cannot overlap. Tight corners keep the safe bend.
  const result: Point[] = []
  for (let i=1; i<corners.length-1; i++) {
    const a = corners[i-1], b = corners[i], c = corners[i+1]
    const incoming = distance(a,b), outgoing = distance(b,c)
    let trim = Math.min(.75, incoming*.45, outgoing*.45)
    let bend = [b]
    for (; trim>=.04; trim/=2) {
      const entry = mix(b,a,trim/incoming), exit = mix(b,c,trim/outgoing)
      const curve = [entry]
      for (const t of [.25,.5,.75]) curve.push(mix(mix(entry,b,t),mix(b,exit,t),t))
      curve.push(exit)
      if (curve.every((p,j) => !j || clear(curve[j-1],p))) {
        bend = curve
        break
      }
    }
    result.push(...bend)
  }
  result.push(corners[corners.length-1])
  return result
}

// Advance by arc length. For movement, stop at a safe vertex if a slow frame
// would draw a chord through a wall. Looking ahead can see around a bend.
function along(start: Point, path: Point[], metres: number, clear?: Visible) {
  let position = start, travelled = 0, passed = 0
  for (const next of path) {
    const length = distance(position,next)
    const left = metres-travelled
    const step = left<length ? mix(position,next,left/length) : next
    if (passed && clear && !clear(start,step)) break
    position = step
    travelled += Math.min(left,length)
    if (left<length) break
    passed++
  }
  return {position,travelled,passed}
}

export function follow(start: Point, route: readonly Point[], clear: Visible) {
  const path = route.slice()
  let position = {x:start.x,z:start.z}, speed = 0
  let remaining = path.reduce((sum,p,i) => sum+distance(i ? path[i-1] : position,p),0)
  return (dt: number) => {
    speed = Math.min(walkLimits.speed, speed+dt*6, .55+remaining*2.6)
    const {position:next,travelled,passed} = along(position,path,speed*dt,clear)
    position = next
    if (passed) path.splice(0,passed)
    remaining = path.length ? Math.max(0,remaining-travelled) : 0
    const ahead = along(position,path,1.35).position
    return {position,travelled,ahead,remaining,arrived:!path.length}
  }
}
