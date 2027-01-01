// The exposed Ash Crossing overlook is within enemy rifle range. Watch
// long-running AI battles from the two existing thickets on the ridge.
export function observeBattle(sim){
  sim.order(0,0,'hold')
  sim.inputs[0].crouch=true
  for(const [j,u] of sim.friendlies.entries()){
    u.x=(j%2?15:-15)
    u.z=46+(j>>1)
  }
}
