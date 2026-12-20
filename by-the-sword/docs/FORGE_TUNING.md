# Forging a sword for a fight

In the development game, finish Osric’s working knife and accept **Last Crossing**. Captain Mara supplies the metal, charcoal and a six-silver deposit. At Smithing 12, open Forge and select the four styles marked ◆. They are all Tier I. Use **Design specs** to compare Mara’s request with your plan. A preset changes the measurements and leaves your part selections alone.

Mara’s brother needs to strike back after a block. Try **Counterattack** first. A little extra weight near the tip makes the sword harder to bring back. Iven’s patrolman needs to keep a mace at a distance. For **First Light**, try **Long reach** with the straight blade, short guard, flax grip and stepped pommel. These are also Tier I. Iven supplies no metal.

- Check the drawn length before committing the hammer work. You can still use the existing replacement strike. A missed draw leaves a short, thick blade. Too much work at the tip stretches it instead.
- Quench for a sound temper. A soft edge dulls and a weak one takes a nick.
- Check mass and balance at the wheel. Lifting early leaves more metal on that section. The same extra metal at the tip costs more recovery time than at the base. One rework replaces the weakest pass at the usual price.
- In Stock, open **Commission** to compare the plan and the finished piece, then select a finish and deliver. **Watch final** or **Watch fight** shows what happened. Collection keeps the measurements, finish, verdict and replay.

## Repeatable controls

Run `npm run test:sim` from the game folder. [The calibration suite](../forge-specs.test.ts) uses the real stage scorers. New work uses the [Session 09 windows](SKILL_AND_TIMING_BASELINE.md#session-09-proficiency). The stricter novice penalties change the poor Counterattack control. The other five controls retain their measurements. Tier I uses two strikes per zone at 600 ms, a quench at 60%, and three centered lifts with one angle correction each. Use Smithing 12 unless indicated. For the poor run, strike Base twice, switch back to Base for a third hit, then strike Middle twice and Tip once at 300 ms intervals, quench at 32% and lift each pass at 10% without correcting.

The four columns below are finished measurements. Length and balance are in centimetres, mass in kilograms and inertia in kg·m². Return time is a game estimate in milliseconds.

| Order and plan | Length | Mass | Balance | Inertia | Return | Result | Referral |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| Mara, Counterattack | 77 | 1.10 | 8 | 0.086 | 336 | Won | Iven |
| Mara, same plan, poor execution | 71 | 1.21 | 10 | 0.096 | 356 | Lost | None |
| Mara, exact Break guard | 83 | 1.44 | 15 | 0.164 | 433 | Lost | None |
| Mara, exact custom Counterattack at Smithing 62 | 79 | 1.10 | 11 | 0.100 | 357 | Lost | Iven |
| Iven, Long reach | 91 | 1.25 | 11 | 0.138 | 395 | Survived | Roan and Nell |
| Iven, Counterattack | 77 | 1.10 | 8 | 0.086 | 336 | Fell | None |

The fourth sword is a Masterwork. With the same sword and equal fighting skill, Mara’s brother wins. An eight-point disadvantage loses the final. A twenty-point disadvantage defeats even the best match. No result changes an existing award.

**Mace control.** Aldred’s Break guard target is 67 cm, 1.36 kg, 33 cm and 0.223 kg·m². In the [demo](../encounters/README.md), Quick forge still gives 67 cm, 1.37 kg, 34 cm and 0.228 kg·m², seven reputation and Sir Hugh. The career uses the three workshop stages. A perfect pass through them hits the selected plan.

## Tuning choices

These are bounded game approximations. There is no random measurement roll.

- [Limits](../forge-specs.ts) start at the demo’s ranges. Swords span 68–94 cm, 0.94–1.58 kg and 6–18 cm forward of the guard. Maces span 53–76 cm overall, 0.88–1.60 kg and 18–38 cm from the hand. A curved profile caps straight reach at 91 cm. Broader blades start at 1.12 kg, a slender blade tops out at 1.31 kg, heavier pommels cap balance at 16 cm and large crowns start at 1.02 kg. The inertia window follows the demo’s length, mass and balance curve with a lower bound of mass times squared distance from hand to centre of mass. The sword hand sits 7.4 cm behind the guard.
- [Planned inertia](../encounters/commissions.js) uses the parallel-axis theorem with a game estimate for the moment about the centre of mass. In metres, multiply mass by the sum of the squared hand-to-balance distance and a family factor times squared span. For swords use 0.092 and blade length. For maces use 0.17 and overall length less 10 cm. Round to 0.001 kg·m². A preset and the same three manual settings yield the same inertia.
- Hammer score controls the fraction of a 9 cm draw error, 7 cm on curved blades and 3 cm on maces. Moving existing metal scales its balance distance by the length ratio and its inertia by the squared ratio. The blade mesh stretches from the guard and its cross-section follows mass per unit length.
- The final pass on each section leaves or removes up to 50 g on swords or 60 g on maces. Each higher metal tier reduces this allowance by 5% of the starting amount. The sign comes from early or late lift, then low or high angle for an on-time lift. Deviation scales with lost points on the pass. Add each section’s signed mass times its hand distance to the first moment, and times squared distance to the inertia. Round once to the displayed steps and enforce the part limits. The first pass of a reworked section contributes no second error. The ordinary rework grade cap still applies.
- [Handling](../encounters/commissions.js) uses the same recovery curve in both builds. The career omits the demo craft penalty because the final dimensions already reflect execution. Quench scores of 90+ hold the edge, 75–89 dull it and lower surviving scores leave a nick. Temper does not move the balance or penalize the fighter’s skill.
- [Fighting style](../sword-bout.ts) uses the original skill margins of −8 and +3. Mara’s brother earns one point per 3 ms faster than 372 ms. Iven’s patrolman earns two points per cm above 86 cm. Slower or shorter weapons lose points at the same rate. Cap the adjustment at ±12 so an outmatched fighter can lose with fine work. The preset name grants no points. The existing animation and audio clock still uses the same rate limits.
- [Delivery](../career.ts) keeps the stage minimums, fees, trust, standing, finish bonus, guild points and deadlines. For a measured sword on a new fight order, earning the introduction also requires the requested parts and either a return within 372 ms for Mara or a blade of at least 86 cm for Iven. Exact target matching is unnecessary. Existing pieces and earlier accepted briefs keep their original terms. Replay reads the archived award. A surviving scout describes a patrolman’s death, with the quartermaster’s own promise credited separately.

Serve `dist/` on port 3000 after `npm run build`. Run `node specs.browser.test.cjs` for the new career path and `node encounters.browser.test.cjs` for demo and legacy coverage. See [input notes](INPUT_ACTIONS.md#design-tools-and-stock) for the remaining hardware checks.
