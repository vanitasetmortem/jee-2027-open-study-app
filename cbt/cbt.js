// JEE Main 2027 · Open CBT Mock Test Simulator
// Supports both built-in FM-1 (75Q) and user-built Custom Tests (?pack=custom).
// Free, open, zero-login, zero-lock runner with auto-sync to Open Study Studio localStorage.
(() => {
  try {
    if (!localStorage.getItem("jee2027_auth_uid_v1")) {
      window.location.replace("../");
      return;
    }
  } catch {
    window.location.replace("../");
    return;
  }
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
  let SOL_OPEN = true;
  const SOL_EXPANDED_QS = new Set();

  // Lazy binary pack decoder for custom tests reading ../q/{p,c,m}/*.bin
  const pkIndex = {};
  const pkBufs = new Map();
  const objUrls = new Map();

  // Post-submit Solutions, Concepts, Formulas & Tricks caches
  let qtopMapPromise = null;
  let qtopMap = null;
  let workedSolPromise = null;
  let workedSolMap = null;
  const guideCache = new Map();

  async function ensureWorkedSolutions() {
    if (workedSolMap) return workedSolMap;
    if (!workedSolPromise) {
      workedSolPromise = (async () => {
        try {
          const url = IS_CUSTOM ? "../bank/solutions.json" : "packs/fm1/solutions.json";
          const r = await fetch(url);
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const raw = await r.json();
          workedSolMap = (raw && raw.solutions) ? raw.solutions : (raw || {});
        } catch {
          workedSolMap = {};
        }
        return workedSolMap;
      })();
    }
    return workedSolPromise;
  }

  function formatWorkedText(str) {
    if (!str) return "";
    const parts = [];
    let s = String(str).replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = parts.push(`<span class="kx dmath" data-t="${esc(tex.trim())}"></span>`) - 1;
      return `\u0000M${idx}\u0000`;
    });
    s = s.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = parts.push(`<span class="kx" data-t="${esc(tex.trim())}"></span>`) - 1;
      return `\u0000M${idx}\u0000`;
    });
    s = esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
    return s.replace(/\u0000M(\d+)\u0000/g, (_, i) => parts[Number(i)]);
  }

  function renderWorkedSolCard(sol, keyVal) {
    if (!sol) return "";
    const ansShow = sol.ans || keyVal || "";
    const flagHtml = sol.sourceNote
      ? `<div class="cbt-source-flag">⚠ <strong>Source key note:</strong> ${esc(sol.sourceNote)}</div>`
      : "";
    return `
      <div class="cbt-worked-sol">
        <div class="cbt-worked-head">
          <div>
            <span class="cbt-worked-badge">Verified Worked Solution</span>
            ${sol.topic ? `<strong style="margin-left:8px;font-size:13px">${esc(sol.topic)}</strong>` : ""}
          </div>
          <span style="font-size:12px;font-weight:700">Key: <code>${esc(ansShow)}</code></span>
        </div>
        ${flagHtml}
        ${sol.formula ? `<div class="cbt-worked-formula"><span style="font-size:11px;font-weight:700;opacity:.7;margin-right:6px">FORMULA / CONCEPT:</span>${formatWorkedText(sol.formula)}</div>` : ""}
        ${sol.steps ? `<div class="cbt-worked-steps">${formatWorkedText(sol.steps)}</div>` : ""}
        ${sol.trick ? `<div class="cbt-worked-trick"><strong>Trick / Trap:</strong> ${formatWorkedText(sol.trick)}</div>` : ""}
      </div>
    `;
  }

  async function ensureQtopMap() {
    if (qtopMap) return qtopMap;
    if (!qtopMapPromise) {
      qtopMapPromise = (async () => {
        try {
          const r = await fetch("../bank/qtop.json");
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const raw = await r.json();
          const map = new Map();
          for (const [gid, secs] of Object.entries(raw || {})) {
            for (const [sid, qids] of Object.entries(secs || {})) {
              for (const qid of qids || []) {
                if (!map.has(qid)) map.set(qid, { gid, sid });
              }
            }
          }
          qtopMap = map;
        } catch {
          qtopMap = new Map();
        }
        return qtopMap;
      })();
    }
    return qtopMapPromise;
  }

  async function ensureGuide(gid) {
    if (guideCache.has(gid)) return guideCache.get(gid);
    const p = fetch(`../study/c/${gid}.json`).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    });
    guideCache.set(gid, p);
    p.catch(() => guideCache.delete(gid));
    return p;
  }

  function findGuideMatchSync(q) {
    // 1. Exact qid -> (guideId, sectionId) from qtop.json
    if (q.qid && qtopMap && qtopMap.has(q.qid)) {
      return { ...qtopMap.get(q.qid), exact: true };
    }
    const idxList = Array.isArray(window.STUDY_GUIDES_INDEX) ? window.STUDY_GUIDES_INDEX : [];
    // 2. Explicit chapter index passed by Test Series / Custom Test Builder
    if (q.ch !== undefined && q.ch !== null && q.ch !== "") {
      const chNum = Number(q.ch);
      const hit = idxList.find((g) => g.s === q.sub && Array.isArray(g.ch) && g.ch.includes(chNum));
      if (hit) return { gid: hit.id, sid: null, exact: false };
    }
    // 3. Fallback: parse chapter index from qid like "p:21_Q5" or "c:05_Q3"
    if (q.qid) {
      const m = String(q.qid).match(/^([pcm]):(\d+)_/);
      if (m) {
        const chNum = Math.max(0, Number(m[2]) - 1);
        const hit = idxList.find((g) => g.s === m[1] && Array.isArray(g.ch) && g.ch.includes(chNum));
        if (hit) return { gid: hit.id, sid: null, exact: false };
      }
    }
    return null;
  }

  function renderKaTeXIn(root) {
    if (!root || !window.katex?.render) return;
    root.querySelectorAll(".kx[data-t]").forEach((el) => {
      if (el.dataset.kxDone) return;
      el.dataset.kxDone = "1";
      const tex = el.getAttribute("data-t") || "";
      try {
        window.katex.render(tex, el, { throwOnError: false, displayMode: el.classList.contains("dmath") });
      } catch {
        el.textContent = tex;
      }
    });
  }

  function renderSolBodyItem(it) {
    if (!it) return "";
    if (typeof it === "string") return `<p>${it}</p>`;
    switch (it.t) {
      case "p": return `<p>${it.h || ""}</p>`;
      case "sub": return `<div style="font-weight:700;margin-top:4px">${it.h || ""}</div>`;
      case "li": return `<ul><li>${it.h || ""}</li></ul>`;
      case "callout": return `<div class="cbt-sol-card k-trap" style="padding:7px 9px">${it.h || ""}</div>`;
      case "kv": {
        const pairs = [
          ["Spot It", it.spot], ["Reagent", it.reagent], ["Does", it.does], ["Product", it.product],
          ["Condition", it.cond], ["Mechanism", it.mech], ["Trap", it.trap], ["Note", it.note],
        ].filter(([, v]) => v);
        return `<div class="cbt-sol-kv">${pairs.map(([k, v]) => `<div><span class="cbt-sol-kv-lbl">${k}</span><div>${v}</div></div>`).join("")}</div>`;
      }
      case "table": {
        const rows = Array.isArray(it.rows) ? it.rows : [];
        if (!rows.length) return "";
        return `<div class="cbt-sol-table-wrap"><table class="cbt-sol-table">${rows.map((r) => `<tr>${(Array.isArray(r) ? r : []).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
      }
      case "panels": {
        const items = Array.isArray(it.items) ? it.items : [];
        return `<div class="cbt-sol-kv">${items.map((p) => `<div><div style="font-weight:700">${p.h || ""}</div><div>${p.b || ""}</div></div>`).join("")}</div>`;
      }
      default: return it.h ? `<p>${it.h}</p>` : "";
    }
  }

  function renderSolBlock(b) {
    if (!b) return "";
    if (b.t === "card") {
      const kind = String(b.k || "concept");
      const kCls = (kind === "formula" || kind === "derive" || kind === "must") ? "k-formula"
        : (kind === "shortcut" || kind === "special") ? "k-shortcut"
        : (kind === "trap" || kind === "adv") ? "k-trap"
        : "";
      const label = b.label || (kind === "shortcut" ? "TRICK / SHORTCUT" : kind === "trap" ? "TRAP / ALERT" : kind.toUpperCase());
      const items = Array.isArray(b.body) ? b.body : [];
      let bodyHtml = "";
      let liBuf = [];
      const flush = () => {
        if (liBuf.length) { bodyHtml += `<ul>${liBuf.map((x) => `<li>${x}</li>`).join("")}</ul>`; liBuf = []; }
      };
      for (const it of items) {
        if (it && typeof it === "object" && it.t === "li") liBuf.push(it.h || "");
        else { flush(); bodyHtml += renderSolBodyItem(it); }
      }
      flush();
      if (!bodyHtml.trim()) return "";
      return `
        <div class="cbt-sol-card ${kCls}">
          <div class="cbt-sol-card-head">
            <strong>${b.title || esc(b.plain || "")}</strong>
            <span class="cbt-sol-pill">${esc(label)}</span>
          </div>
          ${bodyHtml}
        </div>
      `;
    }
    if (b.t === "solved") {
      const steps = Array.isArray(b.steps) ? b.steps : [];
      return `
        <div class="cbt-sol-card k-solved">
          <div class="cbt-sol-card-head">
            <strong>${b.title || "Worked Calculation Example"}</strong>
            <span class="cbt-sol-pill">WORKED CALC</span>
          </div>
          ${b.q ? `<p>${b.q}</p>` : ""}
          ${steps.length ? `<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>` : ""}
          ${b.ans ? `<p><strong>Result:</strong> ${b.ans}</p>` : ""}
        </div>
      `;
    }
    if (b.t === "mcq") {
      return `
        <div class="cbt-sol-card k-solved">
          <div class="cbt-sol-card-head">
            <strong>${b.title || "Solved Practice MCQ"}</strong>
            <span class="cbt-sol-pill">SOLVED MCQ</span>
          </div>
          ${b.q ? `<p>${b.q}</p>` : ""}
          ${b.idea ? `<p><strong>Trick / Key Idea:</strong> ${b.idea}</p>` : ""}
          ${b.sol ? `<p>${b.sol}</p>` : ""}
          ${b.ans ? `<p><strong>Answer:</strong> ${b.ans}</p>` : ""}
        </div>
      `;
    }
    return "";
  }

  function selectStudyBlocks(guide, secId, showAll) {
    const sections = Array.isArray(guide?.sections) ? guide.sections : [];
    if (!sections.length) return { sec: null, blocks: [], total: 0 };
    let sec = secId ? sections.find((s) => s.id === secId) : null;
    if (!sec) {
      // Choose the richest section with formulas/concepts/traps
      sec = sections.find((s) => (s.blocks || []).some((b) => b.t === "card" && ["formula", "shortcut", "trap", "concept", "reaction"].includes(b.k))) || sections[0];
    }
    const raw = (sec.blocks || []).filter((b) => b && (b.t === "card" || b.t === "solved" || b.t === "mcq") && b.k !== "graph");
    if (showAll) return { sec, blocks: raw, total: raw.length };

    // Prioritize high-signal formulas, tricks/shortcuts, traps, and worked calculations
    const picked = [];
    const pickKinds = [
      (b) => b.t === "card" && b.k === "formula",
      (b) => b.t === "card" && (b.k === "shortcut" || b.k === "special"),
      (b) => b.t === "card" && b.k === "trap",
      (b) => b.t === "solved" || b.t === "mcq",
      (b) => b.t === "card" && ["reaction", "reagent", "mech", "derive", "must", "concept", "adv"].includes(b.k),
    ];
    for (const fn of pickKinds) {
      for (const b of raw) {
        if (!picked.includes(b) && fn(b)) {
          picked.push(b);
          break;
        }
      }
      if (picked.length >= 4) break;
    }
    for (const b of raw) {
      if (picked.length >= 4) break;
      if (!picked.includes(b)) picked.push(b);
    }
    // If section had no worked example, borrow 1 from guide fdrill/cards or nearby solved section
    if (!picked.some((b) => b.t === "solved" || b.t === "mcq")) {
      const bonus = sections.flatMap((s) => s.blocks || []).find((b) => b.t === "solved" || b.t === "mcq");
      if (bonus && picked.length < 5) picked.push(bonus);
    }
    return { sec, blocks: picked, total: raw.length };
  }

  function calcChecklistHtml(q, keyVal, state) {
    const subTip = q.sub === "p"
      ? "Physics check: verify SI units & dimensions, sign convention, vector vs scalar components, and limiting cases (θ→0, m→∞)."
      : q.sub === "c"
        ? "Chemistry check: balance stoichiometry & electrons (n-factor), track oxidation states, reagent selectivity, and °C vs K / atm vs bar."
        : "Maths check: check domain restrictions, boundary/endpoint cases, extraneous roots, and plug simple values (x=0, 1, −1) to eliminate options.";
    const statusTxt = state === "ok"
      ? `Correct (+${PACK?.marking?.mcq?.[0] ?? 4}). Confirm your method matches the shortcut/formula below so it stays fast.`
      : `Official Answer Key: <strong>${esc(keyVal)}</strong>. Review the formulas, tricks, and traps below, then re-solve this question without looking.`;
    return `
      <div class="cbt-sol-check">
        <div>${statusTxt}</div>
        <div class="cbt-sub">${subTip}</div>
      </div>
    `;
  }

  async function hydrateSolutions() {
    const containers = Array.from(document.querySelectorAll(".cbt-sol-dynamic[data-qn]"));
    if (!containers.length) return;
    const [wMap] = await Promise.all([ensureWorkedSolutions(), ensureQtopMap()]);
    for (const el of containers) {
      if (!document.body.contains(el)) return;
      const qn = Number(el.dataset.qn);
      const item = RUN?.result?.items?.find((it) => it.q.n === qn);
      if (!item) continue;
      const q = item.q;
      const wKey = IS_CUSTOM ? q.qid : String(q.n);
      const worked = wKey && wMap ? wMap[wKey] : null;
      const workedHtml = worked ? renderWorkedSolCard(worked, item.keyVal) : "";
      const match = findGuideMatchSync(q);
      if (!match) {
        el.innerHTML = workedHtml + (worked ? "" : calcChecklistHtml(q, item.keyVal, item.state)) +
          `<div class="cbt-sol-actions">
            <a class="btn btn-sm" href="../index.html#guides">Browse All 93 Study Guides →</a>
            <a class="btn btn-sm" href="../index.html#notes">54 Formula Unit Notes →</a>
          </div>`;
        renderKaTeXIn(el);
        continue;
      }
      try {
        const guide = await ensureGuide(match.gid);
        if (!document.body.contains(el)) return;
        const expanded = SOL_EXPANDED_QS.has(qn);
        const { sec, blocks, total } = selectStudyBlocks(guide, match.sid, expanded);
        const secTitle = sec ? `${sec.num ? "§" + sec.num + " " : ""}${sec.plain || sec.title || ""}` : "";
        const guideUrl = sec ? `../index.html#guide:${encodeURIComponent(match.gid)}:${encodeURIComponent(sec.id)}` : `../index.html#guide:${encodeURIComponent(match.gid)}`;
        const cardsHtml = blocks.map(renderSolBlock).filter(Boolean).join("")
          .replace(/<img\b[^>]*src=["']?study\/[^>]*>/gi, "");
        const moreBtn = total > blocks.length && !expanded
          ? `<button class="btn btn-sm" data-sol-more="${qn}">Show all ${total} cards in this section</button>`
          : expanded && total > 4
            ? `<button class="btn btn-sm" data-sol-less="${qn}">Show compact summary</button>`
            : "";

        const guideBlock = `
          <div class="cbt-sol-head">
            <span class="cbt-sol-title">${esc(guide.title || match.gid)}${secTitle ? ` · ${esc(secTitle)}` : ""}</span>
            <span class="cbt-sol-pill">${match.exact ? "EXACT TOPIC MATCH" : "CHAPTER GUIDE"}</span>
          </div>
          ${worked ? "" : calcChecklistHtml(q, item.keyVal, item.state)}
          <div class="cbt-sol-grid">${cardsHtml || `<div class="cbt-sub">Open the full Study Guide below for complete diagrams, derivations, and solved examples.</div>`}</div>
          <div class="cbt-sol-actions">
            ${moreBtn}
            <a class="btn btn-sm" href="${guideUrl}">Open Full Guide &amp; Diagrams →</a>
          </div>
        `;
        el.innerHTML = workedHtml
          ? `${workedHtml}<details style="margin-top:4px"><summary style="cursor:pointer;font-size:12.5px;font-weight:600;color:var(--ink-2)">Related chapter concepts &amp; formula sheet (${esc(guide.title || match.gid)})</summary><div style="margin-top:8px">${guideBlock}</div></details>`
          : guideBlock;
        renderKaTeXIn(el);
        el.querySelector("[data-sol-more]")?.addEventListener("click", () => { SOL_EXPANDED_QS.add(qn); hydrateSolutions(); });
        el.querySelector("[data-sol-less]")?.addEventListener("click", () => { SOL_EXPANDED_QS.delete(qn); hydrateSolutions(); });
      } catch {
        el.innerHTML = workedHtml + (worked ? "" : calcChecklistHtml(q, item.keyVal, item.state)) +
          `<div class="cbt-sol-actions"><a class="btn btn-sm" href="../index.html#guides">Open Study Guides (93) →</a></div>`;
        renderKaTeXIn(el);
      }
    }
  }

  function addMistakeToStudio(item) {
    const st = readStudio();
    if (!Array.isArray(st.mistakes)) st.mistakes = [];
    const q = item.q;
    const match = findGuideMatchSync(q);
    const guideObj = match ? (window.STUDY_GUIDES_INDEX || []).find((g) => g.id === match.gid) : null;
    const topicLabel = `${PACK?.title || "CBT Test"} · Q#${q.n}${guideObj ? " (" + guideObj.t + ")" : ""}`;
    if (st.mistakes.some((m) => m.qid && q.qid && m.qid === q.qid)) return false;
    st.mistakes.unshift({
      id: "mk-" + Date.now() + "-" + q.n,
      qid: q.qid || undefined,
      date: new Date().toISOString().slice(0, 10),
      subject: SUB_NAMES[q.sub] || "Physics",
      chapter: guideObj?.t || PACK?.title || "CBT Mock",
      category: item.state === "skip" ? "Concept Gap" : "Silly / Calc",
      note: `${topicLabel} — Your ans: ${item.userVal ?? "—"} | Key: ${item.keyVal}`,
      resolved: false,
    });
    writeStudio(st);
    return true;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  function readStudio() {
    try { return JSON.parse(localStorage.getItem(STUDIO_KEY) || "{}") || {}; } catch { return {}; }
  }
  function writeStudio(obj) {
    try {
      localStorage.setItem(STUDIO_KEY, JSON.stringify(obj));
      const meta = JSON.parse(localStorage.getItem("jee2027_sync_meta_v1") || "null") || {};
      meta.lastTs = meta.lastTs && typeof meta.lastTs === "object" ? meta.lastTs : {};
      meta.lastTs.studio = Date.now();
      localStorage.setItem("jee2027_sync_meta_v1", JSON.stringify(meta));
    } catch {}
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
    SOL_OPEN = true;
    SOL_EXPANDED_QS.clear();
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
            <div class="cbt-eyebrow">CUSTOM CBT TEST · GENERATED FROM 7,652 PYQ BANK (2027 SYLLABUS)</div>
            <h1 class="cbt-h1">${esc(PACK.title)}</h1>
            <p class="cbt-sub" style="margin:0;font-size:13.5px">${esc(PACK.subtitle || parts.join(" · "))}</p>
            <div class="cbt-kpi-grid" style="margin-top:14px">
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Questions</div><div class="cbt-kpi-val">${PACK.questions.length}</div><div class="cbt-kpi-sub">${parts.join(" · ")}</div></div>
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Max Marks</div><div class="cbt-kpi-val">${PACK.maxMarks}</div><div class="cbt-kpi-sub">Marking: ${markingLabel()}</div></div>
              <div class="cbt-kpi"><div class="cbt-kpi-lbl">Duration</div><div class="cbt-kpi-val">${PACK.duration}m</div><div class="cbt-kpi-sub">${TIMED ? "Timed mode" : "Untimed practice"}</div></div>
              ${(() => {
                const solCount = PACK.questions.filter((q) => q.sol || (workedSolMap && workedSolMap[q.qid])).length;
                return solCount > 0
                  ? `<div class="cbt-kpi"><div class="cbt-kpi-lbl">Solutions</div><div class="cbt-kpi-val">${solCount}/${PACK.questions.length}</div><div class="cbt-kpi-sub">Auto-shown after submit</div></div>`
                  : `<div class="cbt-kpi"><div class="cbt-kpi-lbl">Review</div><div class="cbt-kpi-val">Solutions</div><div class="cbt-kpi-sub">Auto-shown on submit</div></div>`;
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
          <div class="cbt-sol-table-wrap">
            <table class="cbt-table">
              <thead><tr><th>Subject</th><th>Score</th><th>Correct</th><th>Wrong</th><th>Unatt.</th></tr></thead>
              <tbody>
                ${["p", "c", "m"].filter((s) => res.bySub[s].max > 0).map((s) => {
                  const sb = res.bySub[s];
                  return `<tr><td><strong>${SUB_NAMES[s]}</strong></td><td>${sb.score} / ${sb.max}</td><td style="color:var(--ok)">${sb.correct}</td><td style="color:var(--bad)">${sb.wrong}</td><td>${sb.unatt}</td></tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="cbt-card">
          <div class="cbt-rev-toolbar">
            <div>
              <strong>Solutions, Concepts, Formulas &amp; Tricks (${filtered.length} Qs)</strong>
              <div class="cbt-sub">Auto-shown verified step-by-step worked solutions (plus official Chemistry PNGs where present) and collapsible chapter formula sheets</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <button class="btn btn-sm" id="btnToggleAllSol">${SOL_OPEN ? "Hide All Solutions" : "Show All Solutions"}</button>
              ${[["all", `All (${res.items.length})`], ["bad", `Wrong (${res.wrong})`], ["skip", `Skipped (${res.unatt})`], ["ok", `Correct (${res.correct})`]].map(([k, l]) => `
                <button class="cbt-tab ${reviewFilter === k ? "active" : ""}" data-rf="${k}">${l}</button>
              `).join("")}
            </div>
          </div>
          ${filtered.length > 1 ? `
            <div class="cbt-jump-strip" aria-label="Jump to question">
              ${filtered.map((it) => `<button type="button" class="cbt-jump-pill ${it.state === "ok" ? "ok" : it.state === "bad" ? "bad" : ""}" data-rev-jump="${it.q.n}" title="Jump to Q#${it.q.n}">Q${it.q.n}</button>`).join("")}
            </div>
          ` : ""}
          <div style="display:flex;flex-direction:column;gap:12px">
            ${(() => {
              const loggedQids = new Set((readStudio().mistakes || []).map((m) => m.qid).filter(Boolean));
              return filtered.map((it) => {
                const isLogged = it.q.qid && loggedQids.has(it.q.qid);
                return `
              <div class="cbt-rev-item" id="rev-q-${it.q.n}">
                <div class="cbt-rev-head">
                  <div>
                    <strong>Q#${it.q.n} · ${SUB_NAMES[it.q.sub]} (${it.q.type.toUpperCase()})</strong>
                    ${it.q.src ? `<span class="cbt-sub" style="margin-left:6px">${esc(it.q.src)}</span>` : ""}
                    <span class="cbt-sub" style="margin-left:8px">Your answer: <code>${esc(it.userVal ?? "—")}</code> · Key: <code>${esc(it.keyVal)}</code></span>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <button class="btn btn-sm" data-add-mk="${it.q.n}" style="padding:3px 8px;font-size:11px" ${isLogged ? "disabled" : ""}>${isLogged ? "✓ Added" : "+ Mistake Log"}</button>
                    ${it.state === "ok" ? `<span class="cbt-badge-ok">+${it.delta} Correct</span>` : it.state === "bad" ? `<span class="cbt-badge-bad">${it.delta} Wrong</span>` : `<span class="cbt-badge-skip">0 Unattempted</span>`}
                  </div>
                </div>
                <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}" style="padding:10px">
                  ${IS_CUSTOM
                    ? `<img data-pack-sub="${esc(it.q.sub)}" data-pack-img="${esc(it.q.img)}" alt="Question ${it.q.n}" style="max-width:100%;width:auto" />`
                    : `<img src="packs/fm1/${esc(it.q.img)}" alt="Question ${it.q.n}" style="max-width:100%;width:auto" />`}
                </div>
                ${SOL_OPEN ? `
                  <div class="cbt-sol-box">
                    ${it.q.sol ? `
                      <div class="cbt-qimg-box ${isDark && INVERT_DARK ? "invert-img" : ""}" style="padding:10px;border-style:dashed">
                        <div class="cbt-sub" style="text-align:left;margin-bottom:6px"><strong>Official Worked Solution &amp; Calculation:</strong></div>
                        <img data-pack-sub="${esc(it.q.sub)}" data-pack-img="${esc(it.q.sol)}" alt="Solution ${it.q.n}" style="max-width:100%;width:auto" />
                      </div>
                    ` : ""}
                    <div class="cbt-sol-dynamic" data-qn="${it.q.n}">
                      <div class="cbt-sub">Loading matched concepts, formulas, tricks &amp; worked calculations…</div>
                    </div>
                  </div>
                ` : ""}
              </div>`;
              }).join("");
            })()}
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
    if (RUN?.submitted && SOL_OPEN) hydrateSolutions();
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
      $("#btnToggleAllSol")?.addEventListener("click", () => { SOL_OPEN = !SOL_OPEN; render(); });
      document.querySelectorAll("[data-rf]").forEach((b) => b.addEventListener("click", () => { reviewFilter = b.dataset.rf; render(); }));
      document.querySelectorAll("[data-rev-jump]").forEach((b) => b.addEventListener("click", () => {
        const target = document.getElementById(`rev-q-${b.dataset.revJump}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }));
      document.querySelectorAll("[data-add-mk]").forEach((b) => b.addEventListener("click", () => {
        const qn = Number(b.dataset.addMk);
        const item = RUN.result.items.find((it) => it.q.n === qn);
        if (!item) return;
        const added = addMistakeToStudio(item);
        b.textContent = added ? "✓ Added" : "Already Logged";
        b.disabled = true;
      }));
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
        ensureWorkedSolutions().then(() => { if (!RUN) render(); });
      } else {
        const resp = await fetch("packs/fm1/pack.json");
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        PACK = await resp.json();
        render();
        ensureWorkedSolutions();
      }
    } catch (err) {
      $("#app").innerHTML = `<div class="cbt-boot" style="flex-direction:column;gap:12px;text-align:center;padding:24px"><div>${esc(err.message)}</div><a class="btn btn-primary" href="../index.html">← Back to Studio</a></div>`;
    }
  }

  // Floating Back-to-Top pill for long 50Q/75Q review pages
  if (!document.getElementById("cbtTopBtn")) {
    const tBtn = document.createElement("button");
    tBtn.id = "cbtTopBtn";
    tBtn.type = "button";
    tBtn.className = "cbt-top-btn";
    tBtn.setAttribute("aria-label", "Scroll to top");
    tBtn.textContent = "↑ Top";
    tBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(tBtn);
    window.addEventListener("scroll", () => tBtn.classList.toggle("visible", window.scrollY > 480), { passive: true });
  }

  init();
})();
