// Run after npm run build:qa. Alpha uses a standard controller and Bravo
// uses the keyboard. The local ordered channel carries real co-op packets.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {lobbyPeers} from './lobby-peers.mjs'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,null)
try{
  const pages=await Promise.all([peer(true),peer(false)])
  const [host,guest]=pages
  await exchange(host,guest)
  await launch(host,guest)
  await host.evaluate(()=>{
    const pad={index:0,id:'Xbox',connected:true,mapping:'standard',axes:[0,0,0,0]}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.control=(a=false,forward=0,right=0,look=0)=>{
      pad.buttons=Array.from({length:17},(_,i)=>({pressed:(i===0&&a||i===7&&forward>0||i===6&&forward<0),value:+((i===0&&a||i===7&&forward>0||i===6&&forward<0))}))
      pad.axes=[right,-1,look,0]
      game.input.poll(1/30)
      game.checkControl()
    }
    for(const [i,v] of game.sim.jeeps.entries()){
      Object.assign(game.sim.players[i],{x:v.x-1.76*Math.cos(v.yaw),z:v.z-1.76*Math.sin(v.yaw)})
    }
    control()
    game.net.sendState()
  })
  await wait(guest,()=>game.sim.nextInteraction(1)?.action==='drive')
  await guest.keyboard.press('e')
  await wait(host,()=>game.sim.players[1].transport===1)
  await host.evaluate(()=>{control(true);control(true);control();game.net.sendState()})
  await wait(guest,()=>game.sim.players[0].transport===0&&game.sim.players[1].transport===1)
  for(const page of pages){
    assert.deepEqual(await page.evaluate(()=>{
      game.checkControl()
      game.view.render(.034,game.input.sample(.034))
      game.hud.draw(.034)
      const p=game.sim.players[game.side],view=game.view
      const eye=view.camera.position.clone().applyMatrix4(view.frames[p.transport].matrix.clone().invert())
      if(view.people[p.id].root.visible||Math.abs(eye.x+.46)>.01||Math.abs(eye.y-1.63)>.01||Math.abs(eye.z+.18)>.01)
        throw Error('Camera is outside the driver seat or the driver blocks the view')
      return game.sim.rosters.map((team,i)=>team.filter(u=>u.transport===i).length)
    }),[5,5])
  }
  if(process.env.JEEP_SCREENSHOT)await host.screenshot({path:process.env.JEEP_SCREENSHOT})
  assert.deepEqual(await host.evaluate(()=>[0,1,-1,0].map(f=>{
    control(false,f)
    const {z,aim,fire}=game.input.sample(.034)
    return [z,aim,fire]
  })),[0,1,-1,0].map(z=>[z,false,false]))
  await guest.keyboard.down('w')
  await guest.evaluate(()=>game.net.step(1/30,game.input.sample(1/30)))
  await guest.keyboard.up('w')
  await wait(host,()=>game.net.queue.length>0)
  const result=await host.evaluate(()=>{
    control(false,1,.38)
    for(let i=0;i<5;i++)game.net.step(1/30,game.input.sample(1/30))
    game.net.sendState()
    return game.sim.jeeps.map(v=>[v.speed,v.steer,v.x,v.z])
  })
  assert.ok(result[0][1]>0&&result.every(([speed])=>speed>1))
  await wait(guest,()=>game.sim.jeeps.every(v=>v.speed>1.1))
  const remote=await guest.evaluate(()=>game.sim.jeeps.map(v=>[v.speed,v.steer,v.x,v.z]))
  remote.forEach((row,i)=>row.forEach((n,j)=>assert.ok(Math.abs(result[i][j]-n)<.01)))
  assert.ok(await host.evaluate(()=>{
    const v=game.sim.jeeps[0],speed=v.speed
    control(false,0,0,.9)
    const input=game.input.sample(1/30)
    game.net.step(1/30,input)
    return v.speed<speed&&input.yaw>v.yaw+.01&&!input.x
  }),'Releasing RT brakes while RS looks independently of steering')
  await guest.keyboard.press('e')
  await wait(host,()=>game.sim.players[1].transport==null)
  await host.evaluate(()=>{control(true);control();game.net.sendState()})
  await wait(guest,()=>game.sim.friendlies.every(u=>u.transport==null))
  for(const page of pages)assert.ok(await page.evaluate(()=>game.sim.jeeps.every(v=>v.side===-1&&!v.speed)&&
    game.sim.friendlies.every(u=>u.transport==null&&!game.sim.world.blocked(u.x,u.z,.36))))
  assert.deepEqual(errors,[])
  console.log('Both crews boarded, drove, synchronized and dismounted.')
}finally{
  await browser.close()
}
