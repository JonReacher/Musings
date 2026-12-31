import {esc} from '../../ridgeline/src/ui.js'

async function polyHaven(path){
  // The API terms accept a project-specific Referer. Send the Studio
  // directory without any query parameters, filenames or fragments.
  const response=await fetch('https://api.polyhaven.com/'+path,{
    referrer:new URL('./',location.href),referrerPolicy:'no-referrer-when-downgrade',
    signal:AbortSignal.timeout(15000)
  })
  if(!response.ok)throw new Error('HTTP '+response.status)
  return response.json()
}

async function showFormats(node,id){
  try{
    const files=await polyHaven('files/'+id)
    const formats=['blend','gltf','fbx','usd','glb','obj'].filter(key=>
      Object.values(files[key]||{}).some(res=>res[key]?.url))
    if(formats.length){
      node.textContent=formats.map(f=>f==='gltf'?'glTF':f.toUpperCase()).join(' · ')
      return
    }
  }catch{} // The asset page remains usable if its file listing fails.
  node.textContent='Check formats on Poly Haven'
}

function card(slug,asset){
  const id=encodeURIComponent(slug),link=document.createElement('a')
  link.href='https://polyhaven.com/a/'+id
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.innerHTML=`<img alt="" width="76" height="76">
    <span><b>${esc(asset.name)} <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="2"><path d="M3 13 13 3M4 3h9v9"/></svg></b>${esc(asset.category.replaceAll('/',' / '))}
      <small>CC0 · <span>Checking formats…</span></small></span>`
  const image=link.querySelector('img')
  image.onerror=()=>{image.alt='No preview'}
  if(asset.thumbnail_url?.startsWith('https://cdn.polyhaven.com/'))image.src=asset.thumbnail_url
  else image.alt='No preview'
  showFormats(link.querySelector('small span'),id)
  return link
}

// Keep discovery separate from the palette of placeable mission objects.
export function onlineAssets(panel){
  panel.innerHTML=`
    <div class="row between"><h3>Poly Haven</h3><span>3D models · CC0</span></div>
    <form><input type="search" aria-label="Search Poly Haven models" placeholder="Search models" maxlength="100" autocomplete="off">
      <button>Search</button></form>
    <select aria-label="Model category"><option value="">All categories</option></select>
    <p role="status"></p>
    <div class="ed-results"><button hidden>Show more</button></div>`
  const form=panel.querySelector('form'),input=form.querySelector('input')
  const category=panel.querySelector('select'),status=panel.querySelector('p')
  const results=panel.querySelector('.ed-results'),more=results.querySelector('button')
  let catalog,loading,query,ranked,remaining,request=0
  function showMore(){
    for(const id of remaining.splice(0,6))more.before(card(id,catalog[id]))
    more.hidden=!remaining.length
  }
  async function search(){
    const current=++request,q=input.value.trim().toLowerCase()
    results.replaceChildren(more)
    more.hidden=true
    results.scrollTop=0
    if(!/^https?:$/.test(location.protocol)){
      status.textContent='Open Ghost Studio on GitHub Pages or a local web server to search Poly Haven.'
      return
    }
    status.textContent=catalog?'Searching Poly Haven…':'Loading Poly Haven models…'
    try{
      if(!catalog){
        loading??=polyHaven('assets?type=models')
        const models=await loading
        if(current!==request)return
        const groups=new Set(Object.values(models).map(m=>m.category.split('/')[0]))
        for(const group of [...groups].sort())category.add(new Option(group,group))
        catalog=models
      }
      if(!q&&!category.value){
        status.textContent='Enter a keyword or choose a category.'
        return
      }
      if(q!==query){
        const hits=q?await polyHaven('search?q='+encodeURIComponent(q)+'&t=models'):null
        if(current!==request)return
        // Semantic search also returns distant neighbours. Keep keyword
        // matches from the public model catalog in Poly Haven's rank order.
        const words=q.split(/[\s/_-]+/)
        ranked=hits?hits.results.map(hit=>hit.slug).filter(id=>{
          const m=catalog[id]
          if(!m)return false
          const terms=[m.name,m.category,...m.categories,...m.tags].join(' ').toLowerCase().split(/[\s/_-]+/)
          return words.every(word=>terms.some(term=>term.startsWith(word)))
        }):Object.keys(catalog)
        query=q
      }
      remaining=ranked.filter(id=>!category.value||catalog[id].category.split('/')[0]===category.value)
      const n=remaining.length
      status.textContent=n?n+' model'+(n===1?'':'s')+' · Open on Poly Haven':'No matches. Try another keyword or category.'
      showMore()
    }catch(error){
      if(current!==request)return
      loading=null
      const reason=error.message==='HTTP 429'?'Too many requests. Wait a minute':error.message.startsWith('HTTP')?error.message:'Check your connection'
      status.textContent='Could not load Poly Haven. '+reason+'. Press Search to retry.'
    }
  }
  form.onsubmit=e=>{e.preventDefault();search()}
  category.onchange=search
  more.onclick=showMore
  search()
}
