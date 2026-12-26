const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']})
 try{
 const p=await b.newPage({reducedMotion:'reduce',deviceScaleFactor:0.35,viewport:{width:1440,height:900}})
 p.setDefaultTimeout(120000)
 const errors=[];p.on('pageerror',e=>{console.log(e);errors.push(e)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 const shot=async name=>{
   await p.waitForFunction(()=>!document.querySelector('#atelier img[data-portrait]'))
   await p.locator('#atelier img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
   await p.screenshot({path:'dist/'+name+'.png'})
 }
 const click=async sel=>{await p.locator(sel).click();await p.waitForSelector('#working',{state:'detached'})}
 async function layout(mode){
   await p.waitForSelector('#atelier.'+mode)
   const initial=p.viewportSize()
   for(const [width,height] of [[320,700],[390,844],[640,720],[768,560],[800,650],[801,650],[960,600],[1280,720]]){
     await p.setViewportSize({width,height})
     const issues=await p.evaluate(mode=>{
       const bounds=el=>el.getBoundingClientRect()
       const bad=[]
       const top=document.getElementById('aTop'), viewer=bounds(document.getElementById('display'))
       const children=[...top.children].filter(el=>el.offsetWidth)
       for(const [i,el] of children.entries()){
         if(bounds(el).top<bounds(top).top-1 || bounds(el).bottom>bounds(top).bottom+1 ||
            i && bounds(children[i-1]).right>bounds(el).left+1) bad.push(el.id||el.tagName)
       }
       const cells=[...document.querySelectorAll('#stores>div')]
       if(cells.length!==({crafting:4,inventory:9,completed:3})[mode]) bad.push('cost count')
       for(const el of cells){
         if(el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1) bad.push(el.innerText)
       }
       if(viewer.height<145 || viewer.width<300) bad.push('viewer collapsed')
       if(document.documentElement.scrollWidth>innerWidth || bounds(document.getElementById('purchase')).bottom>innerHeight+1) bad.push('off screen')
       return bad
     },mode)
     assert.deepEqual(issues,[],mode+' at '+width+' px')
   }
   await p.setViewportSize(initial)
 }
 await p.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
 const fixtures=require('./career-fixture.cjs');const plan=fixtures.career();plan.shop.stamina=430;plan.shop.shift.visitDay=3;await fixtures.startCareer(p,plan);await fixtures.openForge(p);await shot('forgeA')
 for(let i=0;i<5;i++){
 console.log(i)
 await click('[data-family="'+i+'"]')
 await click('[data-pattern="9"]')
 await click('#catalog [data-slot="1"]')
 await click('[data-pattern="3"]')
 for(let k=2;k<(i===0||i===3?4:3);k++)await click('[data-pattern="1"]')
 await shot('model'+i)
 if(i===1){
   await p.waitForSelector('#myDrawings')
   await layout('crafting')
 }
 await click('#makeA');await require('./quench.cjs')(p)
 if(i===0)await layout('completed')

 await click('#returnForge')
 }
 await click('#leave');await click('#bag');await shot('stockA')
 await layout('inventory')
 await p.reload();await click('#bag')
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
