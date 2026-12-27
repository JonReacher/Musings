#pragma once
// ARC-9. A coaxial IR maintenance link transfers a recovery image from
// its ROM to a controller's bootstrap port. The capacitor is good for one
// complete burst. The rear tube is optically centred on the emitter.
namespace optical {
U tube, cameraT;
int width, height;
const V ochre = rgb(0xed821f), ceramic = rgb(0xc9c1aa), rubber = rgb(0x141719);
const char *cameraFS = R"GLSL(#version 300 es
varying vec3 T;
uniform sampler2D pickup;
uniform float time,power,flash;
void main() {
    vec2 uv=vec2(T.x,1.-T.y);
    vec2 p=(uv-.5)*vec2(1.333333,1.);
    vec2 q=abs(p);
    vec2 pos=.5+(uv-.5)*(.982+.058*dot(p,p));
    vec3 image=texture2D(pickup,pos).rgb;
    float y=dot(image,vec3(.29,.62,.09));
    float line=.924+.076*cos(uv.y*724.);
    float beam=1.-smoothstep(.006,.077,abs(fract(uv.y+time*.327)-.61));
    float snow=fract(52.982*fract(dot(floor(uv*vec2(340.,254.)),vec2(.06711,.005837))+
                floor(time*25.)*.07))-.5;
    vec3 light=vec3(.54,1.,.72);
    vec3 c=(.034+smoothstep(.017,.81,y)*.93+sqrt(max(0.,y))*.21+snow*.068)*light;
    c*=line*(1.09-.63*dot(p,p)+beam*.079);
    // Etched range marks stay on the glass. No pointer follows a target.
    float d=length(p);
    float pen=max(.0026,fwidth(p.x)*.81);
    float ring=1.-smoothstep(.0,pen,abs(d-.092));
    float crosshair=(1.-smoothstep(.0,pen,min(q.x,q.y)))*smoothstep(.014,.029,d)*
        (1.-smoothstep(.073,.078,d));
    vec2 graduations=abs(fract(p*20.+.5)-.5);
    float ticks=(1.-smoothstep(.0,pen*21.,graduations.x))*step(q.y,.014)*
        step(.111,q.x)*step(q.x,.42);
    float edge=max(q.x/.657,q.y/.487);
    c+=vec3(.92,1.,.72)*(.46*ring+crosshair+.59*ticks+.7*(1.-smoothstep(.002,.007,d)));
    c=mix(c,vec3(.79,1.,.87),flash*.63);
    c*=power*(1.-smoothstep(.96,1.,edge));
    gl_FragColor=vec4(c+vec3(.009,.019,.017)+.019*(1.-uv.y),1.);
}
)GLSL";

// Capture only the central angle of the current optical axis. The world
// framebuffer still contains the unobstructed scene before either hand,
// the instrument, the tape pass or any earlier CRT image is drawn.
void expose() {
    if (!tube)
        tube = program(worldVS, cameraFS);
    int unit = int(hi(1, lo(rh * .100f, rw * .225f)));
    int w = 4 * unit, h = 3 * unit;
    if (w != width || h != height) {
        width = w;
        height = h;
        allocate(cameraT, w, h);
        bind(0, noiseT);
    }
    bind(11, cameraT);
    glCopyTexSubImage2D(TEX, 0, 0, 0, (rw - w) / 2, (rh - h) / 2, w, h);
}
void image(Surface s) {
    flushWorld(true);
    use(tube);
    viewUniforms();
    glUniform1i(loc("pickup"), 11);
    uni("time", clockS);
    uni("power", (arc.charge || arc.flash > 0) && arc.exchange <= 0 ? 1.f : 0.f);
    uni("flash", reduced ? 0.f : arc.flash / .205f);
    plane(s.pt(0, 0, .006), s.a * .163, s.u * .12225, white);
    flush();
    use(quality ? worldP : ecoP);
}

// The same keyed, orange-jacketed cell is used in the belt cradle,
// the reader and the station. The four windows are part of the pack.
void pack(Surface s, int charge) {
    casting(s.o, s.a * .078, s.u * .143, s.b * .077, .008, ochre);
    for (int k : signs) {
        s.slab(0, .056 * k, 0, .081, .015, .081, rubber);
        s.slab(.036 * k, 0, .038, .005, .092, .006, ceramic);
        s.slab(.019 * k, .074, -.012, .011, .007, .023, amber);
        s.slab(.041 * k, .019, -.004, .004, .024, .073, ink);
    }
    s.slab(0, -.002, .039, .06, .081, .003, rgb(0x33271c));
    s.face(0, .018, .041, .055, .028, ceramic, 0);
    letters(s.pt(0, .013, .042), s.a, s.u, "B-4", ink, 1, .014, 0, .5f, 9);
    for (int j = 0; j < 4; ++j) {
        float x = (j - 1.5f) * .0123f;
        s.face(x, -.017, .041, .009, .018, j < charge ? (charge == 1 ? amber : mint) : iron);
    }
    for (int j = 0; j < 7; ++j)
        s.face(-.023 + j * .0074, -.036, .041, j % 3 ? .002 : .005, .006, nickel, 0);
}
void loose(int room) {
    if (room >= 3 || (arc.collected & (1u << room)))
        return;
    pack(Surface(stores[room].cell, Y, Z), spareCharge(room, arc.layout));
}
// Grip the cell where it lay. Roll the gauge towards the faceplate on
// the way to the belt. Its four windows stay readable during the turn.
void collect() {
    if (arc.lift <= 0 || !arc.spare || kit.lift > 0)
        return;
    float t = 1 - arc.lift / Receiver::stowTime;
    float lift = smooth((t - .13f) * 3.1f), lower = smooth((t - .63f) * 3.2f);
    float turn = smooth((t - .16f) * 2.8f);
    V anchor = eye + forward * (.418f - lower * .12f) - right * (.111f + lower * .13f) -
               up * (.064f + lower * .398f);
    V p = mix(stores[arc.lifted].cell, anchor, lift) + Y * (.054f * sinf(PI * lift));
    V n = mix(-X, -forward, turn).unit();
    V a = n.cross(mix(Z, up + right * .091f, turn)).unit();
    V u = a.cross(n);
    Surface cell(p, a, u);
    pack(cell, arc.spare);
    float weight = smooth(t * 7.8f) * smooth((1 - t) * 9);
    suit::transfer(-1, suit::handlePose(cell.pt(0, -.033, 0), u, -a, -n, .043, 1.12, weight), weight);
}
void cradle(Surface s) {
    s.slab(.287, -.314, -.007, .194, .091, .074, iron);
    s.slab(.287, -.314, .027, .159, .078, .012, black);
    if (arc.spare)
        pack(Surface(s.pt(.287, -.314, .057), s.u, -s.a), arc.spare);
    for (int k : signs)
        s.slab(.287 + .083 * k, -.314, .03, .014, .092, .075, rubber);
}
} // namespace optical

void drawArc(float dip, V drag) {
    using namespace optical;
    expose();
    float kick = arc.flash / .205f, lift = smooth(g.focus);
    float stroke = arc.exchange / Receiver::reloadTime;
    float cycle = sinf(PI * stroke);
    float zoom = lift * (1 - cycle);
    float rest = 1 - zoom;
    float depth = rest * .446f + zoom * hi(.142f * focal, .171f * focal / aspect);
    V center = eye + right * (.209f * rest - .163f * cycle) - up * (.146f * rest + dip - .115f * cycle) +
               forward * (depth - .007f * kick) + drag * rest;
    V f = (forward - right * (.421f * rest) + up * (.101f * rest + .023f * kick)).unit();
    V u = f.cross(right).unit(), a = u.cross(f);
    float roll = -.23f * cycle - .047f * rest;
    a = a * cosf(roll) + u * sinf(roll);
    u = f.cross(a);
    Surface s(center, a, u);
    // Trigger loop, knurled grip and offset support handle.
    V handle = s.pt(.026, -.158, -.118);
    rod(handle - u * .09, handle + u * .108, .034, rubber, 0, 16);
    for (int i = 0; i < 5; ++i) {
        V ridge = handle + u * (.026 * i - .069);
        rod(ridge, ridge + u * .006, .035, iron, 0, 14);
    }
    casting(handle + f * .054 + u * .025, a * .052, u * .02, f * .102, .005, iron);
    rod(handle + u * .074 + f * .066, handle + u * .023 + f * (.054 - .012 * kick), .012, nickel);
    suit::grip(handle, u, a, f, .034, 1, 1.13, 1, .02f * (1 - kick));
    V fore = s.pt(-.099, -.128, -.223);
    rod(fore - u * .081, fore + u * .079, .022, black, 0, 14);
    rod(fore - u * .091, fore - u * .071, .029, steel);
    rod(fore + u * .067, fore + u * .067 + a * .062, .023, iron);
    suit::grip(fore, u, -a, f, .023, -1, 1.16);
    // Die-cast chassis, vented ceramic shroud, lens tube and clamp rings.
    casting(s.pt(0, 0, -.129), a * .202, u * .159, f * .235, .019, iron);
    casting(s.pt(0, 0, -.141), a * .205, u * .162, f * .116, .017, ceramic);
    casting(s.pt(0, 0, -.221), a * .177, u * .145, f * .054, .013, rubber);
    V muzzle = s.pt(0, .019, -.233);
    rod(muzzle, muzzle + f * .151, .051, nickel, 0, 24);
    for (int k = 0; k < 6; ++k) {
        V collar = muzzle + f * (.014 + k * .021);
        rod(collar, collar + f * .014, k == 5 ? .057 : .063, k == 4 ? ochre : ink, 0, 20);
    }
    rod(muzzle + f * .129, muzzle + f * .161, .055, rubber, 0, 22);
    for (int i = 0; i < 9; ++i) {
        s.slab(0, .082, -.095 - i * .011, .124, .004, .006, rubber);
        s.slab(-.103, .003, -.096 - i * .011, .005, .089, .006, ink);
    }
    s.slab(-.049, .087, -.057, .076, .018, .052, black);
    s.slab(-.054, .095, -.056, .042, .012, .034, ochre);
    for (int k : signs) {
        V root = s.pt(k * .097, -.041, -.064);
        rod(root, root + a * (k * .026), .018, steel);
        s.slab(.095 * k, .006, -.044, .019, .134, .028, ink);
    }
    // A mechanical rail accepts a single pack. The empty pack comes out
    // before the incoming one rises into the detent.
    s.slab(.119, 0, -.078, .054, .154, .111, ink);
    s.slab(.124, .081, -.055, .073, .017, .093, steel);
    float shift = stroke > .5f ? smooth(2 - 2 * stroke) : smooth(2 * stroke);
    Surface battery(s.pt(.144 + .027 * shift, -.003 - .342 * shift, -.047 + .061 * shift), a, u);
    pack(battery, stroke > .5f ? 0 : arc.charge);
    if (stroke > 0) {
        float grip = smooth(cycle * 2.46f);
        suit::transfer(1, suit::handlePose(battery.pt(0, -.026f, 0), u, a, f, .043, 1.12, grip), grip);
    }
    // Hooded 4:3 viewfinder, recessed phosphor, rubber eyecup and
    // mechanical brightness dial. The lens and reticle share the Z axis.
    casting(s.pt(0, 0, -.018), a * .229, u * .186, f * .043, .014, ceramic);
    casting(s.pt(0, 0, -.004), a * .191, u * .147, f * .018, .008, rubber);
    for (int k : signs) {
        s.slab(0, .068 * k, .011, .185, .012, .026, ink);
        s.slab(.087 * k, 0, .011, .011, .131, .026, rubber);
        for (int t : signs)
            s.bolt(.102 * k, .078 * t, .004);
    }
    s.slab(0, .075, .019, .19, .007, .057, rubber);
    s.disc(-.103, -.021, .005, .011, .013, ink);
    s.disc(-.103, -.021, .018, .009, .003, nickel);
    s.face(-.103, -.017, .022, .002, .007, white);
    s.disc(-.103, .025, .005, .008, .004, black);
    s.disc(-.103, .025, .009, .005, .002, arc.ack > 0 ? mint : arc.cool > 0 ? amber : iron, 3);
    s.slab(0, -.082, .004, .139, .016, .005, black);
    s.print(0, -.086, .007, "ARC-9   /   IR  940", .011, enamel);
    image(s);
}
