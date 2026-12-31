// Run after npm run build:qa. The four UI tabs share an ordered local
// transport. tests/range-live.mjs verifies actual PeerJS + WebRTC channels.
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'

const errors=[],tabs=[]
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
const context=await browser.newContext({viewport:{width:960,height:620},reducedMotion:'reduce'})
const button=(p,id)=>p.locator('[data-range="'+id+'"]').click({timeout:18000})
const wait=(p,expr)=>p.waitForFunction(expr,null,{timeout:20000,polling:100})
async function tab(name){
  const page=await context.newPage()
  page.on('pageerror',e=>{errors.push(e.message);console.error(name,e.message)})
  await page.route('https://game.test/**',r=>r.fulfill({path:'tests/fixture.html',contentType:'text/html'}))
  tabs.push(page)
  await page.goto('https://game.test/')
  await page.locator('[data-do=online]').click()
  await page.locator('[data-do=net-range]').click()
  if(name==='Mesa'){
    await page.selectOption('#time-of-day','night')
    await page.selectOption('#fog','220')
  }
  await page.locator('[data-do=deploy]').click()
  await page.evaluate(()=>{
    window.r=testGame.setup.armory.range
    window.room=r.lobby.room
    room.loadPeer=async()=>{
      class Local{
        on(event,handler){this[event+'Handler']=handler}
      }
      class Peer extends Local{
        constructor(id){
          super()
          this.bus=new BroadcastChannel('range')
          this.links=new Map()
          this.bus.onmessage=({data:{to,src,kind,payload}})=>{
            if(to!==id)return
            if(kind==='connect'){
              const c=this.channel(src)
              this.connectionHandler(c)
              this.send(src,'accepted')
              c.openHandler?.()
            }else{
              const c=this.links.get(src)
              if(kind==='accepted')c.openHandler()
              if(kind==='data')c.dataHandler(payload)
              if(kind==='closed'){this.links.delete(src);c?.closeHandler()}
            }
          }
          this.send=(to,kind,payload)=>this.bus.postMessage({src:id,to,kind,payload})
          setTimeout(()=>this.openHandler(),10)
        }
        channel(to){
          const c=Object.assign(new Local(),{
            open:true,serialization:'raw',send:value=>this.send(to,'data',value),
            close:()=>{this.links.delete(to);this.send(to,'closed');c.closeHandler?.()}
          })
          this.links.set(to,c)
          return c
        }
        connect(to){this.send(to,'connect');return this.channel(to)}
        destroy(){for(const c of this.links.values())c.close();this.bus.close()}
      }
      return {Peer,util:{}}
    }
    window.members=()=>room.members.filter(Boolean).length
  })
  await page.locator('.range-name').fill(name)
  return page
}
async function join(name,code){
  const p=await tab(name)
  await p.locator('.range-code').fill(code)
  await button(p,'join')
  await wait(p,'room.ready||!room.active')
  return p
}
try{
  await mkdir('reports/range',{recursive:true})
  const host=await tab('Mesa')
  await button(host,'host')
  await wait(host,'room.ready')
  const code=await host.evaluate('room.code')
  const b=await join('Juniper',code),c=await join('Delta',code),d=await join('Copper',code)
  const four=[host,b,c,d]
  await Promise.all(four.map(p=>wait(p,'members()===4')))
  assert.deepEqual(await Promise.all(four.map(p=>p.evaluate('r.sim.bench'))),[0,1,2,3])
  assert.equal(await host.evaluate('room.links.size'),3)
  assert.deepEqual(await Promise.all(four.map(p=>p.evaluate('r.sim.night'))),[true,true,true,true])
  assert.deepEqual(await Promise.all(four.map(p=>p.evaluate('r.sim.fogOverride'))),[220,220,220,220])
  await Promise.all(four.map(p=>button(p,'resume')))
  await button(host,'wind12')
  await Promise.all(four.map(p=>wait(p,'r.sim.wind.mph===1')))
  assert(await b.locator('[data-range=wind12]').isDisabled())
  await Promise.all(four.map(async p=>{
    await button(p,'crouch')
    await button(p,'aim')
    await button(p,'face')
    await wait(p,'r.aim>.95&&r.sim.card.steel')
  }))
  await Promise.all(four.map(p=>button(p,'fire')))
  for(const p of four){
    await wait(p,'r.sim.holes.length===4&&room.members.every(m=>m?.hits===1&&m?.shots===1)')
    assert.equal(await p.evaluate('r.sim.stats.hits'),1)
    assert.equal(await p.evaluate('new Set(r.sim.holes.map(h=>h.seat)).size'),4)
    assert(await p.evaluate('!!testGame.sound.buffers.plate'))
  }
  await b.screenshot({path:'reports/range/shared-steel.png'})
  await button(host,'party')
  assert.equal(await host.locator('.bench-list button:has-text("Braced")').count(),4)
  await host.screenshot({path:'reports/range/four-benches.png'})
  await button(host,'resume')
  const fifth=await join('Aspen',code)
  assert.match(await fifth.evaluate('room.status'),/occupied/)
  await button(c,'party')
  await button(c,'leave')
  await wait(host,'members()===3')
  await button(fifth,'join')
  await wait(fifth,'room.ready&&members()===4')
  assert.equal(await fifth.evaluate('room.seat'),2)
  await wait(fifth,'r.sim.targets[1].holes.length===3')
  await button(host,'party')
  await button(host,'leave')
  await wait(b,'!room.active')
  assert.equal(await b.evaluate('r.sim.night'),false)
  assert.equal(await b.evaluate('r.sim.fogOverride'),null)
  assert.deepEqual(errors,[])
  console.log('Four browser benches, simultaneous hits, personal scores, shared wind, full range rejection, rejoin and teardown passed.')
} catch(e){
  for(const p of tabs)console.error(await p.evaluate('[window.room?.status,window.room?.ready,window.room?.seat,window.members?.(),window.r?.sim.holes.length]').catch(()=>null))
  throw e
}finally{await browser.close()}
