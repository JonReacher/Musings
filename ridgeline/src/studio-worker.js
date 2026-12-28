import {render} from './studio-raster.js'

self.onmessage=({data})=>{
  const pixels=render(data)
  self.postMessage(pixels,[pixels.buffer])
}
