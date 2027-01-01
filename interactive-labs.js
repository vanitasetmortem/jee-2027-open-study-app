/* Interactive Physics & Maths Canvas Models (JEE Main 2027 Study Studio)
 * Self-contained HTML5 Canvas simulations — zero external dependencies.
 * Loaded on demand so mobile/iPad startup stays fast.
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const VZ = {};
const VC = { a: '#22d3ee', b: '#fbbf24', c: '#f472b6', d: '#4ade80', e: '#a78bfa', f: '#60a5fa', r: '#f87171', o: '#fb923c', t: '#e6e9f0', m: '#8e94a6', g: 'rgba(255,255,255,.07)', g2: 'rgba(255,255,255,.16)' };
const TAU = Math.PI * 2, D2R = Math.PI / 180, G0 = 9.8;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fx = (v, n = 2) => { if (!isFinite(v)) return '∞'; const a = Math.abs(v); return a >= 1e4 || (a > 0 && a < 1e-2) ? v.toExponential(2).replace('e', '×10^') : (+v.toFixed(n)).toString(); };
/* drawing helpers (ctx first) */
function vLine(x, x1, y1, x2, y2, col = VC.t, w = 2, dash) { x.save(); x.strokeStyle = col; x.lineWidth = w; if (dash) x.setLineDash(dash); x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore(); }
function vArrow(x, x1, y1, x2, y2, col = VC.a, w = 2.2, lab, lc) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 2) return; const ux = dx / L, uy = dy / L, hs = Math.min(10, L * .4);
  x.save(); x.strokeStyle = x.fillStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2 - ux * hs * .6, y2 - uy * hs * .6); x.stroke();
  x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - ux * hs - uy * hs * .5, y2 - uy * hs + ux * hs * .5); x.lineTo(x2 - ux * hs + uy * hs * .5, y2 - uy * hs - ux * hs * .5); x.closePath(); x.fill();
  if (lab) vText(x, lab, x2 + ux * 8 + 2, y2 + uy * 8 + 4, lc || col, 12, 'center'); x.restore();
}
function vCirc(x, cx, cy, r, stroke, fill, w = 2) { x.beginPath(); x.arc(cx, cy, Math.max(0, r), 0, TAU); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = w; x.stroke(); } }
const VFONT = "AMGMath, 'Times New Roman', serif";
function vRich(x, s, X, Y, col, size, align, style) { // supports a_b, a_{bc}, a^b, a^{bc}
  const segs = []; const re = /([_^])(\{[^}]*\}|[A-Za-z0-9α-ω₀-₉+−′]+)/g; let last = 0, m;
  while ((m = re.exec(s))) { if (m.index > last) segs.push([s.slice(last, m.index), 0]); segs.push([m[2].replace(/^\{|\}$/g, ''), m[1] === '_' ? 1 : -1]); last = re.lastIndex; }
  if (last < s.length) segs.push([s.slice(last), 0]);
  x.save(); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  const f = k => `${style} ${k ? Math.round(size * .72) : size}px ${VFONT}`;
  const W = segs.reduce((a, [t, k]) => { x.font = f(k); return a + x.measureText(t).width; }, 0);
  let cx = align === 'center' ? X - W / 2 : align === 'right' ? X - W : X;
  segs.forEach(([t, k]) => { x.font = f(k); x.fillText(t, cx, Y + (k === 1 ? size * .28 : k === -1 ? -size * .42 : 0)); cx += x.measureText(t).width; }); x.restore();
}
function vText(x, s, X, Y, col = VC.t, size = 12, align = 'left', font) { const st = font === '700' ? 'bold' : 'normal'; vRich(x, String(s), X, Y, col, size + 1.5, align, st); }
function vMath(x, s, X, Y, col = VC.t, size = 14, align = 'left') { vRich(x, String(s), X, Y, col, size + 1, align, 'italic'); }
function vGlow(x, col, b = 12) { x.shadowColor = col; x.shadowBlur = b; }
/* world <-> screen mapping with grid + axes */
function vMap(c, x0, x1, y0, y1, o = {}) {
  const pl = o.pl ?? 34, pr = o.pr ?? 12, pt = o.pt ?? 12, pb = o.pb ?? 24; const W = c.w - pl - pr, H = c.h - pt - pb;
  let sx = W / (x1 - x0), sy = H / (y1 - y0); if (o.eq) { const s = Math.min(sx, sy); sx = sy = s; }
  const ox = pl + (W - sx * (x1 - x0)) / 2 - x0 * sx, oy = pt + (H - sy * (y1 - y0)) / 2 + y1 * sy;
  const m = { X: v => ox + v * sx, Y: v => oy - v * sy, ix: px => (px - ox) / sx, iy: py => (oy - py) / sy, sx, sy, x0, x1, y0, y1 };
  m.grid = (step = 1, sy2) => { const x = c.x; x.save(); x.strokeStyle = VC.g; x.lineWidth = 1; const ys = sy2 || step;
    for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) { x.beginPath(); x.moveTo(m.X(v), m.Y(y0)); x.lineTo(m.X(v), m.Y(y1)); x.stroke(); }
    for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) { x.beginPath(); x.moveTo(m.X(x0), m.Y(v)); x.lineTo(m.X(x1), m.Y(v)); x.stroke(); } x.restore(); return m; };
  m.axes = (xl = 'x', yl = 'y', ticks) => { const x = c.x; const ax = clamp(0, y0, y1), ay = clamp(0, x0, x1);
    vArrow(x, m.X(x0), m.Y(ax), m.X(x1) + 6, m.Y(ax), VC.m, 1.4); vArrow(x, m.X(ay), m.Y(y0), m.X(ay), m.Y(y1) - 6, VC.m, 1.4);
    vMath(x, xl, m.X(x1) - 2, m.Y(ax) - 7, VC.m, 13, 'right'); vMath(x, yl, m.X(ay) + 7, m.Y(y1) + 10, VC.m, 13);
    if (ticks) { for (let v = Math.ceil(x0 / ticks) * ticks; v <= x1; v += ticks) if (Math.abs(v) > 1e-9) vText(x, fx(v), m.X(v), m.Y(ax) + 14, VC.m, 10, 'center'); } return m; };
  m.plot = (f, col = VC.a, w = 2.4, a = x0, b = x1, n = 260) => { const x = c.x; x.save(); x.strokeStyle = col; x.lineWidth = w; x.beginPath(); let pen = false;
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, v = f(t); if (!isFinite(v) || v > y1 + (y1 - y0) || v < y0 - (y1 - y0)) { pen = false; continue; } const px = m.X(t), py = m.Y(v); if (pen) x.lineTo(px, py); else { x.moveTo(px, py); pen = true; } }
    x.stroke(); x.restore(); return m; };
  m.pt = (a, b, col = VC.b, r = 5, lab) => { vCirc(c.x, m.X(a), m.Y(b), r, null, col); if (lab) vText(c.x, lab, m.X(a) + 8, m.Y(b) - 8, col, 12); return m; };
  return m;
}
/* spring as zig-zag */
function vSpring(x, x1, y1, x2, y2, n = 12, amp = 7, col = VC.m) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; x.save(); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.moveTo(x1, y1);
  for (let i = 1; i < n * 2; i++) { const t = i / (n * 2), s = (i % 2 ? 1 : -1) * amp; x.lineTo(x1 + dx * t - uy * s, y1 + dy * t + ux * s); } x.lineTo(x2, y2); x.stroke(); x.restore();
}
function vBox(x, cx, cy, w, h, ang, fill, stroke, lab) { x.save(); x.translate(cx, cy); x.rotate(ang || 0); x.fillStyle = fill; x.strokeStyle = stroke || 'rgba(255,255,255,.35)'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 4); x.fill(); x.stroke(); if (lab) vText(x, lab, 0, 4, '#0b0d12', 12, 'center', '700'); x.restore(); }
function vBars(x, items, X, Y, W, H) { // energy bars [{l, v (0..1), c}]
  const bw = W / items.length; items.forEach((it, i) => { const h = clamp(it.v, 0, 1) * H; x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(X + i * bw + 4, Y - H, bw - 8, H); x.fillStyle = it.c; x.fillRect(X + i * bw + 4, Y - h, bw - 8, h); vText(x, it.l, X + i * bw + bw / 2, Y + 13, VC.m, 10, 'center'); });
}
const wavelengthRGB = nm => { let r = 0, g = 0, b = 0; if (nm < 380) return '#a78bfa'; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else if (nm <= 780) r = 1; else return '#7f1d1d'; return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`; };

/* maths formatting for readouts / labels: T_hot → T<sub>hot</sub>, x^2 → x<sup>2</sup> */
function vzFmt(h) {
  if (h == null) return '';
  return String(h).split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t
    .replace(/([A-Za-zα-ωΑ-Ωλμφθ∞′)\]])_\{([^}]+)\}/g, '$1<sub>$2</sub>')
    .replace(/([A-Za-zα-ωΑ-Ωλμφθ∞′)\]])_([A-Za-z0-9α-ω₀-₉+−]+)/g, '$1<sub>$2</sub>')
    .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^\(([^)]+)\)/g, '<sup>($1)</sup>').replace(/\^([−\-]?[0-9a-z]+)/g, '<sup>$1</sup>')
  ).join('');
}

/* ===== Mechanics ===== */
VZ.projectile = { t: 'Projectile motion', d: 'Launch speed and angle → path, range, max height, time of flight',
  p: [{ id: 'u', l: 'Speed u', min: 5, max: 40, v: 20, s: 1, u: 'm/s' }, { id: 'a', l: 'Angle θ', min: 5, max: 85, v: 45, s: 1, u: '°' }, { id: 'g', l: 'g', min: 1.6, max: 25, v: 9.8, s: .1, u: 'm/s²' }],
  draw(c, st) { const { u, a, g } = st.p; const th = a * D2R, T = 2 * u * Math.sin(th) / g, R = u * u * Math.sin(2 * th) / g, H = (u * Math.sin(th)) ** 2 / (2 * g); const Rm = Math.max(u * u / g * 1.08, 4), Hm = Math.max(Rm * .55, H * 1.2);
    const m = vMap(c, 0, Rm, 0, Hm, { pb: 22 }).grid(Rm / 8, Hm / 4); m.axes('x (m)', 'y (m)');
    for (let ang = 15; ang <= 75; ang += 15) m.plot(x => x * Math.tan(ang * D2R) - g * x * x / (2 * u * u * Math.cos(ang * D2R) ** 2), 'rgba(255,255,255,.07)', 1, 0, u * u * Math.sin(2 * ang * D2R) / g);
    m.plot(x => x * Math.tan(th) - g * x * x / (2 * u * u * Math.cos(th) ** 2), 'rgba(34,211,238,.35)', 2, 0, R);
    const tt = st.t % (T + 1.2), ti = Math.min(tt, T); const px = u * Math.cos(th) * ti, py = u * Math.sin(th) * ti - g * ti * ti / 2; const vy = u * Math.sin(th) - g * ti;
    const x = c.x; x.save(); x.strokeStyle = VC.a; x.lineWidth = 3; x.beginPath(); for (let s = 0; s <= ti; s += T / 80) { const X = m.X(u * Math.cos(th) * s), Y = m.Y(u * Math.sin(th) * s - g * s * s / 2); s ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.restore();
    vLine(x, m.X(R / 2), m.Y(0), m.X(R / 2), m.Y(H), VC.b, 1, [4, 4]); vText(x, 'H', m.X(R / 2) + 5, m.Y(H / 2), VC.b, 12);
    const k = 2.2; vArrow(x, m.X(px), m.Y(py), m.X(px) + u * Math.cos(th) * k, m.Y(py), VC.d, 2, 'v_x'); vArrow(x, m.X(px), m.Y(py), m.X(px), m.Y(py) - vy * k, VC.c, 2, 'v_y');
    x.save(); vGlow(x, VC.b, 14); vCirc(x, m.X(px), m.Y(py), 6, null, VC.b); x.restore(); m.pt(R, 0, VC.r, 4, 'R');
    st._r = { T, R, H, v: Math.hypot(u * Math.cos(th), vy) }; },
  read: st => `R = <b>${fx(st._r.R, 1)} m</b> · H = <b>${fx(st._r.H, 1)} m</b> · T = <b>${fx(st._r.T)} s</b> · |v| = ${fx(st._r.v, 1)} m/s`, hint: 'Faint curves: same speed at 15°, 30°… — complementary angles give the same range; 45° gives the maximum.' };

VZ.incline = { t: 'Block on a rough incline', d: 'Free-body diagram: mg, N, friction — when does it slide?',
  p: [{ id: 'th', l: 'Angle θ', min: 0, max: 60, v: 30, s: 1, u: '°' }, { id: 'mu', l: 'μ', min: 0, max: 1, v: .3, s: .01 }, { id: 'm', l: 'Mass', min: 1, max: 10, v: 2, s: .5, u: 'kg' }],
  reset(st) { st.s = 0; st.v = 0; },
  draw(c, st, dt) { const { th, mu, m } = st.p; const t = th * D2R; const slide = Math.tan(t) > mu; const a = slide ? G0 * (Math.sin(t) - mu * Math.cos(t)) : 0;
    st.v = (st.v || 0) + a * dt; st.s = (st.s || 0) + st.v * dt; const L = c.w * .75; if (st.s * 40 > L * .7) { st.s = 0; st.v = 0; }
    const x = c.x, x0 = c.w * .1, y0 = c.h * .88; const xt = x0 + L * Math.cos(t), yt = y0 - L * Math.sin(t);
    x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + L * Math.cos(t), y0); x.lineTo(xt, yt); x.closePath(); x.fill(); vLine(x, x0, y0, xt, yt, VC.m, 2);
    const d = L * .78 - st.s * 40; const bx = x0 + d * Math.cos(t), by = y0 - d * Math.sin(t); const nx = -Math.sin(t), ny = -Math.cos(t); const cx = bx + nx * 18, cy = by + ny * 18;
    vBox(x, cx, cy, 44, 34, -t, '#334155', VC.e, m + 'kg'); const F = 3.2;
    vArrow(x, cx, cy, cx, cy + m * G0 * F * .35 + 20, VC.r, 2.4, 'mg'); vArrow(x, cx, cy, cx + nx * (m * G0 * Math.cos(t) * F * .35 + 20), cy + ny * (m * G0 * Math.cos(t) * F * .35 + 20), VC.d, 2.4, 'N');
    const fr = slide ? mu * m * G0 * Math.cos(t) : m * G0 * Math.sin(t); if (fr > .01) vArrow(x, cx, cy, cx + Math.cos(t) * (fr * F * .35 + 14), cy - Math.sin(t) * (fr * F * .35 + 14), VC.b, 2.4, slide ? 'f = μN' : 'f (static)');
    x.save(); x.strokeStyle = VC.m; x.beginPath(); x.arc(x0, y0, 36, -t, 0); x.stroke(); x.restore(); vMath(x, 'θ', x0 + 42, y0 - 6, VC.m, 14);
    st._r = { a, slide, ang: Math.atan(mu) / D2R }; },
  read: st => st._r.slide ? `Slides: a = g(sinθ − μcosθ) = <b>${fx(st._r.a)} m/s²</b>` : `At rest — friction balances mg sinθ · slips beyond θ = tan⁻¹μ = <b>${fx(st._r.ang, 1)}°</b>` };

VZ.atwood = { t: 'Atwood machine', d: 'Two masses over a pulley — acceleration and tension',
  p: [{ id: 'm1', l: 'm₁', min: .5, max: 10, v: 3, s: .5, u: 'kg' }, { id: 'm2', l: 'm₂', min: .5, max: 10, v: 2, s: .5, u: 'kg' }],
  reset(st) { st.y = 0; st.v = 0; },
  draw(c, st, dt) { const { m1, m2 } = st.p; const a = (m1 - m2) * G0 / (m1 + m2), T = 2 * m1 * m2 * G0 / (m1 + m2); st.v = (st.v || 0) + a * dt; st.y = (st.y || 0) + st.v * dt * 40; if (Math.abs(st.y) > c.h * .3) { st.y = 0; st.v = 0; }
    const x = c.x, cx = c.w / 2, py = 34, R = 26; vLine(x, cx - 60, 14, cx + 60, 14, VC.m, 3); vLine(x, cx, 14, cx, py, VC.m, 2);
    x.save(); x.translate(cx, py); x.rotate(st.y / R); vCirc(x, 0, 0, R, VC.t, '#1e293b', 2); for (let i = 0; i < 4; i++) vLine(x, 0, 0, Math.cos(i * TAU / 4) * R, Math.sin(i * TAU / 4) * R, VC.m, 1.5); x.restore();
    const y1 = c.h * .55 + st.y, y2 = c.h * .55 - st.y; vLine(x, cx - R, py, cx - R, y1 - 18, VC.t, 1.5); vLine(x, cx + R, py, cx + R, y2 - 16, VC.t, 1.5);
    const s1 = 22 + m1 * 2.5, s2 = 22 + m2 * 2.5; vBox(x, cx - R, y1, s1, s1, 0, '#0e7490', VC.a, 'm₁'); vBox(x, cx + R, y2, s2, s2, 0, '#9d174d', VC.c, 'm₂');
    vArrow(x, cx - R - s1 / 2 - 14, y1, cx - R - s1 / 2 - 14, y1 + Math.sign(a) * (12 + Math.abs(a) * 5), VC.b, 2, 'a'); vArrow(x, cx - R, y1 - s1 / 2, cx - R, y1 - s1 / 2 - 26, VC.d, 2, 'T');
    st._r = { a, T }; },
  read: st => `a = (m₁−m₂)g/(m₁+m₂) = <b>${fx(st._r.a)} m/s²</b> · T = 2m₁m₂g/(m₁+m₂) = <b>${fx(st._r.T, 1)} N</b>` };

VZ.circular = { t: 'Uniform circular motion', d: 'Velocity is tangential, acceleration points to the centre',
  p: [{ id: 'v', l: 'Speed v', min: 1, max: 20, v: 8, s: .5, u: 'm/s' }, { id: 'r', l: 'Radius r', min: 1, max: 10, v: 5, s: .5, u: 'm' }],
  draw(c, st) { const { v, r } = st.p; const w = v / r, a = v * v / r; const x = c.x, cx = c.w * .42, cy = c.h / 2, R = Math.min(c.h * .4, 18 * r + 20);
    vCirc(x, cx, cy, R, 'rgba(255,255,255,.18)', null, 1.5); const ang = st.t * w * .6; const px = cx + R * Math.cos(ang), py = cy - R * Math.sin(ang);
    vLine(x, cx, cy, px, py, VC.m, 1, [3, 3]); vArrow(x, px, py, px - Math.sin(ang) * (20 + v * 3), py - Math.cos(ang) * (20 + v * 3), VC.d, 2.4, 'v');
    vArrow(x, px, py, px + (cx - px) * Math.min(.8, .1 + a / 60), py + (cy - py) * Math.min(.8, .1 + a / 60), VC.r, 2.4, 'a꜀');
    x.save(); vGlow(x, VC.b, 14); vCirc(x, px, py, 7, null, VC.b); x.restore(); vCirc(x, cx, cy, 3, null, VC.m);
    const gx = c.w * .78; vText(x, 'ω = v/r', gx, cy - 30, VC.t, 13, 'center'); vText(x, 'a = v²/r', gx, cy - 8, VC.r, 13, 'center'); vText(x, 'T = 2πr/v', gx, cy + 14, VC.b, 13, 'center');
    st._r = { w, a, T: TAU / w }; },
  read: st => `ω = <b>${fx(st._r.w)} rad/s</b> · a꜀ = <b>${fx(st._r.a, 1)} m/s²</b> · T = <b>${fx(st._r.T)} s</b>` };

VZ.vcircle = { t: 'Vertical circle (string)', d: 'Speed at the bottom decides if the bob completes the loop',
  p: [{ id: 'u', l: 'Speed at bottom u', min: 2, max: 12, v: 8, s: .1, u: 'm/s' }, { id: 'L', l: 'Length L', min: .5, max: 2.5, v: 1.2, s: .1, u: 'm' }],
  reset(st) { st.th = 0; st.w = st.p.u / st.p.L; st.slack = false; st.pos = null; },
  init(st) { this.reset(st); },
  draw(c, st, dt) { const { u, L } = st.p; const x = c.x, cx = c.w / 2, cy = c.h * .5, R = c.h * .36; const ucrit = Math.sqrt(5 * G0 * L);
    for (let k = 0; k < 4; k++) { const h = dt / 4; if (!st.slack) { const al = -G0 / L * Math.sin(st.th); st.w += al * h; st.th += st.w * h; const v2 = st.w * st.w * L * L; const T = v2 / L + G0 * Math.cos(st.th); if (T < 0) { st.slack = true; st.pos = [L * Math.sin(st.th), -L * Math.cos(st.th)]; st.vel = [st.w * L * Math.cos(st.th), st.w * L * Math.sin(st.th)]; } }
      else { st.vel[1] -= G0 * h; st.pos[0] += st.vel[0] * h; st.pos[1] += st.vel[1] * h; if (Math.hypot(...st.pos) >= L) { this.reset(st); } } }
    if (st.t > 6) { st.t = 0; this.reset(st); }
    vCirc(x, cx, cy, R, 'rgba(255,255,255,.14)', null, 1.5); const [bx, by] = st.slack ? st.pos : [L * Math.sin(st.th), -L * Math.cos(st.th)]; const px = cx + bx / L * R, py = cy - by / L * R;
    vLine(x, cx, cy, px, py, st.slack ? 'rgba(248,113,113,.5)' : VC.t, st.slack ? 1 : 2, st.slack ? [4, 4] : null); x.save(); vGlow(x, VC.a, 14); vCirc(x, px, py, 8, null, VC.a); x.restore();
    vText(x, u >= ucrit ? '✓ completes the loop (u ≥ √5gL)' : u >= Math.sqrt(2 * G0 * L) ? '✗ string slackens above the centre' : 'oscillates below the centre (u < √2gL)', 12, 20, u >= ucrit ? VC.d : VC.o, 12);
    st._r = { ucrit, T: (st.slack ? 0 : (st.w * st.w * L + G0 * Math.cos(st.th))) }; },
  read: st => `Critical u = √(5gL) = <b>${fx(st._r.ucrit)} m/s</b> · tension/m now = ${fx(Math.max(0, st._r.T), 1)} N/kg` };

VZ.collision = { t: '1-D collision', d: 'Momentum conserved; coefficient of restitution decides the bounce',
  p: [{ id: 'm1', l: 'm₁', min: 1, max: 10, v: 3, s: .5, u: 'kg' }, { id: 'm2', l: 'm₂', min: 1, max: 10, v: 2, s: .5, u: 'kg' }, { id: 'u1', l: 'u₁', min: 0, max: 10, v: 6, s: .5, u: 'm/s' }, { id: 'u2', l: 'u₂', min: -10, max: 5, v: -2, s: .5, u: 'm/s' }, { id: 'e', l: 'e', min: 0, max: 1, v: .8, s: .05 }],
  draw(c, st) { const { m1, m2, u1, u2, e } = st.p; const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2), v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
    const x = c.x, y = c.h * .78, r1 = 10 + m1 * 1.8, r2 = 10 + m2 * 1.8, S = 12; const x10 = c.w * .18, x20 = c.w * .62; const tt = st.t % 5;
    const gap = (x20 - x10 - r1 - r2) / S, tcol = (u1 - u2) > 0 ? gap / (u1 - u2) : 1e9; let x1, x2;
    if (tt < tcol) { x1 = x10 + u1 * tt * S; x2 = x20 + u2 * tt * S; } else { x1 = x10 + u1 * tcol * S + v1 * (tt - tcol) * S; x2 = x20 + u2 * tcol * S + v2 * (tt - tcol) * S; }
    vLine(x, 0, y, c.w, y, VC.g2, 1); x.save(); vGlow(x, VC.a, 10); vCirc(x, x1, y - r1, r1, VC.a, '#0e7490'); vCirc(x, x2, y - r2, r2, VC.c, '#831843'); x.restore();
    vText(x, 'm₁', x1, y - r1 + 4, '#fff', 11, 'center', '700'); vText(x, 'm₂', x2, y - r2 + 4, '#fff', 11, 'center', '700');
    const after = tt >= tcol; vArrow(x, x1, y - 2 * r1 - 8, x1 + (after ? v1 : u1) * 5, y - 2 * r1 - 8, VC.d, 2); vArrow(x, x2, y - 2 * r2 - 8, x2 + (after ? v2 : u2) * 5, y - 2 * r2 - 8, VC.d, 2);
    const KEi = .5 * m1 * u1 * u1 + .5 * m2 * u2 * u2, KEf = .5 * m1 * v1 * v1 + .5 * m2 * v2 * v2; vBars(x, [{ l: 'p before', v: Math.abs(m1 * u1 + m2 * u2) / 120, c: VC.e }, { l: 'p after', v: Math.abs(m1 * v1 + m2 * v2) / 120, c: VC.e }, { l: 'KE before', v: KEi / 500, c: VC.b }, { l: 'KE after', v: KEf / 500, c: VC.b }], 10, c.h * .36, c.w - 20, c.h * .28);
    st._r = { v1, v2, loss: KEi - KEf }; },
  read: st => `v₁ = <b>${fx(st._r.v1)}</b>, v₂ = <b>${fx(st._r.v2)} m/s</b> · KE lost = <b>${fx(st._r.loss, 1)} J</b> (e = 1 → elastic, e = 0 → stick together) · momentum bars stay equal` };

VZ.rolling = { t: 'Rolling down an incline', d: 'Ring vs disc vs sphere — the k²/R² term decides who wins',
  o: [{ id: 'k', v: .4, c: [[1, 'Ring'], [.5, 'Disc'], [.4, 'Solid sphere'], [.6667, 'Hollow sphere']] }], p: [{ id: 'th', l: 'Angle θ', min: 5, max: 60, v: 30, s: 1, u: '°' }],
  reset(st) { st.s = 0; st.v = 0; },
  draw(c, st, dt) { const { k, th } = st.p; const t = th * D2R; const a = G0 * Math.sin(t) / (1 + k); st.v = (st.v || 0) + a * dt; st.s = (st.s || 0) + st.v * dt * 30; const x = c.x, x0 = c.w * .06, y0 = c.h * .9, L = c.w * .85; if (st.s > L * .85) { st.s = 0; st.v = 0; }
    const xt = x0 + L * Math.cos(t), yt = y0 - L * Math.sin(t); vLine(x, xt, yt, x0 + L * Math.cos(t), y0, VC.g2, 1); vLine(x, x0, y0, xt, yt, VC.m, 2.5);
    const R = 22, d = L * .95 - st.s; const px = x0 + d * Math.cos(t) - Math.sin(t) * R, py = y0 - d * Math.sin(t) - Math.cos(t) * R;
    x.save(); x.translate(px, py); x.rotate(-st.s / R); vCirc(x, 0, 0, R, VC.a, k === 1 ? null : 'rgba(34,211,238,.25)', k === 1 || k > .6 ? 4 : 2); for (let i = 0; i < 3; i++) vLine(x, 0, 0, Math.cos(i * TAU / 3) * R, Math.sin(i * TAU / 3) * R, VC.t, 1.5); x.restore();
    const kin = [{ l: 'KE trans', v: 1 / (1 + k), c: VC.d }, { l: 'KE rot', v: k / (1 + k), c: VC.e }]; vBars(x, kin, c.w * .66, c.h * .4, c.w * .3, c.h * .28);
    st._r = { a, f: k / (1 + k) }; },
  read: st => `a = g sinθ /(1 + k²/R²) = <b>${fx(st._r.a)} m/s²</b> · rotational share of KE = <b>${fx(st._r.f * 100, 0)}%</b> · order: sphere > disc > hollow sphere > ring` };

VZ.orbit = { t: 'Orbits & escape speed', d: 'Change the launch speed: circle → ellipse → escape',
  p: [{ id: 'f', l: 'v / v_orbit', min: .5, max: 1.6, v: 1, s: .01 }], h: 300,
  reset(st) { st.r = [1, 0]; st.v = [0, st.p.f]; st.trail = []; },
  init(st) { this.reset(st); },
  draw(c, st, dt) { const x = c.x, cx = c.w / 2, cy = c.h / 2, S = Math.min(c.w, c.h) * .2;
    for (let i = 0; i < 40; i++) { const h = dt * 1.4 / 40; const r = Math.hypot(...st.r), a = -1 / (r * r * r); st.v[0] += a * st.r[0] * h; st.v[1] += a * st.r[1] * h; st.r[0] += st.v[0] * h; st.r[1] += st.v[1] * h; }
    st.trail.push([...st.r]); if (st.trail.length > 900) st.trail.shift(); const r = Math.hypot(...st.r); if (r > 6 || r < .1) this.reset(st);
    x.save(); vGlow(x, VC.b, 30); vCirc(x, cx, cy, 16, null, '#fbbf24'); x.restore(); vCirc(x, cx, cy, S, 'rgba(255,255,255,.08)', null, 1);
    x.strokeStyle = 'rgba(34,211,238,.6)'; x.lineWidth = 2; x.beginPath(); st.trail.forEach(([a, b], i) => i ? x.lineTo(cx + a * S, cy - b * S) : x.moveTo(cx + a * S, cy - b * S)); x.stroke();
    x.save(); vGlow(x, VC.a, 12); vCirc(x, cx + st.r[0] * S, cy - st.r[1] * S, 6, null, VC.a); x.restore();
    const f = st.p.f; st._r = { k: f < .999 ? 'Ellipse (falls inward — perigee on the far side)' : f < 1.001 ? 'Circular orbit: v = √(GM/r)' : f < Math.SQRT2 ? 'Ellipse (launch point is the perigee)' : 'Escapes! v ≥ √2 · v_orbit', E: f * f / 2 - 1 }; },
  read: st => `${st._r.k} · total energy ∝ <b>${fx(st._r.E)}</b> ${st._r.E >= 0 ? '(≥ 0 → unbound)' : '(< 0 → bound)'}` };

VZ.gfield = { t: 'g inside and outside the Earth', d: 'g ∝ r inside a uniform sphere, ∝ 1/r² outside', still: true,
  p: [{ id: 'r', l: 'r / R', min: 0, max: 4, v: 1.5, s: .01 }],
  draw(c, st) { const r = st.p.r; const m = vMap(c, 0, 4, 0, 1.15).grid(.5, .25).axes('r/R', 'g/g₀', 1); const g = r <= 1 ? r : 1 / (r * r);
    m.plot(t => t <= 1 ? t : 1 / (t * t), VC.a, 2.6, 0, 4); m.plot(t => 1 - t, 'rgba(244,114,182,.0)', 1, 0, 1);
    vLine(c.x, m.X(1), m.Y(0), m.X(1), m.Y(1.1), VC.m, 1, [4, 4]); vText(c.x, 'surface', m.X(1) + 4, m.Y(1.08), VC.m, 11); vLine(c.x, m.X(r), m.Y(0), m.X(r), m.Y(g), VC.b, 1.5, [3, 3]); m.pt(r, g, VC.b, 6);
    st._r = { g, h: r - 1 }; },
  read: st => `g = <b>${fx(st._r.g, 3)} g₀</b> ${st.p.r < 1 ? `at depth d = ${fx(-st._r.h)}R: g = g₀(1 − d/R)` : `at height h = ${fx(st._r.h)}R: g = g₀/(1 + h/R)²`}` };

VZ.spring = { t: 'Spring–block SHM', d: 'x–t graph traced live, with KE ↔ PE exchange',
  p: [{ id: 'k', l: 'k', min: 10, max: 200, v: 80, s: 1, u: 'N/m' }, { id: 'm', l: 'm', min: .2, max: 5, v: 1, s: .1, u: 'kg' }, { id: 'A', l: 'Amplitude A', min: .2, max: 1, v: .6, s: .05, u: 'm' }],
  draw(c, st) { const { k, m, A } = st.p; const w = Math.sqrt(k / m), T = TAU / w; const x = c.x, t = st.t, xs = A * Math.cos(w * t), v = -A * w * Math.sin(w * t);
    const y = c.h * .3, wall = 16, eq = c.w * .32, S = c.w * .18; vLine(x, wall, y - 30, wall, y + 30, VC.m, 4); vSpring(x, wall, y, eq + xs * S - 22, y, 14, 9, VC.t);
    vBox(x, eq + xs * S, y, 44, 40, 0, '#1e3a8a', VC.f, 'm'); vLine(x, eq, y + 26, eq, y + 34, VC.m, 1); vText(x, 'x = 0', eq, y + 46, VC.m, 10, 'center'); vLine(x, wall, y + 22, c.w * .6, y + 22, VC.g2, 1);
    const gx = c.w * .62, gw = c.w * .36, gy = y; x.save(); x.strokeStyle = VC.g2; x.strokeRect(gx, gy - 34, gw, 68); x.strokeStyle = VC.a; x.lineWidth = 2; x.beginPath();
    for (let i = 0; i <= 120; i++) { const tt = t - (120 - i) * (T * 2 / 120); const X = gx + gw * i / 120, Y = gy - 30 * Math.cos(w * tt); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.restore(); vText(x, 'x(t)', gx + 4, gy - 38, VC.a, 11);
    const E = .5 * k * A * A; vBars(x, [{ l: 'KE', v: .5 * m * v * v / E, c: VC.d }, { l: 'PE', v: .5 * k * xs * xs / E, c: VC.c }, { l: 'Total', v: 1, c: VC.b }], c.w * .1, c.h - 18, c.w * .5, c.h * .3);
    st._r = { T, w, vmax: A * w, E }; },
  read: st => `T = 2π√(m/k) = <b>${fx(st._r.T)} s</b> · ω = ${fx(st._r.w)} rad/s · v_max = Aω = ${fx(st._r.vmax)} m/s · E = ½kA² = ${fx(st._r.E)} J` };

VZ.pendulum = { t: 'Simple pendulum', d: 'Period depends on L and g — not on mass (small angles)',
  p: [{ id: 'L', l: 'Length L', min: .2, max: 3, v: 1, s: .05, u: 'm' }, { id: 'a0', l: 'Amplitude θ₀', min: 2, max: 80, v: 20, s: 1, u: '°' }, { id: 'g', l: 'g', min: 1.6, max: 25, v: 9.8, s: .1, u: 'm/s²' }],
  reset(st) { st.th = st.p.a0 * D2R; st.w = 0; }, init(st) { this.reset(st); },
  draw(c, st, dt) { const { L, g } = st.p; for (let i = 0; i < 20; i++) { const h = dt / 20; st.w += -g / L * Math.sin(st.th) * h; st.th += st.w * h; }
    const x = c.x, px = c.w * .35, py = 16, R = (c.h - 50) * (.35 + .65 * L / 3); const bx = px + R * Math.sin(st.th), by = py + R * Math.cos(st.th);
    vLine(x, px - 40, py, px + 40, py, VC.m, 3); x.save(); x.strokeStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.arc(px, py, R, Math.PI / 2 - st.p.a0 * D2R, Math.PI / 2 + st.p.a0 * D2R); x.stroke(); x.restore();
    vLine(x, px, py, bx, by, VC.t, 1.5); x.save(); vGlow(x, VC.b, 16); vCirc(x, bx, by, 11, null, VC.b); x.restore();
    const T0 = TAU * Math.sqrt(L / g), a = st.p.a0 * D2R, T = T0 * (1 + a * a / 16 + 11 * a ** 4 / 3072); vText(x, 'T₀ = 2π√(L/g)', c.w * .78, c.h * .4, VC.t, 13, 'center'); vText(x, `small-angle error ${fx((T / T0 - 1) * 100, 1)}%`, c.w * .78, c.h * .4 + 20, VC.m, 11, 'center');
    st._r = { T0, T }; },
  read: st => `T₀ = <b>${fx(st._r.T0)} s</b> · true period at θ₀ = ${st.p.a0}° ≈ <b>${fx(st._r.T)} s</b> · seconds pendulum: L ≈ 0.99 m` };

VZ.waves = { t: 'Superposition & standing waves', d: 'Two waves add point by point — opposite directions make nodes',
  o: [{ id: 'mode', v: 'stand', c: [['stand', 'Opposite → standing'], ['same', 'Same direction'], ['beat', 'Beats (f₁ ≈ f₂)']] }], p: [{ id: 'A2', l: 'Amplitude of wave 2', min: 0, max: 1, v: 1, s: .05 }, { id: 'ph', l: 'Phase φ', min: 0, max: 360, v: 0, s: 5, u: '°' }],
  draw(c, st) { const { mode, A2, ph } = st.p; const t = st.t; const k = TAU / 2.4, w = 2.6; const f1 = x => Math.sin(k * x - w * t), f2 = mode === 'stand' ? x => A2 * Math.sin(k * x + w * t + ph * D2R) : mode === 'same' ? x => A2 * Math.sin(k * x - w * t + ph * D2R) : x => A2 * Math.sin(k * 1.12 * x - w * 1.12 * t + ph * D2R);
    const m = vMap(c, 0, 9.6, -2.2, 2.2, { pl: 8, pb: 8 }); vLine(c.x, m.X(0), m.Y(0), m.X(9.6), m.Y(0), VC.g2, 1);
    m.plot(f1, 'rgba(34,211,238,.45)', 1.5); m.plot(f2, 'rgba(244,114,182,.45)', 1.5); m.plot(x => f1(x) + f2(x), VC.b, 3);
    if (mode === 'stand' && A2 > .95) for (let n = 0; n * 1.2 <= 9.6; n++) { const xn = (n * 1.2 - ph * D2R / (2 * k)); if (xn >= 0 && xn <= 9.6) m.pt(xn, 0, VC.r, 4); } },
  read: st => st.p.mode === 'stand' ? 'y = 2A sin kx cos ωt — nodes (red) every λ/2, antinodes midway; no energy flows along a standing wave' : st.p.mode === 'same' ? `Resultant amplitude = √(A₁² + A₂² + 2A₁A₂cosφ) — constructive at φ = 0, destructive at φ = 180°` : 'Beat frequency = |f₁ − f₂| — the yellow envelope swells and fades' };

VZ.string = { t: 'Modes of a stretched string / pipe', d: 'Harmonics: fₙ = n v / 2L (closed pipe: odd n only)',
  o: [{ id: 'sys', v: 'str', c: [['str', 'String / open pipe'], ['closed', 'Closed pipe']] }], p: [{ id: 'n', l: 'Harmonic n', min: 1, max: 6, v: 2, s: 1 }, { id: 'v', l: 'Wave speed v', min: 100, max: 500, v: 340, s: 10, u: 'm/s' }, { id: 'L', l: 'Length L', min: .2, max: 2, v: 1, s: .05, u: 'm' }],
  draw(c, st) { const { sys, v, L } = st.p; let n = st.p.n; if (sys === 'closed' && n % 2 === 0) n = n - 1; const x = c.x, x0 = 24, x1 = c.w - 24, y = c.h * .45, A = c.h * .28;
    const k = sys === 'closed' ? n * Math.PI / 2 : n * Math.PI; const env = u => sys === 'closed' ? Math.cos(k * u) : Math.sin(k * u); const ct = Math.cos(st.t * 4);
    if (sys === 'closed') { x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(x0, y - A - 8, x1 - x0, 2 * A + 16); vLine(x, x1, y - A - 8, x1, y + A + 8, VC.t, 4); }
    else { vCirc(x, x0, y, 4, null, VC.t); vCirc(x, x1, y, 4, null, VC.t); }
    [-1, 1].forEach(s => { x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 1; x.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200; const X = x0 + (x1 - x0) * u, Y = y - s * A * env(sys === 'closed' ? 1 - u : u); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); });
    x.strokeStyle = VC.a; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200; const X = x0 + (x1 - x0) * u, Y = y - A * env(sys === 'closed' ? 1 - u : u) * ct; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
    const f = sys === 'closed' ? n * v / (4 * L) : n * v / (2 * L); st._r = { f, n, lam: sys === 'closed' ? 4 * L / n : 2 * L / n }; },
  read: st => `${st.p.sys === 'closed' ? 'Closed pipe' : 'String'}: harmonic n = ${st._r.n} · λ = <b>${fx(st._r.lam)} m</b> · f = <b>${fx(st._r.f, 1)} Hz</b>${st.p.sys === 'closed' ? ' (only odd harmonics exist)' : ''}` };

VZ.doppler = { t: 'Doppler effect', d: 'A moving source bunches the wavefronts ahead of it',
  p: [{ id: 'vs', l: 'Source speed / sound speed', min: 0, max: 1.4, v: .5, s: .01 }],
  reset(st) { st.fr = []; st.acc = 0; st.sx = 0; },
  init(st) { this.reset(st); },
  draw(c, st, dt) { const x = c.x, cy = c.h / 2, v = 90, vs = st.p.vs * v; st.sx += vs * dt; if (st.sx > c.w * .7) this.reset(st); st.acc += dt; if (st.acc > .22) { st.acc = 0; st.fr.push({ x: c.w * .15 + st.sx, t: st.t }); }
    st.fr = st.fr.filter(f => (st.t - f.t) * v < c.w); st.fr.forEach(f => vCirc(x, f.x, cy, (st.t - f.t) * v, `rgba(34,211,238,${Math.max(.08, .7 - (st.t - f.t) * .25)})`, null, 1.6));
    const sx = c.w * .15 + st.sx; x.save(); vGlow(x, VC.b, 14); vCirc(x, sx, cy, 7, null, VC.b); x.restore(); vArrow(x, sx, cy - 16, sx + 30, cy - 16, VC.b, 2);
    vText(x, '👂 ahead', c.w - 50, cy + 4, VC.d, 12, 'center'); vText(x, 'behind 👂', 40, cy + 4, VC.r, 12, 'center');
    const M = st.p.vs; st._r = { a: M < 1 ? 1 / (1 - M) : Infinity, b: 1 / (1 + M) }; },
  read: st => st.p.vs >= 1 ? '<b>Supersonic</b> — wavefronts pile up into a shock cone (sonic boom)' : `f(ahead) = f·v/(v − vₛ) = <b>${fx(st._r.a)} f</b> · f(behind) = f·v/(v + vₛ) = <b>${fx(st._r.b)} f</b>` };

/* ===== Properties of matter & heat ===== */
VZ.stressstrain = { t: 'Stress–strain curve', d: 'Slide along the curve: proportional limit → yield → UTS → fracture', still: true,
  p: [{ id: 'e', l: 'Strain', min: 0, max: 1, v: .25, s: .005 }],
  draw(c, st) { const f = e => e < .2 ? e * 3 : e < .26 ? .6 + (e - .2) * 1.2 : e < .32 ? .672 - Math.sin((e - .26) / .06 * Math.PI) * .03 : e < .8 ? .672 + .25 * Math.sin((e - .32) / .48 * Math.PI / 2) : .922 - (e - .8) * 1.2;
    const m = vMap(c, 0, 1, 0, 1.05).grid(.1, .1).axes('strain', 'stress'); m.plot(f, VC.a, 2.8, 0, .95); const e = Math.min(st.p.e, .95); m.pt(e, f(e), VC.b, 6);
    [[.2, 'P: proportional limit'], [.26, 'E: elastic limit'], [.32, 'Y: yield point'], [.8, 'U: ultimate stress'], [.95, 'F: fracture']].forEach(([v, l], i) => { m.pt(v, f(v), VC.c, 3.5); vText(c.x, l.split(':')[0], m.X(v), m.Y(f(v)) - 8, VC.c, 11, 'center'); });
    st._r = e < .2 ? 'Hooke\'s law region — stress ∝ strain, slope = Young\'s modulus Y' : e < .26 ? 'Still elastic: returns to original length on unloading' : e < .8 ? 'Plastic region — permanent set remains after unloading' : 'Necking — stress falls, then fracture (ductile material)'; },
  read: st => st._r };

VZ.buoyancy = { t: 'Floating & sinking', d: 'Fraction submerged = ρ_body / ρ_liquid',
  p: [{ id: 'rb', l: 'Body density', min: 200, max: 2000, v: 700, s: 10, u: 'kg/m³' }, { id: 'rl', l: 'Liquid density', min: 600, max: 1600, v: 1000, s: 10, u: 'kg/m³' }],
  reset(st) { st.y = 0; st.v = 0; },
  draw(c, st, dt) { const { rb, rl } = st.p; const x = c.x, top = c.h * .32, bot = c.h - 10, s = 60; const target = rb >= rl ? (bot - top - s) : (rb / rl) * s - s / 2;
    st.y += ((target) - st.y) * Math.min(1, dt * 3); x.fillStyle = 'rgba(56,189,248,.18)'; x.fillRect(20, top, c.w - 40, bot - top); vLine(x, 20, top, c.w - 20, top, VC.f, 1.5);
    for (let i = 0; i < 5; i++) vLine(x, 30 + i * 60 + Math.sin(st.t + i) * 10, top + 6, 60 + i * 60 + Math.sin(st.t + i) * 10, top + 6, 'rgba(255,255,255,.25)', 1);
    const by = top + st.y + s / 2 - s / 2; vBox(x, c.w / 2, top + st.y, s, s, 0, rb >= rl ? '#7c2d12' : '#a16207', VC.b);
    const sub = rb >= rl ? 1 : rb / rl; vArrow(x, c.w / 2 + 50, top + st.y, c.w / 2 + 50, top + st.y - 20 - sub * 40, VC.d, 2.2, 'Fb'); vArrow(x, c.w / 2 - 50, top + st.y, c.w / 2 - 50, top + st.y + 20 + rb / rl * 40, VC.r, 2.2, 'W');
    st._r = { sub, sinks: rb > rl }; },
  read: st => st._r.sinks ? 'ρ_body > ρ_liquid — sinks; apparent weight = W(1 − ρ_l/ρ_b)' : `Floats with <b>${fx(st._r.sub * 100, 0)}%</b> of its volume submerged (W = buoyant force)` };

VZ.bernoulli = { t: 'Continuity & Bernoulli', d: 'Narrow section → faster flow → lower pressure',
  p: [{ id: 'r', l: 'A₂ / A₁', min: .2, max: 1, v: .45, s: .01 }, { id: 'v1', l: 'v₁', min: .5, max: 4, v: 1.5, s: .1, u: 'm/s' }],
  init(st) { st.ps = Array.from({ length: 70 }, () => [Math.random(), Math.random()]); },
  draw(c, st, dt) { const { r, v1 } = st.p; const v2 = v1 / r, x = c.x, cy = c.h * .62, H1 = c.h * .2, H2 = H1 * r; const xa = c.w * .38, xb = c.w * .62;
    const half = X => X < xa ? H1 : X > xb ? H1 : H1 - (H1 - H2) * Math.sin((X - xa) / (xb - xa) * Math.PI); x.fillStyle = 'rgba(56,189,248,.15)'; x.beginPath(); for (let X = 10; X <= c.w - 10; X += 4) x.lineTo(X, cy - half(X)); for (let X = c.w - 10; X >= 10; X -= 4) x.lineTo(X, cy + half(X)); x.fill();
    x.strokeStyle = VC.m; x.lineWidth = 2; [1, -1].forEach(s => { x.beginPath(); for (let X = 10; X <= c.w - 10; X += 4) x.lineTo(X, cy - s * half(X)); x.stroke(); });
    st.ps.forEach(p => { const X = 10 + p[0] * (c.w - 20); const hh = half(X); p[0] += dt * v1 * .12 * (H1 / hh); if (p[0] > 1) p[0] -= 1; vCirc(x, X, cy + (p[1] - .5) * 2 * hh * .9, 2.2, null, VC.a); });
    const P1 = 1.6, dP = .5 * (v2 * v2 - v1 * v1) / 10; [[c.w * .18, P1], [c.w * .5, P1 - dP]].forEach(([X, P]) => { const h = clamp(P, .05, 2) * c.h * .2; x.fillStyle = 'rgba(56,189,248,.35)'; x.fillRect(X - 5, cy - half(X) - h, 10, h); x.strokeStyle = VC.t; x.strokeRect(X - 5, cy - half(X) - c.h * .42, 10, c.h * .42); });
    st._r = { v2, dP: .5 * 1000 * (v2 * v2 - v1 * v1) }; },
  read: st => `A₁v₁ = A₂v₂ → v₂ = <b>${fx(st._r.v2)} m/s</b> · P₁ − P₂ = ½ρ(v₂² − v₁²) = <b>${fx(st._r.dP, 0)} Pa</b> (water) — the columns show the pressure drop` };

VZ.terminal = { t: 'Viscosity & terminal velocity', d: 'Stokes drag grows with speed until it balances weight − buoyancy',
  p: [{ id: 'r', l: 'Radius', min: .5, max: 3, v: 1.5, s: .1, u: 'mm' }, { id: 'eta', l: 'Viscosity η', min: .2, max: 2, v: .8, s: .05, u: 'Pa·s' }],
  reset(st) { st.y = 0; st.v = 0; st.hist = []; },
  draw(c, st, dt) { const { r, eta } = st.p; const R = r / 1000, rs = 7800, rl = 1260; const vt = 2 * R * R * (rs - rl) * G0 / (9 * eta); const tau = vt / G0 / (1 - rl / rs);
    st.v = vt * (1 - Math.exp(-st.t / Math.max(tau, .01))); st.y += st.v * dt * 900; const x = c.x, X = c.w * .2; if (st.y > c.h - 30) { st.t = 0; this.reset(st); }
    x.fillStyle = 'rgba(250,204,21,.1)'; x.fillRect(X - 30, 8, 60, c.h - 16); x.save(); vGlow(x, VC.t, 10); vCirc(x, X, 18 + st.y, 4 + r * 2, null, '#cbd5e1'); x.restore();
    const m = vMap(c, 0, 1, 0, 1.2, { pl: c.w * .42, pt: 16, pb: 26 }).axes('t', 'v'); m.plot(t => 1 - Math.exp(-t * 6), VC.a, 2.4, 0, 1); vLine(x, m.X(0), m.Y(1), m.X(1), m.Y(1), VC.b, 1.2, [4, 4]); vText(x, 'v_t', m.X(1) - 14, m.Y(1) - 6, VC.b, 12);
    st._r = { vt }; },
  read: st => `v_t = 2r²(ρ − σ)g / 9η = <b>${fx(st._r.vt * 100)} cm/s</b> (steel ball in glycerine) — doubles r → 4× v_t` };

VZ.capillary = { t: 'Capillary rise', d: 'h = 2T cosθ / (ρ g r) — thinner tube, higher rise', still: true,
  p: [{ id: 'r', l: 'Tube radius', min: .1, max: 1.5, v: .5, s: .05, u: 'mm' }, { id: 'th', l: 'Contact angle θ', min: 0, max: 150, v: 0, s: 5, u: '°' }],
  draw(c, st) { const { r, th } = st.p; const h = 2 * .072 * Math.cos(th * D2R) / (1000 * G0 * r / 1000); const x = c.x, base = c.h * .7; x.fillStyle = 'rgba(56,189,248,.2)'; x.fillRect(16, base, c.w - 32, c.h - base - 8);
    [[r, c.w * .3], [r * 2, c.w * .55], [r * .5, c.w * .78]].forEach(([rr, X], i) => { const hh = 2 * .072 * Math.cos(th * D2R) / (1000 * G0 * rr / 1000); const hp = clamp(hh * 1000 * 2.2, -c.h * .25, base - 20); const w = rr * 14 + 4;
      x.fillStyle = 'rgba(56,189,248,.45)'; x.fillRect(X - w / 2, base - hp, w, c.h - 8 - (base - hp)); x.strokeStyle = VC.t; x.lineWidth = 1.5; x.strokeRect(X - w / 2, 14, w, c.h - 22);
      x.beginPath(); x.strokeStyle = VC.a; x.arc(X, base - hp + (th < 90 ? w / 2 : -w / 2) * Math.abs(Math.cos(th * D2R)) * .9, w / 2, th < 90 ? Math.PI : 0, th < 90 ? 0 : Math.PI); x.stroke();
      vText(x, `r = ${fx(rr)} mm`, X, c.h - 12, VC.m, 10, 'center'); });
    st._r = { h }; },
  read: st => st.p.th > 90 ? `θ > 90° (mercury-like): the liquid is <b>depressed</b> by ${fx(-st._r.h * 1000, 1)} mm` : `Water in glass: h = <b>${fx(st._r.h * 1000, 1)} mm</b> for r = ${st.p.r} mm — h·r is constant (Jurin's law)` };

VZ.radiation = { t: 'Black-body radiation', d: 'Wien: λ_max T = b · Stefan: E ∝ T⁴', still: true,
  p: [{ id: 'T', l: 'Temperature T', min: 2500, max: 8000, v: 5800, s: 50, u: 'K' }],
  draw(c, st) { const T = st.p.T; const B = (l, T) => { const L = l * 1e-9; return 1 / (L ** 5 * (Math.exp(1.4388e-2 / (L * T)) - 1)); }; const Bm = B(2.898e6 / 8000, 8000);
    const m = vMap(c, 100, 2500, 0, 1.08, { pb: 26 }); const x = c.x; for (let l = 380; l <= 750; l += 4) { x.fillStyle = wavelengthRGB(l); x.globalAlpha = .18; x.fillRect(m.X(l), m.Y(1.08), m.sx * 4 + 1, m.Y(0) - m.Y(1.08)); } x.globalAlpha = 1;
    m.axes('λ (nm)', 'E_λ', 500); [3000, 4500, 6000, 7500].forEach(TT => m.plot(l => B(l, TT) / Bm, 'rgba(255,255,255,.1)', 1, 100, 2500));
    const lm = 2.898e6 / T; m.plot(l => B(l, T) / Bm, VC.b, 2.8, 100, 2500); m.pt(lm, B(lm, T) / Bm, VC.r, 5, `λ_max = ${fx(lm, 0)} nm`); st._r = { lm, P: (T / 5800) ** 4 }; },
  read: st => `λ_max = b/T = <b>${fx(st._r.lm, 0)} nm</b> · power ∝ T⁴ = <b>${fx(st._r.P)}×</b> the Sun's (5800 K) · hotter → peak shifts to shorter λ` };

VZ.cooling = { t: 'Heating curve & Newton\'s cooling', d: 'Phase changes hold T constant; cooling is exponential',
  o: [{ id: 'mode', v: 'heat', c: [['heat', 'Heating curve (ice → steam)'], ['cool', 'Newton\'s cooling']] }], p: [{ id: 'k', l: 'Cooling constant k', min: .05, max: 1, v: .3, s: .01, u: '/min' }],
  draw(c, st) { if (st.p.mode === 'heat') { const m = vMap(c, 0, 10, -30, 130).grid(1, 20).axes('Q supplied', 'T (°C)'); const f = q => q < 1 ? -20 + q * 20 : q < 3.7 ? 0 : q < 5.2 ? (q - 3.7) / 1.5 * 100 : q < 9.2 ? 100 : 100 + (q - 9.2) * 30;
      const q = (st.t * 1.2) % 11; m.plot(f, 'rgba(255,255,255,.18)', 2, 0, 10); m.plot(f, VC.o, 3, 0, Math.min(q, 10)); m.pt(Math.min(q, 10), f(Math.min(q, 10)), VC.b, 5);
      [[2.35, 0, 'melting (L_f)'], [7.2, 100, 'boiling (L_v)']].forEach(([a, b, l]) => vText(c.x, l, m.X(a), m.Y(b) - 8, VC.a, 11, 'center')); st._r = 'Flat parts: heat goes into latent heat — no temperature change. L_v (2260 J/g) ≫ L_f (334 J/g) → boiling plateau is longer'; }
    else { const k = st.p.k; const m = vMap(c, 0, 20, 0, 100).grid(2, 20).axes('t (min)', 'T (°C)'); m.plot(t => 25 + 70 * Math.exp(-k * t), VC.a, 2.8, 0, 20); vLine(c.x, m.X(0), m.Y(25), m.X(20), m.Y(25), VC.m, 1, [4, 4]); vText(c.x, 'surroundings T₀', m.X(14), m.Y(25) - 6, VC.m, 11);
      const t = (st.t * 2) % 20; m.pt(t, 25 + 70 * Math.exp(-k * t), VC.b, 5); st._r = `dT/dt = −k(T − T₀) → T = T₀ + (Tᵢ − T₀)e^(−kt) · time to fall halfway to T₀ = ln2/k = <b>${fx(Math.LN2 / k, 1)} min</b>`; } },
  read: st => st._r };

VZ.ktg = { t: 'Gas molecules (kinetic theory)', d: 'Temperature sets the speeds; collisions with the walls make pressure',
  p: [{ id: 'T', l: 'Temperature T', min: 100, max: 1000, v: 300, s: 10, u: 'K' }, { id: 'n', l: 'Molecules', min: 10, max: 120, v: 60, s: 1 }],
  init(st, c) { st.mol = []; st.hits = 0; st.hacc = []; },
  draw(c, st, dt) { const { T, n } = st.p; const x = c.x, bw = c.w * .55, bh = c.h - 20, s = Math.sqrt(T / 300) * 70;
    while (st.mol.length < n) { const a = Math.random() * TAU, sp = s * Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * .7; st.mol.push({ x: 10 + Math.random() * (bw - 20), y: 10 + Math.random() * (bh - 20), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }); }
    st.mol.length = n; if (st.lastT !== T) { const f = Math.sqrt(T / (st.lastT || T)); st.mol.forEach(m => { m.vx *= f; m.vy *= f; }); st.lastT = T; }
    x.strokeStyle = VC.t; x.lineWidth = 2; x.strokeRect(10, 10, bw, bh); let hits = 0;
    st.mol.forEach(m => { m.x += m.vx * dt; m.y += m.vy * dt; if (m.x < 14 || m.x > bw + 6) { m.vx *= -1; hits++; m.x = clamp(m.x, 14, bw + 6); } if (m.y < 14 || m.y > bh + 6) { m.vy *= -1; hits++; m.y = clamp(m.y, 14, bh + 6); } const sp = Math.hypot(m.vx, m.vy); vCirc(x, m.x, m.y, 3, null, sp > s * 1.3 ? VC.r : sp > s * .7 ? VC.b : VC.a); });
    st.hacc.push(hits); if (st.hacc.length > 60) st.hacc.shift();
    const hx = bw + 30, hw = c.w - hx - 10; const bins = new Array(12).fill(0); st.mol.forEach(m => { const b = Math.min(11, Math.floor(Math.hypot(m.vx, m.vy) / (s * 2.6) * 12)); bins[b]++; }); const mx = Math.max(...bins, 1);
    bins.forEach((b, i) => { x.fillStyle = i < 3 ? VC.a : i < 6 ? VC.b : VC.r; x.fillRect(hx + i * hw / 12, c.h - 24 - b / mx * (c.h * .55), hw / 12 - 2, b / mx * (c.h * .55)); }); vText(x, 'speed distribution', hx + hw / 2, c.h - 8, VC.m, 10, 'center');
    st._r = { vrms: Math.sqrt(3 * 8.314 * T / .028), P: st.hacc.reduce((a, b) => a + b, 0) }; },
  read: st => `v_rms = √(3RT/M) = <b>${fx(st._r.vrms, 0)} m/s</b> (N₂) · wall hits ∝ pressure: <b>${st._r.P}</b>/s — PV = NkT, KE per molecule = (3/2)kT` };

VZ.pv = { t: 'P–V processes', d: 'Drag the volume: isothermal, adiabatic, isobaric or isochoric — work is the shaded area',
  o: [{ id: 'pr', v: 'iso', c: [['iso', 'Isothermal'], ['adi', 'Adiabatic'], ['isob', 'Isobaric'], ['isoc', 'Isochoric']] }], p: [{ id: 'V', l: 'Final volume V₂ / V₁', min: .3, max: 3, v: 2, s: .05 }, { id: 'g', l: 'γ', min: 1.1, max: 1.67, v: 1.4, s: .01 }], still: true,
  draw(c, st) { const { pr, V, g } = st.p; const m = vMap(c, 0, 3.4, 0, 3.4).grid(.5, .5).axes('V', 'P'); const P = pr === 'iso' ? v => 1 / v : pr === 'adi' ? v => Math.pow(1 / v, g) : () => 1; const x = c.x;
    m.plot(v => 1 / v, 'rgba(255,255,255,.1)', 1, .3, 3.4); m.plot(v => Math.pow(1 / v, g), 'rgba(255,255,255,.1)', 1, .3, 3.4);
    let W, dU, Q; const n = 1, R = 1, T1 = 1; if (pr === 'isoc') { const P2 = V; vLine(x, m.X(1), m.Y(1), m.X(1), m.Y(P2), VC.a, 3); m.pt(1, 1, VC.d, 5, 'A'); m.pt(1, P2, VC.b, 5, 'B'); W = 0; dU = (P2 - 1) / (g - 1); Q = dU; }
    else { const a = Math.min(1, V), b = Math.max(1, V); x.fillStyle = 'rgba(34,211,238,.18)'; x.beginPath(); x.moveTo(m.X(a), m.Y(0)); for (let v = a; v <= b + 1e-6; v += (b - a) / 60) x.lineTo(m.X(v), m.Y(P(v))); x.lineTo(m.X(b), m.Y(0)); x.fill();
      m.plot(P, VC.a, 3, a, b); m.pt(1, 1, VC.d, 5, 'A'); m.pt(V, P(V), VC.b, 5, 'B'); W = pr === 'iso' ? Math.log(V) : pr === 'adi' ? (1 - Math.pow(V, 1 - g)) / (g - 1) : (V - 1); dU = pr === 'iso' ? 0 : pr === 'adi' ? -W : (V - 1) / (g - 1); Q = W + dU; }
    st._r = { W, dU, Q }; },
  read: st => `W = <b>${fx(st._r.W)}</b> · ΔU = <b>${fx(st._r.dU)}</b> · Q = ΔU + W = <b>${fx(st._r.Q)}</b> (units of P₁V₁) — ${({ iso: 'ΔU = 0, all heat becomes work', adi: 'Q = 0, work comes from internal energy', isob: 'W = PΔV', isoc: 'W = 0, all heat raises U' })[st.p.pr]}` };

VZ.carnot = { t: 'Carnot engine cycle', d: 'Watch the piston go round the cycle; efficiency depends only on the two temperatures',
  p: [{ id: 'Th', l: 'T_hot', min: 400, max: 1200, v: 800, s: 10, u: 'K' }, { id: 'Tc', l: 'T_cold', min: 200, max: 600, v: 300, s: 10, u: 'K' }],
  draw(c, st) { const { Th, Tc } = st.p; const g = 2.2, Tcm = Math.min(Tc, Th - 20); const V1 = 1, V2 = 2.2, V3 = V2 * Math.pow(Th / Tcm, 1 / (g - 1)), V4 = V1 * Math.pow(Th / Tcm, 1 / (g - 1)); const k = Th;
    const Pis = (T, V) => T / V; const vmax = V3 * 1.08; const m = vMap(c, 0, vmax, 0, Pis(Th, V1) * 1.1, { pr: c.w * .38 }); m.axes('V', 'P'); const x = c.x;
    const seg = [[V1, V2, V => Pis(Th, V), VC.r, 'isothermal T_h'], [V2, V3, V => Pis(Th, V2) * Math.pow(V2 / V, g), VC.b, 'adiabatic'], [V3, V4, V => Pis(Tcm, V), VC.a, 'isothermal T_c'], [V4, V1, V => Pis(Tcm, V4) * Math.pow(V4 / V, g), VC.e, 'adiabatic']];
    x.fillStyle = 'rgba(251,191,36,.12)'; x.beginPath(); seg.forEach(([a, b, f]) => { for (let i = 0; i <= 40; i++) { const v = a + (b - a) * i / 40; x.lineTo(m.X(v), m.Y(f(v))); } }); x.fill();
    seg.forEach(([a, b, f, col]) => m.plot(f, col, 2.6, Math.min(a, b), Math.max(a, b)));
    const ph = (st.t * .25) % 4, si = Math.floor(ph), fr = ph - si; const [a, b, f, col, lab] = seg[si]; const v = a + (b - a) * fr; m.pt(v, f(v), '#fff', 6);
    const px = c.w * .72, pw = c.w * .2, cyl = c.h * .78, top = cyl - (v / vmax) * c.h * .62; x.strokeStyle = VC.t; x.lineWidth = 2; x.strokeRect(px, c.h * .1, pw, cyl - c.h * .1);
    x.fillStyle = si === 0 ? 'rgba(248,113,113,.35)' : si === 2 ? 'rgba(34,211,238,.35)' : 'rgba(167,139,250,.25)'; x.fillRect(px + 2, top, pw - 4, cyl - top); vBox(x, px + pw / 2, top - 6, pw - 2, 12, 0, '#64748b'); vLine(x, px + pw / 2, top - 12, px + pw / 2, c.h * .04, VC.m, 3);
    vText(x, lab, px + pw / 2, c.h - 6, col, 11, 'center'); x.fillStyle = si === 0 ? VC.r : si === 2 ? VC.a : 'transparent'; x.fillRect(px, cyl + 2, pw, 6);
    st._r = { eta: 1 - Tcm / Th }; },
  read: st => `η = 1 − T_c/T_h = <b>${fx(st._r.eta * 100, 1)}%</b> · heat in on the red isotherm, rejected on the blue one · shaded area = net work` };

/* ===== Electricity & magnetism ===== */
VZ.efield = { t: 'Electric field lines', d: 'Drag the charges; change their sign and size', h: 300,
  p: [{ id: 'q1', l: 'q₁', min: -3, max: 3, v: 2, s: 1 }, { id: 'q2', l: 'q₂', min: -3, max: 3, v: -2, s: 1 }], still: true,
  init(st, c) { st.Q = [[c.w * .32, c.h / 2], [c.w * .68, c.h / 2]]; }, resize(st, c) { this.init(st, c); },
  drag(st, X, Y, ph) { if (ph === 'down') st.sel = st.Q.findIndex(q => Math.hypot(q[0] - X, q[1] - Y) < 30); if (ph === 'move' && st.sel >= 0) st.Q[st.sel] = [X, Y]; if (ph === 'up') st.sel = -1; },
  draw(c, st) { const x = c.x, qs = [st.p.q1, st.p.q2]; const E = (X, Y) => { let ex = 0, ey = 0; st.Q.forEach(([a, b], i) => { const dx = X - a, dy = Y - b, r2 = dx * dx + dy * dy + 30, r = Math.sqrt(r2); ex += qs[i] * dx / (r2 * r); ey += qs[i] * dy / (r2 * r); }); return [ex, ey]; };
    for (let gx = 12; gx < c.w; gx += 22) for (let gy = 12; gy < c.h; gy += 22) { const [ex, ey] = E(gx, gy); const L = Math.hypot(ex, ey); if (L < 1e-9) continue; const s = 7; x.strokeStyle = `rgba(255,255,255,${clamp(L * 2500, .04, .22)})`; x.lineWidth = 1; x.beginPath(); x.moveTo(gx - ex / L * s, gy - ey / L * s); x.lineTo(gx + ex / L * s, gy + ey / L * s); x.stroke(); }
    st.Q.forEach(([a, b], i) => { if (!qs[i]) return; const nL = Math.abs(qs[i]) * 6; for (let k = 0; k < nL; k++) { let X = a + Math.cos(k / nL * TAU) * 12, Y = b + Math.sin(k / nL * TAU) * 12; const sg = Math.sign(qs[i]); x.strokeStyle = sg > 0 ? 'rgba(248,113,113,.75)' : 'rgba(96,165,250,.75)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(X, Y);
      for (let s = 0; s < 400; s++) { const [ex, ey] = E(X, Y); const L = Math.hypot(ex, ey); if (L < 1e-12) break; X += sg * ex / L * 3; Y += sg * ey / L * 3; x.lineTo(X, Y); if (X < 0 || Y < 0 || X > c.w || Y > c.h || st.Q.some(([p, q], j) => j !== i && Math.hypot(X - p, Y - q) < 10)) break; } x.stroke(); } });
    st.Q.forEach(([a, b], i) => { x.save(); vGlow(x, qs[i] > 0 ? VC.r : qs[i] < 0 ? VC.f : VC.m, 18); vCirc(x, a, b, 13, '#fff', qs[i] > 0 ? '#dc2626' : qs[i] < 0 ? '#2563eb' : '#475569', 1.5); x.restore(); vText(x, qs[i] > 0 ? '+' + qs[i] : '' + qs[i], a, b + 5, '#fff', 13, 'center', '700'); }); },
  read: st => `Lines leave + and end on − · never cross · density ∝ |E| · ${st.p.q1 * st.p.q2 < 0 ? 'unlike charges: lines join (dipole-like)' : st.p.q1 * st.p.q2 > 0 ? 'like charges: a neutral point appears between them' : 'single charge: radial field'}`, hint: 'Drag either charge around the canvas.' };

VZ.rc = { t: 'Capacitor charging (RC circuit)', d: 'q = Q(1 − e^(−t/RC)) — flip the switch to discharge',
  o: [{ id: 'sw', v: 'ch', c: [['ch', 'Charging'], ['dis', 'Discharging']] }], p: [{ id: 'R', l: 'R', min: 1, max: 10, v: 4, s: .5, u: 'kΩ' }, { id: 'C', l: 'C', min: 50, max: 500, v: 250, s: 10, u: 'μF' }],
  draw(c, st) { const { R, C, sw } = st.p; const tau = R * C / 1000; const t = st.t % (tau * 6); const q = sw === 'ch' ? 1 - Math.exp(-t / tau) : Math.exp(-t / tau); const I = Math.exp(-t / tau);
    const x = c.x, L = 18, T = 24, Rr = c.w * .42, B = c.h - 24; x.strokeStyle = VC.t; x.lineWidth = 2; x.strokeRect(L, T, Rr - L, B - T);
    x.fillStyle = '#07080b'; x.fillRect(L - 4, (T + B) / 2 - 14, 8, 28); vLine(x, L - 10, (T + B) / 2 - 8, L + 10, (T + B) / 2 - 8, VC.t, 3); vLine(x, L - 6, (T + B) / 2 + 6, L + 6, (T + B) / 2 + 6, VC.t, 2); if (sw === 'dis') { x.fillStyle = '#07080b'; x.fillRect(L - 12, (T + B) / 2 - 16, 24, 32); vLine(x, L, (T + B) / 2 - 16, L, (T + B) / 2 + 16, VC.t, 2); }
    const mx = (L + Rr) / 2; x.fillStyle = '#07080b'; x.fillRect(mx - 24, T - 6, 48, 12); vSpring(x, mx - 24, T, mx + 24, T, 5, 5, VC.b); vText(x, 'R', mx, T - 10, VC.b, 12, 'center');
    x.fillRect(Rr - 6, (T + B) / 2 - 8, 12, 16); vLine(x, Rr - 12, (T + B) / 2 - 5, Rr + 12, (T + B) / 2 - 5, VC.a, 3); vLine(x, Rr - 12, (T + B) / 2 + 5, Rr + 12, (T + B) / 2 + 5, VC.a, 3);
    const n = 16; for (let i = 0; i < n; i++) { const p = ((i / n + st.t * .25 * I) % 1); const per = 2 * (Rr - L + B - T); let d = p * per, X, Y; if (d < Rr - L) { X = L + d; Y = T; } else if ((d -= Rr - L) < B - T) { X = Rr; Y = T + d; } else if ((d -= B - T) < Rr - L) { X = Rr - d; Y = B; } else { d -= Rr - L; X = L; Y = B - d; } vCirc(x, X, Y, 2.5, null, `rgba(251,191,36,${.2 + .8 * I})`); }
    x.fillStyle = `rgba(34,211,238,${.15 + .6 * q})`; x.fillRect(Rr + 16, (T + B) / 2 - 24, 8, 48 * q);
    const m = vMap(c, 0, 6, 0, 1.1, { pl: c.w * .5 + 20, pt: 14, pb: 24 }).axes('t/RC', ''); m.plot(u => sw === 'ch' ? 1 - Math.exp(-u) : Math.exp(-u), VC.a, 2.4, 0, 6); m.plot(u => Math.exp(-u), 'rgba(251,191,36,.6)', 1.6, 0, 6); m.pt(t / tau, q, VC.a, 5); vText(x, 'q', m.X(6) - 4, m.Y(sw === 'ch' ? 1 : .03) - 6, VC.a, 12); vText(x, 'I', m.X(.4), m.Y(.9), VC.b, 12);
    st._r = { tau, q }; },
  read: st => `τ = RC = <b>${fx(st._r.tau)} s</b> · q/Q = <b>${fx(st._r.q * 100, 0)}%</b> · after 1τ: 63% charged (37% left when discharging) · energy stored = ½CV²` };

VZ.wheatstone = { t: 'Wheatstone bridge', d: 'Balance the bridge: P/Q = R/S → no current through G',
  p: [{ id: 'P', l: 'P', min: 1, max: 20, v: 10, s: 1, u: 'Ω' }, { id: 'Q', l: 'Q', min: 1, max: 20, v: 5, s: 1, u: 'Ω' }, { id: 'R', l: 'R', min: 1, max: 20, v: 8, s: 1, u: 'Ω' }, { id: 'S', l: 'S', min: 1, max: 20, v: 4, s: 1, u: 'Ω' }], still: true,
  draw(c, st) { const { P, Q, R, S } = st.p; const E = 10, Rg = 5; const x = c.x, cx = c.w * .4, cy = c.h / 2, a = Math.min(c.w * .28, c.h * .4); const A = [cx - a, cy], B = [cx, cy - a * .75], C = [cx + a, cy], D = [cx, cy + a * .75];
    // node voltages via Kirchhoff (B and D unknown, A = E, C = 0)
    const g = [1 / P, 1 / Q, 1 / R, 1 / S, 1 / Rg]; const M = [[g[0] + g[1] + g[4], -g[4]], [-g[4], g[2] + g[3] + g[4]]], rhs = [E * g[0], E * g[2]]; const det = M[0][0] * M[1][1] - M[0][1] * M[1][0]; const VB = (rhs[0] * M[1][1] - M[0][1] * rhs[1]) / det, VD = (M[0][0] * rhs[1] - rhs[0] * M[1][0]) / det; const Ig = (VB - VD) / Rg;
    [[A, B, 'P', P], [B, C, 'Q', Q], [A, D, 'R', R], [D, C, 'S', S]].forEach(([p, q, l, v]) => { vLine(x, ...p, ...q, VC.t, 2); const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; x.save(); x.translate(mx, my); x.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); x.fillStyle = '#07080b'; x.fillRect(-18, -6, 36, 12); vSpring(x, -18, 0, 18, 0, 5, 5, VC.b); x.restore(); vText(x, `${l} = ${v}Ω`, mx + (my < cy ? -10 : -10), my + (my < cy ? -12 : 20), VC.b, 12, 'center'); });
    vLine(x, ...B, ...D, VC.t, 1.5); vCirc(x, cx, cy, 18, VC.t, '#0b1220', 2); const ang = clamp(Ig * 60, -1.2, 1.2); vLine(x, cx, cy + 8, cx + Math.sin(ang) * 14, cy + 8 - Math.cos(ang) * 14, Math.abs(Ig) < 1e-3 ? VC.d : VC.r, 2.2); vText(x, 'G', cx, cy + 15, VC.m, 9, 'center');
    vLine(x, A[0], A[1], A[0], c.h - 10, VC.t, 2); vLine(x, C[0], C[1], C[0], c.h - 10, VC.t, 2); vLine(x, A[0], c.h - 10, cx - 8, c.h - 10, VC.t, 2); vLine(x, cx + 8, c.h - 10, C[0], c.h - 10, VC.t, 2); vLine(x, cx - 8, c.h - 20, cx - 8, c.h, VC.t, 3); vLine(x, cx + 4, c.h - 16, cx + 4, c.h - 4, VC.t, 2);
    st._r = { Ig, bal: Math.abs(P / Q - R / S) < 1e-9, need: P * S / R }; },
  read: st => st._r.bal ? '<b>Balanced</b> — P/Q = R/S, galvanometer reads zero (independent of E and G)' : `I_G = <b>${fx(st._r.Ig * 1000, 1)} mA</b> · balance needs Q = PS/R = <b>${fx(st._r.need, 2)} Ω</b>` };

VZ.lorentz = { t: 'Charged particle in a magnetic field', d: 'Force ⟂ velocity → circle of radius mv/qB; the period does not depend on speed',
  o: [{ id: 'q', v: 1, c: [[1, 'Positive charge'], [-1, 'Negative charge']] }], p: [{ id: 'v', l: 'Speed v', min: .5, max: 3, v: 1.5, s: .1 }, { id: 'B', l: 'Field B (into page)', min: .3, max: 3, v: 1, s: .1 }],
  reset(st) { st.tr = []; },
  draw(c, st) { const { v, B, q } = st.p; const x = c.x; for (let gx = 16; gx < c.w; gx += 28) for (let gy = 16; gy < c.h; gy += 28) vText(x, '×', gx, gy + 4, 'rgba(255,255,255,.18)', 12, 'center');
    const r = Math.min(v / B * 40, c.h * .44), w = B * 1.3 * q; const cx = c.w / 2, cy = c.h / 2; const ang = st.t * w; const px = cx + r * Math.cos(ang), py = cy - r * Math.sin(ang);
    st.tr = st.tr || []; st.tr.push([px, py]); if (st.tr.length > 260) st.tr.shift(); x.strokeStyle = q > 0 ? 'rgba(248,113,113,.55)' : 'rgba(96,165,250,.55)'; x.lineWidth = 2; x.beginPath(); st.tr.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
    const tx = -Math.sin(ang) * Math.sign(w), ty = -Math.cos(ang) * Math.sign(w); vArrow(x, px, py, px + tx * 38, py + ty * 38, VC.d, 2.4, 'v'); vArrow(x, px, py, px + (cx - px) / r * 30, py + (cy - py) / r * 30, VC.b, 2.4, 'F');
    x.save(); vGlow(x, q > 0 ? VC.r : VC.f, 14); vCirc(x, px, py, 7, null, q > 0 ? '#ef4444' : '#3b82f6'); x.restore(); vText(x, q > 0 ? '+' : '−', px, py + 4, '#fff', 11, 'center', '700');
    st._r = { r: v / B, T: TAU / B }; },
  read: st => `r = mv/(qB) ∝ <b>${fx(st._r.r)}</b> · T = 2πm/(qB) ∝ <b>${fx(st._r.T)}</b> (independent of v — cyclotron principle) · ${st.p.q > 0 ? 'positive: anticlockwise' : 'negative: clockwise'} with B into the page · F = qv × B does no work` };

VZ.emirod = { t: 'Motional EMF — rod on rails', d: 'ε = BLv drives a current; the magnetic force opposes the motion (Lenz)',
  p: [{ id: 'v', l: 'Speed v', min: 0, max: 5, v: 2, s: .1, u: 'm/s' }, { id: 'B', l: 'B', min: .1, max: 2, v: 1, s: .1, u: 'T' }, { id: 'R', l: 'R', min: .5, max: 10, v: 2, s: .5, u: 'Ω' }],
  draw(c, st) { const { v, B, R } = st.p; const L = .5, e = B * L * v, I = e / R, F = B * I * L; const x = c.x, top = c.h * .22, bot = c.h * .78, x0 = 40;
    for (let gx = 20; gx < c.w; gx += 26) for (let gy = 14; gy < c.h; gy += 26) vText(x, '·', gx, gy + 4, 'rgba(255,255,255,.25)', 16, 'center');
    vLine(x, x0, top, c.w - 10, top, VC.t, 2.5); vLine(x, x0, bot, c.w - 10, bot, VC.t, 2.5); x.fillStyle = '#07080b'; x.fillRect(x0 - 6, (top + bot) / 2 - 20, 12, 40); vLine(x, x0, top, x0, (top + bot) / 2 - 20, VC.t, 2.5); vLine(x, x0, bot, x0, (top + bot) / 2 + 20, VC.t, 2.5); vSpring(x, x0, (top + bot) / 2 - 20, x0, (top + bot) / 2 + 20, 4, 6, VC.b);
    const span = c.w - 140; const rx = x0 + 60 + ((st.t * v * 30) % span); x.fillStyle = 'rgba(34,211,238,.12)'; x.fillRect(x0, top, rx - x0, bot - top); vLine(x, rx, top - 8, rx, bot + 8, VC.o, 6);
    vArrow(x, rx, (top + bot) / 2, rx + 20 + v * 10, (top + bot) / 2, VC.d, 2.4, 'v'); if (F > 0) vArrow(x, rx, (top + bot) / 2 + 26, rx - 16 - F * 20, (top + bot) / 2 + 26, VC.r, 2.4, 'F');
    const n = 10; for (let i = 0; i < n; i++) { const p = ((i / n + st.t * .3 * I) % 1); const per = 2 * (rx - x0 + bot - top); let d = p * per, X, Y; if (d < bot - top) { X = rx; Y = bot - d; } else if ((d -= bot - top) < rx - x0) { X = rx - d; Y = top; } else if ((d -= rx - x0) < bot - top) { X = x0; Y = top + d; } else { d -= bot - top; X = x0 + d; Y = bot; } if (I > 0) vCirc(x, X, Y, 2.5, null, VC.b); }
    vText(x, 'B out of page (·)', c.w - 120, c.h - 8, VC.m, 11); st._r = { e, I, F, P: F * v }; },
  read: st => `ε = BLv = <b>${fx(st._r.e)} V</b> · I = <b>${fx(st._r.I)} A</b> · opposing force F = B²L²v/R = <b>${fx(st._r.F)} N</b> · power you supply = Fv = ${fx(st._r.P)} W = I²R` };

VZ.lcr = { t: 'Series LCR — phasors & resonance', d: 'V_L leads I, V_C lags I; at f₀ they cancel and current peaks',
  p: [{ id: 'f', l: 'Frequency f', min: 10, max: 300, v: 80, s: 1, u: 'Hz' }, { id: 'R', l: 'R', min: 5, max: 100, v: 30, s: 1, u: 'Ω' }, { id: 'L', l: 'L', min: 50, max: 500, v: 200, s: 10, u: 'mH' }, { id: 'C', l: 'C', min: 5, max: 100, v: 20, s: 1, u: 'μF' }],
  draw(c, st) { const { f, R } = st.p, L = st.p.L / 1000, C = st.p.C * 1e-6; const w = TAU * f, XL = w * L, XC = 1 / (w * C), Z = Math.hypot(R, XL - XC), V0 = 100, I0 = V0 / Z, ph = Math.atan2(XL - XC, R), f0 = 1 / (TAU * Math.sqrt(L * C));
    const x = c.x, cx = c.w * .2, cy = c.h * .5, S = Math.min(c.w * .16, c.h * .38) / 100; const a = st.t * 1.5; const rot = (len, an, col, lab) => vArrow(x, cx, cy, cx + Math.cos(an) * len, cy - Math.sin(an) * len, col, 2.4, lab);
    vCirc(x, cx, cy, 100 * S, 'rgba(255,255,255,.08)', null, 1); rot(I0 * R * S, a, VC.d, 'V_R'); rot(clamp(I0 * XL * S, 0, 150), a + Math.PI / 2, VC.r, 'V_L'); rot(clamp(I0 * XC * S, 0, 150), a - Math.PI / 2, VC.f, 'V_C'); rot(V0 * S, a + ph, VC.b, 'V');
    const m = vMap(c, 10, 300, 0, 1.1, { pl: c.w * .45, pt: 14, pb: 26 }).axes('f', 'I'); const Iof = ff => { const ww = TAU * ff; return (V0 / Math.hypot(R, ww * L - 1 / (ww * C))) / (V0 / R); };
    m.plot(Iof, VC.a, 2.4, 10, 300); vLine(x, m.X(f0), m.Y(0), m.X(f0), m.Y(1), VC.m, 1, [4, 4]); vText(x, 'f₀', m.X(f0), m.Y(1.04), VC.m, 11, 'center'); m.pt(f, Iof(f), VC.b, 5);
    st._r = { XL, XC, Z, I0, ph: ph / D2R, f0, pf: Math.cos(ph) }; },
  read: st => `X_L = ${fx(st._r.XL, 1)} Ω · X_C = ${fx(st._r.XC, 1)} Ω · Z = <b>${fx(st._r.Z, 1)} Ω</b> · φ = <b>${fx(st._r.ph, 1)}°</b> · power factor = ${fx(st._r.pf)} · f₀ = 1/2π√(LC) = <b>${fx(st._r.f0, 1)} Hz</b>` };

VZ.transformer = { t: 'Transformer', d: 'Vs/Vp = Ns/Np — ideal: power in = power out',
  p: [{ id: 'Np', l: 'Primary turns Np', min: 10, max: 200, v: 100, s: 5 }, { id: 'Ns', l: 'Secondary turns Ns', min: 10, max: 400, v: 50, s: 5 }, { id: 'Vp', l: 'Vp', min: 10, max: 240, v: 220, s: 5, u: 'V' }],
  draw(c, st) { const { Np, Ns, Vp } = st.p; const Vs = Vp * Ns / Np; const x = c.x, cx = c.w / 2, cy = c.h * .5, W = c.w * .4, H = c.h * .62; x.strokeStyle = '#64748b'; x.lineWidth = 16; x.strokeRect(cx - W / 2, cy - H / 2, W, H);
    const ph = Math.sin(st.t * 4); x.strokeStyle = `rgba(167,139,250,${.25 + .35 * Math.abs(ph)})`; x.lineWidth = 3; x.setLineDash([8, 8]); x.lineDashOffset = -st.t * 40 * Math.sign(ph); x.strokeRect(cx - W / 2, cy - H / 2, W, H); x.setLineDash([]);
    const coil = (X, n, col) => { const k = Math.round(clamp(n / 12, 3, 22)); for (let i = 0; i < k; i++) { const Y = cy - H / 2 + 12 + (H - 24) * i / (k - 1 || 1); x.strokeStyle = col; x.lineWidth = 2.2; x.beginPath(); x.ellipse(X, Y, 14, 4, 0, 0, TAU); x.stroke(); } };
    coil(cx - W / 2, Np, VC.o); coil(cx + W / 2, Ns, VC.a); vText(x, `Np = ${Np}`, cx - W / 2, cy + H / 2 + 22, VC.o, 12, 'center'); vText(x, `Ns = ${Ns}`, cx + W / 2, cy + H / 2 + 22, VC.a, 12, 'center');
    const wave = (X0, A, col) => { x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= 40; i++) { const X = X0 + i * 1.6, Y = cy - A * Math.sin(i / 6 - st.t * 4); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); };
    wave(cx - W / 2 - 90, clamp(Vp / 240 * 30, 3, 34), VC.o); wave(cx + W / 2 + 26, clamp(Vs / 240 * 30, 3, 40), VC.a); st._r = { Vs, k: Ns / Np }; },
  read: st => `Vs = Vp·Ns/Np = <b>${fx(st._r.Vs, 1)} V</b> — ${st._r.k > 1 ? 'step-up' : st._r.k < 1 ? 'step-down' : 'isolation'} · Is/Ip = Np/Ns = ${fx(1 / st._r.k)} · works only with AC (changing flux)` };


/* ===== Optics ===== */
const opticsDraw = (c, st, kind) => {
  const x = c.x, cy = c.h / 2, ox = c.w * .58; const f = (kind === 'lens' ? (st.p.typ === 'conv' ? 1 : -1) : (st.p.typ === 'conv' ? -1 : 1)) * st.p.f; const S = c.w / 260; const u = -st.p.u; const h = 28;
  vLine(x, 6, cy, c.w - 6, cy, VC.g2, 1);
  if (kind === 'lens') { x.strokeStyle = VC.a; x.lineWidth = 3; x.beginPath(); x.moveTo(ox, cy - c.h * .42); x.lineTo(ox, cy + c.h * .42); x.stroke(); const s = st.p.typ === 'conv' ? 1 : -1; vArrow(x, ox, cy - c.h * .3, ox, cy - c.h * .43, VC.a, 2); vArrow(x, ox, cy + c.h * .3, ox, cy + c.h * .43, VC.a, 2); if (s < 0) { vLine(x, ox - 8, cy - c.h * .43, ox, cy - c.h * .38, VC.a, 2); vLine(x, ox + 8, cy - c.h * .43, ox, cy - c.h * .38, VC.a, 2); } }
  else { x.strokeStyle = VC.a; x.lineWidth = 3; x.beginPath(); const R = Math.abs(2 * st.p.f) * S, cv = st.p.typ === 'conv' ? 1 : -1; const span = Math.min(c.h * .42, R * .9); for (let y = -span; y <= span; y += 2) { const dx = cv * (R - Math.sqrt(R * R - y * y)); x.lineTo(ox + dx, cy + y); } x.stroke(); }
  // focal points
  [1, -1].forEach(sg => { if (kind === 'mirror' && sg < 0) return; const F = kind === 'lens' ? sg * Math.abs(st.p.f) : f; vCirc(x, ox + F * S, cy, 3, null, VC.b); vText(x, 'F', ox + F * S, cy + 16, VC.b, 11, 'center'); vCirc(x, ox + 2 * F * S, cy, 2.5, null, VC.m); vText(x, kind === 'mirror' ? 'C' : '2F', ox + 2 * F * S, cy + 16, VC.m, 10, 'center'); });
  let v, m; if (kind === 'lens') { v = 1 / (1 / f + 1 / u); m = v / u; } else { v = 1 / (1 / f - 1 / u); m = -v / u; }
  const X0 = ox + u * S, Xi = ox + v * S, hi = m * h; vArrow(x, X0, cy, X0, cy - h, VC.d, 3, 'O');
  const ray = (pts, col, virt) => { x.strokeStyle = col; x.lineWidth = 1.6; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); if (virt) { x.save(); x.setLineDash([4, 4]); x.strokeStyle = col.replace(/[\d.]+\)$/, '.45)'); x.beginPath(); x.moveTo(virt[0][0], virt[0][1]); x.lineTo(virt[1][0], virt[1][1]); x.stroke(); x.restore(); } };
  const ext = (a, b, X) => [X, a[1] + (b[1] - a[1]) * (X - a[0]) / (b[0] - a[0])];
  const real = kind === 'lens' ? v > 0 : v < 0; const imgPt = [Xi, cy - hi];
  const cols = ['rgba(251,191,36,1)', 'rgba(244,114,182,1)', 'rgba(167,139,250,1)'];
  if (kind === 'lens') { const P1 = [ox, cy - h]; const out1 = ext(P1, imgPt, c.w); ray([[X0, cy - h], P1, real ? out1 : ext(P1, [ox + f * S, cy], c.w)], cols[0], real ? null : [P1, imgPt]);
    const P2 = [ox, cy]; ray([[X0, cy - h], ...(real ? [ext([X0, cy - h], P2, c.w)] : [ext([X0, cy - h], P2, c.w)])], cols[1], real ? null : [P2, imgPt]); }
  else { const P1 = [ox, cy - h]; const dirX = 6; const out1 = ext(P1, real ? imgPt : [ox + f * S, cy], 6); ray([[X0, cy - h], P1, real ? ext(P1, imgPt, 6) : ext(P1, [ox + 2 * P1[0] - (ox + f * S) - ox, 2 * cy - cy], 6)], cols[0], real ? null : [P1, imgPt]);
    const P2 = [ox, cy]; ray([[X0, cy - h], P2, [6, cy + (cy - h - cy) * -1 * (6 - ox) / (X0 - ox) * -1]], cols[1], real ? null : [P2, imgPt]); }
  if (isFinite(v) && Math.abs(Xi) < c.w * 3) vArrow(x, Xi, cy, Xi, cy - hi, real ? VC.r : 'rgba(248,113,113,.55)', 3, real ? 'I (real)' : 'I (virtual)');
  return { v, m, real };
};
VZ.lens = { t: 'Thin lens ray diagram', d: 'Drag the object distance: real/virtual, magnified/diminished', still: true,
  o: [{ id: 'typ', v: 'conv', c: [['conv', 'Convex'], ['div', 'Concave']] }], p: [{ id: 'u', l: 'Object distance |u|', min: 10, max: 140, v: 60, s: 1, u: 'cm' }, { id: 'f', l: 'Focal length |f|', min: 10, max: 50, v: 25, s: 1, u: 'cm' }],
  draw(c, st) { st._r = opticsDraw(c, st, 'lens'); },
  read: st => `1/v − 1/u = 1/f → v = <b>${fx(st._r.v, 1)} cm</b> · m = v/u = <b>${fx(st._r.m)}</b> · ${st._r.real ? 'real, inverted' : 'virtual, erect'}${Math.abs(st._r.m) > 1 ? ', magnified' : ', diminished'}` };
VZ.mirror = { t: 'Spherical mirror ray diagram', d: 'Concave or convex: move the object and watch the image', still: true,
  o: [{ id: 'typ', v: 'conv', c: [['conv', 'Concave'], ['div', 'Convex']] }], p: [{ id: 'u', l: 'Object distance |u|', min: 10, max: 140, v: 60, s: 1, u: 'cm' }, { id: 'f', l: 'Focal length |f|', min: 10, max: 50, v: 20, s: 1, u: 'cm' }],
  draw(c, st) { st._r = opticsDraw(c, st, 'mirror'); },
  read: st => `1/v + 1/u = 1/f → v = <b>${fx(st._r.v, 1)} cm</b> · m = −v/u = <b>${fx(st._r.m)}</b> · ${st._r.real ? 'real, inverted' : 'virtual, erect'}${Math.abs(st._r.m) > 1 ? ', magnified' : ', diminished'}` };

VZ.snell = { t: 'Refraction & total internal reflection', d: 'Snell\'s law n₁ sin i = n₂ sin r — beyond the critical angle, all light reflects', still: true,
  p: [{ id: 'i', l: 'Angle of incidence i', min: 0, max: 89, v: 35, s: 1, u: '°' }, { id: 'n1', l: 'n₁ (upper)', min: 1, max: 2.5, v: 1.5, s: .01 }, { id: 'n2', l: 'n₂ (lower)', min: 1, max: 2.5, v: 1, s: .01 }],
  draw(c, st) { const { i, n1, n2 } = st.p; const x = c.x, cx = c.w / 2, cy = c.h / 2, R = Math.min(c.w, c.h) * .45; x.fillStyle = `rgba(56,189,248,${.06 + (n1 - 1) * .12})`; x.fillRect(0, 0, c.w, cy); x.fillStyle = `rgba(56,189,248,${.06 + (n2 - 1) * .12})`; x.fillRect(0, cy, c.w, cy);
    vLine(x, 0, cy, c.w, cy, VC.t, 1.5); vLine(x, cx, cy - R, cx, cy + R, VC.m, 1, [4, 4]); const ti = i * D2R; const s = n1 * Math.sin(ti) / n2; const tir = s > 1;
    x.save(); vGlow(x, VC.b, 10); vLine(x, cx - Math.sin(ti) * R, cy - Math.cos(ti) * R, cx, cy, VC.b, 3); x.restore();
    const refl = tir ? 1 : ((n1 * Math.cos(ti) - n2 * Math.sqrt(1 - s * s)) / (n1 * Math.cos(ti) + n2 * Math.sqrt(1 - s * s))) ** 2; vLine(x, cx, cy, cx + Math.sin(ti) * R, cy - Math.cos(ti) * R, `rgba(251,191,36,${.15 + .85 * refl})`, 2.5);
    if (!tir) { const tr = Math.asin(s); vLine(x, cx, cy, cx + Math.sin(tr) * R, cy + Math.cos(tr) * R, `rgba(34,211,238,${.3 + .7 * (1 - refl)})`, 3); vText(x, `r = ${fx(tr / D2R, 1)}°`, cx + 12, cy + 40, VC.a, 12); }
    vText(x, `i = ${i}°`, cx - 54, cy - 30, VC.b, 12); vText(x, `n₁ = ${n1}`, 10, 18, VC.t, 12); vText(x, `n₂ = ${n2}`, 10, c.h - 10, VC.t, 12); if (tir) vText(x, 'TOTAL INTERNAL REFLECTION', cx, cy + 50, VC.r, 13, 'center', '700');
    st._r = { tir, ic: n1 > n2 ? Math.asin(n2 / n1) / D2R : null }; },
  read: st => `${st._r.ic ? `Critical angle = sin⁻¹(n₂/n₁) = <b>${fx(st._r.ic, 1)}°</b> · ` : 'Rarer → denser: bends towards the normal, no TIR possible · '}${st._r.tir ? 'i > C → TIR (used in optical fibres, diamonds, prisms)' : 'part reflected (yellow), part refracted (cyan)'}` };

VZ.prism = { t: 'Prism: deviation vs incidence', d: 'Minimum deviation when the ray passes symmetrically', still: true,
  p: [{ id: 'i', l: 'Incidence i', min: 20, max: 85, v: 48, s: 1, u: '°' }, { id: 'A', l: 'Prism angle A', min: 30, max: 75, v: 60, s: 1, u: '°' }, { id: 'n', l: 'n', min: 1.3, max: 1.9, v: 1.5, s: .01 }],
  draw(c, st) { const { i, A, n } = st.p; const dev = ii => { const r1 = Math.asin(Math.sin(ii * D2R) / n), r2 = A * D2R - r1; const s = n * Math.sin(r2); return s > 1 || r2 < 0 ? NaN : ii + Math.asin(s) / D2R - A; };
    const m = vMap(c, 20, 90, 20, 80, { pl: c.w * .5 + 10, pt: 14, pb: 26 }).axes('i', 'δ', 20); m.plot(dev, VC.a, 2.4, 20, 90); const d = dev(i); if (isFinite(d)) m.pt(i, d, VC.b, 5);
    const dm = 2 * Math.asin(n * Math.sin(A * D2R / 2)) / D2R - A; vLine(c.x, m.X(20), m.Y(dm), m.X(90), m.Y(dm), VC.m, 1, [4, 4]);
    const x = c.x, cx = c.w * .24, cy = c.h * .62, s = c.w * .2; const ha = A * D2R / 2; const T = [cx, cy - s * Math.cos(ha)], L = [cx - s * Math.sin(ha) * 1.0, cy + s * .2], Rr = [cx + s * Math.sin(ha), cy + s * .2];
    x.fillStyle = 'rgba(167,139,250,.18)'; x.strokeStyle = VC.e; x.lineWidth = 1.5; x.beginPath(); x.moveTo(...T); x.lineTo(...L); x.lineTo(...Rr); x.closePath(); x.fill(); x.stroke();
    if (isFinite(d)) { const P = [(T[0] + L[0]) / 2, (T[1] + L[1]) / 2], Q = [(T[0] + Rr[0]) / 2, (T[1] + Rr[1]) / 2]; const nIn = -(Math.PI / 2 - ha); const inA = nIn + Math.PI + i * D2R; vLine(x, P[0] + Math.cos(inA) * 60, P[1] - Math.sin(inA) * 60, ...P, VC.b, 2.4); vLine(x, ...P, ...Q, VC.b, 2); const outA = (Math.PI / 2 - ha) - (d + A - i) * D2R; vLine(x, ...Q, Q[0] + Math.cos(-outA) * 60, Q[1] + Math.sin(-outA) * -60 * -1, VC.b, 2.4); }
    st._r = { d, dm }; },
  read: st => `δ = i + e − A = <b>${isFinite(st._r.d) ? fx(st._r.d, 1) + '°' : 'TIR at second face'}</b> · δ_min = <b>${fx(st._r.dm, 1)}°</b> where n = sin((A+δm)/2)/sin(A/2)` };

VZ.ydse = { t: 'Young\'s double slit', d: 'Fringe width β = λD/d — slide λ, d and D', still: true,
  p: [{ id: 'l', l: 'Wavelength λ', min: 400, max: 700, v: 550, s: 5, u: 'nm' }, { id: 'd', l: 'Slit separation d', min: .1, max: 1, v: .3, s: .01, u: 'mm' }, { id: 'D', l: 'Screen distance D', min: .5, max: 2, v: 1, s: .05, u: 'm' }],
  draw(c, st) { const { l, d, D } = st.p; const beta = l * 1e-9 * D / (d * 1e-3) * 1000; const x = c.x, col = wavelengthRGB(l), sx = c.w * .62, sw = 26; const rng = 12;
    for (let Y = 0; Y < c.h; Y++) { const y = (Y - c.h / 2) / (c.h / 2) * rng; const I = Math.cos(Math.PI * y / beta) ** 2; x.globalAlpha = I; x.fillStyle = col; x.fillRect(sx, Y, sw, 1); } x.globalAlpha = 1;
    x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(c.w * .2, 0, 3, c.h); const g = clamp(d * 40, 6, 40); x.fillStyle = '#07080b'; x.fillRect(c.w * .2, c.h / 2 - g - 3, 3, 6); x.fillRect(c.w * .2, c.h / 2 + g - 3, 3, 6);
    for (let k = 0; k < 6; k++) { const r = ((st.t * 30 + k * 30) % 180) + 4; [-g, g].forEach(o => { x.strokeStyle = col; x.globalAlpha = .35 * (1 - r / 180); x.beginPath(); x.arc(c.w * .2, c.h / 2 + o, r, -1.2, 1.2); x.stroke(); }); } x.globalAlpha = 1;
    const m = vMap(c, 0, 1, -rng, rng, { pl: sx + sw + 8, pr: 6, pt: 0, pb: 0 }); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); for (let Y = 0; Y < c.h; Y++) { const y = (Y - c.h / 2) / (c.h / 2) * rng; const I = Math.cos(Math.PI * y / beta) ** 2; const X = sx + sw + 8 + I * (c.w - sx - sw - 16); Y ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
    vText(x, 'S₁', c.w * .2 - 18, c.h / 2 - g + 4, VC.m, 11); vText(x, 'S₂', c.w * .2 - 18, c.h / 2 + g + 4, VC.m, 11); st._r = { beta }; if (st.run) st.dirty = 1; },
  read: st => `β = λD/d = <b>${fx(st._r.beta, 2)} mm</b> · bright at y = nβ, dark at (n+½)β · in water β shrinks by μ · white light → central white fringe` };

VZ.malus = { t: 'Polarisation — Malus\'s law', d: 'Rotate the analyser: I = I₀ cos²θ', still: true,
  p: [{ id: 'th', l: 'Analyser angle θ', min: 0, max: 180, v: 30, s: 1, u: '°' }],
  draw(c, st) { const th = st.p.th; const x = c.x, cy = c.h * .42; const I = Math.cos(th * D2R) ** 2;
    const disk = (X, a, lab) => { vCirc(x, X, cy, 34, VC.t, 'rgba(255,255,255,.04)', 1.5); for (let k = -3; k <= 3; k++) { const o = k * 8; x.strokeStyle = 'rgba(255,255,255,.3)'; x.beginPath(); x.moveTo(X + Math.cos(a + Math.PI / 2) * o - Math.cos(a) * Math.sqrt(1100 - o * o), cy - Math.sin(a + Math.PI / 2) * o + Math.sin(a) * Math.sqrt(1100 - o * o)); x.lineTo(X + Math.cos(a + Math.PI / 2) * o + Math.cos(a) * Math.sqrt(1100 - o * o), cy - Math.sin(a + Math.PI / 2) * o - Math.sin(a) * Math.sqrt(1100 - o * o)); x.stroke(); } vText(x, lab, X, cy + 52, VC.m, 11, 'center'); };
    const x1 = c.w * .3, x2 = c.w * .58; x.fillStyle = 'rgba(251,191,36,.18)'; x.fillRect(10, cy - 18, x1 - 10, 36); x.fillStyle = 'rgba(251,191,36,.3)'; x.fillRect(x1, cy - 10, x2 - x1, 20); x.fillStyle = `rgba(251,191,36,${.3 * I})`; x.fillRect(x2, cy - 10, c.w - x2 - 10, 20);
    disk(x1, Math.PI / 2, 'polariser'); disk(x2, Math.PI / 2 - th * D2R, 'analyser'); vBars(x, [{ l: 'I/I₀', v: I, c: VC.b }], c.w * .76, c.h - 24, c.w * .2, c.h * .5); st._r = { I }; },
  read: st => `I = I₀cos²θ = <b>${fx(st._r.I * 100, 1)}%</b> of the light leaving the polariser (unpolarised light loses half at the first polaroid) · Brewster: tan θ_B = μ` };

/* ===== Modern physics ===== */
VZ.photo = { t: 'Photoelectric effect', d: 'Frequency decides whether electrons come out; intensity decides how many',
  o: [{ id: 'W', v: 2.3, c: [[2.3, 'Na (2.3 eV)'], [4.3, 'Zn (4.3 eV)'], [5.1, 'Pt-like (5.1 eV)']] }], p: [{ id: 'lam', l: 'Wavelength λ', min: 150, max: 700, v: 400, s: 5, u: 'nm' }, { id: 'I', l: 'Intensity', min: 0, max: 1, v: .6, s: .05 }],
  init(st) { st.e = []; st.ph = []; st.acc = 0; },
  draw(c, st, dt) { const { W, lam, I } = st.p; const E = 1240 / lam, K = E - W; const x = c.x, px = c.w * .28, col = wavelengthRGB(lam);
    x.fillStyle = '#475569'; x.fillRect(px - 10, c.h * .2, 10, c.h * .6); vText(x, 'metal', px - 5, c.h * .85, VC.m, 10, 'center');
    st.acc += dt * I * 25; while (st.acc > 1) { st.acc--; st.ph.push({ x: 10, y: c.h * (.25 + Math.random() * .5) }); }
    st.ph = st.ph.filter(p => { p.x += dt * 260; if (p.x >= px - 10) { if (K > 0) st.e.push({ x: px, y: p.y, vx: 40 + Math.sqrt(K) * 70 * Math.random(), vy: (Math.random() - .5) * 40 }); return false; } x.strokeStyle = col; x.lineWidth = 1.6; x.beginPath(); for (let k = 0; k < 14; k++) { const X = p.x - k * 2; x.lineTo(X, p.y + Math.sin((X - st.t * 200) / (lam / 120)) * 4); } x.stroke(); return true; });
    st.e = st.e.filter(e => { e.x += e.vx * dt; e.y += e.vy * dt; vCirc(x, e.x, e.y, 3, null, VC.a); return e.x < c.w * .62; });
    const m = vMap(c, 0, 2, -3, 6, { pl: c.w * .66, pt: 14, pb: 26 }).axes('ν (PHz)', 'K_max (eV)'); m.plot(nu => 4.136 * nu - W, VC.d, 2.4, W / 4.136, 2); const nu = 3e8 / (lam * 1e-9) / 1e15; m.pt(nu, Math.max(0, K), K > 0 ? VC.b : VC.r, 5);
    vText(x, 'slope = h', m.X(1.6), m.Y(4.136 * 1.6 - W) + 16, VC.m, 10, 'center'); st._r = { E, K, l0: 1240 / W }; },
  read: st => st._r.K > 0 ? `Photon energy ${fx(st._r.E)} eV → K_max = hν − φ = <b>${fx(st._r.K)} eV</b>, stopping potential <b>${fx(st._r.K)} V</b> · intensity only changes the number of electrons` : `No emission: hν = ${fx(st._r.E)} eV < φ — threshold λ₀ = <b>${fx(st._r.l0, 0)} nm</b>, however bright the light` };

VZ.bohr = { t: 'Bohr atom & spectral lines', d: 'Pick a jump — see the photon, its wavelength and series',
  p: [{ id: 'ni', l: 'From n', min: 2, max: 7, v: 3, s: 1 }, { id: 'nf', l: 'To n', min: 1, max: 6, v: 2, s: 1 }],
  draw(c, st) { let { ni, nf } = st.p; if (nf >= ni) nf = ni - 1; const E = n => -13.6 / (n * n); const dE = E(ni) - E(nf), lam = 1240 / dE; const x = c.x, cx = c.w * .26, cy = c.h / 2;
    for (let n = 1; n <= 6; n++) vCirc(x, cx, cy, 10 + n * n * 3.2, n === ni || n === nf ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.1)', null, 1); vCirc(x, cx, cy, 5, null, VC.r);
    const ph = (st.t * .6) % 1, rr = 10 + (ni * ni + (nf * nf - ni * ni) * Math.min(1, ph * 2)) * 3.2; const a = st.t * 2 / (ni * ni) * 6; x.save(); vGlow(x, VC.a, 10); vCirc(x, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 4, null, VC.a); x.restore();
    if (ph > .5) { const pr = (ph - .5) * 2 * c.w * .3; x.strokeStyle = wavelengthRGB(lam); x.lineWidth = 2; x.beginPath(); for (let k = 0; k < 40; k++) { const X = cx + 20 + pr + k * 2; x.lineTo(X, cy - 60 + Math.sin(k * .8) * 5); } x.stroke(); }
    const gx = c.w * .56, gw = c.w * .4, top = 14, bot = c.h - 14; const Y = e => top + (bot - top) * (e / -13.6 * -1 + 0) * -1 * -1; const ly = n => top + (bot - top) * (1 - 1 / (n * n)) * 0 + (bot - top) * (-E(n) / 13.6 * -1 + 1) * 0 + bot - (bot - top) * (1 + E(n) / 13.6);
    for (let n = 1; n <= 7; n++) { vLine(x, gx, ly(n), gx + gw, ly(n), n === ni || n === nf ? VC.t : 'rgba(255,255,255,.2)', n === ni || n === nf ? 2 : 1); vText(x, `n=${n}  ${fx(E(n), 2)} eV`, gx + gw, ly(n) - 3, VC.m, 9, 'right'); }
    vArrow(x, gx + gw * .3, ly(ni), gx + gw * .3, ly(nf), wavelengthRGB(lam), 2.5); const ser = ['Lyman (UV)', 'Balmer (visible)', 'Paschen (IR)', 'Brackett (IR)', 'Pfund (IR)'][nf - 1] || 'IR';
    st._r = { dE, lam, ser, nf }; },
  read: st => `ΔE = 13.6(1/n_f² − 1/n_i²) = <b>${fx(st._r.dE, 2)} eV</b> → λ = <b>${fx(st._r.lam, 1)} nm</b> · ${st._r.ser} series (lands on n = ${st._r.nf}) · rₙ ∝ n², vₙ ∝ 1/n` };

VZ.decay = { t: 'Radioactive decay', d: 'Each nucleus decays at random — together they follow N = N₀e^(−λt)',
  p: [{ id: 'T', l: 'Half-life', min: 1, max: 10, v: 3, s: .5, u: 's' }],
  reset(st) { st.nuc = Array.from({ length: 400 }, () => 1); st.hist = []; },
  init(st) { this.reset(st); },
  draw(c, st, dt) { const lam = Math.LN2 / st.p.T; st.nuc = st.nuc.map(v => v && Math.random() < lam * dt ? 0 : v); const N = st.nuc.reduce((a, b) => a + b, 0); st.hist.push([st.t, N]); if (N < 3 && st.t > 4 * st.p.T) { st.t = 0; this.reset(st); }
    const x = c.x, cols = 20, s = Math.min((c.w * .42) / cols, (c.h - 20) / 20); st.nuc.forEach((v, i) => vCirc(x, 10 + (i % cols) * s + s / 2, 10 + Math.floor(i / cols) * s + s / 2, s * .32, null, v ? VC.d : 'rgba(255,255,255,.1)'));
    const tm = st.p.T * 5; const m = vMap(c, 0, tm, 0, 420, { pl: c.w * .5, pt: 12, pb: 26 }).axes('t', 'N'); m.plot(t => 400 * Math.exp(-lam * t), 'rgba(255,255,255,.3)', 1.5, 0, tm);
    x.strokeStyle = VC.d; x.lineWidth = 2.4; x.beginPath(); st.hist.forEach(([t, n], i) => i ? x.lineTo(m.X(t), m.Y(n)) : x.moveTo(m.X(t), m.Y(n))); x.stroke(); [1, 2, 3].forEach(k => { vLine(x, m.X(k * st.p.T), m.Y(0), m.X(k * st.p.T), m.Y(400 / 2 ** k), VC.m, 1, [3, 3]); });
    st._r = { N, lam }; },
  read: st => `N = <b>${st._r.N}</b> of 400 · λ = ln2/T½ = ${fx(st._r.lam, 3)} s⁻¹ · mean life τ = 1/λ = ${fx(1 / st._r.lam)} s · after n half-lives N = N₀/2ⁿ` };

VZ.pn = { t: 'p–n junction diode', d: 'Bias it: depletion layer narrows (forward) or widens (reverse)', still: true,
  p: [{ id: 'V', l: 'Applied voltage V', min: -5, max: 1, v: .3, s: .05, u: 'V' }],
  draw(c, st) { const V = st.p.V; const x = c.x, w = c.w * .5, cx = c.w * .26, top = 20, bot = c.h * .6; const dep = clamp(18 * Math.sqrt(Math.max(.05, .7 - V)), 3, 60);
    x.fillStyle = 'rgba(248,113,113,.15)'; x.fillRect(cx - w / 2, top, w / 2, bot - top); x.fillStyle = 'rgba(96,165,250,.15)'; x.fillRect(cx, top, w / 2, bot - top); x.fillStyle = 'rgba(255,255,255,.07)'; x.fillRect(cx - dep, top, dep * 2, bot - top);
    for (let i = 0; i < 26; i++) { const yy = top + 8 + (i % 6) * (bot - top - 16) / 5, xxp = cx - w / 2 + 10 + Math.floor(i / 6) * 14, xxn = cx + w / 2 - 10 - Math.floor(i / 6) * 14; if (xxp < cx - dep) vText(x, '+', xxp, yy + 4, VC.r, 12, 'center'); if (xxn > cx + dep) vText(x, '−', xxn, yy + 4, VC.f, 12, 'center'); }
    vText(x, 'p', cx - w / 2 + 6, bot + 14, VC.r, 12); vText(x, 'n', cx + w / 2 - 12, bot + 14, VC.f, 12); vText(x, 'depletion', cx, bot + 14, VC.m, 10, 'center');
    const I = V > 0 ? 1e-3 * (Math.exp(V / .06) - 1) : -1e-3; const m = vMap(c, -5, 1, -1, 10, { pl: c.w * .58, pt: 12, pb: 26 }).axes('V', 'I'); m.plot(v => v > 0 ? Math.min(10.5, .002 * (Math.exp(v / .06) - 1)) : -.4, VC.a, 2.4, -5, 1); m.pt(V, clamp(V > 0 ? .002 * (Math.exp(V / .06) - 1) : -.4, -1, 10), VC.b, 5); vText(x, 'knee ≈ 0.7 V (Si)', m.X(.2), m.Y(8), VC.m, 10, 'center');
    st._r = { V, dep }; },
  read: st => st._r.V > 0 ? `Forward bias: barrier lowered, current rises sharply after the knee voltage (~0.7 V Si, ~0.3 V Ge)` : `Reverse bias: depletion widens, only tiny minority-carrier current flows (until breakdown — Zener)` };

VZ.gates = { t: 'Logic gates', d: 'Tap the inputs; pick a gate — the truth table lights up', still: true,
  o: [{ id: 'g', v: 'AND', c: [['AND', 'AND'], ['OR', 'OR'], ['NAND', 'NAND'], ['NOR', 'NOR'], ['XOR', 'XOR'], ['NOT', 'NOT']] }],
  init(st) { st.A = 1; st.B = 0; },
  drag(st, X, Y, ph, c) { if (ph !== 'down') return; if (X < c.w * .3) { if (Y < c.h / 2) st.A ^= 1; else st.B ^= 1; } },
  draw(c, st) { const g = st.p.g; const F = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, NOT: a => 1 - a }[g]; const out = F(st.A, st.B); const x = c.x;
    const btn = (Y, v, l) => { x.save(); if (v) vGlow(x, VC.d, 14); vCirc(x, c.w * .1, Y, 18, VC.t, v ? '#16a34a' : '#1f2937', 2); x.restore(); vText(x, `${l}=${v}`, c.w * .1, Y + 4, '#fff', 12, 'center', '700'); };
    btn(c.h * .3, st.A, 'A'); if (g !== 'NOT') btn(c.h * .7, st.B, 'B'); vLine(x, c.w * .1 + 18, c.h * .3, c.w * .3, c.h * .42, st.A ? VC.d : VC.m, 2); if (g !== 'NOT') vLine(x, c.w * .1 + 18, c.h * .7, c.w * .3, c.h * .58, st.B ? VC.d : VC.m, 2);
    x.fillStyle = '#1e293b'; x.strokeStyle = VC.e; x.lineWidth = 2; x.beginPath(); x.roundRect(c.w * .3, c.h * .3, c.w * .16, c.h * .4, 14); x.fill(); x.stroke(); vText(x, g, c.w * .38, c.h * .52, VC.e, 15, 'center', '700');
    vLine(x, c.w * .46, c.h / 2, c.w * .56, c.h / 2, out ? VC.d : VC.m, 2.5); x.save(); if (out) vGlow(x, VC.b, 20); vCirc(x, c.w * .59, c.h / 2, 14, VC.t, out ? '#fbbf24' : '#1f2937', 2); x.restore(); vText(x, `Y=${out}`, c.w * .59, c.h / 2 + 32, VC.t, 12, 'center');
    const rows = g === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]; const tx = c.w * .7; rows.forEach((r, i) => { const on = r[0] === st.A && (g === 'NOT' || r[1] === st.B); x.fillStyle = on ? 'rgba(74,222,128,.2)' : 'rgba(255,255,255,.04)'; x.fillRect(tx, 20 + i * 26, c.w * .26, 22); vText(x, `${r.join('  ')}  →  ${F(...r)}`, tx + c.w * .13, 36 + i * 26, on ? VC.d : VC.t, 13, 'center'); }); },
  read: st => 'NAND and NOR are universal gates — every other gate can be built from either one', hint: 'Tap the A / B circles to toggle the inputs.' };

VZ.emwave = { t: 'Electromagnetic wave', d: 'E and B oscillate in phase, at right angles, both ⟂ to the direction of travel',
  p: [{ id: 'l', l: 'Wavelength', min: 60, max: 200, v: 120, s: 5, u: 'px' }],
  draw(c, st) { const x = c.x, y0 = c.h / 2, k = TAU / st.p.l; vArrow(x, 10, y0, c.w - 10, y0, VC.m, 1.4); vText(x, 'direction of travel', c.w - 12, y0 + 16, VC.m, 10, 'right');
    for (let X = 14; X < c.w - 20; X += 7) { const ph = k * X - st.t * 4; const E = Math.sin(ph) * c.h * .34, B = Math.sin(ph) * c.h * .2; vLine(x, X, y0, X, y0 - E, 'rgba(248,113,113,.55)', 1.4); vLine(x, X, y0, X + B * .55, y0 + B * .35, 'rgba(96,165,250,.55)', 1.4); }
    x.strokeStyle = VC.r; x.lineWidth = 2.4; x.beginPath(); for (let X = 14; X < c.w - 20; X += 3) { const Y = y0 - Math.sin(k * X - st.t * 4) * c.h * .34; X === 14 ? x.moveTo(X, Y) : x.lineTo(X, Y); } x.stroke();
    x.strokeStyle = VC.f; x.beginPath(); for (let X = 14; X < c.w - 20; X += 3) { const B = Math.sin(k * X - st.t * 4) * c.h * .2; X === 14 ? x.moveTo(X + B * .55, y0 + B * .35) : x.lineTo(X + B * .55, y0 + B * .35); } x.stroke();
    vText(x, 'E', 20, 20, VC.r, 14, 'left', '700'); vText(x, 'B', 40, 20, VC.f, 14, 'left', '700'); },
  read: () => 'c = E₀/B₀ = 1/√(μ₀ε₀) · energy shared equally between E and B fields · spectrum: radio > micro > IR > visible > UV > X > γ (decreasing λ)' };

/* ---------- Maths simulations ---------- */
VZ.grapher = { t: 'Function transformer', d: 'y = a·f(b(x − c)) + d — see what each parameter does', still: true,
  o: [{ id: 'f', v: 'sin', c: [['sq', 'x²'], ['sin', 'sin x'], ['exp', 'eˣ'], ['ln', 'ln x'], ['abs', '|x|'], ['inv', '1/x'], ['floor', '[x]']] }],
  p: [{ id: 'a', l: 'a (stretch y)', min: -3, max: 3, v: 1, s: .1 }, { id: 'b', l: 'b (squeeze x)', min: -3, max: 3, v: 1, s: .1 }, { id: 'c', l: 'c (shift right)', min: -4, max: 4, v: 0, s: .1 }, { id: 'd', l: 'd (shift up)', min: -4, max: 4, v: 0, s: .1 }],
  draw(c, st) { const { f, a, b, d } = st.p, cc = st.p.c; const F = { sq: x => x * x, sin: Math.sin, exp: Math.exp, ln: Math.log, abs: Math.abs, inv: x => 1 / x, floor: Math.floor }[f];
    const m = vMap(c, -6, 6, -5, 5, { eq: false }).grid(1).axes('x', 'y', 2); m.plot(F, 'rgba(255,255,255,.25)', 1.6, -6, 6, 600); m.plot(x => a * F(b * (x - cc)) + d, VC.d, 3, -6, 6, 800); },
  read: st => `Grey: y = f(x) · Green: y = ${fx(st.p.a)}·f(${fx(st.p.b)}(x − ${fx(st.p.c)})) + ${fx(st.p.d)} — a < 0 reflects in the x-axis, b < 0 reflects in the y-axis, period/width scales by 1/|b|` };

VZ.quad = { t: 'Quadratic: roots & discriminant', d: 'Move a, b, c — watch D decide real, equal or complex roots', still: true,
  p: [{ id: 'a', l: 'a', min: -3, max: 3, v: 1, s: .1 }, { id: 'b', l: 'b', min: -6, max: 6, v: -2, s: .1 }, { id: 'c', l: 'c', min: -6, max: 6, v: -3, s: .1 }],
  draw(c, st) { let { a, b } = st.p, cc = st.p.c; if (Math.abs(a) < .05) a = .05; const D = b * b - 4 * a * cc; const m = vMap(c, -6, 6, -8, 8).grid(1, 2).axes('x', 'y', 2); const vx = -b / (2 * a), vy = -D / (4 * a);
    m.plot(x => a * x * x + b * x + cc, D > 0 ? VC.d : D === 0 ? VC.b : VC.c, 3); m.pt(vx, vy, VC.e, 5, 'vertex'); vLine(c.x, m.X(vx), m.Y(-8), m.X(vx), m.Y(8), VC.m, 1, [4, 4]);
    if (D >= 0) { const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a); m.pt(r1, 0, VC.b, 6); m.pt(r2, 0, VC.b, 6); } st._r = { D, vx, vy, s: -b / a, p: cc / a }; },
  read: st => `D = b² − 4ac = <b>${fx(st._r.D)}</b> → ${st._r.D > 0 ? 'two real roots' : Math.abs(st._r.D) < 1e-9 ? 'equal roots' : 'complex roots (no x-intercepts)'} · α+β = −b/a = ${fx(st._r.s)} · αβ = c/a = ${fx(st._r.p)} · vertex (${fx(st._r.vx)}, ${fx(st._r.vy)})` };

VZ.unitcircle = { t: 'Unit circle → trig graphs', d: 'The point on the circle traces sin and cos as the angle grows',
  p: [{ id: 'sp', l: 'Speed', min: 0, max: 2, v: .6, s: .05 }],
  draw(c, st) { const x = c.x, R = Math.min(c.h * .38, c.w * .17), cx = R + 20, cy = c.h / 2; const th = (st.t * st.p.sp) % TAU;
    vCirc(x, cx, cy, R, 'rgba(255,255,255,.2)', null, 1.5); vLine(x, cx - R - 8, cy, cx + R + 8, cy, VC.g2, 1); vLine(x, cx, cy - R - 8, cx, cy + R + 8, VC.g2, 1);
    const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th); vLine(x, cx, cy, px, py, VC.t, 1.6); vLine(x, px, py, px, cy, VC.c, 2.6); vLine(x, cx, cy, px, cy, VC.a, 2.6);
    x.strokeStyle = VC.b; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, 16, 0, -th, true); x.stroke(); vCirc(x, px, py, 5, null, '#fff');
    const gx = cx + R + 30, gw = c.w - gx - 10; const X = a => gx + a / TAU * gw; vLine(x, gx, cy, gx + gw, cy, VC.g2, 1);
    x.strokeStyle = 'rgba(244,114,182,.9)'; x.lineWidth = 2.2; x.beginPath(); for (let a = 0; a <= th; a += .03) { const Y = cy - R * Math.sin(a); a ? x.lineTo(X(a), Y) : x.moveTo(X(a), Y); } x.stroke();
    x.strokeStyle = 'rgba(34,211,238,.9)'; x.beginPath(); for (let a = 0; a <= th; a += .03) { const Y = cy - R * Math.cos(a); a ? x.lineTo(X(a), Y) : x.moveTo(X(a), Y); } x.stroke(); vLine(x, px, py, X(th), py, 'rgba(244,114,182,.4)', 1, [3, 3]);
    ['π/2', 'π', '3π/2', '2π'].forEach((l, i) => vText(x, l, X((i + 1) * Math.PI / 2), cy + 14, VC.m, 10, 'center')); vText(x, 'sin', gx + 4, 14, VC.c, 12); vText(x, 'cos', gx + 34, 14, VC.a, 12); st._r = { th }; },
  read: st => `θ = <b>${fx(st._r.th / D2R, 0)}°</b> · sin θ = <b>${fx(Math.sin(st._r.th), 3)}</b> · cos θ = <b>${fx(Math.cos(st._r.th), 3)}</b> · tan θ = ${fx(Math.tan(st._r.th), 3)} — ASTC: all, sin, tan, cos positive in quadrants I–IV` };

VZ.complex = { t: 'Complex numbers on the Argand plane', d: 'Multiplying by w rotates by arg w and scales by |w|; nth roots sit on a circle',
  o: [{ id: 'mode', v: 'mul', c: [['mul', 'z · w'], ['roots', 'nth roots of unity']] }], p: [{ id: 'r', l: '|w|', min: .3, max: 2, v: 1.2, s: .05 }, { id: 'a', l: 'arg w', min: -180, max: 180, v: 40, s: 1, u: '°' }, { id: 'n', l: 'n (roots)', min: 2, max: 12, v: 6, s: 1 }], still: true,
  init(st) { st.z = [1.4, .6]; }, drag(st, X, Y, ph, c) { if (ph === 'up') return; const m = st._m; if (m) st.z = [m.ix(X), m.iy(Y)]; },
  draw(c, st) { const m = st._m = vMap(c, -3.2, 3.2, -2.6, 2.6, { eq: true }).grid(1).axes('Re', 'Im', 1);
    if (st.p.mode === 'roots') { const n = st.p.n; vCirc(c.x, m.X(0), m.Y(0), m.sx, 'rgba(255,255,255,.2)', null, 1); c.x.strokeStyle = 'rgba(167,139,250,.6)'; c.x.lineWidth = 1.5; c.x.beginPath(); for (let k = 0; k <= n; k++) { const a = k * TAU / n; k ? c.x.lineTo(m.X(Math.cos(a)), m.Y(Math.sin(a))) : c.x.moveTo(m.X(1), m.Y(0)); } c.x.stroke(); for (let k = 0; k < n; k++) { const a = k * TAU / n; m.pt(Math.cos(a), Math.sin(a), k ? VC.e : VC.b, 5, k < 3 ? `ω${k ? '^' + k : '⁰'}` : ''); } st._r = { n }; return; }
    const [zx, zy] = st.z, w = [st.p.r * Math.cos(st.p.a * D2R), st.p.r * Math.sin(st.p.a * D2R)]; const p = [zx * w[0] - zy * w[1], zx * w[1] + zy * w[0]];
    vArrow(c.x, m.X(0), m.Y(0), m.X(zx), m.Y(zy), VC.a, 2.4, 'z'); vArrow(c.x, m.X(0), m.Y(0), m.X(w[0]), m.Y(w[1]), VC.b, 2, 'w'); vArrow(c.x, m.X(0), m.Y(0), m.X(p[0]), m.Y(p[1]), VC.c, 2.8, 'zw'); m.pt(zx, -zy, 'rgba(34,211,238,.5)', 4, 'z̄');
    c.x.strokeStyle = VC.m; c.x.setLineDash([3, 3]); c.x.beginPath(); c.x.arc(m.X(0), m.Y(0), 30, -Math.atan2(zy, zx), -Math.atan2(p[1], p[0]), st.p.a > 0); c.x.stroke(); c.x.setLineDash([]); st._r = { z: st.z, p, mz: Math.hypot(zx, zy) }; },
  read: st => st.p.mode === 'roots' ? `zⁿ = 1 → z = e^(2πik/n), k = 0…${st._r.n - 1}: a regular ${st._r.n}-gon · sum of roots = 0 · product = (−1)^(n−1)` : `|zw| = |z||w| = <b>${fx(st._r.mz * st.p.r)}</b> · arg(zw) = arg z + arg w · z̄ is the mirror image in the real axis`, hint: 'Drag z (cyan) anywhere on the plane.' };

VZ.apgp = { t: 'AP vs GP', d: 'Terms and partial sums — a GP with |r| < 1 converges to a/(1 − r)', still: true,
  o: [{ id: 'k', v: 'gp', c: [['ap', 'AP'], ['gp', 'GP']] }], p: [{ id: 'a', l: 'First term a', min: -3, max: 5, v: 4, s: .5 }, { id: 'd', l: 'd (AP) / r (GP)', min: -1.2, max: 1.5, v: .6, s: .05 }],
  draw(c, st) { const { k, a, d } = st.p; const n = 12, T = i => k === 'ap' ? a + i * d : a * d ** i; let S = 0; const Ss = []; for (let i = 0; i < n; i++) { S += T(i); Ss.push(S); }
    const ymax = Math.max(6, ...Ss.map(Math.abs), ...Array.from({ length: n }, (_, i) => Math.abs(T(i)))) * 1.1; const m = vMap(c, -.5, n, -ymax, ymax).axes('n', '', 2); const x = c.x;
    for (let i = 0; i < n; i++) { const v = T(i); x.fillStyle = 'rgba(34,211,238,.6)'; x.fillRect(m.X(i + .1), Math.min(m.Y(0), m.Y(v)), m.sx * .35, Math.abs(m.Y(v) - m.Y(0))); }
    x.strokeStyle = VC.b; x.lineWidth = 2.2; x.beginPath(); Ss.forEach((s, i) => i ? x.lineTo(m.X(i + .5), m.Y(s)) : x.moveTo(m.X(i + .5), m.Y(s))); x.stroke(); Ss.forEach((s, i) => m.pt(i + .5, s, VC.b, 3));
    if (k === 'gp' && Math.abs(d) < 1) { const Sinf = a / (1 - d); vLine(x, m.X(0), m.Y(Sinf), m.X(n), m.Y(Sinf), VC.c, 1.4, [5, 4]); vText(x, 'S∞', m.X(n) - 16, m.Y(Sinf) - 6, VC.c, 12); }
    st._r = { S, Sinf: k === 'gp' && Math.abs(d) < 1 ? a / (1 - d) : null }; },
  read: st => st.p.k === 'ap' ? `Sₙ = n/2 [2a + (n−1)d] → S₁₂ = <b>${fx(st._r.S)}</b> (bars = terms, yellow = running sum, a straight-line growth of terms)` : `Sₙ = a(1 − rⁿ)/(1 − r) → S₁₂ = <b>${fx(st._r.S)}</b>${st._r.Sinf != null ? ` · S∞ = a/(1 − r) = <b>${fx(st._r.Sinf)}</b>` : ' · |r| ≥ 1: no sum to infinity'}` };

VZ.pascal = { t: 'Pascal\'s triangle & binomial terms', d: 'Row n gives ⁿCᵣ — pick r to see T_{r+1}', still: true,
  p: [{ id: 'n', l: 'n', min: 1, max: 12, v: 6, s: 1 }, { id: 'r', l: 'r', min: 0, max: 12, v: 2, s: 1 }],
  draw(c, st) { const n = st.p.n, r = Math.min(st.p.r, n); const x = c.x; const C = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); }; const rows = Math.max(n, 6), s = Math.min(c.w / (rows + 2), (c.h - 20) / (rows + 1.3));
    for (let i = 0; i <= rows; i++) for (let k = 0; k <= i; k++) { const X = c.w / 2 + (k - i / 2) * s, Y = 14 + i * s * .92; const on = i === n, hit = on && k === r; x.save(); if (hit) vGlow(x, VC.b, 14); vCirc(x, X, Y, s * .42, hit ? VC.b : on ? VC.a : 'rgba(255,255,255,.12)', hit ? 'rgba(251,191,36,.25)' : on ? 'rgba(34,211,238,.12)' : null, 1.4); x.restore(); vText(x, String(C(i, k)), X, Y + 4, hit ? VC.b : on ? VC.t : VC.m, Math.min(12, s * .38), 'center'); }
    st._r = { c: C(n, r), sum: 2 ** n, n, r }; },
  read: st => `(x + y)^${st._r.n}: T<sub>${st._r.r + 1}</sub> = ⁿCᵣ x^(n−r) y^r with ⁿCᵣ = <b>${st._r.c}</b> · sum of the row = 2ⁿ = ${st._r.sum} · middle term(s) are the largest` };

VZ.binom = { t: 'Binomial distribution', d: 'P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ — mean np, variance npq', still: true,
  p: [{ id: 'n', l: 'Trials n', min: 1, max: 30, v: 10, s: 1 }, { id: 'p', l: 'p', min: .02, max: .98, v: .4, s: .01 }],
  draw(c, st) { const { n, p } = st.p; const C = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return v; }; const P = r => C(n, r) * p ** r * (1 - p) ** (n - r); const mx = Math.max(...Array.from({ length: n + 1 }, (_, r) => P(r)));
    const m = vMap(c, -.7, n + .7, 0, mx * 1.15).axes('r', 'P', n > 15 ? 5 : 1); const x = c.x; for (let r = 0; r <= n; r++) { const v = P(r); x.fillStyle = Math.abs(r - n * p) < .5 ? VC.b : 'rgba(167,139,250,.7)'; x.fillRect(m.X(r - .35), m.Y(v), m.sx * .7, m.Y(0) - m.Y(v)); }
    vLine(x, m.X(n * p), m.Y(0), m.X(n * p), m.Y(mx * 1.1), VC.c, 1.4, [4, 4]); vText(x, 'mean np', m.X(n * p), m.Y(mx * 1.12), VC.c, 11, 'center'); st._r = { mu: n * p, v: n * p * (1 - p) }; },
  read: st => `mean = np = <b>${fx(st._r.mu)}</b> · variance = npq = <b>${fx(st._r.v)}</b> · SD = ${fx(Math.sqrt(st._r.v))} · most likely r ≈ ⌊(n+1)p⌋` };

VZ.stats = { t: 'Mean, median & standard deviation', d: 'Drag the data points — every measure updates', still: true,
  init(st) { st.d = [2, 3.5, 4, 5, 5.5, 7, 9]; }, drag(st, X, Y, ph, c) { const m = st._m; if (!m) return; const v = clamp(m.ix(X), 0, 12); if (ph === 'down') st.sel = st.d.reduce((b, d, i) => Math.abs(d - v) < Math.abs(st.d[b] - v) ? i : b, 0); if (ph === 'move' && st.sel != null) st.d[st.sel] = v; if (ph === 'up') st.sel = null; },
  draw(c, st) { const m = st._m = vMap(c, 0, 12, 0, 4).axes('value', '', 2); const d = st.d, n = d.length, mean = d.reduce((a, b) => a + b, 0) / n, s = [...d].sort((a, b) => a - b), med = s[(n - 1) / 2 | 0], sd = Math.sqrt(d.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
    const x = c.x; x.fillStyle = 'rgba(244,114,182,.12)'; x.fillRect(m.X(mean - sd), m.Y(3.6), (2 * sd) * m.sx, m.Y(0) - m.Y(3.6)); d.forEach(v => { x.save(); vGlow(x, VC.a, 8); vCirc(x, m.X(v), m.Y(1), 8, null, VC.a); x.restore(); });
    vLine(x, m.X(mean), m.Y(0), m.X(mean), m.Y(3.4), VC.b, 2.4); vText(x, 'mean', m.X(mean), m.Y(3.5), VC.b, 11, 'center'); vLine(x, m.X(med), m.Y(0), m.X(med), m.Y(2.6), VC.d, 2, [5, 4]); vText(x, 'median', m.X(med), m.Y(2.7), VC.d, 11, 'center'); vText(x, '← mean ± σ →', m.X(mean), m.Y(2.1), VC.c, 11, 'center');
    st._r = { mean, med, sd }; },
  read: st => `mean = <b>${fx(st._r.mean)}</b> · median = <b>${fx(st._r.med)}</b> · σ = <b>${fx(st._r.sd)}</b> · σ² = ${fx(st._r.sd ** 2)} — adding k to every value shifts the mean, not σ; multiplying by k scales both`, hint: 'Drag any dot along the line.' };

VZ.venn = { t: 'Venn diagram & counting', d: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', still: true,
  p: [{ id: 'A', l: 'n(A)', min: 0, max: 50, v: 30, s: 1 }, { id: 'B', l: 'n(B)', min: 0, max: 50, v: 25, s: 1 }, { id: 'I', l: 'n(A ∩ B)', min: 0, max: 50, v: 10, s: 1 }],
  draw(c, st) { const { A, B } = st.p, I = Math.min(st.p.I, A, B); const x = c.x, cy = c.h / 2, R = Math.min(c.h * .36, c.w * .2); const ov = R * 2 * (I / Math.max(1, Math.min(A, B))) * .8; const ax = c.w / 2 - R + ov / 2, bx = c.w / 2 + R - ov / 2;
    x.strokeStyle = VC.t; x.strokeRect(10, 10, c.w - 20, c.h - 20); vText(x, 'U', 18, 26, VC.m, 12); x.globalAlpha = .35; vCirc(x, ax, cy, R, null, VC.a); vCirc(x, bx, cy, R, null, VC.c); x.globalAlpha = 1; vCirc(x, ax, cy, R, VC.a, null, 2); vCirc(x, bx, cy, R, VC.c, null, 2);
    vText(x, String(A - I), ax - R * .45, cy + 5, VC.t, 15, 'center', '700'); vText(x, String(B - I), bx + R * .45, cy + 5, VC.t, 15, 'center', '700'); vText(x, String(I), (ax + bx) / 2, cy + 5, VC.b, 15, 'center', '700'); vText(x, 'A', ax - R * .6, cy - R * .7, VC.a, 13); vText(x, 'B', bx + R * .6, cy - R * .7, VC.c, 13);
    st._r = { U: A + B - I, I }; },
  read: st => `n(A ∪ B) = ${st.p.A} + ${st.p.B} − ${st._r.I} = <b>${st._r.U}</b> · only A = ${st.p.A - st._r.I}, only B = ${st.p.B - st._r.I} · for three sets add back n(A∩B∩C)` };

VZ.limit = { t: 'Limits: left, right and the ε-band', d: 'A limit exists only if both one-sided limits agree', still: true,
  o: [{ id: 'f', v: 'sinc', c: [['sinc', 'sin x / x'], ['jump', 'jump at 0'], ['hole', '(x²−1)/(x−1)'], ['osc', 'x sin(1/x)']] }], p: [{ id: 'h', l: 'Distance from the point h', min: .01, max: 2, v: .8, s: .01 }],
  draw(c, st) { const { f, h } = st.p; const F = { sinc: x => Math.sin(x) / x, jump: x => x < 0 ? x * .3 - .5 : x * .3 + 1, hole: x => (x * x - 1) / (x - 1), osc: x => x * Math.sin(1 / x) }[f]; const a = f === 'hole' ? 1 : 0;
    const m = vMap(c, a - 3, a + 3, -1.5, 3).grid(1, .5).axes('x', 'y', 1); m.plot(F, VC.a, 2.6, a - 3, a + 3, 900); const L = F(a - h), R = F(a + h); m.pt(a - h, L, VC.b, 5); m.pt(a + h, R, VC.c, 5); vCirc(c.x, m.X(a), m.Y(f === 'jump' ? 1 : f === 'sinc' ? 1 : f === 'hole' ? 2 : 0), 5, VC.t, '#07080b', 2);
    vLine(c.x, m.X(a), m.Y(-1.5), m.X(a), m.Y(3), VC.m, 1, [3, 3]); st._r = { L, R, ex: f !== 'jump' }; },
  read: st => `f(a − h) = <b>${fx(st._r.L, 4)}</b> · f(a + h) = <b>${fx(st._r.R, 4)}</b> — shrink h: ${st._r.ex ? 'both sides approach the same value → the limit exists (even where f is undefined: the open circle)' : 'LHL ≠ RHL → the limit does not exist'}` };

VZ.tangent = { t: 'Derivative as the slope of the tangent', d: 'Secant through x and x + h turns into the tangent as h → 0',
  o: [{ id: 'f', v: 'cub', c: [['cub', 'x³ − 3x'], ['sin', 'sin x'], ['exp', 'eˣ/3'], ['lnx', 'ln x']] }], p: [{ id: 'x0', l: 'Point x₀', min: -2.5, max: 2.5, v: .8, s: .01 }],
  draw(c, st) { const { f, x0 } = st.p; const F = { cub: x => x * x * x - 3 * x, sin: Math.sin, exp: x => Math.exp(x) / 3, lnx: Math.log }[f], dF = { cub: x => 3 * x * x - 3, sin: Math.cos, exp: x => Math.exp(x) / 3, lnx: x => 1 / x }[f];
    const X0 = f === 'lnx' ? Math.max(.2, x0 + 2.6) : x0; const h = 1.6 * Math.abs(Math.cos(st.t * .7)) + .001; const m = vMap(c, -3, 3, -4, 4).grid(1).axes('x', 'y', 1); m.plot(F, VC.a, 2.6); m.plot(dF, 'rgba(244,114,182,.5)', 1.6);
    const s = (F(X0 + h) - F(X0)) / h; m.plot(x => F(X0) + s * (x - X0), 'rgba(251,191,36,.7)', 1.8); m.plot(x => F(X0) + dF(X0) * (x - X0), VC.d, 2.2, X0 - 1.6, X0 + 1.6); m.pt(X0, F(X0), '#fff', 5); m.pt(X0 + h, F(X0 + h), VC.b, 4); m.pt(X0, dF(X0), VC.c, 4, "f'(x₀)");
    st._r = { s, d: dF(X0), h }; },
  read: st => `secant slope [f(x+h) − f(x)]/h = <b>${fx(st._r.s, 3)}</b> (h = ${fx(st._r.h)}) → f′(x₀) = <b>${fx(st._r.d, 3)}</b> · pink curve = f′(x)` };

VZ.extrema = { t: 'Increasing, decreasing, maxima & minima', d: 'Sign of f′ decides the shape; f′ = 0 marks the turning points', still: true,
  p: [{ id: 'a', l: 'Cubic coefficient', min: -2, max: 2, v: 1, s: .05 }, { id: 'b', l: 'Linear coefficient', min: -6, max: 3, v: -3, s: .1 }, { id: 'x0', l: 'Probe x', min: -3, max: 3, v: -1.5, s: .01 }],
  draw(c, st) { const { a, b, x0 } = st.p; const F = x => a * x ** 3 + b * x, dF = x => 3 * a * x * x + b; const m = vMap(c, -3, 3, -8, 8).grid(1, 2).axes('x', 'y', 1); const x = c.x;
    for (let X = -3; X < 3; X += .05) { x.fillStyle = dF(X) > 0 ? 'rgba(74,222,128,.07)' : 'rgba(248,113,113,.07)'; x.fillRect(m.X(X), m.Y(8), m.sx * .05 + 1, m.Y(-8) - m.Y(8)); }
    m.plot(F, VC.a, 2.8); m.plot(dF, 'rgba(244,114,182,.6)', 1.6); const D = -b / (3 * a); if (D > 0) [-Math.sqrt(D), Math.sqrt(D)].forEach(r => m.pt(r, F(r), 6 * a * r < 0 ? VC.b : VC.e, 6, 6 * a * r < 0 ? 'max' : 'min'));
    m.plot(t => F(x0) + dF(x0) * (t - x0), VC.d, 1.8, x0 - 1, x0 + 1); m.pt(x0, F(x0), '#fff', 5); st._r = { d: dF(x0) }; },
  read: st => `f′(x) = <b>${fx(st._r.d)}</b> at the probe → ${st._r.d > 0 ? 'increasing (green zone)' : st._r.d < 0 ? 'decreasing (red zone)' : 'stationary point'} · f″ < 0 → maximum, f″ > 0 → minimum` };

VZ.riemann = { t: 'Riemann sums → definite integral', d: 'More rectangles — the sum closes in on the exact area', still: true,
  o: [{ id: 'f', v: 'sq', c: [['sq', 'x²'], ['sin', 'sin x'], ['sqrt', '√x'], ['exp', 'eˣ']] }, { id: 'rule', v: 'L', c: [['L', 'Left'], ['M', 'Midpoint'], ['R', 'Right']] }], p: [{ id: 'n', l: 'Rectangles n', min: 1, max: 80, v: 6, s: 1 }, { id: 'b', l: 'Upper limit b', min: .5, max: 3, v: 2, s: .05 }],
  draw(c, st) { const { f, rule, n, b } = st.p; const F = { sq: x => x * x, sin: Math.sin, sqrt: Math.sqrt, exp: Math.exp }[f], I = { sq: b => b ** 3 / 3, sin: b => 1 - Math.cos(b), sqrt: b => 2 / 3 * b ** 1.5, exp: b => Math.exp(b) - 1 }[f];
    const ymax = Math.max(1.2, F(3) * 1.05); const m = vMap(c, -.2, 3.2, -.2, ymax).grid(.5, ymax / 6).axes('x', 'y', 1); const x = c.x; const dx = b / n; let S = 0;
    for (let i = 0; i < n; i++) { const xs = i * dx + (rule === 'L' ? 0 : rule === 'M' ? dx / 2 : dx); const v = F(xs); S += v * dx; x.fillStyle = 'rgba(167,139,250,.35)'; x.strokeStyle = 'rgba(167,139,250,.9)'; x.lineWidth = 1; x.fillRect(m.X(i * dx), m.Y(v), dx * m.sx, m.Y(0) - m.Y(v)); x.strokeRect(m.X(i * dx), m.Y(v), dx * m.sx, m.Y(0) - m.Y(v)); }
    m.plot(F, VC.b, 2.8, 0, 3.2); vLine(x, m.X(b), m.Y(0), m.X(b), m.Y(F(b)), VC.c, 1.6, [4, 4]); st._r = { S, I: I(b) }; },
  read: st => `Σ f(xᵢ)Δx = <b>${fx(st._r.S, 4)}</b> · exact ∫₀ᵇ f dx = <b>${fx(st._r.I, 4)}</b> · error ${fx(Math.abs(st._r.S - st._r.I), 4)} — as n → ∞, lim (1/n)Σ f(r/n) = ∫₀¹ f(x)dx` };

VZ.area = { t: 'Area between two curves', d: '∫ (upper − lower) dx between the intersection points', still: true,
  o: [{ id: 'pair', v: 'pl', c: [['pl', 'y = x² and y = kx'], ['pp', 'y² = 4ax and x² = 4ay'], ['sc', 'sin x and cos x']] }], p: [{ id: 'k', l: 'k / a', min: .3, max: 3, v: 2, s: .05 }],
  draw(c, st) { const { pair, k } = st.p; let f, g, a, b, ex; if (pair === 'pl') { f = x => k * x; g = x => x * x; a = 0; b = k; ex = k ** 3 / 6; } else if (pair === 'pp') { f = x => Math.sqrt(4 * k * x); g = x => x * x / (4 * k); a = 0; b = 4 * k; ex = 16 * k * k / 3; } else { f = Math.sin; g = Math.cos; a = Math.PI / 4; b = 5 * Math.PI / 4; ex = 2 * Math.SQRT2; }
    const span = Math.max(b * 1.25, 2); const ys = Math.max(...[a, b, (a + b) / 2].map(v => Math.max(f(v), g(v)))) * 1.25 + .5; const m = vMap(c, Math.min(-.5, a - .5), span, Math.min(-1.2, -ys * .2), ys, { eq: pair === 'pp' }).grid(span > 6 ? 2 : 1).axes('x', 'y'); const x = c.x;
    x.fillStyle = 'rgba(52,211,153,.25)'; x.beginPath(); for (let t = a; t <= b; t += (b - a) / 100) x.lineTo(m.X(t), m.Y(f(t))); for (let t = b; t >= a; t -= (b - a) / 100) x.lineTo(m.X(t), m.Y(g(t))); x.fill();
    m.plot(f, VC.a, 2.6); m.plot(g, VC.c, 2.6); m.pt(a, f(a), VC.b, 4); m.pt(b, f(b), VC.b, 4); const sl = a + (b - a) * ((st.t * .2) % 1); vLine(x, m.X(sl), m.Y(f(sl)), m.X(sl), m.Y(g(sl)), VC.b, 2); st._r = { ex }; if (st.run) st.dirty = 1; },
  read: st => `Area = <b>${fx(st._r.ex, 4)}</b> sq units — the yellow strip (upper − lower)·dx sweeps the region · ${st.p.pair === 'pp' ? 'standard result 16a²/3' : st.p.pair === 'pl' ? 'standard result k³/6' : '2√2 between consecutive intersections'}` };

VZ.antideriv = { t: 'Antiderivative family F(x) + C', d: 'Every curve of the family has the same slope f(x) at each x', still: true,
  o: [{ id: 'f', v: 'x', c: [['x', 'f = 2x'], ['cos', 'f = cos x'], ['inv', 'f = 1/x'], ['exp', 'f = eˣ']] }], p: [{ id: 'C', l: 'Constant C', min: -3, max: 3, v: 0, s: .1 }, { id: 'x0', l: 'Probe x', min: -2.5, max: 2.5, v: 1, s: .01 }],
  draw(c, st) { const { f, C, x0 } = st.p; const F = { x: x => x * x, cos: Math.sin, inv: x => Math.log(Math.abs(x)), exp: Math.exp }[f], d = { x: x => 2 * x, cos: Math.cos, inv: x => 1 / x, exp: Math.exp }[f]; const m = vMap(c, -3, 3, -4, 5).grid(1).axes('x', 'y', 1);
    for (let k = -3; k <= 3; k++) m.plot(x => F(x) + k, 'rgba(255,255,255,.1)', 1); m.plot(x => F(x) + C, VC.d, 2.8); m.plot(d, 'rgba(244,114,182,.55)', 1.6); const X0 = f === 'inv' && Math.abs(x0) < .1 ? .1 : x0;
    m.plot(t => F(X0) + C + d(X0) * (t - X0), VC.b, 1.8, X0 - .9, X0 + .9); m.pt(X0, F(X0) + C, '#fff', 5); st._r = { s: d(X0) }; },
  read: st => `∫f dx = F(x) + C — the slope at the probe is f(x₀) = <b>${fx(st._r.s, 3)}</b> on every member of the family; C is fixed by one given point` };

VZ.slope = { t: 'Slope field of a differential equation', d: 'Tap anywhere to launch a solution curve', still: true, h: 300,
  o: [{ id: 'de', v: 'xy', c: [['xy', "y' = x + y"], ['y', "y' = y"], ['xdivy', "y' = −x/y"], ['log', "y' = y(1 − y/3)"], ['xy2', "y' = xy"]] }],
  init(st) { st.seeds = [[-2, 1], [0, -1]]; }, drag(st, X, Y, ph) { if (ph === 'down' && st._m) { st.seeds.push([st._m.ix(X), st._m.iy(Y)]); if (st.seeds.length > 8) st.seeds.shift(); } },
  change(st) { st.seeds = [[-2, 1], [0, -1]]; },
  draw(c, st) { const F = { xy: (x, y) => x + y, y: (x, y) => y, xdivy: (x, y) => -x / y, log: (x, y) => y * (1 - y / 3), xy2: (x, y) => x * y }[st.p.de]; const m = st._m = vMap(c, -4, 4, -3.5, 4.5, { eq: false }).axes('x', 'y', 1); const x = c.x;
    for (let X = -3.75; X <= 4; X += .5) for (let Y = -3.25; Y <= 4.5; Y += .5) { const s = F(X, Y); if (!isFinite(s)) continue; const a = Math.atan(s * m.sy / m.sx), L = 8; x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(m.X(X) - Math.cos(a) * L, m.Y(Y) + Math.sin(a) * L); x.lineTo(m.X(X) + Math.cos(a) * L, m.Y(Y) - Math.sin(a) * L); x.stroke(); }
    const cols = [VC.a, VC.b, VC.c, VC.d, VC.e, VC.o, VC.f, VC.r]; st.seeds.forEach(([x0, y0], i) => { [1, -1].forEach(dir => { let X = x0, Y = y0; x.strokeStyle = cols[i % 8]; x.lineWidth = 2.4; x.beginPath(); x.moveTo(m.X(X), m.Y(Y)); for (let k = 0; k < 400; k++) { const h = .02 * dir; const k1 = F(X, Y), k2 = F(X + h / 2, Y + h * k1 / 2), k3 = F(X + h / 2, Y + h * k2 / 2), k4 = F(X + h, Y + h * k3); Y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; X += h; if (!isFinite(Y) || Math.abs(Y) > 8 || X < -4.2 || X > 4.2) break; x.lineTo(m.X(X), m.Y(Y)); } x.stroke(); }); m.pt(x0, y0, cols[i % 8], 4); }); },
  read: st => ({ xy: 'Linear DE: y = Ce^x − x − 1 (integrating factor e^(−x))', y: 'Variable separable: y = Ce^x', xdivy: 'x dx + y dy = 0 → circles x² + y² = C', log: 'Logistic: every curve settles at y = 3 (stable equilibrium)', xy2: 'Separable: y = Ce^(x²/2)' })[st.p.de], hint: 'Tap the field to add a solution curve through that point.' };

VZ.matrix2 = { t: 'A 2×2 matrix as a transformation', d: 'Columns are where î and ĵ land; det = area scale (negative → flipped)', still: true, h: 320,
  o: [{ id: 'pre', v: 'none', c: [['none', 'Custom'], ['rot', 'Rotation 30°'], ['ref', 'Reflection'], ['shear', 'Shear'], ['sing', 'Singular']] }],
  p: [{ id: 'a', l: 'a', min: -2, max: 2, v: 1.2, s: .05 }, { id: 'b', l: 'b', min: -2, max: 2, v: .5, s: .05 }, { id: 'c', l: 'c', min: -2, max: 2, v: -.3, s: .05 }, { id: 'd', l: 'd', min: -2, max: 2, v: 1, s: .05 }],
  change(st, id) { if (id === 'pre') { const P = { rot: [.866, -.5, .5, .866], ref: [1, 0, 0, -1], shear: [1, 1, 0, 1], sing: [1, 2, .5, 1] }[st.p.pre]; if (P) { ['a', 'b', 'c', 'd'].forEach((k, i) => { st.p[k] = P[i]; const inp = st.el.querySelector(`input[data-id="${k}"]`); if (inp) { inp.value = P[i]; st.el.querySelector(`[data-v="${k}"]`).textContent = fx(P[i]); } }); } } st.t = 0; },
  draw(c, st) { const { a, b, d } = st.p, cc = st.p.c; const s = Math.min(1, st.t * .7); const A = [1 + (a - 1) * s, b * s, cc * s, 1 + (d - 1) * s]; const T = (x, y) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y];
    const m = vMap(c, -4, 4, -3.2, 3.2, { eq: true }).grid(1); const x = c.x;
    for (let k = -6; k <= 6; k++) { [[[k, -6], [k, 6]], [[-6, k], [6, k]]].forEach(([p, q]) => { const P = T(...p), Q = T(...q); vLine(x, m.X(P[0]), m.Y(P[1]), m.X(Q[0]), m.Y(Q[1]), k ? 'rgba(96,165,250,.28)' : 'rgba(96,165,250,.7)', k ? 1 : 1.6); }); }
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => T(...p)); const det = A[0] * A[3] - A[1] * A[2]; x.fillStyle = det >= 0 ? 'rgba(251,191,36,.3)' : 'rgba(248,113,113,.3)'; x.beginPath(); sq.forEach(([p, q], i) => i ? x.lineTo(m.X(p), m.Y(q)) : x.moveTo(m.X(p), m.Y(q))); x.fill();
    vArrow(x, m.X(0), m.Y(0), m.X(A[0]), m.Y(A[2]), VC.d, 2.8, 'î'); vArrow(x, m.X(0), m.Y(0), m.X(A[1]), m.Y(A[3]), VC.c, 2.8, 'ĵ'); if (st.run && s < 1) st.dirty = 1;
    st._r = { det: a * d - b * cc, tr: a + d }; },
  read: st => `det = ad − bc = <b>${fx(st._r.det, 3)}</b> → areas scale by |det|${st._r.det < 0 ? ', orientation flips' : ''}${Math.abs(st._r.det) < 1e-6 ? ' — <b>singular</b>: the plane collapses onto a line, no inverse' : ` · A⁻¹ exists (adj A / det A)`} · trace = ${fx(st._r.tr)}`, hint: 'Replay animates the grid from the identity to your matrix.' };

VZ.linsys = { t: 'Two linear equations: one, none or infinitely many', d: 'Lines intersect (unique), are parallel (none) or coincide (infinite)', still: true,
  p: [{ id: 'a1', l: 'a₁', min: -3, max: 3, v: 1, s: .1 }, { id: 'b1', l: 'b₁', min: -3, max: 3, v: 1, s: .1 }, { id: 'c1', l: 'c₁', min: -5, max: 5, v: 2, s: .1 }, { id: 'a2', l: 'a₂', min: -3, max: 3, v: 1, s: .1 }, { id: 'b2', l: 'b₂', min: -3, max: 3, v: -1, s: .1 }, { id: 'c2', l: 'c₂', min: -5, max: 5, v: 0, s: .1 }],
  draw(c, st) { const { a1, b1, c1, a2, b2, c2 } = st.p; const m = vMap(c, -5, 5, -4, 4, { eq: true }).grid(1).axes('x', 'y', 2); const line = (a, b, cc, col) => { if (Math.abs(b) > 1e-9) m.plot(x => (cc - a * x) / b, col, 2.6); else if (Math.abs(a) > 1e-9) vLine(c.x, m.X(cc / a), m.Y(-4), m.X(cc / a), m.Y(4), col, 2.6); };
    line(a1, b1, c1, VC.a); line(a2, b2, c2, VC.c); const D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1; if (Math.abs(D) > 1e-9) m.pt(Dx / D, Dy / D, VC.b, 6, `(${fx(Dx / D)}, ${fx(Dy / D)})`); st._r = { D, Dx, Dy }; },
  read: st => Math.abs(st._r.D) > 1e-9 ? `Δ = <b>${fx(st._r.D)}</b> ≠ 0 → unique solution (Cramer: x = Δx/Δ, y = Δy/Δ)` : (Math.abs(st._r.Dx) < 1e-9 && Math.abs(st._r.Dy) < 1e-9 ? 'Δ = Δx = Δy = 0 → the lines coincide: infinitely many solutions' : 'Δ = 0 but Δx or Δy ≠ 0 → parallel lines: no solution (inconsistent)') };

VZ.vec2 = { t: 'Vector addition, dot & cross', d: 'Drag the tips of a and b: parallelogram, projection, a·b and |a × b|', still: true,
  init(st) { st.a = [3, 1]; st.b = [1, 2.5]; }, drag(st, X, Y, ph) { const m = st._m; if (!m) return; const P = [m.ix(X), m.iy(Y)]; if (ph === 'down') st.sel = Math.hypot(P[0] - st.a[0], P[1] - st.a[1]) < Math.hypot(P[0] - st.b[0], P[1] - st.b[1]) ? 'a' : 'b'; if (ph === 'move' && st.sel) st[st.sel] = P; if (ph === 'up') st.sel = null; },
  draw(c, st) { const m = st._m = vMap(c, -1.5, 6, -1.5, 4.5, { eq: true }).grid(1).axes('x', 'y', 1); const x = c.x, [ax, ay] = st.a, [bx, by] = st.b; const dot = ax * bx + ay * by, cr = ax * by - ay * bx, la = Math.hypot(ax, ay);
    x.fillStyle = 'rgba(167,139,250,.15)'; x.beginPath(); [[0, 0], [ax, ay], [ax + bx, ay + by], [bx, by]].forEach(([p, q], i) => i ? x.lineTo(m.X(p), m.Y(q)) : x.moveTo(m.X(p), m.Y(q))); x.fill();
    vLine(x, m.X(ax), m.Y(ay), m.X(ax + bx), m.Y(ay + by), 'rgba(244,114,182,.4)', 1.4, [4, 4]); vLine(x, m.X(bx), m.Y(by), m.X(ax + bx), m.Y(ay + by), 'rgba(34,211,238,.4)', 1.4, [4, 4]);
    const pr = dot / (la * la); vLine(x, m.X(bx), m.Y(by), m.X(ax * pr), m.Y(ay * pr), VC.m, 1, [3, 3]); vLine(x, m.X(0), m.Y(0), m.X(ax * pr), m.Y(ay * pr), VC.b, 4);
    vArrow(x, m.X(0), m.Y(0), m.X(ax), m.Y(ay), VC.a, 2.8, 'a'); vArrow(x, m.X(0), m.Y(0), m.X(bx), m.Y(by), VC.c, 2.8, 'b'); vArrow(x, m.X(0), m.Y(0), m.X(ax + bx), m.Y(ay + by), VC.d, 2.4, 'a+b');
    st._r = { dot, cr, ang: Math.acos(clamp(dot / (la * Math.hypot(bx, by)), -1, 1)) / D2R, proj: dot / la }; },
  read: st => `a·b = <b>${fx(st._r.dot)}</b> · θ = <b>${fx(st._r.ang, 1)}°</b> · projection of b on a = ${fx(st._r.proj)} (yellow) · |a × b| = parallelogram area = <b>${fx(Math.abs(st._r.cr))}</b>${Math.abs(st._r.dot) < .05 ? ' · a ⟂ b' : ''}`, hint: 'Drag the arrow tips.' };

const P3 = (st, c) => { const yaw = st.yaw ?? .7, pit = st.pit ?? .45, S = Math.min(c.w, c.h) * .16, cx = c.w / 2, cy = c.h * .55; return ([x, y, z]) => { const X = x * Math.cos(yaw) - y * Math.sin(yaw), Y = x * Math.sin(yaw) + y * Math.cos(yaw); return [cx + X * S, cy - (z * Math.cos(pit) - Y * Math.sin(pit)) * S]; }; };
const drag3 = (st, X, Y, ph) => { if (ph === 'down') st.d0 = [X, Y, st.yaw ?? .7, st.pit ?? .45]; if (ph === 'move' && st.d0) { st.yaw = st.d0[2] + (X - st.d0[0]) * .01; st.pit = clamp(st.d0[3] + (Y - st.d0[1]) * .01, -1.4, 1.4); } if (ph === 'up') st.d0 = null; };
const axes3 = (x, pj) => { [[[2.6, 0, 0], 'x'], [[0, 2.6, 0], 'y'], [[0, 0, 2.6], 'z']].forEach(([p, l]) => { const o = pj([0, 0, 0]), q = pj(p); vArrow(x, ...o, ...q, VC.m, 1.4); vMath(x, l, q[0] + 4, q[1] - 4, VC.m, 13); }); };
VZ.vec3 = { t: 'Cross product in 3D', d: 'a × b is perpendicular to both — right-hand rule; drag to rotate', still: true, h: 300,
  p: [{ id: 'ax', l: 'a = (aₓ, 1, 0.5): aₓ', min: -2, max: 2, v: 1.5, s: .1 }, { id: 'bz', l: 'b = (0, 1.5, b_z): b_z', min: -2, max: 2, v: .5, s: .1 }], drag: drag3,
  draw(c, st) { const x = c.x, pj = P3(st, c); if (!st.d0 && st.run) st.yaw = (st.yaw ?? .7) + .004; st.dirty = 1; axes3(x, pj); const a = [st.p.ax, 1, .5], b = [0, 1.5, st.p.bz]; const cr = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const o = pj([0, 0, 0]); x.fillStyle = 'rgba(167,139,250,.18)'; x.beginPath(); [[0, 0, 0], a, [a[0] + b[0], a[1] + b[1], a[2] + b[2]], b].forEach((p, i) => { const q = pj(p); i ? x.lineTo(...q) : x.moveTo(...q); }); x.fill();
    vArrow(x, ...o, ...pj(a), VC.a, 2.8, 'a'); vArrow(x, ...o, ...pj(b), VC.c, 2.8, 'b'); vArrow(x, ...o, ...pj(cr), VC.b, 3, 'a×b'); st._r = { cr, ar: Math.hypot(...cr) }; },
  read: st => `a × b = (${st._r.cr.map(v => fx(v)).join(', ')}) · |a × b| = area of the parallelogram = <b>${fx(st._r.ar)}</b> · b × a = −(a × b) · scalar triple product [a b c] = volume`, hint: 'Drag the canvas to rotate the view.' };

VZ.plane3 = { t: 'Line meets plane (3D)', d: 'Plane x + y + z = d and a line through a point — find where they meet', still: true, h: 300,
  p: [{ id: 'd', l: 'Plane: x + y + z = d', min: -1, max: 3, v: 1.5, s: .1 }, { id: 'l', l: 'Line direction tilt', min: -1, max: 1, v: .3, s: .05 }], drag: drag3,
  draw(c, st) { const x = c.x, pj = P3(st, c); if (!st.d0 && st.run) st.yaw = (st.yaw ?? .7) + .003; st.dirty = 1; const { d, l } = st.p; axes3(x, pj);
    const corners = [[-1.5, -1.5], [2.5, -1.5], [2.5, 2.5], [-1.5, 2.5]].map(([u, v]) => [u, v, d - u - v]); x.fillStyle = 'rgba(52,211,153,.14)'; x.strokeStyle = 'rgba(52,211,153,.6)'; x.beginPath(); corners.forEach((p, i) => { const q = pj(p); i ? x.lineTo(...q) : x.moveTo(...q); }); x.closePath(); x.fill(); x.stroke();
    const A = [-1, -1, -1], dir = [1, l, 1 - l]; const den = dir[0] + dir[1] + dir[2]; const t = (d - (A[0] + A[1] + A[2])) / den; const P = A.map((v, i) => v + t * dir[i]);
    vLine(x, ...pj(A.map((v, i) => v - dir[i])), ...pj(A.map((v, i) => v + dir[i] * (t + 1.2))), VC.b, 2.4); vCirc(x, ...pj(A), 4, null, VC.a); const q = pj(P); x.save(); vGlow(x, VC.c, 14); vCirc(x, ...q, 6, null, VC.c); x.restore();
    const n = [1, 1, 1].map(v => v / Math.sqrt(3)); vArrow(x, ...q, ...pj(P.map((v, i) => v + n[i] * 1.1)), VC.e, 2, 'n̂'); st._r = { P, dist: Math.abs(A[0] + A[1] + A[2] - d) / Math.sqrt(3), ang: Math.asin(Math.abs(den) / (Math.sqrt(3) * Math.hypot(...dir))) / D2R }; },
  read: st => `meets at (${st._r.P.map(v => fx(v)).join(', ')}) · distance of A(−1,−1,−1) from the plane = |ax₀+by₀+cz₀−d|/√(a²+b²+c²) = <b>${fx(st._r.dist)}</b> · angle line–plane = <b>${fx(st._r.ang, 1)}°</b>`, hint: 'Drag to rotate.' };

VZ.sline = { t: 'Straight line: slope, intercepts, distance', d: 'Drag the point P — perpendicular distance to the line updates', still: true,
  p: [{ id: 'm', l: 'Slope m', min: -4, max: 4, v: .6, s: .05 }, { id: 'c', l: 'Intercept c', min: -4, max: 4, v: 1, s: .1 }],
  init(st) { st.P = [2.5, -1.5]; }, drag(st, X, Y, ph) { if (ph !== 'up' && st._m) st.P = [st._m.ix(X), st._m.iy(Y)]; },
  draw(c, st) { const { m: k } = st.p, cc = st.p.c; const m = st._m = vMap(c, -5, 5, -4, 4, { eq: true }).grid(1).axes('x', 'y', 2); m.plot(x => k * x + cc, VC.a, 2.8); const [px, py] = st.P; const t = (px + k * (py - cc)) / (1 + k * k); const F = [t, k * t + cc];
    vLine(c.x, m.X(px), m.Y(py), m.X(F[0]), m.Y(F[1]), VC.b, 2, [4, 3]); m.pt(px, py, VC.c, 6, 'P'); m.pt(F[0], F[1], VC.b, 4, 'foot'); m.pt(0, cc, VC.d, 4); if (Math.abs(k) > 1e-6) m.pt(-cc / k, 0, VC.d, 4);
    c.x.strokeStyle = VC.m; c.x.beginPath(); const x0 = Math.abs(k) > 1e-6 ? -cc / k : 0; c.x.arc(m.X(x0), m.Y(0), 22, 0, -Math.atan(k), k > 0); c.x.stroke(); st._r = { d: Math.abs(k * px - py + cc) / Math.sqrt(1 + k * k), th: Math.atan(k) / D2R, F }; },
  read: st => `y = ${fx(st.p.m)}x + ${fx(st.p.c)} · inclination θ = tan⁻¹m = <b>${fx(st._r.th, 1)}°</b> · distance from P = |ax₁ + by₁ + c|/√(a² + b²) = <b>${fx(st._r.d, 3)}</b> · foot (${fx(st._r.F[0])}, ${fx(st._r.F[1])})`, hint: 'Drag P anywhere.' };

VZ.pairlines = { t: 'Pair of lines ax² + 2hxy + by² = 0', d: 'Angle between them: tan θ = 2√(h² − ab)/|a + b|', still: true,
  p: [{ id: 'a', l: 'a', min: -3, max: 3, v: 1, s: .1 }, { id: 'h', l: 'h', min: -3, max: 3, v: 1.5, s: .1 }, { id: 'b', l: 'b', min: -3, max: 3, v: -1, s: .1 }],
  draw(c, st) { const { a, h, b } = st.p; const m = vMap(c, -4, 4, -3.2, 3.2, { eq: true }).grid(1).axes('x', 'y', 2); const D = h * h - a * b;
    if (D >= 0 && Math.abs(b) > 1e-6) { [(-h + Math.sqrt(D)) / b, (-h - Math.sqrt(D)) / b].forEach((k, i) => m.plot(x => k * x, i ? VC.c : VC.a, 2.6)); } else if (D >= 0) { vLine(c.x, m.X(0), m.Y(-3.2), m.X(0), m.Y(3.2), VC.a, 2.6); if (Math.abs(h) > 1e-6) m.plot(x => -a / (2 * h) * x, VC.c, 2.6); }
    const th = Math.abs(a + b) < 1e-9 ? 90 : Math.atan(2 * Math.sqrt(Math.max(0, D)) / Math.abs(a + b)) / D2R; st._r = { D, th, perp: Math.abs(a + b) < 1e-9, coin: Math.abs(D) < 1e-9 }; },
  read: st => st._r.D < 0 ? 'h² < ab → only the origin: lines are imaginary' : `θ = <b>${fx(st._r.th, 1)}°</b>${st._r.perp ? ' — a + b = 0 → perpendicular' : ''}${st._r.coin ? ' — h² = ab → coincident lines' : ''} · bisectors: (x² − y²)/(a − b) = xy/h` };

VZ.circle = { t: 'Circle: tangents from an external point', d: 'Drag P: tangent length √S₁, chord of contact, power of the point', still: true,
  p: [{ id: 'r', l: 'Radius r', min: .5, max: 2.5, v: 1.6, s: .05 }],
  init(st) { st.P = [3.2, 1.6]; }, drag(st, X, Y, ph) { if (ph !== 'up' && st._m) st.P = [st._m.ix(X), st._m.iy(Y)]; },
  draw(c, st) { const r = st.p.r; const m = st._m = vMap(c, -4, 5, -3, 3, { eq: true }).grid(1).axes('x', 'y', 1); const x = c.x; vCirc(x, m.X(0), m.Y(0), r * m.sx, VC.a, 'rgba(34,211,238,.08)', 2.4); const [px, py] = st.P; const d2 = px * px + py * py, S1 = d2 - r * r;
    if (S1 > 0) { const d = Math.sqrt(d2), al = Math.acos(r / d), ph = Math.atan2(py, px); const T = [ph + al, ph - al].map(a => [r * Math.cos(a), r * Math.sin(a)]); T.forEach(([tx, ty]) => { vLine(x, m.X(px), m.Y(py), m.X(tx), m.Y(ty), VC.b, 2.2); vLine(x, m.X(0), m.Y(0), m.X(tx), m.Y(ty), VC.m, 1, [3, 3]); m.pt(tx, ty, VC.b, 4); }); vLine(x, m.X(T[0][0]), m.Y(T[0][1]), m.X(T[1][0]), m.Y(T[1][1]), VC.c, 2); }
    m.pt(px, py, VC.c, 6, 'P'); m.pt(0, 0, VC.m, 3); st._r = { S1 }; },
  read: st => st._r.S1 > 0 ? `S₁ = x₁² + y₁² − r² = ${fx(st._r.S1)} → tangent length = √S₁ = <b>${fx(Math.sqrt(st._r.S1), 3)}</b> · pink: chord of contact T = 0 (xx₁ + yy₁ = r²)` : st._r.S1 < 0 ? 'P is inside the circle (S₁ < 0): no real tangents' : 'P on the circle: one tangent, xx₁ + yy₁ = r²', hint: 'Drag P outside the circle.' };

const conicPt = (st, k) => st.u = (st.u || 0) + k;
VZ.parabola = { t: 'Parabola: focus–directrix', d: 'Every point is equidistant from the focus and the directrix — PS = PM',
  p: [{ id: 'a', l: 'a in y² = 4ax', min: .3, max: 2, v: 1, s: .05 }],
  draw(c, st) { const a = st.p.a; const m = vMap(c, -3, 6, -4.2, 4.2, { eq: true }).grid(1).axes('x', 'y', 1); const x = c.x; x.save(); x.strokeStyle = VC.a; x.lineWidth = 2.8; x.beginPath(); for (let t = -2.2; t <= 2.2; t += .02) { const X = a * t * t, Y = 2 * a * t; t > -2.2 ? x.lineTo(m.X(X), m.Y(Y)) : x.moveTo(m.X(X), m.Y(Y)); } x.stroke(); x.restore();
    vLine(x, m.X(-a), m.Y(-4.2), m.X(-a), m.Y(4.2), VC.c, 2); vText(x, 'x = −a', m.X(-a) - 4, m.Y(3.9), VC.c, 11, 'right'); const t = 1.8 * Math.sin(st.t * .6); const P = [a * t * t, 2 * a * t];
    vLine(x, m.X(P[0]), m.Y(P[1]), m.X(a), m.Y(0), VC.b, 2); vLine(x, m.X(P[0]), m.Y(P[1]), m.X(-a), m.Y(P[1]), VC.b, 2, [4, 3]); m.pt(a, 0, VC.r, 5, 'S'); m.pt(P[0], P[1], '#fff', 5, 'P'); m.pt(-a, P[1], VC.c, 4, 'M');
    vLine(x, m.X(a), m.Y(2 * a), m.X(a), m.Y(-2 * a), VC.d, 1.6); m.plot(X => (X + a * t * t) / t, 'rgba(167,139,250,.6)', 1.4, -3, 6); st._r = { d: P[0] + a, t }; },
  read: st => `PS = PM = x + a = <b>${fx(st._r.d, 3)}</b> · latus rectum 4a = ${fx(4 * st.p.a)} (green) · parametric (at², 2at), t = ${fx(st._r.t)} · violet: tangent ty = x + at²` };

VZ.ellipse = { t: 'Ellipse: the string construction', d: 'PS + PS′ = 2a for every point — slide the eccentricity',
  p: [{ id: 'e', l: 'Eccentricity e', min: 0, max: .95, v: .6, s: .01 }, { id: 'a', l: 'a', min: 1.5, max: 3.5, v: 3, s: .1 }],
  draw(c, st) { const { e, a } = st.p, b = a * Math.sqrt(1 - e * e), ae = a * e; const m = vMap(c, -4.5, 4.5, -3.2, 3.2, { eq: true }).grid(1).axes('x', 'y', 1); const x = c.x; x.strokeStyle = VC.a; x.lineWidth = 2.8; x.beginPath(); x.ellipse(m.X(0), m.Y(0), a * m.sx, b * m.sx, 0, 0, TAU); x.stroke();
    const th = st.t * .7, P = [a * Math.cos(th), b * Math.sin(th)]; vLine(x, m.X(ae), m.Y(0), m.X(P[0]), m.Y(P[1]), VC.b, 2); vLine(x, m.X(-ae), m.Y(0), m.X(P[0]), m.Y(P[1]), VC.c, 2); m.pt(ae, 0, VC.r, 5, 'S'); m.pt(-ae, 0, VC.r, 5, "S′"); m.pt(P[0], P[1], '#fff', 5, 'P');
    if (e > .05) [a / e, -a / e].forEach(X => { if (Math.abs(X) < 4.5) vLine(x, m.X(X), m.Y(-3.2), m.X(X), m.Y(3.2), 'rgba(167,139,250,.5)', 1.4, [4, 4]); }); st._r = { s1: Math.hypot(P[0] - ae, P[1]), s2: Math.hypot(P[0] + ae, P[1]), b }; },
  read: st => `PS + PS′ = ${fx(st._r.s1)} + ${fx(st._r.s2)} = <b>${fx(st._r.s1 + st._r.s2)}</b> = 2a · b² = a²(1 − e²) → b = ${fx(st._r.b)} · latus rectum 2b²/a = ${fx(2 * st._r.b ** 2 / st.p.a)} · directrices x = ±a/e (violet)` };

VZ.hyperbola = { t: 'Hyperbola & its asymptotes', d: '|PS − PS′| = 2a; the curve hugs y = ±(b/a)x',
  p: [{ id: 'e', l: 'Eccentricity e', min: 1.05, max: 3, v: 1.5, s: .01 }, { id: 'a', l: 'a', min: .8, max: 2.5, v: 1.5, s: .1 }],
  draw(c, st) { const { e, a } = st.p, b = a * Math.sqrt(e * e - 1), ae = a * e; const m = vMap(c, -5, 5, -3.5, 3.5, { eq: true }).grid(1).axes('x', 'y', 1); const x = c.x;
    m.plot(X => b / a * X, 'rgba(167,139,250,.6)', 1.4); m.plot(X => -b / a * X, 'rgba(167,139,250,.6)', 1.4); [1, -1].forEach(s => { x.strokeStyle = VC.a; x.lineWidth = 2.8; x.beginPath(); for (let t = -2.2; t <= 2.2; t += .02) { const X = s * a * Math.cosh(t), Y = b * Math.sinh(t); t > -2.2 ? x.lineTo(m.X(X), m.Y(Y)) : x.moveTo(m.X(X), m.Y(Y)); } x.stroke(); });
    const t = 1.6 * Math.sin(st.t * .6), P = [a * Math.cosh(t), b * Math.sinh(t)]; vLine(x, m.X(ae), m.Y(0), m.X(P[0]), m.Y(P[1]), VC.b, 2); vLine(x, m.X(-ae), m.Y(0), m.X(P[0]), m.Y(P[1]), VC.c, 2); m.pt(ae, 0, VC.r, 5, 'S'); m.pt(-ae, 0, VC.r, 5, "S′"); m.pt(P[0], P[1], '#fff', 5, 'P');
    st._r = { s1: Math.hypot(P[0] - ae, P[1]), s2: Math.hypot(P[0] + ae, P[1]), b }; },
  read: st => `|PS′ − PS| = <b>${fx(Math.abs(st._r.s2 - st._r.s1))}</b> = 2a · b² = a²(e² − 1) → b = ${fx(st._r.b)} · asymptotes y = ±(b/a)x${Math.abs(st._r.b - st.p.a) < .05 ? ' · rectangular hyperbola (e = √2)' : ''}` };

VZ.conics = { t: 'One equation, every conic', d: 'r = l/(1 + e cos θ): slide e from circle to ellipse to parabola to hyperbola', still: true,
  p: [{ id: 'e', l: 'Eccentricity e', min: 0, max: 2.2, v: .7, s: .01 }],
  draw(c, st) { const e = st.p.e; const m = vMap(c, -6, 4, -4, 4, { eq: true }).grid(1).axes('x', 'y', 2); const x = c.x; x.strokeStyle = e < 1 ? VC.a : Math.abs(e - 1) < .02 ? VC.b : VC.c; x.lineWidth = 3; x.beginPath(); let pen = false;
    for (let th = -Math.PI; th <= Math.PI; th += .005) { const den = 1 + e * Math.cos(th); if (den <= .02) { pen = false; continue; } const r = 1.6 / den, X = r * Math.cos(th), Y = r * Math.sin(th); if (Math.abs(X) > 8 || Math.abs(Y) > 8) { pen = false; continue; } pen ? x.lineTo(m.X(X), m.Y(Y)) : x.moveTo(m.X(X), m.Y(Y)); pen = true; } x.stroke(); m.pt(0, 0, VC.r, 5, 'focus');
    if (e > .02) vLine(x, m.X(1.6 / e), m.Y(-4), m.X(1.6 / e), m.Y(4), 'rgba(167,139,250,.6)', 1.4, [4, 4]); },
  read: st => `e = ${fx(st.p.e)} → <b>${st.p.e < .01 ? 'circle' : st.p.e < .995 ? 'ellipse' : st.p.e < 1.005 ? 'parabola' : 'hyperbola'}</b> · every conic: distance to focus = e × distance to directrix (violet)` };

VZ.inverse = { t: 'f and f⁻¹ are mirror images in y = x', d: 'Reflect the graph in the line y = x', still: true,
  o: [{ id: 'f', v: 'exp', c: [['exp', 'eˣ ↔ ln x'], ['sin', 'sin x ↔ sin⁻¹x'], ['tan', 'tan x ↔ tan⁻¹x'], ['cube', 'x³ ↔ ∛x']] }],
  draw(c, st) { const f = st.p.f; const F = { exp: Math.exp, sin: Math.sin, tan: Math.tan, cube: x => x ** 3 }[f], G = { exp: Math.log, sin: Math.asin, tan: Math.atan, cube: Math.cbrt }[f], dom = { exp: [-3, 1.6], sin: [-Math.PI / 2, Math.PI / 2], tan: [-1.45, 1.45], cube: [-1.6, 1.6] }[f];
    const m = vMap(c, -3.5, 3.5, -3.5, 3.5, { eq: true }).grid(1).axes('x', 'y', 1); m.plot(x => x, 'rgba(255,255,255,.3)', 1.2); m.plot(F, VC.a, 2.8, ...dom); m.plot(G, VC.c, 2.8);
    const t = dom[0] + (dom[1] - dom[0]) * (.5 + .5 * Math.sin(st.t * .6)); const P = [t, F(t)]; vLine(c.x, m.X(P[0]), m.Y(P[1]), m.X(P[1]), m.Y(P[0]), VC.b, 1.4, [4, 3]); m.pt(P[0], P[1], VC.a, 5); m.pt(P[1], P[0], VC.c, 5); if (st.run) st.dirty = 1; },
  read: st => ({ exp: 'Principal values aren\'t needed here — eˣ is one-one on ℝ; ln x has domain (0, ∞)', sin: 'sin⁻¹: domain [−1, 1], range [−π/2, π/2] (principal branch)', tan: 'tan⁻¹: domain ℝ, range (−π/2, π/2); horizontal asymptotes y = ±π/2', cube: 'x³ is one-one and onto ℝ, so its inverse ∛x exists everywhere' })[st.p.f] };

/* ===== Experimental Physics ===== */
VZ.vernier = { t: 'Vernier calipers & screw gauge', d: 'Main scale + coinciding division − zero error → exact reading', still: true,
  o: [{ id: 'tool', v: 'vc', c: [['vc', 'Vernier (LC 0.1 mm)'], ['sg', 'Screw gauge (LC 0.01 mm)']] }],
  p: [{ id: 'L', l: 'True length', min: 1.0, max: 24.5, v: 12.4, s: 0.05, u: 'mm' }, { id: 'ze', l: 'Zero error', min: -0.3, max: 0.3, v: 0.0, s: 0.02, u: 'mm' }],
  draw(c, st) {
    const x = c.x, w = c.w, h = c.h, { tool, L, ze } = st.p;
    const raw = L + ze;
    if (tool === 'vc') {
      const lc = 0.1, msr = Math.floor(raw + 1e-6), vsd = Math.round(((raw - msr) / lc) + 1e-6) % 10;
      const start = Math.max(0, msr - 4), pxPerMm = Math.min(24, (w - 80) / 18), ox = 40, yM = h * 0.42;
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(ox - 10, yM - 42, w - 60, 42);
      vLine(x, ox - 10, yM, w - 30, yM, VC.t, 1.5);
      for (let mm = start; mm <= start + 18; mm++) {
        const px = ox + (mm - start) * pxPerMm, big = mm % 10 === 0, mid = mm % 5 === 0;
        vLine(x, px, yM, px, yM - (big ? 22 : mid ? 16 : 10), VC.t, big ? 1.8 : 1.1);
        if (big || mm % 5 === 0) vText(x, String(mm), px, yM - 26, VC.m, 10, 'center');
      }
      const vOx = ox + (raw - start) * pxPerMm;
      x.fillStyle = 'rgba(34,211,238,0.12)'; x.fillRect(vOx - 4, yM + 2, 9 * pxPerMm + 18, 44);
      vLine(x, vOx - 4, yM + 2, vOx + 9 * pxPerMm + 14, yM + 2, VC.a, 1.5);
      for (let v = 0; v <= 10; v++) {
        const px = vOx + v * 0.9 * pxPerMm, hit = v === vsd;
        vLine(x, px, yM + 2, px, yM + (hit ? 26 : 16), hit ? VC.b : VC.a, hit ? 2.4 : 1.2);
        if (v % 2 === 0 || hit) vText(x, String(v), px, yM + 36, hit ? VC.b : VC.m, 10, 'center', hit ? '700' : '');
      }
      vArrow(x, ox, yM + 64, vOx, yM + 64, VC.d, 1.8); vText(x, `Measured = ${fx(raw, 2)} mm`, (ox + vOx) / 2, yM + 80, VC.d, 11, 'center');
      vText(x, `Coinciding VSD = ${vsd}`, vOx + 4.5 * pxPerMm, yM + 58, VC.b, 11, 'center');
      st._r = { tool: 'vc', msr, vsd, lc, raw, ze, corr: L };
    } else {
      const pitch = 0.5, lc = 0.01, psr = Math.floor(raw / pitch + 1e-6) * pitch;
      const csd = Math.round(((raw - psr) / lc) + 1e-6) % 50;
      const ox = 46, cy = h * 0.48, pxPerMm = 14;
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(ox, cy - 26, w * 0.45, 52);
      vLine(x, ox, cy, ox + w * 0.45, cy, VC.t, 1.6);
      for (let k = 0; k <= 30; k++) {
        const mm = k * 0.5, px = ox + mm * pxPerMm;
        if (px > ox + w * 0.43) break;
        const up = k % 2 === 0;
        vLine(x, px, cy, px, cy + (up ? -14 : 12), VC.m, 1.2);
        if (up && mm % 5 === 0) vText(x, String(mm), px, cy - 19, VC.m, 10, 'center');
      }
      const thX = ox + Math.min(raw, 20) * pxPerMm;
      x.fillStyle = 'rgba(34,211,238,0.14)'; x.fillRect(thX, cy - 42, 74, 84);
      vLine(x, thX, cy - 42, thX, cy + 42, VC.a, 2);
      for (let d = -8; d <= 8; d++) {
        const val = (csd + d + 50) % 50, py = cy - d * 4.5, hit = d === 0;
        vLine(x, thX, py, thX + (hit ? 28 : 16), py, hit ? VC.b : VC.a, hit ? 2.2 : 1.1);
        if (val % 5 === 0 || hit) vText(x, String(val), thX + 34, py + 4, hit ? VC.b : VC.m, 10, 'left');
      }
      vText(x, `Reference line → ${csd}`, thX + 82, cy + 4, VC.b, 11, 'left');
      st._r = { tool: 'sg', msr: psr, vsd: csd, lc, raw, ze, corr: L };
    }
  },
  read: st => { const r = st._r || { tool: 'vc', msr: 12, vsd: 4, lc: 0.1, raw: 12.4, ze: 0, corr: 12.4 };
    const lbl = r.tool === 'vc' ? 'MSR + VSD×LC' : 'PSR + CSD×LC';
    return `${lbl} = <b>${fx(r.msr, 2)} + ${r.vsd}×${r.lc} = ${fx(r.raw, 2)} mm</b> | True = ${fx(r.raw, 2)} − (${fx(r.ze, 2)}) = <b>${fx(r.corr, 2)} mm</b>`; } };

/* ===== Chemistry ===== */
VZ.stoich = { t: 'Stoichiometry & limiting reagent', d: 'Reactant moles → limiting reagent, excess remaining & product yield',
  o: [{ id: 'rxn', v: 'nh3', c: [['nh3', 'N₂ + 3H₂ → 2NH₃'], ['h2o', '2H₂ + O₂ → 2H₂O'], ['ch4', 'CH₄ + 2O₂ → CO₂ + 2H₂O']] }],
  p: [{ id: 'na', l: 'Moles A', min: 0.5, max: 8, v: 3, s: 0.5, u: 'mol' }, { id: 'nb', l: 'Moles B', min: 0.5, max: 12, v: 6, s: 0.5, u: 'mol' }],
  draw(c, st) {
    const cfg = {
      nh3: { A: 'N₂', B: 'H₂', P: 'NH₃', a: 1, b: 3, p: 2 },
      h2o: { A: 'H₂', B: 'O₂', P: 'H₂O', a: 2, b: 1, p: 2 },
      ch4: { A: 'CH₄', B: 'O₂', P: 'CO₂', a: 1, b: 2, p: 1 },
    }[st.p.rxn];
    const { na, nb } = st.p;
    const ext = Math.min(na / cfg.a, nb / cfg.b);
    const prog = st.run ? Math.min(1, (st.t % 4) / 2.6) : 1;
    const usedA = ext * cfg.a * prog, usedB = ext * cfg.b * prog, madeP = ext * cfg.p * prog;
    const maxM = Math.max(na, nb, ext * cfg.p, 1);
    const x = c.x, w = c.w, h = c.h;
    vBars(x, [
      { l: `${cfg.A} left (${fx(na - usedA, 2)})`, v: (na - usedA) / maxM, c: na / cfg.a <= nb / cfg.b ? VC.r : VC.a },
      { l: `${cfg.B} left (${fx(nb - usedB, 2)})`, v: (nb - usedB) / maxM, c: nb / cfg.b < na / cfg.a ? VC.r : VC.b },
      { l: `${cfg.P} formed (${fx(madeP, 2)})`, v: madeP / maxM, c: VC.d },
    ], 48, h - 38, w - 96, h - 84);
    const lr = na / cfg.a < nb / cfg.b ? cfg.A : nb / cfg.b < na / cfg.a ? cfg.B : 'Stoichiometric';
    vText(x, `Limiting reagent: ${lr}  |  Extent ξ = ${fx(ext, 2)} mol`, w / 2, 24, VC.t, 13, 'center', '700');
    st._r = { lr, ext, remA: na - ext * cfg.a, remB: nb - ext * cfg.b, prod: ext * cfg.p, cfg };
  },
  read: st => { const r = st._r; if (!r) return '';
    return `LR: <b>${r.lr}</b> | ${r.cfg.P} = <b>${fx(r.prod, 2)} mol</b> | Excess: ${r.cfg.A}=${fx(r.remA, 2)}, ${r.cfg.B}=${fx(r.remB, 2)} mol`; } };

VZ.orbital = { t: 'Hydrogen orbitals & radial nodes', d: 'Radial probability 4πr²R²(r) & nodal planes for 1s, 2s, 2p, 3s, 3p, 3d', still: true,
  o: [{ id: 'orb', v: '2s', c: [['1s', '1s'], ['2s', '2s'], ['2p', '2p'], ['3s', '3s'], ['3p', '3p'], ['3d', '3d']] }],
  draw(c, st) {
    const o = st.p.orb, n = +o[0], l = { s: 0, p: 1, d: 2 }[o[1]];
    const radNodes = n - l - 1, angNodes = l;
    const R = r => {
      if (o === '1s') return 2 * Math.exp(-r);
      if (o === '2s') return (1 / Math.sqrt(8)) * (2 - r) * Math.exp(-r / 2);
      if (o === '2p') return (1 / Math.sqrt(24)) * r * Math.exp(-r / 2);
      if (o === '3s') return (2 / (81 * Math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3);
      if (o === '3p') return (4 / (81 * Math.sqrt(6))) * (6 - r) * r * Math.exp(-r / 3);
      return (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
    };
    const rMax = n === 1 ? 8 : n === 2 ? 16 : 26;
    let peak = 0; for (let r = 0; r <= rMax; r += 0.2) peak = Math.max(peak, r * r * R(r) ** 2);
    const m = vMap(c, 0, rMax, 0, peak * 1.18, { pl: 40, pb: 26 }).grid(rMax / 6, peak / 4).axes('r / a₀', '4πr²R²');
    m.plot(r => r * r * R(r) ** 2, VC.a, 2.6, 0, rMax, 240);
    // Mark radial nodes
    const nodes = { '1s': [], '2s': [2], '2p': [], '3s': [1.9, 7.1], '3p': [6], '3d': [] }[o];
    nodes.forEach(rn => { m.pt(rn, 0, VC.r, 5, `node ${fx(rn, 1)}a₀`); });
    vText(c.x, `${o}: n=${n}, l=${l} | Radial nodes=${radNodes}, Angular=${angNodes}`, c.w * 0.56, 22, VC.b, 12, 'center', '700');
    st._r = { o, n, l, radNodes, angNodes, total: n - 1 };
  },
  read: st => { const r = st._r || { o: '2s', radNodes: 1, angNodes: 0, total: 1 };
    return `<b>${r.o}</b>: Radial nodes (n−l−1) = <b>${r.radNodes}</b> | Angular nodes (l) = <b>${r.angNodes}</b> | Total (n−1) = <b>${r.total}</b>`; } };

VZ.enthalpy = { t: 'Gibbs free energy & spontaneity', d: 'ΔG = ΔH − TΔS across temperature T', still: true,
  p: [{ id: 'dH', l: 'ΔH', min: -120, max: 120, v: -60, s: 5, u: 'kJ' }, { id: 'dS', l: 'ΔS', min: -250, max: 250, v: -120, s: 10, u: 'J/K' }, { id: 'T', l: 'T', min: 100, max: 1000, v: 300, s: 25, u: 'K' }],
  draw(c, st) {
    const { dH, dS, T } = st.p, dG = dH - T * dS / 1000;
    const m = vMap(c, 0, 1100, -250, 250, { pl: 46, pb: 26 }).grid(200, 100).axes('T (K)', 'ΔG (kJ)', 200);
    m.plot(t => dH - t * dS / 1000, VC.a, 2.8, 0, 1050);
    m.pt(T, dG, dG < 0 ? VC.d : VC.r, 6, `ΔG=${fx(dG, 1)}`);
    if (Math.abs(dS) > 1e-6) {
      const Tc = (dH * 1000) / dS;
      if (Tc > 0 && Tc < 1050) m.pt(Tc, 0, VC.b, 5, `T_eq=${fx(Tc, 0)}K`);
    }
    vText(c.x, dG < 0 ? 'Spontaneous (ΔG < 0)' : dG > 0 ? 'Non-spontaneous (ΔG > 0)' : 'Equilibrium (ΔG = 0)', c.w * 0.65, 22, dG < 0 ? VC.d : VC.r, 12, 'center', '700');
    st._r = { dH, dS, T, dG };
  },
  read: st => { const r = st._r || { dH: -60, dS: -120, T: 300, dG: -24 };
    return `ΔG = ${r.dH} − ${r.T}×(${fx(r.dS / 1000, 3)}) = <b>${fx(r.dG, 2)} kJ/mol</b> (${r.dG < 0 ? 'Spontaneous' : 'Non-spontaneous'})`; } };

VZ.lechatelier = { t: 'Le Chatelier’s principle & Q vs K', d: 'Shift direction when T, P, or reactant concentration changes',
  o: [{ id: 'rxn', v: 'haber', c: [['haber', 'N₂+3H₂ ⇌ 2NH₃ (Exo)'], ['pcl5', 'PCl₅ ⇌ PCl₃+Cl₂ (Endo)']] }],
  p: [{ id: 'T', l: 'Temp T', min: 300, max: 900, v: 500, s: 25, u: 'K' }, { id: 'P', l: 'Pressure', min: 1, max: 20, v: 5, s: 1, u: 'atm' }],
  draw(c, st) {
    const isH = st.p.rxn === 'haber', { T, P } = st.p;
    // Haber: Δn = -2, exothermic -> high P & low T favor products
    // PCl5: Δn = +1, endothermic -> low P & high T favor products
    const K = isH ? Math.exp((500 - T) / 140) * 1.2 : Math.exp((T - 500) / 140) * 1.2;
    const yieldFrac = isH ? clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(P / 10), 0.08, 0.94)
                          : clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(5 / P), 0.08, 0.94);
    const x = c.x, w = c.w, h = c.h;
    const pulse = 1 + 0.03 * Math.sin(st.t * 3);
    vBars(x, [
      { l: `Reactants (${fx((1 - yieldFrac) * 100, 0)}%)`, v: (1 - yieldFrac) * pulse, c: VC.b },
      { l: `Products (${fx(yieldFrac * 100, 0)}%)`, v: yieldFrac * pulse, c: VC.d },
    ], 70, h - 42, w - 140, h - 92);
    vText(x, isH ? 'ΔH < 0, Δn_g = −2 → ↑P, ↓T shifts Forward' : 'ΔH > 0, Δn_g = +1 → ↓P, ↑T shifts Forward', w / 2, 24, VC.a, 12, 'center', '700');
    st._r = { yieldPct: yieldFrac * 100, K, isH };
  },
  read: st => { const r = st._r || { yieldPct: 50, K: 1.2, isH: true };
    return `Equilibrium yield = <b>${fx(r.yieldPct, 1)}%</b> | K_eq(T) ≈ <b>${fx(r.K, 2)}</b>`; } };

VZ.titration = { t: 'Acid–base titration & buffer pH', d: 'pH vs volume of base added — equivalence point & buffer zone', still: true,
  o: [{ id: 'typ', v: 'wa', c: [['sa', 'Strong Acid + NaOH'], ['wa', 'Weak Acid (CH₃COOH) + NaOH']] }],
  p: [{ id: 'V', l: 'Base V', min: 0, max: 50, v: 12.5, s: 0.5, u: 'mL' }, { id: 'pka', l: 'pK_a', min: 3.0, max: 6.5, v: 4.76, s: 0.1 }],
  draw(c, st) {
    const { typ, V, pka } = st.p, Va = 25, Ca = 0.1, Cb = 0.1;
    const pHAt = v => {
      if (typ === 'sa') {
        if (v < Va - 0.05) return -Math.log10((Ca * Va - Cb * v) / (Va + v));
        if (v > Va + 0.05) return 14 + Math.log10((Cb * v - Ca * Va) / (Va + v));
        return 7;
      } else {
        if (v <= 0.05) return 0.5 * (pka - Math.log10(Ca));
        if (v < Va - 0.05) return pka + Math.log10(v / (Va - v));
        if (Math.abs(v - Va) <= 0.05) { const Cs = (Ca * Va) / (Va + v); return 7 + 0.5 * (pka + Math.log10(Cs)); }
        return 14 + Math.log10((Cb * v - Ca * Va) / (Va + v));
      }
    };
    const m = vMap(c, 0, 50, 0, 14, { pl: 38, pb: 26 }).grid(10, 2).axes('V (mL)', 'pH', 10);
    m.plot(pHAt, VC.a, 2.8, 0, 50, 300);
    const curPH = pHAt(V);
    m.pt(V, curPH, VC.b, 6, `pH ${fx(curPH, 2)}`);
    m.pt(25, pHAt(25), VC.r, 5, 'Eq');
    if (typ === 'wa') m.pt(12.5, pka, VC.d, 5, 'Half-Eq (pH=pK_a)');
    st._r = { V, curPH, eqPH: pHAt(25), typ, pka };
  },
  read: st => { const r = st._r || { V: 12.5, curPH: 4.76, eqPH: 8.72, typ: 'wa' };
    return `At V = ${fx(r.V, 1)} mL: <b>pH = ${fx(r.curPH, 2)}</b> | Equivalence pH = <b>${fx(r.eqPH, 2)}</b>`; } };

VZ.raoult = { t: 'Raoult’s law & vapour pressure', d: 'Ideal vs positive/negative deviation on P–x diagram', still: true,
  o: [{ id: 'dev', v: 'ideal', c: [['ideal', 'Ideal'], ['pos', '+ Deviation'], ['neg', '− Deviation']] }],
  p: [{ id: 'xA', l: 'Mole frac x_A', min: 0, max: 1, v: 0.4, s: 0.05 }, { id: 'pA0', l: 'P°_A', min: 200, max: 800, v: 600, s: 25, u: 'mmHg' }, { id: 'pB0', l: 'P°_B', min: 100, max: 600, v: 300, s: 25, u: 'mmHg' }],
  draw(c, st) {
    const { dev, xA, pA0, pB0 } = st.p;
    const k = dev === 'pos' ? 0.35 : dev === 'neg' ? -0.35 : 0;
    const pMax = Math.max(pA0, pB0) * 1.25;
    const m = vMap(c, 0, 1, 0, pMax, { pl: 46, pb: 26 }).grid(0.2, pMax / 5).axes('x_A', 'P (mmHg)', 0.2);
    const fA = x => x * pA0 * (1 + k * (1 - x));
    const fB = x => (1 - x) * pB0 * (1 + k * x);
    m.plot(x => x * pA0 + (1 - x) * pB0, 'rgba(255,255,255,0.22)', 1.4, 0, 1);
    m.plot(fA, VC.a, 2, 0, 1); m.plot(fB, VC.c, 2, 0, 1); m.plot(x => fA(x) + fB(x), VC.b, 2.8, 0, 1);
    const pt = fA(xA) + fB(xA);
    m.pt(xA, pt, VC.d, 6, `P_tot=${fx(pt, 0)}`);
    st._r = { pA: fA(xA), pB: fB(xA), pt, yA: fA(xA) / Math.max(pt, 1e-6) };
  },
  read: st => { const r = st._r || { pA: 240, pB: 180, pt: 420, yA: 0.57 };
    return `P_A = ${fx(r.pA, 1)}, P_B = ${fx(r.pB, 1)} → <b>P_total = ${fx(r.pt, 1)} mmHg</b> | Vapour y_A = <b>${fx(r.yA, 2)}</b>`; } };

VZ.galvanic = { t: 'Galvanic cell & Nernst equation', d: 'Electron flow, salt bridge & live E_cell = E° − (0.0591/n) log Q',
  o: [{ id: 'cell', v: 'daniell', c: [['daniell', 'Zn | Zn²⁺ || Cu²⁺ | Cu (1.10 V)'], ['feag', 'Fe | Fe²⁺ || Ag⁺ | Ag (1.24 V)']] }],
  p: [{ id: 'ca', l: '[Anode M²⁺]', min: 0.01, max: 2.0, v: 0.1, s: 0.05, u: 'M' }, { id: 'cc', l: '[Cathode]', min: 0.01, max: 2.0, v: 1.0, s: 0.05, u: 'M' }],
  draw(c, st) {
    const x = c.x, w = c.w, h = c.h, { cell, ca, cc } = st.p;
    const isD = cell === 'daniell', E0 = isD ? 1.10 : 1.24, n = 2;
    const Q = isD ? ca / cc : ca / (cc * cc);
    const E = E0 - (0.0591 / n) * Math.log10(Math.max(Q, 1e-6));
    const bW = w * 0.28, bH = h * 0.52, yB = h * 0.34, lx = w * 0.14, rx = w * 0.58;
    // Beakers
    [lx, rx].forEach((bx, idx) => {
      x.fillStyle = idx ? 'rgba(34,211,238,0.14)' : 'rgba(251,191,36,0.10)';
      x.fillRect(bx, yB + 16, bW, bH - 16);
      x.strokeStyle = VC.m; x.lineWidth = 1.6; x.strokeRect(bx, yB, bW, bH);
      vBox(x, bx + bW / 2, yB + bH * 0.45, 18, bH * 0.72, 0, idx ? '#f97316' : '#94a3b8', VC.t, idx ? (isD ? 'Cu' : 'Ag') : (isD ? 'Zn' : 'Fe'));
    });
    // Salt bridge + wire
    x.strokeStyle = VC.e; x.lineWidth = 8; x.beginPath(); x.moveTo(lx + bW * 0.78, yB + 32); x.lineTo(lx + bW * 0.78, yB - 18); x.lineTo(rx + bW * 0.22, yB - 18); x.lineTo(rx + bW * 0.22, yB + 32); x.stroke();
    vLine(x, lx + bW / 2, yB - 4, lx + bW / 2, 26, VC.a, 2); vLine(x, lx + bW / 2, 26, rx + bW / 2, 26, VC.a, 2); vLine(x, rx + bW / 2, 26, rx + bW / 2, yB - 4, VC.a, 2);
    // Animated electrons
    const ex = lx + bW / 2 + ((st.t * 0.55) % 1) * (rx - lx);
    vGlow(x, VC.b, 10); vCirc(x, ex, 26, 5, null, VC.b); x.shadowBlur = 0;
    vText(x, `e⁻ →  (E = ${fx(E, 3)} V)`, w / 2, 16, VC.b, 12, 'center', '700');
    vText(x, `Anode (−)`, lx + bW / 2, yB + bH + 16, VC.m, 11, 'center');
    vText(x, `Cathode (+)`, rx + bW / 2, yB + bH + 16, VC.m, 11, 'center');
    st._r = { E, E0, Q, dG: -n * 96.485 * E };
  },
  read: st => { const r = st._r || { E: 1.13, E0: 1.10, Q: 0.1, dG: -218 };
    return `E° = ${fx(r.E0, 2)} V | Q = ${fx(r.Q, 3)} | <b>E_cell = ${fx(r.E, 3)} V</b> | ΔG = <b>${fx(r.dG, 1)} kJ/mol</b>`; } };

VZ.kinetics = { t: 'Reaction order & Arrhenius kinetics', d: 'Zero, 1st & 2nd order [A](t) decay + half-life t_{1/2}', still: true,
  o: [{ id: 'ord', v: '1', c: [['0', '0th Order'], ['1', '1st Order'], ['2', '2nd Order']] }],
  p: [{ id: 'A0', l: '[A]₀', min: 0.5, max: 2.0, v: 1.0, s: 0.1, u: 'M' }, { id: 'k', l: 'Rate k', min: 0.1, max: 1.5, v: 0.4, s: 0.05 }],
  draw(c, st) {
    const ord = +st.p.ord, { A0, k } = st.p;
    const f = t => ord === 0 ? Math.max(0, A0 - k * t) : ord === 1 ? A0 * Math.exp(-k * t) : A0 / (1 + k * A0 * t);
    const tHalf = ord === 0 ? A0 / (2 * k) : ord === 1 ? Math.LN2 / k : 1 / (k * A0);
    const tMax = Math.max(6, tHalf * 3.2);
    const m = vMap(c, 0, tMax, 0, A0 * 1.15, { pl: 40, pb: 26 }).grid(tMax / 6, A0 / 4).axes('t (s)', '[A] (M)');
    m.plot(f, VC.a, 2.8, 0, tMax, 240);
    m.pt(tHalf, A0 / 2, VC.b, 6, `t₁/₂ = ${fx(tHalf, 2)}s`);
    vLine(c.x, m.X(tHalf), m.Y(0), m.X(tHalf), m.Y(A0 / 2), VC.b, 1.2, [4, 4]);
    st._r = { ord, tHalf, r0: k * A0 ** ord };
  },
  read: st => { const r = st._r || { ord: 1, tHalf: 1.73, r0: 0.4 };
    const eq = r.ord === 0 ? '[A]₀/(2k)' : r.ord === 1 ? '0.693/k' : '1/(k[A]₀)';
    return `Order ${r.ord}: t₁/₂ = ${eq} = <b>${fx(r.tHalf, 2)} s</b> | Initial rate = <b>${fx(r.r0, 2)} M/s</b>`; } };

VZ.periodic = { t: 'Periodic trends & JEE anomalies', d: 'Period 2 (Li → Ne) & Period 3 (Na → Ar) with Be/B and N/O dips', still: true,
  o: [{ id: 'prop', v: 'ie', c: [['ie', 'Ionisation IE₁ (kJ/mol)'], ['rad', 'Covalent Radius (pm)'], ['en', 'Pauling EN']] },
      { id: 'per', v: '2', c: [['2', 'Period 2'], ['3', 'Period 3']] }],
  draw(c, st) {
    const els = st.p.per === '2' ? ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'] : ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
    const data = {
      ie:  st.p.per === '2' ? [520, 899, 801, 1086, 1402, 1314, 1681, 2081] : [496, 738, 578, 786, 1012, 1000, 1251, 1521],
      rad: st.p.per === '2' ? [128, 96, 84, 76, 71, 66, 57, 58] : [166, 141, 121, 111, 107, 105, 102, 106],
      en:  st.p.per === '2' ? [0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0] : [0.93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, 0],
    }[st.p.prop];
    const yMax = Math.max(...data) * 1.18;
    const m = vMap(c, -0.5, 7.5, 0, yMax, { pl: 46, pb: 26 }).grid(1, yMax / 4).axes('Group', st.p.prop.toUpperCase());
    const x = c.x; x.save(); x.strokeStyle = VC.a; x.lineWidth = 2.4; x.beginPath();
    data.forEach((v, i) => { i ? x.lineTo(m.X(i), m.Y(v)) : x.moveTo(m.X(i), m.Y(v)); });
    x.stroke(); x.restore();
    data.forEach((v, i) => {
      const anom = st.p.prop === 'ie' && (i === 1 || i === 4);
      m.pt(i, v, anom ? VC.b : VC.a, anom ? 6 : 4.5, els[i]);
    });
    st._r = { prop: st.p.prop, per: st.p.per };
  },
  read: st => { const r = st._r || { prop: 'ie', per: '2' };
    if (r.prop === 'ie') return r.per === '2' ? 'Anomalies: <b>Be (899) > B (801)</b> (full 2s²) and <b>N (1402) > O (1314)</b> (half-filled 2p³)' : 'Anomalies: <b>Mg > Al</b> (3s²) and <b>P > S</b> (half-filled 3p³)';
    return r.prop === 'rad' ? 'Radius shrinks across period (Z_eff ↑); Noble gas van der Waals jump at end' : 'Electronegativity rises left → right; F (3.98) is highest in the periodic table'; } };

VZ.vsepr = { t: 'VSEPR 3D molecular geometry', d: 'Drag or watch rotation — hybridisation, bond angles & lone pairs',
  o: [{ id: 'mol', v: 'ch4', c: [['becl2', 'BeCl₂ (sp)'], ['bf3', 'BF₃ (sp²)'], ['ch4', 'CH₄ (sp³)'], ['nh3', 'NH₃ (1 LP)'], ['h2o', 'H₂O (2 LP)'], ['pcl5', 'PCl₅ (sp³d)'], ['sf6', 'SF₆ (sp³d² )']] }],
  draw(c, st) {
    const cfg = {
      becl2: { hyb: 'sp', ang: '180°', lp: 0, pts: [[1,0,0], [-1,0,0]] },
      bf3:   { hyb: 'sp²', ang: '120°', lp: 0, pts: [[1,0,0], [-0.5,0.866,0], [-0.5,-0.866,0]] },
      ch4:   { hyb: 'sp³', ang: '109.5°', lp: 0, pts: [[0,1,0], [0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]] },
      nh3:   { hyb: 'sp³', ang: '107°', lp: 1, pts: [[0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]], lps: [[0,0.9,0]] },
      h2o:   { hyb: 'sp³', ang: '104.5°', lp: 2, pts: [[0.9,-0.4,0], [-0.9,-0.4,0]], lps: [[0,0.7,0.6], [0,0.7,-0.6]] },
      pcl5:  { hyb: 'sp³d', ang: '90° / 120°', lp: 0, pts: [[0,1,0], [0,-1,0], [1,0,0], [-0.5,0,0.866], [-0.5,0,-0.866]] },
      sf6:   { hyb: 'sp³d²', ang: '90°', lp: 0, pts: [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]] },
    }[st.p.mol];
    const x = c.x, cx = c.w / 2, cy = c.h / 2, sc = Math.min(c.w, c.h) * 0.34;
    const ay = st.t * 0.7, ax = 0.35;
    const proj = ([px, py, pz]) => {
      const x1 = px * Math.cos(ay) - pz * Math.sin(ay), z1 = px * Math.sin(ay) + pz * Math.cos(ay);
      const y2 = py * Math.cos(ax) - z1 * Math.sin(ax), z2 = py * Math.sin(ax) + z1 * Math.cos(ax);
      return [cx + x1 * sc, cy - y2 * sc, z2];
    };
    const items = cfg.pts.map(p => ({ p: proj(p), lp: false })).concat((cfg.lps || []).map(p => ({ p: proj(p), lp: true })));
    items.sort((a, b) => a.p[2] - b.p[2]);
    items.forEach(it => {
      const [px, py, pz] = it.p;
      vLine(x, cx, cy, px, py, it.lp ? VC.b : VC.a, it.lp ? 1.5 : 3, it.lp ? [4, 4] : null);
      vCirc(x, px, py, it.lp ? 9 : 11 + pz * 2, VC.t, it.lp ? 'rgba(251,191,36,0.35)' : VC.a, 1.4);
      if (it.lp) vText(x, 'LP', px, py + 4, VC.b, 9, 'center', '700');
    });
    vCirc(x, cx, cy, 15, VC.t, VC.c, 1.8);
    st._r = cfg;
  },
  read: st => { const r = st._r || { hyb: 'sp³', ang: '109.5°', lp: 0 };
    return `Hybridisation: <b>${r.hyb}</b> | Bond angle: <b>${r.ang}</b> | Lone pairs: <b>${r.lp}</b>`; } };

VZ.cft = { t: 'Crystal field splitting & spin state', d: 'Octahedral t_{2g}/e_g splitting, CFSE & magnetic moment μ', still: true,
  o: [{ id: 'fld', v: 'weak', c: [['weak', 'Weak field (High spin)'], ['strong', 'Strong field (Low spin)']] }],
  p: [{ id: 'dn', l: 'd-electrons', min: 1, max: 10, v: 6, s: 1 }],
  draw(c, st) {
    const x = c.x, w = c.w, h = c.h, { fld, dn } = st.p;
    const isStrong = fld === 'strong';
    // Fill t2g (3 orbitals, max 6) and eg (2 orbitals, max 4)
    let t2g = [0, 0, 0], eg = [0, 0], rem = dn;
    if (!isStrong) {
      for (let i = 0; i < 3 && rem > 0; i++) { t2g[i]++; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { eg[i]++; rem--; }
      for (let i = 0; i < 3 && rem > 0; i++) { t2g[i]++; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { eg[i]++; rem--; }
    } else {
      for (let i = 0; i < 3 && rem > 0; i++) { t2g[i]++; rem--; }
      for (let i = 0; i < 3 && rem > 0; i++) { t2g[i]++; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { eg[i]++; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { eg[i]++; rem--; }
    }
    const nT = t2g.reduce((a, b) => a + b, 0), nE = eg.reduce((a, b) => a + b, 0);
    const unp = t2g.filter(v => v === 1).length + eg.filter(v => v === 1).length;
    const cfse = -0.4 * nT + 0.6 * nE;
    const y0 = h * 0.52, yEg = y0 - (isStrong ? 74 : 46), yT2 = y0 + (isStrong ? 50 : 32);
    vLine(x, 40, y0, 120, y0, VC.m, 1.5, [4, 3]); vText(x, 'd-orbitals', 80, y0 - 10, VC.m, 11, 'center');
    const drawOrb = (ox, oy, occ, col) => {
      vLine(x, ox - 20, oy, ox + 20, oy, col, 2.5);
      if (occ >= 1) vArrow(x, ox - 6, oy + 12, ox - 6, oy - 12, VC.a, 2);
      if (occ >= 2) vArrow(x, ox + 6, oy - 12, ox + 6, oy + 12, VC.b, 2);
    };
    [w * 0.48, w * 0.66].forEach((ox, i) => drawOrb(ox, yEg, eg[i], VC.c));
    [w * 0.42, w * 0.57, w * 0.72].forEach((ox, i) => drawOrb(ox, yT2, t2g[i], VC.d));
    vText(x, `e_g (+0.6Δ_o)`, w * 0.84, yEg + 4, VC.c, 12, 'left');
    vText(x, `t_{2g} (−0.4Δ_o)`, w * 0.84, yT2 + 4, VC.d, 12, 'left');
    st._r = { dn, unp, cfse, mu: Math.sqrt(unp * (unp + 2)) };
  },
  read: st => { const r = st._r || { dn: 6, unp: 4, cfse: -0.4, mu: 4.90 };
    return `d^${r.dn}: CFSE = <b>${fx(r.cfse, 2)} Δ_o</b> | Unpaired n = <b>${r.unp}</b> | μ = <b>${fx(r.mu, 2)} BM</b>`; } };

VZ.isomer = { t: 'Newman projection & conformational energy', d: 'Dihedral angle θ → staggered (anti/gauche) vs eclipsed energy', still: true,
  p: [{ id: 'th', l: 'Dihedral θ', min: 0, max: 360, v: 60, s: 15, u: '°' }],
  draw(c, st) {
    const th = st.p.th, x = c.x, cx = c.w * 0.25, cy = c.h * 0.52, R = 52;
    vCirc(x, cx, cy, 24, VC.m, 'rgba(255,255,255,0.06)', 2);
    // Back carbon (3 bonds fixed at 60, 180, 300)
    [60, 180, 300].forEach((a, i) => {
      const rd = (a - 90) * D2R;
      vLine(x, cx + 24 * Math.cos(rd), cy + 24 * Math.sin(rd), cx + R * Math.cos(rd), cy + R * Math.sin(rd), VC.m, 2.2);
      vText(x, i === 0 ? 'CH₃' : 'H', cx + (R + 14) * Math.cos(rd), cy + (R + 14) * Math.sin(rd) + 4, VC.m, 11, 'center');
    });
    // Front carbon rotated by th
    [0, 120, 240].forEach((a, i) => {
      const rd = (a + th - 90) * D2R;
      vLine(x, cx, cy, cx + R * 0.85 * Math.cos(rd), cy + R * 0.85 * Math.sin(rd), i === 0 ? VC.b : VC.a, 2.6);
      vText(x, i === 0 ? 'CH₃' : 'H', cx + (R + 8) * Math.cos(rd), cy + (R + 8) * Math.sin(rd) + 4, i === 0 ? VC.b : VC.a, 11, 'center', '700');
    });
    // Energy curve on right
    const E = deg => 9.5 * (1 + Math.cos(3 * deg * D2R)) + 1.9 * (1 + Math.cos(deg * D2R));
    const m = vMap({ x, w: c.w * 0.54, h: c.h }, 0, 360, 0, 24, { pl: c.w * 0.46 + 24, pb: 26 }).grid(60, 6).axes('θ (°)', 'E (kJ)');
    m.plot(E, VC.c, 2.5, 0, 360); m.pt(th, E(th), VC.b, 6);
    st._r = { th, e: E(th), name: th % 120 === 0 ? 'Eclipsed' : th === 180 ? 'Anti (min E)' : th % 60 === 0 ? 'Gauche' : 'Skew' };
  },
  read: st => { const r = st._r || { th: 60, e: 3.8, name: 'Gauche' };
    return `θ = ${r.th}° (<b>${r.name}</b>) | Relative energy = <b>${fx(r.e, 1)} kJ/mol</b>`; } };

VZ.sn1sn2 = { t: 'SN1 vs SN2 mechanism & energy profile', d: 'Concerted backside inversion (SN2) vs 2-step carbocation (SN1)', still: true,
  o: [{ id: 'mech', v: 'sn2', c: [['sn2', 'SN2 (1-step)'], ['sn1', 'SN1 (2-step)']] },
      { id: 'sub', v: '1', c: [['0', 'CH₃X'], ['1', '1° R-X'], ['2', '2° R-X'], ['3', '3° R-X']] }],
  draw(c, st) {
    const is2 = st.p.mech === 'sn2', sub = +st.p.sub;
    const f2 = t => 42 * Math.exp(-((t - 0.5) ** 2) / 0.03) + 12 * (1 - t);
    const f1 = t => 52 * Math.exp(-((t - 0.3) ** 2) / 0.02) + 22 * Math.exp(-((t - 0.52) ** 2) / 0.015) + 32 * Math.exp(-((t - 0.76) ** 2) / 0.02) + 10 * (1 - t);
    const m = vMap(c, 0, 1, 0, 75, { pl: 42, pb: 26 }).grid(0.2, 15).axes('Reaction coord', 'PE');
    m.plot(is2 ? f2 : f1, is2 ? VC.a : VC.c, 2.8, 0, 1);
    if (is2) {
      m.pt(0.5, f2(0.5), VC.b, 6, 'TS (pentacoordinate)');
    } else {
      m.pt(0.3, f1(0.3), VC.b, 5, 'TS₁'); m.pt(0.52, f1(0.52), VC.d, 6, 'R⁺ carbocation'); m.pt(0.76, f1(0.76), VC.b, 5, 'TS₂');
    }
    const rate = is2 ? ['Fastest', 'Fast', 'Slow', 'No SN2'][sub] : ['No SN1', 'Very slow', 'Moderate', 'Fastest'][sub];
    vText(c.x, `${is2 ? 'SN2: Inversion (Walden)' : 'SN1: Racemisation (planar R⁺)'} — ${rate}`, c.w * 0.56, 22, VC.t, 12, 'center', '700');
    st._r = { is2, rate, sub };
  },
  read: st => { const r = st._r || { is2: true, rate: 'Fast', sub: 1 };
    return r.is2 ? `SN2: <b>Rate = k[RX][Nu⁻]</b> | Reactivity: CH₃X > 1° > 2° >> 3° | Substrate status: <b>${r.rate}</b>`
                 : `SN1: <b>Rate = k[RX]</b> | Reactivity: 3° > 2° > 1° > CH₃X | Substrate status: <b>${r.rate}</b>`; } };

VZ.carbonyl = { t: 'Carbonyl & redox reagent ladder', d: 'Select substrate + reagent → product & hybridisation change', still: true,
  o: [{ id: 'sub', v: 'ald', c: [['alc1', '1° RCH₂OH'], ['ald', 'RCHO'], ['ket', 'R₂C=O'], ['acid', 'RCOOH']] },
      { id: 'reg', v: 'nabh4', c: [['nabh4', 'NaBH₄'], ['lialh4', 'LiAlH₄'], ['pcc', 'PCC'], ['kmno4', 'KMnO₄/H⁺']] }],
  draw(c, st) {
    const x = c.x, w = c.w, h = c.h, { sub, reg } = st.p;
    const map = {
      alc1:  { nabh4: 'No reaction', lialh4: 'No reaction', pcc: 'RCHO (Aldehyde)', kmno4: 'RCOOH (Acid)' },
      ald:   { nabh4: 'RCH₂OH (1° Alcohol)', lialh4: 'RCH₂OH (1° Alcohol)', pcc: 'No reaction', kmno4: 'RCOOH (Acid)' },
      ket:   { nabh4: 'R₂CHOH (2° Alcohol)', lialh4: 'R₂CHOH (2° Alcohol)', pcc: 'No reaction', kmno4: 'No reaction (mild)' },
      acid:  { nabh4: 'No reaction', lialh4: 'RCH₂OH (1° Alcohol)', pcc: 'No reaction', kmno4: 'No reaction' },
    };
    const subLbl = { alc1: '1° Alcohol (sp³)', ald: 'Aldehyde (sp²)', ket: 'Ketone (sp²)', acid: 'Carboxylic Acid (sp²)' }[sub];
    const prod = map[sub][reg];
    vBox(x, w * 0.24, h * 0.5, 130, 56, 0, 'rgba(34,211,238,0.16)', VC.a);
    vText(x, subLbl, w * 0.24, h * 0.5 + 4, VC.t, 12, 'center', '700');
    vArrow(x, w * 0.37, h * 0.5, w * 0.61, h * 0.5, VC.b, 2.5);
    vText(x, reg.toUpperCase(), w * 0.49, h * 0.5 - 12, VC.b, 12, 'center', '700');
    vBox(x, w * 0.76, h * 0.5, 150, 56, 0, prod.startsWith('No') ? 'rgba(248,113,113,0.14)' : 'rgba(74,222,128,0.16)', prod.startsWith('No') ? VC.r : VC.d);
    vText(x, prod, w * 0.76, h * 0.5 + 4, VC.t, 12, 'center', '700');
    st._r = { subLbl, reg, prod };
  },
  read: st => { const r = st._r || { subLbl: 'Aldehyde', reg: 'nabh4', prod: 'RCH₂OH' };
    return `${r.subLbl} + <b>${r.reg.toUpperCase()}</b> → <b>${r.prod}</b>`; } };

VZ.redox = { t: 'Frost oxidation-state diagram', d: 'nE° vs oxidation state — valleys are stable, peaks disproportionate', still: true,
  o: [{ id: 'el', v: 'mn', c: [['mn', 'Manganese (Mn)'], ['cl', 'Chlorine (Cl)']] }],
  draw(c, st) {
    const isMn = st.p.el === 'mn';
    const pts = isMn ? [[0, 0], [2, -2.36], [3, -0.85], [4, 0.1], [6, 3.6], [7, 5.1]]
                     : [[-1, -1.36], [0, 0], [1, 1.63], [3, 3.6], [5, 7.35], [7, 9.7]];
    const m = vMap(c, isMn ? -0.5 : -1.5, 7.5, -3, isMn ? 6 : 10.5, { pl: 42, pb: 26 }).grid(1, 2).axes('Oxidation state N', 'nE° (V)');
    const x = c.x; x.save(); x.strokeStyle = VC.a; x.lineWidth = 2.4; x.beginPath();
    pts.forEach(([ox, ne], i) => { i ? x.lineTo(m.X(ox), m.Y(ne)) : x.moveTo(m.X(ox), m.Y(ne)); });
    x.stroke(); x.restore();
    pts.forEach(([ox, ne]) => { m.pt(ox, ne, ne < 0 ? VC.d : VC.b, 5.5, `+${ox}`.replace('+-', '−')); });
    st._r = { isMn };
  },
  read: st => (st._r?.isMn ?? true)
    ? 'Mn²⁺ sits at the lowest valley (most stable in acid); Mn³⁺ & MnO₄²⁻ lie above tie-lines → <b>disproportionate</b>'
    : 'Cl⁻ (−1) is lowest (most stable); ClO⁻ (+1) & Cl₂ (0) disproportionate in basic medium' };

  const GUIDE_VIZ = {"p_units": [{"k": "vernier", "sec": "vernier|screw|error"}], "p_kin": [{"k": "projectile", "sec": "projectile"}, {"k": "circular", "sec": "circular|relative"}], "p_nlm": [{"k": "incline", "sec": "friction"}, {"k": "atwood", "sec": "set-ups|standard|pulley"}, {"k": "vcircle", "sec": "circular"}], "p_wep": [{"k": "vcircle", "sec": "vertical"}, {"k": "spring", "sec": "spring"}], "p_com": [{"k": "collision", "sec": "collision"}], "p_rot": [{"k": "rolling", "sec": "rolling"}], "p_grav": [{"k": "gfield", "sec": "acceleration|variation"}, {"k": "orbit", "sec": "escape|satellite"}], "p_shm": [{"k": "spring", "sec": "spring|SHM|simple"}, {"k": "pendulum", "sec": "pendulum"}], "p_wave": [{"k": "waves", "sec": "superposition|standing|wave"}, {"k": "string", "sec": "string|pipe|organ|stationary"}, {"k": "doppler", "sec": "doppler"}], "p_solid": [{"k": "stressstrain", "sec": "stress|hooke"}], "p_fluid": [{"k": "buoyancy", "sec": "buoyan|archimedes|floatation"}, {"k": "bernoulli", "sec": "bernoulli|continuity|flow"}, {"k": "terminal", "sec": "viscos|stokes|terminal"}, {"k": "capillary", "sec": "capillar|surface tension"}], "p_thermal": [{"k": "cooling", "sec": "calorimetry|phase|cooling"}, {"k": "radiation", "sec": "radiation|black|wien"}], "p_ktg": [{"k": "ktg", "sec": "pressure|speed|kinetic|ideal"}], "p_thermo": [{"k": "pv", "sec": "process"}, {"k": "carnot", "sec": "carnot|engine|second"}], "p_es": [{"k": "efield", "sec": "field|lines|charge"}], "p_cap": [{"k": "rc", "sec": "RC|charging|energy|capacitor"}], "p_cur": [{"k": "wheatstone", "sec": "wheatstone|bridge|kirchhoff"}, {"k": "rc", "sec": "RC|capacitor"}], "p_mag": [{"k": "lorentz", "sec": "force|motion|charged|cyclotron"}], "p_emi": [{"k": "emirod", "sec": "motional|faraday|rod|emf"}], "p_ac": [{"k": "lcr", "sec": "LCR|resonance|series|phasor|impedance"}, {"k": "transformer", "sec": "transformer"}], "p_ray": [{"k": "mirror", "sec": "mirror"}, {"k": "lens", "sec": "lens"}, {"k": "snell", "sec": "refraction|total internal|TIR"}, {"k": "prism", "sec": "prism|dispersion"}], "p_wopt": [{"k": "ydse", "sec": "young|double|interference|YDSE"}, {"k": "malus", "sec": "polari"}], "p_emw": [{"k": "emwave", "sec": "wave|spectrum|properties"}], "p_dual": [{"k": "photo", "sec": "photo|einstein|emission"}], "p_atom": [{"k": "bohr", "sec": "bohr|spectr|hydrogen|energy level"}], "p_nuc": [{"k": "decay", "sec": "decay|radioactiv|half"}], "p_semi": [{"k": "pn", "sec": "junction|diode|p-n|pn"}, {"k": "gates", "sec": "logic|gate"}], "p_exp": [{"k": "vernier", "sec": ""}], "p_emgrand": [{"k": "efield", "sec": ""}, {"k": "lcr", "sec": ""}], "p_optgrand": [{"k": "lens", "sec": ""}, {"k": "ydse", "sec": ""}], "p_modgrand": [{"k": "photo", "sec": ""}, {"k": "bohr", "sec": ""}], "m_sets": [{"k": "venn", "sec": "set|venn"}, {"k": "grapher", "sec": "function"}, {"k": "inverse", "sec": "inverse|bijection|one-one"}], "m_trig": [{"k": "unitcircle", "sec": "trig|ratio|identit|graph"}, {"k": "inverse", "sec": "inverse"}], "m_cplx": [{"k": "complex", "sec": "argand|polar|modulus|rotation|complex"}], "m_quad": [{"k": "quad", "sec": "root|discriminant|quadratic|nature"}], "m_seq": [{"k": "apgp", "sec": "progression|AP|GP|series"}], "m_bin": [{"k": "pascal", "sec": "term|coefficient|binomial|general"}], "m_pnc": [{"k": "pascal", "sec": "combination"}], "m_stat": [{"k": "stats", "sec": "mean|variance|statistic|dispersion"}, {"k": "binom", "sec": "binomial|distribution|probability"}], "m_mat": [{"k": "matrix2", "sec": "multipl|algebra|special|basics"}], "m_det": [{"k": "matrix2", "sec": "evaluat|propert|area"}], "m_inv": [{"k": "matrix2", "sec": "inverse"}], "m_sys": [{"k": "linsys", "sec": "consisten|cramer|decision|system"}], "m_lim": [{"k": "limit", "sec": "limit"}, {"k": "grapher", "sec": "continu"}], "m_diff": [{"k": "tangent", "sec": "deriv|differentia|chain"}], "m_aod": [{"k": "extrema", "sec": "maxim|minim|monoton|increas"}, {"k": "tangent", "sec": "tangent"}], "m_indef": [{"k": "antideriv", "sec": "meaning|basic|standard"}], "m_def": [{"k": "riemann", "sec": "limit of a sum|riemann|newton|properties"}], "m_area": [{"k": "area", "sec": "area|standard"}], "m_de": [{"k": "slope", "sec": "separable|formation|linear|order|homogeneous"}], "m_intgrand": [{"k": "riemann", "sec": ""}, {"k": "slope", "sec": ""}], "m_line": [{"k": "sline", "sec": "line|distance|slope"}], "m_pair": [{"k": "pairlines", "sec": "pair|angle|homogeneous"}], "m_circle": [{"k": "circle", "sec": "tangent|circle|chord"}], "m_para": [{"k": "parabola", "sec": "parabola|focus|standard"}, {"k": "conics", "sec": "conic"}], "m_ell": [{"k": "ellipse", "sec": "ellipse|standard|focus"}], "m_hyp": [{"k": "hyperbola", "sec": "hyperbola|asymptot|standard"}], "m_coogrand": [{"k": "conics", "sec": ""}], "m_vec": [{"k": "vec2", "sec": "addition|dot|scalar|vector|component"}, {"k": "vec3", "sec": "cross|vector product|triple"}], "m_3d": [{"k": "plane3", "sec": "plane|line|angle|distance"}, {"k": "vec3", "sec": ""}], "m_vecgrand": [{"k": "vec3", "sec": ""}]};
  const HB_VIZ = {
    "P1": ["vernier"], "P22": ["ydse", "malus"], "P21": ["lens", "mirror", "snell", "prism"], "P20": ["emwave"],
    "P2": ["projectile", "circular"], "P3": ["incline", "atwood", "vcircle"], "P4": ["vcircle", "spring"],
    "P5": ["collision"], "P6": ["rolling"], "P7": ["gfield", "orbit"], "P8": ["stressstrain"],
    "P9": ["buoyancy", "bernoulli", "terminal", "capillary"], "P10": ["cooling", "radiation"],
    "P11": ["ktg", "pv", "carnot"], "P12": ["spring", "pendulum"], "P13": ["waves", "string", "doppler"],
    "P14": ["efield"], "P15": ["rc"], "P16": ["wheatstone", "rc"], "P17": ["lorentz"], "P18": ["emirod"],
    "P19": ["lcr", "transformer"], "P23": ["photo"], "P24": ["bohr"], "P25": ["decay"], "P26": ["pn", "gates"], "P27": ["vernier"],
    "C1": ["stoich"], "C2": ["orbital", "bohr"], "C3": ["enthalpy", "pv"], "C4": ["lechatelier"],
    "C5": ["titration"], "C6": ["raoult"], "C7": ["galvanic"], "C8": ["kinetics"],
    "C9": ["periodic"], "C10": ["vsepr"], "C11": ["periodic", "redox"], "C12": ["cft", "redox"], "C13": ["cft"],
    "C14": ["isomer"], "C15": ["isomer", "vsepr"], "C16": ["isomer"], "C17": ["sn1sn2"], "C18": ["sn1sn2", "carbonyl"],
    "C19": ["carbonyl"], "C20": ["carbonyl", "titration"], "C21": ["isomer"], "C22": ["titration", "carbonyl"],
    "C23": ["carbonyl", "sn1sn2"], "C24": ["redox", "carbonyl"], "C25": ["sn1sn2", "carbonyl"], "C26": ["sn1sn2"],
    "M1": ["venn", "grapher", "inverse"], "M2": ["unitcircle", "inverse"], "M3": ["complex"], "M4": ["quad"],
    "M5": ["apgp"], "M6": ["pascal", "binom"], "M7": ["pascal"], "M8": ["matrix2", "linsys"], "M9": ["stats"],
    "M10": ["limit"], "M11": ["tangent"], "M12": ["extrema"], "M13": ["antideriv"], "M14": ["riemann"],
    "M15": ["area"], "M16": ["slope"], "M17": ["sline", "pairlines"], "M18": ["circle"],
    "M19": ["parabola", "ellipse", "hyperbola", "conics"], "M20": ["vec2"], "M21": ["vec3", "plane3"]
  };

  const PHYSICS_KEYS = [
    "ydse", "malus", "vernier",
    "lens", "mirror", "snell", "prism", "emwave",
    "projectile", "circular", "incline", "atwood", "vcircle", "spring",
    "collision", "rolling", "gfield", "orbit", "pendulum",
    "waves", "string", "doppler", "stressstrain",
    "buoyancy", "bernoulli", "terminal", "capillary",
    "cooling", "radiation", "ktg", "pv", "carnot",
    "efield", "rc", "wheatstone", "lorentz", "emirod", "lcr", "transformer",
    "photo", "bohr", "decay", "pn", "gates"
  ];
  const CHEMISTRY_KEYS = [
    "stoich", "orbital", "enthalpy", "lechatelier", "titration",
    "raoult", "galvanic", "kinetics", "periodic", "vsepr",
    "cft", "isomer", "sn1sn2", "carbonyl", "redox"
  ];

  const VZRUN = new Set();

  function keysForChapter(chId) {
    const list = HB_VIZ[chId] || (GUIDE_VIZ[chId] || []).map((x) => x.k);
    return Array.from(new Set(list)).filter((k) => Boolean(VZ[k]));
  }

  function vizBox(k, uid) {
    const W = VZ[k];
    if (!W) return "";
    return `<div class="vz" data-k="${esc(k)}" id="vz-${esc(uid)}">`
      + `<div class="vz-h">`
      + `<span class="vz-ic" aria-hidden="true"><i></i></span>`
      + `<div class="vz-tt"><b>${esc(W.t)}</b><span>${vzFmt(W.d)}</span></div>`
      + `<span class="vz-tag">Live</span>`
      + `</div>`
      + `<div class="vz-stage">`
      + `<canvas></canvas>`
      + `<div class="vz-read"></div>`
      + `<button class="vz-play" type="button" data-vzplay="1" aria-label="Pause or play simulation">❚❚</button>`
      + `</div>`
      + `<div class="vz-ctl"></div>`
      + `${W.hint ? `<div class="vz-hint">${vzFmt(W.hint)}</div>` : ""}`
      + `</div>`;
  }

  function sectionHtml(chId, chTitle) {
    const keys = keysForChapter(chId);
    if (!keys.length) return "";
    return `<section class="chr-section chr-labs-section" id="chr-sec-labs">`
      + `<div class="chr-sec-head">`
      + `<h2 class="chr-sec-title">Interactive Models &amp; Diagrams (${keys.length})</h2>`
      + `<span class="chr-sec-sub">Drag sliders or points on each canvas for live ${esc(chTitle || "physics")} calculations</span>`
      + `</div>`
      + `<div class="vz-grid">${keys.map((k, i) => vizBox(k, `${chId}-${k}-${i}`)).join("")}</div>`
      + `</section>`;
  }

  function initOne(el) {
    const W = VZ[el.dataset.k];
    if (!W) return;
    const cv = $("canvas", el);
    const ctx = cv.getContext("2d");
    const ctl = $(".vz-ctl", el);
    const rd = $(".vz-read", el);
    const playBtn = $(".vz-play", el);
    const st = { p: {}, t: 0, run: true, el };

    (W.p || []).forEach((p) => { st.p[p.id] = p.v; });
    (W.o || []).forEach((o) => { st.p[o.id] = o.v; });

    ctl.innerHTML =
      (W.o || []).map((o) =>
        `<div class="vz-opt" data-id="${o.id}">`
        + (o.l ? `<span>${vzFmt(o.l)}</span>` : "")
        + o.c.map(([v, l]) => `<button type="button" class="chip sm ${v === o.v ? "on" : ""}" data-v="${v}">${vzFmt(l)}</button>`).join("")
        + `</div>`
      ).join("")
      + (W.p || []).map((p) =>
        `<label class="vz-sl">`
        + `<span class="vz-l">${vzFmt(p.l)}</span>`
        + `<input type="range" min="${p.min}" max="${p.max}" step="${p.s || (p.max - p.min) / 100}" value="${p.v}" data-id="${p.id}">`
        + `<b data-v="${p.id}">${fx(p.v)}${p.u ? " " + p.u : ""}</b>`
        + `</label>`
      ).join("")
      + `<button type="button" class="chip sm vz-rs" data-rs="1">↺ Replay</button>`;

    const c = { x: ctx, w: 0, h: 0 };
    const size = () => {
      const avail = Math.max(240, (el.clientWidth || 560) - 28);
      const w = Math.min(avail, 720);
      const h0 = W.h ? (typeof W.h === "function" ? W.h(w) : W.h) : Math.round(clamp(w * 0.56, 220, 330));
      const r = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * r);
      cv.height = Math.round(h0 * r);
      cv.style.width = w + "px";
      cv.style.height = h0 + "px";
      ctx.setTransform(r, 0, 0, r, 0, 0);
      c.w = w;
      c.h = h0;
    };

    size();
    W.init ? W.init(st, c) : (W.reset && W.reset(st, c));

    ctl.addEventListener("input", (e) => {
      const i = e.target.closest("input[data-id]");
      if (!i) return;
      const p = (W.p || []).find((q) => q.id === i.dataset.id);
      if (!p) return;
      st.p[p.id] = +i.value;
      const valEl = $(`[data-v="${p.id}"]`, ctl);
      if (valEl) valEl.textContent = fx(+i.value) + (p.u ? " " + p.u : "");
      W.change ? W.change(st, p.id, c) : (W.reset && W.reset(st, c));
      st.dirty = 1;
      st.kick();
    });

    ctl.addEventListener("click", (e) => {
      const b = e.target.closest(".vz-opt button");
      if (b) {
        const g = b.closest(".vz-opt");
        $$("button", g).forEach((x) => x.classList.toggle("on", x === b));
        const v = b.dataset.v;
        st.p[g.dataset.id] = isNaN(+v) ? v : +v;
        W.change ? W.change(st, g.dataset.id, c) : (W.reset && W.reset(st, c));
        st.t = 0;
        st.dirty = 1;
        st.kick();
        return;
      }
      if (e.target.closest("[data-rs]")) {
        st.t = 0;
        W.reset && W.reset(st, c);
        st.run = true;
        if (playBtn) playBtn.textContent = "❚❚";
        st.dirty = 1;
        st.kick();
      }
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        st.run = !st.run;
        playBtn.textContent = st.run ? "❚❚" : "▶";
        st.dirty = 1;
        st.kick();
      });
    }

    if (W.drag) {
      let down = false;
      const pos = (e) => {
        const r = cv.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
      };
      cv.addEventListener("pointerdown", (e) => {
        down = true;
        cv.setPointerCapture(e.pointerId);
        W.drag(st, ...pos(e), "down", c);
        st.dirty = 1;
        st.kick();
      });
      cv.addEventListener("pointermove", (e) => {
        if (!down) return;
        W.drag(st, ...pos(e), "move", c);
        st.dirty = 1;
        st.kick();
        e.preventDefault();
      });
      cv.addEventListener("pointerup", () => {
        down = false;
        W.drag(st, 0, 0, "up", c);
      });
      cv.style.touchAction = "none";
      cv.classList.add("drag");
    }

    let last = 0, vis = true, fr = 0, raf = 0;
    const frame = (ts) => {
      raf = 0;
      if (!el.isConnected) { VZRUN.delete(st); return; }
      const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0);
      last = ts;
      const forceRead = Boolean(st.dirty);
      if ((st.run && !W.still) || st.dirty) {
        if (st.run) st.t += dt;
        ctx.clearRect(0, 0, c.w, c.h);
        W.draw(c, st, st.run ? dt : 0);
        st.dirty = 0;
        if (W.read && (forceRead || fr++ % 4 === 0 || !st.run)) {
          rd.innerHTML = vzFmt(W.read(st));
        }
      }
      if (vis) raf = requestAnimationFrame(frame);
    };

    st.kick = () => {
      if (!raf && vis) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => {
        vis = es[0].isIntersecting;
        el.classList.toggle("on", vis);
        if (vis) { st.dirty = 1; st.kick(); }
      }, { threshold: 0.05 });
      io.observe(el);
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        const avail = Math.max(240, (el.clientWidth || 560) - 28);
        const nw = Math.min(avail, 720);
        if (Math.abs(nw - c.w) < 2) return;
        size();
        W.resize && W.resize(st, c);
        st.dirty = 1;
        st.kick();
      });
      ro.observe(el);
    }

    st.dirty = 1;
    VZRUN.add(st);
    st.kick();
  }

  function mount(root = document) {
    $$(".vz:not(.mnt)", root).forEach((el) => {
      el.classList.add("mnt");
      try {
        initOne(el);
      } catch (err) {
        console.error("[JEE_LABS]", el.dataset.k, err);
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      VZRUN.forEach((s) => { s.dirty = 1; s.kick && s.kick(); });
    }
  });

  window.JEE_LABS = {
    VZ,
    VIZ: HB_VIZ,
    GUIDE_VIZ,
    PHYSICS_KEYS,
    CHEMISTRY_KEYS,
    keysForChapter,
    vizBox,
    sectionHtml,
    mount,
  };
})();
