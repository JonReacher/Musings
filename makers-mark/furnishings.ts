export function buildFurnishings({
  shadow,
  box,
  cyl,
  timber,
  beam,
  oak,
  metal,
  iron,
  brick,
  brass,
  lump,
  rand,
}) {
  const pi = Math.PI
  // Sawn oak tables with pegs and bracing
  function table(x, z) {
    shadow(x, z, 3.6, 1.95)
    for (let s of [-1, 1]) {
      for (let k of [-1, 1]) {
        box(
          x + 0.96 * s,
          0.43,
          z + k * 0.31,
          0.125,
          0.86,
          0.125,
          timber,
          beam,
          0.01,
        )
        shadow(x + 0.96 * s, z + k * 0.31, 0.51, 0.51)
      }
      box(x, 0.73, z + s * 0.32, 2.16, 0.17, 0.09, timber, beam)
      box(x + 0.96 * s, 0.28, z, 0.1, 0.12, 0.81)
    }
    box(x, 0.22, z, 2.11, 0.1, 0.11)
    for (let i = -2; i <= 2; i++)
      box(x, 0.87, z + i * 0.193, 2.32, 0.125, 0.19, timber, oak, 0.009)
    for (let s of [-1, 1])
      cyl(x + 0.96 * s, 0.74, z + 0.38, 0.025, 0.025, 0.04, metal, iron, pi / 2)
  }
  function barrel(x, z, s = 1) {
    shadow(x, z, 1.46 * s, 1.46 * s)
    cyl(x, 0.23 * s, z, 0.434 * s, 0.369 * s, 0.46 * s, timber, beam, 0, 0, 14)
    cyl(x, 0.69 * s, z, 0.37 * s, 0.434 * s, 0.46 * s, timber, oak, 0, 0, 14)
    for (const y of [0.09, 0.36, 0.57, 0.84]) {
      const r = (y > 0.2 && y < 0.7 ? 0.438 : 0.398) * s
      cyl(x, y * s, z, r, r, 0.062 * s, metal, iron, 0, 0, 14)
    }
    cyl(x, 0.923 * s, z, 0.357 * s, 0.357 * s, 0.02, timber, beam)
  }
  table(-3.25, -3.65)
  table(3.25, -3.65)
  barrel(-4.45, -2.74)
  barrel(-4.34, -1.78, 0.84)
  table(3.73, 2.9)
  box(3.73, 0.942, 2.9, 2.21, 0.014, 0.85, brick, 0x5d251c)
  for (const z of [2.5, 3.3])
    box(3.73, 0.952, z, 2.2, 0.006, 0.014, metal, brass)
  for (const y of [1.52, 2.12])
    box(4.99, y, 1.63, 0.1, 0.125, 2.95, timber, beam)
  box(-4.57, 0.87, 0.54, 0.78, 0.125, 1.24, timber, oak)
  for (const x of [-4.83, -4.31])
    for (const z of [0.04, 1.05])
      box(x, 0.42, z, 0.09, 0.85, 0.09, timber, beam)
  box(-4.57, 0.65, 0.54, 0.75, 0.15, 1.13, timber, beam)
  for (let y = 0; y < 4; y++)
    for (let j = 0; j < 5 - y; j++) {
      let x = -4.1 + j * 0.19 + y * 0.09,
        z = -3.53 + rand() * 0.15
      cyl(x, 1.02 + y * 0.16, z, 0.097, 0.094, 0.67, timber, beam, pi / 2, 0, 9)
      cyl(
        x,
        1.02 + y * 0.16,
        z + 0.338,
        0.082,
        0.082,
        0.01,
        timber,
        0xcba173,
        pi / 2,
        0,
        9,
      )
    }
  for (let k of [-1, 1]) {
    box(-2.76 + k * 0.38, 1.06, -3.61, 0.049, 0.26, 0.74)
    box(-2.76, 1.06, -3.61 + k * 0.36, 0.8, 0.26, 0.045)
  }
  for (let i = 0; i < 35; i++)
    lump(
      -3.03 + rand() * 0.54,
      1.19 + rand() * 0.1,
      -3.87 + rand() * 0.51,
      0.104,
      0.113,
      0.098,
      brick,
      rand() < 0.5 ? 0x323333 : 0x686361,
    )
  for (let z of [-3.98, -3.74])
    for (let i = 0; i < 3; i++)
      box(-3.05, 1.92 + i * 0.33, -4.17, 2.12, 0.137, 0.081, timber, beam)
  for (let i = 0; i < 7; i++) {
    let x = -3.96 + i * 0.282,
      y = 1.95 + rand() * 0.25
    cyl(x, y, -4.03, 0.022, 0.025, 0.7, timber, oak)
    box(x, y + 0.31, -4.03, 0.216, 0.131, 0.12, metal, iron, 0.015)
    cyl(x, 2.25, -4.07, 0.015, 0.015, 0.19, metal, brass, pi / 2)
  }
}
