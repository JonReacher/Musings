const SAVE_KEY = 'earthshift.relay09.shift.v1';
const PREF_KEY = 'earthshift.relay09.prefs.v1';
const PIN_KEY = 'earthshift.relay09.locker.v1';
function stored(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
}
function readSettings() {
    const s = { ...preferences },
        saved = stored(PREF_KEY);
    if (!saved) return s;
    // Upgrade the former default while respecting deliberate custom values.
    if (saved.signalRevision !== 2 && saved.interference === 0.34) delete saved.interference;
    for (const group of Object.values(groups))
        for (const [k, , options] of group) {
            const v = saved[k];
            if (typeof v !== typeof s[k]) continue;
            if (
                !options ||
                (typeof options[0] === 'string'
                    ? Number.isInteger(v) && v >= 0 && v < options.length
                    : Number.isFinite(v) && v >= options[0] && v <= options[1])
            )
                s[k] = v;
        }
    return s;
}
function report(error) {
    console.error(error);
    const el = $('#failure');
    el.innerHTML = '<strong>Relay offline</strong><pre></pre>';
    el.querySelector('pre').textContent = error?.message || String(error);
    el.hidden = false;
}
class Application {
    constructor() {
        this.mode = 'title';
        this.settings = readSettings();
        this.canvas = $('#view');
        this.generation = 0;
        this.last = 0;
        this.pacer = new FramePacer();
        this.saving = 0;
        this.print = null;
        this.photo = false;
        this.saveFailed = false;
        this.zoom = 0;
        this.menu = new Menu(this);
        this.files = new ShiftFiles(this);
        this.frame = this.frame.bind(this);
        this.canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            this.generation++;
            this.interrupted = true;
            this.idle();
        });
        this.canvas.addEventListener('webglcontextrestored', () => this.init().catch(report));
        document.addEventListener('visibilitychange', () => this.idle());
        window.addEventListener('pagehide', (e) => {
            if (this.mode === 'play') this.save();
            if (!e.persisted) this.sound?.dispose();
        });
        window.addEventListener('blur', () => {
            this.blurred = true;
            this.idle();
        });
        window.addEventListener('focus', () => {
            this.blurred = false;
            this.idle();
        });
        window.addEventListener('resize', () => (this.menu.dirty = true));
        document.addEventListener('fullscreenchange', () => this.menu.refresh());
    }
    get inactive() {
        return this.blurred || this.interrupted || document.hidden;
    }
    idle() {
        // A browser focus change is not a request for a pause menu. Drop
        // stale input and elapsed time, preserving the exact simulation.
        this.last = 0;
        this.pacer.reset();
        this.input?.clear();
        if (this.inactive) {
            if (this.game && this.mode === 'play') this.save();
            this.sound?.ctx?.suspend().catch(() => {});
        } else {
            if (this.sound?.ctx) this.sound.unlock();
            if (this.input) this.input.locked = document.pointerLockElement === this.canvas;
            this.menu.dirty = true;
        }
    }
    async init() {
        const generation = this.generation;
        let engine;
        try {
            engine = await initEngine(this.canvas, this.engine);
        } catch (error) {
            if (generation !== this.generation || this.canvas.getContext('webgl2')?.isContextLost()) return;
            throw error;
        }
        if (generation !== this.generation) return;
        this.engine = engine;
        this.game = engine.game;
        this.budget = new FrameBudget(engine.gl, this.settings);
        const portrait = this.s?.portrait;
        this.s = telemetry(this.game);
        if (this.sound) {
            this.s.portrait = !!portrait;
            this.sound.engine = engine;
            if (this.pin) engine.pin(this.pin);
        } else {
            this.sound = new SoundDesk(engine, this.settings);
            this.log = new ShiftLog(this);
            this.input = new Controls(this);
            this.load();
            await this.loadPhoto();
            if (generation !== this.generation) return;
            this.menu.open();
        }
        this.interrupted = false;
        this.apply(false);
        this.idle();
        // Replace a pending callback even after consecutive context losses.
        cancelAnimationFrame(this.raf);
        this.raf = requestAnimationFrame(this.frame);
    }
    load() {
        const save = stored(SAVE_KEY);
        if (!restorePoint(this.game, save?.point)) return;
        // Export is available before Continue. Read back the upgraded
        // checkpoint now, leaving the original on disk until the next save.
        this.savedText = JSON.stringify(save);
        const point = new Uint8Array(
            this.game.memory.buffer,
            this.game.checkpointBuffer(),
            this.game.checkpointSize()
        );
        const flags = new DataView(point.buffer, point.byteOffset).getUint32(0, true);
        save.point = Array.from(point);
        save.outside = !!(flags & (1 << 26));
        save.complete = !!(flags & (1 << 13));
        if (!Number.isFinite(save.flight) || save.flight < 0 || save.flight > 55) save.flight = 0;
        delete save.heard;
        delete save.seen;
        delete save.radio;
        this.saved = save;
    }
    hasSave() {
        return !!this.saved;
    }
    async loadPhoto() {
        const img = await readPrint(stored(PIN_KEY));
        if (img) {
            this.pin = img;
            this.engine.pin(img);
        }
    }
    pinPhoto() {
        const paper = document.createElement('canvas');
        const image = this.print.canvas;
        const ratio = Math.min(1, 780 / Math.max(image.width, image.height));
        paper.width = Math.round(image.width * ratio);
        paper.height = Math.round(image.height * ratio);
        const ctx = paper.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(image, 0, 0, paper.width, paper.height);
        this.pin = paper;
        this.engine.pin(paper);
        this.attached = true;
        this.menu.refresh();
        try {
            localStorage.setItem(PIN_KEY, JSON.stringify(paper.toDataURL('image/jpeg', 0.88)));
            this.notify('B / 16   PRINT STORED');
        } catch {
            this.notify('Pinned for this session only');
        }
    }
    unpin() {
        try {
            localStorage.removeItem(PIN_KEY);
        } catch {
            this.notify('Storage unavailable. Removed for this session.');
        }
        this.pin = null;
        this.engine.pin(null);
        this.attached = false;
        this.resume();
    }
    save() {
        const game = this.game;
        const start = game.save();
        if (game.checkpointRoom() < 0) return false;
        const point = [...new Uint8Array(game.memory.buffer, start, game.checkpointSize())];
        this.saved = {
            point,
            complete: !!this.s.complete,
            outside: !!this.s.outside,
            flight: this.s.flight,
            survey: this.s.survey,
            portrait: !!this.s.portrait,
        };
        if (this.s.rangeOpen)
            this.saved.journey = [...new Float32Array(game.memory.buffer, game.journey(), 17)];
        if (this.log.trail.length) this.saved.trail = this.log.trail.slice();
        const json = JSON.stringify(this.saved);
        if (json === this.savedText && !this.saveFailed) return true;
        try {
            localStorage.setItem(SAVE_KEY, json);
            this.savedText = json;
            this.saveFailed = false;
            return true;
        } catch {
            this.saveFailed = true;
            return false;
        }
    }
    saveLabel() {
        if (!this.hasSave()) return '';
        if (this.saved.outside)
            return this.saved.journey?.[4] ? 'Surface / Survey range' : 'Surface / Landing pad 07';
        const r = this.game.checkpointRoom();
        return 'Bay ' + two(r + 1) + ' / ' + stationName(r, this.game.checkpointChoice());
    }
    locationName() {
        if (this.s.outside)
            return this.s.driving
                ? 'Surface / PIP 02'
                : this.s.departed
                  ? 'Surface / Survey range'
                  : 'Surface / Landing pad 07';
        return 'Bay ' + two(this.s.bay + 1) + ' / ' + stationName(this.s.bay, this.s.choice);
    }
    apply(store = true) {
        const p = this.settings;
        if (this.requested !== p.quality || this.limit !== p.cap) {
            this.requested = p.quality;
            this.limit = p.cap;
            this.budget.reset();
        }
        this.config();
        this.sound?.levels();
        this.menu.refresh();
        if (store) {
            try {
                localStorage.setItem(PREF_KEY, JSON.stringify(p));
            } catch {
                this.notify('Settings active for this session');
            }
        }
    }
    config() {
        const p = this.settings;
        this.actual = this.budget.preset;
        this.game.config(
            this.actual,
            this.budget.limit,
            p.sensitivity,
            p.fov,
            p.bob,
            p.interference,
            p.vibration
        );
    }
    notify(text) {
        if (this.mode !== 'play') this.menu.message(text);
    }
    mute() {
        this.settings.mute = !this.settings.mute;
        if (!this.settings.mute) this.sound?.unlock();
        this.apply();
    }
    async fullscreen() {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
        } catch {
            this.notify('Fullscreen is unavailable in this browser view');
        }
    }
    setMode(next) {
        this.mode = next;
        document.body.className = next;
        this.canvas.style.cursor = '';
        this.canvas.setAttribute('aria-label', 'Earthshift · Lunar Relay 09');
        this.input.clear();
        this.last = 0;
        this.pacer.reset();
        if (next === 'play') {
            this.canvas.focus({ preventScroll: true });
            this.input.enter();
        } else {
            if (document.pointerLockElement) document.exitPointerLock();
            this.menu.open();
        }
    }
    begin(resume = false) {
        this.game.start(resume, resume ? this.saved.flight : 0, Math.floor(Math.random() * 0x1000000));
        this.game.catalogue(resume && Number.isInteger(this.saved.survey) ? this.saved.survey : 0);
        const road = resume && this.saved.journey;
        if (Array.isArray(road) && road.length === 17 && road.every(Number.isFinite)) {
            new Float32Array(this.game.memory.buffer, this.game.journey(), 17).set(road);
            this.game.resumeJourney();
        }
        this.photo = false;
        this.zoom = 0;
        this.s.update();
        this.s.portrait = !!(resume && this.saved.portrait && this.s.contacts === 7);
        this.log.start(resume ? this.saved : null);
        this.sound.pause(false);
        this.apply(false);
        this.save();
        this.setMode('play');
    }
    pause(section = '') {
        if (this.mode !== 'play') return;
        this.capture = false;
        this.game.pause(true);
        this.save();
        this.sound.pause(true);
        this.setMode('paused');
        if (section) this.menu.open(section);
    }
    resume() {
        this.game.pause(false);
        this.sound.pause(false);
        this.setMode('play');
    }
    end() {
        this.save();
        this.sound.reset();
        this.game.title();
        this.s.update();
        this.setMode('title');
    }
    camera(value) {
        if (this.s.caseOpen || this.s.lift > 0.1 || this.s.cycle || this.s.tuning >= 0) return;
        this.photo = value;
        this.zoom = 0;
        this.game.setPhoto(value, 0);
    }
    inspect() {
        const crew = this.game.visit();
        if (crew) {
            if (crew === 1) this.game.salute();
            else this.photograph(true);
            return true;
        }
        if (!this.game.inspect()) return false;
        this.pause('locker');
        return true;
    }
    magnify(dir) {
        this.zoom = Math.max(0, Math.min(5, this.zoom + dir));
        this.game.setPhoto(true, this.zoom);
    }
    photograph(group = false) {
        if ((!this.photo && !group) || this.s.cycle) return;
        this.group = group;
        this.capture = true;
        this.sound.beep(8);
    }
    makePrint() {
        this.capture = false;
        const label = this.group
            ? 'LARK 07   /   RELAY 09     ·     CREW HANDOVER'
            : 'LRS 09   /   ' + this.locationName().toUpperCase();
        this.print = new FieldPrint(this.canvas, label);
        if (this.group) this.s.portrait = true;
        this.attached = false;
        this.pause('print');
    }
    download() {
        this.print.canvas.toBlob((blob) => {
            if (!blob) return this.notify('Unable to export photograph');
            const label = this.group ? 'Crew-Handover' : this.locationName().replace(/[^a-z0-9]+/gi, '-');
            saveFile(blob, 'Earthshift-' + label + '.png');
        });
    }
    size() {
        const canvas = this.canvas;
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const print = this.actual === 0 ? 720 : 1080;
        if (this.capture && this.group) {
            canvas.width = (print * 16) / 9;
            canvas.height = print;
            return;
        }
        const limit = this.mode === 'play' ? this.budget.height : 900;
        const scale = this.capture
            ? Math.min(print / innerHeight, (print * 16) / 9 / innerWidth)
            : Math.min(dpr, limit / innerHeight, 2240 / innerWidth);
        const w = Math.max(1, Math.round(innerWidth * scale)),
            h = Math.max(1, Math.round(innerHeight * scale));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
    }
    frame(now) {
        if (this.interrupted) return;
        try {
            if (this.inactive) return;
            const ms = this.last ? Math.max(0.1, now - this.last) : 16.67;
            this.last = now;
            this.input.poll(now);
            if (this.mode === 'play') {
                const delta = Math.min(0.15, ms / 1000);
                this.input.feed();
                this.game.step(ms / 1000);
                this.s.update();
                this.log.tick();
                this.sound.tick(delta, this.s.flight);
                this.input.rumble(now);
                this.saving += delta;
                if (this.saving > 0.85) {
                    this.save();
                    this.saving = 0;
                }
                if (!this.pacer.present(now, this.settings.pace, this.capture)) return;
                // The closed airlock does not represent a walkable room.
                const frameTime = this.s.cycle ? 0 : this.pacer.span;
                if (!this.capture && frameTime && this.budget.adjust(frameTime, this.rh)) this.config();
                this.size();
                const c = this.canvas;
                if (this.capture && this.group) {
                    this.rh = this.game.crewPhoto(c.width, c.height);
                    if (!this.rh) {
                        this.capture = false;
                        this.size();
                    }
                } else if (this.capture) this.rh = this.game.expose(c.width, c.height);
                if (!this.capture) this.rh = this.game.draw(c.width, c.height, frameTime);
                this.s.refresh();
                if (this.capture) this.makePrint();
            } else if (this.menu.dirty || now - this.panelTime > 125) {
                this.panelTime = now;
                this.size();
                this.menu.draw();
                this.game.rasterTime(now / 1000);
                // The service terminal must stay legible on the lowest
                // gameplay preset, including after resuming a saved shift.
                this.game.draw(this.canvas.width, this.canvas.height, 0);
                this.s.refresh();
                document.body.className = this.mode;
            }
        } catch (error) {
            if (!this.engine.gl.isContextLost()) {
                this.failed = true;
                report(error);
            }
        } finally {
            if (!this.interrupted && !this.failed) this.raf = requestAnimationFrame(this.frame);
        }
    }
}
const app = new Application();
app.init().catch(report);
