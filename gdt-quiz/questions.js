// The first choice is the key. The quiz shuffles the display order independently.
const sections = [
  'Fundamentals', 'Form & orientation', 'Datum systems', 'Position',
  'Material conditions', 'Profile & runout', 'Patterns & gages', 'Assembly & inspection'
];
const foundations = (() => {
  const D = Draw;
  const bank = [];
  function choice(figure, prompt, choices, why, context='') {
    bank.push({figure, prompt, choices, why, context});
  }
  function number(figure, prompt, value, why, context='', places=2) {
    bank.push({figure, prompt, value, why, context, places});
  }

  // 01 · Fundamentals
  choice(D.plate(), 'What does the boxed 60 on the drawing represent?', [
    'A basic dimension defining the theoretical hole spacing',
    'A reference dimension calculated from other dimensions',
    'A nominal spacing subject to the general title-block tolerance',
    'A minimum center distance required for assembly',
    'An inspection dimension requiring a recorded result'
  ], 'The box identifies a basic dimension. It locates the theoretical centers exactly 60 mm apart. The position control below the hole size limits departures of the actual features from those locations.');

  choice(D.plate('pos'), 'What shape is the position tolerance zone for each hole?', [
    'A cylinder 0.20 in diameter centered at true position',
    'A cylinder of radius 0.20 centered at true position',
    'A square prism 0.20 wide in each coordinate direction',
    'Two parallel planes 0.20 apart normal to the 60 dimension',
    'Two coaxial cylinders 0.20 apart around the nominal bore surface'
  ], 'The diameter symbol before 0.20 specifies a cylindrical zone. Its radius is 0.10. The hole size has its own limits, and the position control applies to the axis at RFS.');

  choice(D.plate('order'), 'How should the inspection fixture establish this datum reference frame?', [
    'Seat the rear face A, align the lower edge B, then locate against C',
    'Seat the rear face A, align the left edge C, then locate against B',
    'Seat on B, square the rear face to A, then locate against C',
    'Fit A first, then balance contact errors equally between B and C',
    'Use the center bore to locate the plate after seating it on A'
  ], 'Read datum references from left to right. A is primary, B is secondary and C is tertiary. Each successive simulator must respect the constraints established by the earlier ones.');

  choice(D.plate('ref'), 'How should the inspector use the parenthesized (60)?', [
    'Use it for information and evaluate the pattern from its governing controls',
    'Apply the title-block linear tolerance to it as a separate check',
    'Treat it as a second basic requirement for hole-to-hole spacing',
    'Check it as a direct limit of 60 ±0.10 between measured centers',
    'Use it as a maximum distance between adjacent mating envelopes'
  ], 'Parentheses indicate a reference dimension. Here 80 − 20 = 60. Report the measured pitch if useful, but base acceptance on the specified size and position requirements.');

  choice(D.sizes(), 'Which pair of sizes puts both features at maximum material condition (MMC)?', [
    'Pin Ø11.98 and bore Ø12.00',
    'Pin Ø11.94 and bore Ø12.08',
    'Pin Ø11.98 and bore Ø12.08',
    'Pin Ø11.94 and bore Ø12.00',
    'Pin Ø11.96 and bore Ø12.04'
  ], 'More material means a larger external feature and a smaller internal feature. At MMC the diametral size clearance is 12.00 − 11.98 = 0.02 mm, before accounting for location or orientation.');

  choice(D.bowed(), 'Does this rigid pin meet its size requirement under Rule #1?', [
    'No. Its full-length envelope exceeds the perfect-form boundary at MMC.',
    'Yes. Every measured local diameter is inside the size limits.',
    'Yes. The 0.08 increase from local size to envelope is below the size tolerance.',
    'No. The enclosing cylinder must equal the largest measured local size.',
    'Yes. A separate straightness control would be needed to limit the bow.'
  ], 'The surface must fit inside a perfect Ø10.10 cylinder. The smallest enclosing cylinder is Ø10.12, exceeding the boundary by 0.02 mm. Checking local sizes alone misses this failure.', 'Every local diameter is 10.04. Assume the default envelope rule applies, with no exceptions.');

  // 02 · Form and orientation
  choice(D.beam('flatness','0.05','',''), 'Which evaluation directly tests the indicated flatness control?', [
    'Find the smallest separation of two free parallel planes enclosing the whole face',
    'Measure the height range with the opposite face fixed to the surface plate',
    'Fit two parallel lines independently to each longitudinal trace',
    'Measure the spread of local thickness readings over the spacer',
    'Double the largest absolute residual from a least-squares plane'
  ], 'The two bounding planes can translate and rotate together to enclose the entire surface. A fixed setup can include tilt, and a least-squares plane need not give the minimum enclosing width.');

  choice(D.beam('straightness','0.03','',''), 'Which elements does this straightness control evaluate?', [
    'Individual surface line elements in the indicated direction',
    'The entire top surface inside one common pair of planes',
    'The derived median plane of the spacer over its full width',
    'Line elements held parallel to the bottom face at each section',
    'The centerline of the spacer in a cylindrical zone'
  ], 'The leader points to the surface in this side view. Each indicated longitudinal element must fit between two parallel lines 0.03 apart in its section. The individual zones can orient independently.');

  number(D.taper(), 'What minimum cylindricity zone thickness encloses this ideal taper?', 0.06,
    'The bounding coaxial cylinders differ in radius by (20.12 − 20.00) / 2 = 0.06 mm. The stem fails 0.04 cylindricity even though each normal cross-section has zero circularity error.',
    'The end sections share an axis. Diameter varies linearly, and each normal section is perfectly circular.');

  choice(D.pin('Ø0.08'), 'Which zone must contain the boss axis?', [
    'A Ø0.08 cylinder perpendicular to A and free to translate along A',
    'A Ø0.08 cylinder fixed at the nominal X and Y location of the boss',
    'Two parallel planes 0.08 apart perpendicular to A in the view shown',
    'Two coaxial cylinders 0.08 apart oriented normal to A',
    'A cylinder normal to A whose diameter increases as the boss gets smaller'
  ], 'The diameter symbol defines a cylindrical zone. Perpendicularity orients the zone without fixing its in-plane location. With no material condition modifier the tolerance stays at 0.08.');

  choice(D.wedge(), 'How is the angularity tolerance applied to the inclined face?', [
    'Enclose it between 30° planes spaced 0.10 apart along their normal',
    'Allow a fitted plane to tilt by ±0.10° from the basic angle',
    'Enclose it between 30° planes separated vertically by 0.10',
    'Evaluate each slope trace independently in a 0.10 line zone',
    'Apply a 0.10 total band fixed at the nominal intercept on the base'
  ], 'Orient two parallel planes at exactly 30° to datum A and measure their separation perpendicular to the inclined planes. The zone may translate. Angularity also limits the form of this face.');

  number(D.beam('parallelism','0.05','A','','HEIGHTS 24.987 TO 25.049'), 'What parallelism error does the inspection establish?', 0.062,
    'A fixes the orientation of the two planes. Their minimum separation is 25.049 − 24.987 = 0.062 mm, exceeding the 0.05 tolerance by 0.012. A free tilt fit would answer a flatness question.',
    'Heights normal to A range from 24.987 to 25.049 over the entire controlled face.',3);

  // 03 · Datum systems
  choice(D.fixture(), 'Which motions does primary planar datum A constrain by itself?', [
    'Translation along Z and rotations about X and Y',
    'Translations along X and Y and rotation about Z',
    'All three translations, leaving all rotations free',
    'Translation along Z and rotation about Z',
    'Translation along Y and rotations about X and Z'
  ], 'Three noncollinear contacts on the XY plane resist motion normal to A and tilting about either in-plane axis. Sliding in X and Y and turning about Z remain possible.', 'Assume rigid bodies and ideal frictionless contact. A lies in XY, B in XZ and C in YZ.');

  choice(D.pilot(), 'What motion remains after seating on A and centering on bore B at RMB?', [
    'Rotation about the bore axis',
    'Translation along the bore axis',
    'Two translations in the seating plane',
    'Rotation about either axis in the seating plane',
    'No motion remains after the two datums engage'
  ], 'A removes axial translation and two tilts. The centered circular simulator removes both in-plane translations. A circular bore cannot establish angular clocking around its own axis.', 'The centered bore is normal to the seating face. RMB means regardless of material boundary.');

  choice(D.pilot(true), 'What is the principal role of tertiary radial slot C?', [
    'Clock the flange about B without relocating its center',
    'Move the in-plane origin from B to the midpoint of the slot',
    'Establish the axial distance from the flange to its mating face',
    'Reorient the axis of B to minimize the slot width error',
    'Constrain radial translation while leaving tangential motion free'
  ], 'The slot sides engage a simulator across the slot width. Their tangential constraint removes the last rotation. The earlier plane and central pilot retain their precedence.', 'A is primary. A central pilot B at RMB is secondary. The slot sides define C.');

  choice(D.fixture(true), 'How should datum A be established on this rough casting?', [
    'Contact the casting at the three specified target points',
    'Fit a least-squares plane to the entire cast surface',
    'Use the three highest noncollinear peaks anywhere on the casting',
    'Center a minimum-zone pair around the complete face and use its midplane',
    'Average the heights of the three targets along a fixed machine axis'
  ], 'The point targets prescribe where the simulator contacts the casting. Reproduce those locations in the fixture. Whole-face methods could pick up high spots that do not contact the mating supports.');

  choice(D.pilot(false,'rmb'), 'How should the central datum bore B be simulated for this position check?', [
    'Expand a perfect cylinder normal to A to maximum contact within B',
    'Install a fixed pin at B’s smallest permitted diameter',
    'Use the unconstrained least-squares cylinder through all bore points',
    'Locate a cylinder on the midpoint of the largest local bore diameter',
    'Fit the largest freely tilted inscribed cylinder before seating on A'
  ], 'With no boundary modifier, B is referenced at RMB. For this simple internal datum feature the simulator expands within the bore subject to the orientation already established by A.', 'The bolt pattern references A then B. A is the primary seating plane.');

  number(D.pilot(false,'shift'), 'How far can the bore center move radially from the centered simulator position?', 0.04,
    'Diametral clearance is 20.08 − 20.00 = 0.08 mm. The center can shift by half of that, 0.04 mm, in any one radial direction. Other datum features could further restrict this motion.',
    'B is a perfect cylindrical datum bore referenced at MMB. Its fixed simulator is Ø20.00, normal to A. No clocking constraint limits translation.');
  // 04 · Position
  number(D.offset('+0.03','+0.04','Ø0.12'), 'What diametric position error should the report show?', 0.10,
    'The radial offset is √(0.03² + 0.04²) = 0.05 mm. Double that distance for the diameter of the smallest centered zone containing the axis. Ø0.10 passes Ø0.12.',
    'The bore axis is parallel to its true axis. X and Y deviations are constant through the part.');

  choice(D.offset('+0.08','+0.08','Ø0.20'), 'The machinist checked X and Y separately against ±0.10. What does the drawing require?', [
    'Reject. The diametric position error is approximately 0.226.',
    'Accept. Both coordinate deviations are within ±0.10.',
    'Accept. The combined radial error is approximately 0.113 against 0.20.',
    'Reject. The diametric position error is the sum of the doubled offsets, 0.32.',
    'Accept. Twice the larger coordinate departure is 0.16.'
  ], 'A corner of the coordinate square lies outside the circular zone. Here 2 × √(0.08² + 0.08²) ≈ 0.226 mm. Compare that diameter with Ø0.20.', 'The axis is parallel to true position. There is no datum mobility.');

  choice(D.hole('Ø0.15','Ø10.0 – 10.3','ACTUAL Ø10.20  /  ERROR Ø0.19'), 'Does the bore pass the position requirement at this size?', [
    'No. The position limit stays at Ø0.15.',
    'Yes. The larger bore raises the limit to Ø0.35.',
    'Yes. The unused tolerance to Ø10.30 raises it to Ø0.25.',
    'Yes. The radial offset of 0.095 is below 0.15.',
    'No. The allowable diametric error is half of 0.15.'
  ], 'No modifier follows the tolerance, so RFS applies. Both reported error and tolerance are diameters. Ø0.19 exceeds Ø0.15 by 0.04 mm, regardless of the bore size.');

  number(D.tilt(), 'What diameter is required to contain the full axis at true position?', 0.20,
    'At the top, the 0.10 radial departure requires a diameter of 0.20 mm. The other end needs only 0.04. The larger governs, so the Ø0.16 control fails even though the midpoint would pass.',
    'The straight axis tilts linearly between the two indicated offsets, with no Y error. The datum reference frame is fixed.');

  number(D.offset('+0.06','?','Ø0.20'), 'What is the largest permissible absolute Y deviation?', 0.08,
    'The radius budget is 0.20 / 2 = 0.10. With 0.06 used in X, the remaining Y magnitude is √(0.10² − 0.06²) = 0.08 mm. The limit is circular.',
    'Assume a parallel bore axis with a constant X departure of +0.06 and no datum mobility.');

  choice(D.pair('aligned','BOTH +0.09  /  LIMIT Ø0.14'), 'Both holes are shifted together and the pitch is exact. Does the pattern pass?', [
    'No. Each axis requires Ø0.18 in the fixed datum frame.',
    'Yes. One rigid translation aligns the entire pattern without changing pitch.',
    'Yes. Each center lies less than 0.14 from its basic position.',
    'No. The common error consumes Ø0.36 across the two-hole pattern.',
    'Yes. The position control limits hole-to-hole variation because both axes are parallel.'
  ], 'Each axis is 0.09 from its basic location, so each needs a zone of Ø0.18. The specified datums fix the pattern. A free best fit would hide a functional mislocation.', 'Each bore has a single Ø0.14 position tolerance at RFS to a fully constrained A, B, C frame. Y error and tilt are zero.');

  // 05 · Material conditions
  number(D.hole('Ø0.20 @M','Ø10.0 – 10.3','ACTUAL Ø10.16'), 'What total diametric position tolerance is available for this bore?', 0.36,
    'The bore is 0.16 larger than its MMC of 10.00. Add this departure to the specified 0.20 to obtain Ø0.36 mm. The corresponding radial allowance is 0.18.',
    'Assume a perfect cylinder. The size shown is its actual mating size.');

  number(D.hole('Ø0.12 @M','Ø7.9 – 8.0','EXTERNAL STUD',true), 'What is the external virtual condition diameter of this stud?', 8.12,
    'The stud has the most material at Ø8.00. Add the geometric tolerance at MMC to get the constant outer boundary Ø8.12. For an internal feature the sign reverses.',
    'The mounting face is primary. Other controls do not change this boundary.');

  number(D.hole('Ø0.18 @L','Ø6.0 – 6.4','ACTUAL Ø6.25'), 'How much total diametric position tolerance does the LMC control allow?', 0.33,
    'For a bore, least material occurs at the largest diameter, 6.40. A perfect Ø6.25 bore departs from LMC by 0.15 mm. Add 0.18 to obtain Ø0.33. This type of control can protect a minimum wall.',
    'Assume a perfect cylinder. Use the circled L on the controlled feature.');

  choice(D.pilot(false,'shift'), 'How should the available datum movement enter a bolt-pattern evaluation?', [
    'Find one allowed datum-frame placement that works for all holes together',
    'Add Ø0.08 to each hole’s position tolerance and test each independently',
    'Add 0.04 to each hole’s diametric position limit independently',
    'Expand the simulator to Ø20.08 and hold the measured bore concentric',
    'Use the bore’s departure from its upper size limit as a position bonus'
  ], 'Clearance at the fixed simulator permits shared rigid movement. All holes in this simultaneous requirement must pass at one feasible placement. Bonus tolerance on a controlled feature is a different allowance.', 'B is referenced at its Ø20.00 maximum material boundary (MMB). The Ø20.08 bore is perfect and all holes belong to one pattern.');

  number(D.offset('+0.13','0.00','Ø0.14 @M','BORE Ø8.06  /  MMC Ø8.00'), 'How much datum translation is needed at minimum to bring this hole into tolerance?', 0.03,
    'The controlled hole gets 0.06 bonus, giving Ø0.20 total, or a 0.10 radial allowance. A 0.13 offset needs 0.03 mm of helpful translation. This fits within the available 0.04.',
    'Datum B at MMB permits up to 0.04 translation along X. Other features allow this movement. The bore is perfect and parallel.');

  number(D.bowed(true), 'What outer virtual condition results from this axis straightness control?', 10.18,
    'Straightness of the derived median line at MMC modifies the usual perfect-form boundary. For this external cylinder add Ø0.08 to Ø10.10, giving Ø10.18. Local sizes must still be within the stated limits.',
    'The straightness frame is associated with the size dimension. This is a rigid cylindrical feature.');

  // 06 · Profile and runout
  choice(D.profile('equal'), 'Which range of signed normal deviations is permitted on the cam surface?', [
    '−0.20 to +0.20',
    '−0.40 to +0.40',
    '0.00 to +0.40',
    '−0.40 to 0.00',
    '−0.10 to +0.10'
  ], 'The stated 0.40 is total zone width. Default equal disposition offsets the true profile 0.20 along each normal on either side. The datum system fixes the true profile.', 'Positive means outward from the material. The basic geometry is fully defined.');

  number(D.profile('unequal'), 'What inward deviation magnitude is permitted by the unequally disposed profile?', 0.50,
    'The value following circled U is the portion toward additional material, 0.10 outward here. Subtract it from the total width 0.60. The permitted signed range is −0.50 to +0.10 mm.',
    'This is an external surface. Give the positive magnitude on the material side of the true profile.');

  choice(D.profile('line'), 'Which inspection plan addresses this line profile requirement?', [
    'Evaluate each specified cross-section against its own two bounding curves in the datum frame',
    'Enclose the entire width of the cam in one pair of offset surfaces',
    'Best-fit each section independently, allowing all translations and rotations',
    'Compare each measured radius with the nominal radius using ±0.40',
    'Check only the crest and the two tangent points in each section'
  ], 'The open arc specifies profile of a line. Apply the zone in each specified cutting plane, preserving the datum constraints. Surface profile would apply a three-dimensional zone across the face.', 'The drawing specifies sections normal to the extrusion direction along the full cam width.');

  number(D.runout('circular','MIN −0.018  /  MAX +0.026'), 'What circular runout is indicated at this station?', 0.044,
    'Take the full indicator movement over one revolution, 0.026 − (−0.018) = 0.044 mm. This station passes 0.05. Every applicable circular element must pass.',
    'Rotate around datum axis A with the probe fixed at one axial station.',3);

  choice(D.runout('total','LOCAL SWEEPS ≤0.03  /  FULL RANGE 0.08'), 'Does the journal meet the indicated runout requirement?', [
    'Reject. The combined surface sweep exceeds 0.05.',
    'Accept. Every individual revolution stays within 0.05.',
    'Accept. The implied radial error is half the full range, or 0.04.',
    'Reject. The full range and maximum local sweep must be added.',
    'Accept. Remove the axial trend and evaluate only the residual roundness.'
  ], 'The double arrow specifies total runout. Keep one indicator reference while sweeping the surface through rotation and axial travel. The 0.08 full range includes axial form variation that separate circular sweeps can miss.');

  choice(D.runout('face','AXIAL PROBE ON SHOULDER'), 'What motion should the inspector use for circular runout of this shoulder?', [
    'Hold a fixed radius and read axial movement through one turn, then repeat at other radii',
    'Sweep continuously between inner and outer radii and use one combined range',
    'Hold an axial station and measure radial movement of the journal',
    'Let the face establish the rotation axis and measure the end journal',
    'Measure axial heights relative to the best-fit plane of the shoulder'
  ], 'The face is nominally normal to A. Each circular element at constant radius has its own axial indicator range. A single combined sweep across all radii would test total face runout.');
  // 07 · Patterns and functional gaging
  choice(D.pair('composite'), 'What does the lower segment refine in this composite position control?', [
    'Hole-to-hole relationship and orientation to A, within the upper requirement',
    'Each hole’s absolute location from B and C to Ø0.10',
    'Only the form of each bore relative to its own measured axis',
    'The upper pattern location by adding Ø0.10 to Ø0.60',
    'Only the distance between fitted hole centers, with tilt unconstrained'
  ], 'One position symbol spans both segments. The upper segment locates the pattern. The lower segment keeps the two zones at basic pitch and perpendicular to A. Together they can translate in plane and rotate about the normal to A, while the actual axes must satisfy both segments.');

  choice(D.pair('single'), 'What changes when each row has its own position symbol?', [
    'Each frame is an independent position requirement using its own listed datums',
    'The lower row is a composite refinement governed only by the upper datum sequence',
    'The lower frame inherits B and C from the frame immediately above',
    'Only the tighter frame needs to be evaluated for conformance',
    'The lower frame controls only orientation because it references a single plane'
  ], 'Two single-segment frames each establish their own requirements for both holes. With only A in the second frame, it does not anchor the pattern to B or C. A second locating datum in a separate frame could establish location, whereas repeated datums in a composite lower segment constrain rotation.');

  choice(D.projection(), 'Where must the projected tolerance zone be checked?', [
    'Over the 18 above the joint in the mating part, along the projected thread axis',
    'Only through 18 of thread engagement below the seating surface',
    'Across 9 on each side of the seating surface, centered at the joint',
    'At one cross-section exactly 18 above the joint, ignoring intermediate heights',
    'Across the full insert depth plus the first 18 above the joint as one extended control'
  ], 'The projected zone starts at the stated surface and extends through the indicated height. It limits encroachment into the mating part from a tilted protruding fastener. Check the entire projected length.', 'Assume projection above A is specified. The insert receives a rigid protruding stud.');

  number(D.hole('Ø0.25 @M','Ø9.0 – 9.3','FIXED GAGE AT TRUE POSITION'), 'What is the theoretical functional gage pin diameter?', 8.75,
    'A fixed pin at the virtual condition tests the combined effect of hole size, form, orientation and location at the boundary. For this internal feature use 9.00 − 0.25 = 8.75 mm. Local size still needs verification.',
    'Ignore gage maker’s tolerance, wear and thermal effects. Datum simulators fully constrain the part.');

  choice(D.hole('Ø0.25 @M','Ø9.0 – 9.3','GAGE Ø8.75  /  LOCAL Ø9.34'), 'The functional pin enters freely. Can the inspector accept the hole?', [
    'No. A local diameter exceeds its upper limit even though the virtual boundary clears.',
    'Yes. A full-length functional gage checks both limits of size.',
    'Yes. The size limit applies only to the largest inscribed cylinder.',
    'No. The functional pin should instead equal the bore MMC diameter.',
    'Yes. The 0.04 excess is permitted if a two-point average is within limits.'
  ], 'A fixed Ø8.75 pin checks clearance at the virtual boundary. It cannot detect all oversized holes. The verified local size 9.34 exceeds 9.30 by 0.04 mm.');

  choice(D.pair('shift','LEFT +0.08  /  RIGHT −0.08'), 'Can the pattern pass with a single shared datum translation?', [
    'No. The two holes require translations in opposite directions.',
    'Yes. Each offset is within the 0.05 radius plus 0.04 available shift.',
    'Yes. The mean X error is zero, so the pattern is centered.',
    'No. The pattern needs 0.08 of shift to bring either hole into tolerance.',
    'Yes. The 0.16 pitch error fits within the sum of two Ø0.10 position limits.'
  ], 'The left hole needs at least +0.03 shift of its zone, while the right needs at least −0.03 in the opposite direction. These feasible ranges do not overlap. Checking the holes with separate frame placements gives a false pass.',
    'Each position zone is Ø0.10. Datum clearance allows one common X shift up to ±0.04. No rotation, Y error or tilt is present.');

  // 08 · Assembly and verification
  number(D.stack(false), 'What equal diametric position tolerance can each plate receive at MMC?', 0.50,
    'At the opposite extremes, the hole centers can be T/2 + T/2 = T apart. The floating bolt can split the difference between the holes. Their combined radial clearance is 8.50 − 8.00 = 0.50 mm.',
    'Use the worst-case floating fastener model. Two identical clearance holes share basic locations. Assume parallel axes and an ideal rigid bolt.');

  number(D.stack(true), 'What equal diametric position tolerance can the stud and clearance hole each receive at MMC?', 0.25,
    'With the stud fixed, the single radial clearance is (8.50 − 8.00) / 2 = 0.25 mm. Worst-case relative offset is T/2 + T/2 = T, so equal diametric tolerances are Ø0.25 each.',
    'Use the worst-case fixed fastener model with parallel axes, matching basic locations and no datum movement.');

  number(D.projection(), 'What diametric position error is needed over the full projection?', 0.22,
    'At height 18 the X offset is 0.020 + 18 × 0.005 = 0.110 mm. It increases monotonically, so the far end governs. The required zone diameter is 0.220, exceeding Ø0.20 at MMC.',
    'At MMC, the projected axis starts at X = +0.020 at the joint. X increases by 0.005 per mm of height. Y is zero throughout.');

  number(D.hole('Ø0 @M','Ø12.0 – 12.4','AXIS OFFSET 0.075 RADIAL'), 'What is the smallest actual diameter that can pass this zero-at-MMC control?', 12.15,
    'The radial offset of 0.075 requires a diametric allowance of 0.150. With zero stated at MMC, all allowance comes from the size departure. 12.00 + 0.15 = 12.15 mm, within the size limits.',
    'Assume a perfectly cylindrical, parallel bore. The datum frame is fixed and there are no other geometric errors.');

  choice(D.hole('Ø0.20 @M','Ø10.0 – 10.3','CMM FIT PASSES  /  GAGE BINDS'), 'A least-squares CMM report passes, but the functional gage binds. What should the team check first?', [
    'Verify the setup and gage, then evaluate the actual surface against the virtual boundary',
    'Increase sampling density and accept if the least-squares axis still passes',
    'Replace the fixed pin with an expanding pin centered on the fitted axis',
    'Use the largest local diameter to maximize the calculated bonus',
    'Refit the datum planes and bore together to minimize the overall residual'
  ], 'A fitted average axis and diameter can conceal local encroachment, lobing or tilt. Confirm calibration, seating and cleanliness. Then reproduce the datum constraints and assess the surface boundary with suitable coverage. Verify size separately.',
    'The pin is intended to simulate the hole’s virtual condition. The CMM program uses a fitted cylinder and reports one diameter.');

  choice(D.pair('aligned','LEFT +0.14  /  RIGHT +0.09'), 'Which common X translation of the zones makes both bores conform?', [
    '+0.03 to +0.04, inclusive',
    '+0.01 to +0.04, inclusive',
    '+0.02 to +0.04, inclusive',
    'Exactly +0.04, with no other feasible setting',
    'No common setting within the available travel'
  ], 'Left allowance is Ø(0.16 + 0.06) = Ø0.22, or 0.11 radial. It needs at least 0.14 − 0.11 = +0.03. Right allowance is Ø0.18, or 0.09 radial, so it permits 0 to +0.18. Intersect both ranges with ±0.04 travel to get +0.03 through +0.04.',
    'Each perfect bore is Ø10.00–10.30 with position Ø0.16 at MMC. Actual diameters are 10.06 left and 10.02 right. One shared datum shift of ±0.04 is available along X. All other deviations are zero.');

  // Additional form and orientation controls, grouped with section 2 by topics.js.
  choice(D.roundness(), 'How does the circularity control apply to this journal?', [
    'Fit two concentric circles to each section and limit their radial separation',
    'Fit one coaxial cylinder pair around the entire length of the journal',
    'Fit circles centered on the datum axis and limit the full indicator movement',
    'Compare the largest and smallest two-point diameters at each station',
    'Find the mean radius in each section and compare those means along the axis'
  ], 'The optimized bounding radii are 8.04 and 8.00. Their difference of 0.04 mm passes 0.05 for this section. A three-lobed section can escape a two-point diameter check.');

  choice(D.wall(), 'What must the highlighted shoulder face fit inside?', [
    'Two parallel planes 0.08 apart, both perpendicular to A',
    'Two parallel planes 0.08 apart free to tilt relative to A',
    'A cylindrical zone of diameter 0.08 oriented normal to A',
    'A pair of lines 0.08 apart fitted separately to each vertical trace',
    'A band of ±0.08 about the nominal horizontal location of the shoulder'
  ], 'The leader points directly at the surface. There is no diameter symbol. The two planes stand square to A and may translate together to contain the entire face.');
  return bank;
})();

// Each explanation corresponds to a specific distractor in the source order.
// The displayed letter changes when the answers are shuffled.
const misconceptions = {
  1:[
    'A derived reference distance would normally appear in parentheses, as in (60).',
    'The title block may govern ordinary untoleranced dimensions. Applying it to the boxed pitch would put an extra tolerance on the ideal layout.',
    'A minimum would permit any larger pitch. This pattern limits departures on both sides of its true centers.',
    'The rectangle describes geometry. A requirement to record inspection results would need separate documentation.'
  ],
  2:[
    'A radius of 0.20 would double the allowed zone to Ø0.40.',
    'A square zone would admit corner points farther than 0.10 from center. The diameter symbol excludes those points.',
    'Two planes would restrict only one component of the offset. This control limits both components together.',
    'Two coaxial cylinders enclose a cylindrical surface in a form check. Here the controlled element is the hole axis.'
  ],
  3:[
    'Putting C second would allow the left edge to establish clocking before the lower edge contacts B.',
    'Seating on B first would let its form determine the initial orientation. The first datum compartment gives that role to A.',
    'A combined best fit can trade an error on B against one on C. The separate compartments give B precedence.',
    'The center bore carries no datum reference in this frame. Using it might conceal translation of the pattern relative to the outer edges.'
  ],
  4:[
    'Applying a general tolerance to a derived value could reject a pattern that meets both position checks.',
    'The boxed 20 and 80 define the true locations. The parentheses distinguish the redundant distance from those boxed values.',
    'Each center may move 0.10 along the pitch direction. Opposite shifts can change the pitch by 0.20.',
    'A reference pitch gives no maximum boundary. It also measures between centers, whereas envelope clearance depends on size.'
  ],
  5:[
    'That combination gives both features the least material and produces the loosest fit.',
    'The pin is at MMC, but enlarging the bore to 12.08 removes material from the surrounding plate.',
    'The bore is at MMC. The 11.94 pin contains the least material allowed.',
    'The midpoints describe neither material extreme. Worst-case clearance comes from the size limits.'
  ],
  6:[
    'Good readings at each cross-section cannot show whether all of those sections fit inside one common cylinder.',
    'At a local size of 10.04 the remaining diametral room to MMC is 0.06. The envelope requires 0.08.',
    'Rejection is appropriate, but some bow is permitted. An enclosing diameter of 10.09 could pass even with all local readings at 10.04.',
    'Rule #1 already limits the combined effect of form and size on this regular feature.'
  ],
  7:[
    'Fixing the opposite face can include a wedge angle between the two faces in the reading.',
    'Individual traces can each be straight on a twisted surface. One pair of planes must enclose the full face.',
    'Thickness variation mixes errors from two faces. Two similarly curved faces can even have constant thickness.',
    'A least-squares fit may put the two extreme points at unequal distances. Doubling one residual can overestimate the minimum width.'
  ],
  8:[
    'One common pair of planes would check flatness across the width as well as along the length.',
    'A median-plane requirement would be associated with a feature of size. This arrow terminates on one surface.',
    'Parallelism to the base would require a datum reference. Here each bounding pair can tilt.',
    'A cylindrical zone would require Ø and an association with the appropriate feature of size.'
  ],
  10:[
    'Location would require additional constraints. A perfectly upright boss can slide across the base and keep the same perpendicularity.',
    'Two planes would leave one tilt direction uncontrolled. The Ø requires a cylindrical zone.',
    'That pair would enclose the outer surface. The frame on the diameter controls the axis.',
    'A variable allowance with decreasing boss size would require a circled M after the tolerance.'
  ],
  11:[
    'The degree symbol belongs to the boxed 30°. The 0.10 is a distance in millimeters.',
    'At 30°, a vertical distance of 0.10 corresponds to only about 0.087 measured normal to the planes.',
    'Independent traces can miss twist across the width. The whole face must fit simultaneously.',
    'Fixing the intercept would impose location. Angularity fixes the slope and allows the pair to float in position.'
  ],
  13:[
    'These are the three motions the flat seat still permits. A block can slide and spin on a frictionless table.',
    'The seat has no stops to resist either horizontal slide. Its separated contacts do resist tipping.',
    'Rotation about Z keeps the planar face seated. Rotation about X or Y would tip it.',
    'Those directions describe a primary plane normal to Y. A is normal to Z.'
  ],
  14:[
    'An axial translation would lift the seating face off A or drive it through the simulator.',
    'Those slides were available after A alone. The centered pilot removes both.',
    'A tilt would break planar contact with A before the pilot could rotate about either in-plane axis.',
    'A round pilot has no unique angular direction. Try turning a washer on a centered pin.'
  ],
  15:[
    'Relocating the origin to C would discard the centering already established by B.',
    'The axial seat is already established by A. Slot flanks act across the seating plane.',
    'A lower-priority feature cannot tilt the pilot out of the orientation established by A.',
    'The pilot already resists radial translation. The slot walls oppose the tangential motion produced by rotation.'
  ],
  16:[
    'Whole-face averaging lets unsupported regions move the reference plane away from the real nest contacts.',
    'The highest peaks might lie between the specified supports and never touch the mating fixture.',
    'A minimum-zone midplane describes the center of a form zone. It can pass straight through the casting.',
    'Averaging loses orientation. Different triples of heights can have the same mean but define different slopes.'
  ],
  17:[
    'A fixed pin may leave clearance. B has no boundary modifier and its simulator must adjust to the part.',
    'An average fit may intersect the actual bore wall or violate the prior seating orientation.',
    'The largest local opening can be off-center relative to a tight section farther down the bore.',
    'Free tilt can admit a larger cylinder than is possible while the part sits on A.'
  ],
  20:[
    'The separate checks admit the corners of a square. This point is inside that square but outside the permitted circle.',
    'The 0.113 value is radial. Its matching limit is the 0.10 radius.',
    'The disposition is right, but adding absolute components measures travel along two legs instead of the straight-line distance.',
    'Using the larger component ignores the displacement along the other axis.'
  ],
  21:[
    'Adding the departure from minimum size assumes an MMC modifier. None appears here.',
    'Adding the departure from maximum size assumes an LMC modifier. None appears here.',
    'A radial error of 0.095 must be compared with a radius of 0.075.',
    'The rejection is right, but 0.075 is the allowable radius. The diametric limit remains 0.15.'
  ],
  24:[
    'That translation would move the datum frame. The setup explicitly fixes it.',
    'The maximum center distance is half the stated diameter, or 0.07.',
    'Each zone must contain its own axis. Two identical offsets do not add into one position error.',
    'Parallel axes can still miss a mating pattern. The datum references control the pattern location as well as its spacing.'
  ],
  28:[
    'Independent increases could let two holes use the same clearance in opposite directions at once.',
    'The 0.04 is center travel of a shared frame. Assigning it as a separate diameter change misses both the direction and the shared constraint.',
    'An expanding pin would force centering and remove the clearance made available by the fixed boundary.',
    'The relevant clearance is between the simulator and the datum bore. It is unrelated to unused size at the controlled holes.'
  ],
  31:[
    'That interval is 0.80 wide, twice the specified total.',
    'That would put the whole band outside the material. No unequal disposition is shown.',
    'That would put the whole band inside the material. The default shares it equally.',
    'That interval is only 0.20 wide. Split the total once.'
  ],
  33:[
    'One three-dimensional pair would impose surface profile over regions between the specified lines.',
    'Independent free fits can hide mislocation relative to A, B and C.',
    'The total band is 0.40 wide. Also, a normal to the cam need not point toward a common center.',
    'A local bump between the sampled points can cross a boundary even when both endpoints pass.'
  ],
  35:[
    'Each individual revolution could pass on a tapered journal while the complete sweep still fails.',
    'The indicator already measures displacement of the surface along the radial probe. The full movement is the reported quantity.',
    'The rejection is right, but the local variations are already included in the full range.',
    'Removing the axial trend can remove precisely the taper or barrel shape that total runout detects.'
  ],
  36:[
    'Combining all radii in one range would also include changes between circles, as in total face runout.',
    'A radial probe on the journal measures the cylindrical surface. The leader identifies the shoulder.',
    'Swapping the controlled feature and the datum changes the rotation axis and the measured result.',
    'A best-fit shoulder plane could absorb face wobble that must be measured relative to A.'
  ],
  37:[
    'The lower segment repeats A only. The upper segment is what ties this pattern to B and C.',
    'Fitting each axis separately would discard the common basic pitch between the zones.',
    'The two segments must both be satisfied. The lower value cannot enlarge the upper zone.',
    'The repeated A also keeps the lower cylindrical zones oriented normal to the seat.'
  ],
  38:[
    'The repeated position symbol starts a new control. A composite frame shares one symbol across both segments.',
    'The lower frame contains only A. Copying B and C into it would impose additional location constraints.',
    'A small floating pattern can fit its tight zones while the pattern as a whole misses the larger fixed zones.',
    'The second frame also holds the two zone centers at their basic spacing.'
  ],
  39:[
    'Thread engagement describes the interior of the insert. The interference risk is above the joint.',
    'The joint is the start of the projection. Centering the interval there would leave its upper half unchecked.',
    'A tilted projection may be close to true position at the far end and outside the zone near the joint.',
    'The projected length is measured from the stated surface. Adding the thread depth would extend this control below its defined start.'
  ],
  41:[
    'A larger bore can make insertion easier even when its local size has become unacceptable.',
    'A locally enlarged region may escape a full-length cylinder check. The local size limits still govern that region.',
    'A Ø9.00 functional pin would consume the specified position allowance. The Ø8.75 pin is correct for the virtual boundary.',
    'An acceptable average cannot cancel an individual local diameter beyond its limit.'
  ],
  42:[
    'That calculation is feasible for one hole at a time. The second needs the same frame to move in the opposite direction.',
    'A zero mean can hide equal and opposite spacing errors. Each axis must fit its own zone.',
    'Each axis needs only 0.03 of favorable movement. The difficulty is the incompatible directions.',
    'For relative spacing add the two radii, 0.05 + 0.05. The greatest pitch error they permit is 0.10.'
  ],
  47:[
    'More points improve coverage, but fitting an average can still hide a small region inside the virtual boundary.',
    'A pin centered on the measured hole would follow location error. A functional pin stays at true position in the datum frame.',
    'A large local diameter can coexist with interference at another depth or angular position.',
    'A joint optimization could move higher-priority datums to improve the bore result and mask the assembly problem.'
  ],
  48:[
    'A +0.01 shift leaves 0.13 at the left bore, more than its available 0.11 radius.',
    'A +0.02 shift leaves 0.12 at the left bore, still 0.01 over its radius.',
    'The +0.04 placement works, but +0.03 also brings the left bore exactly onto its permissible boundary.',
    'Try a +0.03 shift. The residuals become 0.11 and 0.06, both acceptable.'
  ],
  49:[
    'A single cylinder pair couples all sections. Circularity permits each section to find its own center.',
    'Fixing the center on a datum axis can include eccentricity and turn this into a runout check.',
    'Opposite points can stay the same distance apart on a lobed shape that has a substantial roundness error.',
    'A mean radius can mask large peaks and valleys in the same section.'
  ],
  50:[
    'A freely tilting pair can accept a flat wall that leans relative to the base.',
    'The leader points at a face and the frame has no diameter symbol. A cylinder would be suitable for an axis.',
    'A series of individually good lines can still form a twisted wall. The entire face shares a single pair of planes.',
    'The band width would be twice the stated tolerance, and fixing it at a nominal location adds a requirement.'
  ]
};
