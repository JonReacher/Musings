// Play a short, asymmetric authored mission on an existing map.
// The friendly deployment is inside the circle. No gameplay hooks or clock changes.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import {infernoMap} from '../src/inferno/map.js'
import {checkMission} from '../src/world.js'

const map=infernoMap()
map.name='South Hill'
const b=map.battlefield
delete b.preset
b.vehicles=[];b.barrages=[];b.events=[]
b.points[1]={name:'Summit',x:0,z:50,radius:6}
b.squads=1
b.territory={x:0,z:50,radius:12,hold:6,minimum:1,ratio:2,
  sides:[{start:10,reserve:3,cap:13,interval:2,wave:2},{start:2,cap:2,reserve:0}]}
const source=checkMission(map)
const live=process.argv.includes('--live'),qa=process.argv.includes('--qa')
const url=live?'https://jonragland.com/ridgeline/?build='+process.env.REVISION:'https://zone.test/'
const local=await readFile(new URL(qa?'fixture.html':'../index.html',import.meta.url))
const body=live?Buffer.from(await (await fetch(url)).arrayBuffer()):local
assert.ok(local.equals(body),'Different release')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  page.setDefaultTimeout(60000)
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await page.route(url,r=>r.fulfill({body,contentType:'text/html'}))
  await page.addInitScript(m=>{
    localStorage['ridgeline.options']=JSON.stringify({backend:'cpu',quality:'low',assetQuality:'basic'})
    localStorage['ridgeline.maps']=JSON.stringify([m])
  },source)
  await page.goto(url)
  const click=id=>page.locator('[data-do="'+id+'"]').first().click()
  const screen=s=>page.waitForSelector('#app[data-screen="'+s+'"]')
  const press=k=>page.keyboard.press(k)
  await click('solo')
  await page.selectOption('#maps','1')
  await page.locator('.brief-panel',{hasText:/Territorial Supremacy/i}).waitFor()
  await click('deploy')
  await screen('game')
  const strip=page.locator('#battle-line.territory')
  async function checkControls(){
    await strip.filter({hasText:/Friendly superiority/i}).waitFor()
    console.log(await strip.innerText())
    await press('h')
    await press('Tab');await screen('map')
    await press('Tab');await screen('game')
    await press('p');await screen('pause')
    const before=await strip.textContent()
    await page.waitForTimeout(1250)
    assert.equal(await strip.textContent(),before)
    await press('Escape');await screen('game')
  }
  // A wave can arrive during the earlier tactical map and pause checks.
  const waves=source.battlefield.territory.sides?[
    strip.filter({hasText:/Reserves\s+1\s+\/\s+0/}).waitFor(),
    strip.filter({hasText:/Reserves\s+0\s+\/\s+0/}).waitFor()
  ]:[]
  await Promise.all([checkControls(),...waves])
  if(process.env.SNAPSHOT)await page.screenshot({path:process.env.SNAPSHOT})
  await screen('debrief')
  assert.match(await page.innerText('body'),/city secured/i)
  const report=page.locator('.battle-report')
  await report.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)))
  assert.equal(await report.locator('.zone-history svg').count(),1)
  assert.equal(await report.locator('.zone-squads tbody tr').count(),1)
  assert.match(await report.locator('.zone-forces').innerText(),/Total deployed\s+13\s+2/i)
  if(process.env.REPORT)await page.screenshot({path:process.env.REPORT})
  await click('restart');await screen('game')
  await strip.filter({hasText:/Friendly superiority/i}).waitFor()
  assert.deepEqual(errors,[])
  console.log('South Hill · control, tactical map, pause, win, restart passed')
}finally{await browser.close()}
