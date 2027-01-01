// Palettes are in display space, matching the environmental photographs
// and the integer colours used by the static scene builder.
// These are finished material colours for Basic and High. The temperate
// forest is the Larkspur reference, with cooler evergreens and dry tips.
const palettes={
  classic:  [0x394c37,0x596b42,0x8d8e5c],
  europe:   [0x3c493c,0x526844,0x81855c],
  country:  [0x3f5037,0x5c7445,0x919359],
  forest:   [0x354c39,0x47643c,0x747848],
  alpine:   [0x31493e,0x4f6649,0x819065],
  snow:     [0x435657,0x91a3a5,0xdde6e9],
  desert:   [0x5c513e,0x857453,0xc1a777],
  industry: [0x3e473b,0x556644,0x88855e],
  tropical: [0x294637,0x416f43,0x839956],
  coast:    [0x3c5648,0x597348,0x9d9d65]
}
export function regionalFoliage(region){
  const [shade,leaf,tip]=palettes[region]??palettes.classic
  return {shade,leaf,tip}
}

// Shade, exposed ground and tracks. All Studio surfaces use the green
// channel of the grass or sand texture for grain, including classic.
export const groundTones={
  classic:  [0x47583b,0x857950,0x947c61],
  europe:   [0x5c5c4c,0x877963,0x806c5c],
  country:  [0x53673d,0xa18c55,0x907554],
  forest:   [0x30452f,0x5b6843,0x78634a],
  alpine:   [0x3d5947,0x727c51,0x857b6c],
  snow:     [0xafc1d0,0xe7e9ef,0x7b7874],
  desert:   [0x926c4c,0xc6a472,0xb0926e],
  industry: [0x4f4d4a,0x777368,0x6c5d53],
  tropical: [0x304e36,0x567749,0x795a47],
  coast:    [0x937d62,0xc6ad89,0x91795a]
}
export const sandy=region=>region==='desert'||region==='coast'
// Tuft budget per field and height multiplier. Only rendering, never
// game cover. Sparse winter stubble and dry scrub leave bare soil visible.
export const fieldCover={
  classic:[15500,1],europe:[6600,.7],country:[17200,1.23],forest:[19300,1.05],
  alpine:[14000,.84],snow:[1800,.47],desert:[3150,.64],industry:[3200,.73],
  tropical:[20400,1.28],coast:[5500,.81]
}
export function surfaceFor(map){
  const t=map?.version>=4?map.theater:null
  return t&&(t.region!=='classic'||t.roads!=='trail'||map.items.some(o=>o.k==='redoubt'||o.k==='crater'))?t:null
}
