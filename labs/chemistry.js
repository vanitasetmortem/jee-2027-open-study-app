/* JEE Main 2027 Studio Lab — Chemistry Visual Intuition Edition (15 Models)
 * Designed so the underlying chemical logic clicks in 3 seconds by looking.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, draw, plotArea } = SL;

  const MODELS = {
    stoich: {
      title: "Stoichiometry & Limiting Reagent",
      summary: "Watch individual reactant molecules pair up inside the vessel — leftovers bounce around visibly as excess.",
      modes: [{ id: "rxn", label: "Reaction", value: "nh3", options: [["nh3", "N₂ + 3H₂ → 2NH₃"], ["h2o", "2H₂ + O₂ → 2H₂O"], ["ch4", "CH₄ + 2O₂ → CO₂ + 2H₂O"]] }],
      sliders: [
        { id: "na", label: "Moles A", min: 1, max: 8, step: 1, value: 3, unit: "mol", dec: 0 },
        { id: "nb", label: "Moles B", min: 1, max: 12, step: 1, value: 6, unit: "mol", dec: 0 },
      ],
      presets: [
        { label: "Exact Haber (2:6)", set: { rxn: "nh3", na: 2, nb: 6 } },
        { label: "H₂ Limiting (3:6)", set: { rxn: "nh3", na: 3, nb: 6 } },
        { label: "O₂ Limiting", set: { rxn: "ch4", na: 4, nb: 4 } },
      ],
      tip: "Never compare raw moles directly — compare <b>moles ÷ stoichiometric coefficient</b>. Whichever packet count runs out first caps the product!",
      render(ctx, { w, h, P }, st) {
        const cfg = {
          nh3: { A: "N₂", B: "H₂", P: "NH₃", a: 1, b: 3, p: 2, cA: "#0284c7", cB: "#f59e0b", cP: "#16a34a" },
          h2o: { A: "H₂", B: "O₂", P: "H₂O", a: 2, b: 1, p: 2, cA: "#0284c7", cB: "#e11d48", cP: "#0d9488" },
          ch4: { A: "CH₄", B: "O₂", P: "CO₂", a: 1, b: 2, p: 1, cA: "#7c3aed", cB: "#e11d48", cP: "#16a34a" },
        }[st.params.rxn];
        const na = Math.round(st.params.na), nb = Math.round(st.params.nb);
        const xi = Math.min(na / cfg.a, nb / cfg.b);
        const madeFull = Math.floor(xi * cfg.p + 1e-6);
        const usedAFull = xi * cfg.a, usedBFull = xi * cfg.b;
        const leftA = Math.max(0, na - usedAFull), leftB = Math.max(0, nb - usedBFull);
        const prog = st.running ? clamp((st.t % 4.6) / 2.2, 0, 1) : 1;
        const lr = na / cfg.a < nb / cfg.b ? cfg.A : nb / cfg.b < na / cfg.a ? cfg.B : "Exact Mix";

        // Left: visual particle vessel showing molecules reacting into products
        const vx = 18, vy = 42, vw = w * 0.48, vh = h - 62;
        ctx.save();
        ctx.fillStyle = P.bgAlt;
        ctx.strokeStyle = P.axis;
        ctx.lineWidth = 1.6;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 12); ctx.fill(); ctx.stroke(); }
        else { ctx.fillRect(vx, vy, vw, vh); ctx.strokeRect(vx, vy, vw, vh); }
        ctx.restore();
        draw.label(ctx, "Reaction Chamber (1 dot = 1 mol)", vx + vw / 2, vy - 10, P.muted, 10.5, "center", "600");

        const drawMol = (x, y, col, lbl, r = 10, ring = false) => {
          draw.circle(ctx, x, y, r, col, ring ? P.ink : P.bg, ring ? 1.8 : 1.3);
          draw.label(ctx, lbl, x, y + 3.2, "#fff", 7.8, "center", "700");
        };
        const slotPos = (idx, total, yBand) => {
          const cols = Math.max(3, Math.min(6, Math.ceil(Math.sqrt(total * 1.6))));
          const col = idx % cols, row = Math.floor(idx / cols);
          const gx = vx + 26 + col * ((vw - 52) / Math.max(cols - 1, 1));
          const gy = yBand + row * 28;
          return [gx + Math.sin(st.t * 2 + idx * 1.3) * 3.5, gy + Math.cos(st.t * 1.7 + idx * 1.1) * 3.5];
        };
        const madeNow = Math.round(madeFull * prog);
        const remANow = Math.round(na - usedAFull * prog);
        const remBNow = Math.round(nb - usedBFull * prog);

        // Excess/remaining A top-left, B middle, products bottom
        for (let i = 0; i < remANow; i++) {
          const [px, py] = slotPos(i, na, vy + 24);
          drawMol(px, py, cfg.cA, cfg.A, 10.5, leftA > 0 && prog > 0.9);
        }
        for (let i = 0; i < remBNow; i++) {
          const [px, py] = slotPos(i, nb, vy + vh * 0.38);
          drawMol(px, py, cfg.cB, cfg.B, 10, leftB > 0 && prog > 0.9);
        }
        // Product glow tray
        ctx.save();
        ctx.fillStyle = P.fillGreen;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(vx + 8, vy + vh - 68, vw - 16, 60, 8); ctx.fill(); }
        ctx.restore();
        draw.label(ctx, `Products formed: ${madeNow} mol ${cfg.P}`, vx + vw / 2, vy + vh - 53, P.green, 9.5, "center", "700");
        for (let i = 0; i < madeNow; i++) {
          const px = vx + 28 + (i % 7) * Math.min(34, (vw - 56) / Math.max(Math.min(madeFull, 7) - 1, 1));
          const py = vy + vh - 26 - Math.floor(i / 7) * 20;
          drawMol(px, py, cfg.cP, cfg.P, 11, false);
        }

        // Right: crisp live bars + ratio badges
        const rx = w * 0.54, rw = w * 0.43;
        draw.pill(ctx, `Limiting: ${lr}`, rx + rw / 2, 28, P, lr === "Exact Mix" ? P.green : P.rose, "center");
        draw.label(ctx, `${cfg.A}: ${na}/${cfg.a} = ${fmtNum(na / cfg.a, 1)} sets`, rx + rw / 2, 54, lr === cfg.A ? P.rose : P.muted, 10.5, "center", lr === cfg.A ? "700" : "600");
        draw.label(ctx, `${cfg.B}: ${nb}/${cfg.b} = ${fmtNum(nb / cfg.b, 1)} sets`, rx + rw / 2, 70, lr === cfg.B ? P.rose : P.muted, 10.5, "center", lr === cfg.B ? "700" : "600");
        const mx = Math.max(na, nb, xi * cfg.p, 1);
        draw.bars(ctx, [
          { label: `${cfg.A} left`, frac: (na - usedAFull * prog) / mx, color: lr === cfg.A ? P.rose : cfg.cA, valText: fmtNum(na - usedAFull * prog, 1) },
          { label: `${cfg.B} left`, frac: (nb - usedBFull * prog) / mx, color: lr === cfg.B ? P.rose : cfg.cB, valText: fmtNum(nb - usedBFull * prog, 1) },
          { label: `${cfg.P} made`, frac: (xi * cfg.p * prog) / mx, color: P.green, valText: fmtNum(xi * cfg.p * prog, 1) },
        ], rx + 8, h - 38, rw - 16, h - 134, P);
        st.memo = { cfg, lr, xi, prod: xi * cfg.p, leftA, leftB };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Limiting Reagent", m.lr, m.lr === "Exact Mix" ? "green" : "rose"],
            [`${m.cfg.P} Produced`, `${fmtNum(m.prod, 2)} mol`, "green"],
            ["Excess Remaining", `${fmtNum(Math.max(m.leftA, m.leftB), 2)} mol`, "amber"],
          ],
          formula: `Sets possible = min(${st.params.na}/${m.cfg.a}, ${st.params.nb}/${m.cfg.b}) = <b>${fmtNum(m.xi, 2)}</b>  →  ${m.cfg.P} = <b>${fmtNum(m.prod, 2)} mol</b>`,
        };
      },
    },

    orbital: {
      title: "Hydrogen Orbitals: Radial & Electron Cloud",
      summary: "See the exact dark radial node rings and angular nodal planes right inside the 2D probability cloud beside 4πr²R²(r).",
      animated: false,
      modes: [{ id: "orb", label: "Orbital", value: "2s", options: [["1s", "1s"], ["2s", "2s"], ["2p", "2p"], ["3s", "3s"], ["3p", "3p"], ["3d", "3d"]] }],
      presets: [
        { label: "2s (1 radial ring)", set: { orb: "2s" } },
        { label: "3s (2 radial rings)", set: { orb: "3s" } },
        { label: "3p (1 ring + 1 plane)", set: { orb: "3p" } },
      ],
      tip: "Every <b>zero-crossing</b> on the right curve becomes a <b>dark empty ring</b> in the left cloud! Radial nodes = <b>n − l − 1</b> · Angular nodes = <b>l</b>.",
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
        const nodes = { "1s": [], "2s": [2], "2p": [], "3s": [1.9, 7.1], "3p": [6], "3d": [] }[o];
        // Left: signed phase cross-section cloud (blue = +ψ, rose = −ψ)
        const cx = w * 0.22, cy = h * 0.51, cloudR = Math.min(w * 0.175, h * 0.39);
        const rScale = rMax * 0.72;
        const step = 3;
        for (let dy = -cloudR; dy <= cloudR; dy += step) {
          for (let dx = -cloudR; dx <= cloudR; dx += step) {
            const dist = Math.hypot(dx, dy);
            if (dist > cloudR) continue;
            const r = (dist / cloudR) * rScale;
            const cosT = dist > 0.1 ? dx / dist : 0;
            const angPsi = l === 0 ? 1 : l === 1 ? cosT : (3 * cosT * cosT - 1) * 0.5;
            const psi = R(r) * angPsi;
            const dens = psi * psi;
            const alpha = clamp(Math.pow(dens * (n * n * n * 0.9), 0.52), 0, 0.92);
            if (alpha < 0.03) continue;
            ctx.fillStyle = psi >= 0 ? P.primary : P.rose;
            ctx.globalAlpha = alpha;
            ctx.fillRect(cx + dx, cy + dy, step, step);
          }
        }
        ctx.globalAlpha = 1;
        // Overlay dashed red radial node rings matching graph zeros!
        nodes.forEach((rn) => {
          const radPx = (rn / rScale) * cloudR;
          if (radPx < cloudR) {
            ctx.save(); ctx.strokeStyle = P.warm; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.arc(cx, cy, radPx, 0, TAU); ctx.stroke(); ctx.restore();
          }
        });
        // Angular nodal plane overlays
        if (l === 1) draw.line(ctx, cx, cy - cloudR, cx, cy + cloudR, P.accent, 1.5, [5, 4]);
        if (l === 2) {
          const ang = 54.7 * DEG;
          draw.line(ctx, cx - cloudR * Math.sin(ang), cy - cloudR * Math.cos(ang), cx + cloudR * Math.sin(ang), cy + cloudR * Math.cos(ang), P.accent, 1.3, [4, 4]);
          draw.line(ctx, cx + cloudR * Math.sin(ang), cy - cloudR * Math.cos(ang), cx - cloudR * Math.sin(ang), cy + cloudR * Math.cos(ang), P.accent, 1.3, [4, 4]);
        }
        draw.circle(ctx, cx, cy, 3, P.warm, P.bg, 1);
        draw.label(ctx, `${o} (+ψ blue / −ψ rose)`, cx, h - 14, P.muted, 9.8, "center", "600");

        // Right: radial probability density with shaded lobes & peak marker
        let peak = 0, rPeak = 0;
        for (let r = 0; r <= rMax; r += 0.15) {
          const v = r * r * R(r) ** 2;
          if (v > peak) { peak = v; rPeak = r; }
        }
        const plt = plotArea(ctx, { x: w * 0.40, y: 0, w: w * 0.60, h }, 0, rMax, 0, peak * 1.24, P, { padL: 34, padB: 28 }).grid(rMax / 5, peak / 4).axes("r / a₀", "4πr²R²");
        plt.shade((r) => r * r * R(r) ** 2, P.fillSoft, 0, rMax);
        plt.plot((r) => r * r * R(r) ** 2, P.primary, 2.7, 0, rMax, 240);
        plt.vline(rPeak, P.green, [3, 3], 1.1);
        plt.dot(rPeak, peak, P.green, 4.5, `r_mp=${fmtNum(rPeak, 1)}a₀`, P);
        nodes.forEach((rn) => plt.dot(rn, 0, P.warm, 5.5, `node ${fmtNum(rn, 1)}a₀`, P));
        st.memo = { o, n, l, radN, angN, total: n - 1, rPeak };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Orbital", `${m.o} (n=${m.n}, l=${m.l})`, "accent"],
            ["Radial Rings", String(m.radN), "amber"],
            ["Angular Planes", String(m.angN), "rose"],
            ["Most Prob. r", `${fmtNum(m.rPeak, 1)} a₀`, "green"],
          ],
          formula: `Dashed rings = radial nodes (<b>n−l−1 = ${m.radN}</b>)  |  Planes = <b>l = ${m.angN}</b>  |  Total = <b>${m.total}</b>`,
        };
      },
    },

    enthalpy: {
      title: "Gibbs Free Energy & 4-Quadrant Compass",
      summary: "Shaded green = spontaneous (ΔG < 0). Top-right compass instantly maps all four (ΔH, ΔS) sign combinations.",
      animated: false,
      sliders: [
        { id: "dH", label: "ΔH", min: -120, max: 120, step: 5, value: -60, unit: "kJ", dec: 0 },
        { id: "dS", label: "ΔS", min: -250, max: 250, step: 10, value: -120, unit: "J/K", dec: 0 },
        { id: "T", label: "Temp T", min: 100, max: 1000, step: 25, value: 300, unit: "K", dec: 0 },
      ],
      presets: [
        { label: "Always Spont (−,+)", set: { dH: -60, dS: 100, T: 300 } },
        { label: "Low-T Only (−,−)", set: { dH: -60, dS: -120, T: 300 } },
        { label: "High-T Only (+,+)", set: { dH: 80, dS: 160, T: 650 } },
        { label: "Never Spont (+,−)", set: { dH: 60, dS: -100, T: 400 } },
      ],
      tip: "Trap alert: ΔH is in <b>kJ/mol</b> while ΔS is in <b>J/(K·mol)</b> — divide ΔS by <b>1000</b> before subtracting TΔS!",
      render(ctx, { w, h, P }, st) {
        const { dH, dS, T } = st.params;
        const dG = dH - (T * dS) / 1000;
        const plt = plotArea(ctx, { x: 0, y: 0, w: w * 0.72, h }, 0, 1100, -240, 240, P).grid(200, 80).axes("T (K)", "ΔG (kJ)", 200, 80);
        plt.shade(() => -240, P.fillGreen, 0, 1100, () => 0);
        plt.shade(() => 240, P.fillRose, 0, 1100, () => 0);
        draw.label(ctx, "SPONTANEOUS (ΔG < 0)", plt.px(50), plt.py(-205), P.green, 9.5, "left", "700");
        draw.label(ctx, "NON-SPONTANEOUS (ΔG > 0)", plt.px(50), plt.py(210), P.rose, 9.5, "left", "700");
        plt.plot((t) => dH - (t * dS) / 1000, P.primary, 3, 0, 1080);
        plt.dot(T, dG, dG < 0 ? P.green : P.rose, 6.5, `ΔG=${fmtNum(dG, 1)}`, P);
        const Teq = Math.abs(dS) > 1e-6 ? (dH * 1000) / dS : null;
        if (Teq && Teq > 0 && Teq < 1080) plt.dot(Teq, 0, P.accent, 5.5, `T_eq=${Math.round(Teq)}K`, P);

        // Right: 4-quadrant decision compass
        const qx = w * 0.74, qy = 46, qw = (w * 0.24 - 8) / 2, qh = 68;
        draw.label(ctx, "(ΔH, ΔS) Compass", qx + qw + 4, qy - 12, P.ink, 10.5, "center", "700");
        const activeIdx = dH <= 0 && dS >= 0 ? 0 : dH <= 0 && dS < 0 ? 1 : dH > 0 && dS >= 0 ? 2 : 3;
        const cells = [
          ["− , +", "ALWAYS", P.green],
          ["− , −", "LOW T", P.accent],
          ["+ , +", "HIGH T", P.primary],
          ["+ , −", "NEVER", P.rose],
        ];
        cells.forEach(([sig, lbl, col], i) => {
          const cx = qx + (i % 2) * (qw + 6) + qw / 2;
          const cy = qy + Math.floor(i / 2) * (qh + 6) + qh / 2;
          const act = i === activeIdx;
          draw.rect(ctx, cx, cy, qw, qh, act ? col : P.bgAlt, act ? col : P.soft, 8);
          draw.label(ctx, sig, cx, cy - 8, act ? "#fff" : P.ink, 12, "center", "700");
          draw.label(ctx, lbl, cx, cy + 12, act ? "#fff" : P.muted, 9.5, "center", "700");
        });
        draw.label(ctx, `−TΔS = ${fmtNum(-(T * dS) / 1000, 1)} kJ`, qx + qw + 4, qy + 2 * qh + 34, P.muted, 10.5, "center", "600");
        st.memo = { dH, dS, T, dG, Teq };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["ΔG", `${fmtNum(m.dG, 2)} kJ/mol`, m.dG < 0 ? "green" : "rose"],
            ["Decision", m.dG < 0 ? "Spontaneous" : m.dG > 0 ? "Non-spont." : "Equilibrium", m.dG < 0 ? "green" : "rose"],
            ["Crossover T_eq", m.Teq && m.Teq > 0 ? `${Math.round(m.Teq)} K` : "Never crosses", "amber"],
          ],
          formula: `ΔG = ${m.dH} − (${m.T} × ${fmtNum(m.dS / 1000, 3)}) = <b>${fmtNum(m.dG, 2)} kJ/mol</b>`,
        };
      },
    },

    lechatelier: {
      title: "Le Chatelier Piston & Equilibrium Shift",
      summary: "Slide Pressure P to physically squeeze the piston and watch the gas molecules shift to relieve stress!",
      modes: [{ id: "rxn", label: "System", value: "haber", options: [["haber", "N₂+3H₂ ⇌ 2NH₃ (Exo)"], ["pcl5", "PCl₅ ⇌ PCl₃+Cl₂ (Endo)"]] }],
      sliders: [
        { id: "T", label: "Temp T", min: 300, max: 900, step: 25, value: 500, unit: "K", dec: 0 },
        { id: "P", label: "Pressure", min: 1, max: 20, step: 1, value: 6, unit: "atm", dec: 0 },
      ],
      presets: [
        { label: "High P Haber (NH₃↑)", set: { rxn: "haber", P: 18, T: 350 } },
        { label: "Low P PCl₅ Dissoc.", set: { rxn: "pcl5", P: 1, T: 800 } },
      ],
      tip: "Higher pressure ALWAYS pushes equilibrium toward <b>fewer gas moles</b> (lower n_g). Higher temperature ALWAYS pushes in the <b>endothermic</b> direction.",
      render(ctx, { w, h, P }, st) {
        const isH = st.params.rxn === "haber";
        const { T, P: press } = st.params;
        const K = isH ? Math.exp((500 - T) / 145) * 1.2 : Math.exp((T - 500) / 145) * 1.2;
        const y = isH ? clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(press / 10), 0.08, 0.94)
                      : clamp(0.15 + 0.72 * (K / (K + 1)) * Math.sqrt(5 / press), 0.08, 0.94);

        // Left: animated piston chamber
        const cx = 34, cy = 44, cw = w * 0.42, bot = h - 30;
        const chamberFrac = clamp(1 - (press - 1) / 26, 0.36, 0.92);
        const topY = bot - (bot - cy) * chamberFrac;
        // Gas tint based on temperature
        const hotAlpha = clamp((T - 300) / 700, 0.05, 0.28);
        ctx.fillStyle = isH ? `rgba(2,132,199,${0.08 + hotAlpha * 0.4})` : `rgba(225,29,72,${0.06 + hotAlpha})`;
        ctx.fillRect(cx, topY, cw, bot - topY);
        draw.line(ctx, cx, cy, cx, bot, P.ink, 2.5);
        draw.line(ctx, cx + cw, cy, cx + cw, bot, P.ink, 2.5);
        draw.line(ctx, cx, bot, cx + cw, bot, P.ink, 3);
        // Piston head
        draw.rect(ctx, cx + cw / 2, topY - 7, cw - 2, 14, P.axis, P.ink, 3);
        draw.line(ctx, cx + cw / 2, topY - 14, cx + cw / 2, 18, P.axis, 4);
        draw.pill(ctx, `P = ${press} atm`, cx + cw / 2, topY - 22, P, P.warm, "center");
        // Molecules bouncing proportionally to yield
        const nTot = 18, nProd = Math.round(nTot * y);
        const spd = 0.8 + (T / 500) * 1.4;
        for (let i = 0; i < nTot; i++) {
          const mx = cx + 14 + (((i * 53 + st.t * 48 * spd * (i % 2 ? 1 : -0.8)) % (cw - 28)) + (cw - 28)) % (cw - 28);
          const span = Math.max(24, bot - topY - 24);
          const my = topY + 12 + (((i * 37 + st.t * 36 * spd * (i % 3 ? 1 : -1)) % span) + span) % span;
          const isProd = i < nProd;
          draw.circle(ctx, mx, my, isProd ? 6.5 : 4.5, isProd ? P.green : P.accent, P.bg, 1);
        }
        draw.label(ctx, "Green = Products  ·  Amber = Reactants", cx + cw / 2, h - 10, P.muted, 9.5, "center", "600");

        // Right: shift explanation & yield bars
        const rx = w * 0.52, rw = w * 0.44;
        const shiftDir = y > 0.55 ? "→ Shifts FORWARD" : y < 0.45 ? "← Shifts BACKWARD" : "⇌ Balanced";
        draw.pill(ctx, shiftDir, rx + rw / 2, 28, P, y > 0.55 ? P.green : y < 0.45 ? P.rose : P.accent, "center");
        draw.label(ctx, isH ? "4 mol gas ⇌ 2 mol gas (ΔH < 0)" : "1 mol gas ⇌ 2 mol gas (ΔH > 0)", rx + rw / 2, 52, P.muted, 10.5, "center", "600");
        draw.bars(ctx, [
          { label: "Reactants", frac: 1 - y, color: P.accent, valText: `${fmtNum((1 - y) * 100, 1)}%` },
          { label: "Products", frac: y, color: P.green, valText: `${fmtNum(y * 100, 1)}%` },
        ], rx + 10, h - 42, rw - 20, h - 114, P);
        st.memo = { y: y * 100, K, isH, shiftDir };
      },
      readout(st) {
        return {
          metrics: [["Product Yield", `${fmtNum(st.memo.y, 1)}%`, "green"], ["K_eq(T)", fmtNum(st.memo.K, 2), "accent"], ["Response", st.memo.shiftDir, "amber"]],
          formula: st.memo.isH ? `K_p depends <b>only on T</b> · High P squeezes 4 mol → 2 mol NH₃` : `Low P favors 1 mol PCl₅ → 2 mol (PCl₃ + Cl₂)`,
        };
      },
    },

    titration: {
      title: "Acid–Base Titration & Live Flask Color",
      summary: "Watch the conical flask indicator literally change color as you drip NaOH from the burette along the pH curve!",
      animated: false,
      modes: [
        { id: "typ", label: "System", value: "wa", options: [["sa", "Strong Acid + NaOH"], ["wa", "Weak Acid + NaOH"]] },
        { id: "ind", label: "Indicator", value: "ph", options: [["ph", "Phenolphthalein (8.3–10)"], ["mo", "Methyl Orange (3.1–4.4)"]] },
      ],
      sliders: [
        { id: "V", label: "Base V", min: 0, max: 50, step: 0.5, value: 12.5, unit: "mL", dec: 1 },
        { id: "pka", label: "pK_a", min: 3.0, max: 6.5, step: 0.1, value: 4.76, dec: 2 },
      ],
      presets: [
        { label: "Buffer (pH = pKₐ)", set: { typ: "wa", ind: "ph", V: 12.5, pka: 4.76 } },
        { label: "Equivalence (Pink!)", set: { typ: "wa", ind: "ph", V: 25, pka: 4.76 } },
        { label: "Wrong Indicator!", set: { typ: "wa", ind: "mo", V: 25, pka: 4.76 } },
      ],
      tip: "Try the <b>Wrong Indicator!</b> preset — Methyl Orange turns yellow far too early (pH 4.4) inside the buffer zone of weak acid titration!",
      render(ctx, { w, h, P }, st) {
        const { typ, ind, V, pka } = st.params;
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
        const curPH = pHAt(V);
        const flaskColor = ind === "ph"
          ? (curPH < 8.2 ? "rgba(226,232,240,0.45)" : curPH < 9.8 ? `rgba(236,72,153,${0.2 + (curPH - 8.2) * 0.45})` : "rgba(219,39,119,0.88)")
          : (curPH < 3.1 ? "rgba(225,29,72,0.85)" : curPH < 4.4 ? "rgba(249,115,22,0.85)" : "rgba(234,179,8,0.85)");

        // Left: animated Burette + Flask
        const fx = w * 0.14;
        draw.rect(ctx, fx, 68, 18, 92, P.bgAlt, P.axis, 3);
        const fillH = clamp((1 - V / 50) * 84, 4, 84);
        draw.rect(ctx, fx, 110 - fillH / 2, 14, fillH, P.fillSoft, null, 2);
        if (V > 0 && V < 50) draw.circle(ctx, fx, 134, 3, P.primary);
        draw.label(ctx, `${fmtNum(V, 1)} mL`, fx, 16, P.primary, 10, "center", "700");
        // Conical flask
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(fx - 14, 150); ctx.lineTo(fx + 14, 150); ctx.lineTo(fx + 46, h - 42); ctx.lineTo(fx - 46, h - 42); ctx.closePath();
        ctx.fillStyle = P.bgAlt; ctx.fill();
        ctx.strokeStyle = P.axis; ctx.lineWidth = 2; ctx.stroke();
        ctx.clip();
        const liqY = h - 42 - clamp(46 + V * 0.9, 46, 92);
        ctx.fillStyle = flaskColor;
        ctx.fillRect(fx - 52, liqY, 104, h);
        ctx.restore();
        draw.label(ctx, `pH = ${fmtNum(curPH, 2)}`, fx, h - 22, P.ink, 11.5, "center", "700");

        // Right: pH curve with buffer shading & indicator band
        const plt = plotArea(ctx, { x: w * 0.28, y: 0, w: w * 0.72, h }, 0, 50, 0, 14, P, { padL: 38, padB: 28 }).grid(10, 2).axes("V_NaOH (mL)", "pH", 10, 2);
        if (typ === "wa") {
          plt.shade(() => pka + 1, P.fillGreen, 2, 23, () => pka - 1);
          draw.label(ctx, "Buffer Zone (pKₐ±1)", plt.px(12.5), plt.py(pka + 1.35), P.green, 9, "center", "700");
        }
        plt.shade(() => (ind === "ph" ? 10 : 4.4), ind === "ph" ? P.fillRose : P.fillWarm, 0, 50, () => (ind === "ph" ? 8.3 : 3.1));
        plt.plot(pHAt, P.primary, 2.8, 0, 50, 260);
        plt.dot(V, curPH, P.warm, 6.5, `pH ${fmtNum(curPH, 2)}`, P);
        plt.dot(25, pHAt(25), P.rose, 5, Math.abs(V - 25) > 2.2 ? "Eq" : null, P);
        if (typ === "wa") plt.dot(12.5, pka, P.green, 5, Math.abs(V - 12.5) > 2.2 ? "pH=pKₐ" : null, P);
        st.memo = { V, pH: curPH, eqPH: pHAt(25), typ, ind };
      },
      readout(st) {
        const m = st.memo;
        const match = m.typ === "sa" || m.ind === "ph";
        return {
          metrics: [
            ["Current pH", fmtNum(m.pH, 2), "accent"],
            ["Eq. Point pH", fmtNum(m.eqPH, 2), "rose"],
            ["Indicator Fit", match ? "✓ Accurate" : "⚠ Early Endpoint!", match ? "green" : "rose"],
          ],
          formula: m.typ === "wa" ? `Buffer: pH = pKₐ + log([Salt]/[Acid]) = <b>${fmtNum(m.pH, 2)}</b>` : `Strong + Strong equivalence = <b>pH 7.00</b>`,
        };
      },
    },

    raoult: {
      title: "Raoult's Law & Intermolecular Forces",
      summary: "See why weaker A–B attraction pushes vapour pressure UP (+ deviation / min-boiling azeotrope) and stronger pulls it DOWN.",
      animated: false,
      modes: [{ id: "dev", label: "Solution", value: "ideal", options: [["ideal", "Ideal"], ["pos", "+ Deviation"], ["neg", "− Deviation"]] }],
      sliders: [
        { id: "xA", label: "Mole frac x_A", min: 0, max: 1, step: 0.05, value: 0.4, dec: 2 },
        { id: "pA0", label: "P°_A", min: 200, max: 800, step: 25, value: 600, unit: "mmHg", dec: 0 },
        { id: "pB0", label: "P°_B", min: 100, max: 600, step: 25, value: 300, unit: "mmHg", dec: 0 },
      ],
      tip: "Memory hook: <b>Weaker A–B → molecules escape MORE → P_tot ↑ (+dev) → ΔH_mix &gt; 0, ΔV_mix &gt; 0</b>. Opposite for − deviation!",
      render(ctx, { w, h, P }, st) {
        const { dev, xA, pA0, pB0 } = st.params;
        const k = dev === "pos" ? 0.42 : dev === "neg" ? -0.42 : 0;
        const pMax = Math.max(pA0, pB0) * 1.3;
        const fA = (x) => x * pA0 * (1 + k * (1 - x));
        const fB = (x) => (1 - x) * pB0 * (1 + k * x);

        // Left: microscopic A–B bond visualization
        const mx = w * 0.14;
        draw.label(ctx, "A–B Attraction", mx, 34, P.ink, 11, "center", "700");
        draw.circle(ctx, mx - 30, 92, 16, P.primary, P.bg, 2);
        draw.label(ctx, "A", mx - 30, 96, "#fff", 12, "center", "700");
        draw.circle(ctx, mx + 30, 92, 16, P.rose, P.bg, 2);
        draw.label(ctx, "B", mx + 30, 96, "#fff", 12, "center", "700");
        if (dev === "pos") draw.line(ctx, mx - 14, 92, mx + 14, 92, P.warm, 1.5, [3, 4]);
        else if (dev === "neg") { draw.line(ctx, mx - 14, 88, mx + 14, 88, P.green, 3); draw.line(ctx, mx - 14, 96, mx + 14, 96, P.green, 3); }
        else draw.line(ctx, mx - 14, 92, mx + 14, 92, P.axis, 2.2);
        const tag = dev === "pos" ? "Weak → Escapes!" : dev === "neg" ? "Strong → Trapped!" : "Matches A–A / B–B";
        draw.pill(ctx, tag, mx, 140, P, dev === "pos" ? P.warm : dev === "neg" ? P.green : P.muted, "center");
        draw.label(ctx, dev === "pos" ? "ΔH > 0, ΔV > 0" : dev === "neg" ? "ΔH < 0, ΔV < 0" : "ΔH = 0, ΔV = 0", mx, 174, P.muted, 10.5, "center", "600");
        draw.label(ctx, dev === "pos" ? "Min-boil azeotrope" : dev === "neg" ? "Max-boil azeotrope" : "No azeotrope", mx, 194, P.muted, 10, "center", "600");

        // Right: P-x diagram
        const plt = plotArea(ctx, { x: w * 0.28, y: 0, w: w * 0.72, h }, 0, 1, 0, pMax, P).grid(0.2, pMax / 5).axes("x_A", "P (mmHg)", 0.2);
        plt.plot((x) => x * pA0 + (1 - x) * pB0, P.soft, 1.6, 0, 1, 100, [4, 4]);
        plt.plot(fA, P.primary, 2, 0, 1);
        plt.plot(fB, P.rose, 2, 0, 1);
        plt.plot((x) => fA(x) + fB(x), P.warm, 3, 0, 1);
        const pt = fA(xA) + fB(xA);
        plt.dot(xA, pt, P.green, 6, `P=${Math.round(pt)}`, P);
        st.memo = { pA: fA(xA), pB: fB(xA), pt, yA: fA(xA) / Math.max(pt, 1e-6) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["P_total", `${fmtNum(m.pt, 1)} mmHg`, "accent"], ["Vapour y_A", fmtNum(m.yA, 2), "green"]],
          formula: `P_tot = P_A + P_B = ${fmtNum(m.pA, 0)} + ${fmtNum(m.pB, 0)} = <b>${fmtNum(m.pt, 1)} mmHg</b>  (dashed = ideal Raoult)`,
        };
      },
    },

    galvanic: {
      title: "Galvanic Cell, Ion Flow & Nernst Plot",
      summary: "Watch the Zn anode dissolve, Cu cathode plate thicker, salt-bridge ions migrate, AND your live position on the Nernst curve!",
      modes: [{ id: "cell", label: "Cell", value: "daniell", options: [["daniell", "Zn | Zn²⁺ || Cu²⁺ | Cu (1.10 V)"], ["feag", "Fe | Fe²⁺ || Ag⁺ | Ag (1.24 V)"]] }],
      sliders: [
        { id: "ca", label: "[Anode Ion]", min: 0.01, max: 2.0, step: 0.05, value: 0.1, unit: "M", dec: 2 },
        { id: "cc", label: "[Cathode Ion]", min: 0.01, max: 2.0, step: 0.05, value: 1.0, unit: "M", dec: 2 },
      ],
      presets: [
        { label: "Standard (1 M / 1 M)", set: { ca: 1.0, cc: 1.0 } },
        { label: "Boosted (+0.059 V)", set: { ca: 0.01, cc: 1.0 } },
      ],
      tip: "LOAN rule: <b>L</b>eft · <b>O</b>xidation · <b>A</b>node · <b>N</b>egative. Lowering product [Anode Ion] pushes Q &lt; 1, boosting E_cell above E°!",
      render(ctx, { w, h, P }, st) {
        const isD = st.params.cell === "daniell";
        const { ca, cc } = st.params;
        const E0 = isD ? 1.10 : 1.24, n = 2;
        const Q = isD ? ca / cc : ca / (cc * cc);
        const logQ = Math.log10(Math.max(Q, 1e-6));
        const E = E0 - (0.0591 / n) * logQ;

        // Left: animated cell with dissolving anode & plating cathode
        const bW = w * 0.21, bH = h * 0.50, yB = h * 0.36, lx = 22, rx = lx + bW + 34;
        ctx.fillStyle = P.fillWarm; ctx.fillRect(lx, yB + 18, bW, bH - 18);
        ctx.fillStyle = P.fillSoft; ctx.fillRect(rx, yB + 18, bW, bH - 18);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.6;
        ctx.strokeRect(lx, yB, bW, bH); ctx.strokeRect(rx, yB, bW, bH);
        const wear = (Math.sin(st.t * 0.7) * 0.5 + 0.5) * 6;
        draw.rect(ctx, lx + bW / 2, yB + bH * 0.45, Math.max(12, 22 - wear), bH * 0.72, "#64748b", P.ink, 4, 0, isD ? "Zn" : "Fe");
        draw.rect(ctx, rx + bW / 2, yB + bH * 0.45, 22 + wear, bH * 0.72, "#c8643a", P.ink, 4, 0, isD ? "Cu" : "Ag");
        // Salt bridge
        ctx.save(); ctx.strokeStyle = P.violet; ctx.globalAlpha = 0.35; ctx.lineWidth = 12; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(lx + bW * 0.76, yB + 36); ctx.lineTo(lx + bW * 0.76, yB - 18);
        ctx.lineTo(rx + bW * 0.24, yB - 18); ctx.lineTo(rx + bW * 0.24, yB + 36); ctx.stroke(); ctx.restore();
        draw.label(ctx, "NO₃⁻ ←  K⁺ →", (lx + bW + rx) / 2, yB - 14, P.violet, 8.8, "center", "700");
        // Wire + e⁻ stream
        draw.line(ctx, lx + bW / 2, yB - 2, lx + bW / 2, 34, P.primary, 2.2);
        draw.line(ctx, lx + bW / 2, 34, rx + bW / 2, 34, P.primary, 2.2);
        draw.line(ctx, rx + bW / 2, 34, rx + bW / 2, yB - 2, P.primary, 2.2);
        for (let k = 0; k < 3; k++) {
          const ex = lx + bW / 2 + (((st.t * 0.45 + k / 3) % 1)) * (rx - lx);
          draw.circle(ctx, ex, 34, 4.2, P.warm, P.bg, 1);
        }
        draw.pill(ctx, `V = ${fmtNum(E, 3)} V`, (lx + bW + rx) / 2, 36, P, E > 0 ? P.green : P.rose, "center");
        draw.label(ctx, "Anode (−) dissolves", lx + bW / 2, yB + bH + 16, P.muted, 9.2, "center", "600");
        draw.label(ctx, "Cathode (+) plates", rx + bW / 2, yB + bH + 16, P.muted, 9.2, "center", "600");

        // Right: live Nernst curve E vs log Q
        const plt = plotArea(ctx, { x: w * 0.56, y: 0, w: w * 0.44, h }, -3, 3, E0 - 0.14, E0 + 0.14, P, { padL: 44, padB: 28 }).grid(1, 0.05).axes("log Q", "E (V)", 1);
        plt.plot((lq) => E0 - (0.0591 / n) * lq, P.primary, 2.6, -3, 3);
        plt.dot(0, E0, P.accent, 4.5, "E°", P);
        plt.dot(clamp(logQ, -2.9, 2.9), E, E >= E0 ? P.green : P.rose, 6, `${fmtNum(E, 3)}V`, P);
        st.memo = { E0, E, Q, dG: -n * 96.485 * E };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["E_cell", `${fmtNum(m.E, 3)} V`, m.E > 0 ? "green" : "rose"], ["Q", fmtNum(m.Q, 3)], ["ΔG = −nFE", `${fmtNum(m.dG, 1)} kJ/mol`, "amber"]],
          formula: `E = ${fmtNum(m.E0, 2)} − (0.0591/2)·log(${fmtNum(m.Q, 3)}) = <b>${fmtNum(m.E, 3)} V</b>`,
        };
      },
    },

    kinetics: {
      title: "Reaction Order & Arrhenius Barrier",
      summary: "See equal half-life arcs for 1st-order decay, or watch a catalyst drop the activation threshold across the Boltzmann energy curve!",
      animated: false,
      modes: [
        { id: "view", label: "View", value: "ord", options: [["ord", "Order & Half-life"], ["arr", "Arrhenius + Boltzmann"]] },
        { id: "ord", label: "Order", value: "1", options: [["0", "0th"], ["1", "1st"], ["2", "2nd"]] },
      ],
      sliders: [
        { id: "A0", label: "[A]₀", min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: "M", dec: 1 },
        { id: "k", label: "Rate k", min: 0.1, max: 1.5, step: 0.05, value: 0.4, dec: 2 },
      ],
      tip: "Look at the horizontal half-life ticks in 1st order: <b>100% → 50% → 25% → 12.5%</b> takes the <b>EXACT same time</b> each step!",
      render(ctx, { w, h, P }, st) {
        if (st.params.view === "ord") {
          const ord = +st.params.ord, { A0, k } = st.params;
          const f = (t) => ord === 0 ? Math.max(0, A0 - k * t) : ord === 1 ? A0 * Math.exp(-k * t) : A0 / (1 + k * A0 * t);
          const tHalf1 = ord === 0 ? A0 / (2 * k) : ord === 1 ? Math.LN2 / k : 1 / (k * A0);
          const tHalf2 = ord === 0 ? tHalf1 * 1.5 : ord === 1 ? tHalf1 * 2 : tHalf1 * 3;
          const tMax = Math.max(6, tHalf2 * 1.25);
          const plt = plotArea(ctx, { w, h }, 0, tMax, 0, A0 * 1.15, P).grid(tMax / 6, A0 / 4).axes("t (s)", "[A] (M)");
          plt.plot(f, P.primary, 2.8);
          plt.vline(tHalf1, P.green, [4, 4]);
          plt.dot(tHalf1, A0 / 2, P.green, 5.5, `1st t½=${fmtNum(tHalf1, 2)}s`, P);
          if (tHalf2 < tMax) {
            plt.vline(tHalf2, P.warm, [4, 4]);
            plt.dot(tHalf2, A0 / 4, P.warm, 5.5, `2nd t½`, P);
          }
          st.memo = { view: "ord", ord, th: tHalf1, eq: ord === 0 ? "[A]₀/(2k)" : ord === 1 ? "0.693/k" : "1/(k[A]₀)", ratio: (tHalf2 - tHalf1) / tHalf1 };
        } else {
          const Ea = 58 - st.params.k * 20;
          // Left: Energy profile
          const f0 = (t) => 62 * Math.exp(-(((t - 0.5) ** 2) / 0.035)) + 16 * (1 - t);
          const fCat = (t) => Ea * Math.exp(-(((t - 0.5) ** 2) / 0.04)) + 16 * (1 - t);
          const pltL = plotArea(ctx, { x: 0, y: 0, w: w * 0.52, h }, 0, 1, 0, 84, P, { padL: 38 }).grid(0.25, 20).axes("Progress", "E (kJ)");
          pltL.plot(f0, P.rose, 2.2, 0, 1, 140, [5, 4]);
          pltL.plot(fCat, P.green, 2.8);
          draw.pill(ctx, "No Catalyst", pltL.px(0.5), pltL.py(69), P, P.rose, "center");
          draw.pill(ctx, `Catalyst (${fmtNum(Ea, 0)} kJ)`, pltL.px(0.5), pltL.py(Ea + 9), P, P.green, "center");
          // Right: Boltzmann distribution showing extra molecules crossing E_a!
          const dist = (E) => 1.8 * E * Math.exp(-E / 1.4);
          const pltR = plotArea(ctx, { x: w * 0.52, y: 0, w: w * 0.48, h }, 0, 9, 0, 1.1, P, { padL: 34 }).grid(2, 0.25).axes("KE", "Molecules");
          const th0 = 5.4, thC = clamp(5.4 - st.params.k * 1.4, 2.4, 5.1);
          pltR.shade(dist, P.fillGreen, thC, 9);
          pltR.shade(dist, P.fillRose, th0, 9);
          pltR.plot(dist, P.primary, 2.5);
          pltR.vline(thC, P.green, [3, 3]); pltR.vline(th0, P.rose, [3, 3]);
          draw.label(ctx, "E_a'", pltR.px(thC) - 4, 28, P.green, 10, "right", "700");
          draw.label(ctx, "E_a", pltR.px(th0) + 4, 28, P.rose, 10, "left", "700");
          st.memo = { view: "arr", Ea };
        }
      },
      readout(st) {
        return st.memo.view === "ord"
          ? { metrics: [["Order", String(st.memo.ord)], ["1st t½", `${fmtNum(st.memo.th, 2)} s`, "green"], ["Next t½ Ratio", `${fmtNum(st.memo.ratio, 2)}×`, "amber"]], formula: `t₁/₂ = ${st.memo.eq}  |  <b>0th: halves · 1st: constant · 2nd: doubles!</b>` }
          : { metrics: [["Catalysed E_a'", `${fmtNum(st.memo.Ea, 1)} kJ`, "green"]], formula: `Green shaded area = <b>extra successful collisions</b> when catalyst lowers E_a!` };
      },
    },

    periodic: {
      title: "Periodic Trends & Orbital-Box Anomalies",
      summary: "Literally see WHY Be > B and N > O in ionisation energy using the mini electron-box diagrams!",
      animated: false,
      modes: [
        { id: "prop", label: "Property", value: "ie", options: [["ie", "IE₁ (kJ/mol)"], ["rad", "Radius (pm)"], ["en", "Pauling EN"]] },
        { id: "per", label: "Period", value: "2", options: [["2", "Period 2"], ["3", "Period 3"]] },
      ],
      tip: "Period 2 IE₁ order: <b>Li &lt; B &lt; Be &lt; C &lt; O &lt; N &lt; F &lt; Ne</b>. Full 2s² shields 2p¹; half-filled 2p³ resists pairing repulsion!",
      render(ctx, { w, h, P }, st) {
        const isP2 = st.params.per === "2";
        const els = isP2 ? ["Li", "Be", "B", "C", "N", "O", "F", "Ne"] : ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
        const vals = {
          ie: isP2 ? [520, 899, 801, 1086, 1402, 1314, 1681, 2081] : [496, 738, 578, 786, 1012, 1000, 1251, 1521],
          rad: isP2 ? [128, 96, 84, 76, 71, 66, 57, 58] : [166, 141, 121, 111, 107, 105, 102, 106],
          en: isP2 ? [0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0] : [0.93, 1.31, 1.61, 1.9, 2.19, 2.58, 3.16, 0],
        }[st.params.prop];
        const yMax = Math.max(...vals) * 1.24;
        const rightSplit = st.params.prop === "ie" ? 0.68 : 1.0;
        const plt = plotArea(ctx, { x: 0, y: 0, w: w * rightSplit, h }, -0.5, 7.5, 0, yMax, P).grid(1, yMax / 4).axes("Element", st.params.prop.toUpperCase());
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        vals.forEach((v, i) => { i ? ctx.lineTo(plt.px(i), plt.py(v)) : ctx.moveTo(plt.px(i), plt.py(v)); });
        ctx.stroke(); ctx.restore();
        vals.forEach((v, i) => {
          const anom = st.params.prop === "ie" && (i === 1 || i === 4);
          plt.dot(i, v, anom ? P.warm : P.primary, anom ? 6.5 : 4.5, els[i], anom ? P : null);
        });
        if (st.params.prop === "ie") {
          const bx = w * 0.70, bw = w * 0.28;
          draw.rect(ctx, bx + bw / 2, h * 0.30, bw, 82, P.bgAlt, P.warm, 10);
          draw.label(ctx, isP2 ? "Why Be > B?" : "Why Mg > Al?", bx + bw / 2, h * 0.30 - 22, P.warm, 10.5, "center", "700");
          draw.label(ctx, isP2 ? "Be: [↑↓] 2s²  (stable!)" : "Mg: [↑↓] 3s²  (stable!)", bx + bw / 2, h * 0.30 + 2, P.ink, 10, "center", "600");
          draw.label(ctx, isP2 ? "B:  [↑↓] [↑] 2p¹ (easy)" : "Al: [↑↓] [↑] 3p¹ (easy)", bx + bw / 2, h * 0.30 + 20, P.muted, 10, "center", "600");

          draw.rect(ctx, bx + bw / 2, h * 0.70, bw, 82, P.bgAlt, P.primary, 10);
          draw.label(ctx, isP2 ? "Why N > O?" : "Why P > S?", bx + bw / 2, h * 0.70 - 22, P.primary, 10.5, "center", "700");
          draw.label(ctx, isP2 ? "N: [↑][↑][↑] (half-full)" : "P: [↑][↑][↑] (half-full)", bx + bw / 2, h * 0.70 + 2, P.ink, 10, "center", "600");
          draw.label(ctx, isP2 ? "O: [↑↓][↑][↑] (repels!)" : "S: [↑↓][↑][↑] (repels!)", bx + bw / 2, h * 0.70 + 20, P.muted, 10, "center", "600");
        }
        st.memo = { prop: st.params.prop, per: st.params.per };
      },
      readout(st) {
        return {
          formula: st.memo.prop === "ie"
            ? (st.memo.per === "2" ? `Anomalies: <b>Be (899) &gt; B (801)</b> &amp; <b>N (1402) &gt; O (1314)</b>` : `Anomalies: <b>Mg (738) &gt; Al (578)</b> &amp; <b>P (1012) &gt; S (1000)</b>`)
            : st.memo.prop === "rad" ? `Radius shrinks left → right as effective nuclear charge Z_eff rises` : `Pauling EN peaks at <b>F (3.98)</b>`,
        };
      },
    },

    vsepr: {
      title: "VSEPR 3D Geometry & Net Dipole Vector",
      summary: "Drag to orbit in 3D! See lone-pair repulsion bubbles and the bold Net Dipole vector (μ = 0 cancels vs μ ≠ 0!).",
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
      tip: "In <b>sp³d</b>, lone pairs ALWAYS sit <b>equatorially</b> (120° away) to avoid 90° clashes — that's why SF₄ is see-saw &amp; ClF₃ is T-shaped!",
      setup(st) { st.memo.rx = 0.36; st.memo.ry = 0.55; },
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
          becl2: { name: "Linear", hyb: "sp", ang: "180°", lp: 0, polar: "Non-polar (μ = 0)", dip: null, pts: [[1,0,0], [-1,0,0]] },
          bf3:   { name: "Trigonal planar", hyb: "sp²", ang: "120°", lp: 0, polar: "Non-polar (μ = 0)", dip: null, pts: [[1,0,0], [-0.5,0.866,0], [-0.5,-0.866,0]] },
          ch4:   { name: "Tetrahedral", hyb: "sp³", ang: "109.5°", lp: 0, polar: "Non-polar (μ = 0)", dip: null, pts: [[0,1,0], [0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]] },
          nh3:   { name: "Trigonal pyramidal", hyb: "sp³", ang: "107°", lp: 1, polar: "Polar (μ > 0)", dip: [0, 1.15, 0], pts: [[0.94,-0.33,0], [-0.47,-0.33,0.816], [-0.47,-0.33,-0.816]], lps: [[0,0.92,0]] },
          h2o:   { name: "Bent / V-shape", hyb: "sp³", ang: "104.5°", lp: 2, polar: "Polar (μ > 0)", dip: [0, 1.15, 0], pts: [[0.86,-0.45,0], [-0.86,-0.45,0]], lps: [[0,0.72,0.58], [0,0.72,-0.58]] },
          sf4:   { name: "See-saw", hyb: "sp³d", ang: "89° / 101°", lp: 1, polar: "Polar (μ > 0)", dip: [-1.15, 0, 0], pts: [[0,1,0], [0,-1,0], [-0.5,0,0.866], [-0.5,0,-0.866]], lps: [[1,0,0]] },
          clf3:  { name: "T-shaped", hyb: "sp³d", ang: "87.5°", lp: 2, polar: "Polar (μ > 0)", dip: [1.15, 0, 0], pts: [[0,1,0], [0,-1,0], [1,0,0]], lps: [[-0.5,0,0.866], [-0.5,0,-0.866]] },
          pcl5:  { name: "Trigonal bipyramidal", hyb: "sp³d", ang: "90° / 120°", lp: 0, polar: "Non-polar (μ = 0)", dip: null, pts: [[0,1,0], [0,-1,0], [1,0,0], [-0.5,0,0.866], [-0.5,0,-0.866]] },
          sf6:   { name: "Octahedral", hyb: "sp³d²", ang: "90°", lp: 0, polar: "Non-polar (μ = 0)", dip: null, pts: [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]] },
        }[st.params.mol];
        const rx = st.memo.rx ?? 0.36;
        const ry = (st.memo.ry ?? 0.55) + (st.running ? st.t * 0.55 : 0);
        const cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.32;
        const list = cfg.pts.map((p) => ({ p: draw.project3D(p, rx, ry, cx, cy, sc), lp: false }))
          .concat((cfg.lps || []).map((p) => ({ p: draw.project3D(p, rx, ry, cx, cy, sc), lp: true })));
        list.sort((a, b) => a.p[2] - b.p[2]);
        list.forEach((it) => {
          const [px, py, z] = it.p;
          if (it.lp) {
            draw.glow(ctx, px, py, 24, P.accent, 0.25);
            draw.line(ctx, cx, cy, px, py, P.accent, 1.8, [4, 4]);
            draw.circle(ctx, px, py, 12, P.fillWarm, P.accent, 1.8);
            draw.label(ctx, "LP", px, py + 3.5, P.accent, 9, "center", "700");
          } else {
            draw.line(ctx, cx, cy, px, py, P.primary, 3.4);
            draw.circle(ctx, px, py, 12.5 + z * 2.5, P.primary, P.bg, 1.8);
          }
        });
        if (cfg.dip) {
          const dp = draw.project3D(cfg.dip, rx, ry, cx, cy, sc * 1.15);
          draw.arrow(ctx, cx, cy, dp[0], dp[1], P.rose, 2.8, "net μ");
        } else {
          draw.pill(ctx, "Dipoles cancel → μ = 0", 16, 26, P, P.green, "left");
        }
        draw.circle(ctx, cx, cy, 17, P.warm, P.bg, 2.2);
        st.memo.cfg = cfg;
      },
      readout(st) {
        const c = st.memo.cfg || { name: "Tetrahedral", hyb: "sp³", ang: "109.5°", lp: 0, polar: "Non-polar (μ = 0)" };
        return {
          metrics: [
            ["Shape", c.name, "accent"],
            ["Hybridisation", c.hyb],
            ["Bond Angle", c.ang, "amber"],
            ["Dipole", c.polar, c.dip ? "rose" : "green"],
          ],
          formula: `LP–LP &gt; LP–BP &gt; BP–BP  →  <b>${c.lp} lone pair${c.lp === 1 ? "" : "s"}</b> compresses angle to <b>${c.ang}</b>`,
        };
      },
    },

    cft: {
      title: "Crystal Field Splitting (Octahedral)",
      summary: "Watch the 5 degenerate d-orbitals split around the barycenter into t₂g (−0.4Δ_o) and e_g (+0.6Δ_o) with live complex color!",
      animated: false,
      modes: [{ id: "fld", label: "Ligand Field", value: "weak", options: [["weak", "Weak Field (Δ_o < P)"], ["strong", "Strong Field (Δ_o > P)"]] }],
      sliders: [{ id: "dn", label: "d-electrons", min: 1, max: 10, step: 1, value: 6, dec: 0 }],
      presets: [
        { label: "d⁶ Strong (μ=0)", set: { fld: "strong", dn: 6 } },
        { label: "d⁶ Weak (μ=4.9)", set: { fld: "weak", dn: 6 } },
      ],
      tip: "Spectrochemical shortcut: <b>F⁻, Cl⁻, H₂O</b> = weak field (high spin) · <b>NH₃, CN⁻, CO</b> = strong field (low spin). Pairing beats promotion iff <b>Δ_o &gt; P</b>!",
      render(ctx, { w, h, P }, st) {
        const isStrong = st.params.fld === "strong", dn = st.params.dn;
        let t2g = [0, 0, 0], eg = [0, 0], rem = dn;
        const fill = (arr) => { for (let i = 0; i < arr.length && rem > 0; i++) { arr[i]++; rem--; } };
        if (!isStrong) { fill(t2g); fill(eg); fill(t2g); fill(eg); }
        else { fill(t2g); fill(t2g); fill(eg); fill(eg); }
        const nT = t2g.reduce((a, b) => a + b, 0), nE = eg.reduce((a, b) => a + b, 0);
        const unp = t2g.filter((v) => v === 1).length + eg.filter((v) => v === 1).length;
        const cfse = -0.4 * nT + 0.6 * nE;
        const y0 = h * 0.52, yEg = y0 - (isStrong ? 74 : 42), yT2 = y0 + (isStrong ? 48 : 28);
        // Barycenter dashed line spanning across
        draw.line(ctx, 36, y0, w - 24, y0, P.soft, 1.3, [5, 4]);
        draw.line(ctx, 42, y0, 128, y0, P.axis, 2);
        draw.label(ctx, "Free ion d", 85, y0 - 10, P.muted, 10.5, "center", "600");
        // Splitting bracket
        draw.line(ctx, w * 0.34, yEg, w * 0.34, yT2, P.warm, 1.8);
        draw.pill(ctx, isStrong ? "Δ_o > P" : "Δ_o < P", w * 0.34, y0, P, P.warm, "center");

        const orb = (ox, oy, occ, col) => {
          draw.line(ctx, ox - 20, oy, ox + 20, oy, col, 2.8);
          if (occ >= 1) draw.arrow(ctx, ox - 7, oy + 13, ox - 7, oy - 13, P.primary, 2);
          if (occ >= 2) draw.arrow(ctx, ox + 7, oy - 13, ox + 7, oy + 13, P.warm, 2);
        };
        [w * 0.52, w * 0.67].forEach((ox, i) => orb(ox, yEg, eg[i], P.rose));
        [w * 0.45, w * 0.59, w * 0.73].forEach((ox, i) => orb(ox, yT2, t2g[i], P.green));
        draw.label(ctx, "e_g (+0.6 Δ_o)", w * 0.85, yEg + 4, P.rose, 10.5, "left", "700");
        draw.label(ctx, "t₂g (−0.4 Δ_o)", w * 0.85, yT2 + 4, P.green, 10.5, "left", "700");

        const colorMap = {
          1: ["#9333ea", "Violet (Ti³⁺)"], 2: ["#22c55e", "Green (V³⁺)"],
          3: ["#4338ca", "Blue-Violet (Cr³⁺)"], 4: ["#0284c7", "Sky Blue"],
          5: ["#f472b6", "Pale Pink (Mn²⁺)"], 6: ["#4ade80", "Pale Green (Fe²⁺)"],
          7: ["#fb7185", "Pink (Co²⁺)"], 8: ["#10b981", "Green (Ni²⁺)"],
          9: ["#0ea5e9", "Deep Blue (Cu²⁺)"], 10: ["transparent", "Colourless (d¹⁰)"],
        };
        const [swCol, swLbl] = isStrong && dn === 6 ? ["#eab308", "Yellow (low-spin d⁶)"] : colorMap[dn];
        draw.circle(ctx, 85, y0 + 54, 16, swCol, P.axis, 1.6);
        draw.label(ctx, swLbl, 85, y0 + 82, P.muted, 9.8, "center", "600");
        draw.pill(ctx, unp === 0 ? "Diamagnetic" : `Paramagnetic (${unp} unpaired)`, 85, 28, P, unp === 0 ? P.green : P.accent, "center");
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
      title: "Newman Projection & Steric Clash Glow",
      summary: "Rotate the dihedral angle θ — watch red steric-clash halos flare when CH₃ groups eclipse and turn calm green at anti (180°)!",
      animated: false,
      sliders: [{ id: "th", label: "Dihedral θ", min: 0, max: 360, step: 15, value: 60, unit: "°", dec: 0 }],
      presets: [
        { label: "Anti (180°, Min E)", set: { th: 180 } },
        { label: "Gauche (60°)", set: { th: 60 } },
        { label: "Eclipsed (0°, Clash!)", set: { th: 0 } },
      ],
      tip: "In n-butane, <b>anti (180°)</b> is lowest energy — EXCEPT when intramolecular H-bonding stabilizes <b>gauche</b> (ethylene glycol, 2-fluoroethanol).",
      render(ctx, { w, h, P }, st) {
        const th = st.params.th;
        const cx = w * 0.24, cy = h * 0.52, R = 56;
        const eclipsed = th % 120 === 0;
        const fullEclipse = th === 0 || th === 360;
        const isAnti = th === 180;
        if (fullEclipse) draw.glow(ctx, cx, cy - R, 46, P.rose, 0.45);
        else if (isAnti) draw.glow(ctx, cx, cy, 80, P.green, 0.16);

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
        draw.pill(ctx, fullEclipse ? "⚠ STERIC CLASH" : eclipsed ? "Torsional Strain" : isAnti ? "✓ Calmest (Anti)" : "Gauche", cx, 28, P, fullEclipse ? P.rose : eclipsed ? P.warm : P.green, "center");

        const E = (deg) => 9.5 * (1 + Math.cos(3 * deg * DEG)) + 1.9 * (1 + Math.cos(deg * DEG));
        const plt = plotArea(ctx, { x: w * 0.44, y: 0, w: w * 0.56, h }, 0, 360, 0, 25, P, { padL: 42, padB: 28 }).grid(60, 5).axes("θ (°)", "E (kJ)", 60);
        plt.shade(E, P.fillWarm, 0, 360);
        plt.plot(E, P.rose, 2.6);
        plt.dot(th, E(th), fullEclipse ? P.rose : isAnti ? P.green : P.warm, 6.5);
        st.memo = { th, e: E(th), label: fullEclipse ? "Fully Eclipsed" : eclipsed ? "Eclipsed" : isAnti ? "Anti (Global Min)" : th % 60 === 0 ? "Gauche (Local Min)" : "Skew" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Conformer", m.label, m.label.startsWith("Anti") ? "green" : m.label.includes("Eclipsed") ? "rose" : "amber"], ["Rel. Energy", `${fmtNum(m.e, 1)} kJ/mol`, "accent"]],
          formula: `θ = ${m.th}°  →  <b>${m.label}</b>`,
        };
      },
    },

    sn1sn2: {
      title: "SN1 vs SN2 Animated Mechanism Stage",
      summary: "Literally watch the umbrella flip (SN2 Walden inversion) vs the flat planar R⁺ carbocation (SN1 racemisation)!",
      modes: [
        { id: "mech", label: "Mechanism", value: "sn2", options: [["sn2", "SN2 (1-step Umbrella Flip)"], ["sn1", "SN1 (2-step Planar R⁺)"]] },
        { id: "sub", label: "Substrate", value: "1", options: [["0", "CH₃X"], ["1", "1° R-X"], ["2", "2° R-X"], ["3", "3° R-X"]] },
      ],
      tip: "<b>Polar aprotic</b> solvents (DMSO, acetone) boost SN2 · <b>Polar protic</b> (H₂O, EtOH) stabilize R⁺ &amp; boost SN1!",
      render(ctx, { w, h, P }, st) {
        const is2 = st.params.mech === "sn2", sub = +st.params.sub;
        const p = st.running ? (st.t % 4.0) / 4.0 : 0.5;
        // Top half: live reaction animation stage
        const cx = w / 2, sy = 76;
        ctx.fillStyle = P.bgAlt; ctx.fillRect(16, 16, w - 32, 118);
        ctx.strokeStyle = P.soft; ctx.lineWidth = 1.2; ctx.strokeRect(16, 16, w - 32, 118);
        if (is2) {
          const flip = (p * 2 - 1) * 26; // -26 -> 0 (planar TS) -> +26 (flipped umbrella!)
          const nuX = cx - 125 + p * 84;
          const xOut = cx + 42 + p * 88;
          draw.line(ctx, cx, sy, cx - flip, sy - 34, P.primary, 2.4);
          draw.line(ctx, cx, sy, cx - flip * 0.7, sy + 32, P.primary, 2.4);
          draw.line(ctx, cx, sy, cx + 42 - p * 4, sy, P.rose, 1.8, [3, 3]);
          draw.circle(ctx, cx, sy, 14, P.ink, P.bg, 1.5); draw.label(ctx, "C", cx, sy + 4, P.bg, 11, "center", "700");
          draw.circle(ctx, nuX, sy, 12, P.green, P.bg, 1.5); draw.label(ctx, "Nu⁻", nuX, sy + 3.5, "#fff", 8.5, "center", "700");
          draw.circle(ctx, xOut, sy, 12, P.rose, P.bg, 1.5); draw.label(ctx, "X⁻", xOut, sy + 3.5, "#fff", 9, "center", "700");
          draw.pill(ctx, Math.abs(p - 0.5) < 0.14 ? "TS: Planar Inversion!" : p < 0.5 ? "Backside Attack →" : "Inverted Product!", cx, 32, P, P.warm, "center");
        } else {
          const stage = p < 0.35 ? 0 : p < 0.68 ? 1 : 2;
          const xOut = cx + 40 + (stage === 0 ? p * 120 : 88);
          draw.circle(ctx, cx, sy, 15, stage === 1 ? P.accent : P.ink, P.bg, 1.5);
          draw.label(ctx, stage === 1 ? "C⁺" : "C", cx, sy + 4, "#fff", 10.5, "center", "700");
          draw.circle(ctx, xOut, sy, 11, P.rose, P.bg, 1.5); draw.label(ctx, "X⁻", xOut, sy + 3.5, "#fff", 8.5, "center", "700");
          if (stage === 1) {
            draw.line(ctx, cx, sy - 34, cx, sy + 34, P.green, 2.2);
            draw.arrow(ctx, cx - 72, sy, cx - 24, sy, P.green, 2, "50%");
            draw.arrow(ctx, cx + 72, sy, cx + 24, sy, P.green, 2, "50%");
            draw.pill(ctx, "Planar sp² Carbocation → Racemic!", cx, 32, P, P.green, "center");
          } else {
            draw.pill(ctx, stage === 0 ? "Step 1: X⁻ departs slowly" : "Step 2: R + S 50:50 mix!", cx, 32, P, P.primary, "center");
          }
        }
        // Bottom half: synchronized energy profile
        const f2 = (t) => 42 * Math.exp(-(((t - 0.5) ** 2) / 0.03)) + 12 * (1 - t);
        const f1 = (t) => 52 * Math.exp(-(((t - 0.3) ** 2) / 0.02)) + 22 * Math.exp(-(((t - 0.52) ** 2) / 0.015)) + 32 * Math.exp(-(((t - 0.76) ** 2) / 0.02)) + 10 * (1 - t);
        const plt = plotArea(ctx, { x: 0, y: 140, w, h: h - 140 }, 0, 1, 0, 74, P, { padL: 42, padB: 24, padT: 8 }).grid(0.2, 20).axes("coord", "PE");
        const fn = is2 ? f2 : f1;
        plt.plot(fn, is2 ? P.primary : P.rose, 2.6);
        plt.dot(p, fn(p), P.warm, 5.5);
        const status = is2 ? ["Fastest", "Fast", "Slow", "Blocked (steric)"][sub] : ["Blocked", "Very slow", "Moderate", "Fastest"][sub];
        st.memo = { is2, status };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Rate Law", m.is2 ? "k[RX][Nu⁻]" : "k[RX]", "accent"],
            ["Stereo", m.is2 ? "Inversion" : "Racemisation", "amber"],
            ["Substrate", m.status, m.status.startsWith("Fast") ? "green" : "rose"],
          ],
          formula: m.is2 ? `SN2: <b>CH₃X &gt; 1° &gt; 2° &gt;&gt; 3°</b>` : `SN1: <b>3° &gt; 2° &gt; 1° &gt; CH₃X</b>`,
        };
      },
    },

    carbonyl: {
      title: "Carbonyl Oxidation-State Staircase",
      summary: "Oxidising reagents step RIGHT (UP in oxidation), reducing agents step LEFT (DOWN) — see instantly where each reagent stops!",
      animated: false,
      modes: [
        { id: "sub", label: "Start Substrate", value: "ald", options: [["alc1", "1° RCH₂OH"], ["ald", "RCHO"], ["ket", "R₂C=O"], ["acid", "RCOOH"]] },
        { id: "reg", label: "Reagent", value: "nabh4", options: [["nabh4", "NaBH₄"], ["lialh4", "LiAlH₄"], ["pcc", "PCC"], ["kmno4", "KMnO₄/H⁺"]] },
      ],
      tip: "<b>NaBH₄</b> only steps Aldehyde/Ketone → Alcohol. <b>LiAlH₄</b> slams Acids all the way down too. <b>PCC</b> takes just 1 step up and stops at Aldehyde!",
      render(ctx, { w, h, P }, st) {
        const { sub, reg } = st.params;
        const steps = [
          { id: "alc1", lbl: "1° Alcohol\nRCH₂OH", ox: "−1" },
          { id: "ald", lbl: "Aldehyde\nRCHO", ox: "+1" },
          { id: "ket", lbl: "Ketone\nR₂C=O", ox: "+2" },
          { id: "acid", lbl: "Acid\nRCOOH", ox: "+3" },
        ];
        const move = {
          alc1: { nabh4: null, lialh4: null, pcc: "ald", kmno4: "acid" },
          ald:  { nabh4: "alc1", lialh4: "alc1", pcc: null, kmno4: "acid" },
          ket:  { nabh4: "alc1", lialh4: "alc1", pcc: null, kmno4: null },
          acid: { nabh4: null, lialh4: "alc1", pcc: null, kmno4: null },
        };
        const target = move[sub][reg];
        const spacing = (w - 110) / 3;
        const pos = (id) => {
          const i = steps.findIndex((s) => s.id === id);
          return [55 + i * spacing, h * 0.62 - i * 18];
        };
        steps.forEach((s) => {
          const [x, y] = pos(s.id);
          const isSrc = s.id === sub, isDst = s.id === target;
          const col = isDst ? P.green : isSrc ? P.primary : P.soft;
          draw.rect(ctx, x, y, Math.min(116, spacing - 14), 56, isDst ? P.fillGreen : isSrc ? P.fillSoft : P.bgAlt, col, 10);
          const lines = s.lbl.split("\n");
          draw.label(ctx, lines[0], x, y - 6, P.ink, 11, "center", "700");
          draw.label(ctx, lines[1], x, y + 12, P.muted, 9.8, "center", "600");
        });
        const [sx, sy] = pos(sub);
        if (target) {
          const [dx, dy] = pos(target);
          ctx.save(); ctx.strokeStyle = P.warm; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(sx, sy - 32);
          ctx.quadraticCurveTo((sx + dx) / 2, Math.min(sy, dy) - 82, dx, dy - 32);
          ctx.stroke(); ctx.restore();
          draw.pill(ctx, `${reg.toUpperCase()} → ${target === "alc1" ? "Reduction ←" : "Oxidation →"}`, (sx + dx) / 2, Math.min(sy, dy) - 66, P, P.warm, "center");
        } else {
          draw.pill(ctx, `✕ No reaction with ${reg.toUpperCase()}`, sx, sy - 46, P, P.rose, "center");
        }
        st.memo = { sub, reg: reg.toUpperCase(), target, lbl: target ? (sub === "ket" ? "2° Alcohol (R₂CHOH)" : steps.find((s) => s.id === target).lbl.replace("\n", " ")) : "No reaction" };
      },
      readout(st) {
        return { formula: `${st.memo.sub.toUpperCase()} + <b>${st.memo.reg}</b>  →  <b>${st.memo.lbl}</b>` };
      },
    },

    redox: {
      title: "Frost Tie-Line Stability Checker",
      summary: "Dashed tie-lines literally expose every species that sticks ABOVE its neighbors and spontaneously disproportionates!",
      animated: false,
      modes: [{ id: "el", label: "Element", value: "mn", options: [["mn", "Manganese (Mn, Acid)"], ["cl", "Chlorine (Cl, Base)"]] }],
      tip: "Frost rule: <b>Below the line = stable (comproportionates)</b> · <b>Above the line = unstable (disproportionates into neighbors!)</b>",
      render(ctx, { w, h, P }, st) {
        const isMn = st.params.el === "mn";
        const pts = isMn ? [[0, 0], [2, -2.36], [3, -0.85], [4, 0.1], [6, 3.6], [7, 5.1]]
                         : [[-1, -1.36], [0, 0], [1, 1.63], [3, 3.6], [5, 7.35], [7, 9.7]];
        const plt = plotArea(ctx, { w, h }, isMn ? -0.5 : -1.5, 7.5, -3, isMn ? 6 : 10.6, P).grid(1, 2).axes("Oxidation state N", "nE° (V)", 1);
        // Tie-lines exposing disproportionating peaks
        const ties = isMn ? [[2, -2.36, 4, 0.1], [4, 0.1, 7, 5.1]] : [[-1, -1.36, 3, 3.6]];
        ties.forEach(([x1, y1, x2, y2]) => draw.line(ctx, plt.px(x1), plt.py(y1), plt.px(x2), plt.py(y2), P.rose, 1.8, [5, 4]));
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6; ctx.beginPath();
        pts.forEach(([ox, ne], i) => { i ? ctx.lineTo(plt.px(ox), plt.py(ne)) : ctx.moveTo(plt.px(ox), plt.py(ne)); });
        ctx.stroke(); ctx.restore();
        pts.forEach(([ox, ne]) => {
          const disp = isMn ? (ox === 3 || ox === 6) : (ox === 1);
          plt.dot(ox, ne, disp ? P.rose : ne < 0 ? P.green : P.warm, disp ? 6.5 : 5, disp ? `+${ox} (disp!)` : ox >= 0 ? `+${ox}` : String(ox), P);
        });
        st.memo = { isMn };
      },
      readout(st) {
        return {
          formula: st.memo.isMn
            ? `<b>Mn²⁺ (+2)</b> sits deepest (most stable); <b>Mn³⁺ &amp; MnO₄²⁻</b> lie ABOVE dashed tie-lines → <b>disproportionate!</b>`
            : `<b>Cl⁻ (−1)</b> is lowest (most stable); <b>ClO⁻ (+1)</b> sticks above the tie-line → <b>disproportionates!</b>`,
        };
      },
    },
  };

  SL.register("chemistry", MODELS);
})();
