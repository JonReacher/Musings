// Use Commander’s real co-op flow from Online.bind onward. Only the transport
// is local. Each page owns its profile, save library, simulation and renderer.
import {fileURLToPath} from 'node:url'
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))

export function lobbyPeers(browser,mission,settings={}){
  const errors=[]
  const wait=(page,fn)=>page.waitForFunction(fn,null,{polling:30})
  const button=(page,id)=>page.locator('[data-do="'+id+'"]').first().click()
  async function peer(host){
    const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
    page.setDefaultTimeout(120000)
    page.on('pageerror',error=>errors.push(error.message))
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,300))})
    await page.route('**/*',r=>r.request().url()==='https://ridgeline.test/'?
      r.fulfill({path:fixture,contentType:'text/html'}):r.abort())
    await page.addInitScript(({m,settings})=>{
      // Keep both clocks under test control, including the background tab.
      window.requestAnimationFrame=()=>0
      localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',mute:true,
        assetQuality:m?'high':'basic',callsign:m?'Birch':'Ash',...settings}))
      if(m)localStorage.setItem('ridgeline.maps',JSON.stringify([m]))
    },{m:host?mission:null,settings})
    await page.goto('https://ridgeline.test/')
    await page.evaluate(()=>{window.game=testGame;game.input.unlocked=true;return document.fonts.ready})
    await button(page,'online')
    await page.evaluate(host=>{
      const net=game.net
      Object.assign(net,{role:host?'host':'guest',code:'P7NTJ9M8',ticket:'2842',localName:host?'Birch':'Ash',
        stage:host?'lobby':'joining',peer:{destroy(){}},map:host?game.original:null})
      net.render()
    },host)
    return page
  }
  async function exchange(a,b,onPacket){
    for(const [from,to,bridge] of [[a,b,'deliver'+browser.contexts().indexOf(b.context())],[b,a,'deliver']]){
      await from.exposeFunction(bridge,packet=>{
        if(to.isClosed())return
        onPacket?.(JSON.parse(packet))
        return to.evaluate(raw=>endpoint.accept(raw),packet)
      })
      await from.evaluate(bridge=>{
        const handlers={}
        let queue=Promise.resolve()
        window.endpoint={open:true,on(key,fn){handlers[key]=fn},accept(packet){if(this.open)handlers.data(packet)},
          close(){this.open=false;handlers.close()},send(packet){queue=queue.then(()=>this.open&&window[bridge](packet))}}
        game.net.bind(endpoint)
      },bridge)
    }
    await button(a,'net-accept')
    await wait(b,()=>{
      if(game.net.lastError)throw Error(game.net.lastError)
      return !!game.net.map
    })
  }
  async function launch(a,b){
    await button(b,'net-ready')
    await wait(a,()=>game.net.ready)
    await button(a,'net-launch')
    for(const p of [a,b])await wait(p,()=>{
      if(!game.net||game.net.lastError)throw Error(game.net?.lastError||'Lobby disconnected during launch')
      return game.screen==='game'&&game.net.streaming
    })
  }
  return {peer,exchange,launch,button,wait,errors}
}
