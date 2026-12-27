import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
import {chromium} from 'playwright'

const resolveDir=fileURLToPath(new URL('..',import.meta.url))
const bundle=await build({bundle:true,write:false,stdin:{resolveDir,contents:`
  import * as THREE from 'three'
  import {createResolve} from './src/resolve.js'
  Object.assign(window,{THREE,createResolve})`}})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.addScriptTag({content:bundle.outputFiles[0].text})
  const [high,enhanced]=await page.evaluate(()=>{
    // Each row is a wire or silhouette at 16 subpixel offsets. Compare
    // pixel centres to the exact area between the two sloping boundaries.
    const rows=[]
    for(const width of [1,3])for(const vertical of [false,true])
      for(const slope of [-1/16,1/8,-.2,.275,-1/3,.42,-.61,1])rows.push({width,vertical,slope})
    const size=32,w=16*size,h=rows.length*size,atlas=new Uint8Array(w*h*4),checks=[]
    rows.forEach(({width,vertical,slope},row)=>{
      const s=Math.abs(slope),r=.5*width*Math.hypot(1,s)
      // Integral of a unit square cut by a line, as a function of its intercept.
      const area=d=>{
        const t=d+.5*(1+s)
        if(t<=0||t>=1+s)return +(t>0)
        return t<s?t*t/(2*s):t<=1?t-.5*s:1-(1+s-t)**2/(2*s)
      }
      for(let phase=0;phase<16;phase++)for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const u=x-15.5,v=y-15.5
        const d=(vertical?u-slope*v:v-slope*u)-(phase-7.5)/16
        const col=phase*size+x+row*size*w,i=col+y*w
        // Two flat swatches calibrate for each shader's grade and vignette.
        atlas.fill(y>=27||y>=5&&Math.abs(d)<r?210:36,4*i,4*i+3)
        atlas[4*i+3]=255
        if(Math.abs(u)<7&&Math.abs(v)<7)checks.push({i,col,phase,truth:area(d+r)-area(d-r)})
      }
    })
    const renderer=new THREE.WebGLRenderer(),gl=renderer.getContext()
    renderer.setSize(w,h)
    // A clear depth buffer against the unlit side of the sky isolates AA
    // while exercising all of the same samplers as an in-game frame.
    const camera=new THREE.PerspectiveCamera(67,w/h,.055,420)
    const shadow=new THREE.DepthTexture(1,1)
    shadow.compareFunction=THREE.LessEqualCompare
    const atlasRT=new THREE.WebGLRenderTarget(1,1,{depthTexture:shadow})
    renderer.setRenderTarget(atlasRT)
    renderer.clear()
    const env={uniforms:{sunMatrix:{value:new THREE.Matrix4()},sunDepth:{value:shadow},
      lightDir:{value:new THREE.Vector3(0,0,1)}}}
    const results=[false,true].map(mode=>{
      const pass=createResolve(mode),data=new Uint8Array(atlas.length)
      pass.start(renderer,w,h,camera,null,env)
      renderer.clear()
      const src=new THREE.DataTexture(atlas,w,h)
      renderer.copyTextureToTexture(src,pass.target.texture)
      pass.draw(renderer)
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,data)
      src.dispose()
      pass.dispose()
      if(gl.getError())throw Error('WebGL resolve failed')
      let spatial=0,motion=0
      const error=new Float32Array(w*h)
      for(const {i,col,phase,truth} of checks){
        const dark=data[4*(col+2*w)],light=data[4*(col+29*w)]
        if(light<=dark)throw Error('Invalid calibration swatches')
        error[i]=(data[4*i]-dark)/(light-dark)-truth
        spatial+=error[i]**2
        // Compare the error with the previous phase, excluding intended motion.
        if(phase)motion+=(error[i]-error[i-size])**2
      }
      return {coverage:Math.sqrt(spatial/checks.length),motion:Math.sqrt(motion/checks.length*16/15)}
    })
    atlasRT.dispose()
    renderer.dispose()
    return results
  })
  console.log('Resolve RMS errors',{high,enhanced})
  // Leave room for small differences in bilinear filtering across drivers.
  assert(enhanced.coverage<high.coverage*.95,'Enhanced should better follow actual line coverage')
  assert(enhanced.motion<high.motion*.98,'Enhanced should reduce changes in coverage error during movement')
}finally{await browser.close()}
