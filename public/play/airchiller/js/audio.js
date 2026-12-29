// airchilleR - motore audio: tutto sintetizzato, nessun campione.
const Sound = (() => {
  let ac, master, conv, shaper, noise, tap; // catena fissa
  let bus, send, dirt;                        // ingressi: si buttano e si ricreano per zittire tutto all'istante
  const voices = new Set();
  const cache = new Map();
  const SCALES = {
    notturna: { name: 'Notturna', s: [0, 2, 3, 7, 8] },
    blues: { name: 'Blues', s: [0, 3, 5, 7, 10] },
    solare: { name: 'Solare', s: [0, 2, 4, 7, 9] },
    orientale: { name: 'Orientale', s: [0, 1, 5, 7, 8] }
  };
  let scale = 'notturna';
  const NAMES = ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  const midi = deg => 36 + 12 * Math.floor(deg / 5) + SCALES[scale].s[((deg % 5) + 5) % 5];
  const freq = m => 440 * 2 ** ((m - 69) / 12);

  function init() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    master = ac.createGain(); master.gain.value = .85;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .002; comp.release.value = .16;
    master.connect(comp); comp.connect(ac.destination);
    tap = comp;
    // riverbero: rumore che decade
    const len = ac.sampleRate * 1.6 | 0, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    conv = ac.createConvolver(); conv.buffer = ir; conv.connect(master);
    // distorsione per la corda elettrica
    shaper = ac.createWaveShaper(); const cv = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) cv[i] = Math.tanh((i / 511.5 - 1) * 9) * .42;
    shaper.curve = cv; const cab = ac.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = 3400;
    shaper.connect(cab); cab.connect(master); const cr = ac.createGain(); cr.gain.value = .22; cab.connect(cr); cr.connect(conv);
    inputs();
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const n = noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    ac.resume();
  }

  function inputs() {
    bus = ac.createGain(); bus.connect(master);
    send = ac.createGain(); send.gain.value = .22; send.connect(conv);
    dirt = ac.createGain(); dirt.connect(shaper);
  }
  // silenzio immediato: spegne le voci tenute e scollega tutto cio' che sta suonando o e' gia' programmato
  function silence() {
    if (!ac) return; for (const v of [...voices]) v.kill();
    for (const n of [bus, send, dirt]) n.disconnect(); inputs();
    const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(0, t); master.gain.setTargetAtTime(.85, t + .12, .04); // copre anche la coda del riverbero
  }
  // app in secondo piano: silenzio e motore audio fermo
  function sleep() { if (!ac) return; silence(); ac.suspend().catch(() => {}); }
  // ogni voce tenuta va confermata di continuo; se nessuno la conferma muore da sola
  function sweep() { const n = performance.now(); for (const v of [...voices]) if (n - v.seen > 450) v.kill(); }

  // Karplus-Strong (1983): un soffio di rumore che gira in una linea di ritardo lunga quanto la nota
  function pluckBuffer(m, sr) {
    const f = freq(m), P = sr / f + .5; let n = Math.floor(P), fr = P - n;
    if (fr < .1) { n--; fr++; }
    const C = (1 - fr) / (1 + fr), T60 = Math.min(5, Math.max(.9, 5 - (m - 36) * .07));
    const rho = 10 ** (-3 / (f * T60)), len = sr * Math.min(3.2, T60) | 0;
    const line = new Float32Array(n), out = new Float32Array(len), raw = new Float32Array(n);
    let lp = 0; for (let i = 0; i < n; i++) { lp += .7 * ((Math.random() * 2 - 1) - lp); raw[i] = lp; }
    const pick = Math.max(1, n * .18 | 0); let mean = 0;
    for (let i = 0; i < n; i++) { line[i] = raw[i] - raw[(i + n - pick) % n]; mean += line[i] / n; }
    for (let i = 0; i < n; i++) line[i] -= mean;
    let i = 0, x1 = 0, y1 = 0, pk = 0;
    for (let k = 0; k < len; k++) {
      const j = i + 1 === n ? 0 : i + 1, x = .5 * (line[i] + line[j]) * rho, y = C * x + x1 - C * y1;
      out[k] = line[i]; line[i] = y; x1 = x; y1 = y; i = j;
      const a = Math.abs(out[k]); if (a > pk) pk = a;
    }
    const fade = sr * .15; for (let k = 0; k < len; k++) out[k] *= .8 / pk * Math.min(1, (len - k) / fade);
    return out;
  }
  function getPluck(m) {
    let b = cache.get(m);
    if (!b) { const d = pluckBuffer(m, ac.sampleRate); b = ac.createBuffer(1, d.length, ac.sampleRate); b.copyToChannel(d, 0); cache.set(m, b); }
    return b;
  }
  const env = (g, t, peak, dec) => { g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0008, t + dec); };
  const amp = (t, peak, dec, wet = 1) => { const g = ac.createGain(); env(g, t, peak, dec); g.connect(bus); if (wet) g.connect(send); return g; };

  function string(m, vel, t, kind, inst) {
    if (kind === 2) m = Math.min(96, m + 12);
    const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = getPluck(m); lp.type = 'lowpass'; lp.frequency.value = Math.min(16000, freq(m) * 2 + 500 + vel * vel * 9000);
    g.gain.setValueAtTime((kind === 1 ? .55 : .8) * (.25 + .75 * vel), t);
    if (inst) { // la stessa corda si smorza quando la ripizzichi
      const o = inst.voice; if (o) { o.gain.cancelScheduledValues(t); o.gain.setTargetAtTime(0, t, .012); } inst.voice = g;
    }
    s.connect(lp); lp.connect(g);
    if (kind === 1) g.connect(dirt); else { g.connect(bus); g.connect(send); }
    s.start(t);
  }
  function osc(type, f, t, dec, out) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(out); o.start(t); o.stop(t + dec + .05); return o; }
  function hiss(t, type, f, q, peak, dec, wet) {
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = noise; s.loop = true;
    b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(amp(t, peak, dec, wet));
    s.start(t, Math.random() * .8); s.stop(t + dec + .05);
  }
  const DRUMS = ['Cassa', 'Tom', 'Rullante', 'Charleston', 'Piatto', 'Clap'];
  function drum(k, vel, t) {
    const v = .3 + .7 * vel;
    if (k === 0) { const o = osc('triangle', 190, t, .4, amp(t, v * 1.1, .4, 0)); o.frequency.exponentialRampToValueAtTime(52, t + .11); hiss(t, 'lowpass', 2600, .5, v * .5, .02, 0); }
    if (k === 1) { const o = osc('sine', 210, t, .5, amp(t, v * .95, .48)); o.frequency.exponentialRampToValueAtTime(105, t + .2); hiss(t, 'bandpass', 900, 1, v * .3, .05); }
    if (k === 2) { const o = osc('triangle', 240, t, .16, amp(t, v * .55, .15)); o.frequency.exponentialRampToValueAtTime(150, t + .08); hiss(t, 'highpass', 1500, .6, v * .62, .19); }
    if (k === 3) hiss(t, 'highpass', 7800, .8, v * .5, .06 + vel * .05, 0);
    if (k === 4) { hiss(t, 'highpass', 4800, .5, v * .45, 1.3); hiss(t, 'bandpass', 3300, 3, v * .4, .5); }
    if (k === 5) for (const d of [0, .012, .026]) hiss(t + d, 'bandpass', 1500, 1.4, v * .8, d ? .16 : .02);
  }
  function key(m, vel, t, k) {
    const f = freq(m), v = .2 + .5 * vel;
    if (k === 0) { osc('sine', f, t, 1.3, amp(t, v, 1.3)); osc('sine', f * 2, t, .7, amp(t, v * .3, .7)); osc('sine', f * 14, t, .09, amp(t, v * .12, .08)); }
    if (k === 1) { osc('sine', f, t, 1.8, amp(t, v, 1.8)); osc('sine', f * 4, t, .5, amp(t, v * .35, .45)); }
    if (k === 2) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 5; lp.frequency.setValueAtTime(f * 7, t); lp.frequency.exponentialRampToValueAtTime(f * 1.4, t + .3); lp.connect(amp(t, v * .55, .6)); osc('sawtooth', f, t, .6, lp); osc('square', f * 1.004, t, .6, lp); }
  }
  function triangle(vel, t) { const v = .1 + .22 * vel; [1, 2.71, 4.13, 5.37].forEach((r, i) => osc('sine', 1480 * r, t, 2.2 / (1 + i * .5), amp(t, v / (1 + i * .6), 2.2 / (1 + i * .5)))); }
  // nastro: voce tenuta. Il volume e' programmato per spegnersi entro 0,3 s se il dito non la rinnova
  function voice(kind) {
    const t = ac.currentTime, o = ac.createOscillator(), o2 = ac.createOscillator(), lfo = ac.createOscillator(), ld = ac.createGain(), lp = ac.createBiquadFilter(), g = ac.createGain(), all = [o, o2, lfo];
    o.type = kind ? 'sawtooth' : 'sine'; o2.type = 'triangle'; lp.type = 'lowpass'; lp.frequency.value = 2400; g.gain.setValueAtTime(0, t);
    lfo.frequency.value = 5.6; ld.gain.value = 9; lfo.connect(ld); ld.connect(o.detune); ld.connect(o2.detune);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(bus); g.connect(send); all.forEach(x => x.start());
    let first = true, dead = false, renewed = -1;
    const v = {
      seen: performance.now(),
      keep() { v.seen = performance.now(); const n = ac.currentTime; if (dead || n - renewed < .08) return; renewed = n; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(kind ? .2 : .34, n, .03); g.gain.setTargetAtTime(0, n + .3, .05); },
      set(m) { const f = freq(m), n = ac.currentTime; for (const x of [o, o2]) first ? x.frequency.setValueAtTime(f, n) : x.frequency.setTargetAtTime(f, n, .035); first = false; },
      stop() { if (dead) return; dead = true; voices.delete(v); const n = ac.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .06); all.forEach(x => x.stop(n + .5)); },
      kill() { if (!dead) { dead = true; voices.delete(v); all.forEach(x => { try { x.stop(); } catch (e) {} }); } g.disconnect(); }
    };
    voices.add(v); v.keep(); return v;
  }
  function ribbonNote(m, t) { osc('triangle', freq(m), t, .3, amp(t, .3, .3)); }
  function click(t, hi) { osc('square', hi ? 1760 : 1180, t, .04, amp(t, .16, .035, 0)); }
  return {
    init, silence, sleep, sweep, get held() { return voices.size; }, string, drum, key, triangle, voice, ribbonNote, click, midi, SCALES, DRUMS, pluckBuffer, freq,
    KEYS: ['Piano elettrico', 'Vibrafono', 'Synth'], STRINGS: ['Acustica', 'Elettrica', 'Arpa'], RIBBONS: ['Theremin', 'Lead'],
    get now() { return ac ? ac.currentTime : 0; }, get ready() { return !!ac; },
    get scale() { return scale; }, set scale(s) { if (SCALES[s]) scale = s; },
    name: deg => NAMES[midi(deg) % 12],
    stream() { const d = ac.createMediaStreamDestination(); tap.connect(d); return { stream: d.stream, off: () => tap.disconnect(d) }; }
  };
})();
