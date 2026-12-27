#pragma once
// A portable service terminal. The raster lives on one recessed face of the
// enclosure. Pointer hit-testing intersects that same plane in camera space.
namespace fieldTerminal {
U screenProgram;
float rasterTime;
constexpr float width = .70f, height = .525f;
const char *screenFS = R"GLSL(#version 300 es
varying vec3 T;
uniform sampler2D raster;
uniform float time, tape;
void main() {
    vec2 p = T.xy*2.-1.;
    vec2 q = T.xy + p*.0025*dot(p,p);
    vec3 ink = texture(raster,q).rgb;
    vec3 halo = textureLod(raster,q,3.).rgb;
    float rim = max(abs(p.x),abs(p.y));
    float glass = exp(-14.*abs(p.x+.63*p.y+.824));
    float roll = 1.-smoothstep(.02,.16,abs(fract(q.y+.16*time)-.5));
    vec3 c = ink*(1.07-.15*dot(p,p)+tape*(.067*sin(q.y*1450.)+.05*roll))+.136*halo;
    c += vec3(.029,.049,.053)*glass + vec3(.008,.021,.018);
    gl_FragColor = vec4(c*(1.-.87*smoothstep(.937,1.,rim)),1.);
}
)GLSL";

Surface glass() {
    // Size the housing in metres, preserving the shape with any desktop
    // aspect or helmet FOV. The cable and battery live on its right.
    float d = focal * hi(.445f, .635f / aspect);
    float shift = lo(.155f, hi(.055f, aspect * .36f - .475f));
    if (mode == PAUSE)
        shift = .078f;
    V axis = (right - forward * (mode == TITLE ? .135f : .056f)).unit();
    return Surface(eye + forward * d - right * shift + up * .009f, axis, up);
}
EXPOSE(panelHit) float *panelHit(float x, float y) {
    if (mode == PLAY)
        return nullptr;
    Surface s = glass();
    V ray = forward * focal + right * (x * aspect) + up * y;
    float n = ray.dot(s.b);
    if (n > -.01f)
        return nullptr;
    V delta = eye + ray * ((s.o - eye).dot(s.b) / n) - s.o;
    static float hit[2];
    hit[0] = .5f + delta.dot(s.a) / width;
    hit[1] = .5f - delta.dot(s.u) / height;
    return hit;
}
EXPOSE(rasterTime) void time(float seconds) {
    rasterTime = seconds;
}

void prepare() {
    glClear(0x100);
    glDepthFunc(513);
    worldUniforms(quality ? solidP : solidEcoP, g.power, false, g.choice);
    worldUniforms(quality ? worldP : ecoP, g.power, false, g.choice);
    uni("closeUp", 1);
    liveGeometry = true;
}
void draw() {
    prepare();
    auto s = glass();
    V paint = rgb(0xbcb6a3), orange = rgb(0xe48138), charcoal = rgb(0x202421);
    auto cast = [&](float x, float y, float z, float w, float h, float d, float bevel, V c) {
        casting(s.pt(x, y, z), s.a * w, s.u * h, s.b * d, bevel, c);
    };
    // Two halves of the casting, gasket and a separate deep CRT hood.
    cast(.063, 0, -.145, .982, .69, .195, .047, charcoal);
    cast(.063, 0, -.077, .969, .681, .099, .026, paint);
    cast(0, 0, -.049, .811, .637, .084, .023, iron);
    cast(0, 0, -.024, .768, .593, .046, .016, charcoal);
    s.slab(0, 0, -.003, .72, .547, .005, black);
    for (int k : signs) {
        s.slab(0, k * .281, .009, .767, .025, .056, ink);
        s.slab(k * .369, 0, .009, .026, .542, .052, ink);
        s.slab(k * .355, 0, .001, .011, .546, .016, steel);
        s.slab(0, k * .267, .001, .713, .009, .014, steel);
        for (int t : signs) {
            s.bolt(k * .39, t * .301, -.006);
            s.bolt(.063 + k * .456, t * .312, -.026);
        }
        s.slab(.466, k * .277, -.024, .114, .012, .008, charcoal);
        s.slab(.418, k * .277, -.019, .021, .01, .004, orange);
        // Side rails and the rubber strain relief.
        s.slab(k * .491 + .063, .013, -.083, .039, .419, .083, ink);
        s.slab(k * .493 + .063, .013, -.038, .022, .367, .017, steel);
    }
    s.slab(.466, .229, -.022, .108, .068, .009, charcoal);
    s.print(.466, .233, -.016, "L R S", .023, paint, 2);
    s.print(.466, .207, -.016, "PDT  /  09", .014, orange);
    for (int i = 0; i < 8; ++i) {
        s.slab(.466, .171 - i * .012, -.024, .094, .006, .011, black);
        s.slab(.466, .168 - i * .012, -.018, .094, .002, .004, steel);
    }
    for (int j = 0; j < 2; ++j) {
        float y = .007f - .112f * j;
        s.disc(.466, y, -.026, .046, .009, black);
        s.disc(.466, y, -.016, .036, .041, charcoal);
        s.disc(.466, y, .024, .029, .003, iron);
        float angle = j ? -.54f : .87f;
        for (int i = 0; i < 21; ++i) {
            float a = i * 2 * PI / 21;
            s.disc(.466 + .035 * sinf(a), y + .035 * cosf(a), -.01, .002, .033, ink);
        }
        rod(s.pt(.466, y, .029), s.pt(.466 + .032 * sinf(angle), y + .032 * cosf(angle), .029), .0024, paint,
            3, 6);
    }
    s.slab(.466, -.213, -.021, .107, .078, .016, charcoal);
    s.slab(.466, -.214, -.006, .075, .047, .021, orange);
    s.face(.466, -.213, .006, .059, .007, amber);
    for (int i = 0; i < 3; ++i)
        s.face(.253 + i * .033, -.303, -.006, .024, .009, i == 0 ? amber : i == 1 ? mint : black);
    s.print(-.315, -.309, -.005, "FIELD SYSTEMS    /    SERIES 8", .014, enamel, 1, 0);
    // A carrying handle and the forearm socket below the body.
    s.slab(.008, -.398, -.133, .39, .152, .14, ink);
    for (int k : signs)
        s.slab(k * .213, .348, -.128, .042, .115, .062, iron);
    s.slab(0, .398, -.128, .469, .031, .062, ink);
    if (mode == PAUSE) {
        for (int k : signs) {
            auto grip = s.pt(.063 + k * .536, -.106, -.05);
            rod(grip - s.u * .114, grip + s.u * .123, .021, ink);
            for (int t : signs)
                rod(grip + s.u * (t * .115), grip + s.u * (t * .115) - s.a * (.056 * k), .018, steel);
            suit::draw(suit::handlePose(grip, s.u, s.a * k, -s.b, .023, 1.16, 1), k);
        }
    }
    flushWorld(true);
    if (!screenProgram)
        screenProgram = program(worldVS, screenFS);
    use(screenProgram);
    viewUniforms();
    glUniform1i(loc("raster"), 10);
    uni("time", rasterTime);
    uni("tape", analog);
    plane(s.o, s.a * width, s.u * height, white);
    flush();
    liveGeometry = false;
}

// The two dark visor blades meet before the suit crosses the pressure
// boundary. No HTML curtain, progress bar or readable overlay is needed.
void shutters() {
    prepare();
    float open = 1 - smooth(lo(eva::cycle, 1 - eva::cycle) * 3.7f);
    Surface visor(eye + forward * .214f, right, up);
    float h = .224f / focal, w = 2.3f * h * aspect;
    for (int k : signs) {
        float edge = h * open * k;
        visor.slab(0, edge + k * h, 0, w, 2 * h + .003, .017, black);
        visor.face(0, edge + k * .003, .009, w, .005, iron);
        visor.face(0, edge + k * .012, .009, w, .001, nickel * .34f);
        for (int j : signs)
            visor.face(w * .33f * j, edge + k * .006, .01, .026, .001, amber * .6f);
    }
    flushWorld(true);
    liveGeometry = false;
}
} // namespace fieldTerminal
