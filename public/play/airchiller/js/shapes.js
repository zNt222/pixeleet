// airchilleR - capisce che forma hai disegnato in aria.
const Shapes = (() => {
  const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const length = p => { let l = 0; for (let i = 1; i < p.length; i++) l += D(p[i - 1], p[i]); return l; };
  function resample(p, n) {
    const L = length(p), out = [{ ...p[0] }]; if (!L) return out; const st = L / (n - 1); let acc = 0, prev = p[0];
    for (let i = 1; i < p.length; i++) {
      let d = D(prev, p[i]);
      while (acc + d >= st && d > 0 && out.length < n) { const k = (st - acc) / d; prev = { x: prev.x + (p[i].x - prev.x) * k, y: prev.y + (p[i].y - prev.y) * k }; out.push(prev); d = D(prev, p[i]); acc = 0; }
      acc += d; prev = p[i];
    }
    while (out.length < n) out.push({ ...p[p.length - 1] });
    return out;
  }
  function smooth(p, closed, times = 2) {
    const n = p.length;
    while (times--) p = p.map((q, i) => { if (!closed && (i === 0 || i === n - 1)) return q; const a = p[(i + n - 1) % n], b = p[(i + 1) % n]; return { x: (a.x + 2 * q.x + b.x) / 4, y: (a.y + 2 * q.y + b.y) / 4 }; });
    return p;
  }
  const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a.x * b.y - b.x * a.y; } return Math.abs(s) / 2; };
  const center = p => { let x = 0, y = 0; for (const q of p) { x += q.x; y += q.y; } return { x: x / p.length, y: y / p.length }; };
  // rettangolo di area minima che contiene il tratto
  function minRect(p) {
    let best = null;
    for (let d = 0; d < 90; d += 2) {
      const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const q of p) { const x = q.x * c + q.y * s, y = q.y * c - q.x * s; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const A = (x1 - x0) * (y1 - y0);
      if (!best || A < best.A) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; best = { A, x: mx * c - my * s, y: mx * s + my * c, w: x1 - x0, h: y1 - y0, ang: a }; }
    }
    if (best.h > best.w) { [best.w, best.h] = [best.h, best.w]; best.ang += Math.PI / 2; }
    if (best.ang > Math.PI / 2 + .01) best.ang -= Math.PI;
    if (best.ang > Math.PI / 4 * 1.98 && best.ang < Math.PI / 2 * .9) best.ang -= Math.PI;
    return best;
  }
  function classify(raw) {
    const L0 = length(raw); if (raw.length < 3 || L0 < 55) return null;
    let p = smooth(resample(raw, 48), false, 2); const L = length(p), gap = D(p[0], p[47]);
    if (gap / L > .86) return { type: 'string', a: raw[0], b: raw[raw.length - 1] };
    if (gap < L * .27) {
      if (L < 120) return null;
      const r = minRect(p), fill = area(p) / r.A;
      if (r.h < r.w * .12) return { type: 'string', a: p[0], b: p[24] };
      if (fill > .865) return { type: 'keys', r };
      if (fill < .635 && fill > .35) return { type: 'triangle', p: triangle(p) };
      return { type: 'drum', p: smooth(resample([...p, p[0]], 41).slice(0, 40), true, 3) };
    }
    return { type: 'ribbon', p: smooth(p, false, 3) };
  }
  // i tre punti del tratto che formano il triangolo piu' grande
  function triangle(p) { let b = 0, r; for (let i = 0; i < 48; i += 2) for (let j = i + 2; j < 48; j += 2) for (let k = j + 2; k < 48; k += 2) { const A = area([p[i], p[j], p[k]]); if (A > b) { b = A; r = [p[i], p[j], p[k]]; } } return r.map(q => ({ ...q })); }
  function inside(p, q) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i].y > q.y) !== (p[j].y > q.y) && q.x < (p[j].x - p[i].x) * (q.y - p[i].y) / (p[j].y - p[i].y) + p[i].x) c = !c; return c; }
  function cross(a, b, c, d) { // punto d'incontro di due segmenti, come frazione lungo c-d
    const rx = b.x - a.x, ry = b.y - a.y, sx = d.x - c.x, sy = d.y - c.y, k = rx * sy - ry * sx; if (Math.abs(k) < 1e-6) return null;
    const t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / k, u = ((c.x - a.x) * ry - (c.y - a.y) * rx) / k; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? u : null;
  }
  function nearSeg(q, a, b) { const dx = b.x - a.x, dy = b.y - a.y, u = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / (dx * dx + dy * dy || 1))); return { d: Math.hypot(q.x - a.x - dx * u, q.y - a.y - dy * u), u }; }
  function nearPath(q, p) { let b = { d: 1e9, u: 0 }; for (let i = 1; i < p.length; i++) { const r = nearSeg(q, p[i - 1], p[i]); if (r.d < b.d) b = { d: r.d, u: (i - 1 + r.u) / (p.length - 1) }; } return b; }
  return { D, length, resample, smooth, area, center, minRect, classify, inside, cross, nearSeg, nearPath };
})();
