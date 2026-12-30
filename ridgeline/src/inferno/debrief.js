import {esc,ico} from '../ui.js'

const verdict={won:'City secured',lost:'City lost',draw:'Draw'}
function result(s,clock){
  const t=s.territory,zone=s.map.battlefield.territory
  const winner=s.status==='won'?'Friendly':'Enemy'
  if(t.reason==='hold')
    return winner+' infantry held at least a '+zone.ratio+':1 advantage for '+clock(zone.hold)+' without interruption.'
  if(t.reason==='elimination')return 'Both sides ran out of active infantry and reserves.'
  if(zone.resolution==='draw')return 'Time expired before either side completed the hold.'
  return s.status==='draw'?'The zone was tied when time expired.':winner+' infantry outnumbered the opposition in the zone at the time limit.'
}

// Stair steps show actual samples. Do not interpolate fractional soldiers.
function history(t,clock){
  const {samples,contested,empty,below}=t.report
  const end=samples.at(-1)[0],peak=f=>Math.max(...samples.map(row=>row[f+1]))
  const top=Math.max(5,Math.ceil(Math.max(peak(0),peak(1))/5)*5)
  const x=n=>Math.round(n*600/end),y=n=>100-n*100/top
  const path=f=>samples.map(([time,a,b],i)=>(i?'H'+x(time)+'V':'M0 ')+y(f?b:a)).join('')
  const length=end/100
  const alt=['Friendly','Enemy'].map((label,i)=>label+' strength from '+samples[0][i+1]+' to '+t.counts[i]+', peak sample '+peak(i)).join('. ')
  return `<section class="zone-history">
    <div class="zone-heading"><h2>Infantry in the zone</h2>
      <div class="zone-score"><span class="sea">Friendly <b>${t.counts[0]}</b></span><span class="red">Enemy <b>${t.counts[1]}</b></span></div>
    </div>
    <div class="zone-chart">
      <span>${top}</span><span>0</span>
      <svg role="img" aria-label="${alt}" viewBox="0 0 600 100" preserveAspectRatio="none">
        <path class="zone-grid" d="M0 0H600M0 50H600M0 100H600M150 0V100M300 0V100M450 0V100"/>
        ${[0,1].map(f=>`<g class="${f?'red':'sea'}">
          <path fill="currentColor" opacity=".10" d="${path(f)}V100H0Z"/>
          <path fill="none" stroke="currentColor" stroke-width="2.5" ${f?'stroke-dasharray="6 4"':''} d="${path(f)}"/>
        </g>`).join('')}
      </svg>
      <div><span>00:00</span>${end>=200?'<span>'+clock(length/2)+'</span>':''}<span>${clock(length)}</span></div>
    </div>
    <div class="zone-time">Contested <b>${clock(contested)}</b> &nbsp; Empty <b>${clock(empty)}</b>
      ${below?' &nbsp; Below minimum <b>'+clock(below)+'</b>':''}</div>
  </section>`
}

function forces(s,clock){
  const t=s.territory,r=t.report,sides=s.map.battlefield.territory.sides
  const wounded=s.friendlies.filter(u=>!u.hp&&!u.dead).length
  const rows=[
    ['Starting infantry',t.starting],
    ['Reinforcements used',sides.map((v,f)=>v.reserve-t.reserves[f])],
    ['Total deployed',t.deployed],
    ['Infantry killed',[t.deployed[0]-t.active[0]-wounded,t.deployed[1]-t.active[1]]],
    ...(wounded?[['Wounded',[wounded,0]]]:[]),
    ['Active infantry',t.active],['Reserves left',t.reserves],['Vehicles lost',r.vehicles],
    ['Countdowns started',r.countdowns],['Time in superiority',r.control.map(clock)]
  ]
  return `<table class="zone-forces" aria-label="Faction totals">
    <thead><tr><th scope="col"><h2>Forces</h2></th><th scope="col" class="sea">Friendly</th><th scope="col" class="red">Enemy</th></tr></thead>
    <tbody>${rows.map(([label,pair])=>`<tr><th scope="row">${label}</th><td>${pair[0]}</td><td>${pair[1]}</td></tr>`).join('')}</tbody>
  </table>`
}
function squads(s,clock){
  const r=s.territory.report,stats=s.stats
  return `<section class="zone-squads"><table aria-label="Squad contributions">
    <thead><tr><th scope="col"><h2>Squad</h2></th><th scope="col">In zone</th><th scope="col">Kills</th><th scope="col">Dead</th><th scope="col">Wounded</th></tr></thead>
    <tbody>${s.rosters.map((roster,i)=>`<tr>
      <th scope="row">${i?'Bravo':'Alpha'}</th>
      <td>${clock(r.presence[i])}</td><td>${r.kills[i]}</td>
      <td>${roster.filter(u=>u.dead).length}</td><td>${roster.filter(u=>!u.hp&&!u.dead).length}</td>
    </tr>`).join('')}</tbody></table>
    <div class="zone-time">Orders <b>${stats.commands}</b> &nbsp; Revives <b>${stats.revives}</b>
      &nbsp; Leader hits / shots <b>${stats.hits} / ${stats.shots}</b></div>
  </section>`
}
export function territoryReport(s,format,equipment,actions){
  // Round at packet precision first so a half-second on the host and
  // its nearest-centisecond representation on Bravo display identically.
  const clock=n=>format(Math.round(Math.round(n*100)/100))
  return `<article class="battle-report enters">
    <header><div><div class="eyebrow">Battle report &nbsp; / &nbsp; ${esc(s.map.name)}</div>
      <h1 class="hero">${verdict[s.status]}</h1></div>
      <div class="zone-clock"><span class="mono">Duration</span><b>${ico('history',24)}${clock(s.time)}</b></div>
    </header>
    <p>${result(s,clock)}</p>
    <div class="zone-body"><div>${history(s.territory,clock)}${squads(s,clock)}</div>${forces(s,clock)}</div>
    ${equipment}
    <footer>${actions}</footer>
  </article>`
}
