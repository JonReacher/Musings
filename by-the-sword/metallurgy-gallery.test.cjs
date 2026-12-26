const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')

// Render treated and ordinary work on the same model. Compare the
// framebuffer, the number of draw calls and the next untreated portrait.
;(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  try {
    const page=await browser.newPage({viewport:{width:1440,height:810}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',e=>{if(e.type()==='error') errors.push(e.text())})
    const code=buildSync({stdin:{resolveDir:__dirname,contents:`
      import {sword,style} from './sword'
      import {workshopLots,suits} from './rare-stock'
      import * as T from 'three'
      const renderer=new T.WebGLRenderer({antialias:true})
      renderer.setSize(480,270)
      const scene=new T.Scene()
      scene.add(sword)
      scene.background=new T.Color(0x231f1b)
      const sheet=document.createElement('canvas')
      sheet.width=1440
      sheet.height=810
      document.body.style.margin='0'
      document.body.append(sheet)
      const ctx=sheet.getContext('2d')
      const keys=Object.keys(workshopLots)
      const gallery=[[5,1,-2.1,1.65],[2,9,3.44,1.96],[0,4,-4.45,.96],
        [4,9,2.95,2.65],[1,7,-3,1.8],[0,3,1,3.6],
        [1,6,3.5,3.18],[3,5,-1.14,2.58],[0,7,1,3.6]]
      const plain=[1,1,1,1]
      const draw=(t,parts,lot,x=0,w=5.5,mark=3)=>{
        style(0,mark,'A',.02,parts,t,undefined,lot)
        sword.rotation.x=.18
        const h=w*270/480
        const cam=new T.OrthographicCamera(x-w,x+w,h,-h,.1,60)
        cam.position.z=20
        renderer.render(scene,cam)
        return renderer.info.render.calls
      }
      const pixels=()=>ctx.getImageData(0,0,480,270).data
      const different=(a,b)=>a.some((v,i)=>Math.abs(v-b[i])>2)
      let checked=0
      for(let type=0;type<6;type++) {
        const calls=draw(type,plain)
        ctx.drawImage(renderer.domElement,0,0)
        const baseline=pixels()
        for(const k of keys.filter(k=>suits(type,k))) {
          const face=draw(type,plain,k)
          if (face!==calls) throw Error('Extra draw call '+k+'/'+type)
          ctx.drawImage(renderer.domElement,0,0)
          if(!different(pixels(),baseline)) throw Error('Invisible '+k+'/'+type)
          draw(type,plain)
          ctx.drawImage(renderer.domElement,0,0)
          if(different(pixels(),baseline)) throw Error('Leaked '+k+'/'+type)
          checked++
        }
      }
      for (let id=1;id<=10;id++) {
        const parts=[1,1,1,id]
        draw(0,parts,undefined,-4.7,1.1,1)
        ctx.drawImage(renderer.domElement,0,0)
        const first=pixels()
        draw(0,parts,undefined,-4.7,1.1,2)
        ctx.drawImage(renderer.domElement,0,0)
        if (!different(pixels(),first)) throw Error('Hidden mark on pommel '+id)
      }
      keys.forEach((k,i)=>{
        const [type,id,x,width]=gallery[i]
        const dx=i%3*480,dy=Math.floor(i/3)*270
        draw(type,[id,id,id,id],k,x,width)
        ctx.drawImage(renderer.domElement,dx,dy)
        ctx.strokeStyle='#795a36'
        ctx.strokeRect(dx+.5,dy+.5,479,269)
        ctx.fillStyle='#231f1bd9'
        ctx.fillRect(dx+1,dy+1,185,34)
        ctx.fillStyle='#f3dbae'
        ctx.font='18px Georgia'
        ctx.fillText(workshopLots[k].name,dx+14,dy+26)
      })
      window.checked=checked
    `},bundle:true,write:false}).outputFiles[0].text
    await page.addScriptTag({content:code})
    assert.deepEqual(errors,[])
    assert.equal(await page.evaluate(()=>window.checked),41)
    if(process.env.PASS_SHOTS)await page.screenshot({path:process.env.PASS_SHOTS+'/proof-gallery.png'})
    console.log('Proof hearth · 41 distinct renders, same draw calls, clean reset, ten visible pommel stamps passed')
  } finally {await browser.close()}
})()
