// Rebuild the optional model archive. Only the shared game builders and
// textures feed the release pages. The tools and GLBs stay outside them.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {readFile,writeFile} from 'node:fs/promises'
import {zipSync,unzipSync} from 'fflate'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {fieldTypes} from '../src/world.js'
import {characters} from './library/characters.mjs'
import {sheets} from './library/sheets.mjs'
import {indexModels} from './library/index.mjs'

const args=process.argv.slice(2)
if(args.length&&(args.length!==1||args[0]!=='--high'))throw Error('Usage: npm run export:library [-- --high]')
const high=args.length===1,quality=high?'High':'Basic'
const suffix=high?'-High':''
const executablePath=process.env.CHROMIUM||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':chromium.executablePath())
const files={}
const json=v=>Buffer.from(JSON.stringify(v,null,2)+'\n')

// Run the public equipment commands so the archive always contains their
// current issue configurations, attachment list and contact sheets.
for(const tool of ['export-equipment','export-catalog']){
  execFileSync(process.execPath,['tools/'+tool+'.mjs',...args],
    {stdio:'inherit',env:{...process.env,CHROMIUM:executablePath}})
}
const kit=unzipSync(await readFile('reports/Ghost-Commander-Equipment'+suffix+'.zip'))
for(const [name,b] of Object.entries(kit))files['Equipment/'+name]=Buffer.from(b)
for(const key of ['Armory','Attachments']){
  files['Catalog/'+key+'.jpg']=await readFile('reports/Ghost-Commander-'+key+suffix+'.jpg')
}

function save(group){
  return (id,model,preview)=>{
    files[group+'/'+id+'.glb']=model
    files[group+'/Previews/'+id+'.png']=Buffer.from(preview,'base64')
  }
}

async function scenery(page){
  const assets=[],store=save('Scenery')
  for(const [k,type] of Object.entries(fieldTypes)){
    if(!type[3])continue
    const {asset,loaded,preview}=await page.evaluate(args=>stage.make(args),[k,high])
    store(k,Buffer.from(loaded,'base64'),preview)
    assets.push(asset)
  }
  return assets
}

const browser=await chromium.launch({executablePath,
  args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']})
async function stageModels(module,generate){
  const script=await build({entryPoints:['tools/library/'+module+'.js'],bundle:true,write:false,
    loader:{'.webp':'dataurl'},globalName:'stage',platform:'browser'})
  const page=await browser.newPage({offline:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.addScriptTag({content:script.outputFiles[0].text})
  const assets=await generate(page)
  assert.deepEqual(errors,[])
  await page.close()
  console.log('Exported and reimported '+assets.length+' '+module+' models')
  return assets
}
try{
  const Scenery=await stageModels('scenery',scenery)
  const Characters=await stageModels('rig-preview',page=>characters(page,high,save('Characters')))
  files['Scenery/scenery.json']=json({quality,units:'metres',axes:'Y up',seed:443,assets:Scenery})
  files['Characters/characters.json']=json({quality,units:'metres',axes:'Y up, facing -Z',assets:Characters})
  await sheets(browser,files,quality,{Scenery,Characters})
}finally{await browser.close()}

files['CREDITS.txt']=await readFile('assets/CREDITS.txt')
files['README.md']=await readFile('tools/library/README.md')
for(const name of ['export-library.mjs','catalog-style.mjs','library/index.mjs','library/scenery.js',
  'library/characters.mjs','library/rig-preview.js','library/sheets.mjs']){
  files['tools/'+name]=await readFile('tools/'+name)
}
const {index,count}=indexModels(files)
files['Index.csv']=index
const path='reports/Ghost-Commander-'+quality+'-Assets.zip'
await writeFile(path,zipSync(files))
console.log('Packed '+count+' '+quality+' models in '+path)
