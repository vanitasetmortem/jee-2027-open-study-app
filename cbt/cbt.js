// JEE Main 2027 · Open CBT Mock Test Simulator
// Supports both built-in FM-1 (75Q) and user-built Custom Tests (?pack=custom).
// Free, open, zero-login, zero-lock runner with auto-sync to Open Study Studio localStorage.
(() => {
  const STUDIO_KEY = "jee2027_open_studio_v1";
  const CUSTOM_KEY = "jee2027_cbt_custom_v1";
  const SUB_NAMES = { p: "Physics", c: "Chemistry", m: "Maths" };

  const IS_CUSTOM = new URLSearchParams(location.search).get("pack") === "custom";
  let DRAFT_KEY = IS_CUSTOM ? "jee2027_cbt_custom_draft_v1" : "jee2027_cbt_fm1_draft_v1";

  let PACK = null;
  let MODE = "full"; // "full" | "p" | "c" | "m"
  let TIMED = true;
  let INVERT_DARK = true;
  let ZOOM = 1;
  let RUN = null; // { mode, timed, qs, startedAt, endAt, cur, ans, mark, vis, submitted }
  let timerId = null;
  let reviewFilter = "all";

  // Lazy binary pack decoder for custom tests reading ../q/{p,c,m}/*.bin
  const pkIndex = {};
  const pkBufs = new Map();
  const objUrls = new Map();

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

  async function ensurePkIndex(sub) {
    if (pkIndex[sub]) return pkIndex[sub];
    const r = await fetch(`../bank/${sub}.pk.json`);
    if (!r.ok) throw new Error(`bank/${sub}.pk.json HTTP ${r.status}`);
    pkIndex[sub] = await r.json();
    return pkIndex[sub];
  }

  async function getPackBuf(url) {
    if (pkBufs.has(url)) return pkBufs.get(url);
    const p = (async () => {
      let resp = null;
      try {
        const cache = await caches.open("jee-2027-qpacks-v1");
        resp = await cache.match(url);
        if (!resp) {
          resp = await fetch(url);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          cache.put(url, resp.clone()).catch(() => {});
        }
      } catch {
        resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      }
      return resp.arrayBuffer();
    })();
    pkBufs.set(url, p);
    p.catch(() => pkBufs.delete(url));
    while (pkBufs.size > 4) pkBufs.delete(pkBufs.keys().next().value);
    return p;
  }

  async function resolvePackImg(sub, relPath) {
    if (!relPath) return null;
    if (!IS_CUSTOM) return `packs/fm1/${relPath}`;
    if (objUrls.has(relPath)) return objUrls.get(relPath);
    const ix = await ensurePkIndex(sub);
    const file = String(relPath).replace(/^q\/[pcm]\//, "");
    const e = ix?.f?.[file];
    if (!e) return `../${relPath}`;
    const buf = await getPackBuf(`../q/${sub}/${ix.packs[e[0]]}`);
    const ext = file.split(".").pop().toLowerCase();
    const mime = ext === "webp" ? "image/webp" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/png";
    const url = URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: mime }));
    objUrls.set(relPath, url);
    return url;
  }

  function hydrateImages() {
    document.querySelectorAll("img[data-pack-img]").forEach((img) => {
      const sub = img.dataset.packSub;
      const rel = img.dataset.packImg;
      if (!sub || !rel) return;
      resolvePackImg(sub, rel)
        .then((url) => { if (url && document.body.contains(img)) img.src = url; })
        .catch(() => { if (document.body.contains(img)) img.alt = "Image unavailable"; });
    });
  }

  function normMcq(raw) {
    const s = String(raw ?? "").trim().replace(/[()*]/g, "").toUpperCase();
    if (s === "1" || s === "A") return "A";
    if (s === "2" || s === "B") return "B";
    if (s === "3" || s === "C") return "C";
    if (s === "4" || s === "D") return "D";
    return s;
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
        packId: PACK?.id || "",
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
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (d && IS_CUSTOM && PACK && d.packId !== PACK.id) return null;
      return d;
    } catch { return null; }
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
  }

  function isMatch(q, userVal, keyVal) {
    if (userVal === undefined || userVal === null || String(userVal).trim() === "") return null;
    if (q.type === "mcq") {
      const kClean = String(keyVal ?? "").replace(/[()*]/g, "").trim();
      const parts = kClean.split(/[,/]/).map((x) => normMcq(x)).filter(Boolean);
      return parts.includes(normMcq(userVal));
    }
    const u = Number(String(userVal).trim());
    const kClean = String(keyVal ?? "").replace(/\*+$/g, "").trim();
    const k = Number(kClean);
    if (!Number.isNaN(u) && kClean !== "" && !Number.isNaN(k)) return Math.abs(u - k) <= 0.011;
    return String(userVal).trim().toLowerCase() === kClean.toLowerCase();
  }

  function gradeRun(run) {
    const marking = PACK.marking || { mcq: [4, -1], num: [4, -1], mn: [4, -1] };
    let score = 0, correct = 0, wrong = 0, unatt = 0, negLost = 0, maxMarks = 0;
    const bySub = {
      p: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
      c: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
      m: { score: 0, max: 0, correct: 0, wrong: 0, unatt: 0 },
    };
    const items = [];
    for (const q of run.qs) {
      const [pos, neg] = marking[q.type] || marking.mcq || [4, -1];
      const keyVal = PACK.key[String(q.n)];
      const userVal = run.ans[q.n];
      const ok = isMatch(q, userVal, keyVal);
      const sb = bySub[q.sub];
      sb.max += pos;
      maxMarks += pos;
      let delta = 0, state = "skip";
      if (ok === null) {
        unatt++; sb.unatt++;
      } else if (ok) {
        correct++; sb.correct++; delta = pos; state = "ok";
      } else {
        wrong++; sb.wrong++; delta = neg; negLost += Math.abs(neg); state = "bad";
      }
      score += delta; sb.score += delta;
      items.push({ q, keyVal, userVal, ok, delta, state });
    }
    const attempted = correct + wrong;
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0;
    const scaled300 = maxMarks === 300 ? score : Math.round((score / Math.max(1, maxMarks)) * 300);
    return { score, maxMarks, correct, wrong, unatt, negLost, attempted, acc, scaled300, bySub, items };
  }

  function syncScoreToStudio(res) {
    const st = readStudio();
    if (!Array.isArray(st.mockLogs)) st.mockLogs = [];
    const label = IS_CUSTOM
      ? `${PACK.title || "Custom Test"} (Custom CBT)`
      : RUN.mode === "full"
        ? `FM-1 Full Mock (CBT)`
        : `FM-1 ${SUB_NAMES[RUN.mode]} Mini-Test (CBT)`;
    const entry = {
      id: "cbt-" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      name: label,
      source: "cbt",
      mode: IS_CUSTOM ? "custom" : RUN.mode,
      seriesId: PACK.seriesId || undefined,
      p: res.bySub.p.score,
      c: res.bySub.c.score,
      m: res.bySub.m.score,
      total: res.score,
      maxMarks: res.maxMarks,
      accuracy: res.acc,
      correct: res.correct,
      wrong: res.wrong,
      unatt: res.unatt,
      notes: `${res.correct}R / ${res.wrong}W / ${res.unatt}U · ${IS_CUSTOM ? "Custom CBT" : "FM-1 CBT"}`,
    };
    st.mockLogs.unshift(entry);
    // Sync individual question attempts back to PYQ Bank for custom tests
    if (IS_CUSTOM) {
      if (!st.pyqAttempts) st.pyqAttempts = {};
      for (const it of res.items) {
        if (it.q.qid && it.ok !== null) {
          st.pyqAttempts[it.q.qid] = {
            ok: it.ok,
            ans: it.q.type === "mcq" ? normMcq(it.userVal) : String(it.userVal),
            ts: Date.now(),
          };
        }
      }
    }
    const mins = Math.max(5, Math.min(240, Math.round((Date.now() - RUN.startedAt) / 60000)));
    if (!Array.isArray(st.studyLogs)) st.studyLogs = [];
    st.studyLogs.unshift({
      id: "sl-" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      subject: IS_CUSTOM ? "All" : (RUN.mode === "full" ? "All" : SUB_NAMES[RUN.mode]),
      minutes: mins,
      note: `${label} (${res.score}/${res.maxMarks})`,
    });
    writeStudio(st);
  }

  function startTest(mode, timed, resumeDraft = null) {
    if (resumeDraft) {
      const qs = (IS_CUSTOM || resumeDraft.mode === "full")
        ? PACK.questions
        : PACK.questions.filter((q) => q.sub === resumeDraft.mode);
      RUN = { ...resumeDraft, qs, submitted: false };
    } else {
      const qs = (IS_CUSTOM || mode === "full")
        ? PACK.questions
        : PACK.questions.filter((q) => q.sub === mode);
      const durMin = IS_CUSTOM
        ? (PACK.duration || Math.max(10, Math.round(qs.length * 2.4)))
        : (mode === "full" ? (PACK.duration || 180) : 60);
      const now = Date.now();
      RUN = {
        mode: IS_CUSTOM ? "full" : mode,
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

  function markingLabel() {
    const [pos, neg] = (PACK?.marking?.mcq) || [4, -1];
    return `+${pos} / ${neg === 0 ? "0" : "−" + Math.abs(neg)}`;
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
            <div class="cbt-sub">Free &amp; Open Practice Mode · ${markingLabel()} · Auto-saves to Studio Mock Log</div>
          </div>
        </div>
        <div class="cbt-head-right">${right}</div>
      </header>
    `;
  }

  function renderLanding() {
    const draft = loadDraft();
    if (IS_CUSTOM) {
      const counts = { p: 0, c: 0, m: 0 };
      PACK.questions.forEach((q) => { if (counts[q.sub] !== undefined) counts[q.sub]++; });
      const parts = Object.entries(counts).filter(([, n]) => n > 0).map(([k, n]) => `${SUB_NAMES[k]}: ${n}`);
      return `
        ${renderHeader()}
        <div class="cbt-landing">
          ${draft ? `
            <div class="cbt-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:var(--accent)">
              <div>
                <strong>Resume your unfinished custom test</strong>
                <div class="cbt-sub">${Object.keys(draft.ans || {}).length} of ${PACK.questions.length} answered</div>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-danger btn-sm" id="btnDiscardDraft">Discard</button>
                <button class="btn btn-primary btn-sm" id="btnResumeDraft">Resume →</button>
              </div>
            </div>
          ` : ""}
          <div class="cbt-card">
            <div class="cbt-eyebrow">CUSTOM CBT TEST · GENERATED FROM 7,798 PYQ BANK</div>
            <h1 class="cbt-h1">${esc(PACK.title)}</h1>
            <p class="cbt-sub" style="margin:0;font-size:13.5px">${esc(PACK.subtitle || parts.join(" · "))}</p>
            <div class="cbt-kpi-grid" style="margin-top:14px">
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Questions</div><div class="cbt-kpi-val">${PACK.questions.length}</div><div class="cbt-kpi-sub">${parts.join(" · ")}</div></div>
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Max Marks</div><div class="cbt-kpi-val">${PACK.maxMarks}</div><div class="cbt-kpi-sub">Marking: ${markingLabel()}</div></div>
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Duration</div><div class="cbt-kpi-val">${PACK.duration}m</div><div class="cbt-kpi-sub">${TIMED ? "Timed mode" : "Untimed practice"}</div></div>
              ${(() => {
                const solCount = PACK.questions.filter((q) => q.sol).length;
                return solCount > 0
                  ? `<div class="cbt-kpi"><div class="cbt-kpi-lbl">Solutions</div><div class="cbt-kpi-val">${solCount}</div><div class="cbt-kpi-sub">Chem solutions on review</div></div>`
                  : `<div class="cbt-kpi"><div class="cbt-kpi-lbl">Review</div><div class="cbt-kpi-val">Answer Key</div><div class="cbt-kpi-sub">Auto-graded on submit</div></div>`;
              })()}
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:16px">
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer">
                <input type="checkbox" id="chkTimed" ${TIMED ? "checked" : ""} />
                <span>Enable countdown timer (${PACK.duration} min)</span>
              </label>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <a class="btn" href="../index.html#practice">Edit Test in Studio</a>
                <button class="btn btn-primary" id="btnStart">Start ${PACK.questions.length}-Question Test →</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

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
            <li><strong>Section A (MCQ):</strong> ${markingLabel()}, 0 for unattempted.</li>
            <li><strong>Section B (Numerical):</strong> ${markingLabel()}, 0 for unattempted.</li>
            <li><strong>Zero restrictions:</strong> No airplane-mode requirement, no exit penalties, no account needed.</li>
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
    const presentSubs = ["p", "c", "m"].filter((s) => RUN.qs.some((x) => x.sub === s));

    const counts = { ans: 0, unans: 0, mark: 0, ansmark: 0, new: 0 };
    RUN.qs.forEach((item) => { counts[palState(item)]++; });

    const imgTag = IS_CUSTOM
      ? `<img data-pack-sub="${esc(q.sub)}" data-pack-img="${esc(q.img)}" alt="Question ${q.n}" style="width:${imgW}px" />`
      : `<img src="packs/fm1/${esc(q.img)}" alt="Question ${q.n}" style="width:${imgW}px" />`;

    return `
      ${renderHeader()}
      <div class="cbt-exam">
        <div class="cbt-main">
          <div class="cbt-subbar">
            <div class="cbt-tabs">
              ${presentSubs.map((s) => {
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
                <span class="cbt-pill">${SUB_NAMES[q.sub]} · ${esc(q.sec || (q.type === "mcq" ? "MCQ" : "NUM"))}</span>
                <span class="cbt-pill">${q.type === "mcq" ? "Single-Choice MCQ" : q.type === "num" ? "Numerical" : "Multi / Matrix"}</span>
              </div>
              <span class="cbt-sub">${esc(q.src || ("Q#" + q.n))} · ${markingLabel()}</span>
            </div>

            <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}">
              ${imgTag}
            </div>

            <div class="cbt-ans-box">
              ${q.type === "mcq" ? `
                <div class="cbt-sub">Select one option:</div>
                <div class="cbt-opt-grid">
                  ${[["1", "A"], ["2", "B"], ["3", "C"], ["4", "D"]].map(([num, ltr]) => `
                    <button class="cbt-opt ${normMcq(RUN.ans[q.n]) === ltr ? "selected" : ""}" data-opt="${num}">(${ltr}) / (${num})</button>
                  `).join("")}
                </div>
              ` : `
                <label class="cbt-sub" for="numAnsInput">Enter ${q.type === "num" ? "numerical" : ""} answer:</label>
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
    const filtered = res.items.filter((it) => reviewFilter === "all" || it.state === reviewFilter);

    return `
      ${renderHeader()}
      <div class="cbt-report">
        <div class="cbt-card">
          <div class="cbt-eyebrow">SAVED TO STUDIO MOCK LOG &amp; STUDY HEATMAP${IS_CUSTOM ? " · PYQ BANK UPDATED" : ""}</div>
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
              <div class="cbt-kpi-val" style="color:var(--bad)">−${res.negLost}</div>
              <div class="cbt-kpi-sub">Marks lost to wrong attempts</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <button class="btn btn-primary" id="btnRetake">Retake Test</button>
            <a class="btn" href="../index.html#practice">Open Studio Practice &amp; Logs →</a>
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
                    <strong>Q#${it.q.n} · ${SUB_NAMES[it.q.sub]} (${it.q.type.toUpperCase()})</strong>
                    ${it.q.src ? `<span class="cbt-sub" style="margin-left:6px">${esc(it.q.src)}</span>` : ""}
                    <span class="cbt-sub" style="margin-left:8px">Your answer: <code>${esc(it.userVal ?? "—")}</code> · Key: <code>${esc(it.keyVal)}</code></span>
                  </div>
                  ${it.state === "ok" ? `<span class="cbt-badge-ok">+${it.delta} Correct</span>` : it.state === "bad" ? `<span class="cbt-badge-bad">${it.delta} Wrong</span>` : `<span class="cbt-badge-skip">0 Unattempted</span>`}
                </div>
                <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}" style="padding:10px">
                  ${IS_CUSTOM
                    ? `<img data-pack-sub="${esc(it.q.sub)}" data-pack-img="${esc(it.q.img)}" alt="Question ${it.q.n}" style="max-width:100%;width:auto" />`
                    : `<img src="packs/fm1/${esc(it.q.img)}" alt="Question ${it.q.n}" style="max-width:100%;width:auto" />`}
                </div>
                ${it.q.sol ? `
                  <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}" style="padding:10px;border-style:dashed">
                    <div class="cbt-sub" style="text-align:left;margin-bottom:6px"><strong>Official Solution:</strong></div>
                    <img data-pack-sub="${esc(it.q.sub)}" data-pack-img="${esc(it.q.sol)}" alt="Solution ${it.q.n}" style="max-width:100%;width:auto" />
                  </div>
                ` : ""}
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
    hydrateImages();
    bind();
  }

  function bind() {
    $("#btnToggleTheme")?.addEventListener("click", toggleTheme);

    if (!RUN) {
      document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { MODE = b.dataset.mode; render(); }));
      $("#chkTimed")?.addEventListener("change", (e) => { TIMED = e.target.checked; render(); });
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
      if (IS_CUSTOM) {
        const raw = localStorage.getItem(CUSTOM_KEY);
        if (!raw) throw new Error("No custom test found. Build one in Studio → Practice → Build Test.");
        PACK = JSON.parse(raw);
        if (!PACK || !Array.isArray(PACK.questions) || !PACK.questions.length) {
          throw new Error("Custom test pack is empty.");
        }
        TIMED = PACK.timed !== false;
        render();
      } else {
        const resp = await fetch("packs/fm1/pack.json");
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        PACK = await resp.json();
        render();
      }
    } catch (err) {
      $("#app").innerHTML = `<div class="cbt-boot" style="flex-direction:column;gap:12px;text-align:center;padding:24px"><div>${esc(err.message)}</div><a class="btn btn-primary" href="../index.html">← Back to Studio</a></div>`;
    }
  }

  init();
})();
