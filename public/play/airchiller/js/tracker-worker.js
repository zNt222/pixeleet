// airchilleR - riconoscimento delle mani fuori dal thread della grafica.
let lm = null;
onmessage = async ({ data: d }) => {
  if (d.init) {
    let err;
    try {
      const m = await import(d.init.bundle);
      for (const delegate of ['GPU', 'CPU']) try {
        const h = await m.HandLandmarker.createFromOptions({ wasmLoaderPath: d.init.loader, wasmBinaryPath: d.init.wasm }, { ...d.init.options, baseOptions: { modelAssetBuffer: d.init.model.slice(), delegate } });
        const c = new OffscreenCanvas(320, 240); c.getContext('2d').fillRect(0, 0, 320, 240); h.detectForVideo(c, d.t); lm = h; return postMessage({ ready: delegate });
      } catch (e) { err = e; }
    } catch (e) { err = e; }
    return postMessage({ fail: String(err) });
  }
  try { const r = lm.detectForVideo(d.frame, d.t); postMessage({ t: d.t, l: r.landmarks, w: r.worldLandmarks }); }
  catch (e) { postMessage({ t: d.t, l: [], w: [], err: String(e) }); }
  finally { d.frame.close(); }
};
