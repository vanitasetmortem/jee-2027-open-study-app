/* JEE Main 2027 Studio Lab — Chemistry Module (15 Next-Level Models)
 * Clean-room implementations built on window.StudioLab.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, draw, plotArea } = SL;

  const MODELS = {
    stoich: {
      title: "Stoichiometry & Limiting Reagent",
      summary: "Animated consumption bars reveal the limiting reagent, excess left over, and theoretical product yield.",
      modes: [{ id: "rxn", label: "Reaction", value: "nh3", options: [["nh3", "N₂ + 3H₂ → 2NH₃"], ["h2o", "2H₂ + O₂ → 2H₂O"], ["ch4", "CH₄ + 2O₂ → CO₂ + 2H₂O"]] }],
      sliders: [
        { id: "na", label: "Moles A", min: 0.5, max: 8, step: 0.5, value: 3, unit: "mol", dec: 1 },
        { id: "nb", label: "Moles B", min: 0.5, max: 12, step: 0.5, value: 6, unit: "mol", dec: 1 },
      ],
      presets: [
        { label: "Exact Haber (2:6)", set: { rxn: "nh3", na: 2, nb: 6 } },
        { label: "H₂ Limiting (3:6)", set: { rxn: "nh3", na: 3, nb: 6 } },
        { label: "O₂ Limiting", set: { rxn: "ch4", na: 4, nb: 4 } },
      ],
      tip: "Never compare raw moles directly — compare <b>(moles / stoichiometric coefficient)</b>. The smallest ratio is the limiting reagent!",
      render(ctx, { w, h, P }, st) {
        const cfg = {
          nh3: { A: "N₂", B: "H₂", P: "NH₃", a: 1, b: 3, p: 2 },
          h2o: { A: "H₂", B: "O₂", P: "H₂O", a: 2, b: 1, p: 2 },
          ch4: { A: "CH₄", B: "O₂", P: "CO₂", a: 1, b: 2, p: 1 },
        }[st.params.rxn];
        const { na, nb } = st.params;
        const xi = Math.min(na / cfg.a, nb / cfg.b);
        const prog = st.running ? Math.min(1, (st.t % 3.6) / 2.2) : 1;
        const remA = na - xi * cfg.a * prog;
        const remB = nb - xi * cfg.b * prog;
        const made = xi * cfg.p * prog;
        const mx = Math.max(na, nb, xi * cfg.p, 1);
        const lr = na / cfg.a < nb / cfg.b ? cfg.A : nb / cfg.b < na / cfg.a ? cfg.B : "Neither (exact)";
        draw.pill(ctx, `Limiting: ${lr}   |   Extent ξ = ${fmtNum(xi, 2)} mol`, w / 2, 26, P, P.warm, "center");
        draw.bars(ctx, [
          { label: `${cfg.A} left`, frac: remA / mx, color: lr === cfg.A ? P.rose : P.primary, valText: `${fmtNum(remA, 2)} mol` },
          { label: `${cfg.B} left`, frac: remB / mx, color: lr === cfg.B ? P.rose : P.accent, valText: `${fmtNum(remB, 2)} mol` },
          { label: `${cfg.P} formed`, frac: made / mx, color: P.green, valText: `${fmtNum(made, 2)} mol` },
        ], 56, h - 38, w - 112, h - 98, P);
        st.memo = { cfg, lr, xi, prod: xi * cfg.p, leftA: na - xi * cfg.a, leftB: nb - xi * cfg.b };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Limiting", m.lr, "rose"],
            [`${m.cfg.P} Yield`, `${fmtNum(m.prod, 2)} mol`, "green"],
            ["Excess Left", `${fmtNum(Math.max(m.leftA, m.leftB), 2)} mol`, "amber"],
          ],
          formula: `ξ = min(${fmtNum(st.params.na, 1)}/${m.cfg.a}, ${fmtNum(st.params.nb, 1)}/${m.cfg.b}) = <b>${fmtNum(m.xi, 2)} mol</b>`,
        };
      },
    },

    orbital: {
      title: "Hydrogen Orbitals: Radial & Electron Cloud",
      summary: "Dual view — 2D cross-section electron density cloud next to the radial probability plot 4πr²R²(r).",
      animated: false,
      modes: [{ id: "orb", label: "Orbital", value: "2s", options: [["1s", "1s"], ["2s", "2s"], ["2p", "2p"], ["3s", "3s"], ["3p", "3p"], ["3d", "3d"]] }],
      presets: [
        { label: "2s (1 radial node)", set: { orb: "2s" } },
        { label: "3s (2 radial nodes)", set: { orb: "3s" } },
        { label: "3p (1 rad, 1 ang)", set: { orb: "3p" } },
      ],
      tip: "Radial nodes = <b>n − l − 1</b> · Angular (planar/conical) nodes = <b>l</b> · Total nodes = <b>n − 1</b>. Always check 3d (0 radial, 2 angular)!",
      render(ctx, { w, h, P }, st) {
        const o = st.params.orb, n = +o[0], l = { s: 0, p: 1, d: 2 }[o[1]];
        const radN = n - l - 1, angN = l;
        const R = (r) => {
          if (o === "1s") return 2 * Math.exp(-r);
          if (o === "2s") return (1 / Math.sqrt(8)) * (2 - r) * Math.exp(-r / 2);
          if (o === "2p") return (1 / Math.sqrt(24)) * r * Math.exp(-r / 2);
          if (o === "3s") return (2 / (81 * Math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3);
          if (o === "3p") return (4 / (81 * Math.sqrt(6))) * (6 - r) * r * Math.exp(-r / 3);
          return (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
        };
        const rMax = n === 1 ? 8 : n === 2 ? 16 : 26;
        // Left: 2D cross-section cloud
        const cx = w * 0.21, cy = h * 0.52, cloudR = Math.min(w * 0.16, h * 0.37);
        const step = 4;
        for (let dy = -cloudR; dy <= cloudR; dy += step) {
          for (let dx = -cloudR; dx <= cloudR; dx += step) {
            const dist = Math.hypot(dx, dy);
            if (dist > cloudR) continue;
            const r = (dist / cloudR) * rMax * 0.72;
            const cosT = dist > 0.1 ? dx / dist : 0;
            const angFactor = l === 0 ? 1 : l === 1 ? cosT * cosT : (3 * cosT * cosT - 1) ** 2 / 4;
            const dens = R(r) ** 2 * angFactor;
            const alpha = clamp(Math.pow(dens * (n * n * n * 0.8), 0.55), 0, 0.92);
            if (alpha < 0.04) continue;
            ctx.fillStyle = P.primary;
            ctx.globalAlpha = alpha;
            ctx.fillRect(cx + dx, cy + dy, step, step);
          }
        }
        ctx.globalAlpha = 1;
        draw.circle(ctx, cx, cy, 2.5, P.warm);
        draw.label(ctx, `${o} density`, cx, h - 14, P.muted, 10, "center", "600");
        // Right: radial probability curve
        let peak = 0;
        for (let r = 0; r <= rMax; r += 0.2) peak = Math.max(peak, r * r * R(r) ** 2);
        const plt = plotArea(ctx, { x: w * 0.38, y: 0, w: w * 0.62, h }, 0, rMax, 0, peak * 1.2, P, { padL: 36, padB: 28 }).grid(rMax / 5, peak / 4).axes("r / a₀", "4πr²R²");
        plt.shade((r) => r * r * R(r) ** 2, P.fillSoft, 0, rMax);
        plt.plot((r) => r * r * R(r) ** 2, P.primary, 2.6, 0, rMax, 220);
        const nodes = { "1s": [], "2s": [2], "2p": [], "3s": [1.9, 7.1], "3p": [6], "3d": [] }[o];
        nodes.forEach((rn) => plt.dot(rn, 0, P.rose, 5.5, `node ${fmtNum(rn, 1)}a₀`, P));
        st.memo = { o, n, l, radN, angN, total: n - 1 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Orbital", `${m.o} (n=${m.n}, l=${m.l})`, "accent"],
            ["Radial Nodes", String(m.radN), "rose"],
            ["Angular Nodes", String(m.angN), "amber"],
            ["Total Nodes", String(m.total), "green"],
          ],
          formula: `Radial = n − l − 1 = <b>${m.radN}</b>  |  Angular = l = <b>${m.angN}</b>  |  Total = n − 1 = <b>${m.total}</b>`,
        };
      },
    },

    enthalpy: {
      title: "Gibbs Free Energy & Spontaneity Map",
      summary: "Plot ΔG(T) = ΔH − TΔS to locate the crossover temperature T_eq = ΔH/ΔS.",
      animated: false,
      sliders: [
        { id: "dH", label: "ΔH", min: -120, max: 120, step: 5, value: -60, unit: "kJ", dec: 0 },
        { id: "dS", label: "ΔS", min: -250, max: 250, step: 10, value: -120, unit: "J/K", dec: 0 },
        { id: "T", label: "Temp T", min: 100, max: 1000, step: 25, value: 300, unit: "K", dec: 0 },
      ],
      presets: [
        { label: "Always Spont (−,+)", set: { dH: -60, dS: 100, T: 300 } },
        { label: "Low-T Spont (−,−)", set: { dH: -60, dS: -120, T: 300 } },
        { label: "High-T Spont (+,+)", set: { dH: 80, dS: 160, T: 650 } },
      ],
      tip: "Watch the <b>unit mismatch trap</b>: ΔH is usually given in <b>kJ/mol</b> while ΔS is in <b>J/(K·mol)</b>. Always divide ΔS by 1000!",
      render(ctx, { w, h, P }, st) {
        const { dH, dS, T } = st.params;
        const dG = dH - (T * dS) / 1000;
        const plt = plotArea(ctx, { w, h }, 0, 1100, -240, 240, P).grid(200, 80).axes("T (K)", "ΔG (kJ)", 200, 80);
        plt.shade(() => -240, P.fillGreen, 0, 1100, () => 0);
        plt.plot((t) => dH - (t * dS) / 1000, P.primary, 2.8, 0, 1080);
        plt.dot(T, dG, dG < 0 ? P.green : P.rose, 6, `ΔG=${fmtNum(dG, 1)}`, P);
        const Teq = Math.abs(dS) > 1e-6 ? (dH * 1000) / dS : null;
        if (Teq && Teq > 0 && Teq < 1080) plt.dot(Teq, 0, P.accent, 5, `T_eq=${Math.round(Teq)}K`, P);
        st.memo = { dH, dS, T, dG, Teq };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["ΔG", `${fmtNum(m.dG, 2)} kJ/mol`, m.dG < 0 ? "green" : "rose"],
            ["Status", m.dG < 0 ? "Spontaneous" : m.dG > 0 ? "Non-spont." : "Equilibrium", m.dG < 0 ? "green" : "rose"],
            ["T_eq", m.Teq && m.Teq > 0 ? `${Math.round(m.Teq)} K` : "None", "amber"],
          ],
          formula: `ΔG = ${m.dH} − ${m.T}×(${fmtNum(m.dS / 1000, 3)}) = <b>${fmtNum(m.dG, 2)} kJ/mol</b>`,
        };
      },
    },

    lechatelier: {
      title: "Le Chatelier's Principle & Yield Shift",
      summary: "Perturb temperature T and pressure P to see exothermic vs endothermic equilibrium shifts.",
      modes: [{ id: "rxn", label: "System", value: "haber", options: [["haber", "N₂+3H₂ ⇌ 2NH₃ (Exo)"], ["pcl5", "PCl₅ ⇌ PCl₃+Cl₂ (Endo)"]] }],
      sliders: [
        { id: "T", label: "Temp T", min: 300, max: 900, step: 25, value: 500, unit: "K", dec: 0 },
        { id: "P", label: "Pressure", min: 1, max: 20, step: 1, value: 6, unit: "atm", dec: 0 },
      ],
      tip: "Adding an <b>inert gas at constant volume</b> changes partial pressures of NO species → <b>zero shift</b>!",
      render(ctx, { w, h, P }, st) {
        const isH = st.params.rxn === "haber";
        const { T, P: press } = st.params;
        const K = isH ? Math.exp((500 - T) / 145) * 1.2 : Math.exp((T - 500) / 145) * 1.2;
        const y = isH ? clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(press / 10), 0.08, 0.94)
                      : clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(5 / press), 0.08, 0.94);
        const pulse = 1 + 0.025 * Math.sin(st.t * 3);
        draw.pill(ctx, isH ? "ΔH < 0, Δn_g = −2 → ↑P & ↓T favor NH₃" : "ΔH > 0, Δn_g = +1 → ↓P & ↑T favor PCl₃+Cl₂", w / 2, 26, P, P.primary, "center");
        draw.bars(ctx, [
          { label: "Reactants", frac: (1 - y) * pulse, color: P.accent, valText: `${fmtNum((1 - y) * 100, 1)}%` },
          { label: "Products", frac: y * pulse, color: P.green, valText: `${fmtNum(y * 100, 1)}%` },
        ], 76, h - 40, w - 152, h - 98, P);
        st.memo = { y: y * 100, K, isH };
      },
      readout(st) {
        return {
          metrics: [["Product Yield", `${fmtNum(st.memo.y, 1)}%`, "green"], ["Relative K_eq(T)", fmtNum(st.memo.K, 2), "accent"]],
          formula: st.memo.isH ? `K_p depends <b>only on T</b>; higher P shifts toward fewer gas moles (4 → 2)` : `Higher P shifts backward toward fewer gas moles (2 → 1)`,
        };
      },
    },

    titration: {
      title: "Acid–Base Titration & Indicator Zones",
      summary: "pH curve with live Phenolphthalein (8.3–10) & Methyl Orange (3.1–4.4) transition bands and buffer zone.",
      animated: false,
      modes: [{ id: "typ", label: "System", value: "wa", options: [["sa", "Strong Acid + NaOH"], ["wa", "Weak Acid + NaOH"]] }],
      sliders: [
        { id: "V", label: "Base V", min: 0, max: 50, step: 0.5, value: 12.5, unit: "mL", dec: 1 },
        { id: "pka", label: "pK_a", min: 3.0, max: 6.5, step: 0.1, value: 4.76, dec: 2 },
      ],
      presets: [
        { label: "Half-Eq (pH=pKₐ)", set: { typ: "wa", V: 12.5, pka: 4.76 } },
        { label: "Equivalence (25 mL)", set: { typ: "wa", V: 25, pka: 4.76 } },
        { label: "Strong Acid Eq", set: { typ: "sa", V: 25 } },
      ],
      tip: "Weak acid + strong base has equivalence <b>pH > 7</b> (basic salt hydrolysis) — choose <b>Phenolphthalein</b>, NOT Methyl Orange!",
      render(ctx, { w, h, P }, st) {
        const { typ, V, pka } = st.params;
        const Va = 25, Ca = 0.1, Cb = 0.1;
        const pHAt = (v) => {
          if (typ === "sa") {
            if (v < Va - 0.05) return -Math.log10((Ca * Va - Cb * v) / (Va + v));
            if (v > Va + 0.05) return 14 + Math.log10((Cb * v - Ca * Va) / (Va + v));
            return 7;
          }
          if (v <= 0.05) return 0.5 * (pka - Math.log10(Ca));
          if (v < Va - 0.05) return pka + Math.log10(v / (Va - v));
          if (Math.abs(v - Va) <= 0.05) return 7 + 0.5 * (pka + Math.log10((Ca * Va) / (Va + v)));
          return 14 + Math.log10((Cb * v - Ca * Va) / (Va + v));
        };
        const plt = plotArea(ctx, { w, h }, 0, 50, 0, 14, P).grid(10, 2).axes("V_NaOH (mL)", "pH", 10, 2);
        // Indicator color bands
        plt.shade(() => 10.0, P.fillRose, 0, 50, () => 8.3);
        plt.shade(() => 4.4, P.fillWarm, 0, 50, () => 3.1);
        draw.label(ctx, "Phenolphthalein (8.3–10)", plt.px(49), plt.py(9.1) + 3, P.rose, 9.5, "right", "600");
        draw.label(ctx, "Methyl Orange (3.1–4.4)", plt.px(49), plt.py(3.7) + 3, P.accent, 9.5, "right", "600");
        plt.plot(pHAt, P.primary, 2.8, 0, 50, 260);
        plt.dot(V, pHAt(V), P.warm, 6, `pH ${fmtNum(pHAt(V), 2)}`, P);
        plt.dot(25, pHAt(25), P.rose, 5, "Eq", P);
        if (typ === "wa") plt.dot(12.5, pka, P.green, 5, "pH=pKₐ", P);
        st.memo = { V, pH: pHAt(V), eqPH: pHAt(25), typ, pka };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Current pH", fmtNum(m.pH, 2), "accent"],
            ["Eq. Point pH", fmtNum(m.eqPH, 2), "rose"],
            ["Best Indicator", m.typ === "wa" ? "Phenolphthalein" : "Either", "green"],
          ],
          formula: m.typ === "wa" ? `Buffer region (V < 25): pH = pKₐ + log([Salt]/[Acid]) = <b>${fmtNum(m.pH, 2)}</b>` : `At V = 25 mL: neutral salt, <b>pH = 7.00</b>`,
        };
      },
    },

    raoult: {
      title: "Raoult's Law & Vapour Pressure Deviations",
      summary: "Compare ideal behaviour with positive (A–B weaker) and negative (A–B stronger) deviations.",
      animated: false,
      modes: [{ id: "dev", label: "Solution", value: "ideal", options: [["ideal", "Ideal"], ["pos", "+ Deviation"], ["neg", "− Deviation"]] }],
      sliders: [
        { id: "xA", label: "Mole frac x_A", min: 0, max: 1, step: 0.05, value: 0.4, dec: 2 },
        { id: "pA0", label: "P°_A", min: 200, max: 800, step: 25, value: 600, unit: "mmHg", dec: 0 },
        { id: "pB0", label: "P°_B", min: 100, max: 600, step: 25, value: 300, unit: "mmHg", dec: 0 },
      ],
      tip: "<b>Minimum-boiling azeotrope</b> = + deviation (e.g. ethanol + water). <b>Maximum-boiling azeotrope</b> = − deviation (e.g. HNO₃ + water).",
      render(ctx, { w, h, P }, st) {
        const { dev, xA, pA0, pB0 } = st.params;
        const k = dev === "pos" ? 0.36 : dev === "neg" ? -0.36 : 0;
        const pMax = Math.max(pA0, pB0) * 1.25;
        const fA = (x) => x * pA0 * (1 + k * (1 - x));
        const fB = (x) => (1 - x) * pB0 * (1 + k * x);
        const plt = plotArea(ctx, { w, h }, 0, 1, 0, pMax, P).grid(0.2, pMax / 5).axes("x_A", "P (mmHg)", 0.2);
        plt.plot((x) => x * pA0 + (1 - x) * pB0, P.soft, 1.5, 0, 1, 100, [4, 4]);
        plt.plot(fA, P.primary, 2, 0, 1);
        plt.plot(fB, P.rose, 2, 0, 1);
        plt.plot((x) => fA(x) + fB(x), P.warm, 2.8, 0, 1);
        const pt = fA(xA) + fB(xA);
        plt.dot(xA, pt, P.green, 6, `P=${Math.round(pt)}`, P);
        st.memo = { pA: fA(xA), pB: fB(xA), pt, yA: fA(xA) / Math.max(pt, 1e-6) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["P_total", `${fmtNum(m.pt, 1)} mmHg`, "accent"], ["Vapour y_A", fmtNum(m.yA, 2), "green"]],
          formula: `P_tot = P_A + P_B = ${fmtNum(m.pA, 0)} + ${fmtNum(m.pB, 0)} = <b>${fmtNum(m.pt, 1)} mmHg</b>`,
        };
      },
    },

    galvanic: {
      title: "Galvanic Cell, Ion Migration & Nernst",
      summary: "Animated electron flow & salt-bridge ion movement (K⁺ → cathode, NO₃⁻ → anode) with live E_cell.",
      modes: [{ id: "cell", label: "Cell", value: "daniell", options: [["daniell", "Zn | Zn²⁺ || Cu²⁺ | Cu (1.10 V)"], ["feag", "Fe | Fe²⁺ || Ag⁺ | Ag (1.24 V)"]] }],
      sliders: [
        { id: "ca", label: "[Anode Ion]", min: 0.01, max: 2.0, step: 0.05, value: 0.1, unit: "M", dec: 2 },
        { id: "cc", label: "[Cathode Ion]", min: 0.01, max: 2.0, step: 0.05, value: 1.0, unit: "M", dec: 2 },
      ],
      presets: [
        { label: "Standard (1 M / 1 M)", set: { ca: 1.0, cc: 1.0 } },
        { label: "Boosted (0.01 / 1.0)", set: { ca: 0.01, cc: 1.0 } },
      ],
      tip: "LOAN rule: <b>L</b>eft · <b>O</b>xidation · <b>A</b>node · <b>N</b>egative. Salt bridge anions move to the anode to keep both half-cells neutral.",
      render(ctx, { w, h, P }, st) {
        const isD = st.params.cell === "daniell";
        const { ca, cc } = st.params;
        const E0 = isD ? 1.10 : 1.24, n = 2;
        const Q = isD ? ca / cc : ca / (cc * cc);
        const E = E0 - (0.0591 / n) * Math.log10(Math.max(Q, 1e-6));
        const bW = w * 0.28, bH = h * 0.50, yB = h * 0.36, lx = w * 0.14, rx = w * 0.58;
        ctx.fillStyle = P.fillWarm; ctx.fillRect(lx, yB + 18, bW, bH - 18);
        ctx.fillStyle = P.fillSoft; ctx.fillRect(rx, yB + 18, bW, bH - 18);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.6;
        ctx.strokeRect(lx, yB, bW, bH); ctx.strokeRect(rx, yB, bW, bH);
        draw.rect(ctx, lx + bW / 2, yB + bH * 0.45, 22, bH * 0.72, "#64748b", P.ink, 4, 0, isD ? "Zn" : "Fe");
        draw.rect(ctx, rx + bW / 2, yB + bH * 0.45, 22, bH * 0.72, "#c8643a", P.ink, 4, 0, isD ? "Cu" : "Ag");
        // Salt bridge
        ctx.save(); ctx.strokeStyle = P.violet; ctx.globalAlpha = 0.35; ctx.lineWidth = 14; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(lx + bW * 0.78, yB + 38); ctx.lineTo(lx + bW * 0.78, yB - 20);
        ctx.lineTo(rx + bW * 0.22, yB - 20); ctx.lineTo(rx + bW * 0.22, yB + 38); ctx.stroke(); ctx.restore();
        const mig = (st.t * 0.5) % 1;
        draw.label(ctx, "NO₃⁻ ←", lx + bW * 0.78 + (1 - mig) * (rx * 0.2), yB - 16, P.rose, 9.5, "center", "700");
        draw.label(ctx, "→ K⁺", rx + bW * 0.22 - (1 - mig) * (rx * 0.2), yB - 16, P.green, 9.5, "center", "700");
        // Wire + voltmeter + electrons
        draw.line(ctx, lx + bW / 2, yB - 2, lx + bW / 2, 34, P.primary, 2.2);
        draw.line(ctx, lx + bW / 2, 34, rx + bW / 2, 34, P.primary, 2.2);
        draw.line(ctx, rx + bW / 2, 34, rx + bW / 2, yB - 2, P.primary, 2.2);
        const ex = lx + bW / 2 + ((st.t * 0.55) % 1) * (rx - lx);
        draw.circle(ctx, ex, 34, 5, P.warm, P.bg, 1.4);
        draw.pill(ctx, `V = ${fmtNum(E, 3)} V`, w / 2, 36, P, E > 0 ? P.green : P.rose, "center");
        draw.label(ctx, "Anode (−) Ox.", lx + bW / 2, yB + bH + 18, P.muted, 10.5, "center", "600");
        draw.label(ctx, "Cathode (+) Red.", rx + bW / 2, yB + bH + 18, P.muted, 10.5, "center", "600");
        st.memo = { E0, E, Q, dG: -n * 96.485 * E };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["E_cell", `${fmtNum(m.E, 3)} V`, m.E > 0 ? "green" : "rose"], ["Q", fmtNum(m.Q, 3)], ["ΔG", `${fmtNum(m.dG, 1)} kJ/mol`, "amber"]],
          formula: `E = ${fmtNum(m.E0, 2)} − (0.0591/2)·log(${fmtNum(m.Q, 3)}) = <b>${fmtNum(m.E, 3)} V</b>`,
        };
      },
    },

    kinetics: {
      title: "Reaction Order & Arrhenius Barrier",
      summary: "Switch between integrated rate-law decay [A](t) and Arrhenius activation-energy curve with catalyst.",
      animated: false,
      modes: [
        { id: "view", label: "View", value: "ord", options: [["ord", "Order & Half-life"], ["arr", "Arrhenius / Catalyst"]] },
        { id: "ord", label: "Order", value: "1", options: [["0", "0th"], ["1", "1st"], ["2", "2nd"]] },
      ],
      sliders: [
        { id: "A0", label: "[A]₀", min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: "M", dec: 1 },
        { id: "k", label: "Rate k", min: 0.1, max: 1.5, step: 0.05, value: 0.4, dec: 2 },
      ],
      tip: "For a <b>1st-order reaction</b>, half-life t₁/₂ = 0.693/k is <b>completely independent of [A]₀</b>. A catalyst lowers E_a equally for forward and reverse!",
      render(ctx, { w, h, P }, st) {
        if (st.params.view === "ord") {
          const ord = +st.params.ord, { A0, k } = st.params;
          const f = (t) => ord === 0 ? Math.max(0, A0 - k * t) : ord === 1 ? A0 * Math.exp(-k * t) : A0 / (1 + k * A0 * t);
          const th = ord === 0 ? A0 / (2 * k) : ord === 1 ? Math.LN2 / k : 1 / (k * A0);
          const tMax = Math.max(5, th * 3.2);
          const plt = plotArea(ctx, { w, h }, 0, tMax, 0, A0 * 1.15, P).grid(tMax / 5, A0 / 4).axes("t (s)", "[A] (M)");
          plt.plot(f, P.primary, 2.8);
          plt.vline(th, P.warm, [4, 4]);
          plt.dot(th, A0 / 2, P.warm, 6, `t½=${fmtNum(th, 2)}s`, P);
          st.memo = { view: "ord", ord, th, eq: ord === 0 ? "[A]₀/(2k)" : ord === 1 ? "0.693/k" : "1/(k[A]₀)" };
        } else {
          const Ea = 58 - st.params.k * 20;
          const f0 = (t) => 60 * Math.exp(-(((t - 0.5) ** 2) / 0.035)) + 16 * (1 - t);
          const fCat = (t) => Ea * Math.exp(-(((t - 0.5) ** 2) / 0.04)) + 16 * (1 - t);
          const plt = plotArea(ctx, { w, h }, 0, 1, 0, 82, P).grid(0.2, 20).axes("Reaction coord", "Energy (kJ)");
          plt.plot(f0, P.rose, 2.2, 0, 1, 160, [5, 4]);
          plt.plot(fCat, P.green, 2.8);
          draw.pill(ctx, "Uncatalysed E_a", plt.px(0.5), plt.py(68), P, P.rose, "center");
          draw.pill(ctx, "Catalysed E_a'", plt.px(0.5), plt.py(Ea + 8), P, P.green, "center");
          st.memo = { view: "arr", Ea };
        }
      },
      readout(st) {
        return st.memo.view === "ord"
          ? { metrics: [["Order", String(st.memo.ord)], ["t₁/₂", `${fmtNum(st.memo.th, 2)} s`, "accent"]], formula: `t₁/₂ = ${st.memo.eq} = <b>${fmtNum(st.memo.th, 2)} s</b>` }
          : { metrics: [["Catalysed E_a'", `${fmtNum(st.memo.Ea, 1)} kJ`, "green"]], formula: `k = A·e^(−E_a/RT)  —  ΔH stays <b>unchanged</b> by catalyst` };
      },
    },

    periodic: {
      title: "Periodic Trends & JEE Anomalies",
      summary: "Compare Period 2 (Li → Ne) & Period 3 (Na → Ar) highlighting the Be/B and N/O ionisation inversions.",
      animated: false,
      modes: [
        { id: "prop", label: "Property", value: "ie", options: [["ie", "IE₁ (kJ/mol)"], ["rad", "Radius (pm)"], ["en", "Pauling EN"]] },
        { id: "per", label: "Period", value: "2", options: [["2", "Period 2"], ["3", "Period 3"]] },
      ],
      tip: "Memorise the Period 2 IE₁ order: <b>Li < B < Be < C < O < N < F < Ne</b>. Full s² beats p¹; half-filled p³ beats p⁴!",
      render(ctx, { w, h, P }, st) {
        const els = st.params.per === "2" ? ["Li", "Be", "B", "C", "N", "O", "F", "Ne"] : ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
        const vals = {
          ie: st.params.per === "2" ? [520, 899, 801, 1086, 1402, 1314, 1681, 2081] : [496, 738, 578, 786, 1012, 1000, 1251, 1521],
          rad: st.params.per === "2" ? [128, 96, 84, 76, 71, 66, 57, 58] : [166, 141, 121, 111, 107, 105, 102, 106],
          en: st.params.per === "2" ? [0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0] : [0.93, 1.31, 1.61, 1.9, 2.19, 2.58, 3.16, 0],
        }[st.params.prop];
        const yMax = Math.max(...vals) * 1.22;
        const plt = plotArea(ctx, { w, h }, -0.5, 7.5, 0, yMax, P).grid(1, yMax / 4).axes("Element", st.params.prop.toUpperCase());
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        vals.forEach((v, i) => { i ? ctx.lineTo(plt.px(i), plt.py(v)) : ctx.moveTo(plt.px(i), plt.py(v)); });
        ctx.stroke(); ctx.restore();
        vals.forEach((v, i) => {
          const anom = st.params.prop === "ie" && (i === 1 || i === 4);
          plt.dot(i, v, anom ? P.warm : P.primary, anom ? 6.5 : 4.5, els[i], anom ? P : null);
        });
        st.memo = { prop: st.params.prop, per: st.params.per };
      },
      readout(st) {
        return {
          formula: st.memo.prop === "ie"
            ? (st.memo.per === "2" ? `Anomalies: <b>Be (899) > B (801)</b> &amp; <b>N (1402) > O (1314)</b>` : `Anomalies: <b>Mg (738) > Al (578)</b> &amp; <b>P (1012) > S (1000)</b>`)
            : st.memo.prop === "rad" ? `Radius shrinks left → right as Z_eff rises` : `Pauling EN peaks at <b>F (3.98)</b>`,
        };
      },
    },

    vsepr: {
      title: "VSEPR 3D Molecular Geometry",
      summary: "Drag directly on the canvas to orbit any molecule in 3D — lone pairs, bond angles & polarity.",
      hint: "Drag to rotate 3D",
      modes: [{ id: "mol", label: "Molecule", value: "ch4", options: [
        ["becl2", "BeCl₂"], ["bf3", "BF₃"], ["ch4", "CH₄"], ["nh3", "NH₃"],
        ["h2o", "H₂O"], ["sf4", "SF₄"], ["clf3", "ClF₃"], ["pcl5", "PCl₅"], ["sf6", "SF₆"],
      ]}],
      presets: [
        { label: "See-saw (SF₄)", set: { mol: "sf4" } },
        { label: "T-shape (ClF₃)", set: { mol: "clf3" } },
        { label: "Bent (H₂O)", set: { mol: "h2o" } },
      ],
      tip: "In <b>sp³d</b> geometries, lone pairs <b>always occupy equatorial positions</b> (120° apart) to minimize 90° repulsions — that's why SF₄ is see-saw &amp; ClF₃ is T-shaped!",
      setup(st) {
        st.memo.rx = 0.36;
        st.memo.ry = 0.55;
      },
      onDrag(st, x, y, phase) {
        if (phase === "down") { st.memo.lx = x; st.memo.ly = y; st.running = false; }
        else if (phase === "move") {
          st.memo.ry += (x - st.memo.lx) * 0.014;
          st.memo.rx = clamp(st.memo.rx + (y - st.memo.ly) * 0.012, -1.3, 1.3);
          st.memo.lx = x; st.memo.ly = y;
        }
      },
      render(ctx, { w, h, P }, st) {
        const cfg = {
          becl2: { name: "Linear", hyb: "sp", ang: "180°", lp: 0, polar: "Non-polar", pts: [[1,0,0], [-1,0,0]] },
          bf3:   { name: "Trigonal planar", hyb: "sp²", ang: "120°", lp: 0, polar: "Non-polar", pts: [[1,0,0], [-0.5,0.866,0], [-0.5,-0.866,0]] },
          ch4:   { name: "Tetrahedral", hyb: "sp³", ang: "109.5°", lp: 0, polar: "Non-polar", pts: [[0,1,0], [0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]] },
          nh3:   { name: "Trigonal pyramidal", hyb: "sp³", ang: "107°", lp: 1, polar: "Polar (μ > 0)", pts: [[0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]], lps: [[0,0.92,0]] },
          h2o:   { name: "Bent / V-shape", hyb: "sp³", ang: "104.5°", lp: 2, polar: "Polar (μ > 0)", pts: [[0.86,-0.45,0], [-0.86,-0.45,0]], lps: [[0,0.72,0.58], [0,0.72,-0.58]] },
          sf4:   { name: "See-saw", hyb: "sp³d", ang: "89° / 101°", lp: 1, polar: "Polar (μ > 0)", pts: [[0,1,0], [0,-1,0], [-0.5,0,0.866], [-0.5,0,-0.866]], lps: [[1,0,0]] },
          clf3:  { name: "T-shaped", hyb: "sp³d", ang: "87.5°", lp: 2, polar: "Polar (μ > 0)", pts: [[0,1,0], [0,-1,0], [1,0,0]], lps: [[-0.5,0,0.866], [-0.5,0,-0.866]] },
          pcl5:  { name: "Trigonal bipyramidal", hyb: "sp³d", ang: "90° / 120°", lp: 0, polar: "Non-polar", pts: [[0,1,0], [0,-1,0], [1,0,0], [-0.5,0,0.866], [-0.5,0,-0.866]] },
          sf6:   { name: "Octahedral", hyb: "sp³d²", ang: "90°", lp: 0, polar: "Non-polar", pts: [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]] },
        }[st.params.mol];
        const rx = st.memo.rx ?? 0.36;
        const ry = (st.memo.ry ?? 0.55) + (st.running ? st.t * 0.55 : 0);
        const cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.32;
        const list = cfg.pts.map((p) => ({ p: draw.project3D(p, rx, ry, cx, cy, sc), lp: false }))
          .concat((cfg.lps || []).map((p) => ({ p: draw.project3D(p, rx, ry, cx, cy, sc), lp: true })));
        list.sort((a, b) => a.p[2] - b.p[2]);
        list.forEach((it) => {
          const [px, py, z] = it.p;
          draw.line(ctx, cx, cy, px, py, it.lp ? P.accent : P.primary, it.lp ? 1.8 : 3.2, it.lp ? [4, 4] : null);
          draw.circle(ctx, px, py, it.lp ? 11 : 12 + z * 2.5, it.lp ? P.fillWarm : P.primary, it.lp ? P.accent : P.bg, 1.8);
          if (it.lp) draw.label(ctx, "LP", px, py + 3.5, P.accent, 9, "center", "700");
        });
        draw.circle(ctx, cx, cy, 17, P.warm, P.bg, 2.2);
        st.memo.cfg = cfg;
      },
      readout(st) {
        const c = st.memo.cfg || { name: "Tetrahedral", hyb: "sp³", ang: "109.5°", lp: 0, polar: "Non-polar" };
        return {
          metrics: [
            ["Shape", c.name, "accent"],
            ["Hybridisation", c.hyb],
            ["Bond Angle", c.ang, "amber"],
            ["Polarity", c.polar, c.polar === "Non-polar" ? "green" : "rose"],
          ],
          formula: `Steric number &amp; lone pairs (${c.lp})  →  <b>${c.name}</b> (${c.hyb}, ${c.ang})`,
        };
      },
    },

    cft: {
      title: "Crystal Field Splitting (Octahedral)",
      summary: "Fill d¹–d¹⁰ orbitals under weak-field (high-spin) vs strong-field (low-spin) ligands to compute CFSE & μ.",
      animated: false,
      modes: [{ id: "fld", label: "Ligand Field", value: "weak", options: [["weak", "Weak Field (High Spin)"], ["strong", "Strong Field (Low Spin)"]] }],
      sliders: [{ id: "dn", label: "d-electrons", min: 1, max: 10, step: 1, value: 6, dec: 0 }],
      presets: [
        { label: "d⁶ Strong (μ=0)", set: { fld: "strong", dn: 6 } },
        { label: "d⁶ Weak (μ=4.9)", set: { fld: "weak", dn: 6 } },
      ],
      tip: "Spectrochemical series shortcut: <b>Halides/H₂O</b> = weak field · <b>NH₃/CN⁻/CO</b> = strong field. d⁶ low-spin (e.g. [Fe(CN)₆]⁴⁻) is <b>diamagnetic</b>!",
      render(ctx, { w, h, P }, st) {
        const isStrong = st.params.fld === "strong", dn = st.params.dn;
        let t2g = [0, 0, 0], eg = [0, 0], rem = dn;
        const fill = (arr) => { for (let i = 0; i < arr.length && rem > 0; i++) { arr[i]++; rem--; } };
        if (!isStrong) { fill(t2g); fill(eg); fill(t2g); fill(eg); }
        else { fill(t2g); fill(t2g); fill(eg); fill(eg); }
        const nT = t2g.reduce((a, b) => a + b, 0), nE = eg.reduce((a, b) => a + b, 0);
        const unp = t2g.filter((v) => v === 1).length + eg.filter((v) => v === 1).length;
        const cfse = -0.4 * nT + 0.6 * nE;
        const y0 = h * 0.52, yEg = y0 - (isStrong ? 74 : 44), yT2 = y0 + (isStrong ? 48 : 30);
        draw.line(ctx, 36, y0, 128, y0, P.axis, 1.5, [4, 3]);
        draw.label(ctx, "Free ion d", 82, y0 - 10, P.muted, 10.5, "center", "600");
        const orb = (ox, oy, occ, col) => {
          draw.line(ctx, ox - 20, oy, ox + 20, oy, col, 2.8);
          if (occ >= 1) draw.arrow(ctx, ox - 7, oy + 13, ox - 7, oy - 13, P.primary, 2);
          if (occ >= 2) draw.arrow(ctx, ox + 7, oy - 13, ox + 7, oy + 13, P.warm, 2);
        };
        [w * 0.48, w * 0.65].forEach((ox, i) => orb(ox, yEg, eg[i], P.rose));
        [w * 0.42, w * 0.56, w * 0.70].forEach((ox, i) => orb(ox, yT2, t2g[i], P.green));
        draw.label(ctx, "e_g (+0.6 Δ_o)", w * 0.84, yEg + 4, P.rose, 11, "left", "700");
        draw.label(ctx, "t₂g (−0.4 Δ_o)", w * 0.84, yT2 + 4, P.green, 11, "left", "700");
        // Visible crystal-field swatch
        const colorMap = {
          1: ["#9333ea", "Violet (Ti³⁺)"], 2: ["#22c55e", "Green (V³⁺)"],
          3: ["#4338ca", "Blue-Violet (Cr³⁺)"], 4: ["#0284c7", "Sky Blue"],
          5: ["#f472b6", "Pale Pink (Mn²⁺)"], 6: ["#4ade80", "Pale Green (Fe²⁺)"],
          7: ["#fb7185", "Pink (Co²⁺)"], 8: ["#10b981", "Green (Ni²⁺)"],
          9: ["#0ea5e9", "Deep Blue (Cu²⁺)"], 10: ["transparent", "Colourless (d¹⁰)"],
        };
        const [swCol, swLbl] = isStrong && dn === 6 ? ["#eab308", "Yellow (low-spin d⁶)"] : colorMap[dn];
        draw.circle(ctx, 82, y0 + 54, 15, swCol, P.axis, 1.5);
        draw.label(ctx, swLbl, 82, y0 + 82, P.muted, 10, "center", "600");
        draw.pill(ctx, unp === 0 ? "Diamagnetic" : `Paramagnetic (${unp} unpaired)`, 82, 28, P, unp === 0 ? P.green : P.amber, "center");
        st.memo = { dn, nT, nE, unp, cfse, mu: Math.sqrt(unp * (unp + 2)) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Config", `t₂g^${m.nT} e_g^${m.nE}`, "accent"],
            ["CFSE", `${fmtNum(m.cfse, 2)} Δ_o`, "green"],
            ["Unpaired n", String(m.unp), m.unp === 0 ? "green" : "amber"],
            ["μ", `${fmtNum(m.mu, 2)} BM`, "rose"],
          ],
          formula: `μ = √(n(n+2)) = √(${m.unp}×${m.unp + 2}) = <b>${fmtNum(m.mu, 2)} BM</b>`,
        };
      },
    },

    isomer: {
      title: "Newman Projection & Conformations",
      summary: "Rotate the C–C dihedral angle θ to compare staggered (anti / gauche) vs eclipsed torsional strain.",
      animated: false,
      sliders: [{ id: "th", label: "Dihedral θ", min: 0, max: 360, step: 15, value: 60, unit: "°", dec: 0 }],
      presets: [
        { label: "Anti (180°)", set: { th: 180 } },
        { label: "Gauche (60°)", set: { th: 60 } },
        { label: "Fully Eclipsed (0°)", set: { th: 0 } },
      ],
      tip: "In n-butane, <b>anti (180°)</b> is most stable — EXCEPT when intramolecular H-bonding stabilizes <b>gauche</b> (e.g. ethylene glycol!).",
      render(ctx, { w, h, P }, st) {
        const th = st.params.th;
        const cx = w * 0.24, cy = h * 0.52, R = 54;
        draw.circle(ctx, cx, cy, 26, P.bgAlt, P.axis, 2);
        [60, 180, 300].forEach((a, i) => {
          const rd = (a - 90) * DEG;
          draw.line(ctx, cx + 26 * Math.cos(rd), cy + 26 * Math.sin(rd), cx + R * Math.cos(rd), cy + R * Math.sin(rd), P.muted, 2.2);
          draw.label(ctx, i === 0 ? "CH₃" : "H", cx + (R + 15) * Math.cos(rd), cy + (R + 15) * Math.sin(rd) + 4, P.muted, 11, "center", "600");
        });
        [0, 120, 240].forEach((a, i) => {
          const rd = (a + th - 90) * DEG;
          draw.line(ctx, cx, cy, cx + R * 0.85 * Math.cos(rd), cy + R * 0.85 * Math.sin(rd), i === 0 ? P.warm : P.primary, 2.8);
          draw.label(ctx, i === 0 ? "CH₃" : "H", cx + (R + 8) * Math.cos(rd), cy + (R + 8) * Math.sin(rd) + 4, i === 0 ? P.warm : P.primary, 11, "center", "700");
        });
        const E = (deg) => 9.5 * (1 + Math.cos(3 * deg * DEG)) + 1.9 * (1 + Math.cos(deg * DEG));
        const plt = plotArea(ctx, { x: w * 0.44, y: 0, w: w * 0.56, h }, 0, 360, 0, 25, P, { padL: 42, padB: 28 }).grid(60, 5).axes("θ (°)", "E (kJ)", 60);
        plt.plot(E, P.rose, 2.6);
        plt.dot(th, E(th), P.warm, 6);
        st.memo = { th, e: E(th), label: th % 120 === 0 ? "Eclipsed" : th === 180 ? "Anti (Global Min)" : th % 60 === 0 ? "Gauche (Local Min)" : "Skew" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Conformer", m.label, "accent"], ["Rel. Energy", `${fmtNum(m.e, 1)} kJ/mol`, "amber"]],
          formula: `θ = ${m.th}°  →  <b>${m.label}</b>`,
        };
      },
    },

    sn1sn2: {
      title: "SN1 vs SN2 Reaction Coordinate",
      summary: "Concerted 1-step Walden inversion (SN2) vs 2-step planar carbocation racemisation (SN1).",
      animated: false,
      modes: [
        { id: "mech", label: "Mechanism", value: "sn2", options: [["sn2", "SN2 (1-step)"], ["sn1", "SN1 (2-step)"]] },
        { id: "sub", label: "Substrate", value: "1", options: [["0", "CH₃X"], ["1", "1° R-X"], ["2", "2° R-X"], ["3", "3° R-X"]] },
      ],
      tip: "<b>Polar aprotic</b> solvents (DMSO, acetone) accelerate SN2. <b>Polar protic</b> solvents (H₂O, EtOH) stabilize ions and favor SN1!",
      render(ctx, { w, h, P }, st) {
        const is2 = st.params.mech === "sn2", sub = +st.params.sub;
        const f2 = (t) => 42 * Math.exp(-(((t - 0.5) ** 2) / 0.03)) + 12 * (1 - t);
        const f1 = (t) => 52 * Math.exp(-(((t - 0.3) ** 2) / 0.02)) + 22 * Math.exp(-(((t - 0.52) ** 2) / 0.015)) + 32 * Math.exp(-(((t - 0.76) ** 2) / 0.02)) + 10 * (1 - t);
        const plt = plotArea(ctx, { w, h }, 0, 1, 0, 74, P).grid(0.2, 15).axes("Reaction coord", "PE");
        plt.plot(is2 ? f2 : f1, is2 ? P.primary : P.rose, 2.8);
        if (is2) plt.dot(0.5, f2(0.5), P.warm, 6, "TS (5-coord)", P);
        else {
          plt.dot(0.3, f1(0.3), P.warm, 5, "TS₁", P);
          plt.dot(0.52, f1(0.52), P.green, 6, "R⁺ intermediate", P);
          plt.dot(0.76, f1(0.76), P.warm, 5, "TS₂", P);
        }
        const status = is2 ? ["Fastest", "Fast", "Slow", "Blocked (steric)"][sub] : ["Blocked", "Very slow", "Moderate", "Fastest"][sub];
        st.memo = { is2, status };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Rate Law", m.is2 ? "k[RX][Nu⁻]" : "k[RX]", "accent"],
            ["Stereo", m.is2 ? "Inversion" : "Racemisation", "amber"],
            ["Feasibility", m.status, m.status.startsWith("Fast") ? "green" : "rose"],
          ],
          formula: m.is2 ? `SN2 order: <b>CH₃X &gt; 1° &gt; 2° &gt;&gt; 3°</b>` : `SN1 order: <b>3° &gt; 2° &gt; 1° &gt; CH₃X</b> (carbocation rearrangement possible!)`,
        };
      },
    },

    carbonyl: {
      title: "Carbonyl & Redox Reagent Ladder",
      summary: "Pick any substrate + reagent to verify chemoselectivity and oxidation-state outcome.",
      animated: false,
      modes: [
        { id: "sub", label: "Substrate", value: "ald", options: [["alc1", "1° RCH₂OH"], ["ald", "RCHO"], ["ket", "R₂C=O"], ["acid", "RCOOH"]] },
        { id: "reg", label: "Reagent", value: "nabh4", options: [["nabh4", "NaBH₄"], ["lialh4", "LiAlH₄"], ["pcc", "PCC"], ["kmno4", "KMnO₄/H⁺"]] },
      ],
      tip: "<b>NaBH₄</b> is mild (reduces aldehydes &amp; ketones only). <b>LiAlH₄</b> reduces acids &amp; esters too. <b>PCC</b> stops 1° alcohol oxidation cleanly at the aldehyde!",
      render(ctx, { w, h, P }, st) {
        const { sub, reg } = st.params;
        const tbl = {
          alc1: { nabh4: "No reaction", lialh4: "No reaction", pcc: "RCHO (Aldehyde)", kmno4: "RCOOH (Acid)" },
          ald:  { nabh4: "RCH₂OH (1° Alc)", lialh4: "RCH₂OH (1° Alc)", pcc: "No reaction", kmno4: "RCOOH (Acid)" },
          ket:  { nabh4: "R₂CHOH (2° Alc)", lialh4: "R₂CHOH (2° Alc)", pcc: "No reaction", kmno4: "No reaction (mild)" },
          acid: { nabh4: "No reaction", lialh4: "RCH₂OH (1° Alc)", pcc: "No reaction", kmno4: "No reaction" },
        };
        const subLbl = { alc1: "1° Alcohol (sp³)", ald: "Aldehyde (sp²)", ket: "Ketone (sp²)", acid: "Acid (sp²)" }[sub];
        const prod = tbl[sub][reg];
        const noRxn = prod.startsWith("No");
        draw.rect(ctx, w * 0.24, h / 2, 148, 60, P.fillSoft, P.primary, 10, 0, subLbl, P.ink);
        draw.arrow(ctx, w * 0.37, h / 2, w * 0.62, h / 2, P.warm, 2.8);
        draw.pill(ctx, reg.toUpperCase(), w * 0.495, h / 2 - 14, P, P.warm, "center");
        draw.rect(ctx, w * 0.76, h / 2, 158, 60, noRxn ? P.fillRose : P.fillGreen, noRxn ? P.rose : P.green, 10, 0, prod, P.ink);
        st.memo = { subLbl, reg: reg.toUpperCase(), prod };
      },
      readout(st) {
        const m = st.memo;
        return { formula: `${m.subLbl}  +  <b>${m.reg}</b>  →  <b>${m.prod}</b>` };
      },
    },

    redox: {
      title: "Frost Oxidation-State Stability Diagram",
      summary: "Plot nE° vs oxidation state — lowest valleys are most stable; convex peaks disproportionate.",
      animated: false,
      modes: [{ id: "el", label: "Element", value: "mn", options: [["mn", "Manganese (Mn, Acid)"], ["cl", "Chlorine (Cl, Base)"]] }],
      tip: "On a Frost diagram, any species lying <b>above the line joining its neighbors</b> will spontaneously disproportionate!",
      render(ctx, { w, h, P }, st) {
        const isMn = st.params.el === "mn";
        const pts = isMn ? [[0, 0], [2, -2.36], [3, -0.85], [4, 0.1], [6, 3.6], [7, 5.1]]
                         : [[-1, -1.36], [0, 0], [1, 1.63], [3, 3.6], [5, 7.35], [7, 9.7]];
        const plt = plotArea(ctx, { w, h }, isMn ? -0.5 : -1.5, 7.5, -3, isMn ? 6 : 10.6, P).grid(1, 2).axes("Oxidation state N", "nE° (V)", 1);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        pts.forEach(([ox, ne], i) => { i ? ctx.lineTo(plt.px(ox), plt.py(ne)) : ctx.moveTo(plt.px(ox), plt.py(ne)); });
        ctx.stroke(); ctx.restore();
        pts.forEach(([ox, ne]) => plt.dot(ox, ne, ne < 0 ? P.green : P.warm, 5.5, ox >= 0 ? `+${ox}` : String(ox), P));
        st.memo = { isMn };
      },
      readout(st) {
        return {
          formula: st.memo.isMn
            ? `<b>Mn²⁺ (+2)</b> is the deepest valley (most stable in acid); <b>Mn³⁺ &amp; MnO₄²⁻</b> disproportionate`
            : `<b>Cl⁻ (−1)</b> is lowest (most stable); <b>Cl₂ &amp; ClO⁻</b> disproportionate in base`,
        };
      },
    },
  };

  SL.register("chemistry", MODELS);
})();
