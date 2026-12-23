// JEE Main 2027 · Open CBT Mock Test Simulator
// Free, open, zero-login, zero-lock runner with auto-sync to Open Study Studio localStorage.
(() => {
  const STUDIO_KEY = "jee2027_open_studio_v1";
  const DRAFT_KEY = "jee2027_cbt_fm1_draft_v1";
  const SUB_NAMES = { p: "Physics", c: "Chemistry", m: "Maths" };

  let PACK = null;
  let MODE = "full"; // "full" | "p" | "c" | "m"
  let TIMED = true;
  let INVERT_DARK = true;
  let ZOOM = 1;
  let RUN = null; // { mode, timed, qs, startedAt, endAt, cur, ans, mark, vis, submitted }
  let timerId = null;
  let reviewFilter = "all";

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  function readStudio() {
    try { return JSON.parse(localStorage.getItem(STUDIO_KEY) || "{}") || {}; } catch { return {}; }
  }
  function writeStudio(obj) {
    try { localStorage.setItem(STUDIO_KEY, JSON.stringify(obj)); } catch {}
  }
  function applyTheme(t) {
    const theme = t || readStudio().theme || "light";
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    return theme;
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const st = readStudio();
    st.theme = next;
    writeStudio(st);
    render();
  }

  function estimatePercentile(scoreOutOf300) {
    const pts = [
      [285, "99.95+"], [250, "99.7–99.9"], [220, "99.3–99.6"], [195, "98.8–99.2"],
      [170, "97.8–98.5"], [150, "96.5–97.5"], [130, "94.5–96.0"], [110, "91.5–93.8"],
      [90, "87.0–90.5"], [70, "80.0–85.5"], [50, "68.0–76.0"], [30, "48.0–62.0"],
    ];
    for (const [min, label] of pts) {
      if (scoreOutOf300 >= min) return label;
    }
    return "< 48";
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const p2 = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${p2(m)}:${p2(s)}` : `${p2(m)}:${p2(s)}`;
  }

  function saveDraft() {
    if (!RUN || RUN.submitted) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        mode: RUN.mode,
        timed: RUN.timed,
        startedAt: RUN.startedAt,
        endAt: RUN.endAt,
        cur: RUN.cur,
        ans: RUN.ans,
        mark: RUN.mark,
        vis: RUN.vis,
      }));
    } catch {}
  }
  function loadDraft() {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch { return null; }
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
  }

  function isMatch(q, userVal, keyVal) {
    if (userVal === undefined || userVal === null || String(userVal).trim() === "") return null;
    if (q.type === "mcq") return String(userVal).trim() === String(keyVal).trim();
    const u = Number(String(userVal).trim());
    const k = Number(String(keyVal).trim());
    if (!Number.isNaN(u) && !Number.isNaN(k)) return Math.abs(u - k) < 1e-3;
    return String(userVal).trim().toLowerCase() === String(keyVal).trim().toLowerCase();
  }

  function gradeRun(run) {
    const marking = PACK.marking || { mcq: [4, -1], num: [4, -1] };
    let score = 0, correct = 0, wrong = 0, unatt = 0;
    const bySub = {
      p: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
      c: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
      m: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
    };
    const items = [];
    for (const q of run.qs) {
      const [pos, neg] = marking[q.type] || [4, -1];
      const keyVal = PACK.key[String(q.n)];
      const userVal = run.ans[q.n];
      const ok = isMatch(q, userVal, keyVal);
      const sb = bySub[q.sub];
      sb.max += pos;
      let delta = 0, state = "skip";
      if (ok === null) {
        unatt++; sb.unatt++;
      } else if (ok) {
        correct++; sb.correct++; delta = pos; state = "ok";
      } else {
        wrong++; sb.wrong++; delta = neg; state = "bad";
      }
      score += delta; sb.score += delta;
      items.push({ q, keyVal, userVal, ok, delta, state });
    }
    const maxMarks = run.qs.length * 4;
    const attempted = correct + wrong;
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0;
    const scaled300 = maxMarks === 300 ? score : Math.round((score / Math.max(1, maxMarks)) * 300);
    return { score, maxMarks, correct, wrong, unatt, attempted, acc, scaled300, bySub, items };
  }

  function syncScoreToStudio(res) {
    const st = readStudio();
    if (!Array.isArray(st.mockLogs)) st.mockLogs = [];
    const label = RUN.mode === "full"
      ? `FM-1 Full Mock (CBT)`
      : `FM-1 ${SUB_NAMES[RUN.mode]} Mini-Test (CBT)`;
    const entry = {
      id: "cbt-" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      name: label,
      source: "cbt",
      mode: RUN.mode,
      p: res.bySub.p.score,
      c: res.bySub.c.score,
      m: res.bySub.m.score,
      total: res.score,
      maxMarks: res.maxMarks,
      accuracy: res.acc,
      correct: res.correct,
      wrong: res.wrong,
      unatt: res.unatt,
      notes: `${res.correct}R / ${res.wrong}W / ${res.unatt}U · Auto-saved from Open CBT`,
    };
    st.mockLogs.unshift(entry);
    // Also log practice minutes into studyLogs for streak/heatmap
    const mins = Math.max(5, Math.min(200, Math.round((Date.now() - RUN.startedAt) / 60000)));
    if (!Array.isArray(st.studyLogs)) st.studyLogs = [];
    st.studyLogs.unshift({
      id: "sl-" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      subject: RUN.mode === "full" ? "All" : SUB_NAMES[RUN.mode],
      minutes: mins,
      note: `${label} (${res.score}/${res.maxMarks})`,
    });
    writeStudio(st);
  }

  function startTest(mode, timed, resumeDraft = null) {
    if (resumeDraft) {
      const qs = resumeDraft.mode === "full" ? PACK.questions : PACK.questions.filter((q) => q.sub === resumeDraft.mode);
      RUN = { ...resumeDraft, qs, submitted: false };
    } else {
      const qs = mode === "full" ? PACK.questions : PACK.questions.filter((q) => q.sub === mode);
      const durMin = mode === "full" ? (PACK.duration || 180) : 60;
      const now = Date.now();
      RUN = {
        mode,
        timed,
        qs,
        startedAt: now,
        endAt: timed ? now + durMin * 60000 : null,
        cur: 0,
        ans: {},
        mark: {},
        vis: { [qs[0].n]: true },
        submitted: false,
      };
      saveDraft();
    }
    startClock();
    render();
  }

  function startClock() {
    if (timerId) clearInterval(timerId);
    if (!RUN || !RUN.timed || RUN.submitted) return;
    timerId = setInterval(() => {
      if (!RUN || RUN.submitted) { clearInterval(timerId); return; }
      const left = Math.floor((RUN.endAt - Date.now()) / 1000);
      const el = $("#cbtTimer");
      if (el) {
        el.textContent = fmtTime(left);
        el.classList.toggle("low", left <= 300);
      }
      if (left <= 0) {
        clearInterval(timerId);
        submitTest(true);
      }
    }, 1000);
  }

  function submitTest(auto = false) {
    if (!RUN || RUN.submitted) return;
    if (!auto && !confirm("Submit test and generate your scorecard?")) return;
    if (timerId) clearInterval(timerId);
    RUN.submitted = true;
    clearDraft();
    RUN.result = gradeRun(RUN);
    syncScoreToStudio(RUN.result);
    reviewFilter = "all";
    render();
    window.scrollTo(0, 0);
  }

  function palState(q) {
    const hasAns = RUN.ans[q.n] !== undefined && String(RUN.ans[q.n]).trim() !== "";
    const mk = !!RUN.mark[q.n];
    const vis = !!RUN.vis[q.n];
    if (hasAns && mk) return "ansmark";
    if (mk) return "mark";
    if (hasAns) return "ans";
    if (vis) return "unans";
    return "new";
  }

  function goTo(idx) {
    if (!RUN || idx < 0 || idx >= RUN.qs.length) return;
    RUN.cur = idx;
    RUN.vis[RUN.qs[idx].n] = true;
    saveDraft();
    render();
  }

  function renderHeader() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const right = RUN && !RUN.submitted ? `
      ${RUN.timed ? `<span class="cbt-timer" id="cbtTimer">${fmtTime((RUN.endAt - Date.now()) / 1000)}</span>` : `<span class="cbt-pill">Untimed Practice</span>`}
      <button class="btn btn-sm" id="btnToggleTheme">${isDark ? "Light" : "Dark"}</button>
      <button class="btn btn-ok btn-sm" id="btnSubmit">Submit Test</button>
    ` : `
      <button class="btn btn-sm" id="btnToggleTheme">${isDark ? "Light" : "Dark"}</button>
      <a class="btn btn-sm" href="../index.html">← Back to Studio</a>
    `;
    return `
      <header class="cbt-header">
        <div class="cbt-head-left">
          <div>
            <div class="cbt-title">${esc(PACK.title || "JEE Main CBT Mock Test")}</div>
            <div class="cbt-sub">Free &amp; Open Practice Mode · +4 / −1 · Auto-saves to Studio Mock Log</div>
          </div>
        </div>
        <div class="cbt-head-right">${right}</div>
      </header>
    `;
  }

  function renderLanding() {
    const draft = loadDraft();
    const qsCount = MODE === "full" ? 75 : 25;
    const mins = MODE === "full" ? 180 : 60;
    return `
      ${renderHeader()}
      <div class="cbt-landing">
        ${draft ? `
          <div class="cbt-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:var(--accent)">
            <div>
              <strong>Resume your unfinished test</strong>
              <div class="cbt-sub">${draft.mode === "full" ? "Full Mock (75 Qs)" : SUB_NAMES[draft.mode] + " Mini-Test (25 Qs)"} · ${Object.keys(draft.ans || {}).length} answered</div>
            </div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-danger btn-sm" id="btnDiscardDraft">Discard</button>
              <button class="btn btn-primary btn-sm" id="btnResumeDraft">Resume →</button>
            </div>
          </div>
        ` : ""}
        <div class="cbt-card">
          <div class="cbt-eyebrow">OPEN CBT SIMULATOR · NO LOGIN · NO LOCK</div>
          <h1 class="cbt-h1">${esc(PACK.title)}</h1>
          <p class="cbt-sub" style="margin:0;font-size:13.5px">${esc(PACK.subtitle)}</p>

          <div class="cbt-mode-grid">
            ${[
              ["full", "Full Syllabus Mock", "75 Qs · 300 Marks · 180m"],
              ["p", "Physics Only", "25 Qs · 100 Marks · 60m"],
              ["c", "Chemistry Only", "25 Qs · 100 Marks · 60m"],
              ["m", "Maths Only", "25 Qs · 100 Marks · 60m"],
            ].map(([k, lbl, sub]) => `
              <button class="cbt-mode-btn ${MODE === k ? "active" : ""}" data-mode="${k}">
                <strong>${lbl}</strong>
                <span>${sub}</span>
              </button>
            `).join("")}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:16px">
            <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer">
              <input type="checkbox" id="chkTimed" ${TIMED ? "checked" : ""} />
              <span>Enable countdown timer (${mins} min)</span>
            </label>
            <button class="btn btn-primary" id="btnStart">Start ${qsCount}-Question Test →</button>
          </div>
        </div>

        <div class="cbt-card">
          <strong>Instructions &amp; Marking Scheme</strong>
          <ul class="cbt-rules">
            <li><strong>Section A (MCQ):</strong> +4 for correct, −1 for wrong, 0 for unattempted.</li>
            <li><strong>Section B (Numerical):</strong> +4 for correct, −1 for wrong, 0 for unattempted.</li>
            <li><strong>Zero restrictions:</strong> No airplane-mode requirement, no exit penalties, no account needed. Switch tabs anytime to check a formula if practising untimed.</li>
            <li><strong>Keyboard shortcuts:</strong> <code>1–4</code> select MCQ option · <code>← / →</code> prev/next · <code>M</code> toggle mark for review.</li>
            <li>On submit, your score, subject breakdown, and study minutes auto-save directly into your Studio's <strong>Practice → Mock Log &amp; Heatmap</strong>.</li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderExam() {
    const q = RUN.qs[RUN.cur];
    const hasAns = RUN.ans[q.n] !== undefined && String(RUN.ans[q.n]).trim() !== "";
    const curSub = q.sub;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const imgW = Math.round(Math.min(q.w || 720, 820) * ZOOM);

    const subs = RUN.mode === "full" ? ["p", "c", "m"] : [RUN.mode];
    const counts = { ans: 0, unans: 0, mark: 0, ansmark: 0, new: 0 };
    RUN.qs.forEach((item) => { counts[palState(item)]++; });

    return `
      ${renderHeader()}
      <div class="cbt-exam">
        <div class="cbt-main">
          <div class="cbt-subbar">
            <div class="cbt-tabs">
              ${subs.map((s) => {
                const firstIdx = RUN.qs.findIndex((x) => x.sub === s);
                return `<button class="cbt-tab ${curSub === s ? "active" : ""}" data-subjump="${firstIdx}">${SUB_NAMES[s]}</button>`;
              }).join("")}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button class="btn btn-sm" id="btnZoomOut" title="Zoom out">−</button>
              <span class="cbt-pill">${Math.round(ZOOM * 100)}%</span>
              <button class="btn btn-sm" id="btnZoomIn" title="Zoom in">+</button>
              ${isDark ? `<button class="btn btn-sm" id="btnInvertImg">${INVERT_DARK ? "Warm Dark" : "Original White"}</button>` : ""}
            </div>
          </div>

          <div class="cbt-qwrap">
            <div class="cbt-qmeta">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <strong>Question ${RUN.cur + 1} of ${RUN.qs.length}</strong>
                <span class="cbt-pill">${SUB_NAMES[q.sub]} · Section ${esc(q.sec)}</span>
                <span class="cbt-pill">${q.type === "mcq" ? "Single-Choice MCQ" : "Numerical"}</span>
              </div>
              <span class="cbt-sub">Q#${q.n} · +4 / −1</span>
            </div>

            <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}">
              <img src="packs/fm1/${esc(q.img)}" alt="Question ${q.n}" style="width:${imgW}px" />
            </div>

            <div class="cbt-ans-box">
              ${q.type === "mcq" ? `
                <div class="cbt-sub">Select one option:</div>
                <div class="cbt-opt-grid">
                  ${["1", "2", "3", "4"].map((opt) => `
                    <button class="cbt-opt ${String(RUN.ans[q.n]) === opt ? "selected" : ""}" data-opt="${opt}">(${opt})</button>
                  `).join("")}
                </div>
              ` : `
                <label class="cbt-sub" for="numAnsInput">Enter numerical answer:</label>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <input type="text" inputmode="decimal" id="numAnsInput" class="cbt-num-input" placeholder="e.g. 42 or 3.5" value="${esc(RUN.ans[q.n] ?? "")}" />
                  <button class="btn btn-sm" id="btnSaveNum">Save</button>
                </div>
              `}
              <div class="cbt-actions">
                <div class="cbt-actions-left">
                  <button class="btn btn-mark btn-sm" id="btnMark">${RUN.mark[q.n] ? "Unmark Review" : "Mark for Review"}</button>
                  <button class="btn btn-sm" id="btnClear" ${!hasAns ? "disabled" : ""}>Clear Response</button>
                </div>
                <div class="cbt-actions-right">
                  <button class="btn btn-sm" id="btnPrev" ${RUN.cur <= 0 ? "disabled" : ""}>← Prev</button>
                  <button class="btn btn-primary btn-sm" id="btnNext">${RUN.cur >= RUN.qs.length - 1 ? "Finish & Review" : "Save & Next →"}</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="cbt-side" aria-label="Question Palette">
          <div style="font-weight:700;font-size:13.5px">Question Palette</div>
          <div class="cbt-legend">
            <div class="cbt-leg-item"><span class="cbt-dot ans"></span>Answered (${counts.ans})</div>
            <div class="cbt-leg-item"><span class="cbt-dot unans"></span>Not Ans (${counts.unans})</div>
            <div class="cbt-leg-item"><span class="cbt-dot mark"></span>Marked (${counts.mark})</div>
            <div class="cbt-leg-item"><span class="cbt-dot ansmark"></span>Ans+Mark (${counts.ansmark})</div>
            <div class="cbt-leg-item"><span class="cbt-dot new"></span>Not Visited (${counts.new})</div>
          </div>
          <div class="cbt-pal-grid">
            ${RUN.qs.map((item, i) => `
              <button class="cbt-pbtn ${palState(item)} ${i === RUN.cur ? "current" : ""}" data-go="${i}">${i + 1}</button>
            `).join("")}
          </div>
          <button class="btn btn-ok" style="width:100%;justify-content:center;margin-top:auto" id="btnSubmitSide">Submit Test</button>
        </aside>
      </div>
    `;
  }

  function renderReport() {
    const res = RUN.result;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const pct = estimatePercentile(res.scaled300);
    const filtered = res.items.filter((it) => {
      if (reviewFilter === "all") return true;
      return it.state === reviewFilter;
    });

    return `
      ${renderHeader()}
      <div class="cbt-report">
        <div class="cbt-card">
          <div class="cbt-eyebrow">SAVED TO STUDIO MOCK LOG &amp; STUDY HEATMAP</div>
          <h1 class="cbt-h1" style="margin-bottom:14px">Scorecard: ${res.score} / ${res.maxMarks}</h1>
          <div class="cbt-kpi-grid">
            <div class="cbt-kpi">
              <div class="cbt-kpi-lbl">Total Score</div>
              <div class="cbt-kpi-val">${res.score} / ${res.maxMarks}</div>
              <div class="cbt-kpi-sub">${res.correct}R · ${res.wrong}W · ${res.unatt}U</div>
            </div>
            <div class="cbt-kpi">
              <div class="cbt-kpi-lbl">Est. Percentile</div>
              <div class="cbt-kpi-val">${pct}%ile</div>
              <div class="cbt-kpi-sub">Scaled ${res.scaled300}/300 (2024–26 curve)</div>
            </div>
            <div class="cbt-kpi">
              <div class="cbt-kpi-lbl">Accuracy</div>
              <div class="cbt-kpi-val">${res.acc}%</div>
              <div class="cbt-kpi-sub">${res.attempted} attempted of ${RUN.qs.length}</div>
            </div>
            <div class="cbt-kpi">
              <div class="cbt-kpi-lbl">Negative Lost</div>
              <div class="cbt-kpi-val" style="color:var(--bad)">−${res.wrong}</div>
              <div class="cbt-kpi-sub">Marks lost to wrong attempts</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <button class="btn btn-primary" id="btnRetake">Take Another Test</button>
            <a class="btn" href="../index.html">Open Studio Practice &amp; Logs →</a>
          </div>
        </div>

        <div class="cbt-card">
          <strong style="display:block;margin-bottom:8px">Subject Breakdown</strong>
          <table class="cbt-table">
            <thead><tr><th>Subject</th><th>Score</th><th>Correct</th><th>Wrong</th><th>Unattempted</th></tr></thead>
            <tbody>
              ${["p", "c", "m"].filter((s) => res.bySub[s].max > 0).map((s) => {
                const sb = res.bySub[s];
                return `<tr><td><strong>${SUB_NAMES[s]}</strong></td><td>${sb.score} / ${sb.max}</td><td style="color:var(--ok)">${sb.correct}</td><td style="color:var(--bad)">${sb.wrong}</td><td>${sb.unatt}</td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>

        <div class="cbt-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <strong>Answer Key &amp; Question Review (${filtered.length})</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${[["all", `All (${res.items.length})`], ["bad", `Wrong (${res.wrong})`], ["skip", `Skipped (${res.unatt})`], ["ok", `Correct (${res.correct})`]].map(([k, l]) => `
                <button class="cbt-tab ${reviewFilter === k ? "active" : ""}" data-rf="${k}">${l}</button>
              `).join("")}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px">
            ${filtered.map((it) => `
              <div class="cbt-rev-item">
                <div class="cbt-rev-head">
                  <div>
                    <strong>Q#${it.q.n} · ${SUB_NAMES[it.q.sub]} (Sec ${esc(it.q.sec)}, ${it.q.type.toUpperCase()})</strong>
                    <span class="cbt-sub" style="margin-left:8px">Your answer: <code>${esc(it.userVal ?? "—")}</code> · Key: <code>${esc(it.keyVal)}</code></span>
                  </div>
                  ${it.state === "ok" ? `<span class="cbt-badge-ok">+${it.delta} Correct</span>` : it.state === "bad" ? `<span class="cbt-badge-bad">${it.delta} Wrong</span>` : `<span class="cbt-badge-skip">0 Unattempted</span>`}
                </div>
                <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}" style="padding:10px">
                  <img src="packs/fm1/${esc(it.q.img)}" alt="Question ${it.q.n}" style="max-width:100%;width:auto" />
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const root = $("#app");
    if (!RUN) root.innerHTML = renderLanding();
    else if (RUN.submitted) root.innerHTML = renderReport();
    else root.innerHTML = renderExam();
    bind();
  }

  function bind() {
    $("#btnToggleTheme")?.addEventListener("click", toggleTheme);

    if (!RUN) {
      document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { MODE = b.dataset.mode; render(); }));
      $("#chkTimed")?.addEventListener("change", (e) => { TIMED = e.target.checked; });
      $("#btnStart")?.addEventListener("click", () => startTest(MODE, TIMED));
      $("#btnResumeDraft")?.addEventListener("click", () => { const d = loadDraft(); if (d) startTest(d.mode, d.timed, d); });
      $("#btnDiscardDraft")?.addEventListener("click", () => { clearDraft(); render(); });
      return;
    }

    if (RUN.submitted) {
      $("#btnRetake")?.addEventListener("click", () => { RUN = null; render(); window.scrollTo(0, 0); });
      document.querySelectorAll("[data-rf]").forEach((b) => b.addEventListener("click", () => { reviewFilter = b.dataset.rf; render(); }));
      return;
    }

    const q = RUN.qs[RUN.cur];
    $("#btnSubmit")?.addEventListener("click", () => submitTest(false));
    $("#btnSubmitSide")?.addEventListener("click", () => submitTest(false));
    $("#btnZoomOut")?.addEventListener("click", () => { ZOOM = Math.max(0.6, +(ZOOM - 0.1).toFixed(2)); render(); });
    $("#btnZoomIn")?.addEventListener("click", () => { ZOOM = Math.min(1.6, +(ZOOM + 0.1).toFixed(2)); render(); });
    $("#btnInvertImg")?.addEventListener("click", () => { INVERT_DARK = !INVERT_DARK; render(); });
    document.querySelectorAll("[data-subjump]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.subjump))));
    document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.go))));
    document.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
      RUN.ans[q.n] = b.dataset.opt;
      saveDraft();
      render();
    }));
    const numInp = $("#numAnsInput");
    if (numInp) {
      numInp.addEventListener("input", () => {
        const v = numInp.value.trim();
        if (v === "") delete RUN.ans[q.n];
        else RUN.ans[q.n] = v;
        saveDraft();
      });
      $("#btnSaveNum")?.addEventListener("click", () => { saveDraft(); render(); });
    }
    $("#btnMark")?.addEventListener("click", () => {
      RUN.mark[q.n] = !RUN.mark[q.n];
      saveDraft();
      render();
    });
    $("#btnClear")?.addEventListener("click", () => {
      delete RUN.ans[q.n];
      saveDraft();
      render();
    });
    $("#btnPrev")?.addEventListener("click", () => goTo(RUN.cur - 1));
    $("#btnNext")?.addEventListener("click", () => {
      if (RUN.cur < RUN.qs.length - 1) goTo(RUN.cur + 1);
      else submitTest(false);
    });
  }

  window.addEventListener("keydown", (e) => {
    if (!RUN || RUN.submitted) return;
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    const q = RUN.qs[RUN.cur];
    if (e.key === "ArrowRight") goTo(RUN.cur + 1);
    else if (e.key === "ArrowLeft") goTo(RUN.cur - 1);
    else if (e.key.toLowerCase() === "m") { RUN.mark[q.n] = !RUN.mark[q.n]; saveDraft(); render(); }
    else if (q.type === "mcq" && ["1", "2", "3", "4"].includes(e.key)) { RUN.ans[q.n] = e.key; saveDraft(); render(); }
  });

  async function init() {
    applyTheme();
    try {
      const resp = await fetch("packs/fm1/pack.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      PACK = await resp.json();
      render();
    } catch (err) {
      $("#app").innerHTML = `<div class="cbt-boot">Could not load FM-1 mock pack (${esc(err.message)}). <a class="btn" href="../index.html" style="margin-left:10px">Back to Studio</a></div>`;
    }
  }

  init();
})();
