import {depotMap,practiceMap} from '../../ridgeline/src/practice.js'
import demo from '../examples/switchback.json' with {type:'json'}
import hillside from '../examples/hillside-check.json' with {type:'json'}
import rimrock from '../examples/rimrock-pass.json' with {type:'json'}
import hollow from '../examples/pine-hollow.json' with {type:'json'}
import lantern from '../examples/lantern-pass.json' with {type:'json'}
import fallow from '../examples/fallow-mill.json' with {type:'json'}
import ashDistrict from '../examples/ash-crossing-district/jeeps/ash-crossing-district-jeeps.json' with {type:'json'}
import timber from '../examples/timber-line.json' with {type:'json'}
import divide from '../examples/high-divide.json' with {type:'json'}
import tram from '../examples/last-tram.json' with {type:'json'}
import salt from '../examples/salt-yard.json' with {type:'json'}
import foundry from '../examples/foundry-row.json' with {type:'json'}
import hollowGrove from '../examples/green-hollow.json' with {type:'json'}
import quay from '../examples/north-quay.json' with {type:'json'}
import belfry from '../examples/belfry-crossing.json' with {type:'json'}
import cinder from '../examples/cinder-lane.json' with {type:'json'}
import cinderInferno from '../../ridgeline/missions/cinder-inferno.json' with {type:'json'}
import relay from '../examples/relay-station.json' with {type:'json'}
import canalVillage from '../examples/canal-village/canal-village.json' with {type:'json'}
import firstLightBasin from '../examples/first-light-basin/first-light-basin.json' with {type:'json'}
import karskaXL from '../examples/karska-basin-xl/karska-basin-xl.json' with {type:'json'}
import larkspurPass from '../examples/larkspur-pass/larkspur-pass.json' with {type:'json'}
import junction from '../examples/iron-junction.json' with {type:'json'}
import emberSquare from '../examples/inferno/ember-square.json' with {type:'json'}
import whiteQuay from '../examples/inferno/white-quay.json' with {type:'json'}
import lastBell from '../examples/inferno/last-bell.json' with {type:'json'}
import {infernoMap} from '../../ridgeline/src/inferno/map.js'
import {defaultMap} from '../../ridgeline/src/world.js'
import alderGreen from '../examples/forces/alder-green.json' with {type:'json'}
import slateJunction from '../examples/forces/slate-junction.json' with {type:'json'}
import ashbrook from '../examples/forces/ashbrook.json' with {type:'json'}

export {canalVillage,firstLightBasin,karskaXL,larkspurPass,junction,alderGreen}

export function studioTemplates(original=defaultMap()){
  return [
    [hollow,'Population demo · Forest trail and tent rescue'],
    [rimrock,'Terrain demo · 2 km canyon, camp and hill town'],
    [demo,'Studio demo · Rescue below the radio tower'],
    [hillside,'Grounding demo · Foundations and wheels on a slope'],
    [practiceMap(original),'Practice · A short approach through the pines'],
    [depotMap(original),'Practice · A depot with two vehicles'],
    [lantern,'Mission demo · Night rescue and automatic lighting'],
    [relay,'Mission demo · Three intel cases and extraction'],
    [ashDistrict,'1 km countryside · Three drivable jeeps, six villages and winding roads'],
    [belfry,'European town · Switch to night to ignite the ruins'],
    [cinder,'European town · Embers, a burning car and a warehouse rescue'],
    [cinderInferno,'Territorial Supremacy · Hold the burning city with finite reinforcements'],
    [fallow,'Countryside · A farm and hedged orchard'],
    [timber,'Temperate forest · 512 m patrol with 20 enemies'],
    [divide,'Alpine pass · Rescue in a mountain camp'],
    [tram,'Winter village · Rescue across the snow'],
    [salt,'Desert post · Find three cases in the compound'],
    [foundry,'Industrial district · Machine halls and a freight yard'],
    [hollowGrove,'Tropical settlement · A camp in the palms'],
    [quay,'Coastal harbor · Reach the boats on the north shore'],
    [canalVillage,'512 m · Jungle insertion, canal maze and extraction'],
    [firstLightBasin,'1 km · Recover five intel files in three occupied alpine towns'],
    [karskaXL,'1 km · Five villages, eight intel files and two checkpoints to hold with your squad'],
    [larkspurPass,'Terrain features · A lakeside rescue, forest village and hill town'],
    [junction,'Five operations · Search, defend, sabotage, split up or survive'],
    [infernoMap(),'Inferno · Territory, armor, barrages and events'],
    [emberSquare,'Inferno · A burning avenue under heavy combined-arms fire'],
    [whiteQuay,'Inferno · Smoke, a flyover and a burning lorry at the docks'],
    [lastBell,'Inferno · A street firefight and an alarm in the snow'],
    [alderGreen,'Reactive Garrison · Quiet and loud approaches to a village'],
    [slateJunction,'Territorial Warfare · Two staging areas and a control objective'],
    [ashbrook,'Mixed deployment · Two garrisons and two field formations during a rescue']
  ]
}
