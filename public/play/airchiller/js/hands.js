// airchilleR - fotocamera e MediaPipe Hand Landmarker (21 punti per mano).
const Hands = (() => {
  let lm, worker, assets, stream, running = false, token = 0, last = -1, lastTs = 0; const video = document.getElementById('cam');
  const SIZES = { 'mp/vision_wasm_internal.wasm': 9574032, 'mp/hand_model.bin': 7819105 }, got = {};
  async function grab(url, onP) {
    const r = await fetch(url); if (!r.ok) throw new Error('download ' + r.status);
    const parts = []; let n = 0; const rd = r.body.getReader();
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got[url] = n += value.length; onP(); }
    return new Blob(parts, { type: url.endsWith('wasm') ? 'application/wasm' : 'application/octet-stream' });
  }
  async function openCam() {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no camera'), { name: 'NotAllowedError' });
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 60, min: 24 } } })
      .catch(e => { if (e.name === 'OverconstrainedError') return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }); throw e; });
    video.srcObject = stream; video.hidden = false; await video.play();
  }
  const OPT = { runningMode: 'VIDEO', numHands: 2, minHandDetectionConfidence: .5, minHandPresenceConfidence: .4, minTrackingConfidence: .3 };
  const at = f => new URL(f, document.baseURI).href, stamp = () => lastTs = Math.max(lastTs + 1, performance.now());
  function startWorker() {
    return new Promise((ok, no) => {
      if (!window.Worker || !window.createImageBitmap) return no(new Error('worker assente'));
      const w = new Worker(at('js/tracker-worker.js')), to = setTimeout(() => fail('tempo scaduto'), 15000), fail = m => { clearTimeout(to); w.terminate(); no(new Error(m)); };
      w.onerror = e => fail(e.message || 'worker'); w.onmessage = ({ data: d }) => { if (d.fail) return fail(d.fail); clearTimeout(to); w.onerror = null; worker = w; Hands.delegate = d.ready; Hands.engine = 'worker'; ok(); };
      w.postMessage({ init: { bundle: at('mp/vision_bundle.mjs'), loader: at('mp/vision_wasm_internal.js'), wasm: at('mp/vision_wasm_internal.wasm'), model: assets.model, options: OPT }, t: stamp() });
    });
  }
  async function startMain() {
    const mod = await import(at('mp/vision_bundle.mjs')); let err;
    for (const [delegate, path] of [['GPU', assets.blob], ['GPU', at('mp/vision_wasm_internal.wasm')], ['CPU', at('mp/vision_wasm_internal.wasm')]]) try {
      const h = await mod.HandLandmarker.createFromOptions({ wasmLoaderPath: at('mp/vision_wasm_internal.js'), wasmBinaryPath: path }, { ...OPT, baseOptions: { modelAssetBuffer: assets.model.slice(), delegate } });
      const c = document.createElement('canvas'); c.width = 320; c.height = 240; c.getContext('2d').fillRect(0, 0, 320, 240); h.detectForVideo(c, stamp()); lm = h; Hands.delegate = delegate; Hands.engine = 'main'; return;
    } catch (e) { err = e; console.warn('tracciamento', delegate, e); }
    throw err;
  }
  async function loadModel(progress) {
    if (lm || worker) return;
    const total = Object.values(SIZES).reduce((a, b) => a + b), tick = () => progress(Math.min(1, Object.values(got).reduce((a, b) => a + b, 0) / total), total);
    if (!assets) { const [wasm, model] = await Promise.all([grab('mp/vision_wasm_internal.wasm', tick), grab('mp/hand_model.bin', tick)]); assets = { blob: URL.createObjectURL(wasm), model: new Uint8Array(await model.arrayBuffer()) }; }
    try { await startWorker(); } catch (e) { console.info('worker non disponibile, uso il thread principale:', e.message); await startMain(); }
  }
  function start(cb) {
    running = true; const me = ++token, t0 = performance.now(); let busy = false, everSeen = false, switching = false;
    const got1 = (l, w, t) => { Hands.ms = Hands.ms ? Hands.ms * .9 + (performance.now() - t) * .1 : performance.now() - t; if (l.length) everSeen = true; if (running && me === token) cb(l, t, w); };
    if (worker) worker.onmessage = ({ data: d }) => { busy = false; if (d.err) console.warn(d.err); got1(d.l, d.w, d.t); };
    const step = () => {
      if (!running || me !== token) return; requestAnimationFrame(step);
      // alcuni browser nel worker non vedono nulla: dopo 12 s senza mani provo una volta l'altro motore
      if (worker && !everSeen && !switching && performance.now() - t0 > 12000) { switching = true; startMain().then(() => { worker?.terminate(); worker = null; busy = false; }).catch(() => {}); }
      if (busy || video.readyState < 2 || video.currentTime === last) return; last = video.currentTime; const t = stamp();
      if (worker) { busy = true; createImageBitmap(video).then(f => worker ? worker.postMessage({ frame: f, t }, [f]) : f.close()).catch(() => busy = false); }
      else try { const r = lm.detectForVideo(video, t); got1(r.landmarks, r.worldLandmarks, t); } catch (e) { console.warn(e); }
    };
    step();
  }
  function stop() { running = false; stream?.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; video.hidden = true; }
  return { openCam, loadModel, start, stop, video, ms: 0, delegate: '', engine: '', get live() { return !!stream; } };
})();
