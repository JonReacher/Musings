// The thumbnails here are taken after each GLB has been reimported.
import assert from 'node:assert/strict'
import {logo,esc} from '../../src/ui.js'
import {catalogStyle} from '../catalog-style.mjs'

const css=catalogStyle+`
article{position:relative;border:1px solid #4c625e;overflow:hidden;display:flex;align-items:end;flex-wrap:wrap;
background:radial-gradient(ellipse 80% 60% at 50% 34%,#647370 0%,#445552 47%,transparent 98%),#192827}
img{display:block;width:100%;height:386px;object-fit:contain;margin:10px auto 4px;position:relative;filter:drop-shadow(0 11px 8px #09161462)}
figcaption{display:flex;align-items:flex-end;justify-content:space-between;width:100%;position:relative;padding:13px 24px 23px;background:linear-gradient(0deg,#172826,transparent)}
h3{font:600 37px/1 Condensed;margin:0 0 9px}
article p{white-space:pre;margin:0;color:#bbe2d4;font:19px/1 Mono;text-transform:uppercase}
article small{font:19px/1 Mono;color:#ffbf74}
.mark{position:absolute;right:20px;top:20px;color:#d1dfd8;font:17px/1 Mono;text-transform:uppercase}
.rig img{height:620px;width:100%;margin:7px auto 0;object-fit:cover;object-position:50% 50%}
.rig section.four img{height:494px}
.rig figcaption{padding-top:60px;margin-top:-60px;background:linear-gradient(0deg,#172826 0%,#172826 58%,transparent)}
.rig article p{font-size:18px}
.rig article small{align-self:flex-end;font-size:18px}
`
const documents=[
  ['Scenery','Buildings & scenery','27 models  /  5 furnished interiors',[
    ['Alpine & Siesta','Houses, public buildings and field shelter',['cabin','barn','shed','chapel','iglesia','posada','casa','bodega','tent']],
    ['Landmarks & transport','Vehicles, installations and street furniture',['truck','armor','barrier','mast','kiln','sign','kiosk','fountain','desk']],
    ['Cover & vegetation','Walls, supplies, rocks and plants',['wall','adobe','fence','crate','rock','bush','fir','cactus','palm']]
  ]],
  ['Town','European town','25 models  /  15 furnished interiors',[
    ['Street fronts','Intact, damaged and ruined',['terrace','terraceHit','terraceRuin','shop','shopHit','shopRuin','church','churchHit','churchRuin']],
    ['Industrial buildings','Brickworks and loading bays',['factory','factoryHit','factoryRuin','warehouse','warehouseHit','warehouseRuin']],
    ['Street furniture & cover','Earthworks, fire sites and obstructions',['sandbags','wreck','rubble','hedgehog','wire','lampPost','crater','redoubt','casemate','blaze']]
  ]],
  ['Regions','Regional scenery','13 models  /  Woodland to harbor',[
    ['Woodland','Trees, stone and farm supplies',['oak','poplar','scree','hay','hedge','logPile']],
    ['Field depot','Portable cover, fuel and freight',['gabion','tank','cargo']],
    ['Shoreline','Riverbank and harbor',['banana','reeds','boat','bollard']]
  ]],
  ['Characters','Field uniforms','7 characters  /  28 joints per rig',[
    ['Squad & rescue','Two squad colours and the rescued scout',['alpha','bravo','scout']],
    ['Guards & patrols','Alpine and Siesta uniforms',['guard','sentry','patrol','lookout']]
  ]]
]

function sheet(code,title,subtitle,groups,files,quality,remaining){
  const actors=code==='Characters'
  const caption=actors?'Triangle counts refer to the skinned mesh':'Width × height × depth, including foundations'
  function card(id){
    const item=remaining.get(id)
    assert(item,'Missing or duplicate catalog entry '+id)
    remaining.delete(id)
    const img=files[code+'/Previews/'+id+'.png'].toString('base64')
    const note=actors?(item.primary||'Unarmed')+'  /  '+item.clips.length+' clips':
      item.size.map(v=>v.toFixed(2)).join(' × ')+' m'
    const label=item.interior?'Interior':id+'.glb'
    return `<article>
      <img alt="${esc(item.name)}" src="data:image/png;base64,${img}">
      <figcaption><div><h3>${esc(item.name)}</h3><p>${esc(note)}</p></div>
        <small>${item.triangles.toLocaleString('en-US')} TRI</small></figcaption>
      <span class="mark">${esc(label)}</span>
    </article>`
  }
  const sections=groups.map(([name,description,ids],index)=>{
    const cols=ids.length===4?4:3
    return `<h2><i>0${index+1}</i>${esc(name)}<span>${esc(description)}</span></h2>
      <section class="${cols===4?'four':''}" style="grid-template-columns:repeat(${cols},1fr)">
        ${ids.map(card).join('')}
      </section>`
  })
  return `<!DOCTYPE html><meta charset="utf-8"><style>${css}</style>
    <main class="${actors?'rig':''}">
      <header>${logo}<h1>${esc(title)}</h1><div><strong>Ghost Commander</strong><p>${esc(subtitle)}</p></div></header>
      ${sections.join('')}
      <footer><b>Ghost Studio &nbsp; / &nbsp; ${quality}</b><span>${caption}</span><span>glTF 2.0 &nbsp; / &nbsp; Y up</span></footer>
    </main>`
}

export async function sheets(browser,files,quality,assets){
  const remaining={}
  for(const [group,items] of Object.entries(assets))remaining[group]=new Map(items.map(a=>[a.id,a]))
  for(const [name,title,subtitle,groups] of documents){
    const code=name==='Characters'?name:'Scenery'
    const page=await browser.newPage({offline:true,viewport:{width:2320,height:1024}})
    await page.setContent(sheet(code,title,subtitle,groups,files,quality,remaining[code]))
    const overflow=await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all(Array.from(document.images,i=>i.decode()))
      return [...document.querySelectorAll('figcaption,article,header,footer,article p')]
        .filter(e=>e.scrollWidth>e.clientWidth).map(e=>e.innerText)
    })
    assert.deepEqual(overflow,[])
    files['Catalog/'+name+'.jpg']=await page.screenshot({type:'jpeg',quality:94,fullPage:true})
    await page.close()
  }
  for(const map of Object.values(remaining))assert.equal(map.size,0,'Missing catalog entries '+[...map.keys()].join(', '))
}
