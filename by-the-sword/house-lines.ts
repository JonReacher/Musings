export const esc=(s:unknown)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const silver=(n:number)=>n+' silver'
export const delta=(n:number)=>(n>0?'+':'')+n
export const intro=(s:string)=>'<p class="houseIntro">'+esc(s)+'</p>'
export const head=(s:string)=>'<h3>'+esc(s)+'</h3>'
export const line=(s:string)=>'<div class="houseNote">'+esc(s)+'</div>'
export const row=(name:string,body:string,controls='')=>'<section class="houseLine"><div><strong>'+esc(name)+'</strong>'+
  (body?'<p>'+esc(body)+'</p>':'')+'</div>'+(controls?'<div class="houseDecide">'+controls+'</div>':'')+'</section>'
