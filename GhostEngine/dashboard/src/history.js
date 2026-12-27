import {PRESETS} from '../../src/index.js'
import {chart} from './charts.js'
import {limit,readRuns,saveRuns,sceneName,comparable} from './metrics.js'
import {$,click,text,element,icon,decimal,integer,size,value,download,toast} from './ui.js'

const displayDate=run=>new Date(run.date).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'medium'})
export class History {
  constructor(loadSettings){
    this.runs=readRuns()
    this.selected=0
    this.saved=true
    click('load',()=>{
      $('target').value=this.current.target
      loadSettings(this.current.settings)
    })
    click('export',()=>{
      const report=JSON.stringify(this.current,null,2)+'\n'
      download(new Blob([report],{type:'application/json'}),'GhostEngine-'+this.current.settings.scene+'-'+this.current.date.replaceAll(':','-')+'.json')
    })
    click('clear',()=>$('confirm').showModal())
    click('erase',()=>{
      $('confirm').close()
      this.runs=[]
      this.saved=saveRuns([])
      this.selected=0
      this.display()
      if(!this.saved)toast('The browser blocked access to stored history.')
    })
  }
  get current(){return this.runs[this.selected]}
  add(row){
    this.runs.unshift(row)
    this.runs.length=Math.min(this.runs.length,limit)
    this.selected=0
    this.saved=saveRuns(this.runs)
  }
  draw(){
    if(this.current)chart($('runChart'),this.current.points,'fps',this.current.elapsedMs,false)
  }
  display(){
    const row=this.current
    $('results').hidden=$('clear').hidden=!row
    $('empty').hidden=!!row
    text('storageNote',this.saved?
      'The last '+limit+' completed runs are stored in this browser when local storage is available. Export a run to keep a copy.':
      'Storage unavailable. Runs are in memory only. Export a run before closing this tab.')
    if(!row)return
    const s=row.settings
    text('runTitle',sceneName(s.scene))
    const range=size(row.minSize)+(size(row.minSize)===size(row.maxSize)?'':' – '+size(row.maxSize))
    text('runSummary',[displayDate(row),row.renderer,PRESETS[row.quality],
      s.adaptive?'Adaptive':'Fixed',row.target==='viewport'?'Viewport':row.target+' target','Rendered '+range,row.duration+' s',integer(row.frames)+' frames',
      s.time[0].toUpperCase()+s.time.slice(1),'Fog '+s.fog+'%','Trees '+s.trees+'%',s.wire?'Wireframe':'Solid'].join('  ·  '))
    const items=[
      ['Average FPS',row.fps],['Median frame',row.frame.medianMs,'ms'],
      ['P95 frame',row.frame.p95Ms,'ms'],['Median CPU',row.cpu.medianMs,'ms'],
      ['Median GPU',row.gpu?.medianMs,'ms']
    ]
    $('resultMetrics').replaceChildren(...items.map(([label,n,unit])=>{
      const container=element('div',label),strong=element('strong')
      value(strong,decimal(n),n==null?'':unit)
      container.append(strong)
      return container
    }))
    const other=this.runs.slice(this.selected+1).find(a=>comparable(a,row))
    const delta=other?(row.fps/other.fps-1)*100:0
    const shift=other?row.frame.p95Ms-other.frame.p95Ms:0
    text('compare',other?
      (delta>0?'+':'')+delta.toFixed(1)+'% average FPS and '+(shift>0?'+':'')+decimal(shift)+' ms P95 versus '+
      displayDate(other)+' ('+other.renderer+', '+PRESETS[other.quality]+', '+decimal(other.fps)+' FPS, up to '+size(other.maxSize)+').':
       'Repeat this scene, duration and render target with another graphics profile for a comparison.')
    text('historyCount',this.runs.length+' / '+limit+' runs')
    $('records').replaceChildren(...this.runs.map((run,i)=>{
      const tr=element('tr')
      tr.setAttribute('aria-selected',i===this.selected)
      for(const item of [displayDate(run),sceneName(run.settings.scene),run.renderer,PRESETS[run.quality],
        run.duration+' s',decimal(run.fps),decimal(run.frame.p95Ms)+' ms'])tr.append(element('td',item))
      const cell=element('td'),view=element('button')
      view.setAttribute('aria-label','View run '+(i+1))
      view.append(icon('ChevronRight'))
      cell.append(view)
      tr.append(cell)
      tr.addEventListener('click',()=>{
        this.selected=i
        this.display()
        $('runTitle').scrollIntoView({block:'nearest'})
        $('records').rows[i].querySelector('button').focus({preventScroll:true})
      })
      return tr
    }))
    this.draw()
  }
}
