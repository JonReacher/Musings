#pragma once
// Particles stay in cabin space. Lights catch stray dust crossing a window,
// and the air leaking around P2 leaves a little trail of condensation.
// The depth buffer clips both to real fittings. One small additive batch,
// no intermediate texture or transparency sort.
namespace cabin {
// A deposit has no material ID, glyph coordinates or access to a lettering
// sampler. Both the deck and the intake use stationary grains in metres.
// The swept edge follows the actual head travel in carryTool().
U deposits;
const char *powderFS = R"GLSL(#version 300 es
varying vec3 P,C,T;
uniform sampler2D noiseT;
uniform vec3 eye,fo;
uniform float torch,live;
void main() {
    if(C.z>1.5){
        // Crusted regolith bridging the pleats. Unlike the wall deposits
        // this is a relief mesh. Break it up at both the mm and cm scale.
        vec2 pos=P.xz+vec2(.317,.123);
        vec3 flake=texture(noiseT,pos*2.133).rgb;
        vec3 cake=texture(noiseT,pos*.708).rgb;
        float grit=.61*cake.x+.34*flake.x+.29*(flake.y-.5);
        float light=.67+.48*C.y+.18*live+.49*torch;
        vec3 soil=mix(vec3(.171,.144,.126),vec3(.624,.516,.414),smoothstep(.12,.8,grit));
        gl_FragColor=vec4(soil*light, smoothstep(.0,.12,C.x)*(.87+.13*cake.g));
        return;
    }
    bool screen=C.z>.5;
    vec2 st=screen?P.zy:P.xz;
    vec3 grit=texture(noiseT,st*1.94).rgb;
    vec3 clump=texture(noiseT,st*.45).rgb;
    float bed=texture(noiseT,st*.114+vec2(.171*C.y,.431)).r;
    vec2 uv=T.xy;
    float progress=C.x;
    // Clear the deposit from the top down. As the head crosses an edge
    // its bristles leave an irregular swathe without stretching the dust.
    float edge=uv.y+(.5-clump.x)*.08+.025*sin(22.*uv.x);
    float swept=progress<=0.?1.:smoothstep(progress-.058,progress+.041,edge);
    float grain=grit.g-.5;
    float mound=.5*bed+.35*clump.x+.15*grit.r;
    vec2 q=2.*uv-1.;
    float coverage;
    vec3 tint;
    if (screen) {
        float rim=smoothstep(0.,.11,1.-max(abs(q.x),abs(q.y)));
        float rib=.5+.5*cos(P.y*186.);
        coverage=rim*(.61+.31*clump.r);
        tint=mix(vec3(.234,.192,.163),vec3(.64,.577,.49),mound);
        tint*=.62+.38*rib;
    } else {
        vec2 drift=vec2(clump.r-.5,bed-.5);
        float r=length(q+drift*.41);
        float mass=.67-r+1.47*(mound-.48)+grain*.27;
        coverage=smoothstep(-.23,.16,mass)*smoothstep(0.,.16,1.-r);
        // Compressed tread interrupts the loose powder in the aisle.
        vec2 boot=vec2(P.x-.161*sin(2.*P.z)-.17*sign(sin(8.36*(P.z-2.28))),mod(P.z-.08,.376)-.19);
        float tread=(1.-smoothstep(.05,.088,abs(boot.x)))*(1.-smoothstep(.096,.128,abs(boot.y)))*
            smoothstep(.32,.46,abs(fract(boot.y*22.7)-.5));
        tint=mix(vec3(.206,.196,.19),vec3(.613,.595,.539),smoothstep(.18,.78,mound));
        tint*=1.-.48*tread;
        tint*=.84+.44*(1.-smoothstep(.91,1.6,abs(P.z+.4*P.x-4.5)));
    }
    vec3 v=eye-P;
    float spot=torch*smoothstep(.79,.97,dot(normalize(-v),fo))/(.69+.28*dot(v,v));
    vec3 light=mix(vec3(.61,.76,.91),vec3(.91,1.07,1.12),live)+spot;
    tint*=.98+grain*.50+.53*(clump.g-.5);
    gl_FragColor=vec4(tint*light,coverage*swept);
}
)GLSL";
void sediment(int room) {
    if (room <= 1)
        for (int i = DUST1; i <= DUST3; ++i)
            if (!done(i))
                plane(jobs[i].p - Y * .028f, X * 1.53f, Z * 1.39f, {g.pct[i], float(i), 0});
    if (room <= 2 && (room == 1 || g.door[room == 2] > 0))
        for (int i = FILTER1; i <= FILTER3; ++i)
            if (!done(i))
                plane(jobs[i].p + X * .176f, Z * .692f, Y * .969f, {g.pct[i], float(i), 1});
    if (room == 1 && g.filter.travel > .01f) {
        V bed = cartridgeBed();
        for (int i = 0; i < Cartridge::folds; ++i) {
            float load = 1 - g.filter.clean[i];
            if (load <= 0)
                continue;
            auto crest = [&](int x, int z) {
                float along = x * .0205f - .123f;
                float across = g.filter.center(i) + z * (.5f * Cartridge::pitch);
                float clump = noise(5 + x * .661f, 19 + i * .927f + z * .4635f, 512);
                float thickness = load * (.009f + clump * .036f) - .001f;
                thickness -= fabsf(float(z)) * (.022f - .014f * load);
                return bed + V{along, thickness, across};
            };
            for (int j = 0; j < 12; ++j)
                for (int z = -1; z <= 0; ++z) {
                    V a = crest(j, z), b = crest(j, z + 1), c = crest(j + 1, z + 1), d = crest(j + 1, z);
                    V n = (b - a).cross(d - a).unit();
                    float light = clamp(n.dot(V{.63f, .65f, -.425f}));
                    quad(a, b, c, d, n, {load, light, 2});
                }
        }
    }
    if (!count)
        return;
    if (!deposits)
        deposits = program(worldVS, powderFS);
    use(deposits);
    viewUniforms();
    bind(0, noiseT);
    glUniform1i(loc("noiseT"), 0);
    uni("torch", torch);
    uni("live", g.power[room]);
    glEnable(BLEND);
    glBlendFunc(770, 771);
    glDepthMask(0);
    flush();
    glDepthMask(1);
    glDisable(BLEND);
    use(quality ? worldP : ecoP);
}

U haze;
constexpr const char *particleFS = R"GLSL(#version 300 es
varying vec3 C,T;
void main() {
    vec2 q = T.xy*2.-1.;
    float a = max(0.,1.-dot(q,q));
    gl_FragColor = vec4(C,a*a);
}
)GLSL";

void puff(V p, float diameter, V color) {
    plane(p, right * diameter, up * diameter, color);
}

void motes(int room) {
    // A private sequence keeps this pass independent of the geometry
    // builders and makes the same flecks reappear on returning to a bay.
    unsigned state = 34521 + room;
    auto random = [&] {
        state = state * 1664525u + 1013904223u;
        return (state >> 8) * (1.f / 16777216.f);
    };
    int number = quality == 2 ? 186 : 104;
    float fan = g.power[1];
    float pixel = 2.f / (rh * focal);
    for (int i = 0; i < number; ++i) {
        float phase = random() * 6.2832f;
        float drift = .14f + random() * .187f;
        float x = -1.8f + 4.2f * random() + .25f * sinf(phase + clockS * drift);
        float y = .4f + 2.24f * random() + .21f * cosf(phase - clockS * .236f);
        float z = 1.1f + 5.8f * random() + (.15f + .13f * fan) * cosf(clockS * .35f + phase);
        float light = random();
        V p{x, y, z + 8 * room};
        V d = p - eye;
        float depth = d.dot(forward);
        if (depth < .48f || fabsf(right.dot(d)) * focal > depth * aspect || fabsf(up.dot(d)) * focal > depth)
            continue;
        float beam = room == 3 ? sq(y - 1.7f) + .17f * sq(z - 6.4f)
                               : sq(y - .49f - .409f * x) + sq(z - 4.2f + .38f * x);
        float nd = depth / d.len();
        float spot = torch ? smooth((nd - .934f) * 18.f) : 0;
        float exposure = (.06f + (room == 1 ? .041f : .64f) / (1 + beam * 3.6f) + spot * .72f) * light *
                         (.71f + .29f * sinf(clockS * drift + phase));
        if (exposure < .042f)
            continue;
        float diameter = hi(.009f, pixel * depth * 2.25f);
        puff(p, diameter, porcelain * (exposure * .009f / diameter));
    }
}

void vapor() {
    if (done(FITTING))
        return;
    V start = jobs[FITTING].p + V{.07f, .064f, -.09f};
    if ((start - eye).dot(forward) < -.3f)
        return;
    float pressure = 1.f - smooth(g.pct[FITTING]);
    float reach = .15f + .54f * pressure;
    for (int k = 0; k < 23; k++) {
        float t = fmodf(clockS * 1.49f + k * .618034f, 1.f);
        float swirl = .083f * t * t;
        V p = start + V{-.74f, .14f, -.63f} * (reach * (2 * t - t * t));
        p.y += .179f * t * t + swirl * sinf(k * 13.1f + clockS * 3.7f);
        p.z += swirl * cosf(k * 7.f - clockS * 4.11f);
        float fade = pressure * sq(1 - t) * (.175f + .051f * sinf(clockS * 7.f + k));
        puff(p, .039f + .31f * t, rgb(0xb1d7ea) * fade);
    }
}

void air(int room) {
    if (quality && !reduced)
        motes(room);
    if (room == 1)
        vapor();
    if (!count)
        return;
    if (!haze)
        haze = program(worldVS, particleFS);
    glEnable(BLEND);
    glBlendFunc(770, 1);
    glDepthMask(0);
    use(haze);
    viewUniforms();
    flush();
    glDepthMask(1);
    glDisable(BLEND);
    use(quality ? worldP : ecoP);
}
} // namespace cabin
