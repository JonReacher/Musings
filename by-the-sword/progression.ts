// Cumulative personal XP. The last rate continues into mastery. Assistants
// and guild ranks have their own progression and never use these bands.
const bands = [[12,10], [30,15], [50,36], [70,50], [Infinity,155]]

export function smithingXP(level:number) {
  let start = 0, total = 0
  for (const [end,rate] of bands) {
    total += (Math.min(level,end)-start)*rate
    if (level <= end) break
    start = end
  }
  return total
}

export function smithingLevel(xp:number) {
  let start = 0
  for (const [end,rate] of bands) {
    const cost = (end-start)*rate
    if (xp < cost) return start + Math.floor(xp/rate)
    xp -= cost
    start = end
  }
  return start
}

// Indexed by tier. These are entry requirements, separate from the
// family's difficulty, which still controls timing, quality and practice.
export const designLevels = [0, 0, 50, 70, 80, 100]
export const orderStanding = [0, 0, 15, 30, 50, 85]
export const weeklyLimit = 14
export const fullStanding = 100

// Leave the village and introductions open. Beyond them a name needs a
// body of personal work. Making something only raises the ceiling. An
// actual transaction or witness is still needed in each region.
export function standingLimit(handForged:number, priorStanding=0) {
  return Math.min(fullStanding, Math.max(10, Math.max(5,priorStanding) + Math.floor(handForged/2)))
}
