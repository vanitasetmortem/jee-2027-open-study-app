/* JEE Main 2027 Studio Lab — Full-Depth Organic Mastery Pack (5 Interactive Canvas Labs)
 * 1. mechdecide     — SN1 / SN2 / E1 / E2 / E1cb / Ei / NGP Decision Engine & Energy Profile
 * 2. cbrearrange    — Carbocation Rearrangement, Ring Expansion & Pinacol Migratory Aptitude
 * 3. stereomaster   — CAR/TAM/CSM/TSR Wheel, Special Isomer Counter & Cyclohexane E2 Flip
 * 4. eassnar        — Aromatic EAS / SNAr / Benzyne Regioselectivity & o/p Ratio Lab
 * 5. carbonylstudio — Aldol, Cannizzaro, Grignard Eq-Counter & HIO₄ Cleavage Bench
 */
(() => {
  const SL = window.StudioLab;
  const { clamp, fmtNum, draw } = SL;

  function drawHex(ctx, cx, cy, r, color, lw = 2, arom = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    if (arom) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function hexPt(cx, cy, r, idx) {
    const a = (Math.PI / 3) * idx - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }

  const MODELS = {
    // 1. MASTER MECHANISM DECISION ENGINE
    mechdecide: {
      title: "SN1 / SN2 / E1 / E2 / E1cb / NGP Decision Engine",
      summary: "Pick any substrate, reagent/base, solvent & temperature — instantly see the winning mechanism, competing pathway, rate law, stereochem & energy profile (Hammond TS).",
      fav: true,
      modes: [
        { id: "sub", label: "Substrate", value: "2deg", options: [
          ["me", "Methyl (CH₃X)"],
          ["1deg", "1° (n-PrX)"],
          ["neo", "Neopentyl (1° β-br.)"],
          ["2deg", "2° (i-PrX / 2-Br)"],
          ["3deg", "3° (t-BuX)"],
          ["allyl", "Allylic / Benzylic"],
          ["vinyl", "Aryl / Vinyl / Br.head"],
          ["ngp", "β-SR / β-NR₂ (NGP)"],
          ["e1cb", "β-OH Ketone (poor LG)"],
        ]},
        { id: "nu", label: "Reagent / Base", value: "snu_wb", options: [
          ["wnu", "Weak (H₂O/EtOH/AcOH)"],
          ["snu_wb", "Good Nu / Weak Base (CN⁻, I⁻, RS⁻)"],
          ["snu_sb", "Strong Small Base (OH⁻, EtO⁻)"],
          ["bulky", "Bulky Base (t-BuOK, LDA)"],
        ]},
        { id: "solv", label: "Solvent", value: "aprotic", options: [
          ["protic", "Polar Protic (EtOH/H₂O)"],
          ["aprotic", "Polar Aprotic (DMSO/Acetone)"],
        ]},
      ],
      sliders: [
        { id: "temp", label: "Temperature", min: 0, max: 120, step: 10, value: 30, unit: "°C", dec: 0 },
      ],
      presets: [
        { label: "SN2 in DMSO", set: { sub: "2deg", nu: "snu_wb", solv: "aprotic", temp: 25 } },
        { label: "E2 Hofmann", set: { sub: "3deg", nu: "bulky", solv: "aprotic", temp: 70 } },
        { label: "NGP Boost!", set: { sub: "ngp", nu: "wnu", solv: "protic", temp: 25 } },
        { label: "E1cb (Aldol)", set: { sub: "e1cb", nu: "snu_sb", solv: "protic", temp: 60 } },
      ],
      tip: "<b>Solvent flip:</b> Protic = <b>I⁻ &gt; Br⁻ &gt; Cl⁻ &gt; F⁻</b>; Aprotic (DMSO/acetone) = <b>F⁻ &gt; Cl⁻ &gt; Br⁻ &gt; I⁻</b>. High temp shifts ΔG = ΔH − TΔS toward <b>elimination</b> (ΔS° &gt; 0)!",
      render(ctx, { w, h, P }, st) {
        const { sub, nu, solv, temp } = st.params;
        const hot = temp >= 65;

        let win = "No Reaction", alt = "—", rate = "—", stereo = "—", steps = 0, tsShift = 0.5, col = P.muted, note = "Blocked by geometry/electronics";
        if (sub === "vinyl") {
          win = "NR (Inert)"; alt = "SNAr only if o/p-NO₂ on Ar-F"; rate = "≈ 0"; stereo = "—"; col = P.rose;
          note = "sp² C–X or bridgehead (<8-ring) blocks SN1, SN2 & E2!";
        } else if (sub === "neo") {
          if (nu === "wnu" && hot) { win = "SN1 + E1 (slow)"; alt = "1,2-Me shift"; rate = "k[RX]"; stereo = "Rearranged!"; steps = 2; tsShift = 0.7; col = P.accent; note = "Slow ionization → 1,2-Me shift → t-pentyl!"; }
          else { win = "NR / Ultra-slow"; alt = "0 β-H kills E2"; rate = "≈ 0"; stereo = "—"; col = P.rose; note = "β-branching walls off SN2; zero β-H kills E2!"; }
        } else if (sub === "ngp") {
          win = "SN-NGP (Fast!)"; alt = "10³–10¹¹× boost"; rate = "k[RX] (intra)"; stereo = "Net RETENTION + ¹⁴C scramble"; steps = 2; tsShift = 0.65; col = P.teal;
          note = "Anti-periplanar β-S/β-N forms 3-ring bridged ion (2 inversions = retention!).";
        } else if (sub === "e1cb") {
          if (nu === "snu_sb" || nu === "bulky") {
            win = "E1cb (Carbanion)"; alt = "Conjugated enone"; rate = "k[S][B⁻]"; stereo = "Hofmann / conj. E major"; steps = 2; tsShift = 0.68; col = P.violet;
            note = "β-EWG stabilizes carbanion + poor LG (–OH, –OR, –F, –NR₃⁺) departs in step 2!";
          } else { win = "Very slow / Rev."; alt = "H/D exchange"; rate = "Low"; stereo = "—"; col = P.muted; note = "Needs base to generate stabilized conjugate base!"; }
        } else if (sub === "me") {
          win = "SN2 (Pure)"; alt = "No β-H (0 E2!)"; rate = "k[RX][Nu]"; stereo = "100% Walden Inversion"; steps = 1; tsShift = 0.45; col = P.primary;
          note = solv === "aprotic" ? "DMSO/acetone naked anion makes SN2 blazing fast!" : "Methyl has zero steric hindrance & zero β-H.";
        } else if (sub === "1deg" || sub === "allyl") {
          if (nu === "bulky") { win = "E2 (Hofmann)"; alt = "Trace SN2"; rate = "k[RX][B]"; stereo = "Anti-periplanar 180°"; steps = 1; tsShift = 0.55; col = P.warm; note = "Bulky base abstracts less-hindered β-H!"; }
          else if (nu === "wnu") {
            if (sub === "allyl") { win = "SN1 (+ SN1')"; alt = hot ? "E1 trace" : "Allylic mix"; rate = "k[RX]"; stereo = "Racemic / shifted"; steps = 2; tsShift = 0.72; col = P.accent; note = "Resonance-stabilized allylic/benzylic C⁺!"; }
            else { win = "NR / Ultra-slow"; alt = "Needs Nu"; rate = "≈ 0"; stereo = "—"; col = P.rose; note = "1° C⁺ is far too unstable for SN1!"; }
          } else if (nu === "snu_sb" && hot) { win = "SN2 + E2"; alt = "Temp boosts E2"; rate = "k[RX][B/Nu]"; stereo = "Inversion + anti-E2"; steps = 1; tsShift = 0.5; col = P.primary; note = "1° favors SN2, heat raises E2 share!"; }
          else { win = "SN2 (Fast)"; alt = sub === "allyl" ? "π* TS boost!" : "Clean"; rate = "k[RX][Nu]"; stereo = "Walden Inversion (Hughes Ko/Ks=2)"; steps = 1; tsShift = 0.45; col = P.primary; note = solv === "aprotic" ? "Polar aprotic accelerates anionic SN2 dramatically!" : "Good weak-base Nu gives clean SN2."; }
        } else if (sub === "2deg") {
          if (nu === "wnu") { win = hot ? "E1 (Major) + SN1" : "SN1 + E1 (slow)"; alt = "Rearranges!"; rate = "k[RX]"; stereo = "Racemic (sl. excess inv.)"; steps = 2; tsShift = 0.72; col = P.accent; note = "Polar protic + Δ boosts E1 entropy!"; }
          else if (nu === "snu_wb") {
            win = solv === "aprotic" ? "SN2 (Clean!)" : "SN2 (Mod.)"; alt = hot ? "Minor E2" : "Minimal E2"; rate = "k[RX][Nu]"; stereo = "Walden Inversion"; steps = 1; tsShift = 0.48; col = P.primary;
            note = "Polar aprotic (DMSO/acetone) suppresses solvation — SN2 dominates 2°!";
          } else if (nu === "snu_sb") { win = "E2 (Major) + SN2"; alt = "Saytzeff"; rate = "k[RX][B]"; stereo = "Anti-periplanar (ax–ax!)"; steps = 1; tsShift = 0.56; col = P.warm; note = "Strong small base pushes E2 (Saytzeff) over SN2!"; }
          else { win = "E2 (Hofmann!)"; alt = "Less-sub C=C"; rate = "k[RX][B]"; stereo = "Anti-periplanar 180°"; steps = 1; tsShift = 0.6; col = P.warm; note = "Bulky t-BuOK/LDA grabs less hindered β-H!"; }
        } else if (sub === "3deg") {
          if (nu === "wnu") { win = hot ? "E1 (Major)" : "SN1 (RT) / E1"; alt = "Saytzeff"; rate = "k[RX]"; stereo = "Racemic + ion-pair inv."; steps = 2; tsShift = 0.72; col = P.accent; note = "Stable 3° C⁺; Δ shifts equilibrium to E1!"; }
          else if (nu === "snu_wb") { win = solv === "protic" ? "SN1 / E1" : "Slow E2 / NR"; alt = "0 SN2 on 3°!"; rate = "k[RX]"; stereo = "Non-spec"; steps = 2; tsShift = 0.7; col = P.accent; note = "3° completely blocks backside SN2!"; }
          else if (nu === "bulky") { win = "E2 (Hofmann!)"; alt = "0 SN2"; rate = "k[RX][B]"; stereo = "Anti-periplanar"; steps = 1; tsShift = 0.62; col = P.warm; note = "Bulky base forces Hofmann least-substituted alkene!"; }
          else { win = "E2 (Saytzeff!)"; alt = "0 SN2"; rate = "k[RX][B]"; stereo = "Anti-periplanar (trans-diaxial)"; steps = 1; tsShift = 0.58; col = P.warm; note = "Strong small base gives E2 exclusively on 3°!"; }
        }

        // Left: outcome dashboard card
        const split = Math.min(w * 0.46, 300);
        const pad = 16;
        draw.rect(ctx, pad + (split - pad) / 2, h * 0.49, split - pad * 1.4, h - 32, P.bgAlt, col, 12);
        draw.pill(ctx, win, pad + (split - pad) / 2, 42, P, col, "center");
        draw.label(ctx, "Rate Law", pad + 18, 82, P.muted, 9.5, "left", "700");
        draw.label(ctx, rate, pad + 18, 99, P.ink, 12, "left", "800");
        draw.label(ctx, "Stereochemistry", pad + 18, 126, P.muted, 9.5, "left", "700");
        draw.label(ctx, stereo, pad + 18, 143, col, 10.5, "left", "700");
        draw.label(ctx, "Side / Competing", pad + 18, 170, P.muted, 9.5, "left", "700");
        draw.label(ctx, alt, pad + 18, 187, P.ink, 10.8, "left", "600");
        // Wrap note inside left box
        const maxC = Math.max(24, Math.floor((split - 48) / 5.7));
        const words = note.split(" ");
        let line = "", ly = 216;
        words.forEach((wd) => {
          if ((line + " " + wd).trim().length > maxC) {
            draw.label(ctx, line.trim(), pad + 18, ly, P.muted, 9.4, "left", "500");
            line = wd; ly += 13;
          } else line += " " + wd;
        });
        if (line.trim()) draw.label(ctx, line.trim(), pad + 18, ly, P.muted, 9.4, "left", "500");

        // Right: Energy Profile & Hammond TS
        const rx = split + 18, rw = w - rx - 18, ry = 32, rh = h - 62;
        draw.label(ctx, steps === 0 ? "Inert Barrier (ΔG‡ → ∞)" : steps === 1 ? "Concerted 1-Step Energy Profile" : "2-Step Profile (Intermediate Well!)", rx + rw / 2, 20, P.ink, 10.8, "center", "700");
        // Axes
        draw.line(ctx, rx, ry + rh, rx + rw, ry + rh, P.axis, 1.5);
        draw.line(ctx, rx, ry + rh, rx, ry, P.axis, 1.5);
        draw.label(ctx, "G", rx - 8, ry + 8, P.muted, 9.5, "right", "700");
        draw.label(ctx, "Reaction Coordinate →", rx + rw / 2, ry + rh + 16, P.muted, 9.5, "center", "600");

        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        const N = 80;
        for (let i = 0; i <= N; i++) {
          const t = i / N;
          let yNorm;
          if (steps === 0) {
            yNorm = 0.25 + 0.72 * Math.exp(-Math.pow((t - 0.5) / 0.16, 2));
          } else if (steps === 1) {
            const pk = Math.exp(-Math.pow((t - tsShift) / 0.22, 2)) * 0.65;
            yNorm = 0.34 - 0.16 * t + pk;
          } else {
            const b1 = Math.exp(-Math.pow((t - 0.34) / 0.14, 2)) * 0.62;
            const well = -Math.exp(-Math.pow((t - 0.56) / 0.08, 2)) * 0.26;
            const b2 = Math.exp(-Math.pow((t - 0.74) / 0.11, 2)) * 0.34;
            yNorm = 0.28 + b1 + well + b2 - 0.1 * t;
          }
          const px = rx + t * rw;
          const py = ry + rh - clamp(yNorm, 0.06, 0.96) * rh;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        if (steps === 1) {
          draw.circle(ctx, rx + tsShift * rw, ry + rh - (0.34 - 0.16 * tsShift + 0.65) * rh, 5, col, P.bg, 1.5);
          draw.label(ctx, "TS‡", rx + tsShift * rw, ry + rh - (0.34 - 0.16 * tsShift + 0.72) * rh, col, 9.5, "center", "800");
        } else if (steps === 2) {
          draw.label(ctx, "TS₁ (RDS)", rx + 0.34 * rw, ry + rh - 0.91 * rh, col, 9.2, "center", "800");
          draw.label(ctx, sub === "ngp" ? "Bridged⁺" : sub === "e1cb" ? "Carbanion⁻" : "C⁺ / R⁺", rx + 0.56 * rw, ry + rh - 0.17 * rh, P.ink, 9, "center", "700");
        }

        // Solvent & temp badge bottom right
        draw.pill(ctx, `${solv === "aprotic" ? "Polar Aprotic (F>Cl>Br>I)" : "Polar Protic (I>Br>Cl>F)"} · ${temp}°C`, rx + rw / 2, h - 13, P, P.primary, "center");
        st.memo = { win, rate, stereo, sub, solv, temp };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Winner", m.win, "primary"],
            ["Rate", m.rate, "accent"],
            ["Solvent", m.solv === "aprotic" ? "DMSO/Acetone" : "EtOH/H₂O", "teal"],
            ["Temp", `${m.temp}°C`, "warm"],
          ],
          formula: `<b>Stereochem:</b> ${m.stereo} &nbsp;·&nbsp; <b>Hughes 1935:</b> SN2 K<sub>o</sub>/K<sub>s</sub> = 2, SN1 K<sub>o</sub>/K<sub>s</sub> = 1`,
        };
      },
    },

    // 2. CARBOCATION REARRANGEMENT & PINACOL SIMULATOR
    cbrearrange: {
      title: "Carbocation Rearrangement, Ring Expansion & Pinacol Lab",
      summary: "Step through 1,2-hydride/methyl/phenyl shifts, 3→4 / 4→5 / 5→6 ring expansions, Pinacol migratory aptitude & Tiffeneau–Demjanov!",
      fav: true,
      modes: [{
        id: "case", label: "Rearrangement", value: "ring45", options: [
          ["hshift", "1,2-H Shift (3° ← 2°)"],
          ["meshift", "1,2-Me Shift (Neopentyl)"],
          ["ring45", "Ring Expansion (4 → 5)"],
          ["ring56", "Ring Expansion (5 → 6)"],
          ["pinacol", "Pinacol (p-OMe vs Ph)"],
          ["demjanov", "Demjanov (c-PrCH₂⁺)"],
          ["benzilic", "Benzilic (EWG-Ar!)"],
        ],
      }],
      sliders: [
        { id: "step", label: "Mechanism Step", min: 0, max: 3, step: 1, value: 2, dec: 0 },
      ],
      presets: [
        { label: "4 → 5 Strain Relief", set: { case: "ring45", step: 2 } },
        { label: "Pinacol Aptitude", set: { case: "pinacol", step: 3 } },
        { label: "Demjanov 3-Mix", set: { case: "demjanov", step: 3 } },
        { label: "Benzilic Flip!", set: { case: "benzilic", step: 2 } },
      ],
      tip: "<b>Aptitude trap:</b> Pinacol = <b>H &gt; p-OMe-Ph &gt; Ph &gt; 3° &gt; 2° &gt; 1° &gt; Me</b> · Baeyer–Villiger = <b>H &gt; 3° &gt; c-Hex &gt; 2° ≈ Ph &gt; 1° &gt; Me</b> · Benzilic = <b>EWG-Ar &gt; H &gt; EDG-Ar</b>!",
      render(ctx, { w, h, P }, st) {
        const DB = {
          hshift: {
            title: "3-Methyl-2-butanol + H⁺ → 1,2-Hydride Shift",
            stages: [
              { lbl: "Substrate", mol: "Me₂CH–CH(OH)–Me", desc: "Protonate –OH → good LG (–OH₂⁺)" },
              { lbl: "Initial 2° C⁺", mol: "Me₂CH–C⁺H–Me  (4 α-H)", desc: "RDS: loss of H₂O gives 2° carbocation" },
              { lbl: "1,2-H⁻ Shift", mol: "Me₂C⁺–CH₂–Me  (8 α-H!)", desc: "Hydride beats Me; doubles α-H hyperconjugation!" },
              { lbl: "Major Product", mol: "Me₂C=CMe₂ (Saytzeff) / 3° alc", desc: "Strictly more stable 3° C⁺ trapped!" },
            ],
            energy: [0.35, 0.72, 0.42, 0.22],
          },
          meshift: {
            title: "Neopentyl / 3,3-Dimethyl-2-butanol → 1,2-Me Shift",
            stages: [
              { lbl: "Substrate", mol: "Me₃C–CH(OH)–Me", desc: "Protonation; zero β-H on C3!" },
              { lbl: "Initial 2° C⁺", mol: "Me₃C–C⁺H–Me  (3 α-H)", desc: "Only methyl groups available to migrate!" },
              { lbl: "1,2-Me⁻ Shift", mol: "Me₂C⁺–CHMe₂  (7 α-H!)", desc: "3° C⁺ (ΔE ≈ −11 kcal/mol gain!)" },
              { lbl: "Major Product", mol: "Me₂C=CMe₂ (E1) / 3° RX (SN1)", desc: "POCl₃/py (E2) avoids this shift completely!" },
            ],
            energy: [0.36, 0.75, 0.40, 0.20],
          },
          ring45: {
            title: "Cyclobutylcarbinyl C⁺ → 4→5 Ring Expansion",
            stages: [
              { lbl: "Substrate", mol: "c-C₄H₇–CH(OH)–Me", desc: "Angle strain in 4-ring ≈ 26 kcal/mol!" },
              { lbl: "Exocyclic 2° C⁺", mol: "c-C₄H₇–C⁺H–Me  (strained!)", desc: "α-C⁺ next to 4-ring triggers bond migration!" },
              { lbl: "Ring Expand 4→5", mol: "1,2-diMe-cyclopentyl⁺ (2° → 3°!)", desc: "Relieves strain (26 → 6 kcal/mol) + gains 3°!" },
              { lbl: "Major Product", mol: "1,2-diMe-cyclopentene / -ol", desc: "Far faster than 1,2-H shift inside 4-ring!" },
            ],
            energy: [0.42, 0.80, 0.38, 0.18],
          },
          ring56: {
            title: "Cyclopentylcarbinyl C⁺ → 5→6 Ring Expansion",
            stages: [
              { lbl: "Substrate", mol: "c-C₅H₉–CH₂–OH", desc: "Protonate –OH → leaves on heat" },
              { lbl: "α-C⁺ (1°/2°)", mol: "c-C₅H₉–C⁺H–R  (strained 5-ring)", desc: "6-ring chair has ~0 kcal/mol strain!" },
              { lbl: "Ring Expand 5→6", mol: "Cyclohexyl⁺ (strain-free!)", desc: "Watch: 5→6 stops here (NEVER 6→7 unless 3°/O⁺!)" },
              { lbl: "Major Product", mol: "Cyclohexene / cyclohexanol", desc: "Pinacol/Tiffeneau CAN expand 6→7 via C=OH⁺!" },
            ],
            energy: [0.40, 0.78, 0.34, 0.18],
          },
          pinacol: {
            title: "Pinacol–Pinacolone: Which –OH Leaves & Who Shifts?",
            stages: [
              { lbl: "1,2-Diol", mol: "R₂C(OH)–C(OH)(p-OMe-Ph)(Ph)", desc: "ALWAYS remove –OH yielding MORE stable C⁺ first!" },
              { lbl: "RDS: −H₂O", mol: "R₂C(OH)–C⁺(p-OMe-Ph)(Ph)", desc: "Resonance + p-OMe stabilizes this C⁺ overwhelmingly." },
              { lbl: "Anti 1,2-Shift", mol: "p-OMe-Ph migrates 500× faster!", desc: "Aptitude: p-OMe-Ph > p-Me-Ph > Ph > p-Cl-Ph > Me!" },
              { lbl: "Pinacolone", mol: "Resonance-stabilized C=OH⁺ → Ketone", desc: "Zero intermolecular crossover; anti-periplanar in rings!" },
            ],
            energy: [0.42, 0.74, 0.36, 0.16],
          },
          demjanov: {
            title: "Cyclopropylmethanamine + HNO₂ (Demjanov Equilibrium)",
            stages: [
              { lbl: "Diazotize", mol: "c-Pr–CH₂–NH₂ → c-Pr–CH₂–N₂⁺", desc: "Irreversible N₂ loss at 0–5°C!" },
              { lbl: "Dancing Res. C⁺", mol: "c-PrCH₂⁺ ⇌ c-Bu⁺ ⇌ homoallyl⁺", desc: "Bent σ(C–C) bonds delocalize + charge!" },
              { lbl: "3-Way Trap", mol: "H₂O traps all 3 equilibrating ions", desc: "Classic non-classical / rapid interconversion!" },
              { lbl: "Product Mix", mol: "c-PrCH₂OH + c-BuOH + 3-buten-1-ol", desc: "Same 3 products from cyclobutylamine + HNO₂!" },
            ],
            energy: [0.55, 0.44, 0.42, 0.18],
          },
          benzilic: {
            title: "Benzilic Acid Rearrangement (Opposite Migratory Rule!)",
            stages: [
              { lbl: "α-Diketone", mol: "p-NO₂-Ph–CO–CO–Ph (no α-H!)", desc: "Add OH⁻ / Δ (no enolizable α-H)" },
              { lbl: "Tetrahedral Add.", mol: "OH⁻ attacks MORE electrophilic C=O", desc: "EWG (p-NO₂-Ph) side attracts OH⁻ selectively!" },
              { lbl: "1,2-Aryl Shift", mol: "p-NO₂-Ph migrates to adjacent C=O!", desc: "OH⁻ push migrates EWG-aryl faster (vs Pinacol EDG!)" },
              { lbl: "α-OH Acid", mol: "(p-NO₂-Ph)(Ph)C(OH)–COOH", desc: "Acidify after carboxylate formation!" },
            ],
            energy: [0.44, 0.62, 0.38, 0.18],
          },
        }[st.params.case];

        const idx = clamp(Math.round(st.params.step), 0, 3);
        const cur = DB.stages[idx];
        draw.label(ctx, DB.title, w / 2, 22, P.ink, 11.4, "center", "700");

        // 4 stage node boxes connected by arrows
        const bw = Math.min(138, (w - 64) / 4);
        const gap = (w - bw * 4) / 5;
        const by = h * 0.30;
        DB.stages.forEach((sg, i) => {
          const cx = gap + bw / 2 + i * (bw + gap);
          const on = i <= idx;
          const active = i === idx;
          draw.rect(ctx, cx, by, bw, 58, active ? P.fillSoft : on ? P.bgAlt : P.bg, active ? P.primary : on ? P.green : P.soft, 10);
          draw.label(ctx, `Step ${i + 1}: ${sg.lbl}`, cx, by - 12, active ? P.primary : P.muted, 9.2, "center", "700");
          draw.label(ctx, sg.mol.length > 21 ? sg.mol.slice(0, 20) + "…" : sg.mol, cx, by + 10, on ? P.ink : P.muted, 9.0, "center", active ? "800" : "600");
          if (i < 3) draw.arrow(ctx, cx + bw / 2 + 2, by, cx + bw / 2 + gap - 2, by, i < idx ? P.green : P.soft, 1.8);
        });

        // Energy bar strip showing stabilization drop!
        const ex = 30, ew = w - 60, ey = h * 0.54, eh = h * 0.25;
        draw.bars(ctx, DB.stages.map((sg, i) => ({
          label: sg.lbl,
          value: DB.energy[i],
          color: i === idx ? P.primary : i < idx ? P.green : P.muted,
          text: i === idx ? "ACTIVE" : `${Math.round(DB.energy[i] * 100)} rel E`,
        })), ex, ey, ew, eh, P);

        // Active detail banner
        draw.rect(ctx, w / 2, h - 28, w - 36, 36, P.fillWarm, P.accent, 9);
        draw.label(ctx, cur.mol + "  ·  " + cur.desc, w / 2, h - 25, P.ink, 9.8, "center", "700");
        st.memo = { title: DB.title, lbl: cur.lbl, mol: cur.mol, desc: cur.desc, idx };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Step", `${m.idx + 1} / 4`, "primary"],
            ["Stage", m.lbl, "accent"],
          ],
          formula: `<b>${m.mol}</b> — ${m.desc}`,
        };
      },
    },

    // 3. STEREOCHEMISTRY WHEEL & SPECIAL ISOMER COUNTER + CHAIR E2
    stereomaster: {
      title: "Stereochemistry Wheel (CAR/TAM/CSM) & Chair-Flip E2 Tester",
      summary: "Switch between (a) Alkene Addition Stereochemistry Wheel with symmetry trap check, (b) Exact Stereoisomer Counter formulas, and (c) Cyclohexane E2 Trans-Diaxial Lock!",
      fav: true,
      modes: [
        { id: "mode", label: "Tool", value: "wheel", options: [
          ["wheel", "CAR/TAM/CSM Wheel"],
          ["count", "Stereoisomer Counter"],
          ["chair", "Cyclohexane E2 Flip"],
        ]},
        { id: "alk", label: "Alkene / Case", value: "trans_sym", options: [
          ["cis_sym", "cis-2-butene (sym)"],
          ["trans_sym", "trans-2-butene (sym)"],
          ["trans_uns", "trans-2-pentene (UNSYM!)"],
          ["cis_uns", "cis-2-pentene (unsym)"],
        ]},
        { id: "add", label: "Addition / n", value: "anti", options: [
          ["anti", "ANTI (Br₂ / RCO₃H→H₃O⁺)"],
          ["syn", "SYN (OsO₄ / KMnO₄ / BH₃)"],
        ]},
      ],
      sliders: [
        { id: "nval", label: "Units n / Flip", min: 2, max: 6, step: 1, value: 4, dec: 0 },
      ],
      presets: [
        { label: "TAM Meso!", set: { mode: "wheel", alk: "trans_sym", add: "anti" } },
        { label: "Symmetry Trap!", set: { mode: "wheel", alk: "trans_uns", add: "anti" } },
        { label: "Sym Odd n=3", set: { mode: "count", nval: 3 } },
        { label: "Chair E2 Flip", set: { mode: "chair", nval: 2 } },
      ],
      tip: "<b>#1 Exam Trap:</b> <i>trans</i>-2-<b>pentene</b> + Br₂/CCl₄ gives <i>erythro</i> <b>RACEMIC</b> (NOT meso — Me ≠ Et!). And in cyclohexanes, E2 needs BOTH Br and β-H <b>AXIAL (trans-diaxial)</b>!",
      render(ctx, { w, h, P }, st) {
        const { mode, alk, add, nval } = st.params;
        if (mode === "wheel") {
          const isCis = alk.startsWith("cis");
          const isSym = alk.endsWith("sym");
          const isSyn = add === "syn";
          const code = (isCis ? "C" : "T") + (isSyn ? "S" : "A") + ((isCis === isSyn) ? "M" : "R");
          const rawMeso = isCis === isSyn;
          const actualMeso = rawMeso && isSym;
          const col = actualMeso ? P.green : P.primary;
          const outText = actualMeso ? "MESO (achiral, opt. inactive!)" : "RACEMIC (d,l pair — 50:50)";

          draw.label(ctx, `Rule Code: ${code}  ·  ${isCis ? "CIS" : "TRANS"} + ${isSyn ? "SYN" : "ANTI"}`, w / 2, 24, P.ink, 12, "center", "800");
          const bw = Math.min(180, w * 0.28), bh = 86, cy = h * 0.45;
          draw.rect(ctx, w * 0.2, cy, bw, bh, P.bgAlt, P.primary, 12);
          draw.label(ctx, isCis ? "CIS Alkene" : "TRANS Alkene", w * 0.2, cy - 14, P.primary, 11, "center", "800");
          draw.label(ctx, isSym ? "R₁ = R₂ (SYMMETRICAL)" : "R₁ ≠ R₂ (UNSYMMETRICAL)", w * 0.2, cy + 12, isSym ? P.green : P.rose, 9.6, "center", "700");

          draw.arrow(ctx, w * 0.2 + bw / 2 + 8, cy, w * 0.5 - bw / 2 - 8, cy, P.accent, 2.4, isSyn ? "SYN" : "ANTI", P.accent);
          draw.rect(ctx, w * 0.5, cy, bw, bh, P.fillWarm, P.accent, 12);
          draw.label(ctx, isSyn ? "SYN Addition" : "ANTI Addition", w * 0.5, cy - 14, P.accent, 11, "center", "800");
          draw.label(ctx, isSyn ? "OsO₄ / KMnO₄ / BH₃ / H₂" : "Br₂/CCl₄ / HOBr / mCPBA+H⁺", w * 0.5, cy + 12, P.ink, 8.7, "center", "600");

          draw.arrow(ctx, w * 0.5 + bw / 2 + 8, cy, w * 0.8 - bw / 2 - 8, cy, col, 2.4);
          draw.rect(ctx, w * 0.8, cy, bw, bh, actualMeso ? P.fillGreen : P.fillSoft, col, 12);
          draw.label(ctx, actualMeso ? "MESO!" : "RACEMIC (±)", w * 0.8, cy - 14, col, 12, "center", "800");
          draw.label(ctx, rawMeso && !isSym ? "TRAP! No σ plane!" : actualMeso ? "Internal σ/i plane" : "External comp.", w * 0.8, cy + 12, rawMeso && !isSym ? P.rose : P.muted, 9.2, "center", "700");

          // Bottom legend strip
          const strip = [["CAR", "Cis + Anti → Racemic"], ["TAM", "Trans + Anti → Meso*"], ["CSM", "Cis + Syn → Meso*"], ["TSR", "Trans + Syn → Racemic"]];
          strip.forEach(([k, v], i) => {
            const sx = w * (0.14 + i * 0.24);
            draw.pill(ctx, `${k}: ${v}`, sx, h - 28, P, k === code ? col : P.muted, "center");
          });
          st.memo = { m1: code, m2: outText, m3: isSym ? "Yes" : "NO (Trap!)", f: `*Meso requires symmetrical ends. Checking ${alk.replace("_", " ")} + ${add} → <b>${outText}</b>.` };
        } else if (mode === "count") {
          const n = clamp(Math.round(nval), 2, 6);
          const unsym = Math.pow(2, n);
          let symAct, symMeso, symTot;
          if (n % 2 === 0) {
            symAct = Math.pow(2, n - 1);
            symMeso = Math.pow(2, n / 2 - 1);
            symTot = symAct + symMeso;
          } else {
            symMeso = Math.pow(2, (n - 1) / 2);
            symAct = Math.pow(2, n - 1) - symMeso;
            symTot = Math.pow(2, n - 1);
          }
          draw.label(ctx, `Exact Stereoisomer Counts for n = ${n} Chiral Centers`, w / 2, 24, P.ink, 11.8, "center", "800");
          draw.bars(ctx, [
            { label: "Unsym Total", value: unsym, color: P.primary, text: `${unsym}` },
            { label: "Sym Total", value: symTot, color: P.accent, text: `${symTot}` },
            { label: "Sym Active", value: symAct, color: P.teal, text: `${symAct}` },
            { label: "Sym Meso", value: symMeso, color: P.green, text: `${symMeso}` },
          ], 32, 46, w - 64, h * 0.48, P);

          // Special non-formula wall
          const specials = [["Truxinic", "10 (4dl+2m)"], ["Truxillic", "5 (ALL meso!)"], ["CR*₄", "5 (S₄-meso!)"], ["Lindane", "9 (7m+1dl)"]];
          specials.forEach(([nm, v], i) => {
            const cx = w * (0.14 + i * 0.24);
            draw.rect(ctx, cx, h - 38, Math.min(130, w * 0.21), 40, P.bgAlt, P.violet, 8);
            draw.label(ctx, nm, cx, h - 44, P.violet, 9.8, "center", "800");
            draw.label(ctx, v, cx, h - 29, P.ink, 9.2, "center", "700");
          });
          st.memo = { m1: `${unsym}`, m2: `${symTot}`, m3: `${symAct}a + ${symMeso}m`, f: `n=${n} (${n % 2 === 0 ? "EVEN" : "ODD → central pseudoasymmetric!"}): Sym = <b>${symAct} active + ${symMeso} meso = ${symTot}</b>.` };
        } else {
          // Chair-flip E2 anti-periplanar visualizer
          const flipped = Math.round(nval) % 2 === 0;
          const cx = w * 0.34, cy = h * 0.50;
          draw.label(ctx, "trans-1-Bromo-2-methylcyclohexane + EtO⁻ (E2)", w / 2, 24, P.ink, 11.4, "center", "800");
          // Draw simplified chair hexagon
          const pts = flipped
            ? [[cx - 72, cy + 12], [cx - 26, cy - 18], [cx + 28, cy + 4], [cx + 74, cy - 18], [cx + 30, cy + 28], [cx - 26, cy + 10]]
            : [[cx - 72, cy - 12], [cx - 26, cy + 18], [cx + 28, cy - 4], [cx + 74, cy + 18], [cx + 30, cy - 28], [cx - 26, cy - 10]];
          ctx.save();
          ctx.strokeStyle = P.ink; ctx.lineWidth = 2.6;
          ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.stroke();
          ctx.restore();
          // C1 = pts[3] (right tip), C2 = pts[2], C6 = pts[4]
          const [x1, y1] = pts[3], [x2, y2] = pts[2], [x6, y6] = pts[4];
          if (!flipped) {
            // Low energy (e,e): Br eq, Me eq → NO E2!
            draw.line(ctx, x1, y1, x1 + 36, y1 - 14, P.rose, 2.5);
            draw.label(ctx, "Br (eq!)", x1 + 42, y1 - 14, P.rose, 10, "left", "800");
            draw.line(ctx, x2, y2, x2 + 6, y2 - 36, P.muted, 2);
            draw.label(ctx, "Me (eq)", x2 + 6, y2 - 44, P.muted, 9.6, "center", "700");
            draw.rect(ctx, w * 0.74, h * 0.50, Math.min(200, w * 0.34), 96, P.fillRose, P.rose, 10);
            draw.label(ctx, "LOW-ENERGY (e,e)", w * 0.74, h * 0.50 - 24, P.rose, 10.5, "center", "800");
            draw.label(ctx, "Br is EQUATORIAL!", w * 0.74, h * 0.50 - 4, P.ink, 10, "center", "700");
            draw.label(ctx, "→ CANNOT do E2! Flip slider!", w * 0.74, h * 0.50 + 18, P.muted, 9.4, "center", "600");
            st.memo = { m1: "(e,e)", m2: "BLOCKED", m3: "Flip!", f: "Move slider to an EVEN number to flip chair → Br & C6-H become <b>trans-diaxial (180°)</b>!" };
          } else {
            // Flipped (a,a): Br axial DOWN, Me axial UP (so C2 has NO axial H!), C6 has axial H UP!
            draw.line(ctx, x1, y1, x1, y1 + 42, P.green, 3);
            draw.label(ctx, "Br (AXIAL ↓)", x1, y1 + 56, P.green, 10, "center", "800");
            draw.line(ctx, x2, y2, x2, y2 - 40, P.rose, 2.5);
            draw.label(ctx, "Me (AXIAL ↑ — no H!)", x2, y2 - 50, P.rose, 9.4, "center", "700");
            draw.line(ctx, x6, y6, x6, y6 - 40, P.green, 3);
            draw.label(ctx, "C6-H (AXIAL ↑)", x6, y6 - 50, P.green, 9.6, "center", "800");
            draw.rect(ctx, w * 0.74, h * 0.50, Math.min(200, w * 0.34), 96, P.fillGreen, P.green, 10);
            draw.label(ctx, "TRANS-DIAXIAL (180°)", w * 0.74, h * 0.50 - 24, P.green, 10.2, "center", "800");
            draw.label(ctx, "Only C6-H leaves!", w * 0.74, h * 0.50 - 2, P.ink, 10, "center", "700");
            draw.label(ctx, "→ 3-Me-cyclohexene!", w * 0.74, h * 0.50 + 20, P.green, 9.8, "center", "800");
            st.memo = { m1: "(a,a)", m2: "3-Me-cHexene", m3: "Hofmann!", f: "<b>trans</b>-2-Me-cyclohexyl-Br MUST flip to (a,a) → only C6-H is anti → <b>3-methylcyclohexene</b> (NOT 1-Me)!" };
          }
        }
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["State / Code", m.m1, "primary"],
            ["Outcome", m.m2, "green"],
            ["Note", m.m3, "accent"],
          ],
          formula: m.f,
        };
      },
    },

    // 4. AROMATIC EAS / SNAr / BENZYNE SIMULATOR
    eassnar: {
      title: "Aromatic EAS, SNAr & Benzyne Regioselectivity Lab",
      summary: "Pick G₁ & G₂ on the benzene ring + reaction type — watch activating strength, directing vectors, 1,3-steric blocking, Friedel–Crafts failures, SNAr (F≫Cl) & Benzyne cine scramble live!",
      fav: true,
      modes: [
        { id: "g1", label: "Group G₁ (C1)", value: "ome", options: [
          ["ome", "–OMe / –OH (+M strong)"],
          ["nh2", "–NH₂ (aniline!)"],
          ["me", "–Me (+H weak)"],
          ["cl", "–Cl / –F (–I > +M)"],
          ["no2", "–NO₂ (–M strong)"],
        ]},
        { id: "rxn", label: "Reaction", value: "eas", options: [
          ["eas", "EAS (Br₂/HNO₃)"],
          ["fc", "Friedel–Crafts (RCl/AlCl₃)"],
          ["snar", "SNAr (MeO⁻)"],
          ["benzyne", "Benzyne (KNH₂/NH₃)"],
        ]},
        { id: "g2", label: "G₂ Position", value: "none", options: [
          ["none", "Monosubstituted"],
          ["m_no2", "C3: –NO₂ (meta)"],
          ["p_me", "C4: –Me (para)"],
          ["m_me", "C3: –Me (1,3-block!)"],
        ]},
      ],
      sliders: [],
      presets: [
        { label: "Aniline + FC Fail!", set: { g1: "nh2", rxn: "fc", g2: "none" } },
        { label: "1,3-Steric Block", set: { g1: "ome", rxn: "eas", g2: "m_me" } },
        { label: "SNAr (F ≫ Cl!)", set: { g1: "no2", rxn: "snar", g2: "none" } },
        { label: "Benzyne cine!", set: { g1: "ome", rxn: "benzyne", g2: "none" } },
      ],
      tip: "<b>Deactivating yet o/p:</b> Halogens (–F, –Cl, –Br, –I), –CH₂X, –CHX₂ & <b>–N=O</b>! <b>Halobenzene nitration o/p%:</b> PhF (12%) &lt; PhCl (30%) &lt; PhBr (38%) &lt; PhI (45%)!",
      render(ctx, { w, h, P }, st) {
        const { g1, rxn, g2 } = st.params;
        const cx = w * 0.30, cy = h * 0.50, r = Math.min(w * 0.16, h * 0.28, 72);
        const G1_LBL = { ome: "OMe", nh2: "NH₂", me: "Me", cl: "Cl", no2: "NO₂" }[g1];
        drawHex(ctx, cx, cy, r, P.ink, 2.4, true);

        // Label C1..C6
        const p1 = hexPt(cx, cy, r, 0);
        draw.line(ctx, p1[0], p1[1], p1[0], p1[1] - 22, P.ink, 2.2);
        draw.pill(ctx, G1_LBL, p1[0], p1[1] - 32, P, g1 === "no2" ? P.rose : P.primary, "center");

        if (g2 !== "none") {
          const idx = g2 === "p_me" ? 3 : 2; // C4=idx3, C3=idx2
          const px = hexPt(cx, cy, r, idx);
          const ox = cx + (px[0] - cx) * 1.48, oy = cy + (px[1] - cy) * 1.48;
          draw.line(ctx, px[0], px[1], ox, oy, P.ink, 2);
          draw.pill(ctx, g2 === "m_no2" ? "NO₂" : "Me", ox, oy, P, g2 === "m_no2" ? P.rose : P.accent, "center");
        }

        // Compute major / blocked / meta sites (indices: 0=C1, 1=C2(o), 2=C3(m), 3=C4(p), 4=C5(m), 5=C6(o))
        let status = "OK", major = [], blocked = [], headline = "", detail = "", col = P.green;
        if (rxn === "fc" && (g1 === "no2" || g1 === "nh2")) {
          col = P.rose; status = "FAILS!";
          headline = g1 === "nh2" ? "FAILS — Aniline complexes AlCl₃!" : "FAILS — Ring strongly deactivated!";
          detail = g1 === "nh2" ? "PhNH₂ + AlCl₃ → PhNH₂⁺–AlCl₃⁻ (meta, dead!). Protect with Ac₂O!" : "Friedel–Crafts fails on –NO₂, –CN, –NR₃⁺, –COR, –SO₃H!";
        } else if (rxn === "snar") {
          if (g1 === "no2") {
            major = [1, 3]; col = P.teal; status = "FAST SNAr!";
            headline = "SNAr Meisenheimer at o/p (F ≫ Cl > Br > I!)";
            detail = "Relative rates: F (312) ≫ Cl (1) > Br (0.8) > I (0.6) — step 1 attack is RDS!";
          } else {
            col = P.rose; status = "NO SNAr";
            headline = "Needs strong –M EWG (–NO₂/–CN) o/p to LG!";
            detail = "meta-NO₂ or EDG cannot stabilize the Meisenheimer σ⁻ anion!";
          }
        } else if (rxn === "benzyne") {
          if (g1 === "ome" || g1 === "cl") {
            major = [2]; col = P.violet; status = "cine (meta!)";
            headline = `Benzyne (–I direct) → m-${g1 === "ome" ? "anisidine" : "chloroaniline"} major!`;
            detail = "Carbanion lands closest to –I group! Unsubstituted Ph*Cl scrambles ¹⁴C 50:50!";
          } else {
            major = [1, 3]; col = P.violet; status = "Benzyne";
            headline = "Elimination–Addition via aryne intermediate";
            detail = "Requires an ortho-H! Dow process uses NaOH / 350°C.";
          }
        } else {
          // EAS
          if (g1 === "no2") {
            major = g2 === "p_me" ? [2, 4] : [2, 4]; col = P.accent; status = "Meta (Slow)";
            headline = g2 === "p_me" ? "Me (activating) beats NO₂ → ortho to Me (C3/C5)!" : "–NO₂ deactivates → meta attack (C3/C5)!";
            detail = "Nitration (i=4): NO 1° KIE! Sulfonation: REVERSIBLE + HAS 1° KIE!";
          } else if (g2 === "m_me") {
            major = [3, 5]; blocked = [1]; col = P.green; status = "C2 BLOCKED!";
            headline = "Steric Block at C2 (between 1,3-substituents)!";
            detail = "Attack hits C4 (para to G₁) & C6 (ortho to G₁); C2 between G₁ & Me is crowded!";
          } else if (g2 === "m_no2") {
            major = [3, 5]; blocked = [1]; col = P.green; status = "Reinforced!";
            headline = "Reinforced! C4 & C6 favored (C2 steric block)";
            detail = "Both G₁ (o/p) and C3-NO₂ (m) direct to C4/C6! (Avoid crowded C2.)";
          } else if (g2 === "p_me") {
            major = [1, 5]; col = P.green; status = "o to G₁!";
            headline = `${G1_LBL} controls → ortho to G₁ (C2 / C6)!`;
            detail = "Stronger activating group always wins conflict!";
          } else {
            major = [1, 3, 5]; col = P.green; status = g1 === "cl" ? "Deact. o/p!" : "Active o/p!";
            headline = g1 === "nh2" ? "Aniline: Protect w/ Ac₂O first! (else 47% meta)" : g1 === "cl" ? "–Cl: Deactivating YET o/p-directing!" : `${G1_LBL}: Strongly activates o/p (para major)!`;
            detail = g1 === "cl" ? "Nitration o/p%: PhF (12%) < PhCl (30%) < PhBr (38%) < PhI (45%)!" : g1 === "ome" ? "Also Kolbe (Na→o, K→p), Fries (40°→p, 165°→o), Claisen ([3,3])!" : "Direct nitration gives 47% meta via –NH₃⁺!";
          }
        }

        major.forEach((idx) => {
          const [px, py] = hexPt(cx, cy, r, idx);
          draw.glow(ctx, px, py, 16, col, 0.4);
          draw.circle(ctx, px, py, 8, col, P.bg, 1.5);
          draw.label(ctx, "★", px, py + 3.5, "#fff", 9.5, "center", "800");
        });
        blocked.forEach((idx) => {
          const [px, py] = hexPt(cx, cy, r, idx);
          draw.circle(ctx, px, py, 8, P.rose, P.bg, 1.5);
          draw.label(ctx, "✕", px, py + 3.5, "#fff", 9, "center", "800");
        });

        // Right info card
        const rx = w * 0.56, rw = w * 0.40;
        draw.rect(ctx, rx + rw / 2, h * 0.50, rw, h - 52, P.bgAlt, col, 12);
        draw.pill(ctx, status, rx + rw / 2, 46, P, col, "center");
        const wrap = (txt, y0, size, c, wt) => {
          const maxC = Math.max(20, Math.floor((rw - 24) / (size * 0.54)));
          let ln = "", yy = y0;
          txt.split(" ").forEach((wd) => {
            if ((ln + " " + wd).trim().length > maxC) {
              draw.label(ctx, ln.trim(), rx + 14, yy, c, size, "left", wt);
              ln = wd; yy += size + 4;
            } else ln += " " + wd;
          });
          if (ln.trim()) draw.label(ctx, ln.trim(), rx + 14, yy, c, size, "left", wt);
          return yy + size + 12;
        };
        const ny = wrap(headline, 86, 11.2, P.ink, "800");
        wrap(detail, ny + 4, 9.8, P.muted, "600");
        st.memo = { status, headline, detail };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Verdict", m.status, "primary"]],
          formula: `<b>${m.headline}</b> — ${m.detail}`,
        };
      },
    },

    // 5. CARBONYL, GRIGNARD EQ-COUNTER & HIO4 CLEAVAGE WORKBENCH
    carbonylstudio: {
      title: "Grignard Eq-Counter, HIO₄ Cleavage & Aldol/Cannizzaro Lab",
      summary: "Switch modes to compute exact Grignard Zerewitinoff equivalents + CH₄, HIO₄ Malaprade sugar cleavage products, or Aldol/Cannizzaro counts & kinetics!",
      fav: true,
      modes: [
        { id: "tool", label: "Bench", value: "grig", options: [
          ["grig", "Grignard Eq Counter"],
          ["hio4", "HIO₄ Sugar Cleavage"],
          ["aldol", "Aldol / Cannizzaro"],
        ]},
        { id: "pick", label: "Preset Molecule", value: "a", options: [
          ["a", "Case A"],
          ["b", "Case B"],
          ["c", "Case C"],
          ["d", "Case D"],
        ]},
      ],
      sliders: [],
      presets: [
        { label: "Polyfunctional Grig.", set: { tool: "grig", pick: "c" } },
        { label: "Fructose vs Glucose", set: { tool: "hio4", pick: "b" } },
        { label: "Me-Glucoside Trap", set: { tool: "hio4", pick: "d" } },
        { label: "Glyoxal Order=2!", set: { tool: "aldol", pick: "c" } },
      ],
      tip: "<b>3 Quick Wins:</b> (1) RMgX + –COOH = 1 eq (salt!), RLi + –COOH = 2 eq (ketone!). (2) Fructose:Glucose HCHO ratio on HIO₄ = <b>2 : 1</b>! (3) Acetone + 2-butanone crossed aldol = <b>9 enones</b> incl. E/Z!",
      render(ctx, { w, h, P }, st) {
        const { tool, pick } = st.params;
        let title = "", items = [], summary = "", col = P.primary;
        if (tool === "grig") {
          const G = {
            a: { t: "HO–CH₂–CH₂–CO₂Et  (+ xs MeMgBr)", rows: [["–OH (active H)", 1, "CH₄↑"], ["–CO₂Et (ester)", 2, "3° alc"]], s: "Total = 3 eq MeMgBr · 1 mol CH₄ (22.4 L STP)" },
            b: { t: "HO–CH₂–CH(SH)–CO₂Et  (+ xs MeMgBr)", rows: [["–OH (active H)", 1, "CH₄↑"], ["–SH (active H)", 1, "CH₄↑"], ["–CO₂Et (ester)", 2, "3° alc"]], s: "Total = 4 eq MeMgBr · 2 mol CH₄ (44.8 L STP)" },
            c: { t: "HO–(SH)(CN)(CO₂Et)(COCl)(CHO)  (L2 Q6!)", rows: [["–OH + –SH", 2, "2 CH₄↑"], ["–CN (nitrile)", 1, "Ketone"], ["–CO₂Et", 2, "3° alc"], ["–COCl", 2, "3° alc"], ["–CHO", 1, "2° alc"]], s: "TOTAL = 8 eq MeMgBr · 2 mol CH₄!" },
            d: { t: "EtO–CO–OEt (Carbonate) vs PhCOOH", rows: [["EtOCOOEt + RMgX", 3, "R₃COH"], ["PhCOOH + RMgX", 1, "Salt (no alc!)"], ["PhCOOH + RLi", 2, "Ketone!"]], s: "Classic RMgX (1 eq salt) vs RLi (2 eq ketone) contrast!" },
          }[pick];
          title = G.t; items = G.rows; summary = G.s; col = P.primary;
        } else if (tool === "hio4") {
          const H = {
            a: { t: "Glycerol (CH₂OH–CHOH–CH₂OH) + HIO₄", rows: [["HIO₄ consumed", 2, "n−1 = 3−1"], ["HCHO formed", 2, "2 ends"], ["HCOOH formed", 1, "1 internal"]], s: "2 HIO₄ → 2 HCHO + 1 HCOOH" },
            b: { t: "D-Glucose vs D-Fructose (Open-Chain!)", rows: [["Glc HIO₄", 5, "1 HCHO + 5 HCOOH"], ["Fru HIO₄", 5, "2 HCHO + 3 HCOOH + CO₂"], ["HCHO Ratio", 2, "Fru : Glc = 2 : 1!"]], s: "Both eat 5 HIO₄; fructose gives 2× HCHO + 1 CO₂!" },
            c: { t: "Blocked α-OH Acid & β-OMe Alcohol", rows: [["HOOC–CH₂OH", 0, "NO HIO₄! (use Pb(OAc)₄)"], ["MeO–CH₂CH₂OH", 0, "NO HIO₄! (blocked)"], ["CH₃COCH(NH₂)Me", 1, "CLEAVES!"]], s: "HIO₄ skips 1,3-diols, β-alkoxy & α-hydroxy acids!" },
            d: { t: "Methyl α-D-Glucopyranoside (Cyclic Acetal!)", rows: [["C1–O–C5 locked", 0, "0 cleavage"], ["C2–C3–C4 free", 2, "2 HIO₄"], ["HCOOH (C3)", 1, "0 HCHO!"]], s: "2 HIO₄ → 1 HCOOH + dialdehyde (0 HCHO!)" },
          }[pick];
          title = H.t; items = H.rows; summary = H.s; col = P.teal;
        } else {
          const A = {
            a: { t: "Acetone + 2-Butanone Crossed Aldol (KOH/Δ)", rows: [["Self Acetone", 1, "1 enone"], ["Acet(d)+But(a)", 2, "E/Z!"], ["But(d)+Acet(a)", 2, "C1 + C3"], ["Self Butanone", 4, "2×(E/Z)!"]], s: "TOTAL = 9 α,β-enones (incl. E/Z)!" },
            b: { t: "6-Oxoheptanal Intramolecular Aldol", rows: [["C3→C7 (5-ring)", 5, "MAJOR (→ CHO!)"], ["C6→C2 (5-ring)", 3, "Minor (→ ketone)"], ["C1→C7 (7-ring)", 1, "Disfavored"]], s: "1-Acetylcyclopentene wins (5-ring + aldehyde > ketone)!" },
            c: { t: "Cannizzaro Order Matrix (p464 Q47!)", rows: [["Glyoxal (intra)", 2, "k[S][OH⁻] = 2nd"], ["Normal [OH⁻]", 3, "k[S]²[OH⁻] = 3rd"], ["High [OH⁻]", 4, "k[S]²[OH⁻]² = 4th"]], s: "EDG (p-OMe) = better H⁻ DONOR; EWG (p-NO₂) = acceptor!" },
            d: { t: "Exhaustive α-Hydroxymethylation (HCHO)", rows: [["CH₃CHO (40°C)", 3, "(HOCH₂)₃C–CHO"], ["+4th HCHO", 4, "Pentaerythritol"], ["Acetone + KOH", 6, "ALL 6 α-H replaced!"]], s: "Isobutyraldehyde (1 α-H) gives Cannizzaro trap; PhCH₂CHO = aldol!" },
          }[pick];
          title = A.t; items = A.rows; summary = A.s; col = P.violet;
        }

        draw.label(ctx, title, w / 2, 22, P.ink, 11.4, "center", "800");
        draw.bars(ctx, items.map(([lbl, val, tag], i) => ({
          label: lbl,
          value: Math.max(val, 0.15),
          color: val === 0 ? P.rose : [col, P.accent, P.green, P.warm, P.teal][i % 5],
          text: `${val} · ${tag}`,
        })), 28, 44, w - 56, h - 98, P);

        draw.rect(ctx, w / 2, h - 26, w - 36, 34, P.bgAlt, col, 9);
        draw.label(ctx, summary, w / 2, h - 23, col, 10.2, "center", "800");
        st.memo = { title, summary, count: items.reduce((a, b) => a + (b[1] || 0), 0) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Summary", m.summary.slice(0, 28) + (m.summary.length > 28 ? "…" : ""), "primary"]],
          formula: `<b>${m.title}:</b> ${m.summary}`,
        };
      },
    },
  };

  SL.register("chemistry", MODELS);
})();
