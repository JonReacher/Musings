import test from 'node:test'
import assert from 'node:assert/strict'
import {readPad} from '../src/gamepad.js'

function xbox(axes=[0,0,0,0],down=[]){
  const buttons=Array.from({length:17},(_,i)=>({pressed:down.includes(i),value:0}))
  return {id:'Xbox Wireless Controller',mapping:'standard',axes,buttons}
}

test('use the active Xbox pad across gaps, idle devices and disconnected slots',()=>{
  const idle=xbox(),active=xbox(undefined,[0])
  const pads=[null,idle,{...active,connected:false},active]
  assert.equal(readPad(pads,1).index,3)
  idle.buttons[1].pressed=true
  assert.equal(readPad(pads,3).index,3)
  assert.equal(readPad([null,{...active,connected:false}]),undefined)
})

test('radial dead zone suppresses drift and preserves direction and full travel',()=>{
  const p=xbox([.12,.12,1,-1])
  const {axes}=readPad([p])
  assert.deepEqual(axes.slice(0,2),[0,0])
  assert.ok(Math.abs(Math.hypot(...axes.slice(2))-1)<1e-8)
  assert.equal(axes[2],-axes[3])
  p.axes=[.3,-.4,0,.25]
  const [x,y,h,v]=readPad([p],0,25).axes
  assert.ok(Math.abs(x-.2)<1e-8&&Math.abs(y+4/15)<1e-8)
  assert.deepEqual([h,v],[0,0])
})

test('standard analog triggers and Linux xpad map to the same Xbox buttons',()=>{
  const standard=xbox([0,0,.6,-.8],[8,9,10,12,15])
  standard.buttons[6].value=.9
  standard.buttons[7].value=.1
  const raw=xbox([0,0,.8,.6,-.8,-.8,1,-1],[6,7,9])
  raw.mapping=''
  raw.buttons.length=11
  assert.deepEqual(readPad([raw]),readPad([standard]))
  raw.axes[2]=-1
  raw.axes[5]=1
  assert.deepEqual(readPad([raw]).buttons.slice(6,8),[false,true])
  assert.equal(readPad([{...raw,id:'Flight stick'}]),undefined)
})
