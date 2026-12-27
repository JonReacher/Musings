// Suit mechanisms, station ambience and the landing score.
class SoundDesk {
    constructor(engine, settings) {
        this.engine = engine;
        this.settings = settings;
        this.library = new Map();
        this.mixerReady = false;
        this.suspended = false;
    }
    // This entry point runs directly in the user gesture. Enabling sound
    // never blocks play, including on browsers that prohibit autoplay.
    unlock() {
        if (this.failed) return;
        if (this.ctx) {
            if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => {});
            return;
        }
        try {
            try {
                this.ctx = new AudioContext({ sampleRate: 32000 });
            } catch {
                this.ctx = new AudioContext();
            }
            const c = this.ctx;
            this.master = c.createGain();
            this.master.connect(c.destination);
            this.deck = c.createGain();
            this.deck.connect(this.master);
            this.scorebus = c.createGain();
            this.scorebus.connect(this.master);
            this.levels();
            this.initialize().catch((error) => console.warn('Suit audio unavailable', error));
        } catch {
            this.failed = true;
        }
    }
    async initialize() {
        const module = await WebAssembly.compile(decode64(embedded.mix));
        const c = this.ctx;
        const size = this.engine.soundSize;
        if (c.audioWorklet && typeof AudioWorkletNode === 'function') {
            const blob = new Blob([embedded.worklet], { type: 'text/javascript' });
            const url = URL.createObjectURL(blob);
            try {
                await c.audioWorklet.addModule(url);
                this.node = new AudioWorkletNode(c, 'relay-deck', {
                    numberOfInputs: 0,
                    numberOfOutputs: 1,
                    outputChannelCount: [2],
                    processorOptions: { module, size, initial: this.controls().slice() },
                });
                this.node.connect(this.deck);
            } catch {
                // Insecure HTTP and a few local file configurations do not
                // permit worklets. Schedule the same PCM in short buffers.
            } finally {
                URL.revokeObjectURL(url);
            }
        }
        if (!this.node) {
            const mix = new WebAssembly.Instance(module).exports;
            mix._initialize();
            this.local = new Uint32Array(mix.memory.buffer, mix.init(), size / 4);
            let next = c.currentTime;
            this.fill = () => {
                if (c.state !== 'running' || document.hidden) return;
                next = Math.max(next, c.currentTime);
                while (next < c.currentTime + 0.12) {
                    const n = 1024,
                        data = new Int16Array(mix.memory.buffer, mix.buffer(n), n * 2);
                    const pcm = c.createBuffer(2, n, 32000);
                    const l = pcm.getChannelData(0),
                        r = pcm.getChannelData(1);
                    for (let i = 0; i < n; i++) {
                        l[i] = data[i * 2] / 32768;
                        r[i] = data[i * 2 + 1] / 32768;
                    }
                    const src = c.createBufferSource();
                    src.buffer = pcm;
                    src.connect(this.deck);
                    src.start(next);
                    next += n / 32000;
                }
            };
            this.timer = setInterval(this.fill, 45);
        }
        this.mixerReady = true;
        this.publish();
    }
    controls() {
        const { game, soundSize } = this.engine;
        return new Uint32Array(game.memory.buffer, game.sound(), soundSize / 4);
    }
    publish() {
        if (!this.mixerReady) return;
        const data = this.controls();
        // Structured cloning a view also copies the entire backing buffer.
        // Send only the mixer controls, never the WebAssembly heap.
        if (this.node) this.node.port.postMessage(data.slice());
        else {
            const pending = this.local[0];
            this.local.set(data);
            this.local[0] |= pending;
        }
    }
    levels() {
        if (!this.master) return;
        const s = this.settings,
            t = this.ctx.currentTime;
        this.master.gain.setTargetAtTime(s.mute ? 0 : s.volume, t, 0.018);
        this.scorebus.gain.setTargetAtTime(s.music * 0.78, t, 0.17);
        this.deck.gain.setTargetAtTime(this.suspended ? 0.28 : 1, t, 0.09);
    }
    beep(id = 0) {
        this.engine.game.beep(id);
        this.publish();
    }
    load(key) {
        if (!this.ctx) return Promise.resolve(null);
        if (!this.library.has(key)) {
            this.library.set(
                key,
                this.ctx.decodeAudioData(decode64(embedded[key]).buffer).catch(() => null)
            );
        }
        return this.library.get(key);
    }
    async begin(clip) {
        const buffer = await this.load(clip.key);
        if (!buffer || this.suspended || clip.source || clip !== this.score || clip.time >= buffer.duration)
            return;
        const src = this.ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(this.scorebus);
        clip.start = this.ctx.currentTime - clip.time;
        clip.stall = 0;
        clip.source = src;
        src.start(0, Math.max(0, clip.time));
    }
    halt(clip) {
        if (!clip?.source) return;
        clip.time = Math.max(clip.time, this.ctx.currentTime - clip.start);
        clip.source.stop();
        clip.source = null;
    }
    reset() {
        this.halt(this.score);
        this.score = null;
        this.levels();
    }
    dispose() {
        this.mixerReady = false;
        clearInterval(this.timer);
        this.node?.port.close();
        this.node?.disconnect();
        this.ctx?.close().catch(() => {});
    }
    pause(on) {
        this.suspended = on;
        if (this.score) {
            if (on) this.halt(this.score);
            else this.begin(this.score);
        }
        this.levels();
        this.publish();
    }
    approach(elapsed = 0) {
        this.halt(this.score);
        this.score = { key: 'approach', time: elapsed };
        this.begin(this.score);
    }
    advance(clip, dt) {
        if (clip.source) {
            const t = this.ctx.currentTime - clip.start;
            if (t > clip.time) {
                clip.time = t;
                clip.stall = 0;
                return;
            }
            // A browser can report a running graph with a frozen clock
            // if no output device is connected. Keep time with the landing.
            clip.stall += dt;
            if (clip.stall < 0.45) return;
            this.halt(clip);
        }
        clip.time += dt;
    }
    tick(dt, flight) {
        if (this.suspended) return;
        if (this.score) {
            this.advance(this.score, dt);
            if (Math.abs(this.score.time - flight) > 0.75 && flight < 52) this.approach(flight);
            else if (this.score.time > 52.5) this.score = null;
        }
        this.publish();
    }
}
