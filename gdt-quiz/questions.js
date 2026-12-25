// The first choice is the key. The quiz shuffles the display order independently.
const sections = [
  'Fundamentals', 'Form & orientation', 'Datum systems', 'Position',
  'Material conditions', 'Profile & runout', 'Patterns & gages', 'Assembly & inspection'
];
const questions = (() => {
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

  return bank;
})();
