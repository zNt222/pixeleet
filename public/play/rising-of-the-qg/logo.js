// Titolo 3D: lettere modellate in Blender, disegnate dal vivo con WebGL
window.QGLogo = (() => {
  const D = window.QGLOGO, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let gl, cv, P, U = {}, M = {}, ok = false, t0 = 0, spin = -9, px = 0, py = 0, sx = 0, sy = 0, last = 0, seen = false, clang = null, hits = 0;
  // disposizione: lettera, x, y, scala, materiale (0 acciaio, 1 oro rovente, 2 osso), ritardo, rotazione di posa
  const L = [];
  {
    const word = [...'RISING'], s = 1.17, gap = .03, adv = k => (k === 'N' ? .70 : D[k].w) * s, W = word.reduce((a, k) => a + adv(k) + gap, -gap); let x = -W / 2; // la coda della N passa sotto la G
    word.forEach((k, i) => { const w = D[k].w * s, c = x + w / 2, q = (x + adv(k) / 2) / (W / 2); L.push({ k, x: c, y: .74 - q * q * .13, z: i === 5 ? .07 : 0, s, m: 0, d: .15 + i * .11, r: k === 'N' ? -.03 : -q * .07 }); x += adv(k) + gap; });
    L.push({ k: 'of', x: 0, y: .335, z: .24, s: .36, m: 2, d: 1.25, r: 0 });
    const S = 1.82, wq = D.Q.w * S, wg = D.G.w * S, g = -.02, T = wq + wg + g;
    L.push({ k: 'Q', x: -T / 2 + wq / 2, y: -.96, s: S, m: 1, d: .92, r: .05 }, { k: 'G', x: T / 2 - wg / 2, y: -.96, s: S, m: 1, d: 1.06, r: -.05 });
  }
  const VS = `attribute vec3 p;attribute vec3 n;uniform mat4 m,v;uniform float s;varying vec3 N,W;varying float h;void main(){vec4 w=m*vec4(p*.00025,1.);N=mat3(m)*n;W=w.xyz;h=p.y*.00025/.75;gl_Position=v*w;}`;
  const FS = `precision highp float;varying vec3 N,W;varying float h;uniform float k,t,hot,al;uniform vec3 e;
  vec3 sky(vec3 r,float o){float y=r.y+.16*sin(r.x*3.+o)+.05*sin(r.x*9.-o*1.7);vec3 c=mix(vec3(.05,.055,.085),vec3(.30,.33,.42),smoothstep(-1.,-.1,y));c=mix(c,vec3(.95,.97,1.05),smoothstep(-.06,.02,y));c=mix(c,vec3(.34,.42,.60),smoothstep(.03,.55,y));c=mix(c,vec3(.10,.13,.24),smoothstep(.55,1.,y));return c;}
  void main(){vec3 n=normalize(N),V=normalize(e-W);if(dot(n,V)<0.)n=-n;vec3 r=reflect(-V,n);float f=pow(1.-max(dot(n,V),0.),3.);
   vec3 c=sky(r,t*.55);float sw=mod(t*.42,2.6)*3.6-4.2;float sh=exp(-pow((W.x+W.y*.55-sw)*3.2,2.));
   vec3 l=normalize(vec3(-.5,.9,.75));float d=max(dot(n,l),0.),sp=pow(max(dot(reflect(-l,n),V),0.),26.);
   vec3 o;if(k<.5){o=c*mix(vec3(.62,.66,.76),vec3(1.05,1.04,1.02),clamp(h,0.,1.))*1.12+d*.20+sp*.9+f*.35;}
   else if(k<1.5){vec3 g=mix(vec3(.92,.10,.02),vec3(1.28,.80,.18),smoothstep(.0,.95,h));o=c*g*1.25+g*(.20+.32*d)+sp*vec3(1.,.8,.5)+f*vec3(.9,.35,.08);o+=vec3(1.,.28,.03)*hot*(1.-smoothstep(-.1,.75,h));}
   else if(k<2.5){o=vec3(1.,.95,.82)*(.45+.6*d)+sp*.5;}
   else{o=vec3(.055,.035,.035)+d*vec3(.10,.055,.045)+f*vec3(.55,.16,.04);sh*=.15;}
   o+=sh*vec3(1.,.96,.88)*(k>1.5?.25:.75);gl_FragColor=vec4(min(o,1.),1.)*al;}`;
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const tr = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]), sc = s => new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]);
  const rx = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }, ry = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }, rz = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
  const bin = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  function init() {
    gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return;
    const sh = (t, s) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS) && !gl.isContextLost()) throw gl.getShaderInfoLog(q); return q; };
    P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, 'p'); gl.bindAttribLocation(P, 1, 'n'); gl.linkProgram(P); gl.useProgram(P);
    for (const u of ['m', 'v', 'k', 't', 'hot', 'al', 'e']) U[u] = gl.getUniformLocation(P, u);
    for (const k in D) M[k] = ['a', 'b'].map(l => { const v = gl.createBuffer(), i = gl.createBuffer(), I = bin(D[k][l][1]); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, bin(D[k][l][0]), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); return [v, i, I.length / 2]; });
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.clearColor(0, 0, 0, 0); ok = true;
  }
  const back = q => { const c = 1.70158; return 1 + (c + 1) * (q - 1) ** 3 + c * (q - 1) ** 2; }, smooth = q => q * q * q * (q * (q * 6 - 15) + 10);
  function draw(now) {
    const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)), h = Math.round(cv.clientHeight * Math.min(2, devicePixelRatio || 1)); if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const dt = Math.min(.05, now - last); last = now; const T = calm ? 9 : now - t0; sx += (px - sx) * Math.min(1, dt * 4); sy += (py - sy) * Math.min(1, dt * 4);
    gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // larghezza della scritta sempre uguale, qualunque sia la forma del riquadro
    const A = w / h, halfW = 2.1, halfH = 1.66, E = 7.2, fx = Math.max(halfW, halfH * A), n = 1, f = 20, R = n * fx / E, B = R / A;
    const pr = new Float32Array([n / R, 0, 0, 0, 0, n / B, 0, 0, 0, 0, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]);
    const quiet = calm ? 0 : 1, yaw = quiet * (Math.sin(T * .62) * .26 + sx * .45), pit = quiet * (Math.sin(T * .43 + 1) * .09 + sy * .25) - .06;
    gl.uniformMatrix4fv(U.v, false, mul(pr, mul(tr(0, -.03, -E), mul(rx(pit), ry(yaw)))));
    // occhio nello spazio della scritta
    const cy = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit); gl.uniform3f(U.e, -syw * cp * E, sp * E, cy * cp * E);
    gl.uniform1f(U.t, T); gl.uniform1f(U.hot, .32 + quiet * .12 * Math.sin(T * 1.7));
    if (!calm && T > 6 && now - spin > 9) spin = now;
    let nh = 0;
    L.forEach((q, i) => {
      const a = Math.min(1, Math.max(0, (T - q.d) / .5)); if (a <= 0) return; if (a >= .62) nh++; const b = back(a), o = 1 - a, k = i < 6 ? i : i === 6 ? 2.5 : i - 4.5, s = Math.min(1, Math.max(0, (now - spin - k * .09) / 1.15)), ang = s < 1 ? smooth(s) * Math.PI * 2 : 0;
      const bob = quiet * Math.sin(T * 1.15 + i * .75) * .022, hop = s > 0 && s < 1 ? Math.sin(s * Math.PI) * .30 : 0, zz = (1 - b) * 4.6 + hop + (q.z || 0), mid = (D[q.k].y[0] + D[q.k].y[1]) / 2 * q.s;
      const m = mul(tr(q.x, q.y + bob + mid, zz), mul(rz(q.r + o * (i % 2 ? .9 : -.9)), mul(ry(ang + o * 2.2), mul(rx(-o * 1.4 + quiet * Math.sin(T * .9 + i) * .03), mul(tr(0, -mid, 0), sc(q.s))))));
      gl.uniformMatrix4fv(U.m, false, m); gl.uniform1f(U.al, 1);
      M[q.k].forEach((b2, j) => { gl.uniform1f(U.k, j ? 3 : q.m); gl.bindBuffer(gl.ARRAY_BUFFER, b2[0]); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b2[1]); gl.vertexAttribPointer(0, 3, gl.SHORT, false, 10, 0); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 10, 6); gl.drawElements(gl.TRIANGLES, b2[2], gl.UNSIGNED_SHORT, 0); });
    });
    if (nh > hits) { hits = nh; if (clang) clang(nh); }
  }
  return {
    mount(h1, on) {
      clang = on; cv = document.createElement('canvas'); cv.className = 'l3'; try { init(); } catch (e) { console.warn(e); ok = false; } if (!ok) return false;
      h1.textContent = ''; h1.append(cv); h1.classList.add('d3');
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; }); cv.addEventListener('webglcontextrestored', () => { try { init(); } catch (e) { } });
      cv.addEventListener('pointerdown', () => { spin = performance.now() / 1000; });
      addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; }, { passive: true });
      addEventListener('deviceorientation', e => { if (e.gamma == null) return; px = Math.max(-1, Math.min(1, e.gamma / 28)); py = Math.max(-1, Math.min(1, (e.beta - 45) / 32)); });
      return true;
    },
    frame(ms) { if (!ok) return; if (!seen) { seen = true; t0 = ms / 1000; } draw(ms / 1000); }
  };
})();
