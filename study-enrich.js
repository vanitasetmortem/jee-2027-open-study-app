/* Unified Study Enrichment (study-enrich.js)
 * Merges ALL Physics, Chemistry & Maths Drive notes, formulas, inline SVG diagrams,
 * reference tables, experiments, shortcuts & NTA traps DIRECTLY into Study chapters
 * (P1–P27, C1–C26, M1–M21) — zero extra tabs, zero extra subtabs, one place for everything.
 */
(() => {
  const cache = { phy: null, chem: null, math: null, chemVault: null, omKb: null };
  const inflight = {};

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function texOnly(tex, displayMode = false) {
    if (!tex) return "";
    if (!window.katex) return esc(tex);
    try {
      return window.katex.renderToString(String(tex), { throwOnError: false, strict: false, displayMode });
    } catch {
      return esc(tex);
    }
  }

  function richMath(text) {
    if (text == null) return "";
    return String(text).split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map((part) => {
      if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
        return texOnly(part.slice(2, -2));
      }
      if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        return texOnly(part.slice(1, -1));
      }
      return esc(part)
        .replace(/&lt;(\/?)(strong|b|em|i|code|br|small)&gt;/gi, "<$1$2>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  function loadJson(subj) {
    if (cache[subj]) return Promise.resolve(cache[subj]);
    if (!inflight[subj]) {
      const file = `./data/${subj}-hq-reference.json`;
      inflight[subj] = fetch(file)
        .then((r) => (r.ok ? r.json() : {}))
        .then((d) => { cache[subj] = d; return d; })
        .catch(() => { cache[subj] = {}; return {}; });
    }
    return inflight[subj];
  }

  function loadChemExtra(key, url) {
    if (cache[key]) return Promise.resolve(cache[key]);
    if (!inflight[key]) {
      inflight[key] = fetch(url)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { cache[key] = d; return d; })
        .catch(() => { cache[key] = null; return null; });
    }
    return inflight[key];
  }

  function tbl(title, headers, rowsHtml, subtitle = "") {
    if (!rowsHtml) return "";
    return `<div class="c100-box" style="margin-top:12px">`
      + `<h3 style="margin:0 0 6px">${title}</h3>`
      + (subtitle ? `<p class="c100-muted" style="margin:0 0 8px">${subtitle}</p>` : "")
      + `<div class="c100-table-wrap"><table class="c100-table">`
      + `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`
      + `<tbody>${rowsHtml}</tbody>`
      + `</table></div></div>`;
  }

  const tick = (v) => (v ? `<span style="color:#16a34a;font-weight:800">✓</span>` : `<span style="color:var(--ink-muted)">✗</span>`);

  function svgElectrochemicalSeries() {
    const items = [
      ["Li⁺ / Li", -3.05, "red", "Strongest Reducing Agent (aq)"],
      ["K⁺ / K", -2.93, "red", ""],
      ["Na⁺ / Na", -2.71, "red", ""],
      ["Mg²⁺ / Mg", -2.37, "red", ""],
      ["Al³⁺ / Al", -1.66, "red", ""],
      ["Zn²⁺ / Zn", -0.76, "warn", "Displaces H₂ from acids"],
      ["Fe²⁺ / Fe", -0.44, "warn", ""],
      ["2H⁺ / H₂", 0.00, "mid", "SHE Reference = 0.00 V"],
      ["Cu²⁺ / Cu", 0.34, "blue", "Does NOT displace H₂!"],
      ["I₂ / 2I⁻", 0.54, "blue", ""],
      ["Fe³⁺ / Fe²⁺", 0.77, "blue", ""],
      ["Ag⁺ / Ag", 0.80, "blue", ""],
      ["Br₂ / 2Br⁻", 1.09, "ox", ""],
      ["Cr₂O₇²⁻ / Cr³⁺", 1.33, "ox", "Acidic"],
      ["Cl₂ / 2Cl⁻", 1.36, "ox", ""],
      ["MnO₄⁻ / Mn²⁺", 1.51, "ox", "Acidic (n = 5)"],
      ["F₂ / 2F⁻", 2.87, "ox", "Strongest Oxidising Agent!"],
    ];
    const w = 900, rowH = 26, top = 56, h = top + items.length * rowH + 24;
    const x0 = 205, x1 = 625;
    const px = (v) => x0 + ((v + 3.2) / 6.2) * (x1 - x0);
    const zX = px(0);
    const cols = { red: "#15803d", warn: "#0f766e", mid: "#64748b", blue: "#0284c7", ox: "#be123c" };
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>Electrochemical Series — Standard Reduction Potentials E° (298 K)</strong>
        <span class="c100-muted">E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> &nbsp;|&nbsp; ΔG° = −nFE°</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Electrochemical series ladder">
        <line x1="${zX}" y1="44" x2="${zX}" y2="${h - 14}" stroke="var(--ink-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="${zX}" y="38" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--ink-muted)">0.00 V (H⁺/H₂)</text>
        <text x="${zX - 18}" y="18" text-anchor="end" font-size="10.2" font-weight="700" fill="#15803d">← Better Reducing Agents (oxidised easily)</text>
        <text x="${zX + 18}" y="18" text-anchor="start" font-size="10.2" font-weight="700" fill="#be123c">Better Oxidising Agents (reduced easily) →</text>
        ${items.map(([lbl, val, grp, note], i) => {
          const y = top + i * rowH;
          const x = px(val);
          const bx = Math.min(x, zX), bw = Math.max(3, Math.abs(x - zX));
          const c = cols[grp];
          return `<g>
            <text x="128" y="${y + 13}" text-anchor="end" font-size="11.2" font-weight="700" fill="var(--ink)">${esc(lbl)}</text>
            <rect x="${bx}" y="${y + 4}" width="${bw}" height="12" rx="3" fill="${c}" opacity="0.88"/>
            <text x="${val < 0 ? x - 7 : x + 7}" y="${y + 13.5}" text-anchor="${val < 0 ? "end" : "start"}" font-size="10" font-weight="700" fill="${c}">${val > 0 ? "+" : ""}${val.toFixed(2)} V</text>
            ${note ? `<text x="688" y="${y + 13.5}" font-size="10.5" font-weight="600" fill="var(--ink-secondary)">${esc(note)}</text>` : ""}
          </g>`;
        }).join("")}
      </svg>
    </div>`;
  }

  function svgSpectrochemicalSeries() {
    const ligs = [
      ["I⁻", "#b91c1c", "WFL"], ["Br⁻", "#c2410c", "WFL"], ["SCN⁻", "#c2410c", "WFL"],
      ["Cl⁻", "#d97706", "WFL"], ["S²⁻", "#d97706", "WFL"], ["F⁻", "#ca8a04", "WFL"],
      ["OH⁻", "#65a30d", "WFL"], ["C₂O₄²⁻", "#16a34a", "Mid*"], ["H₂O", "#0d9488", "Mid*"],
      ["NCS⁻", "#0891b2", "Border"], ["EDTA⁴⁻", "#0284c7", "SFL"], ["NH₃", "#2563eb", "SFL*"],
      ["en", "#4f46e5", "SFL"], ["CN⁻", "#7c3aed", "SFL"], ["CO", "#9333ea", "π-acc"],
    ];
    const w = 820, h = 190;
    const cw = (w - 40) / ligs.length;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>Spectrochemical Series (Δ<sub>o</sub> Field Strength) &amp; Colour Wheel Rule</strong>
        <span class="c100-muted">*H₂O/C₂O₄²⁻ act strong for Co³⁺ (d⁶ → low spin!); NH₃ acts weak for Fe²⁺/Mn²⁺!</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Spectrochemical series ligand strength">
        <defs>
          <linearGradient id="specGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stop-color="#ef4444"/><stop offset="45%" stop-color="#eab308"/>
            <stop offset="70%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#9333ea"/>
          </linearGradient>
        </defs>
        <rect x="20" y="34" width="${w - 40}" height="10" rx="5" fill="url(#specGrad)"/>
        <text x="20" y="24" font-size="10.8" font-weight="700" fill="#dc2626">WEAK FIELD (π-donor · Δ₀ &lt; P · High Spin · Red Shift)</text>
        <text x="${w - 20}" y="24" text-anchor="end" font-size="10.8" font-weight="700" fill="#7c3aed">STRONG FIELD (π-acceptor · Δ₀ &gt; P · Low Spin · Blue Shift) →</text>
        ${ligs.map(([lbl, col, tag], i) => {
          const x = 20 + i * cw + cw / 2;
          return `<g>
            <rect x="${x - cw * 0.42}" y="54" width="${cw * 0.84}" height="34" rx="7" fill="${col}" opacity="0.14" stroke="${col}" stroke-width="1.3"/>
            <text x="${x}" y="72" text-anchor="middle" font-size="10.4" font-weight="800" fill="${col}">${lbl}</text>
            <text x="${x}" y="83" text-anchor="middle" font-size="7.8" font-weight="700" fill="var(--ink-muted)">${tag}</text>
          </g>`;
        }).join("")}
        <rect x="20" y="106" width="380" height="66" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="34" y="126" font-size="11" font-weight="800" fill="var(--ink)">Donor Type Trap:</text>
        <text x="34" y="143" font-size="10.4" fill="var(--ink-secondary)">Halides/O (weak) → N (mid/strong) → C (strongest, CN⁻ &amp; CO)</text>
        <text x="34" y="160" font-size="10.2" font-weight="700" fill="var(--accent)">Δₜ ≈ (4/9) Δ₀  →  Tetrahedral complexes are ALWAYS High Spin!</text>
        <rect x="416" y="106" width="384" height="66" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="430" y="126" font-size="11" font-weight="800" fill="var(--ink)">Absorbed → Seen (Complementary Colours):</text>
        <text x="430" y="144" font-size="10.5" fill="var(--ink-secondary)">Violet ↔ Yellow  ·  Blue ↔ Orange  ·  Red ↔ Green</text>
        <text x="430" y="160" font-size="10.2" fill="var(--ink-muted)">Stronger ligand ⇒ larger Δ₀ ⇒ shorter λ absorbed (shifts V←R)</text>
      </svg>
    </div>`;
  }

  function svgOrganicFlowchart() {
    const nodes = [
      { id: "R-H", sub: "Alkane", x: 75, y: 72, c: "#64748b" },
      { id: "R-X", sub: "Alkyl Halide", x: 255, y: 72, c: "#0284c7" },
      { id: "R-OH", sub: "Alcohol", x: 455, y: 72, c: "#0f766e" },
      { id: "R-CHO / RCOR", sub: "Carbonyl", x: 665, y: 72, c: "#b45309" },
      { id: "R-COOH", sub: "Acid", x: 845, y: 72, c: "#be123c" },
      { id: "C=C", sub: "Alkene", x: 255, y: 185, c: "#15803d" },
      { id: "C≡C", sub: "Alkyne", x: 75, y: 185, c: "#15803d" },
      { id: "R-CN", sub: "Nitrile", x: 455, y: 185, c: "#6d28d9" },
      { id: "R-NH₂", sub: "1° Amine", x: 665, y: 185, c: "#6d28d9" },
      { id: "ArN₂⁺Cl⁻", sub: "Diazonium", x: 845, y: 185, c: "#be123c" },
    ];
    const arrows = [
      [130, 72, 198, 72, "X₂/hν"],
      [312, 72, 398, 72, "aq. KOH"],
      [512, 72, 595, 72, "PCC / Cu"],
      [735, 72, 788, 72, "KMnO₄"],
      [255, 100, 255, 155, "alc. KOH"],
      [130, 185, 198, 185, "Lindlar"],
      [455, 100, 310, 165, "H₂SO₄/Δ"],
      [312, 92, 405, 168, "KCN"],
      [512, 185, 608, 185, "LiAlH₄/H₂"],
      [512, 168, 795, 92, "H₃O⁺"],
      [722, 185, 788, 185, "NaNO₂/HCl"],
      [722, 86, 610, 162, "Red. Am."],
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>Master Organic Conversion Map (Step-Up, Step-Down &amp; Functional Group Interconversion)</strong>
        <span class="c100-muted">KCN = +1C step-up · Hofmann/Decarboxylation = −1C step-down!</span>
      </div>
      <svg viewBox="0 0 925 250" class="c100-chart-svg" role="img" aria-label="Organic synthesis conversion roadmap">
        <defs><marker id="c100arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="var(--ink-muted)"/></marker></defs>
        ${arrows.map(([x1, y1, x2, y2, lbl]) => {
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return `<g>
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink-muted)" stroke-width="1.6" marker-end="url(#c100arr)"/>
            <rect x="${mx - 28}" y="${my - 11}" width="56" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)"/>
            <text x="${mx}" y="${my + 0.5}" text-anchor="middle" font-size="8.7" font-weight="700" fill="var(--accent)">${esc(lbl)}</text>
          </g>`;
        }).join("")}
        ${nodes.map((n) => `<g>
          <rect x="${n.x - 56}" y="${n.y - 24}" width="112" height="48" rx="10" fill="var(--bg-elevated)" stroke="${n.c}" stroke-width="2.1"/>
          <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-size="11.4" font-weight="800" fill="${n.c}">${esc(n.id)}</text>
          <text x="${n.x}" y="${n.y + 14}" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink-muted)">${esc(n.sub)}</text>
        </g>`).join("")}
        <text x="462" y="236" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--ink-secondary)">Acidic Strength: HI &gt; HBr &gt; HCl &gt; RSO₃H &gt; Picric &gt; HCOOH &gt; PhCOOH &gt; HF &gt; RCOOH &gt; H₂CO₃ &gt; PhOH &gt; H₂O &gt; ROH &gt; RC≡CH &gt; NH₃</text>
      </svg>
    </div>`;
  }

  function svgPhysicalGraphAtlas() {
    const graphs = [
      { t: "0th Order: [A] vs t", f: "Slope = −k · t₁/₂ = [A]₀/2k", path: "M22 22 L152 92", col: "#0284c7", xl: "t", yl: "[A]" },
      { t: "1st Order: ln[A] vs t", f: "Slope = −k · t₁/₂ = 0.693/k", path: "M22 24 L152 88", col: "#0f766e", xl: "t", yl: "ln[A]" },
      { t: "2nd Order: 1/[A] vs t", f: "Slope = +k · t₁/₂ = 1/(k[A]₀)", path: "M22 86 L152 22", col: "#6d28d9", xl: "t", yl: "1/[A]" },
      { t: "Arrhenius: ln k vs 1/T", f: "Slope = −Eₐ/R · Int = ln A", path: "M22 22 L152 90", col: "#be123c", xl: "1/T", yl: "ln k" },
      { t: "Raoult: +ve Deviation", f: "A–B weaker (EtOH+H₂O)", path: "M22 82 Q88 30 152 26", col: "#c8643a", dash: "M22 82 L152 26", xl: "x_A", yl: "P" },
      { t: "Raoult: −ve Deviation", f: "A–B stronger (CHCl₃+Me₂CO)", path: "M22 82 Q88 78 152 26", col: "#0284c7", dash: "M22 82 L152 26", xl: "x_A", yl: "P" },
      { t: "Λ_m vs √C (Strong/Weak)", f: "Weak curves steeply ↑", path: "M28 24 Q42 72 150 82", col: "#be123c", dash: "M22 30 L150 48", xl: "√C", yl: "Λ_m" },
      { t: "Weak Acid Titration", f: "Buffer at pH = pKₐ (½Vₑq)", path: "M22 86 C62 82 72 78 88 52 C104 26 118 22 152 20", col: "#15803d", xl: "V_OH", yl: "pH" },
      { t: "Radial Prob. 2s (1 node)", f: "Nodes = n − l − 1", path: "M22 92 Q36 52 50 92 Q86 14 152 92", col: "#6d28d9", xl: "r", yl: "4πr²R²" },
      { t: "Maxwell–Boltzmann (T↑)", f: "v_mp < v_avg < v_rms", path: "M22 92 Q52 16 96 68 T152 92", col: "#b45309", dash: "M22 92 Q74 44 114 74 T152 92", xl: "v", yl: "f(v)" },
      { t: "PV: Adiabatic vs Iso.", f: "|slope_ad| = γ |slope_iso|", path: "M26 22 Q54 78 148 90", col: "#be123c", dash: "M26 28 Q74 68 148 76", xl: "V", yl: "P" },
      { t: "Nernst: E_cell vs log Q", f: "Slope = −0.0591 / n (298K)", path: "M22 24 L152 84", col: "#0284c7", xl: "log Q", yl: "E" },
    ];
    return `<div class="c100-graph-grid">
      ${graphs.map((g) => `<div class="c100-graph-card">
        <div class="c100-graph-t">${esc(g.t)}</div>
        <svg viewBox="0 0 170 108" class="c100-mini-svg" role="img" aria-label="${esc(g.t)}">
          <line x1="18" y1="94" x2="160" y2="94" stroke="var(--ink-muted)" stroke-width="1.3"/>
          <line x1="18" y1="94" x2="18" y2="12" stroke="var(--ink-muted)" stroke-width="1.3"/>
          ${g.dash ? `<path d="${g.dash}" fill="none" stroke="var(--ink-muted)" stroke-width="1.6" stroke-dasharray="4 3"/>` : ""}
          <path d="${g.path}" fill="none" stroke="${g.col}" stroke-width="2.5" stroke-linecap="round"/>
          <text x="160" y="105" text-anchor="end" font-size="9" font-weight="700" fill="var(--ink-muted)">${esc(g.xl)}</text>
          <text x="23" y="16" font-size="9" font-weight="700" fill="var(--ink-muted)">${esc(g.yl)}</text>
        </svg>
        <div class="c100-graph-f">${esc(g.f)}</div>
      </div>`).join("")}
    </div>`;
  }

  function svgHeatingTimeline() {
    const rows = [
      { name: "CuSO₄·5H₂O", steps: [["25°", "#2563eb", "Blue"], ["100°", "#93c5fd", "CuSO₄·H₂O"], ["220°", "#e2e8f0", "White"], ["750°", "#1e293b", "CuO+SO₃"], [">800°", "#334155", "SO₂+O₂"], ["1100°", "#b91c1c", "Cu₂O Red"]] },
      { name: "FeSO₄·7H₂O", steps: [["25°", "#4ade80", "Green"], ["300°", "#e2e8f0", "White"], ["600°+", "#991b1b", "Fe₂O₃+SO₂+SO₃"]] },
      { name: "CaSO₄·2H₂O", steps: [["25°", "#e2e8f0", "Gypsum"], ["120–150°", "#f8fafc", "POP (½H₂O)"], [">200°", "#cbd5e1", "Dead Burnt"], ["1100°", "#94a3b8", "CaO+SO₃"]] },
      { name: "CoCl₂·6H₂O", steps: [["25°", "#f472b6", "Pink"], ["50°", "#60a5fa", "4H₂O Blue"], ["58°", "#7c3aed", "2H₂O Violet"], ["140°", "#1d4ed8", "Anhy. Blue"]] },
      { name: "(NH₄)₂Cr₂O₇", steps: [["25°", "#f97316", "Orange"], ["185°+", "#15803d", "Cr₂O₃ Green + N₂↑"]] },
      { name: "H₃BO₃", steps: [["25°", "#e2e8f0", "Boric"], ["100°", "#cbd5e1", "HBO₂"], ["140°", "#94a3b8", "H₂B₄O₇"], ["Red hot", "#64748b", "B₂O₃"]] },
    ];
    const w = 820, h = 232;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🌡️ Heating Effects — Colour &amp; Temperature Visual Timeline</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="heating">Open Live Crucible Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Thermal decomposition colour changes by temperature">
        ${rows.map((r, ri) => {
          const y = 14 + ri * 35;
          const xStart = 128, avail = w - xStart - 16;
          const sw = avail / r.steps.length;
          return `<g>
            <text x="${xStart - 10}" y="${y + 18}" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--ink)">${r.name}</text>
            ${r.steps.map(([t, col, lbl], si) => {
              const x = xStart + si * sw;
              const isDark = ["#2563eb", "#1e293b", "#334155", "#b91c1c", "#991b1b", "#7c3aed", "#1d4ed8", "#15803d", "#64748b", "#f97316"].includes(col);
              const txtCol = isDark ? "#ffffff" : "#0f172a";
              return `<g>
                <rect x="${x + 2}" y="${y}" width="${sw - 4}" height="26" rx="6" fill="${col}" stroke="var(--border-strong)" stroke-width="0.9"/>
                <text x="${x + sw / 2}" y="${y + 11.5}" text-anchor="middle" font-size="8.4" font-weight="800" fill="${txtCol}" opacity="0.92">${t}</text>
                <text x="${x + sw / 2}" y="${y + 21.5}" text-anchor="middle" font-size="8.6" font-weight="700" fill="${txtCol}">${lbl}</text>
              </g>`;
            }).join("")}
          </g>`;
        }).join("")}
      </svg>
    </div>`;
  }

  function svgSaltFlowTree() {
    const grps = [
      { g: "Grp I", rg: "dil. HCl", col: "#f1f5f9", str: "#64748b", ions: "Pb²⁺ · Hg₂²⁺ · Ag⁺", tip: "PbCl₂ hot sol." },
      { g: "Grp II", rg: "H₂S + HCl", col: "#facc15", str: "#a16207", ions: "Cu²⁺ · Cd²⁺(Y) · Bi³⁺", tip: "Low [S²⁻]" },
      { g: "Grp III", rg: "NH₄OH/Cl", col: "#b45309", str: "#78350f", ions: "Fe³⁺(Br) · Cr³⁺(G) · Al³⁺", tip: "Prussian Blue" },
      { g: "Grp IV", rg: "H₂S + NH₄OH", col: "#f472b6", str: "#be185d", ions: "Mn²⁺(Pk) · Zn²⁺(W) · Ni/Co", tip: "Ni–DMG Rosy" },
      { g: "Grp V", rg: "(NH₄)₂CO₃", col: "#e2e8f0", str: "#475569", ions: "Ba²⁺ · Sr²⁺ · Ca²⁺", tip: "BaCrO₄ insol." },
    ];
    const w = 820, h = 195;
    const cw = (w - 32) / grps.length;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🎨 Cation Group 0–VI Sequential Reagent Tree &amp; Precipitate Colours</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="saltanalysis">Open Salt &amp; Flame Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Cation salt analysis reagent flow tree">
        <line x1="90" y1="30" x2="${w - 90}" y2="30" stroke="var(--accent)" stroke-width="2.4" stroke-dasharray="5 4"/>
        ${grps.map((gr, i) => {
          const x = 16 + i * cw + cw / 2;
          return `<g>
            <circle cx="${x}" cy="30" r="14" fill="var(--accent)"/>
            <text x="${x}" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${i + 1}</text>
            <line x1="${x}" y1="44" x2="${x}" y2="62" stroke="var(--accent)" stroke-width="1.8"/>
            <rect x="${x - cw * 0.44}" y="62" width="${cw * 0.88}" height="106" rx="11" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            <text x="${x}" y="80" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ink)">${gr.g}</text>
            <text x="${x}" y="94" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--accent)">${gr.rg}</text>
            <circle cx="${x}" cy="116" r="13" fill="${gr.col}" stroke="${gr.str}" stroke-width="2"/>
            <text x="${x}" y="142" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--ink-secondary)">${gr.ions}</text>
            <text x="${x}" y="157" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--chem)">${gr.tip}</text>
          </g>`;
        }).join("")}
        <text x="${w / 2}" y="185" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--ink-muted)">Grp 0: NH₄⁺ (NaOH/Nessler's brown)  ·  Grp VI: Mg²⁺ (Na₂HPO₄ white / Magneson blue)  ·  K₄[Fe(CN)₆]: Fe³⁺ Blue · Cu²⁺ Brown · Zn²⁺ White</text>
      </svg>
    </div>`;
  }

  function svgOxidationLadder() {
    const w = 820, h = 190;
    const boxes = [
      { x: 24,  y: 72, title: "Alkene / R–H", sub: "C=C · benzylic", col: "#64748b" },
      { x: 220, y: 72, title: "1° / 2° Alcohol", sub: "–CH₂OH · >CHOH", col: "#0284c7" },
      { x: 424, y: 72, title: "Aldehyde / Ketone", sub: "–CHO · >C=O", col: "#d97706" },
      { x: 632, y: 72, title: "Acid / Ester", sub: "–COOH · –COOR", col: "#15803d" },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>⚡ Oxidation–Reduction Staircase &amp; Chemoselective Reagent Map</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="reductant">Open Reductant Board Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Organic oxidation and reduction reagent ladder">
        <defs>
          <marker id="oxArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="#d97706"/></marker>
          <marker id="rdArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="#16a34a"/></marker>
        </defs>
        ${boxes.map((b) => `<g>
          <rect x="${b.x}" y="${b.y}" width="160" height="52" rx="11" fill="${b.col}" opacity="0.13" stroke="${b.col}" stroke-width="1.6"/>
          <text x="${b.x + 80}" y="${b.y + 23}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">${b.title}</text>
          <text x="${b.x + 80}" y="${b.y + 40}" text-anchor="middle" font-size="9.6" font-weight="600" fill="var(--ink-secondary)">${b.sub}</text>
        </g>`).join("")}
        <line x1="184" y1="88" x2="218" y2="88" stroke="#d97706" stroke-width="2" marker-end="url(#oxArr)"/>
        <text x="201" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">SeO₂ / OsO₄</text>
        <line x1="380" y1="88" x2="422" y2="88" stroke="#d97706" stroke-width="2" marker-end="url(#oxArr)"/>
        <text x="401" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">PCC · Collins · MnO₂</text>
        <line x1="584" y1="88" x2="630" y2="88" stroke="#d97706" stroke-width="2" marker-end="url(#oxArr)"/>
        <text x="607" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">RCO₃H (BV) · Tollens</text>
        <path d="M 300 72 Q 506 8 712 72" fill="none" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#oxArr)"/>
        <text x="506" y="30" text-anchor="middle" font-size="9.4" font-weight="800" fill="#b91c1c">Strong [O]: Jones (CrO₃/H₂SO₄) · KMnO₄/H⁺ · K₂Cr₂O₇/H⁺</text>
        <path d="M 712 124 Q 506 168 300 124" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#rdArr)"/>
        <text x="506" y="160" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">LiAlH₄ / B₂H₆ (hits –COOH!)   ·   NaBH₄ stops at –CHO / >C=O only</text>
        <text x="${w / 2}" y="182" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--ink-muted)">Baeyer–Villiger Migratory Order:  –H  &gt;  3°  &gt;  2°  &gt;  –Ph  &gt;  1°  &gt;  –Me</text>
      </svg>
    </div>`;
  }

  function svgParallelKinetics() {
    const w = 820, h = 190;
    const pts = (fn) => Array.from({ length: 40 }, (_, i) => {
      const f = i / 39, t = f * 5;
      return `${(60 + f * 340).toFixed(1)},${(156 - fn(t) * 116).toFixed(1)}`;
    }).join(" ");
    const k1 = 0.6, k2 = 0.2, ke = k1 + k2;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📈 1st-Order Parallel Reaction Curves (A → B, C · k₁ : k₂ = 3 : 1)</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="parallelkin">Open Interactive Curves Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="First-order parallel reaction decay graph">
        <line x1="60" y1="156" x2="412" y2="156" stroke="var(--ink-muted)" stroke-width="1.5"/>
        <line x1="60" y1="156" x2="60" y2="30" stroke="var(--ink-muted)" stroke-width="1.5"/>
        <polyline fill="none" stroke="#2563eb" stroke-width="2.6" points="${pts((t) => Math.exp(-ke * t))}"/>
        <polyline fill="none" stroke="#16a34a" stroke-width="2.6" points="${pts((t) => (k1 / ke) * (1 - Math.exp(-ke * t)))}"/>
        <polyline fill="none" stroke="#d97706" stroke-width="2.6" points="${pts((t) => (k2 / ke) * (1 - Math.exp(-ke * t)))}"/>
        <line x1="119" y1="156" x2="119" y2="98" stroke="var(--ink-muted)" stroke-dasharray="3 3"/>
        <text x="119" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">t₁/₂</text>
        <text x="418" y="156" font-size="9.5" font-weight="800" fill="#2563eb">[A]→0</text>
        <text x="418" y="72" font-size="9.5" font-weight="800" fill="#16a34a">[B] = 75%</text>
        <text x="418" y="130" font-size="9.5" font-weight="800" fill="#d97706">[C] = 25%</text>
        <text x="24" y="96" font-size="9.5" font-weight="700" fill="var(--ink-muted)" transform="rotate(-90 24 96)">Conc./[A]₀</text>
        <rect x="500" y="34" width="298" height="122" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="518" y="60" font-size="11.2" font-weight="800" fill="var(--ink)">3 Must-Know Parallel Formulas:</text>
        <text x="518" y="84" font-size="10.8" font-weight="700" fill="#2563eb">• k<tspan font-size="7.8" dy="2.5">eff</tspan><tspan dy="-2.5"> = k₁ + k₂   ·   t₁/₂ = 0.693 / (k₁ + k₂)</tspan></text>
        <text x="518" y="106" font-size="10.8" font-weight="700" fill="#16a34a">• [B] / [C] = k₁ / k₂   (constant at ALL t!)</text>
        <text x="518" y="128" font-size="10.8" font-weight="700" fill="#d97706">• E<tspan font-size="7.8" dy="2.5">a,eff</tspan><tspan dy="-2.5"> = (k₁E₁ + k₂E₂) / (k₁ + k₂)</tspan></text>
        <text x="518" y="146" font-size="9.2" fill="var(--ink-muted)">Weighted by k₁, k₂ — NOT a plain average!</text>
      </svg>
    </div>`;
  }

  function svgErrorAndInstruments() {
    const w = 820, h = 198;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📏 Vernier / Screw Gauge &amp; Error Propagation Visual Map</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="errorbench">Open Screw Gauge Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Screw gauge zero error and percentage error propagation diagram">
        <rect x="20" y="20" width="376" height="158" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="38" y="44" font-size="11.4" font-weight="800" fill="var(--ink)">1. Zero-Error Correction Rule (NEVER Flip!)</text>
        <text x="38" y="64" font-size="10" font-weight="700" fill="var(--ink-secondary)">True Reading  =  MSR + (CSD × LC)  −  (± Zero Error)</text>
        <rect x="38" y="80" width="160" height="44" rx="8" fill="#ea580c" opacity="0.14" stroke="#ea580c" stroke-width="1.4"/>
        <text x="118" y="99" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">Positive ZE (+3 div)</text>
        <text x="118" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="var(--ink-secondary)">0 lies ahead → SUBTRACT</text>
        <rect x="214" y="80" width="164" height="44" rx="8" fill="#2563eb" opacity="0.14" stroke="#2563eb" stroke-width="1.4"/>
        <text x="296" y="99" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">Negative ZE (−4 div)</text>
        <text x="296" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="var(--ink-secondary)">0 lies behind → ADDS |ZE|</text>
        <text x="38" y="148" font-size="9.8" font-weight="700" fill="var(--ink-muted)">Vernier LC = 1 MSD − 1 VSD   ·   Screw Gauge LC = Pitch / N</text>
        <text x="38" y="165" font-size="9.4" font-weight="600" fill="var(--ink-muted)">Backlash error: turn thimble in ONE direction only!</text>

        <rect x="416" y="20" width="384" height="158" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="434" y="44" font-size="11.4" font-weight="800" fill="var(--ink)">2. Percentage Error Propagation  (Z = Aᵃ · Bᵇ / Cᶜ)</text>
        <text x="434" y="64" font-size="10.2" font-weight="800" fill="#16a34a">%ΔZ  =  |a|(%ΔA)  +  |b|(%ΔB)  +  |c|(%ΔC)</text>
        <rect x="434" y="82" width="110" height="32" rx="7" fill="#2563eb"/>
        <text x="489" y="102" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fff">Aᵃ → +|a|%ΔA</text>
        <rect x="550" y="82" width="108" height="32" rx="7" fill="#16a34a"/>
        <text x="604" y="102" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fff">Bᵇ → +|b|%ΔB</text>
        <rect x="664" y="82" width="118" height="32" rx="7" fill="#d97706"/>
        <text x="723" y="102" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fff">1/Cᶜ → +|c|%ΔC</text>
        <text x="434" y="138" font-size="9.6" font-weight="700" fill="var(--ink-secondary)">Ex: Pendulum g = 4π²L / T²  ⇒  %Δg = %ΔL + 2(%ΔT)</text>
        <text x="434" y="156" font-size="9.4" font-weight="700" fill="#dc2626">Watch the highest exponent! (r⁴ in Poiseuille, r² in Y = mgL/πr²ΔL)</text>
      </svg>
    </div>`;
  }

  function svgRollingRace() {
    const bodies = [
      { name: "Solid Sphere", beta: 0.4, frac: "2/5", bar: 100 / 1.4, col: "#16a34a", ring: "full" },
      { name: "Hollow Sphere", beta: 0.667, frac: "2/3", bar: 100 / 1.667, col: "#0284c7", ring: "thick" },
      { name: "Disc / Solid Cyl.", beta: 0.5, frac: "1/2", bar: 100 / 1.5, col: "#2563eb", ring: "full" },
      { name: "Ring / Hollow Cyl.", beta: 1.0, frac: "1", bar: 100 / 2.0, col: "#d97706", ring: "thin" },
    ].sort((a, b) => a.beta - b.beta);
    const w = 820, h = 190;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🏁 Moment of Inertia &amp; Pure Rolling Race (a = g sinθ / (1 + k²/R²))</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="rolling">Open Rolling Race Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Rolling race comparison chart for sphere, disc, hollow sphere, and ring">
        ${bodies.map((b, i) => {
          const y = 26 + i * 38;
          const bw = (b.bar / 75) * 355;
          return `<g>
            <circle cx="48" cy="${y + 12}" r="13" fill="${b.ring === "full" ? b.col : "none"}" opacity="${b.ring === "full" ? "0.24" : "1"}" stroke="${b.col}" stroke-width="${b.ring === "thin" ? 2.4 : b.ring === "thick" ? 4.2 : 2}"/>
            ${b.ring === "full" ? `<circle cx="48" cy="${y + 12}" r="2.2" fill="${b.col}"/>` : ""}
            <text x="74" y="${y + 16}" font-size="11" font-weight="800" fill="var(--ink)">#${i + 1}  ${b.name}</text>
            <text x="242" y="${y + 16}" font-size="10.2" font-weight="700" fill="var(--ink-muted)">β = ${b.frac}</text>
            <rect x="306" y="${y + 1}" width="355" height="22" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            <rect x="306" y="${y + 1}" width="${bw.toFixed(1)}" height="22" rx="6" fill="${b.col}"/>
            <text x="674" y="${y + 16}" font-size="10.2" font-weight="800" fill="${b.col}">${b.bar.toFixed(1)}% of g sinθ</text>
          </g>`;
        }).join("")}
        <text x="${w / 2}" y="182" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--ink-muted)">Independent of mass M and radius R!  ·  Minimum μ for pure rolling = β tanθ / (1 + β)   ·   Rod I: ML²/12 (CM), ML²/3 (end)</text>
      </svg>
    </div>`;
  }

  function svgThermoPV() {
    const w = 820, h = 200;
    const curve = (fn) => Array.from({ length: 36 }, (_, i) => {
      const f = i / 35;
      const V = 1 + f * 3;
      const P = fn(V);
      return `${(66 + ((V - 1) / 3) * 310).toFixed(1)},${(162 - (P / 1.1) * 124).toFixed(1)}`;
    }).join(" ");
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🔥 Thermodynamic PV Expansion Curves &amp; First-Law Sign Strip</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="pv">Open PV Work Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="PV diagram comparing isobaric, isothermal, adiabatic, and isochoric processes">
        <line x1="66" y1="162" x2="392" y2="162" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <line x1="66" y1="162" x2="66" y2="24" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <text x="58" y="34" text-anchor="end" font-size="10.2" font-weight="800" fill="var(--ink-muted)">P</text>
        <text x="394" y="176" text-anchor="end" font-size="10.2" font-weight="800" fill="var(--ink-muted)">V</text>
        <line x1="66" y1="49" x2="376" y2="49" stroke="#d97706" stroke-width="2.4"/>
        <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${curve((v) => 1 / v)}"/>
        <polyline fill="none" stroke="#dc2626" stroke-width="2.5" points="${curve((v) => Math.pow(1 / v, 1.4))}"/>
        <line x1="66" y1="49" x2="66" y2="162" stroke="#16a34a" stroke-width="3.2"/>
        <circle cx="66" cy="49" r="4.5" fill="var(--ink)"/>
        <text x="315" y="42" font-size="9.6" font-weight="800" fill="#d97706">Isobaric (P const)</text>
        <text x="304" y="114" font-size="9.6" font-weight="800" fill="#2563eb">Isothermal (T const)</text>
        <text x="234" y="150" font-size="9.6" font-weight="800" fill="#dc2626">Adiabatic (γ× steeper!)</text>
        <text x="76" y="116" font-size="9.4" font-weight="800" fill="#16a34a">Isochoric</text>

        <rect x="424" y="24" width="376" height="148" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="442" y="48" font-size="11.2" font-weight="800" fill="var(--ink)">First Law:  Q = ΔU + W   (Expansion: V₂ &gt; V₁)</text>
        <text x="442" y="74" font-size="10" font-weight="700" fill="#d97706">• Isobaric:   W = PΔV  ·  ΔU = nCᵥΔT  ·  Q = nCₚΔT</text>
        <text x="442" y="96" font-size="10" font-weight="700" fill="#2563eb">• Isothermal: ΔU = 0   ·  Q = W = nRT ln(V₂/V₁)</text>
        <text x="442" y="118" font-size="10" font-weight="700" fill="#dc2626">• Adiabatic:  Q = 0    ·  W = −ΔU = nR(T₁−T₂)/(γ−1)</text>
        <text x="442" y="140" font-size="10" font-weight="700" fill="#16a34a">• Isochoric:  W = 0    ·  Q = ΔU = nCᵥΔT</text>
        <text x="442" y="160" font-size="9.2" fill="var(--ink-muted)">Bulk Modulus:  B<tspan font-size="7.4" dy="2">iso</tspan><tspan dy="-2"> = P  ·  B</tspan><tspan font-size="7.4" dy="2">adia</tspan><tspan dy="-2"> = γP  (CW loop ⇒ W &gt; 0!)</tspan></text>
      </svg>
    </div>`;
  }

  function svgOpticsSignMap() {
    const w = 820, h = 186;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🔭 Cartesian Sign Convention &amp; Lens / Mirror Focal Signs</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="lens">Open Ray Optics Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="New Cartesian optical sign convention diagram">
        <rect x="20" y="20" width="388" height="148" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <line x1="48" y1="98" x2="380" y2="98" stroke="var(--ink-muted)" stroke-width="1.5"/>
        <line x1="214" y1="36" x2="214" y2="156" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="214,32 208,42 220,42" fill="#2563eb"/>
        <polygon points="214,160 208,150 220,150" fill="#2563eb"/>
        <line x1="68" y1="68" x2="156" y2="68" stroke="#ea580c" stroke-width="2.2"/>
        <polygon points="158,68 148,63 148,73" fill="#ea580c"/>
        <text x="112" y="59" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ea580c">Incident light (+x) →</text>
        <text x="128" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">− x (Real obj: u &lt; 0)</text>
        <text x="302" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#16a34a">+ x (Real lens / Virt. mirror)</text>
        <text x="224" y="48" font-size="9.4" font-weight="800" fill="#16a34a">+ y (erect)</text>
        <text x="224" y="152" font-size="9.4" font-weight="800" fill="#dc2626">− y (inverted)</text>

        <rect x="426" y="20" width="374" height="148" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="444" y="44" font-size="11" font-weight="800" fill="var(--ink)">Instant Focal-Length &amp; Magnification Signs</text>
        <text x="444" y="70" font-size="10" font-weight="700" fill="#dc2626">• Concave Mirror / Diverging Lens:   f &lt; 0</text>
        <text x="444" y="92" font-size="10" font-weight="700" fill="#16a34a">• Convex Mirror / Converging Lens:   f &gt; 0</text>
        <text x="444" y="116" font-size="10" font-weight="700" fill="#2563eb">• Mirror: 1/v + 1/u = 1/f  ·  m = −v/u</text>
        <text x="444" y="138" font-size="10" font-weight="700" fill="#d97706">• Lens:   1/v − 1/u = 1/f  ·  m = +v/u</text>
        <text x="444" y="158" font-size="9.2" fill="var(--ink-muted)">Dipping lens in liquid μ<tspan font-size="7.2" dy="2">L</tspan><tspan dy="-2"> &gt; μ</tspan><tspan font-size="7.2" dy="2">g</tspan><tspan dy="-2"> FLIPS convex ⇄ concave!</tspan></text>
      </svg>
    </div>`;
  }

  function svgPhotoelectricAndEM() {
    const w = 820, h = 196;
    const bands = [
      ["Radio", ">0.1 m", "#475569"],
      ["Micro", "mm–cm", "#2563eb"],
      ["IR", "0.7–1mm", "#dc2626"],
      ["Vis", "400–700nm", "#16a34a"],
      ["UV", "10–400nm", "#7c3aed"],
      ["X-ray", "0.01–10nm", "#0284c7"],
      ["Gamma", "<0.01nm", "#d97706"],
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>⚡ Photoelectric Threshold Graph &amp; EM Spectrum Scale</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="photo">Open Photoelectric Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Photoelectric K_max versus frequency graph and EM spectrum">
        <line x1="60" y1="106" x2="368" y2="106" stroke="var(--ink-muted)" stroke-width="1.5"/>
        <line x1="60" y1="126" x2="60" y2="20" stroke="var(--ink-muted)" stroke-width="1.5"/>
        <line x1="112" y1="106" x2="262" y2="24" stroke="#2563eb" stroke-width="2.6"/>
        <line x1="60" y1="134" x2="112" y2="106" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="176" y1="106" x2="326" y2="24" stroke="#16a34a" stroke-width="2.6"/>
        <text x="52" y="28" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--ink-muted)">K<tspan font-size="7" dy="2">max</tspan></text>
        <text x="366" y="119" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--ink-muted)">Frequency ν →</text>
        <text x="112" y="99" text-anchor="middle" font-size="8.8" font-weight="800" fill="#2563eb">ν₀₁</text>
        <text x="176" y="99" text-anchor="middle" font-size="8.8" font-weight="800" fill="#16a34a">ν₀₂</text>
        <text x="206" y="42" font-size="9.4" font-weight="800" fill="#2563eb">Slope = h (SAME!)</text>
        <text x="66" y="140" font-size="8.8" font-weight="700" fill="var(--ink-muted)">−φ₀</text>

        <rect x="410" y="20" width="390" height="106" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="428" y="44" font-size="11" font-weight="800" fill="var(--ink)">Intensity vs Frequency Split (Guaranteed Q!)</text>
        <text x="428" y="68" font-size="9.8" font-weight="700" fill="#2563eb">• ↑ Intensity (same ν)  ⇒  ↑ I<tspan font-size="7.4" dy="2">sat</tspan><tspan dy="-2">  (K</tspan><tspan font-size="7.4" dy="2">max</tspan><tspan dy="-2"> &amp; V₀ UNCHANGED!)</tspan></text>
        <text x="428" y="90" font-size="9.8" font-weight="700" fill="#16a34a">• ↑ Frequency (ν &gt; ν₀)  ⇒  ↑ K<tspan font-size="7.4" dy="2">max</tspan><tspan dy="-2"> &amp; V₀ = (hν − φ₀)/e</tspan></text>
        <text x="428" y="112" font-size="9.6" font-weight="700" fill="#d97706">• Shortcut: E(eV) = 12400 / λ(Å)  ·  λ<tspan font-size="7.4" dy="2">e</tspan><tspan dy="-2"> = 12.27 / √V Å</tspan></text>

        <text x="22" y="152" font-size="9.8" font-weight="800" fill="var(--ink)">EM Spectrum (λ ↓  ·  Frequency ν &amp; Energy E ↑ →):</text>
        ${bands.map(([n, rng, col], i) => {
          const bx = 20 + i * 112;
          return `<g>
            <rect x="${bx}" y="158" width="108" height="28" rx="6" fill="${col}"/>
            <text x="${bx + 54}" y="171" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fff">${n}</text>
            <text x="${bx + 54}" y="182" text-anchor="middle" font-size="7.8" font-weight="600" fill="#fff" opacity="0.92">${rng}</text>
          </g>`;
        }).join("")}
      </svg>
    </div>`;
  }

  function svgLcrAndLogic() {
    const w = 820, h = 190;
    const resPts = Array.from({ length: 48 }, (_, i) => {
      const f = i / 47, x = f * 2;
      const I1 = 1 / Math.hypot(0.32, x - 1 / Math.max(0.25, x));
      return `${(274 + f * 212).toFixed(1)},${(150 - Math.min(1, I1 / 3.1) * 108).toFixed(1)}`;
    }).join(" ");
    const resPts2 = Array.from({ length: 48 }, (_, i) => {
      const f = i / 47, x = f * 2;
      const I2 = 1 / Math.hypot(0.68, x - 1 / Math.max(0.25, x));
      return `${(274 + f * 212).toFixed(1)},${(150 - Math.min(1, I2 / 3.1) * 108).toFixed(1)}`;
    }).join(" ");
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>〰️ AC LCR Phasor Triangle, Resonance Curve &amp; Universal Logic Gates</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="lcr">Open LCR AC Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="LCR impedance triangle, resonance curve, and logic gate boolean identities">
        <polygon points="44,146 196,146 196,52" fill="#2563eb" opacity="0.14" stroke="#2563eb" stroke-width="2"/>
        <text x="120" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">R</text>
        <text x="204" y="102" font-size="9.8" font-weight="800" fill="#d97706">X<tspan font-size="7.4" dy="2">L</tspan><tspan dy="-2"> − X</tspan><tspan font-size="7.4" dy="2">C</tspan></text>
        <text x="100" y="78" text-anchor="middle" font-size="9.6" font-weight="800" fill="#2563eb">Z = √(R²+(X<tspan font-size="6.8" dy="2">L</tspan><tspan dy="-2">−X</tspan><tspan font-size="6.8" dy="2">C</tspan><tspan dy="-2">)²)</tspan></text>
        <text x="72" y="140" font-size="9.4" font-weight="800" fill="#16a34a">φ</text>
        <text x="120" y="178" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--ink-muted)">cos φ = R / Z (Power Factor)</text>

        <line x1="274" y1="150" x2="492" y2="150" stroke="var(--ink-muted)" stroke-width="1.4"/>
        <line x1="274" y1="150" x2="274" y2="34" stroke="var(--ink-muted)" stroke-width="1.4"/>
        <polyline fill="none" stroke="#16a34a" stroke-width="2.5" points="${resPts}"/>
        <polyline fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3" points="${resPts2}"/>
        <line x1="380" y1="42" x2="380" y2="150" stroke="var(--ink-muted)" stroke-dasharray="3 3"/>
        <text x="380" y="165" text-anchor="middle" font-size="9.4" font-weight="800" fill="#16a34a">ω₀ = 1/√LC</text>
        <text x="394" y="54" font-size="8.8" font-weight="800" fill="#16a34a">Low R = Sharp Q</text>
        <text x="434" y="124" font-size="8.6" font-weight="700" fill="#d97706">High R</text>

        <rect x="520" y="26" width="280" height="142" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="536" y="49" font-size="10.8" font-weight="800" fill="var(--ink)">Logic Gates &amp; De Morgan Cheat Box</text>
        <text x="536" y="72" font-size="9.6" font-weight="700" fill="#2563eb">• NAND (Universal):  Y = (A · B)′ = A′ + B′</text>
        <text x="536" y="94" font-size="9.6" font-weight="700" fill="#16a34a">• NOR  (Universal):  Y = (A + B)′ = A′ · B′</text>
        <text x="536" y="116" font-size="9.6" font-weight="700" fill="#d97706">• XOR:  Y = A′B + AB′  (1 if inputs differ)</text>
        <text x="536" y="138" font-size="9.4" font-weight="700" fill="var(--ink-secondary)">• Shorted NAND/NOR inputs act as NOT!</text>
        <text x="536" y="156" font-size="9.2" fill="var(--ink-muted)">Full-wave rectifier: η = 81.2%, ripple = 2f</text>
      </svg>
    </div>`;
  }

  function svgItfBranches() {
    const rows = [
      { n: "sin⁻¹ x", x0: 150, w: 200, col: "#2563eb", lbl: "[ −π/2 , π/2 ]", dom: "[−1, 1]" },
      { n: "tan⁻¹ x", x0: 150, w: 200, col: "#0284c7", lbl: "( −π/2 , π/2 )", dom: "ℝ (open!)" },
      { n: "csc⁻¹ x", x0: 150, w: 200, col: "#7c3aed", lbl: "[ −π/2 , π/2 ] − {0}", dom: "|x| ≥ 1" },
      { n: "cos⁻¹ x", x0: 250, w: 200, col: "#16a34a", lbl: "[ 0 , π ]", dom: "[−1, 1]" },
      { n: "cot⁻¹ x", x0: 250, w: 200, col: "#d97706", lbl: "( 0 , π )", dom: "ℝ (open!)" },
      { n: "sec⁻¹ x", x0: 250, w: 200, col: "#dc2626", lbl: "[ 0 , π ] − {π/2}", dom: "|x| ≥ 1" },
    ];
    const w = 820, h = 218;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📐 Inverse Trig (ITF) Principal-Value Range Map</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="itfwave">Open ITF Sawtooth Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Principal value range bars for all six inverse trigonometric functions">
        <line x1="150" y1="22" x2="150" y2="188" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
        <line x1="250" y1="22" x2="250" y2="188" stroke="var(--ink-muted)" stroke-width="1.3"/>
        <line x1="350" y1="22" x2="350" y2="188" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
        <line x1="450" y1="22" x2="450" y2="188" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
        <text x="150" y="16" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink-muted)">−π/2</text>
        <text x="250" y="16" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink-muted)">0</text>
        <text x="350" y="16" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink-muted)">+π/2</text>
        <text x="450" y="16" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink-muted)">+π</text>
        ${rows.map((r, i) => {
          const y = 30 + i * 26;
          return `<g>
            <text x="134" y="${y + 13}" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--ink)">${r.n}</text>
            <rect x="${r.x0}" y="${y}" width="${r.w}" height="18" rx="6" fill="${r.col}"/>
            <text x="${r.x0 + r.w / 2}" y="${y + 12.5}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">${r.lbl}</text>
            <text x="478" y="${y + 13}" font-size="9.6" font-weight="700" fill="var(--ink-secondary)">Domain: ${r.dom}</text>
          </g>`;
        }).join("")}
        <rect x="612" y="34" width="192" height="140" rx="11" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="628" y="58" font-size="10.4" font-weight="800" fill="var(--ink)">Negative Input Rules:</text>
        <text x="628" y="80" font-size="9.4" font-weight="700" fill="#2563eb">• Group A (Odd):</text>
        <text x="628" y="96" font-size="9" fill="var(--ink-secondary)">sin⁻¹, tan⁻¹, csc⁻¹ → −f(x)</text>
        <text x="628" y="122" font-size="9.4" font-weight="700" fill="#16a34a">• Group B (π −):</text>
        <text x="628" y="138" font-size="9" fill="var(--ink-secondary)">cos⁻¹, cot⁻¹, sec⁻¹ → π − f(x)</text>
        <text x="628" y="160" font-size="8.8" fill="#dc2626">Trap: sin⁻¹(sin 4) = π − 4!</text>
        <text x="${w / 2}" y="206" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--ink-muted)">Pair sum = π/2:   sin⁻¹x + cos⁻¹x = π/2   ·   tan⁻¹x + cot⁻¹x = π/2   ·   sec⁻¹x + csc⁻¹x = π/2</text>
      </svg>
    </div>`;
  }

  function svgConicMap() {
    const items = [
      { n: "Circle", e: "e = 0", lr: "2r", col: "#64748b", d: "circle" },
      { n: "Ellipse", e: "0 < e < 1", lr: "2b²/a", col: "#2563eb", d: "ellipse" },
      { n: "Parabola", e: "e = 1", lr: "4a", col: "#16a34a", d: "parab" },
      { n: "Hyperbola", e: "e > 1", lr: "2b²/a", col: "#d97706", d: "hyp" },
      { n: "Rect. Hyp.", e: "e = √2", lr: "2a", col: "#dc2626", d: "rhyp" },
    ];
    const w = 820, h = 186;
    const cw = (w - 32) / items.length;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🎯 Conic Sections Eccentricity Scale (e = 0 → √2)</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="conics">Open Conics Explorer →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Eccentricity progression across circle, ellipse, parabola, hyperbola, and rectangular hyperbola">
        <line x1="88" y1="28" x2="${w - 88}" y2="28" stroke="var(--accent)" stroke-width="2.4"/>
        ${items.map((it, i) => {
          const cx = 16 + i * cw + cw / 2;
          let shape = "";
          if (it.d === "circle") shape = `<circle cx="${cx}" cy="100" r="18" fill="none" stroke="${it.col}" stroke-width="2.2"/>`;
          if (it.d === "ellipse") shape = `<ellipse cx="${cx}" cy="100" rx="26" ry="15" fill="none" stroke="${it.col}" stroke-width="2.2"/>`;
          if (it.d === "parab") shape = `<path d="M ${cx + 18} 82 Q ${cx - 32} 100 ${cx + 18} 118" fill="none" stroke="${it.col}" stroke-width="2.2"/>`;
          if (it.d === "hyp") shape = `<path d="M ${cx - 22} 84 Q ${cx - 4} 100 ${cx - 22} 116 M ${cx + 22} 84 Q ${cx + 4} 100 ${cx + 22} 116" fill="none" stroke="${it.col}" stroke-width="2.2"/>`;
          if (it.d === "rhyp") shape = `<path d="M ${cx + 5} 82 Q ${cx + 6} 96 ${cx + 22} 96 M ${cx - 22} 104 Q ${cx - 6} 104 ${cx - 5} 118" fill="none" stroke="${it.col}" stroke-width="2.2"/>`;
          return `<g>
            <circle cx="${cx}" cy="28" r="12" fill="${it.col}"/>
            <text x="${cx}" y="32" text-anchor="middle" font-size="7.8" font-weight="800" fill="#fff">${i + 1}</text>
            <rect x="${cx - cw * 0.44}" y="52" width="${cw * 0.88}" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            <text x="${cx}" y="70" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--ink)">${it.n}</text>
            ${shape}
            <text x="${cx}" y="135" text-anchor="middle" font-size="9.8" font-weight="800" fill="${it.col}">${it.e}</text>
            <text x="${cx}" y="150" text-anchor="middle" font-size="8.8" font-weight="600" fill="var(--ink-muted)">LR = ${it.lr}</text>
          </g>`;
        }).join("")}
        <text x="${w / 2}" y="177" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--ink-muted)">Ellipse: e² = 1 − b²/a²  ·  Hyperbola: e² = 1 + b²/a²  ·  Conjugate Hyperbola: 1/e₁² + 1/e₂² = 1</text>
      </svg>
    </div>`;
  }

  function svgDefIntFlow() {
    const steps = [
      ["1. Even/Odd?", "[−a, a] → 0 if odd", "#2563eb"],
      ["2. Periodic?", "∫₀ⁿᵀ = n∫₀ᵀ f(x)dx", "#0284c7"],
      ["3. King's Rule", "x → a + b − x, add I+I", "#16a34a"],
      ["4. Queen's Rule", "f(2a−x) = ±f(x)", "#d97706"],
      ["5. Wallis / Leib.", "[0,π/2] or d/dx limits", "#dc2626"],
    ];
    const w = 820, h = 152;
    const sw = (w - 64) / steps.length;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>∫ Definite Integral 5-Step Attack Flowchart</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="kingprop">Open King's Rule Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Five-step strategy flowchart for definite integrals">
        <defs><marker id="mArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="var(--accent)"/></marker></defs>
        ${steps.map(([t, s, col], i) => {
          const x = 20 + i * (sw + 6);
          return `<g>
            <rect x="${x}" y="30" width="${sw - 4}" height="74" rx="11" fill="${col}" opacity="0.14" stroke="${col}" stroke-width="1.8"/>
            <text x="${x + (sw - 4) / 2}" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="${col}">${t}</text>
            <text x="${x + (sw - 4) / 2}" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink-secondary)">${s}</text>
            ${i < steps.length - 1 ? `<line x1="${x + sw - 3}" y1="67" x2="${x + sw + 5}" y2="67" stroke="var(--accent)" stroke-width="2" marker-end="url(#mArr)"/>` : ""}
          </g>`;
        }).join("")}
        <text x="${w / 2}" y="132" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--ink-muted)">Limit of Sum:  lim (1/n) Σ f(r/n) = ∫ f(x) dx   ·   Newton–Leibniz:  d/dx ∫ᵤᵛ f(t)dt = f(v)v' − f(u)u'</text>
      </svg>
    </div>`;
  }

  function svgAreaShortcuts() {
    const w = 820, h = 166;
    const cards = [
      { t: "y²=4ax & y=mx", f: "8a² / (3m³)", col: "#16a34a" },
      { t: "y²=4ax & x²=4by", f: "16ab / 3", col: "#2563eb" },
      { t: "One arch |sin x|", f: "Area = 2", col: "#d97706" },
      { t: "Ellipse (a, b)", f: "πab", col: "#7c3aed" },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📏 4 Instant Area Under Curves (AUC) Visual Shortcuts</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="leibniz">Open AUC Shortcut Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Four shaded area under curve shortcut diagrams">
        ${cards.map((c, i) => {
          const x = 18 + i * 199;
          let g = "";
          if (i === 0) g = `<path d="M ${x + 36} 102 Q ${x + 68} 48 ${x + 148} 42 L ${x + 36} 102 Z" fill="${c.col}" opacity="0.26"/><path d="M ${x + 36} 102 Q ${x + 68} 48 ${x + 148} 42" fill="none" stroke="${c.col}" stroke-width="2.2"/><line x1="${x + 36}" y1="102" x2="${x + 150}" y2="41" stroke="#d97706" stroke-width="1.9"/>`;
          if (i === 1) g = `<path d="M ${x + 42} 102 Q ${x + 66} 48 ${x + 138} 44 Q ${x + 114} 96 ${x + 42} 102 Z" fill="${c.col}" opacity="0.26"/><path d="M ${x + 42} 102 Q ${x + 66} 48 ${x + 138} 44" fill="none" stroke="${c.col}" stroke-width="2"/><path d="M ${x + 42} 102 Q ${x + 114} 96 ${x + 138} 44" fill="none" stroke="#d97706" stroke-width="2"/>`;
          if (i === 2) g = `<path d="M ${x + 30} 100 Q ${x + 92} 12 ${x + 154} 100 Z" fill="${c.col}" opacity="0.26" stroke="${c.col}" stroke-width="2.2"/><line x1="${x + 26}" y1="100" x2="${x + 158}" y2="100" stroke="var(--ink-muted)" stroke-width="1.3"/>`;
          if (i === 3) g = `<ellipse cx="${x + 92}" cy="74" rx="52" ry="28" fill="${c.col}" opacity="0.24" stroke="${c.col}" stroke-width="2.2"/><line x1="${x + 40}" y1="74" x2="${x + 144}" y2="74" stroke="var(--ink-muted)" stroke-dasharray="3 3"/>`;
          return `<g>
            <rect x="${x}" y="18" width="186" height="132" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            ${g}
            <text x="${x + 93}" y="121" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--ink)">${c.t}</text>
            <text x="${x + 93}" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="${c.col}">${c.f}</text>
          </g>`;
        }).join("")}
      </svg>
    </div>`;
  }

  function svgMatrixAdjointChain() {
    const w = 820, h = 152;
    const boxes = [
      ["|kA|", "kⁿ |A|", "#2563eb"],
      ["|adj A|", "|A|ⁿ⁻¹", "#16a34a"],
      ["|adj(adj A)|", "|A|⁽ⁿ⁻¹⁾²", "#d97706"],
      ["adj(kA)", "kⁿ⁻¹ adj A", "#7c3aed"],
      ["Odd Skew-Sym", "|A| = 0 ALWAYS", "#dc2626"],
    ];
    const sw = (w - 56) / boxes.length;
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🧮 Matrix Determinant &amp; Adjoint Power Chain (n×n Square A)</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="eigen2">Open Special Matrices Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Determinant and adjoint scaling identities for n by n square matrices">
        ${boxes.map(([t, v, col], i) => {
          const x = 18 + i * (sw + 5);
          return `<g>
            <rect x="${x}" y="26" width="${sw - 4}" height="82" rx="11" fill="${col}" opacity="0.14" stroke="${col}" stroke-width="1.8"/>
            <text x="${x + (sw - 4) / 2}" y="56" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--ink)">${t}</text>
            <text x="${x + (sw - 4) / 2}" y="86" text-anchor="middle" font-size="12.6" font-weight="800" fill="${col}">${v}</text>
          </g>`;
        }).join("")}
        <text x="${w / 2}" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink-muted)">A(adj A) = (adj A)A = |A|I   ·   adj(AB) = (adj B)(adj A)   ·   adj(Aᵀ) = (adj A)ᵀ   ·   tr(AB) = tr(BA)</text>
      </svg>
    </div>`;
  }

  function svgComplexRootsUnity() {
    const w = 820, h = 192;
    const cx = 148, cy = 96, r = 64;
    const p1 = [cx + r, cy];
    const p2 = [cx + r * Math.cos(2 * Math.PI / 3), cy - r * Math.sin(2 * Math.PI / 3)];
    const p3 = [cx + r * Math.cos(4 * Math.PI / 3), cy - r * Math.sin(4 * Math.PI / 3)];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🌀 Argand Plane — Cube Roots of Unity (1, ω, ω²) &amp; Locus Cheat Map</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="argand">Open Argand Lab →</button>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Complex plane unit circle with cube roots of unity and locus rules">
        <line x1="56" y1="${cy}" x2="242" y2="${cy}" stroke="var(--ink-muted)" stroke-width="1.3"/>
        <line x1="${cx}" y1="16" x2="${cx}" y2="176" stroke="var(--ink-muted)" stroke-width="1.3"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-strong)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <polygon points="${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}" fill="#2563eb" opacity="0.16" stroke="#2563eb" stroke-width="2.2"/>
        <circle cx="${p1[0]}" cy="${p1[1]}" r="5" fill="#16a34a"/>
        <circle cx="${p2[0]}" cy="${p2[1]}" r="5" fill="#d97706"/>
        <circle cx="${p3[0]}" cy="${p3[1]}" r="5" fill="#dc2626"/>
        <text x="${p1[0] + 10}" y="${p1[1] - 6}" font-size="10.4" font-weight="800" fill="#16a34a">1</text>
        <text x="${p2[0] - 8}" y="${p2[1] - 10}" text-anchor="end" font-size="10.4" font-weight="800" fill="#d97706">ω = e^(2πi/3)</text>
        <text x="${p3[0] - 8}" y="${p3[1] + 16}" text-anchor="end" font-size="10.4" font-weight="800" fill="#dc2626">ω² = e^(4πi/3)</text>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink-muted)">O</text>

        <rect x="308" y="22" width="492" height="148" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="328" y="47" font-size="11.2" font-weight="800" fill="var(--ink)">Instant Complex Geometry &amp; Locus Rules</text>
        <text x="328" y="72" font-size="10" font-weight="700" fill="#2563eb">• 1 + ω + ω² = 0  ·  ω³ = 1  ·  Equilateral Δ side = √3</text>
        <text x="328" y="94" font-size="10" font-weight="700" fill="#16a34a">• |z − z₁| = r  ⇒  Circle   ·   |z − z₁| = |z − z₂|  ⇒  ⊥ Bisector</text>
        <text x="328" y="116" font-size="10" font-weight="700" fill="#d97706">• |z − z₁| + |z − z₂| = 2a (&gt;|z₁−z₂|)  ⇒  Ellipse</text>
        <text x="328" y="138" font-size="10" font-weight="700" fill="#dc2626">• ||z − z₁| − |z − z₂|| = 2a (&lt;|z₁−z₂|)  ⇒  Hyperbola</text>
        <text x="328" y="158" font-size="9.2" fill="var(--ink-muted)">arg((z−z₁)/(z−z₂)) = ±π/2  ⇒  Circle on diameter z₁z₂!</text>
      </svg>
    </div>`;
  }

  function svgWpeCircTrap() {
    const uPts = Array.from({ length: 65 }, (_, i) => {
      const t = i / 64;
      const x = 442 + t * 336;
      const s = (t - 0.5) * 4.4;
      const u = 0.34 * s * s * s * s - 1.55 * s * s + 1.05;
      const y = Math.max(40, Math.min(176, 118 - u * 26));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🎯 Curved-Path Acceleration &amp; Potential Energy Well (F = −dU/dx)</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="vcircle">Open Vertical Circle Lab →</button>
      </div>
      <svg viewBox="0 0 820 205" class="c100-chart-svg" role="img" aria-label="Curved path velocity and acceleration angles plus potential energy well equilibrium">
        <rect x="14" y="14" width="388" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="30" y="34" font-size="11.2" font-weight="800" fill="var(--ink)">A. Curved Trajectory: a ALWAYS Points Concave!</text>
        <path d="M 54 156 Q 196 34 352 146" fill="none" stroke="var(--ink-muted)" stroke-width="2.4" stroke-dasharray="5 3"/>
        <circle cx="196" cy="92" r="5.5" fill="var(--ink)"/>
        <line x1="196" y1="92" x2="278" y2="88" stroke="#2563eb" stroke-width="2.6"/>
        <polygon points="282,88 273,83 273,93" fill="#2563eb"/>
        <text x="287" y="92" font-size="10.2" font-weight="800" fill="#2563eb">v (tangent)</text>
        <line x1="196" y1="92" x2="242" y2="142" stroke="#16a34a" stroke-width="2.4"/>
        <polygon points="245,146 235,142 243,135" fill="#16a34a"/>
        <text x="249" y="150" font-size="9" font-weight="800" fill="#16a34a">θ&lt;90° Speed↑</text>
        <line x1="196" y1="92" x2="196" y2="152" stroke="#d97706" stroke-width="2.4"/>
        <polygon points="196,156 191,147 201,147" fill="#d97706"/>
        <text x="196" y="170" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">θ=90° Const v</text>
        <line x1="196" y1="92" x2="144" y2="140" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="140,144 143,134 150,142" fill="#dc2626"/>
        <text x="32" y="148" font-size="9" font-weight="800" fill="#dc2626">θ&gt;90° Speed↓</text>
        <line x1="196" y1="92" x2="196" y2="48" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text x="204" y="54" font-size="8.5" font-weight="800" fill="#dc2626">✗ Outward impossible!</text>
        <text x="30" y="182" font-size="8.9" fill="var(--ink-secondary)">W_total = ΔK holds ALWAYS (friction, pseudo &amp; internal forces included).</text>

        <rect x="418" y="14" width="388" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="434" y="34" font-size="11.2" font-weight="800" fill="var(--ink)">B. Potential Well U(x): Stability &amp; Trapping</text>
        <line x1="436" y1="158" x2="786" y2="158" stroke="var(--ink-muted)" stroke-width="1.2"/>
        <line x1="440" y1="170" x2="440" y2="46" stroke="var(--ink-muted)" stroke-width="1.2"/>
        <polyline fill="none" stroke="#2563eb" stroke-width="2.6" points="${uPts}"/>
        <line x1="472" y1="114" x2="748" y2="114" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="752" y="117" font-size="9" font-weight="800" fill="#16a34a">Total E</text>
        <circle cx="610" cy="91" r="4.5" fill="#dc2626"/>
        <text x="610" y="79" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">Unstable (dF/dx &gt; 0)</text>
        <circle cx="496" cy="136" r="4.5" fill="#16a34a"/>
        <circle cx="724" cy="136" r="4.5" fill="#16a34a"/>
        <text x="496" y="151" text-anchor="middle" font-size="8.6" font-weight="800" fill="#16a34a">Stable (dF/dx &lt; 0)</text>
        <text x="724" y="151" text-anchor="middle" font-size="8.6" font-weight="800" fill="#16a34a">Stable Min</text>
        <text x="434" y="182" font-size="8.9" fill="var(--ink-secondary)">K = E − U(x) ≥ 0 · If F_drag ∝ v, v_max ∝ √P (double P → √2 v!)</text>
      </svg>
    </div>`;
  }

  function svgWaveOpticsAtlas() {
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🌊 Wave Optics Kill-Atlas: YDSE Slab Shift, Brewster 90° &amp; Single-Slit</strong>
        <button type="button" class="c100-btn" data-p100-jump-lab="ydse">Open YDSE Lab →</button>
      </div>
      <svg viewBox="0 0 820 205" class="c100-chart-svg" role="img" aria-label="YDSE thin film shift, Brewster polarising angle 90 degree rule, and single slit diffraction width">
        <rect x="12" y="14" width="260" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="26" y="34" font-size="10.6" font-weight="800" fill="var(--ink)">A. YDSE Slab &amp; Missing λ</text>
        <line x1="46" y1="48" x2="46" y2="152" stroke="var(--ink)" stroke-width="3"/>
        <line x1="46" y1="74" x2="46" y2="82" stroke="var(--bg-subtle)" stroke-width="5"/>
        <line x1="46" y1="120" x2="46" y2="128" stroke="var(--bg-subtle)" stroke-width="5"/>
        <rect x="58" y="69" width="12" height="18" rx="2" fill="#0284c7" opacity="0.82"/>
        <text x="64" y="62" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0284c7">μ, t</text>
        <line x1="226" y1="46" x2="226" y2="154" stroke="var(--ink-muted)" stroke-width="2"/>
        <line x1="46" y1="78" x2="226" y2="74" stroke="#2563eb" stroke-width="1.6"/>
        <line x1="46" y1="124" x2="226" y2="74" stroke="#2563eb" stroke-width="1.6"/>
        <line x1="46" y1="101" x2="226" y2="101" stroke="var(--ink-muted)" stroke-dasharray="3 3"/>
        <line x1="236" y1="74" x2="236" y2="101" stroke="#dc2626" stroke-width="2"/>
        <text x="242" y="90" font-size="8.2" font-weight="800" fill="#dc2626">Δy↑</text>
        <circle cx="226" cy="74" r="3.5" fill="#dc2626"/>
        <text x="24" y="168" font-size="8.7" font-weight="700" fill="#2563eb">Δy = (μ−1)tD/d · shifts TOWARD slab</text>
        <text x="24" y="182" font-size="8.6" fill="var(--ink-secondary)">At y=d/2: missing λ = d² / [(2n−1)D]</text>

        <rect x="284" y="14" width="256" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="298" y="34" font-size="10.6" font-weight="800" fill="var(--ink)">B. Brewster's Law (iₚ + r = 90°)</text>
        <rect x="298" y="102" width="228" height="52" rx="4" fill="#0284c7" opacity="0.16"/>
        <line x1="298" y1="102" x2="526" y2="102" stroke="#0284c7" stroke-width="2"/>
        <line x1="412" y1="48" x2="412" y2="152" stroke="var(--ink-muted)" stroke-dasharray="3 3"/>
        <line x1="336" y1="54" x2="412" y2="102" stroke="#d97706" stroke-width="2.2"/>
        <line x1="412" y1="102" x2="488" y2="54" stroke="#16a34a" stroke-width="2.4"/>
        <line x1="412" y1="102" x2="446" y2="152" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 2"/>
        <circle cx="448" cy="79" r="3" fill="#16a34a"/><circle cx="465" cy="68" r="3" fill="#16a34a"/>
        <text x="314" y="64" font-size="8.3" font-weight="800" fill="#d97706">Unpol I₀</text>
        <text x="454" y="51" font-size="8.3" font-weight="800" fill="#16a34a">100% ⊥ Pol</text>
        <text x="452" y="140" font-size="8.2" font-weight="800" fill="#7c3aed">Partial Pol</text>
        <text x="433" y="96" font-size="8.4" font-weight="800" fill="var(--ink)">90°</text>
        <text x="298" y="168" font-size="8.7" font-weight="700" fill="#16a34a">tan iₚ = μ · Unpol → Polaroid gives I₀/2</text>
        <text x="298" y="182" font-size="8.6" fill="var(--ink-secondary)">Refracted ray is NEVER 100% polarised!</text>

        <rect x="552" y="14" width="256" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="566" y="34" font-size="10.6" font-weight="800" fill="var(--ink)">C. Single-Slit &amp; Fresnel Z_F</text>
        <line x1="568" y1="138" x2="792" y2="138" stroke="var(--ink-muted)" stroke-width="1.3"/>
        <path d="M 568 137 Q 584 128 596 137 Q 612 115 628 137 Q 680 30 732 137 Q 748 115 764 137 Q 776 128 792 137" fill="#dc2626" opacity="0.2" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="628" y1="145" x2="732" y2="145" stroke="#2563eb" stroke-width="2"/>
        <text x="680" y="156" text-anchor="middle" font-size="8.4" font-weight="800" fill="#2563eb">2λD/a (2× wider!)</text>
        <text x="680" y="64" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">I₀</text>
        <text x="566" y="170" font-size="8.6" font-weight="700" fill="var(--ink)">Fresnel: Z_F = a²/λ (ray → diffraction)</text>
        <text x="566" y="183" font-size="8.5" fill="var(--ink-secondary)">RP: Tele a/(1.22λ) · Micro 2μ sinθ/λ</text>
      </svg>
    </div>`;
  }

  function svgWavyLogAtlas() {
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📈 Wavy Curve Sign-Bounce &amp; Log Inequality Base-Flip Visual</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="grapher">Open Function Grapher →</button>
      </div>
      <svg viewBox="0 0 820 200" class="c100-chart-svg" role="img" aria-label="Wavy curve with even power bounce and hollow pole alongside rising and falling log curves">
        <rect x="14" y="14" width="410" height="172" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="30" y="34" font-size="11" font-weight="800" fill="var(--ink)">A. Wavy Curve: (x+2)(x−1)² / (x−3) ≤ 0</text>
        <line x1="36" y1="108" x2="404" y2="108" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <path d="M 42 74 Q 78 72 114 108 Q 160 150 208 108 Q 258 150 308 108 Q 348 70 396 66" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="114" cy="108" r="5.5" fill="#16a34a"/>
        <circle cx="208" cy="108" r="5.5" fill="#16a34a"/>
        <circle cx="308" cy="108" r="5.5" fill="var(--bg-subtle)" stroke="#dc2626" stroke-width="2.4"/>
        <text x="114" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#16a34a">−2 (●)</text>
        <text x="208" y="96" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">1 (● BOUNCE!)</text>
        <text x="308" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">3 (○ pole!)</text>
        <text x="72" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">+</text>
        <text x="160" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">−</text>
        <text x="256" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">−</text>
        <text x="364" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">+</text>
        <text x="30" y="162" font-size="9" font-weight="700" fill="#16a34a">Ans: x ∈ [−2, 3)  (even power keeps sign!)</text>
        <text x="30" y="176" font-size="8.7" fill="var(--ink-muted)">Denominator poles are ALWAYS excluded (open interval).</text>

        <rect x="440" y="14" width="366" height="172" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="456" y="34" font-size="11" font-weight="800" fill="var(--ink)">B. logₐ x Sign-Flip Rule (Domain: x &gt; 0)</text>
        <line x1="484" y1="48" x2="484" y2="152" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="464" y1="104" x2="778" y2="104" stroke="var(--ink-muted)" stroke-width="1.3"/>
        <path d="M 494 148 Q 512 108 552 104 Q 640 82 764 60" fill="none" stroke="#16a34a" stroke-width="2.5"/>
        <path d="M 494 58 Q 512 100 552 104 Q 640 124 764 146" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <circle cx="552" cy="104" r="4.5" fill="var(--ink)"/>
        <text x="556" y="96" font-size="8.8" font-weight="800" fill="var(--ink)">(1, 0)</text>
        <text x="688" y="58" font-size="9" font-weight="800" fill="#16a34a">a &gt; 1: KEEP sign</text>
        <text x="676" y="148" font-size="9" font-weight="800" fill="#dc2626">0 &lt; a &lt; 1: FLIP sign!</text>
        <text x="478" y="158" font-size="8" font-weight="800" fill="#dc2626">x=0 wall</text>
        <text x="456" y="176" font-size="8.7" fill="var(--ink-secondary)">Char c = ⌊log₁₀N⌋: digits = c+1 (c≥0); zeros = |c|−1 (c&lt;0).</text>
      </svg>
    </div>`;
  }

  function svgOrgMechBridge() {
    const boxes = [
      { x: 18, w: 120, t: "SN2", sub: "1° / Me · Aprotic", f: "Strong Nu · Inv.", col: "#2563eb" },
      { x: 148, w: 120, t: "SN1", sub: "3° / Allyl / Benzyl", f: "Protic · C⁺ Rearr.", col: "#0284c7" },
      { x: 278, w: 124, t: "E2 Saytzeff", sub: "3°>2° · alc. KOH", f: "Anti-periplanar", col: "#16a34a" },
      { x: 412, w: 124, t: "E2 Hofmann", sub: "t-BuO⁻ / F⁻ / NR₃⁺", f: "Less subst. alkene", col: "#d97706" },
      { x: 546, w: 120, t: "E1", sub: "3° · H₂SO₄ / Δ", f: "C⁺ → Saytzeff", col: "#7c3aed" },
      { x: 676, w: 124, t: "E1cb", sub: "β-EWG + poor LG", f: "Carbanion first!", col: "#dc2626" },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>⚗️ Organic Mechanism Decision Bridge (SN1 / SN2 / E1 / E2 / E1cb)</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="sn1sn2">Open SN1/SN2 Lab →</button>
      </div>
      <svg viewBox="0 0 820 182" class="c100-chart-svg" role="img" aria-label="Organic substitution and elimination mechanism decision chart and carbocation shift priority">
        <text x="410" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Check in order:  1. Substrate (1°/2°/3°/Allylic)  →  2. Solvent (Aprotic vs Protic)  →  3. Reagent (Nu vs Base vs Bulky)</text>
        ${boxes.map((b) => `
          <rect x="${b.x}" y="42" width="${b.w}" height="82" rx="10" fill="${b.col}" opacity="0.14" stroke="${b.col}" stroke-width="1.8"/>
          <text x="${b.x + b.w / 2}" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="${b.col}">${b.t}</text>
          <text x="${b.x + b.w / 2}" y="88" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--ink)">${b.sub}</text>
          <text x="${b.x + b.w / 2}" y="108" text-anchor="middle" font-size="8.4" fill="var(--ink-secondary)">${b.f}</text>
        `).join("")}
        <rect x="18" y="138" width="782" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="410" y="158" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--ink)">1,2-Shift Priority:  H⁻ &gt; Ph⁻ &gt; R⁻   ·   Ring Exp: 4→5, 5→6   ·   Bredt's Rule: NO bridgehead C=C   ·   SₙAr: −NO₂ o/p to LG (F fastest!)</text>
      </svg>
    </div>`;
  }

  /* ===================== CHAPTER-TO-CONTENT MAPS ===================== */
  const PHY_FG = {
    P1: [0], P2: [0], P3: [0], P4: [0], P5: [0], P6: [0], P7: [0], P27: [0],
    P8: [1], P9: [1], P10: [1], P11: [1],
    P12: [2], P13: [2],
    P14: [3], P15: [3], P16: [3],
    P17: [4], P18: [4], P19: [4], P20: [4],
    P21: [5], P22: [5], P23: [5], P24: [5], P25: [5], P26: [5],
  };
  const PHY_SVGS = {
    P1: [svgErrorAndInstruments],
    P2: [svgWpeCircTrap],
    P3: [svgWpeCircTrap],
    P4: [svgWpeCircTrap],
    P27: [svgErrorAndInstruments],
    P6: [svgRollingRace],
    P10: [svgThermoPV],
    P11: [svgThermoPV],
    P19: [svgLcrAndLogic],
    P26: [svgLcrAndLogic],
    P20: [svgPhotoelectricAndEM],
    P23: [svgPhotoelectricAndEM],
    P21: [svgOpticsSignMap],
    P22: [svgWaveOpticsAtlas],
  };

  const MATH_FG = {
    M1: [0], M3: [0], M4: [0], M5: [0], M6: [0], M7: [0],
    M8: [1], M9: [1],
    M2: [2],
    M10: [3], M11: [3], M12: [3],
    M13: [4], M14: [4], M15: [4], M16: [4],
    M17: [5], M18: [5], M19: [5], M20: [5], M21: [5],
  };
  function svgTrigAllSixGraphs() {
    // Helper to map (x, y) into a mini panel box
    const panel = (idx, title, range, period, drawFn, col) => {
      const c = idx % 3, r = Math.floor(idx / 3);
      const px = 14 + c * 268, py = 12 + r * 116;
      const w = 256, h = 106;
      const ox = px + w / 2, oy = py + 62;
      const sx = 30, sy = 16; // scale per rad / per unit
      return `<g>
        <rect x="${px}" y="${py}" width="${w}" height="${h}" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="${px + 10}" y="${py + 16}" font-size="10.2" font-weight="800" fill="${col}">${title}</text>
        <text x="${px + w - 10}" y="${py + 16}" text-anchor="end" font-size="7.8" font-weight="700" fill="var(--ink-muted)">T = ${period} · ${range}</text>
        <line x1="${px + 12}" y1="${oy}" x2="${px + w - 12}" y2="${oy}" stroke="var(--ink-muted)" stroke-width="1"/>
        <line x1="${ox}" y1="${py + 25}" x2="${ox}" y2="${py + h - 8}" stroke="var(--ink-muted)" stroke-width="1"/>
        ${drawFn(ox, oy, sx, sy, px + 12, px + w - 12, py + 26, py + h - 9, col)}
      </g>`;
    };
    const curve = (ox, oy, sx, sy, x0, x1, ymin, ymax, fn, col, jump = 2.6) => {
      let segs = [], cur = [];
      const n = 120;
      for (let i = 0; i <= n; i++) {
        const vx = x0 + (x1 - x0) * (i / n);
        const x = (vx - ox) / sx;
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > 3.6) {
          if (cur.length > 1) segs.push(cur);
          cur = [];
          continue;
        }
        const vy = Math.max(ymin, Math.min(ymax, oy - y * sy));
        if (cur.length && Math.abs(vy - cur[cur.length - 1][1]) > jump * sy * 0.9) {
          if (cur.length > 1) segs.push(cur);
          cur = [];
        }
        cur.push([vx, vy]);
      }
      if (cur.length > 1) segs.push(cur);
      return segs.map((s) => `<polyline fill="none" stroke="${col}" stroke-width="2.1" points="${s.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")}"/>`).join("");
    };
    const asym = (ox, sx, y0, y1, xs) =>
      xs.map((a) => `<line x1="${(ox + a * sx).toFixed(1)}" y1="${y0}" x2="${(ox + a * sx).toFixed(1)}" y2="${y1}" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2.5" opacity="0.65"/>`).join("");

    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>〰️ All 6 Trigonometric Function Graphs (Period, Range, Asymptotes &amp; ASTC)</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="unitcircle">Open Unit Circle Lab →</button>
      </div>
      <svg viewBox="0 0 820 274" class="c100-chart-svg" role="img" aria-label="Graphs of sin, cos, tan, cot, sec, and cosec with asymptotes and periods">
        ${panel(0, "sin x (odd)", "[−1, 1]", "2π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          curve(ox, oy, sx, sy * 1.45, x0, x1, y0, y1, Math.sin, col) +
          `<text x="${(ox + 1.57 * sx).toFixed(1)}" y="${oy + 11}" text-anchor="middle" font-size="7.2" fill="var(--ink-muted)">π/2</text>` +
          `<text x="${(ox + 3.14 * sx).toFixed(1)}" y="${oy + 11}" text-anchor="middle" font-size="7.2" fill="var(--ink-muted)">π</text>`, "#2563eb")}
        ${panel(1, "cos x (even)", "[−1, 1]", "2π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          curve(ox, oy, sx, sy * 1.45, x0, x1, y0, y1, Math.cos, col) +
          `<text x="${ox + 4}" y="${oy - 1.45 * sy + 3}" font-size="7.2" fill="var(--ink-muted)">1</text>`, "#16a34a")}
        ${panel(2, "tan x (odd)", "ℝ", "π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          asym(ox, sx, y0, y1, [-Math.PI / 2, Math.PI / 2]) +
          curve(ox, oy, sx, sy * 0.55, x0, x1, y0, y1, Math.tan, col, 2.2), "#d97706")}
        ${panel(3, "cot x (odd)", "ℝ", "π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          asym(ox, sx, y0, y1, [-Math.PI, 0, Math.PI]) +
          curve(ox, oy, sx, sy * 0.55, x0, x1, y0, y1, (x) => 1 / Math.tan(x), col, 2.2), "#7c3aed")}
        ${panel(4, "sec x (even)", "|y|≥1", "2π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          asym(ox, sx, y0, y1, [-Math.PI / 2, Math.PI / 2]) +
          curve(ox, oy, sx, sy * 0.65, x0, x1, y0, y1, (x) => 1 / Math.cos(x), col, 2.2), "#dc2626")}
        ${panel(5, "csc x (odd)", "|y|≥1", "2π", (ox, oy, sx, sy, x0, x1, y0, y1, col) =>
          asym(ox, sx, y0, y1, [-Math.PI, 0, Math.PI]) +
          curve(ox, oy, sx, sy * 0.65, x0, x1, y0, y1, (x) => 1 / Math.sin(x), col, 2.2), "#0284c7")}
        <rect x="14" y="242" width="792" height="24" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="410" y="258" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--ink)">ASTC Sign Rule: Q1 All(+) · Q2 Sin/Csc(+) · Q3 Tan/Cot(+) · Q4 Cos/Sec(+)   |   90°/270° flip cofunction · 180°/360° keep   |   |sin x|+|cos x| has T = π/2!</text>
      </svg>
    </div>`;
  }

  function svgTrigIdentitiesMap() {
    const cards = [
      { x: 14, w: 192, t: "Special Exact Values", col: "#2563eb", lines: ["sin 15° = (√6−√2)/4", "cos 15° = (√6+√2)/4", "sin 18° = (√5−1)/4", "cos 36° = (√5+1)/4", "tan 15° = 2−√3 · 75° = 2+√3"] },
      { x: 214, w: 192, t: "Double / Triple / Prod.", col: "#16a34a", lines: ["1−cos 2θ = 2 sin²θ", "1+cos 2θ = 2 cos²θ", "sin 3θ = 3s − 4s³", "cos 3θ = 4c³ − 3c", "Π sin(60°±θ,θ) = ¼ sin 3θ"] },
      { x: 414, w: 192, t: "General Solutions", col: "#d97706", lines: ["sin x = sin α: nπ+(−1)ⁿα", "cos x = cos α: 2nπ ± α", "tan x = tan α: nπ + α", "All 3 squares: nπ ± α", "Never cancel sin x / cos x!"] },
      { x: 614, w: 192, t: "Range & Telescoping", col: "#7c3aed", lines: ["a sin x + b cos x ∈ [−R, R]", "where R = √(a² + b²)", "a tan²x + b cot²x ≥ 2√ab", "Π cos(2ᵏθ) = sin(2ⁿθ)/(2ⁿsinθ)", "A+B+C=π: Σ tan = Π tan"] },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🧭 Trigonometry Identity, General Solution &amp; Range Speed Poster</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="itfwave">Open ITF Sawtooth Lab →</button>
      </div>
      <svg viewBox="0 0 820 148" class="c100-chart-svg" role="img" aria-label="Exact trig values, double and triple angle identities, general solutions, and range tricks">
        ${cards.map((c) => `
          <rect x="${c.x}" y="12" width="${c.w}" height="124" rx="11" fill="${c.col}" opacity="0.11" stroke="${c.col}" stroke-width="1.7"/>
          <text x="${c.x + c.w / 2}" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="${c.col}">${c.t}</text>
          ${c.lines.map((l, i) => `<text x="${c.x + 12}" y="${51 + i * 17}" font-size="8.7" font-weight="700" fill="var(--ink)">• ${l}</text>`).join("")}
        `).join("")}
      </svg>
    </div>`;
  }

  function svgAllFunctionGraphsAtlas() {
    const mini = (idx, title, tag, fn, opts = {}) => {
      const c = idx % 4, r = Math.floor(idx / 4);
      const px = 14 + c * 200, py = 12 + r * 92;
      const w = 190, h = 82;
      const ox = opts.oxFrac != null ? px + w * opts.oxFrac : px + w / 2;
      const oy = opts.oyFrac != null ? py + h * opts.oyFrac : py + 50;
      const sx = opts.sx || 20, sy = opts.sy || 12;
      const xmin = opts.xmin ?? -3.6, xmax = opts.xmax ?? 3.6;
      const col = opts.col || "#2563eb";
      let segs = [], cur = [];
      const steps = 110;
      for (let i = 0; i <= steps; i++) {
        const x = xmin + (xmax - xmin) * (i / steps);
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > (opts.ymax || 4.5)) {
          if (cur.length > 1) segs.push(cur);
          cur = [];
          continue;
        }
        const vx = ox + x * sx;
        const vy = oy - y * sy;
        if (vx < px + 8 || vx > px + w - 8 || vy < py + 22 || vy > py + h - 6) {
          if (cur.length > 1) segs.push(cur);
          cur = [];
          continue;
        }
        if (cur.length && opts.jump && Math.abs(vy - cur[cur.length - 1][1]) > opts.jump) {
          if (cur.length > 1) segs.push(cur);
          cur = [];
        }
        cur.push([vx, vy]);
      }
      if (cur.length > 1) segs.push(cur);
      return `<g>
        <rect x="${px}" y="${py}" width="${w}" height="${h}" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="${px + 9}" y="${py + 15}" font-size="9.2" font-weight="800" fill="${col}">${title}</text>
        <text x="${px + w - 8}" y="${py + 15}" text-anchor="end" font-size="7.3" font-weight="700" fill="var(--ink-muted)">${tag}</text>
        <line x1="${px + 8}" y1="${oy}" x2="${px + w - 8}" y2="${oy}" stroke="var(--ink-muted)" stroke-width="0.9"/>
        <line x1="${ox}" y1="${py + 21}" x2="${ox}" y2="${py + h - 5}" stroke="var(--ink-muted)" stroke-width="0.9"/>
        ${segs.map((s) => `<polyline fill="none" stroke="${col}" stroke-width="2" points="${s.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")}"/>`).join("")}
        ${opts.extra ? opts.extra(ox, oy, sx, sy, col) : ""}
      </g>`;
    };
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📊 All 12 Standard Function Graphs Wall (JEE Main Toolkit)</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="grapher">Open Interactive Grapher →</button>
      </div>
      <svg viewBox="0 0 820 296" class="c100-chart-svg" role="img" aria-label="12 standard function graphs including modulus, signum, floor, fractional part, exponential, log, reciprocal, root, x+1/x, and sin(x)/x">
        ${mini(0, "x² (even)", "[0,∞)", (x) => x * x, { oyFrac: 0.78, sy: 6, col: "#2563eb" })}
        ${mini(1, "x³ (odd)", "bijective", (x) => x * x * x, { oyFrac: 0.62, sy: 2.2, xmin: -2.6, xmax: 2.6, sx: 26, col: "#16a34a" })}
        ${mini(2, "|x| (kink 0)", "not diff.", Math.abs, { oyFrac: 0.78, sy: 10, col: "#d97706" })}
        ${mini(3, "sgn(x)", "{−1,0,1}", (x) => (Math.abs(x) < 0.08 ? NaN : x > 0 ? 1 : -1), { oyFrac: 0.62, sy: 16, col: "#dc2626", extra: (ox, oy, sx, sy, col) => `<circle cx="${ox}" cy="${oy}" r="2.6" fill="${col}"/>` })}
        ${mini(4, "⌊x⌋ (GIF)", "rng ℤ", (x) => Math.floor(x), { oyFrac: 0.62, sy: 9, sx: 22, jump: 6, col: "#7c3aed" })}
        ${mini(5, "{x} = x−⌊x⌋", "T=1 [0,1)", (x) => x - Math.floor(x), { oyFrac: 0.74, sy: 24, sx: 24, jump: 14, col: "#0284c7" })}
        ${mini(6, "eˣ (a>1)", "(0,∞)", Math.exp, { oyFrac: 0.8, sy: 6, xmin: -3.2, xmax: 2.1, sx: 22, col: "#16a34a", extra: (ox, oy, sx, sy) => `<circle cx="${ox}" cy="${oy - sy}" r="2.3" fill="var(--ink)"/>` })}
        ${mini(7, "ln x", "x > 0", (x) => (x > 0.05 ? Math.log(x) : NaN), { oxFrac: 0.25, oyFrac: 0.65, xmin: 0.06, xmax: 5.5, sx: 22, sy: 12, col: "#2563eb", extra: (ox, oy, sx) => `<circle cx="${ox + sx}" cy="${oy}" r="2.3" fill="var(--ink)"/>` })}
        ${mini(8, "1/x (odd)", "ℝ−{0}", (x) => (Math.abs(x) < 0.14 ? NaN : 1 / x), { oyFrac: 0.62, sy: 9, sx: 22, col: "#dc2626" })}
        ${mini(9, "√x", "x,y ≥ 0", (x) => (x >= 0 ? Math.sqrt(x) : NaN), { oxFrac: 0.22, oyFrac: 0.78, xmin: 0, xmax: 6.2, sx: 20, sy: 15, col: "#d97706" })}
        ${mini(10, "x + 1/x", "|y| ≥ 2!", (x) => (Math.abs(x) < 0.18 ? NaN : x + 1 / x), { oyFrac: 0.62, sy: 5.5, sx: 20, ymax: 4.9, col: "#7c3aed" })}
        ${mini(11, "sin(x)/x", "hole (0,1)", (x) => (Math.abs(x) < 0.12 ? NaN : Math.sin(x) / x), { oyFrac: 0.72, sy: 26, xmin: -8.2, xmax: 8.2, sx: 9.8, col: "#0284c7", extra: (ox, oy, sx, sy, col) => `<circle cx="${ox}" cy="${oy - sy}" r="2.8" fill="var(--bg-subtle)" stroke="${col}" stroke-width="1.6"/>` })}
      </svg>
    </div>`;
  }

  function svgGraphTransformAtlas() {
    const drawTx = (idx, title, desc, drawCurves) => {
      const c = idx % 3, r = Math.floor(idx / 3);
      const px = 14 + c * 268, py = 12 + r * 98;
      const w = 256, h = 88;
      const ox = px + w / 2, oy = py + 54;
      return `<g>
        <rect x="${px}" y="${py}" width="${w}" height="${h}" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="${px + 10}" y="${py + 16}" font-size="9.8" font-weight="800" fill="var(--ink)">${title}</text>
        <text x="${px + w - 10}" y="${py + 16}" text-anchor="end" font-size="7.6" font-weight="700" fill="var(--accent)">${desc}</text>
        <line x1="${px + 16}" y1="${oy}" x2="${px + w - 16}" y2="${oy}" stroke="var(--ink-muted)" stroke-width="0.9"/>
        <line x1="${ox}" y1="${py + 24}" x2="${ox}" y2="${py + h - 7}" stroke="var(--ink-muted)" stroke-width="0.9"/>
        ${drawCurves(ox, oy)}
      </g>`;
    };
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🔀 Graph Transformation Visual Cheat-Sheet (Dashed Parent → Solid Result)</strong>
        <button type="button" class="c100-btn" data-m100-jump-lab="grapher">Try Transformations Live →</button>
      </div>
      <svg viewBox="0 0 820 210" class="c100-chart-svg" role="img" aria-label="6 function graph transformations comparing dashed parent and solid transformed curves">
        ${drawTx(0, "y = f(x − h) + k", "Shift R by h, U by k", (ox, oy) =>
          `<path d="M ${ox - 46} ${oy - 22} L ${ox} ${oy} L ${ox + 46} ${oy - 22}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.5"/>` +
          `<path d="M ${ox - 16} ${oy - 32} L ${ox + 30} ${oy - 10} L ${ox + 76} ${oy - 32}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`)}
        ${drawTx(1, "y = −f(x) vs f(−x)", "x-flip vs y-flip", (ox, oy) =>
          `<path d="M ${ox - 42} ${oy + 12} Q ${ox} ${oy - 24} ${ox + 42} ${oy - 8}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.4"/>` +
          `<path d="M ${ox - 42} ${oy - 12} Q ${ox} ${oy + 24} ${ox + 42} ${oy + 8}" fill="none" stroke="#dc2626" stroke-width="2.2"/>` +
          `<text x="${ox + 50}" y="${oy + 12}" font-size="7.6" font-weight="800" fill="#dc2626">−f(x)</text>`)}
        ${drawTx(2, "y = |f(x)|", "Bounce − part UP!", (ox, oy) =>
          `<path d="M ${ox - 56} ${oy - 20} L ${ox - 20} ${oy + 18} L ${ox + 18} ${oy - 18} L ${ox + 56} ${oy + 14}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.4"/>` +
          `<path d="M ${ox - 56} ${oy - 20} L ${ox - 38} ${oy} L ${ox - 20} ${oy - 18} L ${ox} ${oy} L ${ox + 18} ${oy - 18} L ${ox + 38} ${oy} L ${ox + 56} ${oy - 14}" fill="none" stroke="#16a34a" stroke-width="2.4"/>`)}
        ${drawTx(3, "y = f(|x|)", "Drop x&lt;0, mirror R→L", (ox, oy) =>
          `<path d="M ${ox - 52} ${oy + 18} L ${ox} ${oy - 18} L ${ox + 52} ${oy + 12}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.4"/>` +
          `<path d="M ${ox - 52} ${oy + 12} L ${ox} ${oy - 18} L ${ox + 52} ${oy + 12}" fill="none" stroke="#d97706" stroke-width="2.4"/>`)}
        ${drawTx(4, "|y| = f(x)", "Keep y≥0, mirror ↓", (ox, oy) =>
          `<path d="M ${ox - 46} ${oy + 12} Q ${ox} ${oy - 26} ${ox + 46} ${oy + 12}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.4"/>` +
          `<path d="M ${ox - 34} ${oy} Q ${ox} ${oy - 24} ${ox + 34} ${oy} Q ${ox} ${oy + 24} ${ox - 34} ${oy}" fill="none" stroke="#7c3aed" stroke-width="2.2"/>`)}
        ${drawTx(5, "y = f(bx), b &gt; 1", "Compress X by 1/b", (ox, oy) =>
          `<path d="M ${ox - 84} ${oy} Q ${ox - 42} ${oy - 26} ${ox} ${oy} Q ${ox + 42} ${oy + 26} ${ox + 84} ${oy}" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 2.5" stroke-width="1.4"/>` +
          `<path d="M ${ox - 42} ${oy} Q ${ox - 21} ${oy - 26} ${ox} ${oy} Q ${ox + 21} ${oy + 26} ${ox + 42} ${oy}" fill="none" stroke="#0284c7" stroke-width="2.4"/>`)}
      </svg>
    </div>`;
  }

  const MATH_SVGS = {
    M1: [svgAllFunctionGraphsAtlas, svgGraphTransformAtlas, svgWavyLogAtlas],
    M2: [svgTrigAllSixGraphs, svgTrigIdentitiesMap, svgItfBranches],
    M3: [svgComplexRootsUnity],
    M8: [svgMatrixAdjointChain],
    M14: [svgDefIntFlow],
    M15: [svgAreaShortcuts],
    M18: [svgConicMap],
    M19: [svgConicMap],
  };

  function svgAnionGroupTree() {
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🧫 Full Anion Analysis Flowchart — Group A (dil. H₂SO₄) · B (conc. H₂SO₄) · C (Independent)</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="saltanalysis">Open Salt &amp; Anion Lab →</button>
      </div>
      <svg viewBox="0 0 820 198" class="c100-chart-svg" role="img" aria-label="Anion analysis flowchart showing Group A dilute H2SO4, Group B concentrated H2SO4, and Group C independent tests">
        <rect x="14" y="14" width="256" height="170" rx="12" fill="#0284c7" opacity="0.11" stroke="#0284c7" stroke-width="1.8"/>
        <text x="142" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">Group A · dil. H₂SO₄</text>
        <text x="26" y="58" font-size="9.2" font-weight="700" fill="var(--ink)">• CO₃²⁻ → CO₂ (lime milky)</text>
        <text x="26" y="78" font-size="9.2" font-weight="700" fill="var(--ink)">• S²⁻ → H₂S (Pb-Ac black, violet)</text>
        <text x="26" y="98" font-size="9.2" font-weight="700" fill="var(--ink)">• SO₃²⁻ → SO₂ (Cr₂O₇²⁻ GREEN!)</text>
        <text x="26" y="118" font-size="9.2" font-weight="700" fill="var(--ink)">• NO₂⁻ → brown NO₂ (even dil.!)</text>
        <text x="26" y="138" font-size="9.2" font-weight="700" fill="var(--ink)">• CH₃COO⁻ → vinegar / red Fe³⁺</text>
        <text x="26" y="166" font-size="8.4" fill="var(--ink-secondary)">Trap: SO₂ &amp; CO₂ both turn lime milky!</text>

        <rect x="282" y="14" width="256" height="170" rx="12" fill="#d97706" opacity="0.11" stroke="#d97706" stroke-width="1.8"/>
        <text x="410" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Group B · conc. H₂SO₄</text>
        <text x="294" y="58" font-size="9.2" font-weight="700" fill="var(--ink)">• Cl⁻ → HCl · Chromyl CrO₂Cl₂ red</text>
        <text x="294" y="78" font-size="9.2" font-weight="700" fill="var(--ink)">• Br⁻ → Br₂ orange layer (CCl₄)</text>
        <text x="294" y="98" font-size="9.2" font-weight="700" fill="var(--ink)">• I⁻ → I₂ violet layer (starch blue)</text>
        <text x="294" y="118" font-size="9.2" font-weight="700" fill="var(--ink)">• NO₃⁻ → Brown Ring (Fe in +1!)</text>
        <text x="294" y="138" font-size="9.2" font-weight="700" fill="var(--ink)">• C₂O₄²⁻ → CO+CO₂ · KMnO₄ clear</text>
        <text x="294" y="166" font-size="8.4" fill="var(--ink-secondary)">Covalent Ag/Pb/Hg/Sn Cl FAIL Chromyl!</text>

        <rect x="550" y="14" width="256" height="170" rx="12" fill="#16a34a" opacity="0.11" stroke="#16a34a" stroke-width="1.8"/>
        <text x="678" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">Group C · Independent</text>
        <text x="562" y="64" font-size="9.4" font-weight="700" fill="var(--ink)">• SO₄²⁻ + HCl + BaCl₂</text>
        <text x="572" y="81" font-size="8.9" fill="var(--ink-secondary)">Thick white BaSO₄ (insol. conc. HCl)</text>
        <text x="562" y="110" font-size="9.4" font-weight="700" fill="var(--ink)">• PO₄³⁻ + conc. HNO₃ + Molybdate</text>
        <text x="572" y="127" font-size="8.9" fill="var(--ink-secondary)">Canary yellow (NH₄)₃PO₄·12MoO₃</text>
        <text x="562" y="154" font-size="8.5" font-weight="700" fill="#dc2626">Always prep Soda Extract (1:3 Na₂CO₃)</text>
        <text x="562" y="168" font-size="8.4" fill="var(--ink-secondary)">Remove PO₄³⁻/C₂O₄²⁻/BO₃³⁻/F⁻ pre-Grp III</text>
      </svg>
    </div>`;
  }

  function svgLassaigneFlow() {
    const branches = [
      { x: 18, w: 150, t: "N (NaCN)", r: "FeSO₄ + FeCl₃", c: "Prussian Blue", col: "#2563eb" },
      { x: 178, w: 150, t: "S (Na₂S)", r: "Na-Nitroprusside", c: "Purple / Violet", col: "#7c3aed" },
      { x: 338, w: 150, t: "N + S (NaSCN)", r: "FeCl₃ (normal Na)", c: "Blood-Red Complex", col: "#dc2626" },
      { x: 498, w: 150, t: "Cl / Br / I", r: "Boil HNO₃ + AgNO₃", c: "Wht / Pale / Yel", col: "#d97706" },
      { x: 658, w: 148, t: "P (Na₃PO₄)", r: "HNO₃ + Molybdate", c: "Canary Yellow", col: "#16a34a" },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🧪 Organic Compound Elemental Analysis — Lassaigne's Sodium Fusion Map</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="orgtests">Open Organic Tests Lab →</button>
      </div>
      <svg viewBox="0 0 820 186" class="c100-chart-svg" role="img" aria-label="Lassaigne sodium fusion extract tests for nitrogen, sulphur, N plus S, halogens, and phosphorus">
        <rect x="230" y="12" width="360" height="32" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <text x="410" y="32" text-anchor="middle" font-size="10.4" font-weight="800" fill="var(--ink)">Organic Compound + Na (Δ, fuse) → Quench in H₂O → Filter (SFE)</text>
        ${branches.map((b) => `
          <line x1="410" y1="44" x2="${b.x + b.w / 2}" y2="62" stroke="var(--ink-muted)" stroke-width="1.4"/>
          <rect x="${b.x}" y="62" width="${b.w}" height="74" rx="10" fill="${b.col}" opacity="0.14" stroke="${b.col}" stroke-width="1.8"/>
          <text x="${b.x + b.w / 2}" y="83" text-anchor="middle" font-size="10.2" font-weight="800" fill="${b.col}">${b.t}</text>
          <text x="${b.x + b.w / 2}" y="103" text-anchor="middle" font-size="8.7" font-weight="700" fill="var(--ink)">${b.r}</text>
          <text x="${b.x + b.w / 2}" y="122" text-anchor="middle" font-size="8.8" font-weight="700" fill="${b.col}">${b.c}</text>
        `).join("")}
        <rect x="18" y="148" width="788" height="28" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="412" y="166" text-anchor="middle" font-size="9" font-weight="800" fill="var(--ink)">Traps: Excess Na breaks NaSCN → NaCN+Na₂S · Boil HNO₃ removes HCN/H₂S · Kjeldahl FAILS on −NO₂, azo &amp; pyridine · Beilstein false+ on urea/thiourea!</text>
      </svg>
    </div>`;
  }

  function svgSaltDryAndBeadAtlas() {
    const flames = [
      ["Li⁺/Sr²⁺", "#dc2626", "Crimson"],
      ["Na⁺", "#f59e0b", "Golden Yel"],
      ["K⁺", "#a855f7", "Lilac*"],
      ["Ca²⁺", "#ea580c", "Brick Red"],
      ["Ba²⁺", "#22c55e", "Apple Grn"],
      ["Cu²⁺", "#06b6d4", "Blue-Grn"],
      ["Be/Mg", "#64748b", "NO Colour"],
    ];
    const beads = [
      ["Cu²⁺", "#2563eb", "Blue", "#dc2626", "Red"],
      ["Fe", "#eab308", "Yel", "#16a34a", "Bottle G"],
      ["Co²⁺", "#1d4ed8", "Deep B", "#1d4ed8", "Deep B"],
      ["Ni²⁺", "#92400e", "Brown", "#64748b", "Grey"],
      ["Mn²⁺", "#9333ea", "Violet", "#e2e8f0", "Clear"],
      ["Cr³⁺", "#15803d", "Green", "#15803d", "Green"],
    ];
    const solids = [
      ["Cu²⁺", "#0284c7", "Blue"],
      ["Ni²⁺", "#16a34a", "Bright G"],
      ["Fe²⁺", "#86efac", "Pale G"],
      ["Fe³⁺", "#b45309", "Brn-Yel"],
      ["Co²⁺", "#ec4899", "Pink"],
      ["Mn²⁺", "#fbcfe8", "Pale Pk"],
      ["Cr³⁺", "#14532d", "Dark G"],
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🔥 Preliminary Dry Tests: Flame Colours, Borax Bead, Co(NO₃)₂ Ash &amp; Solid Salt Colours</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="saltanalysis">Open Flame &amp; Bead Lab →</button>
      </div>
      <svg viewBox="0 0 820 222" class="c100-chart-svg" role="img" aria-label="Flame test colours, borax bead oxidising and reducing colours, cobalt nitrate ash test, and dry solid salt colours">
        <rect x="14" y="12" width="470" height="84" rx="11" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="28" y="30" font-size="10.2" font-weight="800" fill="var(--ink)">A. Bunsen Flame Test (Pt wire + conc. HCl · *K⁺ via blue cobalt glass)</text>
        ${flames.map(([ion, col, lbl], i) => {
          const cx = 52 + i * 64;
          return `<g>
            <path d="M ${cx - 10} 68 Q ${cx - 12} 50 ${cx} 38 Q ${cx + 12} 50 ${cx + 10} 68 Z" fill="${col}" opacity="${ion === "Be/Mg" ? "0.28" : "0.92"}"/>
            <text x="${cx}" y="79" text-anchor="middle" font-size="8.6" font-weight="800" fill="var(--ink)">${ion}</text>
            <text x="${cx}" y="90" text-anchor="middle" font-size="7.6" fill="var(--ink-secondary)">${lbl}</text>
          </g>`;
        }).join("")}

        <rect x="14" y="106" width="470" height="72" rx="11" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="28" y="124" font-size="10.2" font-weight="800" fill="var(--ink)">B. Solid Salt Colours (Dry Preliminary Check) · Charcoal Ash (Co(NO₃)₂)</text>
        ${solids.map(([ion, col, lbl], i) => {
          const x = 28 + i * 63;
          return `<g>
            <rect x="${x}" y="132" width="55" height="22" rx="6" fill="${col}" stroke="var(--border-strong)" stroke-width="0.9"/>
            <text x="${x + 27.5}" y="146" text-anchor="middle" font-size="8.4" font-weight="800" fill="${["#86efac","#fbcfe8"].includes(col) ? "#0f172a" : "#ffffff"}">${ion}</text>
            <text x="${x + 27.5}" y="167" text-anchor="middle" font-size="7.6" fill="var(--ink-secondary)">${lbl}</text>
          </g>`;
        }).join("")}

        <rect x="498" y="12" width="308" height="166" rx="11" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="512" y="30" font-size="10.2" font-weight="800" fill="var(--ink)">C. Borax Bead (Cold): Ox vs Red Flame</text>
        <text x="615" y="45" text-anchor="middle" font-size="7.8" font-weight="800" fill="#2563eb">OXIDISING</text>
        <text x="735" y="45" text-anchor="middle" font-size="7.8" font-weight="800" fill="var(--ink-muted)">REDUCING</text>
        ${beads.map(([ion, c1, n1, c2, n2], i) => {
          const y = 62 + i * 19;
          return `<g>
            <text x="514" y="${y + 3}" font-size="8.8" font-weight="800" fill="var(--ink)">${ion}</text>
            <circle cx="585" cy="${y}" r="6.5" fill="${c1}" stroke="var(--border-strong)" stroke-width="1"/>
            <text x="597" y="${y + 3}" font-size="8.2" font-weight="700" fill="var(--ink-secondary)">${n1}</text>
            <circle cx="702" cy="${y}" r="6.5" fill="${c2}" stroke="var(--border-strong)" stroke-width="1"/>
            <text x="714" y="${y + 3}" font-size="8.2" font-weight="700" fill="var(--ink-secondary)">${n2}</text>
          </g>`;
        }).join("")}

        <rect x="14" y="186" width="792" height="26" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="410" y="203" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--ink)">Charcoal + Co(NO₃)₂ Ash:  Al³⁺ Thenard's Blue  ·  Zn²⁺ Rinmann's Green  ·  Mg²⁺ Pink   |   OS Order: H₂O → hot H₂O → dil. HCl → conc. HCl   |   Anions: 1:3 Na₂CO₃ Extract</text>
      </svg>
    </div>`;
  }

  function svgOrgFunctionalAtlas() {
    const tubes = [
      { t: "Unsat.", r: "Br₂ / CCl₄", c1: "#f97316", c2: "#e2e8f0", out: "→ Clear", note: "Baeyer: clear" },
      { t: "1°/2°/3° OH", r: "Lucas Test", c1: "#f8fafc", c2: "#cbd5e1", out: "3° Instant!", note: "2° 5m · 1° —" },
      { t: "Victor–Meyer", r: "R–B–C Rule", c1: "#dc2626", c2: "#2563eb", out: "1°R · 2°B", note: "3° Colourless" },
      { t: "Phenol", r: "Neut. FeCl₃", c1: "#7e22ce", c2: "#7e22ce", out: "Violet", note: "Br₂: Wht ppt" },
      { t: "C=O Both", r: "2,4-DNP", c1: "#f59e0b", c2: "#ea580c", out: "Yel-Org", note: "Ald. & Ket." },
      { t: "Aldehyde", r: "Tollens'", c1: "#cbd5e1", c2: "#94a3b8", out: "Ag Mirror", note: "PhCHO ✓" },
      { t: "Aliph. –CHO", r: "Fehling's", c1: "#b91c1c", c2: "#b91c1c", out: "Red Cu₂O", note: "PhCHO ✗!" },
      { t: "CH₃CO–", r: "Iodoform", c1: "#eab308", c2: "#eab308", out: "Yel CHI₃", note: "EtOH ✓" },
      { t: "–COOH", r: "NaHCO₃", c1: "#e0f2fe", c2: "#38bdf8", out: "CO₂ ↑↑", note: "Picric acid ✓" },
      { t: "Hinsberg", r: "PhSO₂Cl", c1: "#16a34a", c2: "#94a3b8", out: "1° Sol KOH", note: "2° Insol · 3° —" },
      { t: "Ar–NH₂", r: "Azo Dye", c1: "#ef4444", c2: "#f97316", out: "Scarlet", note: "0–5°C β-naph" },
      { t: "Carb/Prot.", r: "Molisch/Biu.", c1: "#9333ea", c2: "#facc15", out: "Violet*", note: "Xantho: Yel" },
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>🧪 Organic Compound Functional Group Colour Atlas (11th &amp; 12th CBSE Practicals — 12 Test Tubes)</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="orgtests">Open Organic Tubes Lab →</button>
      </div>
      <svg viewBox="0 0 820 264" class="c100-chart-svg" role="img" aria-label="12 organic functional group test tubes showing characteristic colours and precipitates">
        ${tubes.map((tb, i) => {
          const col = i % 6, row = Math.floor(i / 6);
          const x = 18 + col * 132, y = 14 + row * 116;
          return `<g>
            <rect x="${x}" y="${y}" width="122" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            <text x="${x + 61}" y="${y + 16}" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink)">${tb.t}</text>
            <text x="${x + 61}" y="${y + 28}" text-anchor="middle" font-size="7.9" font-weight="700" fill="var(--accent)">${tb.r}</text>
            <rect x="${x + 43}" y="${y + 34}" width="36" height="42" rx="12" fill="none" stroke="var(--ink-muted)" stroke-width="1.4"/>
            <path d="M ${x + 46} ${y + 52} L ${x + 61} ${y + 52} L ${x + 61} ${y + 73} L ${x + 54} ${y + 73} Q ${x + 46} ${y + 73} ${x + 46} ${y + 65} Z" fill="${tb.c1}"/>
            <path d="M ${x + 61} ${y + 52} L ${x + 76} ${y + 52} L ${x + 76} ${y + 65} Q ${x + 76} ${y + 73} ${x + 68} ${y + 73} L ${x + 61} ${y + 73} Z" fill="${tb.c2}"/>
            <text x="${x + 61}" y="${y + 89}" text-anchor="middle" font-size="8.4" font-weight="800" fill="var(--ink)">${tb.out}</text>
            <text x="${x + 61}" y="${y + 100}" text-anchor="middle" font-size="7.6" fill="var(--ink-secondary)">${tb.note}</text>
          </g>`;
        }).join("")}
        <text x="410" y="254" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--ink-muted)">*Biuret = violet (≥2 peptide bonds; fails free amino acids)  ·  Molisch = violet ring (all carbs)  ·  Seliwanoff = cherry-red (ketose/fructose)  ·  Ninhydrin = purple</text>
      </svg>
    </div>`;
  }

  function svgOrgQuantPurifyAtlas() {
    const quants = [
      { x: 14, w: 190, t: "Liebig (%C, %H)", s: "CuO, Δ → H₂O + CO₂", f: "%C=(12/44)·m₁/m · %H=(2/18)·m₂/m", col: "#2563eb" },
      { x: 214, w: 190, t: "Dumas (%N · ALL)", s: "CuO, Δ → N₂ gas", f: "%N=(28/22400)·V_STP/m ×100", col: "#16a34a" },
      { x: 414, w: 190, t: "Kjeldahl (%N)", s: "H₂SO₄ → NH₃ titrate", f: "%N = 1.4·N·V/m  (✗ NO₂/azo/pyr)", col: "#dc2626" },
      { x: 614, w: 192, t: "Carius (%X, %S, %P)", s: "Fuming HNO₃ sealed", f: "AgX · BaSO₄(32/233) · Mg₂P₂O₇", col: "#d97706" },
    ];
    const purifs = [
      ["Sublimation", "Camphor, I₂, C₁₀H₈"],
      ["Crystallisation", "Solubility diff."],
      ["Simple Dist.", "ΔTb > 25°C"],
      ["Fractional", "ΔTb < 25°C"],
      ["Reduced-P", "Glycerol (decomp.)"],
      ["Steam Dist.", "Aniline + H₂O"],
      ["Chromatog.", "R_f = d_s / d_f"],
    ];
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>📐 Organic Quantitative Estimation (%C, H, N, X, S, P) &amp; Purification Selector</strong>
        <button type="button" class="c100-btn" data-c100-jump-lab="orgtests">Open Organic Lab →</button>
      </div>
      <svg viewBox="0 0 820 164" class="c100-chart-svg" role="img" aria-label="Quantitative estimation formulas Liebig Dumas Kjeldahl Carius and 7 organic purification methods">
        ${quants.map((q) => `
          <rect x="${q.x}" y="12" width="${q.w}" height="74" rx="10" fill="${q.col}" opacity="0.12" stroke="${q.col}" stroke-width="1.7"/>
          <text x="${q.x + q.w / 2}" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="${q.col}">${q.t}</text>
          <text x="${q.x + q.w / 2}" y="49" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--ink)">${q.s}</text>
          <text x="${q.x + q.w / 2}" y="69" text-anchor="middle" font-size="7.9" font-weight="700" fill="var(--ink-secondary)">${q.f}</text>
        `).join("")}
        <text x="410" y="106" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--ink)">11th CBSE Purification Method Selector</text>
        ${purifs.map(([m, ex], i) => {
          const x = 14 + i * 114;
          return `<g>
            <rect x="${x}" y="114" width="108" height="38" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
            <text x="${x + 54}" y="130" text-anchor="middle" font-size="8.6" font-weight="800" fill="var(--accent)">${m}</text>
            <text x="${x + 54}" y="143" text-anchor="middle" font-size="7.7" fill="var(--ink-secondary)">${ex}</text>
          </g>`;
        }).join("")}
      </svg>
    </div>`;
  }

  const CHEM_SVGS = {
    C7: [svgElectrochemicalSeries],
    C8: [svgParallelKinetics, svgPhysicalGraphAtlas],
    C12: [svgHeatingTimeline],
    C13: [svgSpectrochemicalSeries],
    C14: [svgOrgMechBridge, svgLassaigneFlow, svgOrgQuantPurifyAtlas],
    C17: [svgOrgMechBridge],
    C18: [svgOrgMechBridge, svgOrganicFlowchart, svgOxidationLadder, svgOrgFunctionalAtlas],
    C19: [svgOrganicFlowchart, svgOxidationLadder, svgOrgFunctionalAtlas],
    C20: [svgOxidationLadder, svgOrgFunctionalAtlas],
    C22: [svgSaltDryAndBeadAtlas, svgAnionGroupTree, svgSaltFlowTree, svgHeatingTimeline, svgLassaigneFlow, svgOrgFunctionalAtlas, svgOrgQuantPurifyAtlas],
    C23: [svgOrganicFlowchart, svgOxidationLadder, svgOrgFunctionalAtlas],
    C24: [svgElectrochemicalSeries],
    C25: [svgOrgFunctionalAtlas],
  };

  function matchChapterRows(arr, chCode, kwList, fieldFn) {
    if (!Array.isArray(arr) || !arr.length) return [];
    const kws = kwList || [];
    if (!kws.length) return [];
    return arr.filter((r) => {
      const txt = fieldFn(r).toLowerCase();
      return kws.some((k) => txt.includes(k));
    });
  }

  function buildPhysics(data, code) {
    const card = (data.chapters || []).find((c) => c.id === code);
    const svgs = (PHY_SVGS[code] || []).map((fn) => fn()).join("");
    const fGroups = (PHY_FG[code] || []).map((i) => data.formulaGroups?.[i]).filter(Boolean);
    const fgHtml = fGroups.map((g) => tbl(
      `📐 ${esc(g.group)} — Drive Formulas`,
      ["Topic", "Formula / Shortcut", "Quick Note"],
      g.items.map((x) => `<tr><td><strong>${esc(x.name)}</strong></td><td>${richMath(x.tex)}</td><td>${esc(x.note)}</td></tr>`).join("")
    )).join("");

    let extra = "";
    if (code === "P1" || code === "P27") {
      extra += tbl("🔬 NTA Unit-20 Experimental Skills Kill-Sheet (11 Labs)", ["Experiment / Instrument", "Core Formula", "#1 Error Source / Trap"],
        (data.experimentsSheet || []).map((x) => `<tr><td><strong>${richMath(x.name)}</strong></td><td>${richMath(x.formula)}</td><td class="c100-trap-td">${richMath(x.trap)}</td></tr>`).join(""));
      extra += tbl("⚖️ Significant Figures &amp; Rounding Rules (6)", ["Rule", "Example", "Note"],
        (data.sigFigRules || []).map((x) => `<tr><td><strong>${esc(x.rule)}</strong></td><td>${richMath(x.ex)}</td><td>${richMath(x.note)}</td></tr>`).join(""));
      extra += tbl("📐 Same-Dimension Pairs &amp; Dimensionless Traps (10)", ["Quantities", "Dim.", "Hint"],
        (data.dimensionalPairs || []).map((x) => `<tr><td><strong>${richMath(x.pair)}</strong></td><td>${richMath(x.dim)}</td><td>${richMath(x.note)}</td></tr>`).join(""));
    }
    if (["P1", "P2", "P4", "P11", "P14", "P17", "P19", "P21", "P23", "P25", "P27"].includes(code)) {
      extra += tbl("📈 Must-Know Physics Graphs (Slope, Area &amp; Intercept)", ["Axes", "Shape", "What Slope / Area / Intercept Gives"],
        (data.graphMatrix || []).map((x) => `<tr><td><strong>${richMath(x.axes)}</strong></td><td>${richMath(x.shape)}</td><td>${richMath(x.meaning)}</td></tr>`).join(""));
    }
    if (["P10", "P12", "P15", "P16", "P19", "P21", "P25"].includes(code)) {
      extra += tbl("🔌 Series vs Parallel Super-Table", ["Quantity", "Series", "Parallel"],
        (data.seriesParallelTable || []).map((x) => `<tr><td><strong>${richMath(x.qty)}</strong></td><td>${richMath(x.series)}</td><td>${richMath(x.parallel)}</td></tr>`).join(""));
    }
    if (code === "P17") {
      extra += tbl("🧲 Dia · Para · Ferro Magnetic Comparison", ["Type", "χ / μᵣ", "Temp &amp; Examples"],
        (data.magMaterials || []).map((x) => `<tr><td><strong>${esc(x.type)}</strong></td><td>${richMath(x.chi)} · ${richMath(x.mu)}</td><td>${richMath(x.temp)} (${esc(x.ex)})</td></tr>`).join(""));
    }
    if (code === "P22") {
      extra += tbl("💡 Light Theories Comparison Matrix (Assertion–Reason Killer)", ["Theory", "Refraction", "Interference", "Diffraction", "Polarisation", "Photoelectric"],
        (data.waveOpticsMatrix || []).map((x) => `<tr><td><strong>${esc(x.theory)}</strong></td><td>${richMath(x.refraction)}</td><td>${richMath(x.interference)}</td><td>${richMath(x.diffraction)}</td><td>${richMath(x.polarisation)}</td><td>${richMath(x.photoelectric)}</td></tr>`).join(""));
      extra += tbl("🌊 Wave Optics High-Yield Shortcuts &amp; Traps (6)", ["Topic", "Formula / Shortcut", "#1 Exam Trap"],
        (data.waveOpticsExtras || []).map((x) => `<tr><td><strong>${esc(x.topic)}</strong></td><td>${richMath(x.formula)}</td><td class="c100-trap-td">${richMath(x.trap)}</td></tr>`).join(""));
    }

    const trapKw = {
      P1: ["zero", "power"], P2: ["projectile", "curved"], P3: ["friction", "curved"], P4: ["work", "wpe", "equilibrium", "drag", "spring"], P6: ["work"],
      P11: ["adiabatic"], P12: ["shm", "spring"], P13: ["sound", "string", "adiabatic"], P14: ["gauss"],
      P15: ["dielectric"], P17: ["hollow"], P18: ["rl"], P21: ["lens"], P22: ["diffraction", "brewster", "doppler"],
      P23: ["photoelectric"], P25: ["nuclear"], P26: ["reverse"], P27: ["zero", "power"],
    }[code];
    const traps = trapKw ? matchChapterRows(data.trapsAndExceptions, code, trapKw, (r) => `${r.topic} ${r.trap} ${r.fix}`) : [];
    const trapHtml = traps.length ? tbl("⚠️ Chapter NTA Traps &amp; Instant Fixes", ["Topic", "Common Mistake", "Correct Rule"],
      traps.map((x) => `<tr><td><strong>${richMath(x.topic)}</strong></td><td>${richMath(x.trap)}</td><td class="c100-trap-td">${richMath(x.fix)}</td></tr>`).join("")) : "";

    const quick = card ? `<div class="chr-enrich-quick">
      <div class="chr-enrich-qhead"><span class="chr-enrich-tag">Drive Quick Card · ${esc(card.weight)}</span><span class="chr-sec-sub">${esc(card.branch)}</span></div>
      <div class="chr-enrich-eq">${richMath(card.formula)}</div>
      <p style="margin:6px 0 4px;font-size:13px"><b>Key Rule:</b> ${richMath(card.mustKnow)}</p>
      <p style="margin:0;font-size:12.5px;color:var(--accent)"><b>#1 Trap:</b> ${richMath(card.trap)}</p>
    </div>` : "";

    return { quick, body: `${svgs}${fgHtml}${extra}${trapHtml}` };
  }

  function buildMaths(data, code) {
    const card = (data.chapters || []).find((c) => c.id === code);
    const svgs = (MATH_SVGS[code] || []).map((fn) => fn()).join("");
    const fGroups = (MATH_FG[code] || []).map((i) => data.formulaGroups?.[i]).filter(Boolean);
    const fgHtml = fGroups.map((g) => tbl(
      `📐 ${esc(g.group)} — Drive Formulas`,
      ["Topic", "Formula / Shortcut", "Quick Note"],
      g.items.map((x) => `<tr><td><strong>${richMath(x.name)}</strong></td><td>${texOnly(x.tex)}</td><td>${esc(x.note)}</td></tr>`).join("")
    )).join("");

    let extra = "";
    if (code === "M1") {
      extra += tbl("📊 All 12 Standard Functions — Domain, Range, Symmetry &amp; Trap", ["Function", "Domain", "Range", "Type / Period", "#1 Trap"],
        (data.functionToolkitTable || []).map((r) => `<tr><td><strong>${richMath(r.fn)}</strong></td><td>${richMath(r.dom)}</td><td>${richMath(r.rng)}</td><td>${richMath(r.sym)}</td><td class="c100-trap-td">${richMath(r.trap)}</td></tr>`).join(""));
      extra += tbl("🔀 8 Graph Transformation Rules (Shift, Flip, Scale, Mod)", ["Transformation", "Geometric Action", "#1 Trap"],
        (data.graphTransformRules || []).map((r) => `<tr><td><strong>${richMath(r.tx)}</strong></td><td>${richMath(r.act)}</td><td class="c100-trap-td">${richMath(r.trap)}</td></tr>`).join(""));
      extra += tbl("📈 Wavy Curve, Logs, Sets &amp; Characteristic Kill-Sheet (6)", ["Rule", "Formula / Pattern", "Quick Note"],
        (data.wavyAndLogs || []).map((r) => `<tr><td><strong>${esc(r.rule)}</strong></td><td>${richMath(r.expr)}</td><td>${richMath(r.note)}</td></tr>`).join(""));
      extra += tbl("🔀 Logarithm Inequality Sign-Flip Matrix (Domain: f&gt;0, g&gt;0, g≠1)", ["Form", "Case 1: Base g(x) &gt; 1", "Case 2: Base 0 &lt; g(x) &lt; 1"],
        (data.logInequalities || []).map((r) => `<tr><td><strong>${richMath(r.form)}</strong></td><td>${richMath(r.gt1)}</td><td class="c100-trap-td">${richMath(r.lt1)}</td></tr>`).join(""));
    }
    if (code === "M2") {
      extra += tbl("📐 Special Exact Trigonometric Values Table (0° – 90°)", ["Angle", "sin θ", "cos θ", "tan θ"],
        (data.trigValuesTable || []).map((r) => `<tr><td><strong>${richMath(r.deg)}</strong></td><td>${richMath(r.sin)}</td><td>${richMath(r.cos)}</td><td>${richMath(r.tan)}</td></tr>`).join(""));
      extra += tbl("🎯 Trigonometric Equations — General Solutions (6)", ["Equation", "General Solution (n ∈ ℤ)", "#1 Trap"],
        (data.trigEqnsTable || []).map((r) => `<tr><td><strong>${richMath(r.eq)}</strong></td><td>${richMath(r.sol)}</td><td class="c100-trap-td">${richMath(r.trap)}</td></tr>`).join(""));
      extra += tbl("📐 6 Inverse Trig Principal Value Branches", ["Function", "Domain", "Principal Range", "Negative / Symmetry"],
        (data.itfTable || []).map((r) => `<tr><td><strong>${richMath(r.fn)}</strong></td><td>${richMath(r.dom)}</td><td>${richMath(r.range)}</td><td>${richMath(r.sym)}</td></tr>`).join(""));
      extra += tbl("〰️ 6 ITF Sawtooth Compositions (Period &amp; Sample Values)", ["Composition", "Range", "Period", "Quick Branch Examples"],
        (data.itfSawtoothTable || []).map((r) => `<tr><td><strong>${richMath(r.fn)}</strong></td><td>${richMath(r.rng)}</td><td>${richMath(r.per)}</td><td class="c100-trap-td">${richMath(r.vals)}</td></tr>`).join(""));
    }
    if (code === "M8") {
      extra += tbl("🧮 9 Special Square Matrices Master Table", ["Matrix Type", "Definition", "det(A)", "Key Property / Trap"],
        (data.matrixTypesTable || []).map((m) => `<tr><td><strong>${richMath(m.type)}</strong></td><td>${richMath(m.def)}</td><td>${richMath(m.det)}</td><td>${richMath(m.note)}</td></tr>`).join(""));
    }
    if (code === "M10" || code === "M11" || code === "M12") {
      extra += tbl("∞ 8 Maclaurin Series Expansions (Limits Killer!)", ["Function", "Series around x = 0"],
        (data.limitsAndExpansions || []).map((e) => `<tr><td><strong>${richMath(e.fn)}</strong></td><td>${richMath(e.exp)}</td></tr>`).join(""));
    }
    if (code === "M14" || code === "M13") {
      extra += tbl("∫ 8 Definite Integral Properties (King, Queen, Wallis, Leibniz)", ["Property", "Rule", "When to Fire"],
        (data.defIntProperties || []).map((d) => `<tr><td><strong>${esc(d.name)}</strong></td><td>${richMath(d.rule)}</td><td>${richMath(d.use)}</td></tr>`).join(""));
    }
    if (code === "M15") {
      extra += tbl("📏 8 Instant Area Under Curve (AUC) Shortcuts", ["Curves", "Exact Area", "Note"],
        (data.areaShortcuts || []).map((a) => `<tr><td><strong>${richMath(a.curves)}</strong></td><td>${richMath(a.area)}</td><td>${richMath(a.note)}</td></tr>`).join(""));
    }
    if (code === "M18" || code === "M19") {
      extra += tbl("🎯 Conic Sections Instant Comparison (5 Shapes)", ["Conic", "Equation", "Eccentricity", "Latus Rectum", "Director Circle / Directrix"],
        (data.conicsTable || []).map((c) => `<tr><td><strong>${richMath(c.conic)}</strong></td><td>${richMath(c.eq)}</td><td>${richMath(c.ecc)}</td><td>${richMath(c.lr)}</td><td>${richMath(c.dc)}</td></tr>`).join(""));
    }

    const trapKw = {
      M1: ["domain", "log base", "wavy", "power set", "characteristic", "gif", "fractional", "|f(x)|", "period"], M2: ["itf", "tan", "cancelling", "period"], M3: ["complex"], M8: ["matrix", "skew", "adjoint"],
      M9: ["variance"], M10: ["limit", "continuity"], M11: ["parametric"], M12: ["stationary"],
      M14: ["leibniz"], M15: ["auc"], M16: ["degree"], M17: ["parallel"], M19: ["hyperbola"], M21: ["3d"],
    }[code];
    const traps = trapKw ? matchChapterRows(data.trapsAndShortcuts, code, trapKw, (r) => `${r.topic} ${r.trap} ${r.fix}`) : [];
    const trapHtml = traps.length ? tbl("⚠️ Chapter NTA Traps &amp; Instant Fixes", ["Topic", "Common Mistake", "Correct Rule"],
      traps.map((x) => `<tr><td><strong>${richMath(x.topic)}</strong></td><td>${richMath(x.trap)}</td><td class="c100-trap-td">${richMath(x.fix)}</td></tr>`).join("")) : "";

    const quick = card ? `<div class="chr-enrich-quick">
      <div class="chr-enrich-qhead"><span class="chr-enrich-tag">Drive Quick Card · ${esc(card.weight)}</span><span class="chr-sec-sub">${esc(card.branch)}</span></div>
      <div class="chr-enrich-eq">${richMath(card.formula)}</div>
      <p style="margin:6px 0 4px;font-size:13px"><b>Key Rule:</b> ${richMath(card.mustKnow)}</p>
      <p style="margin:0;font-size:12.5px;color:var(--accent)"><b>#1 Trap:</b> ${richMath(card.trap)}</p>
    </div>` : "";

    return { quick, body: `${svgs}${fgHtml}${extra}${trapHtml}` };
  }

  const WEBP_LABELS = {
    "ch01-concept-map.webp": "Mole Concept Complete Concept Map",
    "ch01-concentration-bridge.webp": "Concentration Terms Conversion Bridge",
    "ch01-stoichiometry-workflow.webp": "Stoichiometry & Limiting Reagent Workflow",
    "ch01-atomicity-scaling.webp": "Atomicity Scaling Bar Chart",
    "ch01-monolayer-concept.webp": "Fatty Acid Monolayer Cross-Section",
    "ch01-molecular-structures.webp": "Key Molecular Structures (RDKit)",
    "ch01-thyroxine-rdkit.webp": "Thyroxine Structure (RDKit)",
    "ch02-bohr-spectrum.webp": "Bohr Energy Levels & Hydrogen Spectrum",
    "ch03-periodic-trends.webp": "Periodic Trends & Anomalies Map",
    "ch04-mot-bond-order.webp": "MOT Energy Diagram & Bond Order Map",
    "ch05-thermo-pv.webp": "Thermodynamics P–V Processes & Work Map",
    "ch06-equilibrium-map.webp": "Chemical Equilibrium & Le Chatelier Map",
    "ch07-ionic-map.webp": "Ionic Equilibrium, Buffers & Ksp Map",
    "ch08-redox-map.webp": "Redox Reactions & n-Factor Master Map",
    "ch09-raoult-deviations.webp": "Raoult's Law Ideal / +ve / −ve Deviations",
    "ch10-electrochem-map.webp": "Electrochemistry & Nernst Master Map",
    "ch11-kinetics-plots.webp": "Chemical Kinetics Order & Arrhenius Plots",
    "ch12-pblock1314-map.webp": "p-Block Groups 13 & 14 Master Map",
    "ch13-pblock1518-map.webp": "p-Block Groups 15–18 Master Map",
    "ch14-dfblock-map.webp": "d- and f-Block Elements Master Map",
    "ch15-cft-splitting.webp": "Crystal Field Splitting (Octahedral & Tetrahedral)",
    "ch16-goc-map.webp": "General Organic Chemistry (GOC) Concept Map",
    "ch17-isomerism-map.webp": "Structural & Stereoisomerism Flowchart",
    "ch18-poc-map.webp": "Purification & Elemental Analysis (POC) Map",
    "ch19-hydrocarbons-map.webp": "Hydrocarbons Reactions Master Map",
    "ch20-halides-map.webp": "Haloalkanes & Haloarenes Mechanism Map",
    "ch21-alcohols-map.webp": "Alcohols, Phenols & Ethers Map",
    "ch22-carbonyls-map.webp": "Aldehydes & Ketones Reactions Map",
    "ch23-acids-map.webp": "Carboxylic Acids & Derivatives Map",
    "ch24-amines-map.webp": "Amines & Diazonium Salts Map",
    "ch25-biomolecules-rdkit.webp": "Biomolecules Structures (RDKit)",
  };

  const OM_ERRATA_BY_CODE = {
    C14: ["Ch 2"],
    C15: ["Ch 1"],
    C16: ["Ch 4A", "Ch 4B", "Ch 4C"],
    C17: ["Ch 3", "Ch 5A", "Ch 5B", "Ch 5C"],
    C18: ["Ch 6", "Ch 12"],
    C19: ["Ch 7", "Ch 8", "Ch 9"],
    C20: ["Ch 10", "Ch 11"],
    C21: ["Ch 14"],
    C22: ["Ch 13"],
  };

  const OM_ORDER_CATS_BY_CODE = {
    C14: ["Stereo & Conform.", "IUPAC"],
    C15: ["GOC & Acidity", "GOC & Basicity", "GOC & Electronic", "GOC & Stability", "GOC & Energetics"],
    C16: ["Radical / Alkene"],
    C17: ["SN / E", "Carbonyl & Acid"],
    C18: ["Rearrangements", "Aromatic"],
    C19: ["Carbonyl & Acid"],
    C20: ["GOC & Basicity", "Aromatic"],
    C21: ["Bio & POC"],
    C22: ["Bio & POC"],
  };

  const MATRIX_CELL_COLORS = {
    "1": "#64748b",
    "2": "#2563eb",
    "3": "#dc2626",
    "4": "#d97706",
    "5": "#0d9488",
    "6": "#7c3aed",
  };

  function safeHref(url) {
    const u = String(url || "").trim();
    return /^https?:\/\//i.test(u) ? esc(u) : "";
  }

  function tsLink(url, ts) {
    const h = safeHref(url);
    if (!h) return "";
    const lbl = ts ? esc(ts) : "Video ↗";
    return ` <a href="${h}" target="_blank" rel="noopener noreferrer" class="chr-vault-ts">${lbl}</a>`;
  }

  function openInlineLightbox(title, sub, htmlContent) {
    document.getElementById("chrEnrichLb")?.remove();
    const wrap = document.createElement("div");
    wrap.id = "chrEnrichLb";
    wrap.className = "c100-lb";
    wrap.innerHTML = `<div class="c100-lb-inner" role="dialog" aria-modal="true" aria-label="${esc(title)}">`
      + `<div class="c100-lb-head"><div><strong>${esc(title)}</strong><span>${esc(sub || "")}</span></div>`
      + `<div class="c100-lb-actions"><button type="button" class="c100-btn" data-lb-close="1">Close ✕</button></div></div>`
      + `<div class="c100-lb-stage">${htmlContent}</div></div>`;
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap || e.target.closest("[data-lb-close]")) close();
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
  }

  function renderMatrix40Html(matrix40) {
    if (!matrix40 || !Array.isArray(matrix40.rows) || !matrix40.rows.length) return "";
    const legend = matrix40.legend || {};
    const reagents = matrix40.reagents || [];
    return `<div class="c100-box" style="margin-top:12px">`
      + `<h3 style="margin:0 0 6px">🧩 ${esc(matrix40.title || "40-Cell SN / E Reagent × Substrate Matrix")}</h3>`
      + `<div class="chr-vault-legend">${Object.entries(legend).map(([k, v]) => `<span class="chr-vault-leg-item" style="border-color:${MATRIX_CELL_COLORS[k] || "#64748b"}"><b style="color:${MATRIX_CELL_COLORS[k] || "#64748b"}">${esc(k)}</b> ${esc(v)}</span>`).join("")}</div>`
      + `<div class="c100-table-wrap"><table class="c100-table chr-vault-matrix">`
      + `<thead><tr><th>Substrate</th>${reagents.map((r) => `<th>${esc(r)}</th>`).join("")}</tr></thead>`
      + `<tbody>${matrix40.rows.map((row) => `<tr><td><b>${esc(row.code)}</b> · ${esc(row.sub)}</td>`
        + (row.cells || []).map(([code, why]) => {
          const col = MATRIX_CELL_COLORS[String(code)] || "#64748b";
          return `<td class="chr-mcell" style="border-top:2px solid ${col}"><span class="chr-mcode" style="color:${col}">${esc(code)}</span><div class="chr-mwhy">${esc(why)}</div></td>`;
        }).join("") + `</tr>`).join("")}</tbody>`
      + `</table></div></div>`;
  }

  function buildChemistryVaultHtml(chemVault, code) {
    if (!chemVault) return { quick: "", html: "", bankBtns: "" };
    const chIds = chemVault.byStudyCode?.[code] || [];
    const vChs = chIds.map((id) => chemVault.chapters?.[id]).filter(Boolean);
    const webps = chemVault.webpByStudyCode?.[code] || [];

    const bankBtns = vChs
      .filter((vc) => Number.isInteger(vc.bankCh))
      .map((vc) => {
        const lbl = vChs.length > 1 ? `Practice ${esc(vc.title)} (${vc.questionCount || 0} Qs) →` : `Practice in PYQ Bank (${vc.questionCount || 0} Study Qs + NTA PYQs) →`;
        return `<button type="button" class="c100-btn is-primary" data-c100-open-bank="${vc.bankCh}">${lbl}</button>`;
      }).join(" ");

    const totalFormulas = vChs.reduce((s, c) => s + (c.formulas?.length || 0), 0);
    const totalNotes = vChs.reduce((s, c) => s + (c.coreNotes?.length || 0), 0);
    const totalDiags = vChs.reduce((s, c) => s + (c.diagrams?.length || 0), 0) + webps.length;
    const totalTricks = vChs.reduce((s, c) => s + (c.tricks?.length || 0), 0);

    let quick = "";
    const firstRev = vChs.find((c) => c.revisionCard)?.revisionCard;
    if (vChs.length || webps.length) {
      const mustBullets = (firstRev?.mustKnow || []).slice(0, 2).map((x) => `<li>${richMath(x)}</li>`).join("");
      const firstTrap = (firstRev?.trapKillers || [])[0];
      quick = `<div class="chr-enrich-quick">`
        + `<div class="chr-enrich-qhead"><span class="chr-enrich-tag">${esc(code)} Complete Theory Pack</span>`
        + `<span class="chr-sec-sub">${totalNotes} note sec · ${totalFormulas} formulas · ${totalDiags} visuals · ${totalTricks} tricks</span></div>`
        + (mustBullets ? `<ul class="chr-vault-quick-ul">${mustBullets}</ul>` : "")
        + (firstTrap ? `<p style="margin:6px 0 8px;font-size:12.5px;color:var(--accent)"><b>#1 Trap Killer:</b> ${richMath(firstTrap)}</p>` : "")
        + `<div class="chr-vault-btn-row">${bankBtns || `<button type="button" class="c100-btn is-primary" data-c100-open-bank="all">Practice All 3,171 Chem Qs in PYQ Bank →</button>`}</div>`
        + `</div>`;
    }

    const parts = [];

    if (webps.length) {
      parts.push(`<div class="c100-box" style="margin-top:12px">`
        + `<h3 style="margin:0 0 8px">🖼️ HD Concept Maps &amp; RDKit Diagrams (${webps.length}) <small class="c100-muted">Tap any visual to zoom</small></h3>`
        + `<div class="c100-diag-grid">${webps.map((file) => {
          const title = WEBP_LABELS[file] || file.replace(/\.webp$/, "").replace(/[-_]/g, " ");
          const src = `./assets/chem-diagrams/${file}`;
          return `<button type="button" class="c100-diag-card" data-chr-lb-img="${esc(src)}" data-chr-lb-title="${esc(title)}" data-chr-lb-sub="${esc(code)} · HD Concept Map">`
            + `<div class="c100-diag-frame"><img src="${esc(src)}" alt="${esc(title)}" loading="lazy"/></div>`
            + `<div class="c100-diag-cap"><strong>${esc(title)}</strong><span>${esc(code)} · Click to zoom</span></div>`
            + `</button>`;
        }).join("")}</div></div>`);
    }

    vChs.forEach((vc) => {
      const metaBits = [
        vc.branch,
        vc.ntaUnit,
        vc.teacher ? `Mentor: ${vc.teacher}` : "",
        vc.duration ? `Duration: ${vc.duration}` : "",
        vc.questionCount ? `${vc.questionCount} Study Qs moved to PYQ Bank` : "",
      ].filter(Boolean).map((x) => esc(x)).join(" · ");

      const mainVid = safeHref(vc.videoUrl);
      const altVids = (vc.altVideos || []).filter((v) => v && safeHref(v.url)).map((v) =>
        `<a class="c100-btn" href="${safeHref(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title || v.teacher || "Alt Lecture")} ↗</a>`
      ).join(" ");

      const rev = vc.revisionCard;
      const revHtml = rev ? `<div class="c100-box is-rev" style="margin-top:10px">`
        + `<h4 style="margin:0 0 8px">⚡ ${esc(rev.title || `10-Minute Revision Card — ${vc.title}`)}</h4>`
        + `<div class="c100-rev-cols">`
        + `<div><div class="chr-vault-subh">Must-Know Facts</div><ul>${(rev.mustKnow || []).map((x) => `<li>${richMath(x)}</li>`).join("")}</ul></div>`
        + `<div><div class="chr-vault-subh">Trap Killers</div><ul>${(rev.trapKillers || []).map((x) => `<li>${richMath(x)}</li>`).join("")}</ul></div>`
        + `</div>`
        + ((rev.formulas || []).length ? `<div class="chr-vault-revf"><b>Key Formulas:</b> ${(rev.formulas || []).map((f) => `<span class="chr-vault-pill">${richMath(f)}</span>`).join(" ")}</div>` : "")
        + `</div>` : "";

      const diagHtml = (vc.diagrams || []).length ? `<div class="c100-box" style="margin-top:10px">`
        + `<h4 style="margin:0 0 8px">📊 Inline Vector Diagrams (${vc.diagrams.length}) <small class="c100-muted">Tap to zoom</small></h4>`
        + `<div class="c100-diag-grid">${vc.diagrams.map((d, i) => `
          <div class="c100-diag-card chr-vault-svg-card">
            <button type="button" class="chr-vault-svg-btn" data-chr-lb-svg="1" data-chr-lb-title="${esc(d.title || `Diagram ${i + 1}`)}" data-chr-lb-sub="${esc(vc.title)} · Vector SVG">
              <div class="c100-diag-frame">${d.svg || ""}</div>
            </button>
            <div class="c100-diag-cap"><strong>${esc(d.title || `Diagram ${i + 1}`)}</strong><span>${esc(vc.title)}${tsLink(d.url, "Video ↗")}</span></div>
          </div>`).join("")}</div></div>` : "";

      const formHtml = (vc.formulas || []).length ? `<div class="c100-box" style="margin-top:10px">`
        + `<h4 style="margin:0 0 8px">📐 KaTeX Formula Sheet (${vc.formulas.length})</h4>`
        + `<div class="c100-form-grid">${vc.formulas.map((f) => `<div class="c100-form-card">`
          + `<div class="c100-form-name">${esc(f.name || "")}${tsLink(f.url, "↗")}</div>`
          + `<div class="c100-form-eq">${texOnly(f.latex, true)}</div>`
          + (f.units ? `<div class="c100-form-meta"><b>Units:</b> ${richMath(f.units)}</div>` : "")
          + (f.condition ? `<div class="c100-form-meta"><b>Validity:</b> ${richMath(f.condition)}</div>` : "")
          + (f.status ? `<div class="c100-form-meta"><span class="c100-badge">${esc(f.status)}</span></div>` : "")
          + `</div>`).join("")}</div></div>` : "";

      const notesHtml = (vc.coreNotes || []).length ? `<div class="c100-box" style="margin-top:10px">`
        + `<h4 style="margin:0 0 8px">📘 Core Theory &amp; Pattern Notes (${vc.coreNotes.length} sections)</h4>`
        + vc.coreNotes.map((sec) => `<div class="c100-note-sec">`
          + `<h5>${esc(sec.title || "")}${tsLink(sec.url, sec.ts || "Video ↗")}</h5>`
          + `<ul>${(sec.points || []).map((pt) => {
            const text = typeof pt === "string" ? pt : pt.text;
            const link = typeof pt === "object" && pt ? tsLink(pt.url, pt.ts) : "";
            return `<li>${richMath(text || "")}${link}</li>`;
          }).join("")}</ul></div>`).join("") + `</div>` : "";

      const tricksHtml = (vc.tricks || []).length ? `<div class="c100-box is-tricks" style="margin-top:10px">`
        + `<h4 style="margin:0 0 8px">🧠 Shortcuts &amp; Where They Fail (${vc.tricks.length})</h4>`
        + `<div class="c100-trick-grid">${vc.tricks.map((tr) => `<div class="c100-trick-card">`
          + `<strong>${esc(tr.name || "")}${tsLink(tr.url, "↗")}</strong>`
          + `<p>${richMath(tr.trick || "")}</p>`
          + (tr.fails ? `<div class="c100-fail"><b>⚠️ Fails:</b> ${richMath(tr.fails)}</div>` : "")
          + `</div>`).join("")}</div></div>` : "";

      parts.push(`<div class="chr-vault-chapter" style="margin-top:14px">`
        + `<div class="chr-vault-ch-head">`
        + `<div><h3 style="margin:0">${esc(vc.title)}</h3><div class="c100-muted" style="font-size:12px">${metaBits}</div></div>`
        + `<div class="chr-vault-btn-row">`
        + (Number.isInteger(vc.bankCh) ? `<button type="button" class="c100-btn is-primary" data-c100-open-bank="${vc.bankCh}">PYQ Bank (${vc.questionCount || 0} Qs) →</button>` : "")
        + (mainVid ? `<a class="c100-btn" href="${mainVid}" target="_blank" rel="noopener noreferrer">${esc(vc.videoTitle ? "Full Lecture ↗" : "Watch Lecture ↗")}</a>` : "")
        + altVids
        + `</div></div>`
        + `${revHtml}${diagHtml}${formHtml}${notesHtml}${tricksHtml}`
        + `</div>`);
    });

    return { quick, html: parts.join(""), bankBtns };
  }

  function buildOrganicMasteryHtml(omKb, code) {
    if (!omKb) return "";
    const mods = (omKb.modules || []).filter((m) => m.hb === code);
    const errPrefixes = OM_ERRATA_BY_CODE[code] || [];
    const showAllOM = code === "C23" || code === "C26";
    const errata = showAllOM
      ? (omKb.errata || [])
      : (errPrefixes.length ? (omKb.errata || []).filter((e) => errPrefixes.some((p) => String(e.loc || "").startsWith(p))) : []);
    const orderCats = OM_ORDER_CATS_BY_CODE[code] || [];
    const orders = showAllOM
      ? (omKb.orders || [])
      : (orderCats.length ? (omKb.orders || []).filter((o) => orderCats.includes(o.cat)) : []);
    const showMatrix = code === "C17" || code === "C23" || code === "C26";

    if (!mods.length && !errata.length && !orders.length && !showMatrix) return "";
    const parts = [];

    mods.forEach((m) => {
      const svgs = (m.diagrams || []).map((k) => ({ key: k, svg: omKb.rdkitSvgs?.[k] })).filter((x) => x.svg);
      const archs = (omKb.archetypes || []).filter((a) => a.ch === m.id);
      parts.push(`<div class="c100-box chr-om-mod" style="margin-top:12px">`
        + `<div class="chr-vault-ch-head"><div><span class="c100-badge is-organic">Organic Mastery · Ch ${esc(m.num)}</span>`
        + (m.counts ? ` <span class="c100-badge">${esc(m.counts)}</span>` : "")
        + `<h3 style="margin:6px 0 4px">${esc(m.title)}</h3>`
        + `<p class="c100-muted" style="margin:0">${esc(m.focus || "")}</p></div></div>`
        + (svgs.length ? `<div class="c100-diag-grid" style="margin-top:10px">${svgs.map((d) => `
          <button type="button" class="c100-diag-card" data-chr-lb-svg="1" data-chr-lb-title="${esc(d.key.replace(/_/g, " "))}" data-chr-lb-sub="${esc(m.title)} · RDKit SVG">
            <div class="c100-diag-frame">${d.svg}</div>
            <div class="c100-diag-cap"><strong>${esc(d.key.replace(/_/g, " "))}</strong><span>RDKit Vector Structure · Zoom</span></div>
          </button>`).join("")}</div>` : "")
        + ((m.archetypes || []).length ? `<div class="c100-note-sec" style="margin-top:10px"><h5>🎯 Problem Archetypes (${m.archetypes.length})</h5><ul>${m.archetypes.map((x) => `<li>${richMath(x)}</li>`).join("")}</ul></div>` : "")
        + ((m.algorithms || []).length ? `<div class="c100-note-sec" style="margin-top:8px"><h5>🧭 Step-by-Step Solving Algorithms (${m.algorithms.length})</h5><ul>${m.algorithms.map((x) => `<li>${richMath(x)}</li>`).join("")}</ul></div>` : "")
        + ((m.traps || []).length ? `<div class="c100-fail" style="margin-top:8px"><b>⚠️ Key Traps &amp; Exceptions (${m.traps.length}):</b><ul style="margin:6px 0 0 18px;padding:0">${m.traps.map((x) => `<li>${richMath(x)}</li>`).join("")}</ul></div>` : "")
        + (archs.length ? `<div class="c100-note-sec" style="margin-top:10px"><h5>🧪 Worked Archetypes (${archs.length}) — Click to Reveal Steps &amp; Answer</h5>`
          + archs.map((a) => {
            const aSvg = a.svg && omKb.rdkitSvgs?.[a.svg] ? `<div class="chr-om-arch-svg">${omKb.rdkitSvgs[a.svg]}</div>` : "";
            return `<details class="chr-om-arch"><summary><span class="c100-badge is-organic">${esc(a.lvl || "L1")}</span> <b>${esc(a.title || "")}</b></summary>`
              + `<div class="chr-om-arch-body"><p><b>Q:</b> ${richMath(a.q || "")}</p>${aSvg}`
              + ((a.steps || []).length ? `<ol>${a.steps.map((s) => `<li>${richMath(s)}</li>`).join("")}</ol>` : "")
              + `<p class="chr-om-ans"><b>Answer:</b> ${richMath(a.ans || "")}</p>`
              + (a.trap ? `<div class="c100-fail"><b>Trap:</b> ${richMath(a.trap)}</div>` : "")
              + `</div></details>`;
          }).join("") + `</div>` : "")
        + `</div>`);
    });

    if (code === "C15" && omKb.rdkitSvgs) {
      const extraSvgs = ["cp_anion", "cot"].map((k) => ({ key: k, svg: omKb.rdkitSvgs[k] })).filter((x) => x.svg);
      if (extraSvgs.length) {
        parts.push(`<div class="c100-box" style="margin-top:12px"><h3 style="margin:0 0 8px">⬡ Aromaticity Reference Structures (RDKit)</h3>`
          + `<div class="c100-diag-grid">${extraSvgs.map((d) => `
          <button type="button" class="c100-diag-card" data-chr-lb-svg="1" data-chr-lb-title="${esc(d.key.replace(/_/g, " "))}" data-chr-lb-sub="C15 · GOC Aromaticity · RDKit SVG">
            <div class="c100-diag-frame">${d.svg}</div>
            <div class="c100-diag-cap"><strong>${esc(d.key.replace(/_/g, " "))}</strong><span>RDKit Vector Structure · Zoom</span></div>
          </button>`).join("")}</div></div>`);
      }
    }
    if (showMatrix && omKb.matrix40) {
      parts.push(renderMatrix40Html(omKb.matrix40));
    }
    if (orders.length) {
      parts.push(tbl(`📊 Quantitative Orders &amp; pKₐ Anchors (${orders.length})`,
        ["Category", "Order / Scale", "Ranking", "Key Note"],
        orders.map((o) => `<tr><td><span class="c100-badge is-organic">${esc(o.cat)}</span></td><td><b>${esc(o.title)}</b></td><td>${richMath(o.order)}</td><td>${richMath(o.note)}</td></tr>`).join("")));
    }
    if (errata.length) {
      parts.push(tbl(`🚨 Verified Textbook Errata &amp; Real-Chemistry Alerts (${errata.length})`,
        ["Location", "Printed Key", "Real Chemistry", "Note"],
        errata.map((e) => `<tr><td><b>${esc(e.loc)}</b></td><td>${richMath(e.printed)}</td><td style="color:#16a34a;font-weight:700">${richMath(e.real)}</td><td>${richMath(e.note)}</td></tr>`).join("")));
    }

    return parts.join("");
  }

  function buildChemistry(data, code, chemVault, omKb) {
    const svgs = (CHEM_SVGS[code] || []).map((fn) => fn()).join("");
    const vaultBuilt = buildChemistryVaultHtml(chemVault, code);
    const omHtml = buildOrganicMasteryHtml(omKb, code);
    let extra = "";

    // Physical Chemistry constants & speed tricks
    if (["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"].includes(code)) {
      extra += tbl("🚀 Physical Chemistry Speed Tricks (6)", ["Topic", "Formula", "Shortcut / Trap"],
        (data.pcSpeedTricks || []).map((x) => `<tr><td><strong>${esc(x.topic)}</strong></td><td>${richMath(x.formula)}</td><td class="c100-trap-td">${richMath(x.note)}</td></tr>`).join(""));
    }
    if (["C1", "C2", "C3", "C7", "C8"].includes(code)) {
      extra += tbl("🔢 Essential Physical Constants &amp; Conversions", ["Constant", "Value", "Shortcut / Use"],
        (data.constants || []).map((c) => `<tr><td><strong>${esc(c.name)}</strong></td><td>${richMath(c.val)}</td><td>${richMath(c.use)}</td></tr>`).join(""));
    }

    // Inorganic tables
    if (code === "C10") {
      extra += tbl("🧬 VSEPR Hybridisation, Shapes &amp; Bond Angles (10)", ["Steric No.", "Hyb.", "Shape", "Angle", "Examples"],
        (data.vseprTable || []).map((v) => `<tr><td><strong>${esc(v.sn)}</strong></td><td>${richMath(v.hyb)}</td><td>${esc(v.shape)}</td><td>${richMath(v.angle)}</td><td>${richMath(v.ex)}</td></tr>`).join(""));
    }
    if (code === "C13") {
      extra += tbl("💎 Coordination Isomerism &amp; Count Kill-Sheet (14)", ["Type", "GI", "OI", "Total", "Trap"],
        (data.coordIsomerism || []).map((x) => `<tr><td><strong>${richMath(x.type)}</strong></td><td>${esc(x.gi)}</td><td>${esc(x.oi)}</td><td><strong>${esc(x.total)}</strong></td><td class="c100-trap-td">${richMath(x.trap)}</td></tr>`).join(""));
    }
    if (code === "C11" || code === "C12") {
      extra += tbl("⚗️ Oxoacids, Allotropes &amp; Key Alloys (12)", ["Name", "Formula / Composition", "Exam Note"],
        (data.oxoacidsAndAlloys || []).map((x) => `<tr><td><strong>${richMath(x.name)}</strong></td><td>${richMath(x.formula)}</td><td>${richMath(x.note)}</td></tr>`).join(""));
    }
    if (code === "C11" || code === "C12" || code === "C22") {
      extra += tbl("🌡️ Heating Effects Master Kill-Sheet (13 Salt &amp; Acid Classes)", ["Class", "Thermal Decomposition Rule", "Colours &amp; #1 Exam Trap"],
        (data.heatingEffects || []).map((h) => `<tr><td><strong>${esc(h.cls)}</strong></td><td>${richMath(h.rule)}</td><td class="c100-trap-td">${richMath(h.trap)}</td></tr>`).join(""),
        "Ammonium salt 1-line rule: Oxidising anion → N₂ / N₂O; non-oxidising anion → NH₃.");
    }
    if (code === "C22") {
      extra += tbl("🔥 Preliminary &amp; Dry Tests, Borax Bead, Charcoal Cavity &amp; Separation Theory (9)", ["Test / Concept", "Procedure / Principle", "Observation &amp; #1 Rule"],
        (data.saltDryTests || []).map((r) => `<tr><td><strong>${esc(r.test)}</strong></td><td>${richMath(r.procedure)}</td><td>${richMath(r.result)}</td></tr>`).join(""));
      extra += tbl("🧫 Full 11th &amp; 12th CBSE Anion Analysis — Groups A, B &amp; C (12 Anions)", ["Group", "Anion", "Gas / Preliminary", "Confirmatory Test", "JEE / Viva Trap"],
        (data.saltAnions || []).map((a) => `<tr><td><span class="c100-badge is-physical">${esc(a.grp)}</span></td><td><strong>${richMath(a.ion)}</strong></td><td>${richMath(a.gas)}</td><td>${richMath(a.confirm)}</td><td class="c100-trap-td">${richMath(a.trap)}</td></tr>`).join(""));
      extra += tbl("🎨 Full Cation Analysis — Group 0 to VI &amp; K₄[Fe(CN)₆] Master Colour Matrix (8)", ["Group / Reagent", "Cations", "Primary Precipitate Colours &amp; Solubility", "Confirmatory / Distinction Traps"],
        (data.saltMatrix || []).map((s) => `<tr><td><strong>${esc(s.grp)}</strong></td><td>${richMath(s.ions)}</td><td>${richMath(s.key)}</td><td class="c100-trap-td">${richMath(s.extra)}</td></tr>`).join(""));
      extra += tbl("⚔️ 8 Classic Salt Distinction Pairs (CBSE Viva &amp; JEE)", ["Pair", "Reagent / Test", "Decisive Observation"],
        (data.saltDistinctions || []).map((d) => `<tr><td><strong>${richMath(d.pair)}</strong></td><td>${richMath(d.test)}</td><td class="c100-trap-td">${richMath(d.obs)}</td></tr>`).join(""));
    }
    if (code === "C14" || code === "C22") {
      extra += tbl("🔬 Organic Elemental &amp; Quantitative Analysis — Lassaigne, Beilstein, Dumas, Kjeldahl &amp; Carius (9)", ["Method / Element", "Reagent / Procedure", "Result / Formula", "#1 Trap"],
        (data.orgElementalTests || []).map((e) => `<tr><td><strong>${esc(e.method)}</strong></td><td>${richMath(e.reagent)}</td><td>${richMath(e.result)}</td><td class="c100-trap-td">${richMath(e.trap)}</td></tr>`).join(""));
      extra += tbl("🧬 11th CBSE Organic Purification Methods (7)", ["Method", "When to Use", "Classic Examples"],
        (data.orgPurification || []).map((u) => `<tr><td><strong>${esc(u.method)}</strong></td><td>${richMath(u.when)}</td><td>${richMath(u.ex)}</td></tr>`).join(""));
    }
    if (["C18", "C19", "C20", "C22", "C23", "C25"].includes(code)) {
      extra += tbl("🧪 Full 11th &amp; 12th CBSE Organic Functional Group Detection (14 Groups)", ["Functional Group", "Tests", "Observation / Result", "Trap / Distinction"],
        (data.orgFunctionalTests || []).map((g) => `<tr><td><strong>${richMath(g.group)}</strong></td><td>${richMath(g.test)}</td><td>${richMath(g.obs)}</td><td class="c100-trap-td">${richMath(g.trap)}</td></tr>`).join(""));
    }
    if (["C18", "C19", "C20", "C22", "C23"].includes(code)) {
      extra += tbl("🧪 Master Lab Tests &amp; Distinctions (27)", ["Category", "Test", "Detects", "Observation", "JEE Trap"],
        (data.labTests || []).map((t) => `<tr><td><span class="c100-badge is-organic">${esc(t.cat)}</span></td><td><strong>${esc(t.test)}</strong></td><td>${richMath(t.detects)}</td><td>${richMath(t.result)}</td><td class="c100-trap-td">${richMath(t.trap)}</td></tr>`).join(""));
    }

    // Organic mechanism matrix & carbocation rules (expanded from full 15-chapter audit)
    if (["C14", "C15", "C16", "C17", "C18", "C23", "C26"].includes(code)) {
      if (window.JEE_ORGANIC_MASTERY) {
        if (["C14", "C15", "C16", "C21"].includes(code)) extra += window.JEE_ORGANIC_MASTERY.svgStereoTree();
        if (["C16", "C17", "C18", "C19", "C20", "C23", "C26"].includes(code)) extra += window.JEE_ORGANIC_MASTERY.svgAliphaticAtlas();
        if (["C15", "C18", "C20", "C23", "C26"].includes(code)) extra += window.JEE_ORGANIC_MASTERY.svgAromaticAtlas();
      }
      extra += tbl(`⚗️ Mechanism Decision Matrix (${(data.mechMatrix || []).length} Pathways: SN1/SN2/SNi/NGP/E1/E2/E1cb/Ei/SNAr/Benzyne)`, ["Pathway", "Best Substrate", "Reagent &amp; Solvent", "Rate / Stereochem", "#1 Trap"],
        (data.mechMatrix || []).map((m) => `<tr><td><strong>${esc(m.mech)}</strong></td><td>${richMath(m.sub)}</td><td>${richMath(m.reagent)}</td><td>${richMath(m.rate)}</td><td class="c100-trap-td">${richMath(m.trap)}</td></tr>`).join(""));
      extra += tbl(`⚡ Carbocation Shifts, Ring Expansion &amp; Aptitude Rules (${(data.carbocationRules || []).length})`, ["Topic", "Rule / Order", "Exam Note"],
        (data.carbocationRules || []).map((c) => `<tr><td><strong>${esc(c.topic)}</strong></td><td>${richMath(c.rule)}</td><td>${richMath(c.note)}</td></tr>`).join(""));
    }

    // Organic tables (C16–C26)
    if (["C16", "C17", "C18", "C19", "C20", "C23", "C24", "C25", "C26"].includes(code)) {
      extra += tbl(`🎯 Reducing Agent Chemoselectivity Matrix (${(data.reductantMatrix || []).length} Groups)`, ["Functional Group", "Product", "LiAlH₄", "NaBH₄", "B₂H₆/THF", "H₂/Cat"],
        (data.reductantMatrix || []).map((r) => `<tr><td><b>${richMath(r.grp)}</b></td><td>${richMath(r.prod)}</td><td style="text-align:center">${tick(r.lah)}</td><td style="text-align:center">${tick(r.nabh4)}</td><td style="text-align:center">${tick(r.b2h6)}</td><td style="text-align:center">${tick(r.h2)}</td></tr>`).join(""),
        "B₂H₆/THF reduces acids selectively over –COCl &amp; –NO₂ (spares cyclic esters too!). NaBH₄ only hits aldehydes, ketones &amp; acyl chlorides.");
      extra += tbl(`⚡ Special Oxidation Rules &amp; Reagents (${(data.oxidationTricks || []).length})`, ["Reagent / Rule", "Transformation", "Exam Shortcut / Order"],
        (data.oxidationTricks || []).map((o) => `<tr><td><b>${esc(o.name)}</b></td><td>${richMath(o.rule)}</td><td class="c100-trap-td">${richMath(o.note)}</td></tr>`).join(""));
      extra += tbl(`🧪 Organic Reagents Master Matrix (${(data.organicReagents || []).length})`, ["Group", "Reagent", "Transforms", "Spares", "JEE Trap"],
        (data.organicReagents || []).map((r) => `<tr><td><span class="c100-badge is-organic">${esc(r.group)}</span></td><td><b>${richMath(r.reagent)}</b></td><td>${richMath(r.transforms)}</td><td>${richMath(r.spares)}</td><td class="c100-trap-td">${richMath(r.trap)}</td></tr>`).join(""));
      extra += tbl(`⚡ ${(data.namedReactions || []).length} Named Organic Reactions &amp; Mechanisms`, ["Reaction", "Transformation", "Mechanism / Exam Note"],
        (data.namedReactions || []).map((r) => `<tr><td><b>${esc(r.name)}</b></td><td>${richMath(r.rxn)}</td><td>${richMath(r.note)}</td></tr>`).join(""));
    }
    if (["C14", "C15", "C16", "C18", "C19", "C20", "C21", "C25", "C26"].includes(code)) {
      extra += tbl("🏷️ Must-Know Organic Common Names (6)", ["Category", "Key Names / Examples"],
        (data.commonNames || []).map((x) => `<tr><td><b>${esc(x.cat)}</b></td><td>${richMath(x.items)}</td></tr>`).join(""));
    }
    if (["C21", "C25"].includes(code)) {
      extra += tbl(`🧬 Biomolecules Master Kill-Sheet (${(data.biomoleculesSheet || []).length})`, ["Topic", "Must-Know Fact", "Trap"],
        (data.biomoleculesSheet || []).map((b) => `<tr><td><strong>${esc(b.topic)}</strong></td><td>${richMath(b.fact)}</td><td class="c100-trap-td">${richMath(b.trap)}</td></tr>`).join(""));
    }

    // Chemistry exceptions matched loosely by chapter branch
    if (["C9", "C10", "C11", "C12", "C13", "C14", "C24"].includes(code)) {
      extra += tbl("⚠️ High-Yield Chemistry Exceptions &amp; Orders (21)", ["Area", "Topic", "Rule / Order", "Why?"],
        (data.exceptions || []).map((x) => `<tr><td><span class="c100-badge is-physical">${esc(x.area)}</span></td><td><strong>${esc(x.title)}</strong></td><td>${richMath(x.rule)}</td><td>${richMath(x.why)}</td></tr>`).join(""));
    }

    let quick = vaultBuilt.quick;
    if (!quick && ["C23", "C24", "C25", "C26"].includes(code)) {
      quick = `<div class="chr-enrich-quick">`
        + `<div class="chr-enrich-qhead"><span class="chr-enrich-tag">${esc(code)} Organic Mastery Toolkit</span><span class="chr-sec-sub">Reagents · Named Rxns · Orders · 40-Cell Matrix · Errata</span></div>`
        + `<div class="chr-vault-btn-row" style="margin-top:8px"><button type="button" class="c100-btn is-primary" data-c100-open-bank="all">Practice All 3,171 Chem Qs in PYQ Bank →</button></div>`
        + `</div>`;
    }

    return { quick, body: `${vaultBuilt.html}${omHtml}${svgs}${extra}` };
  }

  async function renderInto(hostEl, quickEl, ch, hooks) {
    if (!hostEl || !ch) return;
    const code = ch.code || ch.id;
    const subj = code.startsWith("P") ? "phy" : code.startsWith("M") ? "math" : "chem";
    let data, chemVault = null, omKb = null;
    if (subj === "chem") {
      [data, chemVault, omKb] = await Promise.all([
        loadJson("chem"),
        loadChemExtra("chemVault", "./data/chem-study-vault.json"),
        loadChemExtra("omKb", "./data/organic-mastery-kb.json"),
      ]);
    } else {
      data = await loadJson(subj);
    }
    if (!hostEl.isConnected) return;

    const built = subj === "phy" ? buildPhysics(data, code)
      : subj === "math" ? buildMaths(data, code)
      : buildChemistry(data, code, chemVault, omKb);

    if (quickEl) {
      quickEl.innerHTML = built.quick || "";
      quickEl.querySelectorAll("[data-c100-open-bank]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.c100OpenBank;
          hooks?.openPyqBank?.(val === "all" ? null : Number(val));
        });
      });
    }
    if (!built.body) {
      hostEl.innerHTML = "";
      return;
    }
    const subjLabel = subj === "phy" ? "Physics" : subj === "math" ? "Maths" : "Chemistry";
    const secTitle = subj === "chem"
      ? "Complete Chemistry Notes, Pattern Rules, Diagrams &amp; Reference Tables"
      : `${subjLabel} Drive Notes, Visual Diagrams &amp; Reference Tables`;
    hostEl.innerHTML = `<section class="chr-section" id="chr-sec-drive">`
      + `<div class="chr-sec-head">`
      + `<div><h2 class="chr-sec-title">${secTitle}</h2>`
      + `<div class="chr-sec-sub">Merged inline for ${esc(code)} — revision cards, theory notes, formulas, HD maps, SVGs, tricks, worked archetypes &amp; traps in one place</div></div>`
      + `</div>`
      + `${built.body}`
      + `</section>`;

    hostEl.querySelectorAll("[data-p100-jump-lab],[data-c100-jump-lab],[data-m100-jump-lab]").forEach((btn) => {
      const k = btn.dataset.p100JumpLab || btn.dataset.c100JumpLab || btn.dataset.m100JumpLab;
      btn.addEventListener("click", () => {
        const target = document.querySelector(`.sl-card[data-lab="${k}"]`) || document.getElementById("chr-sec-labs");
        if (target && target.closest("#chr-sec-labs")) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          hooks?.openLabInExplorer?.(k);
        }
      });
    });

    hostEl.querySelectorAll("[data-c100-open-bank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.c100OpenBank;
        hooks?.openPyqBank?.(val === "all" ? null : Number(val));
      });
    });

    hostEl.querySelectorAll("[data-chr-lb-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openInlineLightbox(
          btn.dataset.chrLbTitle || "Diagram",
          btn.dataset.chrLbSub || "",
          `<img src="${esc(btn.dataset.chrLbImg)}" alt="${esc(btn.dataset.chrLbTitle || "Diagram")}"/>`
        );
      });
    });

    hostEl.querySelectorAll("[data-chr-lb-svg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const svgEl = btn.querySelector("svg");
        if (!svgEl) return;
        openInlineLightbox(
          btn.dataset.chrLbTitle || "Vector Diagram",
          btn.dataset.chrLbSub || "",
          svgEl.outerHTML
        );
      });
    });
  }

  window.JEE_STUDY_ENRICH = { renderInto };
})();
