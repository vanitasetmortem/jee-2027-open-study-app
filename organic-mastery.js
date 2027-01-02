/* JEE Main 2027 — Full-Depth Organic Mastery Engine (15 Chapters · 19 Modules · L1 + L2)
 * Clean-room UI renderer for vault/organic-mastery-kb.json
 * Features: 19 Deep Chapter Guides · 76 Worked Archetypes (w/ progress tracker) ·
 *           62 Master Reagents · 71 Named Rxns · 34 Quantitative Orders/pKa ·
 *           Interactive 40-Cell SN/E Matrix · Aliphatic & Aromatic Vector Atlases ·
 *           18 Verified Textbook Errata & Real-Chemistry Alerts · 41 RDKit Vector SVGs
 */
(() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LS_KEY = "jee2027_om_progress_v1";

  let kb = null;
  let kbPromise = null;
  let activeHooks = null;

  const st = {
    sub: "modules",     // modules | archetypes | reagents | named | orders | matrix40 | atlases | errata
    modId: "ch01-goc",
    cat: "All",
    q: "",
    openArch: new Set(),
    matSel: null,       // [rowIdx, colIdx]
    matGuesses: {},     // "r-c" -> "1".."6"
    matRevealed: false,
    masteredMods: new Set(),
    masteredArch: new Set(),
  };

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (raw) {
        st.masteredMods = new Set(raw.mods || []);
        st.masteredArch = new Set(raw.arch || []);
        if (raw.sub) st.sub = raw.sub;
        if (raw.modId) st.modId = raw.modId;
      }
    } catch {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        mods: Array.from(st.masteredMods),
        arch: Array.from(st.masteredArch),
        sub: st.sub,
        modId: st.modId,
      }));
    } catch {}
  }

  function ensureKb() {
    if (kb) return Promise.resolve(kb);
    if (!kbPromise) {
      kbPromise = fetch("./vault/organic-mastery-kb.json", { cache: "no-cache" })
        .then((r) => { if (!r.ok) throw new Error("Failed to load organic-mastery-kb.json"); return r.json(); })
        .then((d) => { kb = d; return d; });
    }
    return kbPromise;
  }

  function svgAliphaticAtlas() {
    return `<div class="c100-svg-box om-atlas-box">
      <div class="c100-svg-head">
        <div><strong>🗺️ Aliphatic Master Conversion Atlas (Original Vector Flowchart)</strong>
        <div class="c100-muted" style="font-size:11.5px">Alkane → Halide → Alkene / Alkyne → Alcohol / Carbonyl / Acid / Amine — every high-yield reagent arrow in one wall!</div></div>
      </div>
      <svg viewBox="0 0 920 420" class="c100-chart-svg" role="img" aria-label="Aliphatic Organic Conversion Atlas">
        <defs>
          <marker id="omArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 1 L9 5 L0 9 z" fill="currentColor" opacity="0.72"/>
          </marker>
        </defs>
        <g stroke="currentColor" stroke-opacity="0.55" fill="none" stroke-width="1.6" marker-end="url(#omArr)">
          <line x1="125" y1="62" x2="210" y2="62"/>
          <line x1="335" y1="62" x2="430" y2="62"/>
          <line x1="560" y1="62" x2="655" y2="62"/>
          <line x1="272" y1="90" x2="272" y2="155"/>
          <line x1="495" y1="90" x2="495" y2="155"/>
          <line x1="720" y1="90" x2="720" y2="155"/>
          <line x1="335" y1="185" x2="430" y2="185"/>
          <line x1="560" y1="185" x2="655" y2="185"/>
          <line x1="785" y1="185" x2="860" y2="185"/>
          <line x1="272" y1="215" x2="272" y2="285"/>
          <line x1="495" y1="215" x2="495" y2="285"/>
          <line x1="720" y1="215" x2="720" y2="285"/>
          <line x1="335" y1="315" x2="430" y2="315"/>
          <line x1="560" y1="315" x2="655" y2="315"/>
          <line x1="125" y1="185" x2="208" y2="185"/>
          <line x1="125" y1="315" x2="208" y2="315"/>
          <path d="M720 345 L720 388 L272 388 L272 346" stroke-dasharray="4 3"/>
        </g>
        ${[
          [20, 34, 105, 54, "#475569", "ALKANE (R–H)", "Wurtz · Kolbe · Soda-lime"],
          [210, 34, 125, 54, "#0284c7", "HALIDE (R–X)", "SN1/SN2 · Finkelstein · Swarts"],
          [430, 34, 130, 54, "#0f766e", "ALKENE (C=C)", "OMDM · HBO · O₃ · mCPBA"],
          [655, 34, 130, 54, "#7c3aed", "ALKYNE (C≡C)", "Lindlar(Z) · Na/NH₃(E)"],
          [20, 158, 105, 54, "#b45309", "GRIGNARD", "RMgX · RLi · R₂CuLi"],
          [210, 158, 125, 54, "#15803d", "1°/2° ALCOHOL", "PCC · Jones · MnO₂ · TsCl"],
          [430, 158, 130, 54, "#c8643a", "ALDEHYDE / KET.", "Aldol · Cann. · Wittig"],
          [655, 158, 130, 54, "#be123c", "CARBOXYLIC ACID", "HVZ · Blanc · Decarbox."],
          [20, 288, 105, 54, "#4338ca", "NITRILE (R–CN)", "KCN · Stephen · DIBAL"],
          [210, 288, 125, 54, "#0369a1", "AMINE (R–NH₂)", "Gabriel · HNO₂ · HEM"],
          [430, 288, 130, 54, "#6d28d9", "ESTER / ACYL-Cl", "AAC2/AAL1 · Claisen · LAH"],
          [655, 288, 130, 54, "#047857", "AMIDE (RCONH₂)", "Hofmann (−1C) · P₄O₁₀"],
        ].map(([x, y, ww, hh, col, t, s]) => `
          <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="10" fill="${col}" fill-opacity="0.14" stroke="${col}" stroke-width="1.8"/>
          <text x="${x + ww / 2}" y="${y + 23}" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">${esc(t)}</text>
          <text x="${x + ww / 2}" y="${y + 40}" text-anchor="middle" font-size="8.0" fill="currentColor" opacity="0.78">${esc(s)}</text>
        `).join("")}
        <g font-size="7.7" font-weight="700" fill="currentColor" text-anchor="middle">
          <text x="167" y="54">X₂/hν</text>
          <text x="382" y="54">alc. KOH / t-BuOK</text>
          <text x="607" y="54">Br₂ → 3 NaNH₂</text>
          <text x="272" y="126" text-anchor="start" dx="6">aq. OH⁻ / Ag₂O</text>
          <text x="495" y="126" text-anchor="start" dx="6">O₃/Me₂S · Wacker</text>
          <text x="720" y="126" text-anchor="start" dx="6">O₃/H₂O₂ · KMnO₄</text>
          <text x="382" y="177">PCC / Cu-300°</text>
          <text x="607" y="177">Tollens / Jones</text>
          <text x="822" y="177">SOCl₂</text>
          <text x="167" y="177">RCHO/epox</text>
          <text x="167" y="307">LAH / H₂</text>
          <text x="382" y="307">Ac₂O / RCOCl</text>
          <text x="607" y="307">NH₃ (2 eq!)</text>
          <text x="272" y="252" text-anchor="start" dx="6">TsCl→NH₃</text>
          <text x="495" y="252" text-anchor="start" dx="6">B–V / Claisen</text>
          <text x="720" y="252" text-anchor="start" dx="6">SOCl₂→NH₃</text>
          <text x="496" y="405" font-size="8.6">Hofmann Bromamide (Br₂ + 4 NaOH → −1 C, 100% Retention!)  ·  Arndt–Eistert (+1 C Ketene, 100% Retention!)</text>
        </g>
      </svg>
    </div>`;
  }

  function svgAromaticAtlas() {
    return `<div class="c100-svg-box om-atlas-box">
      <div class="c100-svg-head">
        <div><strong>⬡ Aromatic Master Conversion Atlas (Benzene Hub — Original Vector)</strong>
        <div class="c100-muted" style="font-size:11.5px">EAS (nitration/sulfonation/FC/halo), Birch, Kolbe–Schmidt, Reimer–Tiemann, Fries, Claisen, Sandmeyer/Balz–Schiemann, SNAr &amp; Benzyne!</div></div>
      </div>
      <svg viewBox="0 0 920 410" class="c100-chart-svg" role="img" aria-label="Aromatic Benzene Conversion Atlas">
        <defs>
          <marker id="omAr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 1 L9 5 L0 9 z" fill="currentColor" opacity="0.72"/>
          </marker>
        </defs>
        <!-- Central Benzene Ring -->
        <polygon points="460,150 510,178 510,234 460,262 410,234 410,178" fill="#c8643a" fill-opacity="0.14" stroke="#c8643a" stroke-width="3"/>
        <circle cx="460" cy="206" r="32" fill="none" stroke="#c8643a" stroke-width="2.2"/>
        <text x="460" y="203" text-anchor="middle" font-size="11.5" font-weight="900" fill="currentColor">BENZENE</text>
        <text x="460" y="218" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor" opacity="0.8">6π · RE 36</text>

        <g stroke="currentColor" stroke-opacity="0.52" fill="none" stroke-width="1.6" marker-end="url(#omAr2)">
          <line x1="415" y1="168" x2="290" y2="90"/>
          <line x1="460" y1="148" x2="460" y2="86"/>
          <line x1="506" y1="168" x2="628" y2="90"/>
          <line x1="514" y1="206" x2="632" y2="206"/>
          <line x1="506" y1="242" x2="628" y2="322"/>
          <line x1="460" y1="264" x2="460" y2="328"/>
          <line x1="415" y1="242" x2="290" y2="322"/>
          <line x1="406" y1="206" x2="288" y2="206"/>
          <line x1="165" y1="206" x2="128" y2="206"/>
          <line x1="758" y1="206" x2="795" y2="206"/>
          <line x1="165" y1="62" x2="128" y2="62"/>
          <line x1="758" y1="62" x2="795" y2="62"/>
        </g>

        ${[
          [165, 34, 130, 56, "#0284c7", "TOLUENE (ArCH₃)", "KMnO₄→COOH · Étard→CHO"],
          [18, 34, 110, 56, "#0369a1", "TNT / BnCl", "NBS · Cl₂/hν · KMnO₄"],
          [385, 30, 150, 54, "#be123c", "NITROBENZENE", "Sn/HCl→Aniline · NO FC!"],
          [626, 34, 132, 56, "#7c3aed", "Ar–SO₃H", "Steam desulf. · 1° KIE!"],
          [795, 34, 112, 56, "#6d28d9", "PHENOL (ArOH)", "Kolbe · RT · Fries · Claisen"],
          [165, 178, 122, 56, "#15803d", "Ar–Cl / Ar–Br", "SNAr (o/p NO₂, F≫Cl!)"],
          [18, 178, 110, 56, "#047857", "BENZYNE", "KNH₂/NH₃ · cine · ¹⁴C"],
          [632, 178, 126, 56, "#b45309", "ANILINE (ArNH₂)", "Ac₂O protect! (47% m!)"],
          [795, 178, 112, 56, "#d97706", "Ar–N₂⁺Cl⁻", "SM · Balz-S · H₃PO₂ · Azo"],
          [165, 314, 130, 56, "#0f766e", "Ar–CHO (GK/G/VH)", "Perkin · Cann. · Benzoin"],
          [385, 328, 150, 54, "#475569", "1,4-DIENE (Birch)", "EDG on C=C · EWG sp³!"],
          [626, 314, 132, 56, "#c8643a", "Ar–COR (FC Acyl)", "2.2 AlCl₃ anh. · Clemm."],
        ].map(([x, y, ww, hh, col, t, s]) => `
          <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="10" fill="${col}" fill-opacity="0.14" stroke="${col}" stroke-width="1.8"/>
          <text x="${x + ww / 2}" y="${y + 23}" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">${esc(t)}</text>
          <text x="${x + ww / 2}" y="${y + 40}" text-anchor="middle" font-size="7.7" fill="currentColor" opacity="0.8">${esc(s)}</text>
        `).join("")}
        <g font-size="7.6" font-weight="700" fill="currentColor" text-anchor="middle">
          <text x="342" y="138">CH₃Cl/AlCl₃</text>
          <text x="488" y="118" text-anchor="start">HNO₃/H₂SO₄ (i=4)</text>
          <text x="580" y="138">SO₃/H₂SO₄</text>
          <text x="572" y="198">via ArNO₂ → Sn/HCl</text>
          <text x="575" y="294">RCOCl / AlCl₃</text>
          <text x="460" y="298">Na/NH₃, EtOH</text>
          <text x="346" y="294">CO+HCl / CuCl</text>
          <text x="346" y="198">Cl₂/FeCl₃</text>
          <text x="776" y="198">0–5°</text>
          <text x="147" y="198">Dow</text>
          <text x="147" y="54">hν/Cl₂</text>
          <text x="776" y="54">NaOH Δ</text>
        </g>
        <text x="460" y="400" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor" opacity="0.82">
          Azo pH Trap: Phenol pH 9–10 · Aniline pH 4–5   |   Kolbe: Na⁺=ortho, K⁺=para   |   Fries: 40°C=para, 165°C=ortho   |   Ipso: Salicylic + Br₂/H₂O → 2,4,6-triBr-PhOH!
        </text>
      </svg>
    </div>`;
  }

  function svgStereoTree() {
    return `<div class="c100-svg-box om-atlas-box">
      <div class="c100-svg-head">
        <div><strong>🔄 Stereochemistry, CAR/TAM/CSM &amp; Special Counts Atlas</strong>
        <div class="c100-muted" style="font-size:11.5px">Allene/cumulene parity, CIP tie-breakers, symmetry S₄ trap, truxinic/truxillic/CR*₄/Lindane &amp; anti-E2 chair flip rules.</div></div>
      </div>
      <svg viewBox="0 0 900 185" class="c100-chart-svg" role="img" aria-label="Stereochemistry Decision Wall">
        ${[
          [16, 18, 204, 148, "#0284c7", "1. Cumulene / Ring Parity", ["Count π + spiro/alkylidene rings", "ODD (1,3,5) → coplanar → GI", "  l₁ ≠ l₂ · achiral (E/Z)", "EVEN (2,4,6) → orthogonal → OI", "  l₁ = l₂ · chiral (Ra/Sa, NO GI!)", "Endocyclic C=C: ring ≥ 8 for trans!"]],
          [236, 18, 208, 148, "#7c3aed", "2. CAR / TAM / CSM / TSR", ["Cis + Anti → RACEMIC (CAR)", "Trans + Anti → MESO* (TAM)", "Cis + Syn → MESO* (CSM)", "Trans + Syn → RACEMIC (TSR)", "*ONLY if alkene ends are SYM!", "trans-2-pentene + Br₂ → RACEMIC!"]],
          [460, 18, 208, 148, "#15803d", "3. Exact Isomer Counts", ["Unsym (n): Total = 2ⁿ", "Sym EVEN: 2ⁿ⁻¹ act + 2^(n/2−1) m", "Sym ODD: 2ⁿ⁻¹−2^((n−1)/2) a + 2^((n−1)/2) m", "Truxinic = 10 (4dl+2m)", "Truxillic = 5 (ALL 5 MESO!)", "CR*₄ = 5 (S₄!) · Lindane = 9 (7m+1dl)"]],
          [684, 18, 200, 148, "#c8643a", "4. CIP & Fischer Traps", ["Isotopes: T>D>H · ¹⁴C>¹²C · ¹⁸O>¹⁶O", "Phantom: –CH(OH)₂ > –CHO!", "Pseudoasym: R > S · Z > E", "L-amino acids = (S), Cys = (R)!", "Aldoxime: syn = E · anti = Z!", "50% ee = 75% major + 25% minor!"]],
        ].map(([x, y, ww, hh, col, hd, lines]) => `
          <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="11" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.8"/>
          <text x="${x + 12}" y="${y + 24}" font-size="10.4" font-weight="800" fill="${col}">${esc(hd)}</text>
          ${lines.map((ln, i) => `<text x="${x + 12}" y="${y + 46 + i * 18}" font-size="9.0" font-weight="600" fill="currentColor">${esc(ln)}</text>`).join("")}
        `).join("")}
      </svg>
    </div>`;
  }

  function filterMatch(obj, q, fields) {
    if (!q) return true;
    const ql = q.toLowerCase();
    return fields.some((f) => String(obj[f] || "").toLowerCase().includes(ql));
  }

  function renderSubModules() {
    const mods = kb.modules || [];
    const cur = mods.find((m) => m.id === st.modId) || mods[0];
    const done = st.masteredMods.has(cur.id);
    const modArchs = (kb.archetypes || []).filter((a) => a.ch === cur.id);
    const svgs = (cur.diagrams || []).map((k) => kb.rdkitSvgs?.[k]).filter(Boolean);
    return `
      <div class="c100-split om-split">
        <aside class="c100-side om-side">
          ${mods.map((m) => {
            const isM = st.masteredMods.has(m.id);
            return `<button type="button" class="c100-ch-btn ${m.id === cur.id ? "is-active" : ""}" data-om-mod="${esc(m.id)}">
              <div class="c100-ch-top"><span class="c100-dot is-organic" style="${isM ? "background:#16a34a" : ""}"></span><b>Ch ${esc(m.num)}</b><span>${esc(m.title.split("(")[0].trim())}</span>${isM ? `<span style="margin-left:auto;color:#16a34a;font-weight:900">✓</span>` : ""}</div>
              <div class="c100-ch-meta">${esc(m.counts)}</div>
            </button>`;
          }).join("")}
        </aside>
        <div class="om-detail">
          <section class="c100-box">
            <div class="c100-ch-head">
              <div>
                <span class="c100-badge is-organic">Ch ${esc(cur.num)} · ${esc(cur.hb)}</span>
                <span class="c100-badge">${esc(cur.counts)}</span>
                <h2>${esc(cur.title)}</h2>
                <p class="c100-muted" style="margin:0">${esc(cur.focus)}</p>
              </div>
              <div class="c100-ch-actions">
                <button type="button" class="c100-btn ${done ? "" : "is-primary"}" data-om-toggle-mod="${esc(cur.id)}">${done ? "✓ Mastered (Undo)" : "Mark Chapter Mastered"}</button>
                <button type="button" class="c100-btn" data-om-open-study="${esc(cur.hb)}">Open ${esc(cur.hb)} Study →</button>
              </div>
            </div>
            ${svgs.length ? `<div class="om-svg-strip">${svgs.map((s) => `<div class="om-svg-card">${s}</div>`).join("")}</div>` : ""}
          </section>

          <section class="c100-box">
            <h3>🎯 Complete Problem Archetypes Tested (L1 + L2)</h3>
            <ul class="om-ul">${(cur.archetypes || []).map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </section>

          <section class="c100-box is-rev">
            <h3>🧠 Full-Depth Solving Rules, Algorithms &amp; Formulas</h3>
            <div class="om-algo-list">${(cur.algorithms || []).map((a, i) => `<div class="om-algo-item"><span class="om-num">${i + 1}</span><div>${esc(a)}</div></div>`).join("")}</div>
          </section>

          <section class="c100-box is-tricks">
            <h3>⚠️ Exceptions, Edge Cases &amp; Classic Traps (${(cur.traps || []).length})</h3>
            <ul class="om-ul om-trap-ul">${(cur.traps || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </section>

          ${modArchs.length ? `
          <section class="c100-box">
            <h3>📝 Worked Solving Archetypes for Ch ${esc(cur.num)} (${modArchs.length})</h3>
            ${modArchs.map((a, idx) => renderArchCard(a, `${cur.id}__${idx}`)).join("")}
          </section>` : ""}
        </div>
      </div>`;
  }

  function renderArchCard(a, key) {
    const open = st.openArch.has(key);
    const done = st.masteredArch.has(key);
    const svg = a.svg ? kb.rdkitSvgs?.[a.svg] || "" : "";
    return `<article class="om-arch ${done ? "is-done" : ""}">
      <div class="om-arch-head">
        <div>
          <span class="c100-badge ${a.lvl === "L2" ? "is-inorganic" : "is-physical"}">${esc(a.lvl)}</span>
          <span class="c100-badge is-organic">${esc((kb.modules.find((m) => m.id === a.ch)?.num || a.ch))}</span>
          <strong>${esc(a.title)}</strong>
        </div>
        <div class="om-arch-btns">
          <button type="button" class="c100-pill ${done ? "is-on" : ""}" data-om-toggle-arch="${esc(key)}">${done ? "✓ Got It" : "Mark Solved"}</button>
          <button type="button" class="c100-pill" data-om-reveal="${esc(key)}">${open ? "Hide Solution" : "Reveal Solution"}</button>
        </div>
      </div>
      <p class="om-arch-q">${esc(a.q)}</p>
      ${open ? `<div class="om-arch-sol">
        ${svg ? `<div class="om-svg-card om-svg-inline">${svg}</div>` : ""}
        <ol>${(a.steps || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <div class="om-arch-ans"><b>Answer:</b> ${esc(a.ans)}</div>
        <div class="om-arch-trap"><b>#1 Trap:</b> ${esc(a.trap)}</div>
      </div>` : ""}
    </article>`;
  }

  function renderSubArchetypes() {
    const all = (kb.archetypes || []).map((a, i) => ({ a, key: `${a.ch}__${(kb.archetypes.slice(0, i).filter((x) => x.ch === a.ch)).length}` }));
    const cats = ["All", "L1", "L2", ...kb.modules.map((m) => m.id)];
    const list = all.filter(({ a }) => {
      if (st.cat === "L1" || st.cat === "L2") { if (a.lvl !== st.cat) return false; }
      else if (st.cat !== "All" && a.ch !== st.cat) return false;
      return filterMatch(a, st.q, ["title", "q", "ans", "trap"]);
    });
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">
          ${["All", "L1", "L2"].map((c) => `<button type="button" class="c100-pill ${st.cat === c ? "is-on" : ""}" data-om-cat="${c}">${c}</button>`).join("")}
          <select id="omModFilter" class="toc-select" aria-label="Filter by chapter">
            <option value="All">All 19 Modules</option>
            ${kb.modules.map((m) => `<option value="${esc(m.id)}" ${st.cat === m.id ? "selected" : ""}>Ch ${esc(m.num)} · ${esc(m.title.split("(")[0].trim())}</option>`).join("")}
          </select>
        </div>
        <input type="search" id="omSearch" class="c100-search" placeholder="Search 76 worked archetypes…" value="${esc(st.q)}" />
      </div>
      <div class="c100-muted" style="margin-bottom:8px;font-size:12px">Showing <b>${list.length}</b> of ${all.length} worked solving archetypes · Solved: <b>${st.masteredArch.size}/${all.length}</b></div>
      ${list.map(({ a, key }) => renderArchCard(a, key)).join("") || `<div class="c100-box c100-muted">No archetypes match your filter.</div>`}`;
  }

  function renderSubReagents() {
    const cats = ["All", ...Array.from(new Set((kb.reagents || []).map((r) => r.cat)))];
    const list = (kb.reagents || []).filter((r) => (st.cat === "All" || r.cat === st.cat) && filterMatch(r, st.q, ["cat", "reagent", "targets", "stereo", "spares", "trap"]));
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">${cats.map((c) => `<button type="button" class="c100-pill ${st.cat === c ? "is-on" : ""}" data-om-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <input type="search" id="omSearch" class="c100-search" placeholder="Search 62 reagents…" value="${esc(st.q)}" />
      </div>
      <section class="c100-box"><div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Class</th><th>Reagent &amp; Conditions</th><th>Targets / Transforms</th><th>Stereo / Mechanism</th><th>Spares</th><th>#1 Trap</th></tr></thead><tbody>
        ${list.map((r) => `<tr><td><span class="c100-badge is-organic">${esc(r.cat)}</span></td><td><b>${esc(r.reagent)}</b></td><td>${esc(r.targets)}</td><td>${esc(r.stereo || "—")}</td><td>${esc(r.spares || "—")}</td><td class="c100-trap-td">${esc(r.trap)}</td></tr>`).join("")}
      </tbody></table></div></section>`;
  }

  function renderSubNamed() {
    const cats = ["All", ...Array.from(new Set((kb.namedReactions || []).map((r) => r.cat)))];
    const list = (kb.namedReactions || []).filter((r) => (st.cat === "All" || r.cat === st.cat) && filterMatch(r, st.q, ["cat", "name", "eq", "mech", "trap"]));
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">${cats.map((c) => `<button type="button" class="c100-pill ${st.cat === c ? "is-on" : ""}" data-om-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <input type="search" id="omSearch" class="c100-search" placeholder="Search 71 named reactions…" value="${esc(st.q)}" />
      </div>
      <section class="c100-box"><div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Group</th><th>Named Reaction</th><th>Equation</th><th>Mechanism / RDS</th><th>#1 Exam Trap</th></tr></thead><tbody>
        ${list.map((r) => `<tr><td><span class="c100-badge is-organic">${esc(r.cat)}</span></td><td><b>${esc(r.name)}</b></td><td>${esc(r.eq)}</td><td>${esc(r.mech)}</td><td class="c100-trap-td">${esc(r.trap)}</td></tr>`).join("")}
      </tbody></table></div></section>`;
  }

  function renderSubOrders() {
    const cats = ["All", ...Array.from(new Set((kb.orders || []).map((o) => o.cat)))];
    const list = (kb.orders || []).filter((o) => (st.cat === "All" || o.cat === st.cat) && filterMatch(o, st.q, ["cat", "title", "order", "note"]));
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">${cats.map((c) => `<button type="button" class="c100-pill ${st.cat === c ? "is-on" : ""}" data-om-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <input type="search" id="omSearch" class="c100-search" placeholder="Search 34 orders & pKa tables…" value="${esc(st.q)}" />
      </div>
      <div class="c100-order-grid">
        ${list.map((o) => `<div class="c100-order-card"><span class="c100-badge is-organic">${esc(o.cat)}</span><strong>${esc(o.title)}</strong><div class="c100-chain">${esc(o.order)}</div><p>${esc(o.note)}</p></div>`).join("")}
      </div>`;
  }

  function renderSubMatrix40() {
    const M = kb.matrix40;
    const sel = st.matSel;
    let info = `<div class="c100-muted">Tap any cell to test your SN/E/NR prediction (1–6) and view the exact mechanistic rationale!</div>`;
    if (sel) {
      const r = M.rows[sel[0]], cell = r.cells[sel[1]];
      const g = st.matGuesses[`${sel[0]}-${sel[1]}`];
      info = `<div class="om-mat-explain">
        <div><b>${esc(r.code)}: ${esc(r.sub)}</b> &nbsp;+&nbsp; <b>${esc(M.reagents[sel[1]])}</b></div>
        <div class="c100-pills" style="margin:8px 0">
          ${Object.entries(M.legend).map(([k, v]) => `<button type="button" class="c100-pill ${g === k ? "is-on" : ""}" data-om-mat-guess="${k}">${k}: ${esc(v)}</button>`).join("")}
        </div>
        ${(g || st.matRevealed) ? `<div class="${g === cell[0] ? "om-ok" : g ? "om-bad" : "om-note"}"><b>Answer: ${esc(cell[0])} (${esc(M.legend[cell[0]])})</b>${g ? (g === cell[0] ? " — Spot on!" : ` — You picked ${g}.`) : ""}<br/>${esc(cell[1])}</div>` : `<div class="c100-muted">Pick a number (1–6) above to check!</div>`}
      </div>`;
    }
    return `
      <section class="c100-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <h3 style="margin:0">⚡ ${esc(M.title)}</h3>
          <button type="button" class="c100-btn ${st.matRevealed ? "is-primary" : ""}" data-om-mat-reveal="1">${st.matRevealed ? "Hide All Answers" : "Reveal All 40 Answers"}</button>
        </div>
        <p class="c100-muted" style="margin:0 0 8px;font-size:11.8px">${Object.entries(M.legend).map(([k, v]) => `<b>${k}</b>=${esc(v)}`).join(" · ")}</p>
        ${info}
        <div class="c100-table-wrap" style="margin-top:10px"><table class="c100-table om-mat-table"><thead><tr><th>Substrate</th>${M.reagents.map((rg) => `<th>${esc(rg)}</th>`).join("")}</tr></thead><tbody>
          ${M.rows.map((r, ri) => `<tr><td><b>${esc(r.code)}.</b> ${esc(r.sub)}</td>${r.cells.map(([code], ci) => {
            const k = `${ri}-${ci}`, g = st.matGuesses[k];
            const isSel = sel && sel[0] === ri && sel[1] === ci;
            const show = st.matRevealed || g;
            const cls = isSel ? "is-sel" : g ? (g === code ? "is-right" : "is-wrong") : "";
            return `<td><button type="button" class="om-cell ${cls}" data-om-mat="${ri},${ci}">${show ? esc(code) : "?"}</button></td>`;
          }).join("")}</tr>`).join("")}
        </tbody></table></div>
      </section>`;
  }

  function renderSubAtlases() {
    const svgKeys = Object.keys(kb.rdkitSvgs || {});
    return `
      ${svgAliphaticAtlas()}
      ${svgAromaticAtlas()}
      ${svgStereoTree()}
      <section class="c100-box">
        <h3>🧬 Interactive RDKit Vector Structure Atlas (${svgKeys.length} High-Yield Molecules)</h3>
        <div class="om-svg-grid">
          ${svgKeys.map((k) => `<div class="om-svg-card">${kb.rdkitSvgs[k]}</div>`).join("")}
        </div>
      </section>`;
  }

  function renderSubErrata() {
    const list = (kb.errata || []).filter((e) => filterMatch(e, st.q, ["loc", "printed", "real", "note"]));
    return `
      <div class="c100-toolbar-sub">
        <span class="c100-muted" style="font-size:12.5px"><b>Verified cross-checks</b> against 16e &amp; 2026 20e Solution Manual + real experimental organic chemistry (including rescued diagram gems!).</span>
        <input type="search" id="omSearch" class="c100-search" placeholder="Filter errata…" value="${esc(st.q)}" />
      </div>
      <section class="c100-box"><div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Chapter / Q#</th><th>Printed Key / OCR Appearance</th><th>Real Chemistry / Visual Verification</th><th>Note</th></tr></thead><tbody>
        ${list.map((e) => `<tr><td><b>${esc(e.loc)}</b></td><td class="c100-trap-td">${esc(e.printed)}</td><td>${esc(e.real)}</td><td>${esc(e.note)}</td></tr>`).join("")}
      </tbody></table></div></section>`;
  }

  async function renderInto(host, hooks) {
    if (hooks) activeHooks = hooks;
    if (!host) return;
    loadProgress();
    if (!kb) {
      host.innerHTML = `<div class="c100-loading">Loading Full-Depth Organic Mastery KB (19 modules · 62 reagents · 71 named rxns · 76 archetypes · 41 RDKit SVGs)…</div>`;
      try { await ensureKb(); } catch (err) {
        host.innerHTML = `<div class="c100-box">Could not load <code>vault/organic-mastery-kb.json</code>: ${esc(err.message)}</div>`;
        return;
      }
    }
    const m = kb.meta;
    const modPct = Math.round((st.masteredMods.size / m.moduleCount) * 100);
    const SUBS = [
      ["modules", `19 Modules (Ch 1–15)`],
      ["archetypes", `Worked Archetypes (${m.archetypeCount})`],
      ["reagents", `Reagents (${m.reagentCount})`],
      ["named", `Named Rxns (${m.namedRxnCount})`],
      ["orders", `Orders & pKa (${m.orderCount})`],
      ["matrix40", `40-Cell SN/E Matrix`],
      ["atlases", `Atlases & ${m.svgCount} RDKit SVGs`],
      ["errata", `Errata & Key Traps (${m.errataCount})`],
    ];

    let body = "";
    if (st.sub === "modules") body = renderSubModules();
    else if (st.sub === "archetypes") body = renderSubArchetypes();
    else if (st.sub === "reagents") body = renderSubReagents();
    else if (st.sub === "named") body = renderSubNamed();
    else if (st.sub === "orders") body = renderSubOrders();
    else if (st.sub === "matrix40") body = renderSubMatrix40();
    else if (st.sub === "atlases") body = renderSubAtlases();
    else if (st.sub === "errata") body = renderSubErrata();

    host.innerHTML = `
      <div class="om-wrap">
        <div class="c100-box om-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <div class="c100-eyebrow" style="margin-bottom:4px">HARDCORE FULL-DEPTH ORGANIC MASTERY · 15 CHAPTERS · L1 + L2 + 20e SM AUDITED</div>
              <h2 style="margin:0 0 4px">Complete Problem-Solving Encyclopedia</h2>
              <p class="c100-muted" style="margin:0;font-size:12.5px">${m.moduleCount} chapter modules · ${m.reagentCount} reagents · ${m.namedRxnCount} named rxns · ${m.orderCount} quantitative orders/pKa · ${m.archetypeCount} worked archetypes · 40-cell SN/E matrix · ${m.svgCount} RDKit SVGs · ${m.errataCount} verified errata.</p>
            </div>
            <div class="om-prog">
              <div style="font-size:11.5px;font-weight:700">Chapters: ${st.masteredMods.size}/${m.moduleCount} (${modPct}%) · Archetypes: ${st.masteredArch.size}/${m.archetypeCount}</div>
              <div class="om-prog-bar"><i style="width:${modPct}%"></i></div>
              <div class="c100-pills" style="margin-top:6px">
                <button type="button" class="c100-btn" data-om-lab="mechdecide">SN/E Engine →</button>
                <button type="button" class="c100-btn" data-om-lab="cbrearrange">Rearrange Lab →</button>
                <button type="button" class="c100-btn" data-om-lab="stereomaster">Stereo Lab →</button>
                <button type="button" class="c100-btn" data-om-lab="eassnar">EAS/SNAr Lab →</button>
                <button type="button" class="c100-btn" data-om-lab="carbonylstudio">Carbonyl/HIO₄ →</button>
              </div>
            </div>
          </div>
        </div>

        <nav class="c100-pills om-subnav" aria-label="Organic Mastery sections">
          ${SUBS.map(([id, lbl]) => `<button type="button" class="c100-pill ${st.sub === id ? "is-on" : ""}" data-om-sub="${id}">${esc(lbl)}</button>`).join("")}
        </nav>

        <div class="om-body">${body}</div>
      </div>`;

    // Wire events
    host.querySelectorAll("[data-om-sub]").forEach((b) => b.addEventListener("click", () => {
      st.sub = b.dataset.omSub; st.cat = "All"; st.q = ""; saveProgress(); renderInto(host);
    }));
    host.querySelectorAll("[data-om-mod]").forEach((b) => b.addEventListener("click", () => {
      st.modId = b.dataset.omMod; saveProgress(); renderInto(host);
    }));
    host.querySelectorAll("[data-om-cat]").forEach((b) => b.addEventListener("click", () => {
      st.cat = b.dataset.omCat; renderInto(host);
    }));
    host.querySelectorAll("[data-om-toggle-mod]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.omToggleMod;
      if (st.masteredMods.has(id)) st.masteredMods.delete(id); else st.masteredMods.add(id);
      saveProgress(); renderInto(host);
    }));
    host.querySelectorAll("[data-om-toggle-arch]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.omToggleArch;
      if (st.masteredArch.has(k)) st.masteredArch.delete(k); else st.masteredArch.add(k);
      saveProgress(); renderInto(host);
    }));
    host.querySelectorAll("[data-om-reveal]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.omReveal;
      if (st.openArch.has(k)) st.openArch.delete(k); else st.openArch.add(k);
      renderInto(host);
    }));
    host.querySelectorAll("[data-om-lab]").forEach((b) => b.addEventListener("click", () => {
      activeHooks?.openLabInExplorer?.(b.dataset.omLab);
    }));
    host.querySelectorAll("[data-om-open-study]").forEach((b) => b.addEventListener("click", () => {
      activeHooks?.openStudyChapter?.(b.dataset.omOpenStudy);
    }));
    host.querySelectorAll("[data-om-mat]").forEach((b) => b.addEventListener("click", () => {
      const [ri, ci] = b.dataset.omMat.split(",").map(Number);
      st.matSel = [ri, ci]; renderInto(host);
    }));
    host.querySelectorAll("[data-om-mat-guess]").forEach((b) => b.addEventListener("click", () => {
      if (st.matSel) st.matGuesses[`${st.matSel[0]}-${st.matSel[1]}`] = b.dataset.omMatGuess;
      renderInto(host);
    }));
    host.querySelector("[data-om-mat-reveal]")?.addEventListener("click", () => {
      st.matRevealed = !st.matRevealed; renderInto(host);
    });
    const mf = host.querySelector("#omModFilter");
    if (mf) mf.addEventListener("change", () => { st.cat = mf.value; renderInto(host); });
    const inp = host.querySelector("#omSearch");
    if (inp) inp.addEventListener("input", () => {
      st.q = inp.value;
      const pos = inp.selectionStart;
      renderInto(host).then(() => {
        const nx = host.querySelector("#omSearch");
        if (nx) { nx.focus(); try { nx.setSelectionRange(pos, pos); } catch {} }
      });
    });
  }

  window.JEE_ORGANIC_MASTERY = {
    renderInto,
    ensureKb,
    svgAliphaticAtlas,
    svgAromaticAtlas,
    svgStereoTree,
  };
})();
