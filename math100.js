/* JEE Main 2027 — Maths HQ (math100.js)
 * Complete 21-chapter Maths Master Hub synthesized from the user's Maths Drive notes:
 * formulas, matrix types, adjoint chain, ITF branches, conics, Maclaurin expansions,
 * definite integral properties, AUC shortcuts, 18 NTA traps, 6 inline SVG diagrams/graphs
 * & all 39 interactive Maths Canvas labs!
 * Reuses c100-* styling tokens so light & dark themes match Chemistry & Physics HQ seamlessly.
 */
(() => {
  let refData = null;
  let refPromise = null;
  let hooks = null;
  const state = {
    tab: "overview",
    chSearch: "",
    fSearch: "",
    labCat: "all",
  };

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function texOnly(tex) {
    if (!tex) return "";
    if (!window.katex) return esc(tex);
    try {
      return window.katex.renderToString(String(tex), { throwOnError: false, strict: false });
    } catch {
      return esc(tex);
    }
  }

  function richMath(text) {
    if (text == null) return "";
    return String(text).split(/(\$[^$]+\$)/g).map((part) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        return texOnly(part.slice(1, -1));
      }
      return esc(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  function loadRef() {
    if (refData) return Promise.resolve(refData);
    if (!refPromise) {
      refPromise = fetch("./vault/math-hq-reference.json")
        .then((r) => r.json())
        .then((d) => { refData = d; return d; })
        .catch(() => ({ chapters: [], formulaGroups: [], matrixTypesTable: [], itfTable: [], conicsTable: [], areaShortcuts: [], limitsAndExpansions: [], defIntProperties: [], trapsAndShortcuts: [] }));
    }
    return refPromise;
  }

  const TWO_COL = `display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px`;

  /* ===================== 6 THEME-AWARE INLINE SVG DIAGRAMS & GRAPHS ===================== */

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

  /* ===================== TAB RENDERERS ===================== */

  function renderOverview() {
    return `
      <div style="${TWO_COL};margin-bottom:14px">
        <div class="c100-box">
          <h3>🚀 Fast Jump to High-Yield Maths</h3>
          <div class="c100-pills" style="margin-top:8px">
            <button type="button" class="c100-btn is-primary" data-m100-tab="formulas">34 Formulas &amp; Shortcuts</button>
            <button type="button" class="c100-btn" data-m100-tab="tables">Matrices · ITF · Conics · AUC</button>
            <button type="button" class="c100-btn" data-m100-tab="traps">18 NTA Traps</button>
            <button type="button" class="c100-btn" data-m100-tab="labs">39 Live Canvas Labs</button>
          </div>
        </div>
        <div class="c100-box">
          <h3>🎯 4 New Drive-Built Maths Labs</h3>
          <div class="c100-pills" style="margin-top:8px">
            <button type="button" class="c100-btn" data-m100-jump-lab="itfwave">ITF Sawtooth →</button>
            <button type="button" class="c100-btn" data-m100-jump-lab="locationroots">Location of Roots →</button>
            <button type="button" class="c100-btn" data-m100-jump-lab="eigen2">Special Matrices →</button>
            <button type="button" class="c100-btn" data-m100-jump-lab="leibniz">AUC Shortcuts →</button>
          </div>
        </div>
      </div>
      ${svgItfBranches()}
      ${svgMatrixAdjointChain()}
      ${svgConicMap()}
      ${svgDefIntFlow()}
      ${svgAreaShortcuts()}
      ${svgComplexRootsUnity()}
    `;
  }

  function renderChaptersTab() {
    const q = state.chSearch.trim().toLowerCase();
    const list = (refData?.chapters || []).filter((c) =>
      !q || `${c.id} ${c.title} ${c.branch} ${c.mustKnow} ${c.trap}`.toLowerCase().includes(q)
    );
    return `
      <div class="c100-box">
        <input id="m100ChSearch" type="search" class="c100-search" placeholder="Search 21 Maths chapters (M1–M21), formulas, traps…" value="${esc(state.chSearch)}" />
      </div>
      <div style="${TWO_COL}">
        ${list.map((c) => `
          <article class="c100-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <strong>${esc(c.id)} · ${esc(c.title)}</strong>
              <span class="c100-badge is-organic">${esc(c.weight)}</span>
            </div>
            <div class="c100-muted" style="font-size:11.5px;margin-bottom:8px">${esc(c.branch)}</div>
            <div style="margin-bottom:8px;font-size:13px">${richMath(c.formula)}</div>
            <p style="margin:0 0 6px;font-size:12.5px"><b>Key Rule:</b> ${richMath(c.mustKnow)}</p>
            <p style="margin:0 0 10px;font-size:12px" class="c100-trap-td"><b>Trap:</b> ${richMath(c.trap)}</p>
            <button type="button" class="c100-btn" data-m100-open-ch="${esc(c.id)}">Open ${esc(c.id)} in Study →</button>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderFormulasTab() {
    const q = state.fSearch.trim().toLowerCase();
    const groups = (refData?.formulaGroups || []).map((g) => ({
      group: g.group,
      items: g.items.filter((x) => !q || `${g.group} ${x.name} ${x.note} ${x.tex}`.toLowerCase().includes(q)),
    })).filter((g) => g.items.length);
    return `
      <div class="c100-box">
        <input id="m100FSearch" type="search" class="c100-search" placeholder="Search Maths formulas, shortcuts, expansions…" value="${esc(state.fSearch)}" />
      </div>
      ${groups.map((g) => `
        <section class="c100-box">
          <h3>${esc(g.group)} (${g.items.length})</h3>
          <div class="c100-table-wrap">
            <table class="c100-table">
              <thead><tr><th>Topic</th><th>Formula / Shortcut</th><th>Quick Note</th></tr></thead>
              <tbody>
                ${g.items.map((x) => `<tr><td><strong>${richMath(x.name)}</strong></td><td>${texOnly(x.tex)}</td><td>${esc(x.note)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `).join("")}
      ${svgDefIntFlow()}
    `;
  }

  function renderTablesTab() {
    const mats = refData?.matrixTypesTable || [];
    const itfs = refData?.itfTable || [];
    const conics = refData?.conicsTable || [];
    const areas = refData?.areaShortcuts || [];
    const exps = refData?.limitsAndExpansions || [];
    const defs = refData?.defIntProperties || [];
    return `
      ${svgMatrixAdjointChain()}
      <section class="c100-box">
        <h3>🧮 9 Special Square Matrices Master Table</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Matrix Type</th><th>Definition</th><th>det(A)</th><th>Key Property / Trap</th></tr></thead>
          <tbody>${mats.map((m) => `<tr><td><strong>${richMath(m.type)}</strong></td><td>${richMath(m.def)}</td><td>${richMath(m.det)}</td><td>${richMath(m.note)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      ${svgItfBranches()}
      <section class="c100-box">
        <h3>📐 6 Inverse Trig Principal Value Branches</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Function</th><th>Domain</th><th>Principal Range</th><th>Negative / Symmetry</th></tr></thead>
          <tbody>${itfs.map((r) => `<tr><td><strong>${richMath(r.fn)}</strong></td><td>${richMath(r.dom)}</td><td>${richMath(r.range)}</td><td>${richMath(r.sym)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      ${svgConicMap()}
      <section class="c100-box">
        <h3>🎯 Conic Sections Instant Comparison (5 Shapes)</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Conic</th><th>Equation</th><th>Eccentricity</th><th>Latus Rectum</th><th>Director Circle / Directrix</th></tr></thead>
          <tbody>${conics.map((c) => `<tr><td><strong>${richMath(c.conic)}</strong></td><td>${richMath(c.eq)}</td><td>${richMath(c.ecc)}</td><td>${richMath(c.lr)}</td><td>${richMath(c.dc)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      ${svgAreaShortcuts()}
      <section class="c100-box">
        <h3>📏 8 Instant Area Under Curve (AUC) Shortcuts</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Curves</th><th>Exact Area</th><th>Note</th></tr></thead>
          <tbody>${areas.map((a) => `<tr><td><strong>${richMath(a.curves)}</strong></td><td>${richMath(a.area)}</td><td>${richMath(a.note)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      <section class="c100-box">
        <h3>∫ 8 Definite Integral Properties (King, Queen, Wallis, Leibniz)</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Property</th><th>Rule</th><th>When to Fire</th></tr></thead>
          <tbody>${defs.map((d) => `<tr><td><strong>${esc(d.name)}</strong></td><td>${richMath(d.rule)}</td><td>${richMath(d.use)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      <section class="c100-box">
        <h3>∞ 8 Maclaurin Series Expansions (Limits Killer!)</h3>
        <div class="c100-table-wrap"><table class="c100-table">
          <thead><tr><th>Function</th><th>Series around x = 0</th></tr></thead>
          <tbody>${exps.map((e) => `<tr><td><strong>${richMath(e.fn)}</strong></td><td>${richMath(e.exp)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
    `;
  }

  function renderTrapsTab() {
    const traps = refData?.trapsAndShortcuts || [];
    return `
      ${svgComplexRootsUnity()}
      <section class="c100-box">
        <h3>⚠️ 18 #1 NTA Maths Traps &amp; Instant Fixes</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Topic</th><th>Common Mistake</th><th>Correct Rule</th></tr></thead>
            <tbody>
              ${traps.map((x) => `<tr><td><strong>${richMath(x.topic)}</strong></td><td>${richMath(x.trap)}</td><td class="c100-trap-td">${richMath(x.fix)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderLabsShell() {
    const cats = [
      ["all", "All 39 Maths Labs"],
      ["new", "✨ 4 New Drive Labs"],
      ["fav", "★ High-Yield Favs"],
      ["alg", "Algebra & Matrices"],
      ["calc", "Calculus & AUC"],
      ["coord", "Coord, Conics & 3D"],
    ];
    return `
      <div class="c100-pills" style="margin-bottom:12px">
        ${cats.map(([id, lbl]) => `<button type="button" class="c100-btn ${state.labCat === id ? "is-primary" : ""}" data-m100-labcat="${id}">${lbl}</button>`).join("")}
      </div>
      <div id="m100LabsHost" class="sl-grid"><div class="c100-loading">Loading 39 interactive Maths Canvas labs…</div></div>
    `;
  }

  function populateLabsBody() {
    const host = document.getElementById("m100LabsHost");
    if (!host || !hooks?.ensureLabs) return;
    hooks.ensureLabs((L) => {
      if (!L || !host.isConnected) return;
      const newSet = new Set(["itfwave", "locationroots", "eigen2", "leibniz"]);
      const algSet = new Set(["venn", "grapher", "inverse", "unitcircle", "itfwave", "complex", "argand", "quad", "locationroots", "apgp", "amgm", "pascal", "binom", "bayes", "stats", "matrix2", "eigen2", "linsys"]);
      const calcSet = new Set(["limit", "kinkdiff", "tangent", "extrema", "riemann", "kingprop", "area", "leibniz", "antideriv", "slope"]);
      const coordSet = new Set(["sline", "pairlines", "circle", "parabola", "ellipse", "hyperbola", "conics", "vec2", "vec3", "skew3d", "plane3"]);

      const keys = L.MATHS_KEYS.filter((k) => {
        if (state.labCat === "all") return true;
        if (state.labCat === "new") return newSet.has(k);
        if (state.labCat === "fav") return Boolean(L.CATALOG[k]?.fav);
        if (state.labCat === "alg") return algSet.has(k);
        if (state.labCat === "calc") return calcSet.has(k);
        if (state.labCat === "coord") return coordSet.has(k);
        return true;
      });
      host.innerHTML = keys.map((k, i) => L.vizBox(k, `m100-${k}-${i}`)).join("");
      L.mount(host);
    });
  }

  function renderShell() {
    const view = document.getElementById("view-math100");
    if (!view) return;
    const tabs = [
      ["overview", "Overview & 6 SVGs"],
      ["chapters", "All 21 Chapters"],
      ["formulas", "Formulas & Shortcuts"],
      ["tables", "Matrices · ITF · Conics · AUC"],
      ["traps", "18 NTA Traps"],
      ["labs", "Interactive Labs (39)"],
    ];
    let bodyHtml = "";
    if (state.tab === "overview") bodyHtml = renderOverview();
    else if (state.tab === "chapters") bodyHtml = renderChaptersTab();
    else if (state.tab === "formulas") bodyHtml = renderFormulasTab();
    else if (state.tab === "tables") bodyHtml = renderTablesTab();
    else if (state.tab === "traps") bodyHtml = renderTrapsTab();
    else if (state.tab === "labs") bodyHtml = renderLabsShell();

    view.innerHTML = `
      <div class="c100-wrap">
        <header class="c100-hero">
          <div>
            <div class="c100-eyebrow">100 PERCENTILE MATHS · DRIVE NOTES + VISUAL LABS</div>
            <h1>Maths Master HQ</h1>
            <p class="c100-lead">All 21 in-syllabus chapters (M1–M21): 34 formula rows, 9 matrix types, 6 ITF branches, 5 conics, 8 AUC shortcuts, 8 Maclaurin expansions, 8 definite-integral rules, 18 NTA traps, 6 inline SVG diagrams/graphs &amp; 39 interactive Canvas labs.</p>
          </div>
          <div class="c100-hero-btns">
            <button type="button" class="c100-btn is-primary" data-m100-tab="labs">Launch 39 Maths Labs</button>
            <button type="button" class="c100-btn" data-m100-tab="tables">Matrix · ITF · Conics</button>
            <button type="button" class="c100-btn" data-m100-tab="formulas">Formula Sheet</button>
          </div>
        </header>

        <nav class="c100-tabs" aria-label="Maths HQ sections">
          ${tabs.map(([id, lbl]) => `<button type="button" class="c100-tab ${state.tab === id ? "active" : ""}" data-m100-tab="${id}">${lbl}</button>`).join("")}
        </nav>

        <div class="c100-body">${bodyHtml}</div>
      </div>
    `;

    view.querySelectorAll("[data-m100-tab]").forEach((b) => {
      b.addEventListener("click", () => { state.tab = b.dataset.m100Tab; renderShell(); });
    });
    view.querySelectorAll("[data-m100-labcat]").forEach((b) => {
      b.addEventListener("click", () => { state.labCat = b.dataset.m100Labcat; renderShell(); });
    });
    view.querySelectorAll("[data-m100-open-ch]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openStudyChapter?.(b.dataset.m100OpenCh));
    });
    view.querySelectorAll("[data-m100-jump-lab]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openLabInExplorer?.(b.dataset.m100JumpLab));
    });

    const bindSearch = (id, key) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener("input", () => {
        state[key] = inp.value;
        const pos = inp.selectionStart;
        renderShell();
        const next = document.getElementById(id);
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch {} }
      });
    };
    bindSearch("m100ChSearch", "chSearch");
    bindSearch("m100FSearch", "fSearch");

    if (state.tab === "labs") populateLabsBody();
  }

  window.JEE_MATH100 = {
    async render(appHooks, forceTab = null) {
      hooks = appHooks || hooks;
      if (forceTab) state.tab = forceTab;
      await loadRef();
      renderShell();
    },
  };
})();
