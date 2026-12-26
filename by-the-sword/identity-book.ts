import type { Career } from './career'
import { familyOrder } from './craft'
import { distinction, focusWindow, houseRate, markRate, practice } from './identity'
import { spread } from './journal'
import { names } from './marks'
import { types } from './smithy'
import { districts } from './roster'
import { reputation } from './transactions'

const signed=(n:number)=>n>0?'+'+n:String(n)
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function identityBook(state:Career,back:string) {
  const s=state.shop!, p=s.identity!
  const lead=distinction(s,'made'), known=distinction(s,'renown')
  const masters=familyOrder.filter(t=>practice(s,t)===4)
  const trade=lead!=null ? types[lead]+' specialist' :
    p.families.filter(f=>f.made>=4).length>=3 ? 'Generalist' : 'Learning the trade'
  const name=known!=null?'Known for '+types[known].toLowerCase()+' work':
    p.families.filter(f=>f.renown>=4).length>=3?'Known for varied work':'Building a name'
  const mark=state.signature?names[state.signature.m]+' '+state.signature.initials:'Unsigned'
  const rows=familyOrder.map(type=>{
    const f=p.families[type], rank=practice(s,type)
    return '<tr><th>'+types[type]+'</th><td>'+f.made+'</td><td>'+(rank===4?'Master':rank+'/4')+
      '</td><td>'+f.renown+'</td><td>'+signed(markRate(s,type))+'</td></tr>'
  }).join('')
  const staff=familyOrder.map(type=>{
    const h=p.families[type].house
    return h?'<tr><th>'+types[type]+'</th><td>'+h.sold+'</td><td>'+h.fine+'</td><td>'+h.rough+
      '</td><td>'+signed(houseRate(s,type))+'</td></tr>':''
  }).join('')
  const entries=p.recent.map(r=>'<tr><td>'+r.day+'</td><th>'+escape(r.reason)+'</th><td>'+signed(r.change)+'</td></tr>').join('')
  const regions=districts.filter(d=>reputation(state,d.regionId)>0 || d.town==='Acworth')
    .map(d=>d.name+' '+reputation(state,d.regionId)).join(' · ')
  return spread(['Maker’s mark',
    '<p><strong>'+escape(mark)+' · Overall recognition '+p.overall+'</strong><br>'+name+'</p>'+
    '<p>Craftsmanship '+p.craft+' · Reliability '+p.reliability+' · Prestige '+p.prestige+'</p>'+
    '<p>Regional standing · '+regions+'</p>'+
    (entries?'<table><caption>Recent recognition</caption><thead><tr><th>Day</th><th>Public work</th><th>Change</th></tr></thead><tbody>'+entries+'</tbody></table>':
      '<p>Sell a signed piece or fill a request to put your name before buyers.</p>')+
    '<p class="recipeNote">Plain goods soon earn less notice. Missed promises and rough sales hurt your name. Patrons remember rare fittings and exceptional work.</p>'+back],
    ['At the anvil','<p><strong>'+trade+'</strong>'+(masters.length?' · Mastery in '+masters.map(t=>types[t]).join(', '):'')+'</p>'+
    '<table id="disciplines"><caption>Personal work and public standing</caption><thead><tr><th>Family</th><th>Made</th><th>Practice</th><th>Renown</th><th>Mark</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p>Every four weapons finished by hand earn a practice rank. Each rank saves one stamina and widens timing windows by up to two Smithing levels.</p>'+
    '<p>Mark shows percentage points added to a merchant’s cash rate. Sell sound stock to build trust in an unfamiliar family. A full market still needs time to recover.</p>'+
    (staff?'<table><caption>House work · Staff and branches</caption><thead><tr><th>Family</th><th>Sold</th><th>Fine</th><th>Rough</th><th>Mark</th></tr></thead><tbody>'+staff+'</tbody></table>'+
      '<p>Each house sale builds or spends confidence in that line. Rough copies lower future bids. Only your own anvil work changes personal Craft.</p>':'')+
    '<p class="recipeNote">Your specialty follows your last '+focusWindow+' personal finishes. Buyers judge the last '+focusWindow+' public results. You keep mastery and can take other work.</p>'])
}
