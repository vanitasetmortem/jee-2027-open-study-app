/* JEE Main 2027 Studio Lab — Inorganic Chemistry Visual Pack (8 High-Yield Models)
 * MOT, Fajans' Rules, Oxide Nature Map, Inert Pair Effect, Oxoacids Structures,
 * Lanthanide Contraction, Werner & Coordination Isomers, and Salt/Flame Analysis.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, clamp, fmtNum, draw, plotArea } = SL;

  const MODELS = {
    mot: {
      title: "MOT Diagram, Bond Order & Magnetism",
      summary: "Watch electrons fill bonding vs antibonding MOs — instantly see why B₂ & O₂ are paramagnetic and why BO = ½(N_b − N_a)!",
      animated: false,
      modes: [{ id: "sp", label: "Species", value: "o2", options: [
        ["b2", "B₂ (10e⁻)"], ["c2", "C₂ (12e⁻)"], ["n2", "N₂ (14e⁻)"],
        ["o2", "O₂ (16e⁻)"], ["o2p", "O₂⁺ (15e⁻)"], ["o2m", "O₂⁻ (17e⁻)"],
        ["o22m", "O₂²⁻ (18e⁻)"], ["f2", "F₂ (18e⁻)"], ["co", "CO (14e⁻)"], ["no", "NO (15e⁻)"],
      ]}],
      presets: [
        { label: "O₂ (Paramag!)", set: { sp: "o2" } },
        { label: "B₂ (s–p mix!)", set: { sp: "b2" } },
        { label: "N₂ (BO = 3)", set: { sp: "n2" } },
        { label: "O₂⁺ (BO = 2.5)", set: { sp: "o2p" } },
      ],
      tip: "<b>≤ 14 e⁻</b> (B₂, C₂, N₂, CO) has <b>s–p mixing</b> so <b>π2p sits BELOW σ2p</b>! That's why B₂ has 2 unpaired e⁻ in π2p and C₂ has <b>only 2 π bonds (no σ bond!)</b>.",
      render(ctx, { w, h, P }, st) {
        const cfg = {
          b2:   { e: 10, mix: true,  lbl: "B₂",   bl: 1.59, note: "2 unpaired in π2p → Paramagnetic!" },
          c2:   { e: 12, mix: true,  lbl: "C₂",   bl: 1.31, note: "Both bonds are π bonds (unusual!)" },
          n2:   { e: 14, mix: true,  lbl: "N₂",   bl: 1.10, note: "Triple bond — ultra stable!" },
          co:   { e: 14, mix: true,  lbl: "CO",   bl: 1.13, note: "Isoelectronic with N₂ (BO = 3)" },
          no:   { e: 15, mix: false, lbl: "NO",   bl: 1.15, note: "Odd-electron molecule (1 unpaired)" },
          o2p:  { e: 15, mix: false, lbl: "O₂⁺",  bl: 1.12, note: "Lost π* e⁻ → stronger than O₂!" },
          o2:   { e: 16, mix: false, lbl: "O₂",   bl: 1.21, note: "2 unpaired in π*2p → Paramagnetic!" },
          o2m:  { e: 17, mix: false, lbl: "O₂⁻",  bl: 1.28, note: "Superoxide (1 unpaired)" },
          o22m: { e: 18, mix: false, lbl: "O₂²⁻", bl: 1.49, note: "Peroxide (all paired, diamag.)" },
          f2:   { e: 18, mix: false, lbl: "F₂",   bl: 1.42, note: "Single bond (weak F–F)" },
        }[st.params.sp];

        // Fill 2s/2p valence region (4 inner core e- already in σ1s/σ*1s)
        const valE = cfg.e - 4;
        const levels = cfg.mix
          ? [
              { id: "σ2s",  b: true,  n: 1, y: 0.87 },
              { id: "σ*2s", b: false, n: 1, y: 0.72 },
              { id: "π2p",  b: true,  n: 2, y: 0.56 },
              { id: "σ2p",  b: true,  n: 1, y: 0.42 },
              { id: "π*2p", b: false, n: 2, y: 0.27 },
              { id: "σ*2p", b: false, n: 1, y: 0.12 },
            ]
          : [
              { id: "σ2s",  b: true,  n: 1, y: 0.87 },
              { id: "σ*2s", b: false, n: 1, y: 0.72 },
              { id: "σ2p",  b: true,  n: 1, y: 0.56 },
              { id: "π2p",  b: true,  n: 2, y: 0.42 },
              { id: "π*2p", b: false, n: 2, y: 0.27 },
              { id: "σ*2p", b: false, n: 1, y: 0.12 },
            ];

        let rem = valE, nb = 2, na = 2, unp = 0; // core σ1s² σ*1s²
        levels.forEach((lv) => {
          lv.occ = Array(lv.n).fill(0);
          for (let i = 0; i < lv.n && rem > 0; i++) { lv.occ[i]++; rem--; }
          for (let i = 0; i < lv.n && rem > 0; i++) { lv.occ[i]++; rem--; }
          const cnt = lv.occ.reduce((s, v) => s + v, 0);
          if (lv.b) nb += cnt; else na += cnt;
          unp += lv.occ.filter((v) => v === 1).length;
        });
        const bo = (nb - na) / 2;

        // Draw MO energy ladder
        const cx = w * 0.43;
        draw.label(ctx, cfg.mix ? "s–p mixing (≤14 e⁻): π2p < σ2p" : "No mixing (>14 e⁻): σ2p < π2p", cx, 18, P.warm, 10.5, "center", "700");
        draw.arrow(ctx, 26, h - 18, 26, 26, P.axis, 1.4);
        draw.label(ctx, "E", 16, 36, P.muted, 10.5, "center", "700", true);

        levels.forEach((lv) => {
          const y = 18 + lv.y * (h - 32);
          const col = lv.b ? P.primary : P.rose;
          const xs = lv.n === 1 ? [cx] : [cx - 34, cx + 34];
          xs.forEach((x, i) => {
            draw.line(ctx, x - 20, y, x + 20, y, col, 2.5);
            const occ = lv.occ[i];
            if (occ >= 1) draw.arrow(ctx, x - 6, y + 11, x - 6, y - 11, P.green, 1.9);
            if (occ >= 2) draw.arrow(ctx, x + 6, y - 11, x + 6, y + 11, P.warm, 1.9);
          });
          draw.label(ctx, lv.id, cx - 72, y + 3.5, col, 10.5, "right", "700");
        });

        // Right summary panel: Bond Order + Magnetism + Bond length bar
        const rx = w * 0.66, rw = w * 0.30;
        draw.rect(ctx, rx + rw / 2, h * 0.28, rw, 84, P.bgAlt, unp > 0 ? P.accent : P.green, 12);
        draw.label(ctx, cfg.lbl, rx + rw / 2, h * 0.28 - 18, P.ink, 17, "center", "700");
        draw.label(ctx, unp > 0 ? `PARAMAGNETIC (${unp} unp.)` : "DIAMAGNETIC (0 unp.)", rx + rw / 2, h * 0.28 + 8, unp > 0 ? P.accent : P.green, 10, "center", "700");
        draw.label(ctx, `μ = ${fmtNum(Math.sqrt(unp * (unp + 2)), 2)} BM`, rx + rw / 2, h * 0.28 + 26, P.muted, 10, "center", "600");

        draw.bars(ctx, [
          { label: "Bond Order", frac: bo / 3, color: P.primary, valText: fmtNum(bo, 1) },
          { label: "Rel. Length", frac: clamp((cfg.bl - 0.9) / 0.8, 0.15, 1), color: P.rose, valText: `${cfg.bl}Å` },
        ], rx, h - 38, rw, h * 0.34, P);
        st.memo = { cfg, nb, na, bo, unp };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Bond Order", fmtNum(m.bo, 1), "accent"],
            ["N_b / N_a", `${m.nb} / ${m.na}`],
            ["Magnetism", m.unp > 0 ? `Paramag. (${m.unp} e⁻)` : "Diamagnetic", m.unp > 0 ? "amber" : "green"],
          ],
          formula: `BO = ½(${m.nb} − ${m.na}) = <b>${fmtNum(m.bo, 1)}</b>  ·  ${m.cfg.note}`,
        };
      },
    },

    fajans: {
      title: "Fajans' Rules: Polarisation & Covalent Character",
      summary: "Small dense cation + giant soft anion literally pulls the electron cloud into a teardrop covalent bond!",
      animated: false,
      modes: [
        { id: "cat", label: "Cation", value: "na", options: [["k", "K⁺ (big)"], ["na", "Na⁺"], ["li", "Li⁺ (small)"], ["mg", "Mg²⁺"], ["al", "Al³⁺ (tiny, +3)"], ["cu", "Cu⁺ (d¹⁰!)"]] },
        { id: "an", label: "Anion", value: "cl", options: [["f", "F⁻ (tiny)"], ["cl", "Cl⁻"], ["br", "Br⁻"], ["i", "I⁻ (huge!)"]] },
      ],
      presets: [
        { label: "Most Ionic (KF)", set: { cat: "k", an: "f" } },
        { label: "Most Covalent (AlI₃)", set: { cat: "al", an: "i" } },
        { label: "d¹⁰ Surprise (CuI)", set: { cat: "cu", an: "i" } },
      ],
      tip: "<b>Small cation + High charge + Big anion + d¹⁰ pseudo-noble gas (Cu⁺, Ag⁺, Zn²⁺)</b> ⇒ MAX polarisation ⇒ <b>covalent character ↑, melting point ↓, water solubility ↓, colour ↑!</b>",
      render(ctx, { w, h, P }, st) {
        const cMap = {
          k:  { lbl: "K⁺",   r: 36, q: 1, pol: 0.10, cfg: "Ar (s²p⁶)" },
          na: { lbl: "Na⁺",  r: 28, q: 1, pol: 0.22, cfg: "Ne (s²p⁶)" },
          li: { lbl: "Li⁺",  r: 20, q: 1, pol: 0.42, cfg: "He (s²)" },
          mg: { lbl: "Mg²⁺", r: 22, q: 2, pol: 0.62, cfg: "Ne (s²p⁶)" },
          al: { lbl: "Al³⁺", r: 17, q: 3, pol: 0.88, cfg: "Ne (s²p⁶)" },
          cu: { lbl: "Cu⁺",  r: 24, q: 1, pol: 0.78, cfg: "d¹⁰ (poor shield!)" },
        };
        const aMap = {
          f:  { lbl: "F⁻",  r: 30, pol: 0.14 },
          cl: { lbl: "Cl⁻", r: 42, pol: 0.40 },
          br: { lbl: "Br⁻", r: 50, pol: 0.62 },
          i:  { lbl: "I⁻",  r: 62, pol: 0.88 },
        };
        const C = cMap[st.params.cat], A = aMap[st.params.an];
        const score = clamp((C.pol * 0.58 + A.pol * 0.42) * 100, 6, 98);
        const cy = h * 0.44, cx = w * 0.34, ax = w * 0.62;

        // Draw polarised teardrop anion electron cloud stretching toward cation!
        const stretch = (score / 100) * 58;
        ctx.save();
        ctx.fillStyle = score > 55 ? P.fillWarm : P.fillSoft;
        ctx.strokeStyle = score > 55 ? P.warm : P.primary;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ax, cy - A.r);
        ctx.bezierCurveTo(ax + A.r * 1.25, cy - A.r, ax + A.r * 1.25, cy + A.r, ax, cy + A.r);
        ctx.bezierCurveTo(ax - A.r - stretch, cy + A.r * 0.62, cx + C.r - stretch * 0.25, cy + 16, cx + C.r * 0.65, cy);
        ctx.bezierCurveTo(cx + C.r - stretch * 0.25, cy - 16, ax - A.r - stretch, cy - A.r * 0.62, ax, cy - A.r);
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        // Anion nucleus + label
        draw.circle(ctx, ax + 6, cy, 5, P.primary);
        draw.label(ctx, A.lbl, ax + 6, cy + 22, P.ink, 13, "center", "700");
        // Cation pulling electrons
        draw.circle(ctx, cx, cy, C.r, P.rose, P.bg, 2);
        draw.label(ctx, C.lbl, cx, cy + 4, "#fff", C.r < 20 ? 10 : 12, "center", "700");
        draw.label(ctx, C.cfg, cx, cy + C.r + 18, P.muted, 9.5, "center", "600");
        if (score > 45) draw.pill(ctx, "e⁻ cloud pulled into bond!", (cx + ax) / 2, cy - A.r - 12, P, P.warm, "center");

        // Bottom Ionic ↔ Covalent spectrum meter
        const bx = 48, bw = w - 96, by = h - 42;
        const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        grad.addColorStop(0, "#0284c7"); grad.addColorStop(0.5, "#f59e0b"); grad.addColorStop(1, "#e11d48");
        ctx.fillStyle = grad;
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(bx, by, bw, 12, 6); else ctx.rect(bx, by, bw, 12); ctx.fill();
        const mk = bx + (score / 100) * bw;
        draw.circle(ctx, mk, by + 6, 9, "#fff", P.ink, 2.5);
        draw.label(ctx, "IONIC (High MP, Soluble)", bx, by + 28, P.primary, 10, "left", "700");
        draw.label(ctx, "COVALENT (Low MP, Less Soluble)", bx + bw, by + 28, P.rose, 10, "right", "700");
        st.memo = { C, A, score };
      },
      readout(st) {
        const m = st.memo;
        const cls = m.score > 65 ? "Strongly Covalent" : m.score > 40 ? "Mixed / Polarised" : "Predominantly Ionic";
        return {
          metrics: [
            ["Character", cls, m.score > 65 ? "rose" : m.score > 40 ? "amber" : "accent"],
            ["Covalent Index", `${Math.round(m.score)}%`],
            ["Water Solubility", m.score > 65 ? "Low" : "High", m.score > 65 ? "rose" : "green"],
          ],
          formula: `<b>${m.C.lbl} + ${m.A.lbl}</b>  ·  Polarising power = ${m.C.q}/r²  ·  d¹⁰ ions polarise WAY stronger than s²p⁶!`,
        };
      },
    },

    oxides: {
      title: "Oxide Nature Map (Basic · Amphoteric · Acidic)",
      summary: "Tap any element or transition-metal oxidation state to see its oxide formula, acid/base colour, and reaction!",
      animated: false,
      modes: [{ id: "ox", label: "Oxide", value: "al", options: [
        ["na", "Na₂O"], ["mg", "MgO"], ["al", "Al₂O₃"], ["si", "SiO₂"], ["p", "P₄O₁₀"], ["cl", "Cl₂O₇"],
        ["co", "CO"], ["no", "NO"], ["zn", "ZnO"], ["pb", "PbO"],
        ["mno", "MnO (+2)"], ["mno2", "MnO₂ (+4)"], ["mn2o7", "Mn₂O₇ (+7)"],
      ]}],
      presets: [
        { label: "Amphoteric Trio (Al₂O₃)", set: { ox: "al" } },
        { label: "Neutral (CO)", set: { ox: "co" } },
        { label: "High OS Acidic (Mn₂O₇)", set: { ox: "mn2o7" } },
      ],
      tip: "Memorise the <b>3 Neutral Oxides: CO, NO, N₂O</b>. Memorise <b>Amphoteric: ZnO, Al₂O₃, PbO, SnO, BeO, Cr₂O₃</b> (<i>\"Zan Be Al Sn Pb Cr\"</i>). Higher metal OS ⇒ MORE acidic!",
      render(ctx, { w, h, P }, st) {
        const db = {
          na:    { f: "Na₂O",  nat: "Basic",      col: "#0284c7", os: "+1", rxn: "Na₂O + H₂O → 2NaOH (strong base)" },
          mg:    { f: "MgO",   nat: "Basic",      col: "#0284c7", os: "+2", rxn: "MgO + 2HCl → MgCl₂ + H₂O" },
          al:    { f: "Al₂O₃", nat: "Amphoteric", col: "#d97706", os: "+3", rxn: "Reacts with BOTH HCl AND NaOH → [Al(OH)₄]⁻" },
          si:    { f: "SiO₂",  nat: "Acidic",     col: "#e11d48", os: "+4", rxn: "SiO₂ + 2NaOH → Na₂SiO₃ + H₂O" },
          p:     { f: "P₄O₁₀", nat: "Acidic",     col: "#e11d48", os: "+5", rxn: "P₄O₁₀ + 6H₂O → 4H₃PO₄" },
          cl:    { f: "Cl₂O₇", nat: "Acidic",     col: "#e11d48", os: "+7", rxn: "Cl₂O₇ + H₂O → 2HClO₄ (super acid!)" },
          co:    { f: "CO",    nat: "Neutral",    col: "#64748b", os: "+2", rxn: "Neither acid nor base (neutral gas)" },
          no:    { f: "NO",    nat: "Neutral",    col: "#64748b", os: "+2", rxn: "Neutral oxide (like N₂O & CO)" },
          zn:    { f: "ZnO",   nat: "Amphoteric", col: "#d97706", os: "+2", rxn: "ZnO + 2NaOH → Na₂ZnO₂ + H₂O" },
          pb:    { f: "PbO",   nat: "Amphoteric", col: "#d97706", os: "+2", rxn: "Reacts with both acids & hot NaOH" },
          mno:   { f: "MnO",   nat: "Basic",      col: "#0284c7", os: "+2", rxn: "Low OS (+2) → ionic & basic" },
          mno2:  { f: "MnO₂",  nat: "Amphoteric", col: "#d97706", os: "+4", rxn: "Middle OS (+4) → amphoteric!" },
          mn2o7: { f: "Mn₂O₇", nat: "Acidic",     col: "#e11d48", os: "+7", rxn: "Mn₂O₇ + H₂O → 2HMnO₄ (covalent green oil!)" },
        };
        const cur = db[st.params.ox];
        // Left: Period 3 + Mn strip color map
        const rows = [
          [["na", "Na₂O", "#0284c7"], ["mg", "MgO", "#0284c7"], ["al", "Al₂O₃", "#d97706"], ["si", "SiO₂", "#e11d48"], ["p", "P₄O₁₀", "#e11d48"], ["cl", "Cl₂O₇", "#e11d48"]],
          [["mno", "MnO", "#0284c7"], ["mno2", "MnO₂", "#d97706"], ["mn2o7", "Mn₂O₇", "#e11d48"], ["co", "CO", "#64748b"], ["no", "NO", "#64748b"], ["zn", "ZnO", "#d97706"]],
        ];
        rows.forEach((row, r) => {
          const bw = (w - 86) / 6;
          row.forEach(([id, lbl, col], c) => {
            const x = 43 + c * bw + bw / 2, y = 56 + r * 62;
            const act = id === st.params.ox;
            draw.rect(ctx, x, y, bw - 8, 46, col, act ? P.ink : "transparent", 9, 0, lbl, "#fff");
            if (act) draw.circle(ctx, x + bw / 2 - 14, y - 16, 4.5, "#fff", P.ink, 1.5);
          });
        });
        // Legend pills
        draw.pill(ctx, "Blue = Basic", w * 0.22, 166, P, "#0284c7", "center");
        draw.pill(ctx, "Amber = Amphoteric", w * 0.50, 166, P, "#d97706", "center");
        draw.pill(ctx, "Rose = Acidic", w * 0.78, 166, P, "#e11d48", "center");
        // Selected oxide card
        draw.rect(ctx, w / 2, h - 54, w - 56, 72, P.bgAlt, cur.col, 12);
        draw.label(ctx, `${cur.f}  (OS ${cur.os})  —  ${cur.nat.toUpperCase()}`, w / 2, h - 64, cur.col, 14, "center", "700");
        draw.label(ctx, cur.rxn, w / 2, h - 40, P.ink, 11.5, "center", "600");
        st.memo = cur;
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Oxide", m.f, "accent"], ["Nature", m.nat, m.nat === "Basic" ? "accent" : m.nat === "Acidic" ? "rose" : "amber"], ["Metal/Non-metal OS", m.os]],
          formula: `Trend: <b>Left → Right = Basic → Amphoteric → Acidic</b>  ·  Higher OS = more covalent &amp; acidic!`,
        };
      },
    },

    pblock: {
      title: "Inert Pair Effect (Groups 13, 14 & 15)",
      summary: "Watch the higher oxidation state collapse as you go down the group because poorly shielding d¹⁰ / f¹⁴ shells lock ns² tightly!",
      animated: false,
      modes: [{ id: "grp", label: "Group", value: "14", options: [["13", "Group 13 (+3 vs +1)"], ["14", "Group 14 (+4 vs +2)"], ["15", "Group 15 (+5 vs +3)"]] }],
      tip: "Because lower OS dominates at the bottom: <b>PbO₂ &amp; Bi⁵⁺ are strong oxidising agents</b> (want to drop to +2 / +3), while <b>SnCl₂ is a strong reducing agent</b> (wants +4)!",
      render(ctx, { w, h, P }, st) {
        const db = {
          "13": { els: ["B", "Al", "Ga", "In", "Tl"], hi: [98, 95, 78, 52, 22], lo: [4, 6, 22, 48, 86], hL: "+3", lL: "+1", ex: "Tl⁺ > Tl³⁺ (Tl³⁺ oxidises!)" },
          "14": { els: ["C", "Si", "Ge", "Sn", "Pb"], hi: [96, 94, 76, 56, 20], lo: [8, 10, 24, 46, 88], hL: "+4", lL: "+2", ex: "Pb²⁺ > Pb⁴⁺ (PbO₂ oxidises!)" },
          "15": { els: ["N", "P", "As", "Sb", "Bi"], hi: [92, 90, 68, 46, 18], lo: [20, 24, 40, 60, 88], hL: "+5", lL: "+3", ex: "Bi³⁺ > Bi⁵⁺ (BiF₅ oxidises!)" },
        }[st.params.grp];
        const colW = (w - 92) / 5;
        db.els.forEach((el, i) => {
          const cx = 46 + i * colW + colW / 2, bot = h - 42, maxH = h - 108;
          const h1 = (db.hi[i] / 100) * maxH, h2 = (db.lo[i] / 100) * maxH;
          ctx.fillStyle = P.primary; ctx.fillRect(cx - 22, bot - h1, 20, h1);
          ctx.fillStyle = P.warm; ctx.fillRect(cx + 2, bot - h2, 20, h2);
          draw.label(ctx, el, cx, bot + 18, P.ink, 12.5, "center", "700");
          draw.label(ctx, i >= 3 ? "f¹⁴/d¹⁰" : i === 2 ? "d¹⁰" : "", cx, bot + 32, P.rose, 9, "center", "700");
        });
        draw.pill(ctx, `Blue = Higher OS (${db.hL})`, w * 0.28, 26, P, P.primary, "center");
        draw.pill(ctx, `Orange = Lower OS (${db.lL})`, w * 0.72, 26, P, P.warm, "center");
        st.memo = db;
      },
      readout(st) {
        return {
          metrics: [["Bottom Stable", st.memo.lL, "amber"], ["Key Example", st.memo.ex, "accent"]],
          formula: `Down the group, <b>poor d/f shielding</b> keeps ns² inert → <b>${st.memo.lL} stability surges!</b>`,
        };
      },
    },

    oxacids: {
      title: "Oxoacids Structure, Basicity & Peroxo Trap",
      summary: "Count ONLY the emerald –OH bonds for basicity — amber P–H bonds make it reducing, and rose O–O bonds hide peroxide!",
      animated: false,
      modes: [{ id: "acid", label: "Oxoacid", value: "h3po3", options: [
        ["h3po2", "H₃PO₂"], ["h3po3", "H₃PO₃"], ["h3po4", "H₃PO₄"],
        ["h2so4", "H₂SO₄"], ["h2s2o8", "H₂S₂O₈ (Marshall)"],
        ["hclo", "HClO"], ["hclo4", "HClO₄"],
      ]}],
      presets: [
        { label: "H₃PO₂ (Basicity = 1!)", set: { acid: "h3po2" } },
        { label: "H₃PO₃ (Basicity = 2!)", set: { acid: "h3po3" } },
        { label: "H₂S₂O₈ (Peroxo!)", set: { acid: "h2s2o8" } },
      ],
      tip: "<b>Classic JEE Trap:</b> H₃PO₂ has 3 hydrogens but basicity is <b>1</b> (two are non-acidic P–H!). H₂S₂O₈ has S in <b>+6</b> (NOT +8!) because of one O–O peroxide link.",
      render(ctx, { w, h, P }, st) {
        const db = {
          h3po2:  { ctr: "P", os: "+1", bas: 1, ph: 2, oo: 0, note: "Hypophosphorous · Strongest reducer (2 P–H!)", arms: [["=O", "u", P.primary], ["–OH", "d", P.green], ["–H", "l", P.warm], ["–H", "r", P.warm]] },
          h3po3:  { ctr: "P", os: "+3", bas: 2, ph: 1, oo: 0, note: "Phosphorous · Dibasic + Reducing (1 P–H)", arms: [["=O", "u", P.primary], ["–OH", "l", P.green], ["–OH", "r", P.green], ["–H", "d", P.warm]] },
          h3po4:  { ctr: "P", os: "+5", bas: 3, ph: 0, oo: 0, note: "Orthophosphoric · Tribasic, non-reducing", arms: [["=O", "u", P.primary], ["–OH", "l", P.green], ["–OH", "r", P.green], ["–OH", "d", P.green]] },
          h2so4:  { ctr: "S", os: "+6", bas: 2, ph: 0, oo: 0, note: "Sulphuric · Dibasic, tetrahedral", arms: [["=O", "u", P.primary], ["=O", "d", P.primary], ["–OH", "l", P.green], ["–OH", "r", P.green]] },
          h2s2o8: { ctr: "S–O–O–S", os: "+6 (each!)", bas: 2, ph: 0, oo: 1, note: "Marshall's Acid · 1 Peroxide (O–O) bond!", arms: [["–OH", "l", P.green], ["–OH", "r", P.green], ["4 × =O", "u", P.primary]] },
          hclo:   { ctr: "Cl", os: "+1", bas: 1, ph: 0, oo: 0, note: "Hypochlorous · Weakest Cl oxoacid", arms: [["–OH", "l", P.green], ["3 LP", "r", P.muted]] },
          hclo4:  { ctr: "Cl", os: "+7", bas: 1, ph: 0, oo: 0, note: "Perchloric · Strongest mineral acid!", arms: [["=O", "u", P.primary], ["=O", "d", P.primary], ["=O", "r", P.primary], ["–OH", "l", P.green]] },
        }[st.params.acid];
        const cx = w / 2, cy = h * 0.48;
        const dirs = { u: [0, -76], d: [0, 76], l: [-104, 0], r: [104, 0] };
        db.arms.forEach(([lbl, dir, col]) => {
          const [dx, dy] = dirs[dir];
          draw.line(ctx, cx, cy, cx + dx, cy + dy, col, lbl.startsWith("=") ? 4 : 2.6);
          draw.rect(ctx, cx + dx, cy + dy, 66, 30, col, P.bg, 8, 0, lbl, "#fff");
        });
        const cw = db.ctr.length > 2 ? 106 : 50;
        draw.rect(ctx, cx, cy, cw, 46, db.oo ? P.rose : P.ink, P.bg, 12, 0, db.ctr, "#fff");
        draw.pill(ctx, `Green = Acidic –OH (count = ${db.bas})`, 16, 26, P, P.green, "left");
        draw.pill(ctx, db.oo ? "Rose = Peroxo O–O!" : `Amber = Reducing P–H (${db.ph})`, w - 16, 26, P, db.oo ? P.rose : P.warm, "right");
        st.memo = db;
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Basicity", String(m.bas), "green"],
            ["Oxidation State", m.os, "accent"],
            ["Reducing –H", String(m.ph), m.ph > 0 ? "amber" : "green"],
          ],
          formula: `<b>${m.note}</b>`,
        };
      },
    },

    lanthanide: {
      title: "Lanthanide Contraction & 4d/5d Twin Radii",
      summary: "See why 4d (Zr, Nb, Mo) and 5d (Hf, Ta, W) have nearly IDENTICAL atomic radii because of the 14-element 4f shrink!",
      animated: false,
      modes: [{ id: "view", label: "View", value: "twin", options: [["twin", "3d vs 4d vs 5d Twins"], ["ln", "La³⁺ → Lu³⁺ Shrink"]] }],
      tip: "<b>Zr ≈ Hf (160 vs 159 pm)</b>, <b>Nb ≈ Ta</b>, <b>Mo ≈ W</b>! Because of poor <b>4f shielding</b>, 5d atoms are pulled right down onto the 4d line.",
      render(ctx, { w, h, P }, st) {
        if (st.params.view === "twin") {
          const grps = ["Gr 4", "Gr 5", "Gr 6", "Gr 7", "Gr 8"];
          const d3 = [147, 134, 128, 127, 126];
          const d4 = [160, 146, 139, 136, 134];
          const d5 = [159, 146, 139, 137, 135];
          const plt = plotArea(ctx, { w, h }, -0.4, 4.4, 118, 170, P).grid(1, 10).axes("Group", "Radius (pm)");
          const drawRow = (arr, col, lbl, dy = 4) => {
            ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath();
            arr.forEach((v, i) => (i ? ctx.lineTo(plt.px(i), plt.py(v)) : ctx.moveTo(plt.px(i), plt.py(v)))); ctx.stroke(); ctx.restore();
            arr.forEach((v, i) => plt.dot(i, v, col, 4.5));
            draw.label(ctx, lbl, plt.px(4) + 10, plt.py(arr[4]) + dy, col, 10, "left", "700");
          };
          drawRow(d3, P.primary, "3d (Ti→Fe)", 4);
          drawRow(d4, P.green, "4d (Zr→Ru)", 11);
          drawRow(d5, P.rose, "5d (Hf→Os)", -4);
          grps.forEach((g, i) => draw.label(ctx, g, plt.px(i), h - 10, P.muted, 9.5, "center", "600"));
          draw.pill(ctx, "4d & 5d OVERLAP!", plt.px(1.5), plt.py(154), P, P.warm, "center");
          st.memo = { mode: "twin" };
        } else {
          const ions = ["La", "Ce", "Nd", "Sm", "Gd", "Dy", "Er", "Yb", "Lu"];
          const rad = [103, 101, 98, 96, 94, 91, 89, 87, 86];
          const plt = plotArea(ctx, { w, h }, -0.4, 8.4, 80, 110, P).grid(1, 5).axes("Ln³⁺ ion", "r (pm)");
          ctx.save(); ctx.strokeStyle = P.warm; ctx.lineWidth = 2.8; ctx.beginPath();
          rad.forEach((v, i) => (i ? ctx.lineTo(plt.px(i), plt.py(v)) : ctx.moveTo(plt.px(i), plt.py(v)))); ctx.stroke(); ctx.restore();
          rad.forEach((v, i) => plt.dot(i, v, P.warm, 4.8, ions[i], null));
          st.memo = { mode: "ln" };
        }
      },
      readout(st) {
        return {
          formula: st.memo.mode === "twin"
            ? `<b>Zr (160 pm) ≈ Hf (159 pm)</b>  ·  Same size = almost identical chemical properties!`
            : `<b>La³⁺ (103 pm) → Lu³⁺ (86 pm)</b>  ·  Basicity of Ln(OH)₃ <b>decreases</b> left → right!`,
        };
      },
    },

    coordisomer: {
      title: "Werner's Theory & AgCl Precipitation",
      summary: "Toggle the cobalt-ammine series — only Cl⁻ ions OUTSIDE the square brackets [ ] precipitate with excess AgNO₃!",
      animated: false,
      modes: [{ id: "cmp", label: "Complex", value: "c2", options: [
        ["c3", "[Co(NH₃)₆]Cl₃"], ["c2", "[Co(NH₃)₅Cl]Cl₂"],
        ["c1", "[Co(NH₃)₄Cl₂]Cl"], ["c0", "[Co(NH₃)₃Cl₃]"],
        ["cis", "cis-[Co(en)₂Cl₂]⁺"], ["trans", "trans-[Co(en)₂Cl₂]⁺"],
      ]}],
      presets: [
        { label: "3 mol AgCl (4 ions)", set: { cmp: "c3" } },
        { label: "0 mol AgCl", set: { cmp: "c0" } },
        { label: "Optically Active (cis)", set: { cmp: "cis" } },
      ],
      tip: "<b>Primary valency</b> = oxidation state (ionisable, dashed). <b>Secondary valency</b> = coordination number (inside [ ], fixed geometry!). <b>cis-[M(AA)₂b₂]</b> is optically active; <b>trans</b> is meso/inactive!",
      render(ctx, { w, h, P }, st) {
        const db = {
          c3:    { f: "[Co(NH₃)₆]³⁺ + 3 Cl⁻", agcl: 3, ions: 4, opt: "—", cond: "Highest (3:1)" },
          c2:    { f: "[Co(NH₃)₅Cl]²⁺ + 2 Cl⁻", agcl: 2, ions: 3, opt: "—", cond: "High (2:1)" },
          c1:    { f: "[Co(NH₃)₄Cl₂]⁺ + 1 Cl⁻", agcl: 1, ions: 2, opt: "—", cond: "Moderate (1:1)" },
          c0:    { f: "[Co(NH₃)₃Cl₃]⁰ (neutral)", agcl: 0, ions: 0, opt: "—", cond: "Non-electrolyte!" },
          cis:   { f: "cis-[Co(en)₂Cl₂]⁺ (NO plane!)", agcl: 1, ions: 2, opt: "ACTIVE (d/l pair)", cond: "Chiral!" },
          trans: { f: "trans-[Co(en)₂Cl₂]⁺ (plane!)", agcl: 1, ions: 2, opt: "INACTIVE (POS)", cond: "Achiral!" },
        }[st.params.cmp];
        // Draw Coordination Sphere [ ... ]
        const sx = w * 0.34, sy = h * 0.48;
        draw.rect(ctx, sx, sy, 232, 134, P.fillSoft, P.primary, 16);
        draw.label(ctx, "Inside [ ] — Non-ionisable", sx, sy - 76, P.primary, 10, "center", "700");
        const ligs = [];
        for (let i = 0; i < 6; i++) {
          const ang = (i * 60) * DEG;
          const isCl = (st.params.cmp === "c2" && i === 0) || (st.params.cmp === "c1" && (i === 0 || i === 3))
            || (st.params.cmp === "c0" && (i === 0 || i === 2 || i === 4))
            || (st.params.cmp === "cis" && (i === 0 || i === 1))
            || (st.params.cmp === "trans" && (i === 0 || i === 3));
          const lx = sx + 74 * Math.cos(ang), ly = sy + 48 * Math.sin(ang);
          draw.line(ctx, sx, sy, lx, ly, isCl ? P.green : P.primary, 2);
          ligs.push([lx, ly, isCl]);
        }
        draw.circle(ctx, sx, sy, 26, P.warm, P.bg, 2);
        draw.label(ctx, "Co³⁺", sx, sy + 4, "#fff", 12, "center", "700");
        ligs.forEach(([lx, ly, isCl]) => {
          draw.circle(ctx, lx, ly, 15, isCl ? P.green : P.bgAlt, isCl ? P.bg : P.primary, 1.5);
          draw.label(ctx, isCl ? "Cl⁻" : (st.params.cmp === "cis" || st.params.cmp === "trans" ? "en" : "NH₃"), lx, ly + 3.5, isCl ? "#fff" : P.ink, 8.8, "center", "700");
        });
        // Outside counter-ions & AgCl ppt tube
        const tx = w * 0.78, ty = h * 0.50;
        draw.rect(ctx, tx, ty, 66, 134, P.bgAlt, P.axis, 12);
        draw.label(ctx, "+ excess AgNO₃", tx, ty - 76, P.muted, 10, "center", "700");
        if (db.agcl > 0) {
          const pptH = 18 + db.agcl * 22;
          draw.rect(ctx, tx, ty + 67 - pptH / 2, 60, pptH, "#f8fafc", P.soft, 6, 0, `${db.agcl} AgCl↓`, "#334155");
        } else {
          draw.label(ctx, "No ppt!", tx, ty + 4, P.rose, 12, "center", "700");
        }
        st.memo = db;
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["AgCl Precipitate", `${m.agcl} mol`, m.agcl > 0 ? "green" : "rose"],
            ["Total Ions", String(m.ions), "accent"],
            ["Optical Activity", m.opt, m.opt.startsWith("ACTIVE") ? "green" : "amber"],
          ],
          formula: `<b>${m.f}</b>  ·  Conductivity: ${m.cond}`,
        };
      },
    },

    saltanalysis: {
      title: "Salt Analysis: Flames, Cations 0–VI, Anions A–C & Borax Bead",
      summary: "Complete 11th & 12th CBSE + JEE salt analysis lab: live Bunsen flames, Group 0–VI cation precipitates, Anion A–C reagents & Borax bead oxidising/reducing colours!",
      modes: [
        { id: "mode", label: "Test", value: "flame", options: [
          ["flame", "🔥 Flame"],
          ["group", "🧪 Cations 0–VI"],
          ["anion", "🧫 Anions A–C"],
          ["bead", "💎 Borax Bead"],
        ]},
        { id: "ion", label: "Sample", value: "cu", options: [
          ["li", "Li⁺/Sr²⁺"], ["na", "Na⁺"], ["k", "K⁺"], ["ca", "Ca²⁺"], ["ba", "Ba²⁺"], ["cu", "Cu²⁺"],
        ]},
      ],
      presets: [
        { label: "Apple Green (Ba²⁺)", set: { mode: "flame", ion: "ba" } },
        { label: "Cations 0–VI", set: { mode: "group" } },
        { label: "Anions A–C", set: { mode: "anion" } },
        { label: "Borax Bead", set: { mode: "bead" } },
      ],
      tip: "<b>Classic Separation:</b> 0 (NaOH/Nessler's) → I (dil. HCl) → II (H₂S+HCl) → III (NH₄OH+NH₄Cl) → IV (H₂S+NH₄OH) → V ((NH₄)₂CO₃) → VI (Na₂HPO₄ → Mg²⁺). Remove interfering PO₄³⁻, C₂O₄²⁻, BO₃³⁻, F⁻ before Group III!",
      render(ctx, { w, h, P }, st) {
        const mode = st.params.mode;
        const compact = w < 480;
        if (mode === "flame") {
          const flames = {
            li: { col: "#dc2626", glow: "#ef4444", name: "Crimson Red", nm: "671 nm (Li⁺ / Sr²⁺)" },
            na: { col: "#f59e0b", glow: "#fde047", name: "Golden Yellow", nm: "589 nm (Na⁺)" },
            k:  { col: "#a855f7", glow: "#e9d5ff", name: "Lilac / Violet", nm: "766 nm (K⁺ · cobalt glass)" },
            ca: { col: "#ea580c", glow: "#fb923c", name: "Brick Red", nm: "622 nm (Ca²⁺)" },
            ba: { col: "#22c55e", glow: "#86efac", name: "Apple Green", nm: "524 nm (Ba²⁺)" },
            cu: { col: "#06b6d4", glow: "#2dd4bf", name: "Bluish Green", nm: "510 nm (Cu²⁺)" },
          };
          const f = flames[st.params.ion] || flames.cu;
          const cx = compact ? w * 0.27 : w * 0.34;
          const base = h - (compact ? 32 : 38);
          draw.rect(ctx, cx, base - 24, compact ? 18 : 22, compact ? 44 : 52, "#64748b", P.ink, 4);
          draw.rect(ctx, cx, base, compact ? 58 : 76, 11, "#475569", P.ink, 4);
          const sway = Math.sin(st.t * 8) * (compact ? 3.5 : 5);
          const fh = compact ? 118 : 158;
          draw.glow(ctx, cx, base - fh * 0.65, compact ? 62 : 90, f.glow, 0.36);
          ctx.save(); ctx.fillStyle = f.col; ctx.beginPath();
          ctx.moveTo(cx - (compact ? 21 : 28), base - 46);
          ctx.quadraticCurveTo(cx - (compact ? 26 : 34), base - fh * 0.72, cx + sway, base - fh);
          ctx.quadraticCurveTo(cx + (compact ? 26 : 34), base - fh * 0.72, cx + (compact ? 21 : 28), base - 46);
          ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.save(); ctx.fillStyle = f.glow; ctx.globalAlpha = 0.72; ctx.beginPath();
          ctx.moveTo(cx - (compact ? 11 : 14), base - 48);
          ctx.quadraticCurveTo(cx - (compact ? 12 : 16), base - fh * 0.56, cx + sway * 0.6, base - fh * 0.74);
          ctx.quadraticCurveTo(cx + (compact ? 12 : 16), base - fh * 0.56, cx + (compact ? 11 : 14), base - 48);
          ctx.closePath(); ctx.fill(); ctx.restore();
          const cardX = compact ? w * 0.69 : w * 0.71;
          const cardW = compact ? w * 0.56 : w * 0.44;
          draw.rect(ctx, cardX, h * 0.50, cardW, compact ? 108 : 122, P.bgAlt, f.col, 14);
          draw.label(ctx, f.name, cardX, h * 0.50 - 20, f.col, compact ? 15 : 19, "center", "700");
          draw.label(ctx, f.nm, cardX, h * 0.50 + 6, P.ink, compact ? 10 : 12, "center", "600");
          draw.label(ctx, "Be²⁺ & Mg²⁺: NO flame colour!", cardX, h * 0.50 + 30, P.muted, compact ? 9 : 10, "center", "600");
          st.memo = { mode: "flame", f };
        } else if (mode === "group") {
          const groups = [
            ["Grp 0", "NaOH+Δ", "#92400e", "NH₄⁺", "Brown (Nessler)"],
            ["Grp I", "dil. HCl", "#f8fafc", "Ag, Pb, Hg₂", "White Cl⁻"],
            ["Grp II", "H₂S+HCl", "#1e293b", "Cu, Pb, Hg, Cd", "Blk / Yel S²⁻"],
            ["Grp III", "NH₄OH/Cl", "#9a3412", "Fe, Al, Cr", "Red/Wht/Grn"],
            ["Grp IV", "H₂S/OH⁻", "#cbd5e1", "Zn, Mn, Ni, Co", "Wht/Buf/Blk"],
            ["Grp V–VI", "CO₃/PO₄", "#e2e8f0", "Ba,Sr,Ca · Mg", "White ppt"],
          ];
          if (compact) {
            // 2 columns x 3 rows — zero horizontal overlap even on 320px phones!
            const padX = 12, gap = 8;
            const cw = (w - padX * 2 - gap) / 2;
            const ch = (h - 32 - gap * 2) / 3;
            groups.forEach(([g, reg, col, ions, ppt], i) => {
              const colIdx = i % 2, rowIdx = Math.floor(i / 2);
              const cx = padX + colIdx * (cw + gap) + cw / 2;
              const cy = 16 + rowIdx * (ch + gap) + ch / 2;
              draw.rect(ctx, cx, cy, cw, ch, P.bgAlt, P.axis, 10);
              draw.rect(ctx, cx - cw / 2 + 18, cy, 18, ch - 18, col, P.soft, 6);
              draw.label(ctx, `${g} · ${reg}`, cx - cw / 2 + 34, cy - 11, P.ink, 9.6, "left", "700");
              draw.label(ctx, ions, cx - cw / 2 + 34, cy + 4, P.primary, 8.8, "left", "700");
              draw.label(ctx, ppt, cx - cw / 2 + 34, cy + 18, P.muted, 8.2, "left", "600");
            });
          } else {
            const pad = 20, cw = (w - pad * 2) / 6;
            const tubeH = Math.min(126, h - 115);
            groups.forEach(([g, reg, col, ions, ppt], i) => {
              const x = pad + i * cw + cw / 2;
              draw.rect(ctx, x, h * 0.45, 40, tubeH, P.bgAlt, P.axis, 16);
              draw.rect(ctx, x, h * 0.45 + tubeH * 0.28, 34, 32, col, P.soft, 6);
              draw.label(ctx, g, x, 26, P.ink, 11.2, "center", "700");
              draw.label(ctx, reg, x, 42, P.primary, 8.8, "center", "700");
              draw.label(ctx, ions, x, h - 38, P.ink, 8.5, "center", "700");
              draw.label(ctx, ppt, x, h - 22, P.muted, 8.2, "center", "600");
            });
          }
          st.memo = { mode: "group" };
        } else if (mode === "anion") {
          const cards = [
            { t: "Group A · dil. H₂SO₄", col: "#0284c7", rows: [
              "CO₃²⁻ → CO₂ (lime milky)",
              "S²⁻ → H₂S (Pb-Ac black)",
              "SO₃²⁻ → SO₂ (Cr₂O₇²⁻ green)",
              "NO₂⁻ → brown NO₂ (dil.!)",
              "AcO⁻ → vinegar / red Fe³⁺",
            ]},
            { t: "Group B · conc. H₂SO₄", col: "#d97706", rows: [
              "Cl⁻ → Chromyl CrO₂Cl₂ red",
              "Br⁻ → Br₂ orange layer",
              "I⁻ → I₂ violet layer",
              "NO₃⁻ → Brown Ring (+1 Fe)",
              "C₂O₄²⁻ → CO+CO₂ · KMnO₄",
            ]},
            { t: "Group C · Independent", col: "#16a34a", rows: [
              "SO₄²⁻ → BaSO₄ white",
              "  (insol. in conc. HCl!)",
              "PO₄³⁻ → Amm. molybdate",
              "  canary yellow ppt",
              "Remove PO₄/Ox before Grp III",
            ]},
          ];
          if (compact) {
            const compactRows = [
              { t: "Group A · dil. H₂SO₄", col: "#0284c7", l1: "CO₃²⁻ milky · S²⁻ black · SO₃²⁻ green", l2: "NO₂⁻ brown (dil.) · AcO⁻ vinegar/Fe³⁺" },
              { t: "Group B · conc. H₂SO₄", col: "#d97706", l1: "Cl⁻ Chromyl · Br⁻ orange · I⁻ violet", l2: "NO₃⁻ Brown Ring · C₂O₄²⁻ KMnO₄" },
              { t: "Group C · Independent", col: "#16a34a", l1: "SO₄²⁻ → BaSO₄ white (insol. HCl)", l2: "PO₄³⁻ → canary yellow molybdate" },
            ];
            const pad = 10, gap = 7;
            const ch = (h - 20 - gap * 2) / 3;
            compactRows.forEach((c, i) => {
              const cy = 10 + i * (ch + gap) + ch / 2;
              draw.rect(ctx, w / 2, cy, w - pad * 2, ch, P.bgAlt, c.col, 10);
              draw.label(ctx, c.t, 20, cy - ch / 2 + 16, c.col, 9.8, "left", "800");
              draw.label(ctx, c.l1, 20, cy + 3, P.ink, 8.6, "left", "600");
              draw.label(ctx, c.l2, 20, cy + 18, P.muted, 8.4, "left", "600");
            });
          } else {
            const pad = 16, gap = 12, cw = (w - pad * 2 - gap * 2) / 3;
            cards.forEach((c, i) => {
              const cx = pad + i * (cw + gap) + cw / 2;
              draw.rect(ctx, cx, h / 2, cw, h - 36, P.bgAlt, c.col, 12);
              draw.label(ctx, c.t, cx, 36, c.col, 11.2, "center", "800");
              c.rows.forEach((line, j) => {
                draw.label(ctx, line, pad + i * (cw + gap) + 12, 68 + j * 30, P.ink, 9.6, "left", "600");
              });
            });
          }
          st.memo = { mode: "anion" };
        } else {
          // Borax Bead Oxidising vs Reducing matrix
          const beads = [
            ["Cu²⁺", "#2563eb", "Blue", "#dc2626", "Opaque red"],
            ["Fe²⁺/³⁺", "#eab308", "Yellow", "#16a34a", "Bottle grn"],
            ["Co²⁺", "#1d4ed8", "Deep blue", "#1d4ed8", "Deep blue"],
            ["Ni²⁺", "#92400e", "Brown", "#64748b", "Grey opaq."],
            ["Mn²⁺", "#9333ea", "Violet", "#e2e8f0", "Colourless"],
            ["Cr³⁺", "#15803d", "Green", "#15803d", "Green"],
          ];
          draw.label(ctx, "Borax Bead (cold): Oxidising vs Reducing Flame", w / 2, 24, P.ink, compact ? 11 : 13, "center", "800");
          const top = 46, rowH = (h - top - 14) / beads.length;
          const xIon = compact ? 22 : 42;
          const xOx = compact ? w * 0.42 : w * 0.40;
          const xRd = compact ? w * 0.77 : w * 0.74;
          draw.label(ctx, "OXIDISING", xOx, 40, P.primary, compact ? 8.2 : 9.4, "center", "700");
          draw.label(ctx, "REDUCING", xRd, 40, P.muted, compact ? 8.2 : 9.4, "center", "700");
          beads.forEach(([ion, c1, n1, c2, n2], i) => {
            const y = top + i * rowH + rowH / 2 + 4;
            draw.label(ctx, ion, xIon, y + 3, P.ink, compact ? 10 : 11.5, "left", "800");
            ctx.save();
            ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(xOx - (compact ? 26 : 36), y, compact ? 7.5 : 9, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = P.axis; ctx.lineWidth = 1; ctx.stroke();
            ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(xRd - (compact ? 26 : 36), y, compact ? 7.5 : 9, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = P.axis; ctx.lineWidth = 1; ctx.stroke();
            ctx.restore();
            draw.label(ctx, n1, xOx - (compact ? 14 : 20), y + 3, P.ink, compact ? 8.6 : 10, "left", "600");
            draw.label(ctx, n2, xRd - (compact ? 14 : 20), y + 3, P.ink, compact ? 8.6 : 10, "left", "600");
          });
          st.memo = { mode: "bead" };
        }
      },
      readout(st) {
        if (st.memo.mode === "flame") {
          return { metrics: [["Flame Colour", st.memo.f.name, "accent"], ["Emission", st.memo.f.nm]], formula: `Be²⁺ &amp; Mg²⁺ have high IE₁ → <b>NO visible flame colour</b> (common JEE trap!)` };
        }
        if (st.memo.mode === "anion") {
          return { formula: `<b>CO₃²⁻ vs SO₃²⁻:</b> Both turn lime water milky — test K₂Cr₂O₇ paper (only SO₂ turns it <b>green</b>!). <b>Chromyl Chloride fails</b> for covalent AgCl, HgCl₂, PbCl₂, SnCl₄!` };
        }
        if (st.memo.mode === "bead") {
          return { formula: `<b>Co²⁺ stays deep blue</b> in BOTH flames; <b>Cu²⁺</b> flips blue → red metal; <b>Mn²⁺</b> flips violet → colourless!` };
        }
        return { formula: `<b>Group II</b>: acidic H₂S (low [S²⁻]); <b>Group III</b>: NH₄OH+NH₄Cl (low [OH⁻]); <b>Group IV</b>: basic H₂S (high [S²⁻]); <b>Group VI</b>: Mg(NH₄)PO₄!` };
      },
    },
  };

  SL.register("chemistry", MODELS);
})();
