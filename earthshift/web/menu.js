// Off-screen phosphor raster for the movable 3D terminal in terminal.h.
// No DOM menu, cursor marker, captions or task data are drawn over play.
const $ = (selector) => document.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const preferences = {
    quality: 3,
    cap: 0,
    pace: 0,
    fov: 68,
    bob: reducedMotion ? 0 : 0.55,
    signalRevision: 2,
    interference: reducedMotion ? 0 : 1.05,
    sensitivity: 1,
    invert: false,
    vibration: true,
    volume: 0.82,
    music: 0.85,
    mute: false,
    drag: false,
};
const qualityNames = ['Eco', 'Balanced', 'Fine', 'Adaptive'];
const groups = {
    display: [
        ['quality', 'Graphics', qualityNames],
        ['cap', 'Render limit', ['Auto', '360p', '480p', '540p', '720p', '900p', '1080p']],
        ['pace', 'Frame limit', ['Display', '60 FPS', '30 FPS']],
        ['fov', 'Field of view', [54, 88, 2, '°']],
        ['interference', 'VHS / CRT', [0, 1.5, 0.05, '%']],
        ['display', 'Fullscreen'],
    ],
    input: [
        ['sensitivity', 'Look speed', [0.25, 2.5, 0.05, '%']],
        ['invert', 'Invert Y'],
        ['bob', 'Head motion', [0, 1, 0.05, '%']],
        ['drag', 'Drag to look'],
        ['vibration', 'Vibration'],
    ],
    audio: [
        ['volume', 'Master level', [0, 1, 0.05, '%']],
        ['music', 'Landing score', [0, 1, 0.05, '%']],
        ['mute', 'Mute'],
    ],
};
const green = '#94f3c0',
    dim = '#66bb97',
    pale = '#d0f8d9',
    warm = '#ffc17b',
    dark = '#08221e';

class Menu {
    constructor(app) {
        this.app = app;
        this.raster = document.createElement('canvas');
        this.raster.width = 1024;
        this.raster.height = 768;
        this.ctx = this.raster.getContext('2d', { alpha: false });
        this.rows = [];
        this.dirty = true;
        app.canvas.addEventListener('mousemove', (e) => this.pointer(e, false));
        app.canvas.addEventListener('mousedown', (e) => {
            if (!e.button) this.pointer(e, true);
        });
        Promise.all([document.fonts.load('600 90px Barlow'), document.fonts.load('30px DM')])
            .then(() => this.refresh())
            .catch(() => {});
    }
    open(section = '') {
        this.section = section;
        this.index = 0;
        this.note = '';
        this.typing = false;
        this.map = null;
        this.refresh();
    }
    message(text) {
        this.note = text;
        this.dirty = true;
    }
    refresh() {
        this.dirty = true;
        if (!this.app.s || this.app.mode === 'play') return;
        const a = this.app,
            s = a.s,
            tab = this.section;
        const paused = a.mode === 'paused';
        const back = () => this.navigate('back');
        this.rows = [];
        this.title = tab.toUpperCase();
        const add = (label, action, value = '') => this.rows.push({ label, action, value });
        const link = (label, page) => add(label, () => this.open(page));
        if (!tab) {
            const saved = a.hasSave();
            add(paused ? 'Resume' : saved ? 'Continue' : 'Begin shift', () =>
                paused ? a.resume() : a.begin(saved)
            );
            if (paused && s.outside && s.rangeOpen) link('Survey chart', 'chart');
            if (!paused && saved) link('New shift', 'reset');
            link('Settings', 'settings');
            link('Shift files', 'saves');
            if (paused) add('End shift', () => a.end());
        } else if (tab === 'reset' || tab === 'import') {
            this.title = tab === 'reset' ? 'Replace shift?' : 'Load shift?';
            add('Cancel', back);
            add('Confirm', () => (tab === 'reset' ? a.begin(false) : a.files.accept()));
        } else if (tab === 'settings') {
            link('Display', 'display');
            link('Input', 'input');
            link('Audio', 'audio');
            add('Back', back);
        } else if (groups[tab]) {
            for (const [key, label, options] of groups[tab]) {
                const v = key === 'display' ? !!document.fullscreenElement : a.settings[key];
                const list = options && typeof options[0] === 'string';
                const value = !options
                    ? v
                        ? 'On'
                        : 'Off'
                    : list
                      ? options[v]
                      : Math.round(v * (options[3] === '%' ? 100 : 1)) + options[3];
                add(
                    label,
                    (dir) => {
                        if (key === 'display') return a.fullscreen();
                        if (!options) a.settings[key] = !v;
                        else if (list) a.settings[key] = (v + dir + options.length) % options.length;
                        else
                            a.settings[key] = +Math.max(
                                options[0],
                                Math.min(options[1], v + options[2] * dir)
                            ).toFixed(2);
                        a.apply();
                    },
                    value
                );
            }
            add('Back', back);
        } else if (tab === 'saves') {
            if (a.hasSave()) add('Export shift', () => a.files.export());
            add('Load file', () => a.files.choose());
            add('Back', back);
        } else if (tab === 'chart') {
            this.title = 'Survey range';
            this.map ??= plotRange(a.game, s, a.log.trail);
            siteNames.forEach((name, i) =>
                add((i === 3 ? '09' : two(i + 1)) + '  ' + name, () => {
                    a.game.route(i);
                    a.s.update();
                    a.save();
                    a.resume();
                })
            );
            link('Recall rover', 'recall');
            add('Back', back);
        } else if (tab === 'recall') {
            this.title = 'Return to dock?';
            add('Cancel', back);
            add('Confirm', () => {
                a.game.recover();
                a.s.update();
                a.save();
                a.resume();
            });
        } else if (tab === 'print' || tab === 'locker') {
            this.title = tab === 'locker' ? 'Locker B / 16' : 'Exposure  /  09';
            if (tab === 'print') {
                add('Inscription', () => {
                    this.typing = true;
                    this.dirty = true;
                });
                add('Save PNG', () => a.download());
                add(a.attached ? 'Pinned' : 'Pin to B / 16', () => a.pinPhoto());
            } else add('Unpin', () => a.unpin());
            add('Return', () => a.resume());
        }
        this.index = Math.min(this.index, this.rows.length - 1);
    }
    type(e) {
        const print = this.app.print;
        e.preventDefault();
        if (e.key === 'Enter' || e.key === 'Escape') this.typing = false;
        else if (e.key === 'Backspace') print.inscribe(print.ink.slice(0, -1));
        else if (e.key.length === 1 && print.ink.length < 55) print.inscribe(print.ink + e.key);
        this.dirty = true;
    }
    keyboard(e) {
        const cmd = {
            KeyK: 'back',
            Escape: 'back',
            Backspace: 'back',
            ArrowUp: 'up',
            KeyW: 'up',
            ArrowDown: 'down',
            KeyS: 'down',
            ArrowLeft: 'left',
            KeyA: 'left',
            ArrowRight: 'right',
            KeyD: 'right',
            Enter: 'yes',
            Space: 'yes',
            KeyE: 'yes',
        }[e.code];
        if (!cmd) return;
        e.preventDefault();
        if (e.repeat && ['yes', 'back'].includes(cmd)) return;
        this.app.input.padMode(false);
        this.navigate(cmd);
    }
    navigate(cmd) {
        const a = this.app,
            n = this.rows.length;
        if (!n || a.inactive || a.mode === 'play') return;
        a.sound.unlock();
        this.typing = false;
        this.note = '';
        this.dirty = true;
        if (cmd === 'up' || cmd === 'down') {
            this.index = (this.index + (cmd === 'up' ? -1 : 1) + n) % n;
            a.sound.beep(9);
        } else if (cmd === 'back') {
            a.sound.beep(8);
            const tab = this.section;
            if (groups[tab]) this.open('settings');
            else if (tab === 'import') this.open('saves');
            else if (tab === 'recall') this.open('chart');
            else if (tab && !['chart', 'print', 'locker'].includes(tab)) this.open();
            else if (a.mode === 'paused') a.resume();
        } else if (cmd === 'yes' || cmd === 'left' || cmd === 'right') {
            const row = this.rows[this.index];
            if (cmd !== 'yes' && !row.value) return;
            a.sound.beep(9);
            row.action(cmd === 'left' ? -1 : 1);
        }
    }
    pointer(e, pressed) {
        const a = this.app;
        if (a.mode === 'play' || a.inactive || !a.game) return;
        const p = a.game.panelHit((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight);
        if (!p) return;
        const [u, v] = new Float32Array(a.game.memory.buffer, p, 2);
        const x = u * 1024,
            y = v * 768;
        let i = this.rows.findIndex((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
        if (this.map && x < 580) {
            i = terrainMarks.findIndex(
                ([tx, tz]) =>
                    Math.hypot(57 + (tx + 133) * 3 - (x - 55) / 0.57, 54 + (87 - tz) * 3 - (y - 188) / 0.57) <
                    43
            );
        }
        a.canvas.style.cursor = i < 0 ? '' : 'pointer';
        if (i < 0 || (this.typing && !pressed)) return;
        if (this.index !== i) {
            this.index = i;
            this.dirty = true;
        }
        if (pressed) {
            e.preventDefault();
            this.navigate(this.rows[i].value && x < 747 ? 'left' : 'yes');
        }
    }
    text(value, x, y, size, color, align = 'left', limit = 900, heavy = false) {
        const c = this.ctx;
        c.textAlign = align;
        c.fillStyle = color;
        c.font = heavy ? '600 ' + size + 'px Barlow, sans-serif' : size + 'px DM, monospace';
        c.fillText(value.toUpperCase(), x, y, limit);
    }
    rule(x, y, w, color = dim, h = 2) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, w, h);
    }
    draw() {
        if (!this.dirty) return;
        const a = this.app,
            c = this.ctx,
            tab = this.section,
            paused = a.mode === 'paused';
        this.dirty = false;
        const preview = tab === 'print' || tab === 'locker' || tab === 'chart';
        const desk = !tab;
        const large = desk || this.rows.length < 4;
        const shade = c.createRadialGradient(510, 384, 20, 510, 384, 707);
        shade.addColorStop(0, '#0b2724');
        shade.addColorStop(1, '#020e10');
        c.fillStyle = shade;
        c.fillRect(0, 0, 1024, 768);
        this.text('LUNAR RELAY   /   09', 60, 73, 28, green);
        this.text(paused ? 'HOLD' : 'PDT   3.8', 959, 73, 28, warm, 'right');
        this.rule(60, 92, 901);
        this.text(
            desk ? 'EARTHSHIFT' : this.title,
            54,
            desk ? 223 : 166,
            desk ? 146 : 68,
            pale,
            'left',
            desk ? 790 : 898,
            true
        );
        if (desk) {
            // A screened half-moon, cut from the station maker's mark.
            for (let j = -9; j < 10; ++j) {
                const dx = Math.sqrt(3600 - j * j * 36);
                this.rule(889 - dx * 0.24, 170 + j * 6, dx * 1.24, j < 4 ? green : dim, 4);
            }
        }
        if (tab === 'chart') c.drawImage(this.map, 55, 188, 912 * 0.57, 816 * 0.57);
        if (tab === 'print' || tab === 'locker') {
            const source = tab === 'print' ? a.print.canvas : a.pin;
            const k = Math.min(515 / source.width, 470 / source.height);
            const w = k * source.width,
                h = k * source.height;
            c.drawImage(source, 313 - w / 2, 418 - h / 2, w, h);
        }
        if (['reset', 'recall', 'import', 'saves'].includes(tab)) {
            const label =
                tab === 'recall'
                    ? 'PIP 02   /   CREW TRANSFER'
                    : tab === 'import'
                      ? a.files.previewing.bay
                      : a.saveLabel() || 'NO LOCAL RECORD';
            this.text(label, 60, 237, 32, warm);
        }
        const x = preview ? 601 : 60,
            w = 960 - x;
        const step = preview ? 76 : large ? 80 : 67;
        const top = preview ? 194 : large ? 270 : 196;
        this.rows.forEach((row, i) => {
            const y = top + i * step;
            Object.assign(row, { x, y, w, h: step - 5 });
            const current = i === this.index;
            if (current) this.rule(x, y, w, green, row.h);
            else this.rule(x, y + row.h - 1, w, '#2e6559', 1);
            const color = current ? dark : green;
            const size = preview ? 30 : large ? 42 : 36;
            const baseline = y + row.h / 2 + size * 0.34;
            if (current) this.text('>', x + 13, baseline, size, color);
            this.text(row.label, x + 57, baseline, size, color, 'left', w - (row.value ? 425 : 74));
            if (row.value) this.text('<  ' + row.value + '  >', 940, baseline, size - 2, color, 'right', 340);
            else if (!preview)
                this.text(two(i + 1), 935, baseline - 2, size - 10, current ? dark : dim, 'right');
        });
        this.rule(60, 678, 901);
        const status =
            this.note ||
            (this.typing
                ? a.print.ink + '_'
                : a.saveFailed
                  ? 'RAM ONLY   /   DISK OFFLINE'
                  : paused
                    ? a.locationName()
                    : a.saveLabel() || 'LRS   /   STANDBY');
        this.text(status, 61, 720, 27, this.note || this.typing || a.saveFailed ? warm : dim, 'left', 874);
        a.canvas.setAttribute(
            'aria-label',
            [
                'Earthshift',
                this.title,
                ...this.rows.map((r, i) => (i === this.index ? 'Selected ' : '') + r.label + ' ' + r.value),
                status,
            ].join('. ')
        );
        a.engine.terminal(this.raster);
    }
}
