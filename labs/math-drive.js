/* JEE Main 2027 Studio Lab — Drive Maths Visual Pack (4 Interactive Models)
 * 1. itfwave       — Sawtooth sin⁻¹(sin x) / cos⁻¹(cos x) / tan⁻¹(tan x) Principal Value Lab
 * 2. locationroots — Quadratic Location of Roots Interactive Condition Board
 * 3. eigen2        — Special 2×2 Matrices, adj(A), det(A), Trace & Geometry Preview
 * 4. leibniz       — AUC Instant Area Shortcuts (Parabola+Line, Two Parabolas, |sin x|)
 */
(() => {
  const SL = window.StudioLab;
  const { clamp, fmtNum, draw } = SL;

  const MODELS = {
    itfwave: {
      title: "ITF Sawtooth — sin⁻¹(sin x), cos⁻¹(cos x) & tan⁻¹(tan x)",
      summary: "Drag x across −3π to +3π! See why sin⁻¹(sin x) ≠ x outside [−π/2, π/2] and read the exact linear branch formula (π − x, x − 2π, etc.) instantly!",
      fav: true,
      modes: [{
        id: "fn", label: "Function", value: "asin", options: [
          ["asin", "sin⁻¹(sin x)"],
          ["acos", "cos⁻¹(cos x)"],
          ["atan", "tan⁻¹(tan x)"],
        ],
      }],
      sliders: [
        { id: "x", label: "Input x (rad)", min: -9.4, max: 9.4, step: 0.05, value: 4.0, unit: "rad", dec: 2 },
      ],
      presets: [
        { label: "Trap: sin⁻¹(sin 4)", set: { fn: "asin", x: 4.0 } },
        { label: "Trap: cos⁻¹(cos 5)", set: { fn: "acos", x: 5.0 } },
        { label: "Trap: tan⁻¹(tan 2)", set: { fn: "atan", x: 2.0 } },
        { label: "sin⁻¹(sin 2π/3)", set: { fn: "asin", x: 2.09 } },
      ],
      tip: "<b>#1 ITF Trap:</b> <b>4 rad ≈ 229°</b> lies in (π/2, 3π/2), so <b>sin⁻¹(sin 4) = π − 4 ≈ −0.86</b> — NOT 4! Always locate which sawtooth ramp holds x.",
      render(ctx, { w, h, P }, st) {
        const { fn, x } = st.params;
        const evalFn = (t) => {
          if (fn === "asin") return Math.asin(clamp(Math.sin(t), -1, 1));
          if (fn === "acos") return Math.acos(clamp(Math.cos(t), -1, 1));
          return Math.atan(Math.tan(t));
        };
        const fmtPi = (k) => (k === 1 ? "π" : k === -1 ? "−π" : `${k}π`);
        const branchInfo = (t) => {
          const pi = Math.PI;
          if (fn === "asin") {
            const k = Math.round(t / pi);
            return k % 2 === 0 ? (k === 0 ? "x" : k > 0 ? `x − ${fmtPi(k)}` : `x + ${fmtPi(-k)}`) : `${fmtPi(k)} − x`;
          }
          if (fn === "acos") {
            const k = Math.floor(t / pi);
            return k % 2 === 0 ? (k === 0 ? "x" : `x − ${fmtPi(k)}`) : `${fmtPi(k + 1)} − x`;
          }
          const k = Math.round(t / pi);
          return k === 0 ? "x" : k > 0 ? `x − ${fmtPi(k)}` : `x + ${fmtPi(-k)}`;
        };

        const px = 48, pw = w - 80, py = 36, ph = h - 78;
        const xMin = -3 * Math.PI, xMax = 3 * Math.PI;
        const yMin = fn === "acos" ? -0.4 : -Math.PI * 0.65;
        const yMax = fn === "acos" ? Math.PI * 1.15 : Math.PI * 0.65;
        const sx = (v) => px + ((v - xMin) / (xMax - xMin)) * pw;
        const sy = (v) => py + ph - ((v - yMin) / (yMax - yMin)) * ph;

        // Principal range band
        const lo = fn === "acos" ? 0 : -Math.PI / 2;
        const hi = fn === "acos" ? Math.PI : Math.PI / 2;
        ctx.save();
        ctx.fillStyle = P.dark ? "rgba(56,189,248,0.10)" : "rgba(2,132,199,0.08)";
        ctx.fillRect(px, sy(hi), pw, sy(lo) - sy(hi));
        ctx.restore();

        // Axes & π ticks
        draw.line(ctx, px, sy(0), px + pw, sy(0), P.axis, 1.4);
        draw.line(ctx, sx(0), py, sx(0), py + ph, P.axis, 1.4);
        for (let k = -3; k <= 3; k++) {
          const tx = sx(k * Math.PI);
          draw.line(ctx, tx, py, tx, py + ph, P.grid, 1);
          draw.label(ctx, k === 0 ? "0" : k === 1 ? "π" : k === -1 ? "−π" : `${k}π`, tx, sy(0) + 14, P.muted, 9.2, "center", "600");
        }
        draw.label(ctx, fn === "acos" ? "π" : "π/2", px - 8, sy(hi) + 4, P.primary, 9.2, "right", "800");
        draw.label(ctx, fn === "acos" ? "0" : "−π/2", px - 8, sy(lo) + 4, P.primary, 9.2, "right", "800");

        // Curve (break jumps for atan!)
        ctx.save();
        ctx.strokeStyle = P.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        let prevY = null;
        for (let i = 0; i <= 260; i++) {
          const t = xMin + (i / 260) * (xMax - xMin);
          const v = evalFn(t);
          if (prevY !== null && Math.abs(v - prevY) > 1.8) ctx.moveTo(sx(t), sy(v));
          else if (i === 0) ctx.moveTo(sx(t), sy(v));
          else ctx.lineTo(sx(t), sy(v));
          prevY = v;
        }
        ctx.stroke();
        ctx.restore();

        // Current point marker
        const y = evalFn(x);
        const br = branchInfo(x);
        ctx.save(); ctx.setLineDash([4, 4]);
        draw.line(ctx, sx(x), sy(0), sx(x), sy(y), P.warm, 1.5);
        draw.line(ctx, sx(0), sy(y), sx(x), sy(y), P.warm, 1.5);
        ctx.restore();
        draw.circle(ctx, sx(x), sy(y), 7, P.warm, P.bg, 2.2);
        draw.label(ctx, `(${fmtNum(x, 2)}, ${fmtNum(y, 2)})`, clamp(sx(x), px + 60, px + pw - 60), sy(y) - 14, P.warm, 10, "center", "800");
        draw.label(ctx, `Active branch:  y = ${br}`, w / 2, 20, P.ink, 12, "center", "800");

        st.memo = { fn, x, y, br, same: Math.abs(y - x) < 0.02 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Output y", `${fmtNum(m.y, 3)} rad`, "accent"],
            ["Branch Rule", `y = ${m.br}`, "green"],
            ["Equals x?", m.same ? "Yes (Principal)" : "NO! Reflected!", m.same ? "green" : "warm"],
          ],
          formula: `<b>y = ${m.br}</b>  (${fmtNum(m.y * 180 / Math.PI, 1)}° inside principal range)`,
        };
      },
    },

    locationroots: {
      title: "Quadratic Location of Roots Condition Board",
      summary: "Slide a, b, c and threshold k — watch D, vertex −b/2a, and a·f(k) light up emerald or rose to instantly prove where both roots live!",
      fav: true,
      sliders: [
        { id: "a", label: "Leading a", min: -2, max: 2, step: 0.5, value: 1, unit: "", dec: 1 },
        { id: "b", label: "Coeff b", min: -8, max: 8, step: 0.5, value: -5, unit: "", dec: 1 },
        { id: "c", label: "Const c", min: -6, max: 10, step: 0.5, value: 6, unit: "", dec: 1 },
        { id: "k", label: "Threshold k", min: -4, max: 6, step: 0.25, value: 1, unit: "", dec: 2 },
      ],
      presets: [
        { label: "Both > k (k=1)", set: { a: 1, b: -5, c: 6, k: 1 } },
        { label: "k Between (k=2.5)", set: { a: 1, b: -5, c: 6, k: 2.5 } },
        { label: "Downward (a<0)", set: { a: -1, b: 4, c: -3, k: 0.5 } },
        { label: "Imaginary (D<0)", set: { a: 1, b: -2, c: 5, k: 1 } },
      ],
      tip: "<b>#1 Speed Rule:</b> For <b>k strictly between the roots</b>, you ONLY check <b>a·f(k) &lt; 0</b> — discriminant <b>D &gt; 0 is AUTOMATIC!</b>",
      render(ctx, { w, h, P }, st) {
        let { a, b, c, k } = st.params;
        if (Math.abs(a) < 0.2) a = a < 0 ? -0.5 : 0.5;
        const D = b * b - 4 * a * c;
        const vx = -b / (2 * a);
        const f = (t) => a * t * t + b * t + c;
        const fk = f(k);
        const afk = a * fk;

        // Left: parabola plot
        const px = 38, pw = w * 0.56 - px, py = 32, ph = h - 62;
        const xMin = -5, xMax = 7, yMin = -6, yMax = 10;
        const sx = (v) => px + ((v - xMin) / (xMax - xMin)) * pw;
        const sy = (v) => py + ph - ((v - yMin) / (yMax - yMin)) * ph;

        draw.line(ctx, px, sy(0), px + pw, sy(0), P.axis, 1.4);
        draw.line(ctx, sx(0), py, sx(0), py + ph, P.axis, 1.4);

        // Threshold line x = k
        ctx.save(); ctx.setLineDash([4, 4]);
        draw.line(ctx, sx(k), py, sx(k), py + ph, P.warm, 2);
        ctx.restore();
        draw.label(ctx, `k=${fmtNum(k, 2)}`, sx(k), py - 8, P.warm, 9.6, "center", "800");

        // Parabola (clipped cleanly to plot window so tails don't flatten)
        ctx.save();
        ctx.beginPath(); ctx.rect(px, py - 4, pw, ph + 8); ctx.clip();
        ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const t = xMin + (i / 120) * (xMax - xMin);
          const yv = f(t);
          if (i === 0) ctx.moveTo(sx(t), sy(yv));
          else ctx.lineTo(sx(t), sy(yv));
        }
        ctx.stroke(); ctx.restore();

        // Mark roots if real
        let status = "No Real Roots (D < 0)";
        if (D >= 0) {
          const r1 = (-b - Math.sqrt(D)) / (2 * a);
          const r2 = (-b + Math.sqrt(D)) / (2 * a);
          [r1, r2].forEach((r) => draw.circle(ctx, sx(r), sy(0), 6, P.green, P.bg, 2));
          const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
          if (lo > k) status = "Both Roots > k ✓";
          else if (hi < k) status = "Both Roots < k ✓";
          else if (lo < k && k < hi) status = "k Lies BETWEEN Roots!";
          else status = "k Equals a Root!";
        }
        draw.circle(ctx, sx(k), clamp(sy(fk), py, py + ph), 5.5, P.warm, P.bg, 1.8);

        // Right: Live Condition Check Cards
        const rx = w * 0.60, rw = w * 0.37;
        draw.label(ctx, status, rx + rw / 2, 34, D >= 0 ? P.green : P.rose, 11.4, "center", "800");
        const conds = [
          { lbl: `D = b² − 4ac = ${fmtNum(D, 2)}`, ok: D >= 0, need: "Real roots need D ≥ 0" },
          { lbl: `a·f(k) = ${fmtNum(afk, 2)}`, ok: afk > 0, need: ">0 same side · <0 between!" },
          { lbl: `Vertex −b/2a = ${fmtNum(vx, 2)}`, ok: vx > k, need: `vs k = ${fmtNum(k, 2)}` },
        ];
        conds.forEach((cd, i) => {
          const cy = 78 + i * 54;
          draw.rect(ctx, rx + rw / 2, cy, rw, 44, cd.ok ? (P.dark ? "rgba(74,222,128,0.12)" : "rgba(22,163,74,0.10)") : P.bgAlt, cd.ok ? P.green : P.rose, 10);
          draw.label(ctx, `${cd.ok ? "✓" : "✗"}  ${cd.lbl}`, rx + 12, cy - 4, cd.ok ? P.green : P.rose, 10.4, "left", "800");
          draw.label(ctx, cd.need, rx + 12, cy + 12, P.muted, 9.0, "left", "600");
        });

        st.memo = { D, afk, vx, status };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Status", m.status, m.D >= 0 ? "green" : "warm"],
            ["D", fmtNum(m.D, 2), m.D >= 0 ? "green" : "accent"],
            ["a·f(k)", fmtNum(m.afk, 2), m.afk < 0 ? "warm" : "accent"],
          ],
          formula: `Vertex <b>−b/2a = ${fmtNum(m.vx, 2)}</b>  ·  Between roots ⇔ <b>a·f(k) &lt; 0</b>`,
        };
      },
    },

    eigen2: {
      title: "Special Matrices, adj(A) & Geometry Lab",
      summary: "Switch between Idempotent, Skew-Symmetric, Orthogonal, Nilpotent & Involutory matrices — watch A², adj(A), det(A), tr(A), and the unit-square transform update live!",
      fav: true,
      modes: [{
        id: "preset", label: "Type", value: "idem", options: [
          ["idem", "Idempotent (A²=A)"],
          ["skew", "Skew-Sym"],
          ["orth", "Orthogonal"],
          ["nilp", "Nilpotent"],
          ["invl", "Involutory"],
        ],
      }],
      presets: [
        { label: "Idempotent (det 0/1)", set: { preset: "idem" } },
        { label: "Orthogonal (60° rot)", set: { preset: "orth" } },
        { label: "Nilpotent (A² = O)", set: { preset: "nilp" } },
        { label: "Involutory (A² = I)", set: { preset: "invl" } },
      ],
      tip: "<b>3-second JEE rules:</b> <b>Idempotent (A²=A)</b> ⇒ det ∈ {0,1}. <b>Orthogonal</b> ⇒ det = ±1 &amp; preserves unit circle! <b>Nilpotent</b> ⇒ det = 0 &amp; tr = 0. <b>Odd Skew-Sym</b> ⇒ det = 0 always!",
      render(ctx, { w, h, P }, st) {
        const Mats = {
          idem: { m: [[0.5, 0.5], [0.5, 0.5]], desc: "A² = A (Projection onto y = x!)", col: P.primary },
          skew: { m: [[0, -1], [1, 0]], desc: "Aᵀ = −A (90° rot! Even n det = +1 ≥ 0)", col: P.warm },
          orth: { m: [[0.5, -0.87], [0.87, 0.5]], desc: "AAᵀ = I (Pure 60° rotation, preserves area!)", col: P.green },
          nilp: { m: [[0, 1], [0, 0]], desc: "A² = O (Collapses all vectors to origin!)", col: P.rose },
          invl: { m: [[1, 0], [0, -1]], desc: "A² = I (Reflection across x-axis, det = −1)", col: P.violet },
        };
        const cur = Mats[st.params.preset];
        const [[a, b], [c, d]] = cur.m;
        const det = a * d - b * c;
        const tr = a + d;
        const adj = [[d, -b], [-c, a]];
        const sq = [[a * a + b * c, a * b + b * d], [c * a + d * c, c * b + d * d]];

        const drawMat = (cx, cy, title, M, col) => {
          draw.label(ctx, title, cx, cy - 36, col, 10.6, "center", "800");
          draw.rect(ctx, cx, cy, 108, 56, P.bgAlt, col, 9);
          draw.label(ctx, `${fmtNum(M[0][0], 2)}   ${fmtNum(M[0][1], 2)}`, cx, cy - 7, P.ink, 11.2, "center", "700");
          draw.label(ctx, `${fmtNum(M[1][0], 2)}   ${fmtNum(M[1][1], 2)}`, cx, cy + 16, P.ink, 11.2, "center", "700");
        };

        draw.label(ctx, cur.desc, w / 2, 22, cur.col, 11.8, "center", "800");
        drawMat(w * 0.16, h * 0.36, "Matrix A", cur.m, cur.col);
        drawMat(w * 0.40, h * 0.36, "A²", sq, P.primary);
        drawMat(w * 0.28, h * 0.74, "adj(A)", adj, P.warm);

        // Right: unit square transformation visual
        const gx = w * 0.75, gy = h * 0.54, sc = 54;
        draw.line(ctx, gx - 88, gy, gx + 88, gy, P.axis, 1.3);
        draw.line(ctx, gx, gy - 76, gx, gy + 76, P.axis, 1.3);
        // Original unit square dashed
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = P.muted; ctx.lineWidth = 1.4;
        ctx.strokeRect(gx, gy - sc, sc, sc);
        ctx.restore();
        // Transformed unit square
        const pt = (x, y) => [gx + (a * x + b * y) * sc, gy - (c * x + d * y) * sc];
        const p0 = pt(0, 0), p1 = pt(1, 0), p2 = pt(1, 1), p3 = pt(0, 1);
        ctx.save();
        ctx.fillStyle = P.dark ? "rgba(56,189,248,0.22)" : "rgba(2,132,199,0.18)";
        ctx.strokeStyle = cur.col; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.lineTo(...p2); ctx.lineTo(...p3); ctx.closePath();
        ctx.fill(); ctx.stroke(); ctx.restore();
        draw.label(ctx, "Area scale = |det A|", gx, h - 14, P.muted, 9.4, "center", "700");

        st.memo = { det, tr, desc: cur.desc };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["det(A)", fmtNum(m.det, 2), "accent"],
            ["|adj(A)| = |A|¹", fmtNum(m.det, 2), "warm"],
            ["Trace tr(A)", fmtNum(m.tr, 2), "green"],
          ],
          formula: `<b>${m.desc}</b>  ·  For n×n: |kA| = kⁿ|A|, |adj A| = |A|ⁿ⁻¹`,
        };
      },
    },

    leibniz: {
      title: "AUC Instant Area Shortcut Lab",
      summary: "Switch between the 3 highest-frequency JEE Main area shapes — compare the live shaded region with its 3-second shortcut formula!",
      modes: [{
        id: "shape", label: "Shape", value: "parline", options: [
          ["parline", "y²=4ax & y=mx"],
          ["twopar", "y²=4ax & x²=4by"],
          ["sinarch", "|sin x| Arches"],
        ],
      }],
      sliders: [
        { id: "p1", label: "a / n", min: 1, max: 4, step: 0.5, value: 2, unit: "", dec: 1 },
        { id: "p2", label: "m / b", min: 0.5, max: 2.5, step: 0.25, value: 1, unit: "", dec: 2 },
      ],
      presets: [
        { label: "y²=8x & y=x", set: { shape: "parline", p1: 2, p2: 1 } },
        { label: "Two Parabolas (1,1)", set: { shape: "twopar", p1: 1, p2: 1 } },
        { label: "3 Arches |sin x|", set: { shape: "sinarch", p1: 3, p2: 1 } },
      ],
      tip: "<b>Memorize these 3:</b> <b>y²=4ax &amp; y=mx → 8a²/(3m³)</b> · <b>y²=4ax &amp; x²=4by → 16ab/3</b> · <b>n arches of |sin x| → 2n</b>!",
      render(ctx, { w, h, P }, st) {
        const { shape, p1, p2 } = st.params;
        const px = 56, pw = w - 106, py = 36, ph = h - 76;

        if (shape === "parline") {
          const a = p1, m = p2;
          const xInt = (4 * a) / (m * m), yInt = m * xInt;
          const area = (8 * a * a) / (3 * m * m * m);
          const xMax = Math.max(4, xInt * 1.18), yMax = Math.max(4, yInt * 1.25);
          const sx = (x) => px + (x / xMax) * pw;
          const sy = (y) => py + ph - (y / yMax) * ph;

          draw.line(ctx, px, sy(0), px + pw, sy(0), P.axis, 1.4);
          draw.line(ctx, sx(0), py, sx(0), py + ph, P.axis, 1.4);
          // Shaded region between sqrt(4ax) and mx
          ctx.save();
          ctx.fillStyle = P.dark ? "rgba(74,222,128,0.22)" : "rgba(22,163,74,0.18)";
          ctx.beginPath(); ctx.moveTo(sx(0), sy(0));
          for (let i = 0; i <= 60; i++) {
            const x = (i / 60) * xInt;
            ctx.lineTo(sx(x), sy(Math.sqrt(4 * a * x)));
          }
          ctx.lineTo(sx(0), sy(0)); ctx.closePath(); ctx.fill(); ctx.restore();
          // Curves
          ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const x = (i / 80) * xMax;
            if (i === 0) ctx.moveTo(sx(x), sy(Math.sqrt(4 * a * x))); else ctx.lineTo(sx(x), sy(Math.sqrt(4 * a * x)));
          }
          ctx.stroke();
          draw.line(ctx, sx(0), sy(0), sx(xMax), sy(Math.min(yMax, m * xMax)), P.warm, 2.4);
          draw.circle(ctx, sx(xInt), sy(yInt), 6, P.green, P.bg, 2);
          draw.label(ctx, `(${fmtNum(xInt, 2)}, ${fmtNum(yInt, 2)})`, clamp(sx(xInt), px + 60, px + pw - 50), sy(yInt) - 12, P.green, 9.8, "center", "800");
          draw.label(ctx, `y² = ${fmtNum(4 * a, 1)}x  &  y = ${fmtNum(m, 2)}x`, w / 2, 20, P.ink, 12, "center", "800");
          st.memo = { area, formula: `8a² / (3m³) = 8(${fmtNum(a, 1)})² / (3·${fmtNum(m, 2)}³) = ${fmtNum(area, 2)}` };
        } else if (shape === "twopar") {
          const a = p1, b = p2;
          const xInt = Math.pow(16 * a * b * b, 1 / 3);
          const yInt = (xInt * xInt) / (4 * b);
          const area = (16 * a * b) / 3;
          const xMax = xInt * 1.25, yMax = yInt * 1.25;
          const sx = (x) => px + (x / xMax) * pw;
          const sy = (y) => py + ph - (y / yMax) * ph;

          draw.line(ctx, px, sy(0), px + pw, sy(0), P.axis, 1.4);
          draw.line(ctx, sx(0), py, sx(0), py + ph, P.axis, 1.4);
          ctx.save(); ctx.fillStyle = P.dark ? "rgba(56,189,248,0.22)" : "rgba(2,132,199,0.18)";
          ctx.beginPath(); ctx.moveTo(sx(0), sy(0));
          for (let i = 0; i <= 50; i++) { const x = (i / 50) * xInt; ctx.lineTo(sx(x), sy(Math.sqrt(4 * a * x))); }
          for (let i = 50; i >= 0; i--) { const x = (i / 50) * xInt; ctx.lineTo(sx(x), sy((x * x) / (4 * b))); }
          ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.strokeStyle = P.primary; ctx.lineWidth = 2.4; ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const x = (i / 60) * xMax; i ? ctx.lineTo(sx(x), sy(Math.sqrt(4 * a * x))) : ctx.moveTo(sx(x), sy(Math.sqrt(4 * a * x))); }
          ctx.stroke();
          ctx.strokeStyle = P.warm; ctx.lineWidth = 2.4; ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const x = (i / 60) * xMax; const y = (x * x) / (4 * b); if (y <= yMax * 1.05) i ? ctx.lineTo(sx(x), sy(y)) : ctx.moveTo(sx(x), sy(y)); }
          ctx.stroke();
          draw.label(ctx, `y² = ${fmtNum(4 * a, 1)}x  &  x² = ${fmtNum(4 * b, 1)}y`, w / 2, 20, P.ink, 12, "center", "800");
          st.memo = { area, formula: `16ab / 3 = 16(${fmtNum(a, 1)})(${fmtNum(b, 1)}) / 3 = ${fmtNum(area, 2)}` };
        } else {
          const n = Math.max(1, Math.min(4, Math.round(p1)));
          const area = 2 * n;
          const xMax = n * Math.PI;
          const sx = (x) => px + (x / xMax) * pw;
          const sy = (y) => py + ph - (y / 1.25) * ph;
          draw.line(ctx, px, sy(0), px + pw, sy(0), P.axis, 1.4);
          draw.line(ctx, sx(0), py, sx(0), py + ph, P.axis, 1.4);
          ctx.save(); ctx.fillStyle = P.dark ? "rgba(251,146,60,0.25)" : "rgba(234,88,12,0.18)";
          ctx.beginPath(); ctx.moveTo(sx(0), sy(0));
          for (let i = 0; i <= 120; i++) { const x = (i / 120) * xMax; ctx.lineTo(sx(x), sy(Math.abs(Math.sin(x)))); }
          ctx.lineTo(sx(xMax), sy(0)); ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.strokeStyle = P.warm; ctx.lineWidth = 2.6; ctx.beginPath();
          for (let i = 0; i <= 120; i++) { const x = (i / 120) * xMax; i ? ctx.lineTo(sx(x), sy(Math.abs(Math.sin(x)))) : ctx.moveTo(sx(x), sy(Math.abs(Math.sin(x)))); }
          ctx.stroke();
          for (let k = 1; k <= n; k++) {
            draw.label(ctx, "Area = 2", sx((k - 0.5) * Math.PI), sy(0.45), P.ink, 10, "center", "800");
            draw.label(ctx, `${k}π`, sx(k * Math.PI), sy(0) + 14, P.muted, 9.2, "center", "700");
          }
          draw.label(ctx, `∫₀^${n}π |sin x| dx = 2 × ${n} = ${area}`, w / 2, 20, P.ink, 12, "center", "800");
          st.memo = { area, formula: `2n = 2 × ${n} = ${area} (each arch of sin/cos = 2!)` };
        }
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Exact Shaded Area", `${fmtNum(m.area, 2)} sq.u`, "green"]],
          formula: `<b>${m.formula}</b>`,
        };
      },
    },
  };

  SL.register("maths", MODELS);
})();
