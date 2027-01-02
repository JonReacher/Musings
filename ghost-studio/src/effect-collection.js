import {barrageKinds} from '../../ridgeline/src/inferno/config.js'
import {mobileLabel} from '../../ridgeline/src/inferno/hulls.js'
import {effectById,effects} from '../../ridgeline/src/studio-effects.js'
import {effectPresets} from './effect-presets.js'

// A library entry either describes a standalone cue, expands an editable
// group, or takes the designer to the corresponding host-side configuration.
// The sample is always identified as one isolated cue in the preview.
const support={
  tank:['Tank fire','combat.blast','Move an armored unit along a clear lane and engage detected targets.'],
  apc:['Armored carrier','audio.tracks','Provide mobile cover. Legacy battles can also unload infantry.'],
  heli:['Helicopter pass','combat.round','Fly a low pass with a mounted weapon.'],
  mg:['Machine gun','combat.muzzle','Place an emplacement and aim its firing arc.']
}
const payloads={
  artillery:['Artillery barrage','combat.blast','Schedule explosive shells with craters, or choose cosmetic fire.'],
  mortar:['Mortar barrage','audio.mortar','Set the delay, spread and cadence of a mortar salvo.'],
  smoke:['Smoke barrage','environment.smoke','Screen a route with smoke that blocks sight, or choose cosmetic smoke.'],
  flare:['Flare barrage','environment.flare','Illuminate an area with timed flares.'],
  distant:['Distant explosions','audio.artillery','Add decorative reports and distant flashes without damage.']
}

function battle(section,kind,[name,sample,description]){
  return {id:'battle.'+kind,name,category:'Battlefield',section,kind,sample,description}
}

export const collection=[
  ...effects,
  ...effectPresets.map((p,i)=>{
    const sample=p.cues.find(c=>!c.id.startsWith('audio.'))??p.cues[0]
    const names=new Set(p.cues.map(c=>effectById(c.id).name))
    return {id:'preset.'+i,name:p.name,category:'Presets',preset:p,sample:sample.id,
      description:p.cues.length+' editable sources. '+[...names].join(', ')+'.'+(p.cues.every(c=>c.time==='night')?' Night only.':'')}
  }),
  ...barrageKinds.filter(k=>payloads[k]).map(k=>battle('barrages',k,payloads[k])),
  ...Object.keys(mobileLabel).filter(k=>support[k]).map(k=>battle('vehicles',k,support[k])),
  battle('director','director',['Battlefield director','audio.cannon','Pace the infantry, armored forces, artillery and reinforcements. Review lulls, escalation, environmental effects and audio.']),
  battle('events','events',['Dynamic events','environment.sparks','Configure conditional incidents, counterattacks, resupply and secondary objectives.'])
]
export const collectionEntry=id=>collection.find(e=>e.id===id)
