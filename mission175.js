/* JEE Main 2027 — Mission 175+ (22-Day Battle Plan: Jan 1 → Jan 23, 2027)
 * Built for a student targeting 175+ / 300 (~98.5–99.2 %ile) with 22 days left.
 * Zero external dependencies. Persistent checklists in localStorage.
 */
(() => {
  const CHECK_KEY = "jee2027_m175_checks_v1";
  const CALC_KEY = "jee2027_m175_calc_v1";
  const KIT_KEY = "jee2027_m175_kit_v1";

  const DAYS = [
    { d: "2027-01-01", lbl: "Jan 1", p: "Phase 1 · Build Core", cls: "p1", focus: "Baseline Mock + Top #1 Chapters", tasks: "Take FM-1 or log latest mock score · Chem: Coordination Compounds (C13, 57/58) · Phy: Current Electricity (P16, 50/58)", jump: "chem100", jumpLbl: "Open Chem C13", ch: "C13" },
    { d: "2027-01-02", lbl: "Jan 2", p: "Phase 1 · Build Core", cls: "p1", focus: "Bonding, Electro & 3D Geometry", tasks: "Chem: Bonding + VSEPR + MOT (C10, 54/58) · Phy: Electrostatics + Gauss (P14, 53/58) · Math: 3D Skew Lines (M21, 58/58)", jump: "labs", jumpLbl: "★ Fav Labs", fav: true },
    { d: "2027-01-03", lbl: "Jan 3", p: "Phase 1 · Build Core", cls: "p1", focus: "GOC, Ray Optics & Matrices", tasks: "Chem: GOC Effects + Ortho Trap (C15, 53/58) · Phy: Ray Optics Lens/Prism (P21, 55/58) · Math: Matrices & Det (M8, 58/58)", jump: "labs", jumpLbl: "★ Fav Labs", fav: true },
    { d: "2027-01-04", lbl: "Jan 4", p: "Phase 1 · Build Core", cls: "p1", focus: "d/f-Block, Wave Optics & Seq", tasks: "Chem: d/f-Block + KMnO₄/K₂Cr₂O₇ (C12, 51/58) · Phy: YDSE + Diffraction + Malus (P22, 49/58) · Math: AP/GP/AM–GM (M5, 57/58)", jump: "chem100", jumpLbl: "Chem C12" },
    { d: "2027-01-05", lbl: "Jan 5", p: "Phase 1 · Build Core", cls: "p1", focus: "Thermo, Rotation & Definite Int", tasks: "Chem: Thermodynamics (C3, 57/58) · Phy: Rotational MOI & Rolling (P6, 51/58) · Math: King's Property & Def Int (M14, 55/58)", jump: "daily129", jumpLbl: "Daily 129" },
    { d: "2027-01-06", lbl: "Jan 6", p: "Phase 1 · Build Core", cls: "p1", focus: "Kinetics, Modern Phy & Vectors", tasks: "Chem: Kinetics + Arrhenius (C8, 57/58) · Phy: Semiconductors + Zener + Dual Nature (P26/P23, 56/58) · Math: Vectors (M20)", jump: "labs", jumpLbl: "Zener & Photo" },
    { d: "2027-01-07", lbl: "Jan 7", p: "Phase 1 · Build Core", cls: "p1", focus: "Electrochem, Solutions & Periodicity", tasks: "Chem: Electrochem + Kohlrausch + Raoult + van't Hoff (C6/C7) · Phy: Units, Errors & Vernier (P1, 49/58) · Math: Diff Eq (M16)", jump: "chem100", jumpLbl: "Chem Atlases" },
    { d: "2027-01-08", lbl: "Jan 8", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Full CBT Mock #1 (9–12 IST)", tasks: "Strictly follow 40m Chem → 65m Phy → 60m Math → 15m Buffer! Evening: tag EVERY mistake (Concept / Formula / Silly / Guess).", jump: "practice", jumpLbl: "Launch CBT" },
    { d: "2027-01-09", lbl: "Jan 9", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Error Surgery + Hydrocarbons & Mag", tasks: "Fix top 5 mistakes from Mock #1 · Chem: Hydrocarbons + Haloalkanes (C16/C17) · Phy: Magnetism + Lorentz (P17, 49/58) · Math: Binomial + Prob (M6)", jump: "analysis", jumpLbl: "Open Analysis" },
    { d: "2027-01-10", lbl: "Jan 10", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Full Mock #2 (2026 Jan Shift)", tasks: "Attempt a real Jan 2026 paper under 3-hr timer · Target ≥ 42 right & ≤ 6 wrong · Log score on Mock Log!", jump: "solved2026", jumpLbl: "2026 Solved" },
    { d: "2027-01-11", lbl: "Jan 11", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Organic Oxygen + Fluids & Areas", tasks: "Chem: Alcohols/Phenols + Aldehydes/Ketones + 17 Reagents + 26 Named Rxns · Phy: Fluids + Bernoulli (P9, 46/58) · Math: Area Under Curves (M15)", jump: "chem100", jumpLbl: "Named Rxns" },
    { d: "2027-01-12", lbl: "Jan 12", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Full Mock #3 (9–12 IST)", tasks: "Test your skip discipline: leave messy >3-min Maths Qs on Round 1. Log accuracy % — aim for 85%+!", jump: "practice", jumpLbl: "Practice / CBT" },
    { d: "2027-01-13", lbl: "Jan 13", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Amines, Biomol, Atom/Nuc & Conics", tasks: "Chem: Amines + Biomolecules + 21 Lab Tests (C20/C21/C22) · Phy: Bohr + Nuclear + EMI/AC · Math: Quadratic + Straight Lines + Circle", jump: "chem100", jumpLbl: "Lab Tests" },
    { d: "2027-01-14", lbl: "Jan 14", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Full Mock #4 (2026 Apr Shift)", tasks: "Solve an Apr 2026 shift paper timed · Compare against your Jan Mock score · Fix every single formula-miss right away.", jump: "solved2026", jumpLbl: "2026 Apr Papers" },
    { d: "2027-01-15", lbl: "Jan 15", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Weak-Chapter Patch Day", tasks: "Pick your 3 lowest-accuracy chapters from Mock Logs · Re-solve 20 PYQs each · Drill p-Block Oxoacids & Salt Analysis colours.", jump: "chem100", jumpLbl: "Inorganic HQ" },
    { d: "2027-01-16", lbl: "Jan 16", p: "Phase 2 · 9 AM Mocks", cls: "p2", focus: "Full Mock #5 (9–12 IST)", tasks: "Dress rehearsal for pacing! No checking answers early. Target: 170–185 with ≤ 5 negatives.", jump: "practice", jumpLbl: "Mock Log" },
    { d: "2027-01-17", lbl: "Jan 17", p: "Phase 3 · Formula Sweep", cls: "p3", focus: "Chem 100% Full Formula & Trap Sweep", tasks: "Scan all 185 Chem formulas + 12 Inorganic Orders + 12 Exceptions + 31 HD WebP Diagrams + 26×10-min Cram cards.", jump: "chem100", jumpLbl: "Chem Formulas" },
    { d: "2027-01-18", lbl: "Jan 18", p: "Phase 3 · Formula Sweep", cls: "p3", focus: "Physics Formula + ★ Fav Labs Sweep", tasks: "Flip through ALL Physics cards in 120+ Sprint · Run Quick Checks on Gauss, Capacitor, MOI, Zener, Diffraction, Lens & Vernier.", jump: "labs", jumpLbl: "★ Fav Labs", fav: true },
    { d: "2027-01-19", lbl: "Jan 19", p: "Phase 3 · Formula Sweep", cls: "p3", focus: "Full Mock #6 (Final Full Test)", tasks: "Last full 3-hr mock (don't exhaust yourself after Jan 19!) · Lock your exact Attempt Order & confidence calibration.", jump: "practice", jumpLbl: "Launch CBT" },
    { d: "2027-01-20", lbl: "Jan 20", p: "Phase 3 · Formula Sweep", cls: "p3", focus: "Maths High-Yield 8 + Mistake Retest", tasks: "Only revise 3D, Vectors, Matrices/Det, Seq & Series, Def Int, Diff Eq, Binomial, Prob · Retest all open mistakes!", jump: "practice", jumpLbl: "120+ Sprint", sprint: true },
    { d: "2027-01-21", lbl: "Jan 21", p: "Phase 3 · Formula Sweep", cls: "p3", focus: "Light Revision · Zero New Chapters", tasks: "Re-read ONLY starred bookmarks, personal notes, Chem Lab Tests, Named Rxns & 2026 Formula traps. Light 3–4 hrs max.", jump: "solved2026", jumpLbl: "2026 Formulas" },
    { d: "2027-01-22", lbl: "Jan 22", p: "T-1 Calm Day", cls: "calm", focus: "Rest, Pack Exam Kit & Sleep Early", tasks: "Skim 1-page formula sheet for 60–90 mins only. Pack Admit Card, Photo ID, 2 photos & transparent pen. Sleep by 10 PM!", jump: "chem100", jumpLbl: "Quick Print Pack" },
    { d: "2027-01-23", lbl: "Jan 23", p: "EXAM DAY 🎯", cls: "exam", focus: "Execute 40 – 65 – 60 – 15 & Crush 175+!", tasks: "Chem (40m) → Phy (65m) → Math (60m) → Buffer (15m). Skip traps fast, zero blind guesses, trust your prep!", jump: "practice", jumpLbl: "120+ Blitz", sprint: true },
  ];

  const KIT = [
    "Printed JEE Main Admit Card (all pages + self-declaration)",
    "Original valid Govt Photo ID (Aadhaar / Passport / Voter ID / PAN)",
    "2 passport-size photos (same as uploaded in application)",
    "Transparent ballpoint pen (blue/black) + clear water bottle",
    "Checked exam centre route & reporting time buffer (60 min early)",
    "Slept 7–8 hours on Jan 22 night · no late-night panic cramming",
  ];

  const loadJson = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  function todayIsoIST() {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      const get = (t) => parts.find((x) => x.type === t)?.value || "";
      return `${get("year")}-${get("month")}-${get("day")}`;
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function getTodayMission() {
    const t = todayIsoIST();
    return DAYS.find((x) => x.d === t) || (t < DAYS[0].d ? DAYS[0] : DAYS[DAYS.length - 1]);
  }

  function getMockGapStats(mockLogs) {
    const mocks = Array.isArray(mockLogs) ? mockLogs : [];
    const norm = mocks.map((m) => Math.round((Number(m.total || 0) / (m.maxMarks || 300)) * 300));
    const best = norm.length ? Math.max(...norm) : null;
    const latest = norm.length ? norm[0] : null;
    const gap = best !== null ? Math.max(0, 175 - best) : null;
    return { count: mocks.length, best, latest, gap };
  }

  function renderHubBanner(mockLogs, daysLeft) {
    const m = getTodayMission();
    const st = getMockGapStats(mockLogs);
    const checks = loadJson(CHECK_KEY, {});
    const doneDays = DAYS.filter((x) => checks[x.d]).length;
    const scoreLine = st.best !== null
      ? `Best Mock: <strong>${st.best}/300</strong> · ${st.gap > 0 ? `<strong>+${st.gap} marks</strong> to 175+` : `<strong>175+ Target Hit!</strong>`}`
      : `Log <strong>FM-1 CBT</strong> today to track your live gap to <strong>175+/300</strong>`;

    return `
      <div class="m175-hub-banner" role="region" aria-label="Mission 175+ for 23 Jan 2027">
        <div class="m175-hub-left">
          <div class="hero-eyebrow" style="color:var(--accent)">MISSION 175+ · 23 JAN 2027 · ${daysLeft} DAYS LEFT · ${doneDays}/23 DAYS DONE</div>
          <div class="m175-hub-title">Today (${m.lbl}): ${m.focus}</div>
          <div class="m175-hub-sub">${m.tasks}</div>
          <div class="m175-hub-score tabular">${scoreLine}</div>
        </div>
        <div class="m175-hub-actions">
          <button class="btn-primary" id="hubOpenM175Btn" type="button">Open 22-Day Plan →</button>
          <button class="btn-subtle" id="hubTodayActionBtn" data-m175-jump="${m.jump}" ${m.ch ? `data-m175-ch="${m.ch}"` : ""} ${m.fav ? 'data-m175-fav="1"' : ""} ${m.sprint ? 'data-m175-sprint="1"' : ""} type="button">${m.jumpLbl} →</button>
        </div>
      </div>
    `;
  }

  function renderTabHtml(mockLogs, daysLeft) {
    const calc = loadJson(CALC_KEY, { cR: 19, cW: 2, pR: 18, pW: 2, mR: 9, mW: 2 });
    const checks = loadJson(CHECK_KEY, {});
    const kit = loadJson(KIT_KEY, {});
    const today = todayIsoIST();
    const doneDays = DAYS.filter((x) => checks[x.d]).length;
    const pct = Math.round((doneDays / DAYS.length) * 100);
    const st = getMockGapStats(mockLogs);

    const scoreOf = (r, w) => r * 4 - w;
    const cS = scoreOf(calc.cR, calc.cW), pS = scoreOf(calc.pR, calc.pW), mS = scoreOf(calc.mR, calc.mW);
    const tot = cS + pS + mS;
    const totR = calc.cR + calc.pR + calc.mR;
    const totW = calc.cW + calc.pW + calc.mW;
    const totAtt = totR + totW;
    const acc = totAtt ? Math.round((totR / totAtt) * 100) : 0;
    const badge = tot >= 185 ? ["is-win", "Safe 99+% Zone!"] : tot >= 175 ? ["is-ok", "175+ Target Hit!"] : ["is-push", `${175 - tot} marks short`];

    return `
      <div class="m175-wrap">
        <div class="card m175-top-card">
          <div class="m175-top-head">
            <div>
              <div class="hero-eyebrow" style="color:var(--accent)">EXPERT 175+ EXECUTION BLUEPRINT · EXAM: 23 JANUARY 2027</div>
              <h2 class="section-title" style="font-size:21px;font-family:var(--font-serif);margin:2px 0">Your 22-Day Roadmap to 175+ / 300</h2>
              <div class="section-sub">Built around the highest-ROI chapters from <strong>58 post-cut NTA shifts</strong>, strict negative-marking control, and real 9 AM mock rehearsals.</div>
            </div>
            <div class="m175-kpi-pill tabular">
              <strong>${daysLeft}d</strong>
              <span>to 23 Jan</span>
            </div>
          </div>
          <div class="m175-prog-row">
            <span class="tabular" id="m175ProgLabel"><strong>22-Day Progress:</strong> ${doneDays}/${DAYS.length} days checked (${pct}%)</span>
            <span class="tabular">${st.best !== null ? `Best Mock: <strong>${st.best}/300</strong> (${st.gap > 0 ? `+${st.gap} to go` : "Hit!"})` : "No mocks logged yet — start Jan 1!"}</span>
          </div>
          <div class="prog-track"><div class="prog-fill" id="m175ProgFill" style="width:${pct}%;background:var(--accent)"></div></div>
          <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px 12px;border-radius:10px;background:rgba(15,118,110,0.09);border:1px solid rgba(15,118,110,0.28);font-size:12.4px">
            <span><strong>Don't know the basic formulas yet?</strong> Lock all <strong>46 core chapters &amp; 181 formulas</strong> first in 7 days.</span>
            <button type="button" class="btn-xs" data-m175-jump="basics" style="color:#0f766e;border-color:rgba(15,118,110,0.45);font-weight:800">Open Basics Fast-Track →</button>
          </div>
        </div>

        <div class="m175-grid-2">
          <div class="card">
            <h3 class="m175-h3">175+ Score Calculator</h3>
            <p class="section-sub" style="margin:0 0 12px">Tune right &amp; wrong attempts (+4 / −1) to lock your realistic winning split:</p>
            <div class="m175-calc-rows">
              ${[
                ["c", "Chemistry (40m)", "var(--chem)", calc.cR, calc.cW, cS],
                ["p", "Physics (65m)", "var(--phy)", calc.pR, calc.pW, pS],
                ["m", "Maths (60m)", "var(--math)", calc.mR, calc.mW, mS],
              ].map(([k, lbl, col, r, w, sc]) => `
                <div class="m175-calc-row" style="border-left:3px solid ${col}">
                  <div class="m175-calc-lbl"><strong>${lbl}</strong><span class="tabular" id="m175Sc_${k}">${sc} / 100</span></div>
                  <div class="m175-sl-pair">
                    <label>✓ Right <b id="m175Val_${k}R">${r}</b><input type="range" min="0" max="25" value="${r}" data-m175-c="${k}R"></label>
                    <label>✗ Wrong <b id="m175Val_${k}W">${w}</b><input type="range" min="0" max="15" value="${w}" data-m175-c="${k}W"></label>
                  </div>
                </div>
              `).join("")}
            </div>
            <div class="m175-calc-total">
              <div>
                <span class="section-sub">Projected Score</span>
                <strong class="tabular" id="m175TotScore">${tot} / 300</strong>
                <span class="m175-meta tabular" id="m175TotMeta">${totR}✓ · ${totW}✗ (−${totW} neg) · ${acc}% accuracy</span>
              </div>
              <span class="m175-badge ${badge[0]}" id="m175TotBadge">${badge[1]}</span>
            </div>
          </div>

          <div class="card">
            <h3 class="m175-h3">40 – 65 – 60 – 15 Exam-Hall Clock</h3>
            <div class="m175-clock-bar" aria-label="180-minute exam allocation">
              <div style="flex:40;background:var(--chem)">Chem<br>40m</div>
              <div style="flex:65;background:var(--phy)">Physics<br>65m</div>
              <div style="flex:60;background:var(--math)">Maths<br>60m</div>
              <div style="flex:15;background:#475569">Buf<br>15m</div>
            </div>
            <ul class="m175-rules">
              <li><strong>Stop blind guessing:</strong> Converting 5 random guesses to clean skips/fixes adds <strong>+10 to +25 marks</strong> instantly.</li>
              <li><strong>2-Minute Kill Rule:</strong> If a Physics/Maths Q shows zero path at 90–120 s, mark &amp; skip. Protect your confidence!</li>
              <li><strong>Chemistry buys time:</strong> Finish Chem in ~38–42 min (70–80 marks) so Maths gets a full calm hour for 9–11 clean hits.</li>
              <li><strong>Numerical Trap Check:</strong> In the final 15 min, re-check units, signs, rounding, and <em>"NOT / incorrect"</em> stems!</li>
              <li><strong>9 AM Body Clock:</strong> Take all 6 mocks at <strong>9:00 AM–12:00 PM IST</strong> starting Jan 8 so your brain peaks at exam time.</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <h3 class="m175-h3" style="margin:0">Day-by-Day Plan (Jan 1 → Jan 23, 2027)</h3>
            <span class="section-sub">Check off each day as you finish · auto-saved locally</span>
          </div>
          <div class="m175-day-list">
            ${DAYS.map((item) => {
              const checked = Boolean(checks[item.d]);
              const isToday = item.d === today;
              return `
                <div class="m175-day-row ${checked ? "is-done" : ""} ${isToday ? "is-today" : ""} is-${item.cls}">
                  <label class="m175-day-chk">
                    <input type="checkbox" data-m175-day="${item.d}" ${checked ? "checked" : ""}/>
                    <span class="m175-day-date">${item.lbl}${isToday ? `<small>TODAY</small>` : ""}</span>
                  </label>
                  <div class="m175-day-body">
                    <div class="m175-day-top">
                      <span class="m175-phase-tag is-${item.cls}">${item.p}</span>
                      <strong>${item.focus}</strong>
                    </div>
                    <div class="m175-day-tasks">${item.tasks}</div>
                  </div>
                  <button type="button" class="btn-xs" data-m175-jump="${item.jump}" ${item.ch ? `data-m175-ch="${item.ch}"` : ""} ${item.fav ? 'data-m175-fav="1"' : ""} ${item.sprint ? 'data-m175-sprint="1"' : ""}>${item.jumpLbl} →</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="card">
          <h3 class="m175-h3">Exam-Day Kit Checklist (Pack on Jan 22 Night)</h3>
          <div class="m175-kit-grid">
            ${KIT.map((txt, i) => `
              <label class="m175-kit-item">
                <input type="checkbox" data-m175-kit="${i}" ${kit[i] ? "checked" : ""}/>
                <span>${txt}</span>
              </label>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents(root, nav) {
    if (!root) return;
    root.querySelectorAll("[data-m175-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dest = btn.dataset.m175Jump;
        nav(dest, { ch: btn.dataset.m175Ch || "", fav: btn.dataset.m175Fav === "1", sprint: btn.dataset.m175Sprint === "1" });
      });
    });
    root.querySelectorAll("[data-m175-day]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const checks = loadJson(CHECK_KEY, {});
        checks[chk.dataset.m175Day] = chk.checked;
        saveJson(CHECK_KEY, checks);
        chk.closest(".m175-day-row")?.classList.toggle("is-done", chk.checked);
        const done = DAYS.filter((x) => checks[x.d]).length;
        const pct = Math.round((done / DAYS.length) * 100);
        const lbl = document.getElementById("m175ProgLabel");
        const fill = document.getElementById("m175ProgFill");
        if (lbl) lbl.innerHTML = `<strong>22-Day Progress:</strong> ${done}/${DAYS.length} days checked (${pct}%)`;
        if (fill) fill.style.width = `${pct}%`;
      });
    });
    root.querySelectorAll("[data-m175-kit]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const kit = loadJson(KIT_KEY, {});
        kit[chk.dataset.m175Kit] = chk.checked;
        saveJson(KIT_KEY, kit);
      });
    });
    const calcInputs = root.querySelectorAll("[data-m175-c]");
    if (calcInputs.length) {
      const recalc = () => {
        const calc = loadJson(CALC_KEY, { cR: 19, cW: 2, pR: 18, pW: 2, mR: 9, mW: 2 });
        calcInputs.forEach((inp) => {
          calc[inp.dataset.m175C] = Number(inp.value) || 0;
          const vEl = document.getElementById(`m175Val_${inp.dataset.m175C}`);
          if (vEl) vEl.textContent = inp.value;
        });
        saveJson(CALC_KEY, calc);
        const cS = calc.cR * 4 - calc.cW, pS = calc.pR * 4 - calc.pW, mS = calc.mR * 4 - calc.mW;
        const tot = cS + pS + mS, totR = calc.cR + calc.pR + calc.mR, totW = calc.cW + calc.pW + calc.mW;
        const acc = (totR + totW) ? Math.round((totR / (totR + totW)) * 100) : 0;
        const set = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
        set("m175Sc_c", `${cS} / 100`);
        set("m175Sc_p", `${pS} / 100`);
        set("m175Sc_m", `${mS} / 100`);
        set("m175TotScore", `${tot} / 300`);
        set("m175TotMeta", `${totR}✓ · ${totW}✗ (−${totW} neg) · ${acc}% accuracy`);
        const b = document.getElementById("m175TotBadge");
        if (b) {
          b.className = `m175-badge ${tot >= 185 ? "is-win" : tot >= 175 ? "is-ok" : "is-push"}`;
          b.textContent = tot >= 185 ? "Safe 99+% Zone!" : tot >= 175 ? "175+ Target Hit!" : `${175 - tot} marks short`;
        }
      };
      calcInputs.forEach((inp) => inp.addEventListener("input", recalc));
    }
  }

  window.JEE_M175 = { DAYS, renderHubBanner, renderTabHtml, bindEvents, getTodayMission, getMockGapStats };
})();
