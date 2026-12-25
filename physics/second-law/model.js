// Two rigid, closed samples with equal, constant heat capacity. Together
// they are isolated. A positive signed transfer means A gives energy to B.
const SecondLaw = (() => {
  const capacity = 10; // J/K for each gas
  const timeConstant = 1.4; // seconds of animation per e-fold of the temperature gap

  function prepare(a, b) {
    return { a, b, limit: capacity * Math.abs(a - b) / 2, direction: Math.sign(a - b) };
  }

  // Store just the amount transferred. Even after many switches and steps,
  // the two energies add to their starting total.
  function read(start, moved) {
    return exchange(start, start.direction * Math.min(start.limit, Math.max(0, moved)));
  }

  // Only the thought experiment in Fundamentals can propose a transfer
  // against the temperature gradient.
  function exchange(start, q) {
    const a = start.a - q / capacity;
    const b = start.b + q / capacity;
    const entropyA = capacity * Math.log(a / start.a);
    const entropyB = capacity * Math.log(b / start.b);
    return {
      a, b, energyA: capacity * a, energyB: capacity * b,
      entropyA, entropyB, entropy: entropyA + entropyB
    };
  }

  function advance(start, moved, seconds) {
    // Conductive power is proportional to the instantaneous temperature gap.
    const remaining = (start.limit - moved) * Math.exp(-seconds / timeConstant);
    // End when the remaining drop per chamber is below half a displayed kelvin.
    return remaining < capacity / 2 ? start.limit : start.limit - remaining;
  }

  // Counting analogy: the number of assignments with k of n distinct
  // tokens in A. The example uses at most 32 tokens.
  function ways(n, k) {
    let count = 1;
    for (let i = 1; i <= Math.min(k, n - k); i++) count = count * (n - i + 1) / i;
    return count;
  }

  // Minimum work to move heat between two fixed-temperature reservoirs,
  // using an ideal reversible refrigerator. These are not the finite gases.
  function refrigerator(cold, hot, removed) {
    const work = removed * (hot - cold) / cold;
    return { work, delivered: removed + work };
  }

  return { prepare, read, exchange, advance, ways, refrigerator };
})();

if (typeof module !== 'undefined') module.exports = SecondLaw;
