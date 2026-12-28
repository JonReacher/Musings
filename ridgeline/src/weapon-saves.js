import {readBuild} from './arsenal.js'

// Personal preset lists live on the device. A co-op partner receives
// only the equipped build via the normal squad change, never this list.
export const saveLimit=6
const allowed=new Set(['rifleman','support','recon','engineer','sidearm'])
const address=role=>'ridgeline.armory.'+role+'.v1'
export class WeaponSaves{
  constructor(){
    this.fallback=new Map()
  }
  get(role){
    if(!allowed.has(role))return []
    if(this.fallback.has(role))return this.fallback.get(role)
    const guns=[]
    try{
      const text=localStorage.getItem(address(role))
      if(!text||text.length>2048)return guns
      const data=JSON.parse(text)
      if(!Array.isArray(data))return guns
      for(const key of data){
        const w=readBuild(key)
        if(!w||w.role!==role||guns.some(g=>g.key===key))continue
        guns.push(w)
        if(guns.length===saveLimit)break
      }
    }catch{/* Blocked storage or an invalid old list. */}
    return guns
  }
  save(w,remove=false){
    const gun=readBuild(w?.key)
    if(!gun||!allowed.has(gun.role))return false
    const {role,key}=gun
    const guns=this.get(role).slice()
    const index=guns.findIndex(g=>g.key===key)
    if(remove){
      if(index<0)return false
      guns.splice(index,1)
    }else{
      if(index>=0||guns.length===saveLimit)return false
      guns.unshift(gun)
    }
    try{
      localStorage.setItem(address(role),JSON.stringify(guns.map(g=>g.key)))
      this.fallback.delete(role)
    }catch{this.fallback.set(role,guns)}
    return true
  }
}
