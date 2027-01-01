// Play either release HTML from disk or the byte-verified public response.
// node tests/cinder-browser.mjs [--live] [--original | --story]
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'

const original=process.argv.includes('--original')
const story=process.argv.includes('--story')
const id=original?'cinder-lane':story?'cinder-story':'cinder-inferno'
const live=process.argv.includes('--live')
const revision=process.env.REVISION||execFileSync('git',['rev-parse','--short','HEAD'],{encoding:'utf8'}).trim()
const origin=live?'https://jonragland.com':'https://cinder.test'
const url=origin+'/ridgeline/?mission='+id+'&build='+revision
async function bundle(path,url){
  const local=await readFile(new URL(path,import.meta.url))
  if(!live)return local
  const bytes=execFileSync('curl',['-fsSL','--retry','2','--max-time','70',url],{maxBuffer:32*1024**2})
  assert.ok(local.equals(bytes),'Stale or different published response at '+url)
  console.log('Matched',bytes.length,'bytes',url)
  return bytes
}
const body=await bundle('../index.html',url)
const companion=body.toString().match(/src="\.\/(commander-media\.js\?v=[a-f0-9]+)"/)?.[1]
const mediaURL=companion&&new URL(companion,url).href
const media=mediaURL&&await bundle('../commander-media.js',mediaURL)
if(live)await bundle('../../ghost-studio/index.html',origin+'/ghost-studio/?build='+revision)
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  const errors=[]
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  if(media)await page.route(mediaURL,r=>r.fulfill({body:media,contentType:'text/javascript'}))
  await page.route(url,r=>r.fulfill({body,contentType:'text/html'}))
  await page.addInitScript(story=>{
    localStorage['ridgeline.options']=JSON.stringify({backend:'cpu',quality:'low',assetQuality:'basic',radioCaptions:story})
    if(story){
      // Hold the long squad bank until both independent orders have played.
      const bank=new Promise(resolve=>{window.releaseBank=resolve})
      const decode=OfflineAudioContext.prototype.decodeAudioData
      OfflineAudioContext.prototype.decodeAudioData=async function(...args){
        const buffer=await decode.apply(this,args)
        if(buffer.duration>500)await bank
        return buffer
      }
      window.played=[]
      const start=AudioBufferSourceNode.prototype.start
      AudioBufferSourceNode.prototype.start=function(...args){
        if(this.buffer)played.push(this.buffer.duration)
        return start.apply(this,args)
      }
    }
    const text=CanvasRenderingContext2D.prototype.fillText
    window.labels=new Set()
    CanvasRenderingContext2D.prototype.fillText=function(value,...args){
      if(this.canvas.id==='hud')labels.add(String(value))
      return text.call(this,value,...args)
    }
  },story)
  const screen=s=>page.waitForSelector('#app[data-screen="'+s+'"]')
  const click=id=>page.locator('[data-do="'+id+'"]').first().click()
  const press=k=>page.keyboard.press(k)
  await page.goto(url)
  await screen('brief')
  assert.equal(await page.evaluate(()=>typeof testGame),'undefined')
  assert.equal(await page.innerText('.brief-panel h2').then(s=>s.toLowerCase()),original?'cinder lane':story?'cinder lane · night register':'cinder lane: inferno')
  // The mission selector also contains the names of every other scenario.
  const territory=/territorial supremacy/i.test(await page.innerText('#brief-time'))
  assert.equal(territory,!original&&!story,'Selected briefing must match the mission link')
  await click('deploy')
  await screen('game')
  if(story){
    await page.waitForFunction(()=>/designated intelligence/i.test(document.querySelector('#radio-caption').innerText))
    await page.waitForFunction(()=>/twin radio masts/i.test(document.querySelector('#radio-caption').innerText))
    assert.ok(await page.evaluate(()=>[5.12,10.19].every(t=>played.some(d=>Math.abs(t-d)<.1))))
    await page.evaluate(()=>releaseBank())
    await press('p');await click('notebook');await screen('notebook')
    assert.match(await page.innerText('article'),/yellow terminal/i)
    assert.doesNotMatch(await page.innerText('article'),/Seized weapons|84 rifles|reserve armory/i)
    await press('Escape');await press('Escape');await screen('game')
  }
  await press('h')
  await page.waitForFunction(()=>labels.has('HOLD'))
  await page.keyboard.down('w')
  await page.waitForFunction(()=>Array.from(labels).some(t=>t.startsWith('WALK')))
  await page.keyboard.up('w')
  await page.locator('#battle-line').waitFor({state:territory?'visible':'hidden'})
  if(process.env.SNAPSHOT)await page.screenshot({path:process.env.SNAPSHOT})
  await press('Tab');await screen('map')
  await press('Tab');await screen('game')
  await press('p');await screen('pause')
  await click('restart');await screen('game')
  await press('p');await click('leave');await screen('menu')
  assert.deepEqual(errors,[])
  console.log(id,territory?'territorial':story?'story':'classic','briefing, hold order, walk, map, pause, restart and return passed')
}finally{await browser.close()}
