// Mission overrides use the same units and bounds in Studio and in the host.
export const fireFields={
  scoutSeconds:['Scout opening (s)',6,1,15],
  regularSeconds:['Regular opening (s)',4,1,15],
  veteranSeconds:['Veteran opening (s)',3,1,15],
  scoutMax:['Scout precision (%)',40,5,95],
  regularMax:['Regular precision (%)',55,5,95],
  veteranMax:['Veteran precision (%)',70,5,95],
  ramp:['Time to settle (s)',5,1,20],
  opening:['Opening precision (%)',1,0,5],
  recovery:['Suppression fade (s)',1.45,.25,5]
}
export const fireDefaults=Object.fromEntries(Object.entries(fireFields).map(([k,v])=>[k,v[1]]))
export function cleanFirefight(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Expected firefight settings.')
  const settings={}
  for(const [key,value] of Object.entries(raw)){
    if(!Object.hasOwn(fireFields,key))throw Error('Unknown firefight setting '+key)
    const [label,,min,max]=fireFields[key]
    if(!Number.isFinite(value)||value<min||value>max)throw Error(label+' must be between '+min+' and '+max+'.')
    settings[key]=value
  }
  return settings
}
