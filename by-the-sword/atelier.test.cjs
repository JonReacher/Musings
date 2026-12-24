const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']})
 try{
 const p=await b.newPage({deviceScaleFactor:0.35,viewport:{width:1440,height:900}})
 p.setDefaultTimeout(120000)
 const errors=[];p.on('pageerror',e=>{console.log(e);errors.push(e)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 const shot=async name=>{
   await p.waitForFunction(()=>!document.querySelector('#atelier img[data-portrait]'))
   await p.locator('#atelier img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
   await p.screenshot({path:'/tmp/'+name+'.png'})
 }
 const click=async sel=>{await p.locator(sel).click();await p.waitForSelector('#working',{state:'detached'})}
 await p.goto(require('./career-fixture.cjs').workshopUrl())
 const fixtures=require('./career-fixture.cjs');const plan=fixtures.career();plan.shop.stamina=430;plan.shop.shift.visitDay=3;await fixtures.seed(p,plan);await fixtures.openForge(p);await shot('forgeA')
 for(let i=0;i<5;i++){
 console.log(i)
 await click('[data-family="'+i+'"]')
 await click('[data-pattern="9"]')
 await click('#catalog [data-slot="1"]')
 await click('[data-pattern="3"]')
 for(let k=2;k<(i===0||i===3?4:3);k++)await click('[data-pattern="1"]')
 await shot('model'+i)
 await click('#makeA');await require('./quench.cjs')(p)

 await click('#blueprint')
 }
 await click('#leave');await click('#bag');await click('#stockStudio');await shot('stockA')
 await p.reload();await click('#bag');await click('#stockStudio')
 assert.equal(await p.locator('.stockRow').count(),5)
 await click('#sellA');assert.equal(await p.locator('.stockRow').count(),4)
 assert.ok(parseInt(await p.innerText('#aTop strong'))>0)
 await p.setViewportSize({width:390,height:844})
 await fixtures.seed(p);await fixtures.openForge(p);await shot('phoneA')
 await click('[data-pattern="7"]');for(let k=1;k<4;k++)await click('[data-pattern="1"]');await click('#makeA');await require('./quench.cjs')(p)
 await click('#leave');assert.equal(await p.locator('#shop').isVisible(),true)
 assert.equal(await p.evaluate(()=>localStorage.getItem('makers-free-forge-1')),null)
 assert.equal(errors.length,0)
 console.log('Gallery passed')
 }finally{await b.close()}
})()
