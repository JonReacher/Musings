// Choose the material path once. Changing resolution never rebuilds the room.
export function workshopGraphics(mode: string, renderer: string) {
  const emulated = /swiftshader|llvmpipe|software|softpipe|basic render driver/i.test(renderer)
  const integrated =
    /\bIntel(?:\(R\))?\s+(?:U?HD|Iris|Xe|Graphics|Arc(?:\(TM\))? (?:\d{3}[VT] )?Graphics)\b/i.test(renderer) ||
    /\bRadeon(?:\s?\(TM\))?\s+(?:Graphics|(?:RX )?Vega (?:\d|1\d)|\d{3}M|R[2357] Graphics)\b/i.test(renderer)
  // Some browsers withhold the adapter name. Automatic should start at a
  // safe budget and sharpen as the player moves on an unreported GPU.
  const baked = mode === 'low' || (mode === 'auto' && (emulated || integrated || !renderer?.trim()))
  return { baked, emulated, scale: baked && !emulated ? resolution(mode === 'auto') : undefined }
}

// Performance keeps its original ceiling. Automatic can spend spare time
// on a sharper view, up to the screen's own resolution or the last step.
const pixels = [360_000, 470_000, 610_000, 850_000, 1_100_000]
function resolution(automatic: boolean) {
  let level = 2
  const ceiling = automatic ? pixels.length - 1 : level
  let last: number | undefined
  let count = 0,
    late = 0,
    costly = 0,
    elapsed = 0,
    headroom = 0
  let recovering = false

  // Never time the gap across a menu, idle throttle or resize. Retain the
  // chosen pixel budget when the player steps away from the bench.
  function reset() {
    last = undefined
    count = late = costly = elapsed = headroom = 0
  }

  function sample(now: number, nativePixels: number) {
    const dt = last === undefined ? 0 : now - last
    if (!(dt > 0 && dt <= 250)) {
      reset()
      last = now
      return false
    }
    last = now
    count++
    elapsed += dt
    // Allow refresh timestamp rounding at 30 Hz. Two late frames in 40
    // still meet the 95% target. React earlier under sustained overload.
    if (dt > 1000 / 30 + 0.2) late++
    if (dt > 22) costly++
    if (count < 40 && (count < 12 || late < 10)) return false

    const before = level
    if (late > 2) {
      level = Math.max(0, level - 1)
      recovering = true
      headroom = 0
    } else {
      // Require a much faster p95 before increasing detail. Wait longer
      // after a cut to avoid repeated switches near the same threshold.
      headroom = costly <= 2 && late === 0 ? headroom + elapsed : 0
      if (level < ceiling && pixels[level] < nativePixels && headroom >= (recovering ? 7000 : 3000)) {
        level++
        recovering = false
      }
    }
    count = late = costly = elapsed = 0
    if (level === before) return false
    reset()
    return true
  }

  return {
    get pixels() {
      return pixels[level]
    },
    sample,
    reset,
  }
}
