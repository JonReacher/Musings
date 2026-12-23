import type { Career } from './career'
import type { Buyer, CustomerRequest } from './customers'
import { requirements } from './customer-trade'
import { approach, grievance, patrons, pledged, rival, type Audience, type Showing } from './influence'
import { dated } from './patrol'

const names = (state:Career) => (id:string) => state.customers!.buyers.find(b=>b.id===id)!.name
  .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

function route(state:Career, {to,via}:{to:string;via:string}) {
  const name = names(state)
  return via===to ? name(to)+' saw it' : name(via)+' told '+name(to)
}

export function witnessPicker(state:Career, buyer:Buyer, choices:Audience[]) {
  const name = names(state)
  return '<div class="witnessPicker"><label>Witness at handover <select id="witness">'+
    '<option value="">'+(buyer.id==='wren' ? 'Private · just us' : 'No invited guest')+'</option>'+
    choices.map(a=>'<option value="'+a.key+'"'+(state.silver<a.fee?' disabled':'')+'>'+
      (a.fee ? 'Sponsor a showing · '+a.fee+' silver' : name(a.key)+' · free')+'</option>').join('')+
    '</select></label><div id="audienceNote" aria-live="polite"></div></div>'
}

export function previewAudience(state:Career, buyer:Buyer, choice?:Audience) {
  const name = names(state)
  const promise = pledged(state)
  const atRisk = promise && rival(promise.id)===buyer.id && !grievance(state,promise.id)
  if (!choice) return atRisk ? 'No guest will tell '+name(promise.id)+' about this sale.' :
    'Invite a guest to put your work before a patron.'
  const guests = choice.witnesses.map(name).join(', ')
  const news = choice.routes.map(({to,via})=>via===to ? name(to)+' will see it' : name(via)+' will tell '+name(to))
  const warning = atRisk && choice.routes.some(r=>r.to===promise.id) ?
    ' This breaks your promise to '+name(promise.id)+'. Her price stands, but you’ll have to earn back her trust.' : ''
  return (choice.fee ? 'Spend '+choice.fee+' silver to host '+guests+'. ' : '')+
    (news.length ? news.join('. ')+'.' : 'Neither patron will hear from this guest.')+warning
}

function reportLine(state:Career, event:Showing) {
  const name = names(state)
  return dated(event.minute)+' · #'+event.itemId+' · '+event.dealId+' · '+name(event.buyer)+
    '<br>Seen by '+event.witnesses.map(name).join(', ')+(event.fee?' · '+event.fee+' silver spent':'')+
    '<br>'+event.reports.map(r=>route(state,r)+(r.offer==='declined'?' · Service declined':'')+
      (r.repairedBy?' · Trust restored on '+r.repairedBy:'')).join('. ')
}

export function showingNote(state:Career) {
  if (!state.customers?.showings?.length) return ''
  const name = names(state)
  const promise = pledged(state)
  const notes = patrons.flatMap(id=>{
    const hurt = grievance(state,id)
    const lead = approach(state,id)
    return hurt ? [name(id)+' learned of #'+hurt.event.itemId+'. See Customers to mend trust.'] :
      promise?.id===id ? ['Serve '+name(id)+' before '+name(rival(id))+' in Customers.'] :
      !promise && lead ? [route(state,lead.report)+' · #'+lead.event.itemId+'. See Customers.'] : []
  })
  if (!notes.length) return ''
  return '<div class="by">'+notes.join(' ')+'</div>'
}

export function promiseText(state:Career, buyer:Buyer) {
  return 'Deliver here before you sell to '+names(state)(rival(buyer.id))+' in Customers. Only a witness can report a sale.'
}

export function servicePanel(state:Career, buyer:Buyer, service?:CustomerRequest, sourceDeal?:string) {
  const name = names(state)
  const id = buyer.id
  const lead = approach(state,id)
  const hurt = grievance(state,id)
  const promise = pledged(state)
  const terms = buyer.accepted?.terms
  const events = state.customers!.showings
  const own = events?.findLast(e=>e.buyer===id && (!sourceDeal || sourceDeal===e.dealId))
  const source = (deal:string) => {
    const e = events?.find(e=>e.dealId===deal)
    return e ? '<button class="showingSource" data-person="'+e.buyer+'" data-showing="'+deal+'">'+
      name(e.buyer)+' · #'+e.itemId+'</button>' : ''
  }
  const history = own ? '<div class="showingRecord">'+reportLine(state,own)+'</div>' : ''
  let content = ''
  if (hurt) {
    const {event,report} = hurt
    content = '<b>'+buyer.faction+' · Trust broken</b><br>'+route(state,report)+' about #'+event.itemId+
      ' for '+name(event.buyer)+' on '+dated(event.minute)+' ('+event.dealId+'). Your promise after '+source(report.broken!)+
      ' was to serve '+name(id)+' first. Agreed prices stand.'+
      '<br>To restore trust, deliver a regular request to '+name(id)+' by hand with '+buyer.stage+
      ' ≥ 90. Service and matching swords don’t count.'
  } else if (terms?.service) {
    content = '<b>'+buyer.faction+' · First call</b> · '+source(terms.service)+'<br>'+promiseText(state,buyer)
  } else if (lead) {
    const {event,report} = lead
    content = '<b>'+buyer.faction+' · Service</b><br>'+route(state,report)+' · '+source(event.dealId)+
      ' · '+buyer.stage+' '+report.score+' · '+event.dealId
    if (service) {
      content += '<div class="pledgeLine">'+(id==='mara' ?
        '“My house will pay the full purse. Let my brother see your work before Wren does.”' :
        '“I want the edge you put on your own knife. Let the lady wait.”')+'</div>'+
        '<b>'+service.price+' silver on delivery</b> · '+requirements(service)+'<br>'+promiseText(state,buyer)+
        '<div class="orderActions"><button class="orderPrimary" id="takeService">Pledge one job</button>'+
        '<button id="passService">Decline service</button></div>'
    } else content += '<br>'+(buyer.accepted ? 'Your existing request keeps its terms.' : promise ? 'First call belongs to '+name(promise.id)+'.' :
      id==='wren' && !state.demonstration ? 'Show Wren a dagger in the journal first.' :
      'Service needs an open request and room in the buyer’s budget.')
  }
  return (content ? '<div class="serviceOffer">'+content+'</div>' : '')+history
}
