/* JEE Main 2027 — Chem 100% Master Hub (Unified Chemistry Encyclopedia)
 * Zero startup cost: lazy-loaded only when the user opens #chem100.
 * Unifies:
 *   • 26 Vault Chemistry chapters (notes, 92 KaTeX formulas, 29 SVGs, 97 tricks, 26 revision cards)
 *   • 25 Pre-rendered KaTeX + mhchem PYQ chapters (1,721 items, formula sheet, concept blueprint)
 *   • 31 Offline WebP concept maps, graphs & RDKit molecular images (zoom lightbox)
 *   • 28 Illustrated Chemistry Study Guides (481 inline vector SVGs)
 *   • 29 Interactive Chemistry Studio Labs (live HTML5 Canvas sims + Quick Checks)
 *   • 21 NCERT-77 chapters + 20 Master Revision Note units + 385 Handbook cards
 *   • 10 HQ Reference Tables (reagents, named rxns, lab tests, exceptions, VSEPR, coord, biomol, oxoacids, constants)
 *   • 6 Original Visual Packs: Weightage Graph, E° Ladder, Spectrochemical Series,
 *     Inorganic Orders Wall, Organic Conversion Flowchart & Ladders, Physical 12-Graph Atlas
 */
(() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function tex(expr, displayMode = false) {
    const raw = String(expr ?? "").trim();
    if (!raw) return "";
    if (!window.katex || typeof window.katex.renderToString !== "function") {
      return displayMode ? `<pre class="c100-raw-tex">${esc(raw)}</pre>` : `<code>${esc(raw)}</code>`;
    }
    try {
      return window.katex.renderToString(raw, { throwOnError: false, strict: false, displayMode });
    } catch {
      return `<code>${esc(raw)}</code>`;
    }
  }

  function richMath(str) {
    const raw = String(str ?? "");
    // Preserve simple safe inline tags from vault/hq data (<strong>, <b>, <em>, <br>, <code>)
    const parts = raw.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return parts.map((p) => {
      if (p.startsWith("$$") && p.endsWith("$$")) return tex(p.slice(2, -2), true);
      if (p.startsWith("$") && p.endsWith("$")) return tex(p.slice(1, -1), false);
      return p;
    }).join("");
  }

  const WEBP_DIAGRAMS = [
    { file: "ch01-concept-map.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Mole Concept Complete Concept Map", desc: "All 6 patterns: SF, mole hub, empirical formula, LR/yield, concentration & volumetric." },
    { file: "ch01-concentration-bridge.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Concentration Terms Conversion Bridge", desc: "Molarity, molality, mole fraction, %w/w, %w/v & normality linked visually." },
    { file: "ch01-stoichiometry-workflow.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Stoichiometry & Limiting Reagent Workflow", desc: "Step-by-step LR, theoretical yield & percentage purity pipeline." },
    { file: "ch01-atomicity-scaling.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Atomicity Scaling Bar Chart", desc: "Atoms per molecule comparison from H₂ through C₁₂H₂₂O₁₁." },
    { file: "ch01-monolayer-concept.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Fatty Acid Monolayer Cross-Section", desc: "Surface area, radius r and thickness h = V/A classic numerical diagram." },
    { file: "ch01-molecular-structures.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Key Molecular Structures (RDKit)", desc: "High-res chemical structures for mole/empirical-formula PYQs." },
    { file: "ch01-thyroxine-rdkit.webp", ch: "Ch 01", br: "Physical", hb: "C1", title: "Thyroxine Structure (RDKit)", desc: "Exact iodine/molar mass visual used in classic NTA calculation PYQs." },
    { file: "ch02-bohr-spectrum.webp", ch: "Ch 02", br: "Physical", hb: "C2", title: "Bohr Energy Levels & Hydrogen Spectrum", desc: "Lyman, Balmer, Paschen, Brackett, Pfund series & photon wavelengths." },
    { file: "ch03-periodic-trends.webp", ch: "Ch 03", br: "Inorganic", hb: "C9", title: "Periodic Trends & Anomalies Map", desc: "Radii, IE₁, Δ_egH, EN & diagonal relationship across the table." },
    { file: "ch04-mot-bond-order.webp", ch: "Ch 04", br: "Inorganic", hb: "C10", title: "MOT Energy Diagram & Bond Order Map", desc: "s–p mixing (≤14 e⁻) vs O₂/F₂ (>14 e⁻), magnetism & bond length." },
    { file: "ch05-thermo-pv.webp", ch: "Ch 05", br: "Physical", hb: "C3", title: "Thermodynamics P–V Processes & Work Map", desc: "Isobaric, isochoric, isothermal, adiabatic curves & sign conventions." },
    { file: "ch06-equilibrium-map.webp", ch: "Ch 06", br: "Physical", hb: "C4", title: "Chemical Equilibrium & Le Chatelier Map", desc: "Kp/Kc, Q vs K, degree of dissociation α & shift rules." },
    { file: "ch07-ionic-map.webp", ch: "Ch 07", br: "Physical", hb: "C5", title: "Ionic Equilibrium, Buffers & Ksp Map", desc: "pH formulas, salt hydrolysis, Henderson-Hasselbalch & common-ion effect." },
    { file: "ch08-redox-map.webp", ch: "Ch 08", br: "Physical", hb: "C1b", title: "Redox Reactions & n-Factor Master Map", desc: "Oxidation states, disproportionation, equivalent weights & titration." },
    { file: "ch09-raoult-deviations.webp", ch: "Ch 09", br: "Physical", hb: "C6", title: "Raoult's Law Ideal / +ve / −ve Deviations", desc: "Vapour pressure plots, azeotropes, colligative properties & van't Hoff i." },
    { file: "ch10-electrochem-map.webp", ch: "Ch 10", br: "Physical", hb: "C7", title: "Electrochemistry & Nernst Master Map", desc: "Galvanic cell, Faraday laws, Λ_m vs √C & Kohlrausch's law." },
    { file: "ch11-kinetics-plots.webp", ch: "Ch 11", br: "Physical", hb: "C8", title: "Chemical Kinetics Order & Arrhenius Plots", desc: "0th/1st/2nd order straight-line graphs, t₁/₂ & activation energy E_a." },
    { file: "ch12-pblock1314-map.webp", ch: "Ch 12", br: "Inorganic", hb: "C11", title: "p-Block Groups 13 & 14 Master Map", desc: "Inert pair effect, borax/boric acid, catenation, allotropes & oxides." },
    { file: "ch13-pblock1518-map.webp", ch: "Ch 13", br: "Inorganic", hb: "C11", title: "p-Block Groups 15–18 Master Map", desc: "Hydrides, oxoacids of P/S/Cl, interhalogens & Xe fluorides/oxides." },
    { file: "ch14-dfblock-map.webp", ch: "Ch 14", br: "Inorganic", hb: "C12", title: "d- and f-Block Elements Master Map", desc: "3d configs, oxidation states, colours, KMnO₄/K₂Cr₂O₇ & lanthanide contraction." },
    { file: "ch15-cft-splitting.webp", ch: "Ch 15", br: "Inorganic", hb: "C13", title: "Crystal Field Splitting (Octahedral & Tetrahedral)", desc: "t₂g/e_g gap, CFSE, spectrochemical series & spin-only μ." },
    { file: "ch16-goc-map.webp", ch: "Ch 16", br: "Organic", hb: "C15", title: "General Organic Chemistry (GOC) Concept Map", desc: "Inductive, resonance, hyperconjugation, aromaticity, acidity & basicity." },
    { file: "ch17-isomerism-map.webp", ch: "Ch 17", br: "Organic", hb: "C14b", title: "Structural & Stereoisomerism Flowchart", desc: "E/Z, R/S, optical activity, meso compounds, enantiomers & conformers." },
    { file: "ch18-poc-map.webp", ch: "Ch 18", br: "Organic", hb: "C13b", title: "Purification & Elemental Analysis (POC) Map", desc: "Distillation, chromatography, Lassaigne's test, Dumas, Kjeldahl & Carius." },
    { file: "ch19-hydrocarbons-map.webp", ch: "Ch 19", br: "Organic", hb: "C16", title: "Hydrocarbons Reactions Master Map", desc: "Alkanes, alkenes (Markovnikov/anti/ozonolysis), alkynes & aromatic EAS." },
    { file: "ch20-halides-map.webp", ch: "Ch 20", br: "Organic", hb: "C17", title: "Haloalkanes & Haloarenes Mechanism Map", desc: "SN1/SN2/E1/E2 competition, Grignard, Finkelstein, Swarts & Wurtz." },
    { file: "ch21-alcohols-map.webp", ch: "Ch 21", br: "Organic", hb: "C18", title: "Alcohols, Phenols & Ethers Map", desc: "Lucas, dehydration, Reimer–Tiemann, Kolbe, Williamson & HI cleavage." },
    { file: "ch22-carbonyls-map.webp", ch: "Ch 22", br: "Organic", hb: "C19", title: "Aldehydes & Ketones Reactions Map", desc: "Nucleophilic addition, Aldol, Cannizzaro, Tollens, Fehling & reductions." },
    { file: "ch23-acids-map.webp", ch: "Ch 23", br: "Organic", hb: "C19", title: "Carboxylic Acids & Derivatives Map", desc: "pKₐ order, ortho effect, HVZ, esterification & decarboxylation." },
    { file: "ch24-amines-map.webp", ch: "Ch 24", br: "Organic", hb: "C20", title: "Amines & Diazonium Salts Map", desc: "Gabriel, Hofmann, Hinsberg, basicity traps, Sandmeyer & azo coupling." },
    { file: "ch25-biomolecules-rdkit.webp", ch: "Ch 25", br: "Organic", hb: "C21", title: "Biomolecules Structures (RDKit)", desc: "Glucose/fructose pyranose/furanose, amino acids, peptide & nucleobases." },
  ];

  // Clean mapping from vault chapter ID -> matching webp diagram filenames
  const VAULT_WEBP_MAP = {
    "c01a-mole-concept": ["ch01-concept-map.webp", "ch01-concentration-bridge.webp", "ch01-stoichiometry-workflow.webp", "ch01-atomicity-scaling.webp", "ch01-monolayer-concept.webp", "ch01-molecular-structures.webp", "ch01-thyroxine-rdkit.webp"],
    "c01b-redox-stoichiometry": ["ch08-redox-map.webp"],
    "c02-atomic-structure": ["ch02-bohr-spectrum.webp"],
    "c03-thermodynamics": ["ch05-thermo-pv.webp"],
    "c04-chemical-equilibrium": ["ch06-equilibrium-map.webp"],
    "c05-ionic-equilibrium": ["ch07-ionic-map.webp"],
    "c06-solutions": ["ch09-raoult-deviations.webp"],
    "c07-electrochemistry": ["ch10-electrochem-map.webp"],
    "c08-chemical-kinetics": ["ch11-kinetics-plots.webp"],
    "c09-periodicity": ["ch03-periodic-trends.webp"],
    "c10-chemical-bonding": ["ch04-mot-bond-order.webp"],
    "c11-p-block": ["ch12-pblock1314-map.webp", "ch13-pblock1518-map.webp"],
    "c-inorg-rxns": ["ch12-pblock1314-map.webp", "ch13-pblock1518-map.webp", "ch14-dfblock-map.webp"],
    "c12-d-f-block": ["ch14-dfblock-map.webp"],
    "c13-coordination-compounds": ["ch15-cft-splitting.webp"],
    "c13b-purification": ["ch18-poc-map.webp"],
    "c14a-nomenclature": ["ch16-goc-map.webp"],
    "c14b-isomerism": ["ch17-isomerism-map.webp"],
    "c15-goc": ["ch16-goc-map.webp"],
    "c16-hydrocarbons": ["ch19-hydrocarbons-map.webp"],
    "c17-haloalkanes": ["ch20-halides-map.webp"],
    "c18-alcohols-phenols-ethers": ["ch21-alcohols-map.webp"],
    "c19-aldehydes-ketones-acids": ["ch22-carbonyls-map.webp", "ch23-acids-map.webp"],
    "c20-amines": ["ch24-amines-map.webp"],
    "c21-biomolecules": ["ch25-biomolecules-rdkit.webp"],
    "c22-salt-analysis": ["ch18-poc-map.webp"],
  };

  // Vault chapter id -> Study Lab keys for embedded live sims
  const VAULT_LAB_MAP = {
    "c01a-mole-concept": ["stoich"],
    "c01b-redox-stoichiometry": ["kmno4"],
    "c02-atomic-structure": ["orbital", "bohr"],
    "c03-thermodynamics": ["enthalpy", "pv"],
    "c04-chemical-equilibrium": ["lechatelier"],
    "c05-ionic-equilibrium": ["titration"],
    "c06-solutions": ["raoult", "vant"],
    "c07-electrochemistry": ["galvanic", "kohlrausch"],
    "c08-chemical-kinetics": ["kinetics"],
    "c09-periodicity": ["periodic", "oxides"],
    "c10-chemical-bonding": ["vsepr", "mot", "fajans"],
    "c11-p-block": ["pblock", "oxacids", "oxides"],
    "c-inorg-rxns": ["pblock", "oxacids", "oxides", "saltanalysis"],
    "c12-d-f-block": ["lanthanide", "kmno4", "cft"],
    "c13-coordination-compounds": ["vbtcoord", "cft", "coordisomer"],
    "c13b-purification": ["orgtests", "carbonylstudio"],
    "c14a-nomenclature": ["isomer", "stereomaster"],
    "c14b-isomerism": ["isomer", "stereomaster"],
    "c15-goc": ["goc", "isomer", "cbrearrange", "eassnar"],
    "c16-hydrocarbons": ["isomer", "sn1sn2", "stereomaster", "cbrearrange"],
    "c17-haloalkanes": ["sn1sn2", "mechdecide", "cbrearrange", "stereomaster"],
    "c18-alcohols-phenols-ethers": ["sn1sn2", "carbonyl", "orgtests", "mechdecide", "cbrearrange", "eassnar", "carbonylstudio"],
    "c19-aldehydes-ketones-acids": ["carbonyl", "orgtests", "goc", "carbonylstudio", "cbrearrange"],
    "c20-amines": ["orgtests", "carbonyl", "eassnar"],
    "c21-biomolecules": ["orgtests", "stereomaster", "carbonylstudio"],
    "c22-salt-analysis": ["saltanalysis", "titration", "carbonylstudio"],
  };

  const INORGANIC_ORDERS = [
    { tag: "Periodicity", title: "Period 2 & Group 13 IE₁", chain: "Li < B < Be < C < O < N < F < Ne  |  Gr 13: B > Tl > Ga > Al > In", why: "Full 2s² (Be) & half-filled 2p³ (N); poor 3d¹⁰ (Ga) & 4f¹⁴ (Tl) shielding." },
    { tag: "Periodicity", title: "Electron Gain Enthalpy (|−ΔegH|)", chain: "Cl > F > Br > I  |  S > Se > Te > Po > O", why: "Tiny 2p shells of F and O suffer severe inter-electronic repulsion; ΔegH₂ is ALWAYS endothermic." },
    { tag: "Periodicity", title: "Atomic Radii (Gr 13 & 4d/5d Twins)", chain: "B < Ga < Al < In < Tl  |  Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W, Ag ≈ Au", why: "d-block contraction shrinks Ga below Al; lanthanoid contraction equalises 4d & 5d pairs." },
    { tag: "Bonding", title: "Halogen Bond Dissociation Energy", chain: "Cl₂ > Br₂ > F₂ > I₂  (242 > 193 > 159 > 151 kJ/mol)", why: "Compact F–F bond suffers massive lone-pair–lone-pair repulsion." },
    { tag: "Bonding", title: "Bond Order & Bond Length (O₂ Series)", chain: "BO: O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0)", why: "Removing π*2p e⁻ strengthens bond; bond length goes strictly reverse (1.12 < 1.21 < 1.28 < 1.49 Å)." },
    { tag: "Bonding", title: "Acidic / Basic / Amphoteric Oxides", chain: "Basic: Na₂O, MgO, CaO  |  Ampho: Al₂O₃, ZnO, BeO, SnO, PbO  |  Acidic: N₂O₅, SO₃, Cl₂O₇", why: "Higher oxidation state & EN → more acidic oxide. Neutral: CO, NO, N₂O." },
    { tag: "p-Block", title: "Hydrides Boiling Point (H-Bond Trap!)", chain: "Gr 15: BiH₃ > SbH₃ > NH₃ > AsH₃ > PH₃  |  Gr 16: H₂O > H₂Te > H₂Se > H₂S  |  Gr 17: HF > HI > HBr > HCl", why: "H-bonding jumps NH₃/H₂O/HF sharply up, while heavy BiH₃/SbH₃ win on London forces in Gr 15." },
    { tag: "p-Block", title: "Hydrides Thermal Stability & Reducing Power", chain: "Stability: NH₃ > PH₃ > AsH₃ > SbH₃ > BiH₃  |  Reducing: Reverse!", why: "Down the group M–H bond gets longer & weaker → decomposes & gives H easily." },
    { tag: "p-Block", title: "Oxoacids of Chlorine (Acidic vs Oxidising)", chain: "Acidic & Thermal: HOCl < HClO₂ < HClO₃ < HClO₄  |  Oxidising (aq): Reverse!", why: "Higher OS stabilises ClOₙ⁻ conjugate base; HOCl releases [O] most easily in solution." },
    { tag: "d & f", title: "KMnO₄ n-Factor & Mn Product", chain: "Acid (pH<4): Mn²⁺ (n=5, colourless)  |  Neutral: MnO₂ (n=3, brown ppt)  |  Strong Base: MnO₄²⁻ (n=1, green)", why: "Equivalent weight = M / n. Chromate (yellow, base) ⇌ Dichromate (orange, acid) is NOT redox (Cr=+6)." },
    { tag: "d & f", title: "Key d-Block Ion Colours (Crystal Field)", chain: "Cu²⁺ blue · Fe²⁺ pale green · Fe³⁺ yellow/brown · Cr³⁺ green · Ni²⁺ green · Co²⁺ pink · Mn²⁺ pale pink · Zn²⁺/Sc³⁺/Ti⁴⁺ colourless", why: "d⁰ and d¹⁰ ions have no d–d transitions (except LMCT stars: MnO₄⁻ purple, CrO₄²⁻ yellow, Cr₂O₇²⁻ orange!)." },
    { tag: "p-Block", title: "Phosphorus Oxoacids Basicity & P–H Trap", chain: "H₃PO₂ (basicity 1, 2 P–H) · H₃PO₃ (2, 1 P–H) · H₃PO₄ (3, 0 P–H) · H₄P₂O₇ (4, P–O–P)", why: "Only P–OH protons are acidic; P–H bonds give strong reducing character (reduces AgNO₃ → Ag!)." },
  ];

  // Runtime state & caches
  const state = {
    tab: "overview",      // overview | chapters | formulas | gallery | labs | organic | tests | hq | pyq | print
    chId: "c13-coordination-compounds",
    chBranch: "All",
    chSearch: "",
    fBranch: "All",
    fSearch: "",
    gFilter: "All",       // All | webp | svg | guides
    gSearch: "",
    activeGuideId: "pbl",
    labBranch: "all",     // all | physics? no chem: phys | inorg | org | fav
    hqSub: "all",
    search: "",
    lightboxIdx: -1,
    lightboxItems: [],
  };

  let vaultIndex = null;
  let hqRef = null;
  const vaultCache = new Map(); // id -> json
  let allVaultLoaded = false;
  let loadPromise = null;
  let hooks = null;

  async function ensureCoreData() {
    if (vaultIndex && hqRef) return;
    if (!loadPromise) {
      loadPromise = Promise.all([
        fetch("./vault/index.json").then((r) => r.json()),
        fetch("./vault/chem-hq-reference.json").then((r) => r.json()),
      ]).then(([vi, hq]) => {
        vaultIndex = vi;
        hqRef = hq;
      });
    }
    return loadPromise;
  }

  function chemIndexEntries() {
    const arr = (vaultIndex?.chapters || []).filter((c) => c.subject === "Chemistry" || String(c.id || "").startsWith("c"));
    return arr.sort((a, b) => {
      const rank = { Physical: 0, Inorganic: 1, Organic: 2 };
      const ra = rank[a.branch] ?? 3, rb = rank[b.branch] ?? 3;
      if (ra !== rb) return ra - rb;
      return String(a.handbookId || a.id).localeCompare(String(b.handbookId || b.id), undefined, { numeric: true });
    });
  }

  async function ensureVaultChapter(id) {
    if (vaultCache.has(id)) return vaultCache.get(id);
    const data = await fetch(`./vault/ch/${encodeURIComponent(id)}.json`).then((r) => r.json());
    vaultCache.set(id, data);
    return data;
  }

  async function ensureAllVaultChapters() {
    if (allVaultLoaded) return Array.from(vaultCache.values());
    await ensureCoreData();
    const list = chemIndexEntries();
    await Promise.all(list.map((c) => ensureVaultChapter(c.id).catch(() => null)));
    allVaultLoaded = true;
    return list.map((c) => vaultCache.get(c.id)).filter(Boolean);
  }

  // ==================== 6 ORIGINAL VISUAL SVG PACKS ====================

  function svgWeightageChart() {
    const rows = (window.JEE_5YR_ARCHIVE?.weightage58?.Chemistry || window.JEE_5YR_ARCHIVE?.chapters?.Chemistry || []).slice().sort((a, b) => b.avg - a.avg);
    if (!rows.length) return `<p class="c100-muted">Weightage dataset unavailable.</p>`;
    const rowH = 22, top = 28, padL = 228, padR = 86, w = 840, maxAvg = 2.1;
    const h = top + rows.length * rowH + 22;
    const barMax = w - padL - padR;
    const branchColor = (name) => {
      if (/Coordination|Bonding|d- and f|Periodic|p-Block|Practical/i.test(name)) return "#c8643a";
      if (/Organic|Hydrocarbon|Amine|Biomol|Halo|Purif|Alcohol|Aldehyde|Carbox/i.test(name)) return "#6d28d9";
      return "#0284c7";
    };
    const bars = rows.map((r, i) => {
      const y = top + i * rowH;
      const bw = Math.max(8, (r.avg / maxAvg) * barMax);
      const col = branchColor(r.ch);
      const label = r.ch.length > 32 ? r.ch.slice(0, 31) + "…" : r.ch;
      return `<g class="c100-wbar">
        <text x="${padL - 8}" y="${y + 14}" text-anchor="end" font-size="11.2" font-weight="600" fill="var(--ink)">${esc(label)}</text>
        <rect x="${padL}" y="${y + 3}" width="${barMax}" height="14" rx="4" fill="var(--bg-subtle)" />
        <rect x="${padL}" y="${y + 3}" width="${bw.toFixed(1)}" height="14" rx="4" fill="${col}" opacity="0.9" />
        <text x="${padL + bw + 6}" y="${y + 14}" font-size="10.8" font-weight="700" fill="${col}">${r.avg.toFixed(1)} Q · ${r.shifts}/58</text>
      </g>`;
    }).join("");
    return `<div class="c100-svg-box">
      <div class="c100-svg-head">
        <strong>JEE Main 2024–2026 Chemistry Blueprint (58 Post-Cut Shifts)</strong>
        <span class="c100-legend">
          <i style="background:#0284c7"></i> Physical
          <i style="background:#c8643a"></i> Inorganic
          <i style="background:#6d28d9"></i> Organic &amp; Bio
        </span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="c100-chart-svg" role="img" aria-label="Chemistry 2024 to 2026 weightage chart">
        <text x="${padL}" y="16" font-size="10.5" font-weight="700" fill="var(--ink-muted)">Avg Questions / Paper &amp; Shifts Seen (out of 58)</text>
        ${bars}
      </svg>
    </div>`;
  }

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

  // ==================== LIGHTBOX ====================
  function openLightbox(items, idx) {
    state.lightboxItems = items;
    state.lightboxIdx = idx;
    renderLightbox();
  }
  function closeLightbox() {
    state.lightboxIdx = -1;
    document.getElementById("c100Lightbox")?.remove();
  }
  function renderLightbox() {
    document.getElementById("c100Lightbox")?.remove();
    const it = state.lightboxItems[state.lightboxIdx];
    if (!it) return;
    const box = document.createElement("div");
    box.id = "c100Lightbox";
    box.className = "c100-lightbox";
    box.innerHTML = `
      <div class="c100-lb-inner" role="dialog" aria-modal="true" aria-label="${esc(it.title)}">
        <div class="c100-lb-head">
          <div>
            <strong>${esc(it.title)}</strong>
            ${it.sub ? `<span>${esc(it.sub)}</span>` : ""}
          </div>
          <div class="c100-lb-actions">
            ${state.lightboxItems.length > 1 ? `<button type="button" class="c100-btn" data-lb-nav="-1">← Prev</button><span class="c100-muted">${state.lightboxIdx + 1}/${state.lightboxItems.length}</span><button type="button" class="c100-btn" data-lb-nav="1">Next →</button>` : ""}
            <button type="button" class="c100-btn" data-lb-close="1">Close (Esc)</button>
          </div>
        </div>
        <div class="c100-lb-stage">
          ${it.type === "svg" ? it.svg : `<img src="${esc(it.src)}" alt="${esc(it.title)}" />`}
        </div>
      </div>
    `;
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-lb-close]")) closeLightbox();
      const nav = e.target.closest("[data-lb-nav]");
      if (nav) {
        const n = state.lightboxItems.length;
        state.lightboxIdx = (state.lightboxIdx + Number(nav.dataset.lbNav) + n) % n;
        renderLightbox();
      }
    });
    document.body.appendChild(box);
  }
  document.addEventListener("keydown", (e) => {
    if (state.lightboxIdx < 0) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") {
      state.lightboxIdx = (state.lightboxIdx + 1) % state.lightboxItems.length;
      renderLightbox();
    } else if (e.key === "ArrowLeft") {
      state.lightboxIdx = (state.lightboxIdx - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      renderLightbox();
    }
  });

  // ==================== TAB RENDERERS ====================

  function renderOverview() {
    const chList = chemIndexEntries();
    const guides = (window.STUDY_GUIDES_INDEX || []).filter((g) => g.s === "c");
    const totalGuideFigs = guides.reduce((s, g) => s + (g.figs || 0), 0);
    const totalCards = Object.entries(window.JEE_HANDBOOK_CARDS?.byChapter || {})
      .filter(([k]) => k.startsWith("C"))
      .reduce((s, [, arr]) => s + arr.length, 0);
    const chemLabsCount = window.JEE_LABS?.CHEMISTRY_KEYS?.length || 37;
    const mnChem = (window.JEE_MASTER_NOTES?.units || []).filter((u) => u.subject === "Chemistry").length;
    const ncertChem = (window.JEE_NCERT_77?.chapters || []).filter((c) => c.subject === "Chemistry").length;

    return `
      <div class="c100-stat-grid">
        <div class="c100-stat"><strong>${chList.length}</strong><span>Vault Chapters</span></div>
        <div class="c100-stat"><strong>1,721</strong><span>PYQ Pattern Items</span></div>
        <div class="c100-stat"><strong>31</strong><span>HD WebP &amp; RDKit</span></div>
        <div class="c100-stat"><strong>29</strong><span>Vault Vector SVGs</span></div>
        <div class="c100-stat"><strong>${totalGuideFigs}</strong><span>Guide SVG Figs</span></div>
        <div class="c100-stat"><strong>${chemLabsCount}</strong><span>Interactive Labs</span></div>
        <div class="c100-stat"><strong>${totalCards}</strong><span>Handbook Cards</span></div>
        <div class="c100-stat"><strong>${mnChem + ncertChem}</strong><span>Master+NCERT Units</span></div>
      </div>

      <div class="c100-quick-cards">
        <button type="button" class="c100-qcard is-phy" data-c100-jump="chapters" data-br="Physical">
          <b>Physical Chemistry</b>
          <span>9 chapters · Nernst, Raoult, Kinetics, Thermo, Equil, Bohr + 12-Graph Atlas</span>
        </button>
        <button type="button" class="c100-qcard is-inorg" data-c100-jump="chapters" data-br="Inorganic">
          <b>Inorganic Chemistry</b>
          <span>8 modules · MOT, VBT, CFT, p/d/f-Block, Oxoacids, Salt Analysis &amp; Exceptions</span>
        </button>
        <button type="button" class="c100-qcard is-org" data-c100-jump="chapters" data-br="Organic">
          <b>Organic &amp; Biomolecules</b>
          <span>10 chapters · GOC, Mechanisms, 17 Reagents, 26 Named Rxns &amp; 21 Tests</span>
        </button>
        <button type="button" class="c100-qcard is-vis" data-c100-jump="gallery">
          <b>Full Visual Gallery</b>
          <span>31 HD WebP Diagrams + 29 Vault SVGs + ${totalGuideFigs} Study Guide Figs (Zoomable!)</span>
        </button>
        <button type="button" class="c100-qcard is-inorg" data-c100-jump="vault">
          <b>One-Shot Vault &amp; CBT Papers</b>
          <span>780 Original Qs · 2,391 NTA PYQs · 58 Shift Papers · Pattern Matrix · Error Log &amp; Retest</span>
        </button>
      </div>

      ${svgWeightageChart()}

      <h3 class="c100-sec-h">Physical Chemistry 12-Graph Exam Atlas</h3>
      ${svgPhysicalGraphAtlas()}

      <h3 class="c100-sec-h">Inorganic &amp; Electrochemistry Visual Ladders</h3>
      ${svgElectrochemicalSeries()}
      ${svgSpectrochemicalSeries()}

      <h3 class="c100-sec-h">Organic Synthesis Master Flowchart</h3>
      ${svgOrganicFlowchart()}
    `;
  }

  function renderChaptersShell() {
    const all = chemIndexEntries();
    const q = state.chSearch.trim().toLowerCase();
    const list = all.filter((c) => {
      if (state.chBranch !== "All" && c.branch !== state.chBranch) return false;
      if (q && !`${c.title} ${c.handbookId} ${c.id} ${c.branch}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!list.some((c) => c.id === state.chId) && list.length) state.chId = list[0].id;
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">
          ${["All", "Physical", "Inorganic", "Organic"].map((b) => `<button type="button" class="c100-pill ${state.chBranch === b ? "is-on" : ""}" data-c100-chbr="${b}">${b}</button>`).join("")}
        </div>
        <input type="search" class="c100-search" id="c100ChSearch" placeholder="Filter 26 chapters (cft, goc, salt, nernst…)" value="${esc(state.chSearch)}"/>
      </div>
      <div class="c100-split">
        <aside class="c100-side" aria-label="Chemistry chapters">
          ${list.map((c) => `
            <button type="button" class="c100-ch-btn ${c.id === state.chId ? "is-active" : ""}" data-c100-ch="${esc(c.id)}">
              <div class="c100-ch-top">
                <span class="c100-dot is-${esc((c.branch || "").toLowerCase())}"></span>
                <strong>${esc(c.title)}</strong>
              </div>
              <div class="c100-ch-meta">${esc(c.handbookId || "")} · ${esc(c.branch || "")}${c.avgQs ? ` · ${c.avgQs} Q (${esc(c.shifts || "")})` : ""}</div>
            </button>
          `).join("") || `<div class="c100-muted" style="padding:12px">No chapters match.</div>`}
        </aside>
        <div class="c100-article" id="c100ChBody"><div class="c100-loading">Loading complete chapter pack (Vault + Diagrams + Formulas + Master Notes + NCERT + Labs)…</div></div>
      </div>
    `;
  }

  async function populateChapterBody(id) {
    const body = document.getElementById("c100ChBody");
    if (!body) return;
    const ch = await ensureVaultChapter(id).catch(() => null);
    if (!ch || state.chId !== id || state.tab !== "chapters") return;
    const lk = ch.links || {};
    const webps = (VAULT_WEBP_MAP[id] || []).map((fn) => WEBP_DIAGRAMS.find((d) => d.file === fn)).filter(Boolean);
    const mnUnits = (window.JEE_MASTER_NOTES?.units || []).filter((u) => u.subject === "Chemistry" && (u.unit === lk.masterUnit || (lk.studyId && u.handbookId === lk.studyId)));
    const ncertChs = (window.JEE_NCERT_77?.chapters || []).filter((c) => (lk.ncertIds || []).includes(c.id));
    const hbCards = lk.studyId ? (window.JEE_HANDBOOK_CARDS?.byChapter?.[lk.studyId] || []) : [];
    const labKeys = VAULT_LAB_MAP[id] || [];
    const guideIds = (lk.guideIds || []).filter((g) => (window.STUDY_GUIDES_INDEX || []).some((x) => x.id === g));

    const diagItems = [
      ...webps.map((d) => ({ type: "webp", src: `./assets/chem-diagrams/${d.file}`, title: d.title, sub: d.desc })),
      ...(ch.diagrams || []).map((d) => ({ type: "svg", svg: d.svg, title: d.title, sub: `${ch.title} · Vector Diagram` })),
    ];

    body.innerHTML = `
      <header class="c100-ch-head">
        <div>
          <span class="c100-badge is-${esc((ch.branch || "").toLowerCase())}">${esc(ch.branch)} · ${esc(ch.handbookId || "")}</span>
          ${ch.priority?.avgQs ? `<span class="c100-badge">${ch.priority.avgQs} Q/paper · ${esc(ch.priority.shiftsSeen || "")} shifts</span>` : ""}
          <h2>${esc(ch.title)}</h2>
          <p class="c100-muted">${esc(ch.ntaUnit || "")}</p>
        </div>
        <div class="c100-ch-actions">
          ${lk.studyId ? `<button type="button" class="c100-btn" data-c100-open-study="${esc(lk.studyId)}">Open in Study →</button>` : ""}
          ${(lk.chemPyqSlugs || []).length ? `<button type="button" class="c100-btn" data-c100-open-pyq="${esc(lk.chemPyqSlugs[0])}">PYQ Notes →</button>` : ""}
          <button type="button" class="c100-btn" data-c100-print="1">Print / PDF</button>
        </div>
      </header>

      ${ch.revisionCard ? `
        <section class="c100-box is-rev">
          <h3>⚡ ${esc(ch.revisionCard.title || "10-Minute Revision Card")}</h3>
          <div class="c100-rev-cols">
            <div>
              <h4>Must-Know Facts</h4>
              <ul>${(ch.revisionCard.mustKnow || []).map((x) => `<li>${richMath(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <h4>Trap Killers</h4>
              <ul>${(ch.revisionCard.trapKillers || []).map((x) => `<li>${richMath(x)}</li>`).join("")}</ul>
            </div>
          </div>
        </section>
      ` : ""}

      ${diagItems.length ? `
        <section class="c100-box">
          <h3>🖼️ Diagrams, Concept Maps &amp; Graphs (${diagItems.length}) <small class="c100-muted">Tap any visual to zoom</small></h3>
          <div class="c100-diag-grid">
            ${diagItems.map((it, i) => `
              <button type="button" class="c100-diag-card" data-c100-lb-idx="${i}">
                <div class="c100-diag-frame">
                  ${it.type === "svg" ? it.svg : `<img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy"/>`}
                </div>
                <div class="c100-diag-cap"><strong>${esc(it.title)}</strong><span>${esc(it.sub || "")}</span></div>
              </button>
            `).join("")}
          </div>
        </section>
      ` : ""}

      ${labKeys.length ? `
        <section class="c100-box">
          <h3>🎛️ Interactive Studio Labs (${labKeys.length})</h3>
          <div id="c100ChLabs" class="sl-grid"><div class="c100-loading">Loading live simulations…</div></div>
        </section>
      ` : ""}

      ${(ch.formulas || []).length ? `
        <section class="c100-box">
          <h3>📐 Vault KaTeX Formulas (${ch.formulas.length})</h3>
          <div class="c100-form-grid">
            ${ch.formulas.map((f) => `
              <div class="c100-form-card">
                <div class="c100-form-name">${esc(f.name)}</div>
                <div class="c100-form-eq">${tex(f.latex, true)}</div>
                ${f.units ? `<div class="c100-form-meta"><b>Units:</b> ${richMath(f.units)}</div>` : ""}
                ${f.condition ? `<div class="c100-form-meta"><b>Validity:</b> ${richMath(f.condition)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </section>
      ` : ""}

      ${(ch.coreNotes || []).length ? `
        <section class="c100-box">
          <h3>📘 Core Theory Notes (${ch.coreNotes.length} sections)</h3>
          ${ch.coreNotes.map((sec) => `
            <div class="c100-note-sec">
              <h4>${esc(sec.title)}</h4>
              <ul>${(sec.points || []).map((pt) => `<li>${richMath(pt.text || pt)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </section>
      ` : ""}

      ${(ch.tricks || []).length ? `
        <section class="c100-box is-tricks">
          <h3>🧠 Shortcuts &amp; Where They Fail (${ch.tricks.length})</h3>
          <div class="c100-trick-grid">
            ${ch.tricks.map((tr) => `
              <div class="c100-trick-card">
                <strong>${esc(tr.name)}</strong>
                <p>${richMath(tr.trick)}</p>
                ${tr.fails ? `<div class="c100-fail"><b>⚠️ Fails:</b> ${richMath(tr.fails)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </section>
      ` : ""}

      ${mnUnits.length ? `
        <section class="c100-box">
          <h3>📝 Verified Master Revision Notes (${mnUnits.length})</h3>
          ${mnUnits.map((u) => `
            <div class="c100-note-sec">
              <h4>Unit ${u.unit}: ${esc(u.title)}</h4>
              <ul>${(u.bullets || []).map((b) => `<li>${b.html || esc(b.text || "")}</li>`).join("")}</ul>
              ${u.guardrail ? `<div class="c100-fail"><b>Exam Guardrail:</b> ${u.guardrail}</div>` : ""}
            </div>
          `).join("")}
        </section>
      ` : ""}

      ${ncertChs.length ? `
        <section class="c100-box">
          <h3>📗 NCERT-77 Formulas &amp; Traps</h3>
          ${ncertChs.map((nc) => `
            <div class="c100-form-grid">
              ${(nc.formulas || []).map((f) => `
                <div class="c100-form-card">
                  <div class="c100-form-name">${esc(f.name)}</div>
                  <div class="c100-form-eq">${tex(f.latex, true)}</div>
                  ${f.symbols ? `<div class="c100-form-meta"><b>Symbols:</b> ${richMath(f.symbols)}</div>` : ""}
                  ${f.validity ? `<div class="c100-form-meta"><b>Validity:</b> ${richMath(f.validity)}</div>` : ""}
                </div>
              `).join("")}
            </div>
            ${(nc.traps || []).length ? `<ul class="c100-traps-ul">${nc.traps.map((t) => `<li><b>Trap:</b> ${typeof t === "string" ? richMath(t) : richMath(`${t.title || ""}: ${t.trap || t.note || t.text || ""}`)}</li>`).join("")}</ul>` : ""}
          `).join("")}
        </section>
      ` : ""}

      ${guideIds.length ? `
        <section class="c100-box">
          <h3>🎨 Illustrated Study Guide SVGs (${guideIds.length} linked)</h3>
          <div class="c100-pills">
            ${guideIds.map((gid) => {
              const g = (window.STUDY_GUIDES_INDEX || []).find((x) => x.id === gid);
              return `<button type="button" class="c100-btn" data-c100-inline-guide="${esc(gid)}">${esc(g?.t || gid)} (${g?.figs || 0} figs)</button>`;
            }).join("")}
          </div>
          <div id="c100ChGuideHost" style="margin-top:12px"></div>
        </section>
      ` : ""}

      ${hbCards.length ? `
        <section class="c100-box">
          <h3>🗂️ Handbook Quick Cards (${hbCards.length})</h3>
          <div class="c100-hb-chips">${hbCards.slice(0, 60).map((c) => `<span class="c100-hb-chip"><b>p.${c.p}</b> ${esc(c.t || c.b || c.title || "")}</span>`).join("")}</div>
        </section>
      ` : ""}
    `;

    // Bind lightbox clicks
    body.querySelectorAll("[data-c100-lb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(diagItems, Number(btn.dataset.c100LbIdx)));
    });
    // Mount labs
    if (labKeys.length && hooks?.ensureLabs) {
      hooks.ensureLabs((L) => {
        const host = document.getElementById("c100ChLabs");
        if (!host || !L) return;
        const uniq = Array.from(new Set(labKeys)).filter((k) => Boolean(L.CATALOG[k]));
        host.innerHTML = uniq.map((k, i) => L.vizBox(k, `c100-${id}-${k}-${i}`)).join("");
        L.mount(host);
      });
    }
    // Bind inline study guide loader
    body.querySelectorAll("[data-c100-inline-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const host = document.getElementById("c100ChGuideHost");
        if (host && hooks?.renderGuideInto) {
          host.innerHTML = `<div class="c100-loading">Loading illustrated SVG guide…</div>`;
          hooks.renderGuideInto(host, btn.dataset.c100InlineGuide, lk.studyId || "C13");
        }
      });
    });
    body.querySelectorAll("[data-c100-open-study]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openStudyChapter?.(b.dataset.c100OpenStudy));
    });
    body.querySelectorAll("[data-c100-open-pyq]").forEach((b) => {
      b.addEventListener("click", () => {
        if (hooks?.setPyqSlug) hooks.setPyqSlug(b.dataset.c100OpenPyq);
        state.tab = "pyq";
        renderShell();
      });
    });
    body.querySelectorAll("[data-c100-print]").forEach((b) => {
      b.addEventListener("click", () => window.print());
    });
  }

  function renderFormulasShell() {
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">
          ${["All", "Physical", "Inorganic", "Organic"].map((b) => `<button type="button" class="c100-pill ${state.fBranch === b ? "is-on" : ""}" data-c100-fbr="${b}">${b}</button>`).join("")}
        </div>
        <input type="search" class="c100-search" id="c100FSearch" placeholder="Search Nernst, CFSE, Arrhenius, Raoult, Bohr, pH…" value="${esc(state.fSearch)}"/>
        <button type="button" class="c100-btn" data-c100-open-ref-fs="1">Full PYQ Formula Sheet (223 KB)</button>
      </div>
      <div id="c100FormBody"><div class="c100-loading">Compiling all 92 Vault + NCERT-77 Chemistry formulas…</div></div>
    `;
  }

  async function populateFormulasBody() {
    const host = document.getElementById("c100FormBody");
    if (!host) return;
    const chs = await ensureAllVaultChapters();
    if (state.tab !== "formulas") return;
    const q = state.fSearch.trim().toLowerCase();
    const vaultRows = [];
    chs.forEach((ch) => {
      if (state.fBranch !== "All" && ch.branch !== state.fBranch) return;
      (ch.formulas || []).forEach((f) => {
        const hay = `${ch.title} ${ch.branch} ${f.name} ${f.latex} ${f.units || ""} ${f.condition || ""}`.toLowerCase();
        if (!q || hay.includes(q)) vaultRows.push({ ch: ch.title, br: ch.branch, ...f });
      });
    });

    const ncertRows = [];
    (window.JEE_NCERT_77?.chapters || []).filter((c) => c.subject === "Chemistry").forEach((nc) => {
      const br = /bond|period|p-block|d- and f|coord|practical/i.test(nc.title) ? "Inorganic"
        : /goc|hydrocarbon|halo|alcohol|aldehyde|amine|biomol|organic/i.test(nc.title) ? "Organic" : "Physical";
      if (state.fBranch !== "All" && br !== state.fBranch) return;
      (nc.formulas || []).forEach((f) => {
        const hay = `${nc.title} ${br} ${f.name} ${f.latex} ${f.symbols || ""} ${f.validity || ""}`.toLowerCase();
        if (!q || hay.includes(q)) ncertRows.push({ ch: nc.title, br, ...f });
      });
    });

    const consts = hqRef?.constants || [];
    host.innerHTML = `
      ${consts.length && !q ? `
        <section class="c100-box">
          <h3>🔢 Essential Physical Chemistry Constants</h3>
          <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Constant</th><th>Value</th><th>Shortcut / Use</th></tr></thead><tbody>
            ${consts.map((c) => `<tr><td><b>${richMath(c.name)}</b></td><td>${richMath(c.val)}</td><td>${richMath(c.use)}</td></tr>`).join("")}
          </tbody></table></div>
        </section>
      ` : ""}
      <section class="c100-box">
        <h3>📐 Vault Master Formulas (${vaultRows.length})</h3>
        <div class="c100-form-grid">
          ${vaultRows.map((f) => `
            <div class="c100-form-card">
              <div class="c100-form-top"><span class="c100-badge is-${esc(f.br.toLowerCase())}">${esc(f.ch)}</span></div>
              <div class="c100-form-name">${esc(f.name)}</div>
              <div class="c100-form-eq">${tex(f.latex, true)}</div>
              ${f.units ? `<div class="c100-form-meta"><b>Units:</b> ${richMath(f.units)}</div>` : ""}
              ${f.condition ? `<div class="c100-form-meta"><b>Note:</b> ${richMath(f.condition)}</div>` : ""}
            </div>
          `).join("") || `<p class="c100-muted">No formulas match.</p>`}
        </div>
      </section>
      <section class="c100-box">
        <h3>📗 NCERT-77 Verified Formulas (${ncertRows.length})</h3>
        <div class="c100-form-grid">
          ${ncertRows.map((f) => `
            <div class="c100-form-card">
              <div class="c100-form-top"><span class="c100-badge is-${esc(f.br.toLowerCase())}">${esc(f.ch)}</span></div>
              <div class="c100-form-name">${esc(f.name)}</div>
              <div class="c100-form-eq">${tex(f.latex, true)}</div>
              ${f.symbols ? `<div class="c100-form-meta"><b>Symbols:</b> ${richMath(f.symbols)}</div>` : ""}
              ${f.validity ? `<div class="c100-form-meta"><b>Validity:</b> ${richMath(f.validity)}</div>` : ""}
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderGalleryShell() {
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">
          ${[["All", "All Visuals (60)"], ["webp", "31 HD WebP & RDKit"], ["svg", "29 Vault SVGs"], ["guides", "530 Guide SVGs"]].map(([id, l]) =>
            `<button type="button" class="c100-pill ${state.gFilter === id ? "is-on" : ""}" data-c100-gf="${id}">${l}</button>`
          ).join("")}
        </div>
        <input type="search" class="c100-search" id="c100GSearch" placeholder="Search diagram (mot, cft, raoult, bohr, goc, aldehyde…)" value="${esc(state.gSearch)}"/>
      </div>
      <div id="c100GalBody"><div class="c100-loading">Loading diagrams &amp; graphs gallery…</div></div>
    `;
  }

  async function populateGalleryBody() {
    const host = document.getElementById("c100GalBody");
    if (!host) return;
    if (state.gFilter === "guides") {
      const guides = (window.STUDY_GUIDES_INDEX || []).filter((g) => g.s === "c" && (g.figs || 0) > 0);
      host.innerHTML = `
        <section class="c100-box">
          <h3>🎨 Illustrated Chemistry Study Guides — 481 Vector Reaction &amp; Structure SVGs</h3>
          <div class="c100-pills" style="margin-bottom:14px">
            ${guides.map((g) => `<button type="button" class="c100-pill ${state.activeGuideId === g.id ? "is-on" : ""}" data-c100-gpick="${esc(g.id)}">${esc(g.t)} (${g.figs})</button>`).join("")}
          </div>
          <div id="c100GalGuideHost"><div class="c100-loading">Loading SVG guide…</div></div>
        </section>
      `;
      host.querySelectorAll("[data-c100-gpick]").forEach((b) => {
        b.addEventListener("click", () => { state.activeGuideId = b.dataset.c100Gpick; populateGalleryBody(); });
      });
      const gHost = document.getElementById("c100GalGuideHost");
      if (gHost && hooks?.renderGuideInto) hooks.renderGuideInto(gHost, state.activeGuideId, "C13");
      return;
    }

    const q = state.gSearch.trim().toLowerCase();
    const items = [];
    if (state.gFilter === "All" || state.gFilter === "webp") {
      WEBP_DIAGRAMS.forEach((d) => {
        if (!q || `${d.title} ${d.desc} ${d.ch} ${d.br} ${d.file}`.toLowerCase().includes(q)) {
          items.push({ type: "webp", src: `./assets/chem-diagrams/${d.file}`, title: `${d.ch} · ${d.title}`, sub: d.desc, br: d.br });
        }
      });
    }
    if (state.gFilter === "All" || state.gFilter === "svg") {
      const chs = await ensureAllVaultChapters();
      if (state.tab !== "gallery") return;
      chs.forEach((ch) => {
        (ch.diagrams || []).forEach((d) => {
          if (!q || `${d.title} ${ch.title} ${ch.branch}`.toLowerCase().includes(q)) {
            items.push({ type: "svg", svg: d.svg, title: `${ch.handbookId || ""} · ${d.title}`, sub: `${ch.title} · Vector Diagram`, br: ch.branch });
          }
        });
      });
    }
    host.innerHTML = `
      <div class="c100-diag-grid is-large">
        ${items.map((it, i) => `
          <button type="button" class="c100-diag-card" data-c100-gal-idx="${i}">
            <div class="c100-diag-frame">${it.type === "svg" ? it.svg : `<img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy"/>`}</div>
            <div class="c100-diag-cap">
              <span class="c100-badge is-${esc((it.br || "").toLowerCase())}">${it.type === "svg" ? "SVG" : "HD WebP"}</span>
              <strong>${esc(it.title)}</strong>
              <span>${esc(it.sub)}</span>
            </div>
          </button>
        `).join("") || `<p class="c100-muted">No diagrams match.</p>`}
      </div>
    `;
    host.querySelectorAll("[data-c100-gal-idx]").forEach((b) => {
      b.addEventListener("click", () => openLightbox(items, Number(b.dataset.c100GalIdx)));
    });
  }

  function renderLabsShell() {
    return `
      <div class="c100-toolbar-sub">
        <div class="c100-pills">
          ${[["all", "All 37 Chem Labs"], ["fav", "★ High-Yield Favs"], ["phys", "Physical"], ["inorg", "Inorganic"], ["org", "Organic (11)"]].map(([id, l]) =>
            `<button type="button" class="c100-pill ${state.labBranch === id ? "is-on" : ""}" data-c100-lbr="${id}">${l}</button>`
          ).join("")}
        </div>
      </div>
      <div id="c100LabsHost" class="sl-grid"><div class="c100-loading">Loading all 37 interactive Chemistry Studio Labs…</div></div>
    `;
  }

  function populateLabsBody() {
    const host = document.getElementById("c100LabsHost");
    if (!host || !hooks?.ensureLabs) return;
    hooks.ensureLabs((L) => {
      if (state.tab !== "labs") return;
      const inorgSet = new Set(["periodic", "oxides", "vsepr", "mot", "fajans", "pblock", "oxacids", "lanthanide", "cft", "vbtcoord", "coordisomer", "kmno4", "saltanalysis", "heating"]);
      const orgSet = new Set(["isomer", "sn1sn2", "carbonyl", "goc", "orgtests", "reductant", "mechdecide", "cbrearrange", "stereomaster", "eassnar", "carbonylstudio"]);
      const keys = L.CHEMISTRY_KEYS.filter((k) => {
        if (state.labBranch === "fav") return Boolean(L.CATALOG[k]?.fav);
        if (state.labBranch === "inorg") return inorgSet.has(k);
        if (state.labBranch === "org") return orgSet.has(k);
        if (state.labBranch === "phys") return !inorgSet.has(k) && !orgSet.has(k);
        return true;
      });
      host.innerHTML = keys.map((k, i) => L.vizBox(k, `chem100-${k}-${i}`)).join("");
      L.mount(host);
    });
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
        <strong>🎨 Cation Group I–V Sequential Reagent Tree &amp; Precipitate Colours</strong>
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
        <text x="${w / 2}" y="185" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--ink-muted)">K₄[Fe(CN)₆] Quick Bar:  Fe³⁺ Prussian Blue  ·  Cu²⁺ Chocolate Brown  ·  Cd²⁺ Bluish-White  ·  Co²⁺ Green  ·  Zn²⁺/Ca²⁺/Mn²⁺/Ag⁺ White</text>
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

  function renderOrganicTab() {
    const reagents = hqRef?.organicReagents || [];
    const rxns = hqRef?.namedReactions || [];
    const redM = hqRef?.reductantMatrix || [];
    const oxiT = hqRef?.oxidationTricks || [];
    const cNames = hqRef?.commonNames || [];
    const tick = (v) => v ? `<span style="color:#16a34a;font-weight:900">✓</span>` : `<span style="color:var(--ink-muted);opacity:0.45">✗</span>`;
    return `
      ${svgOrganicFlowchart()}
      ${svgOxidationLadder()}
      ${redM.length ? `
      <section class="c100-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <h3 style="margin:0">🎯 Reducing Agent Chemoselectivity Matrix (${redM.length} Groups)</h3>
          <button type="button" class="c100-btn" data-c100-jump-lab="reductant">Try Interactive Board →</button>
        </div>
        <p class="c100-muted" style="margin:0 0 8px"><strong>Shortcut:</strong> B₂H₆/THF reduces acids selectively over –COCl &amp; –NO₂ (spares cyclic esters too!). NaBH₄ only hits aldehydes, ketones &amp; acyl chlorides.</p>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Functional Group</th><th>Product</th><th style="text-align:center">LiAlH₄</th><th style="text-align:center">NaBH₄</th><th style="text-align:center">B₂H₆/THF</th><th style="text-align:center">H₂/Cat</th></tr></thead><tbody>
          ${redM.map((r) => `<tr><td><b>${richMath(r.grp)}</b></td><td>${richMath(r.prod)}</td><td style="text-align:center">${tick(r.lah)}</td><td style="text-align:center">${tick(r.nabh4)}</td><td style="text-align:center">${tick(r.b2h6)}</td><td style="text-align:center">${tick(r.h2)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      ${oxiT.length ? `
      <section class="c100-box">
        <h3>⚡ Special Oxidation Rules &amp; Reagents (${oxiT.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Reagent / Rule</th><th>Transformation</th><th>Exam Shortcut / Order</th></tr></thead><tbody>
          ${oxiT.map((o) => `<tr><td><b>${esc(o.name)}</b></td><td>${richMath(o.rule)}</td><td class="c100-trap-td">${richMath(o.note)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      <section class="c100-box">
        <h3>🧪 Organic Reagents Master Matrix (${reagents.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Group</th><th>Reagent</th><th>Transforms</th><th>Spares</th><th>JEE Trap</th></tr></thead><tbody>
          ${reagents.map((r) => `<tr><td><span class="c100-badge is-organic">${esc(r.group)}</span></td><td><b>${richMath(r.reagent)}</b></td><td>${richMath(r.transforms)}</td><td>${richMath(r.spares)}</td><td class="c100-trap-td">${richMath(r.trap)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
      <section class="c100-box">
        <h3>⚗️ Named Reactions Kill-Sheet (${rxns.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Reaction</th><th>Transformation</th><th>Mechanism / Exam Note</th></tr></thead><tbody>
          ${rxns.map((r) => `<tr><td><b>${esc(r.name)}</b></td><td>${richMath(r.rxn)}</td><td>${richMath(r.note)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
      ${cNames.length ? `
      <section class="c100-box">
        <h3>🏷️ Must-Know Common Names, Solvents &amp; Purification</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Category</th><th>Key Names / Examples</th></tr></thead><tbody>
          ${cNames.map((c) => `<tr><td><b>${esc(c.cat)}</b></td><td>${richMath(c.items)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      <section class="c100-box">
        <h3>🎨 Full Illustrated Toolkits (85 Mechanism &amp; Reagent SVGs!)</h3>
        <div class="c100-pills">
          <button type="button" class="c100-btn" data-c100-org-g="red">Reduction Toolkit (29 figs)</button>
          <button type="button" class="c100-btn" data-c100-org-g="oxi">Oxidation Toolkit (24 figs)</button>
          <button type="button" class="c100-btn" data-c100-org-g="mech">Reaction Mechanisms (32 figs)</button>
          <button type="button" class="c100-btn" data-c100-org-g="ald">Aldehydes/Ketones/Acids (122 figs)</button>
        </div>
        <div id="c100OrgGuideHost" style="margin-top:12px"></div>
      </section>
    `;
  }

  function renderTestsTab() {
    const tests = hqRef?.labTests || [];
    const sMat = hqRef?.saltMatrix || [];
    return `
      ${svgSaltFlowTree()}
      ${sMat.length ? `
      <section class="c100-box">
        <h3>🎨 Salt Analysis Group I–V &amp; K₄[Fe(CN)₆] Master Colour Matrix</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Group / Reagent</th><th>Cations</th><th>Primary Precipitate Colours &amp; Solubility</th><th>Confirmatory / Distinction Traps</th></tr></thead><tbody>
          ${sMat.map((s) => `<tr><td><b>${esc(s.grp)}</b></td><td>${richMath(s.ions)}</td><td>${richMath(s.key)}</td><td class="c100-trap-td">${richMath(s.extra)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      <section class="c100-box">
        <h3>🔬 All Qualitative Lab Tests — Organic &amp; Inorganic (${tests.length})</h3>
        <div class="c100-pills" style="margin-bottom:12px">
          <button type="button" class="c100-btn" data-c100-jump-lab="saltanalysis">Open Interactive Salt &amp; Flame Lab →</button>
          <button type="button" class="c100-btn" data-c100-jump-lab="orgtests">Open Organic Distinction Test Tubes →</button>
        </div>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Category</th><th>Test</th><th>Detects</th><th>Observation / Result</th><th>JEE Trap</th></tr></thead><tbody>
          ${tests.map((t) => `<tr><td><span class="c100-badge">${esc(t.cat)}</span></td><td><b>${esc(t.test)}</b></td><td>${richMath(t.detects)}</td><td>${richMath(t.result)}</td><td class="c100-trap-td">${richMath(t.trap)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
    `;
  }

  function renderHqTab() {
    const ex = hqRef?.exceptions || [];
    const vs = hqRef?.vseprTable || [];
    const ci = hqRef?.coordIsomerism || [];
    const bm = hqRef?.biomoleculesSheet || [];
    const ox = hqRef?.oxoacidsAndAlloys || [];
    const ht = hqRef?.heatingEffects || [];
    const pcT = hqRef?.pcSpeedTricks || [];
    return `
      <section class="c100-box">
        <h3>🔥 Inorganic Master Orders &amp; Traps (12 High-Frequency Strips)</h3>
        <div class="c100-order-grid">
          ${INORGANIC_ORDERS.map((o) => `
            <div class="c100-order-card">
              <span class="c100-badge is-inorganic">${esc(o.tag)}</span>
              <strong>${esc(o.title)}</strong>
              <div class="c100-chain">${esc(o.chain)}</div>
              <p>${esc(o.why)}</p>
            </div>
          `).join("")}
        </div>
      </section>
      ${svgHeatingTimeline()}
      ${ht.length ? `
      <section class="c100-box">
        <h3>🌡️ Heating Effects Master Kill-Sheet (${ht.length} Salt &amp; Acid Classes)</h3>
        <p class="c100-muted" style="margin:0 0 8px"><strong>Ammonium salt 1-line rule:</strong> Oxidising anion → <b>N₂ / N₂O</b>; non-oxidising anion → <b>NH₃</b>.</p>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Class</th><th>Thermal Decomposition Rule</th><th>Colours &amp; #1 Exam Trap</th></tr></thead><tbody>
          ${ht.map((h) => `<tr><td><b>${esc(h.cls)}</b></td><td>${richMath(h.rule)}</td><td class="c100-trap-td">${richMath(h.trap)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      ${svgSpectrochemicalSeries()}
      <section class="c100-box">
        <h3>⚠️ Top JEE Exceptions (${ex.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Area</th><th>Topic</th><th>Rule / Order</th><th>Why?</th></tr></thead><tbody>
          ${ex.map((x) => `<tr><td><span class="c100-badge is-inorganic">${esc(x.area)}</span></td><td><b>${esc(x.title)}</b></td><td>${richMath(x.rule)}</td><td>${richMath(x.why)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
      ${svgParallelKinetics()}
      ${pcT.length ? `
      <section class="c100-box">
        <h3>🚀 Physical Chemistry Speed Tricks (${pcT.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Topic</th><th>Formula</th><th>Shortcut / Trap</th></tr></thead><tbody>
          ${pcT.map((p) => `<tr><td><b>${esc(p.topic)}</b></td><td>${richMath(p.formula)}</td><td>${richMath(p.note)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>` : ""}
      <section class="c100-box">
        <h3>💎 VSEPR Geometries Table (${vs.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Steric No.</th><th>Hyb.</th><th>Shape</th><th>Angle</th><th>Examples</th></tr></thead><tbody>
          ${vs.map((v) => `<tr><td><b>${esc(v.sn)}</b></td><td>${richMath(v.hyb)}</td><td>${esc(v.shape)}</td><td>${richMath(v.angle)}</td><td>${richMath(v.ex)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
      <section class="c100-box">
        <h3>🧬 Coordination Isomerism (${ci.length}) &amp; Oxoacids / Complexes (${ox.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Type</th><th>GI</th><th>OI</th><th>Total</th><th>Trap</th></tr></thead><tbody>
          ${ci.map((c) => `<tr><td><b>${richMath(c.type)}</b></td><td>${esc(c.gi)}</td><td>${esc(c.oi)}</td><td><b>${esc(c.total)}</b></td><td class="c100-trap-td">${richMath(c.trap)}</td></tr>`).join("")}
        </tbody></table></div>
        <div class="c100-table-wrap" style="margin-top:14px"><table class="c100-table"><thead><tr><th>Name</th><th>Formula / Composition</th><th>Exam Note</th></tr></thead><tbody>
          ${ox.map((o) => `<tr><td><b>${richMath(o.name)}</b></td><td>${richMath(o.formula)}</td><td>${richMath(o.note)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
      <section class="c100-box">
        <h3>🧬 Biomolecules Rapid Sheet (${bm.length})</h3>
        <div class="c100-table-wrap"><table class="c100-table"><thead><tr><th>Topic</th><th>Must-Know Fact</th><th>Trap</th></tr></thead><tbody>
          ${bm.map((b) => `<tr><td><b>${esc(b.topic)}</b></td><td>${richMath(b.fact)}</td><td class="c100-trap-td">${richMath(b.trap)}</td></tr>`).join("")}
        </tbody></table></div>
      </section>
    `;
  }

  function renderVaultHost() {
    return `<div id="view-vault" class="c100-vault-mount active"><div class="c100-loading">Loading One-Shot Vault (780 Original Qs · 2,391 NTA PYQs · 58 Shift Papers · Pattern Matrix)…</div></div>`;
  }

  function renderPyqHost() {
    return `<div id="view-chem-pyq" class="c100-pyq-mount"><div class="c100-loading">Loading 25-chapter KaTeX + mhchem PYQ Notes (1,721 items)…</div></div>`;
  }

  function renderPrintShell() {
    return `
      <div class="c100-box">
        <h3>🖨️ Printable 100 Percentile Chemistry Master Pack</h3>
        <p class="c100-muted">Loads all 26 Revision Cards, 92 Vault Formulas, 12 Inorganic Orders, ${(hqRef?.organicReagents || []).length} Reagents, ${(hqRef?.namedReactions || []).length} Named Reactions, 27 Lab Tests, 21 Exceptions, 13 Heating Effects, VSEPR, Coordination Isomerism, Oxoacids, Biomolecules, and all Vector Atlases into one clean print layout.</p>
        <div class="c100-pills">
          <button type="button" class="c100-btn is-primary" id="c100BuildPrintBtn">Build Full Print Pack</button>
          <button type="button" class="c100-btn" onclick="window.print()">Print / Save PDF</button>
        </div>
      </div>
      <div id="c100PrintHost"></div>
    `;
  }

  async function buildFullPrintPack() {
    const host = document.getElementById("c100PrintHost");
    if (!host) return;
    host.innerHTML = `<div class="c100-loading">Compiling all 26 chapters &amp; 10 reference sheets…</div>`;
    const chs = await ensureAllVaultChapters();
    host.innerHTML = `
      <section class="c100-box"><h2>100 Percentile Chemistry — Complete Master Revision Pack (JEE Main 2027)</h2>
      <p class="c100-muted">26 Chapters · 92 Vault Formulas · 563 Vector SVGs · 31 HD WebP + 41 RDKit SVGs · 37 Interactive Labs · ${(hqRef?.organicReagents || []).length} Reagents · ${(hqRef?.namedReactions || []).length} Named Reactions · 27 Lab Tests · 21 Exceptions</p></section>
      ${chs.map((ch) => `
        <section class="c100-box c100-print-break">
          <h3>${esc(ch.handbookId || "")} · ${esc(ch.title)} <small class="c100-muted">(${esc(ch.branch)})</small></h3>
          ${ch.revisionCard ? `<ul>${(ch.revisionCard.mustKnow || []).map((x) => `<li>${richMath(x)}</li>`).join("")}</ul>` : ""}
          ${(ch.formulas || []).length ? `<div class="c100-form-grid">${ch.formulas.map((f) => `<div class="c100-form-card"><div class="c100-form-name">${esc(f.name)}</div><div class="c100-form-eq">${tex(f.latex, true)}</div></div>`).join("")}</div>` : ""}
          ${(ch.tricks || []).length ? `<div class="c100-muted" style="margin-top:8px"><b>Tricks:</b> ${ch.tricks.map((t) => `${esc(t.name)} — ${richMath(t.trick)}`).join(" | ")}</div>` : ""}
        </section>
      `).join("")}
      ${renderHqTab()}
      ${renderOrganicTab()}
      ${renderTestsTab()}
    `;
  }

  // ==================== MAIN SHELL ====================
  const TABS = [
    ["overview", "Overview & Atlases"],
    ["msmaster", "Organic Mastery (15 Ch)"],
    ["chapters", "All 26 Chapters"],
    ["vault", "Vault Practice (780 Qs + Papers)"],
    ["formulas", "Formula Sheet"],
    ["gallery", "Diagrams & Images (60+530)"],
    ["labs", "Interactive Labs (37)"],
    ["organic", "Reagents & Named Rxns"],
    ["tests", "Lab Tests"],
    ["hq", "Exceptions & Inorganic"],
    ["pyq", "PYQ Notes (1,721)"],
    ["print", "Print / PDF"],
  ];

  async function renderShell() {
    const view = document.getElementById("view-chem100");
    if (!view) return;
    if (!vaultIndex || !hqRef) {
      view.innerHTML = `<div class="c100-wrap"><div class="c100-loading">Loading Chem &amp; Vault HQ…</div></div>`;
      await ensureCoreData();
    }

    let bodyHtml = "";
    if (state.tab === "overview") bodyHtml = renderOverview();
    else if (state.tab === "msmaster") bodyHtml = `<div id="c100OmHost"><div class="c100-loading">Loading Full-Depth Organic Mastery…</div></div>`;
    else if (state.tab === "chapters") bodyHtml = renderChaptersShell();
    else if (state.tab === "vault") bodyHtml = renderVaultHost();
    else if (state.tab === "formulas") bodyHtml = renderFormulasShell();
    else if (state.tab === "gallery") bodyHtml = renderGalleryShell();
    else if (state.tab === "labs") bodyHtml = renderLabsShell();
    else if (state.tab === "organic") bodyHtml = renderOrganicTab();
    else if (state.tab === "tests") bodyHtml = renderTestsTab();
    else if (state.tab === "hq") bodyHtml = renderHqTab();
    else if (state.tab === "pyq") bodyHtml = renderPyqHost();
    else if (state.tab === "print") bodyHtml = renderPrintShell();

    view.innerHTML = `
      <div class="c100-wrap">
        <header class="c100-hero">
          <div>
            <div class="c100-eyebrow">100 PERCENTILE CHEMISTRY · ONE-SHOT VAULT · 15-CH ORGANIC MASTERY</div>
            <h1>Chemistry &amp; Vault HQ</h1>
            <p class="c100-lead">Everything in one hub: 26 chapters, 185 KaTeX formulas, 31 WebP + 41 RDKit SVGs, 563 vector SVGs (+3 Atlases!), 37 interactive labs, ${(hqRef?.organicReagents || []).length} reagents, ${(hqRef?.namedReactions || []).length} named reactions, 19 full-depth Organic Mastery modules, 76 worked archetypes, 40-cell SN/E matrix, 18 verified errata alerts, 27 tests, 21 exceptions, 780 Vault Qs, 2,391 NTA PYQs &amp; 58 shift papers.</p>
          </div>
          <div class="c100-hero-btns">
            <button type="button" class="c100-btn is-primary" data-c100-tab="msmaster">Organic Mastery (15 Ch)</button>
            <button type="button" class="c100-btn" data-c100-tab="vault">Vault Practice</button>
            <button type="button" class="c100-btn" data-c100-tab="print">Print / PDF</button>
          </div>
        </header>

        <nav class="c100-tabs" aria-label="Chemistry & Vault HQ sections">
          ${TABS.map(([id, lbl]) => `<button type="button" class="c100-tab ${state.tab === id ? "is-active" : ""}" data-c100-tab="${id}">${lbl}</button>`).join("")}
        </nav>

        <div class="c100-body">${bodyHtml}</div>
      </div>
    `;

    // Wire tabs
    view.querySelectorAll("[data-c100-tab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.tab = b.dataset.c100Tab;
        saveState();
        renderShell();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
    view.querySelectorAll("[data-c100-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        state.tab = b.dataset.c100Jump;
        if (b.dataset.br) state.chBranch = b.dataset.br;
        saveState();
        renderShell();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
    view.querySelectorAll("[data-c100-chbr]").forEach((b) => {
      b.addEventListener("click", () => { state.chBranch = b.dataset.c100Chbr; renderShell(); });
    });
    view.querySelectorAll("[data-c100-ch]").forEach((b) => {
      b.addEventListener("click", () => { state.chId = b.dataset.c100Ch; saveState(); renderShell(); });
    });
    view.querySelectorAll("[data-c100-fbr]").forEach((b) => {
      b.addEventListener("click", () => { state.fBranch = b.dataset.c100Fbr; renderShell(); });
    });
    view.querySelectorAll("[data-c100-gf]").forEach((b) => {
      b.addEventListener("click", () => { state.gFilter = b.dataset.c100Gf; renderShell(); });
    });
    view.querySelectorAll("[data-c100-lbr]").forEach((b) => {
      b.addEventListener("click", () => { state.labBranch = b.dataset.c100Lbr; renderShell(); });
    });
    view.querySelectorAll("[data-c100-open-ref-fs]").forEach((b) => {
      b.addEventListener("click", () => {
        hooks?.openPyqFormulaSheet?.();
        state.tab = "pyq";
        renderShell();
      });
    });
    view.querySelectorAll("[data-c100-org-g]").forEach((b) => {
      b.addEventListener("click", () => {
        const host = document.getElementById("c100OrgGuideHost");
        if (host && hooks?.renderGuideInto) {
          host.innerHTML = `<div class="c100-loading">Loading illustrated SVG toolkit…</div>`;
          hooks.renderGuideInto(host, b.dataset.c100OrgG, "C19");
        }
      });
    });
    view.querySelectorAll("[data-c100-jump-lab]").forEach((b) => {
      b.addEventListener("click", () => hooks?.openLabInExplorer?.(b.dataset.c100JumpLab));
    });
    document.getElementById("c100BuildPrintBtn")?.addEventListener("click", buildFullPrintPack);

    const bindSearch = (id, key, onChange) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener("input", () => {
        state[key] = inp.value;
        const pos = inp.selectionStart;
        onChange();
        const next = document.getElementById(id);
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch {} }
      });
    };
    bindSearch("c100ChSearch", "chSearch", renderShell);
    bindSearch("c100FSearch", "fSearch", populateFormulasBody);
    bindSearch("c100GSearch", "gSearch", populateGalleryBody);

    // Async tab content loaders
    if (state.tab === "msmaster") {
      const omHost = document.getElementById("c100OmHost");
      if (omHost && window.JEE_ORGANIC_MASTERY) window.JEE_ORGANIC_MASTERY.renderInto(omHost, hooks);
    }
    if (state.tab === "chapters") populateChapterBody(state.chId);
    if (state.tab === "vault" && hooks?.mountVault) hooks.mountVault();
    if (state.tab === "formulas") populateFormulasBody();
    if (state.tab === "gallery") populateGalleryBody();
    if (state.tab === "labs") populateLabsBody();
    if (state.tab === "pyq" && hooks?.mountPyqNotes) hooks.mountPyqNotes();
  }

  function saveState() {
    try {
      localStorage.setItem("jee2027_chem100_v1", JSON.stringify({ tab: state.tab, chId: state.chId, chBranch: state.chBranch, labBranch: state.labBranch }));
    } catch {}
  }
  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem("jee2027_chem100_v1") || "null");
      if (s) {
        if (TABS.some(([k]) => k === s.tab)) state.tab = s.tab;
        if (s.chId) state.chId = s.chId;
        if (s.chBranch) state.chBranch = s.chBranch;
        if (s.labBranch) state.labBranch = s.labBranch;
      }
    } catch {}
  }

  window.JEE_CHEM100 = {
    render(h) {
      if (h) hooks = h;
      loadState();
      renderShell();
    },
    openTab(tab, chId, h) {
      if (h) hooks = h;
      loadState();
      if (tab) state.tab = tab;
      if (chId) state.chId = chId;
      saveState();
      renderShell();
    },
  };
})();
