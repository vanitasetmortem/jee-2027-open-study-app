/* JEE Main 2027 Studio Lab Engine — Original Clean-Room Implementation
 * Theme-adaptive HiDPI HTML5 Canvas simulation engine with live formula
 * substitution, JEE exam presets, direct pointer manipulation, and exam traps.
 */
(() => {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHtml = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (ch) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
    ));

  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;
  const G_ACC = 9.8;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmtNum = (v, d = 2) => {
    if (!Number.isFinite(v)) return "∞";
    const abs = Math.abs(v);
    if (abs >= 1e5 || (abs > 0 && abs < 1e-3)) return v.toExponential(2);
    return Number(v.toFixed(d)).toString();
  };

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function palette() {
    if (isDark()) {
      return {
        dark: true,
        bg: "#151821",
        bgAlt: "#1c202c",
        grid: "rgba(226,232,240,0.08)",
        axis: "rgba(226,232,240,0.38)",
        ink: "#edf1f7",
        muted: "#94a3b8",
        soft: "rgba(226,232,240,0.16)",
        primary: "#38bdf8",   // cyan-blue
        accent: "#f59e0b",    // amber
        warm: "#fb923c",      // orange
        teal: "#2dd4bf",
        green: "#4ade80",
        rose: "#fb7185",
        violet: "#a78bfa",
        blue: "#60a5fa",
        red: "#f87171",
        fillSoft: "rgba(56,189,248,0.14)",
        fillWarm: "rgba(245,158,11,0.14)",
        fillRose: "rgba(251,113,133,0.14)",
        fillGreen: "rgba(74,222,128,0.14)",
        badgeBg: "rgba(15,23,42,0.78)",
      };
    }
    return {
      dark: false,
      bg: "#fbf8f3",
      bgAlt: "#f3eee6",
      grid: "rgba(44,36,28,0.08)",
      axis: "rgba(44,36,28,0.44)",
      ink: "#1f1b16",
      muted: "#6b6156",
      soft: "rgba(44,36,28,0.14)",
      primary: "#0284c7",     // ocean blue
      accent: "#b45309",      // warm ochre-amber
      warm: "#c8643a",        // terracotta (matches app accent)
      teal: "#0f766e",
      green: "#15803d",
      rose: "#be123c",
      violet: "#6d28d9",
      blue: "#1d4ed8",
      red: "#b91c1c",
      fillSoft: "rgba(2,132,199,0.12)",
      fillWarm: "rgba(180,83,9,0.11)",
      fillRose: "rgba(190,18,60,0.10)",
      fillGreen: "rgba(21,128,61,0.11)",
      badgeBg: "rgba(255,252,247,0.88)",
    };
  }

  function nmToRgb(nm, alpha = 1) {
    let r = 0, g = 0, b = 0;
    if (nm < 380) { r = 0.55; b = 0.95; }
    else if (nm < 440) { r = (440 - nm) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
    else if (nm <= 780) { r = 1; }
    else { r = 0.5; g = 0.1; b = 0.1; }
    const R = Math.round(r * 235), G = Math.round(g * 225), B = Math.round(b * 235);
    return alpha < 1 ? `rgba(${R},${G},${B},${alpha})` : `rgb(${R},${G},${B})`;
  }

  // ---- Core Canvas Drawing Helpers ----
  const draw = {
    clear(ctx, w, h, P) {
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, w, h);
    },
    line(ctx, x1, y1, x2, y2, color, width = 2, dash = null) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    },
    arrow(ctx, x1, y1, x2, y2, color, width = 2.2, label = null, labelColor = null) {
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const ux = dx / len, uy = dy / len;
      const head = Math.min(10, Math.max(6, len * 0.36));
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2 - ux * head * 0.65, y2 - uy * head * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - ux * head - uy * head * 0.44, y2 - uy * head + ux * head * 0.44);
      ctx.lineTo(x2 - ux * head + uy * head * 0.44, y2 - uy * head - ux * head * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (label) {
        draw.label(ctx, label, x2 + ux * 11, y2 + uy * 11 + 4, labelColor || color, 11.5, "center", "600");
      }
    },
    circle(ctx, cx, cy, r, fill = null, stroke = null, width = 1.6) {
      if (r <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
      ctx.restore();
    },
    rect(ctx, cx, cy, w, h, fill, stroke = null, radius = 6, angle = 0, text = null, textColor = "#fff") {
      ctx.save();
      ctx.translate(cx, cy);
      if (angle) ctx.rotate(angle);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, radius);
      else ctx.rect(-w / 2, -h / 2, w, h);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
      if (text) {
        ctx.fillStyle = textColor;
        ctx.font = "600 11.5px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, 0, 0.5);
      }
      ctx.restore();
    },
    label(ctx, txt, x, y, color, size = 11.5, align = "left", weight = "500", italic = false) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.font = `${italic ? "italic " : ""}${weight} ${size}px Inter, system-ui, sans-serif`;
      ctx.textAlign = align;
      ctx.textBaseline = "alphabetic";
      ctx.fillText(String(txt), x, y);
      ctx.restore();
    },
    pill(ctx, txt, x, y, P, tone = null, align = "left") {
      ctx.save();
      ctx.font = "600 10.5px Inter, system-ui, sans-serif";
      const tw = ctx.measureText(txt).width;
      const pw = tw + 12, ph = 20;
      const bx = align === "center" ? x - pw / 2 : align === "right" ? x - pw : x;
      ctx.fillStyle = P.badgeBg;
      ctx.strokeStyle = tone || P.soft;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, y - 14, pw, ph, 6);
      else ctx.rect(bx, y - 14, pw, ph);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tone || P.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(txt, bx + 6, y - 4);
      ctx.restore();
    },
    coil(ctx, x1, y1, x2, y2, color, turns = 10, amp = 7, width = 2) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < 6) return;
      const ux = dx / len, uy = dy / len;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const lead = Math.min(12, len * 0.12);
      ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
      const span = len - 2 * lead;
      for (let i = 1; i < turns * 2; i++) {
        const f = i / (turns * 2);
        const s = (i % 2 ? 1 : -1) * amp;
        ctx.lineTo(x1 + ux * (lead + span * f) - uy * s, y1 + uy * (lead + span * f) + ux * s);
      }
      ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    },
    bars(ctx, items, x, y, w, h, P) {
      if (!items.length) return;
      const bw = w / items.length;
      const gap = Math.min(16, bw * 0.18);
      items.forEach((it, i) => {
        const bx = x + i * bw + gap / 2;
        const innerW = bw - gap;
        const bh = clamp(it.frac, 0, 1) * h;
        ctx.save();
        ctx.fillStyle = P.grid;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx, y - h, innerW, h, 6); ctx.fill(); }
        else ctx.fillRect(bx, y - h, innerW, h);
        if (bh > 1) {
          ctx.fillStyle = it.color;
          if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx, y - bh, innerW, bh, 6); ctx.fill(); }
          else ctx.fillRect(bx, y - bh, innerW, bh);
        }
        ctx.restore();
        if (it.valText) draw.label(ctx, it.valText, bx + innerW / 2, y - bh - 6, it.color, 11, "center", "700");
        draw.label(ctx, it.label, bx + innerW / 2, y + 16, P.muted, 10.5, "center", "600");
      });
    },
    glow(ctx, cx, cy, r, color, alpha = 0.28) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, color);
      grad.addColorStop(1, "transparent");
      ctx.globalAlpha = alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.fill();
      ctx.restore();
    },
    project3D(pt, rx, ry, cx, cy, scale) {
      const [px, py, pz] = pt;
      const x1 = px * Math.cos(ry) - pz * Math.sin(ry);
      const z1 = px * Math.sin(ry) + pz * Math.cos(ry);
      const y2 = py * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = py * Math.sin(rx) + z1 * Math.cos(rx);
      const persp = 4.2 / (4.2 - z2 * 0.45);
      return [cx + x1 * scale * persp, cy - y2 * scale * persp, z2, persp];
    },
  };

  function plotArea(ctx, box, x0, x1, y0, y1, P, opts = {}) {
    const padL = opts.padL ?? 42;
    const padR = opts.padR ?? 18;
    const padT = opts.padT ?? 18;
    const padB = opts.padB ?? 30;
    const ox0 = box.x ?? 0;
    const oy0 = box.y ?? 0;
    const pw = Math.max(40, box.w - padL - padR);
    const ph = Math.max(40, box.h - padT - padB);
    let sx = pw / (x1 - x0);
    let sy = ph / (y1 - y0);
    if (opts.equal) {
      const s = Math.min(sx, sy);
      sx = sy = s;
    }
    const left = ox0 + padL + (pw - sx * (x1 - x0)) / 2;
    const top = oy0 + padT + (ph - sy * (y1 - y0)) / 2;
    const px = (xv) => left + (xv - x0) * sx;
    const py = (yv) => top + (y1 - yv) * sy;
    const ux = (cx) => x0 + (cx - left) / sx;
    const uy = (cy) => y1 - (cy - top) / sy;

    const api = {
      px, py, ux, uy, sx, sy, x0, x1, y0, y1, left, top,
      pw: sx * (x1 - x0),
      ph: sy * (y1 - y0),
      grid(dx, dy) {
        ctx.save();
        ctx.strokeStyle = P.grid;
        ctx.lineWidth = 1;
        const stepX = dx || (x1 - x0) / 6;
        const stepY = dy || (y1 - y0) / 5;
        for (let xv = Math.ceil(x0 / stepX) * stepX; xv <= x1 + 1e-9; xv += stepX) {
          ctx.beginPath(); ctx.moveTo(px(xv), py(y0)); ctx.lineTo(px(xv), py(y1)); ctx.stroke();
        }
        for (let yv = Math.ceil(y0 / stepY) * stepY; yv <= y1 + 1e-9; yv += stepY) {
          ctx.beginPath(); ctx.moveTo(px(x0), py(yv)); ctx.lineTo(px(x1), py(yv)); ctx.stroke();
        }
        ctx.restore();
        return api;
      },
      axes(xl = "x", yl = "y", ticksX = null, ticksY = null) {
        const axY = clamp(0, y0, y1);
        const axX = clamp(0, x0, x1);
        draw.arrow(ctx, px(x0), py(axY), px(x1) + 8, py(axY), P.axis, 1.4);
        draw.arrow(ctx, px(axX), py(y0), px(axX), py(y1) - 8, P.axis, 1.4);
        draw.label(ctx, xl, px(x1) + 2, py(axY) - 6, P.muted, 10.5, "right", "600", true);
        draw.label(ctx, yl, px(axX) + 8, py(y1) + 10, P.muted, 10.5, "left", "600", true);
        if (ticksX) {
          for (let xv = Math.ceil(x0 / ticksX) * ticksX; xv <= x1 + 1e-9; xv += ticksX) {
            if (Math.abs(xv) < 1e-9 && x0 < 0 && x1 > 0) continue;
            draw.label(ctx, fmtNum(xv, 2), px(xv), py(axY) + 14, P.muted, 9.5, "center");
          }
        }
        if (ticksY) {
          for (let yv = Math.ceil(y0 / ticksY) * ticksY; yv <= y1 + 1e-9; yv += ticksY) {
            if (Math.abs(yv) < 1e-9 && y0 < 0 && y1 > 0) continue;
            draw.label(ctx, fmtNum(yv, 2), px(axX) - 6, py(yv) + 3.5, P.muted, 9.5, "right");
          }
        }
        return api;
      },
      plot(fn, color, width = 2.4, a = x0, b = x1, n = 220, dash = null) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(px(x0) - 2, py(y1) - 2, api.pw + 4, api.ph + 4);
        ctx.clip();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineJoin = "round";
        if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        let down = false;
        const margin = (y1 - y0) * 1.5;
        for (let i = 0; i <= n; i++) {
          const xv = a + ((b - a) * i) / n;
          const yv = fn(xv);
          if (!Number.isFinite(yv) || yv > y1 + margin || yv < y0 - margin) {
            down = false;
            continue;
          }
          const cx = px(xv), cy = py(yv);
          if (down) ctx.lineTo(cx, cy);
          else { ctx.moveTo(cx, cy); down = true; }
        }
        ctx.stroke();
        ctx.restore();
        return api;
      },
      shade(fnTop, color, a = x0, b = x1, fnBot = () => 0, n = 100) {
        if (b <= a) return api;
        ctx.save();
        ctx.beginPath();
        ctx.rect(px(x0), py(y1), api.pw, api.ph);
        ctx.clip();
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const xv = a + ((b - a) * i) / n;
          const yv = fnTop(xv);
          if (i === 0) ctx.moveTo(px(xv), py(yv));
          else ctx.lineTo(px(xv), py(yv));
        }
        for (let i = n; i >= 0; i--) {
          const xv = a + ((b - a) * i) / n;
          ctx.lineTo(px(xv), py(fnBot(xv)));
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        return api;
      },
      dot(xv, yv, color, r = 5, lbl = null, P_opt = null) {
        draw.circle(ctx, px(xv), py(yv), r, color, P.bg, 1.5);
        if (lbl) {
          if (P_opt) draw.pill(ctx, lbl, px(xv) + 8, py(yv) - 6, P_opt, color);
          else draw.label(ctx, lbl, px(xv) + 8, py(yv) - 7, color, 11, "left", "600");
        }
        return api;
      },
      hline(yv, color, dash = [4, 4], width = 1.2) {
        draw.line(ctx, px(x0), py(yv), px(x1), py(yv), color, width, dash);
        return api;
      },
      vline(xv, color, dash = [4, 4], width = 1.2) {
        draw.line(ctx, px(xv), py(y0), px(xv), py(y1), color, width, dash);
        return api;
      },
    };
    return api;
  }

  // ---- Registry & Chapter Map ----
  const CATALOG = {};
  const PHYSICS_KEYS = [];
  const CHEMISTRY_KEYS = [];
  const MATHS_KEYS = [];

  const CHAPTER_MAP = {
    // Physics (P1–P27)
    P1: ["vernier", "errorbench"],
    P2: ["projectile", "circular", "relmotion"],
    P3: ["incline", "atwood", "vcircle"],
    P4: ["vcircle", "spring"],
    P5: ["collision"],
    P6: ["rolling", "moi"],
    P7: ["gfield", "orbit"],
    P8: ["stressstrain"],
    P9: ["buoyancy", "bernoulli", "terminal", "capillary"],
    P10: ["cooling", "radiation", "heatrod"],
    P11: ["ktg", "pv", "carnot"],
    P12: ["spring", "pendulum"],
    P13: ["waves", "string", "doppler", "organpipe"],
    P14: ["efield", "gaussshell"],
    P15: ["rc", "capdielec"],
    P16: ["wheatstone", "galvconv", "rc"],
    P17: ["lorentz"],
    P18: ["emirod"],
    P19: ["lcr", "transformer"],
    P20: ["emwave"],
    P21: ["lens", "mirror", "snell", "prism"],
    P22: ["ydse", "diffraction", "malus"],
    P23: ["photo"],
    P24: ["bohr"],
    P25: ["decay"],
    P26: ["pn", "zener", "gates"],
    P27: ["vernier", "errorbench"],
    // Chemistry (C1–C26)
    C1: ["stoich"],
    C2: ["orbital", "bohr"],
    C3: ["enthalpy", "pv"],
    C4: ["lechatelier"],
    C5: ["titration"],
    C6: ["raoult", "vant"],
    C7: ["galvanic", "kohlrausch"],
    C8: ["kinetics", "parallelkin"],
    C9: ["periodic", "oxides"],
    C10: ["vsepr", "mot", "fajans"],
    C11: ["pblock", "oxacids", "oxides", "periodic", "redox"],
    C12: ["lanthanide", "kmno4", "cft", "oxides", "redox", "heating"],
    C13: ["cft", "vbtcoord", "coordisomer"],
    C14: ["goc", "isomer", "stereomaster"],
    C15: ["goc", "isomer", "vsepr", "cbrearrange", "eassnar"],
    C16: ["isomer", "stereomaster", "cbrearrange"],
    C17: ["sn1sn2", "mechdecide", "cbrearrange", "stereomaster"],
    C18: ["sn1sn2", "carbonyl", "reductant", "mechdecide", "cbrearrange", "eassnar", "carbonylstudio"],
    C19: ["carbonyl", "reductant", "carbonylstudio", "cbrearrange"],
    C20: ["carbonyl", "orgtests", "titration", "reductant", "eassnar"],
    C21: ["isomer", "stereomaster", "carbonylstudio"],
    C22: ["saltanalysis", "orgtests", "titration", "carbonyl", "heating", "carbonylstudio"],
    C23: ["carbonyl", "orgtests", "sn1sn2", "reductant", "mechdecide", "eassnar", "carbonylstudio"],
    C24: ["redox", "kmno4", "oxides", "carbonyl", "reductant"],
    C25: ["sn1sn2", "carbonyl", "carbonylstudio"],
    C26: ["sn1sn2", "mechdecide", "eassnar", "cbrearrange", "carbonylstudio"],
    // Maths (M1–M21)
    M1: ["venn", "grapher", "inverse"],
    M2: ["unitcircle", "inverse", "itfwave"],
    M3: ["complex", "argand"],
    M4: ["quad", "locationroots"],
    M5: ["apgp", "amgm"],
    M6: ["pascal", "binom", "bayes"],
    M7: ["pascal"],
    M8: ["matrix2", "linsys", "eigen2"],
    M9: ["stats"],
    M10: ["limit", "kinkdiff"],
    M11: ["tangent", "kinkdiff"],
    M12: ["extrema"],
    M13: ["antideriv"],
    M14: ["riemann", "kingprop"],
    M15: ["area", "leibniz"],
    M16: ["slope"],
    M17: ["sline", "pairlines"],
    M18: ["circle"],
    M19: ["parabola", "ellipse", "hyperbola", "conics"],
    M20: ["vec2"],
    M21: ["vec3", "skew3d", "plane3"],
  };

  const CORE_FAV_KEYS = new Set([
    "ydse", "malus", "lens", "prism", "wheatstone", "lorentz", "bohr", "photo", "pn", "gates",
    "vsepr", "mot", "fajans", "cft", "coordisomer", "lanthanide", "saltanalysis", "oxacids",
    "matrix2", "linsys", "vec3", "plane3", "area", "slope", "quad", "conics",
  ]);

  function register(subject, defs) {
    Object.entries(defs).forEach(([key, def]) => {
      CATALOG[key] = { ...def, key, subject, fav: Boolean(def.fav || CORE_FAV_KEYS.has(key)) };
      if (subject === "physics" && !PHYSICS_KEYS.includes(key)) PHYSICS_KEYS.push(key);
      if (subject === "chemistry" && !CHEMISTRY_KEYS.includes(key)) CHEMISTRY_KEYS.push(key);
      if (subject === "maths" && !MATHS_KEYS.includes(key)) MATHS_KEYS.push(key);
    });
  }

  function keysForChapter(chId) {
    const list = CHAPTER_MAP[chId] || [];
    return Array.from(new Set(list)).filter((k) => Boolean(CATALOG[k]));
  }

  const SUBJ_META = {
    physics: { badge: "PHY", cls: "is-phy" },
    chemistry: { badge: "CHEM", cls: "is-chem" },
    maths: { badge: "MATH", cls: "is-math" },
  };

  function cardHtml(key, uid) {
    const spec = CATALOG[key];
    if (!spec) return "";
    const meta = SUBJ_META[spec.subject] || SUBJ_META.physics;
    const isAnim = spec.animated !== false;
    const ch = spec.challenge || (window.JEE_LAB_CHALLENGES && window.JEE_LAB_CHALLENGES[key]);
    return `
      <article class="sl-card ${meta.cls}" data-lab="${escapeHtml(key)}" id="sl-${escapeHtml(uid)}">
        <header class="sl-head">
          <span class="sl-badge">${meta.badge}</span>
          <div class="sl-title-wrap">
            <h3 class="sl-title">${escapeHtml(spec.title)}</h3>
            <p class="sl-sub">${spec.summary || ""}</p>
          </div>
          <div class="sl-actions">
            ${isAnim ? `<button type="button" class="sl-icon-btn" data-act="toggle" title="Pause / Resume (Space)" aria-label="Pause or resume simulation">❚❚</button>` : ""}
            <button type="button" class="sl-icon-btn" data-act="snap" title="Save snapshot as PNG" aria-label="Save snapshot PNG">📷</button>
            <button type="button" class="sl-icon-btn" data-act="reset" title="Reset defaults (R)" aria-label="Reset simulation">↺</button>
            <button type="button" class="sl-icon-btn" data-act="expand" title="Expand view (Esc to close)" aria-label="Expand simulation">⤢</button>
          </div>
        </header>
        ${Array.isArray(spec.presets) && spec.presets.length ? `
          <div class="sl-presets" role="group" aria-label="JEE Presets">
            <span class="sl-presets-lbl">Presets:</span>
            ${spec.presets.map((pr, idx) => `<button type="button" class="sl-preset-btn" data-preset="${idx}">${escapeHtml(pr.label)}</button>`).join("")}
          </div>
        ` : ""}
        <div class="sl-stage">
          <canvas></canvas>
          ${spec.hint ? `<span class="sl-drag-hint">${escapeHtml(spec.hint)}</span>` : ""}
        </div>
        <div class="sl-readout"></div>
        <div class="sl-controls"></div>
        ${ch ? `
          <div class="sl-chal-wrap">
            <button type="button" class="sl-chal-toggle" data-act="chal-toggle">
              <span>⚡ Quick JEE Check</span>
              <span class="sl-chal-chevron">▾</span>
            </button>
            <div class="sl-chal-body" hidden>
              <p class="sl-chal-q">${ch.q}</p>
              <div class="sl-chal-opts">
                ${ch.opts.map((opt, idx) => `<button type="button" class="sl-chal-opt" data-opt="${idx}">${opt}</button>`).join("")}
              </div>
              <div class="sl-chal-fb" hidden></div>
            </div>
          </div>
        ` : ""}
        ${spec.tip ? `<footer class="sl-tip"><strong>JEE Focus:</strong> ${spec.tip}</footer>` : ""}
      </article>
    `;
  }

  function sectionHtml(chId, chTitle) {
    const keys = keysForChapter(chId);
    if (!keys.length) return "";
    return `
      <section class="chr-section chr-labs-section" id="chr-sec-labs">
        <div class="chr-sec-head">
          <h2 class="chr-sec-title">Interactive Studio Labs (${keys.length})</h2>
          <span class="chr-sec-sub">Live simulations with substituted formulas, quick JEE checks, presets &amp; PNG snapshots for ${escapeHtml(chTitle || "this chapter")}</span>
        </div>
        <div class="sl-grid">${keys.map((k, i) => cardHtml(k, `${chId}-${k}-${i}`)).join("")}</div>
      </section>
    `;
  }

  const ACTIVE = new Set();
  let themeObserverBound = false;
  let expandedCard = null;
  let backdropEl = null;

  function ensureBackdrop() {
    if (backdropEl) return backdropEl;
    backdropEl = document.createElement("div");
    backdropEl.className = "sl-backdrop";
    backdropEl.hidden = true;
    backdropEl.addEventListener("click", () => {
      if (expandedCard) {
        expandedCard.classList.remove("is-expanded");
        const expBtn = qs('[data-act="expand"]', expandedCard);
        if (expBtn) expBtn.textContent = "⤢";
        expandedCard = null;
        backdropEl.hidden = true;
      }
    });
    document.body.appendChild(backdropEl);
    return backdropEl;
  }

  function bindThemeObserver() {
    if (themeObserverBound) return;
    themeObserverBound = true;
    if (typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => {
        ACTIVE.forEach((st) => {
          st.dirty = true;
          st.kick && st.kick();
        });
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    document.addEventListener("keydown", (ev) => {
      if (!expandedCard) return;
      if (ev.key === "Escape") {
        expandedCard.classList.remove("is-expanded");
        const expBtn = qs('[data-act="expand"]', expandedCard);
        if (expBtn) expBtn.textContent = "⤢";
        expandedCard = null;
        ensureBackdrop().hidden = true;
      } else if (ev.key === " " && !/INPUT|BUTTON|TEXTAREA/.test(document.activeElement?.tagName || "")) {
        ev.preventDefault();
        qs('[data-act="toggle"]', expandedCard)?.click();
      } else if ((ev.key === "r" || ev.key === "R") && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) {
        qs('[data-act="reset"]', expandedCard)?.click();
      }
    });
  }

  function mountCard(el) {
    const spec = CATALOG[el.dataset.lab];
    if (!spec) return;
    bindThemeObserver();

    const cv = qs("canvas", el);
    const ctx = cv.getContext("2d");
    const ctl = qs(".sl-controls", el);
    const readoutEl = qs(".sl-readout", el);
    const toggleBtn = qs('[data-act="toggle"]', el);
    const snapBtn = qs('[data-act="snap"]', el);
    const chalToggle = qs('[data-act="chal-toggle"]', el);
    const chalBody = qs(".sl-chal-body", el);
    const chalFb = qs(".sl-chal-fb", el);
    const ch = spec.challenge || (window.JEE_LAB_CHALLENGES && window.JEE_LAB_CHALLENGES[spec.key]);
    const resetBtn = qs('[data-act="reset"]', el);
    const expandBtn = qs('[data-act="expand"]', el);

    const state = { params: {}, t: 0, running: spec.animated !== false, dirty: true, el, memo: {} };
    const loadDefaults = () => {
      state.params = {};
      (spec.modes || []).forEach((m) => { state.params[m.id] = m.value; });
      (spec.sliders || []).forEach((s) => { state.params[s.id] = s.value; });
      state.t = 0;
      state.memo = {};
    };
    loadDefaults();

    const renderControls = () => {
      const modeHtml = (spec.modes || []).map((m) => `
        <div class="sl-mode-row" data-mode="${escapeHtml(m.id)}">
          ${m.label ? `<span class="sl-mode-lbl">${escapeHtml(m.label)}</span>` : ""}
          <div class="sl-seg">
            ${m.options.map(([val, lbl]) => `
              <button type="button" class="sl-seg-btn ${String(val) === String(state.params[m.id]) ? "is-on" : ""}" data-val="${escapeHtml(val)}">${lbl}</button>
            `).join("")}
          </div>
        </div>
      `).join("");

      const sliderHtml = (spec.sliders || []).map((s) => {
        const cur = state.params[s.id];
        return `
          <label class="sl-slider">
            <span class="sl-sl-lbl">${s.label}</span>
            <input type="range" min="${s.min}" max="${s.max}" step="${s.step ?? (s.max - s.min) / 100}" value="${cur}" data-sl="${escapeHtml(s.id)}">
            <output data-out="${escapeHtml(s.id)}">${fmtNum(cur, s.dec ?? 2)}${s.unit ? " " + escapeHtml(s.unit) : ""}</output>
          </label>
        `;
      }).join("");

      ctl.innerHTML = modeHtml + sliderHtml;
    };
    renderControls();

    const vp = { w: 560, h: 300, P: palette() };
    const resize = () => {
      const avail = Math.max(250, (el.clientWidth || 600) - 28);
      const w = el.classList.contains("is-expanded") ? Math.min(avail, 1080) : Math.min(avail, 780);
      const h = typeof spec.height === "function"
        ? spec.height(w)
        : (spec.height || Math.round(clamp(w * 0.50, 230, 340)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vp.w = w;
      vp.h = h;
    };
    resize();
    if (spec.setup) spec.setup(state, vp);

    const updateReadout = () => {
      if (!spec.readout) { readoutEl.innerHTML = ""; return; }
      const r = spec.readout(state);
      if (typeof r === "string") {
        readoutEl.innerHTML = `<div class="sl-formula">${r}</div>`;
        return;
      }
      if (!r) return;
      const metricsHtml = (r.metrics || []).map(([lbl, val, tone]) => `
        <div class="sl-metric ${tone ? "tone-" + tone : ""}">
          <span>${lbl}</span>
          <strong>${val}</strong>
        </div>
      `).join("");
      readoutEl.innerHTML = `
        ${metricsHtml ? `<div class="sl-metrics">${metricsHtml}</div>` : ""}
        ${r.formula ? `<div class="sl-formula">${r.formula}</div>` : ""}
      `;
    };

    const markDirty = () => {
      state.dirty = true;
      state.kick && state.kick();
    };

    ctl.addEventListener("input", (ev) => {
      const inp = ev.target.closest("input[data-sl]");
      if (!inp) return;
      const id = inp.dataset.sl;
      const s = (spec.sliders || []).find((x) => x.id === id);
      if (!s) return;
      const val = Number(inp.value);
      state.params[id] = val;
      const out = qs(`[data-out="${id}"]`, ctl);
      if (out) out.textContent = `${fmtNum(val, s.dec ?? 2)}${s.unit ? " " + s.unit : ""}`;
      if (spec.onChange) spec.onChange(state, id, vp);
      markDirty();
    });

    ctl.addEventListener("click", (ev) => {
      const btn = ev.target.closest(".sl-seg-btn");
      if (!btn) return;
      const row = btn.closest("[data-mode]");
      const id = row.dataset.mode;
      qsa(".sl-seg-btn", row).forEach((b) => b.classList.toggle("is-on", b === btn));
      const raw = btn.dataset.val;
      const num = Number(raw);
      state.params[id] = Number.isNaN(num) || raw.trim() === "" ? raw : num;
      state.t = 0;
      if (spec.onChange) spec.onChange(state, id, vp);
      markDirty();
    });

    const applyParams = (obj) => {
      Object.entries(obj).forEach(([k, v]) => { state.params[k] = v; });
      state.t = 0;
      renderControls();
      if (spec.onChange) spec.onChange(state, "__preset__", vp);
      else if (spec.setup) spec.setup(state, vp);
      markDirty();
    };

    qsa(".sl-preset-btn", el).forEach((btn) => {
      btn.addEventListener("click", () => {
        const pr = (spec.presets || [])[Number(btn.dataset.preset)];
        if (!pr || !pr.set) return;
        applyParams(pr.set);
        qsa(".sl-preset-btn", el).forEach((b) => b.classList.toggle("is-on", b === btn));
      });
    });

    if (chalToggle && chalBody && ch) {
      chalToggle.addEventListener("click", () => {
        const opening = chalBody.hidden;
        chalBody.hidden = !opening;
        chalToggle.classList.toggle("is-open", opening);
      });
      qsa(".sl-chal-opt", chalBody).forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.opt);
          const ok = picked === ch.ans;
          qsa(".sl-chal-opt", chalBody).forEach((b, i) => {
            b.classList.toggle("is-correct", i === ch.ans);
            b.classList.toggle("is-wrong", i === picked && !ok);
          });
          chalFb.hidden = false;
          chalFb.className = `sl-chal-fb ${ok ? "is-ok" : "is-bad"}`;
          chalFb.innerHTML = `<div><strong>${ok ? "Spot on!" : "Not quite."}</strong> ${ch.why}</div>`
            + (ch.verify ? `<button type="button" class="sl-verify-btn">Verify in Simulation →</button>` : "");
          if (ch.verify) {
            qs(".sl-verify-btn", chalFb)?.addEventListener("click", () => {
              applyParams(ch.verify);
              el.scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
          }
        });
      });
    }

    toggleBtn?.addEventListener("click", () => {
      state.running = !state.running;
      toggleBtn.textContent = state.running ? "❚❚" : "▶";
      markDirty();
    });

    snapBtn?.addEventListener("click", () => {
      try {
        const a = document.createElement("a");
        a.href = cv.toDataURL("image/png");
        a.download = `jee-lab-${spec.key}.png`;
        a.click();
        snapBtn.textContent = "✓";
        setTimeout(() => { snapBtn.textContent = "📷"; }, 1100);
      } catch (e) {
        console.warn("[StudioLab] Snapshot failed", e);
      }
    });

    resetBtn?.addEventListener("click", () => {
      loadDefaults();
      state.running = spec.animated !== false;
      if (toggleBtn) toggleBtn.textContent = "❚❚";
      qsa(".sl-preset-btn", el).forEach((b) => b.classList.remove("is-on"));
      renderControls();
      if (spec.setup) spec.setup(state, vp);
      markDirty();
    });

    expandBtn?.addEventListener("click", () => {
      const opening = !el.classList.contains("is-expanded");
      const bd = ensureBackdrop();
      if (expandedCard && expandedCard !== el) {
        expandedCard.classList.remove("is-expanded");
        const prevBtn = qs('[data-act="expand"]', expandedCard);
        if (prevBtn) prevBtn.textContent = "⤢";
      }
      el.classList.toggle("is-expanded", opening);
      expandBtn.textContent = opening ? "⤡" : "⤢";
      expandedCard = opening ? el : null;
      bd.hidden = !opening;
      resize();
      markDirty();
    });

    if (spec.onDrag) {
      let dragging = false;
      const pt = (ev) => {
        const r = cv.getBoundingClientRect();
        return [ev.clientX - r.left, ev.clientY - r.top];
      };
      cv.classList.add("is-draggable");
      cv.style.touchAction = "none";
      cv.addEventListener("pointerdown", (ev) => {
        dragging = true;
        cv.setPointerCapture(ev.pointerId);
        const [px, py] = pt(ev);
        spec.onDrag(state, px, py, "down", vp, renderControls);
        markDirty();
      });
      cv.addEventListener("pointermove", (ev) => {
        if (!dragging) return;
        const [px, py] = pt(ev);
        spec.onDrag(state, px, py, "move", vp, renderControls);
        markDirty();
        ev.preventDefault();
      });
      cv.addEventListener("pointerup", () => {
        if (!dragging) return;
        dragging = false;
        spec.onDrag(state, 0, 0, "up", vp, renderControls);
        markDirty();
      });
    }

    let raf = 0, lastTs = 0, visible = true, frameCount = 0;
    const step = (ts) => {
      raf = 0;
      if (!el.isConnected) { ACTIVE.delete(state); return; }
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0);
      lastTs = ts;
      const needRead = state.dirty;
      if ((state.running && spec.animated !== false) || state.dirty) {
        if (state.running && spec.animated !== false) state.t += dt;
        vp.P = palette();
        draw.clear(ctx, vp.w, vp.h, vp.P);
        spec.render(ctx, vp, state, state.running ? dt : 0);
        state.dirty = false;
        if (needRead || frameCount++ % 4 === 0 || !state.running) {
          updateReadout();
        }
      }
      if (visible && (spec.animated !== false || state.dirty)) {
        raf = requestAnimationFrame(step);
      }
    };

    state.kick = () => {
      if (!raf && visible) {
        lastTs = 0;
        raf = requestAnimationFrame(step);
      }
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        el.classList.toggle("is-visible", visible);
        if (visible) markDirty();
      }, { threshold: 0.04 });
      io.observe(el);
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        const avail = Math.max(250, (el.clientWidth || 600) - 28);
        const target = el.classList.contains("is-expanded") ? Math.min(avail, 1080) : Math.min(avail, 780);
        if (Math.abs(target - vp.w) < 3) return;
        resize();
        markDirty();
      });
      ro.observe(el);
    }

    ACTIVE.add(state);
    markDirty();
  }

  function mount(root = document) {
    qsa(".sl-card:not(.is-mounted)", root).forEach((el) => {
      el.classList.add("is-mounted");
      try {
        mountCard(el);
      } catch (err) {
        console.error("[StudioLab]", el.dataset.lab, err);
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      ACTIVE.forEach((st) => { st.dirty = true; st.kick && st.kick(); });
    }
  });

  window.StudioLab = {
    TAU, DEG, G_ACC, clamp, fmtNum,
    palette, nmToRgb, draw, plotArea,
    register,
  };

  window.JEE_LABS = {
    CATALOG,
    CHAPTER_MAP,
    PHYSICS_KEYS,
    CHEMISTRY_KEYS,
    MATHS_KEYS,
    keysForChapter,
    vizBox: cardHtml,
    sectionHtml,
    mount,
  };
})();
