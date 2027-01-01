// Test the hosted release through player inputs. Use a new profile for each
// lead. No QA bridge, mission URL, injected progress, or changes to the clock.
// Run build -- --commander --site first. The full introduction takes 2:31.
import assert from 'node:assert/strict'
import {extname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const dist=fileURLToPath(new URL('../dist/',import.meta.url))
const origin='https://ridgeline.test/'
const types={'.html':'text/html','.js':'text/javascript','.mp3':'audio/mpeg',
  '.jpg':'image/jpeg','.webp':'image/webp'}
const quick=process.argv.includes('--skip-intro')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--autoplay-policy=document-user-activation-required']})

async function start(country,id,name,watch){
  const page=await browser.newPage({viewport:{width:1152,height:720}})
  page.setDefaultTimeout(90000)
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.on('response',response=>{if(!response.ok())errors.push(response.url())})
  await page.route(origin+'**',route=>{
    const file=new URL(route.request().url()).pathname.slice(1)||'index.html'
    return route.fulfill({path:join(dist,file),contentType:types[extname(file)]})
  })
  const screen=(name,timeout=90000)=>page.locator('#app[data-screen="'+name+'"]').waitFor({timeout})
  const press=id=>page.locator('[data-do="'+id+'"]').first().click()
  try{
    await page.goto(origin)
    await screen('menu')
    assert.match(await page.title(),/Ghost Commander/)
    assert.equal(await page.evaluate(()=>typeof window.testGame),'undefined')
    assert.equal(await page.evaluate(()=>localStorage.getItem('ridgeline.gazprimov.v1')),null)
    assert.equal(await page.locator('.menu-list button').first().getAttribute('data-do'),'campaign')
    await press('campaign')
    await screen('intro')
    await page.locator('.gc-seek:enabled').waitFor()
    if(watch){
      console.log('Playing the full release briefing before',name)
      await page.locator('[data-scene="orders"]:visible').waitFor({timeout:190000})
    }else await page.keyboard.press('Escape')
    await screen('campaign')
    assert.deepEqual((await page.locator('button.gc-country').evaluateAll(buttons=>
      buttons.map(b=>b.dataset.country))).sort(),['MEX','ROU'])
    await page.locator('button.gc-country[data-country="'+country+'"]').click()
    const available=await page.locator('.gc-mission:enabled').evaluateAll(buttons=>
      buttons.map(b=>b.dataset.mission).sort())
    assert.deepEqual(available,country==='MEX'?['siesta']:['cinder-inferno','cinder-lane','cinder-story'])
    await page.locator('[data-mission="'+id+'"]').click()
    await screen('brief')
    assert.ok((await page.locator('.brief-panel h2').innerText()).toLowerCase().includes(name.toLowerCase()))
    assert.equal(await page.locator('#maps').count(),0)
    await press('setup')
    await screen('setup')
    await press('sq-done')
    await screen('brief')
    await press('deploy')
    await screen('game')
    await page.locator('#world:visible').waitFor()
    await page.locator('#hud:visible').waitFor()
    await page.keyboard.down('w')
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
    await page.keyboard.up('w')
    await page.keyboard.press('Tab')
    await screen('map')
    assert.ok((await page.locator('.tm-header .bar-sub').textContent()).includes(name))
    await press('map-resume')
    await screen('game')
    await page.keyboard.press('p')
    await screen('pause')
    if(id==='cinder-story'){
      await press('notebook')
      await screen('notebook')
      // A live radio update may be newer than the initial field orders.
      while(!/twin (radio )?masts/i.test(await page.locator('.field-book article').textContent())){
        assert.ok(await page.locator('[data-do=note-prev]').isEnabled(),'Missing directions to the register')
        await press('note-prev')
      }
      await press('back')
      await screen('pause')
    }
    assert.match(await page.locator('[data-do=leave]').textContent(),/Campaign map/)
    await press('leave')
    await screen('campaign')
    await page.locator('button.gc-country[data-country="'+country+'"]').click()
    assert.equal(await page.locator('.gc-complete').count(),0)
    assert.equal(await page.locator('[data-mission="'+id+'"]').isEnabled(),true)
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('ridgeline.gazprimov.v1')||'[]')),[])
    assert.deepEqual(errors,[])
    console.log(name+' passed. Fresh profile, '+(watch?'full':'skipped')+
      ' intro, map, squad setup, deployment, tactical map, pause and return.')
  }finally{
    await page.close()
  }
}

try{
  await start('ROU','cinder-story','Night Register',!quick)
  await start('MEX','siesta','Siesta Village',false)
}finally{
  await browser.close()
}
