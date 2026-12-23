/* The gauge: height is the number of passes over the same data, the horizontal axis is held-out loss.
   A drawing of the definition. No number from the study is in this file, and the axes carry none. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at = {}, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); e.append(...kids); return e; };
  const LOW = 0.115, TOP = 0.37, LAYERS = [0, LOW, TOP, 0.49, 0.63, 0.79, 0.91], REST = 0.25;
  const TELL = [
    ['z0', 'One pass', 'Every token is read once. That is training on fresh data, so the two losses are the same.'],
    ['z1', 'In the band', 'The same data come round again, and the held-out loss stays close to that of fresh data. These passes are almost free.'],
    ['edge', 'Onset', 'The upper edge of the band: from this pass on, repetition starts to cost held-out loss.'],
    ['z2', 'Above the band', 'Further passes bring diminishing returns. The model falls behind the one that reads fresh data for the same number of tokens.']];
  const land = $('#land'), tag = $('#tag'), svg = S('svg', { 'aria-hidden': 'false' }), ground = S('g', { 'aria-hidden': 'true' }), live = S('g', { 'aria-hidden': 'true' });
  const knob = S('g', { class: 'knob', role: 'slider', tabindex: 0, 'aria-label': 'Passes over the same data', 'aria-orientation': 'vertical', 'aria-valuemin': 0, 'aria-valuemax': 100 }, S('circle', { class: 'foc', r: 25 }), S('circle', { class: 'r', r: 17 }), S('path', { class: 'v', d: 'M-5-4 0-9 5-4M-5 4 0 9 5 4' }), S('circle', { class: 'hit', r: 28 }));
  svg.append(ground, live, knob); land.prepend(svg);
  const zones = [['one pass', LOW / 2, 0.05], ['free passes', (LOW + TOP) / 2, REST], ['diminishing returns', 0.43, 0.72]].map(([name, at, go]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'zone'; b.textContent = name; b.addEventListener('click', () => glide(go)); land.append(b); return [b, at]; });
  let t = still ? REST : 0.04, G, told = -1, raf = 0;
  const Y = (v) => G.b - v * (G.b - G.t), gap = (v) => (v <= LOW ? 0 : v <= TOP ? 0.018 * ((v - LOW) / (TOP - LOW)) ** 2 : 0.018 + 0.09 * (v - TOP) / (1 - TOP) + 0.892 * ((v - TOP) / (1 - TOP)) ** 1.75) * G.g;
  const wave = (v, x) => Y(v) + (v === 0 ? 0 : G.small ? 3 : 5) * (Math.sin(x / 150 + v * 40) + 0.6 * Math.sin(x / 61 + v * 90));
  function layer(i, x0, x1) {
    const up = [], down = [], n = Math.max(6, Math.round((x1 - x0) / 14)), hi = LAYERS[i + 1]; for (let j = 0; j <= n; j++) { const x = x0 + (x1 - x0) * j / n; up.push(`${x.toFixed(1)} ${(hi ? wave(hi, x) : G.t).toFixed(1)}`); down.unshift(`${x.toFixed(1)} ${wave(LAYERS[i], x).toFixed(1)}`); }
    return `M${up.join('L')}L${down.join('L')}Z`;
  }
  const line = (f, a = 0, b = 1) => { const p = []; for (let i = 0; i <= 90; i++) { const v = a + (b - a) * i / 90; p.push(`${f(v).toFixed(1)} ${Y(v).toFixed(1)}`); } return p; };
  function layout() {
    const W = Math.max(300, land.clientWidth), small = W <= 800, m = small ? 16 : Math.max(28, (W - 1328) / 2), c = W - 2 * m, H = small ? 470 : Math.min(560, Math.max(480, innerHeight - 380)), core = small ? 46 : 96;
    G = { W, H, m, c, small, core, t: 32, b: H - 38, x: m + c * (small ? 0.4 : 0.44), g: c * (small ? 0.52 : 0.43) }; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const rep = line((v) => G.x + gap(v)), top = Y(1), at = (v) => G.x + gap(v), T = (x, y, s, cls, an = 'start') => S('text', { x, y, class: cls, 'text-anchor': an }, s), seed = (i) => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };
    ground.replaceChildren(...LAYERS.map((_, i) => S('path', { class: 's' + i, d: layer(i, 0, W) })), S('path', { class: 'gapf', d: `M${G.x} ${Y(LOW)}L${line((v) => at(v), LOW).join('L')}L${G.x} ${top}Z` }));
    // the core: the same layers with their textures
    let grass = '', sand = '', dash = '', x0 = m, x1 = m + core; for (let i = 0; i < core * 0.9; i++) { const x = x0 + 5 + seed(i) * (core - 10), y = Y(LOW + 0.02 + seed(i + 99) * (TOP - LOW - 0.07)), d = (seed(i + 7) - 0.5) * 8; grass += `M${x} ${y}q${d / 4}-7 ${d}-12`; }
    for (let i = 0; i < core * 0.6; i++) sand += `M${x0 + 5 + seed(i + 300) * (core - 10)} ${Y(0.012 + seed(i + 400) * (LOW - 0.03))}h0`;
    for (let i = 0; i < core * 1.5; i++) { const v = TOP + 0.02 + seed(i + 600) * (0.97 - TOP), l = 4 + 16 * (v - TOP); const x = x0 + 4 + seed(i + 700) * (core - 10 - l); dash += `M${x} ${Y(v)}h${l}`; }
    ground.append(S('path', { class: 'tx', d: grass }), S('path', { class: 'tx', d: sand, style: 'stroke-width:3;stroke-linecap:round' }), S('path', { class: 'tx', d: dash }), S('path', { class: 'rim', d: `M${x0} ${top}V${G.b}H${x1}V${top}Z` }));
    const fresh = `M${G.x} ${G.b}V${top + 3}`, r = `M${rep.join('L')}`;
    ground.append(S('path', { class: 'halo', d: fresh }), S('path', { class: 'halo', d: r }), S('path', { class: 'fresh', d: fresh, style: 'stroke-width:10' }), S('path', { class: 'rep', d: r, style: 'stroke-width:4.5' }));
    ground.append(S('path', { class: 'axis', d: `M${m + 7} ${G.t - 6}V8m-6 6 6-6 6 6` }), T(m + 22, 21, 'more passes over the same data', 'b'));
    const xl = G.x + (small ? 0 : 0); ground.append(S('path', { class: 'axis', d: `M${m + c - 74} ${G.b + 21}h70m-7-6 7 6-7 6` }), T(m + c - 84, G.b + 27, 'higher held-out loss', 'b', 'end'));
    if (small) ground.append(T(G.x - 10, top + 24, 'fresh', 'b lf onhalo', 'end'), T(at(0.9) - 14, Y(0.9) - 2, 'read again', 'b onhalo', 'end')); else ground.append(T(G.x + 16, top + 30, 'fresh data', 'b lf onhalo'), T(at(0.86) - 20, Y(0.86) - 2, 'the same data, read again', 'b onhalo', 'end'));
    for (const [b, v] of zones) b.style.top = `${Y(v) * land.clientWidth / W}px`; draw();
  }
  function draw() {
    const y = Y(t), a = G.x, b = G.x + gap(t), z = t < LOW ? 0 : Math.abs(t - TOP) < 0.022 ? 2 : t < TOP ? 1 : 3, e = 11;
    live.replaceChildren(S('path', { class: 'cord', d: `M${G.m + G.core + 20} ${y}H${a}` }), S('path', { class: 'span', d: b - a > 16 ? `M${a} ${y}H${b}M${a} ${y - e}v${2 * e}M${b} ${y - e}v${2 * e}` : '' }), S('circle', { class: 'pin', cx: a, cy: y, r: 7 }), S('circle', { class: 'pin', cx: b, cy: y, r: 7 }));
    knob.setAttribute('transform', `translate(${G.m + G.core} ${y})`); knob.setAttribute('aria-valuenow', Math.round(t * 100)); knob.setAttribute('aria-valuetext', TELL[z][1]);
    if (z !== told) { told = z; tag.className = 'tag ' + TELL[z][0]; tag.children[0].textContent = TELL[z][1]; tag.children[1].textContent = TELL[z][2]; }
    if (!G.small) { const x = G.m + G.core + 34, w = Math.min(390, G.x - x - 26), h = tag.offsetHeight; tag.style.left = x + 'px'; tag.style.width = w + 'px'; const up = y - h - 14; tag.style.top = (up > G.t + 4 ? up : y + 14) + 'px'; }
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; }, set = (v) => { t = Math.min(0.985, Math.max(0.015, v)); draw(); };
  function glide(to) { stop(); if (still) return set(to); const from = t, t0 = performance.now(), f = (now) => { const p = Math.min(1, Math.max(0, (now - t0) / 900)); set(from + (to - from) * (1 - (1 - p) ** 3)); raf = p < 1 ? requestAnimationFrame(f) : 0; }; raf = requestAnimationFrame(f); }
  const at = (e) => { const r = svg.getBoundingClientRect(); return (G.b - (e.clientY - r.top) * G.H / r.height) / (G.b - G.t); };
  let held = false; knob.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); stop(); held = true; knob.setPointerCapture(e.pointerId); knob.focus({ preventScroll: true }); }); knob.addEventListener('pointermove', (e) => { if (held) set(at(e)); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) knob.addEventListener(n, () => { held = false; });
  ground.addEventListener('click', (e) => { const v = at(e); if (v > 0 && v < 1) glide(v); });
  knob.addEventListener('keydown', (e) => { const d = { ArrowUp: 0.02, ArrowRight: 0.02, ArrowDown: -0.02, ArrowLeft: -0.02, PageUp: 0.12, PageDown: -0.12 }[e.key]; if (d) { e.preventDefault(); stop(); set(t + d); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); glide(e.key === 'Home' ? 0.05 : 0.96); } });

  /* ---- the same budget twice ---- */
  const N = 48, PASSES = [1, 2, 3, 4, 6, 8, 12], input = $('#n'), RAMP = ['#11568f', '#1f8093', '#4fa054', '#e0b93f', '#cc7a31', '#7c3f24'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const hue = (i) => { const p = i / (N - 1) * (RAMP.length - 1), k = Math.min(RAMP.length - 2, Math.floor(p)), f = p - k; return `rgb(${RAMP[k].map((v, j) => Math.round(v + (RAMP[k + 1][j] - v) * f)).join(' ')})`; };
  function rows() {
    const el = $('#rows'), W = Math.max(280, el.clientWidth), small = W < 620, n = PASSES[+input.value], u = N / n, h = small ? 54 : 78, gapP = n > 1 ? Math.min(small ? 5 : 10, 60 / n) : 0, H = 2 * h + (small ? 118 : 128), s = S('svg', { viewBox: `0 0 ${W} ${H}` });
    const row = (y, title, per, g, count) => { const w = (W - g * (count - 1)) / N; s.append(S('text', { x: 0, y, class: 'b', style: 'font-size:19px' }, title)); for (let i = 0; i < N; i++) s.append(S('rect', { x: (i * w + Math.floor(i / per) * g).toFixed(2), y: y + 12, width: Math.max(1, w - (small ? 0.8 : 1.6)).toFixed(2), height: h, fill: hue(i % per) })); return w; };
    row(18, `Fresh data: ${N} different blocks`, N, 0, 1); const y = h + 66, w = row(y, n === 1 ? `One pass: the same ${N} blocks` : `Read again: ${u} ${small ? '' : 'different '}blocks, ${n} times each`, u, gapP, n), pw = u * w;
    if (n > 1) for (let i = 0; i < n; i++) { const x = i * (pw + gapP); s.append(S('path', { class: 'brace', d: `M${x + 1} ${y + h + 18}v6H${x + pw - 2}v-6` })); if (pw > 52 || i === 0 || (pw > 22 && !small)) s.append(S('text', { x: x + pw / 2, y: y + h + 43, 'text-anchor': pw < 52 && i === 0 ? 'start' : 'middle', ...(pw < 52 && i === 0 ? { x: 0 } : {}) }, pw > 52 || i === 0 ? `pass ${i + 1}` : '')); }
    el.replaceChildren(s); $('#nOut').textContent = n; input.setAttribute('aria-valuetext', `${n} ${n === 1 ? 'pass' : 'passes'}`); el.setAttribute('aria-label', `Two rows of ${N} blocks. The first shows ${N} different blocks, the second ${u} different blocks repeated ${n} times.`);
  }
  input.addEventListener('input', rows);
  let last = 0; new ResizeObserver(() => { const w = land.clientWidth; if (w && w !== last) { last = w; layout(); rows(); } }).observe(land); layout(); rows(); document.fonts?.ready.then(() => draw()); if (!still) setTimeout(() => glide(REST), 350);
})();
