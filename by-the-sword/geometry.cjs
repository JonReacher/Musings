const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']})
 try{
 const p=await browser.newPage({viewport:{width:1050,height:900}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const code=buildSync({stdin:{contents:`
 import {sword,style} from './sword'
 import * as T from 'three'
 const renderer=new T.WebGLRenderer({antialias:true})
 renderer.setSize(525,225)
 const scene=new T.Scene()
 scene.add(sword)
 scene.background=new T.Color(0x302b29)
 const sheet=document.createElement('canvas')
 sheet.width=1050;sheet.height=900
 document.body.style.margin='0'
 document.body.append(sheet)
 const ctx=sheet.getContext('2d')
 const detail=${process.argv.includes('--detail')}
 const views=detail?[[1,1,.42,3.54],[1,10,.2,3.54],[1,5,1.43,3.54],[2,3,.51,3.45],[4,9,.7,3.42],[3,4,.2,-1],[3,10,1.3,-1],[3,9,.55,-1]]:[[5,1],[3,1],[5,6],[0,7],[1,4,0,3.55],[1,10,1.1,3.55],[2,9,.2,3.25],[4,8,.33,3.5]]
 views.forEach(([family,id,tilt=0,x=0],i)=>{
 style(0,1,'',0,[id,detail?7:3,3,4],family)
 sword.rotation.x=tilt
 const w=detail?(family===3?2.1:4.75):(x?4.95:5.3),h=w*225/525
 const cam=new T.OrthographicCamera(x-w,x+w,h,-h,.1,50)
 cam.position.z=20
 renderer.render(scene,cam)
 ctx.drawImage(renderer.domElement,(i%2)*525,Math.floor(i/2)*225)
 })
 sword.rotation.x=0
 for(let family=0;family<6;family++)for(let id=1;id<=10;id++){
   style(0,1,'',.25,[id,id,id,id],family)
   sword.updateMatrixWorld(true)
   const boxes=Array.from({length:4},()=>new T.Box3())
   for(const mesh of sword.children){
     if(!mesh.visible)continue
     const g=mesh.geometry
     if(!g.attributes.position.array.every(Number.isFinite)||!g.attributes.normal.array.every(Number.isFinite))
       throw Error('Invalid vertices in '+family+'/'+id)
     boxes[mesh.userData.slot].expandByObject(mesh,true)
   }
   const classic=family===0||family===3||family===5
   if(boxes.slice(0,classic?4:3).some(box=>box.isEmpty()))throw Error('Missing gallery slot')
   if(classic && boxes[2].max.x>=boxes[0].min.x)throw Error('Grip overlaps profile '+id)
 }
 window.checked=true
 `,resolveDir:__dirname},bundle:true,write:false}).outputFiles[0].text
 await p.addScriptTag({content:code})
 if(errors.length||!await p.evaluate(()=>window.checked))throw Error(errors.join('\n')||'Geometry check incomplete')
 console.log('60 gallery profiles passed')
 await p.screenshot({path:process.argv[2]||'/tmp/gallery.jpg',quality:95,type:'jpeg'})
 }finally{await browser.close()}
})()
