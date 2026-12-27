#pragma once
// Static pipework and the hand-operated service fixtures use the same
// centre lines as the interaction tests. Positive rack depth faces the aisle.
void serviceHardware(int r) {
    if (r == 1) {
        Rack fit(jobs[FITTING].p, -Z);
        fit.slab(0, 0, -.56, .91, 2.57, .70, iron);
        fit.panel(0, .01, -.28, .78, 1.78, enamel);
        // A stand-off bracket keeps the pipe from hiding the label.
        for (int side : signs)
            fit.slab(.26f * side, .62, -.117, .05, .089, .185, steel);
        fit.slab(0, .62, -.012, .68, .215, .031, ink);
        fit.sign(0, .58, .005, "P2 / RETURN", .09, porcelain, 2, 4);
        rod(fit.pt(0, -1.36, -.143), fit.pt(0, 1.68, -.143), .072, nickel);
        for (int i : signs) {
            fit.dial(0, i * .38, -.19, .135, .07, ink);
            rod(fit.pt(0, i * .31, -.143), fit.pt(0, i * .4, -.143), .087, steel);
            fit.slab(.156 * i, .05, -.15, .05, .24, .063, black);
        }
        fit.dial(0, 0, -.16, .131, .09, steel);
        fit.slab(0, -.544, -.087, .423, .149, .082, ink);
        fit.sign(0, -.575, -.045, "P2-R", .087, white, 1, 4);
        Rack port(jobs[PLUG].p, X);
        port.slab(0, 0, -.243, 1.13, .423, .183, iron);
        port.dial(0, 0, -.164, .147, .035, black);
        port.dial(0, 0, -.129, .099, .015, nickel);
        port.sign(-.344, -.032, -.141, "LAN", .087, enamel, 1, 4);
        port.screws(0, 0, -.145, 1.04, .34);
    }
    if (r == 2) {
        Rack radio(jobs[TUNE].p, -Z);
        radio.slab(0, -.652, -.459, 1.35, 1.286, .754, iron);
        radio.panel(0, -.102, -.135, 1.28, .92, enamel);
        radio.vents(-.36, -.277, -.04, .359, .21);
        radio.sign(0, .24, -.064, "CARRIER    /    MHz", .092, porcelain, 1, 4);
        radio.face(0, -.434, -.064, 1.05, .122, ink);
        radio.sign(0, -.461, -.061, "VHF  /  50 Ohm", .071, enamel, 1, 4);
        for (int j = 0; j < 6; j++) {
            float a = -2.25f + j * .90f;
            radio.face(.187 * sinf(a), .187 * cosf(a), -.061, .021, .028, ink);
        }
        radio.dial(0, 0, -.066, .156, .038, steel);
        radio.dial(0, 0, -.045, .119, .055, ink);
        for (int j = 0; j < 4; j++)
            radio.slab(.425, -.18 - .046 * j, -.061, .225, .021, .014, black);
    }
}
void serviceMotion(int room) {
    if (room == 1) {
        // Retracting shutter exposes the clogged screen. The captive
        // screw stays on the shutter when it slides into the upper pocket.
        Rack bayB(jobs[COVER].p, Z);
        float lift = smooth(g.shutter);
        if (lift < 1) {
            float h = 1.04f * (1 - lift);
            bayB.slab(0, lift * .52, -.061, .703, h, .047, steel);
            if (lift < .45f) {
                bayB.face(0, .266 + lift, -.036, .627, .225, ink);
                bayB.sign(0, .282 + lift, -.033, "INTAKE B", .089, porcelain, 2, 4);
                bayB.sign(0, .191 + lift, -.033, "PF-03  /  250 Pa", .05, white, 1, 4);
                bayB.dial(0, lift, -.04, .092, .024, black);
                bayB.dial(0, lift, -.017, .063, .018, nickel);
                float a = g.pct[COVER] * 19;
                V x = Z * cosf(a) + Y * sinf(a), y = Y * cosf(a) - Z * sinf(a);
                for (int i = 0; i < 2; i++)
                    plane(bayB.pt(0, lift, .002), x * (i ? .016 : .092), y * (i ? .092 : .016), black);
            }
        }
        Rack tray(fixture(CASSETTE), Z);
        tray.slab(0, -.049, -.237, .692, .137, .397, iron);
        tray.slab(0, 0, -.059, .715, .243, .047, ink);
        tray.slab(0, .017, -.033, .677, .174, .017, steel);
        tray.face(0, .071, -.023, .329, .057, black);
        tray.sign(0, .057, -.021, "F2   /   H13", .039, porcelain, 1);
        for (int k : signs) {
            tray.slab(k * .166, 0, -.013, .031, .06, .079, nickel);
            tray.slab(k * .331, .048, -.248, .031, .135, .369, nickel);
            tray.slab(k * .357, -.047, -.234, .028, .031, .389, black);
            tray.dial(k * .279, .003, -.022, .019, .008, black, 0, 6);
        }
        rod(tray.pt(-.181, 0, .021), tray.pt(.181, 0, .021), .023, steel);
        // Pleated fabric in a separate mesh under the granular layer. Each
        // fold retains its own dust until a nozzle has actually passed over it.
        if (g.filter.travel > .01f) {
            V bed = cartridgeBed();
            tray.slab(0, .061, -.216, .619, .058, .258, black);
            for (int i = 0; i < Cartridge::folds; ++i) {
                V q = bed + Z * g.filter.center(i);
                for (int k : signs) {
                    V slope = Z * (.5f * Cartridge::pitch * k) - Y * .023f;
                    plane(q + slope * .5f, X * .243, slope, k < 0 ? stripe : white);
                }
            }
            for (int k : signs)
                tray.slab(0, .115, -.215 + k * .134f, .635, .026, .022, steel);
        }
        Rack delta({-2.23, .746, 11.87}, Z);
        delta.slab(0, 0, -.018, .54, .179, .059, black);
        delta.face(0, 0, .015, .481, .133, mint * .048f, 10);
        char value[26];
        snprintf(value, sizeof(value), "dP  %03d Pa", pressureDrop());
        delta.sign(0, -.028, .018, value, .071, pressureDrop() > 110 ? amber : mint, 1, 4);
        Rack fit(jobs[FITTING].p, -Z);
        fit.dial(0, 0, -.08, .066, .081, nickel, 0, 6);
        float a = g.pct[FITTING] * PI * 1.5f;
        rod(fit.pt(0, 0, .002), fit.pt(.054 * cosf(a), .054 * sinf(a), .002), .006, porcelain, 3, 5);
        fit.slab(0, .257, -.093, .482, .112, .116, ink);
        fit.sign(0, .232, -.031, done(FITTING) ? "SEALED" : "LEAK", .076, done(FITTING) ? mint : amber, 1, 4);
        Rack plug(fixture(PLUG), X);
        plug.dial(0, 0, -.111, .069, .119, iron);
        plug.dial(0, 0, -.024, .082, .037, stripe, 0, 12);
        plug.dial(0, 0, .014, .043, .045, black);
        cable(plug.pt(0, 0, .052), plug.pt(-.51, .38, -.12), .52, .024, ink);
        Rack led(jobs[PLUG].p, X);
        led.face(.318, 0, -.146, .286, .098, ink);
        led.sign(.318, -.024, -.142, done(PLUG) ? "LINK" : "NC", .067, done(PLUG) ? mint : amber, 1, 4);
    }
    if (room == 2) {
        Rack tune(jobs[TUNE].p, -Z);
        float a = -2.25f + .90f * g.dial;
        tune.dial(0, 0, -.04, .096, .081, iron, 0, 24);
        for (int j = 0; j < 18; j++) {
            float b = a + j * PI / 9;
            tune.dial(.093 * sinf(b), .093 * cosf(b), -.024, .008, .064, black, 0, 5);
        }
        rod(tune.pt(0, 0, .042), tune.pt(.094 * sinf(a), .094 * cosf(a), .042), .008, porcelain, 3, 6);
        tune.face(-.395, .037, -.062, .407, .174, black);
        tune.sign(-.395, 0, -.059, done(RELAY) ? channels[g.channel] : "--.-", .106,
                  done(TUNE) ? mint : amber, 1, 4);
        tune.sign(.404, .025, -.061,
                  done(TUNE)      ? "LOCK"
                  : !arc.fixed[2] ? "CRC"
                  : done(RELAY)   ? "SEEK"
                                  : "OFF",
                  .082, done(TUNE) ? mint : amber, 1, 4);
    }
    if (room == 3 && g.choice) {
        Rack panel(jobs[COMMISSION].p, Z);
        panel.slab(0, -.058, -.207, .755, .869, .254, iron);
        panel.panel(0, -.062, -.126, .697, .799, enamel);
        panel.face(0, .198, -.059, .633, .167, ink);
        panel.sign(0, .171, -.056, g.choice == 1 ? "H2O / FEED" : "RF / COUPLER", .079, porcelain, 2, 4);
        panel.face(0, -.116, -.059, .226, .361, black);
        for (int k : signs)
            panel.face(k * .227, -.121, -.054, .06, .268, done(COMMISSION) ? mint : amber, 5);
        V grip = fixture(COMMISSION);
        rod(grip - X * .076, grip, .042, steel);
        rod(grip - Z * .169, grip + Z * .169, .041, done(COMMISSION) ? steel : cobalt);
        panel.sign(0, -.414, -.055, done(COMMISSION) ? "ON" : "OFF", .058,
                   done(COMMISSION) ? mint : porcelain, 1, 4);
    }
}
