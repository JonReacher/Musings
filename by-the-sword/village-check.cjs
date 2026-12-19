const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']})
 try{
 const p=await b.newPage({viewport:{width:1260,height:780}})
 p.on('pageerror',console.error)
 p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
 await p.goto(require('./career-fixture.cjs').workshopUrl())
 await p.click("#shut")
 await p.waitForTimeout(1900)
 const shot=async name=>{await p.waitForTimeout(380);await p.screenshot({path:'/tmp/'+name+'.png'})}
 await shot('front')
 await p.keyboard.press('h')
 async function rotate(dx,dy=0){
 await p.mouse.move(155,363);await p.mouse.down();await p.mouse.move(155+dx,363+dy);await p.mouse.up()}
 await rotate(436);await shot('right')
 await rotate(436);await shot('back')
 await rotate(-0,100)
 }finally{await b.close()}
})()
