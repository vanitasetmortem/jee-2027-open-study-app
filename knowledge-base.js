/* Unified JEE Knowledge Base Intelligence Module (knowledge-base.js)
 * Lazy-loaded, zero-CDN, ES2019-compatible extension for JEE 2027 Open Study Studio.
 * Powers:
 *  1. Unified Knowledge Graph inside Study chapters (P1-P27, C1-C26, M1-M21)
 *  2. Full Resource Repository & 10-Stage Ingestion Audit (Theory tab)
 *  3. Original Multi-Format JEE Main + Advanced Question Bank (Practice tab)
 *  4. Interconnected Organic Reaction & Mechanism Database (Practice tab)
 *  5. JEE Main 2027 vs JEE Advanced Gap Analysis & Delta Units (Plan tab)
 *  6. 8-Category Recurring Mistake Pattern Detector & Adaptive Selector
 *  7. Global Search hook across KB, reactions, original Qs & full manifest
 */
(() => {
  "use strict";

  const cache = {
    summary: null,
    manifest: null,
    kg: null,
    rxns: null,
    advBank: null,
    gaps: null,
  };
  const inflight = {};

  const ADV_ATTEMPTS_KEY = "jee2027_kb_adv_attempts_v1";
  const MISTAKE_CATS_8 = [
    "Concept Gap",
    "Formula Recall",
    "Calculation Error",
    "Misinterpretation",
    "Incorrect Assumptions",
    "Logical Reasoning",
    "Time Management",
    "Silly Mistake",
  ];

  // State for KB subviews
  const repoState = {
    mode: "curated", // "curated" | "all" | "audit"
    src: "all",
    subj: "All",
    rtype: "all",
    exam: "all",
    status: "all",
    dup: "all",
    q: "",
    page: 0,
    pageSize: 40,
  };
  const advState = {
    subj: "All",
    ch: "All",
    fmt: "all",
    diff: "all",
    q: "",
    revealed: {},
    selections: {},
  };
  const rxnState = {
    cat: "all",
    exam: "all",
    ch: "all",
    q: "",
    focusId: "",
  };
  const gapState = {
    subj: "All",
    onlyGaps: false,
    sort: "severity",
    q: "",
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBytes(b) {
    if (!b) return "—";
    if (b >= 1e9) return (b / 1e9).toFixed(2) + " GB";
    if (b >= 1e6) return (b / 1e6).toFixed(1) + " MB";
    if (b >= 1e3) return Math.round(b / 1e3) + " KB";
    return b + " B";
  }

  function renderTex(expr, displayMode) {
    if (!expr) return "";
    if (!window.katex) return esc(expr);
    try {
      return window.katex.renderToString(String(expr), {
        displayMode: !!displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return esc(expr);
    }
  }

  function rich(raw) {
    if (raw == null) return "";
    let s = String(raw);
    const slots = [];
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, e) => {
      slots.push(renderTex(e, true));
      return "\u0000K" + (slots.length - 1) + "\u0000";
    });
    s = s.replace(/\$([^$\n]+?)\$/g, (_, e) => {
      slots.push(renderTex(e, false));
      return "\u0000K" + (slots.length - 1) + "\u0000";
    });
    // Allow safe <br> tokens produced by our own static verified datasets
    s = s.replace(/<br\s*\/?>/gi, "\u0000BR\u0000");
    s = esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\u0000BR\u0000/g, "<br>");
    return s.replace(/\u0000K(\d+)\u0000/g, (_, idx) => slots[Number(idx)] || "");
  }

  function loadJson(key, url) {
    if (cache[key]) return Promise.resolve(cache[key]);
    if (!inflight[key]) {
      inflight[key] = fetch(url)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          cache[key] = d;
          return d;
        })
        .catch(() => {
          delete inflight[key];
          return null;
        });
    }
    return inflight[key];
  }

  const ensureSummary = () => loadJson("summary", "./data/kb/ingestion-summary.json?v=85");
  const ensureManifest = () => loadJson("manifest", "./data/kb/ingestion-manifest.json?v=85");
  const ensureKG = () => loadJson("kg", "./data/kb/kg-deltas.json?v=85");
  const ensureRxns = () => loadJson("rxns", "./data/kb/organic-reactions.json?v=85");
  const ensureAdvBank = () => loadJson("advBank", "./data/kb/advanced-question-bank.json?v=85");
  const ensureGaps = () => loadJson("gaps", "./data/kb/gap-analysis.json?v=85");

  function loadAdvAttempts() {
    try {
      return JSON.parse(localStorage.getItem(ADV_ATTEMPTS_KEY) || "{}") || {};
    } catch {
      return {};
    }
  }
  function saveAdvAttempts(obj) {
    try {
      localStorage.setItem(ADV_ATTEMPTS_KEY, JSON.stringify(obj));
    } catch {}
  }

  function driveUrl(it) {
    if (it.id && it.id.indexOf("ext-muthalongo-") === 0) return "https://muthalongo.pages.dev/";
    return "https://drive.google.com/file/d/" + encodeURIComponent(it.id) + "/view";
  }

  const FMT_LABELS = {
    single_mcq: "Single MCQ",
    multi_correct: "Multi-Correct",
    numerical_integer: "Numerical / Integer",
    matrix_match: "Matrix Match",
    assertion_reason: "Assertion–Reason",
    comprehension: "Comprehension",
    subjective_derivation: "Subjective / Derivation",
    mixed_concept: "Mixed-Concept",
  };

  const STATUS_LABELS = {
    discovered: "Discovered",
    accessible: "Accessible",
    processed: "Processed",
    content_extracted: "Content Extracted",
    classified: "Classified",
    cross_referenced: "Cross-Referenced",
    integrated: "Integrated",
    verified: "Verified",
    needs_manual_review: "Needs Manual Review",
    inaccessible: "Inaccessible",
  };

  const SRC_LABELS = {
    primary_repo: "Primary JEE Repo",
    phy_cengage: "Cengage",
    phy_dc_pandey: "DC Pandey",
    phy_sbt: "S.B. Tiwari (TMH)",
    chem_n_awasthi: "N. Awasthi",
    chem_vk_jaiswal: "V.K. Jaiswal",
    chem_ms_chouhan: "M.S. Chouhan",
    math_das_gupta: "A. Das Gupta & Refs",
    pyq_mtg: "MTG 48+24 PYQs",
    pyq_mathongo_2025: "Mathongo 2025",
    coach_allen_modules: "ALLEN Modules",
    coach_resonance_sheets: "Resonance Sheets",
    test_allen: "ALLEN Test Series",
    test_allen_leader: "ALLEN Leader Tests",
    supp_misc_dump: "Misc Dump (Adv/PYQ)",
    supp_extra_books: "Ref Books (incl. HCV)",
    supp_eduniti: "Eduniti Short Notes",
    web_quizzr_muthalongo: "Quizzr (muthalongo)",
  };

  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 300);
  }

  // ==================== 1. UNIFIED KNOWLEDGE GRAPH INSIDE CHAPTER READER ====================
  async function renderChapterKGInto(hostEl, ch, hooks) {
    if (!hostEl || !ch) return;
    const [kg, summary, rxns, advBank] = await Promise.all([
      ensureKG(),
      ensureSummary(),
      ch.subject === "Chemistry" ? ensureRxns() : Promise.resolve(null),
      ensureAdvBank(),
    ]);
    if (!hostEl.isConnected) return;
    const node = kg?.chapters?.[ch.id];
    if (!node) {
      hostEl.innerHTML = "";
      return;
    }
    const chRef = summary?.chapterRefs?.[ch.id] || { total: 0, bySrc: {}, samples: [] };
    const matchedRxns = rxns?.reactions?.filter((r) => (r.chapters || []).includes(ch.id)) || [];
    const matchedQs = advBank?.questions?.filter((q) => q.chapterId === ch.id) || [];
    const advDeltas = (kg?.advancedDeltaUnits || []).filter((d) => (d.linkedTo || []).includes(ch.id));

    const srcPills = Object.entries(chRef.bySrc || {})
      .sort((a, b) => b[1] - a[1])
      .map(([k, cnt]) => `<span class="kb-pill">${esc(SRC_LABELS[k] || k)}: <strong>${cnt}</strong></span>`)
      .join("");

    const prereqBtns = (node.prereqs || [])
      .map((pid) => `<button class="kb-link-chip" data-kb-ch="${esc(pid)}">← ${esc(pid)}</button>`)
      .join("");
    const crossBtns = (node.crossLinks || [])
      .map((cid) => `<button class="kb-link-chip" data-kb-ch="${esc(cid)}">↔ ${esc(cid)}</button>`)
      .join("");

    const bestRows = Object.entries(node.bestFor || {})
      .map(([k, v]) => `<div class="kb-best-cell"><span class="kb-best-k">${esc(k)}</span><span class="kb-best-v">${esc(v)}</span></div>`)
      .join("");

    hostEl.innerHTML = `
      <section class="chr-section kb-ch-section" id="chr-sec-kg">
        <div class="chr-sec-head">
          <div>
            <h2 class="chr-sec-title">Unified Knowledge Graph &amp; Cross-References (${esc(ch.code)})</h2>
            <div class="chr-sec-sub">NCERT ↔ JEE Main 2027 ↔ JEE Advanced · Prerequisites, Derivations, Exceptions &amp; ${chRef.total} Indexed Source Files</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${matchedQs.length ? `<button class="btn-xs" data-kb-open-adv="${esc(ch.id)}">Original Adv Drills (${matchedQs.length}) →</button>` : ""}
            ${matchedRxns.length ? `<button class="btn-xs" data-kb-open-rxn="${esc(ch.id)}">Reaction DB (${matchedRxns.length}) →</button>` : ""}
          </div>
        </div>

        <div class="kb-meta-strip">
          <div class="kb-meta-box"><span class="kb-meta-lbl">NCERT Foundation</span><strong>${esc(node.ncertRef)}</strong></div>
          <div class="kb-meta-box"><span class="kb-meta-lbl">JEE Main 2027</span><strong>${esc(node.mainStatus)}</strong></div>
          <div class="kb-meta-box"><span class="kb-meta-lbl">JEE Advanced</span><strong>${esc(node.advStatus)}</strong></div>
        </div>

        ${(prereqBtns || crossBtns) ? `
          <div class="kb-links-row">
            ${prereqBtns ? `<div class="kb-links-grp"><span class="kb-meta-lbl">Prerequisites:</span>${prereqBtns}</div>` : ""}
            ${crossBtns ? `<div class="kb-links-grp"><span class="kb-meta-lbl">Cross-Chapter Links:</span>${crossBtns}</div>` : ""}
          </div>
        ` : ""}

        <div class="kb-grid-2">
          <div class="kb-card">
            <h3 class="kb-h3">Key Derivations &amp; Core Relations</h3>
            <ul class="kb-ul">${(node.derivations || []).map((d) => `<li>${rich(d)}</li>`).join("")}</ul>
            ${(node.specialCases || []).length ? `<h4 class="kb-h4">Special Cases</h4><ul class="kb-ul">${node.specialCases.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
          </div>
          <div class="kb-card">
            <h3 class="kb-h3">Exceptions &amp; Common Misconceptions</h3>
            <ul class="kb-ul kb-ul-warn">${(node.exceptions || []).map((d) => `<li>${rich(d)}</li>`).join("")}</ul>
            <h4 class="kb-h4">Advanced Applications &amp; Formats</h4>
            <ul class="kb-ul">${(node.advApps || []).map((x) => `<li>${rich(x)}</li>`).join("")}</ul>
            <div class="kb-tags-wrap">${(node.questionTypes || []).map((t) => `<span class="kb-fmt-tag">${esc(t)}</span>`).join("")}</div>
          </div>
        </div>

        ${bestRows ? `
          <div class="kb-card" style="margin-top:12px">
            <h3 class="kb-h3">Comparative Resource Guide — Where to Study ${esc(ch.code)}</h3>
            <div class="kb-best-grid">${bestRows}</div>
          </div>
        ` : ""}

        ${advDeltas.length ? `
          <div class="kb-delta-banner">
            <strong>JEE Advanced-Only Delta Alert:</strong>
            ${advDeltas.map((d) => `<div><span class="kb-adv-badge">${esc(d.id)}</span> <strong>${esc(d.title)}</strong> — ${esc(d.reason)}</div>`).join("")}
          </div>
        ` : ""}

        <div class="kb-card" style="margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <h3 class="kb-h3" style="margin:0">Cross-Referenced Drive Library (${chRef.total} matched files)</h3>
            <button class="btn-xs" data-kb-open-repo="${esc(ch.id)}">Browse All in Repository →</button>
          </div>
          ${srcPills ? `<div class="kb-tags-wrap" style="margin:8px 0">${srcPills}</div>` : `<div class="section-sub" style="margin-top:6px">No filename-matched files yet — check full repository or multi-chapter compiled books.</div>`}
          ${(chRef.samples || []).length ? `
            <div class="kb-sample-list">
              ${chRef.samples.slice(0, 8).map((f) => `
                <a class="kb-sample-row" href="${esc(driveUrl(f))}" target="_blank" rel="noopener">
                  <span class="kb-sample-name">${esc(f.n)}</span>
                  <span class="kb-sample-meta">${esc(SRC_LABELS[f.src] || f.src)} · ${esc(f.rt)} · ${f.pg ? f.pg + "p · " : ""}${fmtBytes(f.sz)} ↗</span>
                </a>
              `).join("")}
            </div>
          ` : ""}
        </div>

        ${matchedRxns.length ? `
          <div class="kb-card" style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <h3 class="kb-h3" style="margin:0">Linked Organic Reactions &amp; Mechanisms (${matchedRxns.length})</h3>
              <button class="btn-xs" data-kb-open-rxn="${esc(ch.id)}">Explore Full Reaction DB →</button>
            </div>
            <div class="kb-rxn-mini-grid">
              ${matchedRxns.slice(0, 6).map((r) => `
                <div class="kb-rxn-mini">
                  <strong>${esc(r.name)}</strong>
                  <div class="kb-rxn-mini-reag">${rich(r.reagent)}</div>
                  <div class="kb-rxn-mini-ex">${rich(r.fromGroup)} → ${rich(r.toGroup)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </section>
    `;

    hostEl.querySelectorAll("[data-kb-ch]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openChapterById?.(b.dataset.kbCh));
    });
    hostEl.querySelectorAll("[data-kb-open-adv]").forEach((b) => {
      b.addEventListener("click", () => {
        advState.ch = b.dataset.kbOpenAdv;
        advState.subj = "All";
        hooks?.openPracticeTab?.("advkb");
      });
    });
    hostEl.querySelectorAll("[data-kb-open-rxn]").forEach((b) => {
      b.addEventListener("click", () => {
        rxnState.ch = b.dataset.kbOpenRxn;
        hooks?.openPracticeTab?.("rxndb");
      });
    });
    hostEl.querySelectorAll("[data-kb-open-repo]").forEach((b) => {
      b.addEventListener("click", () => {
        repoState.mode = "all";
        repoState.q = b.dataset.kbOpenRepo;
        repoState.page = 0;
        hooks?.openLibraryMode?.("all");
      });
    });
  }

  // ==================== 2. FULL REPOSITORY & INGESTION AUDIT (THEORY TAB) ====================
  function renderRepoModeBar(curatedCount, summary) {
    const tot = summary?.totals?.totalEntries || 0;
    const errCnt = summary?.inaccessible?.length || 0;
    return `
      <div class="kb-subbar">
        <button class="plan-subtab ${repoState.mode === "curated" ? "active" : ""}" data-kb-repo-mode="curated">Curated 2027 (${curatedCount})</button>
        <button class="plan-subtab ${repoState.mode === "all" ? "active" : ""}" data-kb-repo-mode="all">Full Resource Repository (${tot.toLocaleString()})</button>
        <button class="plan-subtab ${repoState.mode === "audit" ? "active" : ""}" data-kb-repo-mode="audit">Ingestion Audit &amp; Gaps (${errCnt} flagged)</button>
      </div>
    `;
  }

  function bindRepoModeBar(mount, rerender) {
    mount.querySelectorAll("[data-kb-repo-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        repoState.mode = b.dataset.kbRepoMode;
        rerender();
      });
    });
  }

  async function renderRepositoryViewInto(mount, curatedCount, rerenderLibrary, hooks) {
    if (!mount) return;
    const summary = await ensureSummary();
    if (!summary) {
      mount.innerHTML = `<div class="page-wrap"><div class="card empty-state">Could not load ingestion summary.</div></div>`;
      return;
    }
    const bar = renderRepoModeBar(curatedCount, summary);

    if (repoState.mode === "audit") {
      const t = summary.totals || {};
      const srcRows = (summary.sources || []).map((s) => `
        <tr>
          <td><a href="${esc(s.url)}" target="_blank" rel="noopener"><strong>${esc(s.name)}</strong> ↗</a><div class="kb-td-sub">${esc(s.category)}</div></td>
          <td><span class="sy-badge ${s.accessible ? "sy-active" : "sy-removed"}">${s.accessible ? "Accessible" : "Retry/Blocked"}</span></td>
          <td class="tabular">${s.folderCount}</td>
          <td class="tabular">${s.fileEntries.toLocaleString()}</td>
          <td class="tabular">${fmtBytes(s.totalBytes)}</td>
          <td class="tabular">${s.extractedCount || 0}</td>
          <td class="tabular">${s.errorCount || 0}</td>
          <td class="kb-td-sub">${esc(s.pipelineNote || (s.errorCount ? "Partial errors logged" : "Enumerated & classified"))}</td>
        </tr>
      `).join("");

      const statusPills = Object.entries(summary.statusCounts || {})
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `<div class="kb-kpi-mini"><span class="kb-meta-lbl">${esc(STATUS_LABELS[k] || k)}</span><strong class="tabular">${v.toLocaleString()}</strong></div>`)
        .join("");

      const dupPills = Object.entries(summary.duplicateCounts || {})
        .map(([k, v]) => `<span class="kb-pill">${esc(k)}: <strong>${v.toLocaleString()}</strong></span>`)
        .join("");

      const inaccRows = (summary.inaccessible || []).slice(0, 80).map((x) => `
        <tr>
          <td><strong>${esc(SRC_LABELS[x.sourceKey] || x.sourceKey)}</strong></td>
          <td class="kb-td-sub">${esc(x.path)}</td>
          <td>${esc(x.reason)}</td>
          <td><a href="${esc(x.url)}" target="_blank" rel="noopener" class="btn-xs" style="text-decoration:none">Open ↗</a></td>
        </tr>
      `).join("");

      mount.innerHTML = `
        <div class="page-wrap">
          <div class="section-head" style="margin-top:0">
            <div>
              <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif)">Resource Ingestion Audit</h1>
              <div class="section-sub">Complete transparent accounting across all ${t.sourcesTotal} sources · Zero silent omissions · Updated ${esc((summary.generatedAt || "").slice(0, 10))}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-subtle" id="kbExpJsonBtn">Export Manifest JSON</button>
              <button class="btn-primary" id="kbExpCsvBtn">Export Manifest CSV</button>
            </div>
          </div>
          ${bar}
          <div class="kb-kpi-row">
            <div class="kb-kpi"><span class="kb-meta-lbl">Sources Accessible</span><strong class="tabular">${t.sourcesAccessible} / ${t.sourcesTotal}</strong></div>
            <div class="kb-kpi"><span class="kb-meta-lbl">Discovered Entries</span><strong class="tabular">${(t.totalEntries || 0).toLocaleString()}</strong></div>
            <div class="kb-kpi"><span class="kb-meta-lbl">Unique Drive IDs</span><strong class="tabular">${(t.uniqueDriveIds || 0).toLocaleString()}</strong></div>
            <div class="kb-kpi"><span class="kb-meta-lbl">Total Catalog Size</span><strong class="tabular">${fmtBytes(t.totalBytes)}</strong></div>
            <div class="kb-kpi"><span class="kb-meta-lbl">Deep PDF-Extracted</span><strong class="tabular">${(t.extractedAudits || 0).toLocaleString()}</strong></div>
          </div>
          <div class="card" style="margin-bottom:14px">
            <h3 class="kb-h3" style="margin-top:0">10-Stage Pipeline Status Breakdown</h3>
            <div class="kb-kpi-mini-grid">${statusPills}</div>
            <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="kb-meta-lbl">Duplicate Detection:</span> ${dupPills}
            </div>
          </div>
          <div class="table-card" style="margin-bottom:14px">
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>Source Collection</th><th>Access</th><th>Folders</th><th>Files</th><th>Size</th><th>PDF Audits</th><th>Flags</th><th>Notes</th></tr></thead>
                <tbody>${srcRows}</tbody>
              </table>
            </div>
          </div>
          ${inaccRows ? `
            <div class="card">
              <h3 class="kb-h3" style="margin-top:0">Flagged / Rate-Limited / Needs Manual Review (${summary.inaccessible.length})</h3>
              <p class="section-sub" style="margin-top:0">No inaccessible item is marked as integrated. External Telegram gates on <code>muthalongo.pages.dev</code> are intentionally NOT bypassed; Drive quota items can be resumed via <code>scripts/ingest_drive_pipeline.py</code>.</p>
              <div class="table-scroll">
                <table class="data-table">
                  <thead><tr><th>Source</th><th>Path / Section</th><th>Reason</th><th>Link</th></tr></thead>
                  <tbody>${inaccRows}</tbody>
                </table>
              </div>
            </div>
          ` : ""}
        </div>
      `;
      bindRepoModeBar(mount, rerenderLibrary);
      mount.querySelector("#kbExpJsonBtn")?.addEventListener("click", async () => {
        const m = await ensureManifest();
        if (m) downloadBlob(JSON.stringify(m, null, 2), "jee-ingestion-manifest.json", "application/json");
      });
      mount.querySelector("#kbExpCsvBtn")?.addEventListener("click", async () => {
        const m = await ensureManifest();
        if (!m) return;
        const header = "id,source,name,path,ext,bytes,subject,branch,chapters,resourceType,examScope,year,edition,syllabus2027,dupType,status,pages,ocrStatus,diagrams,issues\n";
        const q = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
        const rows = m.items.map((it) => [
          it.id, it.src, it.n, it.p, it.ext, it.sz, it.sb, it.br, (it.ch || []).join("|"),
          it.rt, it.ex, it.yr || "", it.ed || "", it.sy, it.du, it.st,
          it.pg == null ? "" : it.pg, it.ocr, it.img == null ? "" : it.img, (it.iss || []).join(" | "),
        ].map(q).join(","));
        downloadBlob(header + rows.join("\n"), "jee-ingestion-manifest.csv", "text/csv");
      });
      return;
    }

    // "all" mode — full paginated repository
    mount.innerHTML = `<div class="page-wrap">${bar}<div class="card empty-state">Loading full resource manifest (${(summary.totals.totalEntries || 0).toLocaleString()} entries)…</div></div>`;
    bindRepoModeBar(mount, rerenderLibrary);
    const manifest = await ensureManifest();
    if (!manifest || repoState.mode !== "all") return;

    const qLow = repoState.q.trim().toLowerCase();
    const filtered = manifest.items.filter((it) => {
      if (repoState.src !== "all" && it.src !== repoState.src) return false;
      if (repoState.subj !== "All" && it.sb !== repoState.subj) return false;
      if (repoState.rtype !== "all" && it.rt !== repoState.rtype) return false;
      if (repoState.exam !== "all" && !String(it.ex || "").includes(repoState.exam)) return false;
      if (repoState.status !== "all" && it.st !== repoState.status) return false;
      if (repoState.dup !== "all" && it.du !== repoState.dup) return false;
      if (qLow) {
        const hay = `${it.n} ${it.p} ${it.src} ${it.sb} ${it.br} ${(it.ch || []).join(" ")} ${it.rt} ${it.ex} ${(it.toc || []).join(" ")}`.toLowerCase();
        if (!hay.includes(qLow)) return false;
      }
      return true;
    });

    const pages = Math.max(1, Math.ceil(filtered.length / repoState.pageSize));
    if (repoState.page >= pages) repoState.page = 0;
    const slice = filtered.slice(repoState.page * repoState.pageSize, (repoState.page + 1) * repoState.pageSize);

    const srcOpts = (summary.sources || []).map((s) => `<option value="${esc(s.key)}" ${repoState.src === s.key ? "selected" : ""}>${esc(SRC_LABELS[s.key] || s.name)} (${s.fileEntries})</option>`).join("");
    const rtypeOpts = Object.keys(summary.resourceTypeCounts || {}).map((r) => `<option value="${esc(r)}" ${repoState.rtype === r ? "selected" : ""}>${esc(r)}</option>`).join("");

    mount.innerHTML = `
      <div class="page-wrap">
        <div class="section-head" style="margin-top:0">
          <div>
            <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif)">Full Resource Repository (${filtered.length.toLocaleString()} shown)</h1>
            <div class="section-sub">Searchable metadata index across ${summary.totals.sourcesTotal} collections (${fmtBytes(summary.totals.totalBytes)}) · Respects copyright by linking originals instead of bundling books</div>
          </div>
        </div>
        ${bar}
        <div class="kb-filter-bar">
          <input type="search" id="kbRepoSearch" class="search-input" placeholder="Search title, chapter (P6/C19/M21), book, folder, TOC…" value="${esc(repoState.q)}" style="flex:2;min-width:200px" />
          <select id="kbRepoSrc" class="toc-select"><option value="all">All Sources</option>${srcOpts}</select>
          <select id="kbRepoSubj" class="toc-select">
            ${["All", "Physics", "Chemistry", "Mathematics", "PCM", "Biology/NEET"].map((s) => `<option value="${s}" ${repoState.subj === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
          <select id="kbRepoType" class="toc-select"><option value="all">All Types</option>${rtypeOpts}</select>
          <select id="kbRepoExam" class="toc-select">
            <option value="all" ${repoState.exam === "all" ? "selected" : ""}>All Exams</option>
            <option value="Main 2027" ${repoState.exam === "Main 2027" ? "selected" : ""}>Main 2027</option>
            <option value="Adv Only" ${repoState.exam === "Adv Only" ? "selected" : ""}>Adv Only</option>
            <option value="Main + Adv" ${repoState.exam === "Main + Adv" ? "selected" : ""}>Main + Adv</option>
            <option value="NEET/Bio" ${repoState.exam === "NEET/Bio" ? "selected" : ""}>NEET/Bio (Out)</option>
          </select>
          <select id="kbRepoDup" class="toc-select">
            <option value="all" ${repoState.dup === "all" ? "selected" : ""}>All Dup States</option>
            <option value="unique" ${repoState.dup === "unique" ? "selected" : ""}>Unique</option>
            <option value="exact_id" ${repoState.dup === "exact_id" ? "selected" : ""}>Exact ID Dup</option>
            <option value="exact_name_size" ${repoState.dup === "exact_name_size" ? "selected" : ""}>Name+Size Dup</option>
            <option value="edition_variant" ${repoState.dup === "edition_variant" ? "selected" : ""}>Edition Variant</option>
          </select>
        </div>

        <div class="table-card">
          <div class="table-scroll">
            <table class="data-table kb-repo-table">
              <thead><tr><th>Resource &amp; Path</th><th>Source / Type</th><th>Subject / Chapters</th><th>Scope / 2027</th><th>Status / Audit</th><th>Size</th></tr></thead>
              <tbody>
                ${slice.map((it) => `
                  <tr>
                    <td style="min-width:220px;max-width:340px">
                      <a href="${esc(driveUrl(it))}" target="_blank" rel="noopener"><strong>${esc(it.n)}</strong> ↗</a>
                      <div class="kb-td-sub">${esc(it.p)}</div>
                      ${(it.toc || []).length ? `<div class="kb-td-sub" style="color:var(--accent)">TOC: ${esc(it.toc.slice(0, 3).join(" · "))}</div>` : ""}
                      ${(it.iss || []).length ? `<div class="kb-td-sub" style="color:var(--bad)">⚠ ${esc(it.iss.join(" · "))}</div>` : ""}
                    </td>
                    <td><span class="kb-pill">${esc(SRC_LABELS[it.src] || it.src)}</span><div class="kb-td-sub">${esc(it.rt)} ${it.yr ? "· " + it.yr : ""} ${it.ed ? "· " + esc(it.ed) : ""}</div></td>
                    <td><span class="subj-tag subj-${esc(it.sb)}">${esc(it.sb)}</span><div style="margin-top:4px;display:flex;gap:3px;flex-wrap:wrap">${(it.ch || []).map((c) => `<button class="kb-ch-mini" data-kb-ch="${esc(c)}">${esc(c)}</button>`).join("")}</div></td>
                    <td><span class="kb-scope-lbl">${esc(it.ex)}</span><div class="kb-td-sub">${esc(it.sy)}${it.du !== "unique" ? " · " + esc(it.du) : ""}</div></td>
                    <td><span class="sy-badge ${it.st === "verified" || it.st === "content_extracted" ? "sy-active" : it.st === "needs_manual_review" ? "sy-removed" : "sy-partial"}">${esc(STATUS_LABELS[it.st] || it.st)}</span><div class="kb-td-sub">${it.pg != null ? it.pg + "p · OCR: " + esc(it.ocr) : "OCR: " + esc(it.ocr)}</div></td>
                    <td class="tabular">${fmtBytes(it.sz)}</td>
                  </tr>
                `).join("") || `<tr><td colspan="6" style="text-align:center;padding:24px">No resources match these filters.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        <div class="kb-pager">
          <button class="btn-subtle" id="kbPrevPg" ${repoState.page <= 0 ? "disabled" : ""}>← Prev</button>
          <span class="tabular section-sub">Page ${repoState.page + 1} / ${pages} (${filtered.length.toLocaleString()} items)</span>
          <button class="btn-subtle" id="kbNextPg" ${repoState.page >= pages - 1 ? "disabled" : ""}>Next →</button>
        </div>
      </div>
    `;

    bindRepoModeBar(mount, rerenderLibrary);
    mount.querySelectorAll("[data-kb-ch]").forEach((b) => b.addEventListener("click", () => hooks?.openChapterById?.(b.dataset.kbCh)));
    const rerun = () => renderRepositoryViewInto(mount, curatedCount, rerenderLibrary, hooks);
    mount.querySelector("#kbRepoSearch")?.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      repoState.q = e.target.value;
      repoState.page = 0;
      rerun().then(() => {
        const el = mount.querySelector("#kbRepoSearch");
        if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch {} }
      });
    });
    mount.querySelector("#kbRepoSrc")?.addEventListener("change", (e) => { repoState.src = e.target.value; repoState.page = 0; rerun(); });
    mount.querySelector("#kbRepoSubj")?.addEventListener("change", (e) => { repoState.subj = e.target.value; repoState.page = 0; rerun(); });
    mount.querySelector("#kbRepoType")?.addEventListener("change", (e) => { repoState.rtype = e.target.value; repoState.page = 0; rerun(); });
    mount.querySelector("#kbRepoExam")?.addEventListener("change", (e) => { repoState.exam = e.target.value; repoState.page = 0; rerun(); });
    mount.querySelector("#kbRepoDup")?.addEventListener("change", (e) => { repoState.dup = e.target.value; repoState.page = 0; rerun(); });
    mount.querySelector("#kbPrevPg")?.addEventListener("click", () => { if (repoState.page > 0) { repoState.page--; rerun(); } });
    mount.querySelector("#kbNextPg")?.addEventListener("click", () => { if (repoState.page < pages - 1) { repoState.page++; rerun(); } });
  }

  // ==================== 3. ORIGINAL MULTI-FORMAT QUESTION BANK ====================
  function gradeAdvQuestion(q, sel) {
    if (q.format === "subjective_derivation") return null;
    if (q.format === "multi_correct") {
      const user = Array.isArray(sel) ? [...sel].sort().join(",") : "";
      const exp = [...(q.answer || [])].sort().join(",");
      return user !== "" && user === exp;
    }
    if (q.format === "matrix_match") {
      if (!sel || typeof sel !== "object") return false;
      const keys = Object.keys(q.answer || {});
      return keys.length > 0 && keys.every((k) => String(sel[k] || "") === String(q.answer[k]));
    }
    if (q.format === "numerical_integer") {
      const uv = parseFloat(String(sel || "").trim());
      const ev = parseFloat(String(q.answer).trim());
      if (isNaN(uv) || isNaN(ev)) return String(sel || "").trim() === String(q.answer).trim();
      return Math.abs(uv - ev) <= 0.02;
    }
    return String(sel || "").trim().toUpperCase() === String(q.answer || "").trim().toUpperCase();
  }

  async function renderAdvancedPracticeInto(mount, hooks) {
    if (!mount) return;
    mount.innerHTML = `<div class="card empty-state">Loading Original Multi-Format Question Bank…</div>`;
    const data = await ensureAdvBank();
    if (!data || !mount.isConnected) return;
    const attempts = loadAdvAttempts();
    const qs = data.questions || [];

    const chOpts = [...new Set(qs.map((q) => q.chapterId))].sort();
    const qLow = advState.q.trim().toLowerCase();
    const filtered = qs.filter((q) => {
      if (advState.subj !== "All" && q.subject !== advState.subj) return false;
      if (advState.ch !== "All" && q.chapterId !== advState.ch) return false;
      if (advState.fmt !== "all" && q.format !== advState.fmt) return false;
      if (advState.diff !== "all" && q.difficulty !== advState.diff) return false;
      if (qLow) {
        const hay = `${q.id} ${q.topic} ${q.subtopic} ${q.conceptTested} ${q.question}`.toLowerCase();
        if (!hay.includes(qLow)) return false;
      }
      return true;
    });

    const solvedOk = Object.values(attempts).filter((a) => a.ok === true).length;
    const solvedTotal = Object.keys(attempts).length;

    mount.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <span class="kb-orig-badge">ORIGINAL APP-GENERATED CONTENT · ZERO FABRICATED PYQs</span>
            <h2 class="section-title" style="margin:6px 0 4px">Multi-Format JEE Main + Advanced Drill Bank (${qs.length} Verified)</h2>
            <div class="section-sub">Fills format gaps missing from <code>bank/*.json</code>: Multiple-Correct, Matrix-Match, Comprehension, Assertion–Reason, Numerical/Integer, Derivation &amp; Mixed-Concept. Every answer is programmatically checked with an alternative approach &amp; common trap.</div>
          </div>
          <div class="kb-kpi-mini" style="min-width:130px;text-align:center">
            <span class="kb-meta-lbl">Progress</span>
            <strong class="tabular">${solvedOk}/${solvedTotal} OK</strong>
          </div>
        </div>
      </div>

      <div class="kb-filter-bar">
        <input type="search" id="kbAdvSearch" class="search-input" placeholder="Search topic, concept, ID…" value="${esc(advState.q)}" style="flex:2;min-width:180px" />
        <select id="kbAdvSubj" class="toc-select">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) => `<option value="${s}" ${advState.subj === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <select id="kbAdvCh" class="toc-select">
          <option value="All">All Chapters</option>
          ${chOpts.map((c) => `<option value="${c}" ${advState.ch === c ? "selected" : ""}>${c}</option>`).join("")}
        </select>
        <select id="kbAdvFmt" class="toc-select">
          <option value="all">All 8 Formats</option>
          ${Object.entries(FMT_LABELS).map(([k, v]) => `<option value="${k}" ${advState.fmt === k ? "selected" : ""}>${v}</option>`).join("")}
        </select>
        <select id="kbAdvDiff" class="toc-select">
          ${["all", "Foundation", "Main", "Main+", "Advanced"].map((d) => `<option value="${d}" ${advState.diff === d ? "selected" : ""}>${d === "all" ? "All Levels" : d}</option>`).join("")}
        </select>
      </div>

      <div class="kb-q-list">
        ${filtered.map((q) => {
          const att = attempts[q.id];
          const rev = !!advState.revealed[q.id];
          const sel = advState.selections[q.id];
          let inputHtml = "";
          if (q.format === "numerical_integer") {
            inputHtml = `<div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
              <input type="text" class="search-input" data-kb-num="${esc(q.id)}" placeholder="Enter numerical answer…" value="${esc(sel || "")}" style="max-width:200px" />
              <button class="btn-primary" data-kb-check="${esc(q.id)}">Check Answer</button>
            </div>`;
          } else if (q.format === "matrix_match" && q.matrix) {
            const mSel = sel && typeof sel === "object" ? sel : {};
            inputHtml = `<div class="kb-matrix-grid">
              <div class="kb-matrix-col"><strong>List I</strong>${q.matrix.left.map((l) => `
                <div class="kb-matrix-row">
                  <span><strong>${esc(l.k)}.</strong> ${rich(l.text)}</span>
                  <select class="toc-select" data-kb-mat="${esc(q.id)}:${esc(l.k)}">
                    <option value="">—</option>
                    ${q.matrix.right.map((r) => `<option value="${esc(r.k)}" ${String(mSel[l.k] || "") === String(r.k) ? "selected" : ""}>${esc(r.k)}</option>`).join("")}
                  </select>
                </div>`).join("")}</div>
              <div class="kb-matrix-col"><strong>List II</strong>${q.matrix.right.map((r) => `<div class="kb-matrix-row"><span><strong>${esc(r.k)}.</strong> ${rich(r.text)}</span></div>`).join("")}</div>
            </div>
            <button class="btn-primary" data-kb-check="${esc(q.id)}" style="margin-top:8px">Check Match</button>`;
          } else if (q.format === "subjective_derivation") {
            inputHtml = `<button class="btn-subtle" data-kb-reveal="${esc(q.id)}" style="margin-top:10px">${rev ? "Hide Derivation & Model Solution" : "Reveal Model Derivation →"}</button>`;
          } else if (q.options) {
            const isMulti = q.format === "multi_correct";
            const chosen = isMulti ? (Array.isArray(sel) ? sel : []) : [sel];
            inputHtml = `<div class="kb-opts-list">
              ${q.options.map((o) => {
                const active = chosen.includes(o.id);
                return `<button type="button" class="kb-opt-btn ${active ? "active" : ""}" data-kb-opt="${esc(q.id)}:${esc(o.id)}" data-multi="${isMulti ? "1" : "0"}">
                  <span class="kb-opt-key">${isMulti ? (active ? "☑" : "☐") : ""} ${esc(o.id)}</span>
                  <span>${rich(o.text)}</span>
                </button>`;
              }).join("")}
            </div>
            <button class="btn-primary" data-kb-check="${esc(q.id)}" style="margin-top:8px">${isMulti ? "Check All Selected" : "Check Answer"}</button>`;
          }
          const ansDisp = Array.isArray(q.answer) ? q.answer.join(", ") : (typeof q.answer === "object" ? Object.entries(q.answer).map(([k, v]) => k + "→" + v).join(", ") : q.answer);
          return `
            <article class="kb-q-card ${att ? (att.ok ? "ok" : "bad") : ""}">
              <div class="kb-q-top">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span class="subj-tag subj-${esc(q.subject)}">${esc(q.chapterId)}</span>
                  <span class="kb-fmt-tag">${esc(FMT_LABELS[q.format] || q.format)}</span>
                  <span class="kb-pill">${esc(q.difficulty)}</span>
                  <span class="kb-orig-mini">ORIGINAL</span>
                  <span class="mono" style="font-size:11px;color:var(--ink-muted)">${esc(q.id)} · ~${q.timeTargetSec || 90}s</span>
                </div>
                <div style="display:flex;gap:6px;align-items:center">
                  ${att ? `<span class="sy-badge ${att.ok ? "sy-active" : "sy-removed"}">${att.ok ? "✓ Correct" : "✗ Review"}</span>` : ""}
                  <button class="btn-xs" data-kb-ch="${esc(q.chapterId)}">Revise ${esc(q.chapterId)}</button>
                </div>
              </div>
              ${q.passage ? `<div class="kb-passage"><strong>Passage:</strong> ${rich(q.passage)}</div>` : ""}
              <div class="kb-q-stem">${rich(q.question)}</div>
              <div class="kb-q-concept"><strong>Concept:</strong> ${rich(q.conceptTested)} · <strong>Prereqs:</strong> ${(q.prerequisites || []).join(", ")}</div>
              ${inputHtml}
              <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                ${q.format !== "subjective_derivation" ? `<button class="btn-xs" data-kb-reveal="${esc(q.id)}">${rev ? "Hide Solution" : "Show Solution"}</button>` : ""}
                <select class="toc-select" data-kb-logmk="${esc(q.id)}" style="font-size:11.5px;padding:4px 7px">
                  <option value="">+ Log Mistake Type…</option>
                  ${MISTAKE_CATS_8.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
                </select>
              </div>
              ${rev ? `
                <div class="kb-sol-box">
                  <div><strong>Verified Answer:</strong> ${rich(ansDisp)}</div>
                  <div style="margin-top:6px"><strong>Step-by-Step Solution:</strong><br>${rich(q.solution)}</div>
                  ${q.altApproach ? `<div class="kb-sol-alt"><strong>⚡ Alternative / Fast Approach:</strong> ${rich(q.altApproach)}</div>` : ""}
                  ${q.commonTrap ? `<div class="kb-sol-trap"><strong>⚠ Common Trap:</strong> ${rich(q.commonTrap)}</div>` : ""}
                </div>
              ` : ""}
            </article>
          `;
        }).join("") || `<div class="card empty-state">No original drills match this filter.</div>`}
      </div>
    `;

    const rerun = () => renderAdvancedPracticeInto(mount, hooks);
    mount.querySelector("#kbAdvSearch")?.addEventListener("input", (e) => { advState.q = e.target.value; rerun(); });
    mount.querySelector("#kbAdvSubj")?.addEventListener("change", (e) => { advState.subj = e.target.value; rerun(); });
    mount.querySelector("#kbAdvCh")?.addEventListener("change", (e) => { advState.ch = e.target.value; rerun(); });
    mount.querySelector("#kbAdvFmt")?.addEventListener("change", (e) => { advState.fmt = e.target.value; rerun(); });
    mount.querySelector("#kbAdvDiff")?.addEventListener("change", (e) => { advState.diff = e.target.value; rerun(); });
    mount.querySelectorAll("[data-kb-ch]").forEach((b) => b.addEventListener("click", () => hooks?.openChapterById?.(b.dataset.kbCh)));
    mount.querySelectorAll("[data-kb-reveal]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.kbReveal;
      advState.revealed[id] = !advState.revealed[id];
      rerun();
    }));
    mount.querySelectorAll("[data-kb-opt]").forEach((b) => b.addEventListener("click", () => {
      const [id, oid] = b.dataset.kbOpt.split(":");
      if (b.dataset.multi === "1") {
        const cur = Array.isArray(advState.selections[id]) ? [...advState.selections[id]] : [];
        const i = cur.indexOf(oid);
        if (i >= 0) cur.splice(i, 1); else cur.push(oid);
        advState.selections[id] = cur;
      } else {
        advState.selections[id] = oid;
      }
      rerun();
    }));
    mount.querySelectorAll("[data-kb-num]").forEach((inp) => inp.addEventListener("input", (e) => {
      advState.selections[inp.dataset.kbNum] = e.target.value;
    }));
    mount.querySelectorAll("[data-kb-mat]").forEach((selEl) => selEl.addEventListener("change", (e) => {
      const [id, key] = selEl.dataset.kbMat.split(":");
      const cur = advState.selections[id] && typeof advState.selections[id] === "object" ? { ...advState.selections[id] } : {};
      cur[key] = e.target.value;
      advState.selections[id] = cur;
    }));
    mount.querySelectorAll("[data-kb-check]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.kbCheck;
      const q = qs.find((x) => x.id === id);
      if (!q) return;
      const ok = gradeAdvQuestion(q, advState.selections[id]);
      const atts = loadAdvAttempts();
      atts[id] = { ok, ts: Date.now(), sel: advState.selections[id] };
      saveAdvAttempts(atts);
      advState.revealed[id] = true;
      if (ok === false) hooks?.toast?.("Incorrect — review the trap & alternative approach.");
      else if (ok === true) hooks?.toast?.("Correct! Verified solution unlocked.");
      rerun();
    }));
    mount.querySelectorAll("[data-kb-logmk]").forEach((selEl) => selEl.addEventListener("change", (e) => {
      const cat = e.target.value;
      if (!cat) return;
      const q = qs.find((x) => x.id === selEl.dataset.kbLogmk);
      if (q) {
        hooks?.logMistake?.({
          subject: q.subject,
          chapterId: q.chapterId,
          category: cat,
          qRef: q.id,
          note: `${q.topic} (${FMT_LABELS[q.format] || q.format}): ${q.commonTrap || q.conceptTested}`,
        });
      }
      e.target.value = "";
    }));
  }

  // ==================== 4. INTERCONNECTED ORGANIC REACTION & MECHANISM DB ====================
  async function renderOrganicNetworkInto(mount, hooks) {
    if (!mount) return;
    mount.innerHTML = `<div class="card empty-state">Loading Organic Reaction &amp; Mechanism Network…</div>`;
    const data = await ensureRxns();
    if (!data || !mount.isConnected) return;
    const rxns = data.reactions || [];
    const rxnById = new Map(rxns.map((r) => [r.id, r]));
    const cats = [...new Set(rxns.map((r) => r.category))].sort();
    const chs = [...new Set(rxns.flatMap((r) => r.chapters || []))].sort();
    const qLow = rxnState.q.trim().toLowerCase();

    const filtered = rxns.filter((r) => {
      if (rxnState.focusId && r.id !== rxnState.focusId) return false;
      if (rxnState.cat !== "all" && r.category !== rxnState.cat) return false;
      if (rxnState.exam !== "all" && r.examScope !== rxnState.exam) return false;
      if (rxnState.ch !== "all" && !(r.chapters || []).includes(rxnState.ch)) return false;
      if (qLow) {
        const hay = `${r.name} ${r.category} ${r.mechanism} ${r.reactant} ${r.reagent} ${r.intermediate} ${r.product} ${r.exception} ${r.fromGroup} ${r.toGroup}`.toLowerCase();
        if (!hay.includes(qLow)) return false;
      }
      return true;
    });

    mount.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <span class="kb-orig-badge">INTERCONNECTED MECHANISM &amp; CONVERSION DATABASE</span>
        <h2 class="section-title" style="margin:6px 0 4px">Organic Reaction Network (${rxns.length} Core + Advanced Reactions)</h2>
        <div class="section-sub">Filter by functional group, reagent, mechanism, stereochemistry, exception, or chapter (C14–C26). Click any next-step link to trace multi-step conversion chains!</div>
      </div>

      <div class="kb-filter-bar">
        <input type="search" id="kbRxnSearch" class="search-input" placeholder="Search reagent (PCC, NBS, DIBAL-H), intermediate, exception…" value="${esc(rxnState.q)}" style="flex:2;min-width:200px" />
        <select id="kbRxnCat" class="toc-select"><option value="all">All Categories</option>${cats.map((c) => `<option value="${esc(c)}" ${rxnState.cat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <select id="kbRxnExam" class="toc-select">
          <option value="all">Main + Adv</option>
          <option value="Main + Adv" ${rxnState.exam === "Main + Adv" ? "selected" : ""}>Both Main &amp; Adv</option>
          <option value="Adv Only" ${rxnState.exam === "Adv Only" ? "selected" : ""}>Adv Only</option>
        </select>
        <select id="kbRxnCh" class="toc-select"><option value="all">All Chapters</option>${chs.map((c) => `<option value="${c}" ${rxnState.ch === c ? "selected" : ""}>${c}</option>`).join("")}</select>
        ${rxnState.focusId ? `<button class="btn-xs" id="kbRxnClearFocus">Show All (${rxns.length})</button>` : ""}
      </div>

      <div class="kb-rxn-list">
        ${filtered.map((r) => `
          <article class="kb-rxn-card">
            <div class="kb-q-top">
              <div>
                <h3 style="margin:0;font-size:15px">${esc(r.name)}</h3>
                <div class="kb-td-sub">${esc(r.category)} · ${esc(r.fromGroup)} → ${esc(r.toGroup)}</div>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                <span class="sy-badge ${r.examScope === "Adv Only" ? "sy-partial" : "sy-active"}">${esc(r.examScope)}</span>
                <span class="kb-pill">${esc(r.difficulty)}</span>
                ${(r.chapters || []).map((c) => `<button class="kb-ch-mini" data-kb-ch="${esc(c)}">${esc(c)}</button>`).join("")}
              </div>
            </div>
            <div class="kb-rxn-flow">
              <div class="kb-rxn-step"><span class="kb-meta-lbl">Reactant</span><div>${rich(r.reactant)}</div></div>
              <div class="kb-rxn-arrow">→</div>
              <div class="kb-rxn-step kb-rxn-reag"><span class="kb-meta-lbl">Reagent / Cond.</span><div>${rich(r.reagent)}</div></div>
              <div class="kb-rxn-arrow">→</div>
              <div class="kb-rxn-step"><span class="kb-meta-lbl">Product</span><div>${rich(r.product)}</div></div>
            </div>
            <div class="kb-rxn-details">
              <div><strong>Mechanism:</strong> ${rich(r.mechanism)}</div>
              <div><strong>Intermediate:</strong> ${rich(r.intermediate)}</div>
              <div><strong>Stereochemistry:</strong> ${rich(r.stereo)}</div>
              <div><strong>Regiochemistry:</strong> ${rich(r.regio)}</div>
              <div class="kb-sol-trap"><strong>⚠ Exception / Trap:</strong> ${rich(r.exception)}</div>
            </div>
            ${(r.nextIds || []).length ? `
              <div class="kb-links-grp" style="margin-top:8px">
                <span class="kb-meta-lbl">Next Conversion Hops:</span>
                ${r.nextIds.map((nid) => {
                  const nr = rxnById.get(nid);
                  return nr ? `<button class="kb-link-chip" data-kb-rxn-jump="${esc(nid)}">→ ${esc(nr.name.split(" (")[0])}</button>` : "";
                }).join("")}
              </div>
            ` : ""}
          </article>
        `).join("") || `<div class="card empty-state">No reactions match this filter.</div>`}
      </div>
    `;

    const rerun = () => renderOrganicNetworkInto(mount, hooks);
    mount.querySelector("#kbRxnSearch")?.addEventListener("input", (e) => { rxnState.q = e.target.value; rxnState.focusId = ""; rerun(); });
    mount.querySelector("#kbRxnCat")?.addEventListener("change", (e) => { rxnState.cat = e.target.value; rxnState.focusId = ""; rerun(); });
    mount.querySelector("#kbRxnExam")?.addEventListener("change", (e) => { rxnState.exam = e.target.value; rxnState.focusId = ""; rerun(); });
    mount.querySelector("#kbRxnCh")?.addEventListener("change", (e) => { rxnState.ch = e.target.value; rxnState.focusId = ""; rerun(); });
    mount.querySelector("#kbRxnClearFocus")?.addEventListener("click", () => { rxnState.focusId = ""; rerun(); });
    mount.querySelectorAll("[data-kb-rxn-jump]").forEach((b) => b.addEventListener("click", () => { rxnState.focusId = b.dataset.kbRxnJump; rerun(); }));
    mount.querySelectorAll("[data-kb-ch]").forEach((b) => b.addEventListener("click", () => hooks?.openChapterById?.(b.dataset.kbCh)));
  }

  // ==================== 5. GAP ANALYSIS & JEE ADVANCED DELTA UNITS ====================
  async function renderGapAnalysisInto(mount, hooks) {
    if (!mount) return;
    mount.innerHTML = `<div class="card empty-state">Loading JEE Main 2027 + JEE Advanced Gap Analysis…</div>`;
    const data = await ensureGaps();
    if (!data || !mount.isConnected) return;
    const s = data.summary || {};
    const qLow = gapState.q.trim().toLowerCase();

    const rows = (data.chapters || []).filter((r) => {
      if (gapState.subj !== "All" && r.subject !== gapState.subj) return false;
      if (gapState.onlyGaps && r.severity < 20) return false;
      if (qLow && !`${r.code} ${r.title} ${(r.gaps || []).join(" ")}`.toLowerCase().includes(qLow)) return false;
      return true;
    });
    if (gapState.sort === "severity") rows.sort((a, b) => b.severity - a.severity || a.solPct - b.solPct);
    else if (gapState.sort === "solPct") rows.sort((a, b) => a.solPct - b.solPct);
    else if (gapState.sort === "bankQ") rows.sort((a, b) => a.bankQ - b.bankQ);
    else rows.sort((a, b) => b.driveRefs - a.driveRefs);

    mount.innerHTML = `
      <div class="kb-kpi-row">
        <div class="kb-kpi"><span class="kb-meta-lbl">Chapters Audited</span><strong class="tabular">${s.chaptersAudited}</strong></div>
        <div class="kb-kpi"><span class="kb-meta-lbl">High-Severity Gaps</span><strong class="tabular" style="color:var(--bad)">${s.highSeverity}</strong></div>
        <div class="kb-kpi"><span class="kb-meta-lbl">Low Solution (&lt;35%)</span><strong class="tabular" style="color:var(--warn)">${s.lowSolutionChapters}</strong></div>
        <div class="kb-kpi"><span class="kb-meta-lbl">Adv-Only Delta Units</span><strong class="tabular">${s.advancedDeltaUnits}</strong></div>
        <div class="kb-kpi"><span class="kb-meta-lbl">Bank Similarity Clusters</span><strong class="tabular">379</strong></div>
      </div>

      <div class="kb-filter-bar">
        <input type="search" id="kbGapSearch" class="search-input" placeholder="Search chapter or gap…" value="${esc(gapState.q)}" style="flex:2;min-width:180px" />
        <select id="kbGapSubj" class="toc-select">${["All", "Physics", "Chemistry", "Mathematics"].map((x) => `<option value="${x}" ${gapState.subj === x ? "selected" : ""}>${x}</option>`).join("")}</select>
        <select id="kbGapSort" class="toc-select">
          <option value="severity" ${gapState.sort === "severity" ? "selected" : ""}>Sort: Gap Severity</option>
          <option value="solPct" ${gapState.sort === "solPct" ? "selected" : ""}>Sort: Lowest Solution %</option>
          <option value="bankQ" ${gapState.sort === "bankQ" ? "selected" : ""}>Sort: Fewest Bank Qs</option>
          <option value="driveRefs" ${gapState.sort === "driveRefs" ? "selected" : ""}>Sort: Most Drive Refs</option>
        </select>
        <label style="display:flex;align-items:center;gap:5px;font-size:12px;cursor:pointer">
          <input type="checkbox" id="kbGapOnly" ${gapState.onlyGaps ? "checked" : ""} /> Priority gaps only
        </label>
      </div>

      <div class="table-card" style="margin-bottom:16px">
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Chapter</th><th>Bank Qs</th><th>Sol %</th><th>Drive Refs</th><th>Adv Drills</th><th>Severity</th><th>Identified Gaps &amp; Actions</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td><button class="kb-ch-mini" data-kb-ch="${esc(r.id)}">${esc(r.code)}</button> <strong>${esc(r.title)}</strong><div class="kb-td-sub">${esc(r.mainStatus)}</div></td>
                  <td class="tabular">${r.bankQ} <span class="kb-td-sub">(${r.bankPyq} PYQ)</span></td>
                  <td class="tabular" style="color:${r.bankQ && r.solPct < 35 ? "var(--bad)" : "var(--ink)"}">${r.bankQ ? r.solPct + "%" : "—"}</td>
                  <td class="tabular">${r.driveRefs}</td>
                  <td class="tabular">${r.origAdvQ}</td>
                  <td><div class="kb-sev-bar"><div style="width:${r.severity}%;background:${r.severity >= 35 ? "var(--bad)" : r.severity >= 20 ? "var(--warn)" : "var(--ok)"}"></div></div><span class="kb-td-sub tabular">${r.severity}/100</span></td>
                  <td class="kb-td-sub">${(r.gaps || []).map((g) => `• ${esc(g)}`).join("<br>") || "✓ Strong coverage"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3 class="kb-h3" style="margin-top:0">14 JEE Advanced-Only Delta Units (Removed/Trimmed in Main 2027, ACTIVE in Advanced)</h3>
        <div class="kb-delta-grid">
          ${(data.advancedDeltaUnits || []).map((d) => `
            <div class="kb-delta-card">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                <span class="kb-adv-badge">${esc(d.id)}</span>
                <span class="subj-tag subj-${esc(d.subject)}">${esc(d.subject)}</span>
              </div>
              <strong style="display:block;margin-top:6px;font-size:13.5px">${esc(d.title)}</strong>
              <p class="kb-td-sub" style="margin:4px 0 6px">${esc(d.reason)}</p>
              <div class="kb-delta-f">${(d.keyFormulas || []).map((f) => `<div>${rich(f)}</div>`).join("")}</div>
              <div class="kb-td-sub" style="margin-top:6px"><strong>Best Refs:</strong> ${esc((d.recommended || []).join(" · "))}</div>
              <div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap">
                ${(d.linkedTo || []).map((cid) => `<button class="kb-ch-mini" data-kb-ch="${esc(cid)}">↔ ${esc(cid)}</button>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    const rerun = () => renderGapAnalysisInto(mount, hooks);
    mount.querySelector("#kbGapSearch")?.addEventListener("input", (e) => { gapState.q = e.target.value; rerun(); });
    mount.querySelector("#kbGapSubj")?.addEventListener("change", (e) => { gapState.subj = e.target.value; rerun(); });
    mount.querySelector("#kbGapSort")?.addEventListener("change", (e) => { gapState.sort = e.target.value; rerun(); });
    mount.querySelector("#kbGapOnly")?.addEventListener("change", (e) => { gapState.onlyGaps = e.target.checked; rerun(); });
    mount.querySelectorAll("[data-kb-ch]").forEach((b) => b.addEventListener("click", () => hooks?.openChapterById?.(b.dataset.kbCh)));
  }

  // ==================== 6. RECURRING MISTAKE PATTERN DETECTOR & ADAPTIVE COACH ====================
  function buildPatternCoachHtml(mistakes, chapterById) {
    const open = (mistakes || []).filter((m) => !m.resolved);
    if (!open.length) {
      return `<div class="card kb-coach-box"><strong>Adaptive Pattern Coach:</strong> Log mistakes across all 8 diagnostic categories (Concept Gap, Formula Recall, Calculation Error, Misinterpretation, Incorrect Assumptions, Logical Reasoning, Time Management, Silly Mistake) to unlock recurring-pattern detection and targeted revision prescriptions.</div>`;
    }
    const byCat = {};
    const byCh = {};
    const byCombo = {};
    open.forEach((m) => {
      const cat = m.category || "Uncategorized";
      const ch = m.chapterId || "?";
      byCat[cat] = (byCat[cat] || 0) + 1;
      byCh[ch] = (byCh[ch] || 0) + 1;
      const ck = `${ch}::${cat}`;
      byCombo[ck] = (byCombo[ck] || 0) + 1;
    });
    const topCats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const recurring = Object.entries(byCombo).filter((x) => x[1] >= 2).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const prescriptions = {
      "Concept Gap": "Re-read chapter derivations + solve 10 Foundation/Main Qs untimed before timed drills.",
      "Formula Recall": "Flip chapter flashcards daily (SR) and write the formula sheet from memory.",
      "Calculation Error": "Slow final arithmetic by 10s & run unit/order-of-magnitude sanity checks.",
      "Misinterpretation": "Underline units, negation words (NOT/INCORRECT), and sign conventions before solving.",
      "Incorrect Assumptions": "Verify boundary conditions (ideal gas, massless, frictionless, domain restrictions).",
      "Logical Reasoning": "Check necessary vs sufficient steps and draw free-body/reaction/geometry diagrams first.",
      "Time Management": "Apply a 90-second skip rule — mark & revisit heavy algebraic steps after scanning.",
      "Silly Mistake": "Keep a pre-submit checklist: sign, factor of 2, decimal rounding, and option ID.",
    };
    return `
      <div class="card kb-coach-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <h3 class="kb-h3" style="margin:0">Recurring Mistake Pattern Coach (${open.length} open)</h3>
          <span class="kb-pill">8-Category Diagnostic</span>
        </div>
        <div class="kb-grid-2">
          <div>
            <div class="kb-meta-lbl" style="margin-bottom:4px">Top Error Drivers</div>
            ${topCats.map(([c, n]) => `<div class="kb-coach-row"><strong>${esc(c)} (${n})</strong> — <span class="kb-td-sub">${esc(prescriptions[c] || "Review worked solutions & retry.")}</span></div>`).join("")}
          </div>
          <div>
            <div class="kb-meta-lbl" style="margin-bottom:4px">Repeated Chapter × Error Patterns</div>
            ${recurring.length ? recurring.map(([ck, n]) => {
              const [cid, cat] = ck.split("::");
              const ch = chapterById?.get?.(cid);
              return `<div class="kb-coach-row"><button class="kb-ch-mini" data-kb-ch="${esc(cid)}">${esc(ch ? ch.code : cid)}</button> <strong>${esc(cat)} ×${n}</strong> <span class="kb-td-sub">→ Targeted revision due</span></div>`;
            }).join("") : `<div class="kb-td-sub">No repeated (≥2) chapter+error clusters yet — keep tagging consistently!</div>`}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 7. GLOBAL SEARCH HOOK ====================
  async function searchKB(query, subjFilter) {
    const q = String(query || "").trim().toLowerCase();
    if (q.length < 2) return [];
    const results = [];
    const [kg, rxns, adv] = await Promise.all([ensureKG(), ensureRxns(), ensureAdvBank()]);
    if (kg?.chapters) {
      for (const [cid, node] of Object.entries(kg.chapters)) {
        const sMatch = cid[0] === "P" ? "Physics" : cid[0] === "C" ? "Chemistry" : "Mathematics";
        if (subjFilter && subjFilter !== "all" && subjFilter !== sMatch) continue;
        const hay = `${cid} ${node.ncertRef} ${(node.derivations || []).join(" ")} ${(node.exceptions || []).join(" ")} ${(node.advApps || []).join(" ")}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({ kind: "kg", id: cid, title: `${cid} · Knowledge Graph (${node.branch})`, sub: `${sMatch} · ${node.mainStatus}`, snippet: (node.exceptions?.[0] || node.derivations?.[0] || "").slice(0, 110) });
        }
        if (results.length >= 8) break;
      }
    }
    if (rxns?.reactions && (!subjFilter || subjFilter === "all" || subjFilter === "Chemistry")) {
      for (const r of rxns.reactions) {
        if (`${r.name} ${r.reagent} ${r.intermediate} ${r.category} ${r.exception}`.toLowerCase().includes(q)) {
          results.push({ kind: "rxn", id: r.id, title: `Rxn · ${r.name}`, sub: `Chemistry · ${r.examScope}`, snippet: `${r.fromGroup} → ${r.toGroup}` });
        }
        if (results.length >= 16) break;
      }
    }
    if (adv?.questions) {
      for (const aq of adv.questions) {
        if (subjFilter && subjFilter !== "all" && aq.subject !== subjFilter) continue;
        if (`${aq.id} ${aq.topic} ${aq.subtopic} ${aq.conceptTested} ${aq.format}`.toLowerCase().includes(q)) {
          results.push({ kind: "advq", id: aq.id, chapterId: aq.chapterId, title: `${aq.id} · ${aq.topic} (${FMT_LABELS[aq.format] || aq.format})`, sub: `${aq.subject} · ORIGINAL ${aq.difficulty}`, snippet: aq.conceptTested });
        }
        if (results.length >= 22) break;
      }
    }
    return results;
  }

  window.JEE_KB = {
    MISTAKE_CATS_8,
    SRC_LABELS,
    getRepoMode: () => repoState.mode,
    setRepoMode: (m) => { repoState.mode = m; },
    renderRepoModeBar,
    bindRepoModeBar,
    renderChapterKGInto,
    renderRepositoryViewInto,
    renderAdvancedPracticeInto,
    renderOrganicNetworkInto,
    renderGapAnalysisInto,
    buildPatternCoachHtml,
    searchKB,
    ensureSummary,
  };
})();
