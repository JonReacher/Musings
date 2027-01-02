// One history belongs to a single deployment. The host samples eligible
// infantry, never the smoothed positions on a guest's display.
const maxSamples=65
export function newReport(){
  return {control:[0,0],contested:0,empty:0,below:0,countdowns:[0,0],vehicles:[0,0],
    kills:[0,0],presence:[0,0],samples:[],interval:100}
}

export function recordControl(sim,dt,squads){
  const {territory:t}=sim,r=t.report
  if(t.leader!==-1)r.control[t.leader]+=dt
  else if(t.counts[0]&&t.counts[1])r.contested+=dt
  else if(t.counts[0]||t.counts[1])r.below+=dt
  else r.empty+=dt
  if(squads&1)r.presence[0]+=dt
  if(squads&2)r.presence[1]+=dt

  // One-second samples initially. Decimate in place, preserving the
  // earliest and latest samples, when an unlimited round fills the chart.
  const time=Math.round((sim.time??0)*100),rows=r.samples,last=rows.at(-1)
  if(time===last[0]||sim.status==='live'&&time-last[0]<r.interval)return
  if(rows.length===maxSamples){
    const half=(maxSamples-1)/2
    for(let i=1;i<=half;i++)rows[i]=rows[i*2]
    rows.length=half+1
    r.interval*=2
    if(sim.status==='live'&&time-last[0]<r.interval)return
  }
  rows.push([time,...t.counts])
}

const cs=n=>Math.round(100*n)
// The completed chart travels once with the final state. A new partner
// joining at the debrief gets exactly the same record, with no event replay.
export function packReport(r){
  return [[...r.control.map(cs),cs(r.contested),cs(r.empty),cs(r.below),
    ...r.countdowns,...r.vehicles,...r.kills,...r.presence.map(cs)],r.samples.map(row=>row.slice())]
}
export function readReport(sim,t,{report,time,state}){
  if(!t||state==='live')return report===undefined?undefined:null
  if(!Array.isArray(report)||report.length!==2)return null
  const [row,rows]=report
  if(!Array.isArray(row)||row.length!==13||!row.every(n=>Number.isSafeInteger(n)&&n>=0)||
    !Array.isArray(rows)||rows.length<2||rows.length>maxSamples)return null
  const sides=sim.territory?.limits??sim.map.battlefield.territory.sides
  const [a,b,contested,empty,below]=row
  if(a+b+contested+empty+below>time+3||row[5]+row[6]>Math.ceil(time*.3)||
    row[9]+row[10]>t.deployed[1]-t.active[1]||row[11]>time||row[12]>time||
    t.leader!==-1&&row[t.leader]<cs(t.held))return null
  for(let f=0;f<2;f++){
    const fleet=sim.battlefield.vehicles.filter(v=>v.kind!=='mg'&&v.f===f).length
    if(!!row[f]!==!!row[5+f]||row[7+f]>fleet+sides[f].replacements-t.replacements[f])return null
  }
  let last=-1
  for(const sample of rows){
    if(!Array.isArray(sample)||sample.length!==3||!sample.every(n=>Number.isSafeInteger(n)&&n>=0)||
      sample[0]<=last||sample[1]>sides[0].cap||sample[2]>sides[1].cap)return null
    last=sample[0]
  }
  if(rows[0][0]!==0||last!==time||rows.at(-1)[1]!==t.counts[0]||rows.at(-1)[2]!==t.counts[1])return null
  return {control:[a/100,b/100],contested:contested/100,empty:empty/100,below:below/100,
    countdowns:row.slice(5,7),vehicles:row.slice(7,9),kills:row.slice(9,11),
    presence:[row[11]/100,row[12]/100],samples:rows.map(r=>r.slice())}
}
