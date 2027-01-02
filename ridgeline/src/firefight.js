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
  recovery:['Suppression fade (s)',1.45,.25,5],
  silenceSeconds:["Reassess silence (s)",5,3,9],
  suppressSeconds:["Area fire (s)",3.5,1,6],
  bleedSeconds:['Serious wound (s)',30,10,90],
  bandageSeconds:['Bandage time (s)',3,1,8],
  seriousHit:['Serious hit (damage)',35,20,45],
  severeHit:['Severe hit (damage)',70,50,120],
  fatalHead:['Fatal head hits (%)',5,0,100],
  criticalBlood:['Critical blood (%)',30,10,50],
  slowPercent:['Max speed loss (%)',45,0,75],
  swayMrad:['Max wound sway (mrad)',9,0,25],
  primaryPenalty:['Primary penalty (%)',65,0,100]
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

export const critical=u=>u.blood<=u.medical.criticalBlood
export const severity=u=>u.blood<100?Math.min(1,(100-u.blood)/(100-u.medical.criticalBlood)):0
export const mobility=u=>u.blood<100?1-severity(u)*u.medical.slowPercent/100:1
export const handlingCost=u=>u.blood<100&&!u.drawn?1+severity(u)*u.medical.primaryPenalty/100:1
