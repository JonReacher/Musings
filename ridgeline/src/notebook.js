// A run owns only the entries actually received. Wire IDs refer to the
// validated operation, never to text, coordinates or actors sent by a peer.
export const messages=['briefing','context','recovered','request','won','lost','draw']
const titles=['Mission orders','Local orders','Recovery confirmed','Call for assistance',
  'Friendly control','Enemy control','Inconclusive battle']
const defaults={
  briefing:'Captain, recover the designated intelligence and continue to extraction.',
  recovered:'Recovery confirmed. Proceed to extraction.'
}
const evidence=messages.length
function transmission(op,id,time){
  const radio=messages[id],cue=op.story.radio[radio]
  const text=cue?.text??(radio==='context'?op.brief:defaults[radio])
  if(!text)return
  return {id,time,radio,kind:id<2?'Orders':id===3?'Unconfirmed report':'Report',
    title:titles[id],source:cue?.source??'Command',text,...(cue?.clip?{clip:cue.clip}:{}),
    ...(radio==='context'&&op.brief!==text?{orders:op.brief}:{})}
}
function material(goal,id,time){
  return {id,time,kind:goal.optional?'Evidence':'Required intelligence',...goal.intel}
}
const clock=sim=>Math.round(sim.time*100)/100
export function transmit(sim,key){
  const id=messages.indexOf(key)
  if(!sim.notebook||id<0||sim.notebook.some(e=>e.id===id))return
  const entry=transmission(sim.operation,id,clock(sim))
  if(entry)sim.notebook.push(entry)
}
export function openNotebook(sim){
  sim.notebook=[]
  transmit(sim,'briefing')
  transmit(sim,'context')
}
export function recordSearch(sim,goal){
  const goals=sim.operation.stages.flatMap(s=>s.goals)
  const id=evidence+goals.indexOf(goal)
  if(!goal.done||!goal.intel||id<evidence||sim.notebook.some(e=>e.id===id))return
  sim.notebook.push(material(goal,id,clock(sim)))
  if(!goal.optional&&goals.every(g=>!g.intel||g.optional||g.done))transmit(sim,'recovered')
}

export const packNotebook=entries=>entries.flatMap(e=>[e.id,Math.round(e.time*100)])

// Check the whole append-only history before a snapshot changes any gameplay.
// Goal bits and ledger records must agree even on a late first snapshot.
export function readNotebook(sim,data,territory,goalOffset){
  const row=data.notebook
  if(!sim.notebook)return row===undefined?undefined:null
  const op=sim.operation,goals=op.stages.flatMap(s=>s.goals)
  if(!Array.isArray(row)||row.length%2||row.length<sim.notebook.length*2||
    row.length>2*(evidence+goals.length)||!row.every(Number.isSafeInteger)||
    data.time<Math.round(sim.time*100))return null
  const entries=[],seen=new Set()
  let last=0
  for(let i=0;i<row.length;i+=2){
    const id=row[i],time=row[i+1]/100,prior=sim.notebook[i/2]
    if(id<0||seen.has(id)||time<last||row[i+1]>data.time||prior&&(prior.id!==id||prior.time!==time))return null
    let entry=prior
    if(id>=evidence){
      const g=goals[id-evidence]
      if(!g?.intel)return null
      entry??=material(g,id,time)
    }else{
      if(id===3&&!territory||id>=4&&messages[id]!==territory?.outcome)return null
      if(id===2&&goals.some((g,j)=>g.intel&&!g.optional&&!seen.has(evidence+j)))return null
      entry??=transmission(op,id,time)
    }
    if(!entry)return null
    entries.push(entry)
    seen.add(id)
    last=time
  }
  let recovered=true,extracted=false
  for(const [j,g] of goals.entries()){
    const done=!!(data.operation[goalOffset+j]&1)
    if(g.kind==='extract')extracted=done
    if(!g.intel)continue
    if(done!==seen.has(evidence+j))return null
    if(!g.optional&&!done)recovered=false
  }
  if(recovered!==seen.has(2)||!recovered&&(data.saved||extracted)||data.state==='won'&&!extracted)return null
  if(territory?.outcome&&op.story.radio[territory.outcome]&&!seen.has(messages.indexOf(territory.outcome)))return null
  return entries
}
