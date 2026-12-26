#pragma once
// The screen cycles pages, or a physical row key selects a page directly.
void terminal(int r) {
    if (r >= 3)
        return;
    Rack wall({2.39, 1.59f, (r + 1) * 8 - .414f}, X);
    wall.slab(0, 0, 0, 1.17, 1.02, .18, steel);
    wall.slab(0, .024, .103, 1.085, .781, .069, black);
    wall.face(0, .024, .141, 1.007, .715, phosphor * .067, 12);
    wall.screws(0, 0, .096, 1.08, .93);
    char first[40], second[40], title[40];
    readings(r, first, second);
    const char *lines[3] = {first, second,
                            !arc.fixed[r] ? "ROM / CRC ERR"
                            : restored(r) ? "SEAL READY"
                                          : "SEAL INHIBITED"};
    const char *pages[] = {"STAT", "NET", "LOG"};
    snprintf(title, 40, "%02d.%s / %s", r + 1, pages[g.page[r]], labels[r]);
    if (g.page[r] == 1) {
        lines[0] = !arc.fixed[0]   ? "01 CRC / E40"
                   : !arc.fixed[1] ? "02 CRC / E42"
                   : !done(PLUG)   ? "02 LAN OPEN"
                                   : "01-02 LINK OK";
        lines[1] = !linked()       ? "NO ROUTE"
                   : !arc.fixed[2] ? "03 CRC / E43"
                   : !done(RELAY)  ? "03 BUS OPEN"
                   : done(TUNE)    ? "03 PHASE LOCK"
                                   : "03 NO LOCK";
        lines[2] = !linked() ? "REF OFFLINE" : r == 0 ? "REF 143.6 MHz" : "CLK / EXT";
    } else if (g.page[r] == 2) {
        const char *logs[][3] = {{"02 MAR 1996", "28.1 V  24.0 A", "PM10  003 ug/m3"},
                                 {"12 NOV 1998", "F2  dP 031 Pa", "P2  67 kPa"},
                                 {"19 MAY 2001", "RX   -83 dBm", "CLK   10 MHz"}};
        for (int j = 0; j < 3; j++)
            lines[j] = logs[r][j];
        if (done(START)) {
            lines[0] = "04  /  UPLINK";
            lines[1] = g.choice == 1 ? "BIO  240 kPa" : "RF   -83 dBm";
            lines[2] = "CRC   0000";
        }
    } else if (restored(r))
        lines[2] = done(GATE0 + r) ? "HATCH OPEN" : "SEAL NOMINAL";
    if (g.boot[r] > 0) {
        strcpy(title, "LRS BIOS  3.8");
        lines[0] = "256K RAM OK";
        lines[1] = g.boot[r] < .95 ? "BUS TEST OK" : "";
        lines[2] = g.boot[r] < .52 ? "MOUNT SYS" : "";
    }
    wall.sign(0, .269, .146, title, lo(.09f, .9f / hi(.1f, width(title, 2, 1, 0))), phosphor, 2, 4);
    wall.face(0, .216, .147, .9, .006, phosphor, 3);
    for (int i = 0; i < 3; i++) {
        float sz = lo(.089f, .918f / hi(.1f, width(lines[i], 1, 1, 0)));
        wall.sign(0, .083 - .139 * i, .149, lines[i], sz, i == 2 ? porcelain : phosphor, 1, 4);
    }
    if (int(clockS * 2) % 2)
        wall.face(-.421, -.268, .147, .053, .012, mint, 3);
    wall.slab(0, -.408, .115, 1, .172, .116, ink);
    for (int k = 0; k < 3; k++) {
        float z = g.keyTime[r] > .10f && g.key == k ? .166f : .183f;
        wall.slab(keyX(k), -.405, z, .274, .111, .039, g.page[r] == k ? nickel : iron);
        wall.sign(keyX(k), -.429, z + .022, pages[k], .071, g.page[r] == k ? porcelain : white, 1, 4);
    }
    Rack gate(jobs[GATE0 + r].p, X);
    gate.slab(0, 0, -.119, .381, .425, .176, iron);
    gate.dial(0, 0, -.062, .122, .085 - .04 * g.slide[r], black);
    gate.dial(0, 0, -.048, .094, .075 - .04 * g.slide[r], restored(r) ? mint : amber, 3, 24);
    gate.sign(0, -.027, .031 - .04 * g.slide[r], number[r + 1], .071, ink, 1, 4);
    gate.sign(0, .137, -.028, "HATCH", .065, white, 2, 4);
}
// Each pushbutton has a rubber boot, a steel collar and a travelling lamp.
void button(Rack p, float x, float y, float z, float radius, int job, bool on) {
    float progress = g.pct[job];
    bool busy = progress > 0 && progress < 1;
    float press = pressDepth(job);
    float d = z + .082f - .052f * press;
    p.dial(x, y, z - .012, radius * 1.42, .041, black, 0, 24);
    p.dial(x, y, z + .027, radius * 1.27, .022, steel, 0, 24);
    p.dial(x, y, z + .048, radius * 1.124, .011, ink, 0, 24);
    p.dial(x, y, z + .052, radius, .052 - .043f * press, on ? iron : stripe, 0, 24);
    V glow = on ? mint : busy ? ice : enabled(job) ? amber : iron * .38;
    p.dial(x, y, d + .023, radius * .87, .008, glow * .74f, 3, 24);
    p.dial(x, y, d + .032, radius * .675, .004, glow * .21f, 3, 24);
    p.face(x, y, d + .037, radius * .103, radius * .48, glow * 1.34f, 3);
    for (int t : signs) {
        p.slab(x + t * radius * 1.64, y, z + .023, .031, radius * 2.48, .122, steel);
        p.face(x + t * radius * 1.64, y, z + .085, .017, radius * .97, ink, 3);
    }
}
// The checksum fault and the optical port are on the same assembly.
void device(int r) {
    if (r >= 3)
        return;
    auto &d = devices[r];
    Rack p(d.center, X);
    bool bad = !arc.fixed[r];
    float w = d.halfW, h = d.halfH;
    if (r == 1) {
        p.panel(0, 0, -.103, 1.21, .74, steel);
        for (int k : signs) {
            V foot = p.pt(k * .458, .28, -.065);
            rod(foot, foot + Y * .229, .027, black);
            rod(foot + Y * .215, foot + Y * .418, .014, steel);
            p.slab(k * .542, 0, -.023, .054, .558, .039, ink);
            p.face(k * .542, .175, 0, .018, .137, stripe);
        }
        p.vents(0, -.199, -.027, .94, .125);
        p.slab(0, .077, -.022, .956, .333, .039, black);
        p.face(0, .08, 0, .919, .281, phosphor * .06, 12);
        p.sign(0, .115, .001, "02  /  ROUTER", .105, phosphor, 1, 4);
        p.sign(0, .003, .001,
               bad             ? "CRC ERROR"
               : g.boot[r] > 0 ? "INIT"
               : done(PLUG)    ? "LINK OK"
                               : "LAN OPEN",
               .083, bad ? amber : mint, 1, 4);
        for (int k = 0; k < 15; k++)
            p.face(-.42 + .06 * k, -.097, 0, .04, .023, bad ? (int(clockS * 8 + k) % 4 ? cobalt : ink) : mint,
                   3);
    }
    if (r == 2) {
        p.face(0, -.017, .002, .78, .085, black);
        p.sign(0, -.039, .004,
               bad             ? "E43 / SYNC"
               : g.boot[r] > 0 ? "REBOOT"
               : done(TUNE)    ? "EARTH LINK"
                               : "CRC OK",
               .073, bad ? amber : mint, 1, 4);
    }
    if (bad) {
        for (int i = 0; i < 9; i++) {
            float t = i * 4.81f + floorf(clockS * 13) * 1.947f;
            p.face(w * .44f * cosf(t * .41), h * (.7f * sinf(t)), .003, w * (.42f + .41f * sinf(t)),
                   .004 + (i % 3) * .003, i % 3 ? ice * .4 : porcelain * .8, 3);
        }
    }
    // Optical bootstrap socket. The IR diode and its bezel are fixed
    // geometry. Only an actual reply changes the state of the pilot lamp.
    Rack link(d.lens(), X);
    link.slab(.072, -.106, -.127, .329, .184, .153, iron);
    link.slab(.077, 0, -.094, .472, .24, .125, steel);
    link.slab(.077, 0, -.025, .453, .22, .025, ink);
    link.dial(0, 0, -.018, .099, .019, nickel, 0, 24);
    link.dial(0, 0, .001, .087, .007, black, 0, 24);
    link.dial(0, 0, .008, .066, .003, rgb(0x571f18), 0, 22);
    link.dial(0, 0, .011, .043, .004, rgb(0x221921), 0, 18);
    link.dial(-.016, .023, .015, .012, .001, stripe, 3, 8);
    link.sign(.19, .025, -.01, "IR-09", .053, white, 1);
    link.sign(.193, -.065, -.01, "ROM", .046, nickel, 1);
    link.dial(.26, -.005, -.012, .016, .009, bad ? amber : mint, 3, 12);
}
void instruments(int r) {
    optical::loose(r);
    serviceMotion(r);
    device(r);
    terminal(r);
    if (r == 0) {
        Rack bus({-2.718, 0, 4.78}, Z);
        bus.slab(0, .698, .247, 1.83, .191, .085, black);
        char line[40];
        snprintf(line, 40, "DC 28V   %02d A", amps());
        bus.sign(0, .662, .295, line, .142, amps() == 24 ? mint : ice, 1, 4);
        for (int j = 0; j < 3; j++) {

            if (amps() > 24)
                bus.face(.56 * (j - 1), .974, .294, .29, .02, cobalt, 3);
        }
    } else if (r == 1) {
        Rack wheel({2.65, 0, 11.1}, -Z);
        wheel.slab(0, .755, .244, 1.46, .322, .12, black);
        char pressure[30];
        snprintf(pressure, sizeof pressure, "O2  %02d kPa   /   %s", int(valveSetting() * 100),
                 done(VALVE) ? "REG" : "P2");
        wheel.sign(0, .635, .308, pressure, .085, done(VALVE) ? mint : enamel, 1, 4);
        for (int j = 0; j < 40; j++) {
            float f = (j + .5) / 40;
            wheel.face((f - .5) * 1.29, .813, .307, .028, .097, (f > .55 && f < .79) ? mint : iron, 3);
        }
        wheel.face((valveSetting() - .5) * 1.29, .813, .315, .027, .163, porcelain, 3);
        wheel.face(0, 1.972, .304, .381, .029, ink, 3);
        for (int k : signs) {
            V p = wheel.pt(k * .698, 1.728, .316);
            float a = 3.86f - (valveSetting() * 4.6f) + k * .12f;
            rod(p, p + (wheel.a * cosf(a) + Y * sinf(a)) * .114f, .006, cobalt, 0, 8);
        }
        // Repeat pressure on the centre spindle. The long gauge below the
        // wheel can fall outside the helmet view at arm's length.
        V hub = jobs[VALVE].p - X * .208;
        rod(hub + X * .01, hub - X * .009, .114, ink, 0, 28);
        for (int i = 0; i <= 24; i++) {
            float q = i / 24.f;
            float theta = (q - .5f) * 4.15f;
            V ray = Y * cosf(theta) - Z * sinf(theta);
            rod(hub - X * .012 + ray * .081, hub - X * .012 + ray * .098, .0055,
                q > .55f && q < .79f ? mint : steel, 3, 5);
        }
        float theta = (valveSetting() - .5f) * 4.15f;
        V stem = hub - X * .018;
        rod(stem, stem + (Y * cosf(theta) - Z * sinf(theta)) * .088, .005, porcelain, 3, 8);
        rod(hub - X * .016, hub - X * .028, .017, steel);
        Rack intake({-2.56, 0, 12.64}, Z);
        for (int j = 0; j < 3; j++) {
            float x = .77f * (j - 1);
            intake.face(x, .923, .354, .102, .031, done(FILTER1 + j) ? mint : amber, 3);
        }
    } else if (r == 2) {
        Rack p({1.87, 0, 21.79}, X);
        p.slab(0, 1.511, .224, .94, .108, .075, ink);
        p.sign(0, 1.482, .266, done(RELAY) ? "BUS ONLINE" : "BUS OPEN", .083, done(RELAY) ? mint : amber, 1,
               4);
        for (int k : signs)
            p.face(.39 * k, 1.513, .266, .076, .036, done(RELAY) ? mint : amber, 3);
        for (int k = 0; k < 2; k++) {
            Rack terminal({-2.601, 0, 19.15f + 1.82f * k}, Z);
            button(terminal, 0, .858, .324, .121, GARDEN + k, done(GARDEN + k));
            terminal.sign(.417, .826, .326,
                          g.choice == k + 1     ? "LIVE"
                          : enabled(GARDEN + k) ? "RDY"
                                                : "---",
                          .095, enabled(GARDEN + k) ? amber : mint, 1, 4);
            terminal.sign(0, .54, .33, done(TUNE) ? "MODULE BUS" : "K4   0 V", .071,
                          done(TUNE) ? mint : amber, 1, 4);
        }
    } else {
        Rack p({0, 0, 29.83}, X);
        button(p, 0, 1.078, .492, .107, START, done(START));
        p.face(0, 1.45, .344, 1.274, .481, navy, 12);
        p.sign(0, 1.498, .351,
               done(START)     ? "04  /  ONLINE"
               : g.choice == 1 ? "GROW LAMPS"
                               : "EARTH LINK",
               .117, phosphor, 2, 4, .004);
        p.sign(0, 1.37, .353,
               done(START)        ? "BUS   28.0 V"
               : done(COMMISSION) ? "STANDBY"
               : g.choice == 1    ? "P4   0 kPa"
                                  : "RX   --- dBm",
               .095, white, 1, 4);
        p.face(0, 1.279, .35, 1.07, .009, done(START) ? mint : amber, 3);
    }
}
