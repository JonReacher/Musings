const rooms = ['Service dock', 'Air plant', 'Operations', 'Expansion'];
const areas = ['Service dock', 'Air plant', 'Operations', 'Glasshouse', 'Observatory', 'Surface'];
const stationName = (r, choice = 0) => (r === 3 && choice ? areas[2 + choice] : rooms[r]);
const two = (x) => String(x).padStart(2, '0');
const siteNames = ['Bright Rim', 'Split Peak', 'Keel Basin', 'Service dock'];
const terrainMarks = [
    [102, -57],
    [-7, -133],
    [-103, -28],
    [1.75, -0.54],
];
// Recent survey traverse, in metres from the station. Keep the record small
// even for multi-hour drives. A recall is a discontinuity, never a line
// straight across the basin.
const maxTrail = 640;
function readTrail(points) {
    if (!Array.isArray(points)) return [];
    return points
        .slice(-maxTrail)
        .filter(
            (p) =>
                Array.isArray(p) &&
                p.length === 2 &&
                p.every(Number.isInteger) &&
                Math.abs(p[0]) <= 133 &&
                p[1] >= -149 &&
                p[1] <= 87
        );
}

// Track the rover's actual traverse for the portable survey terminal.
class ShiftLog {
    constructor(app) {
        this.app = app;
        this.trail = [];
    }
    start(saved) {
        const { s, sound } = this.app;
        this.trail = readTrail(saved?.trail);
        this.driving = s.driving;
        this.beacon = s.done(30);
        sound.reset();
        if (this.beacon && s.flight < 52) sound.approach(s.flight);
    }
    tick() {
        const { s, sound } = this.app;
        if (s.driving || this.driving) {
            const last = this.trail.at(-1);
            const x = Math.round(s.roverX),
                z = Math.round(s.roverZ);
            if (!last || Math.hypot(x - last[0], z - last[1]) >= (s.driving ? 2.1 : 1)) {
                this.trail.push([x, z]);
                if (this.trail.length > maxTrail) this.trail.shift();
            }
        }
        if (s.done(30) && !this.beacon) sound.approach(s.flight);
        this.beacon = s.done(30);
        this.driving = s.driving;
    }
}
