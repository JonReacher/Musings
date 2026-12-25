# Physics Lab

Open the [first law](index.html) or [second law](second-law.html) in a browser. Switch between them using **All demos**. No build step, account, or external service is needed. The [fundamentals page](fundamentals.html) has short interactive lessons. Use **Back to lab** to resume the experiment in the same tab.

## A five-minute first law lesson

1. Ask where 100 J goes if the piston cannot move. Turn on **Lock piston** and select **Add heat**. The gas gains 100 J and warms by 40 K.
2. Reset, then add 100 J with the piston free. It rises as the gas expands by 0.40 L. Pushing against 100 kPa takes 40 J, leaving 60 J to warm the gas by 24 K.
3. Reset and **Compress** without heating. What supplied the extra internal energy? Open the info button beside **Work by gas** to see a particle bounce off an approaching piston.
4. Reset and **Expand** without heating. Where did the energy to raise the piston come from?

**Guided experiments** lets a learner make predictions before seeing these results. Each prediction starts a fresh run. Try the info button next to **100 J per step** for a sense of the scale.

## Piston controls

Tap or hold the heat and piston buttons. Each full step adds or removes 100 J, or moves the piston by 1 L. You can also drag the piston vertically or focus it and use the arrow keys. Pause stops animation while leaving the controls available. Reset restores the gas and frees the piston. The lab starts paused when the browser requests reduced motion.

## First law model and limitations

The gas is a closed system. The display counts heat into the gas as positive and work by the gas as positive. The totals since reset obey **ΔU = Q − W**. Readings are rounded for display, with work shown as the difference of the rounded heat and energy change.

- The sample is a monatomic ideal gas, initially at 5 L, 100 kPa and 300 K. Its heat capacity at constant volume is 2.5 J/K. With pressure in kPa and volume in L, PV is in joules. U = 3PV/2.
- A locked piston holds volume constant. A free piston balances the current pressure against a constant external load during each heat transfer. At constant pressure the heat capacity is 5/3 times the constant-volume value, so 3/5 of each heat step changes U. This ratio depends on the gas and process.
- Moving the piston by hand gradually changes the load with no heat flow. The path is reversible and adiabatic, so U times V raised to the power 2/3 is constant. Locking or unlocking keeps the current equilibrium.
- Steps stop at the first travel or temperature limit (1.5–7 L and 60–1200 K). The simulation ignores friction, leakage, phase changes and heat losses. Particle speeds illustrate temperature. The ideal gas equations determine the readings.

## A five-minute second law lesson

1. Open the [two-chamber demo](second-law.html). Gas A starts at 600 K, gas B at 200 K. Ask which way heat will flow and whether energy conservation alone can tell you.
2. Choose **Step 100 J**. A loses 100 J and B gains 100 J. The total stays at 8,000 J. B gains about 0.49 J/K of entropy and A loses about 0.17 J/K. Why does the same heat make a bigger difference to the colder gas?
3. Choose **Let heat flow**. The samples meet at 400 K. Try **Swap**, then start again. The heat flow reverses and the total entropy still rises.
4. Use the slider below the chambers to put eight numbered tokens in A. There is one way to do this, compared with 70 ways to split them evenly. Try **Shuffle** with 32 tokens and look for near-even splits.
5. Compare [both proposed directions of transfer](fundamentals.html?from=second-law#second-law). Then see how a [refrigerator](fundamentals.html?from=second-law#refrigerator) can move heat from cold to hot by using work.

## Thermal contact controls

Moving a temperature slider or using **Swap** sets up a fresh pair of samples. **Let heat flow** connects the gases through a thermal conductor. **Insulate** separates them and preserves their new temperatures. Pause freezes the animation. The step button transfers up to 100 J toward equilibrium. Reset restores the chosen starting temperatures. With reduced motion, the automatic run goes straight to equilibrium.

## Second law model and limitations

- The two gases together form an isolated system. Each stays in a rigid, sealed chamber, with no work, leaks or energy stored in the link. Both samples have constant heat capacity C = 10 J/K. Temperatures are absolute. The total internal energy is C times the sum of the temperatures.
- Conductive power is proportional to the temperature difference. The gap decays exponentially, with a time constant of 1.4 animation seconds. The model finishes when both temperatures are within half a kelvin of their mean.
- For each gas ΔS = C ln(T final / T initial). A small heat transfer Q from hot to cold changes the pair’s entropy by approximately Q × (1/T cold − 1/T hot). The total is nonnegative. The three readings are independently rounded. The bars share a scale for each setup.
- Particle speeds illustrate temperature, and the arrows indicate net energy transfer. The token example counts equally likely ways of sharing distinct tokens. It illustrates why some splits are more common. Real gases have vastly more degrees of freedom.
- The refrigerator example assumes fixed-temperature reservoirs and an ideal reversible cycle. The least work required to remove heat Q is Q × (T hot / T cold − 1).

Run both model suites from the repository root with `node --test physics/*/model.test.cjs`.

## Adding another demo

Create another HTML page in this folder, reuse the header, `lab.css` and `lab.js`, and give its main element a unique `data-demo` value. Add the matching ID, title and page to the `demos` list in [lab.js](lab.js). Keep the model, drawing and controls in a subfolder like [first-law/](first-law/). The two demos share the prediction dialog and per-tab state helpers in [experiment.js](experiment.js) and the vessel drawing functions in [vessel.js](vessel.js). Link lessons with the demo ID in the query string so **Back to lab** resumes the right demo, for example [entropy](fundamentals.html?from=second-law#entropy).

The site reuses the repo’s local Inter and Space Grotesk fonts in [ghostkey/fonts](../ghostkey/fonts/).
