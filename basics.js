/* JEE Main 2027 — Zero-to-Basics Fast-Track UI & 5-Min Active-Recall Drill
 * Zero external dependencies beyond bundled KaTeX (window.katex).
 * Persistent mastery state in localStorage ("jee2027_basics_v1").
 */
(() => {
  const STORE_KEY = "jee2027_basics_v1";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtProse = (s) => esc(s).replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>").replace(/_\{([^}]+)\}/g, "<sub>$1</sub>").replace(/([A-Za-z])_([0-9a-zA-Z]{1,2})\b/g, "$1<sub>$2</sub>");

  const ui = {
    day: 0,           // 0 = all days, 1..7
    subject: "all",   // all | Physics | Chemistry | Maths
    status: "all",    // all | need | locked
    query: "",
    mode: "study",    // study | test
    drill: null,      // active drill session state
  };

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && typeof raw === "object") {
        return { ratings: raw.ratings && typeof raw.ratings === "object" ? raw.ratings : {}, mode: raw.mode === "test" ? "test" : "study" };
      }
    } catch {}
    return { ratings: {}, mode: "study" };
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {}
  }

  function data() {
    return window.JEE_BASICS_DATA || { plan7: [], chapters: [] };
  }

  function fKey(chId, idx) {
    return `${chId}::${idx}`;
  }

  function tex(expr, displayMode = false) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(String(expr || ""), { throwOnError: false, strict: false, displayMode });
      } catch {}
    }
    return `<code>${esc(expr)}</code>`;
  }

  function getStats(ratings) {
    const chs = data().chapters;
    let totalF = 0, lockedF = 0, shakyF = 0, blankF = 0, lockedCh = 0;
    for (const ch of chs) {
      let cLock = 0;
      ch.formulas.forEach((_, idx) => {
        totalF++;
        const r = ratings[fKey(ch.id, idx)];
        if (r === "lock") { lockedF++; cLock++; }
        else if (r === "shaky") shakyF++;
        else if (r === "blank") blankF++;
      });
      if (ch.formulas.length && cLock === ch.formulas.length) lockedCh++;
    }
    return { totalCh: chs.length, lockedCh, totalF, lockedF, shakyF, blankF };
  }

  function subjectClass(s) {
    if (s === "Physics") return "is-phy";
    if (s === "Chemistry") return "is-chem";
    return "is-math";
  }

  function subjectShort(s) {
    if (s === "Physics") return "PHY";
    if (s === "Chemistry") return "CHEM";
    return "MATH";
  }

  function renderHubCard() {
    const st = getStats(loadStore().ratings);
    const pct = st.totalF ? Math.round((st.lockedF / st.totalF) * 100) : 0;
    return `
      <div class="bf-hub-card" role="region" aria-label="Basics Fast-Track Boot Camp">
        <div class="bf-hub-left">
          <div class="hero-eyebrow" style="color:#0f766e">DON'T KNOW THE BASICS YET? · START HERE FIRST</div>
          <div class="bf-hub-title">Zero-to-Basics Fast-Track · ${st.totalCh} Core Chapters &amp; ${st.totalF} Formulas</div>
          <div class="bf-hub-sub">Plain-English intuition ("Why it works") + Blur-to-Recall formulas + 1-line plug-in examples + −1 traps + direct Studio Lab links. Built to lock everything in your brain in <strong>7 days</strong>.</div>
          <div class="bf-hub-prog-row">
            <div class="prog-track" style="flex:1;max-width:260px"><div class="prog-fill" style="width:${pct}%;background:#0f766e"></div></div>
            <span class="tabular"><strong>${st.lockedF}/${st.totalF}</strong> formulas locked (${st.lockedCh}/${st.totalCh} chapters)</span>
          </div>
        </div>
        <div class="bf-hub-actions">
          <button class="btn-primary bf-cta-teal" id="hubOpenBasicsBtn" type="button">Learn Basics (7-Day) →</button>
          <button class="btn-subtle" id="hubStartBasicsDrillBtn" type="button">⚡ 5-Min Brain Drill</button>
        </div>
      </div>
    `;
  }

  function filteredChapters(ratings) {
    const q = ui.query.trim().toLowerCase();
    return data().chapters.filter((ch) => {
      if (ui.day && ch.day !== ui.day) return false;
      if (ui.subject !== "all" && ch.subject !== ui.subject) return false;
      const cLock = ch.formulas.filter((_, i) => ratings[fKey(ch.id, i)] === "lock").length;
      const isDone = cLock === ch.formulas.length;
      if (ui.status === "need" && isDone) return false;
      if (ui.status === "locked" && !isDone) return false;
      if (q) {
        const hay = `${ch.id} ${ch.title} ${ch.subject} ${ch.mental} ${ch.trap} ${ch.formulas.map((f) => `${f.name} ${f.cue}`).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function buildDrillQueue(ratings) {
    const list = filteredChapters(ratings);
    const pool = list.length ? list : data().chapters;
    const buckets = { blank: [], unrated: [], shaky: [], lock: [] };
    for (const ch of pool) {
      ch.formulas.forEach((f, idx) => {
        const key = fKey(ch.id, idx);
        const r = ratings[key] || "unrated";
        (buckets[r] || buckets.unrated).push({ key, ch, f, idx, prev: r });
      });
    }
    const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);
    const ordered = [
      ...shuffle(buckets.blank),
      ...shuffle(buckets.unrated),
      ...shuffle(buckets.shaky),
      ...shuffle(buckets.lock),
    ];
    return ordered.slice(0, 15);
  }

  let activeRoot = null;
  let activeHooks = null;

  function renderView(root, hooks) {
    if (!root) return;
    activeRoot = root;
    activeHooks = hooks || activeHooks || {};
    const store = loadStore();
    if (!ui._modeLoaded) {
      ui.mode = store.mode;
      ui._modeLoaded = true;
    }
    const ratings = store.ratings;
    const stats = getStats(ratings);
    const pct = stats.totalF ? Math.round((stats.lockedF / stats.totalF) * 100) : 0;
    const plan7 = data().plan7;
    const activeDayObj = ui.day ? plan7.find((d) => d.day === ui.day) : null;
    const chs = filteredChapters(ratings);

    root.innerHTML = `
      <div class="page-wrap bf-wrap">
        <div class="card bf-hero">
          <div class="bf-hero-top">
            <div>
              <div class="hero-eyebrow" style="color:#0f766e">ZERO-TO-BASICS FAST-TRACK · 7-DAY BOOT CAMP</div>
              <h1 class="bf-title">Understand &amp; Lock All Core Formulas</h1>
              <p class="bf-sub">Stop memorizing blindly. Read the 30-second intuition, test yourself with <strong>Blur Mode</strong>, peek the live Lab when stuck, and drill weak cards until they stick.</p>
            </div>
            <div class="bf-hero-btns">
              <button class="btn-primary bf-cta-teal" id="bfStartDrillBtn" type="button">⚡ 5-Min Brain Drill</button>
              <button class="btn-subtle" id="bfToggleModeBtn" type="button">${ui.mode === "test" ? "👁 Show Formulas (Study)" : "🧠 Hide Formulas (Test Mode)"}</button>
            </div>
          </div>

          <div class="bf-stats-row tabular">
            <div class="bf-stat"><strong>${stats.lockedF} / ${stats.totalF}</strong><span>Formulas Locked (${pct}%)</span></div>
            <div class="bf-stat"><strong>${stats.lockedCh} / ${stats.totalCh}</strong><span>Chapters Done</span></div>
            <div class="bf-stat is-shaky"><strong>${stats.shakyF}</strong><span>Shaky</span></div>
            <div class="bf-stat is-blank"><strong>${stats.blankF}</strong><span>Blank</span></div>
          </div>
          <div class="prog-track" style="height:8px"><div class="prog-fill" style="width:${pct}%;background:#0f766e"></div></div>
        </div>

        <div class="card bf-controls">
          <div class="bf-day-strip" role="tablist" aria-label="7-Day Boot Camp Schedule">
            <button type="button" class="bf-pill ${ui.day === 0 ? "active" : ""}" data-bf-day="0">All 7 Days</button>
            ${plan7.map((d) => {
              const dChs = data().chapters.filter((c) => c.day === d.day);
              const dTot = dChs.reduce((a, c) => a + c.formulas.length, 0);
              const dLock = dChs.reduce((a, c) => a + c.formulas.filter((_, i) => ratings[fKey(c.id, i)] === "lock").length, 0);
              return `<button type="button" class="bf-pill ${ui.day === d.day ? "active" : ""}" data-bf-day="${d.day}">Day ${d.day} <small class="tabular">${dLock}/${dTot}</small></button>`;
            }).join("")}
          </div>
          ${activeDayObj ? `<div class="bf-day-note"><strong>Day ${activeDayObj.day} — ${esc(activeDayObj.title)}:</strong> ${esc(activeDayObj.sub)}</div>` : ""}

          <div class="bf-filter-row">
            <div class="bf-subj-pills">
              ${[["all", "All (46)"], ["Physics", "Physics (16)"], ["Chemistry", "Chemistry (15)"], ["Maths", "Maths (15)"]].map(([v, l]) =>
                `<button type="button" class="bf-chip ${ui.subject === v ? "active" : ""}" data-bf-subj="${v}">${l}</button>`
              ).join("")}
              <button type="button" class="bf-chip ${ui.status === "need" ? "active" : ""}" data-bf-status="need">Need Work</button>
              <button type="button" class="bf-chip ${ui.status === "locked" ? "active" : ""}" data-bf-status="locked">Locked ✓</button>
            </div>
            <input type="search" id="bfSearchInput" class="bf-search" placeholder="Search formula, trap, chapter (e.g. nernst, skew, zener)…" value="${esc(ui.query)}" />
          </div>
        </div>

        <div class="bf-list">
          ${chs.length ? chs.map((ch) => renderChapterCard(ch, ratings)).join("") : `
            <div class="card" style="text-align:center;padding:34px">
              <strong>No matching chapters.</strong>
              <p class="section-sub">Try clearing the search or switching back to "All 7 Days".</p>
              <button type="button" class="btn-subtle" id="bfResetFiltersBtn">Reset Filters</button>
            </div>
          `}
        </div>
      </div>
      <div id="bfDrillHost"></div>
    `;

    bindViewEvents(root);
    if (ui.drill) renderDrillModal();
  }

  function renderChapterCard(ch, ratings) {
    const fCount = ch.formulas.length;
    const lockedCount = ch.formulas.filter((_, i) => ratings[fKey(ch.id, i)] === "lock").length;
    const allLocked = lockedCount === fCount;
    const dots = ch.formulas.map((_, i) => {
      const r = ratings[fKey(ch.id, i)] || "unrated";
      return `<i class="bf-dot is-${r}" title="${r}"></i>`;
    }).join("");

    return `
      <article class="card bf-ch-card ${allLocked ? "is-all-locked" : ""}" id="bf-ch-${ch.id}">
        <header class="bf-ch-head">
          <div class="bf-ch-head-left">
            <div class="bf-ch-meta">
              <span class="bf-subj-tag ${subjectClass(ch.subject)}">${subjectShort(ch.subject)}</span>
              <span class="bf-day-tag">Day ${ch.day}</span>
              <span class="bf-freq-tag">${esc(ch.freq)}</span>
              <span class="bf-dots" aria-label="${lockedCount} of ${fCount} locked">${dots}</span>
            </div>
            <h2 class="bf-ch-title">${esc(ch.title)}</h2>
          </div>
          <div class="bf-ch-head-btns">
            <button type="button" class="btn-xs bf-lock-ch-btn" data-bf-lock-ch="${ch.id}">${allLocked ? "Locked ✓" : "Lock All"}</button>
            <button type="button" class="btn-xs" data-bf-lab="${ch.lab}">Lab: ${esc(ch.labLbl)} →</button>
            <button type="button" class="btn-xs" data-bf-study="${ch.studyId}">Full Notes →</button>
          </div>
        </header>

        <div class="bf-mental">
          <span class="bf-kicker">UNDERSTAND IN 30 SEC</span>
          <p>${fmtProse(ch.mental)}</p>
        </div>

        <div class="bf-f-list">
          ${ch.formulas.map((f, idx) => {
            const key = fKey(ch.id, idx);
            const r = ratings[key] || "";
            const blur = ui.mode === "test" ? "is-blurred" : "";
            return `
              <div class="bf-f-row ${r ? `is-${r}` : ""}" data-bf-fkey="${key}">
                <div class="bf-f-cue">
                  <strong>${fmtProse(f.name)}</strong>
                  <span>${fmtProse(f.cue)}</span>
                </div>
                <div class="bf-f-math ${blur}" data-bf-reveal="1" title="${ui.mode === "test" ? "Tap to reveal formula" : ""}">
                  <div class="bf-f-tex">${tex(f.tex, false)}</div>
                  ${ui.mode === "test" ? `<span class="bf-veil">Tap to recall formula</span>` : ""}
                </div>
                <div class="bf-f-rate" role="group" aria-label="Rate mastery">
                  <button type="button" class="bf-rate-btn is-blank ${r === "blank" ? "on" : ""}" data-bf-rate="blank" data-bf-k="${key}" title="Blank — need drill">Blank</button>
                  <button type="button" class="bf-rate-btn is-shaky ${r === "shaky" ? "on" : ""}" data-bf-rate="shaky" data-bf-k="${key}" title="Shaky — review soon">Shaky</button>
                  <button type="button" class="bf-rate-btn is-lock ${r === "lock" ? "on" : ""}" data-bf-rate="lock" data-bf-k="${key}" title="Locked in brain">Locked</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="bf-bottom-grid">
          <div class="bf-ex"><span>WORKED IN 1 LINE</span>${fmtProse(ch.example)}</div>
          <div class="bf-trap"><span>#1 EXAM TRAP (−1)</span>${fmtProse(ch.trap)}</div>
        </div>
      </article>
    `;
  }

  function bindViewEvents(root) {
    document.getElementById("bfStartDrillBtn")?.addEventListener("click", () => startDrill());
    document.getElementById("bfToggleModeBtn")?.addEventListener("click", () => {
      ui.mode = ui.mode === "test" ? "study" : "test";
      const st = loadStore();
      st.mode = ui.mode;
      saveStore(st);
      renderView(root);
    });
    document.getElementById("bfResetFiltersBtn")?.addEventListener("click", () => {
      ui.day = 0; ui.subject = "all"; ui.status = "all"; ui.query = "";
      renderView(root);
    });
    root.querySelectorAll("[data-bf-day]").forEach((b) => {
      b.addEventListener("click", () => { ui.day = Number(b.dataset.bfDay) || 0; renderView(root); });
    });
    root.querySelectorAll("[data-bf-subj]").forEach((b) => {
      b.addEventListener("click", () => { ui.subject = b.dataset.bfSubj; renderView(root); });
    });
    root.querySelectorAll("[data-bf-status]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.status = ui.status === b.dataset.bfStatus ? "all" : b.dataset.bfStatus;
        renderView(root);
      });
    });
    const srch = document.getElementById("bfSearchInput");
    if (srch) {
      let tm = 0;
      srch.addEventListener("input", () => {
        ui.query = srch.value;
        clearTimeout(tm);
        tm = setTimeout(() => {
          const pos = srch.selectionStart;
          renderView(root);
          const next = document.getElementById("bfSearchInput");
          if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch {} }
        }, 160);
      });
    }
    root.querySelectorAll("[data-bf-reveal]").forEach((box) => {
      box.addEventListener("click", () => box.classList.remove("is-blurred"));
    });
    root.querySelectorAll("[data-bf-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.bfK;
        const val = btn.dataset.bfRate;
        const st = loadStore();
        st.ratings[key] = st.ratings[key] === val ? "" : val;
        if (!st.ratings[key]) delete st.ratings[key];
        saveStore(st);
        const y = window.scrollY;
        renderView(root);
        window.scrollTo(0, y);
      });
    });
    root.querySelectorAll("[data-bf-lock-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = data().chapters.find((c) => c.id === btn.dataset.bfLockCh);
        if (!ch) return;
        const st = loadStore();
        const allLocked = ch.formulas.every((_, i) => st.ratings[fKey(ch.id, i)] === "lock");
        ch.formulas.forEach((_, i) => {
          if (allLocked) delete st.ratings[fKey(ch.id, i)];
          else st.ratings[fKey(ch.id, i)] = "lock";
        });
        saveStore(st);
        const y = window.scrollY;
        renderView(root);
        window.scrollTo(0, y);
      });
    });
    root.querySelectorAll("[data-bf-lab]").forEach((btn) => {
      btn.addEventListener("click", () => activeHooks?.openLab?.(btn.dataset.bfLab));
    });
    root.querySelectorAll("[data-bf-study]").forEach((btn) => {
      btn.addEventListener("click", () => activeHooks?.openStudy?.(btn.dataset.bfStudy));
    });
  }

  function startDrill() {
    const ratings = loadStore().ratings;
    const queue = buildDrillQueue(ratings);
    if (!queue.length) return;
    ui.drill = { queue, idx: 0, revealed: false, lockedNow: 0, shakyNow: 0, blankNow: 0, done: false };
    renderDrillModal();
  }

  function rateDrill(val) {
    const d = ui.drill;
    if (!d || d.done || !d.revealed) return;
    const item = d.queue[d.idx];
    const st = loadStore();
    st.ratings[item.key] = val;
    saveStore(st);
    if (val === "lock") d.lockedNow++;
    else if (val === "shaky") d.shakyNow++;
    else {
      d.blankNow++;
      // Re-insert blank card 3 steps ahead so it actually sticks in memory!
      if (d.queue.length < 28) {
        const pos = Math.min(d.queue.length, d.idx + 3);
        d.queue.splice(pos, 0, { ...item, retry: true });
      }
    }
    d.idx++;
    d.revealed = false;
    if (d.idx >= d.queue.length) d.done = true;
    renderDrillModal();
  }

  function closeDrill() {
    ui.drill = null;
    const host = document.getElementById("bfDrillHost");
    if (host) host.innerHTML = "";
    if (activeRoot) {
      const y = window.scrollY;
      renderView(activeRoot);
      window.scrollTo(0, y);
    }
  }

  function renderDrillModal() {
    const host = document.getElementById("bfDrillHost");
    if (!host || !ui.drill) return;
    const d = ui.drill;

    if (d.done) {
      host.innerHTML = `
        <div class="bf-modal-bg" id="bfDrillBg" role="dialog" aria-modal="true" aria-label="Drill Complete">
          <div class="bf-modal">
            <div class="hero-eyebrow" style="color:#0f766e">5-MIN BRAIN DRILL COMPLETE</div>
            <h2 class="bf-drill-title">Nice Reps! Keep It Going 🔥</h2>
            <p class="bf-sub">Locked: <strong>${d.lockedNow}</strong> · Shaky: <strong>${d.shakyNow}</strong> · Re-queued Blank: <strong>${d.blankNow}</strong></p>
            <div class="bf-drill-actions">
              <button type="button" class="btn-primary bf-cta-teal" id="bfDrillAgainBtn">Run Next 15 Cards →</button>
              <button type="button" class="btn-subtle" id="bfDrillCloseBtn">Back to Basics</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById("bfDrillAgainBtn")?.addEventListener("click", () => startDrill());
      document.getElementById("bfDrillCloseBtn")?.addEventListener("click", closeDrill);
      document.getElementById("bfDrillBg")?.addEventListener("click", (e) => { if (e.target.id === "bfDrillBg") closeDrill(); });
      return;
    }

    const item = d.queue[d.idx];
    const progPct = Math.round((d.idx / d.queue.length) * 100);
    host.innerHTML = `
      <div class="bf-modal-bg" id="bfDrillBg" role="dialog" aria-modal="true" aria-label="5-Minute Brain Drill">
        <div class="bf-modal">
          <div class="bf-drill-top">
            <div class="bf-ch-meta">
              <span class="bf-subj-tag ${subjectClass(item.ch.subject)}">${subjectShort(item.ch.subject)}</span>
              <span class="bf-day-tag">${esc(item.ch.title)}</span>
              ${item.retry ? `<span class="bf-retry-tag">Retry</span>` : ""}
            </div>
            <button type="button" class="btn-xs" id="bfDrillCloseBtn" aria-label="Close drill">✕ Close</button>
          </div>
          <div class="prog-track" style="height:5px;margin:8px 0 4px"><div class="prog-fill" style="width:${progPct}%;background:#0f766e"></div></div>
          <div class="bf-drill-count tabular">Card ${d.idx + 1} of ${d.queue.length} · Locked this round: ${d.lockedNow}</div>

          <div class="bf-drill-card" id="bfDrillCard">
            <div class="bf-drill-cue">${fmtProse(item.f.name)}</div>
            ${d.revealed ? `
              <div class="bf-drill-ans">
                <div class="bf-drill-tex">${tex(item.f.tex, true)}</div>
                <div class="bf-drill-hook">💡 ${fmtProse(item.f.cue)}</div>
                <div class="bf-drill-ex"><strong>Example:</strong> ${fmtProse(item.ch.example)}</div>
              </div>
            ` : `
              <button type="button" class="btn-primary bf-reveal-big" id="bfRevealBtn">Tap / Space to Reveal Formula</button>
            `}
          </div>

          ${d.revealed ? `
            <div class="bf-drill-rate-row">
              <button type="button" class="bf-big-rate is-blank" data-dr="blank">1 · Blank<small>Ask again soon</small></button>
              <button type="button" class="bf-big-rate is-shaky" data-dr="shaky">2 · Shaky<small>Half remembered</small></button>
              <button type="button" class="bf-big-rate is-lock" data-dr="lock">3 · Locked ✓<small>Got it cold!</small></button>
            </div>
          ` : `<div class="bf-drill-hint">Shortcuts: <strong>Space</strong> reveal · <strong>1</strong> Blank · <strong>2</strong> Shaky · <strong>3</strong> Locked · <strong>Esc</strong> exit</div>`}
        </div>
      </div>
    `;

    document.getElementById("bfDrillCloseBtn")?.addEventListener("click", closeDrill);
    document.getElementById("bfDrillBg")?.addEventListener("click", (e) => { if (e.target.id === "bfDrillBg") closeDrill(); });
    document.getElementById("bfRevealBtn")?.addEventListener("click", () => {
      d.revealed = true;
      renderDrillModal();
    });
    host.querySelectorAll("[data-dr]").forEach((b) => {
      b.addEventListener("click", () => rateDrill(b.dataset.dr));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!ui.drill) return;
    if (e.key === "Escape") { closeDrill(); return; }
    if (ui.drill.done) return;
    if (e.key === " " || e.key === "Enter") {
      if (!ui.drill.revealed) {
        e.preventDefault();
        ui.drill.revealed = true;
        renderDrillModal();
      }
      return;
    }
    if (ui.drill.revealed) {
      if (e.key === "1") rateDrill("blank");
      else if (e.key === "2") rateDrill("shaky");
      else if (e.key === "3") rateDrill("lock");
    }
  });

  window.JEE_BASICS = { renderHubCard, renderView, startDrill, getStats };
})();
