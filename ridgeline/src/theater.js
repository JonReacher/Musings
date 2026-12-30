// Settings and catalog shared by both editors, gameplay and co-op. Older
// mission files can have unrelated metadata under this exact property name.
import {europeanTypes} from './europe-types.js'

export const streetTypes={
  sandbags:['Sandbag wall',4.2,.83,1.22],
  rubble:['Rubble pile',4.1,2.55,1.36],
  wreck:['Abandoned car',2.04,4.47,1.56],
  hedgehog:['Steel hedgehog',1.88,1.85,1.45],
  wire:['Broken utility pole',.47,.47,3.5],
  lampPost:['Streetlamp',.43,.43,4.82],
  crater:['Shell crater',9,9,.4],
  redoubt:['Raised firing step',12,12,2.2],
  casemate:['Bunker rooftop',20,20,5],
  blaze:['Fire site',1.8,1.4,.35]
}
export const regionalTypes={
  poplar:['Poplar',.64,.64,12],
  oak:['Oak',.96,.96,9.5],
  logPile:['Log stack',3.8,1.78,1.42],
  hay:['Hay bales',3.75,1.82,2.25],
  hedge:['Hedgerow',5.8,1.6,1.9],
  scree:['Stone outcrop',4.8,2.9,2.78],
  gabion:['Sand bastion',3.66,1.2,1.8],
  tank:['Fuel tank',4.6,4.6,5.46],
  cargo:['Freight container',2.44,6.07,2.63],
  banana:['Banana grove',3.32,3.32,4.55],
  reeds:['Reed bed',3.5,2.2,1.36],
  boat:['Fishing skiff',2.14,5.72,1.61],
  bollard:['Mooring post',.62,.62,.96]
}
export const theaterTypes={...europeanTypes,...streetTypes,...regionalTypes}
export const isTheaterProp=k=>Object.hasOwn(theaterTypes,k)
export const passable=k=>k==='blaze'||k==='crater'||k==='redoubt'||k==='casemate'||k==='reeds'||k==='banana'||k==='hedge'
export const coverPlant=k=>k==='bush'||k==='reeds'||k==='banana'||k==='hedge'
export const streetSurface=map=>map?.version>=4&&!!map.theater&&map.theater.roads!=='trail'
export const theaterDefaults=Object.freeze({
  region:'classic',detail:'high',roads:'trail',fire:'night',skyline:false,ambience:true
})
export const regionNames={
  classic:'Original valley',europe:'European town',country:'Countryside',forest:'Temperate forest',
  alpine:'Alpine pass',snow:'Winter village',desert:'Desert post',industry:'Industrial district',
  tropical:'Tropical settlement',coast:'Coastal harbor'
}
export const roadNames={trail:'Dirt trails',cobbles:'Cobbles & walks',broken:'Damaged streets',paved:'Paved roads'}
export const fireNames={off:'Extinguished',night:'At night',always:'Day and night'}

export function cleanTheater(value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Mission versions 4 and later need a theater object.')
  const {region,detail,roads,fire,skyline,ambience}=value
  if(typeof region!=='string'||!Object.hasOwn(regionNames,region))throw Error('Choose an environment pack.')
  if(detail!=='basic'&&detail!=='high')throw Error('Choose Basic or High asset detail.')
  if(typeof roads!=='string'||!Object.hasOwn(roadNames,roads))throw Error('Choose a road surface.')
  if(typeof fire!=='string'||!Object.hasOwn(fireNames,fire))throw Error('Choose when fire sites burn.')
  if(typeof skyline!=='boolean'||typeof ambience!=='boolean')throw Error('Set skyline and ambience to true or false.')
  return {region,detail,roads,fire,skyline,ambience}
}
