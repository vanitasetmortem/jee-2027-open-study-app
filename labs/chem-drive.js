/* JEE Main 2027 Studio Lab — Drive Chemistry Visual Pack (3 Interactive Models)
 * 1. heating     — Thermal Decomposition Crucible, Gas Plumes & Colour Timeline
 * 2. reductant   — Reducing Agent Chemoselectivity Board (LAH / NaBH₄ / B₂H₆ / H₂)
 * 3. parallelkin — 1st-Order Parallel Kinetics Live Decay Curves & E_a,eff
 */
(() => {
  const SL = window.StudioLab;
  const { clamp, fmtNum, draw } = SL;

  const MODELS = {
    heating: {
      title: "Heating Effects — Crucible, Gases & Colour Timeline",
      summary: "Drag the temperature from 25°C to 1150°C and watch real salts change colour, release gases, and hit every JEE Main thermal decomposition threshold!",
      fav: true,
      modes: [{
        id: "salt", label: "Salt", value: "cuso4", options: [
          ["cuso4", "Blue Vitriol"],
          ["feso4", "Green Vitriol"],
          ["gypsum", "Gypsum / POP"],
          ["dichr", "(NH₄)₂Cr₂O₇"],
          ["cocl2", "CoCl₂·6H₂O"],
          ["kmno4", "KMnO₄"],
          ["pb3o4", "Pb₃O₄"],
        ],
      }],
      sliders: [
        { id: "temp", label: "Temperature", min: 25, max: 1150, step: 5, value: 250, unit: "°C", dec: 0 },
      ],
      presets: [
        { label: "POP (140°C)", set: { salt: "gypsum", temp: 140 } },
        { label: "Green Vitriol (700°C)", set: { salt: "feso4", temp: 700 } },
        { label: "Blue Vitriol (850°C)", set: { salt: "cuso4", temp: 850 } },
        { label: "Volcano! (250°C)", set: { salt: "dichr", temp: 250 } },
      ],
      tip: "<b>#1 NTA rule:</b> Green vitriol (FeSO₄·7H₂O) gives <b>BOTH SO₂ AND SO₃</b> directly! For ammonium salts: oxidising anion → <b>N₂ / N₂O</b>; non-oxidising → <b>NH₃</b>.",
      render(ctx, { w, h, P }, st) {
        const DB = {
          cuso4: {
            name: "CuSO₄·5H₂O (Blue Vitriol)",
            stages: [
              { t: 25,   lbl: "CuSO₄·5H₂O", col: "#2563eb", gas: "",          eq: "CuSO₄·5H₂O (royal blue)" },
              { t: 100,  lbl: "CuSO₄·H₂O",  col: "#93c5fd", gas: "H₂O↑",      eq: "CuSO₄·5H₂O →(100°C) CuSO₄·H₂O + 4H₂O↑" },
              { t: 220,  lbl: "CuSO₄",      col: "#f1f5f9", gas: "H₂O↑",      eq: "CuSO₄·H₂O →(220°C) CuSO₄ (white) + H₂O↑" },
              { t: 750,  lbl: "CuO",        col: "#1e293b", gas: "SO₃↑",      eq: "CuSO₄ →(750°C) CuO (black) + SO₃↑" },
              { t: 800,  lbl: "CuO",        col: "#1e293b", gas: "SO₂ + O₂↑", eq: "CuSO₄ →(>800°C) CuO + SO₂↑ + ½O₂↑" },
              { t: 1100, lbl: "Cu₂O",       col: "#b91c1c", gas: "O₂↑",       eq: "2CuO →(1100°C) Cu₂O (red) + ½O₂↑" },
            ],
          },
          feso4: {
            name: "FeSO₄·7H₂O (Green Vitriol)",
            stages: [
              { t: 25,  lbl: "FeSO₄·7H₂O", col: "#4ade80", gas: "",          eq: "FeSO₄·7H₂O (pale green crystals)" },
              { t: 300, lbl: "FeSO₄",      col: "#e2e8f0", gas: "H₂O↑",      eq: "FeSO₄·7H₂O →(300°C) FeSO₄ (white) + 7H₂O↑" },
              { t: 600, lbl: "Fe₂O₃",      col: "#991b1b", gas: "SO₂ + SO₃↑", eq: "2FeSO₄ →(Δ) Fe₂O₃ (red-brown) + SO₂↑ + SO₃↑" },
            ],
          },
          gypsum: {
            name: "CaSO₄·2H₂O (Gypsum → POP)",
            stages: [
              { t: 25,   lbl: "Gypsum",     col: "#e2e8f0", gas: "",     eq: "CaSO₄·2H₂O (hard crystalline solid)" },
              { t: 120,  lbl: "POP (½H₂O)", col: "#f8fafc", gas: "H₂O↑", eq: "CaSO₄·2H₂O →(120–150°C) CaSO₄·½H₂O + 1½H₂O↑" },
              { t: 220,  lbl: "Dead Burnt", col: "#cbd5e1", gas: "H₂O↑", eq: "POP →(>200°C) CaSO₄ (dead burnt, won't set!)" },
              { t: 1100, lbl: "CaO",        col: "#f1f5f9", gas: "SO₃↑", eq: "CaSO₄ →(1100°C) CaO + SO₃↑" },
            ],
          },
          dichr: {
            name: "(NH₄)₂Cr₂O₇ (Volcano Rxn)",
            stages: [
              { t: 25,  lbl: "(NH₄)₂Cr₂O₇", col: "#f97316", gas: "",           eq: "(NH₄)₂Cr₂O₇ (bright orange solid)" },
              { t: 185, lbl: "Cr₂O₃",       col: "#15803d", gas: "N₂ + H₂O↑",  eq: "(NH₄)₂Cr₂O₇ →(Δ) Cr₂O₃ (green!) + N₂↑ + 4H₂O↑" },
            ],
          },
          cocl2: {
            name: "CoCl₂·6H₂O (Moisture Test)",
            stages: [
              { t: 25,  lbl: "CoCl₂·6H₂O", col: "#f472b6", gas: "",     eq: "CoCl₂·6H₂O (pink hydrated salt)" },
              { t: 50,  lbl: "CoCl₂·4H₂O", col: "#60a5fa", gas: "H₂O↑", eq: "CoCl₂·6H₂O →(50°C) CoCl₂·4H₂O (blue)" },
              { t: 58,  lbl: "CoCl₂·2H₂O", col: "#7c3aed", gas: "H₂O↑", eq: "CoCl₂·4H₂O →(58°C) CoCl₂·2H₂O (red-violet)" },
              { t: 140, lbl: "CoCl₂",      col: "#1d4ed8", gas: "H₂O↑", eq: "CoCl₂·2H₂O →(140°C) CoCl₂ (deep blue anhydrous)" },
            ],
          },
          kmno4: {
            name: "KMnO₄ (Permanganate)",
            stages: [
              { t: 25,  lbl: "KMnO₄",          col: "#581c87", gas: "",    eq: "KMnO₄ (dark purple crystals)" },
              { t: 240, lbl: "K₂MnO₄ + MnO₂",  col: "#15803d", gas: "O₂↑", eq: "2KMnO₄ →(513 K / 240°C) K₂MnO₄ (green) + MnO₂ (black) + O₂↑" },
            ],
          },
          pb3o4: {
            name: "Pb₃O₄ (Red Lead)",
            stages: [
              { t: 25,  lbl: "Pb₃O₄",     col: "#dc2626", gas: "",    eq: "Pb₃O₄ (red lead / sindoor)" },
              { t: 500, lbl: "PbO (Lith)", col: "#facc15", gas: "O₂↑", eq: "2Pb₃O₄ →(>500°C) 6PbO (yellow litharge) + O₂↑" },
            ],
          },
        }[st.params.salt];

        const T = st.params.temp;
        let activeIdx = 0;
        DB.stages.forEach((sg, i) => { if (T >= sg.t) activeIdx = i; });
        const cur = DB.stages[activeIdx];
        const heatFrac = clamp((T - 25) / 1125, 0, 1);

        // Crucible + Flame on left
        const cx = w * 0.25, cy = h * 0.45;
        draw.label(ctx, DB.name, cx, 22, P.ink, 11.5, "center", "700");

        // Animated gas particles when decomposing
        if (cur.gas) {
          for (let i = 0; i < 9; i++) {
            const ph = ((st.t * 0.75 + i * 0.14) % 1);
            const gx = cx - 28 + ((i * 19) % 56) + Math.sin(st.t * 3 + i) * 5;
            const gy = cy - 18 - ph * 64;
            ctx.save();
            ctx.globalAlpha = (1 - ph) * 0.72;
            draw.circle(ctx, gx, gy, 3.2 + ph * 4.5, cur.gas.includes("SO") ? "#fbbf24" : cur.gas.includes("O₂") ? "#38bdf8" : "#cbd5e1", null, 0);
            ctx.restore();
          }
          draw.pill(ctx, `Gas: ${cur.gas}`, cx, 46, P, P.warm, "center");
        } else {
          draw.pill(ctx, "No decomposition yet", cx, 46, P, P.muted, "center");
        }

        // Porcelain crucible bowl
        ctx.save();
        ctx.fillStyle = P.bgAlt;
        ctx.strokeStyle = P.axis;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 46, cy - 10);
        ctx.lineTo(cx + 46, cy - 10);
        ctx.lineTo(cx + 31, cy + 36);
        ctx.lineTo(cx - 31, cy + 36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Solid inside crucible (smooth colour mound)
        ctx.fillStyle = cur.col;
        ctx.beginPath();
        ctx.moveTo(cx - 38, cy + 4);
        ctx.quadraticCurveTo(cx, cy - 18, cx + 38, cy + 4);
        ctx.lineTo(cx + 28, cy + 33);
        ctx.lineTo(cx - 28, cy + 33);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Label below crucible with clean clearance above max flame tip
        draw.label(ctx, cur.lbl, cx, cy + 52, P.ink, 10.5, "center", "700");

        // Bunsen burner + flame height scales with temperature
        const flameBaseY = cy + 96;
        const flameH = 9 + heatFrac * 24 + (st.running ? Math.sin(st.t * 14) * 2.2 : 0);
        ctx.save();
        const grad = ctx.createLinearGradient(cx, flameBaseY + 4, cx, flameBaseY - flameH);
        grad.addColorStop(0, heatFrac > 0.45 ? "#2563eb" : "#38bdf8");
        grad.addColorStop(0.55, heatFrac > 0.3 ? "#60a5fa" : "#fbbf24");
        grad.addColorStop(1, heatFrac > 0.65 ? "#f8fafc" : "#f97316");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx - 11, flameBaseY);
        ctx.quadraticCurveTo(cx - 14, flameBaseY - flameH * 0.5, cx, flameBaseY - flameH);
        ctx.quadraticCurveTo(cx + 14, flameBaseY - flameH * 0.5, cx + 11, flameBaseY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        draw.rect(ctx, cx, flameBaseY + 8, 18, 15, "#475569", P.axis, 3);
        draw.label(ctx, `${Math.round(T)}°C`, cx, flameBaseY + 31, P.warm, 12, "center", "800");

        // Right panel: Temperature Phase Timeline Bar
        const rx = w * 0.48, rw = w * 0.48, ry = 54;
        draw.label(ctx, "Phase & Colour Timeline (25°C → 1150°C)", rx + rw / 2, 24, P.muted, 10.5, "center", "700");
        const barW = rw;
        DB.stages.forEach((sg, i) => {
          const t0 = sg.t;
          const t1 = i < DB.stages.length - 1 ? DB.stages[i + 1].t : 1150;
          const x0 = rx + ((t0 - 25) / 1125) * barW;
          const x1 = rx + ((t1 - 25) / 1125) * barW;
          const segW = Math.max(8, x1 - x0);
          ctx.save();
          ctx.fillStyle = sg.col;
          ctx.fillRect(x0, ry, segW, 24);
          ctx.strokeStyle = i === activeIdx ? P.ink : "rgba(0,0,0,0.28)";
          ctx.lineWidth = i === activeIdx ? 2.2 : 0.8;
          ctx.strokeRect(x0, ry, segW, 24);
          ctx.restore();
        });
        // Temperature marker arrow
        const mx = rx + clamp((T - 25) / 1125, 0, 1) * barW;
        draw.arrow(ctx, mx, ry - 14, mx, ry - 1, P.warm, 2.2);

        // Stage list below bar
        const rowH = Math.min(30, (h - ry - 52) / Math.max(2, DB.stages.length));
        DB.stages.forEach((sg, i) => {
          const y = ry + 48 + i * rowH;
          const isAct = i === activeIdx;
          if (isAct) draw.rect(ctx, rx + rw / 2, y - 3, rw + 4, rowH - 3, P.fillSoft, P.primary, 7);
          draw.circle(ctx, rx + 11, y - 3, 6.5, sg.col, isAct ? P.ink : P.axis, 1.3);
          draw.label(ctx, `${sg.t}°C+`, rx + 26, y + 1, isAct ? P.primary : P.muted, 9.8, "left", "700");
          draw.label(ctx, sg.lbl, rx + 76, y + 1, isAct ? P.ink : P.muted, 10.2, "left", isAct ? "700" : "500");
          if (sg.gas) draw.label(ctx, sg.gas, rx + rw - 8, y + 1, P.warm, 9.4, "right", "700");
        });
        st.memo = { cur, name: DB.name };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Solid Now", m.cur.lbl, "accent"],
            ["Gas Evolved", m.cur.gas || "None", m.cur.gas ? "green" : "muted"],
            ["Temp", `${Math.round(st.params.temp)} °C`],
          ],
          formula: `<b>${m.cur.eq}</b>`,
        };
      },
    },

    reductant: {
      title: "Reducing Agent Chemoselectivity Board",
      summary: "Switch between LiAlH₄, NaBH₄, B₂H₆/THF, and H₂/Cat — watch ONLY the matching functional groups transform while spared groups stay locked!",
      fav: true,
      modes: [{
        id: "reg", label: "Reagent", value: "b2h6", options: [
          ["lah", "LiAlH₄ / Ether"],
          ["nabh4", "NaBH₄ / MeOH"],
          ["b2h6", "B₂H₆ / THF"],
          ["h2", "H₂ / Pd-C"],
        ],
      }],
      presets: [
        { label: "B₂H₆ picks –COOH!", set: { reg: "b2h6" } },
        { label: "NaBH₄ spares ester", set: { reg: "nabh4" } },
        { label: "LAH spares C=C", set: { reg: "lah" } },
        { label: "H₂ hits alkenes", set: { reg: "h2" } },
      ],
      tip: "<b>Classic JEE Trap:</b> <b>B₂H₆/THF</b> loves electron-rich acids (<b>–COOH → –CH₂OH</b>) while sparing <b>–COCl &amp; –NO₂</b> (and cyclic esters!). <b>LiAlH₄</b> destroys almost everything polar, yet <b>spares isolated C=C</b>!",
      render(ctx, { w, h, P }, st) {
        const reg = st.params.reg;
        const groups = [
          { lbl: "Aldehyde",  src: "–CHO",    dst: "–CH₂OH",  lah: 1, nabh4: 1, b2h6: 1, h2: 1 },
          { lbl: "Ketone",    src: ">C=O",    dst: ">CH–OH",  lah: 1, nabh4: 1, b2h6: 1, h2: 1 },
          { lbl: "Acid",      src: "–COOH",   dst: "–CH₂OH",  lah: 1, nabh4: 0, b2h6: 1, h2: 0 },
          { lbl: "Ester",     src: "–COOR",   dst: "–CH₂OH",  lah: 1, nabh4: 0, b2h6: 1, h2: 1 },
          { lbl: "Acyl Cl",   src: "–COCl",   dst: "–CH₂OH",  lah: 1, nabh4: 1, b2h6: 0, h2: 1 },
          { lbl: "Amide",     src: "–CONH₂",  dst: "–CH₂NH₂", lah: 1, nabh4: 0, b2h6: 1, h2: 1 },
          { lbl: "Nitrile",   src: "–CN",     dst: "–CH₂NH₂", lah: 1, nabh4: 0, b2h6: 1, h2: 1 },
          { lbl: "Alkene",    src: "C=C",     dst: "–CH–CH–", lah: 0, nabh4: 0, b2h6: 1, h2: 1 },
        ];
        const info = {
          lah:   { name: "LiAlH₄ (Dry Ether → H₃O⁺)", note: "Strongest hydride donor · Spares isolated C=C & C≡C" },
          nabh4: { name: "NaBH₄ (MeOH / EtOH)",       note: "Mild & selective · Spares –COOH, –COOR, –CONH₂, –CN, C=C" },
          b2h6:  { name: "B₂H₆ / THF (Diborane)",     note: "Electrophilic! Hits –COOH & C=C · Spares –COCl & cyclic ester!" },
          h2:    { name: "H₂ / Pd-C (Catalytic)",     note: "Great for C=C, C≡C, –CN · Does NOT reduce –COOH!" },
        }[reg];

        draw.label(ctx, info.name, w / 2, 24, P.primary, 13, "center", "800");
        draw.label(ctx, info.note, w / 2, 42, P.muted, 10.2, "center", "600");

        const cols = 4, rows = 2;
        const padX = 18, topY = 60, gap = 12;
        const cw = (w - padX * 2 - gap * (cols - 1)) / cols;
        const ch = (h - topY - 26 - gap) / rows;
        let hit = 0;
        const pulse = st.running ? 0.5 + 0.5 * Math.sin(st.t * 4) : 1;

        groups.forEach((g, idx) => {
          const r = Math.floor(idx / cols), c = idx % cols;
          const bx = padX + c * (cw + gap) + cw / 2;
          const by = topY + r * (ch + gap) + ch / 2;
          const ok = Boolean(g[reg]);
          if (ok) hit++;

          const fill = ok ? (P.dark ? `rgba(74,222,128,${0.10 + pulse * 0.06})` : `rgba(22,163,74,${0.10 + pulse * 0.05})`) : P.bgAlt;
          const stroke = ok ? P.green : P.soft;
          draw.rect(ctx, bx, by, cw, ch, fill, stroke, 12);

          draw.label(ctx, g.lbl, bx, by - ch * 0.28, P.muted, 9.6, "center", "700");
          draw.label(ctx, g.src, bx, by - 4, P.ink, 13, "center", "800");
          if (ok) {
            draw.label(ctx, `→ ${g.dst}`, bx, by + 16, P.green, 11.2, "center", "800");
            draw.label(ctx, "✓ REDUCED", bx, by + ch * 0.36, P.green, 8.8, "center", "800");
          } else {
            draw.label(ctx, "— no rxn —", bx, by + 16, P.muted, 10, "center", "600");
            draw.label(ctx, "✗ SPARED", bx, by + ch * 0.36, P.rose, 8.8, "center", "700");
          }
        });
        st.memo = { hit, total: groups.length, name: info.name };
      },
      readout(st) {
        return {
          metrics: [
            ["Groups Reduced", `${st.memo.hit} / ${st.memo.total}`, "green"],
            ["Groups Spared", `${st.memo.total - st.memo.hit} / ${st.memo.total}`, "warm"],
          ],
          formula: `Active reagent: <b>${st.memo.name}</b> — green = reacts, muted = safe protecting selectivity!`,
        };
      },
    },

    parallelkin: {
      title: "1st-Order Parallel Kinetics (A → B, C)",
      summary: "Slide k₁, k₂, E₁ & E₂ — see why [A] decays at k_eff = k₁ + k₂, why the product ratio locks at k₁ : k₂, and how E_a,eff averages both paths!",
      animated: false,
      sliders: [
        { id: "k1", label: "k₁ (A → B)", min: 0.1, max: 2.0, step: 0.1, value: 0.6, unit: "s⁻¹", dec: 1 },
        { id: "k2", label: "k₂ (A → C)", min: 0.1, max: 2.0, step: 0.1, value: 0.2, unit: "s⁻¹", dec: 1 },
        { id: "e1", label: "E₁ (path B)", min: 20, max: 120, step: 5, value: 45, unit: "kJ", dec: 0 },
        { id: "e2", label: "E₂ (path C)", min: 20, max: 120, step: 5, value: 85, unit: "kJ", dec: 0 },
      ],
      presets: [
        { label: "3 : 1 Yield (B wins)", set: { k1: 0.6, k2: 0.2, e1: 45, e2: 85 } },
        { label: "50 : 50 Split", set: { k1: 0.5, k2: 0.5, e1: 60, e2: 60 } },
        { label: "Fast C (1 : 4)", set: { k1: 0.2, k2: 0.8, e1: 90, e2: 40 } },
      ],
      tip: "In parallel 1st-order decay, <b>BOTH t₁/₂ and % yield depend on k₁ + k₂</b>! Specifically: <b>E_a,eff = (k₁E₁ + k₂E₂)/(k₁ + k₂)</b> — weighted average by rate constants, NOT a simple mean!",
      render(ctx, { w, h, P }, st) {
        const { k1, k2, e1, e2 } = st.params;
        const keff = k1 + k2;
        const tHalf = 0.6931 / keff;
        const fB = k1 / keff, fC = k2 / keff;
        const eaEff = (k1 * e1 + k2 * e2) / keff;

        // Left: concentration vs time graph
        const px = 48, py = 36, pw = w * 0.58 - px, ph = h - 76;
        draw.line(ctx, px, py + ph, px + pw, py + ph, P.axis, 1.5);
        draw.line(ctx, px, py + ph, px, py, P.axis, 1.5);
        draw.label(ctx, "Conc. / [A]₀", px - 6, py - 8, P.muted, 9.6, "left", "700");
        draw.label(ctx, "Time t (s)", px + pw, py + ph + 18, P.muted, 9.6, "right", "700");

        const tMax = Math.max(4, 5 / keff);
        const plotCurve = (fn, col, lbl, yAtEnd) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const frac = i / 80;
            const t = frac * tMax;
            const yVal = fn(t);
            const sx = px + frac * pw;
            const sy = py + ph - clamp(yVal, 0, 1) * ph;
            if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
          ctx.restore();
          draw.label(ctx, lbl, px + pw + 6, py + ph - yAtEnd * ph + 4, col, 9.8, "left", "800");
        };

        plotCurve((t) => Math.exp(-keff * t), P.primary, "[A]", Math.exp(-keff * tMax));
        plotCurve((t) => fB * (1 - Math.exp(-keff * t)), P.green, "[B]", fB * (1 - Math.exp(-keff * tMax)));
        plotCurve((t) => fC * (1 - Math.exp(-keff * t)), P.warm, "[C]", fC * (1 - Math.exp(-keff * tMax)));

        // Mark half-life line
        const tx = px + clamp(tHalf / tMax, 0, 1) * pw;
        ctx.save();
        ctx.setLineDash([4, 4]);
        draw.line(ctx, tx, py + ph, tx, py + ph * 0.5, P.muted, 1.2);
        draw.line(ctx, px, py + ph * 0.5, tx, py + ph * 0.5, P.muted, 1.2);
        ctx.restore();
        draw.label(ctx, `t½=${fmtNum(tHalf, 2)}s`, tx, py + ph + 13, P.primary, 9, "center", "700");

        // Right panel: Yield Split Bar + E_a,eff bar
        const rx = w * 0.65, rw = w * 0.31;
        draw.label(ctx, "Final Product Yield Split", rx + rw / 2, 40, P.ink, 10.6, "center", "800");
        const by = 56;
        const bwB = Math.max(8, rw * fB);
        ctx.save();
        ctx.fillStyle = P.green;
        ctx.fillRect(rx, by, bwB, 28);
        ctx.fillStyle = P.warm;
        ctx.fillRect(rx + bwB, by, Math.max(4, rw - bwB), 28);
        ctx.restore();
        draw.label(ctx, `B: ${Math.round(fB * 100)}%`, rx + bwB / 2, by + 18, "#fff", 9.6, "center", "800");
        if (rw - bwB > 30) draw.label(ctx, `C: ${Math.round(fC * 100)}%`, rx + bwB + (rw - bwB) / 2, by + 18, "#fff", 9.6, "center", "800");

        // Mini schematic A → B / C
        const sy = 128;
        draw.circle(ctx, rx + 24, sy, 16, P.primary, P.bg, 1.6);
        draw.label(ctx, "A", rx + 24, sy + 4, "#fff", 11, "center", "800");
        draw.arrow(ctx, rx + 42, sy - 6, rx + rw - 38, sy - 22, P.green, 2);
        draw.arrow(ctx, rx + 42, sy + 6, rx + rw - 38, sy + 22, P.warm, 2);
        draw.circle(ctx, rx + rw - 20, sy - 24, 14, P.green, P.bg, 1.4);
        draw.label(ctx, "B", rx + rw - 20, sy - 20, "#fff", 10.5, "center", "800");
        draw.circle(ctx, rx + rw - 20, sy + 24, 14, P.warm, P.bg, 1.4);
        draw.label(ctx, "C", rx + rw - 20, sy + 28, "#fff", 10.5, "center", "800");
        draw.label(ctx, `k₁=${k1}`, rx + rw * 0.5, sy - 26, P.green, 9.2, "center", "700");
        draw.label(ctx, `k₂=${k2}`, rx + rw * 0.5, sy + 30, P.warm, 9.2, "center", "700");

        // E_a,eff visual summary card
        draw.rect(ctx, rx + rw / 2, h - 48, rw, 44, P.fillSoft, P.primary, 10);
        draw.label(ctx, "Effective Activation Energy", rx + rw / 2, h - 55, P.muted, 8.8, "center", "700");
        draw.label(ctx, `${fmtNum(eaEff, 1)} kJ/mol`, rx + rw / 2, h - 36, P.primary, 13, "center", "800");

        st.memo = { keff, tHalf, fB, fC, eaEff };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["k_eff", `${fmtNum(m.keff, 2)} s⁻¹`, "accent"],
            ["t₁/₂", `${fmtNum(m.tHalf, 2)} s`, "primary"],
            ["B : C", `${Math.round(m.fB * 100)}% : ${Math.round(m.fC * 100)}%`, "green"],
            ["E_a,eff", `${fmtNum(m.eaEff, 1)} kJ`, "warm"],
          ],
          formula: `<b>[A] = [A]₀ e<sup>−(k₁+k₂)t</sup></b>  ·  [B]/[C] = k₁/k₂ (constant at every t!)`,
        };
      },
    },
  };

  SL.register("chemistry", MODELS);
})();
