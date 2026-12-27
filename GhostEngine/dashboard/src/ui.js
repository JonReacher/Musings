import {LayoutDashboard, ChartColumn, Cpu, CircleHelp, Play, Mountain, ChevronDown,
  Pause, Focus, Camera, Maximize, Minimize, Move, Mouse, Hand, SlidersHorizontal,
  RotateCcw, Sunrise, Sun, Sunset, Moon, Activity, Trash2, ChartSpline, Gauge,
  Download, History, Monitor, Layers, RefreshCw, Keyboard, X, ChevronRight} from 'lucide'

const icons={LayoutDashboard, ChartColumn, Cpu, CircleHelp, Play, Mountain, ChevronDown,
  Pause, Focus, Camera, Maximize, Minimize, Move, Mouse, Hand, SlidersHorizontal,
  RotateCcw, Sunrise, Sun, Sunset, Moon, Activity, Trash2, ChartSpline, Gauge,
  Download, History, Monitor, Layers, RefreshCw, Keyboard, X, ChevronRight}
export const $=id=>document.getElementById(id)
export const all=selector=>Array.from(document.querySelectorAll(selector))
export const text=(id,value)=>$(id).textContent=value
export const bind=(id,event,fn)=>$(id).addEventListener(event,fn)
export const click=(id,fn)=>bind(id,'click',fn)
export const selected=name=>document.querySelector('input[name='+name+']:checked').value
export const size=([w,h])=>w+' × '+h
export const integer=value=>value.toLocaleString('en-US')
export const decimal=value=>value==null?'—':value.toFixed(1)
export const currentViewport=()=>[$('scene').clientWidth,$('scene').clientHeight,devicePixelRatio]
export function element(tag,content){
  const el=document.createElement(tag)
  if(content!=null)el.textContent=content
  return el
}
export function icon(name){
  const svg=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag)
  const image=svg('svg')
  image.setAttribute('class','icon')
  image.setAttribute('viewBox','0 0 24 24')
  image.setAttribute('aria-hidden','true')
  for(const [tag,attrs] of icons[name]){
    const part=svg(tag)
    for(const [k,v] of Object.entries(attrs))part.setAttribute(k,v)
    image.append(part)
  }
  return image
}
export function button(id,symbol,label,key){
  const el=$(id)
  el.replaceChildren(icon(symbol))
  el.title=label+' ('+key+')'
  el.setAttribute('aria-label',label)
}
export function list(id,pairs){
  $(id).replaceChildren(...pairs.flatMap(([k,v])=>[element('dt',k),element('dd',v)]))
}
export function value(where,n,unit){
  const el=typeof where==='string'?$(where):where
  el.replaceChildren(document.createTextNode(n))
  if(unit)el.append(element('small',unit))
}
let timer
export function toast(message){
  text('toast',message)
  $('toast').hidden=false
  clearTimeout(timer)
  timer=setTimeout(()=>$('toast').hidden=true,4100)
}
export function download(blob,name){
  if(!blob){toast('The browser could not save this image.');return}
  const url=URL.createObjectURL(blob),link=element('a')
  link.href=url
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),10000)
}
