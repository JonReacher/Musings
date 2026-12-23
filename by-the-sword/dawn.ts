import { MathUtils, type PerspectiveCamera, type Vector3 } from 'three'
import type { Anchor, WorkshopDefinition } from './room'

// Animate the camera only. The smith's walkable position stays beside the cot.
export function bedtime(
  cot: Anchor, room: WorkshopDefinition, eye: Vector3, yaw: number, pitch: number,
  advance: () => void,
) {
  const curtain = document.createElement('dialog')
  curtain.id = 'working'
  curtain.className = 'dawn'
  curtain.setAttribute('aria-label', 'Resting until morning')
  curtain.oncancel = e => e.preventDefault()
  document.body.append(curtain)
  curtain.showModal()

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const lower = reduced ? 130 : 1050
  const hold = reduced ? 80 : 360
  const rise = reduced ? 150 : 1100
  const { smoothstep, lerp } = MathUtils
  const [x, , z] = cot.at
  // Frame both the anvil and the fire when the smith sits up.
  const [fx, , fz] = room.equipment.forge?.at ?? [0, 0, 0]
  const [hx, hz] = room.sounds.hearth
  const facing = Math.atan2(eye.x - lerp(fx, hx, .4), eye.z - lerp(fz, hz, .4))
  let last = performance.now(), elapsed = 0, awake = false

  function frame(ms: number, camera: PerspectiveCamera) {
    if (!curtain.open || !curtain.isConnected) return false
    // Even a slow frame or a suspended tab must show black before settlement.
    const dt = Math.max(0, ms - last)
    last = ms
    const next = elapsed + (reduced ? dt : Math.min(dt, 180))
    elapsed = elapsed < lower ? Math.min(lower, next) : next
    if (!awake && elapsed >= lower + hold) {
      awake = true
      elapsed = lower + hold
      advance()
    }
    const up = smoothstep(elapsed, lower + hold, lower + hold + rise)
    const down = smoothstep(elapsed, 0, lower)
    const lean = reduced ? 0 : awake ? 1 - up : down
    camera.position.set(lerp(eye.x, x, .36 * lean), lerp(eye.y, .88, lean), lerp(eye.z, z, .36 * lean))
    camera.rotation.set(
      lerp(awake ? -.11 : pitch, awake ? .08 : -.52, lean),
      awake ? facing : yaw, .16 * lean, 'YXZ',
    )
    const fade = awake ? 1 - up : smoothstep(elapsed, reduced ? 0 : lower * .4, lower)
    curtain.style.opacity = String(fade)
    // Let the player see the workshop at standing height before the ledger returns.
    return elapsed < lower + hold + rise + (reduced ? 0 : 430)
  }
  function close() {
    curtain.close()
    curtain.remove()
    return awake ? { yaw: facing, pitch: -.11 } : { yaw, pitch }
  }
  return { frame, close }
}
