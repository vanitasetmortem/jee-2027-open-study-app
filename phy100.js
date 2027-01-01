/* JEE Main 2027 — Physics HQ (phy100.js)
 * Complete 27-chapter Physics Master Hub synthesized from the user's Physics Drive notes:
 * formulas, Unit-20 experiments, graph slope/area matrix, dimensional pairs, sig-fig rules,
 * NTA traps, 6 theme-aware inline SVG diagrams/graphs & all 54 interactive Physics Canvas labs!
 * Reuses c100-* styling tokens so light & dark themes match Chemistry HQ seamlessly.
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

  function richMath(text) {
    if (text == null) return "";
    return String(text).split(/(\$[^$]+\$)/g).map((part) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        const tex = part.slice(1, -1);
        if (window.katex) {
          try {
            return window.katex.renderToString(tex, { throwOnError: false, strict: false });
          } catch {
            return esc(tex);
          }
        }
        return esc(tex);
      }
      return esc(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  function loadRef() {
    if (refData) return Promise.resolve(refData);
    if (!refPromise) {
      refPromise = fetch("./vault/phy-hq-reference.json")
        .then((r) => r.json())
        .then((d) => { refData = d; return d; })
        .catch(() => ({ chapters: [], formulaGroups: [], experimentsSheet: [], graphMatrix: [], dimensionalPairs: [], sigFigRules: [], trapsAndExceptions: [], seriesParallelTable: [], magMaterials: [] }));
    }
    return refPromise;
  }

  const TWO_COL = `display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px`;

  /* ===================== 6 THEME-AWARE INLINE SVG DIAGRAMS & GRAPHS ===================== */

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

  /* ===================== TAB RENDERERS ===================== */

  function renderOverview() {
    return `
      <div style="${TWO_COL};margin-bottom:14px">
        <div class="c100-box">
          <h3>🚀 Fast Jump to High-Yield Physics</h3>
          <div class="c100-pills" style="margin-top:8px">
            <button type="button" class="c100-btn is-primary" data-p100-tab="formulas">42 Formulas &amp; Shortcuts</button>
            <button type="button" class="c100-btn" data-p100-tab="experiments">11 Unit-20 Experiments</button>
            <button type="button" class="c100-btn" data-p100-tab="traps">18 NTA Traps</button>
            <button type="button" class="c100-btn" data-p100-tab="labs">54 Live Canvas Labs</button>
          </div>
        </div>
        <div class="c100-box">
          <h3>🎯 4 New Drive-Built Physics Labs</h3>
          <div class="c100-pills" style="margin-top:8px">
            <button type="button" class="c100-btn" data-p100-jump-lab="errorbench">Screw Gauge &amp; % Error →</button>
            <button type="button" class="c100-btn" data-p100-jump-lab="relmotion">River–Boat &amp; Rain →</button>
            <button type="button" class="c100-btn" data-p100-jump-lab="heatrod">Thermal Rods →</button>
            <button type="button" class="c100-btn" data-p100-jump-lab="organpipe">Organ Pipes &amp; Beats →</button>
          </div>
        </div>
      </div>
      ${svgErrorAndInstruments()}
      ${svgRollingRace()}
      ${svgThermoPV()}
      ${svgOpticsSignMap()}
      ${svgPhotoelectricAndEM()}
      ${svgLcrAndLogic()}
    `;
  }

  function renderChaptersTab() {
    const q = state.chSearch.trim().toLowerCase();
    const list = (refData?.chapters || []).filter((c) =>
      !q || `${c.id} ${c.title} ${c.branch} ${c.mustKnow} ${c.trap}`.toLowerCase().includes(q)
    );
    return `
      <div class="c100-box">
        <input id="p100ChSearch" type="search" class="c100-search" placeholder="Search 27 Physics chapters (P1–P27), formulas, traps…" value="${esc(state.chSearch)}" />
      </div>
      <div style="${TWO_COL}">
        ${list.map((c) => `
          <article class="c100-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <strong>${esc(c.id)} · ${esc(c.title)}</strong>
              <span class="c100-badge is-physical">${esc(c.weight)}</span>
            </div>
            <div class="c100-muted" style="font-size:11.5px;margin-bottom:8px">${esc(c.branch)}</div>
            <div style="margin-bottom:8px;font-size:13px">${richMath(c.formula)}</div>
            <p style="margin:0 0 6px;font-size:12.5px"><b>Key Rule:</b> ${richMath(c.mustKnow)}</p>
            <p style="margin:0 0 10px;font-size:12px" class="c100-trap-td"><b>Trap:</b> ${richMath(c.trap)}</p>
            <button type="button" class="c100-btn" data-p100-open-ch="${esc(c.id)}">Open ${esc(c.id)} in Study →</button>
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
        <input id="p100FSearch" type="search" class="c100-search" placeholder="Search Physics formulas, shortcuts, scaling laws…" value="${esc(state.fSearch)}" />
      </div>
      ${groups.map((g) => `
        <section class="c100-box">
          <h3>${esc(g.group)} (${g.items.length})</h3>
          <div class="c100-table-wrap">
            <table class="c100-table">
              <thead><tr><th>Topic</th><th>Formula / Shortcut</th><th>Quick Note</th></tr></thead>
              <tbody>
                ${g.items.map((x) => `<tr><td><strong>${esc(x.name)}</strong></td><td>${richMath(x.tex)}</td><td>${esc(x.note)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `).join("")}
      ${svgThermoPV()}
    `;
  }

  function renderExperimentsTab() {
    const exps = refData?.experimentsSheet || [];
    const graphs = refData?.graphMatrix || [];
    const dims = refData?.dimensionalPairs || [];
    const sfs = refData?.sigFigRules || [];
    return `
      ${svgErrorAndInstruments()}
      <section class="c100-box">
        <h3>🔬 NTA Unit-20 Experimental Skills Kill-Sheet (${exps.length} Labs)</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Experiment / Instrument</th><th>Core Formula</th><th>#1 Error Source / Trap</th></tr></thead>
            <tbody>
              ${exps.map((x) => `<tr><td><strong>${richMath(x.name)}</strong></td><td>${richMath(x.formula)}</td><td class="c100-trap-td">${richMath(x.trap)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="c100-box">
        <h3>📈 14 Must-Know Physics Graphs (Slope, Area &amp; Intercept)</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Axes</th><th>Shape</th><th>What Slope / Area / Intercept Gives</th></tr></thead>
            <tbody>
              ${graphs.map((x) => `<tr><td><strong>${richMath(x.axes)}</strong></td><td>${richMath(x.shape)}</td><td>${richMath(x.meaning)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="c100-box">
        <h3>⚖️ Significant Figures &amp; Rounding (${sfs.length})</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Rule</th><th>Example</th><th>Note</th></tr></thead>
            <tbody>
              ${sfs.map((x) => `<tr><td><strong>${esc(x.rule)}</strong></td><td>${richMath(x.ex)}</td><td>${richMath(x.note)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="c100-box">
        <h3>📐 Same-Dimension Pairs (${dims.length})</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Quantities</th><th>Dim.</th><th>Hint</th></tr></thead>
            <tbody>
              ${dims.map((x) => `<tr><td><strong>${richMath(x.pair)}</strong></td><td>${richMath(x.dim)}</td><td>${richMath(x.note)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderTrapsTab() {
    const traps = refData?.trapsAndExceptions || [];
    const sp = refData?.seriesParallelTable || [];
    const mag = refData?.magMaterials || [];
    return `
      ${svgRollingRace()}
      <section class="c100-box">
        <h3>⚠️ 18 #1 NTA Physics Traps &amp; Instant Fixes</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Topic</th><th>Common Mistake</th><th>Correct Rule</th></tr></thead>
            <tbody>
              ${traps.map((x) => `<tr><td><strong>${richMath(x.topic)}</strong></td><td>${richMath(x.trap)}</td><td class="c100-trap-td">${richMath(x.fix)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="c100-box">
        <h3>🔌 Series vs Parallel Super-Table</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Quantity</th><th>Series</th><th>Parallel</th></tr></thead>
            <tbody>
              ${sp.map((x) => `<tr><td><strong>${richMath(x.qty)}</strong></td><td>${richMath(x.series)}</td><td>${richMath(x.parallel)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="c100-box">
        <h3>🧲 Dia · Para · Ferro Magnetic Comparison</h3>
        <div class="c100-table-wrap">
          <table class="c100-table">
            <thead><tr><th>Type</th><th>χ / μᵣ</th><th>Temp &amp; Examples</th></tr></thead>
            <tbody>
              ${mag.map((x) => `<tr><td><strong>${esc(x.type)}</strong></td><td>${richMath(x.chi)} · ${richMath(x.mu)}</td><td>${richMath(x.temp)} (${esc(x.ex)})</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      ${svgOpticsSignMap()}
      ${svgPhotoelectricAndEM()}
      ${svgLcrAndLogic()}
    `;
  }

  function renderLabsShell() {
    const cats = [
      ["all", "All 54 Physics Labs"],
      ["new", "✨ 4 New Drive Labs"],
      ["fav", "★ High-Yield Favs"],
      ["mech", "Mechanics & Errors"],
      ["heat", "Fluids, Heat & Waves"],
      ["em", "E&M & Optics"],
      ["mod", "Modern & Semi"],
    ];
    return `
      <div class="c100-pills" style="margin-bottom:12px">
        ${cats.map(([id, lbl]) => `<button type="button" class="c100-btn ${state.labCat === id ? "is-primary" : ""}" data-p100-labcat="${id}">${lbl}</button>`).join("")}
      </div>
      <div id="p100LabsHost" class="sl-grid"><div class="c100-loading">Loading 54 interactive Physics Canvas labs…</div></div>
    `;
  }

  function populateLabsBody() {
    const host = document.getElementById("p100LabsHost");
    if (!host || !hooks?.ensureLabs) return;
    hooks.ensureLabs((L) => {
      if (!L || !host.isConnected) return;
      const newSet = new Set(["errorbench", "relmotion", "heatrod", "organpipe"]);
      const mechSet = new Set(["vernier", "errorbench", "projectile", "circular", "relmotion", "incline", "atwood", "vcircle", "spring", "collision", "rolling", "moi", "gfield", "orbit"]);
      const heatSet = new Set(["stressstrain", "buoyancy", "bernoulli", "terminal", "capillary", "cooling", "radiation", "heatrod", "ktg", "pv", "carnot", "pendulum", "waves", "string", "doppler", "organpipe"]);
      const emSet = new Set(["efield", "gaussshell", "rc", "capdielec", "wheatstone", "galvconv", "lorentz", "emirod", "lcr", "transformer", "emwave", "lens", "mirror", "snell", "prism", "ydse", "diffraction", "malus"]);
      const modSet = new Set(["photo", "bohr", "decay", "pn", "zener", "gates"]);

      const keys = L.PHYSICS_KEYS.filter((k) => {
        if (state.labCat === "all") return true;
        if (state.labCat === "new") return newSet.has(k);
        if (state.labCat === "fav") return Boolean(L.CATALOG[k]?.fav);
        if (state.labCat === "mech") return mechSet.has(k);
        if (state.labCat === "heat") return heatSet.has(k);
        if (state.labCat === "em") return emSet.has(k);
        if (state.labCat === "mod") return modSet.has(k);
        return true;
      });
      host.innerHTML = keys.map((k, i) => L.vizBox(k, `p100-${k}-${i}`)).join("");
      L.mount(host);
    });
  }

  function renderShell() {
    const view = document.getElementById("view-phy100");
    if (!view) return;
    const tabs = [
      ["overview", "Overview & 6 SVGs"],
      ["chapters", "All 27 Chapters"],
      ["formulas", "Formulas & Shortcuts"],
      ["experiments", "Experiments & Graphs"],
      ["traps", "Traps & Comparisons"],
      ["labs", "Interactive Labs (54)"],
    ];
    let bodyHtml = "";
    if (state.tab === "overview") bodyHtml = renderOverview();
    else if (state.tab === "chapters") bodyHtml = renderChaptersTab();
    else if (state.tab === "formulas") bodyHtml = renderFormulasTab();
    else if (state.tab === "experiments") bodyHtml = renderExperimentsTab();
    else if (state.tab === "traps") bodyHtml = renderTrapsTab();
    else if (state.tab === "labs") bodyHtml = renderLabsShell();

    view.innerHTML = `
      <div class="c100-wrap">
        <header class="c100-hero">
          <div>
            <div class="c100-eyebrow">100 PERCENTILE PHYSICS · DRIVE NOTES + VISUAL LABS</div>
            <h1>Physics Master HQ</h1>
            <p class="c100-lead">All 27 in-syllabus chapters (P1–P27, Unit-20 Experiments included): 42 formula rows, 11 lab experiments, 14 graph rules, 10 dimensional pairs, 6 sig-fig rules, 18 NTA traps, 6 inline SVG diagrams/graphs &amp; 54 interactive Canvas labs.</p>
          </div>
          <div class="c100-hero-btns">
            <button type="button" class="c100-btn is-primary" data-p100-tab="labs">Launch 54 Physics Labs</button>
            <button type="button" class="c100-btn" data-p100-tab="experiments">Unit-20 Experiments</button>
            <button type="button" class="c100-btn" data-p100-tab="formulas">Formula Sheet</button>
          </div>
        </header>

        <nav class="c100-tabs" aria-label="Physics HQ sections">
          ${tabs.map(([id, lbl]) => `<button type="button" class="c100-tab ${state.tab === id ? "active" : ""}" data-p100-tab="${id}">${lbl}</button>`).join("")}
        </nav>

        <div class="c100-body">${bodyHtml}</div>
      </div>
    `;

    view.querySelectorAll("[data-p100-tab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.tab = b.dataset.p100Tab;
        renderShell();
      });
    });
    view.querySelectorAll("[data-p100-labcat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.labCat = b.dataset.p100Labcat;
        renderShell();
      });
    });
    view.querySelectorAll("[data-p100-open-ch]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openStudyChapter?.(b.dataset.p100OpenCh));
    });
    view.querySelectorAll("[data-p100-jump-lab]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openLabInExplorer?.(b.dataset.p100JumpLab));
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
    bindSearch("p100ChSearch", "chSearch");
    bindSearch("p100FSearch", "fSearch");

    if (state.tab === "labs") populateLabsBody();
  }

  window.JEE_PHY100 = {
    async render(appHooks, forceTab = null) {
      hooks = appHooks || hooks;
      if (forceTab) state.tab = forceTab;
      await loadRef();
      renderShell();
    },
  };
})();
