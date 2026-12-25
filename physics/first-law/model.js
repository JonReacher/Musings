// The system is the gas. A kPa times a liter is one joule.
// Store U, V and the accumulated heat. Derive work from the energy balance.
const FirstLaw = (() => {
  const start = { energy: 750, volume: 5, heat: 0 };
  const cv = 2.5; // heat capacity of this sample in J/K
  const nR = 2 * cv / 3; // monatomic ideal gas
  const limits = { minV: 1.5, maxV: 7, minU: cv * 60, maxU: cv * 1200 };
  const clamp = (x, low, high) => Math.max(low, Math.min(high, x));

  function read({ energy, volume, heat }) {
    const temperature = energy / cv;
    const change = energy - start.energy;
    return { temperature, pressure: nR * temperature / volume, change, work: heat - change };
  }

  // A free piston balances a constant external pressure throughout a heat step.
  // Stop at the first limit, so the equation of state and the path both hold.
  function transfer(state, joules, locked) {
    const { energy, volume, heat } = state;
    const fraction = locked ? 1 : cv / (cv + nR);
    let low = limits.minU;
    let high = limits.maxU;
    if (!locked) {
      low = Math.max(low, energy * limits.minV / volume);
      high = Math.min(high, energy * limits.maxV / volume);
    }
    const next = clamp(energy + fraction * joules, low, high);
    return {
      energy: next,
      volume: locked ? volume : volume * next / energy,
      heat: heat + (next - energy) / fraction
    };
  }

  // Moving the piston by hand changes the load without exchanging heat.
  // Integrating dU = -P dV, with P = (nR/Cv) U/V, gives U V^(2/3) = constant.
  function move({ energy, volume, heat }, targetVolume) {
    const low = Math.max(limits.minV, volume * (energy / limits.maxU) ** (cv / nR));
    const high = Math.min(limits.maxV, volume * (energy / limits.minU) ** (cv / nR));
    const next = clamp(targetVolume, low, high);
    return { energy: energy * (volume / next) ** (nR / cv), volume: next, heat };
  }

  return { start, limits, read, transfer, move };
})();

if (typeof module !== 'undefined') module.exports = FirstLaw;
