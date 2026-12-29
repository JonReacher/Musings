import {$,btn,head,ico,esc,toast,download,read,write} from './ui.js'
import {DiagnosticRun,reportVersion,recoveryReasons} from './diagnostic-run.js'
import {sampleTime,stages} from './diagnostic-plan.js'
import {graphicsRecovery} from './recovery.js'
import {ASSET_QUALITY} from './asset-quality.js'

const key='gpu-report',pendingKey='ridgeline.gpu-pending'
const fmt=n=>Number.isFinite(n)?n.toFixed(1):'—'
const dimensions=s=>s.width+' × '+s.height
const label=s=>s.label+' · '+s.height+'p'

const notices={
  limited:['Test complete','Heavier 1080p stages were skipped because the preceding pass fell below 24 FPS or had long frame times.'],
  unavailable:['WebGL 2 unavailable','The browser declined a WebGL 2 context with its performance check enabled. Check the browser’s graphics status. Software play is available.'],
  emulated:['Software graphics detected','The browser offered an emulated WebGL driver. The test stopped before the scene passes. Use Software in the game.'],
  stall:['WebGL stalled','The test stopped before adding more work. The last stage had severe frame delays.'],
  loss:['Graphics connection lost','The browser lost the WebGL context. Completed stages are available below.'],
  shader:['Shader failed','The driver could not compile or link a shader. The report includes the affected stage.'],
  gpuError:['Rendering error','WebGL returned an error while drawing this stage. Keep the report for troubleshooting.'],
  hidden:['Test interrupted','The tab left the foreground. Run again with this tab visible for accurate timings.'],
  interrupted:['Test interrupted','The previous session ended during a graphics test. This report contains the last saved checkpoint.'],
  checkpoint:['Last checkpoint','This partial report shows the last saved stage. If another tab is still testing, wait for its final results there.'],
  cancelled:['Test stopped','The partial report includes only frames measured before you stopped.'],
  size:['Resolution unavailable','The browser could not create a drawing buffer at the requested resolution.'],
  timeout:['No frame received','The browser stopped delivering frames. The test ended to avoid a longer stall.'],
  error:['Test incomplete','The graphics test could not finish loading or drawing the scene.']
}

function instructions(report){
  if(report.status==='unavailable'&&report.initialAttempt)
    return ['WebGL 2 unavailable','The browser declined both the standard and fixed WebGL 2 requests. Use Software for missions.']
  if(report.status!=='complete')return notices[report.status]||notices.error
  const high=report.stages.find(s=>s.id==='high'),enhanced=report.stages.find(s=>s.id==='enhanced')
  if(high?.status==='complete'&&enhanced?.status==='complete'){
    const gpu=[high,enhanced].every(s=>s.gpu?.samples>=3&&Number.isFinite(s.gpu.medianMs))
    const time=s=>fmt(s.fps)+' FPS'+(gpu?' ('+fmt(s.gpu.medianMs)+' ms GPU)':'')
    return ['Test complete','At 1080p, High averaged '+time(high)+' and Enhanced averaged '+time(enhanced)+'.']
  }
  const change=report.biggestChange
  if(!change)return ['Test complete','No single layer added a clear delay in the 720p sweep. Compare the full scene at both resolutions below.']
  const unit=change.metric==='gpu'?'GPU time':'frame interval'
  return ['Test complete',change.label+' added the most time at 720p. Median '+unit+' increased by '+fmt(change.increaseMs)+' ms.']
}

function allowDirectTest(report){
  return report?.status==='unavailable'&&report.contextOptions?.failIfMajorPerformanceCaveat===true&&
    report.contextError!=='blocked or disabled'
}

function valid(r){
  return r?.version===reportVersion&&Array.isArray(r.stages)&&r.stages.length<=stages.length&&
    r.stages.every((row,i)=>row?.id===stages[i].id)&&
    (r.status==='running'||r.status==='complete'||Object.hasOwn(notices,r.status))
}

// Write only at stage boundaries. A process crash can prevent any final
// JavaScript from running. Session storage identifies this tab on reload.
function checkpoint(report){
  // Preserve a copy if a failed process also takes the original tab with
  // it. Another tab can read the copy without activating its recovery guard.
  write(key,report)
  try{sessionStorage.setItem(pendingKey,JSON.stringify(report))}catch{}
}
function finish(report){
  if(Object.hasOwn(recoveryReasons,report.status))graphicsRecovery.fail(recoveryReasons[report.status])
  write(key,report)
  try{sessionStorage.removeItem(pendingKey)}catch{}
}

export function recoveryPanel(app){
  const reason=graphicsRecovery.reason
  if(!reason)return ''
  return `<div class="gpu-recovery" role="status">
    <strong>Software protection active</strong>
    <p>${esc(reason)}. Missions will use Software. Saved settings are unchanged.</p>
    ${!app.sim?btn('Allow WebGL again','gpu-retry','rotate','slim'):''}</div>`
}

export class Diagnostics {
  constructor(app){
    this.app=app
    if(__QA__)this.stages=stages // Exercise the full sequence with small test buffers.
    this.last=read(key,null)
    if(!valid(this.last))this.last=null
    else if(this.last.status==='running')this.last.status='checkpoint'
    try{
      const pending=JSON.parse(sessionStorage.getItem(pendingKey))
      if(valid(pending)&&pending.status==='running'){
        pending.status='interrupted'
        this.last=pending
        finish(pending)
      }
    }catch{}
  }
  open(){
    const app=this.app
    if(app.sim||app.net||app.playtest||app.bench.active||this.active)return
    app.visit('diagnostics')
  }
  show(){
    const last=this.last
    if(last?.status==='interrupted'||last?.status==='checkpoint')return this.results(last)
    $('#screen').innerHTML=`${head('Ghost Commander','Graphics test')}
      <section class="gpu-intro enters">
        <div class="gpu-callout">
          <div class="eyebrow gpu-kicker">${ico('gpu')} WebGL 2 &nbsp; / &nbsp; About 35 seconds</div>
          <h2 class="hero">GPU <span>diagnostics</span></h2>
          <p>Find out how your graphics card handles the valley, from a single cube to the full scene at 1080p.</p>
          <div class="row wrap">
            ${btn('Run GPU diagnostics','gpu-run','play','primary big')}
            ${last?btn('Last report','gpu-last','history','big'):''}
          </div>
          <p class="gpu-caption">Keep this tab visible. Results stay in this browser until you share them.</p>
          ${recoveryPanel(this.app)}
        </div>
        <div class="gpu-plan">
          <div class="eyebrow">Test sequence</div>
          <div>${ico('cube')}<span><b>Resolution</b>360p, 720p and 1080p</span></div>
          <div>${ico('layers')}<span><b>Scene layers</b>Terrain, village, trees, lighting and edges</span></div>
          <div>${ico('cross')}<span><b>Full scene</b>High · Fast, High and Enhanced</span></div>
          <p>Testing ${ASSET_QUALITY[this.app.settings.assetQuality]} assets. Heavy stages are skipped if WebGL struggles. Your game settings stay unchanged.</p>
        </div>
      </section>`
  }
  action(id){
    if(id==='gpu-open')return this.open()
    if(id==='gpu-retry'&&!this.app.sim&&!this.active){
      graphicsRecovery.retry()
      if(!graphicsRecovery.reason){
        if(this.app.view?.renderer?.fallbackReason)this.app.disposeView()
        toast('WebGL allowed. Your renderer selection applies on deployment.')
      }
      if(this.app.screen==='diagnostics'&&this.last&&$('.gpu-results'))this.results(this.last)
      else this.app.show(this.app.screen)
      return
    }
    if(this.app.screen!=='diagnostics')return
    if(this.active){
      if(id==='gpu-stop')this.active.stop()
      return
    }
    if(id==='gpu-run')return this.run()
    if(id==='gpu-direct'&&allowDirectTest(this.last))return this.run(this.last)
    if(id==='gpu-last'&&this.last)return this.results(this.last)
    if(id==='gpu-save'&&this.last)return download('ghost-commander-gpu.json',JSON.stringify(this.last,null,2))
    if(id==='gpu-copy'&&this.last)return this.copy()
  }
  async copy(){
    const text=JSON.stringify(this.last,null,2)
    try{
      await navigator.clipboard.writeText(text)
      toast('GPU report copied.')
    }catch{
      const box=$('#gpu-copy-text')
      if(!box)return
      box.hidden=false;box.value=text;box.focus();box.select()
      toast('Use your browser’s Copy command or Save JSON.')
    }
  }
  async run(declined=null){
    const app=this.app
    if(this.active||app.sim||app.net||app.playtest||app.bench.active)return
    // Free any idle gameplay context before allocating the independent probe.
    app.disposeView()
    const root=$('#screen')
    root.scrollTop=0
    root.innerHTML=`${head('GPU diagnostics','WebGL 2')}
      <section class="gpu-run">
        <div class="gpu-live">
          <div class="row between"><h2 id="gpu-now" aria-live="polite">Checking WebGL 2</h2><span class="mono orange" id="gpu-size"></span></div>
          <canvas id="gpu-test" width="640" height="360" aria-label="Graphics test scene"></canvas>
          <div class="gpu-track"><div id="gpu-progress"></div></div>
          <div class="row between wrap">
            <div class="mono" id="gpu-reading">Preparing graphics</div>
            ${btn('Stop test','gpu-stop','stop','slim danger')}
          </div>
        </div>
        <div class="gpu-steps">
          <div class="mono row between"><span>Test sequence</span><span>FPS</span></div>
          <ol>${stages.map((s,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span> ${esc(s.label)} <small>${s.height}p</small><strong>—</strong></li>`).join('')}</ol>
          <p class="gpu-caption" id="gpu-adapter">Keep this tab visible during the test.</p>
        </div>
      </section>`
    const rows=Array.from(root.querySelectorAll('.gpu-steps li'))
    let at=-1
    const update=(stage,sample)=>{
      const i=stages.indexOf(stage)
      if(i!==at){
        at=i
        $('#gpu-adapter').textContent=this.active.report.adapter?.renderer||'WebGL 2'
        $('#gpu-now').textContent=stage.label
        $('#gpu-size').textContent=dimensions(stage)
        rows.forEach((row,j)=>{
          row.classList.toggle('current',i===j)
          if(j<i){
            const result=this.active.report.stages[j]
            row.classList.add('done')
            row.querySelector('strong').textContent=result.status==='skipped'?'Skip':fmt(result.fps)
          }
        })
      }
      const reading=sample.fps==null?'Warming up':fmt(sample.fps)+' FPS'
      $('#gpu-reading').textContent='Stage '+(i+1)+' / '+stages.length+'  ·  '+reading
      $('#gpu-progress').style.transform='scaleX('+((i+Math.min(sample.ms/sampleTime,1))/stages.length)+')'
    }
    this.active=new DiagnosticRun($('#gpu-test'),app.original,update,checkpoint,declined,app.settings.assetQuality)
    const report=await this.active.run()
    this.active=null
    this.last=report
    finish(report)
    if(app.screen==='diagnostics')this.results(report)
  }
  results(report){
    const [title,summary]=instructions(report)
    const current=stages.find(s=>s.id===report.stage)
    const phase=current?label(current):report.stage==='context'?'WebGL setup':''
    const rows=report.stages
    const completed=rows.filter(row=>row.status==='complete')
    const root=$('#screen')
    root.scrollTop=0
    const gpu=rows.some(row=>row.gpu?.samples>0)
    const driver=report.adapter?.renderer
    const stopped=rows.find(row=>row.status==='stopped')
    const gap=stopped?.longestGapIncludingWarmupMs
    const detail=report.status==='stall'&&gap>0?
      ' Longest delay'+(report.stopPhase==='warmup'?' during warm-up':' including warm-up')+' was '+fmt(gap)+' ms.':''
    root.innerHTML=`${head('GPU diagnostics','Results')}
      <section class="gpu-results enters">
        <div class="row between wrap gpu-report-head">
          <h2>${esc(title)}</h2>
          <div class="row wrap gpu-actions">
            ${btn('Save JSON','gpu-save','download','primary')}
            ${btn('Copy results','gpu-copy','copy')}
            ${btn('Run again','gpu-run','rotate')}
          </div>
        </div>
        <div class="gpu-summary">
          <div class="eyebrow">${phase?'Stopped at '+esc(phase):completed.length+' / '+stages.length+' stages completed'}</div>
          <p>${esc(summary+detail)}</p>
          <div class="gpu-caption">${report.assetQuality==='high'?'High':'Basic'} assets${driver?' · '+esc(driver):''}</div>
        </div>
        ${allowDirectTest(report)?`<div class="gpu-recovery">
          <strong>Optional fixed WebGL test</strong>
          <p>This requests the same context as WebGL 2 with adaptation off. An unstable driver could freeze the tab. The test still starts with a small cube.</p>
          ${btn('Test fixed WebGL','gpu-direct','gpu','slim')}
        </div>`:''}
        <textarea id="gpu-copy-text" hidden readonly aria-label="GPU report JSON"></textarea>
        ${rows.length?`<div class="gpu-table-wrap">
          <table class="gpu-table">
          <thead><tr><th>Test</th><th>Size</th><th>FPS</th><th title="95th percentile frame interval">P95 ms</th><th title="Median CPU draw submission time">CPU ms</th><th title="Median measured GPU time">GPU ms</th></tr></thead>
          <tbody>${rows.map((row,i)=>{
            const s=stages[i],done=row.status==='complete'
            const score=done?fmt(row.fps):row.status==='skipped'?'Skipped':'Stopped'
            return `<tr class="${done?'':'incomplete'}">
              <th scope="row">${esc(s.label)}</th><td>${s.height}p</td>
              <td>${score}</td><td>${fmt(row.frame?.p95Ms)}</td><td>${fmt(row.submit?.medianMs)}</td><td>${fmt(row.gpu?.medianMs)}</td></tr>`
          }).join('')}</tbody>
          </table></div>`:''}
        ${completed.length?`<p class="gpu-caption">P95 shows the frame time that 95% of frames met. CPU and GPU times are medians. ${gpu?'A dash means no valid measurement.':'No GPU timer samples were available in this browser.'}</p>`:''}
        ${recoveryPanel(this.app)}
      </section>`
  }
}
