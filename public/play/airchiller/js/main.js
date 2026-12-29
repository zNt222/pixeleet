// airchilleR - palco, gesti, loop, sfida e clip.
{
const $ = id => document.getElementById(id), cv = $('cv'), g = cv.getContext('2d'), S = Shapes, D = S.D;
const C = { bg: '#0b0c0c', ivory: '#e4e8e4', acc: '#7dffa8', rec: '#ff5a4f', glass: 'rgba(11,12,12,.86)' };
const UI = "'Geist Mono',ui-monospace,Menlo,monospace", still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let W, H, K, list = [], screen = 'start', mode = 'draw', camOn = false, uid = 1, now = performance.now();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

function size() {
  const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1);
  if (W && (w !== W || h !== H)) for (const o of list) xform(o, p => { p.x *= w / W; p.y *= h / H; });
  W = w; H = h; K = Math.min(W, H); if (screen === 'start' && list.length) preset('copertina'); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); airRects = null;
}
let airRects = null;

/* ---------- strumenti ---------- */
const pts = o => o.type === 'string' ? [o.a, o.b] : o.type === 'keys' ? [o.r] : o.type === 'clap' ? [o.c] : o.p;
function xform(o, f) { pts(o).forEach(f); }
const clapper = { id: 'clap', type: 'clap', c: { x: 0, y: 0 }, last: {}, hit: 0 };
const mid = o => S.center(pts(o));
function add(o) {
  Object.assign(o, { id: uid++, hit: 0, v: o.v || 0, born: now, last: {} });
  if (o.type === 'string' && o.deg == null) {
    const L = D(o.a, o.b), max = Math.hypot(W, H) * .62; o.deg = clamp(Math.round((1 - (L - 55) / (max - 55)) * 23), 0, 23); // piu' lunga = piu' grave
  }
  if (o.type === 'drum' && o.k == null) { const r = Math.sqrt(S.area(o.p) / Math.PI) / K; o.k = r > .185 ? 0 : r > .14 ? 1 : r > .095 ? 2 : 3; }
  if (o.type === 'keys') { o.r.w = Math.max(o.r.w, 90); o.r.h = Math.max(o.r.h, 46); o.n = o.n || clamp(Math.round(o.r.w / 48), 3, 10); o.lit = []; }
  list.push(o); if (list.length > 24) list.shift(); return o;
}
const label = o => o.type === 'string' ? Sound.name(o.deg) : o.type === 'drum' ? Sound.DRUMS[o.k] : o.type === 'keys' ? Sound.KEYS[o.v] : o.type === 'ribbon' ? Sound.RIBBONS[o.v] : 'Triangolo';
// suona: t in tempo audio; key = tasto o grado del nastro; live = suonato dalla persona (non dal loop)
function play(o, vel, key = 0, live = true, t) {
  if (!Sound.ready) return; t = Math.max(t || 0, Sound.now + .001); vel = clamp(vel, .15, 1);
  if (o.type === 'string') Sound.string(Sound.midi(o.deg), vel, t, o.v, o);
  if (o.type === 'drum') Sound.drum(o.k, vel, t);
  if (o.type === 'keys') Sound.key(Sound.midi(10 + key), vel, t, o.v);
  if (o.type === 'triangle') Sound.triangle(vel, t);
  if (o.type === 'clap') Sound.drum(5, vel, t);
  if (o.type === 'ribbon' && !live) Sound.ribbonNote(Sound.midi(key), t);
  const show = () => { o.hit = Math.max(.5, vel); o.hitT = now; if (o.lit) o.lit[key] = now; };
  live ? show() : setTimeout(show, Math.max(0, (t - Sound.now) * 1000));
  if (live) { loopNote(o, vel, key); judge(o); if (hintStep === 1 || (hintStep === 0 && !camOn)) hintNext(); }
}

/* ---------- colpi: punta del dito da q0 a q1 ---------- */
function strike(tip, q0, q1, dt, main) {
  const v = D(q0, q1) / dt, vy = (q1.y - q0.y) / dt, vel = clamp(.25 + v / (H * 2.1), .25, 1);
  for (const o of list) {
    if (now - o.born < 350) continue;
    const L = o.last, ok = (k, ms) => (now - (L[k] || 0) > ms ? (L[k] = now, true) : false);
    if (o.type === 'string') { const u = S.cross(q0, q1, o.a, o.b); if (u != null && v > 70 && ok('s', 95)) { o.at = u; play(o, vel); } }
    else if (!main && o.type !== 'keys') continue;
    else if (o.type === 'drum' || o.type === 'triangle') {
      const was = S.inside(o.p, q0), is = S.inside(o.p, q1), key = 'd' + tip.id;
      // entra veloce, attraversa, oppure rimbalza stando sopra la pelle
      const through = !was && !is && v > 500 && S.inside(o.p, { x: (q0.x + q1.x) / 2, y: (q0.y + q1.y) / 2 });
      if (((is && !was && v > 190) || through || (is && was && tip.vy > 330 && vy < tip.vy * .3)) && ok(key, 130) && ok('d', 60)) play(o, Math.max(vel, clamp(tip.vy / (H * 1.8), 0, 1)));
    } else if (o.type === 'keys' && tip.f !== 20) {
      const k = keyAt(o, q1), id = o.id + 'k'; if (k !== tip[id]) { if (k != null && v > 40 && ok('k' + k, 90)) play(o, vel, k); tip[id] = k; }
    }
  }
  tip.vy = vy;
}
function keyAt(o, q) { const r = o.r, c = Math.cos(r.ang), s = Math.sin(r.ang), x = (q.x - r.x) * c + (q.y - r.y) * s, y = (q.y - r.y) * c - (q.x - r.x) * s; return Math.abs(x) < r.w / 2 && Math.abs(y) < r.h / 2 ? Math.min(o.n - 1, (x / r.w + .5) * o.n | 0) : null; }
function ribbons() { // ogni fotogramma: dita viste dalla camera + dita sullo schermo
  const tips = []; for (const h of hands) if (h.on && h.playing && now - h.t < 220) tips.push(h.tips[0].q); for (const p of touch.values()) if (!p.draw) tips.push(p.q);
  for (const o of list) if (o.type === 'ribbon') {
    let best = null; const reach = o.snd ? 46 : 27;
    if (now - o.born > 350 && Sound.ready && !busy()) for (const q of tips) { const n = S.nearPath(q, o.p); if (n.d < reach && (!best || n.d < best.d)) best = n; }
    if (!best) { if (o.snd && now - o.seen > 110) hush(o); continue; }
    if (!o.snd) { o.snd = Sound.voice(o.v); o.deg = null; }
    o.snd.keep(); o.seen = now; o.bead = best.u; o.hit = 1; o.hitT = now;
    const x = best.u * 10, d = 10 + (o.deg != null && Math.abs(x - (o.deg - 10)) < .62 ? o.deg - 10 : Math.round(x)); // isteresi: niente tremolio fra due note
    if (d !== o.deg) { o.deg = d; o.snd.set(Sound.midi(d)); play(o, .7, d); }
  }
}
function hush(o) { o.snd?.stop(); o.snd = null; o.bead = null; }

/* ---------- pizzico: disegna, tendi una corda a due mani, sposta ---------- */
const pens = new Map();
function grabAt(q) {
  for (let i = list.length; i--;) { const o = list[i];
    if (o.type === 'string' ? S.nearSeg(q, o.a, o.b).d < 20 : o.type === 'ribbon' ? S.nearPath(q, o.p).d < 20 : o.type === 'keys' ? keyAt(o, q) != null : S.inside(o.p, q)) return o; }
}
function penDown(id, q) {
  const pen = { id, t: now, pts: [{ ...q }], q: { ...q }, obj: grabAt(q), moved: 0 };
  // seconda mano subito dopo la prima: corda tesa fra le due
  for (const o of pens.values()) if (!pen.obj && !o.obj && !o.pair && now - o.t < 450 && S.length(o.pts) < 90) { pen.pair = o; o.pair = pen; }
  pens.set(id, pen); return pen;
}
function penMove(id, q) {
  const p = pens.get(id); if (!p) return; const dx = q.x - p.q.x, dy = q.y - p.q.y, d = Math.hypot(dx, dy); p.moved += d;
  if (p.obj) { if (p.moved > 9) xform(p.obj, a => { a.x += dx; a.y += dy; }); p.q = { ...q }; if (p.obj.lit) p.obj.lit = []; return; }
  if (d > 2) { p.q = { ...q }; p.pts.push({ ...q }); if (p.pts.length > 600) p.pts.shift(); }
}
const inBin = q => q.y < 120 && Math.abs(q.x - W / 2) < 90;
function penUp(id, hand) {
  const p = pens.get(id); if (!p) return; pens.delete(id);
  if (p.obj) { if (p.moved > 9 && inBin(p.q)) kill(p.obj); return p; }
  if (p.pair) { const o = p.pair; o.pair = null; if (pens.delete(o.id) && D(p.q, o.q) > 55) made({ type: 'string', a: { ...p.q }, b: { ...o.q } }); return p; }
  // l'apertura delle dita sporca la fine del tratto: la taglio
  const raw = hand && p.pts.length > 12 ? p.pts.slice(0, -2) : p.pts, o = S.classify(raw);
  if (o) made(o); return p;
}
const hist = []; // per Annulla: strumenti e giri di loop, in ordine
function made(o) { o = add(o); hist.push({ o }); play(o, .7, o.type === 'keys' ? 0 : 10, false); toast(`${{ string: 'Corda', drum: 'Tamburo', keys: 'Tastiera', ribbon: 'Nastro', triangle: 'Metallo' }[o.type]}: ${label(o)}`, o); if (hintStep === 0) hintNext(); }
function kill(o) { hush(o); list = list.filter(x => x !== o); loop.ev = loop.ev.filter(e => e.o !== o); }
const toasts = []; function toast(s, o, c) { const q = o.x != null ? o : mid(o); toasts.push({ s, x: clamp(q.x, 90, W - 90), y: q.y, t: now, c }); }

/* ---------- mani ---------- */
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
const hands = [0, 1].map(i => ({ i, on: false, t: 0, f: Array.from({ length: 21 }, () => ({ x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0 })), tips: [8, 12, 16, 20, 4].map(f => ({ f, id: i + '_' + f, vy: 0 })), pinch: false, n: 0, trail: [] })); let seen = 0;
const map = p => { const v = Hands.video, vw = v.videoWidth || 640, vh = v.videoHeight || 480, s = Math.max(W / vw, H / vh); return { x: W / 2 - (p.x - .5) * vw * s, y: H / 2 + (p.y - .5) * vh * s }; };
const alpha = (cut, dt) => 1 / (1 + 1 / (6.2832 * cut * dt));
// filtro One Euro: mano ferma = molto liscia, mano veloce = quasi senza ritardo. La velocita' e' misurata in "mani al secondo", cosi' vale a ogni distanza
function euro(p, r, dt, size) {
  const vx = (r.x - p.rx) / dt, vy = (r.y - p.ry) / dt, k = alpha(5, dt); p.vx += (vx - p.vx) * k; p.vy += (vy - p.vy) * k; p.rx = r.x; p.ry = r.y;
  const a = alpha(1.6 + 2.6 * Math.hypot(p.vx, p.vy) / size, dt); p.x += (r.x - p.x) * a; p.y += (r.y - p.y) * a;
}
const sizeOf = l => Math.max(D(l[0], l[9]), D(l[5], l[17]) * 1.35, 20), d3 = (w, a, b) => Math.hypot(w[a].x - w[b].x, w[a].y - w[b].y, w[a].z - w[b].z);
function onHands(found, t, world = []) {
  now = performance.now(); let L = found.map((h, i) => ({ l: h.map(map), w: world[i] })); for (const o of L) o.size = sizeOf(o.l);
  if (L.length === 2 && D(L[0].l[9], L[1].l[9]) < Math.min(L[0].size, L[1].size) * .28 && D(L[0].l[0], L[1].l[0]) < L[0].size * .3) L.pop(); // la stessa mano vista due volte
  if (L.length) seen = now;
  // abbino ogni mano a quella piu' vicina a dove mi aspettavo di trovarla
  const free = new Set(L.keys()), got = new Map(), pairs = [];
  for (const h of hands) if (h.on) L.forEach((o, i) => { const a = Math.min(.15, (t - h.t) / 1000), p = h.f[9]; pairs.push([D(o.l[9], { x: p.x + p.vx * a, y: p.y + p.vy * a }), h, i]); });
  pairs.sort((a, b) => a[0] - b[0]); for (const [d, h, i] of pairs) if (!got.has(h) && free.has(i) && d < K * .7) { got.set(h, i); free.delete(i); }
  for (const i of free) { const h = hands.find(h => !got.has(h) && !h.on) || hands.find(h => !got.has(h)); if (h) { got.set(h, i); if (h.pinch) endPinch(h); h.on = false; } }
  const work = [];
  for (const h of hands) {
    const o = L[got.get(h)];
    if (!o) { h.playing = false; if (h.on && t - h.t > (h.pinch ? 420 : 240)) { if (h.pinch) endPinch(h); h.on = false; } continue; }
    const { l, w, size } = o, fresh = !h.on || t - h.t > 240, dt = fresh ? .033 : Math.max(.008, (t - h.t) / 1000); h.on = true; h.t = t; h.size = size;
    for (let i = 0; i < 21; i++) { const p = h.f[i], r = l[i]; if (fresh) Object.assign(p, { x: r.x, y: r.y, rx: r.x, ry: r.y, sx: r.x, sy: r.y, vx: 0, vy: 0 }); else euro(p, r, dt, size); }
    if (fresh) h.trail = [];
    const lag = clamp(Hands.ms / 1000 * .5 + .014, .02, .05); // anticipo quanto serve a compensare camera e calcolo
    for (const p of h.tips) { const f = h.f[p.f]; p.x = f.x; p.y = f.y; p.sp = Math.hypot(f.vx, f.vy); const lead = lag * clamp((p.sp / size - .8) / 3, 0, 1); p.p = fresh ? null : p.q; p.q = { x: f.x + f.vx * lead, y: f.y + f.vy * lead }; p.ext = p.f === 8 || D(l[p.f], l[0]) > D(l[p.f - 2], l[0]) * 1.04; }
    // pizzico: distanza sullo schermo + distanza 3D reale, cosi' un dito puntato verso la camera non inganna
    const r2 = D(l[4], l[8]) / size, r3 = w ? d3(w, 4, 8) / (d3(w, 5, 17) || 1) : 0, curled = D(l[8], l[0]) < D(l[6], l[0]) * .8, near = r2 < .28 && r3 < .8 && !curled, far = r2 > .42 || (r2 > .34 && r3 > .95);
    const pen = { x: (h.f[4].x + h.f[8].x) / 2, y: (h.f[4].y + h.f[8].y) / 2 }, can = mode === 'draw' && screen === 'stage' && !busy(); h.pen = pen;
    if (!h.pinch) { h.n = near ? h.n + 1 : 0; if (h.n >= 2 && can && !h.dwell) { h.pinch = true; h.n = 0; penDown('h' + h.i, pen); } }
    else { h.n = far ? h.n + 1 : 0; if (h.n >= 2 || !can) endPinch(h); else if (!far) penMove('h' + h.i, pen); }
    dwell(h, h.tips[0]); work.push([h, dt, fresh, r2]);
  }
  const clapping = clap(t);
  for (const [h, dt, fresh, r2] of work) {
    h.playing = !(h.pinch || busy() || h.dwell || h.over || clapping || now < (h.quiet || 0) || (mode === 'draw' && r2 < .34));
    if (h.playing && !fresh) for (const p of h.tips) if (p.f !== 4 && p.ext && p.p) strike(p, p.p, p.q, dt, p.f < 13);
  }
}
function endPinch(h) { h.pinch = false; h.n = 0; h.quiet = now + 240; penUp('h' + h.i, true); }

/* ---------- clap: le due mani si avvicinano in fretta e si toccano (o una copre l'altra) ---------- */
const cl = { gap: 9, v: 0, t: 0, armed: false, rearm: 1.2, at: 0 }; let clapOn = true;
function clap(t) {
  const [a, b] = hands, both = a.on && b.on && a.t === t && b.t === t;
  if (!clapOn || a.pinch || b.pinch || busy()) { cl.armed = false; cl.t = 0; return false; }
  const hit = v => { cl.armed = false; cl.at = now; cl.rearm = Math.min(1.15, cl.gap + .4); doClap(clamp(.4 + v / 14, .4, 1)); };
  if (both) {
    const size = (a.size + b.size) / 2, c = h => ({ x: (h.f[0].rx + h.f[9].rx) / 2, y: (h.f[0].ry + h.f[9].ry) / 2 }), p = c(a), q = c(b), gap = D(p, q) / size, dt = (t - cl.t) / 1000;
    cl.v = cl.t && dt < .3 ? Math.max((cl.gap - gap) / dt, cl.v * .4) : 0; cl.gap = gap; cl.t = t; clapper.c = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
    if (gap > cl.rearm && now - cl.at > 110) cl.armed = true;
    if (cl.armed && cl.v > 2 && gap - cl.v * .045 < .62) hit(cl.v);
  } else if (cl.armed && cl.t && t - cl.t < 200) { if (cl.gap < 2.2 && cl.v > 2.2 && cl.gap - cl.v * (t - cl.t) / 1000 < .9) hit(cl.v); } // coperte: contatto
  else if (cl.t && t - cl.t > 400) { cl.t = 0; cl.v = 0; }
  return now - cl.at < 130 || (cl.gap < 1.1 && cl.v > 2.5);
}
function doClap(vel) { play(clapper, vel); if (!loop.on && !claps++) say('Clap! Premi Loop per registrarli a tempo'); }
let claps = 0;

/* tasti in aria: indice fermo sopra un bottone per 0,65 secondi */
function dwell(h, p) {
  if (!airRects || now - airRects.t > 400) airRects = Object.assign([...document.querySelectorAll('button')].filter(b => b.offsetParent && (!busy() || b.closest('.sheet'))).map(b => [b, b.getBoundingClientRect()]), { t: now });
  const m = h.dwell ? 14 : 4, hit = airRects.find(([b, r]) => (!h.dwell || b === h.dwell) && p.x > r.left - m && p.x < r.right + m && p.y > r.top - m && p.y < r.bottom + m)?.[0];
  h.over = !!hit; const slow = p.sp < h.size * (h.dwell ? 3 : 1.6);
  if (!hit || !slow || h.pinch) { h.dwell?.classList.remove('dw'); h.dwell = null; if (!hit) h.lock = null; return; }
  if (h.lock === hit) return; if (h.dwell !== hit) { h.dwell?.classList.remove('dw'); h.dwell = hit; h.dt = now; hit.classList.add('dw'); }
  if (now - h.dt > 650) { hit.classList.remove('dw'); h.lock = hit; h.dwell = null; airRects = null; hit.click(); }
}
const busy = () => !$('sets').hidden || !$('end').hidden || !$('clip').hidden;

/* ---------- dita sullo schermo ---------- */
const touch = new Map();
cv.addEventListener('pointerdown', e => {
  now = performance.now(); Sound.init(); $('pop').hidden = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} const q = { x: e.clientX, y: e.clientY }, id = 'p' + e.pointerId;
  const tip = { id, f: 8, q, t: now, vy: 0, draw: mode === 'draw' && screen === 'stage' }; touch.set(id, tip);
  if (tip.draw) { penDown(id, q); return; }
  const o = grabAt(q); if (!o || o.type === 'ribbon') { ribbons(); return; }
  const k = o.type === 'keys' ? keyAt(o, q) : 0; if (o.type === 'keys') tip[o.id + 'k'] = k; play(o, .8, k);
});
cv.addEventListener('pointermove', e => {
  const id = 'p' + e.pointerId, p = touch.get(id); if (!p) return; now = performance.now(); const q = { x: e.clientX, y: e.clientY };
  if (p.draw) { for (const c of e.getCoalescedEvents?.() || []) penMove(id, { x: c.clientX, y: c.clientY }); return penMove(id, q); } const dt = Math.max(.004, (now - p.t) / 1000); if (D(q, p.q) < 1.5) return; strike(p, p.q, q, dt, true); p.q = q; p.t = now;
});
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, e => { const id = 'p' + e.pointerId, t = touch.get(id); touch.delete(id); now = performance.now(); if (t?.draw) { const p = penUp(id); if (p?.obj && p.moved <= 9 && list.includes(p.obj)) popup(p.obj, p.q); } });
let popO; function popup(o, q) { popO = o; play(o, .7, o.type === 'ribbon' ? 14 : 0, false); popText(); const p = $('pop'); p.hidden = false; const w = p.offsetWidth; p.style.left = clamp(q.x - w / 2, 10, W - w - 10) + 'px'; p.style.top = clamp(q.y - 84, 74, H - 170) + 'px'; }
function popText() { const o = popO; $('pSnd').hidden = o.type === 'triangle'; $('pSnd').textContent = 'Suono: ' + (o.type === 'string' ? Sound.STRINGS[o.v] : label(o)); }
$('pSnd').onclick = () => { const o = popO; if (o.type === 'drum') o.k = (o.k + 1) % 6; else o.v = (o.v + 1) % { string: 3, keys: 3, ribbon: 2 }[o.type]; popText(); play(o, .8, o.type === 'ribbon' ? 14 : 0, false); };
$('pDel').onclick = () => { kill(popO); $('pop').hidden = true; };

/* ---------- loop: 8 battiti, agganciato ai sedicesimi ---------- */
const BPM = 100, beat = 60 / BPM, step = beat / 4, loop = { on: false, rec: false, t0: 0, ev: [], next: 0 }; let sched = 0;
const LAT = () => camOn ? .07 : .01; // ritardo tipico fra gesto e suono
function loopPress() {
  if (game) return; Sound.init(); const n = Sound.now;
  if (!loop.on) { Object.assign(loop, { on: true, rec: true, t0: n + .1 + 4 * beat, ev: [], next: -16, pass: 1 }); loop.end = loop.t0 + 8 * beat; if (mode === 'draw') setMode('play'); say(clapOn && camOn ? 'Quattro battiti, poi suona o batti le mani' : 'Quattro battiti, poi suona'); }
  else if (loop.rec) loop.rec = false; else { loop.rec = true; loop.pass++; loop.end = n + 8 * beat; say('Registro un altro giro'); }
  btn();
}
function loopStop() { Object.assign(loop, { on: false, rec: false, ev: [] }); say(''); btn(); }
function loopNote(o, vel, key) { // col loop acceso i clap si registrano sempre, il resto solo in Rec
  if (!loop.on || !(loop.rec || o === clapper)) return; const t = Sound.now - LAT(); if (t < loop.t0 - step * .7) return;
  const layer = loop.rec ? 'r' + loop.pass : 'c' + Math.floor((t - loop.t0) / (8 * beat)), s = ((Math.round((t - loop.t0) / step) % 32) + 32) % 32;
  if (loop.ev.some(e => e.o === o && e.s === s && e.key === key)) return;
  if (!loop.ev.some(e => e.layer === layer)) hist.push({ layer }); loop.ev.push({ o, vel, key, s, layer, from: Sound.now + step * 2 });
}
function undo() {
  while (hist.length) { const h = hist.pop(); if (h.o && list.includes(h.o)) return kill(h.o); if (h.layer && loop.ev.some(e => e.layer === h.layer)) { loop.ev = loop.ev.filter(e => e.layer !== h.layer); return say('Tolto l\'ultimo giro'); } }
  if (list.length) kill(list[list.length - 1]);
}
function tick() {
  if (!Sound.ready) return; Sound.sweep(); if (document.hidden) return; const n = Sound.now;
  if (loop.on) {
    if (loop.rec && n > loop.end) { loop.rec = false; say(loop.ev.length ? 'Il loop gira. Premi + Giro per aggiungere' : 'Loop vuoto: premi Loop e suona'); if (!loop.ev.length) loop.on = false; btn(); }
    while (loop.t0 + loop.next * step < n + .12) {
      const t = loop.t0 + loop.next * step; if (t > n - .05) {
        if ((loop.next < 0 || loop.rec) && loop.next % 4 === 0) Sound.click(t, loop.next % 16 === 0);
        if (loop.next >= 0) for (const e of loop.ev) if (e.s === loop.next % 32 && t > e.from) play(e.o, e.vel * .9, e.key, false, t);
      } loop.next++;
    }
  }
  if (game) gameTick(n);
}
setInterval(tick, 25);

/* ---------- sfida: gli strumenti che hai disegnato si accendono a tempo ---------- */
let game = null; const GB = 60 / 96, LEN = 48;
function gameStart() {
  Sound.init(); if (list.filter(o => o.type !== 'ribbon').length < 2) preset('batteria'); loopStop(); setMode('play'); $('end').hidden = true; $('sets').hidden = true;
  const T = list.filter(o => o.type !== 'ribbon'), notes = []; let ph = [];
  for (let b = 0; b < LEN; b += 4) {
    if (b % 8 === 0) { ph = []; const lv = b / LEN, slots = lv < .33 ? [0, 1, 2, 3] : lv < .66 ? [0, 1, 2, 2.5, 3] : [0, .5, 1, 2, 2.5, 3]; let p = null;
      for (const s of slots) { let c = T[Math.random() * T.length | 0]; if (c === p) c = T[Math.random() * T.length | 0]; ph.push([s, c]); p = c; } }
    for (const [s, o] of ph) notes.push({ b: b + s, o });
  }
  game = { t0: Sound.now + .3 + 4 * GB, notes, next: -4, score: 0, combo: 0, best: 0, ok: 0 }; say('Colpisci quando il cerchio si chiude'); btn();
}
function gameTick(n) {
  while (game.t0 + game.next * GB / 2 < n + .12) { // charleston e cassa piano, per tenere il tempo
    const s = game.next, t = game.t0 + s * GB / 2; if (t > n - .05) { if (s < 0) { if (s % 2 === 0) Sound.click(t, s === -4); } else if (s < LEN * 2) { Sound.drum(3, .12, t); if (s % 4 === 0) Sound.drum(0, .1, t); } } game.next++;
  }
  const b = n - game.t0; for (const x of game.notes) if (!x.done && b - LAT() > x.b * GB + .24) { x.done = -1; game.combo = 0; toast('Mancato', x.o); }
  if (b > LEN * GB + .6) gameEnd();
}
function judge(o) {
  if (!game) return; const b = Sound.now - LAT() - game.t0; let best = null, bd = .24;
  for (const x of game.notes) if (!x.done && x.o === o) { const d = Math.abs(b - x.b * GB); if (d < bd) { bd = d; best = x; } }
  if (!best) return; best.done = 1; const top = bd < .11; game.combo++; game.ok++; game.best = Math.max(game.best, game.combo);
  game.score += (top ? 100 : 50) * Math.min(4, 1 + (game.combo / 8 | 0)); toast(top ? 'Perfetto' : 'Bene', o, top ? C.acc : C.ivory);
}
function gameEnd() {
  const r = game.ok / game.notes.length, n = r > .85 ? 3 : r > .6 ? 2 : r > .3 ? 1 : 0, old = +store.get('suonaria-record') || 0; if (game.score > old) store.set('suonaria-record', game.score);
  $('stars').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? 'y' : ''}"><path d="M12 2l3 6.500 7 .9-5.200 4.900 1.400 7L12 17.800 5.800 21.300l1.400-7L2 9.400l7-.9z"/></svg>`).join('');
  $('pts').textContent = game.score.toLocaleString('it'); $('res').textContent = `${game.ok} colpi su ${game.notes.length}, serie migliore ${game.best}. ${game.score > old ? 'Nuovo record!' : 'Record: ' + old.toLocaleString('it')}`;
  game = null; $('end').hidden = false; say(''); btn();
}

/* ---------- clip con audio ---------- */
let rec = null, clipBlob = null, downloads = null; window.claude?.use?.('downloads').then(d => downloads = d).catch(() => {});
function clipPress() {
  if (rec) return rec.mr.stop(); Sound.init();
  const c = document.createElement('canvas'), s = 720 / Math.min(W, H); c.width = Math.round(W * s / 2) * 2; c.height = Math.round(H * s / 2) * 2;
  if (!c.captureStream || !window.MediaRecorder) return say('Questo browser non registra clip');
  const vs = c.captureStream(30), au = Sound.stream(), type = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), chunks = [];
  let mr; try { mr = new MediaRecorder(new MediaStream([...vs.getVideoTracks(), ...au.stream.getAudioTracks()]), { mimeType: type, videoBitsPerSecond: 5e6 }); } catch (e) { au.off(); return say('Questo browser non registra clip'); }
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  mr.onstop = () => { au.off(); vs.getTracks().forEach(t => t.stop()); rec = null; btn(); if (screen !== 'stage') return; clipBlob = new Blob(chunks, { type: (type || 'video/webm').split(';')[0] }); URL.revokeObjectURL($('cvid').src); $('cvid').src = URL.createObjectURL(clipBlob); $('cmsg').textContent = ''; $('clip').hidden = false; };
  rec = { mr, c, g: c.getContext('2d'), t: performance.now() }; mr.start(500); btn();
}
function recFrame() {
  const { c, g: r } = rec, v = Hands.video; r.fillStyle = C.bg; r.fillRect(0, 0, c.width, c.height);
  if (camOn && v.videoWidth) { const s = Math.max(c.width / v.videoWidth, c.height / v.videoHeight), w = v.videoWidth * s, h = v.videoHeight * s; r.save(); r.translate(c.width, 0); r.scale(-1, 1); r.drawImage(v, (c.width - w) / 2, (c.height - h) / 2, w, h); r.restore(); r.globalCompositeOperation = 'saturation'; r.fillStyle = '#000'; r.fillRect(0, 0, c.width, c.height); r.globalCompositeOperation = 'source-over'; }
  r.drawImage(cv, 0, 0, c.width, c.height); r.font = `200 34px ${UI}`; r.textAlign = 'center'; r.fillStyle = C.ivory; r.fillText('airchilleR', c.width / 2, c.height - 34);
  if (now - rec.t > 30000 && rec.mr.state === 'recording') rec.mr.stop();
}
$('cSave').onclick = async () => {
  const name = 'airchilleR.' + (clipBlob.type.includes('mp4') ? 'mp4' : 'webm');
  try {
    if (downloads) { await downloads.save({ filename: name, data: clipBlob }); }
    else { const f = new File([clipBlob], name, { type: clipBlob.type }); if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = $('cvid').src; a.download = name; a.click(); } }
    $('cmsg').textContent = 'Fatto.';
  } catch (e) { $('cmsg').textContent = e.name === 'AbortError' ? '' : 'Salvataggio non riuscito. Tieni premuto sul video per salvarlo.'; }
};

/* ---------- strumenti pronti ---------- */
function blob(x, y, r, q = .92) { return Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 6.2832, k = r * (1 + .03 * Math.sin(3 * a + x)); return { x: x + Math.cos(a) * k, y: y + Math.sin(a) * k * q }; }); }
function area() { if (screen === 'start') return W > H ? { x: W * .52, y: 24, w: W * .46, h: H - 48 } : { x: 18, y: 176, w: W - 36, h: H - 176 - 196 }; const top = 84, bot = H - (H < 480 ? 78 : 104); return { x: 18, y: top, w: W - 36, h: bot - top }; }
const PRE = {
copertina: ['', A => { const p = H >= W, x0 = p ? -20 : W * .52, y = p ? H * .33 : H * .16, g = p ? H * .034 : H * .075; return Array.from({ length: 6 }, (_, i) => ({ type: 'string', deg: 2 + i * 4, a: { x: x0, y: y + i * g + (p ? 14 : 8) }, b: { x: W + 20, y: y + i * g } })); }],
  chitarra: ['Chitarra', A => [0, 2, 3, 5, 7, 8].map((deg, i) => { const y = A.y + A.h * (W > H ? .14 + i * .15 : .42 + i * .085), d = i * A.w * .022; return { type: 'string', deg: deg + 5, a: { x: A.x + 14 + d, y }, b: { x: A.x + A.w - 14 - d, y: y - A.h * .035 } }; })],
  batteria: ['Batteria', A => { const u = Math.min(A.w, A.h * 1.1), x = A.x + A.w / 2, y = A.y + A.h, f = Math.max(1, Math.min(1.7, A.w / u)), m = (dx, dy, r, k) => ({ type: 'drum', k, p: blob(x + dx * u * f, y - dy * u, r * u, k > 2 ? .5 : .88) }); return [m(0, .2, .19, 0), m(-.33, .32, .135, 2), m(.33, .33, .14, 1), m(-.31, .67, .155, 3), m(.3, .7, .165, 4)]; }],
  arpa: ['Arpa', A => Array.from({ length: 9 }, (_, i) => { const x = A.x + A.w * (.08 + i * .105); return { type: 'string', v: 2, deg: 7 + i, a: { x, y: A.y + A.h * (.12 + i * .045) }, b: { x: x + 5, y: A.y + A.h * (.94 - i * .02) } }; })],
  tastiera: ['Tastiera', A => [{ type: 'keys', n: 7, r: { x: A.x + A.w / 2, y: A.y + A.h * .72, w: Math.min(A.w, 760), h: Math.min(A.h * .36, 190), ang: 0 } }, { type: 'ribbon', p: Array.from({ length: 30 }, (_, i) => ({ x: A.x + 16 + (A.w - 32) * i / 29, y: A.y + A.h * (.3 + .08 * Math.sin(i / 4)) })) }]],
  band: ['Band', A => { const u = Math.min(A.w, A.h * 1.05), b = A.y + A.h; return [{ type: 'drum', k: 0, p: blob(A.x + u * .19, b - u * .19, u * .17, .9) }, { type: 'drum', k: 2, p: blob(A.x + A.w - u * .16, b - u * .17, u * .14, .9) }, { type: 'drum', k: 3, p: blob(A.x + A.w - u * .16, A.y + A.h * .5, u * .14, .5) }, ...[0, 1, 2, 3].map(i => ({ type: 'string', deg: [5, 7, 8, 10][i], a: { x: A.x + 10 + (W > H && screen === 'stage' ? u * .38 : 0) + i * 7, y: A.y + A.h * (.36 + i * (W > H ? .13 : .085)) }, b: { x: A.x + A.w * .66 - i * 7, y: A.y + A.h * (.33 + i * (W > H ? .13 : .085)) } })), { type: 'triangle', p: [{ x: A.x + A.w * .84, y: A.y + A.h * .14 }, { x: A.x + A.w * .84 + u * .11, y: A.y + A.h * .14 + u * .19 }, { x: A.x + A.w * .84 - u * .11, y: A.y + A.h * .14 + u * .19 }] }]; }]
};
function clear() { list.forEach(hush); list = []; pens.clear(); hist.length = 0; Sound.silence(); loop.ev = []; loop.on = loop.rec = false; btn(); $('pop').hidden = true; }
function preset(k) { clear(); PRE[k][1](area()).forEach(add); }

/* ---------- comandi ---------- */
const say = s => { $('hint').firstElementChild.textContent = s; };
const HINTS = ['Unisci pollice e indice, traccia una linea in aria, poi apri le dita', 'È una corda. Attraversala veloce con un dito', 'Prova un cerchio: è un tamburo. Più è grande, più è grave', 'Ora premi Suona. E prova a battere le mani', ''];
let hintStep = +store.get('suonaria-guida') || 0, hintT = 0;
function hintNext() { hintStep++; hintT = now; say(HINTS[hintStep] || ''); if (hintStep >= 3) { store.set('suonaria-guida', 4); setTimeout(() => { if (hintStep === 3) { hintStep = 4; say(''); } }, 9000); } }
function setMode(m) { mode = m; $('bDraw').classList.toggle('on', m === 'draw'); $('bPlay').classList.toggle('on', m === 'play'); pens.clear(); hands.forEach(h => h.pinch = false); $('pop').hidden = true; }
function btn() { $('bStop').hidden = !(loop.on || game); $('bGame').textContent = game ? 'Ferma la sfida' : 'Sfida a tempo'; $('bClip').classList.toggle('on', !!rec); $('bClap').classList.toggle('arm', clapOn && camOn); airRects = null; }
$('bDraw').onclick = () => { if (game) return; setMode('draw'); say(camOn ? 'Unisci pollice e indice e traccia una forma' : 'Traccia una forma. Tocca uno strumento per cambiarlo'); };
$('bPlay').onclick = () => { setMode('play'); say(''); };
$('bClap').onclick = () => { Sound.init(); if (!camOn) { clapper.c = { x: W / 2, y: H * .45 }; return play(clapper, .85); } clapOn = !clapOn; say(clapOn ? 'Clap attivo: batti le mani davanti alla camera' : 'Clap spento'); btn(); };
$('bSets').onclick = () => { $('pop').hidden = true; $('sets').hidden = false; airRects = null; }; $('bBack').onclick = () => $('sets').hidden = true;
$('bClear').onclick = () => { clear(); setMode('draw'); $('sets').hidden = true; say(camOn ? HINTS[0] : 'Disegna una linea, un cerchio o un rettangolo'); };
$('bLoop').onclick = loopPress; $('bStop').onclick = () => { if (game) { game = null; Sound.silence(); say(''); btn(); } else { loopStop(); Sound.silence(); } }; $('bGame').onclick = () => { $('sets').hidden = true; if (game) $('bStop').onclick(); else gameStart(); };
$('bClip').onclick = clipPress; $('cBack').onclick = () => { $('cvid').pause(); $('clip').hidden = true; };
$('eAgain').onclick = gameStart; $('eBack').onclick = () => $('end').hidden = true; $('bUndo').onclick = undo;
$('presets').innerHTML = Object.entries(PRE).filter(([, [n]]) => n).map(([k, [n]]) => `<button data-k="${k}">${n}</button>`).join('');
$('presets').onclick = e => { const k = e.target.dataset.k; if (k) { game = null; btn(); preset(k); setMode('play'); $('sets').hidden = true; say('Vai! Con Disegna aggiungi altri pezzi'); hintStep = 4; } };
const scales = () => { $('scales').innerHTML = Object.entries(Sound.SCALES).map(([k, s]) => `<button data-k="${k}" class="${k === Sound.scale ? 'on' : ''}">${s.name}</button>`).join(''); }; scales();
$('scales').onclick = e => { const k = e.target.dataset.k; if (k) { Sound.scale = k; scales(); } };
let lock = null; const awake = () => navigator.wakeLock?.request('screen').then(l => lock = l).catch(() => {});
function stage() { awake(); screen = 'stage'; $('start').hidden = true; $('ui').hidden = false; clear(); size(); }
$('bTouch').onclick = () => { Sound.init(); stage(); preset('band'); setMode('play'); hintStep = 4; say('Tocca e strimpella. Con Disegna ne crei di nuovi'); };
$('bHome').onclick = () => { for (const h of hands) h.on = h.pinch = false; if (rec) rec.mr.stop(); screen = 'start'; game = null; loopStop(); btn(); Hands.stop(); camOn = false; $('ui').hidden = true; $('start').hidden = false; $('load').hidden = true; lock?.release(); preset('copertina'); };
$('bCam').onclick = async () => {
  Sound.init(); $('bCam').disabled = true;
  try { await Hands.openCam(); }
  catch (e) {
    $('bCam').disabled = false; $('note').textContent = e.name === 'NotFoundError' ? 'Non trovo una fotocamera su questo dispositivo.' : 'Qui la fotocamera è bloccata. Apri questa pagina in Safari o Chrome e consenti l\'accesso; intanto puoi suonare toccando lo schermo.'; return;
  }
  camOn = true; stage(); setMode('draw'); $('load').hidden = false; $('bCam').disabled = false;
  try { await Hands.loadModel((p, tot) => { $('lb').style.width = p * 100 + '%'; $('lt').textContent = p < 1 ? `Scarico il tracciamento delle mani, ${Math.round(p * tot / 1e6)} MB di ${Math.round(tot / 1e6)}` : 'Accendo il tracciamento delle mani'; }); }
  catch (e) { console.error(e); if (camOn) $('lt').textContent = 'Il tracciamento non parte su questo telefono. Puoi comunque disegnare e suonare toccando lo schermo.'; setTimeout(() => $('load').hidden = true, 7000); return; }
  if (!camOn) return; $('load').hidden = true; seen = performance.now(); say(HINTS[Math.min(hintStep, 4)] || 'Pizzica l\'aria per disegnare'); Hands.start(onHands);
};
// uscita dall'app, blocco schermo o cambio scheda: silenzio subito. Il loop riprende da dove era quando torni
function away() { list.forEach(hush); touch.clear(); for (const h of hands) { h.on = h.playing = false; if (h.pinch) { h.pinch = false; pens.delete('h' + h.i); } } if (rec) rec.mr.stop(); Sound.sleep(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) away(); else if (Sound.ready) { if (screen === 'stage') { Sound.init(); awake(); if (camOn) Hands.video.play().catch(() => {}); } } });
addEventListener('pagehide', away); document.addEventListener('freeze', away);

/* ---------- disegno: linee sottili, verde fosforo solo per cio' che e' vivo ---------- */
const path = (p, close) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)); if (close) g.closePath(); };
const line = (w, c, a = 1) => { g.globalAlpha = a; g.lineWidth = w; g.strokeStyle = c; g.stroke(); g.globalAlpha = 1; };
const fill = (c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fill(); g.globalAlpha = 1; };
const ring = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); };
const under = w => line(w, C.bg, .6); // alone scuro: tiene leggibile il filo anche su sfondi chiari
function text(s, x, y, px, { c = C.ivory, bg, w = 300, al = 'center' } = {}) {
  g.font = `${w} ${px}px ${UI}`; g.textAlign = al; g.textBaseline = 'middle';
  if (bg) { const l = g.measureText(s).width + px * 1.5, h = px * 2; g.fillStyle = bg; g.fillRect(x - l / 2, y - h / 2, l, h); }
  else { g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(11,12,12,.75)'; g.strokeText(s, x, y); }
  g.fillStyle = c; g.fillText(s, x, y);
}
function corners(x, y, w, h, l) { g.beginPath(); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x + a * w, Y = y + b * h; g.moveTo(X - a * l, Y); g.lineTo(X, Y); g.lineTo(X, Y - b * l); } }
function curve(p) { g.beginPath(); g.moveTo(p[0].x, p[0].y); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2); const q = p[p.length - 1]; g.lineTo(q.x, q.y); }
function skeleton(P, a) { for (const b of BONES) { path(b.map(i => P[i])); line(3, C.bg, .5 * a); path(b.map(i => P[i])); line(1.4, C.acc, .8 * a); } g.fillStyle = C.acc; g.globalAlpha = a; for (const p of P) g.fillRect(p.x - 1.5, p.y - 1.5, 3, 3); g.globalAlpha = 1; }
function drawObj(o) {
  const age = now - (o.hitT || -1e6), e = o.hit * Math.exp(-age / 260), c = mid(o), stageOn = screen === 'stage', lit = e > .06;
  g.save(); g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 1;
  if (!still && now - o.born < 300) { const k = .94 + .06 * (1 - (1 - (now - o.born) / 300) ** 3); g.translate(c.x, c.y); g.scale(k, k); g.translate(-c.x, -c.y); }
  if (o.type === 'string') {
    const { a, b } = o, L = D(a, b) || 1, nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L, w = 1.3 + (23 - o.deg) * .1, env = still ? 0 : Math.exp(-age / 480) * 17 * o.hit, pk = o.at || .5;
    const cur = m => { g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(a.x + (b.x - a.x) * pk + nx * m * 2, a.y + (b.y - a.y) * pk + ny * m * 2, b.x, b.y); };
    if (env > .6) for (const k of [-1, -.5, .5, 1]) { cur(env * k); line(1, C.acc, .4); } // scia della vibrazione
    const m = env * Math.sin(now / 11); cur(m); under(w + 4); cur(m); line(w, C.ivory); if (lit) { cur(m); line(w + .6, C.acc, Math.min(1, e * 1.6)); }
    g.fillStyle = C.ivory; for (const q of [a, b]) g.fillRect(q.x - 3, q.y - 3, 6, 6);
    if (stageOn) { const v = Math.abs(a.x - b.x) < Math.abs(a.y - b.y), q = v ? (a.y < b.y ? a : b) : (a.x > b.x ? a : b); text(label(o), clamp(q.x - (v ? 0 : 20), 20, W - 20), q.y - (v ? 18 : 15), 15); }
  }
  if (o.type === 'drum') {
    const sc = k => o.p.map(q => ({ x: c.x + (q.x - c.x) * k, y: c.y + (q.y - c.y) * k })), R = Math.sqrt(S.area(o.p) / Math.PI), metal = o.k === 3 || o.k === 4;
    if (!still && age < 520) { path(sc(1 + age / 520 * .3), 1); line(1.4, C.acc, (1 - age / 520) * .9); }
    path(o.p, 1); fill(C.bg, .4); if (lit) fill(C.acc, Math.min(.6, e * .7)); under(5); path(o.p, 1); line(1.8, C.ivory);
    if (metal) { for (const k of [.78, .56, .34]) { path(sc(k), 1); line(1, C.ivory, .45); } ring(c.x, c.y, 2.5); fill(C.ivory); } else { path(sc(.88), 1); line(1, C.ivory, .5); }
    if (stageOn) text(label(o), c.x, metal ? Math.max(...o.p.map(q => q.y)) + 17 : c.y, clamp(R * .25, 13, 18));
  }
  if (o.type === 'triangle') { const m = o.p.map(q => ({ x: q.x + (still ? 0 : Math.sin(now / 14) * e * 3), y: q.y })); path(m, 1); under(7); path(m, 1); line(2.6, C.ivory); if (lit) { path(m, 1); line(3, C.acc, Math.min(1, e * 1.4)); } }
  if (o.type === 'keys') {
    const r = o.r; g.translate(r.x, r.y); g.rotate(r.ang); const x = -r.w / 2, y = -r.h / 2, kw = r.w / o.n;
    const box = () => { g.beginPath(); g.roundRect ? g.rect(x, y, r.w, r.h) : g.rect(x, y, r.w, r.h); }; box(); fill(C.bg, .34); under(5);
    for (let i = 0; i < o.n; i++) {
      const q = Math.exp(-(now - (o.lit[i] || -1e6)) / 260); if (q > .03) { g.beginPath(); g.rect(x + i * kw, y, kw, r.h); g.save(); g.clip(); box(); fill(C.acc, q * .9); g.restore(); }
      if (i) { g.beginPath(); g.moveTo(x + i * kw, y); g.lineTo(x + i * kw, y + r.h); line(1, C.ivory, .5); }
      if (stageOn) text(Sound.name(10 + i), x + (i + .5) * kw, y + r.h - 20, Math.min(16, kw * .38));
    }
    box(); line(1.8, C.ivory);
  }
  if (o.type === 'ribbon') {
    const on = o.bead != null, p = still || !on ? o.p : o.p.map((q, i) => ({ x: q.x, y: q.y + Math.sin(now / 40 + i * .7) * 2.5 }));
    path(p); line(26, C.bg, .3); path(p); line(26, on ? C.acc : C.ivory, on ? .28 : .13); path(p); line(1.8, C.ivory);
    g.fillStyle = C.ivory; for (const q of [p[0], p[p.length - 1]]) g.fillRect(q.x - 3, q.y - 3, 6, 6);
    if (on) { const q = p[Math.round(o.bead * (p.length - 1))]; ring(q.x, q.y, 9); fill(C.acc); text(Sound.name(o.deg), q.x, q.y - 34, 22, { w: 200 }); }
  }
  if (stageOn && o.type === 'drum') { const xs = o.p.map(q => q.x), ys = o.p.map(q => q.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); corners((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + 7, (y1 - y0) / 2 + 7, 8); line(1, lit ? C.acc : C.ivory, lit ? 1 : .45); }
  g.restore();
}
function drawClap() {
  const a = (now - (clapper.hitT || -1e6)) / 380; if (a > 1) return; const { x, y } = clapper.c, r = 26 + 70 * (1 - (1 - a) ** 3);
  g.beginPath(); for (let i = 0; i < 16; i++) { const k = i / 16 * 6.2832, c = Math.cos(k), s = Math.sin(k); g.moveTo(x + c * r * .7, y + s * r * .7); g.lineTo(x + c * r, y + s * r); } line(5, C.bg, .4 * (1 - a)); line(1.6, C.acc, 1 - a); text('Clap', x, y, 16, { c: C.acc });
}
function cues() {
  const b = Sound.now - LAT() * .5 - game.t0, near = new Map();
  for (const x of game.notes) { const d = x.b * GB - b; if (!x.done && d < GB * 2 && d > -.24 && !near.has(x.o)) near.set(x.o, d); }
  for (const [o, d] of near) { const c = mid(o), R = clamp(o.type === 'drum' ? Math.sqrt(S.area(o.p) / Math.PI) * .8 : 36, 32, 84), k = Math.max(0, d / (GB * 2)), hot = d < .11;
    ring(c.x, c.y, R); fill(C.acc, hot ? .4 : .16); line(2, C.acc); ring(c.x, c.y, R * (1 + k * 1.9)); under(6); ring(c.x, c.y, R * (1 + k * 1.9)); line(hot ? 4 : 2.5, C.ivory, 1 - k * .6); }
  if (b < 0) text(String(Math.min(4, Math.ceil(-b / GB))), W / 2, H * .36, 150, { w: 100, c: C.acc });
  text(`${game.score.toLocaleString('it')} ×${Math.min(4, 1 + (game.combo / 8 | 0))}`, $('bUndo').getBoundingClientRect().right + 12, $('bUndo').getBoundingClientRect().top + 24, 20, { w: 200, al: 'left' });
}
const HERO = [[338,388],[271,348],[242,285],[259,230],[293,212],[273,250],[265,156],[264,103],[265,62],[324,244],[313,170],[301,195],[298,225],[365,247],[349,186],[337,205],[335,232],[395,255],[374,215],[363,230],[363,252]]; // 21 punti letti dal tracker su una mano vera
let lastF = 0, fps = 60;
function hero() { // copertina: la mano tracciata scende e pizzica le corde una a una
  const c = still ? .45 : (now / 5200) % 1, k = c < .72 ? c / .72 : 1 - (c - .72) / .28, e = k * k * (3 - 2 * k), A = coverBox(), s = A.s, tip = { x: A.x, y: A.y0 + (A.y1 - A.y0) * e };
  const P = HERO.map(([x, y], i) => ({ x: tip.x + (x - HERO[8][0]) * s + (still ? 0 : Math.sin(now / 700 + i) * 1.5), y: tip.y + (y - HERO[8][1]) * s }));
  for (const o of list) if (o.type === 'string') { const u = (tip.x - o.a.x) / (o.b.x - o.a.x), y = o.a.y + (o.b.y - o.a.y) * u, side = tip.y > y; if (o.side != null && side !== o.side && !still) { o.hit = .9; o.hitT = now; o.at = clamp(u, .2, .8); } o.side = side; }
  for (const o of list) drawObj(o); skeleton(P, 1); corners(P[8].x, P[8].y, 15, 15, 7); line(1.2, C.acc);
}
function coverBox() { const p = H >= W; return p ? { x: W * .5, y0: H * .3, y1: H * .52, s: Math.min(W / 330, H / 900) } : { x: W * .76, y0: H * .12, y1: H * .52, s: H / 420 }; }
function frame() {
  requestAnimationFrame(frame); now = performance.now(); const dt = Math.min(.1, (now - lastF) / 1000); lastF = now; if (dt > 0) fps += (1 / dt - fps) * .05; g.clearRect(0, 0, W, H);
  if (screen === 'start') return hero();
  if (camOn) { g.fillStyle = 'rgba(8,9,9,.5)'; g.fillRect(0, 0, W, H); }
  ribbons();
  for (const o of list) drawObj(o);
  let carry = false;
  for (const p of pens.values()) {
    if (p.obj) { if (p.moved > 9) carry = p; continue; }
    if (p.pair) { if (p.id < p.pair.id) { path([p.q, p.pair.q]); under(6); path([p.q, p.pair.q]); line(1.8, C.acc); } }
    else if (p.pts.length > 1) { g.lineJoin = g.lineCap = 'round'; const q = p.pts.concat(p.live || []); curve(q); under(7); curve(q); line(2, C.acc); }
  }
  if (carry) { const on = inBin(carry.q); text(on ? 'Lascia per eliminare' : 'Porta qui per eliminare', W / 2, 96, 14, on ? { c: C.bg, bg: C.rec, w: 400 } : { bg: C.glass }); }
  if (game && Sound.ready) cues();
  // mani: fra una lettura e l'altra le punte proseguono lungo la loro traiettoria, percio' scorrono a ogni fotogramma
  const ease = 1 - Math.exp(-dt * 34);
  for (const h of hands) if (h.on && now - h.t < 420) {
    const ahead = Math.min(.055, (now - h.t) / 1000), fade = 1 - clamp((now - h.t - 200) / 220, 0, 1);
    for (const p of h.f) { p.sx += (p.x + p.vx * ahead - p.sx) * ease; p.sy += (p.y + p.vy * ahead - p.sy) * ease; }
    const P = h.f.map(p => ({ x: p.sx, y: p.sy })), i = P[8]; skeleton(P, fade * .8);
    h.trail.push({ ...i }); if (h.trail.length > 9) h.trail.shift();
    if (h.pinch) { const q = { x: (P[4].x + i.x) / 2, y: (P[4].y + i.y) / 2 }, pen = pens.get('h' + h.i); if (pen) pen.live = [q]; ring(q.x, q.y, 4); fill(C.acc); corners(q.x, q.y, 13, 13, 6); line(1.4, C.acc); }
    else { if (!still) for (let k = 1; k < h.trail.length; k++) { path([h.trail[k - 1], h.trail[k]]); line(2.4, C.acc, k / h.trail.length * .55 * fade); } corners(i.x, i.y, 12, 12, 6); under(4); corners(i.x, i.y, 12, 12, 6); line(1.4, C.ivory, fade); g.fillStyle = C.ivory; g.fillRect(i.x - 2, i.y - 2, 4, 4); for (const f of [12, 16, 20]) g.fillRect(P[f].x - 2.5, P[f].y - 2.5, 5, 5); }
  }
  drawClap();
  if (camOn && Hands.ms) text(`${Math.round(fps)} fps  ${Math.round(Hands.ms)} ms`, W / 2, H - $('bar').getBoundingClientRect().height - 32, 13, { c: '#a8afaa', bg: C.glass });
  for (let i = toasts.length; i--;) { const t = toasts[i], a = (now - t.t) / 850; if (a > 1) { toasts.splice(i, 1); continue; } g.globalAlpha = Math.min(1, 2.500 - a * 2.500); text(t.s, t.x, t.y - 40 - (still ? 0 : a * 22), 14, { bg: t.c || C.glass, c: t.c ? C.bg : C.ivory, w: t.c ? 500 : 300 }); g.globalAlpha = 1; }
  if (camOn && Hands.ms && now - seen > 6000 && !game && !loop.on && !busy()) text('Non vedo le mani: allontanati un po\'', W / 2, H * .5, 14, { bg: C.glass });
  const lb = $('bLoop'), ls = loop.on ? (loop.rec ? (Sound.now < loop.t0 ? 'Pronti' : 'Rec') : '+ Giro') : 'Loop', sp = lb.querySelector('span'); if (sp.textContent !== ls) { sp.textContent = ls; lb.classList.toggle('rec', loop.rec); }
  if (loop.on) lb.querySelector('b').style.width = clamp((Sound.now - loop.t0) / beat % 8 / 8 * 100, 0, 100) + '%'; else lb.querySelector('b').style.width = 0;
  if (rec) recFrame();
}
addEventListener('resize', size); size(); preset('copertina'); frame();
window.airchiller = { onHands, clapper, hist, hands, loop, get list() { return list; }, get game() { return game; }, get mode() { return mode; } }; // per prove e correzioni
}
