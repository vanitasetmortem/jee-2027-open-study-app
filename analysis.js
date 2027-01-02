/* JEE Main 2027 — Private Test Analysis & Spaced-Repetition Retest Engine
 * PRIVACY: Zero test questions, images, solutions, or answer keys live in this file.
 * Users import their external JSON pack locally into IndexedDB on their own device.
 * Offline-first (local KaTeX only), fast on older iPads (ES2019, paginated DOM).
 */
(function () {
  "use strict";

  var DB_NAME = "jee2027_private_analysis_db";
  var DB_VER = 1;
  var EXAM_DATE_ISO = "2027-01-23T09:00:00+05:30";
  var PAGE_SIZE = 20;

  var MISTAKE_TAGS = [
    { id: "concept", label: "Concept" },
    { id: "formula", label: "Formula" },
    { id: "calculation", label: "Calculation" },
    { id: "misread", label: "Misread" },
    { id: "assumption", label: "Assumption" },
    { id: "reasoning", label: "Reasoning" },
    { id: "silly", label: "Silly" },
    { id: "guess", label: "Guess" },
    { id: "time", label: "Time" },
  ];

  // Runtime state (hydrated from IndexedDB once)
  var dbPromise = null;
  var loaded = false;
  var loadingErr = "";
  var pack = null;          // { schema, meta, tests: [...] }
  var qIndex = {};          // qId -> question (with testRef metadata)
  var allQuestions = [];    // flat list
  var attempts = {};        // qId -> attempt record
  var retests = [];         // completed retest history
  var settings = { slowThresholdSec: 120, examDate: "2027-01-23" };

  // UI state
  var ui = {
    subTab: "overview",     // "overview" | "questions" | "retest" | "backup"
    scopeTest: "all",       // "all" | "jee_main" | "T1" | ...
    scopeSubj: "All",       // "All" | "Physics" | "Mathematics" | "Chemistry"
    qChapter: "All",
    qStatus: "all",         // "all" | "wrong" | "skipped" | "correct" | "unlogged" | "tagged" | "due" | "check" | "trimmed"
    qTag: "all",
    qDiff: "all",
    qSearch: "",
    qPage: 1,
    hideSolutions: false,
    openSolIds: {},
    loggerOpen: false,
    loggerTestId: "",
    // Retest builder
    rtPool: "missed",       // "due" | "wrong" | "guess" | "skipped" | "slow" | "missed" | "all"
    rtScopeType: "mixed",   // "mixed" | "chapter" | "test"
    rtChapter: "All",
    rtTestId: "all",
    rtLimit: 15,
    rtTimed: true,
    rtMinPerQ: 2,
    rtCustomConcept: "",
    // Active retest session
    activeRt: null,
    lastRtReport: null,
    rtTimerId: null,
  };

  // ==================== UTILITIES ====================
  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function renderTex(expr, displayMode) {
    if (!window.katex || typeof window.katex.renderToString !== "function") {
      return "<code>" + esc(expr) + "</code>";
    }
    try {
      return window.katex.renderToString(String(expr || "").trim(), {
        throwOnError: false,
        strict: false,
        displayMode: !!displayMode,
      });
    } catch (e) {
      return "<code>" + esc(expr) + "</code>";
    }
  }

  // Safe rich text with inline $...$, display $$...$$, and minimal <strong>/<em>/<br>
  function rich(raw) {
    var s = String(raw === null || raw === undefined ? "" : raw);
    if (s.indexOf("$") === -1 && s.indexOf("<") === -1 && s.indexOf("**") === -1) {
      return esc(s);
    }
    var tokens = [];
    // Display math first
    var ph = s.replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
      var i = tokens.length;
      tokens.push(renderTex(expr, true));
      return "\u0000M" + i + "\u0000";
    });
    // Inline math
    ph = ph.replace(/\$([^$\n]+?)\$/g, function (_, expr) {
      var i = tokens.length;
      tokens.push(renderTex(expr, false));
      return "\u0000M" + i + "\u0000";
    });
    var html = esc(ph)
      .replace(/&lt;(\/?(?:strong|em|br|sub|sup)\s*\/?)&gt;/gi, "<$1>")
      .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    return html.replace(/\u0000M(\d+)\u0000/g, function (_, idx) {
      return tokens[Number(idx)] || "";
    });
  }

  function daysToExam() {
    var target = new Date((settings.examDate || "2027-01-23") + "T09:00:00+05:30").getTime();
    if (isNaN(target)) target = new Date(EXAM_DATE_ISO).getTime();
    var diff = (target - Date.now()) / 86400000;
    return Math.max(0, Math.ceil(diff));
  }

  // Spaced repetition schedule: 1 / 3 / 7 days, shortening automatically near 23 Jan
  function getActiveSrGaps() {
    var d = daysToExam();
    if (d <= 2) return [0.25, 0.75, 1];
    if (d <= 5) return [0.5, 1, 2];
    if (d <= 10) return [1, 2, 3];
    if (d <= 16) return [1, 2.5, 5];
    return [1, 3, 7];
  }

  function formatGapLabel(days) {
    if (days < 1) return Math.round(days * 24) + "h";
    if (Math.floor(days) === days) return days + "d";
    return days.toFixed(1) + "d";
  }

  function formatDuration(sec) {
    if (sec === null || sec === undefined || isNaN(sec)) return "—";
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function formatDue(dueAt) {
    if (!dueAt) return "";
    var diffH = (dueAt - Date.now()) / 3600000;
    if (diffH <= 0) return "Due now";
    if (diffH < 24) return "In " + Math.max(1, Math.ceil(diffH)) + "h";
    return "In " + Math.ceil(diffH / 24) + "d";
  }

  function normalizeAns(q, val) {
    var s = String(val === null || val === undefined ? "" : val).trim().toLowerCase();
    if (!s) return "";
    if (q.qtype === "mcq" || q.qtype === "match") {
      if (s === "1") return "a";
      if (s === "2") return "b";
      if (s === "3") return "c";
      if (s === "4") return "d";
      return s.replace(/[^a-d]/g, "");
    }
    if (q.qtype === "multi") {
      var chars = s.replace(/[^a-d]/g, "").split("").sort();
      var uniq = [];
      for (var i = 0; i < chars.length; i++) {
        if (i === 0 || chars[i] !== chars[i - 1]) uniq.push(chars[i]);
      }
      return uniq.join("");
    }
    return s;
  }

  function gradeQuestion(q, rawAns) {
    var m = (q._test && q._test.marking) || {};
    var plus = q.qtype === "num" ? (m.numPlus !== undefined ? m.numPlus : 4)
      : q.qtype === "multi" ? (m.multiPlus !== undefined ? m.multiPlus : 4)
      : q.qtype === "match" ? (m.matchPlus !== undefined ? m.matchPlus : 4)
      : (m.mcqPlus !== undefined ? m.mcqPlus : 4);
    var minus = q.qtype === "num" ? (m.numMinus !== undefined ? m.numMinus : 1)
      : q.qtype === "multi" ? (m.multiMinus !== undefined ? m.multiMinus : 1)
      : q.qtype === "match" ? (m.matchMinus !== undefined ? m.matchMinus : 1)
      : (m.mcqMinus !== undefined ? m.mcqMinus : 1);

    var u = normalizeAns(q, rawAns);
    if (!u || u === "skip" || u === "-") {
      return { status: "skipped", marks: 0, maxMarks: plus, norm: "" };
    }
    var k = normalizeAns(q, q.ans);
    if (q.qtype === "num") {
      var un = parseFloat(u);
      var kn = parseFloat(k);
      if (!isNaN(un) && !isNaN(kn) && Math.abs(un - kn) < 1e-4) {
        return { status: "correct", marks: plus, maxMarks: plus, norm: u };
      }
      return { status: "wrong", marks: -minus, maxMarks: plus, norm: u };
    }
    if (q.qtype === "multi") {
      if (u === k) return { status: "correct", marks: plus, maxMarks: plus, norm: u };
      var kSet = {};
      for (var i = 0; i < k.length; i++) kSet[k[i]] = true;
      for (var j = 0; j < u.length; j++) {
        if (!kSet[u[j]]) return { status: "wrong", marks: -minus, maxMarks: plus, norm: u };
      }
      // Partial credit (JEE Advanced +1 per correct option chosen, no wrong chosen)
      return { status: "partial", marks: u.length, maxMarks: plus, norm: u };
    }
    if (u === k) return { status: "correct", marks: plus, maxMarks: plus, norm: u };
    return { status: "wrong", marks: -minus, maxMarks: plus, norm: u };
  }

  function getMaxMarksForQ(q) {
    var m = (q._test && q._test.marking) || {};
    if (q.qtype === "num") return m.numPlus !== undefined ? m.numPlus : 4;
    if (q.qtype === "multi") return m.multiPlus !== undefined ? m.multiPlus : 4;
    if (q.qtype === "match") return m.matchPlus !== undefined ? m.matchPlus : 4;
    return m.mcqPlus !== undefined ? m.mcqPlus : 4;
  }

  // ==================== INDEXEDDB ====================
  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB is unavailable in this browser."));
        return;
      }
      var req = window.indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv", { keyPath: "key" });
        if (!db.objectStoreNames.contains("attempts")) db.createObjectStore("attempts", { keyPath: "qId" });
      };
      req.onsuccess = function (ev) { resolve(ev.target.result); };
      req.onerror = function () { reject(req.error || new Error("IndexedDB open failed")); };
    });
    return dbPromise;
  }

  function idbGet(storeName, key) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, "readonly");
        var req = tx.objectStore(storeName).get(key);
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }

  function idbPut(storeName, val) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(val);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function idbDel(storeName, key) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function idbGetAll(storeName) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, "readonly");
        var req = tx.objectStore(storeName).getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }

  function idbClear(storeName) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).clear();
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function indexPack(p) {
    pack = p || null;
    qIndex = {};
    allQuestions = [];
    if (!pack || !Array.isArray(pack.tests)) return;
    for (var i = 0; i < pack.tests.length; i++) {
      var t = pack.tests[i];
      var qs = t.questions || [];
      for (var j = 0; j < qs.length; j++) {
        var q = qs[j];
        q._test = { id: t.id, title: t.title, shortTitle: t.shortTitle || t.id, track: t.track || "jee_main", marking: t.marking || {} };
        qIndex[q.id] = q;
        allQuestions.push(q);
      }
    }
  }

  function ensureLoaded() {
    if (loaded) return Promise.resolve();
    return Promise.all([
      idbGet("kv", "pack"),
      idbGet("kv", "retests"),
      idbGet("kv", "settings"),
      idbGetAll("attempts"),
    ]).then(function (res) {
      if (res[0] && res[0].value) indexPack(res[0].value);
      if (res[1] && Array.isArray(res[1].value)) retests = res[1].value;
      if (res[2] && res[2].value) {
        settings = {
          slowThresholdSec: res[2].value.slowThresholdSec || 120,
          examDate: res[2].value.examDate || "2027-01-23",
        };
      }
      attempts = {};
      var list = res[3] || [];
      for (var i = 0; i < list.length; i++) {
        attempts[list[i].qId] = list[i];
      }
      loaded = true;
      loadingErr = "";
    }).catch(function (err) {
      loaded = true;
      loadingErr = err && err.message ? err.message : "Could not open IndexedDB.";
    });
  }

  function saveAttempt(rec) {
    attempts[rec.qId] = rec;
    return idbPut("attempts", rec).catch(function () {});
  }

  function saveRetests() {
    return idbPut("kv", { key: "retests", value: retests }).catch(function () {});
  }

  function saveSettings() {
    return idbPut("kv", { key: "settings", value: settings }).catch(function () {});
  }

  // Record a user attempt and update Spaced Repetition schedule automatically
  function recordAttempt(q, rawAns, opts) {
    opts = opts || {};
    var prev = attempts[q.id] || { qId: q.id, testId: q._test.id, tags: [], notes: "", srStage: 0, dueAt: null, history: [] };
    var graded = gradeQuestion(q, rawAns);
    var now = Date.now();
    var timeSec = (opts.timeSec !== undefined && opts.timeSec !== "" && !isNaN(Number(opts.timeSec)))
      ? Math.max(0, Math.round(Number(opts.timeSec)))
      : (prev.timeSec !== undefined ? prev.timeSec : null);

    // Compute spaced repetition next due date
    var gaps = getActiveSrGaps();
    var isGuess = (prev.tags || []).indexOf("guess") >= 0;
    var srStage = prev.srStage || 0;
    var dueAt = prev.dueAt || null;

    if (graded.status === "wrong" || graded.status === "skipped" || graded.status === "partial" || isGuess) {
      // Missed/guessed resets back to stage 0 (first gap: 1d or shorter near Jan 20)
      srStage = 0;
      dueAt = now + gaps[0] * 86400000;
    } else if (graded.status === "correct" && opts.fromRetest) {
      // Passed during retest -> advance stage (0 -> 1 -> 2 -> mastered/cleared)
      var nextStage = srStage + 1;
      if (nextStage >= gaps.length) {
        srStage = gaps.length;
        dueAt = null; // Graduated!
      } else {
        srStage = nextStage;
        dueAt = now + gaps[nextStage] * 86400000;
      }
    } else if (graded.status === "correct" && !opts.fromRetest) {
      // Freshly logged as correct -> clear SR queue
      srStage = gaps.length;
      dueAt = null;
    }

    var hist = Array.isArray(prev.history) ? prev.history.slice(-19) : [];
    hist.push({
      ts: now,
      ans: graded.norm,
      status: graded.status,
      marks: graded.marks,
      timeSec: timeSec,
      source: opts.source || (opts.fromRetest ? "retest" : "log"),
    });

    var rec = {
      qId: q.id,
      testId: q._test.id,
      myAns: graded.norm,
      status: graded.status,
      marks: graded.marks,
      timeSec: timeSec,
      tags: Array.isArray(prev.tags) ? prev.tags.slice() : [],
      notes: prev.notes || "",
      srStage: srStage,
      dueAt: dueAt,
      history: hist,
      updatedAt: now,
    };
    return saveAttempt(rec).then(function () { return rec; });
  }

  function toggleTag(q, tagId) {
    var prev = attempts[q.id] || {
      qId: q.id, testId: q._test.id, myAns: "", status: "", marks: 0,
      timeSec: null, tags: [], notes: "", srStage: 0, dueAt: null, history: [],
    };
    var tags = Array.isArray(prev.tags) ? prev.tags.slice() : [];
    var idx = tags.indexOf(tagId);
    if (idx >= 0) tags.splice(idx, 1);
    else tags.push(tagId);
    prev.tags = tags;
    prev.updatedAt = Date.now();
    // Marking "guess" puts question into SR queue right away!
    if (tagId === "guess" && idx < 0 && !prev.dueAt) {
      var gaps = getActiveSrGaps();
      prev.srStage = 0;
      prev.dueAt = Date.now() + gaps[0] * 86400000;
    }
    return saveAttempt(prev);
  }

  function clearAttempt(qId) {
    delete attempts[qId];
    return idbDel("attempts", qId).catch(function () {});
  }

  // ==================== FILTERING & ANALYTICS ====================
  function getScopedQuestions() {
    var out = [];
    for (var i = 0; i < allQuestions.length; i++) {
      var q = allQuestions[i];
      if (ui.scopeTest === "jee_main" && q._test.track !== "jee_main") continue;
      if (ui.scopeTest !== "all" && ui.scopeTest !== "jee_main" && q._test.id !== ui.scopeTest) continue;
      if (ui.scopeSubj !== "All" && q.subject !== ui.scopeSubj) continue;
      out.push(q);
    }
    return out;
  }

  function computeMetrics(qs) {
    var score = 0, maxPossible = 0;
    var logged = 0, attempted = 0, correct = 0, wrong = 0, partial = 0, skipped = 0;
    var timeSum = 0, timeCount = 0;
    var dueNow = 0;
    var tagCounts = {};
    for (var t = 0; t < MISTAKE_TAGS.length; t++) tagCounts[MISTAKE_TAGS[t].id] = 0;

    var chMap = {};      // chapterId -> stats
    var conceptMap = {}; // concept key -> stats
    var now = Date.now();

    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      var mm = getMaxMarksForQ(q);
      maxPossible += mm;
      var a = attempts[q.id];
      var chKey = q.chapterId || "UNK";
      if (!chMap[chKey]) {
        chMap[chKey] = {
          chapterId: chKey,
          chapter: q.chapter || chKey,
          subject: q.subject,
          total: 0, logged: 0, correct: 0, wrong: 0, skipped: 0, partial: 0,
          marksLost: 0, maxMarks: 0, score: 0, timeSum: 0, timeCount: 0,
        };
      }
      var ch = chMap[chKey];
      ch.total++;
      ch.maxMarks += mm;

      var cKey = q.chapterId + "::" + (q.concept || q.topic || q.chapter);
      if (!conceptMap[cKey]) {
        conceptMap[cKey] = {
          key: cKey,
          chapterId: q.chapterId,
          chapter: q.chapter || q.chapterId,
          subject: q.subject,
          concept: q.concept || q.topic || q.chapter,
          qIds: [],
          wrong: 0, skipped: 0, correct: 0, marksLost: 0, tagHits: 0, dueHits: 0,
        };
      }
      var co = conceptMap[cKey];
      co.qIds.push(q.id);

      if (!a) continue;
      if (a.dueAt && a.dueAt <= now) { dueNow++; co.dueHits++; }
      var tags = a.tags || [];
      for (var ti = 0; ti < tags.length; ti++) {
        if (tagCounts[tags[ti]] !== undefined) tagCounts[tags[ti]]++;
        co.tagHits++;
      }
      if (!a.status) continue;
      logged++;
      ch.logged++;
      score += (a.marks || 0);
      ch.score += (a.marks || 0);
      var lost = Math.max(0, mm - (a.marks || 0));
      ch.marksLost += lost;
      co.marksLost += lost;

      if (a.status === "correct") {
        correct++; attempted++; ch.correct++; co.correct++;
      } else if (a.status === "wrong") {
        wrong++; attempted++; ch.wrong++; co.wrong++;
      } else if (a.status === "partial") {
        partial++; attempted++; ch.partial++; co.wrong++;
      } else if (a.status === "skipped") {
        skipped++; ch.skipped++; co.skipped++;
      }

      if (a.timeSec !== null && a.timeSec !== undefined && !isNaN(a.timeSec)) {
        timeSum += a.timeSec;
        timeCount++;
        ch.timeSum += a.timeSec;
        ch.timeCount++;
      }
    }

    var weakChapters = Object.keys(chMap).map(function (k) { return chMap[k]; })
      .filter(function (c) { return c.marksLost > 0 || c.wrong > 0 || c.skipped > 0; })
      .sort(function (a, b) { return b.marksLost - a.marksLost || b.wrong - a.wrong; });

    var weakConcepts = Object.keys(conceptMap).map(function (k) { return conceptMap[k]; })
      .map(function (c) {
        c.weakScore = c.marksLost + c.tagHits * 2 + c.dueHits * 3;
        return c;
      })
      .filter(function (c) { return c.weakScore > 0; })
      .sort(function (a, b) { return b.weakScore - a.weakScore; });

    return {
      total: qs.length,
      logged: logged,
      attempted: attempted,
      correct: correct,
      wrong: wrong,
      partial: partial,
      skipped: skipped,
      score: score,
      maxPossible: maxPossible,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
      avgTimeSec: timeCount ? Math.round(timeSum / timeCount) : null,
      totalTimeSec: timeCount ? timeSum : null,
      timeCount: timeCount,
      dueNow: dueNow,
      tagCounts: tagCounts,
      weakChapters: weakChapters,
      reviseToday: weakConcepts.slice(0, 5),
    };
  }

  function getFilteredQuestions() {
    var qs = getScopedQuestions();
    var srch = ui.qSearch.trim().toLowerCase();
    var now = Date.now();
    return qs.filter(function (q) {
      if (ui.qChapter !== "All" && q.chapterId !== ui.qChapter) return false;
      if (ui.qDiff !== "all" && q.difficulty !== ui.qDiff) return false;
      var a = attempts[q.id];
      if (ui.qStatus === "wrong" && (!a || (a.status !== "wrong" && a.status !== "partial"))) return false;
      if (ui.qStatus === "skipped" && (!a || a.status !== "skipped")) return false;
      if (ui.qStatus === "correct" && (!a || a.status !== "correct")) return false;
      if (ui.qStatus === "unlogged" && (a && a.status)) return false;
      if (ui.qStatus === "tagged" && (!a || !a.tags || !a.tags.length)) return false;
      if (ui.qStatus === "due" && (!a || !a.dueAt || a.dueAt > now)) return false;
      if (ui.qStatus === "check" && !q.checkFlag) return false;
      if (ui.qStatus === "trimmed" && !q.syllabus2027Flag) return false;
      if (ui.qTag !== "all" && (!a || !a.tags || a.tags.indexOf(ui.qTag) === -1)) return false;
      if (srch) {
        if (/^[a-z0-9-]+-q\d+$/i.test(srch)) {
          if (q.id.toLowerCase() !== srch) return false;
        } else {
          var hay = (q.id + " " + q.chapter + " " + q.topic + " " + q.concept + " " + q.prompt + " " + q.theory + " " + q.trap).toLowerCase();
          if (hay.indexOf(srch) === -1) return false;
        }
      }
      return true;
    });
  }

  function buildRetestPool() {
    var pool = [];
    var now = Date.now();
    var slowCut = Number(settings.slowThresholdSec) || 120;
    for (var i = 0; i < allQuestions.length; i++) {
      var q = allQuestions[i];
      if (ui.rtScopeType === "chapter" && ui.rtChapter !== "All" && q.chapterId !== ui.rtChapter) continue;
      if (ui.rtScopeType === "test" && ui.rtTestId !== "all" && q._test.id !== ui.rtTestId) continue;
      if (ui.rtCustomConcept) {
        var ck = q.chapterId + "::" + (q.concept || q.topic || q.chapter);
        if (ck !== ui.rtCustomConcept) continue;
      }
      var a = attempts[q.id];
      if (ui.rtPool === "all") { pool.push(q); continue; }
      if (!a) continue;
      var tags = a.tags || [];
      var isWrong = a.status === "wrong" || a.status === "partial";
      var isSkip = a.status === "skipped";
      var isGuess = tags.indexOf("guess") >= 0;
      var isSlow = (a.timeSec !== null && a.timeSec !== undefined && a.timeSec >= slowCut) || tags.indexOf("time") >= 0;
      var isDue = !!(a.dueAt && a.dueAt <= now);

      if (ui.rtPool === "due" && isDue) pool.push(q);
      else if (ui.rtPool === "wrong" && isWrong) pool.push(q);
      else if (ui.rtPool === "guess" && isGuess) pool.push(q);
      else if (ui.rtPool === "skipped" && isSkip) pool.push(q);
      else if (ui.rtPool === "slow" && isSlow) pool.push(q);
      else if (ui.rtPool === "missed" && (isWrong || isSkip || isGuess || isSlow)) pool.push(q);
    }
    return pool;
  }

  function uniqueChapters() {
    var seen = {};
    var out = [];
    for (var i = 0; i < allQuestions.length; i++) {
      var q = allQuestions[i];
      if (!seen[q.chapterId]) {
        seen[q.chapterId] = { id: q.chapterId, name: q.chapter, subject: q.subject, count: 0 };
        out.push(seen[q.chapterId]);
      }
      seen[q.chapterId].count++;
    }
    out.sort(function (a, b) {
      if (a.subject !== b.subject) return a.subject < b.subject ? -1 : 1;
      return a.id.localeCompare(b.id, undefined, { numeric: true });
    });
    return out;
  }

  // ==================== RETEST RUNNER ====================
  function stopRtTimer() {
    if (ui.rtTimerId) {
      clearInterval(ui.rtTimerId);
      ui.rtTimerId = null;
    }
  }

  function flushRtQuestionTime() {
    var rt = ui.activeRt;
    if (!rt) return;
    var now = Date.now();
    var delta = Math.max(0, (now - rt.qEnteredAt) / 1000);
    var qId = rt.qIds[rt.cur];
    if (qId) rt.qTime[qId] = (rt.qTime[qId] || 0) + delta;
    rt.qEnteredAt = now;
  }

  function startRetest(customTitle, customQIds) {
    stopRtTimer();
    var pool = customQIds
      ? customQIds.map(function (id) { return qIndex[id]; }).filter(Boolean)
      : buildRetestPool();
    if (!pool.length) {
      toast("No questions match this retest filter yet. Log some attempts or switch pool to All.");
      return;
    }
    var limit = ui.rtLimit > 0 ? ui.rtLimit : pool.length;
    var chosen = pool.slice(0, limit);
    var now = Date.now();
    var durSec = ui.rtTimed ? Math.max(60, Math.round(chosen.length * ui.rtMinPerQ * 60)) : 0;
    var snap = {};
    for (var i = 0; i < chosen.length; i++) {
      var a = attempts[chosen[i].id];
      snap[chosen[i].id] = a ? {
        myAns: a.myAns || "",
        status: a.status || "",
        marks: a.marks || 0,
        timeSec: a.timeSec !== undefined ? a.timeSec : null,
      } : null;
    }
    ui.activeRt = {
      id: "rt_" + now,
      title: customTitle || ("Retest · " + chosen.length + " Qs (" + ui.rtPool + ")"),
      startedAt: now,
      qEnteredAt: now,
      timed: !!ui.rtTimed,
      durationSec: durSec,
      endAt: ui.rtTimed ? now + durSec * 1000 : 0,
      cur: 0,
      qIds: chosen.map(function (x) { return x.id; }),
      ans: {},
      qTime: {},
      oldSnap: snap,
    };
    ui.lastRtReport = null;
    ui.subTab = "retest";
    if (ui.rtTimed) {
      ui.rtTimerId = setInterval(function () {
        if (!ui.activeRt) { stopRtTimer(); return; }
        var left = Math.max(0, Math.round((ui.activeRt.endAt - Date.now()) / 1000));
        var tEl = document.getElementById("anRtTimer");
        if (tEl) tEl.textContent = formatDuration(left);
        if (left <= 0) {
          stopRtTimer();
          toast("Time is up! Submitting retest…");
          submitRetest();
        }
      }, 1000);
    }
    render();
    window.scrollTo(0, 0);
  }

  function submitRetest() {
    var rt = ui.activeRt;
    if (!rt) return;
    flushRtQuestionTime();
    stopRtTimer();
    var elapsedSec = Math.round((Date.now() - rt.startedAt) / 1000);
    var items = [];
    var oldScore = 0, newScore = 0, maxMarks = 0;
    var fixed = 0, regressed = 0, stillWrong = 0;
    var promises = [];

    for (var i = 0; i < rt.qIds.length; i++) {
      var qId = rt.qIds[i];
      var q = qIndex[qId];
      if (!q) continue;
      var mm = getMaxMarksForQ(q);
      maxMarks += mm;
      var old = rt.oldSnap[qId];
      var newRaw = rt.ans[qId] || "";
      var newTime = Math.round(rt.qTime[qId] || 0);
      var graded = gradeQuestion(q, newRaw);
      var oScore = old && old.status ? old.marks : 0;
      oldScore += oScore;
      newScore += graded.marks;

      var oStat = old && old.status ? old.status : "unlogged";
      if (oStat !== "correct" && graded.status === "correct") fixed++;
      else if (oStat === "correct" && graded.status !== "correct") regressed++;
      else if (graded.status === "wrong" || graded.status === "partial") stillWrong++;

      items.push({
        qId: qId,
        oldAns: old ? old.myAns : "",
        oldStatus: oStat,
        oldMarks: oScore,
        oldTimeSec: old ? old.timeSec : null,
        newAns: graded.norm,
        newStatus: graded.status,
        newMarks: graded.marks,
        newTimeSec: newTime,
      });

      promises.push(recordAttempt(q, newRaw, { timeSec: newTime, fromRetest: true, source: "retest" }));
    }

    var report = {
      id: rt.id,
      ts: Date.now(),
      title: rt.title,
      timed: rt.timed,
      durationSec: rt.durationSec,
      elapsedSec: elapsedSec,
      oldScore: oldScore,
      newScore: newScore,
      maxMarks: maxMarks,
      fixed: fixed,
      regressed: regressed,
      stillWrong: stillWrong,
      items: items,
    };

    Promise.all(promises).then(function () {
      retests.unshift(report);
      if (retests.length > 40) retests = retests.slice(0, 40);
      return saveRetests();
    }).then(function () {
      ui.activeRt = null;
      ui.lastRtReport = report;
      render();
      window.scrollTo(0, 0);
      toast("Retest graded! " + fixed + " fixed · Score " + newScore + "/" + maxMarks);
    });
  }

  // ==================== IMPORT / EXPORT ====================
  function importPackFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || !Array.isArray(parsed.tests) || !parsed.tests.length) {
          throw new Error("Invalid test pack JSON (missing 'tests' array).");
        }
        idbPut("kv", { key: "pack", value: parsed }).then(function () {
          indexPack(parsed);
          ui.scopeTest = "all";
          ui.qPage = 1;
          ui.subTab = "overview";
          toast("Imported " + parsed.tests.length + " tests (" + allQuestions.length + " Qs) into IndexedDB!");
          render();
        });
      } catch (err) {
        toast("Import failed: " + (err && err.message ? err.message : "Invalid JSON"));
      }
    };
    reader.readAsText(file);
  }

  function exportProgressBackup() {
    var payload = {
      schema: "jee2027-analysis-progress-backup-v1",
      exportedAt: new Date().toISOString(),
      settings: settings,
      attempts: attempts,
      retests: retests,
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "jee2027-analysis-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("Progress backup exported!");
  }

  function importProgressBackup(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || ""));
        if (!data || !data.attempts || typeof data.attempts !== "object") {
          throw new Error("Invalid backup JSON (missing 'attempts').");
        }
        var ps = [];
        var keys = Object.keys(data.attempts);
        for (var i = 0; i < keys.length; i++) {
          var rec = data.attempts[keys[i]];
          if (rec && rec.qId) {
            attempts[rec.qId] = rec;
            ps.push(idbPut("attempts", rec));
          }
        }
        if (Array.isArray(data.retests)) {
          retests = data.retests;
          ps.push(saveRetests());
        }
        if (data.settings) {
          settings = {
            slowThresholdSec: data.settings.slowThresholdSec || settings.slowThresholdSec,
            examDate: data.settings.examDate || settings.examDate,
          };
          ps.push(saveSettings());
        }
        Promise.all(ps).then(function () {
          toast("Restored " + keys.length + " question logs & " + retests.length + " retests!");
          render();
        });
      } catch (err) {
        toast("Backup restore failed: " + (err && err.message ? err.message : "Invalid JSON"));
      }
    };
    reader.readAsText(file);
  }

  function applyBulkLog(testId, text) {
    var t = null;
    for (var i = 0; i < (pack.tests || []).length; i++) {
      if (pack.tests[i].id === testId) { t = pack.tests[i]; break; }
    }
    if (!t) return;
    var byNum = {};
    for (var j = 0; j < t.questions.length; j++) byNum[t.questions[j].num] = t.questions[j];
    // Accepts formats like: "1:b, 2:d:75, Q3:skip, 4:25:90" or newline-separated
    var parts = String(text || "").split(/[\n,;]+/);
    var count = 0;
    var ps = [];
    for (var k = 0; k < parts.length; k++) {
      var line = parts[k].trim();
      if (!line) continue;
      var tokens = line.split(/[:\t\s]+/).filter(Boolean);
      if (tokens.length < 2) continue;
      var qNum = parseInt(tokens[0].replace(/[^0-9]/g, ""), 10);
      var q = byNum[qNum];
      if (!q) continue;
      var ans = tokens[1];
      var sec = tokens.length >= 3 ? tokens[2] : undefined;
      ps.push(recordAttempt(q, ans, { timeSec: sec, source: "bulk" }));
      count++;
    }
    Promise.all(ps).then(function () {
      ui.loggerOpen = false;
      toast("Logged " + count + " responses for " + t.id + "!");
      render();
    });
  }

  // ==================== RENDERING ====================
  function renderEmptyOnboarding(view) {
    view.innerHTML = ''
      + '<div class="page-wrap an-wrap">'
      + '  <div class="an-hero">'
      + '    <div>'
      + '      <div class="hero-eyebrow">PRIVATE · LOCAL INDEXEDDB · ZERO-CLOUD</div>'
      + '      <h1 class="an-title">Test Analysis &amp; Retest Studio</h1>'
      + '      <p class="an-sub">Import your private test pack JSON directly on this device. Nothing is uploaded or committed to GitHub — everything stays offline in IndexedDB with local KaTeX math rendering.</p>'
      + '    </div>'
      + '    <div class="an-countdown">'
      + '      <strong class="tabular">' + daysToExam() + '</strong>'
      + '      <span>days to 23 Jan</span>'
      + '    </div>'
      + '  </div>'
      + (loadingErr ? '<div class="an-alert">' + esc(loadingErr) + '</div>' : '')
      + '  <div class="an-dropzone" id="anDropZone">'
      + '    <div class="an-drop-icon" aria-hidden="true">⇩</div>'
      + '    <h2>Import Private Test Pack JSON</h2>'
      + '    <p>Drop <code>theta-tests-private-pack.json</code> here or pick it from Files / Downloads. Stored locally in <code>' + DB_NAME + '</code>.</p>'
      + '    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:12px">'
      + '      <label class="btn-primary an-file-btn">Choose Test Pack JSON<input type="file" id="anPackFileInp" accept=".json,application/json" hidden /></label>'
      + '      <label class="btn-subtle an-file-btn">Restore Progress Backup<input type="file" id="anBackupInp" accept=".json,application/json" hidden /></label>'
      + '    </div>'
      + '  </div>'
      + '  <div class="an-feature-grid">'
      + '    <div class="card"><h3>Score &amp; Weak Chapters</h3><p class="an-muted">Instant +4/−1 (per-test marking), accuracy, time per question, and weak chapters ranked by marks lost.</p></div>'
      + '    <div class="card"><h3>One-Tap Mistake Tags</h3><p class="an-muted">Tag every question as Concept, Formula, Calculation, Misread, Guess, or Time. Feeds “Revise Today”.</p></div>'
      + '    <div class="card"><h3>Smart Retest &amp; SR</h3><p class="an-muted">Timed retests with solutions hidden until submit, 1/3/7-day spaced repetition (shortening near 23 Jan), and old vs new comparison.</p></div>'
      + '  </div>'
      + '</div>';
    bindImportInputs(view);
  }

  function renderHeader() {
    var gaps = getActiveSrGaps().map(formatGapLabel).join(" / ");
    var d = daysToExam();
    return ''
      + '<div class="an-hero">'
      + '  <div style="min-width:220px;flex:1">'
      + '    <div class="hero-eyebrow">PRIVATE LOCAL ANALYSIS · ' + pack.tests.length + ' TESTS · ' + allQuestions.length + ' Qs · SR GAPS: ' + gaps + '</div>'
      + '    <h1 class="an-title">Test Analysis &amp; Retest Studio</h1>'
      + '  </div>'
      + '  <div class="an-hero-right">'
      + '    <div class="an-countdown"><strong class="tabular">' + d + '</strong><span>days to 23 Jan</span></div>'
      + '  </div>'
      + '</div>'
      + '<div class="an-subtabs" role="tablist">'
      + '  <button type="button" class="an-subtab ' + (ui.subTab === "overview" ? "active" : "") + '" data-an-tab="overview">Overview &amp; Revise</button>'
      + '  <button type="button" class="an-subtab ' + (ui.subTab === "questions" ? "active" : "") + '" data-an-tab="questions">Questions (' + allQuestions.length + ')</button>'
      + '  <button type="button" class="an-subtab ' + (ui.subTab === "retest" ? "active" : "") + '" data-an-tab="retest">Retest' + (ui.activeRt ? ' ●' : '') + '</button>'
      + '  <button type="button" class="an-subtab ' + (ui.subTab === "backup" ? "active" : "") + '" data-an-tab="backup">Import / Backup</button>'
      + '</div>';
  }

  function renderOverview() {
    var qs = getScopedQuestions();
    var m = computeMetrics(qs);
    var maxLoss = m.weakChapters.length ? Math.max(1, m.weakChapters[0].marksLost) : 1;

    var testPills = '<button type="button" class="chip ' + (ui.scopeTest === "all" ? "active" : "") + '" data-an-scope="all">All (' + allQuestions.length + ')</button>'
      + '<button type="button" class="chip ' + (ui.scopeTest === "jee_main" ? "active" : "") + '" data-an-scope="jee_main">JEE Main T1–T7</button>';
    for (var i = 0; i < pack.tests.length; i++) {
      var t = pack.tests[i];
      testPills += '<button type="button" class="chip ' + (ui.scopeTest === t.id ? "active" : "") + '" data-an-scope="' + esc(t.id) + '">' + esc(t.id) + '</button>';
    }

    var reviseHtml = m.reviseToday.length
      ? '<div class="an-revise-list">' + m.reviseToday.map(function (c, idx) {
          return '<div class="an-revise-row">'
            + '  <span class="an-revise-rank tabular">' + (idx + 1) + '</span>'
            + '  <div class="an-revise-info">'
            + '    <strong>' + esc(c.concept) + '</strong>'
            + '    <div class="an-muted-xs">' + esc(c.subject) + ' · ' + esc(c.chapter) + ' · ' + c.marksLost + ' marks lost · ' + c.wrong + 'W / ' + c.skipped + 'S' + (c.dueHits ? ' · <b>' + c.dueHits + ' due</b>' : '') + '</div>'
            + '  </div>'
            + '  <button type="button" class="btn-xs" data-an-retest-concept="' + esc(c.key) + '" data-an-retest-label="' + esc(c.concept) + '">Retest →</button>'
            + '</div>';
        }).join("") + '</div>'
      : '<p class="an-muted" style="margin:6px 0">No weak concepts logged yet. Use <strong>Log Responses</strong> below (or tap answers inside <strong>Questions</strong>) to rank your top 5 weak concepts automatically.</p>';

    var weakChHtml = m.weakChapters.length
      ? '<div class="an-bars">' + m.weakChapters.slice(0, 12).map(function (c) {
          var pct = Math.min(100, Math.round((c.marksLost / maxLoss) * 100));
          var barCol = c.subject === "Physics" ? "var(--phy)" : c.subject === "Chemistry" ? "var(--chem)" : "var(--math)";
          return '<button type="button" class="an-bar-row" data-an-jump-ch="' + esc(c.chapterId) + '">'
            + '  <div class="an-bar-head"><span>' + esc(c.chapter) + ' <span class="an-ch-code">' + esc(c.chapterId) + '</span></span><strong class="tabular">−' + c.marksLost + ' marks</strong></div>'
            + '  <div class="an-bar-track"><div class="an-bar-fill" style="width:' + pct + '%;background:' + barCol + '"></div></div>'
            + '  <div class="an-bar-sub tabular">' + c.correct + 'C · ' + c.wrong + 'W · ' + c.skipped + 'S' + (c.timeCount ? ' · ' + Math.round(c.timeSum / c.timeCount) + 's/Q' : '') + '</div>'
            + '</button>';
        }).join("") + '</div>'
      : '<p class="an-muted" style="margin:6px 0">Log answers for any test to see weak chapters ranked by marks lost.</p>';

    var tagHtml = MISTAKE_TAGS.map(function (tg) {
      var cnt = m.tagCounts[tg.id] || 0;
      return '<button type="button" class="an-tag-stat" data-an-jump-tag="' + tg.id + '">'
        + '<span>' + esc(tg.label) + '</span>'
        + '<strong class="tabular">' + cnt + '</strong>'
        + '</button>';
    }).join("");

    // Test scorecard table
    var rows = pack.tests.map(function (t) {
      var tm = computeMetrics(t.questions);
      var classAvg = t.classSummary && t.classSummary.avgTotal !== undefined ? (t.classSummary.avgTotal + " / " + t.maxMarks) : "—";
      return '<tr>'
        + '<td><strong>' + esc(t.id) + '</strong><div class="an-muted-xs">' + esc(t.date || "") + '</div></td>'
        + '<td>' + esc(t.syllabus) + '</td>'
        + '<td class="tabular">' + tm.logged + ' / ' + tm.total + '</td>'
        + '<td class="tabular"><strong>' + (tm.logged ? tm.score : "—") + '</strong> / ' + t.maxMarks + '</td>'
        + '<td class="tabular">' + (tm.attempted ? tm.accuracy + '%' : "—") + '</td>'
        + '<td class="tabular">' + (tm.avgTimeSec !== null ? tm.avgTimeSec + 's' : "—") + '</td>'
        + '<td class="tabular">' + esc(classAvg) + '</td>'
        + '<td style="white-space:nowrap">'
        + '  <button type="button" class="btn-xs" data-an-open-test="' + esc(t.id) + '">Open</button> '
        + '  <button type="button" class="btn-xs" data-an-log-test="' + esc(t.id) + '">Log</button>'
        + '</td>'
        + '</tr>';
    }).join("");

    var loggerHtml = "";
    if (ui.loggerOpen && ui.loggerTestId) {
      loggerHtml = ''
        + '<div class="card an-logger-card">'
        + '  <div class="an-card-head"><h3>Quick Log Responses — ' + esc(ui.loggerTestId) + '</h3><button type="button" class="btn-xs" id="anCloseLogger">Close</button></div>'
        + '  <p class="an-muted-xs" style="margin:0 0 8px">Paste answers separated by commas or newlines: <code>1:b, 2:d:75, 3:skip, 21:6:120</code> (<code>Q#:ans[:seconds]</code>). Options (1)–(4) auto-map to (a)–(d).</p>'
        + '  <textarea id="anBulkLogTxt" class="an-textarea" rows="4" placeholder="1:d:55, 2:d:80, 3:b:40, 4:skip, 21:6:110"></textarea>'
        + '  <div style="display:flex;gap:8px;margin-top:8px;justify-content:flex-end">'
        + '    <button type="button" class="btn-primary" id="anApplyBulkBtn">Save &amp; Grade Responses</button>'
        + '  </div>'
        + '</div>';
    }

    return ''
      + '<div class="an-filter-row">'
      + '  <div class="filter-group" style="flex-wrap:wrap">' + testPills + '</div>'
      + '  <div class="filter-group">'
      + ['All', 'Physics', 'Mathematics'].map(function (s) {
          return '<button type="button" class="chip ' + (ui.scopeSubj === s ? "active" : "") + '" data-an-subj="' + s + '">' + s + '</button>';
        }).join("")
      + '  </div>'
      + '</div>'
      + loggerHtml
      + '<div class="an-kpi-grid">'
      + '  <div class="card an-kpi"><span>Score</span><strong class="tabular">' + (m.logged ? m.score : "—") + '<small> / ' + m.maxPossible + '</small></strong><div class="an-muted-xs">' + m.logged + '/' + m.total + ' logged</div></div>'
      + '  <div class="card an-kpi"><span>Accuracy</span><strong class="tabular">' + (m.attempted ? m.accuracy + "%" : "—") + '</strong><div class="an-muted-xs">' + m.correct + 'C · ' + m.wrong + 'W · ' + m.skipped + 'S</div></div>'
      + '  <div class="card an-kpi"><span>Time / Q</span><strong class="tabular">' + (m.avgTimeSec !== null ? m.avgTimeSec + "s" : "—") + '</strong><div class="an-muted-xs">' + (m.timeCount ? m.timeCount + ' timed Qs' : 'Log seconds to track') + '</div></div>'
      + '  <div class="card an-kpi an-kpi-accent"><span>Due Today (SR)</span><strong class="tabular">' + m.dueNow + '</strong><div class="an-muted-xs"><button type="button" class="an-link-btn" id="anStartDueRtBtn">Retest Due →</button></div></div>'
      + '</div>'
      + '<div class="an-two-col">'
      + '  <div class="card">'
      + '    <div class="an-card-head"><h2>Revise Today · Top 5 Weak Concepts</h2><button type="button" class="btn-xs" id="anOpenQuestionsBtn">All Qs →</button></div>'
      + reviseHtml
      + '  </div>'
      + '  <div class="card">'
      + '    <div class="an-card-head"><h2>Mistake Tags</h2><span class="an-muted-xs">Tap to filter</span></div>'
      + '    <div class="an-tag-grid">' + tagHtml + '</div>'
      + '    <div class="an-sr-box">'
      + '      <strong>Auto-shortening Spaced Repetition</strong>'
      + '      <p class="an-muted-xs" style="margin:3px 0 0">With <strong>' + daysToExam() + ' days</strong> until 23 Jan 2027, missed/guessed questions return after <strong>' + getActiveSrGaps().map(formatGapLabel).join(" → ") + '</strong>.</p>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="card" style="margin-top:14px">'
      + '  <div class="an-card-head"><h2>Weak Chapters (Ranked by Marks Lost)</h2><span class="an-muted-xs">Tap chapter to inspect</span></div>'
      + weakChHtml
      + '</div>'
      + '<div class="card" style="margin-top:14px">'
      + '  <div class="an-card-head"><h2>All Imported Tests (' + pack.tests.length + ')</h2><span class="an-muted-xs">No third-party student names stored</span></div>'
      + '  <div class="s26-table-scroll">'
      + '    <table class="s26-table">'
      + '      <thead><tr><th>Test</th><th>Syllabus</th><th>Logged</th><th>Score</th><th>Acc</th><th>Avg t/Q</th><th>Class Avg</th><th>Actions</th></tr></thead>'
      + '      <tbody>' + rows + '</tbody>'
      + '    </table>'
      + '  </div>'
      + '</div>';
  }

  function renderMatchTable(tbl) {
    if (!tbl || !Array.isArray(tbl.rows)) return "";
    return '<div class="s26-table-scroll" style="margin:8px 0">'
      + '<table class="s26-table">'
      + '<thead><tr>' + (tbl.headers || []).map(function (h) { return '<th>' + rich(h) + '</th>'; }).join("") + '</tr></thead>'
      + '<tbody>' + tbl.rows.map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + rich(c) + '</td>'; }).join("") + '</tr>';
        }).join("") + '</tbody>'
      + '</table></div>';
  }

  function renderQuestionCard(q) {
    var a = attempts[q.id] || {};
    var status = a.status || "unlogged";
    var statusLbl = status === "correct" ? "✓ Correct (+" + a.marks + ")"
      : status === "wrong" ? "✗ Wrong (" + a.marks + ")"
      : status === "partial" ? "◐ Partial (+" + a.marks + ")"
      : status === "skipped" ? "Skipped (0)"
      : "Not logged";
    var showSol = !ui.hideSolutions || !!ui.openSolIds[q.id];
    var isDue = !!(a.dueAt && a.dueAt <= Date.now());
    var optLetters = ["a", "b", "c", "d"];

    var optsHtml = "";
    if (Array.isArray(q.options) && q.options.length) {
      optsHtml = '<div class="an-opts">' + q.options.map(function (opt, idx) {
        var ltr = optLetters[idx];
        var isSel = q.qtype === "multi"
          ? String(a.myAns || "").indexOf(ltr) >= 0
          : a.myAns === ltr;
        var isKey = showSol && String(q.ans || "").toLowerCase().indexOf(ltr) >= 0;
        var cls = "an-opt";
        if (isSel) cls += " sel";
        if (showSol && isKey) cls += " is-key";
        if (showSol && isSel && !isKey) cls += " is-wrong";
        return '<button type="button" class="' + cls + '" data-an-pick="' + esc(q.id) + '" data-an-val="' + ltr + '">'
          + '<span class="an-opt-ltr">(' + ltr + ')</span>'
          + '<span class="an-opt-txt">' + rich(opt) + '</span>'
          + '</button>';
      }).join("") + '</div>';
    } else {
      optsHtml = '<div class="an-num-row">'
        + '<label class="an-muted-xs" for="anNum_' + esc(q.id) + '">My numerical answer:</label>'
        + '<input type="text" id="anNum_' + esc(q.id) + '" class="an-num-inp tabular" value="' + esc(a.myAns || "") + '" placeholder="e.g. 42" />'
        + '<button type="button" class="btn-xs" data-an-save-num="' + esc(q.id) + '">Save</button>'
        + '</div>';
    }

    var tagsHtml = MISTAKE_TAGS.map(function (tg) {
      var on = Array.isArray(a.tags) && a.tags.indexOf(tg.id) >= 0;
      return '<button type="button" class="an-mtag ' + (on ? "on" : "") + '" data-an-tag="' + esc(q.id) + '" data-an-tag-id="' + tg.id + '">' + esc(tg.label) + '</button>';
    }).join("");

    var histHtml = "";
    if (Array.isArray(a.history) && a.history.length >= 2) {
      var h0 = a.history[0];
      var hN = a.history[a.history.length - 1];
      histHtml = '<div class="an-hist-pill tabular">Attempt 1: <strong>' + esc(h0.ans || "skip") + '</strong> (' + h0.status + ') → Latest: <strong>' + esc(hN.ans || "skip") + '</strong> (' + hN.status + ')' + (a.history.length > 2 ? ' · ' + a.history.length + ' attempts' : '') + '</div>';
    }

    var solHtml = showSol
      ? '<div class="an-sol-box">'
        + '  <div class="an-sol-row"><strong>Official Key:</strong> <span class="an-key-badge">' + esc(q.ans) + '</span>'
        + (q.checkFlag ? ' <span class="an-check-badge">[CHECK] ' + esc(q.checkNote) + '</span>' : '')
        + (q.classStat ? ' <span class="an-muted-xs">· Class: ' + esc(q.classStat) + '</span>' : '')
        + '  </div>'
        + '  <div class="an-sol-sec"><strong>Step-by-step Solution:</strong> ' + rich(q.solution) + '</div>'
        + (q.theory ? '<div class="an-sol-sec"><strong>Theory &amp; Formulas:</strong> ' + rich(q.theory) + '</div>' : '')
        + (q.trap ? '<div class="an-sol-trap"><strong>Trap:</strong> ' + rich(q.trap) + '</div>' : '')
        + (q.fastestMethod ? '<div class="an-sol-fast"><strong>Fastest Method:</strong> ' + rich(q.fastestMethod) + '</div>' : '')
        + '</div>'
      : '<button type="button" class="btn-subtle" style="margin-top:8px" data-an-show-sol="' + esc(q.id) + '">Reveal Solution, Theory &amp; Trap →</button>';

    return '<article class="an-qcard status-' + status + '">'
      + '  <div class="an-qhead">'
      + '    <div class="an-qbadges">'
      + '      <span class="s26-qbadge-num">' + esc(q._test.id) + ' · Q' + q.num + '</span>'
      + '      <span class="subj-tag subj-' + esc(q.subject) + '">' + esc(q.subject) + '</span>'
      + '      <span class="s26-pill">' + esc(q.chapterId) + ' · ' + esc(q.chapter) + '</span>'
      + '      <span class="s26-pill">' + esc(q.difficulty || "medium") + '</span>'
      + (q.checkFlag ? '<span class="an-check-badge">[CHECK]</span>' : '')
      + (q.syllabus2027Flag ? '<span class="an-trim-badge" title="' + esc(q.syllabus2027Flag) + '">2027 Trimmed</span>' : '')
      + (isDue ? '<span class="an-due-badge">SR Due</span>' : (a.dueAt ? '<span class="s26-pill">SR ' + formatDue(a.dueAt) + '</span>' : ''))
      + '    </div>'
      + '    <span class="an-status-pill st-' + status + '">' + esc(statusLbl) + '</span>'
      + '  </div>'
      + '  <div class="an-concept-line">Concept: <strong>' + esc(q.concept || q.topic) + '</strong>' + (q.syllabus2027Flag ? ' · <span class="an-muted-xs">' + esc(q.syllabus2027Flag) + '</span>' : '') + '</div>'
      + '  <div class="an-prompt">' + rich(q.prompt) + '</div>'
      + (q.diagramSvg ? '<div class="an-diagram">' + q.diagramSvg + '</div>' : '')
      + (q.table ? renderMatchTable(q.table) : '')
      + optsHtml
      + '  <div class="an-qcontrols">'
      + '    <div class="an-mtag-row">' + tagsHtml + '</div>'
      + '    <div class="an-time-row">'
      + '      <label class="an-muted-xs">Time (s):</label>'
      + '      <input type="number" min="0" class="an-time-inp tabular" data-an-time="' + esc(q.id) + '" value="' + (a.timeSec !== null && a.timeSec !== undefined ? a.timeSec : "") + '" placeholder="sec" />'
      + '      <button type="button" class="btn-xs" data-an-skip="' + esc(q.id) + '">Skip</button>'
      + '      <button type="button" class="btn-xs" data-an-clear="' + esc(q.id) + '">Clear</button>'
      + '    </div>'
      + '  </div>'
      + histHtml
      + solHtml
      + '</article>';
  }

  function renderQuestionsView() {
    var chs = uniqueChapters();
    var filtered = getFilteredQuestions();
    var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (ui.qPage > totalPages) ui.qPage = totalPages;
    var start = (ui.qPage - 1) * PAGE_SIZE;
    var slice = filtered.slice(start, start + PAGE_SIZE);

    var chOpts = '<option value="All">All Chapters</option>' + chs.map(function (c) {
      return '<option value="' + esc(c.id) + '" ' + (ui.qChapter === c.id ? "selected" : "") + '>' + esc(c.id + " · " + c.name + " (" + c.count + ")") + '</option>';
    }).join("");

    var testOpts = '<option value="all">All Tests</option><option value="jee_main" ' + (ui.scopeTest === "jee_main" ? "selected" : "") + '>JEE Main (T1–T7)</option>'
      + pack.tests.map(function (t) {
        return '<option value="' + esc(t.id) + '" ' + (ui.scopeTest === t.id ? "selected" : "") + '>' + esc(t.id + " · " + (t.date || "")) + '</option>';
      }).join("");

    var pager = totalPages > 1
      ? '<div class="an-pager">'
        + '<button type="button" class="btn-xs" id="anPrevPg" ' + (ui.qPage <= 1 ? "disabled" : "") + '>← Prev</button>'
        + '<span class="tabular an-muted-xs">Page ' + ui.qPage + ' / ' + totalPages + ' (' + filtered.length + ' Qs)</span>'
        + '<button type="button" class="btn-xs" id="anNextPg" ' + (ui.qPage >= totalPages ? "disabled" : "") + '>Next →</button>'
        + '</div>'
      : '';

    return ''
      + '<div class="card an-qfilters">'
      + '  <select id="anSelTest" class="toc-select" aria-label="Filter by test">' + testOpts + '</select>'
      + '  <select id="anSelSubj" class="toc-select" aria-label="Filter by subject">'
      + ['All', 'Physics', 'Mathematics'].map(function (s) { return '<option value="' + s + '" ' + (ui.scopeSubj === s ? "selected" : "") + '>' + s + '</option>'; }).join("")
      + '  </select>'
      + '  <select id="anSelCh" class="toc-select" style="max-width:220px" aria-label="Filter by chapter">' + chOpts + '</select>'
      + '  <select id="anSelStatus" class="toc-select" aria-label="Filter by status">'
      + [['all','All status'],['wrong','Wrong / Partial'],['skipped','Skipped'],['correct','Correct'],['unlogged','Unlogged'],['due','Due SR'],['tagged','Has Tag'],['check','[CHECK] Flagged'],['trimmed','2027 Trimmed']].map(function (p) {
          return '<option value="' + p[0] + '" ' + (ui.qStatus === p[0] ? "selected" : "") + '>' + p[1] + '</option>';
        }).join("")
      + '  </select>'
      + '  <select id="anSelTag" class="toc-select" aria-label="Filter by mistake tag">'
      + '    <option value="all">All Tags</option>'
      + MISTAKE_TAGS.map(function (tg) { return '<option value="' + tg.id + '" ' + (ui.qTag === tg.id ? "selected" : "") + '>' + tg.label + '</option>'; }).join("")
      + '  </select>'
      + '  <input type="search" id="anQSearch" class="s26-fsearch" style="min-width:150px;padding:6px 10px" placeholder="Search concept, formula…" value="' + esc(ui.qSearch) + '" />'
      + '  <button type="button" class="btn-xs ' + (ui.hideSolutions ? "active" : "") + '" id="anHideSolBtn">' + (ui.hideSolutions ? "Solutions Hidden" : "Hide Solutions") + '</button>'
      + '</div>'
      + pager
      + '<div class="an-qlist">'
      + (slice.length ? slice.map(renderQuestionCard).join("") : '<div class="card empty-state">No questions match these filters.</div>')
      + '</div>'
      + pager;
  }

  function renderRetestView() {
    // 1. Active retest runner (solutions strictly hidden!)
    if (ui.activeRt) {
      var rt = ui.activeRt;
      var qId = rt.qIds[rt.cur];
      var q = qIndex[qId];
      var curAns = rt.ans[qId] || "";
      var optLetters = ["a", "b", "c", "d"];
      var answeredCnt = 0;
      for (var k = 0; k < rt.qIds.length; k++) if (rt.ans[rt.qIds[k]]) answeredCnt++;
      var leftSec = rt.timed ? Math.max(0, Math.round((rt.endAt - Date.now()) / 1000)) : null;

      var inputHtml = "";
      if (Array.isArray(q.options) && q.options.length) {
        inputHtml = '<div class="an-opts">' + q.options.map(function (opt, idx) {
          var ltr = optLetters[idx];
          var isSel = q.qtype === "multi" ? curAns.indexOf(ltr) >= 0 : curAns === ltr;
          return '<button type="button" class="an-opt ' + (isSel ? "sel" : "") + '" data-rt-pick="' + ltr + '">'
            + '<span class="an-opt-ltr">(' + ltr + ')</span>'
            + '<span class="an-opt-txt">' + rich(opt) + '</span>'
            + '</button>';
        }).join("") + '</div>';
      } else {
        inputHtml = '<div class="an-num-row">'
          + '<label class="an-muted-xs">Numerical Answer:</label>'
          + '<input type="text" id="anRtNumInp" class="an-num-inp tabular" value="' + esc(curAns) + '" placeholder="Type answer" />'
          + '</div>';
      }

      var palette = rt.qIds.map(function (id, idx) {
        var cls = "an-rt-dot" + (idx === rt.cur ? " cur" : "") + (rt.ans[id] ? " done" : "");
        return '<button type="button" class="' + cls + '" data-rt-jump="' + idx + '">' + (idx + 1) + '</button>';
      }).join("");

      return ''
        + '<div class="an-rt-bar">'
        + '  <div><strong>' + esc(rt.title) + '</strong> <span class="an-muted-xs tabular">· ' + answeredCnt + '/' + rt.qIds.length + ' answered</span></div>'
        + '  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
        + (rt.timed ? '<span class="an-rt-timer tabular" id="anRtTimer">' + formatDuration(leftSec) + '</span>' : '<span class="s26-pill">Untimed</span>')
        + '    <button type="button" class="btn-primary" id="anRtSubmitBtn">Submit &amp; Compare</button>'
        + '    <button type="button" class="btn-xs" id="anRtQuitBtn">Cancel</button>'
        + '  </div>'
        + '</div>'
        + '<div class="an-rt-palette">' + palette + '</div>'
        + '<article class="an-qcard">'
        + '  <div class="an-qhead">'
        + '    <div class="an-qbadges">'
        + '      <span class="s26-qbadge-num">Q' + (rt.cur + 1) + ' / ' + rt.qIds.length + '</span>'
        + '      <span class="s26-pill">' + esc(q._test.id + " · Q" + q.num) + '</span>'
        + '      <span class="subj-tag subj-' + esc(q.subject) + '">' + esc(q.subject) + '</span>'
        + '      <span class="s26-pill">' + esc(q.qtype.toUpperCase()) + '</span>'
        + '    </div>'
        + '    <span class="an-muted-xs">Solutions hidden until submit</span>'
        + '  </div>'
        + '  <div class="an-prompt">' + rich(q.prompt) + '</div>'
        + (q.diagramSvg ? '<div class="an-diagram">' + q.diagramSvg + '</div>' : '')
        + (q.table ? renderMatchTable(q.table) : '')
        + inputHtml
        + '  <div class="an-rt-nav">'
        + '    <button type="button" class="btn-subtle" id="anRtPrevBtn" ' + (rt.cur <= 0 ? "disabled" : "") + '>← Previous</button>'
        + '    <button type="button" class="btn-xs" id="anRtClearQBtn">Clear Response</button>'
        + '    <button type="button" class="btn-primary" id="anRtNextBtn" ' + (rt.cur >= rt.qIds.length - 1 ? "disabled" : "") + '>Next →</button>'
        + '  </div>'
        + '</article>';
    }

    // 2. Post-submit comparison report
    var reportHtml = "";
    if (ui.lastRtReport) {
      var r = ui.lastRtReport;
      var delta = r.newScore - r.oldScore;
      var deltaStr = (delta >= 0 ? "+" : "") + delta;
      var compRows = r.items.map(function (it) {
        var q = qIndex[it.qId];
        if (!q) return "";
        var a = attempts[it.qId] || {};
        return '<tr>'
          + '<td><strong>' + esc(q._test.id + ' Q' + q.num) + '</strong><div class="an-muted-xs">' + esc(q.chapter) + '</div></td>'
          + '<td class="tabular">' + esc(it.oldAns || "—") + ' <span class="an-status-mini st-' + it.oldStatus + '">' + it.oldStatus + '</span>' + (it.oldTimeSec !== null ? ' · ' + it.oldTimeSec + 's' : '') + '</td>'
          + '<td class="tabular">' + esc(it.newAns || "skip") + ' <span class="an-status-mini st-' + it.newStatus + '">' + it.newStatus + '</span> · ' + it.newTimeSec + 's</td>'
          + '<td class="tabular"><strong>' + esc(q.ans) + '</strong>' + (q.checkFlag ? ' [CHECK]' : '') + '</td>'
          + '<td class="an-muted-xs">' + (a.dueAt ? formatDue(a.dueAt) : 'Graduated ✓') + '</td>'
          + '<td><button type="button" class="btn-xs" data-an-inspect-q="' + esc(it.qId) + '">Solution</button></td>'
          + '</tr>';
      }).join("");
      reportHtml = ''
        + '<div class="card an-report-card">'
        + '  <div class="an-card-head"><h2>Retest Comparison — ' + esc(r.title) + '</h2><button type="button" class="btn-xs" id="anCloseReportBtn">Dismiss</button></div>'
        + '  <div class="an-kpi-grid" style="margin-bottom:12px">'
        + '    <div class="card an-kpi"><span>Old → New Score</span><strong class="tabular">' + r.oldScore + ' → ' + r.newScore + '</strong><div class="an-muted-xs">Delta: <b>' + deltaStr + '</b> / ' + r.maxMarks + '</div></div>'
        + '    <div class="card an-kpi"><span>Fixed ✓</span><strong class="tabular" style="color:var(--ok)">' + r.fixed + '</strong><div class="an-muted-xs">Previously missed</div></div>'
        + '    <div class="card an-kpi"><span>Still Wrong</span><strong class="tabular" style="color:var(--bad)">' + r.stillWrong + '</strong><div class="an-muted-xs">Scheduled next SR</div></div>'
        + '    <div class="card an-kpi"><span>Regressed</span><strong class="tabular" style="color:var(--warn)">' + r.regressed + '</strong><div class="an-muted-xs">Elapsed: ' + formatDuration(r.elapsedSec) + '</div></div>'
        + '  </div>'
        + '  <div class="s26-table-scroll">'
        + '    <table class="s26-table"><thead><tr><th>Question</th><th>Old Attempt</th><th>New Attempt</th><th>Key</th><th>Next SR</th><th></th></tr></thead><tbody>' + compRows + '</tbody></table>'
        + '  </div>'
        + '</div>';
    }

    // 3. Retest builder + history
    var pool = buildRetestPool();
    var chs = uniqueChapters();
    var histHtml = retests.length
      ? '<div class="s26-table-scroll"><table class="s26-table"><thead><tr><th>Date</th><th>Retest</th><th>Score (Old → New)</th><th>Fixed / Wrong</th><th>Time</th><th></th></tr></thead><tbody>'
        + retests.map(function (r, idx) {
            return '<tr>'
              + '<td class="tabular">' + new Date(r.ts).toLocaleDateString() + '</td>'
              + '<td><strong>' + esc(r.title) + '</strong></td>'
              + '<td class="tabular">' + r.oldScore + ' → <strong>' + r.newScore + '</strong> / ' + r.maxMarks + '</td>'
              + '<td class="tabular">' + r.fixed + ' fixed · ' + r.stillWrong + ' wrong</td>'
              + '<td class="tabular">' + formatDuration(r.elapsedSec) + '</td>'
              + '<td><button type="button" class="btn-xs" data-an-view-rt="' + idx + '">Compare</button></td>'
              + '</tr>';
          }).join("")
        + '</tbody></table></div>'
      : '<p class="an-muted" style="margin:6px 0">No retests completed yet.</p>';

    return reportHtml
      + '<div class="card">'
      + '  <div class="an-card-head"><h2>Build a Retest</h2><span class="s26-pill">' + pool.length + ' matching Qs</span></div>'
      + '  <div class="an-builder-grid">'
      + '    <label class="an-field"><span>Question Pool</span>'
      + '      <select id="anRtPool" class="toc-select">'
      + [['missed','Wrong + Guessed + Skipped + Slow'],['due','Due Today (Spaced Repetition)'],['wrong','Wrong / Partial Only'],['guess','Tagged as Guess'],['skipped','Skipped Only'],['slow','Slow (≥ ' + settings.slowThresholdSec + 's or Time tag)'],['all','All Questions in Scope']].map(function (p) {
          return '<option value="' + p[0] + '" ' + (ui.rtPool === p[0] ? "selected" : "") + '>' + p[1] + '</option>';
        }).join("")
      + '      </select></label>'
      + '    <label class="an-field"><span>Scope Mode</span>'
      + '      <select id="anRtScopeType" class="toc-select">'
      + '        <option value="mixed" ' + (ui.rtScopeType === "mixed" ? "selected" : "") + '>Mixed (all tests &amp; chapters)</option>'
      + '        <option value="chapter" ' + (ui.rtScopeType === "chapter" ? "selected" : "") + '>By Chapter</option>'
      + '        <option value="test" ' + (ui.rtScopeType === "test" ? "selected" : "") + '>By Single Test</option>'
      + '      </select></label>'
      + (ui.rtScopeType === "chapter"
        ? '<label class="an-field"><span>Chapter</span><select id="anRtChapter" class="toc-select"><option value="All">All Chapters</option>'
          + chs.map(function (c) { return '<option value="' + esc(c.id) + '" ' + (ui.rtChapter === c.id ? "selected" : "") + '>' + esc(c.id + " · " + c.name) + '</option>'; }).join("")
          + '</select></label>'
        : ui.rtScopeType === "test"
        ? '<label class="an-field"><span>Test</span><select id="anRtTestId" class="toc-select"><option value="all">All Tests</option>'
          + pack.tests.map(function (t) { return '<option value="' + esc(t.id) + '" ' + (ui.rtTestId === t.id ? "selected" : "") + '>' + esc(t.id + " · " + t.shortTitle) + '</option>'; }).join("")
          + '</select></label>'
        : '')
      + '    <label class="an-field"><span>Max Questions</span>'
      + '      <select id="anRtLimit" class="toc-select">'
      + [5, 10, 15, 20, 25, 50, 0].map(function (n) {
          return '<option value="' + n + '" ' + (ui.rtLimit === n ? "selected" : "") + '>' + (n === 0 ? "All Matching" : n + " Qs") + '</option>';
        }).join("")
      + '      </select></label>'
      + '    <label class="an-field"><span>Minutes / Q (if timed)</span>'
      + '      <input type="number" step="0.5" min="0.5" max="10" id="anRtMinPerQ" class="an-num-inp tabular" value="' + ui.rtMinPerQ + '" /></label>'
      + '    <label class="an-field an-check-field">'
      + '      <input type="checkbox" id="anRtTimed" ' + (ui.rtTimed ? "checked" : "") + ' />'
      + '      <span>Timed test (solutions hidden until submit)</span></label>'
      + '  </div>'
      + '  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px">'
      + '    <button type="button" class="btn-primary" id="anRtStartBtn">Start Retest (' + Math.min(pool.length, ui.rtLimit || pool.length) + ' Qs) →</button>'
      + '    <span class="an-muted-xs">Active SR schedule: <strong>' + getActiveSrGaps().map(formatGapLabel).join(" → ") + '</strong> (' + daysToExam() + ' days to 23 Jan 2027)</span>'
      + '  </div>'
      + '</div>'
      + '<div class="card" style="margin-top:14px">'
      + '  <div class="an-card-head"><h2>Retest History</h2><span class="an-muted-xs">' + retests.length + ' completed</span></div>'
      + histHtml
      + '</div>';
  }

  function renderBackupView() {
    var loggedCount = 0;
    for (var k in attempts) if (attempts[k] && attempts[k].status) loggedCount++;
    return ''
      + '<div class="an-two-col">'
      + '  <div class="card">'
      + '    <h2>1. Private Test Pack (IndexedDB)</h2>'
      + '    <p class="an-muted">Currently stored locally: <strong>' + pack.tests.length + ' tests · ' + allQuestions.length + ' questions</strong>. Re-importing replaces the pack without erasing your logged attempts or mistake tags.</p>'
      + '    <div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '      <label class="btn-primary an-file-btn">Replace / Import Pack JSON<input type="file" id="anPackFileInp" accept=".json,application/json" hidden /></label>'
      + '    </div>'
      + '  </div>'
      + '  <div class="card">'
      + '    <h2>2. Progress Backup (Attempts, Tags &amp; SR)</h2>'
      + '    <p class="an-muted"><strong>' + loggedCount + '</strong> logged answers · <strong>' + retests.length + '</strong> completed retests. Export a tiny backup JSON regularly to keep progress safe across devices.</p>'
      + '    <div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '      <button type="button" class="btn-primary" id="anExportBackupBtn">Export Progress Backup</button>'
      + '      <label class="btn-subtle an-file-btn">Import Progress Backup<input type="file" id="anBackupInp" accept=".json,application/json" hidden /></label>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="card" style="margin-top:14px">'
      + '  <h2>Settings &amp; Local Storage</h2>'
      + '  <div class="an-builder-grid" style="margin-top:8px">'
      + '    <label class="an-field"><span>Slow-question threshold (seconds)</span>'
      + '      <input type="number" min="15" max="600" id="anSlowSecInp" class="an-num-inp tabular" value="' + settings.slowThresholdSec + '" /></label>'
      + '    <label class="an-field"><span>Target Exam Date (compresses SR gaps)</span>'
      + '      <input type="date" id="anExamDateInp" class="an-num-inp tabular" value="' + esc(settings.examDate) + '" /></label>'
      + '  </div>'
      + '  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px">'
      + '    <button type="button" class="btn-subtle" id="anSaveSettingsBtn">Save Settings</button>'
      + '    <button type="button" class="btn-xs an-danger-btn" id="anClearAllBtn">Erase Local Private Data</button>'
      + '  </div>'
      + '</div>';
  }

  function bindImportInputs(view) {
    var pf = document.getElementById("anPackFileInp");
    if (pf) pf.addEventListener("change", function (e) { importPackFile(e.target.files[0]); });
    var bf = document.getElementById("anBackupInp");
    if (bf) bf.addEventListener("change", function (e) { importProgressBackup(e.target.files[0]); });
    var dz = document.getElementById("anDropZone");
    if (dz) {
      dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("drag"); });
      dz.addEventListener("dragleave", function () { dz.classList.remove("drag"); });
      dz.addEventListener("drop", function (e) {
        e.preventDefault();
        dz.classList.remove("drag");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          importPackFile(e.dataTransfer.files[0]);
        }
      });
    }
  }

  function bindEvents(view) {
    bindImportInputs(view);
    view.querySelectorAll("[data-an-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        ui.subTab = b.getAttribute("data-an-tab");
        render();
      });
    });

    if (ui.subTab === "overview") {
      view.querySelectorAll("[data-an-scope]").forEach(function (b) {
        b.addEventListener("click", function () { ui.scopeTest = b.getAttribute("data-an-scope"); render(); });
      });
      view.querySelectorAll("[data-an-subj]").forEach(function (b) {
        b.addEventListener("click", function () { ui.scopeSubj = b.getAttribute("data-an-subj"); render(); });
      });
      view.querySelectorAll("[data-an-open-test]").forEach(function (b) {
        b.addEventListener("click", function () {
          ui.scopeTest = b.getAttribute("data-an-open-test");
          ui.qChapter = "All"; ui.qStatus = "all"; ui.qTag = "all"; ui.qPage = 1;
          ui.subTab = "questions";
          render();
        });
      });
      view.querySelectorAll("[data-an-log-test]").forEach(function (b) {
        b.addEventListener("click", function () {
          ui.loggerTestId = b.getAttribute("data-an-log-test");
          ui.loggerOpen = true;
          render();
        });
      });
      var cl = document.getElementById("anCloseLogger");
      if (cl) cl.addEventListener("click", function () { ui.loggerOpen = false; render(); });
      var ab = document.getElementById("anApplyBulkBtn");
      if (ab) ab.addEventListener("click", function () {
        applyBulkLog(ui.loggerTestId, (document.getElementById("anBulkLogTxt") || {}).value || "");
      });
      var oq = document.getElementById("anOpenQuestionsBtn");
      if (oq) oq.addEventListener("click", function () { ui.subTab = "questions"; render(); });
      var sd = document.getElementById("anStartDueRtBtn");
      if (sd) sd.addEventListener("click", function () {
        ui.rtPool = "due"; ui.rtScopeType = "mixed"; ui.rtCustomConcept = "";
        startRetest("SR Due Today");
      });
      view.querySelectorAll("[data-an-retest-concept]").forEach(function (b) {
        b.addEventListener("click", function () {
          var ck = b.getAttribute("data-an-retest-concept");
          var lbl = b.getAttribute("data-an-retest-label");
          var ids = allQuestions.filter(function (q) {
            return (q.chapterId + "::" + (q.concept || q.topic || q.chapter)) === ck;
          }).map(function (q) { return q.id; });
          startRetest("Concept: " + lbl, ids);
        });
      });
      view.querySelectorAll("[data-an-jump-ch]").forEach(function (b) {
        b.addEventListener("click", function () {
          ui.qChapter = b.getAttribute("data-an-jump-ch");
          ui.qStatus = "all"; ui.qTag = "all"; ui.qPage = 1;
          ui.subTab = "questions";
          render();
        });
      });
      view.querySelectorAll("[data-an-jump-tag]").forEach(function (b) {
        b.addEventListener("click", function () {
          ui.qTag = b.getAttribute("data-an-jump-tag");
          ui.qStatus = "all"; ui.qChapter = "All"; ui.qPage = 1;
          ui.subTab = "questions";
          render();
        });
      });
    } else if (ui.subTab === "questions") {
      var st = document.getElementById("anSelTest");
      if (st) st.addEventListener("change", function () { ui.scopeTest = st.value; ui.qPage = 1; render(); });
      var ss = document.getElementById("anSelSubj");
      if (ss) ss.addEventListener("change", function () { ui.scopeSubj = ss.value; ui.qPage = 1; render(); });
      var sc = document.getElementById("anSelCh");
      if (sc) sc.addEventListener("change", function () { ui.qChapter = sc.value; ui.qPage = 1; render(); });
      var sst = document.getElementById("anSelStatus");
      if (sst) sst.addEventListener("change", function () { ui.qStatus = sst.value; ui.qPage = 1; render(); });
      var stg = document.getElementById("anSelTag");
      if (stg) stg.addEventListener("change", function () { ui.qTag = stg.value; ui.qPage = 1; render(); });
      var sq = document.getElementById("anQSearch");
      if (sq) sq.addEventListener("input", function () {
        ui.qSearch = sq.value; ui.qPage = 1;
        var pos = sq.selectionStart;
        render();
        var nq = document.getElementById("anQSearch");
        if (nq) { nq.focus(); try { nq.setSelectionRange(pos, pos); } catch (e) {} }
      });
      var hs = document.getElementById("anHideSolBtn");
      if (hs) hs.addEventListener("click", function () {
        ui.hideSolutions = !ui.hideSolutions;
        if (!ui.hideSolutions) ui.openSolIds = {};
        render();
      });
      var pv = document.getElementById("anPrevPg");
      if (pv) pv.addEventListener("click", function () { if (ui.qPage > 1) { ui.qPage--; render(); window.scrollTo(0, 0); } });
      var nx = document.getElementById("anNextPg");
      if (nx) nx.addEventListener("click", function () { ui.qPage++; render(); window.scrollTo(0, 0); });

      view.querySelectorAll("[data-an-pick]").forEach(function (b) {
        b.addEventListener("click", function () {
          var q = qIndex[b.getAttribute("data-an-pick")];
          var val = b.getAttribute("data-an-val");
          if (!q) return;
          if (q.qtype === "multi") {
            var cur = String((attempts[q.id] && attempts[q.id].myAns) || "");
            val = cur.indexOf(val) >= 0 ? cur.replace(val, "") : (cur + val);
          }
          recordAttempt(q, val).then(render);
        });
      });
      view.querySelectorAll("[data-an-save-num]").forEach(function (b) {
        b.addEventListener("click", function () {
          var qId = b.getAttribute("data-an-save-num");
          var inp = document.getElementById("anNum_" + qId);
          if (qIndex[qId] && inp) recordAttempt(qIndex[qId], inp.value).then(render);
        });
      });
      view.querySelectorAll("[data-an-skip]").forEach(function (b) {
        b.addEventListener("click", function () {
          var q = qIndex[b.getAttribute("data-an-skip")];
          if (q) recordAttempt(q, "skip").then(render);
        });
      });
      view.querySelectorAll("[data-an-clear]").forEach(function (b) {
        b.addEventListener("click", function () {
          clearAttempt(b.getAttribute("data-an-clear")).then(render);
        });
      });
      view.querySelectorAll("[data-an-time]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var qId = inp.getAttribute("data-an-time");
          var q = qIndex[qId];
          if (!q) return;
          var prev = attempts[qId] || { qId: qId, testId: q._test.id, myAns: "", status: "", marks: 0, tags: [], notes: "", srStage: 0, dueAt: null, history: [] };
          prev.timeSec = inp.value === "" ? null : Math.max(0, Math.round(Number(inp.value) || 0));
          prev.updatedAt = Date.now();
          saveAttempt(prev);
          toast("Saved time: " + (prev.timeSec === null ? "cleared" : prev.timeSec + "s"));
        });
      });
      view.querySelectorAll("[data-an-tag]").forEach(function (b) {
        b.addEventListener("click", function () {
          var q = qIndex[b.getAttribute("data-an-tag")];
          if (q) toggleTag(q, b.getAttribute("data-an-tag-id")).then(render);
        });
      });
      view.querySelectorAll("[data-an-show-sol]").forEach(function (b) {
        b.addEventListener("click", function () {
          ui.openSolIds[b.getAttribute("data-an-show-sol")] = true;
          render();
        });
      });
    } else if (ui.subTab === "retest") {
      if (ui.activeRt) {
        var rt = ui.activeRt;
        var qId = rt.qIds[rt.cur];
        var q = qIndex[qId];
        view.querySelectorAll("[data-rt-pick]").forEach(function (b) {
          b.addEventListener("click", function () {
            var val = b.getAttribute("data-rt-pick");
            if (q.qtype === "multi") {
              var cur = String(rt.ans[qId] || "");
              rt.ans[qId] = normalizeAns(q, cur.indexOf(val) >= 0 ? cur.replace(val, "") : (cur + val));
            } else {
              rt.ans[qId] = val;
            }
            render();
          });
        });
        var ni = document.getElementById("anRtNumInp");
        if (ni) ni.addEventListener("input", function () { rt.ans[qId] = ni.value; });
        view.querySelectorAll("[data-rt-jump]").forEach(function (b) {
          b.addEventListener("click", function () {
            flushRtQuestionTime();
            rt.cur = Number(b.getAttribute("data-rt-jump")) || 0;
            render();
          });
        });
        var rp = document.getElementById("anRtPrevBtn");
        if (rp) rp.addEventListener("click", function () { if (rt.cur > 0) { flushRtQuestionTime(); rt.cur--; render(); } });
        var rn = document.getElementById("anRtNextBtn");
        if (rn) rn.addEventListener("click", function () { if (rt.cur < rt.qIds.length - 1) { flushRtQuestionTime(); rt.cur++; render(); } });
        var rc = document.getElementById("anRtClearQBtn");
        if (rc) rc.addEventListener("click", function () { delete rt.ans[qId]; render(); });
        var rsub = document.getElementById("anRtSubmitBtn");
        if (rsub) rsub.addEventListener("click", submitRetest);
        var rq = document.getElementById("anRtQuitBtn");
        if (rq) rq.addEventListener("click", function () {
          stopRtTimer(); ui.activeRt = null; render();
        });
      } else {
        var rpl = document.getElementById("anRtPool");
        if (rpl) rpl.addEventListener("change", function () { ui.rtPool = rpl.value; ui.rtCustomConcept = ""; render(); });
        var rst = document.getElementById("anRtScopeType");
        if (rst) rst.addEventListener("change", function () { ui.rtScopeType = rst.value; ui.rtCustomConcept = ""; render(); });
        var rch = document.getElementById("anRtChapter");
        if (rch) rch.addEventListener("change", function () { ui.rtChapter = rch.value; render(); });
        var rtid = document.getElementById("anRtTestId");
        if (rtid) rtid.addEventListener("change", function () { ui.rtTestId = rtid.value; render(); });
        var rlim = document.getElementById("anRtLimit");
        if (rlim) rlim.addEventListener("change", function () { ui.rtLimit = Number(rlim.value); render(); });
        var rmpq = document.getElementById("anRtMinPerQ");
        if (rmpq) rmpq.addEventListener("change", function () { ui.rtMinPerQ = Math.max(0.5, Number(rmpq.value) || 2); });
        var rtm = document.getElementById("anRtTimed");
        if (rtm) rtm.addEventListener("change", function () { ui.rtTimed = rtm.checked; render(); });
        var rgo = document.getElementById("anRtStartBtn");
        if (rgo) rgo.addEventListener("click", function () { startRetest(); });
        var cr = document.getElementById("anCloseReportBtn");
        if (cr) cr.addEventListener("click", function () { ui.lastRtReport = null; render(); });
        view.querySelectorAll("[data-an-view-rt]").forEach(function (b) {
          b.addEventListener("click", function () {
            ui.lastRtReport = retests[Number(b.getAttribute("data-an-view-rt"))] || null;
            render();
            window.scrollTo(0, 0);
          });
        });
        view.querySelectorAll("[data-an-inspect-q]").forEach(function (b) {
          b.addEventListener("click", function () {
            var qId = b.getAttribute("data-an-inspect-q");
            var q = qIndex[qId];
            if (!q) return;
            ui.scopeTest = q._test.id;
            ui.qChapter = "All"; ui.qStatus = "all"; ui.qTag = "all";
            ui.qSearch = q.id;
            ui.hideSolutions = false; ui.openSolIds[qId] = true;
            ui.qPage = 1; ui.subTab = "questions";
            render();
          });
        });
      }
    } else if (ui.subTab === "backup") {
      var exp = document.getElementById("anExportBackupBtn");
      if (exp) exp.addEventListener("click", exportProgressBackup);
      var ssBtn = document.getElementById("anSaveSettingsBtn");
      if (ssBtn) ssBtn.addEventListener("click", function () {
        var slow = Number((document.getElementById("anSlowSecInp") || {}).value) || 120;
        var dt = (document.getElementById("anExamDateInp") || {}).value || "2027-01-23";
        settings.slowThresholdSec = Math.max(15, slow);
        settings.examDate = dt;
        saveSettings().then(function () { toast("Settings saved!"); render(); });
      });
      var clr = document.getElementById("anClearAllBtn");
      if (clr) clr.addEventListener("click", function () {
        if (!clr.dataset.armed) {
          clr.dataset.armed = "1";
          clr.textContent = "Tap again to confirm erase";
          return;
        }
        Promise.all([idbClear("kv"), idbClear("attempts")]).then(function () {
          pack = null; qIndex = {}; allQuestions = []; attempts = {}; retests = [];
          ui.activeRt = null; ui.lastRtReport = null;
          toast("Local private analysis data erased.");
          render();
        });
      });
    }
  }

  function render() {
    var view = document.getElementById("view-analysis");
    if (!view) return;
    if (!loaded) {
      view.innerHTML = '<div class="page-wrap an-wrap"><div class="card" style="padding:20px">Loading local IndexedDB…</div></div>';
      ensureLoaded().then(render);
      return;
    }
    if (!pack || !Array.isArray(pack.tests) || !pack.tests.length) {
      renderEmptyOnboarding(view);
      return;
    }
    var body = ui.subTab === "overview" ? renderOverview()
      : ui.subTab === "questions" ? renderQuestionsView()
      : ui.subTab === "retest" ? renderRetestView()
      : renderBackupView();

    view.innerHTML = '<div class="page-wrap an-wrap">' + renderHeader() + body + '</div>';
    bindEvents(view);
  }

  window.JEE_ANALYSIS_APP = { render: render };
})();
