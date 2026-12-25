// Pair each foundation with an application. Variants above zero are
// reserved for practice. Lengths use hundredths of a millimeter internally.
const topics = (() => {
  const D=Draw, list=[];
  const m=x=>(x/100).toFixed(2);
  const num=(figure,prompt,hundredths,why,context='',places=2)=>({
    figure,prompt,value:Number((hundredths/100).toFixed(places)),why,context,places
  });
  const pick=(figure,prompt,options,key,why,context='')=>({
    figure,prompt,choices:[options[key],...options.filter((_,i)=>i!==key)],why,context
  });
  function topic(name,rule,check,build){
    const id=list.length;
    const section=id<48?Math.floor(id/6):1;
    list.push({id,section,name,rule,check,
      make(n){return build(n,(7*n)%17,n%2===1);}
    });
  }

  // Fundamentals
  topic('Basic dimensions',
    'A box gives a theoretically exact value. Imagine marking ideal hole centers on a transparent overlay fixed to the datums. The centers of the position zones sit on those marks.',
    'Locate the zone centers with the boxed values first. Then test the axes against the geometric control. Adding a title-block tolerance to the boxes would count variation twice.',
    (n,v,reverse)=>{
      const x=16+v,pitch=50+v,fig=D.plate('pitch',x,pitch);
      return reverse?
        num(fig,'What is the smallest allowed horizontal distance between the axes of one row?',pitch*100-20,
          `Each ideal center allows a 0.10 shift toward the other. The minimum pitch is ${pitch} − 0.10 − 0.10 = ${m(pitch*100-20)} mm. The basic pitch itself stays exact.`,
          'The two axes are parallel, Y deviations are zero and the datum frame is fixed.'):
        num(fig,'What basic X coordinate from C locates the right column?',100*(x+pitch),
          `The first center is ${x} from C. Add the basic pitch of ${pitch} to get ${x+pitch} mm. Each position cylinder is centered on that exact layout.`);
    });

  topic('Cylindrical position zones',
    'In a position frame the Ø immediately before the tolerance describes the zone. Picture a cylinder at the true axis. At RFS, the entire controlled axis must stay inside that cylinder. The hole wall has its own size limits.',
    'Slice the cylinder perpendicular to the ideal axis. The center can move by one radius in any direction, with no additional allowance for moving diagonally.',
    (n,v,reverse)=>{
      const r=5+v;
      return num(D.hole('Ø'+m(2*r),'Ø8.0 – 8.2','AXIS PARALLEL TO TRUE POSITION'),
        reverse?'How far apart can two acceptable axis locations be on opposite edges of this zone?':'How far can the axis move from true position in one radial direction?',
        reverse?2*r:r,reverse?`Two opposite edges span the entire diameter, 2 × ${m(r)} = ${m(2*r)} mm. Either individual axis may be only ${m(r)} from center.`:
        `The stated Ø${m(2*r)} is edge to edge. Its radius is ${m(2*r)} / 2 = ${m(r)} mm.`);
    });

  topic('Datum precedence',
    'A datum feature is a physical part surface. Its simulator establishes the ideal reference. With three mutually perpendicular planar features the primary face seats first, the secondary aligns the seated part, and the tertiary removes the last slide.',
    'Read the reference compartments left to right. Letter order carries no priority of its own. Reversing two contacts can change a real inspection result when faces are imperfect.',
    n=>{
      const seq=['ACB','BAC','CAB','CBA','ABC','BCA'][n%6];
      const j=[1,0,2][n%3];
      return pick(D.plate('order',20,60,seq),[
        'Which simulator must seat the part before the other two engage?',
        'Which simulator aligns the part after primary contact and before the final stop?',
        'Which simulator takes out the last free slide?'][j],
        ['Rear face A','Lower edge face B','Left edge face C','A common simulator fitted to B and C together','The central bore on a centering mandrel'],
        'ABC'.indexOf(seq[j]),
        `The frame calls out ${seq.split('').join(' → ')}. Seat ${seq[0]}, align on ${seq[1]} while preserving that seat, then slide into ${seq[2]}. The requested contact is ${seq[j]}.`,
        'This revision uses the three labelled, mutually perpendicular planar faces.');
    });

  topic('Reference dimensions',
    'Parentheses flag information that generally repeats or derives from controlling dimensions. The value helps a machinist plan a setup. It supplies no independent tolerance for accepting the part.',
    'Identify the source dimensions. A measured pitch different from the parenthesized pitch can still pass when each axis stays in its specified position zone.',
    (n,v,reverse)=>{
      const x=17+v,y=49+v;
      const f=D.plate('ref',x,y);
      return reverse?num(f,'How far above the parenthesized pitch can the measured center distance be?',20,
        `Each Ø0.20 position zone allows 0.10 outward. The largest pitch is ${y} + 0.10 + 0.10 = ${m(100*y+20)} mm. The excess is 0.20 mm.`,
        'Only X varies. Assume parallel axes, a fixed datum frame and no other controls.'):
        num(f,`A revision moves only the right column ${v+2} mm farther from C. What reference pitch should replace (${y})?`,100*(y+v+2),
          `The revised right coordinate is ${x+y+v+2}. Subtract the unchanged left coordinate of ${x} to show (${y+v+2}). The two boxed coordinates remain the source of the layout.`);
    });

  topic('Maximum material size',
    'MMC means the feature contains the most material permitted by its size limits. A pin gains material when its outside diameter grows. A bore gains material when less stock is removed and its inside diameter shrinks.',
    'Write the two limits beside each feature and mark the tightest fit. The difference in diameters gives total clearance. Divide by two only for a centered one-sided gap.',
    (n,v,reverse)=>{
      const gap=4+2*v;
      return num(D.sizes(m(1194-gap),m(1200-gap),'12.00','12.08'),
        reverse?'What one-sided gap remains at MMC with the two axes coincident?':'What diametral clearance remains with both features at MMC?',
        reverse?gap/2:gap,`Choose the largest pin and smallest bore. Diametral clearance is 12.00 − ${m(1200-gap)} = ${m(gap)} mm. With centered axes each side gets ${m(gap/2)} mm.`,
        'Consider size alone. Assume perfectly round, coaxial features.');
    });

  topic('Rule #1 envelope',
    'For this regular feature of size, two checks apply together. Each local diameter must be in limits. The full pin must also fit inside a perfect cylinder at the largest permissible diameter. Bow can violate the second check even when every local reading is good.',
    'Imagine sliding a full-length ring over the pin. A short micrometer check cannot establish that fit. Verify that no drawing exception modifies this default boundary.',
    (n,v,reverse)=>{
      const env=reverse?1011+v:1009-v%5;
      return num(D.bowed(false,'10.03',m(env)),
        reverse?'By how much does the enclosing cylinder exceed the Rule #1 boundary?':'How much diametral clearance remains inside the Rule #1 boundary?',
        Math.abs(1010-env),`The pin boundary is Ø10.10. The smallest enclosing cylinder is Ø${m(env)}. The difference is ${m(Math.abs(1010-env))} mm, so the envelope ${reverse?'fails':'passes'}. The local size of 10.03 is in limits.`,
        'This pin has no exception to the envelope rule.');
    });
  // Form and orientation
  topic('Flatness',
    'Two parallel planes bound every point on the face at once. They can shift and tilt together because there is no datum. Flatness is the smallest gap that encloses the whole surface.',
    'A high reading against a fixture can include setup tilt. A least-squares fit minimizes squared residuals, which need not minimize the extreme separation. Use the minimum-zone result for this check.',
    (n,v,reverse)=>{
      const lo=1+v%5,hi=2+v,t=lo+hi,limit=t+3+v%6;
      return num(D.beam('flatness',m(limit),'','',`OPTIMUM   −${m(lo)}  TO  +${m(hi)}`),
        reverse?'How much flatness tolerance remains?':'What flatness value should the inspector report?',
        reverse?limit-t:t,`The free minimum-zone fit gives ${m(hi)} − (−${m(lo)}) = ${m(t)} mm. Against ${m(limit)}, that leaves ${m(limit-t)} mm. The fixed setup includes tilt.`,
        `The drawing gives the residual extremes at the optimum free orientation. With the bottom fixed, the range is ${m(limit+4)}.`);
    });

  topic('Surface straightness',
    'A straightness leader on a surface controls individual line elements in the specified direction. Each element gets its own two parallel bounding lines. Adjacent traces need not share the same slope or vertical position.',
    'Check the worst individual trace. A common envelope over the whole width would evaluate a different requirement. A frame attached to a size dimension could instead control a derived median line.',
    (n,v,reverse)=>{
      const a=3+v,b=a+2+v%3;
      return num(D.beam('straightness',m(a),'','',`TRACES   ${m(a-1)}   ${m(b)}   ${m(a)}`),
        reverse?'By how much does the worst trace exceed its limit?':'What straightness error governs this face?',
        reverse?b-a:b,`The largest independently optimized line zone is ${m(b)} mm. It exceeds the ${m(a)} limit by ${m(b-a)} mm. Good traces cannot compensate for a failed trace.`,
        'The three numbers are minimum widths for individual traces. All other traces are better.');
    });

  topic('Cylindricity',
    'Two coaxial cylinders must contain the entire cylindrical surface. Their common axis can float. The zone width is the radial gap. Uniformly round sections can still produce excessive taper, barrel shape or bow.',
    'For an ideal coaxial taper, subtract the end diameters and halve the difference. On a real journal, inspect intermediate sections too. The worst point can be between the ends.',
    (n,v,reverse)=>{
      const r=4+v,t=r+3+v%5;
      return num(D.taper(m(2000+2*r),m(t)),
        reverse?'What is the largest allowable end diameter if the small end remains Ø20.00?':'How much cylindricity tolerance remains on the stem?',
        reverse?2000+2*t:t-r,`The taper consumes (${m(2000+2*r)} − 20.00) / 2 = ${m(r)} mm, leaving ${m(t-r)} mm. At the limit, the large end may reach 20.00 + 2 × ${m(t)} = ${m(2000+2*t)} mm.`,
        'The surface is an ideal linear taper with perfectly round coaxial sections. Consider this control alone.');
    });

  topic('Axis perpendicularity',
    'A diameter symbol in the perpendicularity frame specifies a cylindrical zone normal to A. The cylinder can translate sideways to enclose the axis. It cannot tip to follow the part. Perpendicularity alone leaves the location free.',
    'For a straight tilted axis, center the zone halfway between its projected endpoints. Each deviates by half their separation. The diameter required equals the full endpoint separation.',
    (n,v,reverse)=>{
      const x=8+v,span=4+v;
      return num(D.pin('Ø'+m(span+4)),reverse?'Where in X should the smallest perpendicular zone be centered?':'What minimum zone diameter encloses this axis?',
        reverse?x+span/2:span,`Center halfway between X = ${m(x)} and X = ${m(x+span)}, at ${m(x+span/2)} mm. The two ends are equally far away. The required diameter is ${m(x+span)} − ${m(x)} = ${m(span)} mm.`,
        `The straight axis runs from X = ${m(x)} to X = ${m(x+span)} with constant Y. Coordinates use a machine origin on A.`,3);
    });

  topic('Angularity',
    'The boxed angle fixes the orientation of the two bounding planes to A. Angularity is a linear tolerance measured along the normal to those planes. They can slide together without changing that angle.',
    'Use the full range of normal readings. A uniform offset moves the zone without making it thicker. A fitted angle can hide a local high spot.',
    (n,v,reverse)=>{
      const lo=2+v,span=3+v%7;
      return num(D.wedge(),reverse?'What is the largest allowable upper reading if the lower reading stays fixed?':'What angularity error does the inclined face show?',
        reverse?lo+10:span,`The range normal to the basic slope is ${m(lo+span)} − ${m(lo)} = ${m(span)} mm. The limit is 0.10, so the upper reading could reach ${m(lo+10)} mm with this lower extreme.`,
        `Normal readings relative to a plane at the basic angle range from +${m(lo)} to +${m(lo+span)} mm. The in-plane direction is fixed by the setup.`);
    });

  topic('Surface parallelism',
    'The primary datum plane fixes the orientation of both zone planes. Translate this parallel pair only in the normal direction until it just encloses the face. Both tilt relative to A and local waviness use the available gap.',
    'Subtract minimum height from maximum height in the established datum frame. Re-leveling the face being checked would remove real orientation error.',
    (n,v,reverse)=>{
      const base=2400+v,h=3+v,t=h+2+v%4;
      return num(D.beam('parallelism',m(t),'A','',`HEIGHTS ${m(base)} TO ${m(base+h)}`),
        reverse?'How much higher can the peak rise if the low point stays fixed?':'What is the highest permitted peak reading at this measured low point?',
        reverse?t-h:base+t,`The highest permitted reading is ${m(base)} + ${m(t)} = ${m(base+t)} mm. Compared with the measured peak ${m(base+h)}, this leaves ${m(t-h)} mm.`,
        'The indicated extremes are measured normal to A. Consider parallelism alone.');
    });
  // Datum systems
  topic('Planar restraint',
    'A rigid body has six independent motions. On the XY seat, three separated contacts constrain Z and tipping about X and Y. The two contacts against B then constrain Y and turning about Z. The end stop C constrains the last X slide.',
    'Trace one possible translation or rotation at a time. A simulator removes a motion only if the motion would break the intended contact. Do not credit friction as a locating feature.',
    n=>{
      const cases=[
        ['A and B are seated. Which motion remains before C engages?',0,'The part can slide along the intersection of A and B until it touches C.'],
        ['Release B and C while keeping A seated. Which motions become available?',1,'A supports the part but does not keep it from sliding or spinning on the table.'],
        ['Starting with only A seated, which additional motions does B remove?',2,'The two B contacts block Y displacement and yaw while permitting an X slide.'],
        ['With all three faces engaged, which motions are left unconstrained?',3,'Three, two and one independent contacts account for all six motions.'],
        ['With only A engaged, which motions are constrained?',4,'The XY support blocks vertical motion and the two tipping rotations.']
      ];
      const [prompt,key,why]=cases[n%cases.length];
      return pick(D.fixture(),prompt,['X translation only','X and Y translations plus rotation about Z','Y translation and rotation about Z','No remaining degrees of freedom','Z translation and rotations about X and Y'],key,why,
        'Use the axes shown. Contacts are rigid and frictionless, and the part maintains contact with each engaged simulator.');
    });

  topic('Plane and pilot bore',
    'A seating plane establishes height and resists two tilts. A round pilot fitted normal to the plane locates the center in two directions. Every orientation about its axis presents the same bore to the simulator, leaving rotation free.',
    'Imagine turning the flange while it stays on the pilot. The bore remains centered, but bolt holes sweep arcs. A key or slot can supply the missing clocking constraint.',
    (n,v,reverse)=>{
      if(reverse){
        const cases=[
          ['A pin fits the central pilot but the bolt pattern can still turn. What additional fixture contact would remove that motion?',
            ['A tangential stop on an off-axis feature','A second support under the seating face','A longer mandrel in the circular pilot','A second concentric step on the same cylindrical locator','An axial stop at the end of the pilot'],
            'An off-axis tangential contact has a moment arm about B. Additional axial or concentric contacts give the flange no unique angle.'],
          ['An inspection program rotates the entire pattern about B after A and B are established. When is this allowed?',
            ['When rotation is free and one common angle satisfies the complete pattern','When each bore can be rotated separately to its closest angle','Only when the pilot has diametral clearance at MMB','Only when the program also translates the pilot center','When the fitted pattern center is substituted for B'],
            'The plane and centered round pilot leave a single rotation. One rigid rotation can serve the pattern. Independent rotations would change hole-to-hole relationships.'],
          ['A fixture uses a perfectly centered, frictionless pilot. How can a technician tell whether it still needs a clocking stop?',
            ['Try turning the flange about the pilot while keeping the seat and center contacts','Check whether it can lift away from the seat','Check whether the pilot can move sideways inside the bore','Measure how far the mounting face can tip about a diameter','Check the cylinder depth along the pilot axis'],
            'Rotation around the pilot preserves both the seating plane and the center. A frictionless round pilot cannot resist that motion by itself.']
        ];
        const [prompt,options,why]=cases[((n-1)/2)%cases.length];
        return pick(D.pilot(),prompt,options,0,why,'A is primary. The round bore B is secondary at RMB. No other datum is specified.');
      }
      const r=20+v,arc=3+v;
      return num(D.pilot(),'How far along its arc does a point at the outer radius move?',
        2*arc,
        `The centered pilot permits pure rotation. Arc length equals radius × angle in radians. The radii are ${r} and ${2*r}, so the outer travel is twice the inner travel. They are ${m(arc)} and ${m(2*arc)} mm.`,
        `A and B at RMB stay seated. The flange turns freely about B. Marks lie at radii ${r} and ${2*r}. The ${reverse?'outer':'inner'} mark travels ${m(reverse?2*arc:arc)} mm along its arc.`);
    });

  topic('Slot clocking',
    'Once the face and pilot locate the flange, the slot flanks supply a tangential constraint. A radial slot runs toward the pilot. Its width direction lies across that radial line and resists a turn about the pilot.',
    'Resolve contact forces across the slot, then imagine a small rotation. Pushing along the slot toward the pilot produces no clocking moment. Keep the pilot centered while evaluating the flanks.',
    n=>{
      const data=[
        ['Which direction should a width simulator expand to clock the flange?',0,'The slot length is X, so its opposing faces are separated along Y.'],
        ['Which direction can a key slide within this slot without pushing either flank?',1,'Motion along X follows the length of the slot. The two Y-normal walls carry the clocking load.'],
        ['Which contact pair best reproduces the tertiary slot reference?',2,'The mating width engages the opposing flanks. The rounded end need not touch.'],
        ['What feature fixes the origin in the seating plane while C engages?',3,'The earlier pilot has already located X and Y. Maintain that centering when engaging C.'],
        ['Which motion is removed when a centered flange seats against the slot flanks?',4,'Tangential movement at the slot corresponds to rotation about the centered pilot.']
      ][n%5];
      const opts=n%5<2?['Along Y in the plane of the flange','Along X in the plane of the flange','Normal to the seating face','Along the line at 45° between X and Y','Along the diagonal normal to the rounded end at 45° below X']:
        n%5===4?['Translation along the pilot axis','Translation across the slot width','Rotation about the radial slot centerline','Translation along the length of the slot','Rotation about the pilot axis']:
        ['The seating face A','The slot’s rounded end','The two long slot walls','The central pilot B','The bolt circle as a pattern'];
      return pick(D.pilot(true),data[0],opts,data[1],data[2],'A is seated and B is centered at RMB. The radial slot runs along X. Y is in the seating plane.');
    });

  topic('Datum targets',
    'A target symbol specifies a limited point, line or area to contact. A1, A2 and A3 identify three locations on one datum feature. Three noncollinear point contacts establish a plane even if the intervening cast surface is uneven.',
    'Reproduce the specified locations. A casting peak away from a target should not prop up the part. If a contact is misplaced, correct the fixture before trusting a downstream measurement.',
    n=>{
      const cases=[
        ['A casting rib touches the fixture before A2 seats. What restores the specified setup?', 'Relieve the fixture under the rib and retain all three target contacts','The extra contact can tip the part. Clear the interfering fixture area and verify seating on A1, A2 and A3.'],
        ['A revised nest puts all three A contacts on a single straight line. What is the resulting issue?', 'The casting can rock about that line','A line leaves rotation around itself unconstrained. A third contact off that line is needed to establish a stable plane.'],
        ['A1 and A2 stay seated but the contact at A3 is too high. What happens to the supported face?', 'The face tips about the line through A1 and A2','The two unchanged points form a hinge line. Raising the third support changes orientation, so recheck downstream heights.'],
        ['A replacement support sits beside the rough patch marked A1. What should the inspector do?', 'Move the support to the basic A1 location and verify contact','The target locations determine the reference. An adjacent smooth area can establish a different plane.']
      ];
      const i=n%cases.length,[prompt,correct,why]=cases[i];
      return pick(D.fixture(true),prompt,[correct,...(i===0||i===3?
        ['Use the three highest peaks on the casting','Fit a plane to the whole face and reset the fixture to it','Use just the other two target points to define A','Shift all contacts equally to preserve their relative spacing']:
        ['Only a uniform height offset can result','The support constrains all three rotations about the machine axes','Only in-plane centering changes','The plane remains fixed because two supports already set it'])],0,why,'A is established by the specified point targets on a rigid casting.');
    });

  topic('Datum bore at RMB',
    'Regardless of material boundary means the simulator adjusts to the actual datum feature. For a simple bore secondary to a plane, expand a perfect cylinder inside the bore while keeping its axis normal to the established plane.',
    'A free inscribed cylinder might tilt to become larger. A least-squares fit may intersect material. Use the largest contained cylinder consistent with the higher-priority constraints.',
    (n,v,reverse)=>{
      const b=2002+v,extra=2+v%5;
      return num(D.pilot(false,'rmb'),reverse?'How much diameter would be incorrectly gained by fitting the bore before seating A?':'What diameter should the RMB simulator take after A is established?',
        reverse?extra:b,`After A is set, the constrained cylinder reaches Ø${m(b)}. Allowing tilt gives Ø${m(b+extra)}, a difference of ${m(extra)} mm. The constrained result represents B in this setup.`,
        `The maximum inscribed cylinder is Ø${m(b+extra)} with tilt free and Ø${m(b)} with the axis perpendicular to A. The least-squares diameter is ${m(b+extra+2)}.`);
    });

  topic('Datum clearance at MMB',
    'A circled M after a datum letter specifies a fixed maximum material boundary simulator. When a perfect bore is larger than its pin, its center may move inside a disk. The disk diameter equals the diametral clearance.',
    'Start with the centers coincident. Only half the gap is available in a single direction. Moving from one extreme to the opposite one uses the whole gap. Check any other datum constraints too.',
    (n,v,reverse)=>{
      const r=2+v;
      return num(D.pilot(false,'shift',m(2000+2*r)),reverse?'What is the maximum center displacement from the centered position?':'What is the full travel from contact on one side to contact on the other?',
        reverse?r:2*r,`Subtract 20.00 from ${m(2000+2*r)}. The full travel is ${m(2*r)} mm. The centered position is midway between the stops, giving ${m(r)} mm to either side.`,
        'Assume a perfect bore, a fixed cylindrical simulator and no other limit on translation.');
    });
  // Position
  topic('Diametric position error',
    'The basic X and Y coordinates define the true axis. In a normal section, the measured offset vector is the hypotenuse of a right triangle. That length goes from the ideal center to the actual axis. A diameter report spans twice that length.',
    'Compare radius with radius or diameter with diameter. If the report already gives a diametric position value, doubling it again would reject some good parts.',
    (n,v,reverse)=>{
      const k=2+v;
      return num(D.offset('+'+m(3*k),'+'+m(4*k),'Ø'+m(12*k)),
        reverse?'What is the radial displacement before conversion to a diametric report?':'How much diametric position tolerance remains?',
        reverse?5*k:2*k,`√(${m(3*k)}² + ${m(4*k)}²) = ${m(5*k)} mm radial. Double it to get Ø${m(10*k)}. Subtract that from Ø${m(12*k)} to leave ${m(2*k)} mm of diametric tolerance.`,
        'The axis is parallel to the true axis with constant X and Y departures.');
    });

  topic('Circular versus coordinate limits',
    'A cylindrical position zone cuts a circle in a normal section. Separate X and Y limits instead produce a square. The corners of that square are farther from the center than any point on the circle.',
    'A part at the X limit must have zero Y error. For two nonzero errors combine the components first. The larger individual component alone understates the radial distance.',
    (n,v,reverse)=>{
      const k=2+v;
      return num(D.offset('+'+m(4*k),'+'+m(3*k),'Ø'+m(8*k)),
        reverse?'By how much does the actual radial offset exceed the zone radius?':'How much must the position tolerance diameter increase to just accept this offset?',
        reverse?k:2*k,`The specified radius is ${m(4*k)}. Combining X and Y gives √(${m(4*k)}² + ${m(3*k)}²) = ${m(5*k)} mm. The radial excess is ${m(k)} and the diametric shortfall is ${m(2*k)} mm.`,
        'Both coordinates pass a separate check at ±half the stated diameter. The bore is parallel and the frame is fixed.');
    });

  topic('Position at RFS',
    'With no material modifier after the position tolerance, the specified zone stays the same size throughout the allowed size range. The actual diameter can change the fit in an assembly while the drawing still requires the same positional accuracy.',
    'Read the feature tolerance compartment separately from the datum compartments. Check hole size and position individually. An unused size allowance cannot pay for excess RFS error.',
    (n,v,reverse)=>{
      const r=6+v,excess=2+v%6;
      return num(D.hole('Ø'+m(2*r),'Ø10.0 – 10.3',`ACTUAL Ø${m(1010+v)}  /  ERROR Ø${m(2*r+excess)}`),
        reverse?'How far must the parallel axis move radially toward true position to just pass?':'By how much does the reported diametric error exceed the limit?',
        reverse?excess/2:excess,`RFS keeps the diameter at ${m(2*r)} even at the measured bore size. Subtract ${m(2*r)} from ${m(2*r+excess)} to find a diametric excess of ${m(excess)} mm. Half that, ${m(excess/2)} mm, is the needed center correction.`,
        'The frame is fixed and the reported error is diametric.',3);
    });

  topic('Tilt through a bore',
    'Position controls the full axis over the controlled length. The allowed cylinder is fixed at true position. A tilted axis can cross the ideal axis near the middle yet fall outside the zone at an end.',
    'For a straight axis between two endpoints, calculate radial distance at each end and keep the larger. Using the difference between endpoints would measure a tilt span and lose the location information.',
    (n,v,reverse)=>{
      const big=10+v,small=1+v%7;
      return num(D.tilt(m(reverse?small:big),m(reverse?big:small)),
        reverse?'What radial correction does the worst end need to reach the zone boundary?':'How much larger must the zone diameter be to contain the full axis?',
        reverse?big-8:2*big-16,`The greatest absolute X departure is ${m(big)} mm and Y is zero. The available radius is 0.08. The excess is ${m(big-8)} radial or ${m(2*big-16)} diametric. Check the ${reverse?'bottom':'top'} end.`,
        'The straight axis has the indicated end deviations with a fixed datum frame.');
    });

  topic('Remaining coordinate allowance',
    'At the edge of a circular zone the squared X and Y departures add to the squared radius. Spending some of the radius in X leaves a chord across the circle for possible Y positions.',
    'Start with half the diameter and subtract squared lengths before taking the square root. A negative quantity under the root means the known coordinate already exceeds the radius.',
    (n,v,reverse)=>{
      const k=1+v;
      return num(D.offset('+'+m(3*k),'?','Ø'+m(10*k)),
        reverse?'What is the total span from the most negative to the most positive acceptable Y?':'With X fixed, how large may the positive Y error be?',
        reverse?8*k:4*k,`Radius = ${m(5*k)}. The boundary lies at Y = ±√(${m(5*k)}² − ${m(3*k)}²) = ±${m(4*k)} mm. The full Y span is ${m(8*k)} mm.`,
        'Assume no tilt or datum mobility.');
    });

  topic('Pattern location',
    'A single position control tied to a fixed datum frame locates each zone at its own basic coordinates. Translating every hole together can preserve perfect pitch while displacing the entire pattern relative to the mating part.',
    'Check location after establishing the datums. A best fit of the holes to one another can conceal a common translation. Use the worst individual result rather than adding the holes’ errors.',
    (n,v,reverse)=>{
      const x=10+v,limit=4+v%6;
      return num(D.pair('aligned',`BOTH +${m(x)}  /  LIMIT Ø${m(2*limit)}`),
        reverse?'How far must the machining origin shift toward nominal to bring both bores just inside the limit?':'What is the smallest position zone diameter that would accept both bores?',
        reverse?x-limit:2*x,`The two identical offsets require Ø${m(2*x)} each. The allowed radius is ${m(limit)}. The pattern must move back by ${m(x)} − ${m(limit)} = ${m(x-limit)} mm to reach the boundary.`,
        'Both offsets are along X. A single RFS position control uses a fixed frame. The axes have zero tilt and Y error.');
    });

  // Material conditions
  topic('MMC bonus tolerance',
    'At MMC the stated tolerance applies at the size containing most material. A hole that gets larger, or a pin that gets smaller, can accommodate more geometric deviation while preserving the same worst-case mating boundary.',
    'For these perfect cylinders the departure from MMC is a diametral amount. Add it once to the specified diameter. If you need a center offset, divide the total by two at the end.',
    (n,v,reverse)=>{
      const bonus=4+2*v,base=8+2*(v%5),size=reverse?1200-bonus:1200+bonus;
      return num(D.hole('Ø'+m(base)+' @M',reverse?'Ø11.6 – 12.0':'Ø12.0 – 12.4','ACTUAL Ø'+m(size),reverse),
        reverse?'How far radially may this stud axis depart from true position?':'How much additional diametric tolerance comes from this bore size?',
        reverse?(base+bonus)/2:bonus,`The ${reverse?'external stud shrank':'bore grew'} by ${m(bonus)} from Ø12.00 MMC. Add ${m(bonus)} to ${m(base)} for Ø${m(base+bonus)} total. That permits ${m((base+bonus)/2)} mm of center offset.`,
        'Assume a perfect cylinder, parallel axes and no datum movement.');
    });

  topic('External virtual condition',
    'The virtual condition is a constant boundary combining size and geometry. An external pin displaced to one side sweeps an outer envelope. Two radii of displacement add one geometric tolerance diameter to the largest pin.',
    'Picture the smallest perfectly located receiving ring. As the pin gets smaller, the permitted displacement can grow while the outer boundary stays fixed.',
    (n,v,reverse)=>{
      const t=6+v,vc=800+t;
      return num(D.hole('Ø'+m(t)+' @M','Ø7.7 – 8.0','ACTUAL Ø7.84',true),
        reverse?'What minimum theoretical ring diameter clears the external virtual boundary?':'How much diametral space lies between the actual stud size and its virtual boundary?',
        reverse?vc:vc-784,`Add ${m(t)} at MMC to 8.00 to obtain Ø${m(vc)}. The difference between that diameter and 7.84 is ${m(vc-784)} mm. It includes both the stated tolerance and size departure.`,
        'Use the ideal full-form boundary without gage wear or manufacturing allowances.');
    });

  topic('LMC and wall protection',
    'A hole leaves the least material at its largest permitted diameter. LMC position control limits how far the hole can cut into the surrounding wall. As the bore shrinks, its center can move farther without removing material beyond that outer boundary.',
    'Identify which side of the feature must retain material. For a hole at LMC, add the position tolerance to the largest diameter to find the outer boundary, then subtract the actual diameter to get available tolerance.',
    (n,v,reverse)=>{
      const bonus=4+v,t=12+v;
      return num(D.hole('Ø'+m(t)+' @L','Ø6.0 – 6.4','ACTUAL Ø'+m(640-bonus)),
        reverse?'What is the constant outer boundary diameter protecting the wall?':'What maximum radial center offset preserves the wall boundary?',
        reverse?640+t:(bonus+t)/2,`The LMC limit is Ø6.40. The outer boundary is 6.40 + ${m(t)} = ${m(640+t)} mm. Subtract the actual Ø${m(640-bonus)}, then halve the result for ${m((t+bonus)/2)} mm radial movement.`,
        'The bore is perfect and parallel. There is no datum shift.');
    });
  topic('Shared datum movement',
    'A fixed datum pin can leave clearance. Moving the part within this clearance moves every zone in the frame together. One placement must satisfy all the holes that belong to a simultaneous requirement.',
    'Draw each allowable shift interval on the same axis. Include the simulator limits, then keep only the overlap. A different optimum for each hole would amount to changing the setup between measurements.',
    (n,v,reverse)=>{
      const r=4+v,a=r+8-v%3,b=a-2;
      return num(D.pilot(false,'shift',m(2000+2*r)),reverse?'After using the largest helpful X shift, what radial error remains on the worse hole?':'What minimum common positive X shift gets both holes inside their zones?',
        reverse?a-r:a-10,`The larger error is ${m(a)}. Its zone radius is 0.10, so at least ${m(a-10)} positive shift is required. The pin permits up to ${m(r)}. Using all of it leaves ${m(a-r)} and ${m(b-r)} mm, both within 0.10.`,
        `Two bolt holes have X errors +${m(a)} and +${m(b)}. Only common X translation is available. The other holes accept all allowed placements. Y and tilt errors are zero.`);
    });

  topic('Bonus and datum shift',
    'Circled M beside the geometric tolerance and circled M beside a datum letter act on different things. The former may enlarge an individual position zone. The latter may allow the entire frame to move within simulator clearance.',
    'Calculate the controlled hole’s zone radius first. Subtract it from the measured radial offset to find any remaining demand on the frame. Check that shift against the other features before accepting.',
    (n,v,reverse)=>{
      const b=2+v%6,r=7+b,s=2+v,x=r+s;
      return num(D.offset('+'+m(x),'0.00','Ø0.14 @M',`BORE Ø${m(800+2*b)}  /  MMC Ø8.00`),
        reverse?'How much permitted travel remains after applying the minimum helpful X shift?':'How much common X translation is needed after including bonus tolerance?',
        reverse?b:s,`The Ø${m(2*b)} size departure gives Ø${m(2*r)} total or ${m(r)} radius. The required shift is ${m(x)} − ${m(r)} = ${m(s)} mm. Out of ${m(s+b)} available, ${m(b)} remains.`,
        `Datum B permits up to ${m(s+b)} positive X movement. All other features permit that travel. The bore is perfect and parallel.`);
    });

  topic('Derived median line straightness',
    'A straightness frame attached to the size dimension with Ø and circled M controls the derived median line through a cylindrical zone. This application allows a modified outer boundary at MMC for an external pin.',
    'Add the stated straightness diameter to the largest pin diameter. Local size limits still apply. Straightness applied directly to a surface line uses a different zone and does not create this same boundary.',
    (n,v,reverse)=>{
      const t=3+v;
      return num(D.bowed(true,undefined,undefined,m(t)),
        reverse?'What constant external boundary diameter applies to this pin?':'How far in diameter may the outer boundary extend beyond a 10.04 local size?',
        reverse?1010+t:6+t,`The boundary is Ø10.10 + ${m(t)} = Ø${m(1010+t)}. Subtracting 10.04 gives ${m(6+t)} mm of diametral difference. Always check the local limits separately.`);
    });

  // Profile and runout
  topic('Surface profile',
    'Imagine offsetting every point on the ideal surface in both normal directions. With equal disposition the stated tolerance splits evenly. Where the face curves the normal turns with it. The entire actual surface must lie between the boundaries.',
    'Compare signed deviations with each side of the zone. A small peak-to-valley spread can still fail if the entire surface is displaced outside a fixed boundary.',
    (n,v,reverse)=>{
      const r=10+v,b=3+v%7;
      return num(D.profile('equal',m(2*r)),reverse?'How much additional total profile width would be needed with equal disposition?':'How far outside the profile zone is the worst point?',
        reverse?2*b:b,`The zone reaches ±${m(r)}. The outward point lies ${m(b)} mm beyond the positive side. Increasing an equally disposed zone by ${m(2*b)} mm adds ${m(b)} on each side.`,
        `The surface extremes are −${m(r-2)} and +${m(r+b)} normal to the true profile. The datum frame is fixed.`);
    });

  topic('Unequal profile',
    'For an external surface, circled U identifies the portion of the total zone in the direction that adds material. The first value remains the total width. The remainder extends into the material.',
    'Sketch a normal with positive outward. Mark the outward limit first, then move inward by the full width to find the negative limit. The U value itself is not a shift of the zone center.',
    (n,v,reverse)=>{
      const out=6+v,width=42+2*v;
      return num(D.profile('unequal',m(width),m(out)),reverse?'How far inward is the center of the tolerance band from the true profile?':'How much farther can this point move inward before reaching the boundary?',
        reverse?width/2-out:width-out-20,`The limits are +${m(out)} and −${m(width-out)} because ${m(width)} − ${m(out)} = ${m(width-out)}. Their midpoint lies ${m(width/2-out)} mm inward. A point 0.20 inward has ${m(width-out-20)} mm left.`,
        'Material is below the external surface. The measured point lies 0.20 inward along the normal. Give a positive magnitude.');
    });

  topic('Line profile',
    'An open arc calls for a profile zone in a specified cross-section. The two boundary curves follow the theoretical line. Each specified section has to pass while preserving the stated datum constraints.',
    'Check each section against its own two limits. Do not re-center a datum-located curve on the measured trace. A missing section cannot be justified by averaging two nearby good traces.',
    (n,v,reverse)=>{
      const r=12+v,e=2+v%8;
      return num(D.profile('line',m(2*r)),reverse?'What minimum equally disposed line profile width covers every specified section?':'How far does the failing section extend beyond its nearest boundary?',
        reverse?2*(r+e):e,`The limits are ±${m(r)} in every specified plane. The second section reaches −${m(r+e)}, exceeding the inward limit by ${m(e)} mm. A total width of ${m(2*(r+e))} mm would be required.`,
        `The worst signed deviations in the three specified sections are +${m(r-3)}, −${m(r+e)} and +${m(r-1)}. The datum frame is fixed.`);
    });

  function sweep(n,v,reverse){
    const a=1+v%3,b=2+v%4;
    return num(D.runout('circular',`LOW −${m(a)}  /  HIGH +${m(b)}`),
      reverse?'With the low point fixed, what maximum positive reading would just meet the limit?':'What full indicator movement occurs at this station?',
      reverse?5-a:a+b,`One turn spans ${m(b)} − (−${m(a)}) = ${m(a+b)} mm. The maximum high reading for a 0.05 range is −${m(a)} + 0.05 = +${m(5-a)} mm.`,
      'Hold the probe at one axial station and rotate around A.');
  }
  topic('Circular runout',
    'Rotate the part about the datum axis with a radial probe at one fixed station. The variation is the full change in indicator readings around that circle. Both out-of-roundness and offset from the datum axis can contribute.',
    'Subtract the lowest reading from the highest. A negative low increases the range. Halving the reading can give eccentricity for a perfect circle, but the tolerance limits full movement.',
    sweep);

  topic('Total radial runout',
    'Total runout uses one pair of coaxial bounding cylinders centered on the datum axis. As the part rotates, sweep the probe along the entire journal with one common zero. Axial changes in radius count too.',
    'Use the global maximum minus global minimum, even if they occur at different stations. Resetting the zero at each station can conceal taper or a barrel shape.',
    (n,v,reverse)=>{
      const a=2+v%5,b=4+v;
      return num(D.runout('total',`FULL SWEEP   −${m(a)} TO +${m(b)}`),
        reverse?'By how much does the total runout exceed its limit?':'What total runout should appear on the report?',
        reverse?a+b-5:a+b,`The common range is ${m(b)} − (−${m(a)}) = ${m(a+b)} mm. It exceeds 0.05 by ${m(a+b-5)} mm, even though individual circles pass.`,
        'The extremes occur at different stations. Individual circular ranges are at most 0.03.');
    });

  topic('Face runout',
    'For circular runout of a shoulder normal to the axis, the probe moves axially. Each revolution at a fixed radius produces a separate reading range. Repeat at other radii without combining their different mean heights.',
    'Compare the largest individual range with the limit. The global range across every radius would answer a total face runout question.',
    (n,v,reverse)=>{
      const base=8+v,range=3+v%7;
      return num(D.runout('face',`INNER 0.00…0.02  /  OUTER ${m(base)}…${m(base+range)}`),
        reverse?'How much would combining all radii overstate the governing circular runout?':'Which numerical circular runout value governs the face?',
        reverse?base:range,`Inner movement is 0.02. Outer movement is ${m(base+range)} − ${m(base)} = ${m(range)} mm and governs. Combining the two stations would give ${m(base+range)}, an overstatement of ${m(base)} mm.`,
        'Both stations use a common zero. All other radii have smaller individual ranges.');
    });
  // Patterns and gaging
  topic('Composite position',
    'One position symbol spans two segments. The upper pattern locates the holes from the datums. The lower zones keep their basic relationship to each other. With only A repeated, their framework can translate and turn in the seating plane while staying normal to A.',
    'Check both segments. In a pure pitch error, shifting the lower framework midway distributes half the error to each hole. A common pattern translation affects the upper requirement but does not change pitch.',
    (n,v,reverse)=>{
      const t=6+2*v,err=t+4+2*(v%4);
      return num(D.pair('composite','',m(t)),reverse?'What radial offset remains at each hole after optimally centering the lower framework?':'How far above the maximum permitted pitch is the measured pitch?',
        reverse?err/2:err-t,`Pitch error is ${m(err)}. The best common shift splits this equally, leaving ${m(err/2)} mm per hole against radius ${m(t/2)}. Maximum pitch is 60 + ${m(t)}, so the excess is ${m(err-t)} mm.`,
        `The axes are parallel to the datum normal, the upper segment passes and the measured center distance is ${m(6000+err)} mm.`);
    });

  topic('Separate position frames',
    'Two position symbols establish two distinct requirements. Read all the datums in each frame independently. In the second frame, A sets orientation and a secondary planar B can also fix distance from B. Only the indicated constraints apply.',
    'Do not transfer C into a frame that omits C. A separate lower frame referencing B can fix location normal to B. In a composite lower segment a repeated B would constrain rotation instead.',
    (n,v,reverse)=>{
      const r=3+v,d=r+2+v%6;
      return num(D.pair('single','',m(2*r),'A|B'),reverse?'By how much does each axis exceed the second zone radius?':'What is the maximum common displacement normal to B allowed by the second frame?',
        reverse?d-r:r,`The second position symbol gives its own location control from B. The permitted displacement normal to B is ${m(2*r)} / 2 = ${m(r)} mm. The observed ${m(d)} exceeds that by ${m(d-r)} mm. Movement along B cannot correct it.`,
        `Both holes are ${m(d)} farther from B than their basic locations. Pitch is perfect, axes are normal to A, and the upper frame passes. The second frame references A and B.`);
    });

  topic('Projected zone extent',
    'A projecting fastener can collide with a mating hole even if its location at the joint looks good. The circled P and height extend the check from the designated surface into the space the fastener will occupy.',
    'Mark the start and end of the projected interval relative to the joint. A depth below the joint lies outside that interval. Apply the projected control over the entire specified height.',
    (n,v,reverse)=>{
      const h=14+v,d=3+v%6;
      return num(D.projection(h),reverse?'What projected length remains above this section?':'At what machine Z does the projected zone end?',
        100*(reverse?h-d:100+v+h),`The zone starts at A, Z = ${100+v}. Adding ${h} gives Z = ${100+v+h} mm. A section ${d} above A has ${h-d} mm of projection remaining. Thread depth below A is irrelevant to these endpoints.`,
        `The joint is at machine Z = ${100+v} mm. Projection is in positive Z. The inspection section is ${d} mm above the joint. The insert is 12 mm deep.`,0);
    });

  topic('Functional gage pin',
    'A perfect pin fixed at true position represents the internal virtual condition. At hole MMC, the center may be displaced by half the stated diameter tolerance. That displacement consumes twice its value in pin diameter.',
    'Subtract the stated diametric tolerance from the smallest bore. Moving to a larger actual bore adds allowable position error while the theoretical fixed pin stays the same size.',
    (n,v,reverse)=>{
      const t=9+v,g=900-t;
      return num(D.hole('Ø'+m(t)+' @M','Ø9.0 – 9.3','TRIAL BORE Ø9.20'),
        reverse?'What radial gap would this ideal pin have in the centered trial bore?':'What pin diameter represents the fixed virtual boundary for this tolerance?',
        reverse?(920-g)/2:g,`MMC is Ø9.00. Subtract ${m(t)} to obtain a fixed pin of Ø${m(g)}. In the centered trial bore the one-sided gap is (9.20 − ${m(g)}) / 2 = ${m((920-g)/2)} mm.`,
        'Assume a perfectly cylindrical trial bore. Ignore gage wear and manufacturing allowances.',3);
    });

  topic('Gage and local size',
    'The functional pin represents a boundary the bore must clear. A pin that goes through cannot establish a maximum local diameter. It can even fit some holes whose local sizes are below the minimum size limit.',
    'Treat gage engagement and the local size check as separate requirements. Check measured extremes against both limits even when the assembly test is successful.',
    (n,v,reverse)=>{
      const d=1+v,local=reverse?900-d:930+d;
      return num(D.hole('Ø0.25 @M','Ø9.0 – 9.3',`PIN ENTERS  /  LOCAL Ø${m(local)}`),
        reverse?'By how much is the local size below the minimum despite pin entry?':'By how much is the upper size limit exceeded despite pin entry?',
        d,`The Ø8.75 functional pin is smaller than this local opening. Compare Ø${m(local)} separately with the ${reverse?'lower 9.00':'upper 9.30'} limit. The deviation is ${m(d)} mm, which requires rejection.`,
        'The reading is a verified local diameter. Report a positive magnitude.');
    });

  topic('Conflicting shift directions',
    'A common frame has one signed translation at a time. Shifting toward a hole displaced in positive X helps that hole but makes the error at a hole displaced in negative X larger. Relative spacing cannot change under translation.',
    'For each hole write its acceptable interval as measured X minus radius through measured X plus radius. If those intervals do not intersect, increasing the available shared travel cannot fix the spacing.',
    (n,v,reverse)=>{
      const x=7+v,y=x+2;
      return num(D.pair('shift',`LEFT +${m(x)} / RIGHT −${m(y)}`),
        reverse?'How wide is the gap between the two feasible shift intervals?':'What is the minimum common position tolerance diameter that would allow a shared placement?',
        reverse?x+y-10:x+y,`The nearest interval ends are +${m(x-5)} for the left and −${m(y-5)} for the right. The gap is ${m(x+y-10)} mm. Centering at −0.01 splits the measured spread equally, requiring zones of diameter ${m(x+y)}.`,
        'Both position zones are Ø0.10. A single translation up to ±0.05 in X is available. There is no tilt, Y error or rotation.');
    });

  // Assembly and verification
  function allocation(fixed,v,reverse){
    const clearance=32+2*v,total=fixed?clearance:2*clearance;
    const assigned=12+v;
    return num(D.stack(fixed,'8.00',m(800+clearance)),
      reverse?'What is the maximum equal diametric tolerance for each part?':'What diametric tolerance remains for the second part?',
      reverse?total/2:total-assigned,
      `Diametral clearance is ${m(clearance)}. ${fixed?'The one clearance hole permits half of that in relative radial offset.':'The two clearance holes each provide half that amount of radial float.'} The sum of position diameters can reach ${m(total)} mm. ${reverse?'Split equally to obtain '+m(total/2)+' mm each.':'Subtract '+m(assigned)+' to leave '+m(total-assigned)+' mm.'}`,
      `Use the worst-case ${fixed?'fixed stud':'floating bolt'} model at MMC with parallel axes and matching basic locations. ${reverse?'Allocate equally.':'The first part has position Ø'+m(assigned)+'.'}`);
  }
  topic('Floating fastener',
    'A floating bolt can move within both clearance holes. Each hole contributes its own radial clearance to the allowable separation of the hole axes. With identical holes their combined radial allowance equals the diametral clearance of one hole.',
    'Convert both position tolerances to radii for worst-case opposite shifts. Their sum must fit in the combined radial allowance. A bolt fixed to a part would eliminate one of the two sources of float.',
    (n,v,reverse)=>allocation(false,v,reverse));

  topic('Fixed fastener',
    'The stud center follows the fixed part. Only the mating clearance hole supplies radial play. At worst case the two positional departures point in opposite directions and add together.',
    'The sum of both position diameters can be at most the hole MMC diameter minus the stud MMC diameter. Account for tilt separately when the fastener protrudes.',
    (n,v,reverse)=>allocation(true,v,reverse));

  topic('Projected axis tilt',
    'Track the projected axis through the specified height. For a straight axis, multiply slope by projection height to get the lateral change, then add the signed offset at the joint. One end can govern even if the other is well centered.',
    'Compare absolute radial offsets at both ends and double the larger for a diameter report. A tilt toward the center can cross the ideal axis. Keep the sign until after the endpoint calculation.',
    (n,v,reverse)=>{
      const h=12+v,start=reverse?6:3,end=start+(reverse?-1:1)*h/2;
      const peak=Math.max(start,Math.abs(end));
      return num(D.projection(h),reverse?'What is the largest absolute radial departure anywhere in the projected zone?':'What diameter is needed to enclose the projected axis?',
        reverse?peak:2*peak,`End X = ${m(start)} ${reverse?'−':'+'} ${h} × 0.005 = ${(end/100).toFixed(3)} mm. Comparing both endpoints gives ${(peak/100).toFixed(3)} mm maximum radial offset, or Ø${m(2*peak)} required.`,
        `At the joint, X is +${m(start)}. It ${reverse?'decreases':'increases'} by 0.005 per millimeter of projection. Y remains zero and the thread is at MMC.`,3);
    });

  topic('Zero position at MMC',
    'A zero value at MMC means that at the smallest permitted hole there is no location allowance. A larger hole can depart from true position because the extra diameter becomes available as geometric tolerance.',
    'The constant inner boundary is the MMC diameter itself. Subtract that boundary from the actual bore size for diametric allowance. A center displacement uses twice its value in diameter.',
    (n,v,reverse)=>{
      const r=3+v;
      return num(D.hole('Ø0 @M','Ø12.0 – 12.4','ACTUAL Ø'+m(1200+2*r)),
        reverse?'What radial displacement is available at this actual size?':'What total diametric position tolerance is available?',
        reverse?r:2*r,`The actual bore departs from Ø12.00 by ${m(2*r)} mm. Adding the stated zero leaves Ø${m(2*r)} position tolerance and ${m(r)} mm radial travel.`,
        'The actual bore is perfectly cylindrical and parallel.');
    });

  topic('CMM and functional boundary',
    'A least-squares cylinder averages squared residuals. It can pass through material at a tight spot. A perfect pin at true position needs clearance at every point over its functional length in the specified datum setup.',
    'After verifying the gage, setup and sampling, compare the closest wall to the virtual radius. A point inside the boundary is direct evidence of interference. Passing sparse points alone does not prove clearance.',
    (n,v,reverse)=>{
      const t=12+2*v,r=(1000-t)/2,e=1+v%6;
      return num(D.hole('Ø'+m(t)+' @M','Ø10.0 – 10.3',`NEAREST WALL   R${m(r-e)}`),
        reverse?'How far does the wall intrude radially into the ideal pin?':'What minimum wall radius from the true axis would just clear the functional pin?',
        reverse?e:r,`Virtual diameter is 10.00 − ${m(t)} = ${m(2*r)}. Its radius is ${m(r)}. The nearest verified wall at ${m(r-e)} from true position intrudes by ${m(e)} mm despite the fitted result.`,
        'The least-squares report passes. A full surface evaluation reveals the minimum radius shown. The datum frame is fixed.');
    });

  topic('Common feasible interval',
    'First give each bore its own bonus from its size. Convert each total to radius. For a measured position x and radius r, every shift from x − r through x + r works for that bore.',
    'The common lower bound is the largest of all lower bounds. The common upper bound is the smallest of all upper bounds. Include simulator travel in that comparison. If the bounds coincide, exactly one setting works.',
    (n,v,reverse)=>{
      const a=2+v,b=a+3+v%5;
      return num(D.pair('aligned',`LEFT +${m(11+a)} / RIGHT +${m(9+a-1)}`),
        reverse?'How wide is the shared interval of acceptable X shifts?':'What is the smallest common positive X shift that works?',
        reverse?b-a:a,`The left radius is (0.16 + 0.06) / 2 = 0.11. The right radius is 0.09. Subtract them from the measured offsets to get minimum shifts of ${m(a)} and ${m(a-1)}. Travel caps the upper end at ${m(b)}. The common interval is +${m(a)} to +${m(b)}, width ${m(b-a)} mm.`,
        `Both bores have MMC Ø10.00 and position Ø0.16 at MMC. Actual diameters are 10.06 left and 10.02 right. Common X travel is ±${m(b)}. Both axes are parallel with zero Y error.`);
    });

  topic('Circularity',
    'Circularity controls the outline of each normal section independently. Two concentric circles enclose that outline with the smallest radial gap. Their shared center can move to minimize the gap in that section.',
    'Use radii for the bounding circles. A two-point micrometer can miss lobes, and an indicator rotating about a separate datum can include eccentricity. Neither directly gives minimum-zone circularity in general.',
    (n,v,reverse)=>{
      const r=800+v,e=2+v%7;
      return num(D.roundness(m(r),m(r+e)),reverse?'What outer radius would put this section at the limit with the inner radius unchanged?':'What is the circularity error in this section?',
        reverse?r+5:e,`The minimum-zone radii differ by ${m(r+e)} − ${m(r)} = ${m(e)} mm. At the 0.05 limit the outer radius would be ${m(r+5)} mm.`);
    });

  topic('Surface perpendicularity',
    'The two bounding planes must stand at 90° to the primary datum. They can move together to enclose the controlled face. The whole face must fit at once, so both lean and local surface form matter.',
    'Orient the planes square to A and optimize any remaining freedom. Compare the extreme normal readings with the allowed separation. A single vertical trace may miss a high point elsewhere.',
    (n,v,reverse)=>{
      const a=2+v%4,b=4+v,t=a+b+1+v%5;
      return num(D.wall(m(t)),reverse?'How much additional normal spread would bring the face to its limit?':'What minimum plane separation does the shoulder need?',
        reverse?t-a-b:a+b,`The constrained spread is ${m(b)} − (−${m(a)}) = ${m(a+b)} mm. This leaves ${m(t-a-b)} mm against ${m(t)}. A fitted angle alone cannot establish that gap.`,
        `With the best permitted orientation square to A, the complete face has signed normal departures from −${m(a)} to +${m(b)}.`);
    });
  return list;
})();

// Revisit each topic later in its section, even for a perfect first pass.
const questions=sections.flatMap((_,section)=>{
  const group=topics.filter(t=>t.section===section);
  return [...group.map(t=>({...foundations[t.id],topic:t.id})),
          ...group.map(t=>({...t.make(0),topic:t.id,application:true}))];
});
