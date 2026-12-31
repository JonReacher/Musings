// The campaign stores the IDs of verified wins, in order. A roster index
// is only meaningful in the current build and must never reach a save.
export const campaignKey='gazprimov.v1'
export const theaters=[
  {id:'MEX',name:'Mexico',region:'North America',lon:-102,lat:23,stage:0,missions:[
    {id:'siesta',name:'Siesta Village',type:'Intelligence collection',icon:'layers',report:'The ledger, manifest and codes confirm Gazprimov activity in'}
  ]},
  {id:'ROU',name:'Romania',region:'Europe',lon:25,lat:46,stage:0,missions:[
    {id:'cinder-story',name:'Night Register',type:'Cinder Lane · Intel recovery',icon:'layers',report:'The dispatch register confirms Gazprimov activity in'},
    {id:'cinder-lane',name:'Cinder Lane',type:'Personnel recovery',icon:'person'},
    {id:'cinder-inferno',name:'Cinder Lane: Inferno',type:'Territorial control',icon:'flag'}
  ]},
  {id:'BIH',name:'Bosnia and Herzegovina',region:'Europe',lon:17.7,lat:44.2,stage:1,missions:[
    {id:'first-light',name:'First Light',type:'Personnel recovery',icon:'person'}
  ]},
  {id:'BGR',name:'Bulgaria',region:'Europe',lon:25.4,lat:42.8,stage:2,missions:[
    {id:'inferno',name:'Ash Crossing',type:'Inferno · Intelligence collection',icon:'layers'}
  ]}
]

export function missionSlot(id,rosterIds){
  if(id==='first-light')return 0
  if(id==='siesta'||id==='inferno')return id
  const index=rosterIds.indexOf(id)
  if(index>=0)return 'roster'+index
}

// Reconstruct the map from the ledger. Never trust a stage number or a
// demo save. An invalid, duplicate or out-of-sequence entry has no effect.
export function campaignState(saved){
  const wins=[],reports=[{
    title:'Initial assessment',
    text:'Gazprimov operates in Mexico and Romania. Recover the files in Siesta Village or the night register in Cinder Lane, then extract.'
  }]
  const known=theaters.filter(t=>!t.stage)
  if(Array.isArray(saved))for(const id of saved){
    if(wins.includes(id))continue
    const mission=known.flatMap(t=>t.missions).find(m=>m.id===id)
    if(!mission)continue
    wins.push(id)
    if(!mission.report)continue
    const next=theaters.find(t=>t.stage===reports.length)
    if(!next)continue
    known.push(next)
    reports.push({title:mission.name+' · Intelligence recovered',theater:next.id,
      text:mission.report+' '+next.name+'. '+next.missions[0].name+' is cleared for deployment.'})
  }
  return {wins,known,reports}
}

// City control in Night Register is independent of the Captain's orders.
// Only the operation's own recovered evidence and extraction count.
export function campaignVictory(id,sim){
  if(sim?.status!=='won'||sim.coop)return false
  if(id==='cinder-story'){
    const op=sim.operation
    return !!(op?.story&&op.reason==='won'&&sim.notebook?.some(e=>e.radio==='recovered')&&
      op.stages?.some(s=>s.goals.some(g=>g.kind==='extract'&&g.done)))
  }
  if(id==='siesta'||id==='inferno'){
    // Siesta has its own authored evidence. Ash Crossing uses the editor's
    // three-case objective. Neither can validate the other deployment.
    return !!sim.map&&!!sim.map.collectIntel===(id==='inferno')&&!!sim.saved&&
      sim.intel?.length===3&&sim.intel.every(s=>s.done)
  }
  if(id==='cinder-inferno')return !sim.operation&&['hold','time'].includes(sim.territory?.reason)
  return (id==='first-light'||id==='cinder-lane')&&!!sim.prisoner&&!!sim.saved
}
