/* JEE Main 2027 Studio Lab — Favorites & High-Frequency Patterns Pack (18 Original Models)
 * Built directly from 58 post-cut JEE Main shifts (2024–2026):
 *   Physics (6):   galvconv, gaussshell, capdielec, moi, zener, diffraction
 *   Chemistry (6): vbtcoord, kmno4, goc, orgtests, vant, kohlrausch
 *   Maths (6):     skew3d, amgm, kingprop, bayes, kinkdiff, argand
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, nmToRgb, draw, plotArea } = SL;

  const PHYSICS_FAVS = {
    galvconv: {
      fav: true,
      title: "Galvanometer Conversion & Meter Bridge",
      summary: "Convert a galvanometer (G, I_g) into an Ammeter (parallel shunt S) or Voltmeter (series multiplier R) — or balance a Meter Bridge!",
      animated: false,
      modes: [{ id: "mode", label: "Setup", value: "amm", options: [
        ["amm", "Ammeter (Shunt S)"], ["volt", "Voltmeter (Series R)"], ["mb", "Meter Bridge"],
      ]}],
      sliders: [
        { id: "G", label: "Coil G", min: 10, max: 200, step: 10, value: 100, unit: "Ω", dec: 0 },
        { id: "ig", label: "I_g (mA)", min: 1, max: 20, step: 1, value: 5, unit: "mA", dec: 0 },
        { id: "target", label: "Range / l", min: 1, max: 90, step: 1, value: 10, unit: "", dec: 0 },
      ],
      presets: [
        { label: "Ammeter 1 A", set: { mode: "amm", G: 100, ig: 10, target: 1 } },
        { label: "Ammeter 5 A", set: { mode: "amm", G: 50, ig: 5, target: 5 } },
        { label: "Voltmeter 10 V", set: { mode: "volt", G: 100, ig: 5, target: 10 } },
        { label: "Bridge l = 40 cm", set: { mode: "mb", target: 40 } },
      ],
      tip: "<b>Current Electricity (#1 Physics, 50/58 shifts):</b> Ideal Ammeter has <b>R → 0</b> (always in series); ideal Voltmeter has <b>R → ∞</b> (always in parallel). On a Meter Bridge, <b>R₁/R₂ = l/(100−l)</b>.",
      render(ctx, { w, h, P }, st) {
        const { mode, G, ig, target } = st.params;
        const igA = ig / 1000;
        const cy = h * 0.48;

        if (mode === "mb") {
          const l = clamp(target, 10, 90);
          const R2 = 12; // Ω known standard
          const R1 = R2 * (l / (100 - l));
          const xL = 56, xR = w - 56, span = xR - xL;
          const xJ = xL + (l / 100) * span;
          // Top resistors
          draw.line(ctx, xL, cy - 58, xL, cy + 36, P.axis, 2.2);
          draw.line(ctx, xR, cy - 58, xR, cy + 36, P.axis, 2.2);
          draw.line(ctx, xL, cy - 58, xL + span * 0.14, cy - 58, P.axis, 2.2);
          draw.rect(ctx, xL + span * 0.27, cy - 58, span * 0.26, 28, P.fillSoft, P.primary, 6, 0, `X = ${fmtNum(R1, 2)} Ω`, P.primary);
          draw.line(ctx, xL + span * 0.40, cy - 58, xL + span * 0.60, cy - 58, P.axis, 2.2);
          draw.rect(ctx, xL + span * 0.73, cy - 58, span * 0.26, 28, P.fillWarm, P.accent, 6, 0, `R = ${R2} Ω`, P.accent);
          draw.line(ctx, xL + span * 0.86, cy - 58, xR, cy - 58, P.axis, 2.2);
          // 100 cm wire
          draw.line(ctx, xL, cy + 36, xR, cy + 36, P.warm, 4.5);
          draw.line(ctx, xL, cy + 52, xR, cy + 52, P.soft, 1.5);
          for (let cm = 0; cm <= 100; cm += 20) {
            const tx = xL + (cm / 100) * span;
            draw.line(ctx, tx, cy + 48, tx, cy + 56, P.muted, 1.2);
            draw.label(ctx, `${cm}`, tx, cy + 70, P.muted, 9.5, "center", "600");
          }
          // Galvanometer to jockey
          const midX = (xL + xR) / 2;
          draw.line(ctx, midX, cy - 58, midX, cy - 26, P.axis, 2);
          draw.circle(ctx, midX, cy - 10, 16, P.bgAlt, P.teal, 2.2);
          draw.label(ctx, "G", midX, cy - 6, P.teal, 11.5, "center", "800");
          draw.label(ctx, "0", midX + 24, cy - 6, P.green, 10, "left", "700");
          draw.line(ctx, midX, cy + 6, xJ, cy + 36, P.teal, 2, [4, 3]);
          draw.circle(ctx, xJ, cy + 36, 7, P.green, P.ink, 1.5);
          draw.pill(ctx, `l = ${fmtNum(l, 0)} cm`, (xL + xJ) / 2, cy + 28, P, P.primary, "center");
          draw.pill(ctx, `100−l = ${fmtNum(100 - l, 0)} cm`, (xJ + xR) / 2, cy + 28, P, P.accent, "center");
          draw.label(ctx, "Balanced Null Point (I_g = 0)", w / 2, 24, P.green, 11.5, "center", "700");
          st.memo = { mode, R1, R2, l };
          return;
        }

        if (mode === "amm") {
          const I = Math.max(0.1, target <= 20 ? target : target / 10);
          const S = (igA * G) / Math.max(1e-6, I - igA);
          const Req = (G * S) / (G + S);
          const xL = 86, xR = w - 86, mx = w / 2;
          // Main wire
          draw.arrow(ctx, 26, cy, xL - 8, cy, P.primary, 2.6);
          draw.label(ctx, `I = ${fmtNum(I, 2)} A`, 52, cy - 12, P.primary, 10.5, "center", "700");
          draw.line(ctx, xL, cy, xL, cy - 48, P.axis, 2.2);
          draw.line(ctx, xL, cy, xL, cy + 48, P.axis, 2.2);
          draw.line(ctx, xR, cy, xR, cy - 48, P.axis, 2.2);
          draw.line(ctx, xR, cy, xR, cy + 48, P.axis, 2.2);
          draw.arrow(ctx, xR, cy, w - 26, cy, P.primary, 2.6);
          // Top: Galvanometer
          draw.line(ctx, xL, cy - 48, mx - 24, cy - 48, P.teal, 2.2);
          draw.circle(ctx, mx, cy - 48, 22, P.bgAlt, P.teal, 2.4);
          draw.label(ctx, "G", mx, cy - 44, P.teal, 13, "center", "800");
          draw.line(ctx, mx + 24, cy - 48, xR, cy - 48, P.teal, 2.2);
          draw.pill(ctx, `I_g = ${ig} mA  (G = ${G} Ω)`, mx, cy - 78, P, P.teal, "center");
          // Bottom: Shunt
          draw.line(ctx, xL, cy + 48, mx - 62, cy + 48, P.accent, 2.4);
          draw.rect(ctx, mx, cy + 48, 124, 30, P.fillWarm, P.accent, 7, 0, `Shunt S = ${fmtNum(S, 3)} Ω`, P.accent);
          draw.line(ctx, mx + 62, cy + 48, xR, cy + 48, P.accent, 2.4);
          draw.pill(ctx, `I − I_g = ${fmtNum(I - igA, 3)} A bypasses coil`, mx, cy + 92, P, P.accent, "center");
          // Outer dashed box
          ctx.save(); ctx.strokeStyle = P.soft; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.5;
          ctx.strokeRect(xL - 14, cy - 96, xR - xL + 28, 198); ctx.restore();
          draw.label(ctx, `Converted Ammeter · R_eq = ${fmtNum(Req, 3)} Ω (tiny!)`, w / 2, 22, P.ink, 11.5, "center", "700");
          st.memo = { mode, I, S, G, ig, Req };
        } else {
          const V = Math.max(1, target);
          const Rser = V / igA - G;
          const xL = 70, xR = w - 70;
          draw.line(ctx, xL, cy, w * 0.34 - 24, cy, P.primary, 2.4);
          draw.circle(ctx, w * 0.34, cy, 24, P.bgAlt, P.teal, 2.4);
          draw.label(ctx, "G", w * 0.34, cy + 5, P.teal, 14, "center", "800");
          draw.label(ctx, `${G} Ω`, w * 0.34, cy + 42, P.teal, 10.5, "center", "700");
          draw.line(ctx, w * 0.34 + 24, cy, w * 0.64 - 72, cy, P.primary, 2.4);
          draw.rect(ctx, w * 0.64, cy, 144, 34, P.fillWarm, P.accent, 7, 0, `R = ${fmtNum(Math.max(0, Rser), 0)} Ω`, P.accent);
          draw.line(ctx, w * 0.64 + 72, cy, xR, cy, P.primary, 2.4);
          // Voltage bracket
          draw.line(ctx, xL, cy + 62, xR, cy + 62, P.violet, 2);
          draw.line(ctx, xL, cy + 54, xL, cy + 70, P.violet, 2);
          draw.line(ctx, xR, cy + 54, xR, cy + 70, P.violet, 2);
          draw.pill(ctx, `Full-Scale V = ${fmtNum(V, 1)} V = I_g (G + R)`, w / 2, cy + 88, P, P.violet, "center");
          draw.label(ctx, `Converted Voltmeter · Total R_V = ${fmtNum(Math.max(G, Rser + G), 0)} Ω (huge!)`, w / 2, 24, P.ink, 11.5, "center", "700");
          st.memo = { mode, V, Rser: Math.max(0, Rser), G, ig };
        }
      },
      readout(st) {
        const m = st.memo;
        if (m.mode === "mb") {
          return {
            metrics: [["Unknown X", `${fmtNum(m.R1, 2)} Ω`, "primary"], ["Null Length l", `${fmtNum(m.l, 0)} cm`], ["Ratio l/(100−l)", fmtNum(m.l / (100 - m.l), 2)]],
            formula: `X = R · l/(100−l) = 12 × (${fmtNum(m.l, 0)}/${fmtNum(100 - m.l, 0)}) = <b>${fmtNum(m.R1, 2)} Ω</b>`,
          };
        }
        if (m.mode === "amm") {
          return {
            metrics: [["Shunt S", `${fmtNum(m.S, 3)} Ω`, "accent"], ["R_ammeter", `${fmtNum(m.Req, 3)} Ω`, "primary"], ["Range I", `${fmtNum(m.I, 2)} A`]],
            formula: `S = (I_g · G) / (I − I_g) = (${m.ig}×10⁻³ × ${m.G}) / (${fmtNum(m.I - m.ig / 1000, 3)}) = <b>${fmtNum(m.S, 3)} Ω</b>`,
          };
        }
        return {
          metrics: [["Series R", `${fmtNum(m.Rser, 0)} Ω`, "accent"], ["R_voltmeter", `${fmtNum(m.Rser + m.G, 0)} Ω`, "violet"], ["Range V", `${fmtNum(m.V, 1)} V`]],
          formula: `R = V/I_g − G = ${fmtNum(m.V, 1)} / (${m.ig}×10⁻³) − ${m.G} = <b>${fmtNum(m.Rser, 0)} Ω</b>`,
        };
      },
    },

    gaussshell: {
      fav: true,
      title: "Gauss's Law: Sphere E(r) & V(r) Graphs",
      summary: "Slide the Gaussian sphere r/R across Conducting Shell vs Solid Non-Conducting Sphere — watch E(r) and V(r) trace simultaneously!",
      animated: false,
      modes: [{ id: "kind", label: "Object", value: "solid", options: [
        ["shell", "Conducting / Hollow Shell"], ["solid", "Non-Conducting Solid Sphere"],
      ]}],
      sliders: [
        { id: "r", label: "Gaussian r/R", min: 0.05, max: 2.5, step: 0.05, value: 0.65, unit: "R", dec: 2 },
      ],
      presets: [
        { label: "Inside Shell (E=0)", set: { kind: "shell", r: 0.5 } },
        { label: "Inside Solid (E∝r)", set: { kind: "solid", r: 0.5 } },
        { label: "Surface (r = R)", set: { kind: "solid", r: 1.0 } },
        { label: "Outside (r = 2R)", set: { kind: "shell", r: 2.0 } },
      ],
      tip: "<b>Electrostatics (#3 Physics, 53/58 shifts):</b> Inside a <b>conducting shell</b>, E = 0 and <b>V is constant = kQ/R</b>. Inside a <b>uniform solid insulator</b>, E ∝ r linearly and V peaks at center: <b>V(0) = 1.5 kQ/R</b>!",
      render(ctx, { w, h, P }, st) {
        const { kind, r } = st.params;
        const Rpx = Math.min(54, h * 0.21);
        const cx = w * 0.17, cy = h * 0.52;
        const gPx = clamp(r, 0.05, 2.5) * Rpx * 0.72;
        // Sphere cross-section
        if (kind === "solid") {
          draw.circle(ctx, cx, cy, Rpx * 0.72, P.fillWarm, P.accent, 2.4);
          draw.label(ctx, "+ρ", cx, cy + 4, P.accent, 11, "center", "700");
        } else {
          draw.circle(ctx, cx, cy, Rpx * 0.72, P.bg, P.primary, 4.2);
          draw.label(ctx, "E = 0", cx, cy + 4, P.muted, 9.5, "center", "700");
        }
        // Gaussian surface
        ctx.save(); ctx.strokeStyle = P.green; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, Math.min(gPx, w * 0.145), 0, TAU); ctx.stroke(); ctx.restore();
        draw.label(ctx, `r = ${fmtNum(r, 2)}R`, cx, cy + Math.min(gPx, w * 0.145) + 16, P.green, 9.5, "center", "700");
        draw.label(ctx, kind === "solid" ? "Insulating Solid" : "Conducting Shell", cx, 24, P.ink, 11, "center", "700");

        const ef = (x) => (kind === "shell" ? (x < 1 ? 0 : 1 / (x * x)) : (x < 1 ? x : 1 / (x * x)));
        const vf = (x) => (kind === "shell" ? (x < 1 ? 1 : 1 / x) : (x < 1 ? 1.5 - 0.5 * x * x : 1 / x));

        // E(r) plot
        const pE = plotArea(ctx, { x: w * 0.34, y: 20, w: w * 0.31, h: h - 36 }, 0, 2.5, 0, 1.25, P, { padL: 28, padR: 10, padT: 18, padB: 28 });
        pE.grid(0.5, 0.25).axes("r/R", "E/E₀", 1, 0.5);
        pE.plot(ef, P.primary, 2.6, 0, 2.5, 220);
        draw.line(ctx, pE.px(1), pE.py(0), pE.px(1), pE.py(1.15), P.soft, 1.2, [3, 3]);
        draw.circle(ctx, pE.px(r), pE.py(ef(r)), 5.5, P.primary, P.bg, 1.5);
        draw.label(ctx, "Field E(r)", pE.left + pE.pw / 2, 22, P.primary, 11, "center", "700");

        // V(r) plot
        const pV = plotArea(ctx, { x: w * 0.67, y: 20, w: w * 0.31, h: h - 36 }, 0, 2.5, 0, 1.7, P, { padL: 28, padR: 10, padT: 18, padB: 28 });
        pV.grid(0.5, 0.5).axes("r/R", "V/V₀", 1, 0.5);
        pV.plot(vf, P.violet, 2.6, 0, 2.5, 220);
        draw.line(ctx, pV.px(1), pV.py(0), pV.px(1), pV.py(1.55), P.soft, 1.2, [3, 3]);
        draw.circle(ctx, pV.px(r), pV.py(vf(r)), 5.5, P.violet, P.bg, 1.5);
        draw.label(ctx, "Potential V(r)", pV.left + pV.pw / 2, 22, P.violet, 11, "center", "700");

        st.memo = { kind, r, E: ef(r), V: vf(r) };
      },
      readout(st) {
        const m = st.memo;
        const zone = m.r < 0.99 ? "Inside (r < R)" : m.r > 1.01 ? "Outside (r > R)" : "On Surface (r = R)";
        return {
          metrics: [["Zone", zone], ["E / (kQ/R²)", fmtNum(m.E, 2), "primary"], ["V / (kQ/R)", fmtNum(m.V, 2), "violet"]],
          formula: m.kind === "shell"
            ? (m.r < 1 ? `Shell inside: <b>E = 0</b>, <b>V = kQ/R (constant!)</b>` : `Outside any sphere: <b>E = kQ/r²</b>, <b>V = kQ/r</b>`)
            : (m.r < 1 ? `Solid inside: <b>E = kQr/R³</b>, <b>V = (kQ/2R)(3 − r²/R²)</b>` : `Outside any sphere: <b>E = kQ/r²</b>, <b>V = kQ/r</b>`),
        };
      },
    },

    capdielec: {
      fav: true,
      title: "Capacitor + Dielectric (Battery ON vs OFF Trap!)",
      summary: "Slide a dielectric slab (K) inside a parallel-plate capacitor — compare Battery Connected (V const) vs Isolated (Q const) LIVE!",
      animated: false,
      modes: [{ id: "bat", label: "Battery", value: "on", options: [
        ["on", "Connected (V const)"], ["off", "Disconnected (Q const)"],
      ]}],
      sliders: [
        { id: "K", label: "Dielectric K", min: 1, max: 6, step: 0.5, value: 3, unit: "", dec: 1 },
        { id: "f", label: "Inserted f", min: 0, max: 1, step: 0.05, value: 1, unit: "L", dec: 2 },
      ],
      presets: [
        { label: "Air Gap (K=1)", set: { bat: "on", K: 1, f: 0 } },
        { label: "Bat ON · K=4 (U ×4!)", set: { bat: "on", K: 4, f: 1 } },
        { label: "Bat OFF · K=4 (U ÷4!)", set: { bat: "off", K: 4, f: 1 } },
        { label: "Half-filled K=3", set: { bat: "on", K: 3, f: 0.5 } },
      ],
      tip: "<b>#1 Capacitance Trap:</b> Inserting K gives <b>C' = KC</b>. Battery <b>ON</b> ⇒ V fixed, <b>Q↑, U = ½CV² ↑</b>! Battery <b>OFF</b> ⇒ Q fixed, <b>V↓, E↓, U = Q²/2C ↓</b>!",
      render(ctx, { w, h, P }, st) {
        const { bat, K, f } = st.params;
        const Cratio = (1 - f) + f * K;
        const Vratio = bat === "on" ? 1 : 1 / Cratio;
        const Qratio = bat === "on" ? Cratio : 1;
        const Eratio = Vratio;
        const Uratio = bat === "on" ? Cratio : 1 / Cratio;

        // Left: Capacitor visual
        const pw = Math.min(200, w * 0.36), x0 = 36, yTop = 80, yBot = 196;
        draw.rect(ctx, x0 + pw / 2, yTop, pw, 12, P.primary, null, 3);
        draw.rect(ctx, x0 + pw / 2, yBot, pw, 12, P.primary, null, 3);
        draw.label(ctx, bat === "on" ? "+Q↑  (Battery V fixed)" : "+Q fixed (Isolated)", x0 + pw / 2, yTop - 16, P.primary, 10, "center", "700");
        // Dielectric slab sliding in
        const slabW = pw * f;
        if (slabW > 2) {
          draw.rect(ctx, x0 + slabW / 2, (yTop + yBot) / 2, slabW, yBot - yTop - 20, P.fillWarm, P.accent, 6, 0, slabW > 46 ? `K = ${fmtNum(K, 1)}` : "", P.accent);
        }
        // Field arrows
        for (let i = 0; i < 5; i++) {
          const ax = x0 + 22 + i * ((pw - 44) / 4);
          const inSlab = ax < x0 + slabW;
          const col = inSlab && bat === "off" ? P.accent : P.teal;
          draw.arrow(ctx, ax, yTop + 14, ax, yBot - 14, col, inSlab && bat === "off" ? 1.3 : 2.1);
        }
        // Battery symbol
        if (bat === "on") {
          draw.line(ctx, x0, yTop, 16, yTop, P.axis, 2);
          draw.line(ctx, 16, yTop, 16, (yTop + yBot) / 2 - 6, P.axis, 2);
          draw.line(ctx, 8, (yTop + yBot) / 2 - 6, 24, (yTop + yBot) / 2 - 6, P.green, 3);
          draw.line(ctx, 12, (yTop + yBot) / 2 + 4, 20, (yTop + yBot) / 2 + 4, P.green, 2);
          draw.line(ctx, 16, (yTop + yBot) / 2 + 4, 16, yBot, P.axis, 2);
          draw.line(ctx, 16, yBot, x0, yBot, P.axis, 2);
          draw.label(ctx, "V₀", 16, yBot + 22, P.green, 10, "center", "700");
        } else {
          draw.label(ctx, "OPEN (Q₀ locked)", x0 + pw / 2, yBot + 26, P.rose, 10, "center", "700");
        }

        // Right: Ratio bars vs initial 1.0
        const maxBar = 6;
        const items = [
          { label: "C / C₀", frac: Cratio / maxBar, color: P.primary, valText: `${fmtNum(Cratio, 2)}×` },
          { label: "Q / Q₀", frac: Qratio / maxBar, color: P.teal, valText: `${fmtNum(Qratio, 2)}×` },
          { label: "V / V₀", frac: Vratio / maxBar, color: P.violet, valText: `${fmtNum(Vratio, 2)}×` },
          { label: "E / E₀", frac: Eratio / maxBar, color: P.accent, valText: `${fmtNum(Eratio, 2)}×` },
          { label: "U / U₀", frac: Uratio / maxBar, color: Uratio > 1 ? P.green : Uratio < 1 ? P.rose : P.muted, valText: `${fmtNum(Uratio, 2)}×` },
        ];
        const bx = w * 0.45, bw = w * 0.51;
        draw.label(ctx, "Ratio Compared to Air Gap (1.0×)", bx + bw / 2, 34, P.ink, 11, "center", "700");
        draw.bars(ctx, items, bx, h - 42, bw, h - 102, P);
        const y1x = h - 42 - (1 / maxBar) * (h - 102);
        draw.line(ctx, bx, y1x, bx + bw, y1x, P.axis, 1.2, [4, 3]);
        draw.label(ctx, "1×", bx - 6, y1x + 3, P.muted, 9.5, "right", "700");
        st.memo = { bat, K, f, Cratio, Qratio, Vratio, Uratio };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["C / C₀", `${fmtNum(m.Cratio, 2)}×`, "primary"], ["V / V₀", `${fmtNum(m.Vratio, 2)}×`, "violet"], ["U / U₀", `${fmtNum(m.Uratio, 2)}×`, m.Uratio >= 1 ? "green" : "rose"]],
          formula: m.bat === "on"
            ? `Battery ON: <b>V fixed</b> ⇒ Q = C'V (${fmtNum(m.Qratio, 2)}×), U = ½C'V² (<b>${fmtNum(m.Uratio, 2)}×</b>)`
            : `Battery OFF: <b>Q fixed</b> ⇒ V = Q/C' (${fmtNum(m.Vratio, 2)}×), U = Q²/2C' (<b>${fmtNum(m.Uratio, 2)}×</b>)`,
        };
      },
    },

    moi: {
      fav: true,
      title: "Moment of Inertia & Parallel Axis Theorem",
      summary: "Pick any classic JEE body and slide the axis distance d/R — visually stack I_total = I_cm + M·d² in real time!",
      animated: true,
      modes: [{ id: "body", label: "Body", value: "disc", options: [
        ["rod", "Rod (ML²/12)"], ["ring", "Ring (MR²)"], ["disc", "Disc (MR²/2)"],
        ["ssph", "Solid Sph (⅖MR²)"], ["hsph", "Hollow Sph (⅔MR²)"],
      ]}],
      sliders: [
        { id: "d", label: "Axis shift d/R", min: 0, max: 1.5, step: 0.05, value: 1.0, unit: "R", dec: 2 },
      ],
      presets: [
        { label: "Disc Tangent (3/2)", set: { body: "disc", d: 1.0 } },
        { label: "Ring Tangent (2)", set: { body: "ring", d: 1.0 } },
        { label: "Solid Sphere (7/5)", set: { body: "ssph", d: 1.0 } },
        { label: "Rod End (ML²/3)", set: { body: "rod", d: 0.5 } },
      ],
      tip: "<b>Rotational Motion (#4 Physics, 51/58 shifts):</b> <b>I = I_cm + Md²</b> ONLY works if the reference axis passes through the <b>Centre of Mass</b>! Never apply it directly between two non-CM axes.",
      render(ctx, { w, h, P }, st) {
        const { body, d } = st.params;
        const cfg = {
          rod:  { k: 1 / 12, name: "Uniform Rod (L=2R)", frac: "1/12" },
          ring: { k: 1,      name: "Thin Ring",          frac: "1" },
          disc: { k: 0.5,    name: "Solid Disc",         frac: "1/2" },
          ssph: { k: 0.4,    name: "Solid Sphere",       frac: "2/5" },
          hsph: { k: 2 / 3,  name: "Hollow Sphere",      frac: "2/3" },
        }[body];
        const Icm = cfg.k;
        const Ishift = d * d;
        const Itot = Icm + Ishift;
        const cx = w * 0.25, cy = h * 0.52, R = Math.min(62, h * 0.26);
        const axX = cx + clamp(d, 0, 1.5) * R;
        // Axis line
        draw.line(ctx, axX, 34, axX, h - 34, P.rose, 2.6, [6, 4]);
        draw.pill(ctx, "Axis", axX, 30, P, P.rose, "center");
        draw.line(ctx, cx, 48, cx, h - 48, P.soft, 1.4, [3, 3]);
        // Body shape (subtle wobble animation around axis)
        ctx.save();
        const wobble = Math.sin(st.t * 2.2) * 0.08;
        ctx.translate(cx, cy);
        ctx.scale(1 - Math.abs(wobble) * 0.3, 1);
        if (body === "rod") {
          draw.rect(ctx, 0, 0, 2 * R, 16, P.fillSoft, P.primary, 5);
        } else if (body === "ring") {
          draw.circle(ctx, 0, 0, R, null, P.primary, 8);
        } else if (body === "disc") {
          draw.circle(ctx, 0, 0, R, P.fillSoft, P.primary, 2.5);
        } else if (body === "ssph") {
          const gr = ctx.createRadialGradient(-R * 0.28, -R * 0.28, 4, 0, 0, R);
          gr.addColorStop(0, P.primary); gr.addColorStop(1, P.bgAlt);
          draw.circle(ctx, 0, 0, R, gr, P.primary, 2);
        } else {
          draw.circle(ctx, 0, 0, R, P.bgAlt, P.primary, 6);
        }
        draw.circle(ctx, 0, 0, 4, P.ink);
        ctx.restore();
        if (d > 0.05) {
          draw.arrow(ctx, cx, cy, axX, cy, P.accent, 2.2);
          draw.pill(ctx, `d = ${fmtNum(d, 2)}R`, (cx + axX) / 2, cy - 12, P, P.accent, "center");
        }
        // Right: Stacked breakdown bars
        const bx = w * 0.56, bw = w * 0.38;
        draw.label(ctx, "Parallel Axis Breakdown (in MR²)", bx + bw / 2, 34, P.ink, 11, "center", "700");
        draw.bars(ctx, [
          { label: "I_cm", frac: Icm / 3.25, color: P.primary, valText: fmtNum(Icm, 2) },
          { label: "+ Md²", frac: Ishift / 3.25, color: P.accent, valText: fmtNum(Ishift, 2) },
          { label: "I_total", frac: Itot / 3.25, color: P.green, valText: fmtNum(Itot, 2) },
        ], bx, h - 42, bw, h - 102, P);
        st.memo = { cfg, d, Icm, Ishift, Itot, body };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["I_cm", `${fmtNum(m.Icm, 3)} MR²`, "primary"], ["Md²", `${fmtNum(m.Ishift, 3)} MR²`, "accent"], ["I_total", `${fmtNum(m.Itot, 3)} MR²`, "green"]],
          formula: m.body === "rod"
            ? `Rod (L = 2R): I = ML²/12 + Md² → at end (d = L/2): <b>ML²/3</b>`
            : `I = I_cm + Md² = (${m.cfg.frac} + ${fmtNum(m.d, 2)}²) MR² = <b>${fmtNum(m.Itot, 3)} MR²</b>`,
        };
      },
    },

    zener: {
      fav: true,
      title: "Zener Regulator & Rectifier Waveforms",
      summary: "The 56/58-shift Semiconductors classic: test when Zener diode regulates V_out vs drops off — or watch Half/Full-Wave rectification live!",
      animated: true,
      modes: [{ id: "mode", label: "Circuit", value: "zener", options: [
        ["zener", "Zener Regulator"], ["hwr", "Half-Wave Rectifier"], ["fwr", "Full-Wave Rectifier"],
      ]}],
      sliders: [
        { id: "vin", label: "V_in (V)", min: 2, max: 20, step: 0.5, value: 12, unit: "V", dec: 1 },
        { id: "rs", label: "R_s (Ω)", min: 100, max: 1000, step: 50, value: 200, unit: "Ω", dec: 0 },
        { id: "rl", label: "R_L (Ω)", min: 200, max: 2000, step: 100, value: 600, unit: "Ω", dec: 0 },
      ],
      presets: [
        { label: "Regulating (12V)", set: { mode: "zener", vin: 12, rs: 200, rl: 600 } },
        { label: "Below V_Z (OFF!)", set: { mode: "zener", vin: 6, rs: 400, rl: 600 } },
        { label: "Full-Wave DC", set: { mode: "fwr", vin: 12 } },
      ],
      tip: "<b>Semiconductors (56/58 shifts!):</b> Zener ONLY regulates when open-circuit voltage <b>V_th = V_in·R_L/(R_s+R_L) ≥ V_Z</b>. Once ON: <b>I_Z = I_s − I_L</b>!",
      render(ctx, { w, h, P }, st) {
        const { mode, vin, rs, rl } = st.params;
        if (mode !== "zener") {
          const p = plotArea(ctx, { x: 24, y: 28, w: w - 48, h: h - 54 }, 0, 4 * Math.PI, -1.25, 1.25, P, { padL: 34, padR: 14, padT: 14, padB: 28 });
          p.grid(Math.PI, 0.5).axes("ωt", "V", Math.PI, 0.5);
          const ph = st.t * 2.2;
          p.plot((x) => Math.sin(x - ph), P.soft, 1.8, 0, 4 * Math.PI, 260, [5, 4]);
          p.plot((x) => {
            const s = Math.sin(x - ph);
            return mode === "hwr" ? Math.max(0, s) : Math.abs(s);
          }, P.primary, 2.8, 0, 4 * Math.PI, 280);
          const vdc = (mode === "hwr" ? 1 / Math.PI : 2 / Math.PI) * vin;
          const dcFrac = (mode === "hwr" ? 1 / Math.PI : 2 / Math.PI);
          draw.line(ctx, p.px(0), p.py(dcFrac), p.px(4 * Math.PI), p.py(dcFrac), P.accent, 2, [6, 3]);
          draw.pill(ctx, `V_dc = ${fmtNum(vdc, 2)} V`, p.px(3.3 * Math.PI), p.py(dcFrac) - 10, P, P.accent, "center");
          draw.label(ctx, mode === "hwr" ? "Half-Wave: f_out = f_in  |  Ripple = 1.21" : "Full-Wave: f_out = 2f_in  |  Ripple = 0.48", w / 2, 20, P.ink, 11, "center", "700");
          st.memo = { mode, vin, vdc };
          return;
        }
        const Vz = 6;
        const Vth = (vin * rl) / (rs + rl);
        const on = Vth >= Vz;
        const Vout = on ? Vz : Vth;
        const Is = ((vin - Vout) / rs) * 1000;
        const IL = (Vout / rl) * 1000;
        const Iz = on ? Is - IL : 0;

        // Clean circuit diagram
        const x1 = 56, xM = w * 0.44, xR = w * 0.72, yT = 82, yB = h - 72;
        draw.line(ctx, x1, yT, xM - 54, yT, P.axis, 2.2);
        draw.rect(ctx, xM, yT, 108, 28, P.fillWarm, P.accent, 6, 0, `R_s = ${rs} Ω`, P.accent);
        draw.line(ctx, xM + 54, yT, xR, yT, P.axis, 2.2);
        draw.line(ctx, x1, yB, xR, yB, P.axis, 2.2);
        // Input source
        draw.line(ctx, x1, yT, x1, (yT + yB) / 2 - 20, P.axis, 2.2);
        draw.circle(ctx, x1, (yT + yB) / 2, 20, P.bgAlt, P.primary, 2.2);
        draw.label(ctx, `${fmtNum(vin, 1)}V`, x1, (yT + yB) / 2 + 4, P.primary, 10, "center", "700");
        draw.line(ctx, x1, (yT + yB) / 2 + 20, x1, yB, P.axis, 2.2);
        // Zener branch
        const zx = w * 0.58;
        draw.line(ctx, zx, yT, zx, yB, on ? P.green : P.muted, 2.2);
        draw.rect(ctx, zx, (yT + yB) / 2, 46, 36, on ? P.fillGreen : P.bgAlt, on ? P.green : P.muted, 6, 0, `Z ${Vz}V`, on ? P.green : P.muted);
        // Load branch
        draw.line(ctx, xR, yT, xR, (yT + yB) / 2 - 28, P.axis, 2.2);
        draw.rect(ctx, xR, (yT + yB) / 2, 76, 56, P.fillSoft, P.primary, 6, 0, `R_L ${rl}Ω`, P.primary);
        draw.line(ctx, xR, (yT + yB) / 2 + 28, xR, yB, P.axis, 2.2);
        // Current arrows + status
        draw.pill(ctx, `I_s = ${fmtNum(Is, 1)} mA`, xM, yT - 26, P, P.accent, "center");
        draw.pill(ctx, `I_Z = ${fmtNum(Iz, 1)} mA`, zx, yB + 28, P, on ? P.green : P.rose, "center");
        draw.pill(ctx, `I_L = ${fmtNum(IL, 1)} mA`, xR, yB + 28, P, P.primary, "center");
        draw.pill(ctx, on ? "ZENER ON · REGULATING!" : "ZENER OFF · DIVIDER MODE", w * 0.86, 40, P, on ? P.green : P.rose, "center");
        // V_out readout bar on far right
        draw.bars(ctx, [{ label: "V_out", frac: Vout / 20, color: on ? P.green : P.rose, valText: `${fmtNum(Vout, 2)} V` }], w * 0.84, yB, 64, yB - yT, P);
        st.memo = { mode, on, Vz, Vth, Vout, Is, IL, Iz };
      },
      readout(st) {
        const m = st.memo;
        if (m.mode !== "zener") {
          return {
            metrics: [["Peak V_m", `${fmtNum(m.vin, 1)} V`], ["V_dc", `${fmtNum(m.vdc, 2)} V`, "accent"], ["Ripple Freq", m.mode === "hwr" ? "f_in" : "2 × f_in", "primary"]],
            formula: m.mode === "hwr" ? `Half-wave: V_dc = V_m/π = <b>${fmtNum(m.vdc, 2)} V</b> (efficiency 40.6%)` : `Full-wave: V_dc = 2V_m/π = <b>${fmtNum(m.vdc, 2)} V</b> (efficiency 81.2%)`,
          };
        }
        return {
          metrics: [["V_th (open)", `${fmtNum(m.Vth, 2)} V`], ["V_out", `${fmtNum(m.Vout, 2)} V`, m.on ? "green" : "rose"], ["I_Z", `${fmtNum(m.Iz, 1)} mA`, "accent"]],
          formula: m.on
            ? `V_th (${fmtNum(m.Vth, 2)}V) ≥ V_Z (6V) ⇒ <b>I_Z = I_s − I_L = ${fmtNum(m.Is, 1)} − ${fmtNum(m.IL, 1)} = ${fmtNum(m.Iz, 1)} mA</b>`
            : `V_th (${fmtNum(m.Vth, 2)}V) &lt; 6V ⇒ Zener <b>OFF</b>! V_out = V_in·R_L/(R_s+R_L) = <b>${fmtNum(m.Vout, 2)} V</b>`,
        };
      },
    },

    diffraction: {
      fav: true,
      title: "Single-Slit Diffraction vs YDSE Envelope",
      summary: "Compare the wide 2λD/a central bright fringe of Single-Slit Diffraction against equal-width YDSE fringes side-by-side!",
      animated: true,
      sliders: [
        { id: "lam", label: "Wavelength λ", min: 400, max: 700, step: 10, value: 550, unit: "nm", dec: 0 },
        { id: "a", label: "Slit width a", min: 0.1, max: 0.6, step: 0.02, value: 0.2, unit: "mm", dec: 2 },
        { id: "D", label: "Screen D", min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: "m", dec: 1 },
      ],
      presets: [
        { label: "Violet 420 nm", set: { lam: 420, a: 0.2, D: 1.0 } },
        { label: "Narrow Slit 0.1 mm", set: { lam: 550, a: 0.1, D: 1.0 } },
        { label: "Red 660 nm", set: { lam: 660, a: 0.2, D: 1.5 } },
      ],
      tip: "<b>Wave Optics (49/58 shifts):</b> In <b>YDSE</b> all bright fringes have equal width <b>β = λD/d</b>. In <b>Single-Slit</b>, minima are at <b>a sin θ = nλ</b>, so the central maximum is <b>TWICE as wide: 2λD/a</b>!",
      render(ctx, { w, h, P }, st) {
        const { lam, a, D } = st.params;
        const rgb = nmToRgb(lam, 1);
        const rgbSoft = nmToRgb(lam, 0.25);
        const beta = (lam * 1e-9 * D) / (a * 1e-3) * 1000; // mm
        const centralW = 2 * beta;
        const yMax = 12; // mm half-span

        // Left: Wavefronts hitting slit
        const slitX = 94, screenX = w * 0.42;
        for (let i = 0; i < 4; i++) {
          const wx = 18 + ((st.t * 36 + i * 20) % 72);
          draw.line(ctx, wx, 44, wx, h - 44, rgb, 2);
        }
        const gap = clamp(a * 42, 8, 28);
        draw.line(ctx, slitX, 28, slitX, h / 2 - gap / 2, P.ink, 5);
        draw.line(ctx, slitX, h / 2 + gap / 2, slitX, h - 28, P.ink, 5);
        for (let r = 1; r <= 7; r++) {
          const rad = ((st.t * 48 + r * 26) % (screenX - slitX + 12));
          ctx.save(); ctx.strokeStyle = nmToRgb(lam, Math.max(0.08, 0.75 - rad / (screenX - slitX + 20)));
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(slitX, h / 2, rad, -1.05, 1.05); ctx.stroke(); ctx.restore();
        }
        // Live fringe strip on screen
        const stripH = h - 56;
        for (let py = 0; py < stripH; py++) {
          const ym = ((py / stripH) - 0.5) * 2 * yMax;
          const u = (Math.PI * a * 1e-3 * (ym * 1e-3 / D)) / (lam * 1e-9);
          const I = Math.abs(u) < 1e-4 ? 1 : Math.pow(Math.sin(u) / u, 2);
          ctx.fillStyle = nmToRgb(lam, clamp(I, 0.03, 1));
          ctx.fillRect(screenX, 28 + py, 16, 1.5);
        }
        ctx.strokeStyle = P.axis; ctx.strokeRect(screenX, 28, 16, stripH);

        // Right: Intensity curve I(y) = sinc²(u)
        const p = plotArea(ctx, { x: w * 0.46, y: 20, w: w * 0.51, h: h - 38 }, -yMax, yMax, 0, 1.15, P, { padL: 28, padR: 12, padT: 18, padB: 28 });
        p.grid(4, 0.25).axes("y (mm)", "I/I₀", 4, 0.5);
        p.plot((y) => {
          const u = (Math.PI * a * 1e-3 * (y * 1e-3 / D)) / (lam * 1e-9);
          return Math.abs(u) < 1e-4 ? 1 : Math.pow(Math.sin(u) / u, 2);
        }, rgb, 2.8, -yMax, yMax, 280);
        // Mark central maximum width 2λD/a
        draw.line(ctx, p.px(-beta), p.py(0.14), p.px(beta), p.py(0.14), P.accent, 2);
        draw.circle(ctx, p.px(-beta), p.py(0), 4, P.rose);
        draw.circle(ctx, p.px(beta), p.py(0), 4, P.rose);
        draw.pill(ctx, `Central = 2λD/a = ${fmtNum(centralW, 2)} mm`, p.px(0), p.py(0.24), P, P.accent, "center");
        draw.label(ctx, "First Minima ±λD/a", p.px(0), 22, P.ink, 10.5, "center", "700");
        st.memo = { lam, a, D, beta, centralW };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Central Width", `${fmtNum(m.centralW, 2)} mm`, "accent"], ["1st Minimum", `±${fmtNum(m.beta, 2)} mm`, "rose"], ["λ", `${m.lam} nm`]],
          formula: `W₀ = 2λD/a = 2 × ${m.lam} nm × ${fmtNum(m.D, 1)} m / ${fmtNum(m.a, 2)} mm = <b>${fmtNum(m.centralW, 2)} mm</b>`,
        };
      },
    },
  };

  const CHEM_FAVS = {
    vbtcoord: {
      fav: true,
      title: "VBT Hybridisation, Shape & Magnetic Moment μ",
      summary: "Coordination Compounds is #1 in JEE Main Chemistry (57/58 shifts!) — click any classic complex to see 3d boxes, pairing, hybridisation & μ!",
      animated: false,
      modes: [{ id: "cx", label: "Complex", value: "nicn4", options: [
        ["nicn4", "[Ni(CN)₄]²⁻"], ["nicl4", "[NiCl₄]²⁻"], ["nico4", "[Ni(CO)₄]"],
        ["fecn6", "[Fe(CN)₆]³⁻"], ["fef6", "[FeF₆]³⁻"], ["conh3", "[Co(NH₃)₆]³⁺"],
        ["cof6", "[CoF₆]³⁻"], ["cunh3", "[Cu(NH₃)₄]²⁺"],
      ]}],
      presets: [
        { label: "Ni²⁺ CN⁻ (dsp²)", set: { cx: "nicn4" } },
        { label: "Ni²⁺ Cl⁻ (sp³)", set: { cx: "nicl4" } },
        { label: "Co³⁺ NH₃ (Diamag)", set: { cx: "conh3" } },
        { label: "Fe³⁺ F⁻ (μ = 5.92)", set: { cx: "fef6" } },
      ],
      tip: "<b>#1 Chemistry Chapter (57/58 shifts!):</b> <b>[Ni(CN)₄]²⁻</b> is square planar (dsp², 0 unpaired), <b>[NiCl₄]²⁻</b> is tetrahedral (sp³, 2 unpaired), and <b>[Ni(CO)₄]</b> is tetrahedral (sp³, 0 unpaired, d¹⁰!).",
      render(ctx, { w, h, P }, st) {
        const map = {
          nicn4: { name: "[Ni(CN)₄]²⁻", ion: "Ni²⁺ (3d⁸)", boxes: [2, 2, 2, 2, 0], hyb: "dsp²", shape: "Square Planar", s: "4s", n: 0, note: "Strong CN⁻ forces pairing!" },
          nicl4: { name: "[NiCl₄]²⁻", ion: "Ni²⁺ (3d⁸)", boxes: [2, 2, 2, 1, 1], hyb: "sp³", shape: "Tetrahedral", s: "4s", n: 2, note: "Weak Cl⁻ → no pairing" },
          nico4: { name: "[Ni(CO)₄]",  ion: "Ni⁰ (3d¹⁰)", boxes: [2, 2, 2, 2, 2], hyb: "sp³", shape: "Tetrahedral", s: "4s", n: 0, note: "CO pushes 4s² into 3d → d¹⁰!" },
          fecn6: { name: "[Fe(CN)₆]³⁻", ion: "Fe³⁺ (3d⁵)", boxes: [2, 2, 1, 0, 0], hyb: "d²sp³", shape: "Octahedral (Inner)", s: "4s", n: 1, note: "Low-spin inner orbital" },
          fef6:  { name: "[FeF₆]³⁻",   ion: "Fe³⁺ (3d⁵)", boxes: [1, 1, 1, 1, 1], hyb: "sp³d²", shape: "Octahedral (Outer)", s: "4s", n: 5, note: "High-spin outer orbital (4d)" },
          conh3: { name: "[Co(NH₃)₆]³⁺", ion: "Co³⁺ (3d⁶)", boxes: [2, 2, 2, 0, 0], hyb: "d²sp³", shape: "Octahedral (Inner)", s: "4s", n: 0, note: "NH₃ acts strong with Co³⁺!" },
          cof6:  { name: "[CoF₆]³⁻",   ion: "Co³⁺ (3d⁶)", boxes: [2, 1, 1, 1, 1], hyb: "sp³d²", shape: "Octahedral (Outer)", s: "4s", n: 4, note: "Weak F⁻ → high-spin!" },
          cunh3: { name: "[Cu(NH₃)₄]²⁺", ion: "Cu²⁺ (3d⁹)", boxes: [2, 2, 2, 2, 1], hyb: "dsp²", shape: "Square Planar", s: "4s", n: 1, note: "Unpaired e⁻ promoted to 4p!" },
        };
        const d = map[st.params.cx];
        const mu = Math.sqrt(d.n * (d.n + 2));

        // Header
        draw.label(ctx, `${d.name}   ·   ${d.ion}`, 28, 30, P.ink, 13.5, "left", "800");
        draw.pill(ctx, d.hyb, w - 28, 30, P, P.primary, "right");

        // Orbital boxes: 5 (3d) + 1 (4s) + 3 (4p)
        const bx0 = 30, bw = 42, bh = 42, gap = 6, oy = h * 0.44;
        for (let i = 0; i < 5; i++) {
          const x = bx0 + i * (bw + gap);
          const used = d.boxes[i] === 0;
          draw.rect(ctx, x + bw / 2, oy, bw, bh, used ? P.fillSoft : P.bgAlt, used ? P.primary : P.axis, 6);
          if (d.boxes[i] >= 1) draw.arrow(ctx, x + 14, oy + 14, x + 14, oy - 14, P.teal, 2.2);
          if (d.boxes[i] >= 2) draw.arrow(ctx, x + 28, oy - 14, x + 28, oy + 14, P.accent, 2.2);
        }
        draw.label(ctx, "3d orbitals (empty dashed/blue used in d²sp³ / dsp²)", bx0, oy + 36, P.muted, 9.5, "left", "600");

        // 4s and 4p
        const sX = bx0 + 5 * (bw + gap) + 16;
        draw.rect(ctx, sX + bw / 2, oy, bw, bh, P.fillSoft, P.primary, 6, 0, "4s", P.primary);
        const pX = sX + bw + 14;
        for (let i = 0; i < 3; i++) {
          const x = pX + i * (bw + gap);
          const used = !(d.hyb === "dsp²" && i === 2);
          draw.rect(ctx, x + bw / 2, oy, bw, bh, used ? P.fillSoft : P.bgAlt, used ? P.primary : P.soft, 6, 0, "4p", used ? P.primary : P.muted);
        }
        // Bottom summary card
        draw.rect(ctx, w * 0.34, h * 0.78, w * 0.56, 56, P.bgAlt, P.soft, 10);
        draw.label(ctx, `${d.shape}  ·  ${d.note}`, w * 0.34, h * 0.76, P.ink, 11.5, "center", "700");
        draw.label(ctx, d.n === 0 ? "Diamagnetic (n = 0)" : `Paramagnetic (n = ${d.n} unpaired e⁻)`, w * 0.34, h * 0.84, d.n === 0 ? P.green : P.rose, 10.5, "center", "700");
        // Right side mini geometry icon
        const gx = w * 0.81, gy = h * 0.78;
        if (d.shape.startsWith("Square")) {
          draw.line(ctx, gx - 28, gy, gx + 28, gy, P.primary, 2);
          draw.line(ctx, gx, gy - 24, gx, gy + 24, P.primary, 2);
          [[gx - 28, gy], [gx + 28, gy], [gx, gy - 24], [gx, gy + 24]].forEach(([lx, ly]) => draw.circle(ctx, lx, ly, 6, P.accent));
        } else if (d.shape.startsWith("Tetra")) {
          [[gx, gy - 26], [gx - 24, gy + 16], [gx + 24, gy + 16], [gx + 8, gy + 6]].forEach(([lx, ly]) => {
            draw.line(ctx, gx, gy, lx, ly, P.primary, 2);
            draw.circle(ctx, lx, ly, 6, P.accent);
          });
        } else {
          [[gx - 26, gy], [gx + 26, gy], [gx, gy - 26], [gx, gy + 26], [gx - 15, gy - 14], [gx + 15, gy + 14]].forEach(([lx, ly]) => {
            draw.line(ctx, gx, gy, lx, ly, P.primary, 1.8);
            draw.circle(ctx, lx, ly, 5, P.accent);
          });
        }
        draw.circle(ctx, gx, gy, 8, P.teal);
        st.memo = { d, mu };
      },
      readout(st) {
        const { d, mu } = st.memo;
        return {
          metrics: [["Hybridisation", d.hyb, "primary"], ["Shape", d.shape], ["Spin-only μ", `${fmtNum(mu, 2)} BM`, d.n === 0 ? "green" : "rose"]],
          formula: `μ = √(n(n+2)) = √(${d.n}×${d.n + 2}) = <b>${fmtNum(mu, 2)} BM</b> (${d.n === 0 ? "Diamagnetic" : "Paramagnetic"})`,
        };
      },
    },

    kmno4: {
      fav: true,
      title: "KMnO₄ & K₂Cr₂O₇ Colour, pH & n-Factor Map",
      summary: "d- & f-Block (51/58 shifts): slide pH or pick reagent to watch the exact flask colour, oxidation state & n-factor flip!",
      animated: false,
      modes: [{ id: "reag", label: "Oxidiser", value: "kmno4", options: [
        ["kmno4", "KMnO₄ (Mn⁷⁺ Purple)"], ["k2cr2o7", "K₂Cr₂O₇ ⇌ K₂CrO₄ (pH)"],
      ]}],
      sliders: [
        { id: "pH", label: "Medium pH", min: 1, max: 13, step: 1, value: 2, unit: "", dec: 0 },
      ],
      presets: [
        { label: "MnO₄⁻ Acid (n=5)", set: { reag: "kmno4", pH: 1 } },
        { label: "MnO₄⁻ Neutral (n=3)", set: { reag: "kmno4", pH: 7 } },
        { label: "MnO₄⁻ Basic (n=1)", set: { reag: "kmno4", pH: 12 } },
        { label: "CrO₄²⁻ Yellow (pH 10)", set: { reag: "k2cr2o7", pH: 10 } },
      ],
      tip: "<b>d- & f-Block Favourite:</b> MnO₄⁻ gives <b>n = 5 (acidic)</b>, <b>n = 3 (neutral/faintly alkaline)</b>, <b>n = 1 (strongly alkaline)</b>! Dichromate (<b>orange, acid</b>) turns Chromate (<b>yellow, base</b>) at pH &gt; 7.",
      render(ctx, { w, h, P }, st) {
        const { reag, pH } = st.params;
        const drawFlask = (cx, cy, fillCol, lbl, sub) => {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx - 18, cy - 52); ctx.lineTo(cx + 18, cy - 52);
          ctx.lineTo(cx + 18, cy - 26); ctx.lineTo(cx + 52, cy + 44);
          ctx.quadraticCurveTo(cx + 54, cy + 54, cx + 40, cy + 54);
          ctx.lineTo(cx - 40, cy + 54);
          ctx.quadraticCurveTo(cx - 54, cy + 54, cx - 52, cy + 44);
          ctx.lineTo(cx - 18, cy - 26); ctx.closePath();
          ctx.fillStyle = P.bgAlt; ctx.fill();
          ctx.clip();
          ctx.fillStyle = fillCol;
          ctx.fillRect(cx - 60, cy + 4, 120, 60);
          ctx.restore();
          ctx.save(); ctx.strokeStyle = P.axis; ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(cx - 18, cy - 52); ctx.lineTo(cx - 18, cy - 26); ctx.lineTo(cx - 52, cy + 44);
          ctx.lineTo(cx + 52, cy + 44); ctx.lineTo(cx + 18, cy - 26); ctx.lineTo(cx + 18, cy - 52);
          ctx.stroke(); ctx.restore();
          draw.label(ctx, lbl, cx, cy + 76, P.ink, 11.5, "center", "800");
          draw.label(ctx, sub, cx, cy + 92, P.muted, 9.5, "center", "600");
        };

        if (reag === "kmno4") {
          let prod, col, nFac, med;
          if (pH <= 4) { prod = "Mn²⁺ (Colourless)"; col = "rgba(226,232,240,0.45)"; nFac = 5; med = "Acidic"; }
          else if (pH <= 9) { prod = "MnO₂ (Brown ppt)"; col = "#7c3f18"; nFac = 3; med = "Neutral / Faint Alk."; }
          else { prod = "MnO₄²⁻ (Green)"; col = "#15803d"; nFac = 1; med = "Strongly Alkaline"; }
          drawFlask(w * 0.25, h * 0.44, "#7e22ce", "MnO₄⁻ (+7)", "Intense Purple");
          draw.arrow(ctx, w * 0.37, h * 0.46, w * 0.61, h * 0.46, P.primary, 3);
          draw.pill(ctx, `+${nFac} e⁻  (${med})`, w * 0.49, h * 0.38, P, P.primary, "center");
          drawFlask(w * 0.74, h * 0.44, col, prod, `Oxidation state +${7 - nFac}`);
          draw.pill(ctx, `Equivalent Wt = M / ${nFac}`, w / 2, 26, P, P.accent, "center");
          st.memo = { reag, med, nFac, prod };
        } else {
          const isAcid = pH <= 6;
          drawFlask(w * 0.26, h * 0.44, "#ea580c", "Cr₂O₇²⁻ (+6)", "Orange · Acidic");
          draw.arrow(ctx, w * 0.38, h * 0.43, w * 0.61, h * 0.43, isAcid ? P.muted : P.accent, isAcid ? 1.5 : 3);
          draw.arrow(ctx, w * 0.61, h * 0.50, w * 0.38, h * 0.50, isAcid ? P.warm : P.muted, isAcid ? 3 : 1.5);
          draw.pill(ctx, "OH⁻ →", w * 0.495, h * 0.36, P, P.accent, "center");
          draw.pill(ctx, "← H⁺", w * 0.495, h * 0.61, P, P.warm, "center");
          drawFlask(w * 0.74, h * 0.44, "#eab308", "CrO₄²⁻ (+6)", "Yellow · Basic");
          draw.pill(ctx, `pH ${pH} → Dominant: ${isAcid ? "Cr₂O₇²⁻ (ORANGE)" : "CrO₄²⁻ (YELLOW)"}`, w / 2, 26, P, isAcid ? P.warm : P.accent, "center");
          st.memo = { reag, med: isAcid ? "Acidic" : "Basic", nFac: 6, prod: isAcid ? "Orange Cr₂O₇²⁻" : "Yellow CrO₄²⁻" };
        }
      },
      readout(st) {
        const m = st.memo;
        return m.reag === "kmno4"
          ? { metrics: [["Medium", m.med], ["n-Factor", String(m.nFac), "accent"], ["Product", m.prod]], formula: `KMnO₄ equivalent weight = M / <b>${m.nFac}</b> (acid 5, neutral 3, basic 1)` }
          : { metrics: [["Dominant", m.prod, "accent"], ["Acidic n-factor", "6 (Cr⁶⁺→Cr³⁺)", "green"], ["Cr Ox. State", "+6 (unchanged)"]], formula: `2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (NOT a redox reaction — Cr stays <b>+6</b>!)` };
      },
    },

    goc: {
      fav: true,
      title: "GOC Effects: Acidity, Stability & Hückel 4n+2",
      summary: "GOC (#2 Chemistry, 53/58 shifts): compare Carbocation stability, Substituted Benzoic Acid strength (ortho effect!), and Aromaticity.",
      animated: false,
      modes: [{ id: "tab", label: "Pattern", value: "cat", options: [
        ["cat", "Carbocation Stability"], ["acid", "Benzoic Acid pKₐ"], ["arom", "Aromatic (4n+2)"],
      ]}],
      presets: [
        { label: "Carbocations", set: { tab: "cat" } },
        { label: "Ortho Effect!", set: { tab: "acid" } },
        { label: "Hückel 4n+2", set: { tab: "arom" } },
      ],
      tip: "<b>GOC #1 Trap:</b> <b>Ortho-substituted benzoic acids</b> are almost ALWAYS stronger than benzoic acid (even −CH₃ / −OCH₃!) due to the <b>Ortho Effect</b> (steric inhibition of resonance).",
      render(ctx, { w, h, P }, st) {
        const { tab } = st.params;
        if (tab === "cat") {
          draw.label(ctx, "Relative Carbocation Stability (Resonance > Hyperconj > +I)", w / 2, 28, P.ink, 11.5, "center", "700");
          draw.bars(ctx, [
            { label: "CH₃⁺", frac: 0.14, color: P.rose, valText: "0 α-H" },
            { label: "1° (Et⁺)", frac: 0.30, color: P.warm, valText: "3 α-H" },
            { label: "2° (iPr⁺)", frac: 0.50, color: P.accent, valText: "6 α-H" },
            { label: "3° (tBu⁺)", frac: 0.72, color: P.teal, valText: "9 α-H" },
            { label: "Allyl⁺", frac: 0.66, color: P.primary, valText: "Reson." },
            { label: "PhCH₂⁺", frac: 0.84, color: P.blue, valText: "4 Res." },
            { label: "Ph₃C⁺", frac: 0.98, color: P.green, valText: "10 Res." },
          ], 26, h - 42, w - 52, h - 98, P);
          st.memo = { formula: `<b>Ph₃C⁺ &gt; PhCH₂⁺ &gt; 3° &gt; Allyl⁺ &gt; 2° &gt; 1° &gt; CH₃⁺</b> (watch: cyclopropylmethyl⁺ beats PhCH₂⁺!)` };
        } else if (tab === "acid") {
          draw.label(ctx, "Acidic Strength Order (Higher bar = STRONGER acid, lower pKₐ)", w / 2, 28, P.ink, 11.5, "center", "700");
          draw.bars(ctx, [
            { label: "p-OCH₃", frac: 0.30, color: P.muted, valText: "4.47" },
            { label: "p-CH₃", frac: 0.38, color: P.muted, valText: "4.37" },
            { label: "PhCOOH", frac: 0.48, color: P.primary, valText: "4.20" },
            { label: "o-CH₃*", frac: 0.64, color: P.accent, valText: "3.91" },
            { label: "p-NO₂", frac: 0.82, color: P.teal, valText: "3.42" },
            { label: "o-NO₂*", frac: 0.98, color: P.green, valText: "2.17" },
          ], 36, h - 42, w - 72, h - 98, P);
          draw.label(ctx, "*Ortho Effect: breaks planarity → weaker resonance → stronger acid!", w / 2, h - 10, P.accent, 9.5, "center", "700");
          st.memo = { formula: `<b>−M / −I</b> stabilises RCOO⁻ (acid↑). <b>Ortho effect</b> boosts benzoic acids (pKₐ shown on bars)!` };
        } else {
          const rings = [
            { name: "Cyclopropenyl⁺", pi: 2, cls: "Aromatic", col: P.green, sides: 3 },
            { name: "Cyclobutadiene", pi: 4, cls: "Anti-arom", col: P.rose, sides: 4 },
            { name: "Cyclopentadienyl⁻", pi: 6, cls: "Aromatic", col: P.green, sides: 5 },
            { name: "Benzene", pi: 6, cls: "Aromatic", col: P.green, sides: 6 },
            { name: "COT (tub shape)", pi: 8, cls: "Non-arom", col: P.accent, sides: 8 },
          ];
          const cw = (w - 40) / rings.length;
          draw.label(ctx, "Hückel Rule: Cyclic + Planar + Conjugated + (4n+2) π e⁻", w / 2, 28, P.ink, 11.5, "center", "700");
          rings.forEach((rg, i) => {
            const cx = 20 + i * cw + cw / 2, cy = h * 0.48, rad = 32;
            ctx.save(); ctx.strokeStyle = rg.col; ctx.lineWidth = 2.6; ctx.beginPath();
            for (let s = 0; s <= rg.sides; s++) {
              const a = -Math.PI / 2 + (s * TAU) / rg.sides;
              const px = cx + rad * Math.cos(a), py = cy + rad * Math.sin(a);
              s === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.stroke(); ctx.restore();
            draw.label(ctx, `${rg.pi}π e⁻`, cx, cy + 4, rg.col, 11, "center", "800");
            draw.label(ctx, rg.name, cx, cy + 54, P.ink, 9.2, "center", "700");
            draw.pill(ctx, rg.cls, cx, cy + 82, P, rg.col, "center");
          });
          st.memo = { formula: `<b>4n+2 = 2, 6, 10, 14…</b> ⇒ Aromatic! <b>4n = 4, 8…</b> (if planar) ⇒ Anti-aromatic! Tub-shaped COT escapes → <b>Non-aromatic</b>.` };
        }
      },
      readout(st) { return { formula: st.memo.formula }; },
    },

    orgtests: {
      fav: true,
      title: "Organic Compound Analysis (12 Live Test-Tube Panels)",
      summary: "Full 11th & 12th CBSE + JEE organic qualitative tests side-by-side: Lassaigne SFE, Victor–Meyer (R-B-C), Hinsberg (1°/2°/3°), Tollens', Fehling's, Iodoform, Azo Dye & Biomolecules!",
      animated: false,
      modes: [{ id: "test", label: "Test", value: "tollens", options: [
        ["tollens", "Tollens"], ["fehling", "Fehling"], ["iodoform", "Iodoform"],
        ["lucas", "Lucas"], ["victormeyer", "Victor–Meyer"], ["fecl3", "FeCl₃"],
        ["carbyl", "Carbylamine"], ["hinsberg", "Hinsberg"], ["lassaigne", "Lassaigne"],
        ["dnp_acid", "DNP / NaHCO₃"], ["azo_unsat", "Azo / Br₂"], ["biomol", "Carbs / Prot."],
      ]}],
      presets: [
        { label: "Lassaigne SFE", set: { test: "lassaigne" } },
        { label: "Victor–Meyer (R-B-C)", set: { test: "victormeyer" } },
        { label: "Hinsberg (1°/2°/3°)", set: { test: "hinsberg" } },
        { label: "Carbs & Proteins", set: { test: "biomol" } },
      ],
      tip: "<b>Classic Traps:</b> <b>PhCHO</b> passes Tollens' but <b>fails Fehling's</b> · <b>HCOOH</b> passes Tollens' · <b>Excess Na</b> splits NaSCN → NaCN + Na₂S in Lassaigne · <b>Picric acid</b> passes NaHCO₃ · <b>Biuret</b> needs ≥2 peptide bonds!",
      render(ctx, { w, h, P }, st) {
        const data = {
          tollens:     { r: "Ag(NH₃)₂⁺ (OH⁻)", note: "PhCHO & HCOOH both pass Tollens'; ordinary ketones fail!", tubes: [["Propanal", "#d1d5db", "Ag mirror ✓"], ["Acetone", "rgba(148,163,184,0.22)", "No rxn"], ["PhCHO*", "#d1d5db", "Ag mirror ✓"], ["HCOOH*", "#d1d5db", "Ag mirror ✓"]] },
          fehling:     { r: "Cu²⁺ tartrate (Δ)", note: "Aliphatic –CHO & glucose pass; benzaldehyde (PhCHO) FAILS!", tubes: [["Propanal", "#b91c1c", "Red Cu₂O ✓"], ["Acetone", "#0284c7", "Stays blue"], ["PhCHO*", "#0284c7", "NO! (trap)"], ["Glucose", "#b91c1c", "Red Cu₂O ✓"]] },
          iodoform:    { r: "I₂ + NaOH (Δ)", note: "Needs CH₃CO– or CH₃CH(OH)–; methanol & 3-pentanone fail!", tubes: [["Ethanol", "#eab308", "Yel CHI₃ ✓"], ["Acetone", "#eab308", "Yel CHI₃ ✓"], ["3-Pentanone", "rgba(148,163,184,0.22)", "No ppt"], ["2-Propanol", "#eab308", "Yel CHI₃ ✓"]] },
          lucas:       { r: "conc. HCl + ZnCl₂", note: "Carbocation rate: 3°/allyl/benzyl instant · 2° ~5 min · 1° none!", tubes: [["1° Alcohol", "rgba(148,163,184,0.22)", "No cloud"], ["2° Alcohol", "rgba(226,232,240,0.62)", "Cloud ~5m"], ["3° Alcohol", "#f8fafc", "Instant ✓"], ["Benzyl OH", "#f8fafc", "Fast ✓"]] },
          victormeyer: { r: "P/I₂ → AgNO₂ → HNO₂ → KOH", note: "R–B–C mnemonic: 1° Red · 2° Blue · 3° Colourless!", tubes: [["1° Alcohol", "#dc2626", "Blood-Red ✓"], ["2° Alcohol", "#2563eb", "Deep Blue ✓"], ["3° Alcohol", "rgba(148,163,184,0.22)", "Colourless"], ["Isopropyl", "#2563eb", "Blue (2°) ✓"]] },
          fecl3:       { r: "Neutral FeCl₃", note: "Phenols & enols give violet/blue; benzoic acid gives buff ppt!", tubes: [["Phenol", "#7e22ce", "Violet ✓"], ["Ethanol", "rgba(234,179,8,0.25)", "No colour"], ["Salicylic", "#7e22ce", "Violet ✓"], ["Benzoic", "#d6d3d1", "Buff ppt"]] },
          carbyl:      { r: "CHCl₃ + alc. KOH (Δ)", note: "ONLY 1° amines (aliphatic & aromatic) make foul isocyanide!", tubes: [["1° Amine", "#15803d", "Foul RNC ✓"], ["Aniline", "#15803d", "Foul PhNC ✓"], ["2° Amine", "rgba(148,163,184,0.22)", "No rxn"], ["3° Amine", "rgba(148,163,184,0.22)", "No rxn"]] },
          hinsberg:    { r: "PhSO₂Cl + aq. KOH", note: "1° sulphonamide has acidic N–H → dissolves in KOH!", tubes: [["1° Amine", "#16a34a", "Sol. KOH ✓"], ["2° Amine", "#e2e8f0", "Insol. ppt"], ["3° Amine", "rgba(148,163,184,0.22)", "No rxn"], ["Aniline", "#16a34a", "Sol. KOH ✓"]] },
          lassaigne:   { r: "Na Fusion Extract (SFE)", note: "Boil w/ conc. HNO₃ before AgNO₃ to expel HCN & H₂S!", tubes: [["N (NaCN)", "#1d4ed8", "Prus. Blue ✓"], ["S (Na₂S)", "#7c3aed", "Violet ✓"], ["N+S (SCN)", "#b91c1c", "Blood-Red ✓"], ["Cl/Br/I", "#facc15", "W/P/Y AgX ✓"]] },
          dnp_acid:    { r: "2,4-DNP & NaHCO₃", note: "Picric acid (2,4,6-TNP) passes NaHCO₃ despite being a phenol!", tubes: [["Ald/Ketone", "#ea580c", "DNP Org ✓"], ["–COOH", "#38bdf8", "CO₂ Fizz ✓"], ["Phenol", "rgba(148,163,184,0.22)", "No NaHCO₃"], ["Picric*", "#38bdf8", "CO₂ Fizz ✓"]] },
          azo_unsat:   { r: "Br₂/H₂O & Diazo Couple", note: "Azo scarlet dye (0–5°C β-naphthol) works for aromatic 1° only!", tubes: [["Aniline*", "#ef4444", "Azo Red ✓"], ["Phenol", "#f8fafc", "White TBP ✓"], ["Alkene", "rgba(226,232,240,0.4)", "Br₂ Clear ✓"], ["Benzene", "#ea580c", "Stays Org"]] },
          biomol:      { r: "Carbs & Proteins (12th)", note: "Free amino acids & dipeptides (1 bond) FAIL Biuret test!", tubes: [["Molisch", "#9333ea", "Violet Ring ✓"], ["Seliwanoff", "#dc2626", "Cherry Ket ✓"], ["Biuret", "#7e22ce", "Violet ≥2 ✓"], ["Xanthoprot.", "#eab308", "Yellow Tyr ✓"]] },
        }[st.params.test] || null;
        if (!data) return;
        const compact = w < 480;
        draw.label(ctx, `Reagent: ${data.r}`, w / 2, compact ? 18 : 24, P.ink, compact ? 10.6 : 12, "center", "800");
        if (compact) {
          // 2x2 responsive tube grid — zero horizontal collision on 390px phones!
          const padX = 12, gapX = 10, gapY = 8, topY = 30;
          const cw = (w - padX * 2 - gapX) / 2;
          const ch = (h - topY - 12 - gapY) / 2;
          data.tubes.forEach(([name, col, res], i) => {
            const c = i % 2, r = Math.floor(i / 2);
            const cx = padX + c * (cw + gapX) + cw / 2;
            const cy = topY + r * (ch + gapY) + ch / 2;
            draw.rect(ctx, cx, cy, cw, ch, P.bgAlt, P.axis, 10);
            draw.rect(ctx, cx - cw / 2 + 24, cy + 2, 24, Math.min(54, ch - 26), P.bg, P.axis, 10);
            draw.rect(ctx, cx - cw / 2 + 24, cy + 12, 18, Math.min(28, ch * 0.34), col, P.soft, 6);
            draw.label(ctx, name, cx - cw / 2 + 44, cy - 8, P.ink, 9.8, "left", "800");
            draw.label(ctx, res, cx - cw / 2 + 44, cy + 10, res.includes("✓") ? P.green : P.muted, 8.9, "left", "700");
          });
        } else {
          const cw = (w - 60) / 4;
          data.tubes.forEach(([name, col, res], i) => {
            const cx = 30 + i * cw + cw / 2;
            draw.rect(ctx, cx, h * 0.48, 52, 128, P.bgAlt, P.axis, 24);
            draw.rect(ctx, cx, h * 0.56, 44, 62, col, P.soft, 14);
            draw.label(ctx, name, cx, h * 0.19, P.ink, 10.5, "center", "700");
            draw.pill(ctx, res, cx, h - 18, P, res.includes("✓") ? P.green : P.muted, "center");
          });
        }
        st.memo = { r: data.r, note: data.note };
      },
      readout(st) { return { formula: `<b>${st.memo.r}</b> — ${st.memo.note}` }; },
    },

    vant: {
      fav: true,
      title: "Colligative Properties & van't Hoff Factor (i)",
      summary: "Solutions (54/58 shifts): watch molecules split into ions or dimerise live — see ΔT_b, ΔT_f & osmotic pressure π scale straight with i!",
      animated: true,
      modes: [{ id: "sol", label: "Solute", value: "nacl", options: [
        ["urea", "Urea (i=1)"], ["nacl", "NaCl (i→2)"], ["bacl2", "BaCl₂ (i→3)"],
        ["k4fe", "K₄[Fe(CN)₆] (i→5)"], ["dimer", "AcOH/C₆H₆ (dimer i=0.5)"],
      ]}],
      sliders: [
        { id: "a", label: "Degree α / β", min: 0, max: 1, step: 0.05, value: 0.85, unit: "", dec: 2 },
      ],
      presets: [
        { label: "Complete NaCl (i=2)", set: { sol: "nacl", a: 1 } },
        { label: "Dimer in Benzene (0.5)", set: { sol: "dimer", a: 1 } },
        { label: "K₄[Fe(CN)₆] (i=5)", set: { sol: "k4fe", a: 1 } },
      ],
      tip: "<b>Solutions Trap:</b> <b>i = 1 + (n − 1)α</b> for dissociation, and <b>i = 1 + (1/n − 1)β</b> for association! Acetic acid in benzene forms dimers (n=2) ⇒ <b>i &lt; 1</b> and M_obs = 2 × M_true.",
      render(ctx, { w, h, P }, st) {
        const { sol, a } = st.params;
        const cfg = {
          urea:  { i: 1, n: 1, assoc: false, lbl: "No split" },
          nacl:  { i: 1 + a, n: 2, assoc: false, lbl: "Na⁺ + Cl⁻" },
          bacl2: { i: 1 + 2 * a, n: 3, assoc: false, lbl: "Ba²⁺ + 2Cl⁻" },
          k4fe:  { i: 1 + 4 * a, n: 5, assoc: false, lbl: "4K⁺ + [Fe(CN)₆]⁴⁻" },
          dimer: { i: 1 - 0.5 * a, n: 2, assoc: true, lbl: "2AcOH ⇌ (AcOH)₂" },
        }[sol];
        // Beaker with live particles
        const bx = 34, by = 48, bw = w * 0.42, bh = h - 86;
        draw.rect(ctx, bx + bw / 2, by + bh / 2, bw, bh, P.fillSoft, P.axis, 12);
        const totalParticles = Math.max(1, Math.round(cfg.i * 5));
        for (let k = 0; k < totalParticles; k++) {
          const px = bx + 22 + ((Math.sin(k * 1.9 + st.t * 0.9) * 0.5 + 0.5) * (bw - 44));
          const py = by + 22 + ((Math.cos(k * 2.3 + st.t * 1.1) * 0.5 + 0.5) * (bh - 44));
          draw.circle(ctx, px, py, cfg.assoc ? 10 : 7, k % 2 ? P.accent : P.primary, P.bg, 1.5);
        }
        draw.label(ctx, `${cfg.lbl}  (${totalParticles} particles)`, bx + bw / 2, h - 18, P.ink, 10, "center", "700");
        // Bars comparing colligative properties
        const rx = w * 0.52, rw = w * 0.44;
        draw.label(ctx, "Relative Colligative Magnitude (vs Urea = 1.0)", rx + rw / 2, 32, P.ink, 10.5, "center", "700");
        draw.bars(ctx, [
          { label: "ΔT_b", frac: cfg.i / 5, color: P.warm, valText: `${fmtNum(cfg.i, 2)}×` },
          { label: "ΔT_f", frac: cfg.i / 5, color: P.primary, valText: `${fmtNum(cfg.i, 2)}×` },
          { label: "π (Osm)", frac: cfg.i / 5, color: P.teal, valText: `${fmtNum(cfg.i, 2)}×` },
          { label: "M_obs/M", frac: clamp((1 / cfg.i) / 2, 0, 1), color: P.violet, valText: `${fmtNum(1 / cfg.i, 2)}×` },
        ], rx, h - 42, rw, h - 98, P);
        st.memo = { sol, a, i: cfg.i, cfg };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["van't Hoff i", fmtNum(m.i, 2), "primary"], ["ΔT_f, ΔT_b, π", `${fmtNum(m.i, 2)}× normal`, "accent"], ["M_obs", `${fmtNum(1 / m.i, 2)} × M_true`, "violet"]],
          formula: m.cfg.assoc
            ? `Association: i = 1 + (½−1)β = 1 − 0.5(${fmtNum(m.a, 2)}) = <b>${fmtNum(m.i, 2)}</b>`
            : `Dissociation: i = 1 + (${m.cfg.n}−1)α = 1 + ${m.cfg.n - 1}(${fmtNum(m.a, 2)}) = <b>${fmtNum(m.i, 2)}</b>`,
        };
      },
    },

    kohlrausch: {
      fav: true,
      title: "Kohlrausch's Law & Λ_m vs √C Curves",
      summary: "Electrochemistry (54/58 shifts): see why strong electrolytes extrapolate straight to Λ°_m while weak electrolytes curve steeply upward!",
      animated: false,
      modes: [{ id: "show", label: "Focus", value: "both", options: [
        ["both", "Strong vs Weak"], ["calc", "Kohlrausch Cancel Trick"],
      ]}],
      presets: [
        { label: "Λ_m vs √C Graph", set: { show: "both" } },
        { label: "CH₃COOH Trick", set: { show: "calc" } },
      ],
      tip: "<b>Electrochemistry Graph Favourite:</b> Strong electrolyte follows Debye–Hückel-Onsager <b>Λ_m = Λ°_m − A√C</b> (straight line!). Weak electrolyte (CH₃COOH) shoots up as C → 0 — MUST use <b>Kohlrausch's Law</b>!",
      render(ctx, { w, h, P }, st) {
        if (st.params.show === "both") {
          const p = plotArea(ctx, { x: 24, y: 24, w: w - 48, h: h - 46 }, 0, 0.45, 0, 460, P, { padL: 48, padR: 20, padT: 18, padB: 30 });
          p.grid(0.1, 100).axes("√C (M¹/²)", "Λ_m", 0.1, 100);
          p.plot((x) => 425 - 120 * x, P.primary, 2.8, 0, 0.42, 100); // HCl strong
          p.plot((x) => 150 - 95 * x, P.teal, 2.6, 0, 0.42, 100); // KCl strong
          p.plot((x) => 390 / (1 + 26 * x * 1.15) + 12, P.rose, 2.8, 0.008, 0.42, 220); // CH3COOH weak
          draw.circle(ctx, p.px(0), p.py(425), 5.5, P.primary, P.bg, 1.5);
          draw.circle(ctx, p.px(0), p.py(150), 5.5, P.teal, P.bg, 1.5);
          draw.pill(ctx, "HCl (Strong, linear!)", p.px(0.28), p.py(418), P, P.primary, "center");
          draw.pill(ctx, "KCl (Strong, linear!)", p.px(0.28), p.py(168), P, P.teal, "center");
          draw.pill(ctx, "CH₃COOH (Weak, steep!)", p.px(0.16), p.py(125), P, P.rose, "center");
          st.memo = { mode: "both" };
        } else {
          draw.label(ctx, "Find Λ°_m(CH₃COOH) by Cancelling Spectator Ions!", w / 2, 28, P.ink, 11.5, "center", "800");
          draw.bars(ctx, [
            { label: "+ Λ°(HCl)", frac: 426 / 520, color: P.primary, valText: "426" },
            { label: "+ Λ°(NaOAc)", frac: 91 / 520, color: P.green, valText: "91" },
            { label: "− Λ°(NaCl)", frac: 126 / 520, color: P.rose, valText: "−126" },
            { label: "= Λ°(AcOH)", frac: 391 / 520, color: P.accent, valText: "391" },
          ], 36, h - 46, w - 72, h - 104, P);
          draw.label(ctx, "(H⁺ + Cl⁻) + (Na⁺ + AcO⁻) − (Na⁺ + Cl⁻) = H⁺ + AcO⁻", w / 2, h - 12, P.teal, 10.5, "center", "700");
          st.memo = { mode: "calc" };
        }
      },
      readout() {
        return {
          metrics: [["Λ°_m(HCl)", "426 S·cm²", "primary"], ["Λ°_m(NaOAc)", "91 S·cm²", "green"], ["Λ°_m(CH₃COOH)", "391 S·cm²", "accent"]],
          formula: `Λ°_m(CH₃COOH) = 426 + 91 − 126 = <b>391 S·cm²·mol⁻¹</b>  |  Degree of dissociation <b>α = Λ_m / Λ°_m</b>`,
        };
      },
    },
  };

  const MATHS_FAVS = {
    skew3d: {
      fav: true,
      title: "3-D Skew Lines Shortest Distance & Point Image",
      summary: "3D Geometry appears in 58/58 shifts! Drag to orbit the 3-D stage — see the perpendicular common normal between two skew lines!",
      animated: true,
      modes: [{ id: "view", label: "Mode", value: "skew", options: [
        ["skew", "Skew Lines SD"], ["img", "Foot & Image in Plane"],
      ]}],
      sliders: [
        { id: "sep", label: "Height gap d", min: 0.2, max: 2.2, step: 0.1, value: 1.2, unit: "", dec: 1 },
      ],
      presets: [
        { label: "Coplanar (d=0.2)", set: { view: "skew", sep: 0.2 } },
        { label: "Skew (d=1.4)", set: { view: "skew", sep: 1.4 } },
        { label: "Image in Plane", set: { view: "img", sep: 1.2 } },
      ],
      onDrag(st, x, y, phase) {
        if (phase === "down") st.memo.drag = [x, y, st.memo.ry ?? 0.6, st.memo.rx ?? 0.42];
        else if (phase === "move" && st.memo.drag) {
          st.memo.ry = st.memo.drag[2] + (x - st.memo.drag[0]) * 0.01;
          st.memo.rx = clamp(st.memo.drag[3] + (y - st.memo.drag[1]) * 0.008, 0.1, 1.2);
        }
      },
      tip: "<b>#1 Maths Chapter (58/58 shifts!):</b> Skew SD = <b>|(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|</b>. For Point <b>P</b>'s image <b>P'</b> in plane ax+by+cz+d=0, remember <b>factor −2</b> (foot has −1)!",
      render(ctx, { w, h, P }, st) {
        const { view, sep } = st.params;
        const ry = (st.memo.ry ?? 0.6) + st.t * 0.16;
        const rx = st.memo.rx ?? 0.42;
        const cx = w / 2, cy = h * 0.54, sc = Math.min(w, h) * 0.23;
        const p3 = (pt) => draw.project3D(pt, rx, ry, cx, cy, sc);

        if (view === "skew") {
          const z = sep * 0.85;
          const a1 = p3([-1.7, -z, -0.3]), a2 = p3([1.7, -z, 0.3]);
          const b1 = p3([-0.3, z, -1.7]), b2 = p3([0.3, z, 1.7]);
          const pLo = p3([0, -z, 0]), pHi = p3([0, z, 0]);
          draw.line(ctx, a1[0], a1[1], a2[0], a2[1], P.primary, 3);
          draw.line(ctx, b1[0], b1[1], b2[0], b2[1], P.violet, 3);
          draw.line(ctx, pLo[0], pLo[1], pHi[0], pHi[1], P.accent, 3.2, [5, 3]);
          draw.circle(ctx, pLo[0], pLo[1], 5, P.primary);
          draw.circle(ctx, pHi[0], pHi[1], 5, P.violet);
          draw.pill(ctx, `SD = ${fmtNum(sep * 1.7, 2)}`, (pLo[0] + pHi[0]) / 2 + 38, (pLo[1] + pHi[1]) / 2, P, P.accent, "center");
          draw.label(ctx, "L₁", a2[0] + 6, a2[1] + 4, P.primary, 11, "left", "800");
          draw.label(ctx, "L₂", b2[0] + 6, b2[1] + 4, P.violet, 11, "left", "800");
          draw.label(ctx, "Drag to orbit 3-D stage", 18, 24, P.muted, 9.5, "left", "600");
        } else {
          const c = [p3([-1.7, 0, -1.2]), p3([1.7, 0, -1.2]), p3([1.7, 0, 1.2]), p3([-1.7, 0, 1.2])];
          ctx.save(); ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 2;
          ctx.beginPath(); c.forEach((pt, i) => (i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1]))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
          const ptP = p3([0, sep, 0]), ptF = p3([0, 0, 0]), ptI = p3([0, -sep, 0]);
          draw.line(ctx, ptP[0], ptP[1], ptI[0], ptI[1], P.accent, 2.5, [5, 3]);
          draw.circle(ctx, ptP[0], ptP[1], 6, P.green); draw.label(ctx, "P (Object)", ptP[0] + 10, ptP[1] + 4, P.green, 10.5, "left", "700");
          draw.circle(ctx, ptF[0], ptF[1], 5, P.primary); draw.label(ctx, "Foot M (−1)", ptF[0] + 10, ptF[1] + 4, P.primary, 10, "left", "700");
          draw.circle(ctx, ptI[0], ptI[1], 6, P.rose); draw.label(ctx, "Image P' (−2)", ptI[0] + 10, ptI[1] + 4, P.rose, 10.5, "left", "700");
        }
        st.memo.sd = sep * 1.7; st.memo.view = view;
      },
      readout(st) {
        return st.memo.view === "skew"
          ? { metrics: [["SD", fmtNum(st.memo.sd, 2), "accent"], ["Condition", "Coplanar if SD = 0"]], formula: `SD = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂| = <b>${fmtNum(st.memo.sd, 2)}</b>` }
          : { formula: `<b>(x − x₁)/a = (y − y₁)/b = (z − z₁)/c = −k·(ax₁+by₁+cz₁+d)/(a²+b²+c²)</b>  (Foot: <b>k = 1</b>, Image: <b>k = 2</b>)` };
      },
    },

    amgm: {
      fav: true,
      title: "AM ≥ GM ≥ HM Semicircle Proof",
      summary: "Sequence & Series (#3 Maths, 57/58 shifts): slide a & b and watch Radius = AM, Altitude = GM, and Projection = HM inside one semicircle!",
      animated: false,
      sliders: [
        { id: "a", label: "a", min: 1, max: 12, step: 0.5, value: 9, unit: "", dec: 1 },
        { id: "b", label: "b", min: 1, max: 12, step: 0.5, value: 3, unit: "", dec: 1 },
      ],
      presets: [
        { label: "Equal (a = b = 6)", set: { a: 6, b: 6 } },
        { label: "9 & 1 (5 ≥ 3 ≥ 1.8)", set: { a: 9, b: 1 } },
        { label: "8 & 2 (5 ≥ 4 ≥ 3.2)", set: { a: 8, b: 2 } },
      ],
      tip: "<b>#1 Inequality Visual:</b> Diameter = a + b ⇒ <b>Radius = AM = (a+b)/2</b>, <b>Altitude = GM = √ab</b>, and perpendicular drop from altitude foot to radius = <b>HM = 2ab/(a+b)</b>!",
      render(ctx, { w, h, P }, st) {
        const { a, b } = st.params;
        const AM = (a + b) / 2, GM = Math.sqrt(a * b), HM = (2 * a * b) / (a + b);
        const Rpx = Math.min(w * 0.36, h * 0.62);
        const cx = w / 2, by = h - 48, sc = Rpx / AM;
        const xL = cx - Rpx, xR = cx + Rpx;
        const xM = xL + a * sc;
        const yP = by - GM * sc;

        // Semicircle
        ctx.save(); ctx.strokeStyle = P.ink; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, by, Rpx, Math.PI, 0); ctx.stroke(); ctx.restore();
        draw.line(ctx, xL, by, xR, by, P.axis, 2.2);
        // Segments a and b
        draw.pill(ctx, `a = ${fmtNum(a, 1)}`, (xL + xM) / 2, by + 26, P, P.primary, "center");
        draw.pill(ctx, `b = ${fmtNum(b, 1)}`, (xM + xR) / 2, by + 26, P, P.violet, "center");
        // Radius = AM
        draw.line(ctx, cx, by, xM, yP, P.primary, 2.8);
        draw.label(ctx, `AM = ${fmtNum(AM, 2)}`, (cx + xM) / 2 - 8, (by + yP) / 2 - 6, P.primary, 10.5, "right", "800");
        // Altitude = GM
        draw.line(ctx, xM, by, xM, yP, P.green, 3.2);
        draw.label(ctx, `GM = ${fmtNum(GM, 2)}`, xM + 8, (by + yP) / 2 + 4, P.green, 10.5, "left", "800");
        // Foot of perpendicular onto radius = HM
        const dx = xM - cx, dy = yP - by;
        const t = ((xM - cx) * dx + (by - by) * dy) / (dx * dx + dy * dy || 1);
        const qx = cx + t * dx, qy = by + t * dy;
        draw.line(ctx, xM, by, qx, qy, P.accent, 2.6, [4, 3]);
        draw.circle(ctx, xM, yP, 5.5, P.green); draw.circle(ctx, qx, qy, 4.5, P.accent);
        draw.label(ctx, `HM = ${fmtNum(HM, 2)}`, (cx + qx) / 2 - 4, Math.min((by + qy) / 2 + 4, by - 10), P.accent, 10, "right", "800");
        draw.label(ctx, Math.abs(a - b) < 0.01 ? "a = b → AM = GM = HM!" : "Radius ≥ Altitude ≥ Segment ⇒ AM > GM > HM", w / 2, 26, P.ink, 11.5, "center", "700");
        st.memo = { AM, GM, HM, a, b };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["AM", fmtNum(m.AM, 2), "primary"], ["GM", fmtNum(m.GM, 2), "green"], ["HM", fmtNum(m.HM, 2), "accent"]],
          formula: `${fmtNum(m.AM, 2)} ≥ ${fmtNum(m.GM, 2)} ≥ ${fmtNum(m.HM, 2)}  ·  <b>GM² = AM × HM</b> (${fmtNum(m.GM * m.GM, 2)} = ${fmtNum(m.AM * m.HM, 2)})`,
        };
      },
    },

    kingprop: {
      fav: true,
      title: "King's Property & Odd/Even Mirror Proof",
      summary: "Definite Integration (55/58 shifts): see how f(x) + f(a+b−x) collapses nasty integrals into ONE flat constant line!",
      animated: false,
      modes: [{ id: "mode", label: "Property", value: "king", options: [
        ["king", "King: f(x)+f(π/2−x)=1"], ["odd", "Odd: ∫₋ₐᵃ f = 0"], ["even", "Even: 2∫₀ᵃ f"],
      ]}],
      sliders: [
        { id: "n", label: "Power n", min: 1, max: 6, step: 1, value: 3, unit: "", dec: 0 },
      ],
      presets: [
        { label: "√sin / (√sin+√cos)", set: { mode: "king", n: 1 } },
        { label: "Odd Cancellation", set: { mode: "odd", n: 3 } },
        { label: "Even Doubling", set: { mode: "even", n: 2 } },
      ],
      tip: "<b>#1 Integration Shortcut:</b> Whenever bounds are [a, b] and denominator is symmetrical, apply <b>I = ∫ f(a+b−x) dx</b>, then add <b>2I = ∫ [f(x) + f(a+b−x)] dx = b − a</b>!",
      render(ctx, { w, h, P }, st) {
        const { mode, n } = st.params;
        if (mode === "king") {
          const p = plotArea(ctx, { x: 24, y: 26, w: w - 48, h: h - 48 }, 0, Math.PI / 2, 0, 1.25, P, { padL: 34, padR: 16, padT: 16, padB: 28 });
          p.grid(Math.PI / 8, 0.25).axes("x", "y", Math.PI / 4, 0.5);
          const f = (x) => Math.pow(Math.sin(x), n) / (Math.pow(Math.sin(x), n) + Math.pow(Math.cos(x), n));
          const fm = (x) => f(Math.PI / 2 - x);
          p.plot(f, P.primary, 2.8, 0, Math.PI / 2, 200);
          p.plot(fm, P.violet, 2.4, 0, Math.PI / 2, 200, [5, 4]);
          draw.line(ctx, p.px(0), p.py(1), p.px(Math.PI / 2), p.py(1), P.accent, 3);
          draw.pill(ctx, "f(x) + f(π/2 − x) = 1  (ALWAYS!)", p.px(Math.PI / 4), p.py(1.08), P, P.accent, "center");
          draw.label(ctx, `2I = 1 × (π/2) ⇒ I = π/4 (independent of n = ${n}!)`, w / 2, 20, P.ink, 11, "center", "700");
        } else {
          const isOdd = mode === "odd";
          const p = plotArea(ctx, { x: 24, y: 26, w: w - 48, h: h - 48 }, -2, 2, isOdd ? -2.2 : 0, 2.2, P, { padL: 34, padR: 16, padT: 16, padB: 28 });
          p.grid(0.5, 0.5).axes("x", "y", 1, 1);
          const f = (x) => (isOdd ? x * x * x / 4 : x * x / 2);
          ctx.save(); ctx.beginPath(); ctx.moveTo(p.px(-1.8), p.py(0));
          for (let i = 0; i <= 60; i++) { const xv = -1.8 + (1.8 * i) / 60; ctx.lineTo(p.px(xv), p.py(f(xv))); }
          ctx.lineTo(p.px(0), p.py(0)); ctx.closePath(); ctx.fillStyle = isOdd ? P.fillRose : P.fillSoft; ctx.fill(); ctx.restore();
          ctx.save(); ctx.beginPath(); ctx.moveTo(p.px(0), p.py(0));
          for (let i = 0; i <= 60; i++) { const xv = (1.8 * i) / 60; ctx.lineTo(p.px(xv), p.py(f(xv))); }
          ctx.lineTo(p.px(1.8), p.py(0)); ctx.closePath(); ctx.fillStyle = P.fillGreen; ctx.fill(); ctx.restore();
          p.plot(f, P.primary, 2.8, -2, 2, 200);
          draw.pill(ctx, isOdd ? "−A + A = 0!" : "A + A = 2A!", p.px(0), p.py(isOdd ? 1.45 : 1.75), P, isOdd ? P.rose : P.green, "center");
        }
        st.memo = { mode, n };
      },
      readout(st) {
        return st.memo.mode === "king"
          ? { metrics: [["2I", "π/2 ≈ 1.57", "accent"], ["I", "π/4 ≈ 0.785", "primary"]], formula: `∫₀^(π/2) sinⁿx / (sinⁿx + cosⁿx) dx = (π/2 − 0)/2 = <b>π/4</b>` }
          : st.memo.mode === "odd"
          ? { formula: `Odd f(−x) = −f(x) ⇒ <b>∫₋ₐᵃ f(x) dx = 0</b> (left &amp; right areas cancel!)` }
          : { formula: `Even f(−x) = +f(x) ⇒ <b>∫₋ₐᵃ f(x) dx = 2 ∫₀ᵃ f(x) dx</b>` };
      },
    },

    bayes: {
      fav: true,
      title: "Bayes' Theorem Visual Area Square",
      summary: "Probability (54/58 shifts): turn confusing conditional formulas into ONE unit square — literally SEE P(E₁|A) as the blue share of event A!",
      animated: false,
      sliders: [
        { id: "pe1", label: "P(E₁)", min: 0.1, max: 0.9, step: 0.05, value: 0.4, unit: "", dec: 2 },
        { id: "pa1", label: "P(A|E₁)", min: 0.05, max: 0.95, step: 0.05, value: 0.75, unit: "", dec: 2 },
        { id: "pa2", label: "P(A|E₂)", min: 0.05, max: 0.95, step: 0.05, value: 0.25, unit: "", dec: 2 },
      ],
      presets: [
        { label: "Rare Disease Trap!", set: { pe1: 0.1, pa1: 0.9, pa2: 0.1 } },
        { label: "Fair Split", set: { pe1: 0.5, pa1: 0.6, pa2: 0.4 } },
      ],
      tip: "<b>Rare Disease Base-Rate Trap:</b> Even with a <b>90% accurate test</b>, if prevalence P(E₁) = 10% and false positive = 10%, <b>P(Disease | +) is only 50%</b>! The area square makes it instantly obvious.",
      render(ctx, { w, h, P }, st) {
        const { pe1, pa1, pa2 } = st.params;
        const pe2 = 1 - pe1;
        const blue = pe1 * pa1, amber = pe2 * pa2, totalA = blue + amber;
        const post = blue / totalA;

        const sq = Math.min(w * 0.44, h - 78);
        const x0 = 40, y0 = 42, w1 = sq * pe1, w2 = sq - w1;
        const h1 = sq * pa1, h2 = sq * pa2;

        // Background total square
        ctx.fillStyle = P.bgAlt; ctx.fillRect(x0, y0, sq, sq);
        // Event A slices
        ctx.fillStyle = P.primary; ctx.fillRect(x0, y0 + sq - h1, w1, h1);
        ctx.fillStyle = P.accent; ctx.fillRect(x0 + w1, y0 + sq - h2, w2, h2);
        ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, sq, sq);
        draw.line(ctx, x0 + w1, y0, x0 + w1, y0 + sq, P.ink, 2);
        draw.label(ctx, `E₁ (${Math.round(pe1 * 100)}%)`, x0 + w1 / 2, y0 - 10, P.primary, 10, "center", "800");
        draw.label(ctx, `E₂ (${Math.round(pe2 * 100)}%)`, x0 + w1 + w2 / 2, y0 - 10, P.accent, 10, "center", "800");
        draw.label(ctx, `${Math.round(blue * 100)}%`, x0 + w1 / 2, y0 + sq - h1 / 2 + 4, "#fff", 10.5, "center", "800");
        draw.label(ctx, `${Math.round(amber * 100)}%`, x0 + w1 + w2 / 2, y0 + sq - h2 / 2 + 4, "#fff", 10.5, "center", "800");

        // Right: Posterior bar comparison
        const rx = x0 + sq + 48, rw = w - rx - 28;
        draw.label(ctx, "Inside Event A → Who Caused It?", rx + rw / 2, 34, P.ink, 11, "center", "700");
        draw.bars(ctx, [
          { label: "P(E₁|A)", frac: post, color: P.primary, valText: `${fmtNum(post * 100, 1)}%` },
          { label: "P(E₂|A)", frac: 1 - post, color: P.accent, valText: `${fmtNum((1 - post) * 100, 1)}%` },
        ], rx, h - 46, rw, h - 106, P);
        st.memo = { blue, amber, totalA, post };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["P(E₁∩A)", fmtNum(m.blue, 3), "primary"], ["P(E₂∩A)", fmtNum(m.amber, 3), "accent"], ["P(E₁|A)", `${fmtNum(m.post * 100, 1)}%`, "green"]],
          formula: `P(E₁|A) = ${fmtNum(m.blue, 3)} / (${fmtNum(m.blue, 3)} + ${fmtNum(m.amber, 3)}) = <b>${fmtNum(m.post * 100, 1)}%</b>`,
        };
      },
    },

    kinkdiff: {
      fav: true,
      title: "Sharp Corners & Non-Differentiability Lab",
      summary: "Drag the probe x₀ across |x−1|+|x+1|, |x²−4|, |sin x|, [x] or x|x| — watch LHD and RHD tangent slopes snap apart at red kinks!",
      animated: false,
      modes: [{ id: "fn", label: "Function", value: "vsum", options: [
        ["vsum", "|x−1|+|x+1|"], ["quadabs", "|x²−4|"], ["absin", "|sin x|"],
        ["gif", "[x] (Floor)"], ["xx", "x|x| (Smooth!)"],
      ]}],
      sliders: [
        { id: "x0", label: "Probe x₀", min: -2.8, max: 2.8, step: 0.05, value: 1.0, unit: "", dec: 2 },
      ],
      presets: [
        { label: "Kink at x = 1", set: { fn: "vsum", x0: 1 } },
        { label: "Smooth x|x| at 0!", set: { fn: "xx", x0: 0 } },
        { label: "Jump in [x] at 1", set: { fn: "gif", x0: 1 } },
      ],
      tip: "<b>Continuity & Diff. Classic Trap:</b> <b>|x−a|</b> has a sharp corner (not diff) at x=a, EXCEPT <b>x|x|</b> and <b>(x−a)|x−a|</b> are <b>BOTH continuous AND differentiable</b> everywhere!",
      render(ctx, { w, h, P }, st) {
        const { fn, x0 } = st.params;
        const defs = {
          vsum:    { f: (x) => Math.abs(x - 1) + Math.abs(x + 1), kinks: [-1, 1], y0: 0, y1: 6.5 },
          quadabs: { f: (x) => Math.abs(x * x - 4), kinks: [-2, 2], y0: 0, y1: 5.5 },
          absin:   { f: (x) => Math.abs(Math.sin(x * 1.4)), kinks: [-Math.PI / 1.4, 0, Math.PI / 1.4], y0: 0, y1: 1.6 },
          gif:     { f: (x) => Math.floor(x), kinks: [-2, -1, 0, 1, 2], y0: -3.2, y1: 3.2 },
          xx:      { f: (x) => x * Math.abs(x), kinks: [], y0: -6, y1: 6 },
        }[fn];
        const p = plotArea(ctx, { x: 24, y: 24, w: w - 48, h: h - 46 }, -3, 3, defs.y0, defs.y1, P, { padL: 34, padR: 16, padT: 16, padB: 28 });
        p.grid(1, 1).axes("x", "y", 1, 1);
        if (fn === "gif") {
          for (let k = -3; k <= 2; k++) {
            draw.line(ctx, p.px(k), p.py(k), p.px(k + 1), p.py(k), P.primary, 2.8);
            draw.circle(ctx, p.px(k), p.py(k), 4, P.primary);
            draw.circle(ctx, p.px(k + 1), p.py(k), 4, P.bg, P.primary, 2);
          }
        } else {
          p.plot(defs.f, P.primary, 2.8, -3, 3, 280);
        }
        // Highlight non-diff points
        defs.kinks.forEach((kx) => draw.circle(ctx, p.px(kx), p.py(defs.f(kx)), 6, P.fillRose, P.rose, 2));
        // LHD / RHD tangents at x0
        const eps = 1e-3, y0 = defs.f(x0);
        const lhd = (defs.f(x0) - defs.f(x0 - eps)) / eps;
        const rhd = (defs.f(x0 + eps) - defs.f(x0)) / eps;
        const isKink = Math.abs(lhd - rhd) > 0.25 || (fn === "gif" && Math.abs(x0 - Math.round(x0)) < 0.04);
        draw.line(ctx, p.px(x0 - 0.8), p.py(y0 - lhd * 0.8), p.px(x0), p.py(y0), P.green, 2.4);
        draw.line(ctx, p.px(x0), p.py(y0), p.px(x0 + 0.8), p.py(y0 + rhd * 0.8), P.accent, 2.4);
        draw.circle(ctx, p.px(x0), p.py(y0), 6, isKink ? P.rose : P.green, P.bg, 2);
        draw.pill(ctx, isKink ? `NOT DIFF! (LHD ≠ RHD)` : `DIFF! (LHD = RHD = ${fmtNum(rhd, 2)})`, p.px(0), 22, P, isKink ? P.rose : P.green, "center");
        st.memo = { lhd, rhd, isKink, kinks: defs.kinks.length, fn };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["LHD", fmtNum(m.lhd, 2), "green"], ["RHD", fmtNum(m.rhd, 2), "accent"], ["Non-diff pts", String(m.kinks), m.kinks ? "rose" : "green"]],
          formula: m.fn === "xx"
            ? `<b>x|x|</b> has f'(0⁻) = 0 = f'(0⁺) ⇒ <b>DIFFERENTIABLE everywhere!</b>`
            : (m.isKink ? `Sharp corner / jump ⇒ <b>LHD (${fmtNum(m.lhd, 2)}) ≠ RHD (${fmtNum(m.rhd, 2)})</b>` : `Smooth point ⇒ <b>f'(x₀) = ${fmtNum(m.rhd, 2)}</b>`),
        };
      },
    },

    argand: {
      fav: true,
      title: "Argand Loci & Cube Roots of Unity (1, ω, ω²)",
      summary: "Complex Numbers (53/58 shifts): visualise perpendicular bisector, circle, and the equilateral triangle proving 1 + ω + ω² = 0!",
      animated: true,
      modes: [{ id: "mode", label: "Locus", value: "omega", options: [
        ["omega", "1, ω, ω² Triangle"], ["bisect", "|z−z₁| = |z−z₂|"], ["circle", "|z−z₀| = r"],
      ]}],
      sliders: [
        { id: "r", label: "Radius / sep", min: 0.6, max: 2.2, step: 0.1, value: 1.5, unit: "", dec: 1 },
      ],
      presets: [
        { label: "Cube Roots of Unity", set: { mode: "omega", r: 1.5 } },
        { label: "⊥ Bisector", set: { mode: "bisect", r: 1.5 } },
        { label: "Circle Locus", set: { mode: "circle", r: 1.6 } },
      ],
      tip: "<b>Complex Numbers Favourite:</b> <b>1, ω, ω²</b> form an equilateral triangle of side √3 on |z| = 1! And <b>|z−z₁| = |z−z₂|</b> is ALWAYS the perpendicular bisector joining z₁ & z₂.",
      render(ctx, { w, h, P }, st) {
        const { mode, r } = st.params;
        const p = plotArea(ctx, { x: 24, y: 20, w: w - 48, h: h - 38 }, -2.6, 2.6, -2.2, 2.2, P, { equal: true, padL: 28, padR: 20, padT: 14, padB: 26 });
        p.grid(1, 1).axes("Re(z)", "Im(z)", 1, 1);

        if (mode === "omega") {
          const rad = clamp(r, 0.8, 1.9);
          const pts = [0, 1, 2].map((k) => [rad * Math.cos(k * TAU / 3), rad * Math.sin(k * TAU / 3)]);
          draw.circle(ctx, p.px(0), p.py(0), rad * p.sx, null, P.soft, 1.6);
          ctx.save(); ctx.fillStyle = P.fillSoft; ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6;
          ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(p.px(x), p.py(y)) : ctx.moveTo(p.px(x), p.py(y)))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
          ["1", "ω", "ω²"].forEach((lbl, i) => {
            draw.arrow(ctx, p.px(0), p.py(0), p.px(pts[i][0]), p.py(pts[i][1]), [P.primary, P.green, P.accent][i], 2.2);
            draw.circle(ctx, p.px(pts[i][0]), p.py(pts[i][1]), 5.5, [P.primary, P.green, P.accent][i]);
            draw.label(ctx, lbl, p.px(pts[i][0] * 1.18), p.py(pts[i][1] * 1.18) + 4, [P.primary, P.green, P.accent][i], 12, "center", "800");
          });
          draw.pill(ctx, "Vector sum = 0  (Equilateral △)", p.px(0), 22, P, P.green, "center");
        } else if (mode === "bisect") {
          const z1 = [-r * 0.8, 0], z2 = [r * 0.8, 0];
          const py = Math.sin(st.t * 1.1) * 1.5;
          draw.line(ctx, p.px(0), p.py(-2.1), p.px(0), p.py(2.1), P.accent, 2.8);
          draw.line(ctx, p.px(z1[0]), p.py(z1[1]), p.px(0), p.py(py), P.primary, 2, [4, 3]);
          draw.line(ctx, p.px(z2[0]), p.py(z2[1]), p.px(0), p.py(py), P.violet, 2, [4, 3]);
          draw.circle(ctx, p.px(z1[0]), p.py(0), 5.5, P.primary); draw.label(ctx, "z₁", p.px(z1[0]), p.py(0) + 16, P.primary, 11, "center", "700");
          draw.circle(ctx, p.px(z2[0]), p.py(0), 5.5, P.violet); draw.label(ctx, "z₂", p.px(z2[0]), p.py(0) + 16, P.violet, 11, "center", "700");
          draw.circle(ctx, p.px(0), p.py(py), 5.5, P.accent);
        } else {
          const cx = 0.4, cy = 0.2;
          const ang = st.t * 1.2;
          draw.circle(ctx, p.px(cx), p.py(cy), r * p.sx, P.fillSoft, P.primary, 2.6);
          draw.circle(ctx, p.px(cx), p.py(cy), 5, P.accent);
          const zx = cx + r * Math.cos(ang), zy = cy + r * Math.sin(ang);
          draw.arrow(ctx, p.px(cx), p.py(cy), p.px(zx), p.py(zy), P.green, 2.4);
          draw.circle(ctx, p.px(zx), p.py(zy), 5.5, P.green);
          draw.pill(ctx, `|z − z₀| = ${fmtNum(r, 1)}`, p.px(cx), p.py(cy - r - 0.15), P, P.primary, "center");
        }
        st.memo = { mode, r };
      },
      readout(st) {
        return st.memo.mode === "omega"
          ? { formula: `<b>1 + ω + ω² = 0</b>,  <b>ω³ = 1</b>,  side = <b>√3</b>,  area = <b>3√3 / 4</b> (on unit circle)` }
          : st.memo.mode === "bisect"
          ? { formula: `<b>|z − z₁| = |z − z₂|</b>  ⇒  perpendicular bisector of segment z₁z₂` }
          : { formula: `<b>|z − z₀| = ${fmtNum(st.memo.r, 1)}</b>  ⇒  circle centered at z₀ with radius ${fmtNum(st.memo.r, 1)}` };
      },
    },
  };

  SL.register("physics", PHYSICS_FAVS);
  SL.register("chemistry", CHEM_FAVS);
  SL.register("maths", MATHS_FAVS);
})();
