// Playwright injects this file into the QA fixture only. The Commander
// renderer, mission deployment and simulation remain in charge of every frame.
globalThis.inspection=(()=>{
  const app=globalThis.testGame
  const tick=1/30
  const round=n=>Math.round(n*100)/100
  let start,deployMs,webgl

  function deploy({mission,coop,operation,seed,time,webgl:enhanced,fire}){
    webgl=!!enhanced
    if(webgl)Object.assign(app.settings,{backend:'gpu',quality:'enhanced',adaptive:false,assetQuality:'high'})
    if(fire&&!mission.forces)throw Error('Choose an AI & Forces mission to test combat.')
    const selection={...mission.deployment}
    if(operation!==null)selection.index=operation
    if(seed!==null)selection.seed=seed
    if(mission.version!==5&&(operation!==null||seed!==null)||seed!==null&&!selection.index)
      throw Error('Choose a version 5 mission and nonzero operation for a seed override')
    const night=time==='authored'?undefined:time==='night'
    app.input.unlocked=true
    const previous=app.sim
    start=performance.now()
    const squads=fire?[['rifleman','rifleman','support','recon','engineer']]:undefined
    if(fire==='loud')[squads[0][0],squads[0][2]]=[squads[0][2],squads[0][0]]
    app.start(mission,0,coop,undefined,squads,night,selection)
    deployMs=round(performance.now()-start)
    const s=app.sim
    if(app.screen!=='game'||s===previous||s?.map.name!==mission.name||s.players.length!==(coop?2:1))
      throw Error('Commander failed to deploy this mission. Validate it first.')
    if(fire)s.forces.trace=[]
    if(s.night!==!!app.view.env.night||night!==undefined&&s.night!==night)
      throw Error('Time of day mismatch')
    if(mission.version===5&&selection.index){
      const op=s.operation
      if(op?.index!==selection.index||op.seed!==selection.seed||op.stage!==0||
        !op.stages[0].goals.some(g=>g.active)||op.stages.length!==mission.operations[selection.index-1].stages.length)
        throw Error('Selected operation did not initialize')
    }else if(mission.battlefield?.territory){
      if(!s.territory||s.prisoner||s.intel)throw Error('Territorial Supremacy did not initialize')
    }else if(s.operation||!(s.prisoner||s.intel?.length===3))throw Error('Classic objective did not initialize')
  }

  // Wait for the same texture sources as the game's battlefield profiler.
  function ready(){
    const e=app.view.env
    return !!((!e.uniforms.villageTex||e.uniforms.villageTex.value.userData.ready)&&e.surface?.userData.ready&&e.uniforms.fieldAtlas.value.userData.ready&&
      e.cover.pines.material.uniforms.map.value.image?.width&&
      e.terrain.material.uniforms.ground.value.image?.width&&
      e.sky.material.uniforms.skyMap.value.image?.width&&document.fonts.status==='loaded')
  }

  function checkFrame(){
    const {renderer,canvas,env,quality}=app.view
    if(canvas.width!==innerWidth||canvas.height!==innerHeight||quality!==(webgl?'enhanced':'native')||
      env.assetQuality!=='high'||!!renderer.software===webgl||renderer.fallbackReason)
      throw Error('Unexpected rendering profile or fallback')
    if(!renderer.info.render.triangles||!renderer.info.render.calls)throw Error('Empty render')
    if(webgl){
      const gl=renderer.getContext()
      if(gl.isContextLost()||gl.getError())throw Error('Enhanced WebGL2 draw failed')
      return
    }
    const colors=new Set()
    for(let i=0;i<renderer.rgb.length;i+=509)colors.add(renderer.rgb[i])
    if(colors.size<4)throw Error('Blank image. Check camera placement or rendering errors.')
  }

  async function smoke(frames){
    const {view,sim:s}=app,{env,renderer}=view
    await app.update(tick,tick)
    const readyMs=round(performance.now()-start)
    checkFrame()
    const yaw=app.input.yaw,samples=[]
    let triangles=0,calls=0
    // Measure a small pan. A stationary camera can reuse a complete backdrop.
    for(let i=1;i<=frames;i++){
      app.input.yaw=yaw+.22*Math.sin(i*.28)
      const begin=performance.now()
      await app.update(tick,tick)
      samples.push(performance.now()-begin)
      triangles+=renderer.info.render.triangles
      calls+=renderer.info.render.calls
      if(s.status!=='live'||app.screen!=='game'||s.time<=0)
        throw Error('Gameplay stopped at frame '+i+' ('+s.status+')')
    }
    app.input.yaw=yaw
    await app.update(tick,tick)
    checkFrame()
    // Query the current culling result through the renderer's own iterator.
    let ground=0,assets=0
    if(!webgl)renderer.backgroundMeshes(env,(mesh,mode,index)=>{
      const n=Math.min(mesh.geometry.drawRange.count,index.count)
      if(mesh===env.terrain||mesh.parent===env.terrain)ground+=n
      else assets+=n
    })
    if(!env.terrain.geometry.index.count||!webgl&&(!ground||!assets))throw Error('Spawn view missing terrain or scenery')
    samples.sort((a,b)=>a-b)
    const op=s.operation
    return {time:s.night?'night':'day',operation:op?{name:op.name,seed:op.seed,stages:op.stages.length}:null,
      guards:s.territory?.active[1]??(s.forces?s.guards.filter(g=>g.hp>0).length:s.guards.length),friendlies:s.territory?.active[0]??s.friendlies.length,lights:env.night?.lights.length||0,
      renderer:webgl?'WebGL2':renderer.simd?'SIMD':renderer.fast?'Wasm':'JS',resolution:[view.canvas.width,view.canvas.height],
      ...(webgl?{quality:view.quality,assets:env.assetQuality,driver:renderer.driver}:
        {spawnTriangles:{terrain:ground/3,scenery:assets/3}}),deployMs,readyMs,frames,
      meanMs:round(samples.reduce((a,b)=>a+b,0)/frames),p95Ms:round(samples[Math.ceil(frames*.95)-1]),
      meanTriangles:Math.round(triangles/frames),meanCalls:Math.round(calls/frames),
      wasmMiB:round((renderer.fast?.memory.buffer.byteLength||0)/1048576)}
  }

  // Step the authoritative game between rendered samples. The separate
  // interaction probe may position an actor only after this run and capture.
  async function combat({fire,seconds}){
    const {sim:s,view}=app,inputs=s.inputs[0],d=s.forces,rows=[]
    const start=s.time,shots=s.stats.shots
    let peak=0
    for(let i=0;i<seconds*30&&s.status==='live';i++){
      inputs.fire=i===6&&fire!=='quiet'
      if(fire!=='quiet')inputs.pitch=.65
      s.step(tick)
      let active=0
      for(const u of s.combatants)if(u.side>=2&&u.hp>0)active++
      peak=Math.max(peak,active)
      if(active>d.cap)throw Error('Deployment exceeded the shared AI budget')
      if(i%60===0||i===seconds*30-1){
        view.remember()
        await view.render(tick,app.input.sample(0))
        checkFrame()
        const {triangles,calls}=view.renderer.info.render
        rows.push({second:round(s.time-start),active,triangles,calls})
      }
    }
    if(fire!=='quiet'&&s.stats.shots===shots)throw Error('The test weapon did not fire')
    return {status:s.status,elapsed:round(s.time-start),peak,rows,
      groups:d.groups.map(({spec,deployed,starting,remaining,awareness,units})=>{
        const active=units.filter(u=>u.hp>0).length
        if(deployed-starting!==spec.reserve-remaining||active>spec.cap)throw Error('Incorrect accounting for '+spec.id)
        return {id:spec.id,active,deployed,remaining,awareness}
      }),trace:d.trace}
  }

  function views(names){
    const {sim:s}=app,{world:w}=s
    const targets=s.territory&&!s.operation?s.battlefield.sectors.map(i=>s.battlefield.points[i]):s.operation?s.operation.stages.flatMap(stage=>stage.goals.filter(g=>!g.optional&&g.kind!=='survive')):
      [...(s.intel??[s.prisoner]),s.extract]
    const focus=targets[0]??s.extract
    const result=[]
    function add(name,from,to,h=1.75,aim=1.25){
      result.push({name,pose:[from.x,h,from.z,to.x,aim,to.z].map(round)})
    }
    function approach(name,target){
      const start=s.players[0]
      const angle=Math.atan2(start.x-target.x,start.z-target.z)
      for(const r of [11,7,4,2,1])for(let n=0;n<16;n++){
        const a=angle+Math.PI/8*Math.ceil(n/2)*(n%2?-1:1)
        const p={x:target.x+r*Math.sin(a),z:target.z+r*Math.cos(a)}
        if(!w.blocked(p.x,p.z,.4)&&w.visible(p,target,1.75,1.25))return add(name,p,target)
      }
      add(name,target,{x:target.x,z:target.z-2})
    }
    for(const name of names){
      if(name==='map'||name==='spawn')result.push({name})
      if(name==='objective')targets.forEach((g,i)=>approach('objective-'+(i+1),g))
      if(name.startsWith('objective-')){
        const goal=targets[Number(name.slice('objective-'.length))-1]
        if(!goal)throw Error('Expected a required location from objective-1 to objective-'+targets.length)
        if(!names.includes('objective'))approach(name,goal)
      }
      if(name==='aerial'){
        // Approach the main cluster of objectives from the spawn side.
        // Shorten the sightline in fog without changing authored weather.
        const visibility=s.operation?.visibility??s.map.environment?.visibility
        const d=Math.min(.65*w.bound,46,(visibility||500)*.20)
        const goals=targets.filter(g=>g.kind!=='extract'&&g!==s.extract)
        const mean=k=>goals.length?goals.reduce((sum,g)=>sum+g[k],0)/goals.length:focus[k]
        const t={x:mean('x'),z:mean('z')},start=s.players[0]
        const p={x:t.x+(start.x<t.x?-1:1)*d*.55,z:t.z+(start.z<t.z?-1:1)*d*.75}
        const relief=w.height(t.x,t.z)-w.height(p.x,p.z)
        add(name,p,t,d*.86+Math.max(0,relief),0)
      }
      if(name==='street'){
        // Sample long roads too. Score buildings by footprint and rooms,
        // so a plantation can't outvote a town just by having more stems.
        let best=-Infinity,shot
        const buildings=[...(s.map.rooms??[]),...w.solids.filter(o=>o.h>=2&&Math.min(o.w,o.d)>=3)]
        for(const road of s.map.roads)for(let i=1;i<road.length;i++){
          const a=road[i-1],b=road[i],length=Math.hypot(a.x-b.x,a.z-b.z)
          if(length<3)continue
          const along=t=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t})
          const steps=Math.ceil(length/16)
          for(let j=0;j<steps;j++){
            const t=(j+.5)/steps,q=along(t)
            const score=buildings.reduce((n,o)=>n+Math.max(0,1-Math.hypot(o.x-q.x,o.z-q.z)/30),0)
            if(score<=best)continue
            for(const side of [1,-1]){
              const from=along(Math.max(0,Math.min(1,t+side*19/length)))
              if(Math.hypot(from.x-q.x,from.z-q.z)<6)continue
              if(s.units.some(u=>u.hp>0&&Math.hypot(from.x-u.x,from.z-u.z)<3))continue
              if(!w.blocked(from.x,from.z,.4)&&w.visible(from,q,1.75,1.25)){
                best=score;shot=[from,q];break
              }
            }
          }
        }
        if(shot)add(name,...shot)
        else approach(name,focus)
      }
    }
    return result
  }

  async function capture({name,pose}){
    const {view,sim}=app
    let canvas=view.canvas
    if(name==='map'){
      app.toggleMap()
      canvas=document.querySelector('#tm-canvas')
      app.toggleMap()
    }else if(pose){
      const [x,y,z,tx,ty,tz]=pose,ground=sim.world.height
      const camera=view.camera,observer=camera.clone(),player=sim.players[0],zoom=player.zoom
      observer.position.set(x,ground(x,z)+y,z)
      observer.lookAt(tx,ground(tx,tz)+ty,tz)
      // Override the observer just before Commander computes visibility.
      // Use the game's unarmed lens at 1x. Never move a unit for a picture.
      const location=observer.position.clone(),rotation=observer.quaternion.clone()
      observer.updateMatrixWorld=function(force){
        this.position.copy(location);this.quaternion.copy(rotation)
        camera.updateMatrixWorld.call(this,force)
      }
      try{
        player.zoom=1
        view.camera=observer
        await view.render(0,app.input.sample(0))
        checkFrame()
      }finally{
        view.camera=camera
        player.zoom=zoom
      }
    }else{
      await view.render(0,app.input.sample(0))
      checkFrame()
    }
    // Avoid serializing multi-megabyte pixels through the control channel.
    const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
    if(!png)throw Error('Could not encode '+name)
    const link=document.createElement('a')
    link.href=URL.createObjectURL(png)
    link.download=name+'.png'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }

  function interact(){
    // Isolate the trigger from navigation and combat in this disposable run.
    const s=app.sim,op=s.operation,leader=s.players[0]
    if(s.territory&&!op){
      const p=s.battlefield.points[s.battlefield.sectors[0]]
      leader.x=p.x;leader.z=p.z
      s.step(tick)
      const {counts,leader:f}=s.territory
      if(!leader.hp||!counts[0])throw Error('No occupation at the territorial position')
      return {kind:'territory',positioned:true,counts,state:f===-1?'contested':f?'enemy':'friendly'}
    }
    const goals=op?.stages[op.stage].goals.filter(g=>g.active&&!g.optional)
    const manual=g=>['search','disable'].includes(g.kind)
    const goal=goals?.find(manual)??goals?.[0]??s.intel?.[0]??s.prisoner
    if(!goal)throw Error('No active objective to probe')
    const kind=goal.kind??(s.intel?'intel':'vip')
    const place=u=>{u.x=goal.x;u.z=goal.z}
    if(kind!=='survive')place(leader)
    if(kind==='extract')s.players.forEach(place)
    if(!op&&(s.intel||s.map.teamRescue))place(s.squads[0].find(u=>u.hp>0))
    if(!op||manual(goal)){
      const action=s.nextInteraction(0)
      if(action?.action!==(op?'operation':kind))throw Error('Expected '+kind+' interaction at the active objective')
      s.interact(0)
    }
    s.step(tick)
    const accepted=op?goal.done||goal.elapsed>0||goal.taken:
      s.intel?!!goal.search:s.saved||!!s.release
    if(!accepted)throw Error('No response from '+kind+' objective')
    return {kind,positioned:true,state:goal.contested?'contested':'triggered'}
  }
  return {deploy,ready,smoke,combat,views,capture,interact}
})()
