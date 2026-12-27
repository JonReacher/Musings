import {PRESETS,emulated,pixels,webglOptions} from '../../src/index.js'
import {list,text,integer,size,decimal,$} from './ui.js'

export function describe(view){
  const {renderer:r,settings:s,budget,canvas,recovery,gpu,quality}=view
  const cap=pixels[r.software?'software':'webgl'][quality]
  const browser=navigator.userAgentData?.brands?.filter(b=>!/not/i.test(b.brand)).map(b=>b.brand+' '+b.version).join(' · ')
  list('device',[
    ['Browser',browser||navigator.userAgent],
    ['Platform',navigator.userAgentData?.platform||navigator.platform||'Unavailable'],
    ['Logical processors',navigator.hardwareConcurrency||'Unavailable'],
    ['Approx. device memory',navigator.deviceMemory?'≈ '+navigator.deviceMemory+' GB':'Unavailable'],
    ['Screen',size([screen.width,screen.height])+' CSS px'],
    ['Device pixel ratio',devicePixelRatio]
  ])
  list('engine',[
    ['GhostEngine','v'+__GHOSTENGINE_VERSION__],
    ['Active renderer',r.name],
    ['Requested renderer',$('backend').selectedOptions[0].text],
    ['Effective quality',PRESETS[quality]],
    ['Render resolution',view.scene?size([canvas.width,canvas.height]):'Waiting for scene'],
    ['Scene triangles',view.scene?integer(view.triangles):'—']
  ])
  list('budget',[
    ['Adaptive resolution',s.adaptive?'On':'Off'],
    ['Base pixel limit',integer(cap)],
    ['Budget scale',Math.round(budget.factor*100)+'%'],
    ['Frame policy',budget.detail?'30 FPS software target':s.adaptive?'Adaptive':'Fixed budget'],
    ['Still view cache',r.software?'Software landscape':'Off'],
    ['Rendering mode',s.wire?'Wireframe':'Solid']
  ])
  list('diagnostic',[
    ['Driver',r.software?'WebGL inactive':r.driver||'Name hidden by browser'],
    ['Antialiasing',r.software?'—':r.msaa?'MSAA':'Off'],
    ['Timer queries',gpu?.status||'Inactive'],
    ['GPU time (median)',gpu?.samples?decimal(gpu.medianMs)+' ms · '+gpu.samples+' samples':'Unavailable'],
    ['Recovery state',recovery.reason||'Ready']
  ])
  text('probeResult','Checks a temporary context without changing your renderer.')
}

export function probe(view){
  if(!view.renderer.software){
    text('probeResult','WebGL 2 is already active. '+(view.renderer.driver||'Driver name hidden.'))
    return
  }
  let gl
  try{
    gl=document.createElement('canvas').getContext('webgl2',{...webglOptions(true),alpha:true})
    if(!gl)throw Error()
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    const name=ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
    text('probeResult','WebGL 2 is available'+(emulated(name)?' with emulation. ':'. ')+(name||'Driver name hidden.'))
  }catch{text('probeResult','This browser could not create a WebGL 2 context.')}
  finally{gl?.getExtension('WEBGL_lose_context')?.loseContext()}
}
