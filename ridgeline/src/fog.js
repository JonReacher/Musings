// Use the same visibility distances for deployments and authored missions.
// Zero leaves the map's ordinary distance haze and skyline smoke intact.
export const fogPresets=[
  {visibility:0,label:'Off'},
  {visibility:220,label:'Light'},
  {visibility:120,label:'Medium'},
  {visibility:65,label:'Dense'}
]
export const isFogPreset=value=>fogPresets.some(p=>p.visibility===value)
