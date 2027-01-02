/* JEE Main 2027 Studio Lab — Mathematics 3Blue1Brown Visual Intuition Edition (29 Models)
 * Built so the geometric logic clicks immediately just by watching.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, draw, plotArea } = SL;

  const MODELS = {
    venn: {
      title: "Venn Diagram & De Morgan Visual Proof",
      summary: "Highlight union, intersection, difference, symmetric difference, and complement regions cleanly.",
      animated: false,
      modes: [{ id: "op", label: "Operation", value: "inter", options: [["union", "A ∪ B"], ["inter", "A ∩ B"], ["diff", "A − B"], ["sym", "A Δ B"], ["comp", "(A ∪ B)′"]] }],
      tip: "Inclusion–exclusion: <b>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</b> (the overlap gets counted twice, so subtract once!).",
      render(ctx, { w, h, P }, st) {
        const op = st.params.op;
        const cx = w / 2, cy = h / 2, r = 68, d = 44;
        draw.rect(ctx, cx, cy, w * 0.72, h * 0.76, op === "comp" ? P.fillSoft : P.bgAlt, P.axis, 12);
        const fillCirc = (x, c) => draw.circle(ctx, x, cy, r, c);
        if (op === "union") { fillCirc(cx - d, P.fillSoft); fillCirc(cx + d, P.fillSoft); }
        else if (op === "inter") { ctx.save(); ctx.beginPath(); ctx.arc(cx - d, cy, r, 0, TAU); ctx.clip(); fillCirc(cx + d, P.fillWarm); ctx.restore(); }
        else if (op === "diff") { fillCirc(cx - d, P.fillSoft); fillCirc(cx + d, P.bgAlt); }
        else if (op === "sym") { fillCirc(cx - d, P.fillSoft); fillCirc(cx + d, P.fillSoft); ctx.save(); ctx.beginPath(); ctx.arc(cx - d, cy, r, 0, TAU); ctx.clip(); fillCirc(cx + d, P.bgAlt); ctx.restore(); }
        else if (op === "comp") { fillCirc(cx - d, P.bgAlt); fillCirc(cx + d, P.bgAlt); }
        draw.circle(ctx, cx - d, cy, r, null, P.primary, 2.4);
        draw.circle(ctx, cx + d, cy, r, null, P.warm, 2.4);
        draw.label(ctx, "A", cx - d - 30, cy + 4, P.primary, 14, "center", "700");
        draw.label(ctx, "B", cx + d + 30, cy + 4, P.warm, 14, "center", "700");
        draw.label(ctx, "U", cx - w * 0.31, cy - h * 0.28, P.muted, 11, "left", "700");
        st.memo = { op };
      },
      readout(st) {
        const desc = { union: "In A OR B (or both)", inter: "In BOTH A AND B simultaneously", diff: "In A ONLY (strip out overlap B)", sym: "In A or B, EXCLUDING the overlap", comp: "Outside both A and B (= A′ ∩ B′)" }[st.memo.op];
        return { formula: `<b>${desc}</b>` };
      },
    },

    grapher: {
      title: "All Functions & Graph Transformations (Ghost vs Live)",
      summary: "Pick any of 12 JEE parent functions and toggle |f(x)|, f(|x|), |y| = f(x) or a·f(bx − h) + k — dashed parent vs live result!",
      animated: false,
      modes: [
        { id: "fn", label: "Parent f(x)", value: "abs", options: [
          ["abs", "|x|"], ["sq", "x²"], ["cube", "x³"], ["sin", "sin x"], ["cos", "cos x"], ["tan", "tan x"],
          ["exp", "eˣ"], ["ln", "ln x"], ["gif", "⌊x⌋"], ["frac", "{x}"], ["sgn", "sgn(x)"], ["inv", "1/x"],
        ]},
        { id: "tx", label: "Transform", value: "lin", options: [
          ["lin", "a·f(bx−h)+k"], ["absf", "|f(x)|"], ["fabs", "f(|x|)"], ["absy", "|y| = f(x)"],
        ]},
      ],
      sliders: [
        { id: "a", label: "Scale a", min: -2, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "b", label: "Freq b", min: 0.5, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "h", label: "Shift h", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
        { id: "k", label: "Shift k", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
      ],
      tip: "Inside f(bx − h), <b>h &gt; 0 moves RIGHT</b> and <b>b &gt; 1 compresses X by 1/b</b>. <b>|f(x)|</b> bounces negative values UP; <b>f(|x|)</b> deletes x&lt;0 &amp; mirrors R→L; <b>|y|=f(x)</b> keeps f(x)≥0 &amp; mirrors ↓!",
      render(ctx, { w, h: H, P }, st) {
        const { fn, tx, a, b, h, k } = st.params;
        const base = {
          abs: Math.abs,
          sq: (x) => x * x,
          cube: (x) => x * x * x,
          sin: Math.sin,
          cos: Math.cos,
          tan: (x) => (Math.abs(Math.cos(x)) < 0.08 ? NaN : Math.tan(x)),
          exp: Math.exp,
          ln: (x) => (x > 0.02 ? Math.log(x) : NaN),
          gif: Math.floor,
          frac: (x) => x - Math.floor(x),
          sgn: (x) => (Math.abs(x) < 0.05 ? NaN : x > 0 ? 1 : -1),
          inv: (x) => (Math.abs(x) < 0.08 ? NaN : 1 / x),
        }[fn] || Math.abs;
        const linFn = (x) => a * base(b * x - h) + k;
        const plt = plotArea(ctx, { w, h: H }, -5, 5, -4.5, 4.5, P).grid(1, 1).axes("x", "y", 1, 1);

        const plotSafe = (func, col, lw, dash = null) => {
          const steps = 420, xMin = -5, xMax = 5;
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          if (dash) ctx.setLineDash(dash);
          ctx.beginPath();
          let started = false, prevY = NaN;
          for (let i = 0; i <= steps; i++) {
            const x = xMin + (xMax - xMin) * (i / steps);
            const y = func(x);
            if (!Number.isFinite(y) || Math.abs(y) > 8.5 || (started && Math.abs(y - prevY) > (fn === "gif" || fn === "frac" || fn === "sgn" ? 0.65 : 3.2))) {
              started = false;
              prevY = NaN;
              continue;
            }
            const px = plt.px(x), py = plt.py(y);
            if (!started) { ctx.moveTo(px, py); started = true; }
            else { ctx.lineTo(px, py); }
            prevY = y;
          }
          ctx.stroke();
          ctx.restore();
        };

        plotSafe(base, P.soft, 1.6, [4, 4]);
        if (tx === "absf") {
          plotSafe((x) => Math.abs(linFn(x)), P.green, 3);
        } else if (tx === "fabs") {
          plotSafe((x) => linFn(Math.abs(x)), P.warm, 3);
        } else if (tx === "absy") {
          plotSafe((x) => { const v = linFn(x); return v >= 0 ? v : NaN; }, P.violet, 3);
          plotSafe((x) => { const v = linFn(x); return v >= 0 ? -v : NaN; }, P.violet, 3);
        } else {
          plotSafe(linFn, P.primary, 3);
        }
        if ((fn === "abs" || fn === "sq") && tx === "lin") {
          const vx = h / Math.max(0.25, b);
          draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(vx), plt.py(k), P.warm, 1.8);
          plt.dot(vx, k, P.warm, 5.5, `(${fmtNum(vx, 1)}, ${fmtNum(k, 1)})`, P);
        }
        st.memo = { fn, tx, a, b, h, k };
      },
      readout(st) {
        const m = st.memo;
        const inner = `${fmtNum(m.a, 2)}·f(${fmtNum(m.b, 2)}x − ${fmtNum(m.h, 1)}) + ${fmtNum(m.k, 1)}`;
        const lbl = m.tx === "absf" ? `y = | ${inner} |`
          : m.tx === "fabs" ? `y = f(|x|) transformed`
          : m.tx === "absy" ? `|y| = ${inner}  (exists only where RHS ≥ 0)`
          : `y = ${inner}`;
        return { formula: `<b>${lbl}</b>` };
      },
    },

    inverse: {
      title: "Inverse Function Mirror (y = x)",
      summary: "Watch the dashed chord connect (t, f(t)) straight across y = x to (f(t), t) — coordinates literally swap!",
      modes: [{ id: "f", label: "Pair", value: "exp", options: [["exp", "eˣ ↔ ln x"], ["sin", "sin x ↔ sin⁻¹x"], ["tan", "tan x ↔ tan⁻¹x"], ["cube", "x³ ↔ ∛x"]] }],
      tip: "Every point (a, b) on f becomes (b, a) on f⁻¹. Where they intersect on <b>y = x</b>, the chord shrinks to zero!",
      render(ctx, { w, h, P }, st) {
        const f = st.params.f;
        const F = { exp: Math.exp, sin: Math.sin, tan: Math.tan, cube: (x) => x ** 3 }[f];
        const G = { exp: Math.log, sin: Math.asin, tan: Math.atan, cube: Math.cbrt }[f];
        const dom = { exp: [-3, 1.5], sin: [-Math.PI / 2, Math.PI / 2], tan: [-1.42, 1.42], cube: [-1.5, 1.5] }[f];
        const plt = plotArea(ctx, { w, h }, -3.6, 3.6, -3.6, 3.6, P, { equal: true }).grid(1, 1).axes("x", "y", 1, 1);
        plt.plot((x) => x, P.soft, 1.5, -3.6, 3.6, 60, [4, 4]);
        draw.label(ctx, "y = x", plt.px(2.9), plt.py(3.25), P.muted, 10, "center", "600", true);
        plt.plot(F, P.primary, 2.8, dom[0], dom[1]);
        plt.plot(G, P.rose, 2.8, -3.6, 3.6);
        const t = dom[0] + (dom[1] - dom[0]) * (0.5 + 0.5 * Math.sin(st.t * 0.85));
        const y = F(t);
        draw.line(ctx, plt.px(t), plt.py(y), plt.px(y), plt.py(t), P.warm, 1.6, [3, 3]);
        plt.dot(t, y, P.primary, 5.5, `(${fmtNum(t, 1)},${fmtNum(y, 1)})`, P);
        plt.dot(y, t, P.rose, 5.5, `(${fmtNum(y, 1)},${fmtNum(t, 1)})`, P);
        st.memo = { f };
      },
      readout(st) {
        const info = { exp: "eˣ (ℝ → (0,∞)) ↔ ln x ((0,∞) → ℝ)", sin: "sin⁻¹: domain [−1,1], range [−π/2, π/2]", tan: "tan⁻¹: domain ℝ, range (−π/2, π/2)", cube: "x³ and ∛x are bijective everywhere" }[st.memo.f];
        return { formula: `<b>${info}</b>` };
      },
    },

    unitcircle: {
      title: "Unit Circle → Unwrapped Sine & Cosine Waves",
      summary: "Watch the glowing projection beam trace sin θ directly from the rotating circle onto the live wave on the right!",
      sliders: [{ id: "deg", label: "Angle θ", min: 0, max: 360, step: 2, value: 45, unit: "°", dec: 0 }],
      tip: "Sine is literally the <b>height (y)</b> on the unit circle unwrapped over time. ASTC tells you which quadrant keeps it positive!",
      render(ctx, { w, h, P }, st) {
        const deg = st.running ? Math.round((st.params.deg + st.t * 45) % 360) : st.params.deg;
        const th = deg * DEG;
        const cs = Math.cos(th), sn = Math.sin(th);
        // Left: unit circle
        const cx = w * 0.22, cy = h * 0.52, R = Math.min(w * 0.16, h * 0.36);
        draw.circle(ctx, cx, cy, R, P.bgAlt, P.axis, 1.8);
        draw.line(ctx, cx - R - 14, cy, cx + R + 14, cy, P.soft, 1.2);
        draw.line(ctx, cx, cy - R - 14, cx, cy + R + 14, P.soft, 1.2);
        // Filled right triangle
        ctx.save(); ctx.fillStyle = P.fillSoft;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + cs * R, cy); ctx.lineTo(cx + cs * R, cy - sn * R); ctx.closePath(); ctx.fill(); ctx.restore();
        draw.line(ctx, cx, cy, cx + cs * R, cy, P.primary, 3);
        draw.line(ctx, cx + cs * R, cy, cx + cs * R, cy - sn * R, P.rose, 3.2);
        draw.line(ctx, cx, cy, cx + cs * R, cy - sn * R, P.ink, 2);
        const px = cx + cs * R, py = cy - sn * R;
        draw.circle(ctx, px, py, 6, P.warm, P.bg, 1.5);
        // ASTC subtle labels
        draw.label(ctx, "A", cx + R * 0.55, cy - R * 0.5, P.muted, 10, "center", "700");
        draw.label(ctx, "S", cx - R * 0.55, cy - R * 0.5, P.muted, 10, "center", "700");
        draw.label(ctx, "T", cx - R * 0.55, cy + R * 0.6, P.muted, 10, "center", "700");
        draw.label(ctx, "C", cx + R * 0.55, cy + R * 0.6, P.muted, 10, "center", "700");

        // Right: unwrapped sine & cosine waves
        const plt = plotArea(ctx, { x: w * 0.42, y: 0, w: w * 0.58, h }, 0, 360, -1.28, 1.28, P, { padL: 28, padB: 26 }).grid(90, 0.5).axes("θ (°)", "val", 90);
        plt.plot((d) => Math.cos(d * DEG), P.primary, 1.8, 0, 360, 180, [4, 3]);
        plt.plot((d) => Math.sin(d * DEG), P.rose, 2.8, 0, 360, 180);
        plt.dot(deg, sn, P.warm, 6, `sin=${fmtNum(sn, 2)}`, P);
        // Live horizontal projection beam from circle to wave!
        draw.line(ctx, px, py, plt.px(deg), plt.py(sn), P.warm, 1.6, [4, 3]);
        st.memo = { deg, cs, sn };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Angle θ", `${m.deg}°`, "accent"],
            ["sin θ (rose)", fmtNum(m.sn, 3), "rose"],
            ["cos θ (blue)", fmtNum(m.cs, 3), "accent"],
            ["tan θ", Math.abs(m.cs) < 1e-3 ? "∞" : fmtNum(m.sn / m.cs, 3), "amber"],
          ],
          formula: `cos²(${m.deg}°) + sin²(${m.deg}°) = ${fmtNum(m.cs * m.cs, 2)} + ${fmtNum(m.sn * m.sn, 2)} = <b>1.00</b>`,
        };
      },
    },

    complex: {
      title: "Complex Multiplication: Stretch + Rotate!",
      summary: "Multiplying z₁ × z₂ multiplies their lengths (r₁·r₂) and adds their angles (θ₁ + θ₂) in one smooth motion.",
      animated: false,
      sliders: [
        { id: "r1", label: "|z₁|", min: 0.5, max: 2.5, step: 0.1, value: 1.8, dec: 1 },
        { id: "a1", label: "arg(z₁)", min: -180, max: 180, step: 5, value: 30, unit: "°", dec: 0 },
        { id: "r2", label: "|z₂|", min: 0.5, max: 2.2, step: 0.1, value: 1.4, dec: 1 },
        { id: "a2", label: "arg(z₂)", min: 0, max: 180, step: 5, value: 60, unit: "°", dec: 0 },
      ],
      presets: [
        { label: "Multiply by i (90°)", set: { r1: 2.0, a1: 30, r2: 1.0, a2: 90 } },
        { label: "Double + 45°", set: { r1: 1.5, a1: 25, r2: 2.0, a2: 45 } },
      ],
      tip: "Multiplying by <b>i</b> rotates any vector by <b>+90° anti-clockwise</b> without stretching. That's the secret behind Coni's rotation theorem!",
      render(ctx, { w, h, P }, st) {
        const { r1, a1, r2, a2 } = st.params;
        const rP = r1 * r2, aP = a1 + a2;
        const plt = plotArea(ctx, { w, h }, -4.8, 4.8, -4.2, 4.2, P, { equal: true }).grid(1, 1).axes("Re", "Im", 2, 2);
        // Unit reference circle
        draw.circle(ctx, plt.px(0), plt.py(0), plt.sx, null, P.soft, 1.3);
        const z1 = [r1 * Math.cos(a1 * DEG), r1 * Math.sin(a1 * DEG)];
        const z2 = [r2 * Math.cos(a2 * DEG), r2 * Math.sin(a2 * DEG)];
        const zp = [rP * Math.cos(aP * DEG), rP * Math.sin(aP * DEG)];
        // Spiral arc showing rotation from z1 to z1*z2
        ctx.save(); ctx.strokeStyle = P.warm; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const f = i / 40, rr = r1 + (rP - r1) * f, aa = (a1 + a2 * f) * DEG;
          i ? ctx.lineTo(plt.px(rr * Math.cos(aa)), plt.py(rr * Math.sin(aa))) : ctx.moveTo(plt.px(rr * Math.cos(aa)), plt.py(rr * Math.sin(aa)));
        }
        ctx.stroke(); ctx.restore();
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(z1[0]), plt.py(z1[1]), P.primary, 2.8, "z₁");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(z2[0]), plt.py(z2[1]), P.green, 2.4, "z₂");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(zp[0]), plt.py(zp[1]), P.warm, 3.2, "z₁·z₂");
        st.memo = { r1, r2, rP, a1, a2, aP };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["|z₁·z₂| = r₁r₂", fmtNum(m.rP, 2), "amber"], ["arg = θ₁+θ₂", `${m.aP}°`, "accent"]],
          formula: `(${fmtNum(m.r1, 1)}∠${m.a1}°) × (${fmtNum(m.r2, 1)}∠${m.a2}°) = <b>${fmtNum(m.rP, 2)} ∠ ${m.aP}°</b>`,
        };
      },
    },

    quad: {
      title: "Quadratic Roots, Sign Bands & Vertex",
      summary: "x-axis glows green where f(x) > 0 and rose where f(x) < 0 — wavy-curve inequality logic clicks instantly!",
      animated: false,
      sliders: [
        { id: "a", label: "a", min: -2, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "b", label: "b", min: -6, max: 6, step: 0.5, value: -2, dec: 1 },
        { id: "c", label: "c", min: -6, max: 6, step: 0.5, value: -3, dec: 1 },
      ],
      presets: [
        { label: "D > 0 (Real)", set: { a: 1, b: -2, c: -3 } },
        { label: "D = 0 (Tangent)", set: { a: 1, b: -4, c: 4 } },
        { label: "Always + (a>0, D<0)", set: { a: 1, b: 0, c: 2 } },
      ],
      tip: "Vertex is ALWAYS at <b>x = −b / (2a)</b>. For a &gt; 0 and D &lt; 0, the entire curve floats above the x-axis: f(x) &gt; 0 for all x ∈ ℝ!",
      render(ctx, { w, h, P }, st) {
        const a = Math.abs(st.params.a) < 0.1 ? 0.25 : st.params.a;
        const { b, c } = st.params;
        const f = (x) => a * x * x + b * x + c;
        const D = b * b - 4 * a * c;
        const plt = plotArea(ctx, { w, h }, -6, 6, -8, 8, P).grid(1, 2).axes("x", "y", 2, 2);
        // Sign bands along x-axis
        for (let x = -6; x < 6; x += 0.12) {
          const val = f(x);
          draw.line(ctx, plt.px(x), plt.py(0), plt.px(x + 0.12), plt.py(0), val >= 0 ? P.green : P.rose, 4.5);
        }
        plt.vline(-b / (2 * a), P.accent, [4, 4], 1.3);
        plt.plot(f, P.primary, 2.8);
        const vx = -b / (2 * a), vy = f(vx);
        plt.dot(vx, vy, P.accent, 6, `V(${fmtNum(vx, 1)},${fmtNum(vy, 1)})`, P);
        if (D >= 0) {
          const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
          plt.dot(r1, 0, P.green, 5.5); plt.dot(r2, 0, P.green, 5.5);
          st.memo = { D, nature: D === 0 ? "Equal real" : "Two distinct real", roots: `${fmtNum(r1, 2)}, ${fmtNum(r2, 2)}`, sum: -b / a, prod: c / a };
        } else {
          st.memo = { D, nature: "Complex conjugate", roots: "No real roots", sum: -b / a, prod: c / a };
        }
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["D = b²−4ac", fmtNum(m.D, 2), m.D >= 0 ? "green" : "rose"], ["α + β", fmtNum(m.sum, 2), "accent"], ["αβ", fmtNum(m.prod, 2), "amber"]],
          formula: `Roots: <b>${m.roots}</b>  (${m.nature})  ·  Green axis = f(x) &gt; 0, Rose = f(x) &lt; 0`,
        };
      },
    },

    apgp: {
      title: "AP vs GP Growth Race",
      summary: "Linear staircase (AP) vs explosive compounding curve (GP) — plus AM ≥ GM comparison!",
      animated: false,
      sliders: [
        { id: "d", label: "AP diff d", min: 0.5, max: 4, step: 0.5, value: 2, dec: 1 },
        { id: "r", label: "GP ratio r", min: 0.5, max: 1.6, step: 0.05, value: 1.35, dec: 2 },
      ],
      tip: "By <b>AM ≥ GM</b>, for positive numbers (a+b)/2 ≥ √(ab), achieving equality strictly when a = b!",
      render(ctx, { w, h, P }, st) {
        const { d, r } = st.params;
        const ap = Array.from({ length: 8 }, (_, i) => 1 + i * d);
        const gp = Array.from({ length: 8 }, (_, i) => Math.pow(r, i));
        const yMax = Math.max(...ap, ...gp, 6) * 1.15;
        const plt = plotArea(ctx, { w, h }, 0.5, 8.5, 0, yMax, P).grid(1, yMax / 5).axes("Term n", "Value", 1);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2; ctx.beginPath();
        ap.forEach((v, i) => (i ? ctx.lineTo(plt.px(i + 1), plt.py(v)) : ctx.moveTo(plt.px(i + 1), plt.py(v)))); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.strokeStyle = P.warm; ctx.lineWidth = 2.4; ctx.beginPath();
        gp.forEach((v, i) => (i ? ctx.lineTo(plt.px(i + 1), plt.py(v)) : ctx.moveTo(plt.px(i + 1), plt.py(v)))); ctx.stroke(); ctx.restore();
        ap.forEach((v, i) => plt.dot(i + 1, v, P.primary, 5));
        gp.forEach((v, i) => plt.dot(i + 1, v, P.warm, 5));
        draw.pill(ctx, "AP (constant +d)", w - 16, 26, P, P.primary, "right");
        draw.pill(ctx, "GP (constant ×r)", w - 16, 52, P, P.warm, "right");
        st.memo = { sAp: ap.reduce((a, b) => a + b, 0), sGp: gp.reduce((a, b) => a + b, 0) };
      },
      readout(st) {
        return { metrics: [["Sum AP (8)", fmtNum(st.memo.sAp, 1), "accent"], ["Sum GP (8)", fmtNum(st.memo.sGp, 1), "amber"]], formula: `Infinite GP (|r| &lt; 1): S_∞ = a / (1 − r)` };
      },
    },

    pascal: {
      title: "Pascal's Triangle Parent-Sum Proof",
      summary: "Arrows visibly highlight how every entry on row n equals the sum of the two parents directly above it!",
      animated: false,
      sliders: [
        { id: "n", label: "Row n", min: 2, max: 7, step: 1, value: 5, dec: 0 },
        { id: "k", label: "Highlight r", min: 1, max: 6, step: 1, value: 2, dec: 0 },
      ],
      tip: "Sum of row n = <b>2ⁿ</b> · Alternating sum = <b>0</b> · Pascal identity: <b>ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ</b>.",
      render(ctx, { w, h, P }, st) {
        const nMax = st.params.n, rHi = clamp(st.params.k, 1, nMax - 1);
        const rowH = clamp((h - 32) / (nMax + 1), 24, 38);
        const C = (n, r) => (r === 0 || r === n ? 1 : C(n - 1, r - 1) + C(n - 1, r));
        const pos = (n, r) => [w / 2 + (r - n / 2) * Math.min(48, (w - 40) / (nMax + 1.5)), 26 + n * rowH];
        // Parent-sum arrows into highlighted cell!
        const [cx, cy] = pos(nMax, rHi);
        const [p1x, p1y] = pos(nMax - 1, rHi - 1);
        const [p2x, p2y] = pos(nMax - 1, rHi);
        draw.line(ctx, p1x, p1y + 12, cx - 4, cy - 14, P.warm, 2.2);
        draw.line(ctx, p2x, p2y + 12, cx + 4, cy - 14, P.warm, 2.2);
        for (let n = 0; n <= nMax; n++) {
          for (let r = 0; r <= n; r++) {
            const [x, y] = pos(n, r);
            const isTarget = n === nMax && r === rHi;
            const isParent = n === nMax - 1 && (r === rHi - 1 || r === rHi);
            draw.circle(ctx, x, y, isTarget ? 15 : 12.5, isTarget ? P.green : isParent ? P.warm : P.fillSoft, isTarget ? P.green : isParent ? P.warm : P.primary, 1.3);
            draw.label(ctx, String(C(n, r)), x, y + 3.5, isTarget || isParent ? "#fff" : P.ink, 10, "center", "700");
          }
        }
        st.memo = { n: nMax, r: rHi, a: C(nMax - 1, rHi - 1), b: C(nMax - 1, rHi), c: C(nMax, rHi), sum: 2 ** nMax };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Row Sum 2ⁿ", String(m.sum), "accent"]], formula: `Parent sum: <b>${m.a}</b> + <b>${m.b}</b> = <b>${m.c}</b>  (Row ${m.n}, entry ${m.r})` };
      },
    },

    binom: {
      title: "Binomial Probability Distribution",
      summary: "Bars for P(X = k) = ⁿCₖ pᵏ (1−p)ⁿ⁻ᵏ showing how skewness shifts as p moves from 0.1 to 0.9.",
      animated: false,
      sliders: [
        { id: "n", label: "Trials n", min: 2, max: 14, step: 1, value: 8, dec: 0 },
        { id: "p", label: "Prob p", min: 0.1, max: 0.9, step: 0.05, value: 0.4, dec: 2 },
      ],
      tip: "Mean <b>μ = np</b> · Variance <b>σ² = npq</b> · Always <b>σ² &lt; μ</b>!",
      render(ctx, { w, h, P }, st) {
        const { n, p } = st.params, q = 1 - p;
        const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
        const probs = Array.from({ length: n + 1 }, (_, k) => (fact(n) / (fact(k) * fact(n - k))) * p ** k * q ** (n - k));
        const mx = Math.max(...probs);
        draw.bars(ctx, probs.map((pr, k) => ({ label: String(k), frac: pr / mx, color: Math.abs(k - n * p) < 0.6 ? P.warm : P.primary, valText: pr > 0.07 ? fmtNum(pr, 2) : "" })), 28, h - 32, w - 56, h - 68, P);
        st.memo = { mean: n * p, var: n * p * q };
      },
      readout(st) {
        return { metrics: [["Mean np", fmtNum(st.memo.mean, 2), "accent"], ["Var npq", fmtNum(st.memo.var, 2), "amber"]], formula: `Peak clusters around expected value <b>np = ${fmtNum(st.memo.mean, 2)}</b>` };
      },
    },

    stats: {
      title: "Normal Curve: 68% – 95% Empirical Rule",
      summary: "Mean μ slides the peak horizontally; Std Dev σ widens the spread while conserving total area = 1.",
      animated: false,
      sliders: [
        { id: "mu", label: "Mean μ", min: -3, max: 3, step: 0.5, value: 0, dec: 1 },
        { id: "sd", label: "Std Dev σ", min: 0.5, max: 2.2, step: 0.1, value: 1.0, dec: 1 },
      ],
      tip: "Adding constant c shifts Mean (+c) but leaves <b>Variance unchanged</b>. Scaling by k multiplies Variance by <b>k²</b>!",
      render(ctx, { w, h, P }, st) {
        const { mu, sd } = st.params;
        const g = (x) => (1 / (sd * Math.sqrt(TAU))) * Math.exp(-(((x - mu) ** 2) / (2 * sd * sd)));
        const plt = plotArea(ctx, { w, h }, -6, 6, 0, 0.9, P).grid(2, 0.2).axes("x", "density", 2);
        plt.shade(g, P.fillGreen, mu - 2 * sd, mu + 2 * sd);
        plt.shade(g, P.fillSoft, mu - sd, mu + sd);
        plt.plot(g, P.primary, 2.8);
        plt.vline(mu, P.warm, [4, 4]);
        draw.pill(ctx, "±1σ = 68%", plt.px(mu), plt.py(g(mu)) - 10, P, P.primary, "center");
        st.memo = { mu, sd, v: sd * sd };
      },
      readout(st) {
        return { metrics: [["Mean μ", fmtNum(st.memo.mu, 1), "accent"], ["Variance σ²", fmtNum(st.memo.v, 2), "amber"]], formula: `Blue band ±1σ ≈ <b>68.3%</b>  ·  Green band ±2σ ≈ <b>95.4%</b>` };
      },
    },

    matrix2: {
      title: "2×2 Matrix Linear Transformation (3B1B View)",
      summary: "Watch the ENTIRE coordinate grid warp with î and ĵ — shaded area = |det(A)|, flipping rose if orientation reverses!",
      animated: false,
      sliders: [
        { id: "a", label: "a₁₁ (îₓ)", min: -2, max: 2.5, step: 0.25, value: 1.5, dec: 2 },
        { id: "b", label: "a₁₂ (ĵₓ)", min: -2, max: 2, step: 0.25, value: 0.5, dec: 2 },
        { id: "c", label: "a₂₁ (îᵧ)", min: -2, max: 2, step: 0.25, value: 0.25, dec: 2 },
        { id: "d", label: "a₂₂ (ĵᵧ)", min: -2, max: 2.5, step: 0.25, value: 1.0, dec: 2 },
      ],
      presets: [
        { label: "90° Rotate", set: { a: 0, b: -1, c: 1, d: 0 } },
        { label: "Singular (det=0)", set: { a: 1, b: 2, c: 0.5, d: 1 } },
        { label: "Flip (det<0)", set: { a: -1, b: 0, c: 0, d: 1 } },
      ],
      tip: "Columns of A are literally where <b>î = (1,0)</b> and <b>ĵ = (0,1)</b> land! If they become collinear, <b>det(A) = 0</b> and space squishes flat.",
      render(ctx, { w, h, P }, st) {
        const { a, b, c, d } = st.params;
        const det = a * d - b * c;
        const plt = plotArea(ctx, { w, h }, -4, 4, -3.5, 3.5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        // Deformed parallel grid lines!
        for (let k = -3; k <= 3; k++) {
          draw.line(ctx, plt.px(a * k - 3 * b), plt.py(c * k - 3 * d), plt.px(a * k + 3 * b), plt.py(c * k + 3 * d), P.soft, 1.1);
          draw.line(ctx, plt.px(-3 * a + b * k), plt.py(-3 * c + d * k), plt.px(3 * a + b * k), plt.py(3 * c + d * k), P.soft, 1.1);
        }
        // Unit square image
        ctx.save(); ctx.fillStyle = det >= 0 ? P.fillSoft : P.fillRose;
        ctx.strokeStyle = det >= 0 ? P.primary : P.rose; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(plt.px(0), plt.py(0));
        ctx.lineTo(plt.px(a), plt.py(c));
        ctx.lineTo(plt.px(a + b), plt.py(c + d));
        ctx.lineTo(plt.px(b), plt.py(d));
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(a), plt.py(c), P.green, 3, "î'");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(b), plt.py(d), P.rose, 3, "ĵ'");
        st.memo = { det, tr: a + d };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["det(A) Area", fmtNum(m.det, 2), Math.abs(m.det) < 0.01 ? "rose" : m.det < 0 ? "amber" : "green"],
            ["Trace", fmtNum(m.tr, 2), "accent"],
            ["Orientation", Math.abs(m.det) < 0.01 ? "Squished Flat!" : m.det < 0 ? "Flipped" : "Preserved", m.det > 0 ? "green" : "rose"],
          ],
          formula: `Columns = [<b>(${fmtNum(st.params.a, 2)}, ${fmtNum(st.params.c, 2)})</b>, <b>(${fmtNum(st.params.b, 2)}, ${fmtNum(st.params.d, 2)})</b>]`,
        };
      },
    },

    linsys: {
      title: "Linear System Consistency (Cramer's Rule)",
      summary: "Parallel = no solution · Coincident = infinite · Intersecting = unique point.",
      animated: false,
      sliders: [
        { id: "m2", label: "Slope m₂", min: -2, max: 2, step: 0.25, value: -1, dec: 2 },
        { id: "c2", label: "Intercept c₂", min: -3, max: 3, step: 0.5, value: 1, dec: 1 },
      ],
      presets: [
        { label: "Parallel (No Soln)", set: { m2: 1, c2: 2 } },
        { label: "Coincident (∞ Soln)", set: { m2: 1, c2: 0 } },
      ],
      tip: "When <b>Δ = 0</b>, lines are parallel (unless Δₓ = Δᵧ = 0, which means they overlap identically!).",
      render(ctx, { w, h, P }, st) {
        const { m2, c2 } = st.params;
        const plt = plotArea(ctx, { w, h }, -5, 5, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => x, P.primary, 2.8);
        plt.plot((x) => m2 * x + c2, P.warm, 2.8);
        if (Math.abs(m2 - 1) >= 1e-4) {
          const xi = c2 / (1 - m2);
          plt.dot(xi, xi, P.green, 6.5, `(${fmtNum(xi, 1)}, ${fmtNum(xi, 1)})`, P);
          st.memo = { status: "Unique Solution", tone: "green" };
        } else {
          st.memo = Math.abs(c2) < 1e-4 ? { status: "Infinite (Coincident)", tone: "amber" } : { status: "No Solution (Parallel)", tone: "rose" };
        }
      },
      readout(st) {
        return { metrics: [["Consistency", st.memo.status, st.memo.tone]], formula: `y = x  vs  y = ${fmtNum(st.params.m2, 2)}x + ${fmtNum(st.params.c2, 1)}` };
      },
    },

    limit: {
      title: "Limits: ε–δ Target Box & LHL / RHL",
      summary: "See the curve stay trapped inside the shaded window as δ shrinks — or BREAK apart in a jump discontinuity!",
      animated: false,
      modes: [{ id: "fn", label: "Function", value: "sinc", options: [["sinc", "sin(x)/x at 0"], ["hole", "(x²−1)/(x−1) at 1"], ["jump", "sgn(x) at 0"]] }],
      sliders: [{ id: "dx", label: "Window δ", min: 0.08, max: 1.5, step: 0.05, value: 0.5, dec: 2 }],
      tip: "A limit exists iff <b>LHL = RHL = finite number</b> — the actual point f(a) itself can even be missing (a hole)!",
      render(ctx, { w, h, P }, st) {
        const fn = st.params.fn, dx = st.params.dx;
        const f = fn === "sinc" ? (x) => (Math.abs(x) < 1e-4 ? NaN : Math.sin(x) / x)
                : fn === "hole" ? (x) => (Math.abs(x - 1) < 1e-4 ? NaN : (x * x - 1) / (x - 1))
                : (x) => (x > 0 ? 1 : x < 0 ? -1 : NaN);
        const x0 = fn === "hole" ? 1 : 0, L = fn === "hole" ? 2 : 1;
        const plt = plotArea(ctx, { w, h }, x0 - 3.5, x0 + 3.5, -1.6, 3.2, P).grid(1, 1).axes("x", "y", 1, 1);
        plt.shade(() => L + 0.35, P.fillGreen, x0 - 3.5, x0 + 3.5, () => L - 0.35);
        plt.shade(() => 3.2, P.fillWarm, x0 - dx, x0 + dx, () => -1.6);
        plt.plot(f, P.primary, 2.8);
        if (fn !== "jump") draw.circle(ctx, plt.px(x0), plt.py(L), 5, P.bg, P.warm, 2); // hole!
        plt.dot(x0 - dx, f(x0 - dx), P.green, 5.5, "LHL", P);
        plt.dot(x0 + dx, f(x0 + dx), P.rose, 5.5, "RHL", P);
        st.memo = { fn, lhl: f(x0 - dx), rhl: f(x0 + dx), exists: fn !== "jump", L };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["LHL", fmtNum(m.lhl, 3), "green"], ["RHL", fmtNum(m.rhl, 3), "rose"], ["Limit", m.exists ? `Exists (= ${m.L})` : "Does NOT exist", m.exists ? "green" : "rose"]],
          formula: m.exists ? `Hollow ring = removable hole; curve still closes in on <b>${m.L}</b>` : `LHL (−1) ≠ RHL (+1) → <b>Jump discontinuity!</b>`,
        };
      },
    },

    tangent: {
      title: "Derivative: Secant → Tangent + Live f'(x)",
      summary: "Shrink h → 0 to watch the rise/run secant triangle lock into the exact tangent slope, synced with the f'(x) graph below!",
      animated: false,
      sliders: [
        { id: "x0", label: "Point x₀", min: -2.2, max: 2.2, step: 0.1, value: 0.9, dec: 1 },
        { id: "h", label: "Step h", min: 0.05, max: 1.4, step: 0.05, value: 0.7, dec: 2 },
      ],
      presets: [{ label: "Exact Tangent (h→0)", set: { x0: 0.9, h: 0.05 } }],
      tip: "By definition, <b>f'(x₀) = lim (h→0) [f(x₀+h) − f(x₀)] / h</b> — literally the slope when the green secant triangle vanishes!",
      render(ctx, { w, h: H, P }, st) {
        const { x0, h } = st.params;
        const f = (x) => 0.35 * x ** 3 - x;
        const df = (x) => 1.05 * x * x - 1;
        const y0 = f(x0), y1 = f(x0 + h), secM = (y1 - y0) / h;
        // Top: f(x) with secant triangle
        const plt1 = plotArea(ctx, { x: 0, y: 0, w, h: H * 0.62 }, -3, 3, -2.5, 2.5, P, { padB: 20 }).grid(1, 1).axes("x", "f(x)", 1);
        plt1.plot(f, P.primary, 2.8);
        plt1.plot((x) => y0 + secM * (x - x0), P.warm, 2, x0 - 1.5, x0 + 1.8);
        // Rise / run right triangle
        draw.line(ctx, plt1.px(x0), plt1.py(y0), plt1.px(x0 + h), plt1.py(y0), P.green, 2);
        draw.line(ctx, plt1.px(x0 + h), plt1.py(y0), plt1.px(x0 + h), plt1.py(y1), P.rose, 2);
        plt1.dot(x0, y0, P.primary, 5.5);
        plt1.dot(x0 + h, y1, P.warm, 5.5);
        // Bottom: live f'(x) strip aligned horizontally!
        const plt2 = plotArea(ctx, { x: 0, y: H * 0.62, w, h: H * 0.38 }, -3, 3, -2, 6, P, { padT: 8, padB: 20 }).grid(1, 2).axes("x", "f'(x)", 1);
        plt2.plot(df, P.green, 2.4);
        plt2.vline(x0, P.warm, [3, 3]);
        plt2.dot(x0, df(x0), P.warm, 5.5, `f'=${fmtNum(df(x0), 2)}`, P);
        st.memo = { x0, h, secM, exactM: df(x0) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Secant Δy/h", fmtNum(m.secM, 3), "amber"], ["Exact f'(x₀)", fmtNum(m.exactM, 3), "green"]],
          formula: `At h = ${fmtNum(m.h, 2)}, error = <b>${fmtNum(Math.abs(m.secM - m.exactM), 3)}</b>  (slide h → 0.05!)`,
        };
      },
    },

    extrema: {
      title: "Maxima, Minima & Sign of f'(x) Stack",
      summary: "Curve turns emerald where increasing (f' > 0) and rose where decreasing (f' < 0) — peaks line up directly with f'(x) zeros!",
      animated: false,
      sliders: [{ id: "b", label: "Coeff b", min: -4, max: -0.5, step: 0.25, value: -3, dec: 2 }],
      tip: "Look straight down from any Max/Min peak: <b>f'(x) crosses zero</b> (+ to − = Max, − to + = Min)!",
      render(ctx, { w, h, P }, st) {
        const b = st.params.b;
        const f = (x) => x ** 3 / 3 + b * x;
        const df = (x) => x * x + b;
        const xc = Math.sqrt(Math.max(0.01, -b));
        const plt1 = plotArea(ctx, { x: 0, y: 0, w, h: h * 0.62 }, -3.5, 3.5, -5.5, 5.5, P, { padB: 18 }).grid(1, 2).axes("x", "f(x)", 1);
        plt1.plot(f, P.green, 3, -3.5, -xc);
        plt1.plot(f, P.rose, 3, -xc, xc);
        plt1.plot(f, P.green, 3, xc, 3.5);
        plt1.dot(-xc, f(-xc), P.green, 6, "Max", P);
        plt1.dot(xc, f(xc), P.rose, 6, "Min", P);
        plt1.dot(0, 0, P.accent, 5, "Inflection", P);
        // Bottom f'(x) strip
        const plt2 = plotArea(ctx, { x: 0, y: h * 0.62, w, h: h * 0.38 }, -3.5, 3.5, -5, 6, P, { padT: 8, padB: 20 }).grid(1, 3).axes("x", "f'(x)", 1);
        plt2.shade(df, P.fillGreen, -3.5, -xc);
        plt2.shade(df, P.fillRose, -xc, xc);
        plt2.shade(df, P.fillGreen, xc, 3.5);
        plt2.plot(df, P.primary, 2.2);
        plt2.vline(-xc, P.green, [3, 3]); plt2.vline(xc, P.rose, [3, 3]);
        st.memo = { xc };
      },
      readout(st) {
        return { metrics: [["Max (+ → −)", `x = −${fmtNum(st.memo.xc, 2)}`, "green"], ["Min (− → +)", `x = +${fmtNum(st.memo.xc, 2)}`, "rose"]], formula: `f''(x) = 2x changes sign at x = 0 (inflection point)` };
      },
    },

    riemann: {
      title: "Riemann Sum Convergence (Left / Mid / Right)",
      summary: "Switch rule and increase n — watch the staircase slivers melt straight into the smooth integral area 6.000!",
      animated: false,
      modes: [{ id: "rule", label: "Sample", value: "mid", options: [["left", "Left"], ["mid", "Midpoint"], ["right", "Right"]] }],
      sliders: [{ id: "n", label: "Slices n", min: 3, max: 40, step: 1, value: 8, dec: 0 }],
      tip: "For a monotonic increasing curve, <b>Left &lt; Exact &lt; Right</b> — Midpoint cancels error dramatically faster!",
      render(ctx, { w, h, P }, st) {
        const { n, rule } = st.params, f = (x) => (x * x) / 3 + 1, dx = 3 / n;
        const plt = plotArea(ctx, { w, h }, 0, 3.2, 0, 4.4, P).grid(0.5, 1).axes("x", "y", 1, 1);
        let sum = 0;
        for (let i = 0; i < n; i++) {
          const xSample = rule === "left" ? i * dx : rule === "right" ? (i + 1) * dx : i * dx + dx / 2;
          const hv = f(xSample);
          sum += hv * dx;
          ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 1;
          ctx.fillRect(plt.px(i * dx), plt.py(hv), plt.sx * dx, plt.py(0) - plt.py(hv));
          ctx.strokeRect(plt.px(i * dx), plt.py(hv), plt.sx * dx, plt.py(0) - plt.py(hv));
        }
        plt.plot(f, P.warm, 2.8, 0, 3);
        st.memo = { n, sum, err: Math.abs(sum - 6) };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Approx Sum", fmtNum(m.sum, 3), "accent"], ["Exact ∫", "6.000", "green"], ["Error", fmtNum(m.err, 4), m.err < 0.05 ? "green" : "amber"]], formula: `lim (n→∞) Σ f(xᵢ)·Δx = <b>6.000</b>` };
      },
    },

    area: {
      title: "Area Between Curves (Sweeping dx Slice)",
      summary: "Watch the vertical differential strip (y_top − y_bot)·dx sweep smoothly across the enclosed region!",
      sliders: [{ id: "m", label: "Line slope m", min: -1, max: 2, step: 0.25, value: 1, dec: 2 }],
      tip: "Integrate from left root to right root: <b>∫ (Upper − Lower) dx</b>. Always check which curve stays on TOP!",
      render(ctx, { w, h, P }, st) {
        const m = st.params.m, disc = m * m + 8;
        const x1 = (m - Math.sqrt(disc)) / 2, x2 = (m + Math.sqrt(disc)) / 2;
        const xs = x1 + ((st.t * 0.35) % 1) * (x2 - x1);
        const plt = plotArea(ctx, { w, h }, -3, 3.5, -1, 7, P).grid(1, 2).axes("x", "y", 1, 2);
        plt.shade((x) => m * x + 2, P.fillSoft, x1, x2, (x) => x * x);
        // Glowing dx slice
        draw.line(ctx, plt.px(xs), plt.py(xs * xs), plt.px(xs), plt.py(m * xs + 2), P.warm, 5);
        plt.plot((x) => x * x, P.primary, 2.6);
        plt.plot((x) => m * x + 2, P.rose, 2.6);
        const area = ((x2 - x1) ** 3) / 6;
        st.memo = { x1, x2, area };
      },
      readout(st) {
        return { metrics: [["Total Area", fmtNum(st.memo.area, 3), "accent"]], formula: `A = ∫ (${fmtNum(st.memo.x1, 2)} → ${fmtNum(st.memo.x2, 2)}) (line − x²) dx = <b>${fmtNum(st.memo.area, 3)}</b>` };
      },
    },

    antideriv: {
      title: "Antiderivative Family F(x) + C",
      summary: "All parallel curves share the exact same slope x at every vertical line — shifting +C never changes the derivative!",
      animated: false,
      sliders: [{ id: "C", label: "Constant C", min: -3, max: 3, step: 0.5, value: 0, dec: 1 }],
      tip: "Vertical slices cut EVERY curve at identical tangent slopes — that's why indefinite integrals differ only by <b>+ C</b>!",
      render(ctx, { w, h, P }, st) {
        const C = st.params.C;
        const plt = plotArea(ctx, { w, h }, -3, 3, -4.5, 4.5, P).grid(1, 1).axes("x", "y", 1, 1);
        plt.vline(1.5, P.green, [4, 3], 1.2);
        [-2, -1, 0, 1, 2].forEach((c) => {
          plt.plot((x) => x * x / 2 + c, P.soft, 1.3);
          plt.dot(1.5, 1.125 + c, P.muted, 3.2);
        });
        plt.plot((x) => x * x / 2 + C, P.primary, 3);
        plt.dot(1.5, 1.125 + C, P.warm, 5.5, "slope = 1.5", P);
        st.memo = { C };
      },
      readout(st) {
        return { formula: `∫ x dx = <b>x²/2 + (${fmtNum(st.memo.C, 1)})</b>  (every curve has slope = 1.5 at x = 1.5!)` };
      },
    },

    slope: {
      title: "ODE Slope Field (Flow Along Tangents)",
      summary: "Watch the solution curve surf smoothly along the mini tangent arrows defined by dy/dx = x − y.",
      animated: false,
      sliders: [{ id: "y0", label: "Initial y(0)", min: -2, max: 3, step: 0.5, value: 1, dec: 1 }],
      tip: "Notice ALL solutions funnel onto the diagonal asymptote <b>y = x − 1</b> as x → +∞!",
      render(ctx, { w, h, P }, st) {
        const y0 = st.params.y0;
        const plt = plotArea(ctx, { w, h }, -2.5, 3.5, -2.5, 3.5, P, { equal: true }).grid(1, 1).axes("x", "y", 1, 1);
        for (let x = -2; x <= 3; x += 0.5) for (let y = -2; y <= 3; y += 0.5) {
          const ang = Math.atan(x - y), dx = Math.cos(ang) * 0.17, dy = Math.sin(ang) * 0.17;
          draw.line(ctx, plt.px(x - dx), plt.py(y - dy), plt.px(x + dx), plt.py(y + dy), P.soft, 1.5);
        }
        plt.plot((x) => x - 1, P.green, 1.5, -2.5, 3.5, 80, [4, 4]);
        plt.plot((x) => x - 1 + (y0 + 1) * Math.exp(-x), P.warm, 3);
        plt.dot(0, y0, P.primary, 6, `(0, ${y0})`, P);
      },
      readout(st) {
        return { formula: `y = x − 1 + (${fmtNum(st.params.y0 + 1, 1)})·e^(−x)  (dashed green = attractor y = x − 1)` };
      },
    },

    sline: {
      title: "Straight Line: Rise / Run & Angle θ",
      summary: "Visual slope triangle showing m = tan θ and y-intercept c.",
      animated: false,
      sliders: [
        { id: "m", label: "Slope m", min: -3, max: 3, step: 0.25, value: 1, dec: 2 },
        { id: "c", label: "Intercept c", min: -3, max: 3, step: 0.5, value: 1, dec: 1 },
      ],
      tip: "Perpendicular lines satisfy <b>m₁·m₂ = −1</b> (a 90° rotation swaps rise &amp; run and flips one sign!).",
      render(ctx, { w, h, P }, st) {
        const { m, c } = st.params;
        const plt = plotArea(ctx, { w, h }, -5, 5, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => m * x + c, P.primary, 2.8);
        draw.line(ctx, plt.px(0), plt.py(c), plt.px(1), plt.py(c), P.green, 2.2);
        draw.line(ctx, plt.px(1), plt.py(c), plt.px(1), plt.py(c + m), P.rose, 2.2);
        plt.dot(0, c, P.warm, 5.5, `(0, ${c})`, P);
        st.memo = { m, c, ang: Math.atan(m) / DEG };
      },
      readout(st) {
        return { metrics: [["Inclination θ", `${fmtNum(st.memo.ang, 1)}°`, "accent"]], formula: `y = ${fmtNum(st.memo.m, 2)}x + (${fmtNum(st.memo.c, 1)})` };
      },
    },

    pairlines: {
      title: "Pair of Lines Through Origin",
      summary: "Watch the two lines scissor together when h² → ab and lock at 90° whenever a + b = 0!",
      animated: false,
      sliders: [
        { id: "h", label: "h", min: -3, max: 3, step: 0.25, value: 2, dec: 2 },
        { id: "b", label: "b (a = 1)", min: -3, max: 3, step: 0.25, value: -1, dec: 2 },
      ],
      presets: [{ label: "Perpendicular (a+b=0)", set: { h: 1.5, b: -1 } }],
      tip: "Lines are <b>perpendicular</b> iff <b>a + b = 0</b> and <b>coincident</b> iff <b>h² = ab</b>!",
      render(ctx, { w, h: H, P }, st) {
        const { h, b } = st.params, a = 1, disc = h * h - a * b;
        const plt = plotArea(ctx, { w, h: H }, -4, 4, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        if (disc >= 0 && Math.abs(b) > 0.05) {
          plt.plot((x) => ((-h + Math.sqrt(disc)) / b) * x, P.primary, 2.8);
          plt.plot((x) => ((-h - Math.sqrt(disc)) / b) * x, P.warm, 2.8);
          st.memo = { real: true, ang: Math.abs(a + b) < 1e-4 ? 90 : Math.atan(Math.abs((2 * Math.sqrt(disc)) / (a + b))) / DEG };
        } else st.memo = { real: false, ang: 0 };
      },
      readout(st) {
        return { formula: st.memo.real ? `Angle between lines = <b>${fmtNum(st.memo.ang, 1)}°</b>` : `h² &lt; ab → <b>Imaginary lines</b>` };
      },
    },

    circle: {
      title: "Circle, Radius & Perpendicular Tangent",
      summary: "Rotate point P around x² + y² = r² — tangent stays locked at 90° to the radius at every angle!",
      animated: false,
      sliders: [
        { id: "r", label: "Radius r", min: 1, max: 3.5, step: 0.25, value: 2.5, dec: 2 },
        { id: "deg", label: "Point θ", min: 0, max: 360, step: 10, value: 40, unit: "°", dec: 0 },
      ],
      tip: "Tangent at (x₁, y₁) on x²+y² = r² is simply <b>T = 0 ⇒ xx₁ + yy₁ = r²</b>.",
      render(ctx, { w, h, P }, st) {
        const { r, deg } = st.params, th = deg * DEG, x1 = r * Math.cos(th), y1 = r * Math.sin(th);
        const plt = plotArea(ctx, { w, h }, -4.5, 4.5, -4.5, 4.5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        draw.circle(ctx, plt.px(0), plt.py(0), r * plt.sx, P.fillSoft, P.primary, 2.6);
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(x1), plt.py(y1), P.green, 2.4);
        if (Math.abs(y1) > 0.1) plt.plot((x) => (r * r - x * x1) / y1, P.warm, 2.4);
        else plt.vline(x1, P.warm, null, 2.4);
        plt.dot(x1, y1, P.warm, 6, "90°", P);
      },
      readout(st) {
        return { formula: `x² + y² = <b>${fmtNum(st.params.r ** 2, 2)}</b>  (radius ⊥ tangent everywhere)` };
      },
    },

    parabola: {
      title: "Parabola: Focus = Directrix Proof (PF = PM)",
      summary: "Slide parameter t — the green line PF and rose perpendicular PM remain EXACTLY equal everywhere!",
      animated: false,
      sliders: [
        { id: "a", label: "Focus a", min: 0.5, max: 2.5, step: 0.25, value: 1.0, dec: 2 },
        { id: "t", label: "Param t", min: -2, max: 2, step: 0.1, value: 1.2, dec: 1 },
      ],
      tip: "Latus rectum = <b>4a</b> · Parametric point = <b>(at², 2at)</b> · Tangent at t: <b>ty = x + at²</b>.",
      render(ctx, { w, h, P }, st) {
        const { a, t } = st.params, px = a * t * t, py = 2 * a * t;
        const plt = plotArea(ctx, { w, h }, -3, 6, -5, 5, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.vline(-a, P.rose, [5, 4], 1.8);
        plt.plot((x) => Math.sqrt(Math.max(0, 4 * a * x)), P.primary, 2.8, 0, 6);
        plt.plot((x) => -Math.sqrt(Math.max(0, 4 * a * x)), P.primary, 2.8, 0, 6);
        draw.line(ctx, plt.px(a), plt.py(0), plt.px(px), plt.py(py), P.green, 2.2);
        draw.line(ctx, plt.px(-a), plt.py(py), plt.px(px), plt.py(py), P.rose, 2.2);
        plt.dot(a, 0, P.warm, 5.5, "F", P); plt.dot(px, py, P.green, 6, "P", P);
      },
      readout(st) {
        const d = st.params.a * st.params.t ** 2 + st.params.a;
        return { metrics: [["PF (green)", fmtNum(d, 2), "green"], ["PM (rose)", fmtNum(d, 2), "rose"]], formula: `PF / PM = <b>1.000</b>  (definition of every parabola!)` };
      },
    },

    ellipse: {
      title: "Ellipse: Pin-and-String Proof (SP + S'P = 2a)",
      summary: "Watch P glide smoothly around the ellipse while the two taut string lengths always sum to 2a!",
      sliders: [
        { id: "a", label: "Semi-major a", min: 1.5, max: 4.5, step: 0.25, value: 3.5, dec: 2 },
        { id: "b", label: "Semi-minor b", min: 1.0, max: 3.5, step: 0.25, value: 2.0, dec: 2 },
      ],
      tip: "For a &gt; b: <b>b² = a²(1 − e²)</b> · Foci at (±ae, 0) · Latus rectum = <b>2b² / a</b>.",
      render(ctx, { w, h, P }, st) {
        const a = Math.max(st.params.a, st.params.b), b = Math.min(st.params.a, st.params.b);
        const e = Math.sqrt(Math.max(0, 1 - (b * b) / (a * a))), c = a * e;
        const th = st.t * 0.9, px = a * Math.cos(th), py = b * Math.sin(th);
        const plt = plotArea(ctx, { w, h }, -5, 5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        ctx.ellipse(plt.px(0), plt.py(0), a * plt.sx, b * plt.sy, 0, 0, TAU); ctx.stroke(); ctx.restore();
        draw.line(ctx, plt.px(c), plt.py(0), plt.px(px), plt.py(py), P.green, 2.2);
        draw.line(ctx, plt.px(-c), plt.py(0), plt.px(px), plt.py(py), P.rose, 2.2);
        plt.dot(c, 0, P.warm, 5.5, "S", P); plt.dot(-c, 0, P.warm, 5.5, "S'", P);
        plt.dot(px, py, P.ink, 5.5);
        st.memo = { a, e, d1: Math.hypot(px - c, py), d2: Math.hypot(px + c, py) };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["SP", fmtNum(m.d1, 2), "green"], ["S'P", fmtNum(m.d2, 2), "rose"], ["Sum = 2a", fmtNum(2 * m.a, 2), "accent"]], formula: `b² = a²(1 − e²)  →  e = <b>${fmtNum(m.e, 3)}</b>` };
      },
    },

    hyperbola: {
      title: "Hyperbola & Asymptote X-Frame",
      summary: "Two open branches hug y = ±(b/a)x forever while |SP − S'P| stays locked at 2a.",
      animated: false,
      sliders: [
        { id: "a", label: "a", min: 0.8, max: 3, step: 0.2, value: 1.5, dec: 1 },
        { id: "b", label: "b", min: 0.8, max: 3, step: 0.2, value: 1.5, dec: 1 },
      ],
      tip: "For a <b>rectangular hyperbola (a = b)</b>, eccentricity is always <b>e = √2</b> and asymptotes meet at 90°!",
      render(ctx, { w, h, P }, st) {
        const { a, b } = st.params, e = Math.sqrt(1 + (b * b) / (a * a));
        const plt = plotArea(ctx, { w, h }, -5, 5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        plt.plot((x) => (b / a) * x, P.soft, 1.5, -5, 5, 60, [4, 4]);
        plt.plot((x) => -(b / a) * x, P.soft, 1.5, -5, 5, 60, [4, 4]);
        plt.plot((x) => (Math.abs(x) < a ? NaN : b * Math.sqrt((x * x) / (a * a) - 1)), P.primary, 2.8);
        plt.plot((x) => (Math.abs(x) < a ? NaN : -b * Math.sqrt((x * x) / (a * a) - 1)), P.primary, 2.8);
        plt.dot(a * e, 0, P.warm, 5.5, "S", P); plt.dot(-a * e, 0, P.warm, 5.5, "S'", P);
        st.memo = { e, lr: (2 * b * b) / a };
      },
      readout(st) {
        return { metrics: [["Eccentricity e", fmtNum(st.memo.e, 3), "accent"], ["Latus Rectum", fmtNum(st.memo.lr, 2), "amber"]], formula: `b² = a²(e² − 1)  →  e = <b>${fmtNum(st.memo.e, 3)}</b>` };
      },
    },

    conics: {
      title: "Unified Conic Section Proof (PF / PM = e)",
      summary: "Watch ONE moving point P verify PF / PM = e live as e morphs from Circle → Ellipse → Parabola → Hyperbola!",
      sliders: [{ id: "e", label: "Eccentricity e", min: 0.05, max: 1.7, step: 0.05, value: 0.65, dec: 2 }],
      presets: [
        { label: "Ellipse (0.65)", set: { e: 0.65 } },
        { label: "Parabola (1.0)", set: { e: 1.0 } },
        { label: "Hyperbola (1.4)", set: { e: 1.4 } },
      ],
      tip: "ALL conic sections obey ONE polar equation: <b>r = l / (1 + e cos θ)</b> — only e decides the shape!",
      render(ctx, { w, h, P }, st) {
        const e = st.params.e, l = 1.8, xd = l / e;
        const plt = plotArea(ctx, { w, h }, -5, 5.5, -4, 4, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        if (xd < 5.4) plt.vline(xd, P.rose, [5, 4], 1.5);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        let down = false;
        for (let i = 0; i <= 360; i++) {
          const th = i * DEG, denom = 1 + e * Math.cos(th);
          if (denom <= 0.14) { down = false; continue; }
          const r = l / denom;
          if (r > 7.5) { down = false; continue; }
          i && down ? ctx.lineTo(plt.px(r * Math.cos(th)), plt.py(r * Math.sin(th))) : ctx.moveTo(plt.px(r * Math.cos(th)), plt.py(r * Math.sin(th)));
          down = true;
        }
        ctx.stroke(); ctx.restore();
        const thA = e >= 1 ? Math.sin(st.t * 0.8) * 1.15 : st.t * 0.9;
        const rA = l / Math.max(0.22, 1 + e * Math.cos(thA));
        const px = rA * Math.cos(thA), py = rA * Math.sin(thA);
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(px), plt.py(py), P.green, 2);
        if (xd < 5.4) draw.line(ctx, plt.px(px), plt.py(py), plt.px(xd), plt.py(py), P.rose, 2);
        plt.dot(0, 0, P.warm, 5.5, "F", P); plt.dot(px, py, P.ink, 5);
        st.memo = { e, typ: e < 0.1 ? "Near Circle" : e < 1 ? "Ellipse" : Math.abs(e - 1) < 0.03 ? "Parabola" : "Hyperbola", pf: rA, pm: Math.abs(xd - px) };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Conic", m.typ, "accent"], ["PF / PM", fmtNum(m.pf / Math.max(m.pm, 1e-4), 2), "green"]], formula: `r = 1.8 / (1 + ${fmtNum(m.e, 2)} cos θ)` };
      },
    },

    vec2: {
      title: "Vectors: Projection Shadow & Dot Product",
      summary: "Drop a perpendicular from v onto u — the glowing shadow length literally equals |v| cos θ!",
      animated: false,
      sliders: [{ id: "deg", label: "Angle θ", min: 0, max: 180, step: 5, value: 50, unit: "°", dec: 0 }],
      tip: "Dot product <b>u·v</b> is simply <b>(length of u) × (shadow of v on u)</b>. Zero shadow at 90° ⇒ orthogonal!",
      render(ctx, { w, h, P }, st) {
        const th = st.params.deg * DEG, u = [3.0, 0], v = [2.4 * Math.cos(th), 2.4 * Math.sin(th)];
        const plt = plotArea(ctx, { w, h }, -3, 5.8, -1, 3.8, P, { equal: true }).grid(1, 1).axes("x", "y", 2, 2);
        // Projection shadow
        draw.line(ctx, plt.px(0), plt.py(0), plt.px(v[0]), plt.py(0), P.accent, 6);
        draw.line(ctx, plt.px(v[0]), plt.py(v[1]), plt.px(v[0]), plt.py(0), P.muted, 1.5, [4, 3]);
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(u[0]), plt.py(u[1]), P.primary, 2.8, "u");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(v[0]), plt.py(v[1]), P.rose, 2.8, "v");
        draw.arrow(ctx, plt.px(0), plt.py(0), plt.px(u[0] + v[0]), plt.py(u[1] + v[1]), P.green, 2.4, "u+v");
        st.memo = { dot: u[0] * v[0], shadow: v[0], mag: Math.hypot(u[0] + v[0], v[1]) };
      },
      readout(st) {
        const m = st.memo;
        return { metrics: [["Shadow |v|cos θ", fmtNum(m.shadow, 2), "amber"], ["u · v", fmtNum(m.dot, 2), "accent"], ["|u + v|", fmtNum(m.mag, 2), "green"]], formula: `Dot product = 3.0 × (${fmtNum(m.shadow, 2)}) = <b>${fmtNum(m.dot, 2)}</b>` };
      },
    },

    vec3: {
      title: "3-D Cross Product & Parallelogram Area",
      summary: "Drag to orbit — the shaded parallelogram area equals |a × b|, pointing straight along the right-hand normal!",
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
        const o = p([0, 0, 0]), a = p([1.4, 0, 0.2]), b = p([0.2, 0, 1.3]), ab = p([1.6, 0, 1.5]), n = p([0, 1.35, 0]);
        ctx.save(); ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.soft; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(ab[0], ab[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        draw.arrow(ctx, o[0], o[1], a[0], a[1], P.primary, 2.8, "a");
        draw.arrow(ctx, o[0], o[1], b[0], b[1], P.rose, 2.8, "b");
        draw.arrow(ctx, o[0], o[1], n[0], n[1], P.green, 3.2, "a × b");
      },
      readout() { return { formula: `<b>(a × b) ⊥ shaded plane</b>  ·  Length = parallelogram area` }; },
    },

    plane3: {
      title: "3-D Plane & Normal Vector Proof",
      summary: "Rotate the plane — ANY vector (r − r₀) inside the plane stays strictly perpendicular to normal n!",
      hint: "Drag to rotate 3D",
      setup(st) { st.memo.rx = 0.42; st.memo.ry = 0.5; },
      onDrag(st, x, y, ph) {
        if (ph === "down") { st.memo.lx = x; st.memo.ly = y; st.running = false; }
        else if (ph === "move") { st.memo.ry += (x - st.memo.lx) * 0.015; st.memo.rx = clamp(st.memo.rx + (y - st.memo.ly) * 0.012, -1.2, 1.2); st.memo.lx = x; st.memo.ly = y; }
      },
      tip: "Perpendicular distance from (x₁, y₁, z₁) to ax + by + cz + d = 0 is <b>|ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²)</b>.",
      render(ctx, { w, h, P }, st) {
        const rx = st.memo.rx ?? 0.42, ry = (st.memo.ry ?? 0.5) + (st.running ? st.t * 0.4 : 0);
        const cx = w / 2, cy = h * 0.54, sc = 76;
        const p = (pt) => draw.project3D(pt, rx, ry, cx, cy, sc);
        const corners = [p([-1.2, 0, -1.2]), p([1.2, 0, -1.2]), p([1.2, 0, 1.2]), p([-1.2, 0, 1.2])];
        ctx.save(); ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 2;
        ctx.beginPath(); corners.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        const o = p([0, 0, 0]), n = p([0, 1.3, 0]), v = p([0.9, 0, 0.5]);
        draw.arrow(ctx, o[0], o[1], v[0], v[1], P.green, 2.4, "r − r₀");
        draw.arrow(ctx, o[0], o[1], n[0], n[1], P.warm, 3.2, "normal n");
      },
      readout() { return { formula: `<b>(r − r₀) · n = 0</b>  (always 90° between plane &amp; normal!)` }; },
    },
  };

  SL.register("maths", MODELS);
})();
