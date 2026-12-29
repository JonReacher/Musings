// Palettes are in display space, matching the environmental photographs
// and the integer colours used by the static scene builder.
const palettes={
  classic:  [0x405832,0x728341,0xadad64],
  europe:   [0x484b33,0x77733b,0xada15a],
  country:  [0x525528,0x8c943a,0xc3b44d],
  forest:   [0x1d3927,0x48612c,0x809646],
  alpine:   [0x244a3d,0x526e43,0x93a761],
  snow:     [0x3e5459,0x94a9aa,0xe7f2f3],
  desert:   [0x655032,0x978144,0xe3c276],
  industry: [0x434a34,0x777142,0xb1a065],
  tropical: [0x153e25,0x338131,0x96c941],
  coast:    [0x345946,0x668944,0xb8b963]
}
export function regionalFoliage(region){
  const [shade,leaf,tip]=palettes[region]??palettes.classic
  return {shade,leaf,tip}
}

// Darker patches, exposed patches and tracks. Preserve the original
// grass and soil photographs for texture, independently of the panorama.
export const groundTones={
  classic:  [0x617047,0xa58c51,0xac895e],
  europe:   [0x716c57,0x9e896f,0x8f715b],
  country:  [0x738440,0xd6ad50,0xae8352],
  forest:   [0x304a2a,0x64743b,0x806548],
  alpine:   [0x446b50,0x899353,0x968671],
  snow:     [0xb7ccdf,0xf3f4ff,0x807c77],
  desert:   [0xa8693b,0xf1ae68,0xd39f63],
  industry: [0x544f4c,0x847d70,0x755e51],
  tropical: [0x305b2c,0x6a9a36,0x92563a],
  coast:    [0xac8d65,0xe5bd84,0xae8757]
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
  const t=map?.version===4?map.theater:null
  return t&&(t.region!=='classic'||t.roads!=='trail'||map.items.some(o=>o.k==='redoubt'||o.k==='crater'))?t:null
}
