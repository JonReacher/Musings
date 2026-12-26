#pragma once
// The window is a hole in the pressure hull. Use the EVA view transform,
// meshes, shadows and sky, with depth restricted to the forward projection
// of each open port. Glass is the only transparent surface in this pass.
namespace glazing {
U mask, coat;
bool inView[3];
const char *maskVS = R"GLSL(#version 300 es
attribute vec3 position;
uniform vec3 eye,fo,ri,up;
uniform vec2 scale;
void main() {
    vec3 d=position-eye;
    float z=dot(d,fo);
    gl_Position=vec4(dot(d,ri)*scale.x,dot(d,up)*scale.y,z,z);
}
)GLSL";
const char *glassFS = R"GLSL(#version 300 es
varying vec3 P,N,T;
uniform vec3 eye;
uniform sampler2D noiseT;
void main() {
    vec3 ray=normalize(P-eye);
    float angle=1.-abs(dot(ray,N));
    vec2 uv=T.xy;
    vec3 film=texture(noiseT,uv*vec2(2.,1.)).rgb;
    vec2 edge=min(uv,1.-uv)*vec2(2.,1.);
    float rim=1.-smoothstep(.02,.116,min(edge.x,edge.y));
    float frost=rim*(.035+.19*film.x);
    float etch=.11*(1.-smoothstep(.019,.094,film.b));
    // A faint double reflection of the ceiling tubes in the two panes.
    vec3 r=reflect(ray,N);
    vec3 at=P+r*max(0.,(3.18-P.y)/max(r.y,.001));
    vec2 d=abs(vec2(at.x,mod(at.z,4.)-2.));
    float tube=smoothstep(.02,.23,r.y)*(1.-smoothstep(.58,.71,d.y))*
        (1.-smoothstep(.42,.49,d.x))*(.5+.5*cos(d.x*32.));
    float a=.042+.15*angle*angle+etch+frost+.177*tube;
    gl_FragColor=vec4(vec3(.39,.57,.69)+.38*tube,a);
}
)GLSL";
void init() {
    mask = program(maskVS, depthFS);
    coat = program(worldVS, glassFS);
}
void pane(int i) {
    const auto &p = ports[i];
    plane(p.p, p.a * p.w, Y * p.h, white);
}
void glass() {
    for (int i = 0; i < 3; i++)
        if (inView[i])
            pane(i);
    if (!count)
        return;
    use(coat);
    viewUniforms();
    bind(0, noiseT);
    glUniform1i(loc("noiseT"), 0);
    glEnable(BLEND);
    glBlendFunc(770, 771);
    glDepthMask(0);
    flush();
    glDepthMask(1);
    glDisable(BLEND);
    use(quality ? worldP : ecoP);
}
// The mask defines the exact shape. The scissor keeps a sliver of
// landscape from running the entire sky shader across a 4K display.
constexpr U scissor = 0x0c11;
struct WindowBounds {
    float left = 1, bottom = 1, rightEdge = -1, top = -1;
    void include(V p) {
        float k = focal / p.dot(forward);
        float x = p.dot(right) * k / aspect, y = p.dot(up) * k;
        left = lo(left, x);
        rightEdge = hi(rightEdge, x);
        bottom = lo(bottom, y);
        top = hi(top, y);
    }
    bool project(const Viewport &port) {
        V x = port.a * (port.w * .5f), y = Y * (port.h * .5f), p = port.p - eye;
        // Clip to the four sides before projection. In a grazing view,
        // using off-screen corners would allocate the full screen height.
        // Each plane adds at most one vertex to a convex polygon.
        V corners[2][8] = {{p - x - y, p + x - y, p + x + y, p - x + y}};
        int side = 0, count = 4;
        for (const auto &plane : visibility::view.camera.planes) {
            V *src = corners[side], *dst = corners[1 - side];
            int n = 0;
            for (int i = 0; i < count; ++i) {
                V a = src[i], b = src[(i + 1) % count];
                float u = a.dot(plane.n), v = b.dot(plane.n);
                if (u >= 0)
                    dst[n++] = a;
                if ((u >= 0) != (v >= 0))
                    dst[n++] = mix(a, b, u / (u - v));
            }
            if (n < 3)
                return false;
            count = n;
            side = 1 - side;
        }
        for (int i = 0; i < count; ++i)
            include(corners[side][i]);
        return true;
    }
    void begin() const {
        int x = int(hi(0, (left + 1) * .5f * rw - 2)), y = int(hi(0, (bottom + 1) * .5f * rh - 2));
        int w = int(lo(rw, (rightEdge + 1) * .5f * rw + 2)) - x,
            h = int(lo(rh, (top + 1) * .5f * rh + 2)) - y;
        glScissor(x, y, int(hi(0, w)), int(hi(0, h)));
        glEnable(scissor);
    }
};
// Cone through the same clear opening, facing either way. The outer
// collar and the cabin fittings have a shared projection and depth scale.
int apertures(int last, bool outside) {
    int n = 0;
    WindowBounds bounds;
    for (int i = 0; i < 3; i++) {
        auto p = ports[i];
        V extent = (i == 2 ? X : Z) * (p.w * .5f) + Y * (p.h * .5f);
        V b = Y.cross(p.a) * (outside ? -1 : 1), offset = eye - p.p;
        float d = offset.dot(b);
        inView[i] = d > 0 && bay(p.p.z) <= last && visibility::view.visible({p.p - extent, p.p + extent});
        if (!inView[i])
            continue;
        // From the cabin only rays through the far end of the 583 mm
        // reveal reach open ground. Keep the glass at its inner surface.
        if (!outside) {
            p.p = p.p - b * .56f;
            offset = eye - p.p;
            d = offset.dot(b);
        }
        if (!bounds.project(p))
            continue;
        if (!outside)
            pane(i);
        auto &cone = visibility::view.ports[n++];
        for (int k : signs) {
            cone.planes[k + 1].set(p.a * (k * d) - b * (.5f * p.w + k * offset.dot(p.a)), eye);
            cone.planes[k + 2].set(Y * (k * d) - b * (.5f * p.h + k * offset.y), eye);
        }
    }
    if (n)
        bounds.begin();
    visibility::view.portCount = n;
    return n;
}
void interior() {
    if (!apertures(3, true))
        return;
    drawBays(bay(eye.z), 3, true);
    if (inView[0])
        keepsakes::face();
    visibility::view.portCount = 0;
    glass();
    glDisable(scissor);
    glDepthFunc(513);
}
} // namespace glazing

void webExterior(int last) {
    if (!glazing::apertures(last, false))
        return;
    glClearDepth(0);
    glClear(0x100);
    glClearDepth(1);
    glDepthFunc(519); // ALWAYS
    glColorMask(0, 0, 0, 0);
    use(glazing::mask);
    viewUniforms();
    flush();
    glColorMask(1, 1, 1, 1);
    glDepthFunc(513);
    visibility::view.insideStation = false;
    eva::selectTiles();
    filterRoom(eva::arrays);
    eva::selectStations();
    eva::setup(quality == 2 ? eva::hullProgram : eva::fastHullProgram, 0);
    eva::drawStations(false);
    draw(eva::arrays, true);
    bool seeCar = visibility::view.visible({eva::car.p - V{2.4f, 1, 2.4f}, eva::car.p + V{2.4f, 3.3f, 2.4f}});
    if (seeCar)
        eva::drawBuggy();
    if (quality != 2)
        eva::setup(eva::fastGroundProgram, 0);
    draw(eva::dust, true);
    draw(eva::rubble, true);
    if (seeCar || eva::arrays.count > eva::arrays.solid || eva::stationCount) {
        eva::setup(eva::labelProgram, 0);
        if (seeCar)
            eva::drawBuggy(true);
        eva::drawStations(true);
        draw(eva::arrays, false, eva::arrays.solid);
    }
    eva::sky();
    visibility::view.portCount = 0;
    visibility::view.insideStation = true;
    // Keep the two depth ranges independent. The indoor deck sits only
    // millimetres above the regolith in parts of the leveled pad.
    glClear(0x100);
    glDisable(glazing::scissor);
}
