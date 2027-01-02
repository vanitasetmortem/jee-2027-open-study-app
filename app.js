const DATA = window.JEE_STUDY_DATA;
let SEARCH_INDEX = window.JEE_SEARCH_INDEX || [];
let chemPyqPromise = null;
function ensureChemPyqNotes(onReady) {
  if (window.CHEM_PYQ_NOTES) return Promise.resolve(window.CHEM_PYQ_NOTES);
  if (!chemPyqPromise) {
    chemPyqPromise = loadScriptOnce("./data/chem-pyq-notes.js").then(() => window.CHEM_PYQ_NOTES);
  }
  if (onReady) chemPyqPromise.then(onReady).catch(() => {});
  return chemPyqPromise;
}
let searchIdxPromise = null;
function ensureSearchIndex(onReady) {
  if (SEARCH_INDEX.length) return Promise.resolve(SEARCH_INDEX);
  if (!searchIdxPromise) {
    searchIdxPromise = loadScriptOnce("./data/search-index.js").then(() => {
      SEARCH_INDEX = window.JEE_SEARCH_INDEX || [];
      return SEARCH_INDEX;
    });
  }
  if (onReady) searchIdxPromise.then(onReady).catch(() => {});
  return searchIdxPromise;
}
let labsPromise = null;
function ensureInteractiveLabs(onReady) {
  if (window.JEE_LABS && window.JEE_LABS.PHYSICS_KEYS.length && window.JEE_LABS.CHEMISTRY_KEYS.length && window.JEE_LABS.MATHS_KEYS.length) {
    if (onReady) onReady(window.JEE_LABS);
    return Promise.resolve(window.JEE_LABS);
  }
  if (!labsPromise) {
    labsPromise = loadScriptOnce("./labs/engine.js?v=84")
      .then(() => Promise.all([
        loadScriptOnce("./labs/challenges.js?v=66"),
        loadScriptOnce("./labs/physics.js?v=66"),
        loadScriptOnce("./labs/phy-drive.js?v=76"),
        loadScriptOnce("./labs/chemistry.js?v=66"),
        loadScriptOnce("./labs/inorganic.js?v=80"),
        loadScriptOnce("./labs/chem-drive.js?v=75"),
        loadScriptOnce("./labs/organic-master.js?v=84"),
        loadScriptOnce("./labs/maths.js?v=82"),
        loadScriptOnce("./labs/math-drive.js?v=77"),
        loadScriptOnce("./labs/favorites.js?v=81"),
      ]))
      .then(() => window.JEE_LABS);
  }
  if (onReady) labsPromise.then(onReady).catch(() => {});
  return labsPromise;
}
let studyEnrichPromise = null;
function ensureStudyEnrich(onReady) {
  if (window.JEE_STUDY_ENRICH) {
    if (onReady) onReady(window.JEE_STUDY_ENRICH);
    return Promise.resolve(window.JEE_STUDY_ENRICH);
  }
  if (!studyEnrichPromise) {
    studyEnrichPromise = loadScriptOnce("./study-enrich.js?v=84").then(() => window.JEE_STUDY_ENRICH);
  }
  if (onReady) studyEnrichPromise.then(onReady).catch(() => {});
  return studyEnrichPromise;
}
let kbPromise = null;
function ensureKB(onReady) {
  if (window.JEE_KB) {
    if (onReady) onReady(window.JEE_KB);
    return Promise.resolve(window.JEE_KB);
  }
  if (!kbPromise) {
    kbPromise = loadScriptOnce("./knowledge-base.js?v=85").then(() => window.JEE_KB);
  }
  if (onReady) kbPromise.then(onReady).catch(() => {});
  return kbPromise;
}
let math100Promise = null;
function ensureMath100(onReady) {
  if (window.JEE_MATH100) {
    if (onReady) onReady(window.JEE_MATH100);
    return Promise.resolve(window.JEE_MATH100);
  }
  if (!math100Promise) {
    math100Promise = loadScriptOnce("./math100.js?v=77").then(() => window.JEE_MATH100);
  }
  if (onReady) math100Promise.then(onReady).catch(() => {});
  return math100Promise;
}
let phy100Promise = null;
function ensurePhy100(onReady) {
  if (window.JEE_PHY100) {
    if (onReady) onReady(window.JEE_PHY100);
    return Promise.resolve(window.JEE_PHY100);
  }
  if (!phy100Promise) {
    phy100Promise = loadScriptOnce("./phy100.js?v=76").then(() => window.JEE_PHY100);
  }
  if (onReady) phy100Promise.then(onReady).catch(() => {});
  return phy100Promise;
}
let chem100Promise = null;
function ensureChem100(onReady) {
  if (window.JEE_CHEM100) {
    if (onReady) onReady(window.JEE_CHEM100);
    return Promise.resolve(window.JEE_CHEM100);
  }
  if (!chem100Promise) {
    chem100Promise = loadScriptOnce("./chem100.js?v=84").then(() => window.JEE_CHEM100);
  }
  if (onReady) chem100Promise.then(onReady).catch(() => {});
  return chem100Promise;
}
const HB_LAB_COUNTS = {
  P1: 2, P22: 3, // Wave Optics: YDSE + Diffraction + Malus's law
  P21: 4, P20: 1,
  P2: 3, P3: 3, P4: 2, P5: 1, P6: 2, P7: 2, P8: 1, P9: 4,
  P10: 3, P11: 3, P12: 2, P13: 4, P14: 2, P15: 2, P16: 3,
  P17: 1, P18: 1, P19: 2, P23: 1, P24: 1, P25: 1, P26: 3, P27: 2,
  C1: 1, C2: 2, C3: 2, C4: 1, C5: 1, C6: 2, C7: 2, C8: 2,
  C9: 2, C10: 3, C11: 5, C12: 6, C13: 3, C14: 2, C15: 3, C16: 1,
  C17: 1, C18: 3, C19: 2, C20: 4, C21: 1, C22: 5, C23: 4, C24: 4,
  C25: 2, C26: 1,
  M1: 3, M2: 3, M3: 2, M4: 2, M5: 2, M6: 3, M7: 1, M8: 3,
  M9: 1, M10: 2, M11: 2, M12: 1, M13: 1, M14: 2, M15: 2,
  M16: 1, M17: 2, M18: 1, M19: 4, M20: 1, M21: 3,
};
const DRIVE_DATA = window.JEE_DRIVE_SYLLABUS || { meta: {}, folders: [], units: {}, deletions2027: {} };
const MASTER_NOTES = window.JEE_MASTER_NOTES || { meta: {}, units: [] };
const HB_CARDS = window.JEE_HANDBOOK_CARDS || { total: 0, byChapter: {} };
const driveByHandbookId = new Map();
for (const folder of (DRIVE_DATA.folders || [])) {
  for (const file of (folder.files || [])) {
    if (!driveByHandbookId.has(file.handbookId)) driveByHandbookId.set(file.handbookId, []);
    driveByHandbookId.get(file.handbookId).push({ ...file, folderLabel: folder.label });
  }
}
const KOTA_DATA = window.JEE_KOTA_NOTES || { meta: { folders: {} }, items: [] };
const kotaByChapterId = new Map();
for (const kn of (KOTA_DATA.items || [])) {
  for (const cid of (kn.chapters || [])) {
    if (!kotaByChapterId.has(cid)) kotaByChapterId.set(cid, []);
    kotaByChapterId.get(cid).push(kn);
  }
}
const masterNotesByHandbookId = new Map();
for (const u of (MASTER_NOTES.units || [])) {
  const hid = u.handbookId || (u.subject === "Chemistry" && u.unit === 7 ? "C7" : "");
  if (!hid) continue;
  if (!masterNotesByHandbookId.has(hid)) masterNotesByHandbookId.set(hid, []);
  masterNotesByHandbookId.get(hid).push(u);
}

function sanitizeChemPyqHtml(html) {
  return String(html || "")
    .replace(/Complete PDF audit saved inside gitignored\s*<code[^>]*>private\/<\/code>/gi, "Complete chapter-by-chapter pattern summary across all 25 chapters")
    .replace(/;\s*full prompts, options, and worked solutions live locally in the gitignored\s*<code[^>]*>[^<]*<\/code>\./gi, ". Practice full questions with official solutions inside Practice → PYQ Bank.")
    .replace(/Jump straight to any pattern from the right-hand outline\./gi, "Browse each pattern below or use search to jump directly to a concept.");
}

const HB_TO_GUIDES = {
  // Physics (33/33)
  P1: ["p_units"], P2: ["p_kin"], P3: ["p_nlm"], P4: ["p_wep"], P5: ["p_com"],
  P6: ["p_rot"], P7: ["p_grav"], P8: ["p_solid"], P9: ["p_fluid", "p_mpsgrand"],
  P10: ["p_thermal"], P11: ["p_ktg", "p_thermo"], P12: ["p_shm"], P13: ["p_wave"],
  P14: ["p_es"], P15: ["p_cap"], P16: ["p_cur"], P17: ["p_mag", "p_mm"],
  P18: ["p_emi"], P19: ["p_ac", "p_emgrand"], P20: ["p_emw"],
  P21: ["p_ray"], P22: ["p_wopt", "p_optgrand"], P23: ["p_dual"],
  P24: ["p_atom"], P25: ["p_nuc"], P26: ["p_semi", "p_modgrand"], P27: ["p_exp"],
  // Chemistry (25/25 active 2027; gas/solid/surf excluded as removed from 2027 syllabus)
  C1: ["mole"], C2: ["atom"], C3: ["thermo"], C4: ["equil"], C5: ["ionic"],
  C6: ["sol"], C7: ["elec"], C8: ["kin", "pgrand"], C9: ["per"], C10: ["bond"],
  C11: ["pbl"], C12: ["dbl"], C13: ["coord", "igrand"],
  C15: ["goc", "mech"], C16: ["hyd"], C17: ["halo"], C18: ["alc"],
  C19: ["ald"], C20: ["amn"], C23: ["grand"], C24: ["red"], C25: ["oxi"],
  // Maths (32/32)
  M1: ["m_sets"], M2: ["m_trig"], M3: ["m_cplx"], M4: ["m_quad"], M5: ["m_seq"],
  M6: ["m_bin"], M7: ["m_pnc"],
  M8: ["m_mat", "m_det", "m_inv", "m_sys", "m_matspeed", "m_matgrand"],
  M9: ["m_stat"], M10: ["m_lim"], M11: ["m_diff"], M12: ["m_aod"],
  M13: ["m_indef"], M14: ["m_def"], M15: ["m_area"], M16: ["m_de", "m_intgrand"],
  M17: ["m_line", "m_pair"], M18: ["m_circle"],
  M19: ["m_para", "m_ell", "m_hyp", "m_coogrand"],
  M20: ["m_vec"], M21: ["m_3d", "m_vecgrand"],
};
const GUIDE_TO_HB = {};
for (const [hbId, gIds] of Object.entries(HB_TO_GUIDES)) {
  for (const gid of gIds) if (!GUIDE_TO_HB[gid]) GUIDE_TO_HB[gid] = hbId;
}
const activeGuideByChapter = {};
const activeGuideSubtabByChapter = {};

function getGuidesForHandbookCh(ch) {
  const ids = HB_TO_GUIDES[ch?.id] || [];
  const idxList = Array.isArray(window.STUDY_GUIDES_INDEX) ? window.STUDY_GUIDES_INDEX : [];
  return ids.map((id) => idxList.find((g) => g.id === id)).filter(Boolean);
}

const HB_TO_NCERT = {
  P1: ["phy-11-01-units"],
  P2: ["phy-11-02-motion-line", "phy-11-03-motion-plane"],
  P3: ["phy-11-04-laws-of-motion"],
  P4: ["phy-11-05-work-energy-power"],
  P5: ["phy-11-06-rotational-motion"],
  P6: ["phy-11-06-rotational-motion"],
  P7: ["phy-11-07-gravitation"],
  P8: ["phy-11-08-solids"],
  P9: ["phy-11-09-fluids"],
  P10: ["phy-11-10-thermal-properties"],
  P11: ["phy-11-11-thermodynamics", "phy-11-12-kinetic-theory"],
  P12: ["phy-11-13-oscillations"],
  P13: ["phy-11-14-waves"],
  P14: ["phy-12-01-electric-charges", "phy-12-02-potential-capacitance"],
  P15: ["phy-12-02-potential-capacitance"],
  P16: ["phy-12-03-current-electricity"],
  P17: ["phy-12-04-moving-charges", "phy-12-05-magnetism-matter"],
  P18: ["phy-12-06-emi"],
  P19: ["phy-12-07-alternating-current"],
  P20: ["phy-12-08-em-waves"],
  P21: ["phy-12-09-ray-optics"],
  P22: ["phy-12-10-wave-optics"],
  P23: ["phy-12-11-dual-nature"],
  P24: ["phy-12-12-atoms"],
  P25: ["phy-12-13-nuclei"],
  P26: ["phy-12-14-semiconductors"],
  P27: ["phy-ext-20-experimental"],
  C1: ["chem-11-01-basic-concepts", "chem-11-07-redox"],
  C2: ["chem-11-02-structure-of-atom"],
  C3: ["chem-11-05-thermodynamics"],
  C4: ["chem-11-06-equilibrium"],
  C5: ["chem-11-06-equilibrium"],
  C6: ["chem-12-01-solutions"],
  C7: ["chem-12-02-electrochemistry"],
  C8: ["chem-12-03-chemical-kinetics"],
  C9: ["chem-11-03-periodicity"],
  C10: ["chem-11-04-chemical-bonding"],
  C11: ["chem-ext-10-p-block"],
  C12: ["chem-12-04-d-and-f-block"],
  C13: ["chem-12-05-coordination-compounds"],
  C14: ["chem-11-08-goc"],
  C15: ["chem-11-08-goc"],
  C16: ["chem-11-09-hydrocarbons"],
  C17: ["chem-12-06-haloalkanes"],
  C18: ["chem-12-07-alcohols-phenols-ethers"],
  C19: ["chem-12-08-aldehydes-ketones-acids"],
  C20: ["chem-12-09-amines"],
  C21: ["chem-12-10-biomolecules"],
  C22: ["chem-ext-20-practical"],
  C23: ["chem-12-08-aldehydes-ketones-acids", "chem-12-09-amines"],
  C24: ["chem-12-07-alcohols-phenols-ethers", "chem-12-08-aldehydes-ketones-acids"],
  C25: ["chem-11-09-hydrocarbons", "chem-12-07-alcohols-phenols-ethers"],
  C26: ["chem-12-08-aldehydes-ketones-acids", "chem-ext-20-practical"],
  M1: ["math-11-01-sets", "math-11-02-relations-functions", "math-12-01-relations-functions-12"],
  M2: ["math-11-03-trig-functions", "math-12-02-itf"],
  M3: ["math-11-04-complex-quadratic"],
  M4: ["math-11-04-complex-quadratic", "math-11-05-linear-inequalities"],
  M5: ["math-11-08-sequences-series"],
  M6: ["math-11-07-binomial"],
  M7: ["math-11-06-pnc"],
  M8: ["math-12-03-matrices", "math-12-04-determinants"],
  M9: ["math-11-13-statistics", "math-11-14-probability-11", "math-12-13-probability-12"],
  M10: ["math-11-12-limits-derivatives", "math-12-05-continuity-diff"],
  M11: ["math-11-12-limits-derivatives", "math-12-05-continuity-diff"],
  M12: ["math-12-06-aod"],
  M13: ["math-12-07-integrals"],
  M14: ["math-12-07-integrals"],
  M15: ["math-12-08-area"],
  M16: ["math-12-09-diff-eq"],
  M17: ["math-11-09-straight-lines"],
  M18: ["math-11-10-conic-sections"],
  M19: ["math-11-10-conic-sections"],
  M20: ["math-12-10-vector-algebra"],
  M21: ["math-11-11-intro-3d", "math-12-11-3d-geometry"],
};

const HB_TO_CHEM_PYQ = {
  C1: ["01-some-basic-concepts", "08-redox-reactions"],
  C2: ["02-structure-of-atom"],
  C3: ["05-thermodynamics"],
  C4: ["06-chemical-equilibrium"],
  C5: ["07-ionic-equilibrium"],
  C6: ["09-solutions"],
  C7: ["10-electrochemistry"],
  C8: ["11-chemical-kinetics"],
  C9: ["03-periodicity"],
  C10: ["04-chemical-bonding"],
  C11: ["12-p-block-13-14", "13-p-block-15-18"],
  C12: ["14-d-and-f-block"],
  C13: ["15-coordination-compounds"],
  C14: ["17-isomerism", "18-purification-analysis"],
  C15: ["16-goc"],
  C16: ["19-hydrocarbons"],
  C17: ["20-haloalkanes-haloarenes"],
  C18: ["21-alcohols-phenols-ethers"],
  C19: ["22-aldehydes-ketones", "23-carboxylic-acids"],
  C20: ["24-amines-diazonium"],
  C21: ["25-biomolecules"],
  C22: ["18-purification-analysis"],
};

const STORAGE_KEY = "jee2027_open_studio_v1";
const STATUS_LABELS = {
  not_started: "Not started",
  reading: "Reading",
  revised: "Revised",
  mastered: "Mastered",
};
const STATUS_WEIGHT = {
  not_started: 0,
  reading: 0.25,
  revised: 0.7,
  mastered: 1,
};

const EXAM_TARGET_MS = new Date("2027-01-23T09:00:00+05:30").getTime();

function getCountdownParts() {
  const diff = Math.max(0, EXAM_TARGET_MS - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    done: diff === 0,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    mins: Math.floor((totalSec % 3600) / 60),
    secs: totalSec % 60,
  };
}

const defaultState = () => ({
  theme: "light",
  nightInvert: false,
  lastPage: 3,
  lastDoc: "handbook",
  zoomMode: "fit", // "fit" or numeric multiplier
  zoomScale: 1.0,
  chapterStatus: {}, // { P21: "mastered" }
  ncertStatus: {}, // { "phy-11-01-units": "mastered" }
  bookmarks: [], // [{ doc, page, chapterId, label, ts }]
  notes: {}, // { P21: "text" }
  recentPages: [], // [{ page, chapterId, ts }]
  sessionsToday: { date: new Date().toISOString().slice(0, 10), count: 0 },
  plannerDays: Math.max(1, getCountdownParts().days || 29),
  plannerTier: "AB",
  plannerSort: "roi",
  mockLogs: [], // [{ id, date, name, source, mode, p, c, m, total, maxMarks, accuracy, notes }]
  mistakes: [], // [{ id, date, subject, chapterId, category, qRef, note, resolved }]
  studyLogs: [], // [{ id, date, subject, minutes, note }]
  cardSR: {}, // { cardId: { reps, intervalDays, due } }
  pyqAttempts: {}, // { "p:01_Q1": { ok, ans, ts } }
  pyqBookmarks: {}, // { "p:01_Q1": true }
  customTests: [], // [{ id, title, ts, counts, duration, timed, marking, qCount, pack }]
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    const sessionsToday = parsed.sessionsToday?.date === today
      ? parsed.sessionsToday
      : { date: today, count: 0 };
    return { ...defaultState(), ...parsed, sessionsToday };
  } catch {
    return defaultState();
  }
}

let state = loadState();
const SYNC_KEY_TO_SLOT = {
  jee2027_open_studio_v1: "studio",
  "jee2027.vaultErrors": "vaultErrors",
  "jee2027.vaultAnswers": "vaultAnswers",
  "jee2027.vaultMastered": "vaultMastered",
  "jee2027.vaultBankAns": "vaultBankAns",
  "jee2027.vaultBankErr": "vaultBankErr",
  "jee2027.vaultPapers": "vaultPapers",
  jee2027_daily129_answers_v2: "daily129",
};
function stampLocalSync(key) {
  const slot = SYNC_KEY_TO_SLOT[key];
  if (!slot) return;
  try {
    const meta = JSON.parse(localStorage.getItem("jee2027_sync_meta_v1") || "null") || {};
    meta.lastTs = meta.lastTs && typeof meta.lastTs === "object" ? meta.lastTs : {};
    meta.lastTs[slot] = Date.now();
    localStorage.setItem("jee2027_sync_meta_v1", JSON.stringify(meta));
  } catch {}
  window.jeeCloudSync?.markDirty(key);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    stampLocalSync(STORAGE_KEY);
  } catch {
    // ignore storage quota errors
  }
}

// Fast lookups
const chapterById = new Map(DATA.chapters.map((c) => [c.id, c]));
const weightageById = new Map(DATA.weightage.map((w) => [w.id, w]));

function getChapterForPage(page) {
  for (const ch of DATA.chapters) {
    if (page >= ch.startPage && page <= ch.endPage) return ch;
  }
  return DATA.chapters[0];
}

function getStatus(chId) {
  return state.chapterStatus[chId] || "not_started";
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function trendInfo(w) {
  if (!w.q2025 && !w.q2026) return { cls: "trend-flat", label: "Flat" };
  const diff = w.q2026 - w.q2025;
  if (diff >= 5) return { cls: "trend-up", label: `↑ +${diff}` };
  if (diff <= -5) return { cls: "trend-down", label: `↓ ${diff}` };
  return { cls: "trend-flat", label: diff > 0 ? `+${diff}` : `${diff}` };
}

let toastTimer = null;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// Theme
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const sun = document.getElementById("themeIconSun");
  const moon = document.getElementById("themeIconMoon");
  sun.style.display = state.theme === "dark" ? "none" : "block";
  moon.style.display = state.theme === "dark" ? "block" : "none";
  updateInvertUI();
}
function updateInvertUI() {
  const wrap = document.getElementById("pdfCanvasWrap");
  const btn = document.getElementById("nightInvertBtn");
  wrap.classList.toggle("inverted", !!state.nightInvert);
  btn.classList.toggle("active", !!state.nightInvert);
}

// Analytics
function computeMetrics() {
  const totalShare = DATA.chapters.reduce((s, c) => s + (c.isToolkit ? 0 : c.aggregateShare), 0) || 300;
  let weightedDone = 0;
  let masteredCount = 0;
  let revisedCount = 0;
  let readingCount = 0;
  const byTier = { A: { done: 0, total: 0 }, B: { done: 0, total: 0 }, C: { done: 0, total: 0 } };
  const bySubject = {
    Physics: { done: 0, share: 0, count: 0, mastered: 0 },
    Chemistry: { done: 0, share: 0, count: 0, mastered: 0 },
    Mathematics: { done: 0, share: 0, count: 0, mastered: 0 },
  };

  for (const ch of DATA.chapters) {
    const st = getStatus(ch.id);
    const w = STATUS_WEIGHT[st] || 0;
    if (st === "mastered") masteredCount++;
    else if (st === "revised") revisedCount++;
    else if (st === "reading") readingCount++;

    if (!ch.isToolkit) {
      weightedDone += ch.aggregateShare * w;
      if (byTier[ch.priority]) {
        byTier[ch.priority].total += ch.aggregateShare;
        byTier[ch.priority].done += ch.aggregateShare * w;
      }
      bySubject[ch.subject].share += ch.aggregateShare;
      bySubject[ch.subject].done += ch.aggregateShare * w;
      bySubject[ch.subject].count++;
      if (st === "mastered") bySubject[ch.subject].mastered++;
    }
  }

  return {
    overallPct: Math.round((weightedDone / totalShare) * 100),
    masteredCount,
    revisedCount,
    readingCount,
    totalChapters: DATA.chapters.length,
    byTier,
    bySubject,
  };
}

// Navigation
let activeView = "hub";
function openStudyGuidesMode(guideId = null, secId = "") {
  const hbId = (guideId && GUIDE_TO_HB[guideId]) || (getActiveReaderChapter()?.id) || "P1";
  const ch = chapterById.get(hbId) || getActiveReaderChapter() || DATA.chapters[0];
  if (ch) {
    currentChapterId = ch.id;
    if (guideId && (HB_TO_GUIDES[ch.id] || []).includes(guideId)) {
      activeGuideByChapter[ch.id] = guideId;
    }
    activeGuideSubtabByChapter[ch.id] = "guide";
  }
  readerMode = "chapter";
  activeView = "reader";
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById("view-reader")?.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach((b) => {
    const isAct = b.dataset.nav === "reader";
    b.classList.toggle("active", isAct);
    if (isAct && b.scrollIntoView) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });
  ensureReaderInitialized(true);
  renderChapterReader(ch);
  let tries = 0;
  const targetId = secId ? `sg-sec-${secId}` : "chr-sec-visualguide";
  const waitSec = setInterval(() => {
    const el = document.getElementById(targetId) || (secId && document.getElementById("chr-sec-visualguide"));
    if (el) { clearInterval(waitSec); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    else if (++tries > 30) clearInterval(waitSec);
  }, 120);
}

const OV_ERR_KEY = "jee2027.vaultErrors";
const OV_ANS_KEY = "jee2027.vaultAnswers";
const OV_MASTERED_KEY = "jee2027.vaultMastered";
const OV_BANK_ANS_KEY = "jee2027.vaultBankAns";
const OV_BANK_ERR_KEY = "jee2027.vaultBankErr";
const OV_PAPER_KEY = "jee2027.vaultPapers";
const OV_ACTIVE_PAPER_KEY = "jee2027.vaultActivePaper";
const OV_BANK_TO_VAULT = {
  0: "c01a-mole-concept", 1: "c02-atomic-structure", 2: "c09-periodicity", 3: "c10-chemical-bonding",
  4: "c03-thermodynamics", 5: "c04-chemical-equilibrium", 6: "c05-ionic-equilibrium", 7: "c01b-redox-stoichiometry",
  8: "c06-solutions", 9: "c07-electrochemistry", 10: "c08-chemical-kinetics", 11: "c11-p-block", 12: "c11-p-block",
  13: "c12-d-f-block", 14: "c13-coordination-compounds", 15: "c15-goc", 16: "c14b-isomerism",
  17: "c13b-purification", 18: "c16-hydrocarbons", 19: "c17-haloalkanes", 20: "c18-alcohols-phenols-ethers",
  21: "c19-aldehydes-ketones-acids", 22: "c19-aldehydes-ketones-acids", 23: "c20-amines",
  24: "c21-biomolecules", 25: "c22-salt-analysis",
};
const ovState = {
  index: null,
  ref: null,
  source: null,
  activeId: null,
  cache: new Map(),
  loadingAll: false,
  allLoaded: false,
  hqMode: "chapter",    // "chapter" | "papers" | "patterns" | "cheats" | "reactions" | "tests" | "exceptions" | "wall" | "cram"
  chTab: "notes",       // "notes" | "formulas" | "tricks" | "pyq" | "practice" | "guides" | "card"
  pracSrc: "original",  // "original" | "bank"
  bankFilterYear: "All",
  bankFilterKind: "All",
  bankFilterPat: "All",
  bankPage: 0,
  paperYearFilter: "All",
  paperDurMin: 45,
  paperActive: null,    // { key, title, qIds, idx, ans, review, submitted, startAt, elapsedSec, limitSec, resultFilter }
  paperTimerId: null,
  patChFilter: "All",
  patStatusFilter: "All",
  patSort: "freq",
  retestOnly: false,
  globalRetest: false,
  branchFilter: "All",
  stageFilter: "All",
  refFilter: "All",
  refSearch: "",
  globalSearch: "",
  wallSearch: "",
  guideId: null,
  timerSec: 720,
  timerId: null,
};

const MAR_CARD_KEY = "jee2027.marCards";
const MAR_CH_KEY = "jee2027.marChapters";
const MAR_PYQ_KEY = "jee2027.marPyq";
const MARATHON_CORE = [
  // Physics (12 highest-ROI chapters = ~16.4 Qs/paper ≈ 66 marks)
  { s: "p", subj: "Physics", studyId: "P16", ncertIds: ["phy-12-03-current-electricity"], bankCh: [15], avgQs: 1.6, shifts: "50/58", tier: "A", title: "Current Electricity" },
  { s: "p", subj: "Physics", studyId: "P21", ncertIds: ["phy-12-09-ray-optics"], bankCh: [20], avgQs: 1.6, shifts: "55/58", tier: "A", title: "Ray Optics" },
  { s: "p", subj: "Physics", studyId: "P14", ncertIds: ["phy-12-01-electric-charges", "phy-12-02-potential-capacitance"], bankCh: [13, 14], avgQs: 1.5, shifts: "53/58", tier: "A", title: "Electrostatics & Capacitance" },
  { s: "p", subj: "Physics", studyId: "P25", ncertIds: ["phy-12-11-dual-nature", "phy-12-12-atoms", "phy-12-13-nuclei"], bankCh: [22], avgQs: 2.3, shifts: "58/58", tier: "A", title: "Modern Physics (Dual+Atoms+Nuclei)" },
  { s: "p", subj: "Physics", studyId: "P11", ncertIds: ["phy-11-11-thermodynamics", "phy-11-12-kinetic-theory"], bankCh: [10], avgQs: 1.7, shifts: "44/58", tier: "A", title: "Thermodynamics & KTG" },
  { s: "p", subj: "Physics", studyId: "P6",  ncertIds: ["phy-11-06-rotational-motion"], bankCh: [5], avgQs: 1.3, shifts: "51/58", tier: "B", title: "Rotational Motion" },
  { s: "p", subj: "Physics", studyId: "P1",  ncertIds: ["phy-11-01-units"], bankCh: [0], avgQs: 1.2, shifts: "49/58", tier: "A", title: "Units, Dimensions & Errors" },
  { s: "p", subj: "Physics", studyId: "P17", ncertIds: ["phy-12-04-moving-charges"], bankCh: [16], avgQs: 1.2, shifts: "49/58", tier: "A", title: "Magnetic Effects of Current" },
  { s: "p", subj: "Physics", studyId: "P9",  ncertIds: ["phy-11-09-fluids"], bankCh: [8], avgQs: 1.1, shifts: "46/58", tier: "B", title: "Fluid Mechanics" },
  { s: "p", subj: "Physics", studyId: "P22", ncertIds: ["phy-12-10-wave-optics"], bankCh: [21], avgQs: 1.1, shifts: "49/58", tier: "A", title: "Wave Optics" },
  { s: "p", subj: "Physics", studyId: "P26", ncertIds: ["phy-12-14-semiconductors"], bankCh: [23], avgQs: 1.0, shifts: "56/58", tier: "A", title: "Semiconductors & Logic Gates" },
  { s: "p", subj: "Physics", studyId: "P20", ncertIds: ["phy-12-08-em-waves"], bankCh: [19], avgQs: 0.8, shifts: "44/58", tier: "A", title: "EM Waves" },
  // Chemistry (12 highest-ROI chapters = ~15.8 Qs/paper ≈ 63 marks)
  { s: "c", subj: "Chemistry", studyId: "C13", vaultId: "c13-coordination-compounds", ncertIds: ["chem-12-05-coordination-compounds"], bankCh: [14], avgQs: 1.9, shifts: "57/58", tier: "A", title: "Coordination Compounds" },
  { s: "c", subj: "Chemistry", studyId: "C15", vaultId: "c15-goc", ncertIds: ["chem-11-08-goc"], bankCh: [15], avgQs: 1.7, shifts: "53/58", tier: "A", title: "General Organic Chemistry" },
  { s: "c", subj: "Chemistry", studyId: "C10", vaultId: "c10-chemical-bonding", ncertIds: ["chem-11-04-chemical-bonding"], bankCh: [3], avgQs: 1.5, shifts: "54/58", tier: "A", title: "Chemical Bonding" },
  { s: "c", subj: "Chemistry", studyId: "C12", vaultId: "c12-d-f-block", ncertIds: ["chem-12-04-d-and-f-block"], bankCh: [13], avgQs: 1.5, shifts: "51/58", tier: "A", title: "d- and f-Block Elements" },
  { s: "c", subj: "Chemistry", studyId: "C16", vaultId: "c16-hydrocarbons", ncertIds: ["chem-11-09-hydrocarbons"], bankCh: [18], avgQs: 1.3, shifts: "48/58", tier: "A", title: "Hydrocarbons" },
  { s: "c", subj: "Chemistry", studyId: "C3",  vaultId: "c03-thermodynamics", ncertIds: ["chem-11-05-thermodynamics"], bankCh: [4], avgQs: 1.2, shifts: "57/58", tier: "A", title: "Thermodynamics (Chem)" },
  { s: "c", subj: "Chemistry", studyId: "C9",  vaultId: "c09-periodicity", ncertIds: ["chem-11-03-periodicity"], bankCh: [2], avgQs: 1.2, shifts: "55/58", tier: "A", title: "Periodic Table & Trends" },
  { s: "c", subj: "Chemistry", studyId: "C7",  vaultId: "c07-electrochemistry", ncertIds: ["chem-12-02-electrochemistry"], bankCh: [9], avgQs: 1.2, shifts: "54/58", tier: "A", title: "Electrochemistry" },
  { s: "c", subj: "Chemistry", studyId: "C6",  vaultId: "c06-solutions", ncertIds: ["chem-12-01-solutions"], bankCh: [8], avgQs: 1.1, shifts: "54/58", tier: "A", title: "Solutions & Colligative" },
  { s: "c", subj: "Chemistry", studyId: "C8",  vaultId: "c08-chemical-kinetics", ncertIds: ["chem-12-03-chemical-kinetics"], bankCh: [10], avgQs: 1.1, shifts: "57/58", tier: "A", title: "Chemical Kinetics" },
  { s: "c", subj: "Chemistry", studyId: "C20", vaultId: "c20-amines", ncertIds: ["chem-12-09-amines"], bankCh: [23], avgQs: 1.1, shifts: "46/58", tier: "A", title: "Amines & Diazonium" },
  { s: "c", subj: "Chemistry", studyId: "C21", vaultId: "c21-biomolecules", ncertIds: ["chem-12-10-biomolecules"], bankCh: [24], avgQs: 1.0, shifts: "57/58", tier: "A", title: "Biomolecules & Hormones" },
  // Mathematics (10 highest-ROI chapters = ~13.4 Qs/paper ≈ 54 marks)
  { s: "m", subj: "Mathematics", studyId: "M21", ncertIds: ["math-12-11-3d-geometry"], bankCh: [25], avgQs: 1.8, shifts: "58/58", tier: "A", title: "3D Geometry" },
  { s: "m", subj: "Mathematics", studyId: "M8",  ncertIds: ["math-12-03-matrices", "math-12-04-determinants"], bankCh: [15, 16], avgQs: 1.7, shifts: "58/58", tier: "A", title: "Matrices & Determinants" },
  { s: "m", subj: "Mathematics", studyId: "M5",  ncertIds: ["math-11-08-sequences-series"], bankCh: [6], avgQs: 1.7, shifts: "57/58", tier: "A", title: "Sequences & Series" },
  { s: "m", subj: "Mathematics", studyId: "M14", ncertIds: ["math-12-07-integrals"], bankCh: [21], avgQs: 1.4, shifts: "55/58", tier: "A", title: "Definite Integration" },
  { s: "m", subj: "Mathematics", studyId: "M16", ncertIds: ["math-12-09-diff-eq"], bankCh: [23], avgQs: 1.3, shifts: "55/58", tier: "A", title: "Differential Equations" },
  { s: "m", subj: "Mathematics", studyId: "M20", ncertIds: ["math-12-10-vector-algebra"], bankCh: [24], avgQs: 1.3, shifts: "56/58", tier: "A", title: "Vector Algebra" },
  { s: "m", subj: "Mathematics", studyId: "M6",  ncertIds: ["math-11-07-binomial"], bankCh: [7], avgQs: 1.1, shifts: "55/58", tier: "A", title: "Binomial Theorem" },
  { s: "m", subj: "Mathematics", studyId: "M9",  ncertIds: ["math-12-13-probability-12"], bankCh: [27], avgQs: 1.1, shifts: "54/58", tier: "A", title: "Probability" },
  { s: "m", subj: "Mathematics", studyId: "M4",  ncertIds: ["math-11-04-complex-quadratic"], bankCh: [3], avgQs: 1.0, shifts: "50/58", tier: "B", title: "Quadratic Equations" },
  { s: "m", subj: "Mathematics", studyId: "M15", ncertIds: ["math-12-08-area"], bankCh: [22], avgQs: 1.0, shifts: "55/58", tier: "B", title: "Area Under Curves" },
];

const marState = {
  tab: "blitz",        // "blitz" | "pyq" | "roadmap"
  blitzMode: "deck",   // "deck" | "wall"
  subj: "all",         // "all" | "p" | "c" | "m"
  tier: "all",         // "all" | "A"
  kind: "all",         // "all" | "formula" | "trap"
  deck: [],
  deckIdx: 0,
  revealed: false,
  pyqSize: 15,         // 15 (5P+5C+5M) | 30 (10P+10C+10M) | 45 (15P+15C+15M)
  pyqList: [],
  pyqIdx: 0,
  pyqLoading: false,
  pyqErr: "",
  pyqShowSol: false,
  timerSec: 0,
  timerId: null,
};

const RESUME_KEY = "jee2027_resume_v1";
const VALID_RESUME_VIEWS = new Set(["hub", "reader", "labs", "phy100", "chem100", "math100", "basics", "library", "plan", "practice", "marathon", "daily129", "solved2026", "analysis", "saved"]);
let resumeScrollTimer = 0;
let resumeRestoringUntil = 0;
let pendingReaderRestore = null; // { chId, y, mode }

function loadResumeState() {
  try {
    return JSON.parse(localStorage.getItem(RESUME_KEY) || "null") || {};
  } catch {
    return {};
  }
}

function getCurrentScrollForView(viewName) {
  if (viewName === "reader") {
    const stage = document.getElementById("readerStage");
    if (stage && stage.scrollHeight > stage.clientHeight + 2) {
      return Math.round(stage.scrollTop || 0);
    }
    if (stage && stage.scrollTop > 0) {
      return Math.round(stage.scrollTop);
    }
  }
  return Math.round(window.scrollY || document.documentElement.scrollTop || 0);
}

function saveResumeState(patch = {}) {
  try {
    const prev = loadResumeState();
    const scrollByView = { ...(prev.scrollByView || {}) };
    const readerScrollByChapter = { ...(prev.readerScrollByChapter || {}) };
    if (patch.saveScroll !== false && activeView && VALID_RESUME_VIEWS.has(activeView)) {
      const y = getCurrentScrollForView(activeView);
      const isClobberZero = y === 0 && Date.now() < resumeRestoringUntil && (scrollByView[activeView] || 0) > 0;
      if (!isClobberZero) {
        scrollByView[activeView] = y;
        if (activeView === "reader" && readerMode === "chapter" && currentChapterId) {
          readerScrollByChapter[currentChapterId] = y;
        }
      }
    }
    const next = {
      ...prev,
      view: VALID_RESUME_VIEWS.has(patch.view || activeView) ? (patch.view || activeView) : (prev.view || "hub"),
      chapterId: patch.chapterId ?? currentChapterId ?? prev.chapterId ?? null,
      readerMode: patch.readerMode ?? readerMode ?? prev.readerMode ?? "chapter",
      pdfPage: patch.pdfPage ?? (typeof currentPage !== "undefined" ? currentPage : prev.pdfPage ?? null),
      pdfDoc: patch.pdfDoc ?? (typeof currentDocName !== "undefined" ? currentDocName : prev.pdfDoc ?? "handbook"),
      labs: typeof labsExplorerState !== "undefined" ? { ...labsExplorerState } : prev.labs,
      planTab: typeof planState !== "undefined" ? planState.tab : prev.planTab,
      pracTab: typeof pracState !== "undefined" ? pracState.tab : prev.pracTab,
      dailyDate: typeof daily129State !== "undefined" ? daily129State.selectedDate : prev.dailyDate,
      dailySubj: typeof daily129State !== "undefined" ? daily129State.subject : prev.dailySubj,
      s26SubTab: typeof solved2026State !== "undefined" ? solved2026State.subTab : prev.s26SubTab,
      s26Shift: typeof solved2026State !== "undefined" ? solved2026State.shiftId : prev.s26Shift,
      s26Subj: typeof solved2026State !== "undefined" ? solved2026State.subject : prev.s26Subj,
      scrollByView,
      readerScrollByChapter,
      updatedAt: Date.now(),
    };
    localStorage.setItem(RESUME_KEY, JSON.stringify(next));
  } catch {}
}

function applyScrollForView(viewName, targetY) {
  if (activeView !== viewName || !Number.isFinite(targetY) || targetY <= 0) return;
  if (viewName === "reader") {
    const stage = document.getElementById("readerStage");
    if (stage && stage.scrollHeight > stage.clientHeight + 2) {
      stage.scrollTop = targetY;
      return;
    }
  }
  window.scrollTo({ top: targetY, behavior: "instant" });
}

function restoreScrollForView(viewName, targetY) {
  if (!Number.isFinite(targetY) || targetY <= 0) return;
  resumeRestoringUntil = Date.now() + 1200;
  if (viewName === "reader") {
    pendingReaderRestore = { chId: currentChapterId, y: targetY, mode: readerMode };
  }
  const apply = () => applyScrollForView(viewName, targetY);
  apply();
  requestAnimationFrame(apply);
  setTimeout(apply, 180);
  setTimeout(apply, 550);
  setTimeout(() => {
    apply();
    if (pendingReaderRestore && pendingReaderRestore.y === targetY) {
      pendingReaderRestore = null;
    }
  }, 1100);
}

function switchView(name, opts = {}) {
  if (name === "weightage") { planState.tab = "weightage"; name = "plan"; }
  else if (name === "syllabus") { planState.tab = "syllabus"; name = "plan"; }
  else if (name === "planner") { planState.tab = "roadmap"; name = "plan"; }
  else if (name === "notes" || name === "guides") {
    openStudyGuidesMode();
    return;
  } else if (name === "ncert77") {
    const ch = getActiveReaderChapter();
    name = "reader";
    readerMode = "chapter";
    if (ch) currentChapterId = ch.id;
  } else if (name === "phy100" || name === "chem100" || name === "math100" || name === "chem-pyq") {
    const pfx = name === "phy100" ? "P" : name === "math100" ? "M" : "C";
    const curCh = getActiveReaderChapter();
    if (!curCh || !curCh.code?.startsWith(pfx)) {
      const first = (DATA.chapters || []).find((c) => c.code?.startsWith(pfx));
      if (first) currentChapterId = first.id;
    }
    name = "reader";
    readerMode = "chapter";
  } else if (name === "vault") {
    pracState.tab = "pyqbank";
    qbState.subj = "c";
    name = "practice";
  } else if (name === "marathon") {
    pracState.tab = "sprint";
    name = "practice";
  }

  // Save scroll position of the view we are leaving
  if (!opts.restoring && activeView && activeView !== name) {
    saveResumeState({ saveScroll: true });
  }

  activeView = name;
  if (!opts.restoring) pendingReaderRestore = null;
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${name}`)?.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach((b) => {
    const isAct = b.dataset.nav === name;
    b.classList.toggle("active", isAct);
    if (isAct && b.scrollIntoView) {
      b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  });
  if (name === "hub") renderHub();
  if (name === "labs") renderLabsExplorer();
  if (name === "basics") renderBasicsView(opts.startDrill === true);
  if (name === "library") renderLibrary();
  if (name === "plan") renderPlan();
  if (name === "practice") renderPractice();
  if (name === "marathon") renderMarathon();
  if (name === "daily129") renderDaily129();
  if (name === "solved2026") renderSolved2026();
  if (name === "analysis") window.JEE_ANALYSIS_APP?.render();
  if (name === "saved") renderSaved();
  if (name === "reader") {
    if (opts.restoring && Number.isFinite(opts.scrollY) && opts.scrollY > 0) {
      pendingReaderRestore = { chId: currentChapterId, y: opts.scrollY, mode: readerMode };
      resumeRestoringUntil = Date.now() + 1200;
    }
    ensureReaderInitialized(true);
    renderToc();
    if (readerMode === "chapter") {
      renderChapterReader(getActiveReaderChapter());
    } else {
      syncReaderToolbarUI();
      if (opts.restoring || !document.getElementById("pdfCanvas")?.width) {
        renderPdfPage(currentPage || state.lastPage || 1, currentDocName || "handbook");
      }
    }
  }
  if (!opts.skipHash && VALID_RESUME_VIEWS.has(name)) {
    try {
      const nextHash = name === "hub" ? "#hub" : `#${name}`;
      if (location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    } catch {}
  }
  if (opts.restoring && Number.isFinite(opts.scrollY) && opts.scrollY > 0) {
    saveResumeState({ view: name, saveScroll: false });
    restoreScrollForView(name, opts.scrollY);
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (name === "reader") {
      const stage = document.getElementById("readerStage");
      if (stage) stage.scrollTop = 0;
    }
    if (!opts.restoring) saveResumeState({ view: name, saveScroll: true });
  }
}

// ==================== PDF READER ENGINE ====================
const pdfDocs = { handbook: null, weightage: null };
let readerMode = "chapter"; // "chapter" | "pdf"
let currentDocName = state.lastDoc === "weightage" ? "weightage" : "handbook";
let currentPage = state.lastPage || 3;
let currentChapterId = null;
let chrCardFilter = "all";
let renderTask = null;
let lastFitScale = 1;
let lastEffectiveScale = 1;
let readerInitialized = false;
let activeSearchHighlight = "";

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-lazy-src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.dataset.lazySrc = src;
    s.onload = () => { s.dataset.loaded = "1"; resolve(); };
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

function base64ToUint8(b64) {
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getPdfDoc(name, forceNoWorker = false) {
  const cacheKey = forceNoWorker ? `${name}::nw` : name;
  if (pdfDocs[cacheKey]) return pdfDocs[cacheKey];
  if (!globalThis.JEE_PDFJS) {
    const pdfjsModule = await import("./lib/pdf.min.mjs");
    globalThis.JEE_PDFJS = pdfjsModule.default || pdfjsModule;
    if (globalThis.JEE_PDFJS.GlobalWorkerOptions) {
      globalThis.JEE_PDFJS.GlobalWorkerOptions.workerSrc =
        new URL("./lib/pdf.worker.min.mjs", document.baseURI).href;
    }
  }
  const pdfUrl = name === "handbook" ? "./assets/handbook.pdf" : "./assets/weightage.pdf";
  const workerOpts = forceNoWorker ? { disableWorker: true } : {};
  try {
    const task = globalThis.JEE_PDFJS.getDocument({
      url: pdfUrl,
      disableRange: true,
      disableStream: true,
      ...workerOpts,
    });
    const doc = await task.promise;
    pdfDocs[cacheKey] = doc;
    pdfDocs[name] = doc;
    return doc;
  } catch (urlErr) {
    console.warn(`[PDF] Binary URL load failed for ${pdfUrl}, trying fallback:`, urlErr);
    // Fallback to base64 script bundle (works on file:// or restricted servers)
    const src = name === "handbook" ? "./data/handbook-pdf.js" : "./data/weightage-pdf.js";
    const varName = name === "handbook" ? "JEE_HANDBOOK_PDF_B64" : "JEE_WEIGHTAGE_PDF_B64";
    if (!window[varName]) {
      await loadScriptOnce(src);
    }
    if (!window[varName]) throw urlErr;
    const bytes = base64ToUint8(window[varName]);
    const doc = await globalThis.JEE_PDFJS.getDocument({ data: bytes, ...workerOpts }).promise;
    pdfDocs[cacheKey] = doc;
    pdfDocs[name] = doc;
    return doc;
  }
}

async function renderPdfPage(pageNum, docName = currentDocName) {
  if (docName === "jee2026") {
    solved2026State.subTab = "papers";
    switchView("solved2026");
    return;
  }
  readerMode = "pdf";
  currentDocName = docName;
  syncReaderToolbarUI();
  const loading = document.getElementById("pdfLoading");
  loading.classList.remove("hidden");

  try {
    const doc = await getPdfDoc(docName);
    const total = doc.numPages;
    const clamped = Math.max(1, Math.min(total, Number(pageNum) || 1));
    currentPage = clamped;

    // Update toolbar controls
    document.getElementById("pageJumpInput").value = clamped;
    document.getElementById("pageJumpInput").max = total;
    document.getElementById("pageTotalLabel").textContent = `/ ${total}`;
    document.getElementById("prevPageBtn").disabled = clamped <= 1;
    document.getElementById("nextPageBtn").disabled = clamped >= total;
    syncReaderToolbarUI();

    const ch = docName === "handbook" ? getChapterForPage(clamped) : null;
    if (ch) {
      document.getElementById("readerChMeta").style.visibility = "visible";
      document.getElementById("readerChCode").textContent = ch.code;
      document.getElementById("readerChTitle").textContent = ch.title;
      document.getElementById("chapterStatusSelect").value = getStatus(ch.id);
      document.getElementById("chapterStatusSelect").style.display = "inline-block";
      const idx = DATA.chapters.findIndex((x) => x.id === ch.id);
      document.getElementById("prevChapterBtn").disabled = idx <= 0;
      document.getElementById("nextChapterBtn").disabled = idx >= DATA.chapters.length - 1;
      document.getElementById("prevChapterBtn").style.visibility = "visible";
      document.getElementById("nextChapterBtn").style.visibility = "visible";

      // Update recent pages (handbook only)
      state.lastPage = clamped;
      state.lastDoc = "handbook";
      state.recentPages = [
        { page: clamped, chapterId: ch.id, ts: Date.now() },
        ...state.recentPages.filter((r) => r.chapterId !== ch.id),
      ].slice(0, 8);
      saveState();
      highlightActiveToc(ch.id, clamped);
      if (document.getElementById("notesDrawer").classList.contains("open")) {
        renderNotesDrawer(ch);
      }
    } else {
      document.getElementById("readerChCode").textContent = "PDF";
      document.getElementById("readerChTitle").textContent = "Chapter-Wise Weightage Guide (2024–2026)";
      document.getElementById("chapterStatusSelect").style.display = "none";
      document.getElementById("prevChapterBtn").style.visibility = "hidden";
      document.getElementById("nextChapterBtn").style.visibility = "hidden";
      state.lastDoc = "weightage";
      saveState();
    }

    updateBookmarkBtn();
    saveResumeState({ readerMode: "pdf", pdfPage: clamped, pdfDoc: docName, saveScroll: false });

    const banner = document.getElementById("pdfSearchBanner");
    const skipAlert = docName === "handbook" ? (DATA.meta?.skipPageAlerts?.[String(clamped)] || "") : "";
    let sideNoteShown = false;
    if (banner) {
      if (activeSearchHighlight && docName === "handbook") {
        banner.innerHTML = `<button class="pdf-side-note-close" id="pdfSideNoteClose" title="Dismiss note" aria-label="Dismiss side note">×</button><span class="pdf-side-note-lbl">Search Match · p.${clamped}</span><div>“${esc(activeSearchHighlight)}”${skipAlert ? `<div style="margin-top:6px;padding-top:6px;border-top:1px solid var(--border)"><strong>2027 Note:</strong> ${esc(skipAlert)}</div>` : ""}</div>`;
        banner.style.display = "block";
        sideNoteShown = true;
      } else if (skipAlert) {
        banner.innerHTML = `<button class="pdf-side-note-close" id="pdfSideNoteClose" title="Dismiss note" aria-label="Dismiss side note">×</button><span class="pdf-side-note-lbl">2027 Syllabus Note</span><div>${esc(skipAlert)}</div>`;
        banner.style.display = "block";
        sideNoteShown = true;
      } else {
        banner.style.display = "none";
      }
      document.getElementById("pdfSideNoteClose")?.addEventListener("click", () => {
        banner.style.display = "none";
      });
    }

    // Cancel prior render
    if (renderTask) {
      try { renderTask.cancel(); } catch {}
      renderTask = null;
    }

    const page = await doc.getPage(clamped);
    const stage = document.getElementById("readerStage");
    const sideReserve = sideNoteShown && stage.clientWidth >= 820 ? 236 : 0;
    const availW = Math.max(280, Math.min(stage.clientWidth - 48 - sideReserve, 1080));
    const baseVp = page.getViewport({ scale: 1 });
    lastFitScale = Math.max(0.45, Math.min(2.6, availW / baseVp.width));
    const cssScale = state.zoomMode === "fit"
      ? lastFitScale
      : (state.zoomScale || lastFitScale);
    const clampedCssScale = Math.max(0.45, Math.min(2.6, cssScale));
    lastEffectiveScale = clampedCssScale;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const viewport = page.getViewport({ scale: clampedCssScale * dpr });
    document.getElementById("pdfErrCard")?.remove();
    const canvas = document.getElementById("pdfCanvas");
    if (canvas) canvas.style.display = "block";
    const ctx = canvas.getContext("2d");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    canvas.style.width = `${Math.floor(baseVp.width * clampedCssScale)}px`;
    canvas.style.height = `${Math.floor(baseVp.height * clampedCssScale)}px`;

    document.getElementById("zoomResetBtn").textContent =
      state.zoomMode === "fit" ? "Fit" : `${Math.round(clampedCssScale * 100)}%`;

    renderTask = page.render({ canvasContext: ctx, viewport });
    await renderTask.promise;
    renderTask = null;
    if (stage && state.zoomMode === "fit") { stage.scrollTop = 0; stage.scrollLeft = 0; }
  } catch (err) {
    if (err?.name !== "RenderingCancelledException") {
      console.error("PDF render error:", err);
      if (!renderPdfPage._retriedNoWorker) {
        renderPdfPage._retriedNoWorker = true;
        try {
          const docNW = await getPdfDoc(docName, true);
          const clampedNW = Math.max(1, Math.min(docNW.numPages, Number(pageNum) || 1));
          const pageNW = await docNW.getPage(clampedNW);
          const stageNW = document.getElementById("readerStage");
          const availW = Math.max(280, Math.min((stageNW?.clientWidth || 720) - 48, 1080));
          const baseVp = pageNW.getViewport({ scale: 1 });
          const sc = Math.max(0.45, Math.min(2.6, availW / baseVp.width));
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const vp = pageNW.getViewport({ scale: sc * dpr });
          const cv = document.getElementById("pdfCanvas");
          cv.style.display = "block";
          cv.width = Math.floor(vp.width);
          cv.height = Math.floor(vp.height);
          cv.style.width = `${Math.floor(baseVp.width * sc)}px`;
          cv.style.height = `${Math.floor(baseVp.height * sc)}px`;
          await pageNW.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
          renderPdfPage._retriedNoWorker = false;
          return;
        } catch (nwErr) {
          console.error("PDF no-worker retry failed:", nwErr);
        }
        renderPdfPage._retriedNoWorker = false;
      }
      const pdfWrap = document.getElementById("pdfCanvasWrap");
      const cv = document.getElementById("pdfCanvas");
      if (cv) cv.style.display = "none";
      if (pdfWrap) {
        document.getElementById("pdfErrCard")?.remove();
        const rawUrl = docName === "handbook" ? "./assets/handbook.pdf" : "./assets/weightage.pdf";
        const card = document.createElement("div");
        card.id = "pdfErrCard";
        card.className = "pdf-err-card";
        card.innerHTML = `<h3>Couldn't display PDF inline</h3><p>${esc(err?.message || "Check connection or open the raw PDF directly.")}</p><div class="pdf-err-actions"><button type="button" class="btn-primary" id="pdfRetryBtn">Retry</button><a class="btn-subtle" href="${rawUrl}" target="_blank" rel="noopener" style="text-decoration:none">Open PDF ↗</a><a class="btn-subtle" href="${rawUrl}" download style="text-decoration:none">Download</a></div>`;
        pdfWrap.appendChild(card);
        document.getElementById("pdfRetryBtn")?.addEventListener("click", () => {
          delete pdfDocs[docName];
          delete pdfDocs[`${docName}::nw`];
          card.remove();
          renderPdfPage(pageNum, docName);
        });
      }
      toast("Could not render PDF page — use Open PDF ↗ or Retry.");
    }
  } finally {
    loading.classList.add("hidden");
  }
}

function syncReaderToolbarUI() {
  const isChapter = readerMode === "chapter";
  const isPdf = !isChapter;
  const cBtn = document.getElementById("docChapterBtn");
  const hBtn = document.getElementById("docHandbookBtn");
  const wBtn = document.getElementById("docWeightageBtn");
  if (cBtn) cBtn.classList.toggle("active", isChapter);
  if (hBtn) hBtn.classList.toggle("active", isPdf && currentDocName === "handbook");
  if (wBtn) wBtn.classList.toggle("active", isPdf && currentDocName === "weightage");

  const toc = document.getElementById("tocDrawer");
  const tocBtn = document.getElementById("toggleTocBtn");
  const stage = document.getElementById("readerStage");
  const chrWrap = document.getElementById("chapterReaderWrap");
  const pdfLayout = document.getElementById("pdfViewLayout");
  const pdfWrap = document.getElementById("pdfCanvasWrap");
  const pdfNote = document.getElementById("pdfSearchBanner");
  const chMeta = document.getElementById("readerChMeta");
  const statusSel = document.getElementById("chapterStatusSelect");

  if (stage) stage.style.display = "flex";
  if (toc) toc.style.display = "";
  if (tocBtn) tocBtn.style.display = "inline-grid";
  if (chMeta) chMeta.style.visibility = "visible";
  if (statusSel && isChapter) statusSel.style.display = "inline-block";

  if (chrWrap) chrWrap.style.display = isChapter ? "flex" : "none";
  if (pdfLayout) pdfLayout.style.display = isPdf ? "flex" : "none";
  if (pdfWrap) pdfWrap.style.display = isPdf ? "flex" : "none";
  if (!isPdf && pdfNote) pdfNote.style.display = "none";

  const pgCtrl = document.getElementById("readerPageControls");
  const zoomCtrl = document.getElementById("readerZoomControls");
  const invertBtn = document.getElementById("nightInvertBtn");
  const bmBtn = document.getElementById("bookmarkPageBtn");
  const ntBtn = document.getElementById("toggleNotesBtn");
  if (pgCtrl) pgCtrl.style.display = isPdf ? "flex" : "none";
  if (zoomCtrl) zoomCtrl.style.display = isPdf ? "flex" : "none";
  if (invertBtn) invertBtn.style.display = isPdf ? "inline-flex" : "none";
  if (bmBtn) bmBtn.style.display = "inline-grid";
  if (ntBtn) ntBtn.style.display = "inline-grid";

  const hint = document.getElementById("readerFooterHint");
  if (hint) {
    hint.textContent = isChapter
      ? "Unified chapter view · Notes, NCERT Formulas, Visual Guides, Chem PYQs & Cards together"
      : currentDocName === "weightage"
        ? "Weightage PDF · 5 pages · Use ← / → keys to flip pages · B to bookmark"
        : "Use ← / → keys to flip pages · / to search all 474 pages · B to bookmark";
  }
}

function getActiveReaderChapter() {
  if (currentChapterId && chapterById.has(currentChapterId)) {
    return chapterById.get(currentChapterId);
  }
  return getChapterForPage(currentPage || state.lastPage || 3) || DATA.chapters[0];
}

async function toggleCardPreview(btn, pageNum, bbox) {
  const cardEl = btn.closest(".chr-card");
  if (!cardEl) return;
  let preview = cardEl.querySelector(".chr-card-preview");
  if (preview) {
    preview.remove();
    btn.textContent = "Preview";
    return;
  }
  if (!bbox || bbox.length !== 4) {
    renderPdfPage(pageNum, "handbook");
    return;
  }
  btn.textContent = "Loading…";
  btn.disabled = true;
  preview = document.createElement("div");
  preview.className = "chr-card-preview" + (state.nightInvert ? " inverted" : "");
  preview.innerHTML = `<span class="chr-sec-sub">Rendering vector card from p.${pageNum}…</span>`;
  cardEl.appendChild(preview);

  try {
    const doc = await getPdfDoc("handbook");
    const page = await doc.getPage(pageNum);
    const [x0, y0, x1, y1] = bbox;
    const pad = 4;
    const baseVp = page.getViewport({ scale: 1 });
    const clipX0 = Math.max(0, x0 - pad);
    const clipY0 = Math.max(0, y0 - pad);
    const clipX1 = Math.min(baseVp.width, x1 + pad);
    const clipY1 = Math.min(baseVp.height, y1 + pad);
    const clipW = Math.max(40, clipX1 - clipX0);
    const clipH = Math.max(30, clipY1 - clipY0);

    const targetW = Math.min(820, Math.max(300, cardEl.clientWidth - 28));
    const scale = Math.min(2.2, (targetW / clipW) * Math.min(window.devicePixelRatio || 1, 2));
    const vp = page.getViewport({
      scale,
      offsetX: -clipX0 * scale,
      offsetY: -clipY0 * scale,
    });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(clipW * scale);
    canvas.height = Math.floor(clipH * scale);
    canvas.style.width = `${Math.floor(Math.min(targetW, clipW * 1.45))}px`;
    const ctx = canvas.getContext("2d");
    await page.render({ canvasContext: ctx, viewport: vp }).promise;

    preview.innerHTML = "";
    preview.appendChild(canvas);
    const cap = document.createElement("div");
    cap.className = "chr-sec-sub";
    cap.innerHTML = `Cropped vector card · Handbook p.${pageNum} · <button class="btn-xs" data-open-pdf-pg="${pageNum}">Open full page →</button>`;
    cap.querySelector("[data-open-pdf-pg]").addEventListener("click", () => {
      activeSearchHighlight = "";
      renderPdfPage(pageNum, "handbook");
    });
    preview.appendChild(cap);
    btn.textContent = "Hide";
  } catch (err) {
    console.error("Card preview error:", err);
    preview.innerHTML = `<span class="chr-sec-sub">Could not render inline preview. <button class="btn-xs" data-open-pdf-pg="${pageNum}">Open PDF p.${pageNum} →</button></span>`;
    preview.querySelector("[data-open-pdf-pg]").addEventListener("click", () => renderPdfPage(pageNum, "handbook"));
    btn.textContent = "Preview";
  } finally {
    btn.disabled = false;
  }
}

const CHR_CARD_GROUPS = [
  { key: "all", label: "All", match: () => true },
  { key: "formula", label: "Formulas", match: (c) => c.k === "formula" || c.k === "outcome" },
  { key: "concept", label: "Concepts", match: (c) => c.k === "concept" || c.k === "cases" || c.k === "ncert" },
  { key: "diagram", label: "Diagrams", match: (c) => c.k === "diagram" },
  { key: "values", label: "Tables & Values", match: (c) => c.k === "values" },
  { key: "trap", label: "Traps", match: (c) => c.k === "trap" || c.k === "adv" },
  { key: "shortcut", label: "Shortcuts & Tactics", match: (c) => c.k === "shortcut" || c.k === "attack" || c.k === "solved" },
];

function renderChapterReader(ch, scrollSecIdx = null) {
  if (!ch) ch = getActiveReaderChapter();
  if (!ch) return;
  readerMode = "chapter";
  currentDocName = "handbook";
  currentChapterId = ch.id;
  currentPage = ch.startPage;

  // Update toolbar & persisted state
  document.getElementById("readerChMeta").style.visibility = "visible";
  document.getElementById("readerChCode").textContent = ch.code;
  document.getElementById("readerChTitle").textContent = ch.title;
  document.getElementById("chapterStatusSelect").value = getStatus(ch.id);
  document.getElementById("chapterStatusSelect").style.display = "inline-block";
  const idx = DATA.chapters.findIndex((x) => x.id === ch.id);
  document.getElementById("prevChapterBtn").disabled = idx <= 0;
  document.getElementById("nextChapterBtn").disabled = idx >= DATA.chapters.length - 1;
  document.getElementById("prevChapterBtn").style.visibility = "visible";
  document.getElementById("nextChapterBtn").style.visibility = "visible";

  state.lastPage = ch.startPage;
  state.lastDoc = "handbook";
  state.recentPages = [
    { page: ch.startPage, chapterId: ch.id, ts: Date.now() },
    ...state.recentPages.filter((r) => r.chapterId !== ch.id),
  ].slice(0, 8);
  saveState();
  saveResumeState({ chapterId: ch.id, readerMode: "chapter", saveScroll: false });
  syncReaderToolbarUI();
  updateBookmarkBtn();
  highlightActiveToc(ch.id, ch.startPage);
  if (document.getElementById("notesDrawer").classList.contains("open")) {
    renderNotesDrawer(ch);
  }

  // Gather integrated sources
  const mnUnits = masterNotesByHandbookId.get(ch.id) || [];
  const ncertIds = HB_TO_NCERT[ch.id] || [];
  const ncertAll = window.JEE_NCERT_77?.chapters || [];
  const ncertChapters = ncertIds.map((id) => ncertAll.find((x) => x.id === id)).filter(Boolean);
  const hbCards = HB_CARDS.byChapter?.[ch.id] || [];
  const driveFiles = driveByHandbookId.get(ch.id) || [];
  const kotaNotes = kotaByChapterId.get(ch.id) || [];
  const chemSlugs = HB_TO_CHEM_PYQ[ch.id] || [];
  if (chemSlugs.length && !window.CHEM_PYQ_NOTES) {
    ensureChemPyqNotes(() => {
      if (activeView === "reader" && readerMode === "chapter" && getActiveReaderChapter()?.id === ch.id) {
        renderChapterReader(ch);
      }
    });
  }
  const chemAll = window.CHEM_PYQ_NOTES?.chapters || [];
  const chemMatches = chemSlugs.map((sl) => chemAll.find((x) => x.slug === sl)).filter(Boolean);
  const chapterGuides = getGuidesForHandbookCh(ch);
  const selectedGuide = chapterGuides.find((g) => g.id === activeGuideByChapter[ch.id]) || chapterGuides[0] || null;
  if (selectedGuide) activeGuideByChapter[ch.id] = selectedGuide.id;

  // Syllabus skip alerts within this chapter's pages
  const skipAlerts = [];
  for (let p = ch.startPage; p <= ch.endPage; p++) {
    const al = DATA.meta?.skipPageAlerts?.[String(p)];
    if (al) skipAlerts.push({ p, al });
  }

  // Weightage sparkline (pixel heights inside 36px column track)
  const q24 = ch.q2024 || 0, q25 = ch.q2025 || 0, q26 = ch.q2026 || 0;
  const qMax = Math.max(1, q24, q25, q26);
  const barH = (v) => (v <= 0 ? 4 : Math.max(5, Math.round((v / qMax) * 20)));

  // Filter handbook cards
  const activeGrp = CHR_CARD_GROUPS.find((g) => g.key === chrCardFilter) || CHR_CARD_GROUPS[0];
  const visibleCards = hbCards.filter(activeGrp.match);

  // Group visible cards by chapter section index
  const groupedCards = new Map();
  for (let i = 0; i < visibleCards.length; i++) {
    const c = visibleCards[i];
    const sKey = typeof c.s === "number" && c.s >= 0 && c.s < ch.sections.length ? c.s : -1;
    if (!groupedCards.has(sKey)) groupedCards.set(sKey, []);
    groupedCards.get(sKey).push({ ...c, _gi: hbCards.indexOf(c) });
  }

  // Aggregate NCERT formulas, traps & interactive models count
  const totalFormulas = ncertChapters.reduce((sum, x) => sum + (x.formulas?.length || 0), 0);
  const totalTraps = ncertChapters.reduce((sum, x) => sum + (x.traps?.length || 0), 0);
  const labCount = HB_LAB_COUNTS[ch.id] || 0;

  const wrap = document.getElementById("chapterReaderWrap");
  wrap.innerHTML = `
    <div class="chr-hero">
      <div class="chr-hero-top">
        <div style="flex:1;min-width:240px;">
          <div class="chr-badges">
            <span class="reader-ch-badge">${esc(ch.code)}</span>
            <span class="tag-pill">${esc(ch.subject)}</span>
            <span class="tier-badge tier-${ch.priority}">${ch.priority === "T" ? "Bonus Toolkit" : "Tier " + ch.priority}</span>
            ${(ch.classLevels || []).length ? `<span class="tag-pill">Class ${ch.classLevels.join(" & ")}</span>` : ""}
            <span class="tag-pill tabular">Ref p.${ch.startPage}–${ch.endPage} (${ch.pageCount}p)</span>
          </div>
          <h1 class="chr-title">${esc(ch.title)}</h1>
          ${ch.subtitle ? `<p class="chr-sub">${esc(ch.subtitle.replace(/\s*·\s*$/, ""))}</p>` : ""}
        </div>
        <div class="chr-hero-actions">
          <button class="btn-subtle" id="chrOpenPdfBtn">PDF p.${ch.startPage} ↗</button>
          ${labCount ? `<button class="btn-primary" id="chrOpenLabsBtn">Interactive Models (${labCount}) ↓</button>` : ""}
          ${chapterGuides.length ? `<button class="${labCount ? "btn-subtle" : "btn-primary"}" id="chrOpenGuideBtn">Visual Guide &amp; Diagrams ↓</button>` : ""}
        </div>
      </div>

      ${!ch.isToolkit ? `
        <div class="chr-stats-row">
          <div class="chr-stat-box">
            <span class="chr-stat-val">${ch.aggregateShare.toFixed(1)}%</span>
            <span class="chr-stat-lbl">Marks share</span>
          </div>
          <div class="chr-stat-box">
            <span class="chr-stat-val">${ch.aggregateQsPerPaper.toFixed(1)}</span>
            <span class="chr-stat-lbl">Qs / paper</span>
          </div>
          <div class="chr-stat-box">
            <span class="chr-stat-val">${ch.aggregateTotal || 0}</span>
            <span class="chr-stat-lbl">Total Qs (24–26)</span>
          </div>
          <div class="chr-stat-box">
            <div class="chr-spark" title="Questions asked in 2024 (${q24}), 2025 (${q25}), 2026 (${q26})">
              <div class="chr-spark-col"><div class="chr-spark-bar" style="height:${barH(q24)}px"></div><span class="chr-spark-lbl">24:${q24}</span></div>
              <div class="chr-spark-col"><div class="chr-spark-bar" style="height:${barH(q25)}px"></div><span class="chr-spark-lbl">25:${q25}</span></div>
              <div class="chr-spark-col"><div class="chr-spark-bar" style="height:${barH(q26)}px"></div><span class="chr-spark-lbl">26:${q26}</span></div>
            </div>
            <span class="chr-stat-lbl">3-Year trend</span>
          </div>
        </div>
      ` : ""}

      ${skipAlerts.map((x) => `
        <div class="chr-alert"><strong>2027 Syllabus (p.${x.p}):</strong> ${esc(x.al)}</div>
      `).join("")}
    </div>

    <div id="chrEnrichQuick"></div>

    <nav class="chr-jump-bar" aria-label="Jump within chapter">
      ${labCount ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-labs">Interactive Models (${labCount})</button>` : ""}
      ${mnUnits.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-notes">Master Notes (${mnUnits.length})</button>` : ""}
      ${totalFormulas ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-formulas">Formulas (${totalFormulas})</button>` : ""}
      ${ncertChapters.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-concepts">Concepts &amp; Traps${totalTraps ? ` (${totalTraps})` : ""}</button>` : ""}
      <button class="chr-jump-btn" id="chrJumpDriveBtn" data-chr-scroll="chr-sec-drive" style="display:none">Drive Notes &amp; Diagrams</button>
      ${chapterGuides.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-visualguide">Visual Guide${chapterGuides.length > 1 ? `s (${chapterGuides.length})` : ""}</button>` : ""}
      ${chemMatches.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-chempyq">Chem PYQ Patterns (${chemMatches.reduce((s, c) => s + (c.total || 0), 0)})</button>` : ""}
      ${hbCards.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-cards">Handbook Cards (${hbCards.length})</button>` : ""}
      ${kotaNotes.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-kota">Kota Handwritten (${kotaNotes.length})</button>` : ""}
      ${driveFiles.length ? `<button class="chr-jump-btn" data-chr-scroll="chr-sec-resources">Drive PDFs (${driveFiles.length})</button>` : ""}
    </nav>

    ${mnUnits.length ? `
      <section class="chr-section" id="chr-sec-notes">
        <div class="chr-sec-head">
          <h2 class="chr-sec-title">Verified Master Revision Notes</h2>
          <span class="chr-sec-sub">Curated formulas, derivations &amp; exam guardrails</span>
        </div>
        ${mnUnits.map((u) => `
          <div class="chr-notes-unit">
            <div class="chr-notes-unit-title">
              <span>Unit ${u.unit}: ${esc(u.title)}</span>
              ${u.meta ? `<span class="chr-sec-sub">${esc(u.meta)}</span>` : ""}
            </div>
            ${(u.bullets || []).length ? `<ul class="chr-bullet-list">${u.bullets.map((b) => `<li>${b.html || esc(b.text || "")}</li>`).join("")}</ul>` : ""}
            ${u.guardrail ? `<div class="chr-guardrail"><strong>Exam Guardrail:</strong> ${u.guardrail}</div>` : ""}
            ${u.accuracyCheck ? `<div class="chr-accuracy">✓ ${u.accuracyCheck}</div>` : ""}
          </div>
        `).join("")}
      </section>
    ` : ""}

    ${totalFormulas ? `
      <section class="chr-section" id="chr-sec-formulas">
        <div class="chr-sec-head">
          <h2 class="chr-sec-title">Key Formulas (KaTeX)</h2>
          <span class="chr-sec-sub">${totalFormulas} verified formula cards across ${ncertChapters.length} NCERT chapter${ncertChapters.length > 1 ? "s" : ""}</span>
        </div>
        ${ncertChapters.map((nc) => (nc.formulas || []).length ? `
          <div class="chr-ncert-group">
            <div class="chr-ncert-head">
              <h4>${esc(nc.title)} <span class="chr-sec-sub">· Class ${esc(String(nc.class))}</span></h4>
            </div>
            <div class="ncert-formula-grid">
              ${nc.formulas.map((f) => `
                <div class="ncert-formula-card ${(f.latex || "").length > 135 ? "ncert-formula-wide" : ""}">
                  <div class="ncert-f-head">
                    <span class="ncert-f-name">${esc(f.name)}</span>
                    ${f.section ? `<span class="ncert-f-sec">${esc(f.section)}</span>` : ""}
                  </div>
                  <div class="ncert-f-eq">${ncertKatex(f.latex, true)}</div>
                  ${f.symbols ? `<div class="ncert-f-meta"><strong>Symbols:</strong> ${ncertRich(f.symbols)}</div>` : ""}
                  ${f.units ? `<div class="ncert-f-meta"><strong>Units:</strong> ${ncertRich(f.units)}</div>` : ""}
                  ${f.validity ? `<div class="ncert-f-meta"><strong>Validity:</strong> ${ncertRich(f.validity)}</div>` : ""}
                </div>
              `).join("")}
            </div>
          </div>
        ` : "").join("")}
      </section>
    ` : ""}

    ${ncertChapters.length ? `
      <section class="chr-section" id="chr-sec-concepts">
        <div class="chr-sec-head">
          <h2 class="chr-sec-title">Core Concepts, Highlights &amp; Common Traps</h2>
          <span class="chr-sec-sub">NCERT-aligned theory &amp; JEE Main pitfalls</span>
        </div>
        ${ncertChapters.map((nc) => `
          <div class="chr-ncert-group">
            <div class="chr-ncert-head">
              <h4>${esc(nc.title)}</h4>
              ${nc.ncertUrl ? `<a class="btn-xs" href="${esc(nc.ncertUrl)}" target="_blank" rel="noopener" style="text-decoration:none">NCERT PDF ↗</a>` : ""}
            </div>
            ${nc.summary ? `<p class="chr-sub" style="margin:0">${ncertRich(nc.summary)}</p>` : ""}
            ${(nc.concepts || []).map((c) => `
              <div class="ncert-concept-card">
                <h4>${ncertRich(c.heading)}</h4>
                <ul>${(c.points || []).map((pt) => `<li>${ncertRich(pt)}</li>`).join("")}</ul>
              </div>
            `).join("")}
            ${nc.subjectSpecific?.items?.length ? `
              <div class="ncert-ss-list">
                ${nc.subjectSpecific.items.map((it) => `
                  <div class="ncert-ss-item">
                    <strong>${ncertRich(it.label)}</strong>
                    <div>${ncertRich(it.detail)}</div>
                  </div>
                `).join("")}
              </div>
            ` : ""}
            ${(nc.traps || []).length ? `
              <div class="ncert-trap-list">
                ${nc.traps.map((t) => `
                  <div class="ncert-trap-card">
                    <strong>${ncertRich(t.title)}</strong>
                    <div>${ncertRich(t.detail)}</div>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>
        `).join("")}
      </section>
    ` : ""}

    <div id="chrEnrichHost"></div>
    <div id="chrKgHost"></div>

    ${labCount ? `<div id="chrLabsHost"><section class="chr-section chr-labs-section" id="chr-sec-labs"><div class="sl-loading">Loading ${labCount} interactive Studio Lab${labCount > 1 ? "s" : ""}…</div></section></div>` : ""}

    ${chapterGuides.length ? `
      <section class="chr-section" id="chr-sec-visualguide">
        <div class="chr-sec-head">
          <div>
            <h2 class="chr-sec-title">Visual Guide, Diagrams &amp; Interactive Cards</h2>
            <div class="chr-sec-sub">${chapterGuides.length > 1 ? `${chapterGuides.length} illustrated guides merged into ${esc(ch.code)} — switch below` : `Illustrated diagrams, worked examples, MCQs, traps &amp; flashcards inline`}</div>
          </div>
        </div>
        ${chapterGuides.length > 1 ? `
          <div class="chr-vg-tabs" role="tablist" aria-label="Chapter visual guides">
            ${chapterGuides.map((g) => `
              <button class="chip ${selectedGuide && selectedGuide.id === g.id ? "active" : ""}" data-chr-vg-pick="${esc(g.id)}">${esc(g.sh || g.t)}${g.figs ? ` · ${g.figs} figs` : ""}</button>
            `).join("")}
          </div>
        ` : ""}
        <div class="chr-vg-host" id="chrVisualGuideHost">
          <div class="empty-state">Loading illustrated guide…</div>
        </div>
      </section>
    ` : ""}

    ${chemMatches.length ? `
      <section class="chr-section" id="chr-sec-chempyq">
        <div class="chr-sec-head">
          <div>
            <h2 class="chr-sec-title">Chem PYQ Patterns &amp; Diagrams</h2>
            <div class="chr-sec-sub">${chemMatches.reduce((s, c) => s + (c.total || 0), 0)} verified PYQ patterns, shift insights &amp; reaction diagrams integrated inline</div>
          </div>
        </div>
        ${chemMatches.map((cm) => `
          <details class="chr-chempyq-acc">
            <summary>
              <span>Ch ${esc(String(cm.no))}: ${esc(cm.title)} <span class="chr-sec-sub">· ${esc(cm.branch || "Chemistry")}</span></span>
              <span class="tag-pill tabular">${esc(String(cm.total || 0))} items</span>
            </summary>
            <div class="chr-chempyq-body chem-pyq-article">${sanitizeChemPyqHtml(cm.html)}</div>
          </details>
        `).join("")}
      </section>
    ` : ""}

    ${hbCards.length ? `
      <section class="chr-section" id="chr-sec-cards">
        <div class="chr-sec-head">
          <div>
            <h2 class="chr-sec-title">Handbook Topic &amp; Card Explorer (${hbCards.length})</h2>
            <div class="chr-sec-sub">Every formula card, diagram, table, case &amp; trap from Handbook p.${ch.startPage}–${ch.endPage}. Click <strong>Preview</strong> for an inline vector crop.</div>
          </div>
        </div>
        <div class="chr-filter-bar" role="group" aria-label="Filter handbook cards">
          ${CHR_CARD_GROUPS.map((g) => {
            const cnt = hbCards.filter(g.match).length;
            if (g.key !== "all" && cnt === 0) return "";
            return `<button class="chip ${chrCardFilter === g.key ? "active" : ""}" data-chr-cfilter="${g.key}">${g.label} (${cnt})</button>`;
          }).join("")}
        </div>
        ${visibleCards.length ? Array.from(groupedCards.entries()).sort((a, b) => a[0] - b[0]).map(([sKey, list]) => {
          const secTitle = sKey >= 0 ? ch.sections[sKey].title : "Chapter Overview";
          const secSkip = sKey >= 0 ? ch.sections[sKey].skip2027 : "";
          return `
            <div class="chr-sec-group" id="chr-hb-sec-${sKey}">
              <div class="chr-sec-group-title">
                <span>${esc(secTitle)}${secSkip ? ` <em style="color:var(--warn);font-style:normal;font-size:11px">(skip in 2027)</em>` : ""}</span>
                <span class="chr-card-pg">${list.length} card${list.length > 1 ? "s" : ""}</span>
              </div>
              <div class="chr-card-list">
                ${list.map((c) => `
                  <div class="chr-card">
                    <div class="chr-card-row">
                      <div class="chr-card-left">
                        <span class="chr-card-badge k-${esc(c.k)}">${esc(c.t)}</span>
                        <span class="chr-card-title">${esc(c.h)}</span>
                      </div>
                      <div class="chr-card-actions">
                        <span class="chr-card-pg">p.${c.p}</span>
                        <button class="btn-xs" data-chr-preview="${c._gi}">Preview</button>
                        <button class="btn-xs" data-chr-pdfpg="${c.p}">PDF ↗</button>
                      </div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("") : `<div class="empty-state">No cards match this filter in ${esc(ch.code)}.</div>`}
      </section>
    ` : ""}

    ${kotaNotes.length ? `
      <section class="chr-section" id="chr-sec-kota">
        <div class="chr-sec-head">
          <div>
            <h2 class="chr-sec-title">JEE Handwritten Kota IITian Notes (${kotaNotes.length})</h2>
            <div class="chr-sec-sub">Chapter-mapped class notes from IITian Notes Kota · Preview inline or open full PDF in Drive</div>
          </div>
          ${KOTA_DATA.meta?.folders?.[ch.subject] ? `<a class="btn-xs" href="${esc(KOTA_DATA.meta.folders[ch.subject])}" target="_blank" rel="noopener" style="text-decoration:none">All Kota ${esc(ch.subject)} Folder ↗</a>` : ""}
        </div>
        <div class="kota-grid">
          ${kotaNotes.map((kn, ki) => {
            const stCls = kn.status === "active" ? "sy-active" : kn.status === "adv_only" ? "sy-removed" : "sy-partial";
            const stLbl = kn.status === "active" ? "Main 2027 OK" : kn.status === "adv_only" ? "JEE Adv Only" : "Partial (2027)";
            return `
              <div class="kota-card ${kn.status === "adv_only" ? "adv-only" : ""}">
                <div class="kota-card-top">
                  <div>
                    <div class="kota-title">${esc(kn.title)}</div>
                    <div class="kota-sub">${esc(kn.fileName)}</div>
                  </div>
                  <span class="sy-badge ${stCls}">${stLbl}</span>
                </div>
                <div class="kota-note">${esc(kn.note)}</div>
                <div class="kota-meta">
                  <span class="kb-pill">Kota Handwritten</span>
                  ${kn.pages ? `<span class="kb-pill tabular">${kn.pages} pages</span>` : ""}
                  <span class="mono" style="font-size:11px;color:var(--ink-muted)">${esc(kn.size)}</span>
                </div>
                <div class="kota-actions">
                  <button type="button" class="btn-primary" style="padding:5px 11px;font-size:12px" data-kota-preview="${ki}">Preview Inline</button>
                  <a class="btn-subtle" style="padding:5px 10px;font-size:12px;text-decoration:none" href="${esc(kn.url)}" target="_blank" rel="noopener">Open PDF ↗</a>
                </div>
                <div class="kota-preview-slot" id="kotaPreview-${ki}" style="display:none"></div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    ` : ""}

    ${driveFiles.length ? `
      <section class="chr-section" id="chr-sec-resources">
        <div class="chr-sec-head">
          <h2 class="chr-sec-title">Companion Theory PDFs (Drive)</h2>
          <span class="chr-sec-sub">Direct chapter PDFs from your Theory Library</span>
        </div>
        <div class="chr-res-grid">
          ${driveFiles.map((df) => `
            <a class="chr-res-card" href="${esc(df.url || "#")}" target="_blank" rel="noopener">
              <strong>${esc(df.name)}</strong>
              <span>${esc(df.folderLabel || "Theory PDF")}${df.note ? " · " + esc(df.note) : ""} ↗</span>
            </a>
          `).join("")}
        </div>
      </section>
    ` : ""}
  `;

  // Wire Kota Handwritten Notes inline preview toggles
  wrap.querySelectorAll("[data-kota-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.kotaPreview);
      const kn = kotaNotes[idx];
      const slot = document.getElementById(`kotaPreview-${idx}`);
      if (!kn || !slot) return;
      if (slot.style.display === "block") {
        slot.style.display = "none";
        slot.innerHTML = "";
        btn.textContent = "Preview Inline";
      } else {
        slot.style.display = "block";
        slot.innerHTML = `
          <div class="kota-preview-wrap">
            <div class="kota-preview-bar">
              <span>Google Drive Preview · ${esc(kn.title)}</span>
              <a href="${esc(kn.url)}" target="_blank" rel="noopener">Open Fullscreen ↗</a>
            </div>
            <iframe class="kota-iframe" src="${esc(kn.previewUrl)}" loading="lazy" allow="autoplay" title="${esc(kn.title)} handwritten notes"></iframe>
          </div>
        `;
        btn.textContent = "Hide Preview";
      }
    });
  });

  // Wire chapter reader actions
  document.getElementById("chrOpenPdfBtn")?.addEventListener("click", () => {
    activeSearchHighlight = "";
    renderPdfPage(ch.startPage, "handbook");
  });
  document.getElementById("chrOpenLabsBtn")?.addEventListener("click", () => {
    document.getElementById("chr-sec-labs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if (labCount) {
    ensureInteractiveLabs((labs) => {
      if (activeView !== "reader" || readerMode !== "chapter" || getActiveReaderChapter()?.id !== ch.id) return;
      const host = document.getElementById("chrLabsHost");
      if (!host || !labs) return;
      const html = labs.sectionHtml(ch.id, ch.title);
      if (html) {
        host.innerHTML = html;
        labs.mount(host);
        if (pendingReaderRestore && pendingReaderRestore.chId === ch.id) {
          applyScrollForView("reader", pendingReaderRestore.y);
        }
      } else {
        host.innerHTML = "";
      }
    });
  }
  ensureStudyEnrich((SE) => {
    if (activeView !== "reader" || readerMode !== "chapter" || getActiveReaderChapter()?.id !== ch.id) return;
    const host = document.getElementById("chrEnrichHost");
    const quick = document.getElementById("chrEnrichQuick");
    if (!host || !SE?.renderInto) return;
    Promise.resolve(SE.renderInto(host, quick, ch, {
      openLabInExplorer: (key) => {
        if (typeof labsExplorerState !== "undefined") {
          labsExplorerState.subject = "all";
          labsExplorerState.filter = "all";
          labsExplorerState.query = "";
          labsExplorerState.activeKey = key;
        }
        switchView("labs");
      },
      openPyqBank: (chIdx) => {
        pracState.tab = "pyqbank";
        qbState.subj = "c";
        if (Number.isInteger(chIdx)) qbState.ch = chIdx;
        qbState.idx = 0;
        qbState.kind = "all";
        switchView("practice");
      },
    })).then(() => {
      const jumpBtn = document.getElementById("chrJumpDriveBtn");
      if (jumpBtn) jumpBtn.style.display = document.getElementById("chr-sec-drive") ? "" : "none";
      if (pendingReaderRestore && pendingReaderRestore.chId === ch.id) {
        applyScrollForView("reader", pendingReaderRestore.y);
      }
    }).catch(() => {});
  });
  ensureKB((KB) => {
    if (activeView !== "reader" || readerMode !== "chapter" || getActiveReaderChapter()?.id !== ch.id) return;
    const kgHost = document.getElementById("chrKgHost");
    if (!kgHost || !KB?.renderChapterKGInto) return;
    KB.renderChapterKGInto(kgHost, ch, {
      openChapterById: (cid) => {
        const target = chapterById.get(cid);
        if (target) renderChapterReader(target);
      },
      openPracticeTab: (tab) => {
        pracState.tab = tab;
        switchView("practice");
      },
      openLibraryMode: (mode) => {
        KB.setRepoMode?.(mode);
        switchView("library");
      },
    });
  });
  document.getElementById("chrOpenGuideBtn")?.addEventListener("click", () => {
    document.getElementById("chr-sec-visualguide")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  wrap.querySelectorAll("[data-chr-vg-pick]").forEach((b) => {
    b.addEventListener("click", () => {
      activeGuideByChapter[ch.id] = b.dataset.chrVgPick;
      activeGuideSubtabByChapter[ch.id] = "guide";
      wrap.querySelectorAll("[data-chr-vg-pick]").forEach((x) => x.classList.toggle("active", x === b));
      const host = document.getElementById("chrVisualGuideHost");
      if (host) renderInlineStudyGuideInto(host, b.dataset.chrVgPick, ch.id);
    });
  });
  if (selectedGuide) {
    const host = document.getElementById("chrVisualGuideHost");
    if (host) renderInlineStudyGuideInto(host, selectedGuide.id, ch.id);
  }
  wrap.querySelectorAll("[data-chr-scroll]").forEach((b) => {
    b.addEventListener("click", () => {
      document.getElementById(b.dataset.chrScroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  wrap.querySelectorAll("[data-chr-cfilter]").forEach((b) => {
    b.addEventListener("click", () => {
      chrCardFilter = b.dataset.chrCfilter;
      renderChapterReader(ch);
      document.getElementById("chr-sec-cards")?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  });
  wrap.querySelectorAll("[data-chr-pdfpg]").forEach((b) => {
    b.addEventListener("click", () => {
      activeSearchHighlight = "";
      renderPdfPage(Number(b.dataset.chrPdfpg), "handbook");
    });
  });
  wrap.querySelectorAll("[data-chr-preview]").forEach((b) => {
    b.addEventListener("click", () => {
      const card = hbCards[Number(b.dataset.chrPreview)];
      if (card) toggleCardPreview(b, card.p, card.b);
    });
  });

  const stage = document.getElementById("readerStage");
  if (scrollSecIdx !== null && scrollSecIdx >= 0) {
    const target = document.getElementById(`chr-hb-sec-${scrollSecIdx}`) || document.getElementById("chr-sec-cards");
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    } else {
      stage.scrollTop = 0;
    }
  } else if (pendingReaderRestore && pendingReaderRestore.chId === ch.id) {
    stage.scrollTop = pendingReaderRestore.y;
  } else {
    stage.scrollTop = 0;
  }
}

function ensureReaderInitialized(skipDefaultRender = false) {
  if (!readerInitialized) {
    readerInitialized = true;
    if (window.innerWidth <= 980) {
      document.getElementById("tocDrawer").classList.add("collapsed");
    }
    renderToc();
    if (!skipDefaultRender) {
      const ch = getChapterForPage(state.lastPage || 3) || DATA.chapters[0];
      if (state.lastDoc === "weightage") {
        renderPdfPage(1, "weightage");
      } else {
        if (state.lastDoc === "jee2026") {
          state.lastDoc = "handbook";
          saveState();
        }
        renderChapterReader(ch);
      }
    }
  }
}

function openInReader(page, docName = "handbook", highlight = "", mode = null) {
  if (docName === "jee2026") {
    solved2026State.subTab = "papers";
    switchView("solved2026");
    return;
  }
  activeSearchHighlight = highlight;
  switchView("reader");
  readerInitialized = true;
  const resolvedMode = mode || (docName === "weightage" || highlight ? "pdf" : "chapter");
  if (resolvedMode === "pdf") {
    renderPdfPage(page, docName);
  } else {
    chrCardFilter = "all";
    const ch = getChapterForPage(page) || DATA.chapters[0];
    renderChapterReader(ch);
  }
  if (window.innerWidth <= 980) {
    document.getElementById("tocDrawer").classList.add("collapsed");
  }
  document.getElementById("readerStage").scrollTop = 0;
}

function isPageBookmarked(doc, page) {
  return state.bookmarks.some((b) => b.doc === doc && b.page === page);
}
function updateBookmarkBtn() {
  const btn = document.getElementById("bookmarkPageBtn");
  const active = isPageBookmarked(currentDocName, currentPage);
  btn.classList.toggle("active", active);
  const svg = btn.querySelector("svg path");
  if (svg) svg.setAttribute("fill", active ? "currentColor" : "none");
}

function toggleBookmarkCurrent() {
  const existsIdx = state.bookmarks.findIndex(
    (b) => b.doc === currentDocName && b.page === currentPage
  );
  if (existsIdx >= 0) {
    state.bookmarks.splice(existsIdx, 1);
    toast(`Removed bookmark on p.${currentPage}`);
  } else {
    const ch = currentDocName === "handbook" ? getChapterForPage(currentPage) : null;
    state.bookmarks.unshift({
      doc: currentDocName,
      page: currentPage,
      chapterId: ch ? ch.id : "WEIGHTAGE",
      label: ch ? `${ch.code} · ${ch.title}` : `Weightage Sheet · Page ${currentPage}`,
      ts: Date.now(),
    });
    toast(`Bookmarked page ${currentPage}`);
  }
  saveState();
  updateBookmarkBtn();
}

// TOC Sidebar
let tocSubject = "All";
let tocPriority = "All";
let tocQuery = "";

function renderToc() {
  const list = document.getElementById("tocList");
  const q = tocQuery.trim().toLowerCase();
  const activeCh = currentDocName === "handbook" ? getChapterForPage(currentPage) : null;

  const filtered = DATA.chapters.filter((ch) => {
    if (tocSubject !== "All" && ch.subject !== tocSubject) return false;
    if (tocPriority !== "All" && ch.priority !== tocPriority) return false;
    if (q) {
      const hay = `${ch.code} ${ch.title} ${ch.sections.map((s) => s.title).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">No chapters match this filter.</div>`;
    return;
  }

  let html = "";
  let lastSubj = "";
  for (const ch of filtered) {
    if (ch.subject !== lastSubj) {
      lastSubj = ch.subject;
      html += `<div class="toc-group-label">${ch.subject}</div>`;
    }
    const isActive = activeCh?.id === ch.id;
    const isExpanded = isActive || !!q;
    const st = getStatus(ch.id);
    const metaText = ch.isToolkit
      ? `Bonus Toolkit · p.${ch.startPage}–${ch.endPage}`
      : `${ch.aggregateShare.toFixed(1)}% share · ${ch.aggregateQsPerPaper.toFixed(1)} Q/p · p.${ch.startPage}–${ch.endPage}`;

    html += `
      <div class="toc-ch ${isActive ? "active" : ""} ${isExpanded ? "expanded" : ""}" data-ch-id="${ch.id}">
        <button class="toc-ch-btn" data-jump-page="${ch.startPage}" data-toggle-ch="${ch.id}">
          <span class="status-dot toc-ch-dot ${st}" title="${STATUS_LABELS[st]}"></span>
          <div class="toc-ch-body">
            <div class="toc-ch-top">
              <span class="toc-ch-code">${ch.code}</span>
              <span class="tier-badge tier-${ch.priority}">${ch.priority === "T" ? "Toolkit" : "Tier " + ch.priority}</span>
            </div>
            <div class="toc-ch-name">${esc(ch.title)}</div>
            <div class="toc-ch-submeta tabular">${metaText}</div>
          </div>
        </button>
        ${ch.sections.length ? `
          <div class="toc-sections">
            ${ch.sections.map((s, si) => `
              <button class="toc-sec-btn" data-jump-page="${s.page}" data-ch-ref="${ch.id}" data-sec-idx="${si}" ${s.skip2027 ? `title="${esc(s.skip2027)}"` : ""}>
                <span style="${s.skip2027 ? "opacity:0.65" : ""}">${esc(s.title)}${s.skip2027 ? ` <em style="color:var(--warn);font-style:normal;font-size:10px">(skip)</em>` : ""}</span>
                <span class="toc-sec-pg">${s.page}</span>
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }
  list.innerHTML = html;

  list.querySelectorAll("[data-jump-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pg = Number(btn.dataset.jumpPage);
      activeSearchHighlight = "";
      if (readerMode === "chapter") {
        const ch = (btn.dataset.chRef && chapterById.get(btn.dataset.chRef)) || getChapterForPage(pg) || DATA.chapters[0];
        if (ch.id !== currentChapterId) chrCardFilter = "all";
        const secIdx = btn.dataset.secIdx !== undefined ? Number(btn.dataset.secIdx) : null;
        renderChapterReader(ch, secIdx);
      } else {
        renderPdfPage(pg, "handbook");
      }
      if (window.innerWidth <= 980) {
        document.getElementById("tocDrawer").classList.add("collapsed");
      }
    });
  });
}

function highlightActiveToc(chId, page) {
  const hasQ = !!tocQuery.trim();
  document.querySelectorAll(".toc-ch").forEach((el) => {
    const match = el.dataset.chId === chId;
    el.classList.toggle("active", match);
    el.classList.toggle("expanded", match || hasQ);
    const dot = el.querySelector(".toc-ch-dot");
    if (dot) {
      dot.className = `status-dot toc-ch-dot ${getStatus(el.dataset.chId)}`;
    }
  });
  // Highlight current section
  const ch = chapterById.get(chId);
  if (!ch) return;
  let activeSecPg = -1;
  for (const s of ch.sections) {
    if (s.page <= page) activeSecPg = s.page;
  }
  document.querySelectorAll(`.toc-ch[data-ch-id="${chId}"] .toc-sec-btn`).forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.jumpPage) === activeSecPg);
  });
}

function renderNotesDrawer(ch) {
  const container = document.getElementById("notesDrawerContent");
  if (!ch) {
    container.innerHTML = `<div class="empty-state">Select a handbook chapter to take notes.</div>`;
    return;
  }
  const linkedW = ch.weightageIds.map((id) => weightageById.get(id)).filter(Boolean);
  const chBookmarks = state.bookmarks.filter((b) => b.chapterId === ch.id);

  container.innerHTML = `
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
        <span class="subj-tag subj-${ch.subject}">${ch.subject} · ${ch.code}</span>
        <span class="tier-badge tier-${ch.priority}">${ch.priority === "T" ? "Toolkit" : "Tier " + ch.priority}</span>
      </div>
      <h3 style="margin:4px 0 4px;font-size:15px;line-height:1.3">${esc(ch.title)}</h3>
      <div style="font-size:12px;color:var(--ink-muted)" class="tabular">Pages ${ch.startPage}–${ch.endPage} (${ch.pageCount} pp)</div>
    </div>

    ${!ch.isToolkit ? `
      <div class="notes-meta-grid">
        <div class="mini-stat"><span>Share</span><strong class="tabular">${ch.aggregateShare.toFixed(1)}%</strong></div>
        <div class="mini-stat"><span>Qs / Paper</span><strong class="tabular">${ch.aggregateQsPerPaper.toFixed(1)}</strong></div>
        <div class="mini-stat"><span>2024–26</span><strong class="tabular">${ch.aggregateTotal} Qs</strong></div>
      </div>
    ` : ""}

    ${linkedW.length ? `
      <div>
        <div class="notes-block-title">NTA Weightage Breakdown</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${linkedW.map((w) => {
            const tr = trendInfo(w);
            return `
              <div style="padding:8px 10px;border-radius:6px;background:var(--bg-subtle);font-size:12px">
                <div style="display:flex;justify-content:space-between;gap:6px;font-weight:600">
                  <span>#${w.rank} ${esc(w.chapter)}</span>
                  <span class="${tr.cls}">${tr.label}</span>
                </div>
                <div class="tabular" style="color:var(--ink-muted);margin-top:2px">
                  2024: ${w.q2024} · 2025: ${w.q2025} · 2026: ${w.q2026} (${w.sharePct}%)
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : ""}

    <div>
      <div class="notes-block-title">Personal Study Notes (Auto-saved locally)</div>
      <textarea id="chapterNotesInput" class="notes-textarea" placeholder="Write key formulas, silly mistakes, PYQ traps, or reminders for ${esc(ch.code)}…">${esc(state.notes[ch.id] || "")}</textarea>
    </div>

    <div>
      <div class="notes-block-title">Theory PDFs (Google Drive · 2027 Check)</div>
      ${(() => {
        const linkedDrive = driveByHandbookId.get(ch.id) || [];
        if (!linkedDrive.length) {
          return `<div style="font-size:12px;color:var(--ink-muted)">No separate Drive theory PDF mapped to ${ch.code}.</div>`;
        }
        return `<div style="display:flex;flex-direction:column;gap:6px">
          ${linkedDrive.map((f) => {
            const badge = f.status === "active"
              ? `<span class="sy-badge sy-active">2027 OK</span>`
              : f.status === "partial"
              ? `<span class="sy-badge sy-partial">Partial</span>`
              : `<span class="sy-badge sy-removed">Removed</span>`;
            return `
              <div style="padding:8px 10px;border-radius:6px;background:var(--bg-subtle);font-size:12px">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                  <strong style="word-break:break-word">${esc(f.name)}</strong>
                  ${badge}
                </div>
                <div style="color:var(--ink-muted);margin-top:3px;line-height:1.35">${esc(f.note)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:5px">
                  <span class="mono" style="font-size:10.5px;color:var(--ink-muted)">${esc(f.size)}</span>
                  <a href="${esc(f.url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none">Open Drive PDF ↗</a>
                </div>
              </div>
            `;
          }).join("")}
        </div>`;
      })()}
    </div>

    <div>
      <div class="notes-block-title">Bookmarks in ${ch.code} (${chBookmarks.length})</div>
      ${chBookmarks.length ? `
        <div style="display:flex;flex-direction:column;gap:4px">
          ${chBookmarks.map((b) => `
            <button class="btn-subtle" style="justify-content:space-between" data-bm-pg="${b.page}">
              <span>Page ${b.page}</span>
              <span style="color:var(--ink-muted)">Jump →</span>
            </button>
          `).join("")}
        </div>
      ` : `<div style="font-size:12px;color:var(--ink-muted)">Press <b>B</b> or click the bookmark icon to save pages here.</div>`}
    </div>
  `;

  const ta = document.getElementById("chapterNotesInput");
  ta.addEventListener("input", () => {
    const val = ta.value;
    if (val.trim()) state.notes[ch.id] = val;
    else delete state.notes[ch.id];
    saveState();
  });

  container.querySelectorAll("[data-bm-pg]").forEach((btn) => {
    btn.addEventListener("click", () => renderPdfPage(Number(btn.dataset.bmPg), "handbook"));
  });
}

// ==================== HUB VIEW ====================
function renderHub() {
  const m = computeMetrics();
  const lastCh = getChapterForPage(state.lastPage || 3);
  const nextRoi = DATA.chapters
    .filter((c) => !c.isToolkit && getStatus(c.id) !== "mastered")
    .sort((a, b) => (b.aggregateShare - a.aggregateShare) || (b.roiPerPage - a.roiPerPage))
    .slice(0, 6);

  const ringCirc = 2 * Math.PI * 26;
  const ringOffset = ringCirc * (1 - m.overallPct / 100);

  const cd = getCountdownParts();
  const pad2 = (n) => String(n).padStart(2, "0");
  const liveFcCount = (() => { try { return buildFlashcardDeck().length; } catch { return 554; } })();
  const m175Banner = window.JEE_M175 ? window.JEE_M175.renderHubBanner(state.mockLogs, cd.days) : "";
  const basicsCard = window.JEE_BASICS ? window.JEE_BASICS.renderHubCard() : "";

  const view = document.getElementById("view-hub");
  view.innerHTML = `
    <div class="page-wrap">
      <div class="countdown-strip" id="examCountdownStrip" aria-label="Countdown to JEE Main 2027 January 23">
        <div class="cd-info">
          <span class="cd-kicker">JEE Main 2027 · Session 1 Countdown</span>
          <span class="cd-title">${cd.done ? "Exam Day is Here — Best of Luck!" : "Target Date: 23 January 2027 (9:00 AM IST)"}</span>
          <span class="cd-sub">Live timer in IST · Mission 175+ active (Chem 40m → Phy 65m → Math 60m → 15m buffer)</span>
        </div>
        <div class="cd-units tabular">
          <div class="cd-box"><span class="cd-num" id="cdDays">${pad2(cd.days)}</span><span class="cd-lbl">Days</span></div>
          <div class="cd-box"><span class="cd-num" id="cdHours">${pad2(cd.hours)}</span><span class="cd-lbl">Hrs</span></div>
          <div class="cd-box"><span class="cd-num" id="cdMins">${pad2(cd.mins)}</span><span class="cd-lbl">Min</span></div>
          <div class="cd-box"><span class="cd-num" id="cdSecs">${pad2(cd.secs)}</span><span class="cd-lbl">Sec</span></div>
        </div>
      </div>

      ${m175Banner}
      ${basicsCard}

      <div class="hub-hero">
        <div class="card hero-main">
          <div>
            <div class="hero-eyebrow">Google Synced · Chrome, Phone &amp; iPad</div>
            <h1 class="hero-title">JEE Main 2027 Study Studio</h1>
            <p class="hero-desc">
              Everything unified inside <strong>Study</strong> — 474-page Master Handbook, <strong>54 unit notes</strong>, <strong>77 NCERT chapter notes</strong>, <strong>26 Chemistry deep theory packs</strong>, <strong>19 Organic Mastery modules</strong>, <strong>25 Chem PYQ guides (1,721 items)</strong>, <strong>93 illustrated visual guides</strong> &amp; <strong>125 interactive labs</strong> — plus <strong>8,432 PYQs &amp; practice Qs</strong> inside Practice.
            </p>
          </div>
          <div class="hero-actions">
            <button class="btn-primary" id="hubResumeBtn">
              <span>Resume ${lastCh.code}: ${esc(lastCh.title)} <span style="opacity:0.78;font-weight:500;white-space:nowrap">· p.${state.lastPage || 3}</span> →</span>
            </button>
            <button class="btn-subtle" data-go="practice">Test Series (20) &amp; PYQ Bank</button>
            <button class="btn-subtle" data-go="plan">Plan &amp; Weightage</button>
            <button class="btn-subtle" data-go="library">Theory PDFs (${DRIVE_DATA.meta.driveFiles || 83})</button>
          </div>
          <div class="hero-meta-strip tabular">
            <span><strong>74</strong> Unified Chapters</span>
            <span><strong>125</strong> Interactive Labs</span>
            <span><strong>8,432</strong> PYQs &amp; practice Qs</span>
            <span><strong>75-Q</strong> Open CBT mock</span>
            <span><strong>${DRIVE_DATA.meta.driveFiles || 83}</strong> Drive PDFs</span>
          </div>
        </div>

        <div class="card readiness-card">
          <div class="readiness-top">
            <div>
              <div class="hero-eyebrow">Marks-Weighted Readiness</div>
              <div class="readiness-pct tabular">${m.overallPct}%</div>
              <div class="readiness-label tabular">${m.masteredCount} mastered · ${m.revisedCount} revised · ${m.readingCount} reading</div>
            </div>
            <div class="ring-wrap">
              <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
                <circle cx="32" cy="32" r="26" fill="none" stroke="var(--track-bg)" stroke-width="6"/>
                <circle cx="32" cy="32" r="26" fill="none" stroke="var(--accent)" stroke-width="6"
                  stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"
                  stroke-linecap="round" transform="rotate(-90 32 32)"/>
              </svg>
              <span class="ring-pct-lbl">${m.overallPct}%</span>
            </div>
          </div>

          <div class="progress-stack">
            ${["A", "B", "C"].map((t) => {
              const obj = m.byTier[t];
              const pct = obj.total ? Math.round((obj.done / obj.total) * 100) : 0;
              const label = t === "A" ? "Tier A · Must-Do (≥1.2 Q/p)" : t === "B" ? "Tier B · High-Yield (0.7–1.1 Q/p)" : "Tier C · Finish Last (<0.7 Q/p)";
              const color = t === "A" ? "var(--tier-a)" : t === "B" ? "var(--tier-b)" : "var(--ink-muted)";
              return `
                <div class="prog-row">
                  <div class="prog-row-head"><span>${label}</span><span class="tabular">${pct}%</span></div>
                  <div class="prog-track"><div class="prog-fill" style="width:${pct}%;background:${color}"></div></div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="readiness-footer">
            <div class="readiness-mini"><strong>74</strong><span>Handbook Chs</span></div>
            <div class="readiness-mini"><strong>8,432</strong><span>PYQ Bank Qs</span></div>
            <div class="readiness-mini"><strong>${liveFcCount}</strong><span>Flashcards</span></div>
          </div>
        </div>
      </div>

      <div class="arch-banner" style="margin:14px 0 6px">
        <div style="min-width:220px;flex:1">
          <div class="hero-eyebrow" style="margin-bottom:2px">NEW · 2026 COMPLETE STEP-BY-STEP SOLUTIONS · 19 SHIFTS</div>
          <div style="font-weight:700;font-size:15px">JEE Main 2026 Solved Papers (Jan + Apr) &amp; Complete Formula Sub-Tab</div>
          <div class="section-sub" style="margin-top:2px"><strong>1,424</strong> zero-split single-column solved cards (ALL 19/19 shifts · Physics, Chemistry &amp; Maths) + <strong>297</strong> KaTeX formulas, <strong>257</strong> traps &amp; 9 Chemistry recall tables.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-primary" id="hubOpenJee2026Btn" type="button">Open 2026 Solved Tab →</button>
          <button class="btn-subtle" id="hubOpenJee2026FormulasBtn" type="button">Every Formula &amp; Trap →</button>
        </div>
      </div>

      <div class="subject-grid" style="margin:12px 0 10px">
        <div class="card subject-card" id="hubOpenLabsFavBtn" role="button" tabindex="0">
          <div class="subject-card-head">
            <h3 style="color:var(--phy)">125 Studio Labs</h3>
            <span class="tabular" style="font-weight:700;font-size:12px;color:var(--phy)">★ 52 Favs</span>
          </div>
          <p class="section-sub" style="margin:4px 0 8px">54 Physics · 32 Chemistry · 39 Maths · 66 Quick Checks · Live formulas, drag &amp; presets.</p>
          <div style="font-size:12px;color:var(--phy);font-weight:600">Launch ★ JEE Favs →</div>
        </div>
        <div class="card subject-card" id="hubOpenChemHqBtn" role="button" tabindex="0">
          <div class="subject-card-head">
            <h3 style="color:var(--chem)">Unified Study (74 Ch.)</h3>
            <span class="tabular" style="font-weight:700;font-size:12px;color:var(--chem)">P · C · M</span>
          </div>
          <p class="section-sub" style="margin:4px 0 8px">All P · C · M notes, formulas, 20 inline Drive SVGs, tables, 125 labs &amp; PDFs in one place!</p>
          <div style="font-size:12px;color:var(--chem);font-weight:600">Open Unified Study →</div>
        </div>
        <div class="card subject-card" id="hubOpenSprintBtn" role="button" tabindex="0">
          <div class="subject-card-head">
            <h3 style="color:var(--math)">120+ Sprint</h3>
            <span class="tabular" style="font-weight:700;font-size:12px;color:var(--math)">Practice</span>
          </div>
          <p class="section-sub" style="margin:4px 0 8px">299 interleaved P·C·M formula &amp; trap blitz cards, mixed PYQ drill &amp; 34-chapter roadmap.</p>
          <div style="font-size:12px;color:var(--math);font-weight:600">Start 120+ Sprint →</div>
        </div>
      </div>

      <div class="section-head">
        <h2 class="section-title">Subject Coverage & Class XI / XII Split</h2>
        <span class="section-sub">Based on 2024–2026 NTA shifts (25 Qs per subject per paper)</span>
      </div>
      <div class="subject-grid">
        ${DATA.subjectSummary.map((s) => {
          const stat = m.bySubject[s.subject];
          const pct = stat.share ? Math.round((stat.done / stat.share) * 100) : 0;
          const color = s.subject === "Physics" ? "var(--phy)" : s.subject === "Chemistry" ? "var(--chem)" : "var(--math)";
          return `
            <div class="card subject-card" data-open-subj="${s.subject}">
              <div class="subject-card-head">
                <h3 style="color:${color}">${s.subject}</h3>
                <span class="tabular" style="font-weight:700;font-size:13px">${pct}% ready</span>
              </div>
              <div class="prog-track"><div class="prog-fill" style="width:${pct}%;background:${color}"></div></div>
              <div class="subject-stat-row tabular">
                <div><span>Class XI Share</span><strong>${s.class11Share}%</strong></div>
                <div><span>Class XII Share</span><strong>${s.class12Share}%</strong></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-muted)">
                <span>${stat.mastered}/${stat.count} handbook ch. mastered</span>
                <span style="color:${color};font-weight:600">Open →</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="two-col">
        <div class="card">
          <div class="section-head" style="margin-top:0">
            <h2 class="section-title">Next High-ROI Chapters</h2>
            <button class="btn-xs" data-go="planner">Full plan →</button>
          </div>
          <div class="roi-list">
            ${nextRoi.map((ch) => `
              <div class="roi-item">
                <div class="roi-item-info">
                  <div class="roi-item-title">${ch.code} · ${esc(ch.title)}</div>
                  <div class="roi-item-meta tabular">
                    <span class="tier-badge tier-${ch.priority}">Tier ${ch.priority}</span>
                    <span>${ch.aggregateShare.toFixed(1)}% share</span>
                    <span>${ch.aggregateQsPerPaper.toFixed(1)} Q/p</span>
                    <span>${ch.pageCount} pages</span>
                  </div>
                </div>
                <button class="btn-subtle" data-open-page="${ch.startPage}">Read</button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card removed-box">
          <div class="section-head" style="margin-top:0">
            <h2 class="section-title">Removed in Official 2027 Syllabus</h2>
            <div style="display:flex;gap:6px">
              <button class="btn-xs" data-go="syllabus">Full Check →</button>
              <button class="btn-xs" id="openWeightagePdfBtn">Weightage PDF</button>
            </div>
          </div>
          <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-secondary)">
            Verified against NTA's official JEE Main 2027 Paper 1 Syllabus (released Oct 24, 2026). All 13 removed Drive PDFs are hidden by default in the Theory Library.
          </p>
          ${Object.entries(DRIVE_DATA.deletions2027 || {}).map(([subj, info]) => `
            <div class="removed-group">
              <strong>${subj}</strong>
              <div class="removed-pills">${(info.removedChapters || []).map((x) => `<span class="removed-pill">${esc(x)}</span>`).join("")}</div>
            </div>
          `).join("")}
        </div>
      </div>

      ${state.recentPages.length ? `
        <div class="section-head">
          <h2 class="section-title">Recently Read</h2>
          <span class="section-sub">Pick up right where you left off</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${state.recentPages.slice(0, 6).map((r) => {
            const ch = chapterById.get(r.chapterId);
            if (!ch) return "";
            return `
              <button class="btn-subtle" data-open-page="${r.page}">
                <span class="status-dot ${getStatus(ch.id)}"></span>
                <span>${ch.code} · ${esc(ch.title)}</span>
                <span class="mono" style="color:var(--ink-muted);font-size:11px">p.${r.page}</span>
              </button>
            `;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;

  document.getElementById("hubResumeBtn").addEventListener("click", () => {
    openInReader(state.lastPage || 3, "handbook");
  });
  document.getElementById("openWeightagePdfBtn").addEventListener("click", () => {
    openInReader(1, "weightage");
  });
  document.getElementById("hubOpenJee2026Btn")?.addEventListener("click", () => {
    solved2026State.subTab = "papers";
    switchView("solved2026");
  });
  document.getElementById("hubOpenJee2026FormulasBtn")?.addEventListener("click", () => {
    solved2026State.subTab = "formulas";
    switchView("solved2026");
  });
  const bindCard = (id, fn) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", fn);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  bindCard("hubOpenLabsFavBtn", () => {
    if (typeof labsExplorerState !== "undefined") {
      labsExplorerState.subject = "all";
      labsExplorerState.filter = "fav";
      labsExplorerState.query = "";
    }
    switchView("labs");
  });
  bindCard("hubOpenChemHqBtn", () => switchView("reader"));
  bindCard("hubOpenSprintBtn", () => { pracState.tab = "sprint"; switchView("practice"); });
  document.getElementById("hubOpenM175Btn")?.addEventListener("click", () => {
    planState.tab = "sprint175";
    switchView("plan");
  });
  document.getElementById("hubOpenBasicsBtn")?.addEventListener("click", () => switchView("basics"));
  document.getElementById("hubStartBasicsDrillBtn")?.addEventListener("click", () => switchView("basics", { startDrill: true }));
  document.getElementById("hubTodayActionBtn")?.addEventListener("click", (e) => {
    const b = e.currentTarget;
    if (b.dataset.m175Fav === "1" && typeof labsExplorerState !== "undefined") {
      labsExplorerState.subject = "all";
      labsExplorerState.filter = "fav";
      labsExplorerState.query = "";
    }
    if (b.dataset.m175Sprint === "1") pracState.tab = "sprint";
    const chId = b.dataset.m175Ch;
    if (chId && chapterById.get(chId)) {
      currentChapterId = chId;
      readerMode = "chapter";
      switchView("reader");
      return;
    }
    switchView(b.dataset.m175Jump || "plan");
  });
  view.querySelectorAll("[data-go]").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.go));
  });
  view.querySelectorAll("[data-open-page]").forEach((b) => {
    b.addEventListener("click", () => openInReader(Number(b.dataset.openPage), "handbook"));
  });
  view.querySelectorAll("[data-open-subj]").forEach((card) => {
    card.addEventListener("click", () => {
      tocSubject = card.dataset.openSubj;
      const first = DATA.chapters.find((c) => c.subject === tocSubject);
      document.querySelectorAll(".toc-subj-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.tocSubj === tocSubject);
      });
      if (first) openInReader(first.startPage, "handbook");
    });
  });
}

// ==================== STUDY GUIDES (93) & VERIFIED UNIT SUMMARIES (54) ====================
let notesTab = "guides"; // "guides" | "units"
let mnFilter = { subject: "Physics", gapOnly: false, q: "" };

const sgState = {
  subj: "all", // "all" | "p" | "c" | "m"
  q: "",
  id: "p_units",
  subtab: "guide", // "guide" | "flash" | "lab"
};
const sgCache = new Map();
let sgPkIndex = null;
const sgPkBufs = new Map();
const sgObjUrls = new Map();
const SG_BR_LABELS = {
  mech: "Mechanics", matter: "Matter & Heat", em: "Electrostatics & EM", opt: "Optics", modern: "Modern Physics",
  phy: "Physical Chemistry", inorg: "Inorganic Chemistry", org: "Organic Chemistry", chem: "Chemistry",
  alg: "Algebra", coord: "Coordinate Geometry", calc: "Calculus", mat: "Matrices & Det", vec: "Vectors & 3D",
};
const SG_SUBJ_NAMES = { p: "Physics", c: "Chemistry", m: "Maths" };

async function sgEnsurePkIndex() {
  if (sgPkIndex) return sgPkIndex;
  const r = await fetch("./bank/st.pk.json");
  if (!r.ok) throw new Error(`bank/st.pk.json HTTP ${r.status}`);
  sgPkIndex = await r.json();
  return sgPkIndex;
}

async function sgGetPackBuf(url) {
  if (sgPkBufs.has(url)) return sgPkBufs.get(url);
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
  sgPkBufs.set(url, p);
  p.catch(() => sgPkBufs.delete(url));
  while (sgPkBufs.size > 4) sgPkBufs.delete(sgPkBufs.keys().next().value);
  return p;
}

async function sgResolveFig(relPath) {
  if (!relPath) return null;
  if (sgObjUrls.has(relPath)) return sgObjUrls.get(relPath);
  const ix = await sgEnsurePkIndex();
  const e = ix?.f?.[relPath];
  if (!e) return null;
  const buf = await sgGetPackBuf(`./study/pk/${ix.packs[e[0]]}`);
  const mime = relPath.endsWith(".svg") ? "image/svg+xml" : relPath.endsWith(".webp") ? "image/webp" : "image/png";
  const url = URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: mime }));
  sgObjUrls.set(relPath, url);
  return url;
}

function sgHydrate(root) {
  if (!root) return;
  // Render KaTeX math spans using bundled KaTeX 0.16.21
  if (window.katex?.render) {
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
  // Lazy decode packed SVG/PNG figures from study/pk/*.bin
  root.querySelectorAll("img[data-sg-fig]").forEach((img) => {
    const rel = img.dataset.sgFig;
    sgResolveFig(rel)
      .then((url) => {
        if (url && document.body.contains(img)) img.src = url;
        else if (!url && img.closest(".sg-fig")) img.closest(".sg-fig").remove();
      })
      .catch(() => { if (img.closest(".sg-fig")) img.closest(".sg-fig").remove(); });
  });
}

function sgRenderFig(fid, figs) {
  const f = figs?.[fid];
  if (!f) return "";
  const isDarkNative = f.dk === 1 || Boolean(f.svg);
  const dk = isDarkNative ? "sg-dk-native" : (f.dk === 0 ? "" : "sg-dk-inv");
  if (f.svg) return `<div class="sg-fig ${dk}">${f.svg}</div>`;
  if (f.f) {
    const rel = String(f.f).replace(/^study\//, "");
    const wStyle = f.w ? `max-width:${Math.min(Math.round(f.w * 1.15), 760)}px` : "";
    const pngCls = isDarkNative ? "sg-dk-png" : "";
    return `<div class="sg-fig ${dk} ${pngCls}"><img data-sg-fig="${esc(rel)}" alt="Diagram ${esc(fid)}" style="${wStyle}" loading="lazy" /></div>`;
  }
  return "";
}

function sgRenderBodyItem(it, figs) {
  if (!it) return "";
  if (typeof it === "string") return `<p class="sg-p">${it}</p>`;
  switch (it.t) {
    case "p": return `<p class="sg-p">${it.h || ""}</p>`;
    case "sub": return `<div class="sg-sub">${it.h || ""}</div>`;
    case "li": return `<ul class="sg-ul"><li>${it.h || ""}</li></ul>`;
    case "fig": return sgRenderFig(it.id, figs);
    case "callout": return `<div class="sg-callout">${it.h || ""}</div>`;
    case "kv": {
      const pairs = [
        ["Spot It", it.spot], ["Reagent", it.reagent], ["Does", it.does], ["Product", it.product],
        ["Condition", it.cond], ["Mechanism", it.mech], ["Trap", it.trap], ["Note", it.note],
      ].filter(([, v]) => v);
      return `<div class="sg-kv">${pairs.map(([k, v]) => `<div><span class="sg-kv-lbl">${k}</span><div>${v}</div></div>`).join("")}</div>`;
    }
    case "table": {
      const rows = Array.isArray(it.rows) ? it.rows : [];
      if (!rows.length) return "";
      return `<div class="sg-table-wrap"><table class="sg-table">${rows.map((r) => `<tr>${(Array.isArray(r) ? r : []).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
    }
    case "panels": {
      const items = Array.isArray(it.items) ? it.items : [];
      return `<div class="sg-panels">${items.map((p) => `
        <div class="sg-panel">
          ${p.h ? `<div style="font-weight:700">${p.h}</div>` : ""}
          ${p.b ? `<div>${p.b}</div>` : ""}
          ${(p.figs || []).map((fid) => sgRenderFig(fid, figs)).join("")}
        </div>
      `).join("")}</div>`;
    }
    default: return it.h ? `<p class="sg-p">${it.h}</p>` : "";
  }
}

function sgRenderBlock(b, figs, patterns) {
  if (!b) return "";
  switch (b.t) {
    case "card": {
      const kind = String(b.k || "concept");
      const kindCls = kind === "trap" ? "k-trap" : kind === "formula" ? "k-formula" : kind === "shortcut" ? "k-shortcut" : kind === "adv" ? "k-adv" : "";
      const items = Array.isArray(b.body) ? b.body : [];
      // Group consecutive li items into a single <ul>
      let bodyHtml = "";
      let liBuf = [];
      const flushLi = () => {
        if (liBuf.length) { bodyHtml += `<ul class="sg-ul">${liBuf.map((x) => `<li>${x}</li>`).join("")}</ul>`; liBuf = []; }
      };
      for (const it of items) {
        if (it && typeof it === "object" && it.t === "li") liBuf.push(it.h || "");
        else { flushLi(); bodyHtml += sgRenderBodyItem(it, figs); }
      }
      flushLi();
      return `
        <div class="sg-card ${kindCls}">
          <div class="sg-card-head">
            <div class="sg-card-title">${b.title || esc(b.plain || "")}</div>
            <span class="sg-kind-pill">${esc(b.label || kind)}</span>
          </div>
          ${bodyHtml}
        </div>
      `;
    }
    case "fig": return sgRenderFig(b.id, figs);
    case "p": return `<p class="sg-p">${b.h || ""}</p>`;
    case "sub": return `<div class="sg-sub">${b.h || ""}</div>`;
    case "li": return `<ul class="sg-ul"><li>${b.h || ""}</li></ul>`;
    case "table": return sgRenderBodyItem(b, figs);
    case "pyqref": {
      const pat = patterns?.[b.code];
      if (!pat) return "";
      return `<div class="sg-callout" style="background:var(--bg-subtle);border-color:var(--border)"><strong>Pattern ${esc(pat.code || b.code)}:</strong> ${esc(pat.title || "")}${pat.n ? ` <span class="mono" style="color:var(--ink-muted)">(${esc(pat.n)} PYQs)</span>` : ""}</div>`;
    }
    case "mcq": {
      const opts = Array.isArray(b.opts) ? b.opts : [];
      return `
        <div class="sg-mcq">
          <div class="sg-card-head">
            <strong>${b.title || "Practice MCQ"}</strong>
            ${b.src ? `<span class="sg-kind-pill">${esc(b.src)}</span>` : ""}
          </div>
          <div class="sg-p">${b.q || ""}</div>
          ${opts.length ? `<div class="sg-mcq-opts">${opts.map((o, i) => `<div class="sg-mcq-opt"><strong>(${String.fromCharCode(65 + i)})</strong> ${o}</div>`).join("")}</div>` : ""}
          <details>
            <summary>Show Answer &amp; Solution</summary>
            <div style="margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12.6px">
              ${b.ans ? `<div><strong>Answer:</strong> ${b.ans}</div>` : ""}
              ${b.idea ? `<div><strong>Key Idea:</strong> ${b.idea}</div>` : ""}
              ${b.sol ? `<div>${b.sol}</div>` : ""}
            </div>
          </details>
        </div>
      `;
    }
    case "solved": {
      const steps = Array.isArray(b.steps) ? b.steps : [];
      return `
        <div class="sg-solved">
          <div class="sg-card-head">
            <strong>${b.title || "Solved Example"}</strong>
            <span class="sg-kind-pill">Solved</span>
          </div>
          <div class="sg-p">${b.q || ""}</div>
          <details>
            <summary>Show Step-by-Step Solution</summary>
            <div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;font-size:12.6px">
              ${steps.length ? `<ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>` : ""}
              ${b.ans ? `<div><strong>Answer:</strong> ${b.ans}</div>` : ""}
            </div>
          </details>
        </div>
      `;
    }
    default: return "";
  }
}

async function sgLoadGuide(id) {
  if (sgCache.has(id)) return sgCache.get(id);
  const r = await fetch(`./study/c/${id}.json`);
  if (!r.ok) throw new Error(`study/c/${id}.json HTTP ${r.status}`);
  const d = await r.json();
  sgCache.set(id, d);
  return d;
}

async function renderInlineStudyGuideInto(mount, guideId, chId) {
  if (!mount || !guideId) return;
  const idxList = Array.isArray(window.STUDY_GUIDES_INDEX) ? window.STUDY_GUIDES_INDEX : [];
  const selMeta = idxList.find((g) => g.id === guideId);
  if (!selMeta) {
    mount.innerHTML = `<div class="empty-state">Guide metadata not found.</div>`;
    return;
  }
  const reqToken = `${chId}:${guideId}:${Date.now()}`;
  mount.dataset.sgReq = reqToken;
  mount.innerHTML = `<div class="empty-state">Loading ${esc(selMeta.t)}…</div>`;
  let data;
  try {
    data = await sgLoadGuide(guideId);
  } catch (err) {
    if (mount.dataset.sgReq === reqToken) {
      mount.innerHTML = `<div class="empty-state">Could not load guide (${esc(err.message)}).</div>`;
    }
    return;
  }
  if (!document.body.contains(mount) || mount.dataset.sgReq !== reqToken) return;

  const hasFlash = (data.flash || []).length > 0;
  const hasLabOrOrders = Boolean(data.lab?.rows?.length || data.orders?.length);
  let subtab = activeGuideSubtabByChapter[chId] || "guide";
  if (subtab === "flash" && !hasFlash) subtab = "guide";
  if (subtab === "lab" && !hasLabOrOrders) subtab = "guide";
  activeGuideSubtabByChapter[chId] = subtab;

  let bodyHtml = "";
  if (subtab === "flash") {
    bodyHtml = `
      <div class="sg-fc-grid">
        ${(data.flash || []).map((f) => `
          <div class="sg-fc" tabindex="0">
            <div>${f.f || ""}</div>
            <div class="sg-fc-hint">Tap to reveal answer</div>
            <div class="sg-fc-back">${f.b || ""}</div>
          </div>
        `).join("")}
      </div>
    `;
  } else if (subtab === "lab") {
    const ordersHtml = (data.orders || []).length ? `
      <div class="sg-sec-card">
        <div class="sg-sec-head"><h3 class="sg-sec-title">Key Rankings &amp; Orders</h3></div>
        ${(data.orders || []).map((o) => `
          <div class="sg-card">
            <div class="sg-card-title">${esc(o.t || "Order")}</div>
            <div style="font-size:13px">${(o.items || []).map((x) => `<span class="chip" style="display:inline-flex;margin:2px">${x}</span>`).join(" &lt; ")}</div>
          </div>
        `).join("")}
      </div>
    ` : "";
    const labHtml = data.lab?.rows?.length ? `
      <div class="sg-sec-card">
        <div class="sg-sec-head"><h3 class="sg-sec-title">Lab &amp; Identification Tests</h3></div>
        <div class="sg-table-wrap">
          <table class="sg-table">
            <tr><th>Compound</th>${(data.lab.tests || []).map(([, lbl]) => `<th>${esc(lbl)}</th>`).join("")}<th>Why</th></tr>
            ${data.lab.rows.map((row) => `
              <tr>
                <td><strong>${esc(row.n || "")}</strong></td>
                ${(data.lab.tests || []).map(([k]) => `<td style="text-align:center">${row.r?.[k] ? `<span style="color:var(--ok);font-weight:700">✓</span>` : `<span style="color:var(--ink-muted)">—</span>`}</td>`).join("")}
                <td>${row.why || ""}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      </div>
    ` : "";
    bodyHtml = ordersHtml + labHtml;
  } else {
    bodyHtml = (data.sections || []).map((sec) => {
      const blocks = Array.isArray(sec.blocks) ? sec.blocks : [];
      let secHtml = "";
      let liBuf = [];
      const flush = () => {
        if (liBuf.length) { secHtml += `<ul class="sg-ul">${liBuf.map((x) => `<li>${x}</li>`).join("")}</ul>`; liBuf = []; }
      };
      for (const b of blocks) {
        if (b?.t === "li") liBuf.push(b.h || "");
        else { flush(); secHtml += sgRenderBlock(b, data.figs, data.patterns); }
      }
      flush();
      return `
        <section class="sg-sec-card" id="sg-sec-${esc(sec.id)}">
          <div class="sg-sec-head">
            ${sec.num ? `<span class="sg-sec-num">§${esc(sec.num)}</span>` : ""}
            <h3 class="sg-sec-title">${sec.title || esc(sec.plain || "")}</h3>
            ${sec.adv ? `<span class="sg-kind-pill" style="background:var(--tier-b-bg);color:var(--tier-b)">JEE Adv</span>` : ""}
          </div>
          ${secHtml}
        </section>
      `;
    }).join("");
  }

  mount.innerHTML = `
    <div class="sg-hero">
      <div class="sg-hero-top">
        <div style="min-width:0">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="sg-kind-pill">${(data.sections || []).length} Sections</span>
            ${selMeta.figs ? `<span class="sg-kind-pill">${selMeta.figs} Diagrams</span>` : ""}
            ${hasFlash ? `<span class="sg-kind-pill">${data.flash.length} Flashcards</span>` : ""}
          </div>
          <h3 class="sg-title" style="font-size:17px">${esc(data.title || selMeta.t)}</h3>
          ${data.hero?.blurb ? `<p class="sg-blurb">${data.hero.blurb}</p>` : ""}
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          ${selMeta.ch?.length ? `<button class="btn-primary" style="padding:6px 12px;font-size:12px" data-sg-inline-pyq="1">Practice PYQs →</button>` : ""}
          ${selMeta.id === "ald" ? `<a class="btn-subtle" style="padding:6px 11px;font-size:12px" href="./study/pdf/ald.pdf" target="_blank" rel="noopener">PDF ↗</a>` : ""}
        </div>
      </div>

      ${(hasFlash || hasLabOrOrders) ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="chip ${subtab === "guide" ? "active" : ""}" data-sg-itab="guide">Illustrated Guide</button>
          ${hasFlash ? `<button class="chip ${subtab === "flash" ? "active" : ""}" data-sg-itab="flash">Flashcards (${data.flash.length})</button>` : ""}
          ${hasLabOrOrders ? `<button class="chip ${subtab === "lab" ? "active" : ""}" data-sg-itab="lab">Orders &amp; Lab Tests</button>` : ""}
        </div>
      ` : ""}

      ${subtab === "guide" && (data.sections || []).length > 1 ? `
        <div class="sg-sec-nav">
          ${(data.sections || []).map((sec) => `<button class="btn-xs" data-sg-ijump="sg-sec-${esc(sec.id)}">${sec.num ? `§${esc(sec.num)} ` : ""}${esc((sec.plain || sec.title || "").slice(0, 26))}</button>`).join("")}
        </div>
      ` : ""}
    </div>
    ${bodyHtml}
  `;

  sgHydrate(mount);

  mount.querySelectorAll("[data-sg-itab]").forEach((b) => b.addEventListener("click", () => {
    activeGuideSubtabByChapter[chId] = b.dataset.sgItab;
    renderInlineStudyGuideInto(mount, guideId, chId);
  }));
  mount.querySelectorAll("[data-sg-ijump]").forEach((b) => b.addEventListener("click", () => {
    document.getElementById(b.dataset.sgIjump)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  mount.querySelectorAll(".sg-fc").forEach((c) => {
    const toggle = () => c.classList.toggle("flipped");
    c.addEventListener("click", toggle);
    c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });
  mount.querySelector("[data-sg-inline-pyq]")?.addEventListener("click", () => {
    // Cap chapter index to trimmed 2027 banks (P: 0..23, C: 0..25, M: 0..27)
    const maxCh = selMeta.s === "p" ? 23 : selMeta.s === "c" ? 25 : 27;
    const validCh = selMeta.ch.find((c) => c <= maxCh) ?? 0;
    qbState.subj = selMeta.s;
    qbState.ch = validCh;
    qbState.idx = 0;
    pracState.tab = "pyqbank";
    switchView("practice");
  });
}

async function renderStudyGuidesInto(mount) {
  if (!mount) return;
  const idxList = Array.isArray(window.STUDY_GUIDES_INDEX) ? window.STUDY_GUIDES_INDEX : [];
  if (!idxList.length) {
    mount.innerHTML = `<div class="card empty-state">Study Guides index not loaded.</div>`;
    return;
  }
  const qLower = sgState.q.trim().toLowerCase();
  const filtered = idxList.filter((g) => {
    if (sgState.subj !== "all" && g.s !== sgState.subj) return false;
    if (qLower && !`${g.t} ${g.sh} ${g.b} ${SG_BR_LABELS[g.br] || ""}`.toLowerCase().includes(qLower)) return false;
    return true;
  });
  const selMeta = idxList.find((g) => g.id === sgState.id) || filtered[0] || idxList[0];
  sgState.id = selMeta.id;

  // Group sidebar list by branch
  let sideHtml = "";
  let lastGroup = "";
  for (const g of filtered) {
    const grp = `${SG_SUBJ_NAMES[g.s]} · ${SG_BR_LABELS[g.br] || g.br}`;
    if (grp !== lastGroup) {
      sideHtml += `<div class="sg-br-label">${esc(grp)}</div>`;
      lastGroup = grp;
    }
    sideHtml += `
      <button class="sg-item ${g.id === sgState.id ? "active" : ""}" data-sg-pick="${g.id}">
        <div class="sg-item-top">
          <span class="sg-item-title">${g.num ? esc(g.num) + ". " : ""}${esc(g.t)}</span>
        </div>
        <span class="sg-item-meta">${g.secs} secs${g.figs ? ` · ${g.figs} figs` : ""}${g.fc ? ` · ${g.fc} cards` : ""}</span>
      </button>
    `;
  }

  mount.innerHTML = `
    <div class="sg-shell">
      <aside class="sg-side" aria-label="Study guides list">
        <div class="sg-side-head">
          <div class="sg-subj-tabs">
            ${[["all", "All"], ["p", "Phy"], ["c", "Chem"], ["m", "Math"]].map(([k, l]) => `
              <button class="sg-subj-btn ${sgState.subj === k ? "active" : ""}" data-sg-subj="${k}">${l}</button>
            `).join("")}
          </div>
          <input type="search" class="sg-search" id="sgSearchIn" placeholder="Filter 93 guides…" value="${esc(sgState.q)}" />
        </div>
        <div class="sg-list">${sideHtml || `<div class="empty-state" style="padding:18px 8px;font-size:12px">No guides match.</div>`}</div>
      </aside>
      <div class="sg-main" id="sgMain">
        <div class="card empty-state">Loading ${esc(selMeta.t)}…</div>
      </div>
    </div>
  `;

  mount.querySelectorAll("[data-sg-subj]").forEach((b) => b.addEventListener("click", () => {
    sgState.subj = b.dataset.sgSubj;
    renderStudyGuidesInto(mount);
  }));
  mount.querySelectorAll("[data-sg-pick]").forEach((b) => b.addEventListener("click", () => {
    sgState.id = b.dataset.sgPick;
    sgState.subtab = "guide";
    renderStudyGuidesInto(mount);
  }));
  document.getElementById("sgSearchIn")?.addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    sgState.q = e.target.value;
    renderStudyGuidesInto(mount);
    const inp = document.getElementById("sgSearchIn");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });

  const mainEl = document.getElementById("sgMain");
  let data;
  try {
    data = await sgLoadGuide(selMeta.id);
  } catch (err) {
    if (mainEl) mainEl.innerHTML = `<div class="card empty-state">Could not load guide (${esc(err.message)}).</div>`;
    return;
  }
  if (!document.body.contains(mainEl) || sgState.id !== selMeta.id) return;

  const hasFlash = (data.flash || []).length > 0;
  const hasLabOrOrders = Boolean(data.lab?.rows?.length || data.orders?.length);
  if (sgState.subtab === "flash" && !hasFlash) sgState.subtab = "guide";
  if (sgState.subtab === "lab" && !hasLabOrOrders) sgState.subtab = "guide";

  let bodyHtml = "";
  if (sgState.subtab === "flash") {
    bodyHtml = `
      <div class="sg-fc-grid">
        ${(data.flash || []).map((f) => `
          <div class="sg-fc" tabindex="0">
            <div>${f.f || ""}</div>
            <div class="sg-fc-hint">Tap to reveal answer</div>
            <div class="sg-fc-back">${f.b || ""}</div>
          </div>
        `).join("")}
      </div>
    `;
  } else if (sgState.subtab === "lab") {
    const ordersHtml = (data.orders || []).length ? `
      <div class="sg-sec-card">
        <div class="sg-sec-head"><h3 class="sg-sec-title">Key Rankings &amp; Orders</h3></div>
        ${(data.orders || []).map((o) => `
          <div class="sg-card">
            <div class="sg-card-title">${esc(o.t || "Order")}</div>
            <div style="font-size:13px">${(o.items || []).map((x) => `<span class="chip" style="display:inline-flex;margin:2px">${x}</span>`).join(" &lt; ")}</div>
          </div>
        `).join("")}
      </div>
    ` : "";
    const labHtml = data.lab?.rows?.length ? `
      <div class="sg-sec-card">
        <div class="sg-sec-head"><h3 class="sg-sec-title">Lab &amp; Identification Tests</h3></div>
        <div class="sg-table-wrap">
          <table class="sg-table">
            <tr><th>Compound</th>${(data.lab.tests || []).map(([, lbl]) => `<th>${esc(lbl)}</th>`).join("")}<th>Why</th></tr>
            ${data.lab.rows.map((row) => `
              <tr>
                <td><strong>${esc(row.n || "")}</strong></td>
                ${(data.lab.tests || []).map(([k]) => `<td style="text-align:center">${row.r?.[k] ? `<span style="color:var(--ok);font-weight:700">✓</span>` : `<span style="color:var(--ink-muted)">—</span>`}</td>`).join("")}
                <td>${row.why || ""}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      </div>
    ` : "";
    bodyHtml = ordersHtml + labHtml;
  } else {
    bodyHtml = (data.sections || []).map((sec) => {
      const blocks = Array.isArray(sec.blocks) ? sec.blocks : [];
      let secHtml = "";
      let liBuf = [];
      const flush = () => {
        if (liBuf.length) { secHtml += `<ul class="sg-ul">${liBuf.map((x) => `<li>${x}</li>`).join("")}</ul>`; liBuf = []; }
      };
      for (const b of blocks) {
        if (b?.t === "li") liBuf.push(b.h || "");
        else { flush(); secHtml += sgRenderBlock(b, data.figs, data.patterns); }
      }
      flush();
      return `
        <section class="sg-sec-card" id="sg-sec-${esc(sec.id)}">
          <div class="sg-sec-head">
            ${sec.num ? `<span class="sg-sec-num">§${esc(sec.num)}</span>` : ""}
            <h3 class="sg-sec-title">${sec.title || esc(sec.plain || "")}</h3>
            ${sec.adv ? `<span class="sg-kind-pill" style="background:var(--tier-b-bg);color:var(--tier-b)">JEE Adv</span>` : ""}
          </div>
          ${secHtml}
        </section>
      `;
    }).join("");
  }

  mainEl.innerHTML = `
    <div class="sg-hero">
      <div class="sg-hero-top">
        <div style="min-width:0">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="subj-tag subj-${selMeta.s === "p" ? "Physics" : selMeta.s === "c" ? "Chemistry" : "Mathematics"}">${SG_SUBJ_NAMES[selMeta.s]} · ${esc(SG_BR_LABELS[selMeta.br] || selMeta.br)}</span>
            <span class="sg-kind-pill">${(data.sections || []).length} Sections</span>
            ${selMeta.figs ? `<span class="sg-kind-pill">${selMeta.figs} Diagrams</span>` : ""}
          </div>
          <h2 class="sg-title">${esc(data.title || selMeta.t)}</h2>
          ${data.hero?.blurb ? `<p class="sg-blurb">${data.hero.blurb}</p>` : ""}
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          ${selMeta.ch?.length ? `<button class="btn-primary" style="padding:6px 12px;font-size:12px" id="sgPracticePyqBtn">Practice PYQs →</button>` : ""}
          ${selMeta.id === "ald" ? `<a class="btn-subtle" style="padding:6px 11px;font-size:12px" href="./study/pdf/ald.pdf" target="_blank" rel="noopener">PDF ↗</a>` : ""}
        </div>
      </div>

      ${(hasFlash || hasLabOrOrders) ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="chip ${sgState.subtab === "guide" ? "active" : ""}" data-sg-tab="guide">Illustrated Guide</button>
          ${hasFlash ? `<button class="chip ${sgState.subtab === "flash" ? "active" : ""}" data-sg-tab="flash">Flashcards (${data.flash.length})</button>` : ""}
          ${hasLabOrOrders ? `<button class="chip ${sgState.subtab === "lab" ? "active" : ""}" data-sg-tab="lab">Orders &amp; Lab Tests</button>` : ""}
        </div>
      ` : ""}

      ${sgState.subtab === "guide" && (data.sections || []).length > 1 ? `
        <div class="sg-sec-nav">
          ${(data.sections || []).map((sec) => `<button class="btn-xs" data-sg-jump="sg-sec-${esc(sec.id)}">${sec.num ? `§${esc(sec.num)} ` : ""}${esc((sec.plain || sec.title || "").slice(0, 26))}</button>`).join("")}
        </div>
      ` : ""}
    </div>
    ${bodyHtml}
  `;

  sgHydrate(mainEl);

  mainEl.querySelectorAll("[data-sg-tab]").forEach((b) => b.addEventListener("click", () => {
    sgState.subtab = b.dataset.sgTab;
    renderStudyGuidesInto(mount);
  }));
  mainEl.querySelectorAll("[data-sg-jump]").forEach((b) => b.addEventListener("click", () => {
    document.getElementById(b.dataset.sgJump)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  mainEl.querySelectorAll(".sg-fc").forEach((c) => {
    const toggle = () => c.classList.toggle("flipped");
    c.addEventListener("click", toggle);
    c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });
  document.getElementById("sgPracticePyqBtn")?.addEventListener("click", () => {
    qbState.subj = selMeta.s;
    qbState.ch = selMeta.ch[0];
    qbState.idx = 0;
    pracState.tab = "pyqbank";
    switchView("practice");
  });
}

function renderMasterNotes() {
  const view = document.getElementById("view-notes");
  const guidesCount = (window.STUDY_GUIDES_INDEX || []).length;
  const switcherHtml = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px">
      <div>
        <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif)">${notesTab === "guides" ? `Illustrated Study Guides (${guidesCount})` : "Formula &amp; Concept Notes (54 Verified Units)"}</h1>
        <div class="section-sub">${notesTab === "guides" ? "93 visual chapter guides with diagrams, reaction charts, traps, shortcuts, solved examples, MCQs &amp; flashcards" : "100% original, accuracy-checked summaries aligned to the official Oct 24, 2026 NTA JEE Main 2027 syllabus"}</div>
      </div>
      <div class="plan-subnav" style="margin-bottom:0" role="tablist">
        <button class="plan-subtab ${notesTab === "guides" ? "active" : ""}" data-notes-tab="guides">Study Guides (${guidesCount})</button>
        <button class="plan-subtab ${notesTab === "units" ? "active" : ""}" data-notes-tab="units">54 Unit Summaries</button>
      </div>
    </div>
  `;

  if (notesTab === "guides") {
    view.innerHTML = `<div class="page-wrap" style="max-width:1320px">${switcherHtml}<div id="sgMount"></div></div>`;
    view.querySelectorAll("[data-notes-tab]").forEach((b) => b.addEventListener("click", () => {
      notesTab = b.dataset.notesTab;
      renderMasterNotes();
    }));
    renderStudyGuidesInto(document.getElementById("sgMount"));
    return;
  }

  const allUnits = MASTER_NOTES.units || [];
  const qLower = mnFilter.q.trim().toLowerCase();

  const filtered = allUnits.filter((u) => {
    if (mnFilter.gapOnly && !u.gapFilled) return false;
    if (!mnFilter.gapOnly && mnFilter.subject !== "All" && u.subject !== mnFilter.subject) return false;
    if (qLower) {
      const text = `${u.subject} Unit ${u.unit} ${u.title} ${u.meta} ${u.bullets.map((b) => b.html + " " + b.sub.join(" ")).join(" ")} ${u.accuracyCheck} ${u.guardrail}`
        .replace(/<[^>]+>/g, " ")
        .toLowerCase();
      if (!text.includes(qLower)) return false;
    }
    return true;
  });

  const countBy = (s) => allUnits.filter((u) => u.subject === s).length;
  const gapCount = allUnits.filter((u) => u.gapFilled).length;

  view.innerHTML = `
    <div class="page-wrap">
      ${switcherHtml}

      <div class="toolbar-row">
        <div class="filter-group">
          ${["Physics", "Chemistry", "Mathematics", "All"].map((s) => `
            <button class="chip ${!mnFilter.gapOnly && mnFilter.subject === s ? "active" : ""}" data-mn-subj="${s}">
              ${s === "All" ? `All (${allUnits.length})` : `${s} (${countBy(s)})`}
            </button>
          `).join("")}
          <button class="chip ${mnFilter.gapOnly ? "active" : ""}" data-mn-gap="1">Drive Gap-Filled (${gapCount})</button>
        </div>
        <input type="search" id="mnSearchInput" class="search-input" placeholder="Search formulas, laws, tests, units…" value="${esc(mnFilter.q)}" />
      </div>

      ${filtered.length ? `
        <div class="notes-list">
          ${filtered.map((u) => `
            <article class="mn-card" id="mn-${u.subject}-${u.unit}">
              <div class="mn-head">
                <div>
                  <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
                    <span class="subj-tag subj-${u.subject}">${u.subject} · Unit ${u.unit}</span>
                    ${u.gapFilled ? `<span class="sy-badge sy-partial">Drive Gap Filled</span>` : ""}
                    <span class="sy-badge sy-active">Verified ✓</span>
                  </div>
                  <h2 class="mn-title">${esc(u.title)}</h2>
                  ${u.meta ? `<div class="mn-meta">${esc(u.meta)}</div>` : ""}
                </div>
                ${u.startPage ? `<button class="btn-subtle" data-mn-jump="${u.startPage}">Open ${u.handbookId} · p.${u.startPage} →</button>` : ""}
              </div>

              <ul class="mn-list">
                ${u.bullets.map((b) => `
                  <li>
                    ${b.html}
                    ${b.sub?.length ? `<ul>${b.sub.map((sb) => `<li>${sb}</li>`).join("")}</ul>` : ""}
                  </li>
                `).join("")}
              </ul>

              ${u.guardrail ? `<div class="mn-guard"><strong>2027 Guardrail:</strong> ${u.guardrail}</div>` : ""}
              ${u.accuracyCheck ? `<div class="mn-check"><strong>Accuracy Check ✓:</strong> ${u.accuracyCheck}</div>` : ""}
            </article>
          `).join("")}
        </div>
      ` : `<div class="card empty-state">No unit notes match “${esc(mnFilter.q)}”.</div>`}
    </div>
  `;

  view.querySelectorAll("[data-notes-tab]").forEach((b) => b.addEventListener("click", () => {
    notesTab = b.dataset.notesTab;
    renderMasterNotes();
  }));
  view.querySelectorAll("[data-mn-subj]").forEach((b) => {
    b.addEventListener("click", () => {
      mnFilter.gapOnly = false;
      mnFilter.subject = b.dataset.mnSubj;
      renderMasterNotes();
    });
  });
  view.querySelectorAll("[data-mn-gap]").forEach((b) => {
    b.addEventListener("click", () => {
      mnFilter.gapOnly = !mnFilter.gapOnly;
      renderMasterNotes();
    });
  });
  view.querySelectorAll("[data-mn-jump]").forEach((b) => {
    b.addEventListener("click", () => openInReader(Number(b.dataset.mnJump), "handbook"));
  });
  document.getElementById("mnSearchInput").addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    mnFilter.q = e.target.value;
    renderMasterNotes();
    const inp = document.getElementById("mnSearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
}

// ==================== THEORY LIBRARY (GOOGLE DRIVE · 2027-ALIGNED) ====================
let libFilter = { folder: "all", status: "2027", q: "" };

function renderLibrary() {
  const view = document.getElementById("view-library");
  const folders = DRIVE_DATA.folders || [];
  const counts = DRIVE_DATA.meta?.statusCounts || { active: 0, partial: 0, removed: 0 };
  const allFiles = [];
  for (const f of folders) {
    for (const file of f.files) {
      allFiles.push({ ...file, folderId: f.id, folderLabel: f.label, subject: f.subject });
    }
  }

  const qLower = libFilter.q.trim().toLowerCase();
  const filtered = allFiles.filter((f) => {
    if (libFilter.folder !== "all" && f.folderId !== libFilter.folder) return false;
    if (libFilter.status === "2027" && f.status === "removed") return false;
    if (["active", "partial", "removed"].includes(libFilter.status) && f.status !== libFilter.status) return false;
    if (qLower) {
      const ch = chapterById.get(f.handbookId);
      const hay = `${f.name} ${f.note} ${f.folderLabel} ${f.handbookId} ${ch?.title || ""}`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  const activeFolderObj = folders.find((f) => f.id === libFilter.folder);
  const kbHooks = {
    openChapterById: (cid) => {
      const target = chapterById.get(cid);
      if (target) openInReader(target.startPage, "handbook");
    },
  };
  if (window.JEE_KB && window.JEE_KB.getRepoMode() !== "curated") {
    window.JEE_KB.renderRepositoryViewInto(view, allFiles.length, renderLibrary, kbHooks);
    return;
  }

  view.innerHTML = `
    <div class="page-wrap">
      <div class="section-head" style="margin-top:0">
        <div>
          <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif)">Theory Library (${allFiles.length} Active 2027 PDFs)</h1>
          <div class="section-sub">Strictly JEE Main 2027-relevant PDFs across all 5 Drive folders (13 deleted-syllabus PDFs removed) · Full repository available below</div>
        </div>
        ${activeFolderObj ? `<a class="btn-subtle" href="${esc(activeFolderObj.url)}" target="_blank" rel="noopener">Open ${esc(activeFolderObj.label)} Folder ↗</a>` : `<button class="btn-subtle" data-go="syllabus">Official 2027 Syllabus →</button>`}
      </div>
      <div id="kbRepoModeHost"></div>

      ${window.JEE_5YR_ARCHIVE ? `
        <div class="arch-banner">
          <div style="min-width:220px;flex:1">
            <div class="hero-eyebrow" style="margin-bottom:2px">5-YEAR COMPLETE ARCHIVE · 2022–2026 · 104 SHIFTS</div>
            <div style="font-weight:700;font-size:15px">JEE Main Master Compendium (30p) &amp; Complete 5-Year Drive Folder</div>
            <div class="section-sub" style="margin-top:2px">${window.JEE_5YR_ARCHIVE.meta.archiveFiles} organized PDFs &amp; datasets (${window.JEE_5YR_ARCHIVE.meta.archiveSizeMb} MB): 3 PYQ books, 8 NTA final keys, 104 shift papers, and 58-shift post-cut weightage audit.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-primary" data-go="solved2026">Open 2026 Solved (19 Shifts) →</button>
            <a class="btn-subtle" href="${esc(window.JEE_5YR_ARCHIVE.meta.masterPdfUrl)}" target="_blank" rel="noopener" style="text-decoration:none">30p Master PDF ↗</a>
            <a class="btn-subtle" href="${esc(window.JEE_5YR_ARCHIVE.meta.archiveRootUrl)}" target="_blank" rel="noopener" style="text-decoration:none">Drive Archive (210) ↗</a>
            <button class="btn-subtle" data-go="weightage">58-Shift Insights →</button>
          </div>
        </div>
      ` : ""}

      <div class="lib-folder-grid">
        <button class="lib-folder-card ${libFilter.folder === "all" ? "active" : ""}" data-lib-folder="all">
          <div class="lib-folder-name">All 5 Folders</div>
          <div class="lib-folder-meta tabular">${allFiles.length} active PDFs</div>
        </button>
        ${folders.map((f) => `
          <button class="lib-folder-card ${libFilter.folder === f.id ? "active" : ""}" data-lib-folder="${f.id}">
            <div class="lib-folder-name">${esc(f.label)}</div>
            <div class="lib-folder-meta tabular">${f.count} PDFs (2027 only)</div>
          </button>
        `).join("")}
      </div>

      <div class="toolbar-row">
        <div class="filter-group">
          <button class="chip ${libFilter.status === "2027" || libFilter.status === "all" ? "active" : ""}" data-lib-st="2027">All Active (${allFiles.length})</button>
          <button class="chip ${libFilter.status === "active" ? "active" : ""}" data-lib-st="active">Full Match (${counts.active})</button>
          <button class="chip ${libFilter.status === "partial" ? "active" : ""}" data-lib-st="partial">Partial — Skip Subtopics (${counts.partial})</button>
        </div>
        <input type="search" id="libSearchInput" class="search-input" placeholder="Search PDF, topic, chapter…" value="${esc(libFilter.q)}" />
      </div>

      ${filtered.length ? `
        <div class="lib-grid">
          ${filtered.map((f) => {
            const ch = chapterById.get(f.handbookId);
            const badgeCls = f.status === "active" ? "sy-active" : f.status === "partial" ? "sy-partial" : "sy-removed";
            const badgeLbl = f.status === "active" ? "2027 OK" : f.status === "partial" ? "Partial" : "Removed";
            return `
              <div class="lib-card ${f.status === "removed" ? "removed" : ""}">
                <div class="lib-card-top">
                  <div class="lib-filename">${esc(f.name)}</div>
                  <span class="sy-badge ${badgeCls}">${badgeLbl}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--ink-muted)">
                  <span class="subj-tag subj-${f.subject}">${esc(f.folderLabel)}</span>
                  ${f.ntaUnit ? `<span class="mono">Unit ${f.ntaUnit}</span>` : ""}
                  <span class="mono">${esc(f.size)}</span>
                </div>
                <div class="lib-note">${esc(f.note)}</div>
                <div class="lib-card-foot">
                  ${ch ? `<button class="btn-xs" data-lib-jump="${ch.startPage}">${ch.code} · Handbook p.${ch.startPage} →</button>` : `<span></span>`}
                  <a class="btn-subtle" style="padding:4px 9px;font-size:11.5px;text-decoration:none" href="${esc(f.url)}" target="_blank" rel="noopener">Open PDF ↗</a>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : `<div class="card empty-state">No theory PDFs match this filter.</div>`}
    </div>
  `;

  view.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.go)));
  view.querySelectorAll("[data-lib-folder]").forEach((b) => b.addEventListener("click", () => { libFilter.folder = b.dataset.libFolder; renderLibrary(); }));
  view.querySelectorAll("[data-lib-st]").forEach((b) => b.addEventListener("click", () => { libFilter.status = b.dataset.libSt; renderLibrary(); }));
  view.querySelectorAll("[data-lib-jump]").forEach((b) => b.addEventListener("click", () => openInReader(Number(b.dataset.libJump), "handbook")));
  document.getElementById("libSearchInput").addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    libFilter.q = e.target.value;
    renderLibrary();
    const inp = document.getElementById("libSearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
  ensureKB((KB) => {
    const host = document.getElementById("kbRepoModeHost");
    if (!host || !KB?.renderRepoModeBar) return;
    KB.ensureSummary().then((summary) => {
      if (!host.isConnected) return;
      host.innerHTML = KB.renderRepoModeBar(allFiles.length, summary);
      KB.bindRepoModeBar(host, renderLibrary);
    });
  });
}

// ==================== OFFICIAL NTA 2027 SYLLABUS VIEW ====================
// ==================== UNIFIED PLAN VIEW (WEIGHTAGE + SYLLABUS + ROI PLANNER) ====================
const mnBySubjUnit = new Map();
for (const u of (MASTER_NOTES.units || [])) {
  mnBySubjUnit.set(`${u.subject}:${u.unit}`, u);
}

const planState = {
  tab: "roadmap", // "roadmap" | "weightage" | "syllabus" | "schedule"
  subject: "All",
  q: "",
};
let syFilter = { subject: "Physics", q: "" };
let wFilter = { subject: "All", tier: "All", cls: "All", q: "", sort: "sharePct", dir: "desc" };

function getSkipAlertsForChapter(ch) {
  if (!ch) return [];
  const out = [];
  for (let p = ch.startPage; p <= ch.endPage; p++) {
    const al = DATA.meta?.skipPageAlerts?.[String(p)];
    if (al) out.push({ p, al });
  }
  return out;
}

function getPlanQueue() {
  const tiers = state.plannerTier === "A" ? ["A"] : state.plannerTier === "AB" ? ["A", "B"] : ["A", "B", "C"];
  const queue = DATA.chapters.filter((c) => !c.isToolkit && tiers.includes(c.priority));
  if (state.plannerSort === "roi") queue.sort((a, b) => b.roiPerPage - a.roiPerPage);
  else if (state.plannerSort === "weight") queue.sort((a, b) => b.aggregateShare - a.aggregateShare);
  else queue.sort((a, b) => (b.q2026 - b.q2025) - (a.q2026 - a.q2025));
  return queue;
}

function computeMarksReadiness() {
  const activeChs = DATA.chapters.filter((c) => !c.isToolkit);
  const totalShare = activeChs.reduce((s, c) => s + (c.aggregateShare || 0), 0) || 1;
  let weighted = 0, mastered = 0, revised = 0, reading = 0;
  for (const c of activeChs) {
    const st = getStatus(c.id);
    if (st === "mastered") mastered++;
    else if (st === "revised") revised++;
    else if (st === "reading") reading++;
    weighted += (c.aggregateShare || 0) * (STATUS_WEIGHT[st] || 0);
  }
  return {
    pct: Math.round((weighted / totalShare) * 100),
    mastered,
    revised,
    reading,
    total: activeChs.length,
  };
}

function renderPlan() {
  const view = document.getElementById("view-plan");
  if (!view) return;

  const queue = getPlanQueue();
  const remaining = queue.filter((c) => getStatus(c.id) !== "mastered");
  const remPages = remaining.reduce((s, c) => s + c.pageCount, 0);
  const pagesPerDay = Math.ceil(remPages / Math.max(1, state.plannerDays));
  const coveredShare = queue.reduce((s, c) => s + c.aggregateShare, 0);
  const readiness = computeMarksReadiness();
  const countdown = getCountdownParts();
  const allUnits = DRIVE_DATA.units || {};
  const totalUnits = ["Physics", "Chemistry", "Mathematics"].reduce((s, k) => s + (allUnits[k]?.length || 0), 0);

  // Assign phase numbers (1, 2, 3) based on position among remaining queue
  const phaseByChId = new Map();
  const cut1 = Math.ceil(remaining.length * 0.4);
  const cut2 = Math.ceil(remaining.length * 0.75);
  remaining.forEach((c, i) => {
    phaseByChId.set(c.id, i < cut1 ? 1 : i < cut2 ? 2 : 3);
  });

  const phases = [
    { num: 1, title: "Phase 1 · High-Yield Core (First 40%)", items: remaining.slice(0, cut1) },
    { num: 2, title: "Phase 2 · Momentum Builder (Next 35%)", items: remaining.slice(cut1, cut2) },
    { num: 3, title: "Phase 3 · Final Coverage (Last 25%)", items: remaining.slice(cut2) },
  ];

  // Build sub-tab content
  let bodyHtml = "";

  if (planState.tab === "sprint175") {
    bodyHtml = window.JEE_M175
      ? window.JEE_M175.renderTabHtml(state.mockLogs, countdown.days)
      : `<div class="card empty-state">Mission 175+ module loading…</div>`;
  } else if (planState.tab === "gaps") {
    bodyHtml = `<div id="kbGapsMount"></div>`;
  } else if (planState.tab === "roadmap") {
    const qLower = planState.q.trim().toLowerCase();
    const rows = queue.filter((ch) => {
      if (planState.subject !== "All" && ch.subject !== planState.subject) return false;
      if (qLower) {
        const alertsText = getSkipAlertsForChapter(ch).map((x) => x.al).join(" ");
        const hay = `${ch.code} ${ch.title} ${ch.subject} ${alertsText}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
    const maxBar = Math.max(1, ...rows.map((r) => Math.max(r.q2024 || 0, r.q2025 || 0, r.q2026 || 0)));

    bodyHtml = `
      <div class="card planner-controls">
        <div class="control-field">
          <label for="plannerDaysInput">Days until exam: <strong class="tabular">${state.plannerDays} days</strong></label>
          <input type="range" id="plannerDaysInput" min="7" max="180" value="${state.plannerDays}" />
        </div>
        <div class="control-field">
          <label for="plannerTierSelect">Target priority scope</label>
          <select id="plannerTierSelect">
            <option value="A" ${state.plannerTier === "A" ? "selected" : ""}>Tier A only (Must-do core)</option>
            <option value="AB" ${state.plannerTier === "AB" ? "selected" : ""}>Tier A + B (Recommended high-yield)</option>
            <option value="ABC" ${state.plannerTier === "ABC" ? "selected" : ""}>Full Active Syllabus (A + B + C)</option>
          </select>
        </div>
        <div class="control-field">
          <label for="plannerSortSelect">Sequence chapters by</label>
          <select id="plannerSortSelect">
            <option value="roi" ${state.plannerSort === "roi" ? "selected" : ""}>Best ROI (Share % ÷ Pages)</option>
            <option value="weight" ${state.plannerSort === "weight" ? "selected" : ""}>Highest Total Weightage</option>
            <option value="trend" ${state.plannerSort === "trend" ? "selected" : ""}>Fastest Rising (2025 → 2026)</option>
          </select>
        </div>
      </div>

      <div class="toolbar-row">
        <div class="filter-group">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) => `
            <button class="chip ${planState.subject === s ? "active" : ""}" data-pl-subj="${s}">${s}</button>
          `).join("")}
        </div>
        <input type="search" id="plSearchInput" class="search-input" placeholder="Search chapters or topics…" value="${esc(planState.q)}" />
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Chapter &amp; 2027 Status</th>
                <th>Tier</th>
                <th>Share %</th>
                <th>ROI (%/p)</th>
                <th>2024 → 2026</th>
                <th>Status</th>
                <th>Study</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length ? rows.map((ch) => {
                const st = getStatus(ch.id);
                const ph = phaseByChId.get(ch.id);
                const alerts = getSkipAlertsForChapter(ch);
                const q24 = ch.q2024 || 0, q25 = ch.q2025 || 0, q26 = ch.q2026 || 0;
                const h24 = Math.max(3, Math.round((q24 / maxBar) * 20));
                const h25 = Math.max(3, Math.round((q25 / maxBar) * 20));
                const h26 = Math.max(3, Math.round((q26 / maxBar) * 20));
                const chColor = ch.subject === "Physics" ? "var(--phy)" : ch.subject === "Chemistry" ? "var(--chem)" : "var(--math)";
                return `
                  <tr>
                    <td>
                      ${st === "mastered"
                        ? `<span class="plan-ok-tag">Done</span>`
                        : `<span class="plan-phase-pill ph-${ph || 3}">P${ph || 3}</span>`}
                    </td>
                    <td>
                      <div style="display:flex;align-items:flex-start;gap:7px">
                        <span class="status-dot ${st}" style="margin-top:5px"></span>
                        <div>
                          <div style="font-weight:600">${esc(ch.code)} · ${esc(ch.title)}</div>
                          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:2px;font-size:11.5px;color:var(--ink-muted)">
                            <span>${ch.subject} · Class ${(ch.classLevels || []).join("&") || "—"} · ${ch.pageCount}p · ${ch.aggregateQsPerPaper.toFixed(1)} Q/p</span>
                            ${alerts.length ? `<span class="plan-skip-tag" title="${esc(alerts.map((a) => `p.${a.p}: ${a.al}`).join(" | "))}">Skip partial</span>` : `<span class="plan-ok-tag">Full IN 2027</span>`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td><span class="tier-badge tier-${ch.priority}">Tier ${ch.priority}</span></td>
                    <td class="tabular"><strong>${ch.aggregateShare.toFixed(1)}%</strong></td>
                    <td class="tabular" style="color:var(--ok);font-weight:600">${ch.roiPerPage.toFixed(2)}%/p</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:7px">
                        <div class="spark-bars" title="2024: ${q24}, 2025: ${q25}, 2026: ${q26}">
                          <span class="spark-bar" style="height:${h24}px;background:${chColor}"></span>
                          <span class="spark-bar" style="height:${h25}px;background:${chColor}"></span>
                          <span class="spark-bar latest" style="height:${h26}px;background:${chColor}"></span>
                        </div>
                        <span class="tabular" style="font-size:11px;color:var(--ink-muted)">${q24}/${q25}/${q26}</span>
                      </div>
                    </td>
                    <td>
                      <select class="status-select" data-plan-status="${ch.id}" aria-label="Status for ${esc(ch.code)}">
                        ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${st === k ? "selected" : ""}>${v}</option>`).join("")}
                      </select>
                    </td>
                    <td><button class="btn-xs" data-open-page="${ch.startPage}">Read →</button></td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="8" class="empty-state">No chapters match those filters.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="plan-del-compact deletion-grid">
        ${["Physics", "Chemistry", "Mathematics"].map((s) => {
          const sd = (DRIVE_DATA.deletions2027 || {})[s] || { removedChapters: [] };
          return `
            <div class="card">
              <div class="notes-block-title" style="color:var(--bad);display:flex;justify-content:space-between;align-items:center">
                <span>${s} · Removed in 2027</span>
                <button class="btn-xs" data-jump-sy="${s}">Details →</button>
              </div>
              <ul style="margin:0;padding-left:16px;font-size:12.5px;color:var(--ink-secondary);line-height:1.55">
                ${sd.removedChapters.map((x) => `<li>${esc(x)}</li>`).join("")}
              </ul>
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else if (planState.tab === "weightage") {
    let rows = DATA.weightage.filter((w) => {
      if (wFilter.subject !== "All" && w.subject !== wFilter.subject) return false;
      if (wFilter.tier !== "All" && w.priority !== wFilter.tier) return false;
      if (wFilter.cls !== "All" && w.classLevel !== wFilter.cls) return false;
      if (wFilter.q) {
        const hay = `${w.chapter} ${w.handbookTitle} ${w.primaryHandbookId}`.toLowerCase();
        if (!hay.includes(wFilter.q.toLowerCase())) return false;
      }
      return true;
    });
    rows.sort((a, b) => {
      const k = wFilter.sort;
      let va, vb;
      if (k === "delta") { va = a.q2026 - a.q2025; vb = b.q2026 - b.q2025; }
      else if (k === "chapter") { va = a.chapter; vb = b.chapter; }
      else { va = a[k]; vb = b[k]; }
      if (typeof va === "string") return wFilter.dir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
      return wFilter.dir === "asc" ? va - vb : vb - va;
    });
    const maxBar = Math.max(1, ...rows.map((r) => Math.max(r.q2024, r.q2025, r.q2026)));

    const arch = window.JEE_5YR_ARCHIVE;
    const archRows = arch?.weightage58?.[window._archSubj || "Physics"] || [];
    const archSubj = window._archSubj || "Physics";
    const archHtml = arch ? `
      <details class="arch-panel" open>
        <summary>
          <span>5-Year Research &amp; 58-Shift Post-Cut Analysis (2024–2026)</span>
          <span class="tag-pill tabular">${arch.meta.postCutBreakdown}</span>
        </summary>
        <div class="arch-body">
          <div class="arch-grid-2">
            <div class="arch-mini-card">
              <h4>2026 Question Format Mix (75 Qs · 300M)</h4>
              <div class="table-scroll">
                <table class="data-table" style="font-size:12px">
                  <thead><tr><th>Format</th><th>Avg</th><th>Share</th><th>Marks</th></tr></thead>
                  <tbody>
                    ${arch.formatMix2026.map((f) => `<tr><td><strong>${esc(f.format)}</strong></td><td class="tabular">${esc(f.avg)}</td><td class="tabular">${esc(f.share)}</td><td class="tabular">${esc(f.marks)}</td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="arch-mini-card">
              <h4>2026 99th Percentile Raw Marks &amp; Pacing</h4>
              <div style="font-size:12.5px;color:var(--ink-soft);display:flex;flex-direction:column;gap:4px">
                <div><strong>Jan Session 1:</strong> avg <strong class="tabular">${esc(arch.percentile99.janAvg)}</strong> (range ${esc(arch.percentile99.janRange)}; toughest ${esc(arch.percentile99.janToughest)})</div>
                <div><strong>Apr Session 2:</strong> avg <strong class="tabular">${esc(arch.percentile99.aprAvg)}</strong> (range ${esc(arch.percentile99.aprRange)}; easiest ${esc(arch.percentile99.aprEasiest)})</div>
                <div style="margin-top:4px"><strong>Exam-Day Pacing:</strong> ${esc(arch.pacingStrategy.name)}</div>
              </div>
              <div class="arch-pace-bar" title="Arihant 70-40-70 Ceiling">
                <div class="arch-pace-seg" style="width:22.2%;background:#1e7a5a">40m C</div>
                <div class="arch-pace-seg" style="width:38.9%;background:var(--accent)">70m Physics</div>
                <div class="arch-pace-seg" style="width:38.9%;background:#3c5aa6">70m Maths</div>
              </div>
              <div style="font-size:11.6px;color:var(--ink-muted)">${esc(arch.percentile99.spreadNote)}</div>
            </div>
          </div>

          <div class="arch-grid-2">
            <div class="arch-mini-card">
              <h4>Structural Shifts &amp; Misreport Warnings</h4>
              <ul class="arch-list" style="margin-bottom:8px">
                ${arch.structuralShifts.map((s) => `<li>${esc(s)}</li>`).join("")}
              </ul>
              <ul class="arch-warn-list">
                ${arch.misreportWarnings.map((w) => `<li>${esc(w)}</li>`).join("")}
              </ul>
            </div>
            <div class="arch-mini-card">
              <h4>Unique Dropped Questions Audit (Bonus +4 Rule)</h4>
              <div class="table-scroll">
                <table class="data-table" style="font-size:12px">
                  <thead><tr><th>Session</th><th>Unique</th><th>Split</th><th>Note</th></tr></thead>
                  <tbody>
                    ${arch.droppedAudit.map((d) => `<tr><td>${esc(d.session)}</td><td class="tabular"><strong>${d.unique}</strong></td><td>${esc(d.split)}</td><td>${esc(d.note)}</td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
              <div style="margin-top:6px;font-size:11.5px;color:var(--ink-muted)">Dropped Qs award +4 to all candidates; multi-correct revisions only to accepted options.</div>
            </div>
          </div>

          <div class="arch-mini-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <h4 style="margin:0">58-Shift Chapter Consistency (${esc(archSubj)})</h4>
              <div class="filter-group">
                ${["Physics", "Chemistry", "Mathematics"].map((s) => `<button class="chip ${archSubj === s ? "active" : ""}" data-arch-subj="${s}">${s}</button>`).join("")}
              </div>
            </div>
            <div class="table-scroll" style="max-height:300px;overflow-y:auto">
              <table class="data-table" style="font-size:12px">
                <thead><tr><th>Chapter</th><th>Avg Qs</th><th>Shifts / 58</th><th>2024</th><th>2025</th><th>2026</th></tr></thead>
                <tbody>
                  ${archRows.map((r) => `<tr><td><strong>${esc(r.ch)}</strong></td><td class="tabular">${r.avg.toFixed(1)}</td><td class="tabular">${r.shifts}/58</td><td class="tabular">${r.y24.toFixed(1)}</td><td class="tabular">${r.y25.toFixed(1)}</td><td class="tabular">${r.y26.toFixed(1)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <details class="chr-chempyq-acc" style="margin-bottom:0">
            <summary>
              <span>7 Verified Worked Physics Questions (JEE Main 2022 · 25 July Shift 1)</span>
              <span class="tag-pill tabular">Quick Formula Check</span>
            </summary>
            <div style="padding:12px;overflow-x:auto">
              <table class="data-table" style="font-size:12px">
                <thead><tr><th>Q</th><th>Chapter</th><th>Problem Summary</th><th>Formula &amp; Verified Derivation</th></tr></thead>
                <tbody>
                  ${arch.workedPhysics2022.map((wq) => `<tr><td class="tabular"><strong>${wq.q}</strong></td><td>${esc(wq.ch)}</td><td>${esc(wq.prompt)}</td><td>${esc(wq.sol)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </details>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between">
            <span style="font-size:12px;color:var(--ink-muted)">Compiled from 104 shift PDFs, 8 official NTA keys &amp; 3 MathonGo PYQ books (${arch.meta.archiveFiles} files · ${arch.meta.archiveSizeMb} MB).</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn-xs" href="${esc(arch.meta.masterPdfUrl)}" target="_blank" rel="noopener" style="text-decoration:none">30p Master PDF ↗</a>
              <a class="btn-xs" href="${esc(arch.meta.archiveRootUrl)}" target="_blank" rel="noopener" style="text-decoration:none">Drive Archive ↗</a>
            </div>
          </div>
        </div>
      </details>
    ` : "";

    bodyHtml = archHtml + `
      <div class="toolbar-row">
        <div class="filter-group">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) => `
            <button class="chip ${wFilter.subject === s ? "active" : ""}" data-ws="${s}">${s}</button>
          `).join("")}
        </div>
        <div class="filter-group">
          ${["All", "A", "B", "C"].map((t) => `
            <button class="chip ${wFilter.tier === t ? "active" : ""}" data-wt="${t}">${t === "All" ? "All Tiers" : "Tier " + t}</button>
          `).join("")}
          <select id="wClassFilter" class="toc-select" style="padding:5px 8px;font-size:12px">
            <option value="All" ${wFilter.cls === "All" ? "selected" : ""}>Class XI &amp; XII</option>
            <option value="XI" ${wFilter.cls === "XI" ? "selected" : ""}>Class XI only</option>
            <option value="XII" ${wFilter.cls === "XII" ? "selected" : ""}>Class XII only</option>
          </select>
          <input type="search" id="wSearchInput" class="search-input" placeholder="Search chapter…" value="${esc(wFilter.q)}" />
        </div>
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th data-sort="rank">#</th>
                <th data-sort="chapter">Chapter</th>
                <th>Class</th>
                <th data-sort="priority">Tier</th>
                <th data-sort="qsPerPaper">Qs / Paper</th>
                <th data-sort="sharePct">Share %</th>
                <th>2024 → 2026</th>
                <th data-sort="delta">25→26</th>
                <th data-sort="total">Total Qs</th>
                <th>Study</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length ? rows.map((w) => {
                const tr = trendInfo(w);
                const ch = chapterById.get(w.primaryHandbookId);
                const alerts = getSkipAlertsForChapter(ch);
                const h24 = Math.max(3, Math.round((w.q2024 / maxBar) * 20));
                const h25 = Math.max(3, Math.round((w.q2025 / maxBar) * 20));
                const h26 = Math.max(3, Math.round((w.q2026 / maxBar) * 20));
                const chColor = w.subject === "Physics" ? "var(--phy)" : w.subject === "Chemistry" ? "var(--chem)" : "var(--math)";
                return `
                  <tr>
                    <td class="tabular" style="color:var(--ink-muted)">${w.rank}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:7px">
                        <span class="status-dot ${getStatus(w.primaryHandbookId)}"></span>
                        <div>
                          <div style="font-weight:600">${esc(w.chapter)}</div>
                          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;font-size:11.5px;color:var(--ink-muted)">
                            <span>${w.subject} · ${w.primaryHandbookId}</span>
                            ${alerts.length ? `<span class="plan-skip-tag" title="${esc(alerts.map((a) => `p.${a.p}: ${a.al}`).join(" | "))}">Skip partial</span>` : ""}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td class="mono" style="font-size:12px">${w.classLevel}</td>
                    <td><span class="tier-badge tier-${w.priority}">Tier ${w.priority}</span></td>
                    <td class="tabular" style="font-weight:600">${w.qsPerPaper.toFixed(1)}</td>
                    <td class="tabular"><strong>${w.sharePct.toFixed(1)}%</strong></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:7px">
                        <div class="spark-bars" title="2024: ${w.q2024}, 2025: ${w.q2025}, 2026: ${w.q2026}">
                          <span class="spark-bar" style="height:${h24}px;background:${chColor}"></span>
                          <span class="spark-bar" style="height:${h25}px;background:${chColor}"></span>
                          <span class="spark-bar latest" style="height:${h26}px;background:${chColor}"></span>
                        </div>
                        <span class="tabular" style="font-size:11px;color:var(--ink-muted)">${w.q2024}/${w.q2025}/${w.q2026}</span>
                      </div>
                    </td>
                    <td class="${tr.cls} tabular">${tr.label}</td>
                    <td class="tabular">${w.total}</td>
                    <td><button class="btn-xs" data-open-jump="${w.jumpPage}">${w.primaryHandbookId} →</button></td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="10" class="empty-state">No chapters match those filters.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
      <div style="margin-top:10px;font-size:12px;color:var(--ink-muted)" class="tabular">
        Showing ${rows.length} of ${DATA.weightage.length} active chapters · Source: ${esc(DATA.meta.weightageSource)}
      </div>
    `;
  } else if (planState.tab === "syllabus") {
    const del = DRIVE_DATA.deletions2027 || {};
    const unitList = (allUnits[syFilter.subject] || []).filter((u) => {
      if (!syFilter.q.trim()) return true;
      return `${u.title} ${u.topics}`.toLowerCase().includes(syFilter.q.trim().toLowerCase());
    });
    const subjDel = del[syFilter.subject] || { removedChapters: [], removedSubtopics: [], keptWatchlist: [] };

    bodyHtml = `
      <div class="toolbar-row">
        <div class="filter-group">
          ${["Physics", "Chemistry", "Mathematics"].map((s) => `
            <button class="chip ${syFilter.subject === s ? "active" : ""}" data-sy-subj="${s}">${s} (${(allUnits[s] || []).length} units)</button>
          `).join("")}
        </div>
        <input type="search" id="sySearchInput" class="search-input" placeholder="Search ${syFilter.subject} syllabus topics…" value="${esc(syFilter.q)}" />
      </div>

      <div class="deletion-grid">
        <div class="card">
          <div class="notes-block-title" style="color:var(--bad)">Removed Whole Chapters</div>
          <ul style="margin:0;padding-left:16px;font-size:12.5px;color:var(--ink-secondary);line-height:1.6">
            ${subjDel.removedChapters.map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <div class="notes-block-title" style="color:var(--warn)">Deleted Subtopics (Skip)</div>
          <ul style="margin:0;padding-left:16px;font-size:12.5px;color:var(--ink-secondary);line-height:1.6">
            ${subjDel.removedSubtopics.map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <div class="notes-block-title" style="color:var(--ok)">Confirmed IN 2027 (Watchlist)</div>
          <ul style="margin:0;padding-left:16px;font-size:12.5px;color:var(--ink-secondary);line-height:1.6">
            ${subjDel.keptWatchlist.map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="section-head" style="margin-top:8px">
        <h2 class="section-title">${syFilter.subject} — Official NTA 2027 Units</h2>
        <span class="section-sub tabular">Showing ${unitList.length} of ${(allUnits[syFilter.subject] || []).length} units</span>
      </div>

      <div class="unit-list">
        ${unitList.length ? unitList.map((u, idx) => {
          const mn = mnBySubjUnit.get(`${syFilter.subject}:${u.unit}`);
          const chId = mn?.handbookId || (syFilter.subject === "Chemistry" && u.unit === 7 ? "C7" : "");
          const ch = chId ? chapterById.get(chId) : null;
          const alerts = getSkipAlertsForChapter(ch);
          return `
            <details class="unit-card" ${idx < 2 || syFilter.q ? "open" : ""}>
              <summary>
                <span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  ${ch ? `<span class="status-dot ${getStatus(ch.id)}"></span>` : ""}
                  <span class="mono" style="color:var(--accent)">Unit ${u.unit}</span>
                  <span>${esc(u.title)}</span>
                </span>
                <span class="plan-unit-meta">
                  ${ch ? `<span class="tier-badge tier-${ch.priority}">Tier ${ch.priority}</span><span class="tabular" style="font-size:11.5px;color:var(--ink-muted)">${ch.aggregateShare.toFixed(1)}%</span>` : ""}
                  ${alerts.length ? `<span class="plan-skip-tag">Skip partial</span>` : `<span class="sy-badge sy-active">Active 2027</span>`}
                </span>
              </summary>
              <div class="unit-body">
                <div>${esc(u.topics)}</div>
                ${ch ? `
                  <div class="plan-unit-foot">
                    <span class="tabular" style="font-size:12px;color:var(--ink-muted)">${esc(ch.code)} · ${ch.pageCount}p · ${ch.aggregateQsPerPaper.toFixed(1)} Q/p · ROI ${ch.roiPerPage.toFixed(2)}%/p</span>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                      <select class="status-select" data-plan-status="${ch.id}" aria-label="Status for ${esc(ch.code)}">
                        ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${getStatus(ch.id) === k ? "selected" : ""}>${v}</option>`).join("")}
                      </select>
                      <button class="btn-xs" data-open-page="${ch.startPage}">Read ${esc(ch.code)} →</button>
                    </div>
                  </div>
                ` : ""}
              </div>
            </details>
          `;
        }).join("") : `<div class="card empty-state">No units match “${esc(syFilter.q)}”.</div>`}
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="card planner-controls">
        <div class="control-field">
          <label for="plannerDaysInput">Days until exam: <strong class="tabular">${state.plannerDays} days</strong></label>
          <input type="range" id="plannerDaysInput" min="7" max="180" value="${state.plannerDays}" />
        </div>
        <div class="control-field">
          <label for="plannerTierSelect">Target priority scope</label>
          <select id="plannerTierSelect">
            <option value="A" ${state.plannerTier === "A" ? "selected" : ""}>Tier A only (Must-do core)</option>
            <option value="AB" ${state.plannerTier === "AB" ? "selected" : ""}>Tier A + B (Recommended high-yield)</option>
            <option value="ABC" ${state.plannerTier === "ABC" ? "selected" : ""}>Full Active Syllabus (A + B + C)</option>
          </select>
        </div>
        <div class="control-field">
          <label for="plannerSortSelect">Sort chapters by</label>
          <select id="plannerSortSelect">
            <option value="roi" ${state.plannerSort === "roi" ? "selected" : ""}>Best ROI (Share % ÷ Pages)</option>
            <option value="weight" ${state.plannerSort === "weight" ? "selected" : ""}>Highest Total Weightage</option>
            <option value="trend" ${state.plannerSort === "trend" ? "selected" : ""}>Fastest Rising (2025 → 2026)</option>
          </select>
        </div>
      </div>

      ${!remaining.length
        ? `<div class="card empty-state">You have marked every chapter in this scope as Mastered!</div>`
        : phases.filter((p) => p.items.length).map((ph) => `
          <div class="plan-phase">
            <div class="plan-phase-head">
              <h2 class="section-title">${ph.title}</h2>
              <span class="section-sub tabular">${ph.items.length} chapters · ${ph.items.reduce((s, c) => s + c.pageCount, 0)} pp · ~${Math.ceil(ph.items.reduce((s, c) => s + c.pageCount, 0) / Math.max(1, pagesPerDay))} days</span>
            </div>
            <div class="plan-grid">
              ${ph.items.map((ch) => {
                const alerts = getSkipAlertsForChapter(ch);
                return `
                  <div class="plan-card">
                    <div class="plan-card-top">
                      <span class="subj-tag subj-${ch.subject}">${ch.code}</span>
                      <div style="display:flex;gap:5px;align-items:center">
                        ${alerts.length ? `<span class="plan-skip-tag">Skip partial</span>` : ""}
                        <span class="tier-badge tier-${ch.priority}">Tier ${ch.priority}</span>
                      </div>
                    </div>
                    <div class="plan-card-title">${esc(ch.title)}</div>
                    <div class="plan-card-meta tabular">
                      <span>${ch.aggregateShare.toFixed(1)}% share</span>
                      <span>${ch.pageCount} pp</span>
                      <span style="color:var(--ok);font-weight:600">${ch.roiPerPage.toFixed(2)}%/p</span>
                    </div>
                    <div class="plan-card-foot">
                      <select class="status-select" data-plan-status="${ch.id}">
                        ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${getStatus(ch.id) === k ? "selected" : ""}>${v}</option>`).join("")}
                      </select>
                      <button class="btn-xs" data-open-page="${ch.startPage}">Read →</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
    `;
  }

  view.innerHTML = `
    <div class="page-wrap">
      <div class="plan-hero-card">
        <div class="plan-hero-top">
          <div>
            <div class="hero-eyebrow">GOOGLE SYNCED · CHROME, PHONE &amp; IPAD</div>
            <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif);margin-top:2px">Weightage, 2027 Syllabus &amp; Study Plan</h1>
            <div class="section-sub">Combined NTA 2024–2026 weightage (${DATA.weightage.length} active ranks), official Oct 24, 2026 syllabus (${totalUnits} units), and ROI schedule in one workspace.</div>
          </div>
          <div class="plan-hero-actions">
            <a class="btn-subtle" href="./assets/nta_syllabus_2027.pdf" target="_blank" rel="noopener">Official NTA PDF ↗</a>
            <button class="btn-subtle" id="viewOriginalWeightageBtn">Weightage PDF →</button>
          </div>
        </div>

        <div class="plan-kpi-grid">
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Marks-Weighted Readiness</span>
            <span class="plan-kpi-val">${readiness.pct}%</span>
            <span class="plan-kpi-sub tabular">${readiness.mastered} mastered · ${readiness.revised} revised · ${readiness.reading} reading</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Daily Pace Needed</span>
            <span class="plan-kpi-val">${pagesPerDay} pp / day</span>
            <span class="plan-kpi-sub tabular">Scope covers ${Math.round((coveredShare / 300) * 100)}% of JEE Main</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Remaining in Scope</span>
            <span class="plan-kpi-val">${remaining.length} / ${queue.length}</span>
            <span class="plan-kpi-sub tabular">${remPages} handbook pages left</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Target Exam Date</span>
            <span class="plan-kpi-val">${countdown.days} days</span>
            <span class="plan-kpi-sub">23 January 2027 (9 AM IST)</span>
          </div>
        </div>
      </div>

      <nav class="plan-subnav" role="tablist" aria-label="Plan sections">
        <button class="plan-subtab ${planState.tab === "sprint175" ? "active" : ""}" data-plan-tab="sprint175">175+ Mission (22d)</button>
        <button class="plan-subtab ${planState.tab === "roadmap" ? "active" : ""}" data-plan-tab="roadmap">Roadmap &amp; ROI</button>
        <button class="plan-subtab ${planState.tab === "weightage" ? "active" : ""}" data-plan-tab="weightage">Weightage (${DATA.weightage.length})</button>
        <button class="plan-subtab ${planState.tab === "syllabus" ? "active" : ""}" data-plan-tab="syllabus">2027 Syllabus (${totalUnits})</button>
        <button class="plan-subtab ${planState.tab === "gaps" ? "active" : ""}" data-plan-tab="gaps">Gap Analysis &amp; Adv (14)</button>
        <button class="plan-subtab ${planState.tab === "schedule" ? "active" : ""}" data-plan-tab="schedule">3-Phase Schedule</button>
      </nav>

      ${bodyHtml}
    </div>
  `;

  if (planState.tab === "gaps") {
    ensureKB((KB) => {
      const mount = document.getElementById("kbGapsMount");
      if (mount && KB?.renderGapAnalysisInto) {
        KB.renderGapAnalysisInto(mount, {
          openChapterById: (cid) => {
            const target = chapterById.get(cid);
            if (target) openInReader(target.startPage, "handbook");
          },
        });
      }
    });
  }
  if (planState.tab === "sprint175" && window.JEE_M175) {
    window.JEE_M175.bindEvents(view, (dest, opts = {}) => {
      if (opts.fav && typeof labsExplorerState !== "undefined") {
        labsExplorerState.subject = "all";
        labsExplorerState.filter = "fav";
        labsExplorerState.query = "";
      }
      if (opts.sprint) pracState.tab = "sprint";
      if (opts.ch && chapterById.get(opts.ch)) {
        currentChapterId = opts.ch;
        readerMode = "chapter";
        switchView("reader");
        return;
      }
      switchView(dest);
    });
  }

  // Shared listeners
  document.getElementById("viewOriginalWeightageBtn")?.addEventListener("click", () => openInReader(1, "weightage"));
  view.querySelector(".plan-subtab.active")?.scrollIntoView?.({ inline: "center", block: "nearest" });
  view.querySelectorAll("[data-plan-tab]").forEach((b) => {
    b.addEventListener("click", () => { planState.tab = b.dataset.planTab; saveResumeState({ view: "plan", saveScroll: false }); renderPlan(); });
  });
  view.querySelectorAll("[data-jump-sy]").forEach((b) => {
    b.addEventListener("click", () => { syFilter.subject = b.dataset.jumpSy; planState.tab = "syllabus"; renderPlan(); });
  });
  view.querySelectorAll("[data-plan-status]").forEach((sel) => {
    sel.addEventListener("change", () => {
      state.chapterStatus[sel.dataset.planStatus] = sel.value;
      saveState();
      renderPlan();
    });
  });
  view.querySelectorAll("[data-open-page]").forEach((b) => {
    b.addEventListener("click", () => openInReader(Number(b.dataset.openPage), "handbook"));
  });
  view.querySelectorAll("[data-open-jump]").forEach((b) => {
    b.addEventListener("click", () => openInReader(Number(b.dataset.openJump), "handbook"));
  });

  // Planner controls (roadmap & schedule tabs)
  document.getElementById("plannerDaysInput")?.addEventListener("input", (e) => {
    state.plannerDays = Number(e.target.value);
    saveState();
    renderPlan();
  });
  document.getElementById("plannerTierSelect")?.addEventListener("change", (e) => {
    state.plannerTier = e.target.value;
    saveState();
    renderPlan();
  });
  document.getElementById("plannerSortSelect")?.addEventListener("change", (e) => {
    state.plannerSort = e.target.value;
    saveState();
    renderPlan();
  });

  // Roadmap filters
  view.querySelectorAll("[data-pl-subj]").forEach((b) => {
    b.addEventListener("click", () => { planState.subject = b.dataset.plSubj; renderPlan(); });
  });
  document.getElementById("plSearchInput")?.addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    planState.q = e.target.value;
    renderPlan();
    const inp = document.getElementById("plSearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });

  // Weightage filters & sorting
  view.querySelectorAll("[data-arch-subj]").forEach((b) => b.addEventListener("click", () => { window._archSubj = b.dataset.archSubj; renderPlan(); }));
  view.querySelectorAll("[data-ws]").forEach((b) => b.addEventListener("click", () => { wFilter.subject = b.dataset.ws; renderPlan(); }));
  view.querySelectorAll("[data-wt]").forEach((b) => b.addEventListener("click", () => { wFilter.tier = b.dataset.wt; renderPlan(); }));
  document.getElementById("wClassFilter")?.addEventListener("change", (e) => { wFilter.cls = e.target.value; renderPlan(); });
  document.getElementById("wSearchInput")?.addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    wFilter.q = e.target.value;
    renderPlan();
    const inp = document.getElementById("wSearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
  view.querySelectorAll("th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (wFilter.sort === k) wFilter.dir = wFilter.dir === "desc" ? "asc" : "desc";
      else { wFilter.sort = k; wFilter.dir = k === "chapter" || k === "rank" ? "asc" : "desc"; }
      renderPlan();
    });
  });

  // Syllabus filters
  view.querySelectorAll("[data-sy-subj]").forEach((b) => b.addEventListener("click", () => { syFilter.subject = b.dataset.sySubj; renderPlan(); }));
  document.getElementById("sySearchInput")?.addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    syFilter.q = e.target.value;
    renderPlan();
    const inp = document.getElementById("sySearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
}

// Legacy wrappers kept as safe aliases
function renderSyllabus() { planState.tab = "syllabus"; renderPlan(); }
function renderWeightage() { planState.tab = "weightage"; renderPlan(); }
function renderPlanner() { planState.tab = "schedule"; renderPlan(); }

// ==================== PRACTICE VIEW (CBT, MOCK LOG, MISTAKES, FLASHCARDS, STUDY LOG) ====================
const pracState = {
  tab: "series", // "series" | "pyqbank" | "build" | "cbt" | "mocks" | "mistakes" | "flashcards" | "studylog"
  mkSubj: "All",
  mkCat: "All",
  mkOnlyOpen: false,
  fcSubj: "All",
  fcDeck: "all", // "all" | "formula" | "trap"
  fcOnlyDue: false,
  fcFlipped: false,
  fcIdx: 0,
};

const qbState = {
  subj: "p", // "p" | "c" | "m"
  ch: 0,
  kind: "all",
  year: "all",
  type: "all",
  status: "all",
  onlySolved: false,
  idx: 0,
  showSol: false,
  showSelfAns: false,
  invertDark: true,
};

let workedSolBank = null;
let workedSolBankPromise = null;
async function ensureWorkedSolBank() {
  if (workedSolBank) return workedSolBank;
  if (!workedSolBankPromise) {
    workedSolBankPromise = fetch("./bank/solutions.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { workedSolBank = (d && d.solutions) ? d.solutions : {}; return workedSolBank; })
      .catch(() => { workedSolBank = {}; return workedSolBank; });
  }
  return workedSolBankPromise;
}

function renderWorkedMathText(str) {
  if (!str) return "";
  const k = window.katex;
  const parts = [];
  let t = String(str).replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    let html = esc(tex.trim());
    if (k?.renderToString) {
      try { html = k.renderToString(tex.trim(), { throwOnError: false, displayMode: true }); } catch {}
    }
    return `\u0000W${parts.push(html) - 1}\u0000`;
  });
  t = t.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    let html = esc(tex.trim());
    if (k?.renderToString) {
      try { html = k.renderToString(tex.trim(), { throwOnError: false, displayMode: false }); } catch {}
    }
    return `\u0000W${parts.push(html) - 1}\u0000`;
  });
  t = esc(t)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
  return t.replace(/\u0000W(\d+)\u0000/g, (_, i) => parts[Number(i)]);
}

function renderInlineWorkedSolCard(sol, keyFallback) {
  if (!sol) return "";
  const ansShow = sol.ans || keyFallback || "";
  const flag = sol.sourceNote
    ? `<div class="sol-source-flag">⚠ <strong>Source key note:</strong> ${esc(sol.sourceNote)}</div>`
    : "";
  return `
    <div class="inline-worked-sol">
      <div class="inline-worked-head">
        <div>
          <span class="inline-worked-badge">Verified Worked Solution</span>
          ${sol.topic ? `<strong style="margin-left:6px;font-size:12.5px">${esc(sol.topic)}</strong>` : ""}
        </div>
        ${ansShow ? `<span style="font-size:11.5px;font-weight:700">Key: <code>${esc(ansShow)}</code></span>` : ""}
      </div>
      ${flag}
      ${sol.formula ? `<div class="inline-worked-formula"><span class="inline-worked-lbl">FORMULA:</span> ${renderWorkedMathText(sol.formula)}</div>` : ""}
      ${sol.steps ? `<div class="inline-worked-steps">${renderWorkedMathText(sol.steps)}</div>` : ""}
      ${sol.trick ? `<div class="inline-worked-trick"><strong>Trick / Trap:</strong> ${renderWorkedMathText(sol.trick)}</div>` : ""}
    </div>
  `;
}
const QB_META = {
  p: { name: "Physics", total: 2832, full: "Physics" },
  c: { name: "Chemistry", total: 3171, full: "Chemistry" },
  m: { name: "Maths", total: 2429, full: "Mathematics" },
};
const QB_KIND_LABELS = {
  pyq: "JEE Main PYQ",
  orig: "Original Study (780)",
  boost: "99%ile Booster",
  rb: "Rank Booster",
  hcv: "HC Verma",
  set: "Set Problem",
};
const QB_TYPE_LABELS = {
  mcq: "MCQ",
  num: "Numerical",
  mn: "Multi / Matrix",
  self: "Self-Check",
};
const qbBanks = {};
const qbPkIndex = {};
const qbPackBufs = new Map();
const qbObjUrls = new Map();

async function qbLoadBank(s) {
  if (qbBanks[s]) return qbBanks[s];
  const [bResp, pResp] = await Promise.all([
    fetch(`./bank/${s}.json`),
    fetch(`./bank/${s}.pk.json`),
  ]);
  if (!bResp.ok) throw new Error(`bank/${s}.json HTTP ${bResp.status}`);
  const b = await bResp.json();
  b.byCh = b.chapters.map(() => []);
  b.q.forEach((q) => {
    q.s = s;
    if (b.byCh[q.c]) b.byCh[q.c].push(q);
  });
  qbBanks[s] = b;
  if (pResp.ok) qbPkIndex[s] = await pResp.json();
  return b;
}

async function qbGetPackBuf(url) {
  if (qbPackBufs.has(url)) return qbPackBufs.get(url);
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
  qbPackBufs.set(url, p);
  p.catch(() => qbPackBufs.delete(url));
  while (qbPackBufs.size > 4) qbPackBufs.delete(qbPackBufs.keys().next().value);
  return p;
}

async function qbLoadImgUrl(s, relPath) {
  if (!relPath) return null;
  if (qbObjUrls.has(relPath)) return qbObjUrls.get(relPath);
  const ix = qbPkIndex[s];
  const file = String(relPath).replace(/^q\/[pcm]\//, "");
  const entry = ix && ix.f && ix.f[file];
  if (!entry) return `./${relPath}`;
  const buf = await qbGetPackBuf(`./q/${s}/${ix.packs[entry[0]]}`);
  const ext = file.split(".").pop().toLowerCase();
  const mime = ext === "webp" ? "image/webp" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/png";
  const url = URL.createObjectURL(new Blob([buf.slice(entry[1], entry[1] + entry[2])], { type: mime }));
  qbObjUrls.set(relPath, url);
  return url;
}

function qbNormMcq(raw) {
  const s = String(raw ?? "").trim().replace(/[()*]/g, "").toUpperCase();
  if (["1", "A"].includes(s)) return "A";
  if (["2", "B"].includes(s)) return "B";
  if (["3", "C"].includes(s)) return "C";
  if (["4", "D"].includes(s)) return "D";
  return s;
}

function qbCheckAnswer(q, userVal) {
  const uRaw = String(userVal ?? "").trim();
  const kRaw = String(q.a ?? "").trim();
  if (q.t === "mcq") {
    // Handle multi/bonus like "1,2" or "2*"
    const kClean = kRaw.replace(/[()*]/g, "").trim();
    const parts = kClean.split(/[,/]/).map((x) => qbNormMcq(x)).filter(Boolean);
    const uNorm = qbNormMcq(uRaw);
    return parts.includes(uNorm);
  }
  const uNum = Number(uRaw);
  const kClean = kRaw.replace(/\*+$/g, "").trim();
  const kNum = Number(kClean);
  if (uRaw !== "" && !Number.isNaN(uNum) && kClean !== "" && !Number.isNaN(kNum)) {
    return Math.abs(uNum - kNum) <= 0.011;
  }
  return uRaw.toLowerCase() === kClean.toLowerCase();
}

const MISTAKE_CATS = ["Concept Gap", "Formula Recall", "Calculation Error", "Misinterpretation", "Incorrect Assumptions", "Logical Reasoning", "Time Management", "Silly Mistake"];

function syncPracticeFromStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    if (Array.isArray(raw.mockLogs)) state.mockLogs = raw.mockLogs;
    if (Array.isArray(raw.studyLogs)) state.studyLogs = raw.studyLogs;
  } catch {}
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

function getStudyStreakStats() {
  const logs = Array.isArray(state.studyLogs) ? state.studyLogs : [];
  const byDay = new Map();
  for (const l of logs) {
    if (!l?.date) continue;
    byDay.set(l.date, (byDay.get(l.date) || 0) + (Number(l.minutes) || 0));
  }
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayMins = byDay.get(todayStr) || 0;
  let weekMins = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    weekMins += byDay.get(d) || 0;
  }
  let streak = 0;
  let offset = (byDay.get(todayStr) || 0) > 0 ? 0 : 1;
  while (true) {
    const d = new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
    if ((byDay.get(d) || 0) > 0) { streak++; offset++; }
    else break;
  }
  return { byDay, todayStr, todayMins, weekMins, streak };
}

function buildFlashcardDeck() {
  const chs = window.JEE_NCERT_77?.chapters || [];
  const cards = [];
  for (const ch of chs) {
    (ch.formulas || []).forEach((f, i) => {
      cards.push({
        id: `f:${ch.id}:${i}`,
        type: "formula",
        subject: ch.subject,
        chapterTitle: ch.title,
        front: f.name,
        section: f.section || "",
        latex: f.latex || "",
        symbols: f.symbols || "",
        units: f.units || "",
        validity: f.validity || "",
      });
    });
    (ch.traps || []).forEach((t, i) => {
      cards.push({
        id: `t:${ch.id}:${i}`,
        type: "trap",
        subject: ch.subject,
        chapterTitle: ch.title,
        front: t.title,
        detail: t.detail || "",
      });
    });
  }
  return cards;
}

function buildScoreChartSvg(logs) {
  if (!logs.length) return `<div class="empty-state">No mock tests logged yet. Complete FM-1 CBT or add a score above to plot your trend.</div>`;
  const asc = [...logs].slice(0, 14).reverse().map((m) => ({
    label: (m.date || "").slice(5),
    scaled: m.maxMarks && m.maxMarks !== 300 ? Math.round((m.total / m.maxMarks) * 300) : Number(m.total || 0),
    name: m.name,
    raw: `${m.total}/${m.maxMarks || 300}`,
  }));
  const W = 680, H = 190, padL = 40, padR = 20, padT = 18, padB = 30;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const xAt = (i) => asc.length === 1 ? padL + innerW / 2 : padL + (i / (asc.length - 1)) * innerW;
  const yAt = (v) => padT + innerH - (Math.max(0, Math.min(300, v)) / 300) * innerH;
  const poly = asc.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.scaled).toFixed(1)}`).join(" ");
  const grid = [0, 100, 150, 200, 250, 300];
  return `
    <div class="prac-chart-wrap">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mock test score trend out of 300">
        ${grid.map((g) => `
          <line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="var(--border)" stroke-dasharray="${g === 0 ? "" : "3 3"}" />
          <text x="${padL - 8}" y="${yAt(g) + 4}" text-anchor="end" font-size="10" fill="var(--ink-muted)">${g}</text>
        `).join("")}
        ${asc.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" points="${poly}" />` : ""}
        ${asc.map((p, i) => `
          <g>
            <circle cx="${xAt(i)}" cy="${yAt(p.scaled)}" r="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="2.5">
              <title>${esc(p.name)}: ${p.raw}</title>
            </circle>
            <text x="${xAt(i)}" y="${yAt(p.scaled) - 10}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">${p.scaled}</text>
            <text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">${esc(p.label)}</text>
          </g>
        `).join("")}
      </svg>
    </div>
  `;
}

async function renderPyqBankInto(mount) {
  if (!mount) return;
  const s = qbState.subj;
  mount.innerHTML = `<div class="card empty-state">Loading ${QB_META[s].name} question bank (${QB_META[s].total.toLocaleString()} questions)…</div>`;
  let bank;
  try {
    [bank] = await Promise.all([qbLoadBank(s), ensureWorkedSolBank()]);
  } catch (err) {
    mount.innerHTML = `<div class="card empty-state">Could not load ${QB_META[s].name} PYQ bank (${esc(err.message)}).</div>`;
    return;
  }
  if (!document.body.contains(mount) || qbState.subj !== s) return;

  if (!state.pyqAttempts) state.pyqAttempts = {};
  if (!state.pyqBookmarks) state.pyqBookmarks = {};

  if (qbState.ch < 0 || qbState.ch >= bank.chapters.length) qbState.ch = 0;
  const chList = bank.byCh[qbState.ch] || [];

  // Overall stats for this subject
  const subjSolved = bank.q.filter((q) => state.pyqAttempts[q.id]?.ok === true).length;
  const subjWrong = bank.q.filter((q) => state.pyqAttempts[q.id]?.ok === false).length;
  const subjBm = bank.q.filter((q) => state.pyqBookmarks[q.id]).length;
  const subjAtt = subjSolved + subjWrong;
  const subjAcc = subjAtt ? Math.round((subjSolved / subjAtt) * 100) : 0;

  // Dynamic filter options for selected chapter
  const kinds = [...new Set(chList.map((q) => q.k).filter(Boolean))];
  const years = [...new Set(chList.map((q) => q.y).filter(Boolean))].sort((a, b) => b - a);
  const types = [...new Set(chList.map((q) => q.t).filter(Boolean))];

  const filtered = chList.filter((q) => {
    if (qbState.kind !== "all" && q.k !== qbState.kind) return false;
    if (qbState.year !== "all" && String(q.y || "") !== qbState.year) return false;
    if (qbState.type !== "all" && q.t !== qbState.type) return false;
    if (qbState.status === "unatt" && state.pyqAttempts[q.id]) return false;
    if (qbState.status === "ok" && state.pyqAttempts[q.id]?.ok !== true) return false;
    if (qbState.status === "bad" && state.pyqAttempts[q.id]?.ok !== false) return false;
    if (qbState.status === "bm" && !state.pyqBookmarks[q.id]) return false;
    if (qbState.onlySolved && !q.sol && !q.solText && !workedSolBank?.[q.id]) return false;
    return true;
  });

  if (qbState.idx >= filtered.length) qbState.idx = 0;
  const q = filtered[qbState.idx] || null;
  const att = q ? state.pyqAttempts[q.id] : null;
  const isBm = q ? !!state.pyqBookmarks[q.id] : false;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  const recordPyqAttempt = (item, ok, ansLabel) => {
    state.pyqAttempts[item.id] = { ok, ans: ansLabel, ts: Date.now() };
    // Auto-credit 3 mins per solved question in studyLogs only on first attempt today
    if (!Array.isArray(state.studyLogs)) state.studyLogs = [];
    const todayStr = new Date().toISOString().slice(0, 10);
    const existing = state.studyLogs.find((l) => l.id === `pyq-${todayStr}-${s}`);
    if (existing) {
      existing.minutes = Math.min(360, (existing.minutes || 0) + 2);
    } else {
      state.studyLogs.unshift({
        id: `pyq-${todayStr}-${s}`,
        date: todayStr,
        subject: QB_META[s].full,
        minutes: 3,
        note: `${QB_META[s].name} PYQ Bank practice`,
      });
    }
    saveState();
  };

  mount.innerHTML = `
    <div class="qb-stats-strip">
      <div class="qb-stat"><span>${QB_META[s].name} Solved</span><strong style="color:var(--ok)">${subjSolved} / ${bank.q.length}</strong></div>
      <div class="qb-stat"><span>Wrong (Redo)</span><strong style="color:var(--bad)">${subjWrong}</strong></div>
      <div class="qb-stat"><span>Accuracy</span><strong>${subjAtt ? subjAcc + "%" : "—"}</strong></div>
      <div class="qb-stat"><span>Bookmarked ★</span><strong>${subjBm}</strong></div>
    </div>

    <div class="qb-filter-card">
      <div class="toolbar-row" style="margin:0">
        <div class="filter-group">
          ${["p", "c", "m"].map((k) => `
            <button class="chip ${qbState.subj === k ? "active" : ""}" data-qb-subj="${k}">${QB_META[k].name} (${QB_META[k].total.toLocaleString()})</button>
          `).join("")}
        </div>
        <select id="qbChSel" class="toc-select" style="padding:6px 10px;font-size:12.5px;max-width:340px;flex:1">
          ${bank.chapters.map((ch, i) => {
            const arr = bank.byCh[i] || [];
            const done = arr.filter((x) => state.pyqAttempts[x.id]?.ok === true).length;
            return `<option value="${i}" ${qbState.ch === i ? "selected" : ""}>${i + 1}. ${esc(ch.n)} (${done}/${arr.length})</option>`;
          }).join("")}
        </select>
      </div>
      <div class="filter-group">
        <select id="qbKindSel" class="toc-select" style="padding:5px 8px;font-size:12px">
          <option value="all" ${qbState.kind === "all" ? "selected" : ""}>All Sources (${chList.length})</option>
          ${kinds.map((k) => `<option value="${esc(k)}" ${qbState.kind === k ? "selected" : ""}>${esc(QB_KIND_LABELS[k] || k)} (${chList.filter((x) => x.k === k).length})</option>`).join("")}
        </select>
        <select id="qbYearSel" class="toc-select" style="padding:5px 8px;font-size:12px">
          <option value="all" ${qbState.year === "all" ? "selected" : ""}>All Years</option>
          ${years.map((y) => `<option value="${y}" ${qbState.year === String(y) ? "selected" : ""}>${y}</option>`).join("")}
        </select>
        <select id="qbTypeSel" class="toc-select" style="padding:5px 8px;font-size:12px">
          <option value="all" ${qbState.type === "all" ? "selected" : ""}>All Types</option>
          ${types.map((t) => `<option value="${esc(t)}" ${qbState.type === t ? "selected" : ""}>${esc(QB_TYPE_LABELS[t] || t)}</option>`).join("")}
        </select>
        <select id="qbStatusSel" class="toc-select" style="padding:5px 8px;font-size:12px">
          <option value="all" ${qbState.status === "all" ? "selected" : ""}>All Status</option>
          <option value="unatt" ${qbState.status === "unatt" ? "selected" : ""}>Unattempted</option>
          <option value="bad" ${qbState.status === "bad" ? "selected" : ""}>Wrong (Redo)</option>
          <option value="ok" ${qbState.status === "ok" ? "selected" : ""}>Solved ✓</option>
          <option value="bm" ${qbState.status === "bm" ? "selected" : ""}>Bookmarked ★</option>
        </select>
        <label style="display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;white-space:nowrap;font-weight:600;color:var(--ok)">
          <input type="checkbox" id="qbOnlySolvedChk" ${qbState.onlySolved ? "checked" : ""} /> Full solutions only
        </label>
        ${isDark ? `<button class="btn-xs" id="qbInvertBtn">${qbState.invertDark ? "Warm Dark" : "White Image"}</button>` : ""}
        <button class="btn-xs" id="qbRandomBtn" ${filtered.length < 2 ? "disabled" : ""}>Random 🎲</button>
      </div>
    </div>

    ${q ? `
      <div class="qb-qcard">
        <div class="qb-qhead">
          <div class="qb-meta-pills">
            <span class="subj-tag subj-${esc(QB_META[s].full)}">Q ${qbState.idx + 1} / ${filtered.length}</span>
            <span class="tag-pill">${esc(QB_KIND_LABELS[q.k] || q.k)}</span>
            ${q.y ? `<span class="tag-pill tabular">${esc(String(q.y))}</span>` : ""}
            <span class="tag-pill">${esc(QB_TYPE_LABELS[q.t] || q.t)}</span>
            ${q.src ? `<span class="section-sub">${esc(q.src)}</span>` : ""}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn-xs" id="qbBmBtn">${isBm ? "★ Saved" : "☆ Bookmark"}</button>
            <button class="btn-xs" id="qbLogMkBtn">+ Mistake Log</button>
          </div>
        </div>

        ${q.img ? `
          <div class="qb-img-wrap ${qbState.invertDark ? "qb-invert-on" : ""}" id="qbImgWrap">
            <span class="section-sub">Loading question image from offline pack…</span>
          </div>
        ` : `
          <div class="qb-text-card">
            ${q.stage || q.diff ? `<div class="qb-text-meta">${q.stage ? `<span class="tag-pill">${esc(q.stage)}</span>` : ""}${q.diff ? `<span class="tag-pill">${esc(q.diff)}</span>` : ""}${q.studyCode ? `<span class="tag-pill">${esc(q.studyCode)}</span>` : ""}</div>` : ""}
            <div class="qb-text-body">${renderWorkedMathText(q.text || "")}</div>
            ${Array.isArray(q.opts) && q.opts.length ? `<div class="qb-opt-list">${q.opts.map((opt) => `<div class="qb-opt-item">${renderWorkedMathText(opt)}</div>`).join("")}</div>` : ""}
          </div>
        `}

        ${q.t === "mcq" ? `
          <div class="qb-opts">
            ${["A", "B", "C", "D"].map((lbl, oi) => {
              const keyNorm = qbNormMcq(q.a);
              const picked = att ? qbNormMcq(att.ans) : "";
              let cls = "qb-opt";
              if (att) {
                if (lbl === keyNorm) cls += " is-right";
                else if (lbl === picked && !att.ok) cls += " is-wrong";
              }
              return `<button class="${cls}" data-qb-opt="${lbl}">(${lbl}) / (${oi + 1})</button>`;
            }).join("")}
          </div>
        ` : q.t === "self" ? `
          <div class="qb-num-row">
            <button class="btn-subtle" id="qbShowSelfBtn">${qbState.showSelfAns ? "Hide Answer" : "Show Answer"}</button>
            <button class="btn-xs" style="border-color:var(--ok);color:var(--ok)" id="qbSelfOkBtn">Got it ✓</button>
            <button class="btn-xs" style="border-color:var(--bad);color:var(--bad)" id="qbSelfBadBtn">Missed ✕</button>
            ${qbState.showSelfAns ? `<span class="tag-pill">Answer: <strong>${esc(q.a || "See solution / handbook")}</strong></span>` : ""}
          </div>
        ` : `
          <form id="qbNumForm" class="qb-num-row">
            <input type="text" id="qbNumInp" inputmode="decimal" placeholder="${q.t === "num" ? "Enter value…" : "Enter answer…"}" value="${esc(att?.ans ?? "")}" />
            <button type="submit" class="btn-primary" style="height:38px">Check Answer</button>
          </form>
        `}

        ${att ? `
          <div class="qb-feedback ${att.ok ? "ok" : "bad"}">
            <span>${att.ok ? "✓ Correct!" : "✕ Wrong."} Your answer: <strong>${esc(att.ans)}</strong> · Official Key: <strong>${esc(q.a)}</strong></span>
            <button class="btn-xs" id="qbResetQBtn">Retry</button>
          </div>
        ` : ""}

        ${(q.sol || q.solText || workedSolBank?.[q.id]) ? `
          <div class="qb-sol-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <strong style="font-size:13px">${workedSolBank?.[q.id] ? "Verified Worked Solution" : q.solText ? "Solution &amp; Explanation" : "Official Solution"}</strong>
              <button class="btn-xs" id="qbSolBtn">${qbState.showSol ? "Hide Solution" : "Show Solution"}</button>
            </div>
            ${qbState.showSol && workedSolBank?.[q.id] ? renderInlineWorkedSolCard(workedSolBank[q.id], q.a) : ""}
            ${qbState.showSol && q.solText ? `<div class="qb-text-sol">${renderWorkedMathText(q.solText)}</div>` : ""}
            ${qbState.showSol && q.sol ? `<div class="qb-img-wrap ${qbState.invertDark ? "qb-invert-on" : ""}" id="qbSolWrap"><span class="section-sub">Loading solution image…</span></div>` : ""}
          </div>
        ` : ""}

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:6px 0">
          <span class="section-sub">Need concepts, formulas, tricks or worked examples for this chapter?</span>
          <button class="btn-xs" id="qbGuideBtn">Concepts, Formulas &amp; Tricks →</button>
        </div>

        <div class="qb-footer">
          <button class="btn-subtle" id="qbPrevBtn" ${qbState.idx <= 0 ? "disabled" : ""}>← Previous</button>
          <span class="section-sub tabular">Chapter ${qbState.ch + 1}/${bank.chapters.length}: ${esc(bank.chapters[qbState.ch].n)}</span>
          <button class="btn-primary" id="qbNextBtn" ${qbState.idx >= filtered.length - 1 ? "disabled" : ""}>Next Question →</button>
        </div>
      </div>
    ` : `<div class="card empty-state">No questions match those filters in ${esc(bank.chapters[qbState.ch]?.n || "this chapter")}. Try resetting Status or Year.</div>`}
  `;

  // Lazy decode question image & optional solution image
  if (q) {
    if (q.img) {
      const imgWrap = document.getElementById("qbImgWrap");
      qbLoadImgUrl(s, q.img).then((url) => {
        if (!imgWrap || !document.body.contains(imgWrap)) return;
        if (url) imgWrap.innerHTML = `<img src="${url}" alt="Question ${esc(q.id)}" />`;
        else imgWrap.innerHTML = `<span class="section-sub">Image unavailable.</span>`;
      }).catch(() => {
        if (imgWrap) imgWrap.innerHTML = `<span class="section-sub">Could not load question image from pack.</span>`;
      });
    }
    if (q.sol && qbState.showSol) {
      const solWrap = document.getElementById("qbSolWrap");
      qbLoadImgUrl(s, q.sol).then((url) => {
        if (!solWrap || !document.body.contains(solWrap)) return;
        if (url) solWrap.innerHTML = `<img src="${url}" alt="Solution ${esc(q.id)}" />`;
        else solWrap.innerHTML = `<span class="section-sub">Solution unavailable.</span>`;
      }).catch(() => {
        if (solWrap) solWrap.innerHTML = `<span class="section-sub">Could not load solution image.</span>`;
      });
    }
  }

  // Wire filters & navigation
  const resetAndRender = (keepIdx = false) => {
    if (!keepIdx) qbState.idx = 0;
    qbState.showSol = false;
    qbState.showSelfAns = false;
    renderPyqBankInto(mount);
  };
  mount.querySelectorAll("[data-qb-subj]").forEach((b) => b.addEventListener("click", () => {
    qbState.subj = b.dataset.qbSubj;
    qbState.ch = 0; qbState.kind = "all"; qbState.year = "all"; qbState.type = "all"; qbState.status = "all";
    resetAndRender(false);
  }));
  document.getElementById("qbChSel")?.addEventListener("change", (e) => { qbState.ch = Number(e.target.value); qbState.kind = "all"; qbState.year = "all"; qbState.type = "all"; resetAndRender(false); });
  document.getElementById("qbKindSel")?.addEventListener("change", (e) => { qbState.kind = e.target.value; resetAndRender(false); });
  document.getElementById("qbYearSel")?.addEventListener("change", (e) => { qbState.year = e.target.value; resetAndRender(false); });
  document.getElementById("qbTypeSel")?.addEventListener("change", (e) => { qbState.type = e.target.value; resetAndRender(false); });
  document.getElementById("qbStatusSel")?.addEventListener("change", (e) => { qbState.status = e.target.value; resetAndRender(false); });
  document.getElementById("qbOnlySolvedChk")?.addEventListener("change", (e) => { qbState.onlySolved = e.target.checked; resetAndRender(false); });
  document.getElementById("qbInvertBtn")?.addEventListener("click", () => { qbState.invertDark = !qbState.invertDark; resetAndRender(true); });
  document.getElementById("qbRandomBtn")?.addEventListener("click", () => {
    if (filtered.length < 2) return;
    const unattIdxs = filtered.map((x, i) => (!state.pyqAttempts[x.id] ? i : -1)).filter((i) => i >= 0 && i !== qbState.idx);
    const pool = unattIdxs.length ? unattIdxs : filtered.map((_, i) => i).filter((i) => i !== qbState.idx);
    qbState.idx = pool[Math.floor(Math.random() * pool.length)];
    resetAndRender(true);
  });

  if (q) {
    mount.querySelectorAll("[data-qb-opt]").forEach((b) => b.addEventListener("click", () => {
      const pick = b.dataset.qbOpt;
      const ok = qbCheckAnswer(q, pick);
      recordPyqAttempt(q, ok, pick);
      renderPyqBankInto(mount);
    }));
    document.getElementById("qbNumForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("qbNumInp").value.trim();
      if (!val) return;
      const ok = qbCheckAnswer(q, val);
      recordPyqAttempt(q, ok, val);
      renderPyqBankInto(mount);
    });
    document.getElementById("qbShowSelfBtn")?.addEventListener("click", () => { qbState.showSelfAns = !qbState.showSelfAns; renderPyqBankInto(mount); });
    document.getElementById("qbSelfOkBtn")?.addEventListener("click", () => { recordPyqAttempt(q, true, "Self ✓"); renderPyqBankInto(mount); });
    document.getElementById("qbSelfBadBtn")?.addEventListener("click", () => { recordPyqAttempt(q, false, "Self ✕"); renderPyqBankInto(mount); });
    document.getElementById("qbResetQBtn")?.addEventListener("click", () => { delete state.pyqAttempts[q.id]; saveState(); renderPyqBankInto(mount); });
    document.getElementById("qbSolBtn")?.addEventListener("click", () => { qbState.showSol = !qbState.showSol; renderPyqBankInto(mount); });
    document.getElementById("qbGuideBtn")?.addEventListener("click", () => {
      const idxList = Array.isArray(window.STUDY_GUIDES_INDEX) ? window.STUDY_GUIDES_INDEX : [];
      const hit = idxList.find((g) => g.s === s && Array.isArray(g.ch) && g.ch.includes(qbState.ch));
      if (hit) {
        try { history.replaceState(null, "", `#guide:${encodeURIComponent(hit.id)}`); } catch {}
        openStudyGuidesMode(hit.id);
      } else {
        openStudyGuidesMode();
      }
    });
    document.getElementById("qbBmBtn")?.addEventListener("click", () => {
      if (state.pyqBookmarks[q.id]) delete state.pyqBookmarks[q.id];
      else state.pyqBookmarks[q.id] = true;
      saveState();
      renderPyqBankInto(mount);
    });
    document.getElementById("qbLogMkBtn")?.addEventListener("click", () => {
      if (!Array.isArray(state.mistakes)) state.mistakes = [];
      state.mistakes.unshift({
        id: "mk-" + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        subject: QB_META[s].full,
        chapterId: "",
        category: "Concept Gap",
        qid: q.id,
        qRef: `${q.id}${q.src ? " · " + q.src : ""}`,
        note: `Review ${bank.chapters[qbState.ch].n} — Key: ${q.a}`,
        resolved: false,
      });
      saveState();
      toast("Added to Mistake Notebook!");
    });
    document.getElementById("qbPrevBtn")?.addEventListener("click", () => { if (qbState.idx > 0) { qbState.idx--; resetAndRender(true); } });
    document.getElementById("qbNextBtn")?.addEventListener("click", () => { if (qbState.idx < filtered.length - 1) { qbState.idx++; resetAndRender(true); } });
  }
}

const CT_KEY = "jee2027_cbt_custom_v1";
const CT_DRAFT_KEY = "jee2027_cbt_custom_draft_v1";
const ctState = {
  title: "",
  counts: { p: 10, c: 10, m: 10 },
  chs: { p: null, c: null, m: null }, // null = all selected, else Set of chapter indices
  sources: new Set(["pyq", "boost", "rb", "hcv", "set"]),
  years: new Set(), // empty = all years
  types: new Set(["mcq", "num"]),
  status: "all", // "all" | "unatt" | "bad" | "bm"
  onlySolved: false,
  marking: "4:-1", // "4:-1" | "4:0" | "3:-1"
  timed: true,
  duration: 72,
  durationManual: false,
  shuffle: true,
};

function ctMatchesFilters(q) {
  if (!q.img) return false; // CBT simulator renders image-backed PYQs
  if (!ctState.types.has(q.t)) return false; // excludes subjective "self"
  if (q.k && !ctState.sources.has(q.k)) return false;
  if (ctState.years.size > 0 && !ctState.years.has(String(q.y || ""))) return false;
  if (ctState.status === "unatt" && state.pyqAttempts?.[q.id]) return false;
  if (ctState.status === "bad" && state.pyqAttempts?.[q.id]?.ok !== false) return false;
  if (ctState.status === "bm" && !state.pyqBookmarks?.[q.id]) return false;
  if (ctState.onlySolved && !q.sol && !workedSolBank?.[q.id]) return false;
  if (!q.a || String(q.a).trim() === "") return false;
  return true;
}

function ctShuffleArr(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

async function renderCustomTestBuilderInto(mount) {
  if (!mount) return;
  mount.innerHTML = `<div class="card empty-state">Loading all 8,432 PYQ Bank indexes (Physics, Chemistry, Maths)…</div>`;
  try {
    await Promise.all([...["p", "c", "m"].map((s) => qbLoadBank(s)), ensureWorkedSolBank()]);
  } catch (err) {
    mount.innerHTML = `<div class="card empty-state">Could not load question banks (${esc(err.message)}).</div>`;
    return;
  }
  if (!document.body.contains(mount)) return;

  // Initialize chapter sets once loaded (default: all chapters selected)
  for (const s of ["p", "c", "m"]) {
    if (!ctState.chs[s]) {
      ctState.chs[s] = new Set(qbBanks[s].chapters.map((_, i) => i));
    }
  }

  // Compute matching pools per subject and chapter
  const poolBySubj = { p: [], c: [], m: [] };
  const chCountsBySubj = { p: [], c: [], m: [] };
  for (const s of ["p", "c", "m"]) {
    const bank = qbBanks[s];
    bank.chapters.forEach((_, ci) => {
      const chPool = (bank.byCh[ci] || []).filter(ctMatchesFilters);
      chCountsBySubj[s][ci] = chPool.length;
      if (ctState.chs[s].has(ci)) poolBySubj[s].push(...chPool);
    });
  }

  const take = {
    p: Math.min(Math.max(0, ctState.counts.p), poolBySubj.p.length),
    c: Math.min(Math.max(0, ctState.counts.c), poolBySubj.c.length),
    m: Math.min(Math.max(0, ctState.counts.m), poolBySubj.m.length),
  };
  const totalTake = take.p + take.c + take.m;
  if (!ctState.durationManual) {
    ctState.duration = Math.max(5, Math.round(totalTake * 2.4));
  }
  const [posMark, negMark] = ctState.marking.split(":").map(Number);
  const maxMarks = totalTake * posMark;
  const savedTests = Array.isArray(state.customTests) ? state.customTests : [];
  const allYears = ["2026", "2025", "2024", "2023", "2022", "2021"];
  const allSources = [
    ["pyq", "JEE Main PYQ"],
    ["boost", "99%ile Booster"],
    ["rb", "Rank Booster"],
    ["hcv", "HC Verma"],
    ["set", "Set Problem"],
  ];

  mount.innerHTML = `
    <div class="card" style="margin-bottom:14px">
      <div class="section-head" style="margin-top:0">
        <div>
          <h2 class="section-title" style="font-size:19px">Build a Customizable CBT Test</h2>
          <div class="section-sub">Pick exact chapters, subjects, sources, years, types, timer &amp; marking scheme from all 8,432 PYQs &amp; practice questions. Auto-graded in the Open CBT simulator.</div>
        </div>
        <div class="ct-chip-group">
          <button class="btn-xs" data-ct-preset="full75">Full NTA 75Q</button>
          <button class="btn-xs" data-ct-preset="mini30">Mini Mock 30Q</button>
          <button class="btn-xs" data-ct-preset="sprint15">Speed 15Q</button>
          <button class="btn-xs" data-ct-preset="wrong">Wrong Qs Redo</button>
        </div>
      </div>

      <div class="prac-form" style="margin-bottom:12px">
        <div class="prac-field" style="grid-column:span 2">
          <label for="ctTitleIn">Test Name</label>
          <input type="text" id="ctTitleIn" placeholder="e.g. Electrostatics + Bonding Drill" value="${esc(ctState.title)}" />
        </div>
        <div class="prac-field">
          <label for="ctMarkSel">Marking Scheme</label>
          <select id="ctMarkSel">
            <option value="4:-1" ${ctState.marking === "4:-1" ? "selected" : ""}>+4 / −1 (Standard NTA)</option>
            <option value="4:0" ${ctState.marking === "4:0" ? "selected" : ""}>+4 / 0 (No Negative)</option>
            <option value="3:-1" ${ctState.marking === "3:-1" ? "selected" : ""}>+3 / −1 (Strict)</option>
          </select>
        </div>
        <div class="prac-field">
          <label for="ctDurIn">Duration (min)</label>
          <input type="number" id="ctDurIn" min="5" max="300" value="${ctState.duration}" />
        </div>
        <div class="prac-field">
          <label for="ctStatusSel">Question Pool</label>
          <select id="ctStatusSel">
            <option value="all" ${ctState.status === "all" ? "selected" : ""}>All Questions</option>
            <option value="unatt" ${ctState.status === "unatt" ? "selected" : ""}>Unattempted Only</option>
            <option value="bad" ${ctState.status === "bad" ? "selected" : ""}>Wrong (Redo) Only</option>
            <option value="bm" ${ctState.status === "bm" ? "selected" : ""}>Bookmarked ★ Only</option>
          </select>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="section-sub" style="min-width:62px"><strong>Sources:</strong></span>
          <div class="ct-chip-group">
            ${allSources.map(([k, lbl]) => `
              <button class="chip ${ctState.sources.has(k) ? "active" : ""}" data-ct-src="${k}">${lbl}</button>
            `).join("")}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="section-sub" style="min-width:62px"><strong>Years:</strong></span>
          <div class="ct-chip-group">
            <button class="chip ${ctState.years.size === 0 ? "active" : ""}" data-ct-yr="all">All Years</button>
            ${allYears.map((y) => `
              <button class="chip ${ctState.years.has(y) ? "active" : ""}" data-ct-yr="${y}">${y}</button>
            `).join("")}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="section-sub" style="min-width:62px"><strong>Types:</strong></span>
            <button class="chip ${ctState.types.has("mcq") ? "active" : ""}" data-ct-type="mcq">MCQ</button>
            <button class="chip ${ctState.types.has("num") ? "active" : ""}" data-ct-type="num">Numerical</button>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer">
            <input type="checkbox" id="ctTimedChk" ${ctState.timed ? "checked" : ""} /> Timed test
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer">
            <input type="checkbox" id="ctShuffleChk" ${ctState.shuffle ? "checked" : ""} /> Shuffle questions
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer;font-weight:600;color:var(--ok)">
            <input type="checkbox" id="ctOnlySolvedChk" ${ctState.onlySolved ? "checked" : ""} /> Full solutions only
          </label>
        </div>
      </div>

      <div class="ct-grid">
        ${["p", "c", "m"].map((s) => {
          const bank = qbBanks[s];
          const selCount = ctState.chs[s].size;
          return `
            <div class="ct-subj-card">
              <div class="ct-subj-head">
                <strong>${QB_META[s].name}</strong>
                <div style="display:flex;gap:4px">
                  <button class="btn-xs" data-ct-all="${s}">All</button>
                  <button class="btn-xs" data-ct-none="${s}">Clear</button>
                </div>
              </div>
              <div class="ct-count-row">
                <span>Questions (pool: <strong>${poolBySubj[s].length}</strong>)</span>
                <input type="number" min="0" max="60" value="${ctState.counts[s]}" data-ct-cnt="${s}" aria-label="${QB_META[s].name} question count" />
              </div>
              <div class="section-sub" style="font-size:11px">${selCount}/${bank.chapters.length} chapters selected · using <strong>${take[s]}</strong> Qs</div>
              <div class="ct-ch-list">
                ${bank.chapters.map((ch, ci) => `
                  <div class="ct-ch-item">
                    <label>
                      <input type="checkbox" data-ct-ch="${s}:${ci}" ${ctState.chs[s].has(ci) ? "checked" : ""} />
                      <span class="ct-ch-name" title="${esc(ch.n)}">${ci + 1}. ${esc(ch.n)}</span>
                    </label>
                    <span class="ct-ch-cnt">${chCountsBySubj[s][ci]}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="ct-summary-bar" style="margin-bottom:14px">
      <div>
        <div style="font-size:16px;font-weight:700" class="tabular">
          ${totalTake} Questions · ${maxMarks} Marks · ${ctState.timed ? ctState.duration + " min" : "Untimed"} (${posMark} / ${negMark === 0 ? "0" : "−" + Math.abs(negMark)})
        </div>
        <div class="section-sub tabular">
          Physics: ${take.p} · Chemistry: ${take.c} · Maths: ${take.m} · Auto-saves to Mock Log, Heatmap &amp; PYQ Bank
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn-subtle" id="ctSaveOnlyBtn" ${totalTake === 0 ? "disabled" : ""}>Save Test Preset</button>
        <button class="btn-primary" id="ctLaunchBtn" ${totalTake === 0 ? "disabled" : ""}>Generate &amp; Start CBT Test →</button>
      </div>
    </div>

    ${savedTests.length ? `
      <div class="card">
        <div class="section-head" style="margin-top:0">
          <h3 class="section-title">Saved Custom Tests (${savedTests.length})</h3>
          <span class="section-sub">Re-launch any saved test instantly in Open CBT</span>
        </div>
        <div class="ct-saved-list">
          ${savedTests.map((t) => `
            <div class="ct-saved-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                <strong style="font-size:13.5px">${esc(t.title)}</strong>
                <button class="btn-xs" data-ct-del="${esc(t.id)}">✕</button>
              </div>
              <div class="section-sub tabular">
                ${t.qCount} Qs · ${t.duration}m · ${t.timed ? "Timed" : "Untimed"} · ${t.marking.replace(":", " / ")}
              </div>
              <div class="section-sub tabular">
                P:${t.counts.p} · C:${t.counts.c} · M:${t.counts.m}
              </div>
              <div style="margin-top:4px">
                <button class="btn-primary" style="padding:5px 12px;font-size:12px" data-ct-run="${esc(t.id)}">Start Test →</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}
  `;

  function buildPack() {
    const title = ctState.title.trim() || `Custom Test (${totalTake}Q)`;
    const questions = [];
    const key = {};
    let qn = 1;
    for (const s of ["p", "c", "m"]) {
      const want = take[s];
      if (!want) continue;
      const pool = ctState.shuffle ? ctShuffleArr(poolBySubj[s]) : [...poolBySubj[s]];
      const picked = pool.slice(0, want);
      for (const q of picked) {
        questions.push({
          n: qn,
          qid: q.id,
          sub: s,
          ch: q.c,
          sec: q.t === "mcq" ? "A" : "B",
          type: q.t === "num" ? "num" : "mcq",
          img: q.img,
          sol: q.sol || null,
          src: q.src || "",
          y: q.y || null,
          w: q.w || 720,
          h: q.h || 240,
        });
        key[String(qn)] = String(q.a);
        qn++;
      }
    }
    return {
      id: "custom-" + Date.now(),
      title,
      subtitle: `Physics: ${take.p} · Chemistry: ${take.c} · Maths: ${take.m} · Open Custom CBT`,
      duration: ctState.duration,
      timed: ctState.timed,
      maxMarks,
      marking: { mcq: [posMark, negMark], num: [posMark, negMark], mn: [posMark, negMark] },
      key,
      questions,
    };
  }

  function savePreset(pack) {
    if (!Array.isArray(state.customTests)) state.customTests = [];
    const sig = `${pack.title}|${pack.questions.length}|${pack.duration}|${pack.timed}|${ctState.marking}|${take.p},${take.c},${take.m}`;
    state.customTests = state.customTests.filter((t) => {
      const tSig = `${t.title}|${t.qCount}|${t.duration}|${t.timed}|${t.marking}|${t.counts?.p ?? 0},${t.counts?.c ?? 0},${t.counts?.m ?? 0}`;
      return tSig !== sig;
    });
    state.customTests.unshift({
      id: pack.id,
      title: pack.title,
      ts: Date.now(),
      counts: { p: take.p, c: take.c, m: take.m },
      duration: pack.duration,
      timed: pack.timed,
      marking: ctState.marking,
      qCount: pack.questions.length,
      pack,
    });
    state.customTests = state.customTests.slice(0, 12);
    saveState();
  }

  // Bind controls
  document.getElementById("ctTitleIn")?.addEventListener("input", (e) => { ctState.title = e.target.value; });
  document.getElementById("ctMarkSel")?.addEventListener("change", (e) => { ctState.marking = e.target.value; renderCustomTestBuilderInto(mount); });
  document.getElementById("ctDurIn")?.addEventListener("change", (e) => {
    ctState.durationManual = true;
    ctState.duration = Math.max(5, Math.min(300, Number(e.target.value) || 30));
    renderCustomTestBuilderInto(mount);
  });
  document.getElementById("ctStatusSel")?.addEventListener("change", (e) => { ctState.status = e.target.value; renderCustomTestBuilderInto(mount); });
  document.getElementById("ctTimedChk")?.addEventListener("change", (e) => { ctState.timed = e.target.checked; renderCustomTestBuilderInto(mount); });
  document.getElementById("ctShuffleChk")?.addEventListener("change", (e) => { ctState.shuffle = e.target.checked; });
  document.getElementById("ctOnlySolvedChk")?.addEventListener("change", (e) => { ctState.onlySolved = e.target.checked; renderCustomTestBuilderInto(mount); });

  mount.querySelectorAll("[data-ct-src]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.ctSrc;
    if (ctState.sources.has(k) && ctState.sources.size > 1) ctState.sources.delete(k);
    else ctState.sources.add(k);
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-yr]").forEach((b) => b.addEventListener("click", () => {
    const y = b.dataset.ctYr;
    if (y === "all") ctState.years.clear();
    else {
      if (ctState.years.has(y)) ctState.years.delete(y);
      else ctState.years.add(y);
    }
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-type]").forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.ctType;
    if (ctState.types.has(t) && ctState.types.size > 1) ctState.types.delete(t);
    else ctState.types.add(t);
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-all]").forEach((b) => b.addEventListener("click", () => {
    const s = b.dataset.ctAll;
    ctState.chs[s] = new Set(qbBanks[s].chapters.map((_, i) => i));
    if (ctState.counts[s] === 0) {
      ctState.counts[s] = 10;
      ctState.durationManual = false;
    }
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-none]").forEach((b) => b.addEventListener("click", () => {
    const s = b.dataset.ctNone;
    ctState.chs[s] = new Set();
    ctState.counts[s] = 0;
    ctState.durationManual = false;
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-cnt]").forEach((inp) => inp.addEventListener("change", () => {
    ctState.counts[inp.dataset.ctCnt] = Math.max(0, Math.min(60, Number(inp.value) || 0));
    ctState.durationManual = false;
    renderCustomTestBuilderInto(mount);
  }));
  mount.querySelectorAll("[data-ct-ch]").forEach((chk) => chk.addEventListener("change", () => {
    const [s, ci] = chk.dataset.ctCh.split(":");
    if (chk.checked) ctState.chs[s].add(Number(ci));
    else ctState.chs[s].delete(Number(ci));
    renderCustomTestBuilderInto(mount);
  }));

  mount.querySelectorAll("[data-ct-preset]").forEach((b) => b.addEventListener("click", () => {
    const pr = b.dataset.ctPreset;
    ctState.durationManual = false;
    ctState.sources = new Set(["pyq", "boost", "rb", "hcv", "set"]);
    ctState.years.clear();
    ctState.types = new Set(["mcq", "num"]);
    for (const s of ["p", "c", "m"]) ctState.chs[s] = new Set(qbBanks[s].chapters.map((_, i) => i));
    if (pr === "full75") {
      ctState.title = "Custom Full NTA Mock (75Q)";
      ctState.counts = { p: 25, c: 25, m: 25 };
      ctState.marking = "4:-1"; ctState.duration = 180; ctState.durationManual = true; ctState.status = "all";
    } else if (pr === "mini30") {
      ctState.title = "Mini Mock (30Q)";
      ctState.counts = { p: 10, c: 10, m: 10 };
      ctState.marking = "4:-1"; ctState.duration = 75; ctState.durationManual = true; ctState.status = "all";
    } else if (pr === "sprint15") {
      ctState.title = "Speed Sprint (15Q)";
      ctState.counts = { p: 5, c: 5, m: 5 };
      ctState.marking = "4:0"; ctState.duration = 30; ctState.durationManual = true; ctState.status = "all";
    } else if (pr === "wrong") {
      ctState.title = "Wrong Questions Redo";
      ctState.counts = { p: 15, c: 15, m: 15 };
      ctState.marking = "4:0"; ctState.status = "bad";
    }
    renderCustomTestBuilderInto(mount);
  }));

  document.getElementById("ctSaveOnlyBtn")?.addEventListener("click", () => {
    const pack = buildPack();
    savePreset(pack);
    toast(`Saved "${pack.title}" (${pack.questions.length} Qs)!`);
    renderCustomTestBuilderInto(mount);
  });

  document.getElementById("ctLaunchBtn")?.addEventListener("click", () => {
    const pack = buildPack();
    if (!pack.questions.length) return;
    savePreset(pack);
    try {
      localStorage.setItem(CT_KEY, JSON.stringify(pack));
      localStorage.removeItem(CT_DRAFT_KEY);
    } catch {
      toast("Storage full — try fewer saved tests or questions.");
      return;
    }
    location.href = "./cbt/index.html?pack=custom";
  });

  mount.querySelectorAll("[data-ct-run]").forEach((b) => b.addEventListener("click", () => {
    const t = savedTests.find((x) => x.id === b.dataset.ctRun);
    if (!t?.pack) return;
    try {
      localStorage.setItem(CT_KEY, JSON.stringify(t.pack));
      localStorage.removeItem(CT_DRAFT_KEY);
    } catch {}
    location.href = "./cbt/index.html?pack=custom";
  }));

  mount.querySelectorAll("[data-ct-del]").forEach((b) => b.addEventListener("click", () => {
    state.customTests = savedTests.filter((x) => x.id !== b.dataset.ctDel);
    saveState();
    renderCustomTestBuilderInto(mount);
  }));
}

// ==================== THETA BATCH 3 TEST SERIES (28 DEC 2026 -> 20 JAN 2027) ====================
const THETA_SERIES = [
  // Phase 1 — Double Track (remaining tests from Mon, 28 Dec 2026)
  {
    id: "tb3-t7", code: "T7", phase: 1, kind: "topic", date: "2026-12-28", dateLabel: "Mon, 28 Dec", slot: "9:00 – 11:00",
    triple: true, title: "Mains Topic Test · T7",
    phyDesc: "Ray Optics, Wave Optics, Dual Nature", mathDesc: "Differential Equations, Vectors, 3D Geometry",
    phyCh: [20, 21, 22], mathCh: [23, 24, 25], mcqEach: 20, numEach: 5, duration: 120,
    marking: [4, -1], note: "Triple-test Monday (9:00 T7 · 12:00 ADV-7 · 15:30 FM-2)",
  },
  {
    id: "tb3-adv7", code: "ADV-7", phase: 1, kind: "adv", date: "2026-12-28", dateLabel: "Mon, 28 Dec", slot: "12:00 – 14:00",
    triple: true, title: "Advanced Track · ADV-7",
    phyDesc: "Ray Optics & Optical Instruments (5.04%)", mathDesc: "Differential Equations (4.16%)",
    phyCh: [20], mathCh: [23], mcqEach: 9, numEach: 6, duration: 120,
    marking: [4, -1], advNote: "Prioritizes Booster/RB/HCV & recent PYQs (15P+15M = 120M). Real paper: 4 SCQ (+3/−1), 3 Multi (+4/−2), 6 Num (+4/0), 4 Match (+3/−1).",
  },
  {
    id: "tb3-fm2", code: "FM-2", phase: 1, kind: "full", mockIdx: 0, date: "2026-12-28", dateLabel: "Mon, 28 Dec", slot: "15:30 – 17:30",
    triple: true, title: "Full-Syllabus Mains · FM-2",
    phyDesc: "Full Physics Syllabus", mathDesc: "Full Maths Syllabus", chemDesc: "Full Chemistry Syllabus (PCM mode)",
    phyCh: null, mathCh: null, mcqEach: 20, numEach: 5, duration: 120,
    marking: [4, -1], note: "Skip untaught chapters; attempt everything you have studied.",
  },
  {
    id: "tb3-adv8", code: "ADV-8", phase: 1, kind: "adv", date: "2027-01-02", dateLabel: "Sat, 2 Jan", slot: "12:00 – 14:00",
    title: "Advanced Track · ADV-8",
    phyDesc: "Dual Nature of Radiation & Matter (4.05%)", mathDesc: "Vector Algebra (4.69%)",
    phyCh: [22], mathCh: [24], mcqEach: 9, numEach: 6, duration: 120,
    marking: [4, -1], advNote: "No Mains test today. Prioritizes Booster/RB/HCV & recent PYQs (15P+15M = 120M). Real pattern: SCQ/Multi/Num/Match.",
  },
  {
    id: "tb3-t8", code: "T8", phase: 1, kind: "topic", date: "2027-01-04", dateLabel: "Mon, 4 Jan", slot: "9:00 – 11:00",
    title: "Mains Topic Test · T8",
    phyDesc: "Atoms, Nuclei, Semiconductors", mathDesc: "Statistics & Probability",
    phyCh: [22, 23], mathCh: [26, 27], mcqEach: 20, numEach: 5, duration: 120,
    marking: [4, -1], note: "Final Monday topic test. ADV-9 wrap-up is on Sat, 9 Jan.",
  },
  {
    id: "tb3-adv9", code: "ADV-9", phase: 1, kind: "adv", date: "2027-01-09", dateLabel: "Sat, 9 Jan", slot: "12:00 – 14:00",
    wrap: true, title: "Advanced Final Wrap-Up · ADV-9",
    phyDesc: "Nuclei (3.14%), EM Waves (2.96%), Atoms (2.48%), Wave Optics (2.30%)",
    mathDesc: "Quadratic Eq (3.30%), Probability (3.09%), Area / App. of Integrals (2.97%)",
    phyCh: [19, 21, 22], mathCh: [3, 22, 27], mcqEach: 9, numEach: 6, duration: 120,
    marking: [4, -1], advNote: "Final Advanced test before Mains-only sprint (between Mock 2 & Mock 3).",
  },
  // Phase 2 — Mains Only (Mocks 1–14, Wed 6 Jan -> Wed 20 Jan 2027)
  { id: "tb3-m01", code: "Mock 1",  phase: 2, kind: "mock", mockIdx: 1,  date: "2027-01-06", dateLabel: "Wed, 6 Jan",  slot: "Full day" },
  { id: "tb3-m02", code: "Mock 2",  phase: 2, kind: "mock", mockIdx: 2,  date: "2027-01-08", dateLabel: "Fri, 8 Jan",  slot: "Full day" },
  { id: "tb3-m03", code: "Mock 3",  phase: 2, kind: "mock", mockIdx: 3,  date: "2027-01-10", dateLabel: "Sun, 10 Jan", slot: "Full day" },
  { id: "tb3-m04", code: "Mock 4",  phase: 2, kind: "mock", mockIdx: 4,  date: "2027-01-12", dateLabel: "Tue, 12 Jan", slot: "Full day" },
  { id: "tb3-m05", code: "Mock 5",  phase: 2, kind: "mock", mockIdx: 5,  date: "2027-01-14", dateLabel: "Thu, 14 Jan", slot: "Full day" },
  { id: "tb3-m06", code: "Mock 6",  phase: 2, kind: "mock", mockIdx: 6,  date: "2027-01-15", dateLabel: "Fri, 15 Jan", slot: "Morning" },
  { id: "tb3-m07", code: "Mock 7",  phase: 2, kind: "mock", mockIdx: 7,  date: "2027-01-16", dateLabel: "Sat, 16 Jan", slot: "Morning" },
  { id: "tb3-m08", code: "Mock 8",  phase: 2, kind: "mock", mockIdx: 8,  date: "2027-01-17", dateLabel: "Sun, 17 Jan", slot: "Morning" },
  { id: "tb3-m09", code: "Mock 9",  phase: 2, kind: "mock", mockIdx: 9,  date: "2027-01-18", dateLabel: "Mon, 18 Jan", slot: "Morning" },
  { id: "tb3-m10", code: "Mock 10", phase: 2, kind: "mock", mockIdx: 10, date: "2027-01-18", dateLabel: "Mon, 18 Jan", slot: "Afternoon" },
  { id: "tb3-m11", code: "Mock 11", phase: 2, kind: "mock", mockIdx: 11, date: "2027-01-19", dateLabel: "Tue, 19 Jan", slot: "Morning" },
  { id: "tb3-m12", code: "Mock 12", phase: 2, kind: "mock", mockIdx: 12, date: "2027-01-19", dateLabel: "Tue, 19 Jan", slot: "Afternoon" },
  { id: "tb3-m13", code: "Mock 13", phase: 2, kind: "mock", mockIdx: 13, date: "2027-01-20", dateLabel: "Wed, 20 Jan", slot: "Morning" },
  { id: "tb3-m14", code: "Mock 14", phase: 2, kind: "mock", mockIdx: 14, date: "2027-01-20", dateLabel: "Wed, 20 Jan", slot: "Afternoon" },
].map((t) => t.kind === "mock" ? {
  ...t,
  title: `Mains Full Mock · ${t.code}`,
  phyDesc: "Full Physics Syllabus", mathDesc: "Full Maths Syllabus", chemDesc: "Full Chemistry Syllabus (25 Qs · 20M+5N)",
  phyCh: null, mathCh: null, mcqEach: 20, numEach: 5, duration: 120, marking: [4, -1],
} : t);

const tsState = {
  filter: "all", // "all" | "p1" | "p2" | "pending" | "done"
  fullMode: "pcm", // "pcm" (75Q 300M 180m — Phase 2 always includes 25 Chem Qs) | "pm" (FM-2 only: 50Q 200M)
};

function tsMulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tsSeededShuffle(arr, seed) {
  const rng = tsMulberry32(seed);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function tsDaysFromToday(isoDate) {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = isoDate.split("-").map(Number);
  const targetUtc = Date.UTC(y, m - 1, d);
  return Math.round((targetUtc - todayUtc) / 86400000);
}

function tsPickForSubject(subj, chIndices, mcqWant, numWant, seed, options = {}) {
  const bank = qbBanks[subj];
  const valid = (q) => !!q.img && (q.t === "mcq" || q.t === "num") && q.a && String(q.a).trim() !== "";
  const isAdvHard = (q) => q.k === "boost" || q.k === "rb" || q.k === "hcv" || q.k === "set";

  // Full mock non-overlapping deterministic slice mode
  if (!chIndices && options.mockIdx !== undefined && !options.salt) {
    const allMcq = tsSeededShuffle(bank.q.filter((q) => valid(q) && q.t === "mcq"), 202701 + (subj === "p" ? 11 : subj === "c" ? 23 : 37));
    const allNum = tsSeededShuffle(bank.q.filter((q) => valid(q) && q.t === "num"), 202799 + (subj === "p" ? 13 : subj === "c" ? 29 : 41));
    const mStart = (options.mockIdx * mcqWant) % Math.max(1, allMcq.length - mcqWant);
    const nStart = (options.mockIdx * numWant) % Math.max(1, allNum.length - numWant);
    return [...allMcq.slice(mStart, mStart + mcqWant), ...allNum.slice(nStart, nStart + numWant)];
  }

  const targetChs = chIndices || bank.chapters.map((_, i) => i);
  // Build per-chapter buckets for balanced round-robin coverage
  const pickType = (type, want) => {
    const buckets = targetChs.map((ci, bi) => {
      const list = (bank.byCh[ci] || []).filter((q) => valid(q) && q.t === type);
      if (options.preferAdv) {
        const hard = tsSeededShuffle(list.filter(isAdvHard), seed + bi * 17 + (type === "mcq" ? 1 : 2));
        const recent = tsSeededShuffle(list.filter((q) => !isAdvHard(q) && Number(q.y || 0) >= 2024), seed + bi * 19 + 5);
        const older = tsSeededShuffle(list.filter((q) => !isAdvHard(q) && Number(q.y || 0) < 2024), seed + bi * 23 + 9);
        return [...hard, ...recent, ...older];
      }
      return tsSeededShuffle(list, seed + bi * 31 + (type === "mcq" ? 3 : 7));
    });
    const picked = [];
    const seen = new Set();
    let round = 0;
    while (picked.length < want && round < 200) {
      let added = false;
      for (const b of buckets) {
        if (round < b.length && !seen.has(b[round].id)) {
          seen.add(b[round].id);
          picked.push(b[round]);
          added = true;
          if (picked.length >= want) break;
        }
      }
      if (!added) break;
      round++;
    }
    return picked;
  };

  return [...pickType("mcq", mcqWant), ...pickType("num", numWant)];
}

function tsBuildPack(test, fullMode, salt = 0) {
  const isFull = test.kind === "full" || test.kind === "mock";
  const includeChem = test.kind === "mock" ? true : (test.kind === "full" && fullMode === "pcm");
  const seed = (test.id.split("").reduce((a, c) => a * 31 + c.charCodeAt(0), 7) + salt * 9973) >>> 0;

  const subjects = includeChem ? ["p", "c", "m"] : ["p", "m"];
  const questions = [];
  const key = {};
  let qn = 1;
  const counts = { p: 0, c: 0, m: 0 };

  for (const s of subjects) {
    const chs = s === "p" ? test.phyCh : s === "m" ? test.mathCh : null;
    const picked = tsPickForSubject(s, chs, test.mcqEach, test.numEach, seed + (s === "p" ? 1 : s === "c" ? 2 : 3), {
      preferAdv: test.kind === "adv",
      mockIdx: isFull ? test.mockIdx : undefined,
      salt,
    });
    counts[s] = picked.length;
    for (const q of picked) {
      questions.push({
        n: qn,
        qid: q.id,
        sub: s,
        ch: q.c,
        sec: q.t === "mcq" ? "A" : "B",
        type: q.t === "num" ? "num" : "mcq",
        img: q.img,
        sol: q.sol || null,
        src: q.src || "",
        y: q.y || null,
        w: q.w || 720,
        h: q.h || 240,
      });
      key[String(qn)] = String(q.a);
      qn++;
    }
  }

  const [pos, neg] = test.marking;
  const duration = includeChem ? 180 : test.duration;
  const maxMarks = questions.length * pos;
  const modeTag = isFull ? (includeChem ? "PCM 75Q" : "P+M 50Q") : test.code;
  const subtitleParts = [
    `Physics: ${counts.p}`,
    includeChem ? `Chemistry: ${counts.c}` : null,
    `Maths: ${counts.m}`,
    `${test.dateLabel} (${test.slot})`,
  ].filter(Boolean);

  return {
    id: `${test.id}-${fullMode}-${salt}-${Date.now()}`,
    seriesId: test.id,
    title: `${test.title}${isFull ? ` (${modeTag})` : ""}`,
    subtitle: `${subtitleParts.join(" · ")} · Theta Batch 3 Schedule`,
    duration,
    timed: true,
    maxMarks,
    marking: { mcq: [pos, neg], num: [pos, neg], mn: [pos, neg] },
    key,
    questions,
  };
}

function tsBestAttempt(testId) {
  const mocks = Array.isArray(state.mockLogs) ? state.mockLogs : [];
  const hits = mocks.filter((m) => m.seriesId === testId);
  if (!hits.length) return null;
  hits.sort((a, b) => (b.total / Math.max(1, b.maxMarks || 1)) - (a.total / Math.max(1, a.maxMarks || 1)));
  return { count: hits.length, best: hits[0] };
}

// ==================== CURATED 5-YEAR RESEARCH MASTER MOCKS (2027 BLUEPRINT) ====================
const CURATED_5YR_MOCKS = [
  {
    id: "cur-5yr-m1",
    badge: "Flagship · 2027 Blueprint",
    title: "5-Year Master Mock #1 (Weighted 75Q)",
    desc: "Built strictly to the 58-shift empirical 2024–2026 weights: 2 each from top anchors (Current, Ray Optics, ES, Coord, GOC, Bonding, 3D, Seq & Series, Def Int), prioritizing 2024–2026 NTA PYQs.",
    target: "172–183 / 300 (99%ile band)",
    pace: "40m Chem → 70m Phy → 70m Math",
    weights: {
      // Exact 25 P, 25 C, 25 M matching 58-shift post-cut averages
      p: [1,1,1,1,0,2,1,0,1,0,2,1,0,2,1,2,1,1,1,1,2,1,1,1], // sum = 25 (Current, Ray, ES, KTG/Thermo, Rot = 2)
      c: [1,1,1,2,1,1,1,0,1,1,1,0,1,1,2,2,0,1,1,1,1,1,0,1,1,1], // sum = 25 (Coord, Bonding, GOC = 2)
      m: [0,1,1,1,1,1,2,1,0,0,1,1,1,1,1,1,1,0,1,1,0,2,1,1,1,2,0,1], // sum = 25 (Seq&Series, Def Int, 3D = 2)
    },
  },
  {
    id: "cur-5yr-m2",
    badge: "Full Coverage · Zero Overlap",
    title: "5-Year Master Mock #2 (Consistency Drill)",
    desc: "Zero question overlap with Mock #1. Covers remaining active chapters (COM, Solids, Thermal, Redox, p-Block 13–14, Isomerism, Carboxylic, Basic Math, ITF, Trig, Indef Int, Diff, Stats) plus 58/58 anchors.",
    target: "170–180 / 300 (Balanced)",
    pace: "40m Chem → 70m Phy → 70m Math",
    weights: {
      p: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1], // sum = 25 (all 24 active P chs!)
      c: [1,1,1,1,1,1,0,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,0], // sum = 25 (covers Redox, p-Blk 13-14, Isom, Carbox)
      m: [0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1], // sum = 25
    },
  },
  {
    id: "cur-5yr-m3",
    badge: "99%ile Sprint · Zero Overlap",
    title: "5-Year Master Mock #3 (Speed Predictor)",
    desc: "Zero overlap with Mocks #1 & #2. Tuned for Session 1 speed with mechanical Math anchors first (3D, Matrices/Det, Seq & Series, Vectors, Def Int, Stats) and Optics/Modern + Physical Chem numericals.",
    target: "175–185 / 300 (Jan Session 1)",
    pace: "Sub-55m Maths 1st Pass · 70-40-70",
    weights: {
      p: [1,0,1,1,0,2,1,1,1,0,1,1,0,2,1,2,2,1,1,1,2,1,1,1], // sum = 25 (Optics + Modern + E&M heavy!)
      c: [1,1,1,1,2,1,1,0,1,2,2,0,0,1,2,1,0,1,1,1,1,1,0,1,1,1], // sum = 25 (Physical Chem rebound: Thermo, Elec, Kin = 2!)
      m: [0,1,0,1,1,1,2,1,0,0,1,1,1,1,1,2,1,0,0,0,0,2,1,2,1,2,1,1], // sum = 25 (3D, Mat, Seq, Def Int, DE = 2!)
    },
  },
];

function buildCuratedMockPack(mockIdx, salt = 0) {
  const mock = CURATED_5YR_MOCKS[mockIdx] || CURATED_5YR_MOCKS[0];
  const usedIds = new Set();
  const pickWeightedForMock = (mObj, mSeed) => {
    const out = { p: [], c: [], m: [] };
    for (const s of ["p", "c", "m"]) {
      const bank = qbBanks[s];
      const wArr = mObj.weights[s];
      const wantTotal = 25, wantMcq = 20, wantNum = 5;
      const valid = (q) => !!q.img && (q.t === "mcq" || q.t === "num") && q.a && String(q.a).trim() !== "" && !usedIds.has(q.id);
      const rankList = (arr, sSeed) => {
        const recent = tsSeededShuffle(arr.filter((q) => Number(q.y || 0) >= 2024), sSeed + 11);
        const mid = tsSeededShuffle(arr.filter((q) => Number(q.y || 0) >= 2022 && Number(q.y || 0) < 2024), sSeed + 23);
        const rest = tsSeededShuffle(arr.filter((q) => Number(q.y || 0) < 2022), sSeed + 37);
        return [...recent, ...mid, ...rest];
      };
      // Build ordered chapter slots
      const slots = [];
      wArr.forEach((cnt, ci) => { for (let k = 0; k < cnt; k++) slots.push(ci); });
      const chosenMcq = [];
      const chosenNum = [];
      // Reserve 5 numericals from spread-out chapters first (seeded so order varies)
      const numOrder = tsSeededShuffle(slots, mSeed + 91 + s.charCodeAt(0));
      const numTakenFromIdx = new Set();
      for (let si = 0; si < numOrder.length && chosenNum.length < wantNum; si++) {
        const ci = numOrder[si];
        if (numTakenFromIdx.has(ci) && chosenNum.length < wantNum - 1) continue;
        const pool = rankList((bank.byCh[ci] || []).filter((q) => valid(q) && q.t === "num"), mSeed + ci * 13);
        const hit = pool.find((q) => !chosenNum.some((x) => x.id === q.id));
        if (hit) { chosenNum.push(hit); usedIds.add(hit.id); numTakenFromIdx.add(ci); }
      }
      // Fill remaining slots with MCQs
      const remainingSlots = [...slots];
      for (const nq of chosenNum) {
        const pos = remainingSlots.indexOf(nq.c);
        if (pos >= 0) remainingSlots.splice(pos, 1);
      }
      for (const ci of remainingSlots) {
        if (chosenMcq.length >= wantMcq) break;
        const pool = rankList((bank.byCh[ci] || []).filter((q) => valid(q) && q.t === "mcq"), mSeed + ci * 17 + 3);
        const hit = pool.find((q) => !chosenMcq.some((x) => x.id === q.id));
        if (hit) { chosenMcq.push(hit); usedIds.add(hit.id); }
      }
      // Fallback fill if any chapter ran short of 2024-26 MCQs/Numericals
      if (chosenMcq.length < wantMcq) {
        const extra = rankList(bank.q.filter((q) => valid(q) && q.t === "mcq"), mSeed + 503);
        for (const q of extra) { if (chosenMcq.length >= wantMcq) break; chosenMcq.push(q); usedIds.add(q.id); }
      }
      if (chosenNum.length < wantNum) {
        const extra = rankList(bank.q.filter((q) => valid(q) && q.t === "num"), mSeed + 607);
        for (const q of extra) { if (chosenNum.length >= wantNum) break; chosenNum.push(q); usedIds.add(q.id); }
      }
      out[s] = [...chosenMcq.slice(0, wantMcq), ...chosenNum.slice(0, wantNum)];
      // Keep exact 25 even if bank edge case
      if (out[s].length < wantTotal) {
        const extra = rankList(bank.q.filter(valid), mSeed + 709);
        for (const q of extra) { if (out[s].length >= wantTotal) break; out[s].push(q); usedIds.add(q.id); }
      }
    }
    return out;
  };

  // Run sequentially 0..mockIdx so default sets (salt=0) are strictly non-overlapping across all 3 mocks!
  let selected = null;
  for (let i = 0; i <= mockIdx; i++) {
    const mSeed = (2027051 + i * 7919 + (i === mockIdx ? salt * 9973 : 0)) >>> 0;
    selected = pickWeightedForMock(CURATED_5YR_MOCKS[i], mSeed);
  }

  const questions = [];
  const key = {};
  let qn = 1;
  for (const s of ["p", "c", "m"]) {
    for (const q of selected[s]) {
      questions.push({
        n: qn,
        qid: q.id,
        sub: s,
        ch: q.c,
        sec: q.t === "mcq" ? "A" : "B",
        type: q.t === "num" ? "num" : "mcq",
        img: q.img,
        sol: q.sol || null,
        src: q.src || "",
        y: q.y || null,
        w: q.w || 720,
        h: q.h || 240,
      });
      key[String(qn)] = String(q.a);
      qn++;
    }
  }
  const recentCnt = questions.filter((q) => Number(q.y || 0) >= 2024).length;
  return {
    id: `${mock.id}-${salt}-${Date.now()}`,
    seriesId: mock.id,
    title: mock.title,
    subtitle: `25P + 25C + 25M (20 MCQ + 5 Num each) · ${recentCnt}/75 from 2024–2026 NTA PYQs · ${mock.pace}`,
    duration: 180,
    timed: true,
    maxMarks: questions.length * 4,
    marking: { mcq: [4, -1], num: [4, -1], mn: [4, -1] },
    key,
    questions,
  };
}

async function renderTestSeriesInto(mount) {
  if (!mount) return;
  mount.innerHTML = `<div class="card empty-state">Loading PYQ Bank (8,432 questions) for Theta Batch 3 Practice Tests…</div>`;
  try {
    await Promise.all(["p", "c", "m"].map((s) => qbLoadBank(s)));
  } catch (err) {
    mount.innerHTML = `<div class="card empty-state">Could not load question banks (${esc(err.message)}).</div>`;
    return;
  }
  if (!document.body.contains(mount)) return;

  const doneCount = THETA_SERIES.filter((t) => tsBestAttempt(t.id)).length;
  const p1Tests = THETA_SERIES.filter((t) => t.phase === 1);
  const p2Tests = THETA_SERIES.filter((t) => t.phase === 2);
  const nextPending = THETA_SERIES.find((t) => !tsBestAttempt(t.id)) || THETA_SERIES[0];
  const nextDays = tsDaysFromToday(nextPending.date);
  const nextWhen = nextDays === 0 ? "Today" : nextDays === 1 ? "Tomorrow" : nextDays > 1 ? `In ${nextDays} days` : `${Math.abs(nextDays)}d ago`;

  const matchFilter = (t) => {
    const done = !!tsBestAttempt(t.id);
    if (tsState.filter === "p1") return t.phase === 1;
    if (tsState.filter === "p2") return t.phase === 2;
    if (tsState.filter === "pending") return !done;
    if (tsState.filter === "done") return done;
    return true;
  };

  const renderCard = (t) => {
    const att = tsBestAttempt(t.id);
    const isFull = t.kind === "full" || t.kind === "mock";
    const includeChem = t.kind === "mock" ? true : (t.kind === "full" && tsState.fullMode === "pcm");
    const qTotal = (t.mcqEach + t.numEach) * (includeChem ? 3 : 2);
    const maxMarks = qTotal * t.marking[0];
    const dur = includeChem ? 180 : t.duration;
    const typeCls = t.kind === "adv" ? "adv" : t.kind === "topic" ? "topic" : t.kind === "full" ? "full" : "mock";
    const typeLbl = t.kind === "adv" ? "Advanced Track" : t.kind === "topic" ? "Mains Topic" : t.kind === "full" ? "Full Mains" : "Mains Mock · PCM";
    const days = tsDaysFromToday(t.date);
    const dayTag = days === 0 ? "Today" : days === 1 ? "Tomorrow" : days > 1 ? `in ${days}d` : "";

    return `
      <article class="ts-card ${att ? "is-done" : ""} ${t.triple && !att ? "is-triple" : ""} ${t.wrap && !att ? "is-wrap" : ""}">
        <div class="ts-card-head">
          <div style="min-width:0">
            <div class="ts-badges">
              <span class="ts-pill date">${esc(t.dateLabel)}${dayTag ? ` · ${dayTag}` : ""}</span>
              <span class="ts-pill ${typeCls}">${typeLbl}</span>
              ${t.triple ? `<span class="ts-pill full">3-Test Day</span>` : ""}
              ${att ? `<span class="ts-pill done">✓ ${att.best.total}/${att.best.maxMarks || maxMarks}</span>` : ""}
            </div>
            <h4 class="ts-card-title">${esc(t.title)}</h4>
          </div>
        </div>
        <div class="ts-syll">
          <div><strong>Physics:</strong> ${esc(t.phyDesc)}</div>
          ${includeChem ? `<div><strong>Chemistry:</strong> ${esc(t.chemDesc || "Full Chemistry Syllabus (25 Qs · 20M+5N)")}</div>` : ""}
          <div><strong>Maths:</strong> ${esc(t.mathDesc)}</div>
        </div>
        <div class="ts-meta">
          <span>${esc(t.slot)}</span>
          <span>· ${qTotal} Qs (${t.mcqEach}M+${t.numEach}N/subj)</span>
          <span>· ${maxMarks} Marks</span>
          <span>· ${dur}m</span>
          <span>· +${t.marking[0]}/−${Math.abs(t.marking[1])}</span>
        </div>
        ${t.advNote ? `<div class="ts-adv-note">${esc(t.advNote)}</div>` : t.note ? `<div class="ts-adv-note">${esc(t.note)}</div>` : ""}
        <div class="ts-actions">
          <button class="btn-primary" style="padding:6px 13px;font-size:12.5px" data-ts-start="${t.id}">
            ${att ? "Retake Test →" : "Start CBT Test →"}
          </button>
          <button class="btn-subtle" style="padding:5px 10px;font-size:12px" data-ts-shuffle="${t.id}" title="Generate a brand-new set of questions">Fresh Set</button>
          <button class="btn-xs" data-ts-edit="${t.id}" title="Open this test's chapters in Build Test">Customize</button>
        </div>
      </article>
    `;
  };

  const p1Shown = p1Tests.filter(matchFilter);
  const p2Shown = p2Tests.filter(matchFilter);

  mount.innerHTML = `
    <div class="cur-mock-wrap">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div style="min-width:220px;flex:1">
          <div class="hero-eyebrow" style="margin-bottom:2px">CURATED FROM 5-YEAR ARCHIVE · 58 POST-CUT SHIFTS (2024–2026)</div>
          <h2 class="section-title" style="font-size:19px;font-family:var(--font-serif);margin:2px 0 4px">
            Perfect 2027 Practice Pack (3 Full 75Q Mocks · Zero Overlap)
          </h2>
          <div class="section-sub">
            Weighted to exact 58-shift chapter frequencies (<strong>25P + 25C + 25M</strong> · <strong>20 MCQ + 5 Num</strong> each · <strong>180 min</strong> · <strong>+4/−1</strong>), prioritizing <strong>2024–2026 official NTA PYQs</strong> with full post-submit solutions, formulas &amp; tricks.
          </div>
        </div>
        <button class="btn-subtle" data-go="weightage" style="font-size:12px">58-Shift Blueprint →</button>
      </div>
      <div class="cur-mock-grid">
        ${CURATED_5YR_MOCKS.map((m, idx) => {
          const att = tsBestAttempt(m.id);
          return `
            <article class="cur-mock-card ${att ? "is-done" : ""}">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                <span class="ts-pill full">${esc(m.badge)}</span>
                ${att ? `<span class="ts-pill done">✓ ${att.best.total}/${att.best.maxMarks || 300}</span>` : ""}
              </div>
              <h4 class="cur-mock-title">${esc(m.title)}</h4>
              <div class="cur-mock-desc">${esc(m.desc)}</div>
              <div style="font-size:11.6px;color:var(--ink-muted)">
                <strong>Target:</strong> ${esc(m.target)}<br>
                <strong>Pace:</strong> ${esc(m.pace)}
              </div>
              <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:2px">
                <button class="btn-primary" style="padding:6px 12px;font-size:12.5px" data-cur-start="${idx}">${att ? "Retake 75Q →" : "Start 75Q Test →"}</button>
                <button class="btn-subtle" style="padding:5px 10px;font-size:12px" data-cur-shuffle="${idx}">Fresh Variant</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </div>

    <div class="ts-highlight">
      <div class="ts-highlight-top">
        <div>
          <div class="hero-eyebrow">THETA ACADEMY · BATCH 3 DOUBLE TRACK · 28 DEC 2026 → 20 JAN 2027</div>
          <h2 class="section-title" style="font-size:20px;font-family:var(--font-serif);margin:3px 0 4px">
            Upcoming Practice Test Series (${doneCount}/20 Completed)
          </h2>
          <div class="section-sub">
            Every remaining test from <strong>Mon, 28 Dec</strong> (T7, ADV-7, FM-2) through the final <strong>Wed, 20 Jan</strong> mocks — built from your 8,432 PYQ Bank with <strong>zero duplicate questions</strong> across all 15 full mocks.
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn-primary" data-ts-start="${nextPending.id}">Start Next: ${esc(nextPending.code)} (${nextWhen}) →</button>
        </div>
      </div>
      <div class="plan-kpi-grid">
        <div class="plan-kpi">
          <span class="plan-kpi-lbl">Next Test Day</span>
          <span class="plan-kpi-val">${esc(nextPending.dateLabel)}</span>
          <span class="plan-kpi-sub">${esc(nextPending.code)} · ${nextWhen}</span>
        </div>
        <div class="plan-kpi">
          <span class="plan-kpi-lbl">Phase 1 · Double Track</span>
          <span class="plan-kpi-val">6 Tests</span>
          <span class="plan-kpi-sub">T7, ADV-7, FM-2, ADV-8, T8, ADV-9</span>
        </div>
        <div class="plan-kpi">
          <span class="plan-kpi-lbl">Phase 2 · Mains Sprint</span>
          <span class="plan-kpi-val">14 Mocks</span>
          <span class="plan-kpi-sub">Wed 6 Jan → Wed 20 Jan</span>
        </div>
        <div class="plan-kpi">
          <span class="plan-kpi-lbl">Progress</span>
          <span class="plan-kpi-val">${doneCount} / 20</span>
          <span class="plan-kpi-sub">Auto-synced to Mock Log &amp; Heatmap</span>
        </div>
      </div>
    </div>

    <div class="ts-controls">
      <div class="ct-chip-group">
        ${[
          ["all", `All (${THETA_SERIES.length})`],
          ["p1", `Phase 1 · Double Track (${p1Tests.length})`],
          ["p2", `Phase 2 · Mains Mocks (${p2Tests.length})`],
          ["pending", `Pending (${THETA_SERIES.length - doneCount})`],
          ["done", `Completed (${doneCount})`],
        ].map(([k, lbl]) => `
          <button class="chip ${tsState.filter === k ? "active" : ""}" data-ts-filter="${k}">${lbl}</button>
        `).join("")}
      </div>
      <div class="ts-mode-toggle" title="Phase 2 Mocks 1–14 always include 25 Chem Qs (75Q PCM). Toggle FM-2 between P+M (50Q) and full PCM (75Q).">
        <button class="ts-mode-btn ${tsState.fullMode === "pm" ? "active" : ""}" data-ts-mode="pm">FM-2: P+M · 50Q</button>
        <button class="ts-mode-btn ${tsState.fullMode === "pcm" ? "active" : ""}" data-ts-mode="pcm">All +Chem · 75Q (300M)</button>
      </div>
    </div>

    ${p1Shown.length ? `
      <div class="ts-phase-title">
        <h3>Phase 1 · Double Track (Mon 28 Dec → Sat 9 Jan)</h3>
        <span class="section-sub">Mains topic tests, Advanced chapter tests &amp; FM-2 · Advanced wraps up Sat 9 Jan</span>
      </div>
      <div class="ts-list">${p1Shown.map(renderCard).join("")}</div>
    ` : ""}

    ${p2Shown.length ? `
      <div class="ts-phase-title">
        <h3>Phase 2 · Mains-Only Sprint (Wed 6 Jan → Wed 20 Jan)</h3>
        <span class="section-sub">Mocks 1–14 · 75Q PCM (25P + 25C + 25M · 300M · 180m) · Non-overlapping seeded sets from PYQ Bank · Double-headers on Jan 18, 19 &amp; 20</span>
      </div>
      <div class="ts-list">${p2Shown.map(renderCard).join("")}</div>
    ` : ""}

    ${!p1Shown.length && !p2Shown.length ? `
      <div class="card empty-state">No tests match this filter yet.</div>
    ` : ""}
  `;

  const launchSeriesTest = (id, salt = 0) => {
    const t = THETA_SERIES.find((x) => x.id === id);
    if (!t) return;
    const pack = tsBuildPack(t, tsState.fullMode, salt);
    if (!pack.questions.length) {
      toast("Could not build questions for this test.");
      return;
    }
    try {
      localStorage.setItem(CT_KEY, JSON.stringify(pack));
      localStorage.removeItem(CT_DRAFT_KEY);
    } catch {
      toast("Storage full — clear old saved custom tests first.");
      return;
    }
    location.href = "./cbt/index.html?pack=custom";
  };

  const launchCuratedMock = (idx, salt = 0) => {
    const pack = buildCuratedMockPack(Number(idx), salt);
    if (!pack.questions.length) {
      toast("Could not build questions for this curated mock.");
      return;
    }
    try {
      localStorage.setItem(CT_KEY, JSON.stringify(pack));
      localStorage.removeItem(CT_DRAFT_KEY);
    } catch {
      toast("Storage full — clear old saved custom tests first.");
      return;
    }
    location.href = "./cbt/index.html?pack=custom";
  };
  mount.querySelectorAll("[data-cur-start]").forEach((b) => b.addEventListener("click", () => launchCuratedMock(b.dataset.curStart, 0)));
  mount.querySelectorAll("[data-cur-shuffle]").forEach((b) => b.addEventListener("click", () => launchCuratedMock(b.dataset.curShuffle, Math.floor(Math.random() * 10000) + 1)));
  mount.querySelectorAll("[data-go='weightage']").forEach((b) => b.addEventListener("click", () => switchView("weightage")));

  mount.querySelectorAll("[data-ts-filter]").forEach((b) => b.addEventListener("click", () => {
    tsState.filter = b.dataset.tsFilter;
    renderTestSeriesInto(mount);
  }));
  mount.querySelectorAll("[data-ts-mode]").forEach((b) => b.addEventListener("click", () => {
    tsState.fullMode = b.dataset.tsMode;
    renderTestSeriesInto(mount);
  }));
  mount.querySelectorAll("[data-ts-start]").forEach((b) => b.addEventListener("click", () => launchSeriesTest(b.dataset.tsStart, 0)));
  mount.querySelectorAll("[data-ts-shuffle]").forEach((b) => b.addEventListener("click", () => launchSeriesTest(b.dataset.tsShuffle, Math.floor(Math.random() * 10000) + 1)));
  mount.querySelectorAll("[data-ts-edit]").forEach((b) => b.addEventListener("click", () => {
    const t = THETA_SERIES.find((x) => x.id === b.dataset.tsEdit);
    if (!t) return;
    const isFull = t.kind === "full" || t.kind === "mock";
    const includeChem = t.kind === "mock" ? true : (t.kind === "full" && tsState.fullMode === "pcm");
    ctState.title = t.title;
    ctState.counts = {
      p: t.mcqEach + t.numEach,
      c: includeChem ? (t.mcqEach + t.numEach) : 0,
      m: t.mcqEach + t.numEach,
    };
    ctState.chs = {
      p: new Set(t.phyCh || qbBanks.p.chapters.map((_, i) => i)),
      c: includeChem ? new Set(qbBanks.c.chapters.map((_, i) => i)) : new Set(),
      m: new Set(t.mathCh || qbBanks.m.chapters.map((_, i) => i)),
    };
    ctState.sources = new Set(t.kind === "adv" ? ["boost", "rb", "hcv", "set", "pyq"] : ["pyq", "boost", "rb", "hcv", "set"]);
    ctState.years.clear();
    ctState.types = new Set(["mcq", "num"]);
    ctState.status = "all";
    ctState.marking = `${t.marking[0]}:${t.marking[1]}`;
    ctState.duration = includeChem ? 180 : t.duration;
    ctState.durationManual = true;
    ctState.timed = true;
    pracState.tab = "build";
    renderPractice();
  }));
}

function renderPractice() {
  const view = document.getElementById("view-practice");
  if (!view) return;
  syncPracticeFromStorage();

  const mocks = Array.isArray(state.mockLogs) ? state.mockLogs : [];
  const mistakes = Array.isArray(state.mistakes) ? state.mistakes : [];
  const openMistakes = mistakes.filter((m) => !m.resolved).length;
  const stStats = getStudyStreakStats();
  const fullMocks = mocks.filter((m) => !m.maxMarks || m.maxMarks === 300);
  const bestScore = fullMocks.length ? Math.max(...fullMocks.map((m) => Number(m.total || 0))) : (mocks.length ? Math.max(...mocks.map((m) => Math.round((m.total / (m.maxMarks || 300)) * 300))) : null);
  const avgScore = mocks.length ? Math.round(mocks.reduce((s, m) => s + Math.round((m.total / (m.maxMarks || 300)) * 300), 0) / mocks.length) : null;
  const allCards = buildFlashcardDeck();
  const now = Date.now();
  const srMap = state.cardSR || {};
  const dueCount = allCards.filter((c) => !srMap[c.id] || srMap[c.id].due <= now).length;

  let bodyHtml = "";

  if (pracState.tab === "series") {
    bodyHtml = `<div id="tsMount"></div>`;
  } else if (pracState.tab === "pyqbank") {
    bodyHtml = `<div id="qbMount"></div>`;
  } else if (pracState.tab === "advkb") {
    bodyHtml = `<div id="kbAdvMount"></div>`;
  } else if (pracState.tab === "rxndb") {
    bodyHtml = `<div id="kbRxnMount"></div>`;
  } else if (pracState.tab === "build") {
    bodyHtml = `<div id="ctMount"></div>`;
  } else if (pracState.tab === "sprint") {
    bodyHtml = `<div id="view-marathon" class="mar-embedded active"></div>`;
  } else if (pracState.tab === "cbt") {
    const cbtRuns = mocks.filter((m) => m.source === "cbt");
    bodyHtml = `
      <div class="prac-cbt-banner">
        <div>
          <div class="hero-eyebrow">OPEN JEE MAIN CBT SIMULATOR · NO LOGIN · NO LOCK</div>
          <h2 class="section-title" style="font-size:20px;margin:2px 0 4px">FM-1 · Full Syllabus Mock Test (75 Questions)</h2>
          <div class="section-sub">Authentic NTA pattern (25 Phy + 25 Chem + 25 Maths · 60 MCQ + 15 Numerical · +4 / −1). <strong>175+ Clock:</strong> Chem 40m → Phy 65m → Math 60m → 15m Buffer (target 46+ ✓, ≤ 5 ✗). Scores auto-save to Mock Log &amp; Heatmap.</div>
        </div>
        <div class="prac-cbt-modes">
          <a class="prac-mode-card" href="./cbt/index.html">
            <strong>Full Syllabus Mock →</strong>
            <span>75 Qs · 300 Marks · 180 min</span>
          </a>
          <button class="prac-mode-card" style="text-align:left;cursor:pointer" data-prac-jump="build">
            <strong>Build Custom Test →</strong>
            <span>Pick chapters, years, counts &amp; timer</span>
          </button>
          <a class="prac-mode-card" href="./cbt/index.html">
            <strong>Subject Mini-Tests →</strong>
            <span>Pick Physics / Chem / Maths (25 Qs)</span>
          </a>
          <button class="prac-mode-card" style="text-align:left;cursor:pointer" data-prac-jump="mocks">
            <strong>Score &amp; Percentile Log →</strong>
            <span>${mocks.length} attempt${mocks.length === 1 ? "" : "s"} logged</span>
          </button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <a class="btn-primary" href="./cbt/index.html" style="text-decoration:none">Launch FM-1 CBT Mock →</a>
          <button class="btn-subtle" data-prac-jump="build">+ Build Custom Test</button>
          <span class="section-sub">Uses local packs — 100% offline-ready.</span>
        </div>
      </div>

      ${cbtRuns.length ? `
        <div class="card" style="margin-top:16px">
          <div class="section-head" style="margin-top:0">
            <h3 class="section-title">Recent CBT Attempts</h3>
            <button class="btn-xs" data-prac-jump="mocks">All Mock Logs →</button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Test</th><th>P / C / M</th><th>Total</th><th>Est. %ile</th><th>Accuracy</th></tr></thead>
              <tbody>
                ${cbtRuns.slice(0, 6).map((m) => {
                  const sc = m.maxMarks && m.maxMarks !== 300 ? Math.round((m.total / m.maxMarks) * 300) : m.total;
                  return `<tr>
                    <td class="tabular">${esc(m.date)}</td>
                    <td><strong>${esc(m.name)}</strong></td>
                    <td class="tabular">${m.p} / ${m.c} / ${m.m}</td>
                    <td class="tabular"><strong>${m.total}/${m.maxMarks || 300}</strong></td>
                    <td class="tabular">${estimatePercentile(sc)}%ile</td>
                    <td class="tabular">${m.accuracy ?? "—"}%</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : `
        <div class="card" style="margin-top:16px">
          <strong>What's inside the Practice Workspace</strong>
          <div class="prac-grid-2" style="margin-top:10px">
            <div class="prac-mistake-card"><strong>📊 Mock Log &amp; Percentile Curve</strong><span class="section-sub">Track coaching + CBT scores out of 300 with trend charts and estimated JEE Main percentile.</span></div>
            <div class="prac-mistake-card"><strong>📝 Mistake &amp; Error Notebook</strong><span class="section-sub">Tag silly errors, concept gaps, and calc misses by chapter (<code>P1–M21</code>) and check them off as resolved.</span></div>
            <div class="prac-mistake-card"><strong>🗂️ ${allCards.length} KaTeX Flashcards</strong><span class="section-sub">Spaced-repetition flip deck built straight from your NCERT 77 + HCV formulas (${window.JEE_NCERT_77?.meta?.totalFormulas || 297}) &amp; traps (${window.JEE_NCERT_77?.meta?.totalTraps || 257}).</span></div>
            <div class="prac-mistake-card"><strong>🔥 Study Streak &amp; 12-Week Heatmap</strong><span class="section-sub">Auto-logs completed Pomodoro sprints &amp; CBT runs so your daily consistency stays visible.</span></div>
          </div>
        </div>
      `}
    `;
  } else if (pracState.tab === "mocks") {
    bodyHtml = `
      <div class="card" style="margin-bottom:14px">
        <div class="section-head" style="margin-top:0">
          <h2 class="section-title">Log a Mock Test Score</h2>
          <a class="btn-xs" href="./cbt/index.html" style="text-decoration:none">Take FM-1 CBT →</a>
        </div>
        <form id="mockLogForm" class="prac-form">
          <div class="prac-field"><label>Date</label><input type="date" id="mlDate" value="${stStats.todayStr}" required /></div>
          <div class="prac-field" style="grid-column:span 2"><label>Test Name</label><input type="text" id="mlName" placeholder="e.g. QFT-3 / Allen Major / PYQ Jan S1" required /></div>
          <div class="prac-field"><label>Physics (/100)</label><input type="number" id="mlP" min="-25" max="100" value="0" required /></div>
          <div class="prac-field"><label>Chem (/100)</label><input type="number" id="mlC" min="-25" max="100" value="0" required /></div>
          <div class="prac-field"><label>Maths (/100)</label><input type="number" id="mlM" min="-25" max="100" value="0" required /></div>
          <div class="prac-field"><label>Accuracy %</label><input type="number" id="mlAcc" min="0" max="100" placeholder="Optional" /></div>
          <div class="prac-field" style="grid-column:span 2"><label>Notes / Takeaways</label><input type="text" id="mlNotes" placeholder="Time management, skipped Qs…" /></div>
          <button type="submit" class="btn-primary" style="height:35px">+ Add Score</button>
        </form>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div class="section-head" style="margin-top:0">
          <h2 class="section-title">Score Trend (Scaled / 300)</h2>
          <span class="section-sub">${mocks.length} test${mocks.length === 1 ? "" : "s"} recorded</span>
        </div>
        ${buildScoreChartSvg(mocks)}
      </div>

      ${mocks.length ? `
        <div class="table-card">
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Test</th><th>P / C / M</th><th>Total</th><th>Est. %ile</th><th>Acc</th><th>Notes</th><th></th></tr></thead>
              <tbody>
                ${mocks.map((m) => {
                  const sc = m.maxMarks && m.maxMarks !== 300 ? Math.round((m.total / m.maxMarks) * 300) : m.total;
                  return `<tr>
                    <td class="tabular">${esc(m.date)}</td>
                    <td><strong>${esc(m.name)}</strong>${m.source === "cbt" ? ` <span class="plan-ok-tag">CBT</span>` : ""}</td>
                    <td class="tabular">${m.p} / ${m.c} / ${m.m}</td>
                    <td class="tabular"><strong>${m.total}/${m.maxMarks || 300}</strong></td>
                    <td class="tabular">${estimatePercentile(sc)}%ile</td>
                    <td class="tabular">${m.accuracy !== null && m.accuracy !== undefined && m.accuracy !== "" ? m.accuracy + "%" : "—"}</td>
                    <td style="font-size:12px;color:var(--ink-secondary);max-width:220px">${esc(m.notes || "")}</td>
                    <td><button class="btn-xs" data-del-mock="${esc(m.id)}">✕</button></td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}
    `;
  } else if (pracState.tab === "mistakes") {
    if (!workedSolBank) {
      ensureWorkedSolBank().then(() => {
        if (activeView === "practice" && pracState.tab === "mistakes") renderPractice();
      });
    }
    const filtered = mistakes.filter((m) => {
      if (pracState.mkSubj !== "All" && m.subject !== pracState.mkSubj) return false;
      if (pracState.mkCat !== "All" && m.category !== pracState.mkCat) return false;
      if (pracState.mkOnlyOpen && m.resolved) return false;
      return true;
    });
    const catCounts = MISTAKE_CATS.map((c) => ({ c, n: mistakes.filter((m) => m.category === c && !m.resolved).length })).filter((x) => x.n > 0);

    bodyHtml = `
      <div class="card" style="margin-bottom:14px">
        <h2 class="section-title" style="margin:0 0 10px">Log a Mistake / Weak Pattern</h2>
        <form id="mistakeForm" class="prac-form">
          <div class="prac-field"><label>Subject</label>
            <select id="mkSubjIn">
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
            </select>
          </div>
          <div class="prac-field"><label>Chapter</label>
            <select id="mkChIn">
              ${DATA.chapters.map((c) => `<option value="${esc(c.id)}">${esc(c.code)} · ${esc(c.title.slice(0, 32))}</option>`).join("")}
            </select>
          </div>
          <div class="prac-field"><label>Error Type</label>
            <select id="mkCatIn">${MISTAKE_CATS.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select>
          </div>
          <div class="prac-field"><label>Question Ref</label><input type="text" id="mkRefIn" placeholder="e.g. FM-1 Q#14" /></div>
          <div class="prac-field" style="grid-column:span 2"><label>What went wrong &amp; fix / rule</label><input type="text" id="mkNoteIn" placeholder="Forgot negative zero error gets added…" required /></div>
          <button type="submit" class="btn-primary" style="height:35px">+ Save Mistake</button>
        </form>
      </div>

      <div id="kbCoachHost"></div>
      ${catCounts.length ? `
        <div class="toolbar-row" style="margin-bottom:10px">
          <div class="filter-group">
            ${catCounts.map((x) => `<span class="prac-cat-pill">${esc(x.c)}: ${x.n} open</span>`).join("")}
          </div>
        </div>
      ` : ""}

      <div class="toolbar-row">
        <div class="filter-group">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) => `<button class="chip ${pracState.mkSubj === s ? "active" : ""}" data-mk-subj="${s}">${s}</button>`).join("")}
        </div>
        <div class="filter-group">
          <select id="mkCatFilter" class="toc-select" style="padding:5px 8px;font-size:12px">
            <option value="All">All Error Types</option>
            ${MISTAKE_CATS.map((c) => `<option value="${esc(c)}" ${pracState.mkCat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>
          <label style="display:flex;align-items:center;gap:5px;font-size:12px;cursor:pointer">
            <input type="checkbox" id="mkOpenChk" ${pracState.mkOnlyOpen ? "checked" : ""} /> Unresolved only
          </label>
        </div>
      </div>

      <div class="prac-mistake-list">
        ${filtered.length ? filtered.map((m) => {
          const ch = chapterById.get(m.chapterId);
          const mkQid = m.qid || (String(m.qRef || "").match(/^([pcm]:[^\s·]+)/)?.[1] || "");
          const mkSol = mkQid && workedSolBank ? workedSolBank[mkQid] : null;
          return `
            <div class="prac-mistake-card ${m.resolved ? "resolved" : ""}">
              <div class="prac-mistake-top">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="subj-tag subj-${esc(m.subject)}">${esc(ch ? ch.code : m.subject)}</span>
                  <span class="prac-cat-pill">${esc(m.category)}</span>
                  ${m.qRef ? `<span class="mono" style="font-size:11px;color:var(--ink-muted)">${esc(m.qRef)}</span>` : ""}
                  <span style="font-size:11px;color:var(--ink-muted)">${esc(m.date || "")}</span>
                </div>
                <div style="display:flex;gap:6px;align-items:center">
                  ${ch ? `<button class="btn-xs" data-open-page="${ch.startPage}">Revise ${esc(ch.code)} →</button>` : ""}
                  <button class="btn-xs" data-toggle-mk="${esc(m.id)}">${m.resolved ? "Reopen" : "✓ Resolved"}</button>
                  <button class="btn-xs" data-del-mk="${esc(m.id)}">✕</button>
                </div>
              </div>
              <div style="font-size:13.5px;line-height:1.5;color:var(--ink)">${esc(m.note)}</div>
              ${mkSol ? `
                <details class="mk-sol-details">
                  <summary>View Worked Solution (${esc(mkQid)})</summary>
                  <div style="margin-top:8px">${renderInlineWorkedSolCard(mkSol)}</div>
                </details>
              ` : ""}
            </div>
          `;
        }).join("") : `<div class="card empty-state">No mistakes logged here yet — great start! Add wrong questions above to revise smarter.</div>`}
      </div>
    `;
  } else if (pracState.tab === "flashcards") {
    const deck = allCards.filter((c) => {
      if (pracState.fcSubj !== "All" && c.subject !== pracState.fcSubj) return false;
      if (pracState.fcDeck !== "all" && c.type !== pracState.fcDeck) return false;
      if (pracState.fcOnlyDue) {
        const sr = srMap[c.id];
        if (sr && sr.due > now) return false;
      }
      return true;
    });
    if (pracState.fcIdx >= deck.length) pracState.fcIdx = 0;
    const card = deck[pracState.fcIdx] || null;
    const reviewedCount = Object.keys(srMap).length;

    bodyHtml = `
      <div class="toolbar-row">
        <div class="filter-group">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) => `<button class="chip ${pracState.fcSubj === s ? "active" : ""}" data-fc-subj="${s}">${s === "Mathematics" ? "Math" : s}</button>`).join("")}
        </div>
        <div class="filter-group">
          <button class="chip ${pracState.fcDeck === "all" ? "active" : ""}" data-fc-deck="all">All (${allCards.length})</button>
          <button class="chip ${pracState.fcDeck === "formula" ? "active" : ""}" data-fc-deck="formula">Formulas (${window.JEE_NCERT_77?.meta?.totalFormulas || 297})</button>
          <button class="chip ${pracState.fcDeck === "trap" ? "active" : ""}" data-fc-deck="trap">Traps (${window.JEE_NCERT_77?.meta?.totalTraps || 257})</button>
          <label style="display:flex;align-items:center;gap:5px;font-size:12px;cursor:pointer">
            <input type="checkbox" id="fcDueChk" ${pracState.fcOnlyDue ? "checked" : ""} /> Due only
          </label>
        </div>
      </div>

      ${card ? `
        <div class="prac-fc-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--ink-muted)">
            <span>Card ${pracState.fcIdx + 1} of ${deck.length} · ${reviewedCount} reviewed overall</span>
            <span>${dueCount} due today</span>
          </div>
          <div class="prac-fc-card" id="fcCardBox" role="button" tabindex="0" aria-label="Flip flashcard">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <span class="subj-tag subj-${esc(card.subject)}">${esc(card.subject)} · ${card.type === "formula" ? "FORMULA" : "JEE TRAP"}</span>
              <span class="section-sub">${esc(card.chapterTitle)}</span>
            </div>
            ${!pracState.fcFlipped ? `
              <div class="prac-fc-front">${ncertRich(card.front)}</div>
              <div style="text-align:center;font-size:12px;color:var(--ink-muted)">Tap card to reveal answer →</div>
            ` : `
              <div class="prac-fc-back">
                <strong style="font-size:15px;color:var(--ink)">${ncertRich(card.front)}</strong>
                ${card.type === "formula" ? `
                  <div class="prac-fc-eq">${ncertKatex(card.latex, true)}</div>
                  ${card.symbols ? `<div><strong>Symbols:</strong> ${ncertRich(card.symbols)}</div>` : ""}
                  ${card.units ? `<div><strong>Units:</strong> ${ncertRich(card.units)}</div>` : ""}
                  ${card.validity ? `<div><strong>Validity:</strong> ${ncertRich(card.validity)}</div>` : ""}
                ` : `<div>${ncertRich(card.detail)}</div>`}
              </div>
            `}
          </div>
          ${pracState.fcFlipped ? `
            <div class="prac-fc-rate">
              <button class="prac-rate-btn r-again" data-fc-rate="0">Again<span>Repeat now</span></button>
              <button class="prac-rate-btn r-hard" data-fc-rate="1">Hard<span>1 day</span></button>
              <button class="prac-rate-btn r-good" data-fc-rate="3">Good<span>3+ days</span></button>
              <button class="prac-rate-btn r-easy" data-fc-rate="7">Easy<span>7+ days</span></button>
            </div>
          ` : `
            <div style="display:flex;justify-content:space-between;gap:8px">
              <button class="btn-subtle" id="fcPrevBtn">← Prev</button>
              <button class="btn-primary" id="fcFlipBtn">Reveal Answer</button>
              <button class="btn-subtle" id="fcNextBtn">Skip →</button>
            </div>
          `}
        </div>
      ` : `<div class="card empty-state">All due cards finished in this deck! Uncheck "Due only" to keep revising.</div>`}
    `;
  } else {
    // Study Log & 12-week Heatmap
    const weeks = [];
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    // Align end of grid to today (84 days = 12 weeks)
    for (let w = 11; w >= 0; w--) {
      const col = [];
      for (let d = 6; d >= 0; d--) {
        const dt = new Date(start.getTime() - (w * 7 + d) * 86400000);
        const iso = dt.toISOString().slice(0, 10);
        const mins = stStats.byDay.get(iso) || 0;
        const lvl = mins >= 180 ? "l4" : mins >= 90 ? "l3" : mins >= 45 ? "l2" : mins > 0 ? "l1" : "";
        col.push({ iso, mins, lvl, isToday: iso === stStats.todayStr });
      }
      weeks.push(col);
    }

    bodyHtml = `
      <div class="card" style="margin-bottom:14px">
        <h2 class="section-title" style="margin:0 0 10px">Log a Study Session</h2>
        <form id="studyLogForm" class="prac-form">
          <div class="prac-field"><label>Date</label><input type="date" id="slDate" value="${stStats.todayStr}" required /></div>
          <div class="prac-field"><label>Subject</label>
            <select id="slSubj"><option>Physics</option><option>Chemistry</option><option>Mathematics</option><option>All</option></select>
          </div>
          <div class="prac-field"><label>Minutes</label><input type="number" id="slMins" min="5" max="720" value="60" required /></div>
          <div class="prac-field" style="grid-column:span 2"><label>What did you study?</label><input type="text" id="slNote" placeholder="e.g. Electrostatics PYQs + revision" /></div>
          <button type="submit" class="btn-primary" style="height:35px">+ Log Session</button>
        </form>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div class="section-head" style="margin-top:0">
          <h2 class="section-title">12-Week Study Heatmap</h2>
          <span class="prac-streak-chip">🔥 ${stStats.streak}-day streak</span>
        </div>
        <div class="prac-hm-wrap">
          <div class="prac-hm-grid">
            ${weeks.map((col) => `
              <div class="prac-hm-col">
                ${col.map((c) => `<div class="prac-hm-cell ${c.lvl} ${c.isToday ? "today" : ""}" title="${c.iso}: ${c.mins} min"></div>`).join("")}
              </div>
            `).join("")}
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-muted);margin-top:8px">
          <span>12 weeks ago</span>
          <span>Intensity: &lt;45m · 45m+ · 90m+ · 3h+ (auto-logs Pomodoro &amp; CBT)</span>
          <span>Today</span>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin:0 0 10px">Recent Sessions (${(state.studyLogs || []).length})</h3>
        ${(state.studyLogs || []).length ? `
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Subject</th><th>Duration</th><th>Focus Note</th><th></th></tr></thead>
              <tbody>
                ${state.studyLogs.slice(0, 25).map((l) => `
                  <tr>
                    <td class="tabular">${esc(l.date)}</td>
                    <td><span class="subj-tag subj-${esc(l.subject)}">${esc(l.subject)}</span></td>
                    <td class="tabular"><strong>${l.minutes} min</strong></td>
                    <td style="font-size:12.5px;color:var(--ink-secondary)">${esc(l.note || "—")}</td>
                    <td><button class="btn-xs" data-del-sl="${esc(l.id)}">✕</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">No sessions logged yet. Start a Pomodoro sprint or log your study minutes above!</div>`}
      </div>
    `;
  }

  view.innerHTML = `
    <div class="page-wrap">
      <div class="plan-hero-card">
        <div class="plan-hero-top">
          <div>
            <div class="hero-eyebrow">OPEN CBT · SCORES · MISTAKES · FLASHCARDS · STREAK</div>
            <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif);margin-top:2px">Practice &amp; Performance Tracker</h1>
            <div class="section-sub">Signed in with Google — all scores, mistakes, flashcards &amp; logs auto-sync across devices and back up in Saved → Export JSON.</div>
          </div>
          <div class="plan-hero-actions">
            <span class="prac-streak-chip">🔥 ${stStats.streak}d streak</span>
            <a class="btn-primary" href="./cbt/index.html" style="text-decoration:none">Launch FM-1 CBT →</a>
          </div>
        </div>
        <div class="plan-kpi-grid">
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Best Mock (/300)</span>
            <span class="plan-kpi-val">${bestScore !== null ? bestScore : "—"}</span>
            <span class="plan-kpi-sub">${bestScore !== null ? estimatePercentile(bestScore) + "%ile est." : "Take FM-1 or log a score"}</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Average Score</span>
            <span class="plan-kpi-val">${avgScore !== null ? avgScore : "—"}</span>
            <span class="plan-kpi-sub tabular">${mocks.length} mock${mocks.length === 1 ? "" : "s"} logged</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Open Mistakes</span>
            <span class="plan-kpi-val">${openMistakes}</span>
            <span class="plan-kpi-sub tabular">${mistakes.length} total tracked</span>
          </div>
          <div class="plan-kpi">
            <span class="plan-kpi-lbl">Study Today / 7d</span>
            <span class="plan-kpi-val">${stStats.todayMins}m</span>
            <span class="plan-kpi-sub tabular">${(stStats.weekMins / 60).toFixed(1)} hrs in last 7 days</span>
          </div>
        </div>
      </div>

      <nav class="plan-subnav" role="tablist" aria-label="Practice sections">
        <button class="plan-subtab ${pracState.tab === "series" ? "active" : ""}" data-prac-tab="series">Test Series (20)</button>
        <button class="plan-subtab ${pracState.tab === "pyqbank" ? "active" : ""}" data-prac-tab="pyqbank">PYQ Bank (8,432)</button>
        <button class="plan-subtab ${pracState.tab === "advkb" ? "active" : ""}" data-prac-tab="advkb">Adv &amp; Multi-Format (36)</button>
        <button class="plan-subtab ${pracState.tab === "rxndb" ? "active" : ""}" data-prac-tab="rxndb">Reaction DB (42)</button>
        <button class="plan-subtab ${pracState.tab === "build" ? "active" : ""}" data-prac-tab="build">Build Test</button>
        <button class="plan-subtab ${pracState.tab === "sprint" ? "active" : ""}" data-prac-tab="sprint">120+ Sprint</button>
        <button class="plan-subtab ${pracState.tab === "cbt" ? "active" : ""}" data-prac-tab="cbt">CBT Mock (75Q)</button>
        <button class="plan-subtab ${pracState.tab === "mocks" ? "active" : ""}" data-prac-tab="mocks">Mock Log (${mocks.length})</button>
        <button class="plan-subtab ${pracState.tab === "mistakes" ? "active" : ""}" data-prac-tab="mistakes">Mistakes (${openMistakes})</button>
        <button class="plan-subtab ${pracState.tab === "flashcards" ? "active" : ""}" data-prac-tab="flashcards">Flashcards (${dueCount})</button>
        <button class="plan-subtab ${pracState.tab === "studylog" ? "active" : ""}" data-prac-tab="studylog">Study Log &amp; Heatmap</button>
      </nav>

      ${bodyHtml}
    </div>
  `;

  if (pracState.tab === "series") {
    renderTestSeriesInto(document.getElementById("tsMount"));
  }
  if (pracState.tab === "pyqbank") {
    renderPyqBankInto(document.getElementById("qbMount"));
  }
  if (pracState.tab === "advkb") {
    ensureKB((KB) => {
      const mount = document.getElementById("kbAdvMount");
      if (!mount || !KB?.renderAdvancedPracticeInto) return;
      KB.renderAdvancedPracticeInto(mount, {
        openChapterById: (cid) => {
          const t = chapterById.get(cid);
          if (t) openInReader(t.startPage, "handbook");
        },
        toast: (msg) => toast(msg),
        logMistake: (mk) => {
          if (!Array.isArray(state.mistakes)) state.mistakes = [];
          state.mistakes.unshift({
            id: "mk-" + Date.now(),
            date: new Date().toISOString().slice(0, 10),
            subject: mk.subject,
            chapterId: mk.chapterId,
            category: mk.category,
            qRef: mk.qRef,
            note: mk.note,
            resolved: false,
          });
          saveState();
          toast(`Logged ${mk.category} mistake for ${mk.qRef}`);
        },
      });
    });
  }
  if (pracState.tab === "rxndb") {
    ensureKB((KB) => {
      const mount = document.getElementById("kbRxnMount");
      if (!mount || !KB?.renderOrganicNetworkInto) return;
      KB.renderOrganicNetworkInto(mount, {
        openChapterById: (cid) => {
          const t = chapterById.get(cid);
          if (t) openInReader(t.startPage, "handbook");
        },
      });
    });
  }
  if (pracState.tab === "mistakes") {
    ensureKB((KB) => {
      const coachHost = document.getElementById("kbCoachHost");
      if (!coachHost || !KB?.buildPatternCoachHtml) return;
      coachHost.innerHTML = KB.buildPatternCoachHtml(mistakes, chapterById);
      coachHost.querySelectorAll("[data-kb-ch]").forEach((b) => {
        b.addEventListener("click", () => {
          const t = chapterById.get(b.dataset.kbCh);
          if (t) openInReader(t.startPage, "handbook");
        });
      });
    });
  }
  if (pracState.tab === "build") {
    renderCustomTestBuilderInto(document.getElementById("ctMount"));
  }
  if (pracState.tab === "sprint") {
    renderMarathon();
  }

  // Wire Practice navigation
  view.querySelector(".plan-subtab.active")?.scrollIntoView?.({ inline: "center", block: "nearest" });
  view.querySelectorAll("[data-prac-tab]").forEach((b) => b.addEventListener("click", () => { pracState.tab = b.dataset.pracTab; saveResumeState({ view: "practice", saveScroll: false }); renderPractice(); }));
  view.querySelectorAll("[data-prac-jump]").forEach((b) => b.addEventListener("click", () => { pracState.tab = b.dataset.pracJump; renderPractice(); }));
  view.querySelectorAll("[data-open-page]").forEach((b) => b.addEventListener("click", () => openInReader(Number(b.dataset.openPage), "handbook")));

  // Mock Log form & delete
  document.getElementById("mockLogForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = Number(document.getElementById("mlP").value) || 0;
    const c = Number(document.getElementById("mlC").value) || 0;
    const m = Number(document.getElementById("mlM").value) || 0;
    const accRaw = document.getElementById("mlAcc").value.trim();
    if (!Array.isArray(state.mockLogs)) state.mockLogs = [];
    state.mockLogs.unshift({
      id: "ml-" + Date.now(),
      date: document.getElementById("mlDate").value,
      name: document.getElementById("mlName").value.trim(),
      source: "manual",
      p, c, m,
      total: p + c + m,
      maxMarks: 300,
      accuracy: accRaw === "" ? null : Number(accRaw),
      notes: document.getElementById("mlNotes").value.trim(),
    });
    saveState();
    toast("Mock score logged!");
    renderPractice();
  });
  view.querySelectorAll("[data-del-mock]").forEach((b) => b.addEventListener("click", () => {
    state.mockLogs = (state.mockLogs || []).filter((x) => x.id !== b.dataset.delMock);
    saveState();
    renderPractice();
  }));

  // Mistakes form & controls
  document.getElementById("mistakeForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!Array.isArray(state.mistakes)) state.mistakes = [];
    state.mistakes.unshift({
      id: "mk-" + Date.now(),
      date: stStats.todayStr,
      subject: document.getElementById("mkSubjIn").value,
      chapterId: document.getElementById("mkChIn").value,
      category: document.getElementById("mkCatIn").value,
      qRef: document.getElementById("mkRefIn").value.trim(),
      note: document.getElementById("mkNoteIn").value.trim(),
      resolved: false,
    });
    saveState();
    toast("Saved to Mistake Notebook!");
    renderPractice();
  });
  view.querySelectorAll("[data-mk-subj]").forEach((b) => b.addEventListener("click", () => { pracState.mkSubj = b.dataset.mkSubj; renderPractice(); }));
  document.getElementById("mkCatFilter")?.addEventListener("change", (e) => { pracState.mkCat = e.target.value; renderPractice(); });
  document.getElementById("mkOpenChk")?.addEventListener("change", (e) => { pracState.mkOnlyOpen = e.target.checked; renderPractice(); });
  view.querySelectorAll("[data-toggle-mk]").forEach((b) => b.addEventListener("click", () => {
    const it = (state.mistakes || []).find((x) => x.id === b.dataset.toggleMk);
    if (it) it.resolved = !it.resolved;
    saveState();
    renderPractice();
  }));
  view.querySelectorAll("[data-del-mk]").forEach((b) => b.addEventListener("click", () => {
    state.mistakes = (state.mistakes || []).filter((x) => x.id !== b.dataset.delMk);
    saveState();
    renderPractice();
  }));

  // Flashcards controls
  view.querySelectorAll("[data-fc-subj]").forEach((b) => b.addEventListener("click", () => { pracState.fcSubj = b.dataset.fcSubj; pracState.fcIdx = 0; pracState.fcFlipped = false; renderPractice(); }));
  view.querySelectorAll("[data-fc-deck]").forEach((b) => b.addEventListener("click", () => { pracState.fcDeck = b.dataset.fcDeck; pracState.fcIdx = 0; pracState.fcFlipped = false; renderPractice(); }));
  document.getElementById("fcDueChk")?.addEventListener("change", (e) => { pracState.fcOnlyDue = e.target.checked; pracState.fcIdx = 0; pracState.fcFlipped = false; renderPractice(); });
  document.getElementById("fcCardBox")?.addEventListener("click", () => { pracState.fcFlipped = !pracState.fcFlipped; renderPractice(); });
  document.getElementById("fcFlipBtn")?.addEventListener("click", () => { pracState.fcFlipped = true; renderPractice(); });
  document.getElementById("fcPrevBtn")?.addEventListener("click", () => { pracState.fcIdx = Math.max(0, pracState.fcIdx - 1); pracState.fcFlipped = false; renderPractice(); });
  document.getElementById("fcNextBtn")?.addEventListener("click", () => { pracState.fcIdx++; pracState.fcFlipped = false; renderPractice(); });
  view.querySelectorAll("[data-fc-rate]").forEach((b) => b.addEventListener("click", () => {
    const deck = allCards.filter((c) => {
      if (pracState.fcSubj !== "All" && c.subject !== pracState.fcSubj) return false;
      if (pracState.fcDeck !== "all" && c.type !== pracState.fcDeck) return false;
      if (pracState.fcOnlyDue) {
        const sr = srMap[c.id];
        if (sr && sr.due > now) return false;
      }
      return true;
    });
    const cur = deck[pracState.fcIdx];
    if (cur) {
      if (!state.cardSR) state.cardSR = {};
      const baseDays = Number(b.dataset.fcRate);
      const prev = state.cardSR[cur.id] || { reps: 0, intervalDays: 0 };
      const nextDays = baseDays === 0 ? 0 : Math.max(baseDays, Math.round((prev.intervalDays || 1) * (baseDays >= 7 ? 2.2 : baseDays >= 3 ? 1.6 : 1.1)));
      state.cardSR[cur.id] = {
        reps: baseDays === 0 ? 0 : prev.reps + 1,
        intervalDays: nextDays,
        due: baseDays === 0 ? Date.now() : Date.now() + nextDays * 86400000,
      };
      saveState();
      if (!pracState.fcOnlyDue || baseDays === 0) pracState.fcIdx++;
      pracState.fcFlipped = false;
      renderPractice();
    }
  }));

  // Study Log form & delete
  document.getElementById("studyLogForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!Array.isArray(state.studyLogs)) state.studyLogs = [];
    state.studyLogs.unshift({
      id: "sl-" + Date.now(),
      date: document.getElementById("slDate").value,
      subject: document.getElementById("slSubj").value,
      minutes: Math.max(5, Number(document.getElementById("slMins").value) || 0),
      note: document.getElementById("slNote").value.trim(),
    });
    saveState();
    toast("Study session logged!");
    renderPractice();
  });
  view.querySelectorAll("[data-del-sl]").forEach((b) => b.addEventListener("click", () => {
    state.studyLogs = (state.studyLogs || []).filter((x) => x.id !== b.dataset.delSl);
    saveState();
    renderPractice();
  }));
}

// ==================== SAVED VIEW (BOOKMARKS, NOTES, BACKUP) ====================
function renderSaved() {
  const view = document.getElementById("view-saved");
  const noteEntries = Object.entries(state.notes).filter(([, v]) => v && v.trim());

  view.innerHTML = `
    <div class="page-wrap">
      <div class="section-head" style="margin-top:0">
        <div>
          <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif)">Account, Bookmarks, Notes &amp; Backup</h1>
          <div class="section-sub">Signed in with Google — all progress auto-syncs across Chrome, phone &amp; iPad.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-subtle" id="exportDataBtn">Export Progress JSON</button>
          <label class="btn-subtle" style="cursor:pointer">
            Import Backup
            <input type="file" id="importDataInput" accept="application/json" style="display:none" />
          </label>
        </div>
      </div>

      <div class="card cloud-sync-card" id="cloudSyncCard">
        <div class="sync-card-row">
          <div>
            <div class="sync-card-name">Google Sign-In Required</div>
            <div class="sync-card-email">Sign in with Gmail to keep all study &amp; test progress auto-synced across Chrome, phone &amp; iPad.</div>
          </div>
          <span class="sync-pill warn">Signed out</span>
        </div>
        <div class="sync-card-actions">
          <button class="btn-primary auth-google-cta" id="cardGoogleSignInBtn" type="button">Continue with Google</button>
        </div>
      </div>

      <div class="card admin-users-card" id="adminUsersCard" style="display:none"></div>

      <div class="saved-grid">
        <div class="card">
          <div class="section-head" style="margin-top:0">
            <h2 class="section-title">Bookmarked Pages (${state.bookmarks.length})</h2>
          </div>
          ${state.bookmarks.length ? `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${state.bookmarks.map((b, i) => `
                <div class="saved-item">
                  <div class="saved-item-head">
                    <strong>${esc(b.label)}</strong>
                    <span class="mono" style="font-size:11.5px;color:var(--accent)">p.${b.page}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span style="font-size:11.5px;color:var(--ink-muted)">${b.doc === "handbook" ? "Master Handbook" : "Weightage PDF"}</span>
                    <div style="display:flex;gap:6px">
                      <button class="btn-xs" data-bm-open="${i}">Open →</button>
                      <button class="btn-xs" data-bm-del="${i}">Remove</button>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<div class="empty-state">No bookmarks yet. While reading any page, press <b>B</b> to bookmark it.</div>`}
        </div>

        <div class="card">
          <div class="section-head" style="margin-top:0">
            <h2 class="section-title">Chapter Notes (${noteEntries.length})</h2>
          </div>
          ${noteEntries.length ? `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${noteEntries.map(([cid, text]) => {
                const ch = chapterById.get(cid);
                return `
                  <div class="saved-item">
                    <div class="saved-item-head">
                      <strong>${cid} · ${esc(ch?.title || "")}</strong>
                      <button class="btn-xs" data-note-open="${ch?.startPage || 3}">Open Notes →</button>
                    </div>
                    <div class="note-preview">${esc(text)}</div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `<div class="empty-state">No chapter notes yet. Click the notes icon in the reader toolbar (or press <b>N</b>) to jot down reminders.</div>`}
        </div>
      </div>
    </div>
  `;

  view.querySelectorAll("[data-bm-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = state.bookmarks[Number(btn.dataset.bmOpen)];
      openInReader(b.page, b.doc);
    });
  });
  view.querySelectorAll("[data-bm-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bookmarks.splice(Number(btn.dataset.bmDel), 1);
      saveState();
      renderSaved();
    });
  });
  view.querySelectorAll("[data-note-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInReader(Number(btn.dataset.noteOpen), "handbook");
      document.getElementById("notesDrawer").classList.add("open");
      renderNotesDrawer(getChapterForPage(Number(btn.dataset.noteOpen)));
    });
  });
  document.getElementById("exportDataBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `jee-2027-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    toast("Exported progress backup JSON");
  });
  document.getElementById("importDataInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      state = { ...defaultState(), ...data };
      saveState();
      applyTheme();
      renderSaved();
      toast("Progress restored from backup");
    } catch {
      toast("Invalid JSON backup file");
    }
  });
  window.jeeCloudSync?.renderCloudSyncCard(document.getElementById("cloudSyncCard"));
  window.jeeCloudSync?.renderAdminUsersCard(document.getElementById("adminUsersCard"));
}

// ==================== GLOBAL INSTANT SEARCH ====================
let searchSubjFilter = "all";

function openSearchModal() {
  document.getElementById("searchModal").style.display = "flex";
  const inp = document.getElementById("globalSearchInput");
  inp.focus();
  inp.select();
  runGlobalSearch(inp.value);
}
function closeSearchModal() {
  document.getElementById("searchModal").style.display = "none";
}

function makeSnippet(text, query) {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx < 0) return esc(text.slice(0, 140));
  const start = Math.max(0, idx - 55);
  const end = Math.min(text.length, idx + query.length + 85);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";
  const before = esc(text.slice(start, idx));
  const match = esc(text.slice(idx, idx + query.length));
  const after = esc(text.slice(idx + query.length, end));
  return `${prefix}${before}<mark>${match}</mark>${after}${suffix}`;
}

function runGlobalSearch(rawQuery) {
  const q = (rawQuery || "").trim();
  const qLower = q.toLowerCase();
  const out = document.getElementById("globalSearchResults");
  const countEl = document.getElementById("searchResultCount");

  if (q.length < 2) {
    countEl.textContent = "Type 2+ characters to search";
    const quick = DATA.chapters.filter((c) => c.priority === "A").slice(0, 8);
    out.innerHTML = `<div class="sr-group-label">High-Priority Jump Links</div>` + quick.map((ch) => `
      <button class="sr-item" data-sr-page="${ch.startPage}">
        <div class="sr-top">
          <span class="sr-title">${ch.code} · ${esc(ch.title)}</span>
          <span class="sr-page">p.${ch.startPage}</span>
        </div>
        <div class="sr-snippet">${ch.subject} · Tier A · ${ch.aggregateShare.toFixed(1)}% share · ${ch.aggregateQsPerPaper.toFixed(1)} Q/paper</div>
      </button>
    `).join("");
    bindSearchClicks(out, "");
    return;
  }

  // 1) Matching chapters & sections
  const chMatches = [];
  for (const ch of DATA.chapters) {
    if (searchSubjFilter !== "all" && ch.subject !== searchSubjFilter) continue;
    if (`${ch.code} ${ch.title}`.toLowerCase().includes(qLower)) {
      chMatches.push({ title: `${ch.code} · ${ch.title}`, page: ch.startPage, sub: `${ch.subject} · Chapter (${ch.pageCount} pp)` });
    } else {
      for (const s of ch.sections) {
        if (s.title.toLowerCase().includes(qLower)) {
          chMatches.push({ title: `${ch.code} · ${s.title}`, page: s.page, sub: `${ch.subject} · ${ch.title}` });
        }
      }
    }
    if (chMatches.length >= 12) break;
  }

  // 2) Full-text handbook hits across all 474 pages (lazy-loads 650 KB index on first search)
  if (!SEARCH_INDEX.length) {
    ensureSearchIndex(() => {
      const inp = document.getElementById("globalSearchInput");
      if (inp && inp.value.trim().length >= 2) runGlobalSearch(inp.value);
    });
  }
  const pageHits = [];
  for (const entry of SEARCH_INDEX) {
    if (entry.t.toLowerCase().includes(qLower)) {
      const ch = chapterById.get(entry.c);
      if (searchSubjFilter !== "all" && ch && ch.subject !== searchSubjFilter) continue;
      pageHits.push({ entry, ch });
      if (pageHits.length >= 28) break;
    }
  }

  countEl.textContent = `${chMatches.length + pageHits.length} results${pageHits.length >= 28 ? "+" : ""}`;

  if (!chMatches.length && !pageHits.length) {
    out.innerHTML = `<div class="empty-state">No matches found for “${esc(q)}”. Try shorter keywords like <i>gauss</i>, <i>sn1</i>, <i>king</i>, or <i>lorentz</i>.</div>`;
    return;
  }

  let html = "";
  if (chMatches.length) {
    html += `<div class="sr-group-label">Chapters & Subtopics</div>`;
    html += chMatches.map((m) => `
      <button class="sr-item" data-sr-page="${m.page}">
        <div class="sr-top">
          <span class="sr-title">${esc(m.title)}</span>
          <span class="sr-page">p.${m.page}</span>
        </div>
        <div class="sr-snippet">${esc(m.sub)}</div>
      </button>
    `).join("");
  }
  if (pageHits.length) {
    html += `<div class="sr-group-label">Inside 474-Page Handbook</div>`;
    html += pageHits.map(({ entry, ch }) => `
      <button class="sr-item" data-sr-page="${entry.p}">
        <div class="sr-top">
          <span class="sr-title">${ch ? `${ch.code} · ${esc(ch.title)}` : `Handbook Frontmatter`}</span>
          <span class="sr-page">p.${entry.p}</span>
        </div>
        <div class="sr-snippet">${makeSnippet(entry.t, q)}</div>
      </button>
    `).join("");
  }
  out.innerHTML = html;
  bindSearchClicks(out, q);

  // 2b) Kota IITian Handwritten Notes quick matches
  const kotaHits = (KOTA_DATA.items || []).filter((kn) => {
    if (searchSubjFilter !== "all" && kn.subject !== searchSubjFilter) return false;
    return `kota handwritten iitian ${kn.title} ${kn.fileName} ${kn.note} ${(kn.chapters || []).join(" ")}`.toLowerCase().includes(qLower);
  }).slice(0, 8);
  if (kotaHits.length) {
    const kWrap = document.createElement("div");
    kWrap.innerHTML = `<div class="sr-group-label">JEE Handwritten Kota IITian Notes</div>` + kotaHits.map((kn) => {
      const firstCh = chapterById.get((kn.chapters || [])[0]);
      return `
        <button class="sr-item" data-sr-kota="${esc(firstCh ? firstCh.id : "")}">
          <div class="sr-top">
            <span class="sr-title">${esc(kn.title)} · Kota Handwritten</span>
            <span class="sr-page">${esc((kn.chapters || []).join(", "))}</span>
          </div>
          <div class="sr-snippet">${esc(kn.subject)} · ${esc(kn.size)}${kn.pages ? " · " + kn.pages + "p" : ""} · ${esc(kn.note)}</div>
        </button>
      `;
    }).join("");
    out.appendChild(kWrap);
    kWrap.querySelectorAll("[data-sr-kota]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = chapterById.get(btn.dataset.srKota);
        closeSearchModal();
        if (target) {
          openInReader(target.startPage, "handbook");
          setTimeout(() => document.getElementById("chr-sec-kota")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
        }
      });
    });
  }

  // 3) Unified Knowledge Base hits (KG concepts/derivations, Organic Reactions, Original Multi-Format Qs)
  const snapQ = q;
  ensureKB((KB) => {
    if (!KB?.searchKB) return;
    KB.searchKB(snapQ, searchSubjFilter).then((kbHits) => {
      const inp = document.getElementById("globalSearchInput");
      if (!inp || inp.value.trim() !== snapQ || !kbHits.length) return;
      const kbWrap = document.createElement("div");
      kbWrap.innerHTML = `<div class="sr-group-label">Knowledge Graph, Reactions &amp; Original Drills</div>` + kbHits.map((h) => `
        <button class="sr-item" data-sr-kb="${esc(h.kind)}:${esc(h.id)}:${esc(h.chapterId || "")}">
          <div class="sr-top">
            <span class="sr-title">${esc(h.title)}</span>
            <span class="sr-page">${esc(h.kind.toUpperCase())}</span>
          </div>
          <div class="sr-snippet">${esc(h.sub)} · ${esc(h.snippet)}</div>
        </button>
      `).join("");
      out.appendChild(kbWrap);
      kbWrap.querySelectorAll("[data-sr-kb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [kind, id] = btn.dataset.srKb.split(":");
          closeSearchModal();
          if (kind === "kg") {
            const t = chapterById.get(id);
            if (t) openInReader(t.startPage, "handbook");
          } else if (kind === "rxn") {
            pracState.tab = "rxndb";
            switchView("practice");
          } else if (kind === "advq") {
            pracState.tab = "advkb";
            switchView("practice");
          }
        });
      });
    });
  });
}

function bindSearchClicks(container, query) {
  container.querySelectorAll("[data-sr-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pg = Number(btn.dataset.srPage);
      closeSearchModal();
      openInReader(pg, "handbook", query);
    });
  });
}

// ==================== POMODORO FOCUS TIMER ====================
let timerDuration = 25 * 60;
let timerLeft = 25 * 60;
let timerInterval = null;

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function updateTimerUI() {
  const txt = formatClock(timerLeft);
  document.getElementById("timerDisplay").textContent = txt;
  document.getElementById("timerBigDisplay").textContent = txt;
  document.getElementById("timerToggleBtn").classList.toggle("running", !!timerInterval);
  document.getElementById("timerStartBtn").textContent = timerInterval ? "Pause" : "Start";
  document.getElementById("timerStats").textContent =
    `${state.sessionsToday.count} focus session${state.sessionsToday.count === 1 ? "" : "s"} completed today`;
}

// ==================== WIRE UP EVENTS ====================
function restoreFromResumeState() {
  const saved = loadResumeState();
  const targetView = saved.view && VALID_RESUME_VIEWS.has(saved.view) ? saved.view : null;
  if (!targetView) {
    renderHub();
    return;
  }
  if (saved.chapterId && chapterById.has(saved.chapterId)) {
    currentChapterId = saved.chapterId;
  }
  if (saved.readerMode === "chapter" || saved.readerMode === "pdf") {
    readerMode = saved.readerMode;
  }
  if (saved.pdfPage && Number.isFinite(Number(saved.pdfPage))) {
    currentPage = Number(saved.pdfPage);
  }
  if (saved.pdfDoc === "handbook" || saved.pdfDoc === "weightage") {
    currentDocName = saved.pdfDoc;
  }
  if (saved.labs && typeof labsExplorerState !== "undefined") {
    Object.assign(labsExplorerState, saved.labs);
  }
  if (saved.planTab && typeof planState !== "undefined") planState.tab = saved.planTab;
  if (saved.pracTab && typeof pracState !== "undefined") pracState.tab = saved.pracTab;
  if (saved.dailyDate && typeof daily129State !== "undefined") daily129State.selectedDate = saved.dailyDate;
  if (saved.dailySubj && typeof daily129State !== "undefined") daily129State.subject = saved.dailySubj;
  if (saved.s26SubTab && typeof solved2026State !== "undefined") solved2026State.subTab = saved.s26SubTab;
  if (saved.s26Shift && typeof solved2026State !== "undefined") solved2026State.shiftId = saved.s26Shift;
  if (saved.s26Subj && typeof solved2026State !== "undefined") solved2026State.subject = saved.s26Subj;

  const scrollY = (targetView === "reader" && readerMode === "chapter" && currentChapterId && Number.isFinite(saved.readerScrollByChapter?.[currentChapterId]))
    ? saved.readerScrollByChapter[currentChapterId]
    : (saved.scrollByView?.[targetView] || 0);
  switchView(targetView, { restoring: true, scrollY });
}

function applyHashRoute() {
  const rawHash = (location.hash || "").replace(/^#/, "");
  const h = rawHash.toLowerCase();
  const saved = loadResumeState();
  if (h.startsWith("guide:")) {
    const parts = rawHash.split(":");
    const gid = decodeURIComponent(parts[1] || "");
    const sid = parts[2] ? decodeURIComponent(parts[2]) : "";
    openStudyGuidesMode(gid || null, sid);
  }
  else if (h === "practice" || h === "series") { pracState.tab = saved.pracTab || "series"; switchView("practice", { restoring: true, scrollY: saved.scrollByView?.practice }); }
  else if (h === "build") { pracState.tab = "build"; switchView("practice"); }
  else if (h === "pyqbank") { pracState.tab = "pyqbank"; switchView("practice"); }
  else if (h === "guides" || h === "notes") { openStudyGuidesMode(); }
  else if (h === "study" || h === "reader") {
    if (saved.chapterId && chapterById.has(saved.chapterId)) currentChapterId = saved.chapterId;
    if (saved.readerMode === "chapter" || saved.readerMode === "pdf") readerMode = saved.readerMode;
    if (saved.pdfPage && Number.isFinite(Number(saved.pdfPage))) currentPage = Number(saved.pdfPage);
    if (saved.pdfDoc === "handbook" || saved.pdfDoc === "weightage") currentDocName = saved.pdfDoc;
    const readerY = (readerMode === "chapter" && currentChapterId && Number.isFinite(saved.readerScrollByChapter?.[currentChapterId]))
      ? saved.readerScrollByChapter[currentChapterId]
      : (saved.scrollByView?.reader || 0);
    switchView("reader", { restoring: true, scrollY: readerY });
  }
  else if (["basics", "phy100", "chem100", "math100", "labs", "ncert77", "chem-pyq", "library", "plan", "saved", "vault", "marathon", "solved2026", "daily129", "analysis"].includes(h)) {
    if (h === "labs" && saved.labs && typeof labsExplorerState !== "undefined") Object.assign(labsExplorerState, saved.labs);
    if (h === "plan" && saved.planTab && typeof planState !== "undefined") planState.tab = saved.planTab;
    if (h === "daily129" && typeof daily129State !== "undefined") {
      if (saved.dailyDate) daily129State.selectedDate = saved.dailyDate;
      if (saved.dailySubj) daily129State.subject = saved.dailySubj;
    }
    if (h === "solved2026" && typeof solved2026State !== "undefined") {
      if (saved.s26SubTab) solved2026State.subTab = saved.s26SubTab;
      if (saved.s26Shift) solved2026State.shiftId = saved.s26Shift;
      if (saved.s26Subj) solved2026State.subject = saved.s26Subj;
    }
    switchView(h, { restoring: true, scrollY: saved.scrollByView?.[h] });
  }
  else if (h === "hub") switchView("hub", { restoring: true, scrollY: saved.scrollByView?.hub });
  else restoreFromResumeState();
}

function init() {
  try {
    applyTheme();
    updateTimerUI();
    applyHashRoute();
    window.addEventListener("hashchange", applyHashRoute);
    const scheduleResumeScrollSave = () => {
      clearTimeout(resumeScrollTimer);
      resumeScrollTimer = setTimeout(() => saveResumeState({ saveScroll: true }), 180);
    };
    window.addEventListener("scroll", scheduleResumeScrollSave, { passive: true });
    document.getElementById("readerStage")?.addEventListener("scroll", scheduleResumeScrollSave, { passive: true });
    window.addEventListener("pagehide", () => saveResumeState({ saveScroll: true }));
    window.addEventListener("beforeunload", () => saveResumeState({ saveScroll: true }));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) saveResumeState({ saveScroll: true });
    });
  } catch (err) {
    const view = document.getElementById("view-hub");
    if (view) {
      view.innerHTML = `
        <div class="page-wrap">
          <div class="card" style="padding:24px">
            <h1 style="margin-top:0">JEE 2027 could not start</h1>
            <p>The app ran into a browser compatibility error. Reloading or updating Safari may help.</p>
            <button class="btn-primary" id="safariReloadBtn">Reload app</button>
          </div>
        </div>`;
      document.getElementById("safariReloadBtn")?.addEventListener("click", () => location.reload());
    }
    console.error("JEE 2027 startup error:", err);
    return;
  }

  // Top nav
  document.querySelectorAll("[data-nav]").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.nav));
  });

  // Theme
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Google Sign-In & Cloud Sync
  window.jeeToast = toast;
  document.getElementById("authTopBtn")?.addEventListener("click", () => {
    const status = window.jeeCloudSync?.getStatus?.();
    if (status?.user) {
      switchView("saved");
    } else if (window.jeeCloudSync?.signIn) {
      window.jeeCloudSync.signIn();
    } else {
      switchView("saved");
    }
  });
  window.addEventListener("jee-open-saved-sync", () => {
    switchView("saved");
  });
  window.addEventListener("jee-sync-applied", (e) => {
    const slots = e?.detail?.slots || [];
    if (slots.includes("studio")) {
      state = loadState();
      applyTheme();
      updateTimerUI();
    }
    if (slots.includes("daily129")) {
      try {
        const v2 = JSON.parse(localStorage.getItem("jee2027_daily129_answers_v2") || "null");
        if (v2 && typeof v2 === "object") daily129State.answersByDate = v2;
      } catch {}
    }
    const active = document.querySelector(".view.active")?.id?.replace("view-", "") || "hub";
    if (active === "hub" || active === "plan" || active === "practice" || active === "marathon" || active === "chem100" || active === "daily129" || active === "saved") {
      switchView(active);
    } else if (active === "reader" && slots.includes("studio")) {
      const sel = document.getElementById("chapterStatusSelect");
      const ch = getActiveReaderChapter?.();
      if (sel && ch) sel.value = state.status?.[ch.id] || "not_started";
    }
    toast("Synced progress from your Google account");
  });

  // Search
  document.getElementById("searchOpenBtn").addEventListener("click", openSearchModal);
  document.getElementById("searchCloseBtn").addEventListener("click", closeSearchModal);
  document.getElementById("searchModal").addEventListener("click", (e) => {
    if (e.target.id === "searchModal") closeSearchModal();
  });
  document.getElementById("globalSearchInput").addEventListener("input", (e) => runGlobalSearch(e.target.value));
  document.querySelectorAll("[data-sf]").forEach((chip) => {
    chip.addEventListener("click", () => {
      searchSubjFilter = chip.dataset.sf;
      document.querySelectorAll("[data-sf]").forEach((c) => c.classList.toggle("active", c === chip));
      runGlobalSearch(document.getElementById("globalSearchInput").value);
    });
  });

  // Timer
  document.getElementById("timerToggleBtn").addEventListener("click", () => {
    const p = document.getElementById("timerPopover");
    p.style.display = p.style.display === "none" ? "flex" : "none";
  });
  document.getElementById("timerCloseBtn").addEventListener("click", () => {
    document.getElementById("timerPopover").style.display = "none";
  });
  document.querySelectorAll("[data-tmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerDuration = Number(btn.dataset.tmode) * 60;
      timerLeft = timerDuration;
      document.querySelectorAll("[data-tmode]").forEach((b) => b.classList.toggle("active", b === btn));
      updateTimerUI();
    });
  });
  document.getElementById("timerStartBtn").addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    } else {
      timerInterval = setInterval(() => {
        timerLeft--;
        if (timerLeft <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerLeft = timerDuration;
          if (timerDuration >= 25 * 60) {
            state.sessionsToday.count++;
            if (!Array.isArray(state.studyLogs)) state.studyLogs = [];
            state.studyLogs.unshift({
              id: "pomo-" + Date.now(),
              date: new Date().toISOString().slice(0, 10),
              subject: "All",
              minutes: Math.round(timerDuration / 60),
              note: `Pomodoro Focus Sprint (${Math.round(timerDuration / 60)}m)`,
            });
            saveState();
            toast("Focus session complete & logged to Study Heatmap!");
          } else {
            toast("Break over—ready for the next sprint!");
          }
        }
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  });
  document.getElementById("timerResetBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerLeft = timerDuration;
    updateTimerUI();
  });

  // Reader toolbar
  document.getElementById("toggleTocBtn").addEventListener("click", () => {
    document.getElementById("tocDrawer").classList.toggle("collapsed");
  });
  document.getElementById("docChapterBtn").addEventListener("click", () => {
    const ch = getActiveReaderChapter();
    renderChapterReader(ch);
  });
  document.getElementById("docHandbookBtn").addEventListener("click", () => {
    renderPdfPage(state.lastPage || 3, "handbook");
  });
  document.getElementById("docWeightageBtn").addEventListener("click", () => {
    renderPdfPage(1, "weightage");
  });
  document.getElementById("docJee2026Btn")?.addEventListener("click", () => {
    solved2026State.subTab = "papers";
    switchView("solved2026");
  });
  document.getElementById("prevPageBtn").addEventListener("click", () => {
    if (currentPage > 1) renderPdfPage(currentPage - 1, currentDocName);
  });
  document.getElementById("nextPageBtn").addEventListener("click", () => {
    const max = pdfDocs[currentDocName]?.numPages || (currentDocName === "handbook" ? 474 : 5);
    if (currentPage < max) renderPdfPage(currentPage + 1, currentDocName);
  });
  document.getElementById("pageJumpInput").addEventListener("change", (e) => {
    renderPdfPage(Number(e.target.value), currentDocName);
  });
  document.getElementById("prevChapterBtn").addEventListener("click", () => {
    const ch = getActiveReaderChapter();
    const idx = DATA.chapters.findIndex((c) => c.id === ch.id);
    if (idx > 0) {
      if (readerMode === "chapter") {
        chrCardFilter = "all";
        renderChapterReader(DATA.chapters[idx - 1]);
      } else {
        renderPdfPage(DATA.chapters[idx - 1].startPage, "handbook");
      }
    }
  });
  document.getElementById("nextChapterBtn").addEventListener("click", () => {
    const ch = getActiveReaderChapter();
    const idx = DATA.chapters.findIndex((c) => c.id === ch.id);
    if (idx < DATA.chapters.length - 1) {
      if (readerMode === "chapter") {
        chrCardFilter = "all";
        renderChapterReader(DATA.chapters[idx + 1]);
      } else {
        renderPdfPage(DATA.chapters[idx + 1].startPage, "handbook");
      }
    }
  });
  document.getElementById("chapterStatusSelect").addEventListener("change", (e) => {
    const ch = getActiveReaderChapter();
    state.chapterStatus[ch.id] = e.target.value;
    saveState();
    highlightActiveToc(ch.id, currentPage);
    toast(`${ch.code} marked as ${STATUS_LABELS[e.target.value]}`);
  });
  document.getElementById("zoomInBtn").addEventListener("click", () => {
    const base = state.zoomMode === "fit" ? lastEffectiveScale : (state.zoomScale || lastEffectiveScale);
    state.zoomMode = "custom";
    state.zoomScale = Math.min(2.6, +(base + 0.2).toFixed(2));
    saveState();
    renderPdfPage(currentPage, currentDocName);
  });
  document.getElementById("zoomOutBtn").addEventListener("click", () => {
    const base = state.zoomMode === "fit" ? lastEffectiveScale : (state.zoomScale || lastEffectiveScale);
    state.zoomMode = "custom";
    state.zoomScale = Math.max(0.45, +(base - 0.2).toFixed(2));
    saveState();
    renderPdfPage(currentPage, currentDocName);
  });
  document.getElementById("zoomResetBtn").addEventListener("click", () => {
    state.zoomMode = "fit";
    state.zoomScale = lastFitScale;
    saveState();
    renderPdfPage(currentPage, currentDocName);
  });
  document.getElementById("nightInvertBtn").addEventListener("click", () => {
    state.nightInvert = !state.nightInvert;
    saveState();
    updateInvertUI();
  });
  document.getElementById("bookmarkPageBtn").addEventListener("click", toggleBookmarkCurrent);
  document.getElementById("toggleNotesBtn").addEventListener("click", () => {
    const drawer = document.getElementById("notesDrawer");
    drawer.classList.toggle("open");
    if (drawer.classList.contains("open") && currentDocName === "handbook") {
      renderNotesDrawer(getChapterForPage(currentPage));
    }
  });
  document.getElementById("zenModeBtn").addEventListener("click", () => {
    document.body.classList.toggle("zen-mode");
    setTimeout(() => renderPdfPage(currentPage, currentDocName), 60);
  });

  // TOC filters
  document.querySelectorAll(".toc-subj-btn").forEach((b) => {
    b.addEventListener("click", () => {
      tocSubject = b.dataset.tocSubj;
      document.querySelectorAll(".toc-subj-btn").forEach((x) => x.classList.toggle("active", x === b));
      renderToc();
    });
  });
  document.getElementById("tocSearchInput").addEventListener("input", (e) => {
    tocQuery = e.target.value;
    renderToc();
  });
  document.getElementById("tocPriorityFilter").addEventListener("change", (e) => {
    tocPriority = e.target.value;
    renderToc();
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (document.documentElement.getAttribute("data-auth") !== "signed_in") return;
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "Escape") {
      closeSearchModal();
      document.body.classList.remove("zen-mode");
      document.getElementById("timerPopover").style.display = "none";
      return;
    }
    if (typing) return;

    if (e.key === "/") {
      e.preventDefault();
      openSearchModal();
    } else if (e.key.toLowerCase() === "d") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    } else if (activeView === "reader") {
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "j") {
        if (readerMode === "chapter") {
          document.getElementById("nextChapterBtn").click();
        } else {
          const max = pdfDocs[currentDocName]?.numPages || 474;
          if (currentPage < max) renderPdfPage(currentPage + 1, currentDocName);
        }
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "k") {
        if (readerMode === "chapter") {
          document.getElementById("prevChapterBtn").click();
        } else if (currentPage > 1) {
          renderPdfPage(currentPage - 1, currentDocName);
        }
      } else if (e.key.toLowerCase() === "b") {
        toggleBookmarkCurrent();
      } else if (e.key.toLowerCase() === "n") {
        const drawer = document.getElementById("notesDrawer");
        drawer.classList.toggle("open");
        if (drawer.classList.contains("open") && currentDocName === "handbook") {
          renderNotesDrawer(getActiveReaderChapter());
        }
      } else if (e.key.toLowerCase() === "t") {
        document.getElementById("tocDrawer").classList.toggle("collapsed");
      } else if (e.key.toLowerCase() === "f") {
        document.body.classList.toggle("zen-mode");
        if (readerMode === "pdf") {
          setTimeout(() => renderPdfPage(currentPage, currentDocName), 60);
        }
      } else if ((e.key === "+" || e.key === "=") && readerMode === "pdf") {
        document.getElementById("zoomInBtn").click();
      } else if (e.key === "-" && readerMode === "pdf") {
        document.getElementById("zoomOutBtn").click();
      }
    }
  });

  // Touch swipe left/right to flip pages on phone & iPad (PDF mode only)
  const stageEl = document.getElementById("readerStage");
  let touchStartX = 0;
  let touchStartY = 0;
  stageEl.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  stageEl.addEventListener("touchend", (e) => {
    if (activeView !== "reader" || readerMode !== "pdf" || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      const max = pdfDocs[currentDocName]?.numPages || (currentDocName === "handbook" ? 474 : 5);
      if (dx < 0 && currentPage < max) renderPdfPage(currentPage + 1, currentDocName);
      else if (dx > 0 && currentPage > 1) renderPdfPage(currentPage - 1, currentDocName);
    }
  }, { passive: true });

  // Resize re-fit & responsive TOC collapse
  let resizeTimer = null;
  let lastViewportW = window.innerWidth;
  window.addEventListener("resize", () => {
    const nowW = window.innerWidth;
    if (lastViewportW > 980 && nowW <= 980) {
      document.getElementById("tocDrawer")?.classList.add("collapsed");
    }
    lastViewportW = nowW;
    if (activeView !== "reader" || readerMode !== "pdf" || state.zoomMode !== "fit") return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderPdfPage(currentPage, currentDocName), 180);
  });

  // Live countdown ticker to 23 January 2027 (09:00 IST)
  const tickCountdown = () => {
    const dEl = document.getElementById("cdDays");
    if (!dEl) return;
    const c = getCountdownParts();
    const p2 = (n) => String(n).padStart(2, "0");
    dEl.textContent = p2(c.days);
    document.getElementById("cdHours").textContent = p2(c.hours);
    document.getElementById("cdMins").textContent = p2(c.mins);
    document.getElementById("cdSecs").textContent = p2(c.secs);
  };
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // Floating Back-to-Top button for long chapters, solved papers & practice lists
  if (!document.getElementById("backTopBtn")) {
    const btt = document.createElement("button");
    btt.id = "backTopBtn";
    btt.type = "button";
    btt.className = "back-top-btn";
    btt.setAttribute("aria-label", "Scroll to top");
    btt.textContent = "↑ Top";
    btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(btt);
    let bttRaf = 0;
    window.addEventListener("scroll", () => {
      if (bttRaf) return;
      bttRaf = requestAnimationFrame(() => {
        btt.classList.toggle("visible", window.scrollY > 480);
        bttRaf = 0;
      });
    }, { passive: true });
  }

  // Register offline Service Worker on HTTPS hosts with seamless auto-update on reopen
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    let reloadedForSw = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloadedForSw) return;
      // Avoid interrupting an active focus timer mid-session
      if (typeof timerRunning !== "undefined" && timerRunning) return;
      reloadedForSw = true;
      location.reload();
    });
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update().catch(() => {});
      });
    }).catch(() => {});
  }
}

// init() is invoked at the bottom of the module so all state objects are initialized before hash routing.

// ==================== CHEMISTRY 25-CHAPTER PYQ NOTES VIEW ====================
let chemPyqState = {
  branch: "All",
  search: "",
  mode: "chapter", // "chapter" | "ref"
  selectedSlug: "01-some-basic-concepts",
  selectedRef: "formula-sheet",
};

function openChemLightbox(src, alt) {
  const existing = document.getElementById("chemLightbox");
  if (existing) existing.remove();
  const box = document.createElement("div");
  box.id = "chemLightbox";
  box.className = "chem-lightbox";
  box.innerHTML = `<img src="${src}" alt="${(alt || "Diagram").replace(/"/g, "&quot;")}" />`;
  box.addEventListener("click", () => box.remove());
  document.addEventListener("keydown", function esc(e) {
    if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", esc); }
  });
  document.body.appendChild(box);
}

function renderChemPyqNotes() {
  const view = document.getElementById("view-chem-pyq");
  const data = window.CHEM_PYQ_NOTES;
  if (!view || !data) {
    if (view) view.innerHTML = `<div class="chem-pyq-shell"><p>Chemistry PYQ notes dataset not loaded.</p></div>`;
    return;
  }

  const q = chemPyqState.search.trim().toLowerCase();
  const filteredChapters = data.chapters.filter((ch) => {
    const branchOk = chemPyqState.branch === "All" || ch.branch === chemPyqState.branch;
    const searchOk = !q || ch.title.toLowerCase().includes(q) || `ch ${ch.no}`.includes(q) || ch.html.toLowerCase().includes(q);
    return branchOk && searchOk;
  });

  const branches = ["All", "Physical", "Inorganic", "Organic & Bio"];
  const branchPills = branches.map((b) => {
    const cnt = b === "All" ? data.chapters.length : data.chapters.filter((c) => c.branch === b).length;
    const act = chemPyqState.mode === "chapter" && chemPyqState.branch === b ? "active" : "";
    return `<button class="chip ${act}" data-chem-branch="${b}">${b} (${cnt})</button>`;
  }).join("");

  const refPills = [
    ["formula-sheet", "Formula Sheet"],
    ["concept-frequency", "Blueprint (1,721)"],
    ["progress", "QA Status"],
  ].map(([key, label]) => {
    const act = chemPyqState.mode === "ref" && chemPyqState.selectedRef === key ? "active" : "";
    return `<button class="chip ${act}" data-chem-ref="${key}">${label}</button>`;
  }).join("");

  const sidebarItems = filteredChapters.map((ch) => {
    const act = chemPyqState.mode === "chapter" && chemPyqState.selectedSlug === ch.slug ? "active" : "";
    return `<button class="chem-ch-item ${act}" data-chem-select="${ch.slug}">
      <span><strong>${String(ch.no).padStart(2, "0")}</strong> · ${ch.title}</span>
      <span class="chem-ch-badge">${ch.total}</span>
    </button>`;
  }).join("") || `<div style="padding:12px;color:var(--ink-muted);font-size:0.85rem;">No chapters match "${chemPyqState.search}".</div>`;

  let articleTitle = "";
  let articleMeta = "";
  let articleHtml = "";
  let footerNav = "";

  if (chemPyqState.mode === "ref") {
    const refObj = data.refs[chemPyqState.selectedRef] || data.refs["formula-sheet"];
    articleTitle = refObj.title;
    articleMeta = `<span class="chem-ch-badge">25 / 25 Chapters · ${data.totalItems.toLocaleString()} items</span>`;
    articleHtml = refObj.html
      .replace(/Complete PDF audit saved inside gitignored\s*<code[^>]*>private\/<\/code>/gi, "Complete chapter-by-chapter pattern summary across all 25 chapters");
  } else {
    const idx = data.chapters.findIndex((c) => c.slug === chemPyqState.selectedSlug);
    const ch = data.chapters[idx >= 0 ? idx : 0];
    articleTitle = `Chapter ${String(ch.no).padStart(2, "0")} · ${ch.title}`;
    articleMeta = `<span class="chem-ch-badge">${ch.branch} · ${ch.pyqs} PYQs + ${ch.boosters} Boosters = ${ch.total}</span>`;
    articleHtml = ch.html
      .replace(/;\s*full prompts, options, and worked solutions live locally in the gitignored\s*<code[^>]*>[^<]*<\/code>\./gi, ". Practice full questions with official solutions inside Practice → PYQ Bank.")
      .replace(/Jump straight to any pattern from the right-hand outline\./gi, "Browse each pattern below or use search to jump directly to a concept.");
    const prev = idx > 0 ? data.chapters[idx - 1] : null;
    const next = idx < data.chapters.length - 1 ? data.chapters[idx + 1] : null;
    footerNav = `<div class="chem-pyq-nav-footer">
      <div>${prev ? `<button class="btn-subtle" data-chem-select="${prev.slug}">← Ch ${String(prev.no).padStart(2, "0")} · ${prev.title}</button>` : ""}</div>
      <div>${next ? `<button class="btn-primary" data-chem-select="${next.slug}">Ch ${String(next.no).padStart(2, "0")} · ${next.title} →</button>` : ""}</div>
    </div>`;
  }

  view.innerHTML = `
    <div class="chem-pyq-shell">
      <div class="chem-pyq-head">
        <div>
          <h1>Chemistry PYQ Notes — All 25 Chapters</h1>
          <p class="chem-pyq-sub">${data.totalItems.toLocaleString()} PYQs &amp; Boosters + 2026 Drive shift papers · ${data.totalDiagrams} offline WebP diagrams · 100% offline KaTeX + mhchem</p>
        </div>
        <a href="${data.companionUrl}" target="_blank" rel="noopener" class="btn-subtle" style="text-decoration:none;">Open Starlight Companion ↗</a>
      </div>

      <div class="chem-pyq-controls">
        ${branchPills}
        <span style="width:1px;height:20px;background:var(--border);margin:0 4px;"></span>
        ${refPills}
        <input type="search" id="chemPyqSearchInput" class="chem-pyq-search" placeholder="Search 25 chapters, reactions, formulas…" value="${chemPyqState.search.replace(/"/g, "&quot;")}" />
      </div>

      <div class="chem-pyq-layout">
        <aside class="chem-pyq-sidebar" aria-label="Chemistry chapter list">
          ${sidebarItems}
        </aside>
        <article class="chem-pyq-article">
          <div class="chem-article-head">
            <h2>${articleTitle}</h2>
            ${articleMeta}
          </div>
          <div class="chem-pyq-body" id="chemPyqBody">
            ${articleHtml}
          </div>
          ${footerNav}
        </article>
      </div>
    </div>
  `;

  view.querySelectorAll("[data-chem-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      chemPyqState.mode = "chapter";
      chemPyqState.branch = btn.dataset.chemBranch;
      renderChemPyqNotes();
    });
  });

  view.querySelectorAll("[data-chem-ref]").forEach((btn) => {
    btn.addEventListener("click", () => {
      chemPyqState.mode = "ref";
      chemPyqState.selectedRef = btn.dataset.chemRef;
      renderChemPyqNotes();
      window.scrollTo(0, 0);
    });
  });

  view.querySelectorAll("[data-chem-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      chemPyqState.mode = "chapter";
      chemPyqState.selectedSlug = btn.dataset.chemSelect;
      renderChemPyqNotes();
      window.scrollTo(0, 0);
    });
  });

  view.querySelectorAll("[data-chem-slug]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      chemPyqState.mode = "chapter";
      chemPyqState.selectedSlug = a.dataset.chemSlug;
      renderChemPyqNotes();
      window.scrollTo(0, 0);
    });
  });

  view.querySelectorAll("#chemPyqBody img").forEach((img) => {
    img.title = "Click to zoom diagram";
    img.addEventListener("click", () => openChemLightbox(img.src, img.alt));
  });

  const sInput = document.getElementById("chemPyqSearchInput");
  if (sInput) {
    sInput.addEventListener("input", () => {
      const pos = sInput.selectionStart;
      chemPyqState.search = sInput.value;
      renderChemPyqNotes();
      const refocused = document.getElementById("chemPyqSearchInput");
      if (refocused) { refocused.focus(); try { refocused.setSelectionRange(pos, pos); } catch (_) {} }
    });
  }
}

// ==================== NCERT 77 CHAPTER NOTES (29 PHY + 21 CHEM + 27 MATH) ====================
const ncertState = {
  subject: "All",
  cls: "All",
  tag: "All",
  search: "",
  selectedId: "phy-11-01-units",
};

function ncertKatex(expr, displayMode) {
  const k = window.katex;
  if (!k || typeof k.renderToString !== "function") return esc(expr);
  try {
    return k.renderToString(String(expr || "").trim(), {
      displayMode: !!displayMode,
      throwOnError: false,
      strict: "ignore",
      output: "html",
      trust: false,
    });
  } catch {
    return esc(expr);
  }
}

function ncertRich(raw) {
  if (!raw) return "";
  let s = String(raw);
  const store = [];
  const hold = (h) => {
    const i = store.length;
    store.push(h);
    return `@@N${i}@@`;
  };
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => hold(ncertKatex(expr, true)));
  s = s.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${esc(code)}</code>`));
  s = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => hold(ncertKatex(expr, false)));
  s = esc(s);
  s = s.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");
  for (let i = store.length - 1; i >= 0; i--) {
    s = s.split(`@@N${i}@@`).join(store[i]);
  }
  return s;
}

function getNcertSt(id) {
  return (state.ncertStatus && state.ncertStatus[id]) || "not_started";
}

function renderNcert77() {
  const view = document.getElementById("view-ncert77");
  const data = window.JEE_NCERT_77;
  if (!view) return;
  if (!data || !Array.isArray(data.chapters)) {
    view.innerHTML = `<div class="ncert-shell"><div class="card empty-state">NCERT 77 dataset not loaded.</div></div>`;
    return;
  }

  const all = data.chapters;
  const q = ncertState.search.trim().toLowerCase();
  const filtered = all.filter((ch) => {
    if (ncertState.subject !== "All" && ch.subject !== ncertState.subject) return false;
    if (ncertState.cls !== "All" && String(ch.class) !== ncertState.cls) return false;
    if (ncertState.tag !== "All" && ch.tag !== ncertState.tag) return false;
    if (q) {
      const hay = `${ch.subject} ${ch.title} ${ch.syllabusUnit || ""} ${ch.summary || ""} ${(ch.formulas || []).map((f) => f.name).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.some((c) => c.id === ncertState.selectedId) && filtered.length) {
    ncertState.selectedId = filtered[0].id;
  }
  const active = all.find((c) => c.id === ncertState.selectedId) || all[0];
  const activeIdx = filtered.findIndex((c) => c.id === active?.id);
  const prevCh = activeIdx > 0 ? filtered[activeIdx - 1] : null;
  const nextCh = activeIdx >= 0 && activeIdx < filtered.length - 1 ? filtered[activeIdx + 1] : null;

  const mastered = all.filter((c) => getNcertSt(c.id) === "mastered").length;
  const revised = all.filter((c) => getNcertSt(c.id) === "revised").length;
  const pct = Math.round(((mastered + revised * 0.7) / all.length) * 100);
  const tagCls = (t) => t === "In JEE Main" ? "tag-in" : t === "Outside current NCERT" ? "tag-ext" : "tag-ncert";
  const bySubj = (s) => all.filter((c) => c.subject === s).length;

  view.innerHTML = `
    <div class="ncert-shell">
      <div class="ncert-head">
        <div>
          <h1 class="ncert-title">NCERT 77 Chapter Notes</h1>
          <p class="ncert-sub">${all.length} complete chapters (${bySubj("Physics")} Physics · ${bySubj("Chemistry")} Chemistry · ${bySubj("Mathematics")} Mathematics) · ${data.meta?.totalFormulas || 246} formula cards · ${data.meta?.totalTraps || 231} common traps · local KaTeX</p>
        </div>
        <div class="ncert-prog-pill tabular">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <strong>NCERT Progress</strong>
            <span>${pct}%</span>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%;background:var(--accent)"></div></div>
          <span style="font-size:11px;color:var(--ink-muted)">${mastered} mastered · ${revised} revised · ${all.length} total</span>
        </div>
      </div>

      <div class="ncert-controls">
        <div class="filter-group">
          <button class="chip ${ncertState.subject === "All" ? "active" : ""}" data-ns="All">All (${all.length})</button>
          <button class="chip ${ncertState.subject === "Physics" ? "active" : ""}" data-ns="Physics">Physics (${bySubj("Physics")})</button>
          <button class="chip ${ncertState.subject === "Chemistry" ? "active" : ""}" data-ns="Chemistry">Chem (${bySubj("Chemistry")})</button>
          <button class="chip ${ncertState.subject === "Mathematics" ? "active" : ""}" data-ns="Mathematics">Math (${bySubj("Mathematics")})</button>
          <select id="ncertClassSel" class="toc-select" style="padding:5px 8px;font-size:12px" aria-label="Filter by class">
            <option value="All" ${ncertState.cls === "All" ? "selected" : ""}>All Classes</option>
            <option value="11" ${ncertState.cls === "11" ? "selected" : ""}>Class 11</option>
            <option value="12" ${ncertState.cls === "12" ? "selected" : ""}>Class 12</option>
            <option value="Extra" ${ncertState.cls === "Extra" ? "selected" : ""}>Ext / Practical</option>
          </select>
          <select id="ncertTagSel" class="toc-select" style="padding:5px 8px;font-size:12px" aria-label="Filter by syllabus tag">
            <option value="All" ${ncertState.tag === "All" ? "selected" : ""}>All Tags</option>
            <option value="In JEE Main" ${ncertState.tag === "In JEE Main" ? "selected" : ""}>In JEE Main</option>
            <option value="Outside current NCERT" ${ncertState.tag === "Outside current NCERT" ? "selected" : ""}>Outside NCERT</option>
            <option value="NCERT only" ${ncertState.tag === "NCERT only" ? "selected" : ""}>NCERT only</option>
          </select>
        </div>
        <input type="search" id="ncertSearchInput" class="search-input" placeholder="Search 77 chapters, formulas…" value="${esc(ncertState.search)}" />
      </div>

      <div class="ncert-layout">
        <aside class="ncert-sidebar" aria-label="NCERT 77 chapter list">
          ${filtered.length ? filtered.map((ch) => {
            const st = getNcertSt(ch.id);
            const code = ch.class === "ext" ? "EXT" : `C${ch.class}·${ch.chapterNumber}`;
            return `
              <button class="ncert-ch-btn ${ch.id === active?.id ? "active" : ""}" data-ncert-id="${esc(ch.id)}">
                <span class="status-dot toc-ch-dot ${st}" title="${STATUS_LABELS[st]}"></span>
                <div class="ncert-ch-body">
                  <div class="ncert-ch-top">
                    <span class="ncert-ch-code">${esc(ch.subject.slice(0, 3).toUpperCase())} · ${esc(code)}</span>
                    <span class="sy-badge ${tagCls(ch.tag)}" style="font-size:9.5px;padding:1px 6px">${ch.tag === "In JEE Main" ? "JEE" : ch.tag === "Outside current NCERT" ? "Ext" : "NCERT"}</span>
                  </div>
                  <div class="ncert-ch-name">${esc(ch.title)}</div>
                  <div class="ncert-ch-meta tabular">${(ch.formulas || []).length} formulas · ~${ch.estimatedMinutes || 25}m</div>
                </div>
              </button>
            `;
          }).join("") : `<div class="empty-state">No chapters match.</div>`}
        </aside>

        <article class="ncert-article">
          ${active ? `
            <div class="ncert-article-top">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="subj-tag subj-${active.subject}">${esc(active.subject)} · ${active.class === "ext" ? "Syllabus Extension" : "Class " + active.class + " · Ch " + active.chapterNumber}</span>
                  <span class="sy-badge ${tagCls(active.tag)}">${esc(active.tag)}</span>
                  <span class="sy-badge sy-active">${esc(active.verificationStatus || "Verified")}</span>
                  <span style="font-size:11.5px;color:var(--ink-muted)" class="tabular">~${active.estimatedMinutes || 25} min</span>
                </div>
                <h2 class="ncert-article-title">${esc(active.title)}</h2>
                <div style="font-size:12px;color:var(--ink-muted)">${esc(active.syllabusUnit || "")}</div>
              </div>
              <div class="ncert-article-actions">
                <select id="ncertStatusSel" class="status-select" aria-label="Chapter mastery status">
                  ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${getNcertSt(active.id) === k ? "selected" : ""}>${v}</option>`).join("")}
                </select>
                ${active.ncertUrl ? `<a class="btn-subtle" style="text-decoration:none" href="${esc(active.ncertUrl)}" target="_blank" rel="noopener">NCERT PDF ↗</a>` : ""}
              </div>
            </div>

            ${active.scopeNote ? `<div class="mn-guard" style="margin-top:0;margin-bottom:14px"><strong>Scope Note:</strong> ${esc(active.scopeNote)}</div>` : ""}

            <div class="ncert-summary">${ncertRich(active.summary)}</div>

            ${(active.concepts || []).length ? `
              <h3 class="ncert-sec-title">Core Concepts</h3>
              ${active.concepts.map((c) => `
                <div class="ncert-concept-block">
                  <h4>${ncertRich(c.heading)}</h4>
                  <ul>${(c.points || []).map((pt) => `<li>${ncertRich(pt)}</li>`).join("")}</ul>
                </div>
              `).join("")}
            ` : ""}

            ${(active.formulas || []).length ? `
              <h3 class="ncert-sec-title">Key Formulas (${active.formulas.length})</h3>
              <div class="ncert-formula-grid">
                ${active.formulas.map((f) => `
                  <div class="ncert-formula-card ${(f.latex || "").length > 135 ? "ncert-formula-wide" : ""}">
                    <div class="ncert-f-head">
                      <span class="ncert-f-name">${esc(f.name)}</span>
                      ${f.section ? `<span class="ncert-f-sec">${esc(f.section)}</span>` : ""}
                    </div>
                    <div class="ncert-f-eq">${ncertKatex(f.latex, true)}</div>
                    ${f.symbols ? `<div class="ncert-f-meta"><strong>Symbols:</strong> ${ncertRich(f.symbols)}</div>` : ""}
                    ${f.units ? `<div class="ncert-f-meta"><strong>Units:</strong> ${ncertRich(f.units)}</div>` : ""}
                    ${f.validity ? `<div class="ncert-f-meta"><strong>Validity:</strong> ${ncertRich(f.validity)}</div>` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${active.subjectSpecific?.items?.length ? `
              <h3 class="ncert-sec-title">${ncertRich(active.subjectSpecific.title || "Subject-Specific Highlights")}</h3>
              <div class="ncert-ss-list">
                ${active.subjectSpecific.items.map((it) => `
                  <div class="ncert-ss-item">
                    <strong>${ncertRich(it.label)}</strong>
                    <div>${ncertRich(it.detail)}</div>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${(active.traps || []).length ? `
              <h3 class="ncert-sec-title">Common JEE Traps (${active.traps.length})</h3>
              <div class="ncert-trap-list">
                ${active.traps.map((t) => `
                  <div class="ncert-trap-card">
                    <strong>${ncertRich(t.title)}</strong>
                    <div>${ncertRich(t.detail)}</div>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${(active.sources || []).length || active.notes ? `
              <div class="ncert-sources">
                ${active.notes ? `<div><strong>Verification:</strong> ${ncertRich(active.notes)}</div>` : ""}
                ${(active.sources || []).map((s) => /^https?:\/\//i.test(s.url || "") ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>` : `<span>${esc(s.label)}</span>`).join("")}
              </div>
            ` : ""}

            <div class="ncert-nav-footer">
              ${prevCh ? `<button class="btn-subtle" data-ncert-id="${esc(prevCh.id)}">← ${esc(prevCh.title)}</button>` : `<span></span>`}
              ${nextCh ? `<button class="btn-subtle" data-ncert-id="${esc(nextCh.id)}">${esc(nextCh.title)} →</button>` : `<span></span>`}
            </div>
          ` : `<div class="empty-state">Select a chapter to read.</div>`}
        </article>
      </div>
    </div>
  `;

  view.querySelectorAll("[data-ns]").forEach((b) => {
    b.addEventListener("click", () => {
      ncertState.subject = b.dataset.ns;
      renderNcert77();
    });
  });
  const cSel = document.getElementById("ncertClassSel");
  if (cSel) cSel.addEventListener("change", () => { ncertState.cls = cSel.value; renderNcert77(); });
  const tSel = document.getElementById("ncertTagSel");
  if (tSel) tSel.addEventListener("change", () => { ncertState.tag = tSel.value; renderNcert77(); });

  const stSel = document.getElementById("ncertStatusSel");
  if (stSel && active) {
    stSel.addEventListener("change", () => {
      if (!state.ncertStatus) state.ncertStatus = {};
      state.ncertStatus[active.id] = stSel.value;
      saveState();
      renderNcert77();
      toast(`${active.title} marked ${STATUS_LABELS[stSel.value]}`);
    });
  }

  view.querySelectorAll("[data-ncert-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ncertState.selectedId = btn.dataset.ncertId;
      renderNcert77();
      if (window.innerWidth <= 960) {
        const art = view.querySelector(".ncert-article");
        if (art) art.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const sInp = document.getElementById("ncertSearchInput");
  if (sInp) {
    sInp.addEventListener("input", () => {
      const pos = sInp.selectionStart;
      ncertState.search = sInp.value;
      renderNcert77();
      const ref = document.getElementById("ncertSearchInput");
      if (ref) { ref.focus(); try { ref.setSelectionRange(pos, pos); } catch (_) {} }
    });
  }
}

// ==================== ONE-SHOT VAULT (ON-DEMAND, LOCAL IGNORED vault/) ====================

function ovLoadJsonStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; }
}
function ovSaveJsonStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    stampLocalSync(key);
  } catch {}
}
// (One-Shot Vault content extracted into Study C1-C26 + data/ + bank/c.json)

// ==================== CROSS-SUBJECT HIGH-WEIGHTAGE MARATHON (120+ ENGINE) ====================

function marShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function marInterleavePCM(items, subjectKey = "s") {
  const buckets = {
    p: marShuffle(items.filter((x) => x[subjectKey] === "p")),
    c: marShuffle(items.filter((x) => x[subjectKey] === "c")),
    m: marShuffle(items.filter((x) => x[subjectKey] === "m")),
  };
  const out = [];
  let more = true;
  while (more) {
    more = false;
    for (const s of ["p", "c", "m"]) {
      if (buckets[s].length) {
        out.push(buckets[s].pop());
        more = true;
      }
    }
  }
  return out;
}

function marBuildKnowledgeCards() {
  const n77List = window.JEE_NCERT_77?.chapters || [];
  const n77Map = new Map(n77List.map((c) => [c.id, c]));
  const cards = [];
  for (const meta of MARATHON_CORE) {
    for (const nid of meta.ncertIds) {
      const ch = n77Map.get(nid);
      if (!ch) continue;
      (ch.formulas || []).forEach((f, idx) => {
        cards.push({
          id: `f:${nid}:${idx}`,
          kind: "formula",
          s: meta.s,
          subj: meta.subj,
          studyId: meta.studyId,
          vaultId: meta.vaultId || null,
          bankCh: meta.bankCh[0],
          chapterTitle: meta.title,
          avgQs: meta.avgQs,
          shifts: meta.shifts,
          tier: meta.tier,
          name: f.name || "Core Formula",
          latex: f.latex || "",
          symbols: f.symbols || "",
          conditions: f.conditions || f.when || "",
        });
      });
      (ch.traps || []).forEach((t, idx) => {
        cards.push({
          id: `t:${nid}:${idx}`,
          kind: "trap",
          s: meta.s,
          subj: meta.subj,
          studyId: meta.studyId,
          vaultId: meta.vaultId || null,
          bankCh: meta.bankCh[0],
          chapterTitle: meta.title,
          avgQs: meta.avgQs,
          shifts: meta.shifts,
          tier: meta.tier,
          name: t.title || "Exam Trap",
          detail: t.detail || "",
        });
      });
    }
  }
  return cards;
}

function marEnsureDeck(forceShuffle = false) {
  const allCards = marBuildKnowledgeCards();
  const filtered = allCards.filter((c) => {
    if (marState.subj !== "all" && c.s !== marState.subj) return false;
    if (marState.tier === "A" && c.tier !== "A") return false;
    if (marState.kind !== "all" && c.kind !== marState.kind) return false;
    return true;
  });
  if (forceShuffle || !marState.deck.length || marState._deckSig !== `${marState.subj}|${marState.tier}|${marState.kind}`) {
    marState._deckSig = `${marState.subj}|${marState.tier}|${marState.kind}`;
    marState.deck = marInterleavePCM(filtered);
    marState.deckIdx = 0;
    marState.revealed = false;
  }
  return { allCards, filtered };
}

function marFmtClock(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

async function marBuildMixedPyqSet(forceNew = false) {
  if (!forceNew && marState.pyqList.length) return;
  marState.pyqLoading = true;
  marState.pyqErr = "";
  renderMarathon();
  try {
    await Promise.all(["p", "c", "m"].map((s) => qbLoadBank(s)));
    const perSubj = Math.floor(marState.pyqSize / 3);
    const chosen = [];
    for (const s of ["p", "c", "m"]) {
      const bank = qbBanks[s];
      if (!bank) continue;
      const coreMetas = MARATHON_CORE.filter((m) => m.s === s && (marState.tier !== "A" || m.tier === "A"));
      // Shuffle chapters & pull round-robin from distinct high-weightage chapters (prefer 2024-2026 official PYQs!)
      const chQueues = marShuffle(coreMetas).map((m) => {
        const pool = [];
        for (const chIdx of m.bankCh) {
          for (const q of (bank.byCh[chIdx] || [])) {
            if (!q.img) continue;
            pool.push({ ...q, _chTitle: m.title, _studyId: m.studyId, _avgQs: m.avgQs });
          }
        }
        const recent = marShuffle(pool.filter((q) => (q.y || 0) >= 2024));
        const older = marShuffle(pool.filter((q) => (q.y || 0) < 2024));
        return recent.concat(older);
      });
      const picked = [];
      let round = 0;
      while (picked.length < perSubj && round < 8) {
        let added = false;
        for (const queue of chQueues) {
          if (picked.length >= perSubj) break;
          if (queue[round]) { picked.push(queue[round]); added = true; }
        }
        if (!added) break;
        round++;
      }
      chosen.push(...picked);
    }
    marState.pyqList = marInterleavePCM(chosen, "s");
    marState.pyqIdx = 0;
    marState.pyqShowSol = false;
    // Clear previous session answers only when building a fresh drill
    if (forceNew) ovSaveJsonStore(MAR_PYQ_KEY, {});
  } catch (err) {
    marState.pyqErr = err?.message || "Could not load PYQ banks.";
  } finally {
    marState.pyqLoading = false;
    renderMarathon();
  }
}

function renderMarathon() {
  const view = document.getElementById("view-marathon");
  if (!view) return;

  const masteredCards = ovLoadJsonStore(MAR_CARD_KEY, {});
  const masteredChs = ovLoadJsonStore(MAR_CH_KEY, {});
  const pyqAns = ovLoadJsonStore(MAR_PYQ_KEY, {});

  const { allCards, filtered } = marEnsureDeck(false);
  const masteredCardCount = allCards.filter((c) => masteredCards[c.id]).length;
  const totalCoveredQs = MARATHON_CORE.reduce((acc, m) => acc + m.avgQs, 0);
  const totalCoveredMarks = Math.round(totalCoveredQs * 4);
  const masteredMarks = Math.round(
    MARATHON_CORE.filter((m) => masteredChs[m.studyId]).reduce((acc, m) => acc + m.avgQs, 0) * 4
  );

  // PYQ Drill stats
  let pRight = 0, pWrong = 0;
  for (const q of marState.pyqList) {
    const a = pyqAns[q.id];
    if (a !== undefined && a !== "") {
      if (qbCheckAnswer(q, a)) pRight++; else pWrong++;
    }
  }
  const pScore = pRight * 4 - pWrong;
  const pMax = marState.pyqList.length * 4;
  const curCard = marState.deck[marState.deckIdx] || null;
  const curPyq = marState.pyqList[marState.pyqIdx] || null;
  const curPyqAns = curPyq ? (pyqAns[curPyq.id] ?? "") : "";
  const curPyqAnswered = curPyqAns !== "";
  const curPyqOk = curPyqAnswered && curPyq ? qbCheckAnswer(curPyq, curPyqAns) : false;

  const sortedRoadmap = MARATHON_CORE.slice().sort((a, b) => b.avgQs - a.avgQs);
  const goalPct = Math.min(100, Math.round((120 / totalCoveredMarks) * 100));
  const donePct = Math.min(100, Math.round((masteredMarks / totalCoveredMarks) * 100));

  view.innerHTML = `
    <div class="page-wrap">
      <div class="mar-shell">
        <div class="mar-hero">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div style="flex:1;min-width:230px">
              <div class="hero-eyebrow">HIGH-WEIGHTAGE MARATHON · 34 CORE CHAPTERS · ~${totalCoveredMarks} MARKS IN EVERY PAPER</div>
              <h1 class="section-title" style="font-size:22px;font-family:var(--font-serif);margin:2px 0 4px">120+ Bare Minimum Engine (Mixed P · C · M)</h1>
              <div class="section-sub">Interleaved high-ROI formulas, exam traps &amp; real 2024–2026 official NTA PYQs — rotate Physics → Chemistry → Maths every card to lock <strong>30+ net correct (120+/300)</strong> on any day.</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="tag-pill tabular">Mastered: ${masteredCardCount}/${allCards.length}</span>
              <span class="tag-pill tabular" id="marClockLbl">Drill: ${marFmtClock(marState.timerSec)}</span>
              <button class="btn-xs" id="marClockBtn">${marState.timerId ? "Pause" : "Start Timer"}</button>
            </div>
          </div>

          <div class="mar-floor-bar">
            <div class="mar-floor-pill" style="border-left:3px solid #16A34A">
              <span style="color:var(--ink-muted);font-size:11px">CHEMISTRY · ~40 MIN</span>
              <strong>Target 13–15 ✓ (+52–60)</strong>
              <span style="color:var(--ink-soft)">12 core chapters · ~15.8 Qs/paper</span>
            </div>
            <div class="mar-floor-pill" style="border-left:3px solid #2563EB">
              <span style="color:var(--ink-muted);font-size:11px">PHYSICS · ~70 MIN</span>
              <strong>Target 12–14 ✓ (+48–56)</strong>
              <span style="color:var(--ink-soft)">12 core chapters · ~16.4 Qs/paper</span>
            </div>
            <div class="mar-floor-pill" style="border-left:3px solid #D97706">
              <span style="color:var(--ink-muted);font-size:11px">MATHS · SUB-55M FIRST PASS</span>
              <strong>Target 6–8 ✓ (+24–32)</strong>
              <span style="color:var(--ink-soft)">10 core chapters · ~13.4 Qs/paper</span>
            </div>
          </div>

          <div style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;font-size:11.8px;color:var(--ink-soft);margin-bottom:4px;gap:8px;flex-wrap:wrap">
              <span><strong>120+ Floor Readiness:</strong> ~${masteredMarks} / ${totalCoveredMarks} covered marks checked off (${Object.values(masteredChs).filter(Boolean).length}/34 chapters)</span>
              <span>Vertical line = <strong>120 marks</strong> bare minimum</span>
            </div>
            <div class="mar-prog-track">
              <div class="mar-prog-fill" style="width:${donePct}%"></div>
              <div class="mar-goal-mark" style="left:${goalPct}%" title="120 marks target"></div>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:12px">
            <div class="plan-subtabs" style="margin:0">
              <button class="plan-subtab ${marState.tab === "blitz" ? "active" : ""}" data-mar-tab="blitz">Formula &amp; Trap Blitz (${filtered.length})</button>
              <button class="plan-subtab ${marState.tab === "pyq" ? "active" : ""}" data-mar-tab="pyq">Mixed PYQ Drill (${marState.pyqList.length || marState.pyqSize})</button>
              <button class="plan-subtab ${marState.tab === "roadmap" ? "active" : ""}" data-mar-tab="roadmap">120+ Roadmap (34)</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              ${[["all", "Mixed P+C+M"], ["p", "Phy"], ["c", "Chem"], ["m", "Math"]].map(([k, lbl]) =>
                `<button class="chip ${marState.subj === k ? "active" : ""}" data-mar-subj="${k}">${lbl}</button>`
              ).join("")}
              <button class="chip ${marState.tier === "A" ? "active" : ""}" id="marTierToggle">${marState.tier === "A" ? "Tier A Only ✓" : "Tier A Core"}</button>
            </div>
          </div>
        </div>

        ${marState.tab === "blitz" ? `
          <section class="mar-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
              <div class="filter-group" style="flex-wrap:wrap">
                <button class="chip ${marState.blitzMode === "deck" ? "active" : ""}" data-mar-bmode="deck">Sprint Deck</button>
                <button class="chip ${marState.blitzMode === "wall" ? "active" : ""}" data-mar-bmode="wall">Formula Wall (Scan All)</button>
                <span style="width:1px;height:18px;background:var(--border);margin:0 4px"></span>
                ${[["all", "All"], ["formula", "Formulas"], ["trap", "Exam Traps"]].map(([k, lbl]) =>
                  `<button class="chip ${marState.kind === k ? "active" : ""}" data-mar-kind="${k}">${lbl}</button>`
                ).join("")}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn-xs" id="marShuffleBtn">Shuffle New Mix</button>
                ${masteredCardCount ? `<button class="btn-xs" id="marResetCardsBtn">Reset Mastery</button>` : ""}
              </div>
            </div>

            ${marState.blitzMode === "deck" ? (curCard ? `
              <div class="mar-deck-card is-${curCard.s}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <span class="mar-subj-tag is-${curCard.s}">${esc(curCard.subj)}</span>
                    <span class="tag-pill">${esc(curCard.kind === "formula" ? "Formula" : "Exam Trap")}</span>
                    <span class="tag-pill tabular">${curCard.avgQs} Qs/paper · ${esc(curCard.shifts)}</span>
                    ${masteredCards[curCard.id] ? `<span class="ts-pill" style="background:rgba(30,122,90,0.14);color:var(--ok)">Mastered ✓</span>` : ""}
                  </div>
                  <span class="tabular" style="font-size:12px;color:var(--ink-muted)">Card ${marState.deckIdx + 1} / ${marState.deck.length}</span>
                </div>
                <div style="font-size:12.5px;color:var(--ink-muted);font-weight:600">${esc(curCard.chapterTitle)} (${esc(curCard.studyId)})</div>
                <h3 style="margin:0;font-size:18px;font-family:var(--font-serif);color:var(--ink)">${ovRich(curCard.name)}</h3>
                ${marState.revealed ? (curCard.kind === "formula" ? `
                  <div class="mar-eq-box">${ovDisplayTex(curCard.latex)}</div>
                  ${curCard.symbols ? `<div style="font-size:13px;color:var(--ink-soft)"><strong>Symbols / Units:</strong> ${ovRich(curCard.symbols)}</div>` : ""}
                  ${curCard.conditions ? `<div style="font-size:12.6px;color:var(--ink-soft)"><strong>When valid:</strong> ${ovRich(curCard.conditions)}</div>` : ""}
                ` : `
                  <div class="mar-trap-box"><strong>Watch out:</strong> ${ovRich(curCard.detail)}</div>
                `) : `
                  <div style="padding:18px 14px;border:1px dashed var(--border);border-radius:10px;text-align:center;color:var(--ink-muted);font-size:13px">
                    Recall it in your head first, then reveal to lock it in!
                  </div>
                `}
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:4px">
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button class="btn-xs" id="marPrevCardBtn" ${marState.deckIdx <= 0 ? "disabled" : ""}>‹ Prev</button>
                    <button class="btn-primary" id="marRevealBtn" style="padding:7px 16px;font-size:12.8px">${marState.revealed ? "Hide Answer" : "Reveal Formula / Trap"}</button>
                    <button class="btn-xs" id="marNextCardBtn" ${marState.deckIdx >= marState.deck.length - 1 ? "disabled" : ""}>Next ›</button>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button class="btn-subtle" id="marGotItBtn" style="font-size:12px;padding:6px 11px;border-color:var(--ok);color:var(--ok)">${masteredCards[curCard.id] ? "Mastered ✓" : "Got It ✓"}</button>
                    <button class="btn-xs" id="marOpenStudyCardBtn">Study ${esc(curCard.studyId)} →</button>
                  </div>
                </div>
              </div>
            ` : `<div class="empty-state">No cards match this filter.</div>`) : `
              <div class="mar-wall-grid">
                ${marState.deck.map((c) => `
                  <article class="mar-wall-card is-${c.s} ${masteredCards[c.id] ? "is-mastered" : ""}">
                    <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;flex-wrap:wrap">
                      <span class="mar-subj-tag is-${c.s}">${esc(c.subj.slice(0, 3))} · ${esc(c.studyId)}</span>
                      <span class="tabular" style="font-size:11px;color:var(--ink-muted)">${c.avgQs} Qs</span>
                    </div>
                    <strong style="font-size:13.2px;color:var(--ink)">${ovRich(c.name)}</strong>
                    ${c.kind === "formula" ? `
                      <div class="ov-f-eq" style="font-size:12.8px">${ovDisplayTex(c.latex)}</div>
                      ${c.symbols ? `<div style="font-size:11.6px;color:var(--ink-soft)">${ovRich(c.symbols)}</div>` : ""}
                    ` : `<div class="mar-trap-box" style="font-size:12px">${ovRich(c.detail)}</div>`}
                    <div style="display:flex;justify-content:space-between;gap:6px;margin-top:auto;padding-top:4px">
                      <span style="font-size:11px;color:var(--ink-muted)">${esc(c.chapterTitle)}</span>
                      <button class="btn-xs" data-mar-master="${esc(c.id)}">${masteredCards[c.id] ? "✓ Done" : "Mark ✓"}</button>
                    </div>
                  </article>
                `).join("")}
              </div>
            `}
          </section>
        ` : marState.tab === "pyq" ? `
          <section class="mar-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
              <div class="filter-group" style="flex-wrap:wrap">
                ${[15, 30, 45].map((sz) => `<button class="chip ${marState.pyqSize === sz ? "active" : ""}" data-mar-size="${sz}">${sz}Q (${sz/3}P+${sz/3}C+${sz/3}M)</button>`).join("")}
                <button class="btn-primary" id="marNewDrillBtn" style="padding:6px 13px;font-size:12.2px">${marState.pyqList.length ? "Fresh Random Mix" : "Generate Drill"}</button>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12.5px">
                <span class="tag-pill tabular">Score: <strong>${pScore}</strong> / ${pMax}</span>
                <span class="tag-pill tabular">${pRight}✓ · ${pWrong}✕</span>
              </div>
            </div>

            ${marState.pyqLoading ? `<div class="empty-state">Loading official 2024–2026 Physics, Chemistry &amp; Maths PYQ banks…</div>`
              : marState.pyqErr ? `<div class="empty-state" style="color:var(--warn)">${esc(marState.pyqErr)}</div>`
              : !marState.pyqList.length ? `<div class="empty-state">Loading mixed high-weightage PYQ drill…</div>`
              : `
                <div class="mar-qstrip" style="margin-bottom:10px">
                  ${marState.pyqList.map((q, i) => {
                    const a = pyqAns[q.id];
                    const cls = a !== undefined && a !== "" ? (qbCheckAnswer(q, a) ? "is-ok" : "is-bad") : "";
                    return `<button class="mar-qdot ${i === marState.pyqIdx ? "is-cur" : ""} ${cls}" data-mar-qidx="${i}" title="Q${i+1} · ${esc(q._chTitle)}">${i + 1}</button>`;
                  }).join("")}
                </div>
                ${curPyq ? `
                  <article class="mar-pyq-card is-${curPyq.s}">
                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <span class="mar-subj-tag is-${curPyq.s}">${esc(QB_META[curPyq.s].full)}</span>
                        <span class="tag-pill">Q${marState.pyqIdx + 1}/${marState.pyqList.length}</span>
                        <span class="tag-pill">${esc(curPyq._chTitle)} (${curPyq._avgQs} Qs)</span>
                        <span class="tag-pill">${esc(curPyq.t === "mcq" ? "MCQ" : "Numerical")}</span>
                        ${curPyq.src ? `<span class="ts-pill date">${esc(curPyq.src)}</span>` : ""}
                      </div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button class="btn-xs" id="marPyqLogMkBtn">+ Mistake Log</button>
                        <button class="btn-xs" id="marPyqStudyBtn">Study ${esc(curPyq._studyId)} →</button>
                      </div>
                    </div>

                    <div id="marPyqImgWrap" style="min-height:90px">
                      <div class="empty-state" style="padding:18px">Decoding official PYQ image…</div>
                    </div>

                    ${curPyq.t === "mcq" ? `
                      <div class="mar-opts-row">
                        ${["A", "B", "C", "D"].map((letOpt) => {
                          const picked = curPyqAnswered && qbNormMcq(curPyqAns) === letOpt;
                          const isKey = curPyqAnswered && qbNormMcq(curPyq.a) === letOpt;
                          const oCls = picked ? (curPyqOk ? "is-ok" : "is-bad") : (isKey ? "is-ok" : "");
                          return `<button class="mar-opt-btn ${oCls}" data-mar-ans="${letOpt}">(${letOpt})</button>`;
                        }).join("")}
                      </div>
                    ` : `
                      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                        <input type="text" class="search-input" id="marPyqNumIn" style="max-width:150px;padding:7px 10px" placeholder="Numeric answer…" value="${esc(curPyqAns)}" />
                        <button class="btn-primary" id="marPyqNumSub" style="padding:7px 14px;font-size:12.5px">Check (+4/−1)</button>
                      </div>
                    `}

                    ${curPyqAnswered ? `
                      <div style="font-size:13px;font-weight:700;color:${curPyqOk ? "var(--ok)" : "var(--warn)"}">
                        ${curPyqOk ? "✓ Correct (+4)" : `✕ Wrong (−1) · Official Answer: ${esc(curPyq.a)}`}
                      </div>
                    ` : ""}

                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;padding-top:4px;border-top:1px solid var(--border)">
                      <div style="display:flex;gap:6px">
                        <button class="btn-xs" id="marPyqPrevBtn" ${marState.pyqIdx <= 0 ? "disabled" : ""}>‹ Prev</button>
                        <button class="btn-xs" id="marPyqNextBtn" ${marState.pyqIdx >= marState.pyqList.length - 1 ? "disabled" : ""}>Next ›</button>
                      </div>
                      <button class="btn-xs" id="marPyqSolBtn">${marState.pyqShowSol ? "Hide Solution" : (curPyqAnswered ? `Show Solution (Key: ${esc(curPyq.a)})` : "Show Solution")}</button>
                    </div>

                    ${marState.pyqShowSol ? `
                      <div style="padding:10px 12px;border-radius:9px;background:var(--bg-subtle);border:1px solid var(--border);font-size:12.8px">
                        <div><strong>Official Answer Key:</strong> <code>${esc(curPyq.a)}</code> ${curPyq.src ? `· ${esc(curPyq.src)}` : ""}</div>
                        <div id="marPyqSolImgWrap" style="margin-top:8px"></div>
                      </div>
                    ` : ""}
                  </article>
                ` : ""}
              `}
          </section>
        ` : `
          <section class="mar-sec">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
              <div>
                <h2 class="ov-sec-title" style="margin:0">34 High-ROI Chapters → ~${totalCoveredMarks} Marks Ceiling (Goal: 120+)</h2>
                <div class="section-sub">Check off each chapter once you can solve 70%+ of its routine PYQs. Locking ~26 of these guarantees 120+ even with negative marking buffer.</div>
              </div>
              <button class="btn-xs" id="marResetChBtn">Reset Checks</button>
            </div>
            <div class="table-scroll">
              <table class="data-table" style="font-size:12.6px">
                <thead><tr><th>Done</th><th>Subject</th><th>Chapter</th><th>Avg Qs</th><th>Shifts</th><th>Tier</th><th>Open</th></tr></thead>
                <tbody>
                  ${sortedRoadmap.filter((m) => marState.subj === "all" || m.s === marState.subj).map((m) => `
                    <tr>
                      <td><input type="checkbox" data-mar-chchk="${esc(m.studyId)}" ${masteredChs[m.studyId] ? "checked" : ""} aria-label="Mark ${esc(m.title)} mastered" /></td>
                      <td><span class="mar-subj-tag is-${m.s}">${esc(m.subj.slice(0, 4))}</span></td>
                      <td><strong>${esc(m.title)}</strong> <span style="color:var(--ink-muted);font-size:11.5px">(${esc(m.studyId)})</span></td>
                      <td class="tabular"><strong>${m.avgQs}</strong></td>
                      <td class="tabular">${esc(m.shifts)}</td>
                      <td><span class="tag-pill">${esc(m.tier)}</span></td>
                      <td style="white-space:nowrap;display:flex;gap:4px">
                        <button class="btn-xs" data-mar-openstudy="${esc(m.studyId)}">Study</button>
                        <button class="btn-xs" data-mar-openpyq="${esc(m.s)}:${m.bankCh[0]}">PYQs</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>
        `}
      </div>
    </div>
  `;

  // Wire Marathon events
  view.querySelectorAll("[data-mar-tab]").forEach((b) => b.addEventListener("click", () => {
    marState.tab = b.dataset.marTab;
    if (marState.tab === "pyq" && !marState.pyqList.length && !marState.pyqLoading) marBuildMixedPyqSet(false);
    else renderMarathon();
  }));
  view.querySelectorAll("[data-mar-subj]").forEach((b) => b.addEventListener("click", () => {
    marState.subj = b.dataset.marSubj;
    renderMarathon();
  }));
  document.getElementById("marTierToggle")?.addEventListener("click", () => {
    marState.tier = marState.tier === "A" ? "all" : "A";
    renderMarathon();
  });
  view.querySelectorAll("[data-mar-bmode]").forEach((b) => b.addEventListener("click", () => {
    marState.blitzMode = b.dataset.marBmode;
    renderMarathon();
  }));
  view.querySelectorAll("[data-mar-kind]").forEach((b) => b.addEventListener("click", () => {
    marState.kind = b.dataset.marKind;
    renderMarathon();
  }));
  document.getElementById("marShuffleBtn")?.addEventListener("click", () => {
    marEnsureDeck(true);
    renderMarathon();
  });
  document.getElementById("marResetCardsBtn")?.addEventListener("click", () => {
    ovSaveJsonStore(MAR_CARD_KEY, {});
    renderMarathon();
  });
  document.getElementById("marPrevCardBtn")?.addEventListener("click", () => {
    if (marState.deckIdx > 0) { marState.deckIdx--; marState.revealed = false; renderMarathon(); }
  });
  document.getElementById("marNextCardBtn")?.addEventListener("click", () => {
    if (marState.deckIdx < marState.deck.length - 1) { marState.deckIdx++; marState.revealed = false; renderMarathon(); }
  });
  document.getElementById("marRevealBtn")?.addEventListener("click", () => {
    marState.revealed = !marState.revealed;
    renderMarathon();
  });
  document.getElementById("marGotItBtn")?.addEventListener("click", () => {
    if (!curCard) return;
    if (masteredCards[curCard.id]) delete masteredCards[curCard.id];
    else { masteredCards[curCard.id] = true; if (marState.deckIdx < marState.deck.length - 1) { marState.deckIdx++; marState.revealed = false; } }
    ovSaveJsonStore(MAR_CARD_KEY, masteredCards);
    renderMarathon();
  });
  view.querySelectorAll("[data-mar-master]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.marMaster;
    if (masteredCards[id]) delete masteredCards[id]; else masteredCards[id] = true;
    ovSaveJsonStore(MAR_CARD_KEY, masteredCards);
    renderMarathon();
  }));
  document.getElementById("marOpenStudyCardBtn")?.addEventListener("click", () => {
    if (!curCard) return;
    const tCh = chapterById.get(curCard.studyId);
    if (tCh) { currentChapterId = tCh.id; readerMode = "chapter"; switchView("reader"); }
  });

  // Stopwatch
  document.getElementById("marClockBtn")?.addEventListener("click", () => {
    if (marState.timerId) {
      clearInterval(marState.timerId);
      marState.timerId = null;
    } else {
      marState.timerId = setInterval(() => {
        marState.timerSec++;
        const lbl = document.getElementById("marClockLbl");
        if (lbl) lbl.textContent = `Drill: ${marFmtClock(marState.timerSec)}`;
      }, 1000);
    }
    renderMarathon();
  });

  // PYQ Drill events
  view.querySelectorAll("[data-mar-size]").forEach((b) => b.addEventListener("click", () => {
    marState.pyqSize = Number(b.dataset.marSize);
    marBuildMixedPyqSet(true);
  }));
  document.getElementById("marNewDrillBtn")?.addEventListener("click", () => {
    marState.timerSec = 0;
    marBuildMixedPyqSet(true);
  });
  view.querySelectorAll("[data-mar-qidx]").forEach((b) => b.addEventListener("click", () => {
    marState.pyqIdx = Number(b.dataset.marQidx);
    marState.pyqShowSol = false;
    renderMarathon();
  }));
  const submitMarPyq = (val) => {
    if (!curPyq) return;
    pyqAns[curPyq.id] = String(val).trim();
    ovSaveJsonStore(MAR_PYQ_KEY, pyqAns);
    renderMarathon();
  };
  view.querySelectorAll("[data-mar-ans]").forEach((b) => b.addEventListener("click", () => submitMarPyq(b.dataset.marAns)));
  document.getElementById("marPyqNumSub")?.addEventListener("click", () => {
    const v = document.getElementById("marPyqNumIn")?.value.trim();
    if (v) submitMarPyq(v);
  });
  document.getElementById("marPyqPrevBtn")?.addEventListener("click", () => {
    if (marState.pyqIdx > 0) { marState.pyqIdx--; marState.pyqShowSol = false; renderMarathon(); }
  });
  document.getElementById("marPyqNextBtn")?.addEventListener("click", () => {
    if (marState.pyqIdx < marState.pyqList.length - 1) { marState.pyqIdx++; marState.pyqShowSol = false; renderMarathon(); }
  });
  document.getElementById("marPyqSolBtn")?.addEventListener("click", () => {
    marState.pyqShowSol = !marState.pyqShowSol;
    renderMarathon();
  });
  document.getElementById("marPyqStudyBtn")?.addEventListener("click", () => {
    if (!curPyq) return;
    const tCh = chapterById.get(curPyq._studyId);
    if (tCh) { currentChapterId = tCh.id; readerMode = "chapter"; switchView("reader"); }
  });
  document.getElementById("marPyqLogMkBtn")?.addEventListener("click", () => {
    if (!curPyq) return;
    if (!Array.isArray(state.mistakes)) state.mistakes = [];
    state.mistakes.unshift({
      id: "mk-" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      subject: QB_META[curPyq.s].full,
      chapterId: curPyq._studyId || "",
      category: "Concept Gap",
      qRef: `${curPyq.id}${curPyq.src ? " · " + curPyq.src : ""}`,
      note: `Marathon (${curPyq._chTitle}) — Key: ${curPyq.a}`,
      resolved: false,
    });
    saveState();
    toast("Added to Mistake Notebook!");
  });

  // Decode active PYQ image & optional Chem solution image
  if (marState.tab === "pyq" && curPyq) {
    const imgWrap = document.getElementById("marPyqImgWrap");
    qbLoadImgUrl(curPyq.s, curPyq.img).then((url) => {
      if (!imgWrap || marState.pyqList[marState.pyqIdx]?.id !== curPyq.id) return;
      imgWrap.innerHTML = `<img src="${url}" alt="JEE Main PYQ ${esc(curPyq.id)}" class="mar-pyq-img" />`;
    }).catch(() => {
      if (imgWrap) imgWrap.innerHTML = `<div class="empty-state" style="color:var(--warn)">Could not decode PYQ image.</div>`;
    });
    if (marState.pyqShowSol && curPyq.sol) {
      const sWrap = document.getElementById("marPyqSolImgWrap");
      qbLoadImgUrl(curPyq.s, curPyq.sol).then((url) => {
        if (!sWrap || marState.pyqList[marState.pyqIdx]?.id !== curPyq.id) return;
        sWrap.innerHTML = `<img src="${url}" alt="Solution for ${esc(curPyq.id)}" class="mar-pyq-img" />`;
      }).catch(() => {});
    }
  }

  // Roadmap events
  view.querySelectorAll("[data-mar-chchk]").forEach((cb) => cb.addEventListener("change", () => {
    const sid = cb.dataset.marChchk;
    if (cb.checked) masteredChs[sid] = true; else delete masteredChs[sid];
    ovSaveJsonStore(MAR_CH_KEY, masteredChs);
    renderMarathon();
  }));
  document.getElementById("marResetChBtn")?.addEventListener("click", () => {
    ovSaveJsonStore(MAR_CH_KEY, {});
    renderMarathon();
  });
  view.querySelectorAll("[data-mar-openstudy]").forEach((b) => b.addEventListener("click", () => {
    const tCh = chapterById.get(b.dataset.marOpenstudy);
    if (tCh) { currentChapterId = tCh.id; readerMode = "chapter"; switchView("reader"); }
  }));
  view.querySelectorAll("[data-mar-openpyq]").forEach((b) => b.addEventListener("click", () => {
    const [s, chIdx] = b.dataset.marOpenpyq.split(":");
    qbState.subj = s; qbState.ch = Number(chIdx); qbState.idx = 0; pracState.tab = "pyqbank";
    switchView("practice");
  }));
}


// ==================== DAILY 129 MIXED WEIGHTAGE PYQ TAB ====================
let daily129State = {
  selectedDate: null,
  subject: "All",
  qtype: "All",
  showKey: false,
  showSolutions: false,
  answersByDate: {},
};

try {
  const v2 = JSON.parse(localStorage.getItem("jee2027_daily129_answers_v2") || "null");
  if (v2 && typeof v2 === "object") {
    daily129State.answersByDate = v2;
  } else {
    const v1 = JSON.parse(localStorage.getItem("jee2027_daily129_answers_v1") || "{}");
    if (v1 && typeof v1 === "object" && Object.keys(v1).length) {
      daily129State.answersByDate = { "2026-12-29": v1 };
    }
  }
} catch (_) {}

function saveDaily129Answers() {
  try {
    localStorage.setItem("jee2027_daily129_answers_v2", JSON.stringify(daily129State.answersByDate));
    stampLocalSync("jee2027_daily129_answers_v2");
  } catch (_) {}
}

function formatDaily129Math(str) {
  const raw = String(str ?? "");
  if (!window.katex || typeof window.katex.renderToString !== "function") return esc(raw);
  return raw.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, disp, inl) => {
    const tex = disp !== undefined ? disp : inl;
    try {
      return window.katex.renderToString(tex, { displayMode: disp !== undefined, throwOnError: false, strict: false });
    } catch (_) {
      return esc(tex);
    }
  });
}

function renderDaily129() {
  const view = document.getElementById("view-daily129");
  const sets = Array.isArray(window.DAILY_129_SETS) && window.DAILY_129_SETS.length
    ? window.DAILY_129_SETS
    : (window.DAILY_129_DATA ? [window.DAILY_129_DATA] : []);
  if (!view || !sets.length) {
    if (view) view.innerHTML = `<div class="page-wrap"><div class="card"><h2>Daily 129 PYQs not loaded</h2></div></div>`;
    return;
  }

  if (!daily129State.selectedDate || !sets.some((s) => s.date === daily129State.selectedDate)) {
    daily129State.selectedDate = sets[0].date;
  }
  const data = sets.find((s) => s.date === daily129State.selectedDate) || sets[0];
  if (!daily129State.answersByDate[data.date]) daily129State.answersByDate[data.date] = {};
  const dayAnswers = daily129State.answersByDate[data.date];

  const allQs = data.questions || [];
  let score = 0, correct = 0, wrong = 0, attempted = 0;
  allQs.forEach((q, i) => {
    const userAns = (dayAnswers[i] ?? "").toString().trim();
    if (!userAns) return;
    attempted++;
    if (userAns.toUpperCase() === String(q.ans).trim().toUpperCase()) {
      correct++;
      score += 4;
    } else {
      wrong++;
      score -= 1;
    }
  });

  const dayTabsHtml = sets.map((s, idx) => {
    const sAns = daily129State.answersByDate[s.date] || {};
    const sDone = Object.values(sAns).filter((v) => String(v || "").trim()).length;
    const isAct = s.date === data.date;
    const lbl = s.label || s.date;
    return `<button type="button" class="chip ${isAct ? "active" : ""}" data-d129-date="${esc(s.date)}">${esc(lbl)}${sDone ? ` (${sDone}/${s.questions.length})` : ""}</button>`;
  }).join("");

  const filtered = allQs
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => (daily129State.subject === "All" || q.subject === daily129State.subject) &&
                        (daily129State.qtype === "All" || q.type === daily129State.qtype));

  const cards = filtered.map(({ q, idx }) => {
    const qNo = idx + 1;
    const userAns = (dayAnswers[idx] ?? "").toString().trim();
    const isCorrect = userAns && userAns.toUpperCase() === String(q.ans).trim().toUpperCase();
    const statusBadge = !userAns ? "" : isCorrect
      ? `<span style="color:#059669;font-weight:700;margin-left:auto;">✓ +4</span>`
      : `<span style="color:#dc2626;font-weight:700;margin-left:auto;">✗ −1 (Ans: ${esc(q.ans)})</span>`;

    let inputHtml = "";
    if (q.type === "MCQ") {
      const labels = ["A", "B", "C", "D"];
      const hasOpts = Array.isArray(q.options) && q.options.length > 0;
      const optsList = hasOpts ? q.options : ["Option (A) / (1)", "Option (B) / (2)", "Option (C) / (3)", "Option (D) / (4)"];
      inputHtml = `<div class="d129-opts ${hasOpts ? "" : "d129-opts-4"}">` +
        optsList.map((opt, oi) => {
          const lbl = labels[oi];
          const picked = userAns === lbl;
          const rightAns = lbl === String(q.ans).trim().toUpperCase();
          let stateCls = "";
          if (userAns) {
            if (rightAns) stateCls = "is-correct";
            else if (picked) stateCls = "is-wrong";
          }
          return `<button type="button" class="d129-opt ${stateCls}" data-qidx="${idx}" data-val="${lbl}">
            <span class="d129-radio">${lbl}</span>
            <span>${hasOpts ? formatDaily129Math(opt) : esc(opt)}</span>
          </button>`;
        }).join("") + `</div>`;
    } else {
      inputHtml = `<div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <label style="font-size:0.85rem;color:var(--ink-muted);">Numerical Answer:</label>
        <input type="text" class="toc-search d129-num" data-qidx="${idx}" value="${esc(userAns)}" placeholder="Enter value…" style="max-width:150px;" />
        <button type="button" class="btn-subtle d129-num-check" data-qidx="${idx}">Check</button>
      </div>`;
    }

    const qBodyHtml = q.img
      ? `<div class="d129-img-wrap" data-d129-sub="${esc(q.sub)}" data-d129-img="${esc(q.img)}"><span class="an-muted-xs">Loading official PYQ…</span></div>`
      : `<div style="font-size:0.97rem;line-height:1.55;">${formatDaily129Math(q.q)}</div>`;

    const showThisSol = Boolean(userAns) || daily129State.showSolutions;
    const solCls = !userAns ? "" : (isCorrect ? "is-correct" : "is-wrong");
    const solImgHtml = (showThisSol && q.solImg)
      ? `<div class="d129-img-wrap" style="margin-top:8px;" data-d129-sub="${esc(q.sub)}" data-d129-img="${esc(q.solImg)}"><span class="an-muted-xs">Loading official solution…</span></div>`
      : "";
    const solTextHtml = q.sol ? ` — ${formatDaily129Math(q.sol)}` : "";
    const solHtml = showThisSol ? `
      <div class="d129-sol-box ${solCls}">
        <strong>${userAns ? (isCorrect ? "✓ Correct! " : "✗ Incorrect · ") : ""}Ans: ${esc(q.ans)}</strong>${solTextHtml}
        ${solImgHtml}
      </div>` : "";

    return `
      <div class="card" style="margin-bottom:12px;padding:16px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;font-size:0.8rem;">
          <strong>Q${String(qNo).padStart(3, "0")}</strong>
          <span class="chip" style="padding:2px 8px;">${esc(q.subject)}</span>
          <span style="color:var(--ink-muted);">${esc(q.topic)} · ${esc(q.share)}</span>
          <span class="chip" style="padding:2px 8px;">${esc(q.type)}</span>
          ${statusBadge}
        </div>
        ${qBodyHtml}
        ${inputHtml}
        ${solHtml}
      </div>`;
  }).join("");

  const keyHtml = daily129State.showKey ? `
    <div class="card" style="margin:16px 0;padding:16px;">
      <h3 style="margin-top:0;">Complete Answer Key · ${esc(data.label || data.date)} (Q001–Q${allQs.length})</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;">
        ${allQs.map((q, i) => `<div style="display:flex;justify-content:space-between;padding:4px 8px;border:1px solid var(--border);border-radius:6px;font-size:0.82rem;"><span>Q${String(i+1).padStart(3,"0")}</span><strong>${esc(q.ans)}</strong></div>`).join("")}
      </div>
    </div>` : "";

  view.innerHTML = `
    <div class="page-wrap">
      <div class="card" style="margin-bottom:16px;padding:18px;">
        <div class="hero-eyebrow">Day-Wise Archive · ${sets.length} ${sets.length === 1 ? "Day" : "Days"} Available</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px;">${dayTabsHtml}</div>
        <h1 style="margin:4px 0 6px;">${esc(data.title)} (${esc(data.date)})</h1>
        <p style="margin:0 0 12px;color:var(--text-muted);">${esc(data.subtitle)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;">
          <span class="chip">Attempted: <strong>${attempted}/${allQs.length}</strong></span>
          <span class="chip">Score: <strong>${score} / ${allQs.length * 4}</strong> (✓ ${correct} · ✗ ${wrong})</span>
          <button class="btn-subtle" id="d129NotifyBtn">Enable Phone/Browser Reminder</button>
          <button class="btn-subtle" id="d129ClearBtn">Reset This Day</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          ${["All", "Physics", "Chemistry", "Mathematics"].map((s) =>
            `<button class="chip ${daily129State.subject === s ? "active" : ""}" data-d129-subj="${s}">${s}</button>`
          ).join("")}
          <span style="width:1px;height:18px;background:var(--border);margin:0 4px;"></span>
          ${["All", "MCQ", "NUM"].map((t) =>
            `<button class="chip ${daily129State.qtype === t ? "active" : ""}" data-d129-type="${t}">${t}</button>`
          ).join("")}
          <span style="width:1px;height:18px;background:var(--border);margin:0 4px;"></span>
          <button class="btn-subtle" id="d129KeyBtn">${daily129State.showKey ? "Hide Answer Key" : "Show Answer Key"}</button>
          <button class="btn-primary" id="d129SolBtn">${daily129State.showSolutions ? "Hide Solutions" : "Show All Solutions"}</button>
        </div>
      </div>
      ${keyHtml}
      <div id="d129List">${cards}</div>
    </div>`;

  view.querySelectorAll("[data-d129-date]").forEach((b) => {
    b.addEventListener("click", () => { daily129State.selectedDate = b.dataset.d129Date; renderDaily129(); });
  });
  view.querySelectorAll("[data-d129-subj]").forEach((b) => {
    b.addEventListener("click", () => { daily129State.subject = b.dataset.d129Subj; renderDaily129(); });
  });
  view.querySelectorAll("[data-d129-type]").forEach((b) => {
    b.addEventListener("click", () => { daily129State.qtype = b.dataset.d129Type; renderDaily129(); });
  });
  view.querySelectorAll(".d129-opt").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.qidx);
      dayAnswers[idx] = dayAnswers[idx] === b.dataset.val ? "" : b.dataset.val;
      saveDaily129Answers();
      renderDaily129();
    });
  });
  view.querySelectorAll(".d129-num").forEach((inp) => {
    inp.addEventListener("change", () => {
      dayAnswers[Number(inp.dataset.qidx)] = inp.value.trim();
      saveDaily129Answers();
      renderDaily129();
    });
  });
  view.querySelectorAll(".d129-num-check").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.qidx);
      const inp = view.querySelector(`.d129-num[data-qidx="${idx}"]`);
      dayAnswers[idx] = (inp ? inp.value : "").trim();
      saveDaily129Answers();
      renderDaily129();
    });
  });
  document.getElementById("d129KeyBtn")?.addEventListener("click", () => {
    daily129State.showKey = !daily129State.showKey;
    renderDaily129();
  });
  document.getElementById("d129SolBtn")?.addEventListener("click", () => {
    daily129State.showSolutions = !daily129State.showSolutions;
    renderDaily129();
  });
  document.getElementById("d129ClearBtn")?.addEventListener("click", () => {
    daily129State.answersByDate[data.date] = {};
    saveDaily129Answers();
    renderDaily129();
  });
  document.getElementById("d129NotifyBtn")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("Notifications not supported in this browser.");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      new Notification("JEE Main 2027 Daily 129 PYQs", {
        body: "Today's official JEE Main PYQ sheet is ready!",
      });
      showToast("Notifications enabled!");
    } else {
      showToast("Notification permission denied.");
    }
  });

  // Hydrate official PYQ & solution images from bank/*.pk.json + q/*.bin
  const imgEls = view.querySelectorAll("[data-d129-img]");
  if (imgEls.length) {
    Promise.all([qbLoadBank("p"), qbLoadBank("c"), qbLoadBank("m")]).then(() => {
      imgEls.forEach((wrap) => {
        const sub = wrap.dataset.d129Sub;
        const rel = wrap.dataset.d129Img;
        if (!sub || !rel) return;
        qbLoadImgUrl(sub, rel).then((url) => {
          if (url && document.body.contains(wrap)) {
            wrap.innerHTML = `<img src="${url}" alt="Official JEE Main PYQ" class="d129-pyq-img" loading="lazy" />`;
          }
        }).catch(() => {});
      });
    }).catch(() => {});
  }
}

// ==================== JEE MAIN 2026 SOLVED PAPERS & FORMULAS TAB ====================
const solved2026State = {
  subTab: "papers", // "papers" | "formulas"
  session: "jan", // "jan" | "apr"
  shiftId: "2026-01-21_S1",
  subject: "Physics", // "Physics" | "Chemistry" | "Maths" | "NTA"
  viewMode: "stream", // "stream" (All Qs vertical cards) | "single" (One Q at a time)
  cardWidth: "comfort", // "compact" | "comfort" | "wide"
  singleIdx: 0, // 0-based index into cards array
  hideAns: false,
  showAkPanel: false,
  page: 1, // used only for NTA raw fallback PDF
  zoomMode: "fit",
  zoomScale: 1,
  invert: false,
  formulaSubj: "Physics", // "Physics" | "Chemistry" | "Mathematics"
  formulaQuery: "",
};
const s26PdfCache = new Map();
let s26RenderTask = null;
let s26RenderGen = 0;
let s26LazyObserver = null;
let s26ActiveObserver = null;
let s26ChemRef = null;
let s26ChemRefLoading = false;

function s26CleanupObservers() {
  if (s26LazyObserver) { try { s26LazyObserver.disconnect(); } catch {} s26LazyObserver = null; }
  if (s26ActiveObserver) { try { s26ActiveObserver.disconnect(); } catch {} s26ActiveObserver = null; }
  s26RenderGen++;
}

function s26RenderTex(expr, displayMode = false) {
  if (!window.katex || typeof window.katex.renderToString !== "function") return `<code>${esc(expr)}</code>`;
  try {
    return window.katex.renderToString(String(expr || "").trim(), { throwOnError: false, strict: false, displayMode });
  } catch {
    return `<code>${esc(expr)}</code>`;
  }
}

function s26RichText(raw) {
  const s = String(raw || "");
  const tokens = [];
  const ph = s.replace(/\$([^$]+)\$/g, (_, expr) => {
    const i = tokens.length;
    tokens.push(s26RenderTex(expr, false));
    return `\u0000M${i}\u0000`;
  });
  const html = esc(ph)
    .replace(/&lt;(\/?(?:strong|em|code)|br\s*\/?)&gt;/gi, "<$1>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  return html.replace(/\u0000M(\d+)\u0000/g, (_, i) => tokens[Number(i)] || "");
}

async function s26EnsurePdfJs() {
  if (!globalThis.JEE_PDFJS) {
    const pdfjsModule = await import("./lib/pdf.min.mjs");
    globalThis.JEE_PDFJS = pdfjsModule.default || pdfjsModule;
    if (globalThis.JEE_PDFJS.GlobalWorkerOptions) {
      globalThis.JEE_PDFJS.GlobalWorkerOptions.workerSrc =
        new URL("./lib/pdf.worker.min.mjs", document.baseURI).href;
    }
  }
  return globalThis.JEE_PDFJS;
}

async function s26LoadPdf(url) {
  if (s26PdfCache.has(url)) return s26PdfCache.get(url);
  const pdfjs = await s26EnsurePdfJs();
  const doc = await pdfjs.getDocument({ url }).promise;
  s26PdfCache.set(url, doc);
  return doc;
}

async function s26RenderCardInto(bodyEl, doc, pageNum, gen) {
  if (!bodyEl || bodyEl.dataset.rendered === "1" || gen !== s26RenderGen) return;
  bodyEl.dataset.rendered = "1";
  try {
    const page = await doc.getPage(pageNum);
    if (gen !== s26RenderGen || !bodyEl.isConnected) return;
    const baseVp = page.getViewport({ scale: 1 });
    const targetW = Math.max(300, Math.min(bodyEl.clientWidth - 24 || 680, 920));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = (targetW / baseVp.width) * dpr;
    const vp = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(vp.width);
    canvas.height = Math.floor(vp.height);
    canvas.style.width = "100%";
    canvas.style.height = "auto";
    await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
    if (gen !== s26RenderGen || !bodyEl.isConnected) return;
    bodyEl.innerHTML = "";
    bodyEl.appendChild(canvas);
  } catch (err) {
    bodyEl.dataset.rendered = "0";
    if (err?.name !== "RenderingCancelledException") {
      bodyEl.innerHTML = `<div class="s26-card-skel">Could not render card. Use Open ↗ or Download PDF.</div>`;
    }
  }
}

async function s26InitCardStream(meta) {
  const gen = s26RenderGen;
  try {
    const doc = await s26LoadPdf(meta.url);
    if (gen !== s26RenderGen) return;
    const bodies = Array.from(document.querySelectorAll("[data-s26-card-page]"));
    if (!bodies.length) return;
    if (solved2026State.viewMode === "single" || !("IntersectionObserver" in window)) {
      for (const el of bodies) await s26RenderCardInto(el, doc, Number(el.dataset.s26CardPage), gen);
      return;
    }
    s26LazyObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          s26LazyObserver?.unobserve(el);
          s26RenderCardInto(el, doc, Number(el.dataset.s26CardPage), gen);
        }
      }
    }, { rootMargin: "900px 0px" });
    bodies.forEach((el) => s26LazyObserver.observe(el));

    const cards = Array.from(document.querySelectorAll(".s26-qcard[data-s26-qidx]"));
    s26ActiveObserver = new IntersectionObserver((entries) => {
      let topEntry = null;
      for (const e of entries) {
        if (e.isIntersecting && (!topEntry || e.boundingClientRect.top < topEntry.boundingClientRect.top)) {
          topEntry = e;
        }
      }
      if (topEntry) {
        const idx = topEntry.target.dataset.s26Qidx;
        document.querySelectorAll(".s26-qjump").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.s26Jump === idx);
        });
      }
    }, { rootMargin: "-140px 0px -65% 0px", threshold: 0.01 });
    cards.forEach((c) => s26ActiveObserver.observe(c));
  } catch (err) {
    console.error("2026 card stream error:", err);
    toast?.("Could not load solved cards. Try Download PDF.");
  }
}

async function s26DrawCurrentPage(meta) {
  const loading = document.getElementById("s26Loading");
  const canvas = document.getElementById("s26Canvas");
  const box = document.getElementById("s26CanvasBox");
  const pgInp = document.getElementById("s26PageInp");
  const pgTot = document.getElementById("s26PageTot");
  const prevBtn = document.getElementById("s26PrevBtn");
  const nextBtn = document.getElementById("s26NextBtn");
  if (!canvas || !box || !meta) return;

  if (loading) loading.classList.remove("hidden");
  try {
    const doc = await s26LoadPdf(meta.url);
    const total = doc.numPages;
    const clamped = Math.max(1, Math.min(total, Number(solved2026State.page) || 1));
    solved2026State.page = clamped;
    if (pgInp) { pgInp.value = clamped; pgInp.max = total; }
    if (pgTot) pgTot.textContent = `/ ${total}`;
    if (prevBtn) prevBtn.disabled = clamped <= 1;
    if (nextBtn) nextBtn.disabled = clamped >= total;

    if (s26RenderTask) {
      try { s26RenderTask.cancel(); } catch {}
      s26RenderTask = null;
    }
    const page = await doc.getPage(clamped);
    const availW = Math.max(280, Math.min(box.clientWidth - 28, 980));
    const baseVp = page.getViewport({ scale: 1 });
    const cssScale = Math.max(0.45, Math.min(2.4, availW / baseVp.width));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vp = page.getViewport({ scale: cssScale * dpr });
    const ctx = canvas.getContext("2d");
    canvas.width = Math.floor(vp.width);
    canvas.height = Math.floor(vp.height);
    canvas.style.width = `${Math.floor(baseVp.width * cssScale)}px`;
    canvas.style.height = `${Math.floor(baseVp.height * cssScale)}px`;
    box.classList.toggle("invert", Boolean(solved2026State.invert));

    s26RenderTask = page.render({ canvasContext: ctx, viewport: vp });
    await s26RenderTask.promise;
    s26RenderTask = null;
  } catch (err) {
    if (err?.name !== "RenderingCancelledException") {
      console.error("2026 NTA PDF render error:", err);
      toast?.("Could not render NTA PDF page. Try Open ↗ or Download.");
    }
  } finally {
    if (loading) loading.classList.add("hidden");
  }
}

async function s26EnsureChemRef() {
  if (s26ChemRef || s26ChemRefLoading) return;
  s26ChemRefLoading = true;
  try {
    const r = await fetch("./data/chem-hq-reference.json");
    if (r.ok) {
      s26ChemRef = await r.json();
      if (activeView === "solved2026" && solved2026State.subTab === "formulas" && solved2026State.formulaSubj === "Chemistry") {
        renderSolved2026();
      }
    }
  } catch {} finally {
    s26ChemRefLoading = false;
  }
}

function s26BuildFormulasHtml() {
  return `
    <div class="s26-jump-hub">
      <div class="s26-note" style="margin-bottom:0">
        No duplicate formula tables here — every formula, trap, and Chemistry recall sheet opens directly from its single source of truth inside <strong>Study</strong>.
      </div>
      <div class="s26-jump-grid">
        <button type="button" class="s26-jump-card" data-s26-open-study="P1">
          <span class="hero-eyebrow" style="margin:0">STUDY · PHYSICS</span>
          <strong>Physics Formulas &amp; HCV Vol 1 &amp; 2</strong>
          <span class="section-sub">All 29 chapters + 51 HCV additions &amp; 26 Objective-II traps</span>
        </button>
        <button type="button" class="s26-jump-card" data-s26-open-study="M1">
          <span class="hero-eyebrow" style="margin:0">STUDY · MATHEMATICS</span>
          <strong>Mathematics Formulas &amp; Shortcuts</strong>
          <span class="section-sub">All 27 chapters, standard forms, identities &amp; exam traps</span>
        </button>
        <button type="button" class="s26-jump-card" data-s26-open-study="C10">
          <span class="hero-eyebrow" style="margin:0">STUDY · CHEMISTRY</span>
          <strong>Cheat Sheets &amp; Recall Tables</strong>
          <span class="section-sub">VSEPR, Coordination Isomerism, Biomolecules, Oxoacids, Alloys &amp; Constants</span>
        </button>
        <button type="button" class="s26-jump-card" data-s26-open-study="C18">
          <span class="hero-eyebrow" style="margin:0">STUDY · ORGANIC</span>
          <strong>Named Reactions &amp; Reagents</strong>
          <span class="section-sub">All 82 Named Reactions, 62 Reagents &amp; 19 Organic Mastery Modules</span>
        </button>
        <button type="button" class="s26-jump-card" data-s26-open-study="C22">
          <span class="hero-eyebrow" style="margin:0">STUDY · LAB &amp; SALT</span>
          <strong>Confirmatory Lab &amp; Salt Tests</strong>
          <span class="section-sub">All 27 qualitative analysis &amp; organic functional-group tests</span>
        </button>
        <button type="button" class="s26-jump-card" data-s26-open-study="C11">
          <span class="hero-eyebrow" style="margin:0">STUDY · EXCEPTIONS</span>
          <strong>Inorganic &amp; Trend Exceptions</strong>
          <span class="section-sub">All 21 high-frequency NTA exception traps &amp; heating effects</span>
        </button>
      </div>
    </div>
  `;
}

function renderSolved2026() {
  const view = document.getElementById("view-solved2026");
  if (!view) return;
  s26CleanupObservers();
  const idx = window.JEE_2026_SOLVED;
  if (!idx || !Array.isArray(idx.shifts)) {
    view.innerHTML = `<div class="page-wrap"><div class="card" style="padding:20px">2026 Solved index failed to load. Hard-refresh to update cache.</div></div>`;
    return;
  }

  const meta = idx.meta || {};
  const sessionShifts = idx.shifts.filter((s) => s.session === solved2026State.session);
  let activeShift = sessionShifts.find((s) => s.id === solved2026State.shiftId) || sessionShifts[0];
  solved2026State.shiftId = activeShift.id;

  const availSubjs = [];
  for (const subj of ["Physics", "Chemistry", "Maths"]) {
    if (activeShift.subjects?.[subj]) availSubjs.push({ key: subj, label: subj, ...activeShift.subjects[subj] });
  }
  if (activeShift.ntaPaper) {
    availSubjs.push({ key: "NTA", label: "NTA Paper", ...activeShift.ntaPaper });
  }
  let activeSubjObj = availSubjs.find((x) => x.key === solved2026State.subject) || availSubjs[0];
  solved2026State.subject = activeSubjObj.key;

  const cards = Array.isArray(activeSubjObj.cards) ? activeSubjObj.cards : [];
  const isCardPdf = activeSubjObj.key !== "NTA" && cards.length > 0;
  if (solved2026State.singleIdx >= cards.length) solved2026State.singleIdx = 0;

  const formulaSubjFromViewer = activeSubjObj.key === "Maths" ? "Mathematics" : activeSubjObj.key === "Chemistry" ? "Chemistry" : "Physics";

  let bodyHtml = "";
  if (solved2026State.subTab === "papers") {
    const shortLabel = (lbl) => lbl.replace(" · Shift ", " S");
    const renderCardHtml = (c, i) => {
      const aspectH = Math.max(120, Math.round((c.h / Math.max(1, c.w)) * 680));
      const ansPill = c.ans
        ? `<button type="button" class="s26-ans-pill ${solved2026State.hideAns ? "hidden-ans" : ""}" data-s26-ans-toggle="${i}" data-s26-ans-val="${esc(c.ans)}">${solved2026State.hideAns ? "Show Answer" : `Ans: ${esc(c.ans)}`}</button>`
        : "";
      return `
        <article class="s26-qcard" id="s26-q-${i}" data-s26-qidx="${i}">
          <div class="s26-qcard-head">
            <div class="s26-qbadge">
              <span class="s26-qbadge-num">Q${c.q}</span>
              <span style="font-weight:600;font-size:12.5px;color:var(--ink-soft)">${esc(activeShift.label)} · ${esc(activeSubjObj.label)}</span>
            </div>
            ${ansPill}
          </div>
          <div class="s26-qcard-body" data-s26-card-page="${c.p}" style="min-height:${Math.min(aspectH, 420)}px">
            <div class="s26-card-skel"><span class="spinner"></span><span>Loading Q${c.q} complete solution…</span></div>
          </div>
        </article>`;
    };

    const cardsSection = isCardPdf ? `
      <div class="s26-sticky-bar">
        <div class="s26-bar-row">
          <div class="s26-viewer-group">
            ${availSubjs.map((sb) => `
              <button type="button" class="chip ${sb.key === activeSubjObj.key ? "active" : ""}" data-s26-subj="${sb.key}">
                ${esc(sb.label)} <span style="opacity:.7;font-size:11px">(${sb.pages})</span>
              </button>
            `).join("")}
          </div>
          <div class="s26-viewer-group">
            <button type="button" class="btn-xs ${solved2026State.viewMode === "stream" ? "active" : ""}" data-s26-mode="stream" title="Scroll all questions seamlessly">All Qs</button>
            <button type="button" class="btn-xs ${solved2026State.viewMode === "single" ? "active" : ""}" data-s26-mode="single" title="One question at a time">Single Q</button>
            <button type="button" class="btn-xs ${solved2026State.cardWidth === "compact" ? "active" : ""}" data-s26-width="compact">S</button>
            <button type="button" class="btn-xs ${solved2026State.cardWidth === "comfort" ? "active" : ""}" data-s26-width="comfort" title="Comfortable reading width">M</button>
            <button type="button" class="btn-xs ${solved2026State.cardWidth === "wide" ? "active" : ""}" data-s26-width="wide">L</button>
            <button type="button" class="btn-xs ${solved2026State.showAkPanel ? "active" : ""}" id="s26AkToggleBtn" title="Toggle clean Answer Key table">Answer Key</button>
            <button type="button" class="btn-xs ${solved2026State.hideAns ? "active" : ""}" id="s26HideAnsBtn" title="Hide or show answer pills">${solved2026State.hideAns ? "Keys Hidden" : "Hide Keys"}</button>
            <button type="button" class="btn-xs ${solved2026State.invert ? "active" : ""}" id="s26InvertBtn" title="Soft dark invert">Invert</button>
            <a class="btn-xs" href="${activeSubjObj.url}" download="${esc(activeSubjObj.filename)}" style="text-decoration:none" title="Download zero-split PDF">PDF (${activeSubjObj.kb} KB)</a>
          </div>
        </div>
        <div class="s26-qjump-rail" aria-label="Jump to question">
          ${cards.map((c, i) => `
            <button type="button" class="s26-qjump ${(solved2026State.viewMode === "single" ? i === solved2026State.singleIdx : i === 0) ? "active" : ""}" data-s26-jump="${i}">Q${c.q}</button>
          `).join("")}
        </div>
      </div>

      ${solved2026State.showAkPanel ? `
        <div class="s26-ak-panel" aria-label="Clean Answer Key">
          <div class="s26-ak-head">
            <span>${esc(activeShift.label)} · ${esc(activeSubjObj.label)} — Official Answer Key (${cards.length} Qs)</span>
            <button type="button" class="btn-xs" id="s26AkCloseBtn">Close</button>
          </div>
          <div class="s26-ak-grid">
            ${cards.map((c, i) => `
              <button type="button" class="s26-ak-cell" data-s26-jump="${i}" title="Jump to Q${c.q}">
                <span class="s26-ak-q">Q${c.q}</span>
                <span class="s26-ak-a">${esc(c.ans || "—")}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <div class="s26-stream w-${solved2026State.cardWidth} ${solved2026State.invert ? "invert" : ""}" id="s26Stream">
        ${solved2026State.viewMode === "single"
          ? renderCardHtml(cards[solved2026State.singleIdx], solved2026State.singleIdx)
          : cards.map((c, i) => renderCardHtml(c, i)).join("")}
      </div>

      ${solved2026State.viewMode === "single" ? `
        <div class="s26-single-nav" style="max-width:${solved2026State.cardWidth === "wide" ? 920 : solved2026State.cardWidth === "compact" ? 560 : 720}px;margin:14px auto 0">
          <button type="button" class="btn-subtle" id="s26SinglePrev" ${solved2026State.singleIdx <= 0 ? "disabled" : ""}>← Previous Q</button>
          <span class="tabular" style="font-size:13px;font-weight:700;color:var(--ink-soft)">Q${cards[solved2026State.singleIdx].q} (${solved2026State.singleIdx + 1} / ${cards.length})</span>
          <button type="button" class="btn-primary" id="s26SingleNext" ${solved2026State.singleIdx >= cards.length - 1 ? "disabled" : ""}>Next Q →</button>
        </div>` : ""}
    ` : `
      <div class="s26-sticky-bar">
        <div class="s26-bar-row">
          <div class="s26-viewer-group">
            ${availSubjs.map((sb) => `
              <button type="button" class="chip ${sb.key === activeSubjObj.key ? "active" : ""}" data-s26-subj="${sb.key}">
                ${esc(sb.label)} <span style="opacity:.7;font-size:11px">(${sb.pages}p)</span>
              </button>
            `).join("")}
          </div>
          <div class="s26-viewer-group">
            <button type="button" class="btn-xs" id="s26PrevBtn">← Prev</button>
            <input type="number" class="s26-pg-input tabular" id="s26PageInp" min="1" max="${activeSubjObj.pages}" value="${solved2026State.page}" aria-label="Page number" />
            <span class="tabular" id="s26PageTot" style="font-size:12px;color:var(--ink-soft)">/ ${activeSubjObj.pages}</span>
            <button type="button" class="btn-xs" id="s26NextBtn">Next →</button>
            <button type="button" class="btn-xs ${solved2026State.invert ? "active" : ""}" id="s26InvertBtn">Invert</button>
            <a class="btn-xs" href="${activeSubjObj.url}" download="${esc(activeSubjObj.filename)}" style="text-decoration:none">Download PDF</a>
          </div>
        </div>
      </div>
      <div class="s26-note">Bonus: Official 31-page NTA Question Paper for 06 Apr · Shift 2 (complete zero-split worked cards for Physics, Chemistry &amp; Maths are all available above!).</div>
      <div class="s26-viewer-shell">
        <div class="s26-canvas-box ${solved2026State.invert ? "invert" : ""}" id="s26CanvasBox">
          <div class="s26-loading" id="s26Loading"><span class="spinner"></span><span>Loading NTA paper page…</span></div>
          <canvas id="s26Canvas"></canvas>
        </div>
      </div>`;

    bodyHtml = `
      <div class="s26-session-bar">
        <div class="filter-group" style="flex-wrap:wrap">
          <button class="chip ${solved2026State.session === "jan" ? "active" : ""}" data-s26-sess="jan">Session 1 · Jan (${meta.janShifts || 10})</button>
          <button class="chip ${solved2026State.session === "apr" ? "active" : ""}" data-s26-sess="apr">Session 2 · Apr (${meta.aprShifts || 9})</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn-xs" id="s26SaveShiftBtn" type="button" title="Download and cache all PDFs of this shift for offline reading">Save Shift Offline</button>
          <button class="btn-subtle" id="s26JumpFormulasBtn" type="button">${esc(formulaSubjFromViewer)} Formulas &amp; Traps →</button>
        </div>
      </div>

      <div class="s26-shift-rail" aria-label="Select 2026 shift">
        ${sessionShifts.map((sh) => {
          const all3 = sh.subjects.Physics && sh.subjects.Chemistry && sh.subjects.Maths;
          return `
            <button type="button" class="s26-shift-pill ${sh.id === activeShift.id ? "active" : ""}" data-s26-shift="${sh.id}">
              <span class="s26-shift-dot ${all3 ? "" : "partial"}" aria-hidden="true"></span>
              ${esc(shortLabel(sh.label))}
            </button>`;
        }).join("")}
      </div>

      ${cardsSection}
    `;
  } else {
    bodyHtml = s26BuildFormulasHtml();
  }

  view.innerHTML = `
    <div class="page-wrap">
      <div class="s26-hero">
        <div style="flex:1;min-width:240px">
          <div class="hero-eyebrow">JEE MAIN 2026 · ZERO-SPLIT SINGLE-COLUMN SOLUTIONS</div>
          <h1>2026 Solved Papers &amp; Every Formula</h1>
          <div class="section-sub">
            <strong>${meta.totalCards || 1424} unbroken question + solution cards</strong> across all ${meta.totalShifts || 19}/19 shifts (57/57 P/C/M solved PDFs) — no split pages, no cramped 2-column reading.
          </div>
        </div>
      </div>

      <div class="s26-subtabs" role="tablist">
        <button type="button" class="s26-subtab ${solved2026State.subTab === "papers" ? "active" : ""}" data-s26-tab="papers">Session Papers &amp; Solutions (19 Shifts)</button>
        <button type="button" class="s26-subtab ${solved2026State.subTab === "formulas" ? "active" : ""}" data-s26-tab="formulas">Formulas &amp; Recall →</button>
      </div>

      ${bodyHtml}
    </div>
  `;

  view.querySelectorAll("[data-s26-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      solved2026State.subTab = b.dataset.s26Tab;
      renderSolved2026();
    });
  });

  if (solved2026State.subTab === "papers") {
    view.querySelectorAll("[data-s26-sess]").forEach((b) => {
      b.addEventListener("click", () => {
        solved2026State.session = b.dataset.s26Sess;
        const first = idx.shifts.find((s) => s.session === solved2026State.session);
        if (first) solved2026State.shiftId = first.id;
        solved2026State.subject = "Physics";
        solved2026State.singleIdx = 0;
        solved2026State.page = 1;
        renderSolved2026();
      });
    });
    view.querySelectorAll("[data-s26-shift]").forEach((b) => {
      b.addEventListener("click", () => {
        solved2026State.shiftId = b.dataset.s26Shift;
        solved2026State.singleIdx = 0;
        solved2026State.page = 1;
        renderSolved2026();
      });
    });
    view.querySelectorAll("[data-s26-subj]").forEach((b) => {
      b.addEventListener("click", () => {
        solved2026State.subject = b.dataset.s26Subj;
        solved2026State.singleIdx = 0;
        solved2026State.page = 1;
        renderSolved2026();
      });
    });
    document.getElementById("s26JumpFormulasBtn")?.addEventListener("click", () => {
      if (formulaSubjFromViewer === "Chemistry") {
        const ch = chapterById.get("C10") || DATA.chapters[0];
        openInReader(ch ? ch.startPage : 3, "handbook", "", "chapter");
      } else {
        const targetCode = formulaSubjFromViewer === "Mathematics" ? "M1" : "P1";
        const ch = chapterById.get(targetCode) || DATA.chapters[0];
        openInReader(ch ? ch.startPage : 3, "handbook", "", "chapter");
      }
    });
    const saveShiftBtn = document.getElementById("s26SaveShiftBtn");
    if (saveShiftBtn && "caches" in window) {
      const shiftUrls = availSubjs.map((sb) => sb.url).filter(Boolean);
      const getAppCache = async () => {
        const keys = await caches.keys();
        const cur = keys.filter((k) => k.startsWith("jee-2027-studio-")).sort().pop() || "jee-2027-studio-v45";
        return caches.open(cur);
      };
      (async () => {
        try {
          const cache = await getAppCache();
          const hits = await Promise.all(shiftUrls.map((u) => cache.match(u)));
          if (hits.every(Boolean) && document.body.contains(saveShiftBtn)) {
            saveShiftBtn.textContent = `✓ Saved Offline (${shiftUrls.length})`;
            saveShiftBtn.classList.add("active");
          }
        } catch {}
      })();
      saveShiftBtn.addEventListener("click", async () => {
        saveShiftBtn.disabled = true;
        try {
          const cache = await getAppCache();
          let done = 0;
          for (const u of shiftUrls) {
            const exists = await cache.match(u);
            if (!exists) {
              saveShiftBtn.textContent = `Saving ${done + 1}/${shiftUrls.length}…`;
              const resp = await fetch(u);
              if (resp.ok) await cache.put(u, resp.clone());
            }
            done++;
          }
          saveShiftBtn.textContent = `✓ Saved Offline (${shiftUrls.length})`;
          saveShiftBtn.classList.add("active");
          toast(`${activeShift.label} saved for offline reading!`);
        } catch (err) {
          saveShiftBtn.textContent = "Retry Save Offline";
          toast(`Could not cache shift: ${err.message}`);
        } finally {
          saveShiftBtn.disabled = false;
        }
      });
    }
    document.getElementById("s26InvertBtn")?.addEventListener("click", (e) => {
      solved2026State.invert = !solved2026State.invert;
      e.currentTarget.classList.toggle("active", solved2026State.invert);
      document.getElementById("s26Stream")?.classList.toggle("invert", solved2026State.invert);
      document.getElementById("s26CanvasBox")?.classList.toggle("invert", solved2026State.invert);
    });

    if (isCardPdf) {
      view.querySelectorAll("[data-s26-mode]").forEach((b) => {
        b.addEventListener("click", () => {
          solved2026State.viewMode = b.dataset.s26Mode;
          renderSolved2026();
        });
      });
      view.querySelectorAll("[data-s26-width]").forEach((b) => {
        b.addEventListener("click", () => {
          solved2026State.cardWidth = b.dataset.s26Width;
          const st = document.getElementById("s26Stream");
          if (st) st.className = `s26-stream w-${solved2026State.cardWidth} ${solved2026State.invert ? "invert" : ""}`;
          view.querySelectorAll("[data-s26-width]").forEach((x) => x.classList.toggle("active", x.dataset.s26Width === solved2026State.cardWidth));
        });
      });
      document.getElementById("s26AkToggleBtn")?.addEventListener("click", () => {
        solved2026State.showAkPanel = !solved2026State.showAkPanel;
        renderSolved2026();
      });
      document.getElementById("s26AkCloseBtn")?.addEventListener("click", () => {
        solved2026State.showAkPanel = false;
        renderSolved2026();
      });
      document.getElementById("s26HideAnsBtn")?.addEventListener("click", () => {
        solved2026State.hideAns = !solved2026State.hideAns;
        renderSolved2026();
      });
      view.querySelectorAll("[data-s26-ans-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const isHid = btn.classList.toggle("hidden-ans");
          btn.textContent = isHid ? "Show Answer" : `Ans: ${btn.dataset.s26AnsVal}`;
        });
      });
      view.querySelectorAll("[data-s26-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.s26Jump);
          if (solved2026State.viewMode === "single") {
            solved2026State.singleIdx = i;
            renderSolved2026();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            document.getElementById(`s26-q-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
            view.querySelectorAll(".s26-qjump").forEach((x) => x.classList.toggle("active", Number(x.dataset.s26Jump) === i));
          }
        });
      });
      document.getElementById("s26SinglePrev")?.addEventListener("click", () => {
        if (solved2026State.singleIdx > 0) { solved2026State.singleIdx--; renderSolved2026(); }
      });
      document.getElementById("s26SingleNext")?.addEventListener("click", () => {
        if (solved2026State.singleIdx < cards.length - 1) { solved2026State.singleIdx++; renderSolved2026(); }
      });
      s26InitCardStream(activeSubjObj);
    } else {
      document.getElementById("s26PrevBtn")?.addEventListener("click", () => {
        if (solved2026State.page > 1) { solved2026State.page--; s26DrawCurrentPage(activeSubjObj); }
      });
      document.getElementById("s26NextBtn")?.addEventListener("click", () => {
        if (solved2026State.page < activeSubjObj.pages) { solved2026State.page++; s26DrawCurrentPage(activeSubjObj); }
      });
      document.getElementById("s26PageInp")?.addEventListener("change", (e) => {
        solved2026State.page = Number(e.target.value) || 1;
        s26DrawCurrentPage(activeSubjObj);
      });
      s26DrawCurrentPage(activeSubjObj);
    }
  } else {
    view.querySelectorAll("[data-s26-open-study]").forEach((b) => {
      b.addEventListener("click", () => {
        const ch = chapterById.get(b.dataset.s26OpenStudy) || DATA.chapters[0];
        if (ch) openInReader(ch.startPage, "handbook", "", "chapter");
      });
    });
    view.querySelectorAll("[data-s26-fsubj]").forEach((b) => {
      b.addEventListener("click", () => {
        solved2026State.formulaSubj = b.dataset.s26Fsubj;
        renderSolved2026();
      });
    });
    const srch = document.getElementById("s26FormulaSearch");
    if (srch) {
      srch.addEventListener("input", () => {
        solved2026State.formulaQuery = srch.value;
        const caret = srch.selectionStart;
        renderSolved2026();
        const nextInp = document.getElementById("s26FormulaSearch");
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(caret, caret); } catch {}
        }
      });
    }
  }
}

const labsExplorerState = { subject: "all", filter: "all", query: "", activeKey: "ydse" };

function renderLabsExplorer() {
  const root = document.getElementById("view-labs");
  if (!root) return;
  if (!window.JEE_LABS || !window.JEE_LABS.PHYSICS_KEYS.length || !window.JEE_LABS.CHEMISTRY_KEYS.length || !window.JEE_LABS.MATHS_KEYS.length) {
    root.innerHTML = `<div class="slx-wrap"><div class="sl-loading">Loading all 96 interactive Studio Labs &amp; 48 Quick JEE Checks…</div></div>`;
    ensureInteractiveLabs(() => {
      if (activeView === "labs") renderLabsExplorer();
    });
    return;
  }

  const L = window.JEE_LABS;
  const chals = window.JEE_LAB_CHALLENGES || {};
  const allEntries = Object.values(L.CATALOG);
  const reverseCh = {};
  Object.entries(L.CHAPTER_MAP || {}).forEach(([chId, list]) => {
    list.forEach((k) => { if (!reverseCh[k]) reverseCh[k] = []; reverseCh[k].push(chId); });
  });

  const q = labsExplorerState.query.trim().toLowerCase();
  const filtered = allEntries.filter((spec) => {
    if (labsExplorerState.subject !== "all" && spec.subject !== labsExplorerState.subject) return false;
    if (labsExplorerState.filter === "fav" && !spec.fav) return false;
    if (labsExplorerState.filter === "challenge" && !chals[spec.key]) return false;
    if (labsExplorerState.filter === "drag" && !spec.onDrag) return false;
    if (labsExplorerState.filter === "animated" && spec.animated === false) return false;
    if (q) {
      const chCodes = (reverseCh[spec.key] || []).join(" ");
      const hay = `${spec.key} ${spec.title} ${spec.summary || ""} ${spec.tip || ""} ${chCodes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.some((e) => e.key === labsExplorerState.activeKey) && filtered.length) {
    labsExplorerState.activeKey = filtered[0].key;
  }
  const activeSpec = L.CATALOG[labsExplorerState.activeKey] || filtered[0] || allEntries[0];
  const activeChapters = (reverseCh[activeSpec?.key] || []);

  const totalFav = allEntries.filter((e) => Boolean(e.fav)).length;
  const totalChal = Object.keys(chals).length;
  const totalDrag = allEntries.filter((e) => Boolean(e.onDrag)).length;

  root.innerHTML = `
    <div class="slx-wrap">
      <div class="slx-hero">
        <div>
          <div class="slx-eyebrow">INTERACTIVE SANDBOX · STUDIO LAB ENGINE v2</div>
          <h1 class="slx-h1">${allEntries.length} Live JEE Studio Labs</h1>
          <p class="slx-lead">Explore every Physics, Chemistry &amp; Maths model with substituted formulas, 1-tap exam presets, pointer drag, PNG snapshots &amp; ${totalChal} active-recall Quick Checks.</p>
        </div>
        <div class="slx-stats">
          <div class="slx-stat"><strong>${L.PHYSICS_KEYS.length}</strong><span>Physics</span></div>
          <div class="slx-stat"><strong>${L.CHEMISTRY_KEYS.length}</strong><span>Chemistry</span></div>
          <div class="slx-stat"><strong>${L.MATHS_KEYS.length}</strong><span>Maths</span></div>
          <div class="slx-stat"><strong>${totalChal}</strong><span>Checks</span></div>
        </div>
      </div>

      <div class="slx-toolbar">
        <div class="slx-pills" role="tablist">
          ${[["all", `All (${allEntries.length})`], ["physics", `Physics (${L.PHYSICS_KEYS.length})`], ["chemistry", `Chemistry (${L.CHEMISTRY_KEYS.length})`], ["maths", `Maths (${L.MATHS_KEYS.length})`]].map(([id, lbl]) => `
            <button type="button" class="slx-pill ${labsExplorerState.subject === id ? "is-on" : ""}" data-slx-subj="${id}">${lbl}</button>
          `).join("")}
        </div>
        <div class="slx-filters">
          <button type="button" class="slx-chip ${labsExplorerState.filter === "fav" ? "is-on" : ""}" data-slx-flt="fav">★ JEE Favs (${totalFav})</button>
          <button type="button" class="slx-chip ${labsExplorerState.filter === "challenge" ? "is-on" : ""}" data-slx-flt="challenge">⚡ Quick Check (${totalChal})</button>
          <button type="button" class="slx-chip ${labsExplorerState.filter === "drag" ? "is-on" : ""}" data-slx-flt="drag">✋ 3D / Drag (${totalDrag})</button>
          <button type="button" class="slx-chip ${labsExplorerState.filter === "animated" ? "is-on" : ""}" data-slx-flt="animated">▶ Live Animated</button>
          <input type="search" class="slx-search" id="slxSearchInp" placeholder="Search ydse, vbt, kmno4, amgm, bayes…" value="${esc(labsExplorerState.query)}" />
        </div>
      </div>

      <div class="slx-layout">
        <aside class="slx-list" aria-label="Labs catalog">
          ${filtered.length ? filtered.map((spec) => {
            const hasC = Boolean(chals[spec.key]);
            const chTag = (reverseCh[spec.key] || [])[0] || "";
            return `
              <button type="button" class="slx-item ${spec.key === activeSpec?.key ? "is-active" : ""}" data-slx-pick="${esc(spec.key)}">
                <div class="slx-item-top">
                  <span class="slx-dot is-${spec.subject}"></span>
                  <strong>${esc(spec.title)}</strong>
                </div>
                <div class="slx-item-meta">
                  ${spec.fav ? `<span>★ Fav</span>` : ""}
                  ${chTag ? `<span>${esc(chTag)}</span>` : ""}
                  ${hasC ? `<span>⚡ Check</span>` : ""}
                  ${spec.onDrag ? `<span>✋ Drag</span>` : ""}
                  ${spec.animated !== false ? `<span>▶ Live</span>` : ""}
                </div>
              </button>
            `;
          }).join("") : `<div class="slx-empty">No labs match “${esc(labsExplorerState.query)}”.</div>`}
        </aside>

        <div class="slx-stage-col">
          ${activeSpec ? `
            <div class="slx-stage-head">
              <span class="slx-showing">Showing <b>${esc(activeSpec.title)}</b></span>
              <div class="slx-ch-links">
                ${activeChapters.slice(0, 4).map((cid) => `<button type="button" class="slx-ch-btn" data-slx-ch="${esc(cid)}">Open ${esc(cid)} →</button>`).join("")}
              </div>
            </div>
            <div id="slxSpotlight">${L.vizBox(activeSpec.key, "exp-" + activeSpec.key)}</div>
          ` : ""}
        </div>
      </div>
    </div>
  `;

  const spot = document.getElementById("slxSpotlight");
  if (spot) L.mount(spot);

  root.querySelectorAll("[data-slx-subj]").forEach((b) => {
    b.addEventListener("click", () => {
      labsExplorerState.subject = b.dataset.slxSubj;
      saveResumeState({ view: "labs", saveScroll: false });
      renderLabsExplorer();
    });
  });
  root.querySelectorAll("[data-slx-flt]").forEach((b) => {
    b.addEventListener("click", () => {
      labsExplorerState.filter = labsExplorerState.filter === b.dataset.slxFlt ? "all" : b.dataset.slxFlt;
      saveResumeState({ view: "labs", saveScroll: false });
      renderLabsExplorer();
    });
  });
  root.querySelectorAll("[data-slx-pick]").forEach((b) => {
    b.addEventListener("click", () => {
      labsExplorerState.activeKey = b.dataset.slxPick;
      saveResumeState({ view: "labs", saveScroll: false });
      renderLabsExplorer();
      document.getElementById("slxSpotlight")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
  root.querySelectorAll("[data-slx-ch]").forEach((b) => {
    b.addEventListener("click", () => {
      const target = chapterById.get(b.dataset.slxCh);
      if (target) {
        currentChapterId = target.id;
        readerMode = "chapter";
        switchView("reader");
      }
    });
  });
  const srch = document.getElementById("slxSearchInp");
  if (srch) {
    srch.addEventListener("input", () => {
      labsExplorerState.query = srch.value;
      saveResumeState({ view: "labs", saveScroll: false });
      const caret = srch.selectionStart;
      renderLabsExplorer();
      const next = document.getElementById("slxSearchInp");
      if (next) {
        next.focus();
        try { next.setSelectionRange(caret, caret); } catch {}
      }
    });
  }
}

function renderMath100View(forceTab = null) {
  const root = document.getElementById("view-math100");
  if (!root) return;
  if (!window.JEE_MATH100) {
    root.innerHTML = `<div class="c100-wrap"><div class="c100-loading">Loading Maths Master HQ…</div></div>`;
  }
  ensureMath100((M) => {
    if (!M) return;
    M.render({
      ensureLabs: ensureInteractiveLabs,
      openStudyChapter: (chId) => {
        const target = chapterById.get(chId);
        if (target) { currentChapterId = target.id; readerMode = "chapter"; switchView("reader"); }
      },
      openLabInExplorer: (key) => {
        if (typeof labsExplorerState !== "undefined") {
          labsExplorerState.subject = "maths";
          labsExplorerState.filter = "all";
          labsExplorerState.query = "";
          labsExplorerState.activeKey = key;
        }
        switchView("labs");
      },
    }, forceTab);
  });
}

function renderPhy100View(forceTab = null) {
  const root = document.getElementById("view-phy100");
  if (!root) return;
  if (!window.JEE_PHY100) {
    root.innerHTML = `<div class="c100-wrap"><div class="c100-loading">Loading Physics Master HQ…</div></div>`;
  }
  ensurePhy100((P) => {
    if (!P) return;
    P.render({
      ensureLabs: ensureInteractiveLabs,
      openStudyChapter: (chId) => {
        const target = chapterById.get(chId);
        if (target) { currentChapterId = target.id; readerMode = "chapter"; switchView("reader"); }
      },
      openLabInExplorer: (key) => {
        if (typeof labsExplorerState !== "undefined") {
          labsExplorerState.subject = "physics";
          labsExplorerState.filter = "all";
          labsExplorerState.query = "";
          labsExplorerState.activeKey = key;
        }
        switchView("labs");
      },
    }, forceTab);
  });
}

function renderChem100View(forceTab = null) {
  const root = document.getElementById("view-chem100");
  if (!root) return;
  if (!window.JEE_CHEM100) {
    root.innerHTML = `<div class="c100-wrap"><div class="c100-loading">Loading 100% Chemistry Master Hub…</div></div>`;
  }
  ensureChem100((C) => {
    if (!C) return;
    const hooks = {
      ensureLabs: ensureInteractiveLabs,
      renderGuideInto: (mount, guideId, chId) => renderInlineStudyGuideInto(mount, guideId, chId),
      openStudyChapter: (chId) => {
        const target = chapterById.get(chId);
        if (target) { currentChapterId = target.id; readerMode = "chapter"; switchView("reader"); }
      },
      openLabInExplorer: (key) => {
        if (typeof labsExplorerState !== "undefined") {
          labsExplorerState.subject = "chemistry";
          labsExplorerState.filter = "all";
          labsExplorerState.query = "";
          labsExplorerState.activeKey = key;
        }
        switchView("labs");
      },
      setPyqSlug: (slug) => {
        chemPyqState.mode = "chapter";
        chemPyqState.selectedSlug = slug;
      },
      openPyqFormulaSheet: () => {
        chemPyqState.mode = "ref";
        chemPyqState.selectedRef = "formula-sheet";
      },
      openPyqBank: (chIdx) => {
        pracState.tab = "pyqbank";
        qbState.subj = "c";
        if (Number.isInteger(chIdx)) qbState.ch = chIdx;
        qbState.idx = 0;
        qbState.kind = "all";
        switchView("practice");
      },
      mountPyqNotes: () => {
        ensureChemPyqNotes(() => {
          if (document.getElementById("view-chem-pyq")) renderChemPyqNotes();
        });
      },
    };
    if (forceTab) C.openTab(forceTab, null, hooks);
    else C.render(hooks);
  });
}

function renderBasicsView(startDrill = false) {
  const root = document.getElementById("view-basics");
  if (!root || !window.JEE_BASICS) return;
  window.JEE_BASICS.renderView(root, {
    openLab: (key) => {
      if (typeof labsExplorerState !== "undefined") {
        labsExplorerState.subject = "all";
        labsExplorerState.filter = "all";
        labsExplorerState.query = "";
        labsExplorerState.activeKey = key;
      }
      switchView("labs");
    },
    openStudy: (chId) => {
      const target = chapterById.get(chId);
      if (target) {
        currentChapterId = target.id;
        readerMode = "chapter";
        switchView("reader");
      }
    },
  });
  if (startDrill) window.JEE_BASICS.startDrill();
}

init();



