#pragma once
// Projection probes for the headless routes. No on-screen reticle,
// instructions or automatic choice of equipment depends on this data.
constexpr int ARC_TARGET = 32;
V marker(int task) {
    if (task >= 51)
        return cartridgeBed() + Z * g.filter.center(task - 51);
    if (task == 50)
        return cartridgeBed();
    if (task >= 47)
        return stores[task - 47].cell;
    if (task == 46)
        return eva::welcome + Y * 1.29f;
    if (task >= 43)
        return eva::destinationPoint(task - 43);
    if (task == 42)
        return eva::car.p + Y * .96f;
    if (task >= 36)
        return survey::center(task - 36);
    if (task == 35)
        return eva::craft() + Y * 3;
    if (task >= ARC_TARGET)
        return devices[task - ARC_TARGET].lens();
    if (task >= DUST1 && task <= DUST3)
        return jobs[task].p;
    if (task >= FILTER1 && task <= FILTER3)
        return jobs[task].p + X * .176f;
    if (consoleKey(task))
        return jobs[task].p;
    return fixture(task);
}
EXPOSE(project) float *project(int task) {
    static float point[4];
    if (task < 0 || (task >= NTASK && task < ARC_TARGET) || task > 66)
        return nullptr;
    V d = marker(task) - eye;
    float z = d.dot(forward);
    point[0] = d.dot(right) * focal / aspect;
    point[1] = -d.dot(up) * focal;
    point[2] = z;
    point[3] = d.len();
    return point;
}

// Compact, read-only snapshot for the browser. Keep this in lockstep with
// telemetry() in engine.js. Task progress and tool order follow the header.
EXPOSE(status) float *status() {
    static float values[129];
    V motors = rumble();
    float meta[] = {float(here()),
                    float(stage()),
                    float(g.choice),
                    float(g.aim),
                    float(arc.charge),
                    float(arc.spare),
                    float(arc.target),
                    float(amps()),
                    valveSetting(),
                    float(g.channel),
                    float(kit.chosen),
                    float(kit.open),
                    kit.lift,
                    float(kit.cursor),
                    float(kit.carry),
                    float(g.runningTask),
                    float(g.working),
                    float(g.valveHeld),
                    float(g.leverHeld),
                    float(g.hadUse),
                    float(torch),
                    g.focus,
                    float(g.crouching),
                    g.shift,
                    float(g.nextKey),
                    float(g.screenAim),
                    g.tool,
                    motors.x,
                    motors.y,
                    g.pos.x,
                    eye.y,
                    g.pos.z,
                    g.yaw,
                    g.pitch,
                    float(arc.collected),
                    float(arc.pack),
                    float(arc.ack),
                    float(kit.shown),
                    float(body.engaged),
                    float(done(START))};
    static_assert(sizeof(meta) == 40 * sizeof(float));
    memcpy(values, meta, sizeof(meta));
    for (int i = 0; i < NTASK; ++i)
        values[40 + i] = g.pct[i];
    for (int i = 0; i < slots; ++i)
        values[72 + i] = float(kit.cell[i]);
    for (int i = 0; i < 3; ++i) {
        values[78 + i] = arc.fixed[i];
        values[81 + i] = g.page[i];
        values[84 + i] = g.door[i];
        values[87 + i] = g.keyTime[i];
    }
    values[90] = eva::outside;
    values[91] = eva::cycle;
    values[92] = eva::flight;
    values[93] = eva::boundary;
    values[94] = eva::leaving;
    values[95] = eva::shutter;
    values[96] = float(survey::target());
    values[97] = float(survey::record);
    const auto &car = eva::car;
    values[98] = eva::boardTarget();
    values[99] = car.riding;
    values[100] = car.speed;
    values[101] = car.odometer;
    values[102] = car.p.x;
    values[103] = car.p.z;
    values[104] = car.bearing;
    values[105] = car.started;
    values[106] = eva::destination;
    values[107] = eva::contacts;
    values[108] = eva::receiverTarget();
    values[109] = eva::active;
    values[110] = eva::alignment;
    V blip = eva::active < 0 ? V{}
                             : eva::receivers[eva::active].mark(eva::active) -
                                   eva::receivers[eva::active].target(eva::active);
    values[111] = blip.x;
    values[112] = blip.y;
    values[113] = eva::meterReads;
    values[114] = eva::meterSite;
    values[115] = car.brake;
    values[116] = eva::rangeOpen();
    values[117] = eva::ease;
    values[118] = g.filter.travel;
    values[119] = g.filter.mask();
    values[120] = pressureDrop();
    values[121] = arc.exchange;
    values[122] = arc.layout;
    values[123] = g.filter.nozzle.x;
    values[124] = g.filter.nozzle.z;
    values[125] = arc.flash;
    for (int i = 0; i < 3; ++i)
        values[126 + i] = spareCharge(i, arc.layout);
    return values;
}
