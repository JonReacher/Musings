// Repeatable rescue work. Rebuild an unfinished call from its seed on reload.
// The rule as well as the data changes, so last shift's script needs adapting.
const names = ['Orchid', 'Meridian', 'North', 'Ember', 'Willow', 'Harbor'];
const batches = (make) => [5, 1, 0, 8, 12].map(make);
const sample = (fn, signature, p, cases) => ({ fn, signature: fn + '(' + signature + ')', p, cases });

export const calls = [
  {
    after: 6,
    title: 'Cold Chain',
    time: 100,
    story:
      'A refrigerated truck just pulled up at the clinic. The nurses need a count of the containers that failed the temperature check.',
    make(draw) {
      const limit = draw(9) + 2,
        hot = draw(2);
      return {
        p:
          'A list of whole temperatures is supplied as temps. Print how many are ' +
          (hot ? 'above ' : 'below ') +
          limit +
          ' degrees. Exclude the boundary.',
        cases: batches((n) => {
          const temps = Array.from({ length: n }, () => limit + draw(9) - 4);
          if (n) temps[0] = limit;
          return { vars: { temps }, x: String(temps.filter((t) => (hot ? t > limit : t < limit)).length) };
        }),
      };
    },
  },
  {
    after: 8,
    title: 'Fuel Run',
    time: 140,
    story: 'A mobile generator is about to go offline. Tell the driver how many sealed fuel cans to load.',
    make(draw) {
      const capacity = 5 + draw(12);
      return {
        p:
          'Read two whole numbers on separate lines, liters required and liters on hand. Each can holds ' +
          capacity +
          ' liters. Print the minimum whole cans needed to fill the gap. Never send negative cans.',
        cases: [
          [capacity * 4 + 3, 2],
          [capacity, 0],
          [0, capacity],
          [8, 8],
          [3, 1],
          [400 + draw(200), draw(100)],
        ].map(([a, b]) => ({
          stdin: a + '\n' + b + '\n',
          x: String(Math.max(0, Math.ceil((a - b) / capacity))),
        })),
      };
    },
  },
  {
    after: 11,
    title: 'Overtime',
    time: 200,
    story:
      'The night crews are disputing their time sheets. Reconstruct the shift log before payroll closes.',
    make(draw) {
      const rate = 15 + draw(22);
      return sample(
        'wages',
        'shifts',
        'Each shift is a string containing a name and hours separated by a space. Return a dictionary of total wages by name at ' +
          rate +
          ' credits per hour. Combine repeated names.',
        batches((n) => {
          const pay = {};
          const shifts = Array.from({ length: n }, () => {
            const name = names[draw(4)],
              hours = 1 + draw(9);
            pay[name] = (pay[name] ?? 0) + rate * hours;
            return name + ' ' + hours;
          });
          return { args: [shifts], x: pay };
        })
      );
    },
  },
  {
    after: 14,
    title: 'Rain Check',
    time: 200,
    story:
      'The flood crew just found the rain gauges. One recorder mixes words and numbers. Identify the peak readings before they open the sluices.',
    make(draw) {
      const limit = 2 + draw(4);
      return sample(
        'peaks',
        'readings',
        'Return the largest ' +
          limit +
          ' distinct nonnegative integers in descending order. Ignore invalid readings. Input is a list of strings. Return fewer if necessary.',
        batches((n) => {
          const rows = Array.from({ length: n }, () => String(draw(10) - 2));
          if (n) rows.push(rows[0], 'n/a', '4.5');
          return {
            args: [rows],
            x: [...new Set(rows.map(Number).filter((t) => Number.isInteger(t) && t >= 0))]
              .sort((a, b) => b - a)
              .slice(0, limit),
          };
        })
      );
    },
  },
  {
    after: 16,
    title: 'Open Cases',
    time: 270,
    story:
      'The city helpline needs a hand. A spreadsheet of calls is filling up fast. Give operators a clean list of overdue requests.',
    make(draw) {
      const limit = draw(13) + 5;
      return {
        p:
          'Read tickets.csv. Write late.csv with just the id column and its header. Include open tickets at least ' +
          limit +
          ' hours old. Keep file order.',
        file: 'late.csv',
        format: 'csv',
        cases: batches((n) => {
          const output = [['id']];
          let data = 'id,state,hours\n';
          for (let j = 0; j < n; j++) {
            const id = 'T' + (draw(200) + j * 250),
              hours = j ? draw(35) : limit,
              state = j && draw(3) === 0 ? 'closed' : 'open';
            data += [id, state, hours].join(',') + '\n';
            if (state === 'open' && hours >= limit) output.push([id]);
          }
          return { files: { 'tickets.csv': data }, x: output };
        }),
      };
    },
  },
  {
    after: 18,
    title: 'Restock',
    time: 300,
    story:
      'Shelters just sent a new inventory. Get replacement filters moving before the trucks leave the depot.',
    make(draw) {
      const target = 10 + draw(15);
      return {
        p:
          'Read filters.json, a list of records with site and quantity keys. Combine quantities per site. Write order.json mapping each site below ' +
          target +
          ' to the extra units needed to reach ' +
          target +
          '. Omit all other sites.',
        file: 'order.json',
        format: 'json',
        cases: batches((n) => {
          const totals = {};
          const rows = Array.from({ length: n }, () => {
            const site = names[draw(6)],
              quantity = draw(14);
            totals[site] = (totals[site] ?? 0) + quantity;
            return { site, quantity };
          });
          const x = {};
          for (const [site, qty] of Object.entries(totals)) if (qty < target) x[site] = target - qty;
          return { files: { 'filters.json': JSON.stringify(rows) }, x };
        }),
      };
    },
  },
];

export function incoming(node, number, seed) {
  const available = calls.filter((c) => node >= c.after);
  // Rotate through all unlocked skills, starting with the newest on a fresh rotation.
  const type = available.at(-1 - (number % available.length));
  let state = seed;
  const draw = (n) => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return Math.floor((n * state) / 4294967296);
  };
  return { ...type, task: type.make(draw), reward: type.time * 2 };
}
