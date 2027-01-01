/* JEE Main 2027 Studio Lab — Mathematics Module (29 Original Models)
 * Clean-room implementations built on window.StudioLab.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, draw, plotArea } = SL;

  const MODELS = {
    venn: {
      title: "Venn Diagram & Set Operations",
      summary: "Highlight union, intersection, difference, and symmetric difference of sets A and B.",
      animated: false,
      modes: [{ id: "op", label: "Operation", value: "inter", options: [["union", "A ∪ B"], ["inter", "A ∩ B"], ["diff", "A − B"], ["sym", "A Δ B"], ["comp", "(A ∪ B)′"]] }],
      tip: "Inclusion–exclusion: <b>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</b>. De Morgan: (A ∪ B)′ = A′ ∩ B′.",
      render(ctx, { w, h, P }, st) {
        const op = st.params.op;
        const cx = w / 2, cy = h / 2, r = 68, d = 44;
        draw.rect(ctx, cx, cy, w * 0.72, h * 0.76, op === "comp" ? P.fillSoft : P.bgAlt, P.axis, 12);
        const fillCirc = (x, c) => draw.circle(ctx, x, cy, r, c);
        if (op === "union") { fillCirc(cx - d, P.fillSoft); fillCirc(cx + d, P.fillSoft); }
        else if (op === "inter") {
          ctx.save(); ctx.beginPath(); ctx.arc(cx - d, cy, r, 0, TAU); ctx.clip();
          fillCirc(cx + d, P.fillWarm); ctx.restore();
        } else if (op === "diff") {
          fillCirc(cx - d, P.fillSoft);
          fillCirc(cx + d, P.bgAlt);
        } else if (op === "sym") {
          fillCirc(cx - d, P.fillSoft); fillCirc(cx + d, P.fillSoft);
          ctx.save(); ctx.beginPath(); ctx.arc(cx - d, cy, r, 0, TAU); ctx.clip();
          fillCirc(cx + d, P.bgAlt); ctx.restore();
        } else if (op === "comp") {
          fillCirc(cx - d, P.bgAlt); fillCirc(cx + d, P.bgAlt);
        }
        draw.circle(ctx, cx - d, cy, r, null, P.primary, 2.2);
        draw.circle(ctx, cx + d, cy, r, null, P.warm, 2.2);
        draw.label(ctx, "A", cx - d - 28, cy + 4, P.primary, 14, "center", "700");
        draw.label(ctx, "B", cx + d + 28, cy + 4, P.warm, 14, "center", "700");
        st.memo = { op };
      },
      readout(st) {
        const desc = { union: "Elements in A or B or both", inter: "Elements common to both A and B", diff: "Elements in A only (not in B)", sym: "A Δ B = (A − B) ∪ (B − A)", comp: "Elements outside both A and B" }[st.memo.op];
        return { formula: `<b>${desc}</b>` };
      },
    },

    grapher: {
      title: "Standard Function Transformations",
      summary: "Transform f(x) into a·f(x − h) + k and inspect domain, range, and symmetry.",
      animated: false,
      modes: [{ id: "fn", label: "Function", value: "abs", options: [["abs", "|x|"], ["sq", "x²"], ["sin", "sin x"], ["exp", "eˣ"], ["gif", "⌊x⌋"]] }],
      sliders: [
        { id: "a", label: "Scale a", min: -2, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "h", label: "Shift h", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
        { id: "k", label: "Shift k", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
      ],
      tip: "Inside f(x − h), <b>h &gt; 0 shifts RIGHT</b> (opposite of intuition!). Outside +k shifts UP.",
      render(ctx, { w, h: H, P }, st) {
        const { fn, a, h, k } = st.params;
        const base = { abs: Math.abs, sq: (x) => x * x, sin: Math.sin, exp: Math.exp, gif: Math.floor }[fn];
        const plt = plotArea(ctx, { w, h: H }, -5, 5, -4.5, 4.5, P).grid(1, 1).axes("x", "y", 1, 1);
        plt.plot(base, P.soft, 1.5, -5, 5, 220, [4, 4]);
        plt.plot((x) => a * base(x - h) + k, P.primary, 2.8, -5, 5, 260);
        st.memo = { fn, a, h, k };
      },
      readout(st) {
        const m = st.memo;
        return { formula: `y = <b>${fmtNum(m.a, 2)}</b>·f(x − (${fmtNum(m.h, 1)})) + (${fmtNum(m.k, 1)})` };
      },
    },

    inverse: {
      title: "Inverse Function Reflection (y = x)",
      summary: "Every invertible function f and its inverse f⁻¹ mirror across the line y = x.",
      modes: [{ id: "f", label: "Pair", value: "exp", options: [["exp", "eˣ ↔ ln x"], ["sin", "sin x ↔ sin⁻¹x"], ["tan", "tan x ↔ tan⁻¹x"], ["cube", "x³ ↔ ∛x"]] }],
      tip: "A function has an inverse strictly when it is <b>bijective</b> (both one–one and onto). Restrict domains for trig inverses!",
      render(ctx, { w, h, P }, st) {
        const f = st.params.f;
        const F = { exp: Math.exp, sin: Math.sin, tan: Math.tan, cube: (x) => x ** 3 }[f];
        const G = { exp: Math.log, sin: Math.asin, tan: Math.atan, cube: Math.cbrt }[f];
        const dom = { exp: [-3, 1.5], sin: [-Math.PI / 2, Math.PI / 2], tan: [-1.42, 1.42], cube: [-1.5, 1.5] }[f];
        const plt = plotArea(ctx, { w, h }, -3.6, 3.6, -3.6, 3.6, P, { equal: true }).grid(1, 1).axes("x", "y", 1, 1);
        plt.plot((x) => x, P.soft, 1.4, -3.6, 3.6, 60, [4, 4]);
        plt.plot(F, P.primary, 2.8, dom[0], dom[1]);
        plt.plot(G, P.rose, 2.8, -3.6, 3.6);
        const t = dom[0] + (dom[1] - dom[0]) * (0.5 + 0.5 * Math.sin(st.t * 0.9));
        const y = F(t);
        draw.line(ctx, plt.px(t), plt.py(y), plt.px(y), plt.py(t), P.warm, 1.4, [3, 3]);
        plt.dot(t, y, P.primary, 5.5);
        plt.dot(y, t, P.rose, 5.5);
        st.memo = { f };
      },
      readout(st) {
        const info = { exp: "eˣ (ℝ → (0,∞)) ↔ ln x ((0,∞) → ℝ)", sin: "sin⁻¹: domain [−1,1], principal range [−π/2, π/2]", tan: "tan⁻¹: domain ℝ, range (−π/2, π/2)", cube: "x³ and ∛x are bijective on all of ℝ" }[st.memo.f];
        return { formula: `<b>${info}</b>` };
      },
    },

    unitcircle: {
      title: "Trigonometric Unit Circle & Projections",
      summary: "Live cos θ, sin θ, and tan θ segments projected smoothly around the unit circle.",
      sliders: [{ id: "deg", label: "Angle θ", min: 0, max: 360, step: 5, value: 45, unit: "°", dec: 0 }],
      tip: "ASTC quadrant sign rule: <b>A</b>ll (+) in QI · <b>S</b>in in QII · <b>T</b>an in QIII · <b>C</b>os in QIV.",
      render(ctx, { w, h, P }, st) {
        const th = st.params.deg * DEG;
        const cx = Math.cos(th), sy = Math.sin(th);
        const plt = plotArea(ctx, { w, h }, -1.5, 1.5, -1.35, 1.35, P, { equal: true }).grid(0.5, 0.5).axes("x", "y", 1, 1);
        draw.circle(ctx, plt.px(0), plt.py(0), plt.sx, null, P.axis, 1.8);
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(cx), plt.py(sy), P.ink, 2.2);
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(cx), plt.py(0), P.primary, 3);
        draw.line(ctx, plt.px(cx), plt.py(0), plt.px(cx), plt.py(sy), P.rose, 3);
        plt.dot(cx, sy, P.warm, 6, `(${fmtNum(cx, 2)}, ${fmtNum(sy, 2)})`, P);
        st.memo = { deg: st.params.deg, cx, sy };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["cos θ", fmtNum(m.cx, 3), "accent"], ["sin θ", fmtNum(m.sy, 3), "rose"], ["tan θ", Math.abs(m.cx) < 1e-4 ? "∞" : fmtNum(m.sy / m.cx, 3), "amber"]],
          formula: `cos²(${m.deg}°) + sin²(${m.deg}°) = <b>1.000</b>`,
        };
      },
    },

    complex: {
      title: "Complex Plane (Argand) & Rotation",
      summary: "Visualize z = r(cos θ + i sin θ) and multiply by e^(iφ) to rotate counter-clockwise by φ.",
      animated: false,
      sliders: [
        { id: "r", label: "Modulus |z|", min: 0.5, max: 3.5, step: 0.25, value: 2.0, dec: 2 },
        { id: "ang", label: "arg(z)", min: -180, max: 180, step: 5, value: 40, unit: "°", dec: 0 },
        { id: "rot", label: "Rotate φ", min: 0, max: 180, step: 15, value: 90, unit: "°", dec: 0 },
      ],
      tip: "Multiplying by <b>i</b> rotates any complex vector by <b>+90°</b> (anti-clockwise) without changing its length!",
      render(ctx, { w, h, P }, st) {
        const { r, ang, rot } = st.params;
        const th1 = ang * DEG, th2 = (ang + rot) * DEG;
        const plt = plotArea(ctx, { w, h }, -4, 4, -4, 4, P, { equal: true }).grid(1, 1).axes("Re", "Im", 1, 1);
        draw.circle(ctx, plt.px(0), plt.py(0), r * plt.sx, null, P.soft, 1.4);
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(r * Math.cos(th1)), plt.py(r * Math.sin(th1)), P.primary, 2.8, "z");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(r * Math.cos(th2)), plt.py(r * Math.sin(th2)), P.warm, 2.8, "z·e^(iφ)");
        st.memo = { r, x: r * Math.cos(th1), y: r * Math.sin(th1), rot };
      },
      readout(st) {
        const m = st.memo;
        return { formula: `z = ${fmtNum(m.x, 2)} + ${fmtNum(m.y, 2)}i  (|z| = ${fmtNum(m.r, 2)}, rotated by <b>${m.rot}°</b>)` };
      },
    },

    quad: {
      title: "Quadratic Roots & Discriminant D",
      summary: "Adjust a, b, c to watch real distinct roots (D > 0), tangent root (D = 0), and complex conjugates (D < 0).",
      animated: false,
      sliders: [
        { id: "a", label: "a", min: -2, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "b", label: "b", min: -6, max: 6, step: 0.5, value: -2, dec: 1 },
        { id: "c", label: "c", min: -6, max: 6, step: 0.5, value: -3, dec: 1 },
      ],
      presets: [
        { label: "D > 0 (Real)", set: { a: 1, b: -2, c: -3 } },
        { label: "D = 0 (Touch)", set: { a: 1, b: -4, c: 4 } },
        { label: "D < 0 (No real)", set: { a: 1, b: 0, c: 2 } },
      ],
      tip: "Vertex is always at <b>x = −b / (2a)</b>. For a &gt; 0 and D &lt; 0, ax² + bx + c &gt; 0 for ALL real x!",
      render(ctx, { w, h, P }, st) {
        const a = Math.abs(st.params.a) < 0.1 ? 0.25 : st.params.a;
        const { b, c } = st.params;
        const D = b * b - 4 * a * c;
        const plt = plotArea(ctx, { w, h }, -6, 6, -8, 8, P).grid(1, 2).axes("x", "y", 2, 2);
        plt.plot((x) => a * x * x + b * x + c, P.primary, 2.8);
        const vx = -b / (2 * a), vy = a * vx * vx + b * vx + c;
        plt.dot(vx, vy, P.accent, 5.5, "V", P);
        if (D >= 0) {
          const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
          plt.dot(r1, 0, P.green, 5.5); plt.dot(r2, 0, P.green, 5.5);
          st.memo = { D, nature: D === 0 ? "Equal real" : "Two distinct real", roots: `${fmtNum(r1, 2)}, ${fmtNum(r2, 2)}` };
        } else {
          st.memo = { D, nature: "Complex conjugate", roots: "No x-intercepts" };
        }
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["D = b²−4ac", fmtNum(m.D, 2), m.D >= 0 ? "green" : "rose"], ["Roots", m.roots, "accent"]],
          formula: `Nature: <b>${m.nature}</b>`,
        };
      },
    },

    apgp: {
      title: "AP vs GP Growth Comparison",
      summary: "Compare linear arithmetic growth a + (n−1)d against exponential geometric growth a·r^(n−1).",
      animated: false,
      sliders: [
        { id: "d", label: "AP diff d", min: 0.5, max: 4, step: 0.5, value: 2, dec: 1 },
        { id: "r", label: "GP ratio r", min: 0.5, max: 1.6, step: 0.05, value: 1.3, dec: 2 },
      ],
      tip: "By <b>AM ≥ GM</b>, for positive terms: (a+b)/2 ≥ √(ab), with equality iff all terms are equal!",
      render(ctx, { w, h, P }, st) {
        const { d, r } = st.params;
        const ap = Array.from({ length: 8 }, (_, i) => 1 + i * d);
        const gp = Array.from({ length: 8 }, (_, i) => Math.pow(r, i));
        const yMax = Math.max(...ap, ...gp, 6) * 1.15;
        const plt = plotArea(ctx, { w, h }, 0.5, 8.5, 0, yMax, P).grid(1, yMax / 5).axes("Term n", "Value", 1);
        ap.forEach((v, i) => plt.dot(i + 1, v, P.primary, 5));
        gp.forEach((v, i) => plt.dot(i + 1, v, P.warm, 5));
        draw.pill(ctx, "AP (linear)", w - 16, 26, P, P.primary, "right");
        draw.pill(ctx, "GP (exponential)", w - 16, 50, P, P.warm, "right");
        st.memo = { sAp: ap.reduce((a, b) => a + b, 0), sGp: gp.reduce((a, b) => a + b, 0) };
      },
      readout(st) {
        return { metrics: [["Sum AP (8)", fmtNum(st.memo.sAp, 1), "accent"], ["Sum GP (8)", fmtNum(st.memo.sGp, 1), "amber"]], formula: `Sum of infinite GP (|r| &lt; 1): S_∞ = a / (1 − r)` };
      },
    },

    pascal: {
      title: "Pascal's Triangle & Binomial Coefficients",
      summary: "Highlight rows of ⁿCᵣ and see how each entry is the sum of the two directly above it.",
      animated: false,
      sliders: [{ id: "n", label: "Row n", min: 1, max: 8, step: 1, value: 5, dec: 0 }],
      tip: "Sum of all entries in row n = <b>2ⁿ</b>. Alternating sum ⁿC₀ − ⁿC₁ + ⁿC₂ − … = <b>0</b>.",
      render(ctx, { w, h, P }, st) {
        const nMax = st.params.n;
        const rowH = clamp((h - 32) / (nMax + 1), 22, 34);
        const C = (n, r) => (r === 0 || r === n ? 1 : C(n - 1, r - 1) + C(n - 1, r));
        for (let n = 0; n <= nMax; n++) {
          const y = 26 + n * rowH;
          const gap = Math.min(44, (w - 40) / (nMax + 1.5));
          for (let r = 0; r <= n; r++) {
            const x = w / 2 + (r - n / 2) * gap;
            const last = n === nMax;
            draw.circle(ctx, x, y, last ? 14 : 11, last ? P.warm : P.fillSoft, last ? P.warm : P.primary, 1.2);
            draw.label(ctx, String(C(n, r)), x, y + 3.5, last ? "#fff" : P.ink, last ? 10 : 9.5, "center", "700");
          }
        }
        st.memo = { n: nMax, sum: 2 ** nMax };
      },
      readout(st) {
        return { metrics: [["Row n", String(st.memo.n)], ["Row Sum 2ⁿ", String(st.memo.sum), "accent"]], formula: `ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ  (Pascal's identity)` };
      },
    },

    binom: {
      title: "Binomial Probability Distribution",
      summary: "Bars for P(X = k) = ⁿCₖ pᵏ (1−p)ⁿ⁻ᵏ showing peak near mean np.",
      animated: false,
      sliders: [
        { id: "n", label: "Trials n", min: 2, max: 14, step: 1, value: 8, dec: 0 },
        { id: "p", label: "Prob p", min: 0.1, max: 0.9, step: 0.05, value: 0.4, dec: 2 },
      ],
      tip: "For B(n, p): Mean <b>μ = np</b> · Variance <b>σ² = npq</b> · Always satisfies <b>σ² &lt; μ</b>!",
      render(ctx, { w, h, P }, st) {
        const { n, p } = st.params, q = 1 - p;
        const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
        const probs = Array.from({ length: n + 1 }, (_, k) => (fact(n) / (fact(k) * fact(n - k))) * p ** k * q ** (n - k));
        const mx = Math.max(...probs);
        draw.bars(ctx, probs.map((pr, k) => ({ label: String(k), frac: pr / mx, color: Math.abs(k - n * p) < 0.6 ? P.warm : P.primary, valText: pr > 0.08 ? fmtNum(pr, 2) : "" })), 28, h - 32, w - 56, h - 68, P);
        st.memo = { mean: n * p, var: n * p * q };
      },
      readout(st) {
        return { metrics: [["Mean np", fmtNum(st.memo.mean, 2), "accent"], ["Var npq", fmtNum(st.memo.var, 2), "amber"]], formula: `σ² = np(1 − p) &lt; np  always` };
      },
    },

    stats: {
      title: "Mean, Variance & Spread",
      summary: "Shift spread σ to see how dispersion stretches the bell curve while mean μ stays anchored.",
      animated: false,
      sliders: [
        { id: "mu", label: "Mean μ", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
        { id: "sd", label: "Std Dev σ", min: 0.5, max: 2.5, step: 0.1, value: 1.0, dec: 1 },
      ],
      tip: "Adding a constant to every value shifts Mean but keeps <b>Variance unchanged</b>. Multiplying by k multiplies Variance by <b>k²</b>!",
      render(ctx, { w, h, P }, st) {
        const { mu, sd } = st.params;
        const g = (x) => (1 / (sd * Math.sqrt(TAU))) * Math.exp(-(((x - mu) ** 2) / (2 * sd * sd)));
        const plt = plotArea(ctx, { w, h }, -6, 6, 0, 0.9, P).grid(2, 0.2).axes("x", "density", 2);
        plt.shade(g, P.fillSoft, mu - sd, mu + sd);
        plt.plot(g, P.primary, 2.8);
        plt.vline(mu, P.warm, [4, 4]);
        st.memo = { mu, sd, v: sd * sd };
      },
      readout(st) {
        return { metrics: [["Mean μ", fmtNum(st.memo.mu, 1), "accent"], ["Variance σ²", fmtNum(st.memo.v, 2), "amber"]], formula: `Shaded ±1σ band covers ~<b>68.3%</b> of a normal distribution` };
      },
    },

    matrix2: {
      title: "2×2 Matrix Linear Transformation",
      summary: "See how matrix A maps the unit square — signed area equals det(A).",
      animated: false,
      sliders: [
        { id: "a", label: "a₁₁", min: -2, max: 2.5, step: 0.25, value: 1.5, dec: 2 },
        { id: "b", label: "a₁₂", min: -2, max: 2, step: 0.25, value: 0.5, dec: 2 },
        { id: "c", label: "a₂₁", min: -2, max: 2, step: 0.25, value: 0, dec: 2 },
        { id: "d", label: "a₂₂", min: -2, max: 2.5, step: 0.25, value: 1, dec: 2 },
      ],
      tip: "If <b>det(A) = 0</b>, the unit square collapses to a line/point and the matrix is <b>singular (non-invertible)</b>.",
      render(ctx, { w, h, P }, st) {
        const { a, b, c, d } = st.params;
        const det = a * d - b * c;
        const plt = plotArea(ctx, { w, h }, -3.5, 3.5, -3.5, 3.5, P, { equal: true }).grid(1, 1).axes("x", "y", 1, 1);
        ctx.save(); ctx.fillStyle = det >= 0 ? P.fillSoft : P.fillRose;
        ctx.strokeStyle = det >= 0 ? P.primary : P.rose; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(plt.px(0), plt.py(0));
        ctx.lineTo(plt.px(a), plt.py(c));
        ctx.lineTo(plt.px(a + b), plt.py(c + d));
        ctx.lineTo(plt.px(b), plt.py(d));
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        st.memo = { det, tr: a + d };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["det(A)", fmtNum(m.det, 2), Math.abs(m.det) < 0.01 ? "rose" : "green"], ["Trace", fmtNum(m.tr, 2), "accent"]],
          formula: Math.abs(m.det) < 0.01 ? `<b>Singular</b> — area collapsed, A⁻¹ does not exist` : `Area scaling factor = |det(A)| = <b>${fmtNum(Math.abs(m.det), 2)}</b>`,
        };
      },
    },

    linsys: {
      title: "2-Line System Consistency & Cramer's Rule",
      summary: "Parallel, coincident, or uniquely intersecting lines mapped directly to determinant Δ.",
      animated: false,
      sliders: [
        { id: "m2", label: "Slope m₂", min: -2, max: 2, step: 0.25, value: -1, dec: 2 },
        { id: "c2", label: "Intercept c₂", min: -3, max: 3, step: 0.5, value: 1, dec: 1 },
      ],
      presets: [
        { label: "No Solution (Parallel)", set: { m2: 1, c2: 2 } },
        { label: "Infinite Solutions", set: { m2: 1, c2: 0 } },
      ],
      tip: "By Cramer's rule: <b>Δ ≠ 0</b> (unique), <b>Δ = 0 &amp; Δₓ=Δᵧ=0</b> (check parallel vs coincident!), <b>Δ = 0 &amp; some Δᵢ ≠ 0</b> (inconsistent).",
      render(ctx, { w, h, P }, st) {
        const { m2, c2 } = st.params;
        const plt = plotArea(ctx, { w, h }, -5, 5, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => x, P.primary, 2.6);
        plt.plot((x) => m2 * x + c2, P.warm, 2.6);
        const sameSlope = Math.abs(m2 - 1) < 1e-4;
        if (!sameSlope) {
          const xi = c2 / (1 - m2);
          plt.dot(xi, xi, P.green, 6, `(${fmtNum(xi, 1)}, ${fmtNum(xi, 1)})`, P);
          st.memo = { status: "Unique Solution", tone: "green" };
        } else {
          st.memo = Math.abs(c2) < 1e-4 ? { status: "Infinite (Coincident)", tone: "amber" } : { status: "No Solution (Parallel)", tone: "rose" };
        }
      },
      readout(st) {
        return { metrics: [["Consistency", st.memo.status, st.memo.tone]], formula: `Line 1: y = x  |  Line 2: y = ${fmtNum(st.params.m2, 2)}x + ${fmtNum(st.params.c2, 1)}` };
      },
    },

    limit: {
      title: "Limits & Left/Right Hand Approach",
      summary: "Watch f(x) converge toward L as x approaches a from both sides (LHL vs RHL).",
      animated: false,
      modes: [{ id: "fn", label: "Function", value: "sinc", options: [["sinc", "sin(x)/x at 0"], ["hole", "(x²−1)/(x−1) at 1"], ["jump", "sgn(x) at 0"]] }],
      sliders: [{ id: "dx", label: "Offset δ", min: 0.05, max: 1.5, step: 0.05, value: 0.4, dec: 2 }],
      tip: "Standard JEE limit: <b>lim (x→0) sin(x)/x = 1</b> (radians ONLY!). Always check LHL = RHL for piecewise/absolute-value limits.",
      render(ctx, { w, h, P }, st) {
        const fn = st.params.fn, dx = st.params.dx;
        const f = fn === "sinc" ? (x) => (Math.abs(x) < 1e-4 ? NaN : Math.sin(x) / x)
                : fn === "hole" ? (x) => (Math.abs(x - 1) < 1e-4 ? NaN : (x * x - 1) / (x - 1))
                : (x) => (x > 0 ? 1 : x < 0 ? -1 : NaN);
        const x0 = fn === "hole" ? 1 : 0;
        const plt = plotArea(ctx, { w, h }, x0 - 3.5, x0 + 3.5, -1.6, 3.2, P).grid(1, 1).axes("x", "y", 1, 1);
        plt.plot(f, P.primary, 2.8);
        plt.dot(x0 - dx, f(x0 - dx), P.green, 5.5, "LHL", P);
        plt.dot(x0 + dx, f(x0 + dx), P.rose, 5.5, "RHL", P);
        st.memo = { fn, lhl: f(x0 - dx), rhl: f(x0 + dx), exists: fn !== "jump" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["LHL", fmtNum(m.lhl, 3), "green"], ["RHL", fmtNum(m.rhl, 3), "rose"], ["Limit", m.exists ? "Exists" : "Does NOT exist", m.exists ? "green" : "rose"]],
          formula: m.exists ? `LHL and RHL converge to the same finite value <b>${m.fn === "hole" ? "2" : "1"}</b>` : `LHL (−1) ≠ RHL (+1) → <b>Limit does not exist</b>`,
        };
      },
    },

    tangent: {
      title: "Derivative as Tangent Slope",
      summary: "Move point P(x, f(x)) to watch the live tangent line and slope f'(x) update instantaneously.",
      animated: false,
      sliders: [{ id: "x0", label: "Point x₀", min: -2.2, max: 2.2, step: 0.1, value: 1.0, dec: 1 }],
      tip: "Tangent is horizontal where <b>f'(x₀) = 0</b> and vertical where <b>f'(x₀) → ∞</b>.",
      render(ctx, { w, h, P }, st) {
        const x0 = st.params.x0;
        const f = (x) => 0.35 * x ** 3 - x;
        const df = (x) => 1.05 * x * x - 1;
        const y0 = f(x0), m = df(x0);
        const plt = plotArea(ctx, { w, h }, -3, 3, -3, 3, P).grid(1, 1).axes("x", "y", 1, 1);
        plt.plot(f, P.primary, 2.8);
        plt.plot((x) => y0 + m * (x - x0), P.warm, 2.2, x0 - 1.5, x0 + 1.5);
        plt.dot(x0, y0, P.warm, 6);
        st.memo = { x0, y0, m };
      },
      readout(st) {
        return { metrics: [["Slope f'(x₀)", fmtNum(st.memo.m, 2), "accent"]], formula: `Tangent: y − (${fmtNum(st.memo.y0, 2)}) = <b>${fmtNum(st.memo.m, 2)}</b>(x − ${fmtNum(st.memo.x0, 1)})` };
      },
    },

    extrema: {
      title: "Local Maxima, Minima & Inflection",
      summary: "Spot f'(x) = 0 stationary points and distinguish max (f'' < 0) vs min (f'' > 0).",
      animated: false,
      sliders: [{ id: "b", label: "Shift coeff", min: -4, max: -0.5, step: 0.25, value: -3, dec: 2 }],
      tip: "f'(x) = 0 is necessary but <b>NOT sufficient</b> for an extremum (e.g. x³ at x = 0 is a point of inflection!).",
      render(ctx, { w, h, P }, st) {
        const b = st.params.b;
        const f = (x) => x ** 3 / 3 + b * x;
        const xc = Math.sqrt(Math.max(0.01, -b));
        const plt = plotArea(ctx, { w, h }, -3.5, 3.5, -6, 6, P).grid(1, 2).axes("x", "y", 1, 2);
        plt.plot(f, P.primary, 2.8);
        plt.dot(-xc, f(-xc), P.green, 6, "Max", P);
        plt.dot(xc, f(xc), P.rose, 6, "Min", P);
        plt.dot(0, 0, P.accent, 5, "Inflection", P);
        st.memo = { xc };
      },
      readout(st) {
        return { metrics: [["Local Max at", `x = −${fmtNum(st.memo.xc, 2)}`, "green"], ["Local Min at", `x = +${fmtNum(st.memo.xc, 2)}`, "rose"]], formula: `f''(x) = 2x → changes sign at x = 0 (inflection)` };
      },
    },

    riemann: {
      title: "Definite Integral & Riemann Sums",
      summary: "Increase rectangle count n to watch the Riemann sum converge toward the exact area ∫₀³ (x²/3 + 1) dx.",
      animated: false,
      sliders: [{ id: "n", label: "Rectangles n", min: 3, max: 40, step: 1, value: 8, dec: 0 }],
      tip: "Definite integral represents <b>signed area</b> — regions below the x-axis contribute negatively!",
      render(ctx, { w, h, P }, st) {
        const n = st.params.n, f = (x) => (x * x) / 3 + 1, dx = 3 / n;
        const plt = plotArea(ctx, { w, h }, 0, 3.2, 0, 4.4, P).grid(0.5, 1).axes("x", "y", 1, 1);
        let sum = 0;
        for (let i = 0; i < n; i++) {
          const x = i * dx + dx / 2, hVal = f(x);
          sum += hVal * dx;
          ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 1;
          ctx.fillRect(plt.px(i * dx), plt.py(hVal), plt.sx * dx, plt.py(0) - plt.py(hVal));
          ctx.strokeRect(plt.px(i * dx), plt.py(hVal), plt.sx * dx, plt.py(0) - plt.py(hVal));
        }
        plt.plot(f, P.warm, 2.8, 0, 3);
        st.memo = { n, sum, exact: 6.0 };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Riemann Sum", fmtNum(m.sum, 3), "accent"], ["Exact ∫", "6.000", "green"]], formula: `Error = ${fmtNum(Math.abs(m.sum - m.exact), 4)}  (n = ${m.n})` };
      },
    },

    area: {
      title: "Area Bounded Between Two Curves",
      summary: "Shaded integral ∫ (y_top − y_bot) dx between parabola y = x² and line y = mx + 2.",
      animated: false,
      sliders: [{ id: "m", label: "Line slope m", min: -1, max: 2, step: 0.25, value: 1, dec: 2 }],
      tip: "Standard shortcut for parabola + chord: area bounded = <b>8a²/3m³</b> (or simply integrate between intersection roots!).",
      render(ctx, { w, h, P }, st) {
        const m = st.params.m;
        const disc = m * m + 8;
        const x1 = (m - Math.sqrt(disc)) / 2, x2 = (m + Math.sqrt(disc)) / 2;
        const plt = plotArea(ctx, { w, h }, -3, 3.5, -1, 7, P).grid(1, 2).axes("x", "y", 1, 2);
        plt.shade((x) => m * x + 2, P.fillSoft, x1, x2, (x) => x * x);
        plt.plot((x) => x * x, P.primary, 2.6);
        plt.plot((x) => m * x + 2, P.warm, 2.6);
        const area = ((x2 - x1) ** 3) / 6;
        st.memo = { x1, x2, area };
      },
      readout(st) {
        return { metrics: [["Area", fmtNum(st.memo.area, 3), "accent"]], formula: `A = ∫ (${fmtNum(st.memo.x1, 2)} → ${fmtNum(st.memo.x2, 2)}) (line − x²) dx = <b>${fmtNum(st.memo.area, 3)}</b>` };
      },
    },

    antideriv: {
      title: "Antiderivative Family F(x) + C",
      summary: "Every curve in the family shares the exact same slope f(x) at every x — vertical shift is +C.",
      animated: false,
      sliders: [{ id: "C", label: "Constant C", min: -3, max: 3, step: 0.5, value: 0, dec: 1 }],
      tip: "Always add <b>+ C</b> in indefinite integration — initial condition (x₀, y₀) pins down the unique curve!",
      render(ctx, { w, h, P }, st) {
        const C = st.params.C;
        const plt = plotArea(ctx, { w, h }, -3, 3, -4.5, 4.5, P).grid(1, 1).axes("x", "y", 1, 1);
        [-2, -1, 0, 1, 2].forEach((c) => plt.plot((x) => x * x / 2 + c, P.soft, 1.3));
        plt.plot((x) => x * x / 2 + C, P.primary, 3);
        st.memo = { C };
      },
      readout(st) {
        return { formula: `∫ x dx = <b>x²/2 + (${fmtNum(st.memo.C, 1)})</b>` };
      },
    },

    slope: {
      title: "ODE Slope Field (dy/dx = x − y)",
      summary: "Direction segments show tangent slopes everywhere; highlighted solution passes through (0, y₀).",
      animated: false,
      sliders: [{ id: "y0", label: "Initial y(0)", min: -2, max: 3, step: 0.5, value: 1, dec: 1 }],
      tip: "For linear ODE <b>dy/dx + P(x)y = Q(x)</b>, integrating factor is <b>IF = e^(∫P dx)</b>.",
      render(ctx, { w, h, P }, st) {
        const y0 = st.params.y0;
        const plt = plotArea(ctx, { w, h }, -2.5, 3.5, -2.5, 3.5, P, { equal: true }).grid(1, 1).axes("x", "y", 1, 1);
        for (let x = -2; x <= 3; x += 0.5) {
          for (let y = -2; y <= 3; y += 0.5) {
            const s = x - y, ang = Math.atan(s);
            const dx = Math.cos(ang) * 0.17, dy = Math.sin(ang) * 0.17;
            draw.line(ctx, plt.px(x - dx), plt.py(y - dy), plt.px(x + dx), plt.py(y + dy), P.soft, 1.4);
          }
        }
        plt.plot((x) => x - 1 + (y0 + 1) * Math.exp(-x), P.warm, 2.8);
        plt.dot(0, y0, P.green, 5.5, `(0, ${y0})`, P);
      },
      readout(st) {
        return { formula: `Exact solution: y = x − 1 + (${fmtNum(st.params.y0 + 1, 1)})·e^(−x)` };
      },
    },

    sline: {
      title: "Straight Line: Slope & Intercept",
      summary: "Interactive y = mx + c showing angle of inclination θ = tan⁻¹(m) and intercepts.",
      animated: false,
      sliders: [
        { id: "m", label: "Slope m", min: -3, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "c", label: "Intercept c", min: -3, max: 3, step: 0.5, value: 1, dec: 1 },
      ],
      tip: "Two lines are perpendicular iff <b>m₁·m₂ = −1</b> (excluding horizontal/vertical axis pair).",
      render(ctx, { w, h, P }, st) {
        const { m, c } = st.params;
        const plt = plotArea(ctx, { w, h }, -5, 5, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => m * x + c, P.primary, 2.8);
        plt.dot(0, c, P.warm, 5.5, `(0, ${c})`, P);
        st.memo = { m, c, ang: Math.atan(m) / DEG };
      },
      readout(st) {
        return { metrics: [["Inclination θ", `${fmtNum(st.memo.ang, 1)}°`, "accent"]], formula: `y = ${fmtNum(st.memo.m, 2)}x + (${fmtNum(st.memo.c, 1)})` };
      },
    },

    pairlines: {
      title: "Homogeneous Pair of Lines (ax²+2hxy+by²=0)",
      summary: "Angle between two lines through origin depends only on h² − ab and a + b.",
      animated: false,
      sliders: [
        { id: "h", label: "h", min: -3, max: 3, step: 0.25, value: 2, dec: 2 },
        { id: "b", label: "b (a=1)", min: -3, max: 3, step: 0.25, value: -1, dec: 2 },
      ],
      tip: "Lines are <b>perpendicular</b> iff <b>a + b = 0</b>, and <b>coincident</b> iff <b>h² = ab</b>!",
      render(ctx, { w, h: H, P }, st) {
        const { h, b } = st.params, a = 1;
        const disc = h * h - a * b;
        const plt = plotArea(ctx, { w, h: H }, -4, 4, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        if (disc >= 0 && Math.abs(b) > 0.05) {
          const m1 = (-h + Math.sqrt(disc)) / b, m2 = (-h - Math.sqrt(disc)) / b;
          plt.plot((x) => m1 * x, P.primary, 2.6);
          plt.plot((x) => m2 * x, P.warm, 2.6);
          const ang = Math.atan(Math.abs((2 * Math.sqrt(disc)) / (a + b || 1e-4))) / DEG;
          st.memo = { real: true, ang: Math.abs(a + b) < 1e-4 ? 90 : ang };
        } else st.memo = { real: false, ang: 0 };
      },
      readout(st) {
        return { formula: st.memo.real ? `Angle between lines = <b>${fmtNum(st.memo.ang, 1)}°</b>` : `h² &lt; ab → <b>Imaginary lines</b> (only origin is real)` };
      },
    },

    circle: {
      title: "Circle & Tangent from Point P",
      summary: "Standard circle x² + y² = r² with tangent line at angle θ always perpendicular to the radius.",
      animated: false,
      sliders: [
        { id: "r", label: "Radius r", min: 1, max: 3.5, step: 0.25, value: 2.5, dec: 2 },
        { id: "deg", label: "Point θ", min: 0, max: 360, step: 10, value: 40, unit: "°", dec: 0 },
      ],
      tip: "Tangent to x²+y² = r² at (x₁, y₁) is simply <b>xx₁ + yy₁ = r²</b> (T = 0 rule!).",
      render(ctx, { w, h, P }, st) {
        const { r, deg } = st.params, th = deg * DEG;
        const x1 = r * Math.cos(th), y1 = r * Math.sin(th);
        const plt = plotArea(ctx, { w, h }, -4.5, 4.5, -4.5, 4.5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        draw.circle(ctx, plt.px(0), plt.py(0), r * plt.sx, P.fillSoft, P.primary, 2.4);
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(x1), plt.py(y1), P.green, 2);
        if (Math.abs(y1) > 0.1) plt.plot((x) => (r * r - x * x1) / y1, P.warm, 2.2);
        else plt.vline(x1, P.warm, null, 2.2);
        plt.dot(x1, y1, P.warm, 6);
      },
      readout(st) {
        return { formula: `x² + y² = <b>${fmtNum(st.params.r ** 2, 2)}</b>  (radius ⊥ tangent)` };
      },
    },

    parabola: {
      title: "Parabola y² = 4ax (Focus & Directrix)",
      summary: "Every point P on the parabola satisfies PF = PM (eccentricity e = 1).",
      animated: false,
      sliders: [
        { id: "a", label: "Focus a", min: 0.5, max: 2.5, step: 0.25, value: 1.0, dec: 2 },
        { id: "t", label: "Param t", min: -2, max: 2, step: 0.1, value: 1.2, dec: 1 },
      ],
      tip: "Latus rectum length = <b>4a</b> · Parametric point is <b>(at², 2at)</b> · Tangent at t: <b>ty = x + at²</b>.",
      render(ctx, { w, h, P }, st) {
        const { a, t } = st.params;
        const px = a * t * t, py = 2 * a * t;
        const plt = plotArea(ctx, { w, h }, -3, 6, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.vline(-a, P.rose, [5, 4], 1.8);
        plt.plot((x) => Math.sqrt(Math.max(0, 4 * a * x)), P.primary, 2.6, 0, 6);
        plt.plot((x) => -Math.sqrt(Math.max(0, 4 * a * x)), P.primary, 2.6, 0, 6);
        plt.dot(a, 0, P.warm, 5.5, "F", P);
        plt.dot(px, py, P.green, 5.5, "P", P);
        draw.line(ctx, plt.px(a), plt.py(0), plt.px(px), plt.py(py), P.green, 1.5, [4, 3]);
        draw.line(ctx, plt.px(-a), plt.py(py), plt.px(px), plt.py(py), P.rose, 1.5, [4, 3]);
      },
      readout(st) {
        const a = st.params.a;
        return { metrics: [["Focus", `(${a}, 0)`, "amber"], ["Latus Rectum", fmtNum(4 * a, 1), "accent"]], formula: `PF = PM = <b>${fmtNum(a * st.params.t ** 2 + a, 2)}</b>  (e = 1)` };
      },
    },

    ellipse: {
      title: "Ellipse & Eccentricity e < 1",
      summary: "Adjust semi-axes a and b to see foci move and confirm SP + S'P = 2a everywhere.",
      animated: false,
      sliders: [
        { id: "a", label: "Semi-major a", min: 1.5, max: 4.5, step: 0.25, value: 3.5, dec: 2 },
        { id: "b", label: "Semi-minor b", min: 1.0, max: 3.5, step: 0.25, value: 2.0, dec: 2 },
      ],
      tip: "For a &gt; b: <b>b² = a²(1 − e²)</b>, foci at <b>(±ae, 0)</b>, latus rectum = <b>2b² / a</b>.",
      render(ctx, { w, h, P }, st) {
        const a = Math.max(st.params.a, st.params.b), b = Math.min(st.params.a, st.params.b);
        const e = Math.sqrt(Math.max(0, 1 - (b * b) / (a * a)));
        const plt = plotArea(ctx, { w, h }, -5, 5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        ctx.ellipse(plt.px(0), plt.py(0), a * plt.sx, b * plt.sy, 0, 0, TAU); ctx.stroke(); ctx.restore();
        plt.dot(a * e, 0, P.warm, 5.5, "S", P);
        plt.dot(-a * e, 0, P.warm, 5.5, "S'", P);
        st.memo = { a, b, e, lr: (2 * b * b) / a };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Eccentricity e", fmtNum(m.e, 3), "accent"], ["Latus Rectum", fmtNum(m.lr, 2), "amber"]], formula: `SP + S'P = 2a = <b>${fmtNum(2 * m.a, 2)}</b>` };
      },
    },

    hyperbola: {
      title: "Hyperbola & Asymptotes (e > 1)",
      summary: "Two open branches approaching y = ±(b/a)x with |SP − S'P| = 2a.",
      animated: false,
      sliders: [
        { id: "a", label: "a", min: 0.8, max: 3, step: 0.2, value: 1.5, dec: 1 },
        { id: "b", label: "b", min: 0.8, max: 3, step: 0.2, value: 1.5, dec: 1 },
      ],
      tip: "For a <b>rectangular hyperbola</b> (a = b), eccentricity is always <b>e = √2</b> and asymptotes meet at 90°!",
      render(ctx, { w, h, P }, st) {
        const { a, b } = st.params, e = Math.sqrt(1 + (b * b) / (a * a));
        const plt = plotArea(ctx, { w, h }, -5, 5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => (b / a) * x, P.soft, 1.4, -5, 5, 60, [4, 4]);
        plt.plot((x) => -(b / a) * x, P.soft, 1.4, -5, 5, 60, [4, 4]);
        plt.plot((x) => (Math.abs(x) < a ? NaN : b * Math.sqrt((x * x) / (a * a) - 1)), P.primary, 2.6);
        plt.plot((x) => (Math.abs(x) < a ? NaN : -b * Math.sqrt((x * x) / (a * a) - 1)), P.primary, 2.6);
        plt.dot(a * e, 0, P.warm, 5.5, "S", P); plt.dot(-a * e, 0, P.warm, 5.5, "S'", P);
        st.memo = { e, lr: (2 * b * b) / a };
      },
      readout(st) {
        return { metrics: [["Eccentricity e", fmtNum(st.memo.e, 3), "accent"], ["Latus Rectum", fmtNum(st.memo.lr, 2), "amber"]], formula: `b² = a²(e² − 1)  →  e = <b>${fmtNum(st.memo.e, 3)}</b>` };
      },
    },

    conics: {
      title: "Unified Conic Section Explorer",
      summary: "One slider for eccentricity e sweeps Circle (0) → Ellipse → Parabola (1) → Hyperbola (>1).",
      animated: false,
      sliders: [{ id: "e", label: "Eccentricity e", min: 0, max: 1.8, step: 0.05, value: 0.6, dec: 2 }],
      presets: [
        { label: "Circle (0)", set: { e: 0 } },
        { label: "Ellipse (0.6)", set: { e: 0.6 } },
        { label: "Parabola (1)", set: { e: 1.0 } },
        { label: "Hyperbola (1.4)", set: { e: 1.4 } },
      ],
      tip: "Polar form of ALL conics with focus at origin: <b>r = l / (1 + e cos θ)</b>!",
      render(ctx, { w, h, P }, st) {
        const e = st.params.e, l = 2.0;
        const plt = plotArea(ctx, { w, h }, -5, 5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        let down = false;
        for (let i = 0; i <= 360; i++) {
          const th = i * DEG, denom = 1 + e * Math.cos(th);
          if (denom <= 0.14) { down = false; continue; }
          const r = l / denom;
          if (r > 7) { down = false; continue; }
          const px = plt.px(r * Math.cos(th)), py = plt.py(r * Math.sin(th));
          if (down) ctx.lineTo(px, py); else { ctx.moveTo(px, py); down = true; }
        }
        ctx.stroke(); ctx.restore();
        plt.dot(0, 0, P.warm, 5.5, "Focus", P);
        st.memo = { e, typ: e === 0 ? "Circle" : e < 1 ? "Ellipse" : e === 1 ? "Parabola" : "Hyperbola" };
      },
      readout(st) {
        return { metrics: [["Conic Type", st.memo.typ, "accent"], ["e", fmtNum(st.memo.e, 2)]], formula: `r = 2 / (1 + ${fmtNum(st.memo.e, 2)} cos θ)` };
      },
    },

    vec2: {
      title: "2-D Vector Addition & Dot Product",
      summary: "Adjust angle θ between u and v to see resultant |u + v| and scalar projection u·v.",
      animated: false,
      sliders: [{ id: "deg", label: "Angle θ", min: 0, max: 180, step: 5, value: 50, unit: "°", dec: 0 }],
      tip: "Vectors are <b>orthogonal</b> iff <b>u·v = 0</b> (θ = 90°). Maximum resultant occurs at θ = 0°.",
      render(ctx, { w, h, P }, st) {
        const th = st.params.deg * DEG, u = [2.6, 0], v = [2.2 * Math.cos(th), 2.2 * Math.sin(th)];
        const plt = plotArea(ctx, { w, h }, -3, 5.5, -1, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(u[0]), plt.py(u[1]), P.primary, 2.8, "u");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(v[0]), plt.py(v[1]), P.rose, 2.8, "v");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(u[0] + v[0]), plt.py(u[1] + v[1]), P.green, 2.6, "u+v");
        st.memo = { dot: u[0] * v[0] + u[1] * v[1], mag: Math.hypot(u[0] + v[0], u[1] + v[1]) };
      },
      readout(st) {
        return { metrics: [["u · v", fmtNum(st.memo.dot, 2), "accent"], ["|u + v|", fmtNum(st.memo.mag, 2), "green"]], formula: `u·v = |u||v|cos(${st.params.deg}°) = <b>${fmtNum(st.memo.dot, 2)}</b>` };
      },
    },

    vec3: {
      title: "3-D Cross Product (a × b)",
      summary: "Drag to rotate — watch the normal vector a × b stand perpendicular to the parallelogram plane.",
      hint: "Drag to rotate 3D",
      setup(st) { st.memo.rx = 0.4; st.memo.ry = 0.6; },
      onDrag(st, x, y, ph) {
        if (ph === "down") { st.memo.lx = x; st.memo.ly = y; st.running = false; }
        else if (ph === "move") { st.memo.ry += (x - st.memo.lx) * 0.015; st.memo.rx = clamp(st.memo.rx + (y - st.memo.ly) * 0.012, -1.2, 1.2); st.memo.lx = x; st.memo.ly = y; }
      },
      tip: "Magnitude <b>|a × b| = |a||b| sin θ</b> equals the <b>area of the parallelogram</b> spanned by a and b.",
      render(ctx, { w, h, P }, st) {
        const rx = st.memo.rx ?? 0.4, ry = (st.memo.ry ?? 0.6) + (st.running ? st.t * 0.45 : 0);
        const cx = w / 2, cy = h * 0.56, sc = 78;
        const p = (pt) => draw.project3D(pt, rx, ry, cx, cy, sc);
        const o = p([0, 0, 0]), a = p([1.4, 0, 0.2]), b = p([0.2, 0, 1.3]), n = p([0, 1.3, 0]);
        draw.arrow(ctx, o[0], o[1], a[0], a[1], P.primary, 2.8, "a");
        draw.arrow(ctx, o[0], o[1], b[0], b[1], P.rose, 2.8, "b");
        draw.arrow(ctx, o[0], o[1], n[0], n[1], P.green, 3, "a × b");
      },
      readout() { return { formula: `<b>(a × b) ⊥ a</b> and <b>(a × b) ⊥ b</b>  (Right-hand thumb rule)` }; },
    },

    plane3: {
      title: "3-D Plane & Normal Vector",
      summary: "Rotate the plane ax + by + cz = d and inspect its perpendicular normal vector n = (a, b, c).",
      hint: "Drag to rotate 3D",
      setup(st) { st.memo.rx = 0.42; st.memo.ry = 0.5; },
      onDrag(st, x, y, ph) {
        if (ph === "down") { st.memo.lx = x; st.memo.ly = y; st.running = false; }
        else if (ph === "move") { st.memo.ry += (x - st.memo.lx) * 0.015; st.memo.rx = clamp(st.memo.rx + (y - st.memo.ly) * 0.012, -1.2, 1.2); st.memo.lx = x; st.memo.ly = y; }
      },
      tip: "Distance from point (x₁, y₁, z₁) to plane ax + by + cz + d = 0 is <b>|ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²)</b>.",
      render(ctx, { w, h, P }, st) {
        const rx = st.memo.rx ?? 0.42, ry = (st.memo.ry ?? 0.5) + (st.running ? st.t * 0.4 : 0);
        const cx = w / 2, cy = h * 0.54, sc = 74;
        const p = (pt) => draw.project3D(pt, rx, ry, cx, cy, sc);
        const corners = [p([-1.2, 0, -1.2]), p([1.2, 0, -1.2]), p([1.2, 0, 1.2]), p([-1.2, 0, 1.2])];
        ctx.save(); ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 2;
        ctx.beginPath(); corners.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        const o = p([0, 0, 0]), n = p([0, 1.25, 0]);
        draw.arrow(ctx, o[0], o[1], n[0], n[1], P.warm, 3, "normal n");
      },
      readout() { return { formula: `Equation of plane through r₀: <b>(r − r₀) · n = 0</b>` }; },
    },
  };

  SL.register("maths", MODELS);
})();
