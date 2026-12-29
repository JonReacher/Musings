// Render contact sheets directly from the in-game models and studio lights.
// No photography, remote libraries, screenshots from other games or network.
import {mkdir} from 'node:fs/promises'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {ARMORY,PARTS,configure,platformsFor,partLabel} from '../src/arsenal.js'
import {KITS,TOOLS} from '../src/kits.js'
import {logo,esc} from '../src/ui.js'

const sheets=[[],[]]
const high=process.argv.includes('--high')
const item=(id,name,detail,part='',angle=.16,tilt=.13)=>({id,name,detail,part,angle,tilt})
function section(index,name,note,columns,rows){
  sheets[index].push({name,note,columns,rows})
}
const mode={auto:'Auto',semi:'Semi',bolt:'Bolt',burst:'Burst'}
for(const [role,title,note] of [
  ['rifleman','Rifleman','Assault rifles, carbines and battle rifles'],
  ['support','Support','Belt-fed machine guns and the M27 IAR'],
  ['recon','Recon','Sniper and marksman rifles'],
  ['engineer','Engineer','Compact weapons and combat shotgun'],
  ['sidearm','Sidearms','Available to every soldier']
]){
  const guns=platformsFor(role)
  section(0,title,note,role==='sidearm'?6:4,guns.map(g=>item(g.id,g.name,
    [g.caliber,mode[g.mode],g.mag+' rd'].join('   /   '))))
}
section(0,'Field gear','Role equipment and team blades',3,[
  ...Object.values(KITS).map(k=>item(k.tool,TOOLS[k.tool].name,(k.specialty||k.role)+'   /   ×'+k.charges)),
  item('knife','OKC-3S','Allied bayonet'),item('6kh5','6Kh5','Patrol bayonet')
])
section(0,'Enemy intel','Patrol weapons · identification only',3,platformsFor('guard').map(g=>item(g.id,g.name,g.caliber+'   /   '+g.trait)))
for(const [slot,title,note,cols] of [
  ['optic','Optics','PSO-1 is exclusive to patrol marksmen',6],
  ['muzzle','Muzzle devices','Brakes, flash hiders and suppressors',6],
  ['under','Underbarrel','Grips, support and hand stops',5],
  ['rail','Accessories','Rail and pistol modules',4]
]){
  const rows=[]
  for(const id of Object.keys(PARTS[slot])){
    if(['plain','iron','integral','bare'].includes(id))continue
    const p=Object.values(ARMORY).find(g=>g.compatible[slot].includes(id))
    const w=configure(p.id,{[slot]:id})
    const [name,desc]=partLabel(w,slot,id)
    const a=slot==='rail'?-.56:slot==='muzzle'?-.44:.4
    rows.push(item(w.key,name,desc,slot,a,slot==='rail'?.41:.18))
  }
  section(1,title,note,cols,rows)
}
section(1,'Feed options','Selected magazines and belt boxes',6,[
  ['carbine','issue'],['m27','extended'],['hk416','fast'],['m240','box'],['p90','issue'],['m17','extended']
].map(([id,feed])=>{
  const g=configure(id,{feed})
  return item(g.key,g.name,partLabel(g,'feed',feed)[0],'feed',.43,.16)
}))
section(1,'Finishes','M4A1 · appearance only',4,Object.entries(PARTS.finish).map(([id,[name,desc]])=>
  item(configure('carbine',{finish:id}).key,name,desc)))
const titles=['Weapons & equipment','Attachments & finishes']
const notes=['32 primaries  /  6 sidearms  /  9 field items  /  6 patrol weapons','Choose the platform first to see compatible parts']
const fonts=(await build({entryPoints:['src/fonts.css'],loader:{'.woff2':'dataurl'},bundle:true,write:false})).outputFiles[0].text
const code=(await build({stdin:{resolveDir:process.cwd(),contents:`
  import {drawItem} from './src/armory.js'
  import {readBuild} from './src/arsenal.js'
  Object.assign(window,{drawItem,readBuild})
`},write:false,bundle:true,minify:true})).outputFiles[0].text
const css=fonts+`
*{box-sizing:border-box}
body{background:#0e1919;color:#f3f1e8;font:600 26px Condensed,sans-serif;margin:0}
main{width:2320px;padding:64px 76px 42px;background:radial-gradient(80% 35% at 15% 0%,#203533,transparent),#101b1b}
header,h2,footer{display:flex;align-items:center;gap:28px}
header{border-bottom:1px solid #5c716b;padding-bottom:40px}
.logo{width:123px;color:#ffab4f}
h1{font:400 78px/1 Anton;margin:0;text-transform:uppercase;letter-spacing:.012em}
header>div{margin-left:auto;text-align:right;text-transform:uppercase}
header strong{font-size:45px;letter-spacing:.04em}
header p{margin:6px 0 0;font:21px Mono;color:#bccdc8}
h2{margin:40px 0 14px;font:400 41px Anton;letter-spacing:.02em;text-transform:uppercase}
h2 i{font:24px Mono;color:#ffad54}
h2:after{content:"";flex:1;height:1px;background:#455d59;order:1}
h2 span{order:2;color:#9ec9b9;font:21px Mono}
section{display:grid;gap:12px}
article{position:relative;border:1px solid #4c625e;overflow:hidden;padding:13px 20px 16px;
background:radial-gradient(ellipse 80% 60% at 50% 34%,#596967 0%,#3d4d4b 47%,transparent 98%),#192827}
article:before{position:absolute;inset:0;content:"";opacity:.08;
background:repeating-linear-gradient(to right,#bcd6ce 0 1px,transparent 1px 42px),repeating-linear-gradient(#bcd6ce 0 1px,transparent 1px 42px)}
canvas{display:block;width:100%;height:196px;margin:6px auto 17px;filter:drop-shadow(0 14px 7px #0612129c)}
h3{position:relative;font:600 34px/1 Condensed;margin:0 0 10px}
article p{position:relative;white-space:pre;margin:0;color:#bbe2d4;font:19px/1 Mono;text-transform:uppercase}
[data-cols="6"] p{font-size:16px;letter-spacing:-.04em}
[data-cols="6"] h3{font-size:29px}
[data-cols="6"] canvas{height:170px}
[data-cols="3"] canvas{height:220px}
footer{justify-content:space-between;color:#9db5ad;margin-top:32px;font:20px Mono;text-transform:uppercase}
footer b{color:#ffad54}
`
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
try{
  await mkdir('reports',{recursive:true})
  for(const [i,sections] of sheets.entries()){
    const page=await browser.newPage({viewport:{width:2320,height:1400}})
    const cards=sections.flatMap(s=>s.rows)
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>
      <main><header>${logo}<h1>Ghost Commander</h1><div><strong>${esc(titles[i])}</strong><p>${esc(notes[i])}</p></div></header>
      ${sections.map(({name,note,columns,rows},j)=>`
        <h2><i>0${j+1}</i>${esc(name)}<span>${esc(note)}</span></h2>
        <section data-cols="${columns}" style="grid-template-columns:repeat(${columns},1fr)">
        ${rows.map(row=>`<article><canvas></canvas><h3>${esc(row.name)}</h3><p>${esc(row.detail)}</p></article>`).join('')}
        </section>`).join('')}
      <footer><b>Squad setup   /   Armory</b><span>In-game models · profiles scaled to fit</span><span>0${i+1} / 02</span></footer></main>`)
    await page.addScriptTag({content:code})
    await page.evaluate(async ([rows,assetQuality])=>{
      await document.fonts.ready
      const models=document.querySelectorAll('canvas')
      for(const [j,{id,name,part,angle,tilt}] of rows.entries()){
        const c=models[j],gun=readBuild(id)||id
        if(!drawItem(c,gun,{part,angle,tilt,assetQuality}))throw Error('Missing preview '+name)
        for(const node of c.parentNode.querySelectorAll('p,h3')){
          if(node.scrollWidth>node.clientWidth+1||node.clientHeight>40)throw Error('Label overflow '+name)
        }
      }
    },[cards,high?'high':'basic'])
    const file='reports/Ghost-Commander-'+(i?'Attachments':'Armory')+(high?'-High':'')
    await page.screenshot({path:file+'.jpg',quality:97,fullPage:true})
    console.log(file+'.jpg  ·  '+cards.length+' items')
    if(process.argv.includes('--review')){
      await page.setViewportSize({width:1160,height:1400})
      await page.evaluate(()=>document.querySelector('main').style.zoom='.5')
      await page.screenshot({path:file+'-review.jpg',quality:90,fullPage:true})
    }
    await page.close()
  }
}finally{await browser.close()}
