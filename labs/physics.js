/* JEE Main 2027 Studio Lab — Physics Module (44 Original Models)
 * Clean-room implementations built on window.StudioLab.
 */
(() => {
  const SL = window.StudioLab;
  const { TAU, DEG, G_ACC, clamp, fmtNum, nmToRgb, draw, plotArea } = SL;

  const MODELS = {
    vernier: {
      title: "Vernier Calipers & Screw Gauge",
      summary: "Main/pitch scale reading + coinciding division with positive or negative zero-error correction.",
      animated: false,
      sliders: [
        { id: "len", label: "True Length", min: 1.0, max: 22.0, step: 0.05, value: 12.4, unit: "mm", dec: 2 },
        { id: "ze", label: "Zero Error", min: -0.3, max: 0.3, step: 0.02, value: 0.0, unit: "mm", dec: 2 },
      ],
      modes: [{ id: "inst", label: "Instrument", value: "vc", options: [["vc", "Vernier (LC 0.1 mm)"], ["sg", "Screw Gauge (LC 0.01 mm)"]] }],
      presets: [
        { label: "No Error (12.40)", set: { inst: "vc", len: 12.4, ze: 0 } },
        { label: "+0.20 mm Error", set: { inst: "vc", len: 8.3, ze: 0.2 } },
        { label: "−0.04 mm Screw", set: { inst: "sg", len: 5.62, ze: -0.04 } },
      ],
      tip: "Always <b>subtract</b> zero error with its sign: True = Observed − (ZE). Positive ZE makes the reading look larger than reality.",
      render(ctx, { w, h, P }, st) {
        const { inst, len, ze } = st.params;
        const obs = Math.max(0, len + ze);
        if (inst === "vc") {
          const lc = 0.1, msr = Math.floor(obs + 1e-6);
          const vsd = Math.round(((obs - msr) / lc) + 1e-6) % 10;
          const start = Math.max(0, msr - 4);
          const pxMm = clamp((w - 80) / 18, 16, 30);
          const ox = 40, midY = h * 0.44;
          draw.rect(ctx, w / 2, midY - 26, w - 56, 52, P.bgAlt, P.soft, 6);
          draw.line(ctx, ox - 12, midY, w - 28, midY, P.ink, 1.8);
          for (let mm = start; mm <= start + 18; mm++) {
            const x = ox + (mm - start) * pxMm;
            if (x > w - 32) break;
            const tall = mm % 10 === 0 ? 28 : mm % 5 === 0 ? 20 : 12;
            draw.line(ctx, x, midY, x, midY - tall, P.ink, mm % 10 === 0 ? 2 : 1.2);
            if (mm % 5 === 0) draw.label(ctx, String(mm), x, midY - 32, P.muted, 10, "center", "600");
          }
          const vx0 = ox + (obs - start) * pxMm;
          draw.rect(ctx, vx0 + 4.5 * pxMm, midY + 26, 9 * pxMm + 22, 48, P.fillSoft, P.primary, 6);
          draw.line(ctx, vx0 - 4, midY + 2, vx0 + 9 * pxMm + 16, midY + 2, P.primary, 1.8);
          for (let v = 0; v <= 10; v++) {
            const x = vx0 + v * 0.9 * pxMm;
            const hit = v === vsd;
            draw.line(ctx, x, midY + 2, x, midY + (hit ? 30 : 18), hit ? P.warm : P.primary, hit ? 2.6 : 1.3);
            if (hit || v % 2 === 0) draw.label(ctx, String(v), x, midY + 42, hit ? P.warm : P.muted, 10, "center", hit ? "700" : "500");
          }
          const hitX = vx0 + vsd * 0.9 * pxMm;
          draw.line(ctx, hitX, midY - 30, hitX, midY + 34, P.warm, 1.4, [4, 3]);
          draw.pill(ctx, `Aligns at VSD = ${vsd}`, hitX, midY - 40, P, P.warm, "center");
          draw.arrow(ctx, Math.max(ox, vx0 - 80), midY + 72, vx0, midY + 72, P.green, 2);
          draw.label(ctx, `Observed = ${fmtNum(obs, 2)} mm`, vx0 - 40, midY + 90, P.green, 11.5, "center", "700");
          st.memo = { inst, msr, div: vsd, lc, obs, ze, len };
        } else {
          const pitch = 0.5, lc = 0.01;
          const psr = Math.floor(obs / pitch + 1e-6) * pitch;
          const csd = Math.round(((obs - psr) / lc) + 1e-6) % 50;
          const ox = 48, cy = h * 0.48, pxMm = clamp((w * 0.46) / 18, 12, 20);
          draw.rect(ctx, ox + w * 0.22, cy, w * 0.44, 58, P.bgAlt, P.soft, 6);
          draw.line(ctx, ox, cy, ox + w * 0.44, cy, P.ink, 1.8);
          for (let k = 0; k <= 34; k++) {
            const mm = k * 0.5, x = ox + mm * pxMm;
            if (x > ox + w * 0.42) break;
            const up = k % 2 === 0;
            draw.line(ctx, x, cy, x, cy + (up ? -16 : 12), P.ink, up ? 1.5 : 1.1);
            if (up && mm % 5 === 0) draw.label(ctx, String(mm), x, cy - 21, P.muted, 9.5, "center");
          }
          const thX = ox + Math.min(obs, 16) * pxMm + 12;
          draw.rect(ctx, thX + 46, cy, 92, 98, P.fillSoft, P.primary, 8);
          draw.line(ctx, thX, cy - 49, thX, cy + 49, P.primary, 2.2);
          for (let d = -7; d <= 7; d++) {
            const val = (csd + d + 50) % 50;
            const y = cy - d * 5.6;
            const hit = d === 0;
            draw.line(ctx, thX, y, thX + (hit ? 34 : 18), y, hit ? P.warm : P.primary, hit ? 2.6 : 1.2);
            if (hit || val % 5 === 0) draw.label(ctx, String(val), thX + 40, y + 3.5, hit ? P.warm : P.muted, 10, "left", hit ? "700" : "500");
          }
          draw.pill(ctx, `CSD = ${csd}`, thX + 98, cy + 2, P, P.warm, "left");
          st.memo = { inst, msr: psr, div: csd, lc, obs, ze, len };
        }
      },
      readout(st) {
        const m = st.memo;
        const lbl = m.inst === "vc" ? "MSR + VSD×LC" : "PSR + CSD×LC";
        return {
          metrics: [
            ["Scale Reading", `${fmtNum(m.msr, 2)} mm`],
            ["Coinciding Div", `${m.div} × ${m.lc}`, "amber"],
            ["Observed", `${fmtNum(m.obs, 2)} mm`, "accent"],
            ["True Length", `${fmtNum(m.len, 2)} mm`, "green"],
          ],
          formula: `${lbl} = ${fmtNum(m.msr, 2)} + ${m.div}×${m.lc} = <b>${fmtNum(m.obs, 2)} mm</b>  |  True = ${fmtNum(m.obs, 2)} − (${fmtNum(m.ze, 2)}) = <b>${fmtNum(m.len, 2)} mm</b>`,
        };
      },
    },

    projectile: {
      title: "Projectile Motion Studio",
      summary: "Parabolic trajectory, velocity decomposition (vₓ, vᵧ), complementary angle ghosts & flight envelope.",
      sliders: [
        { id: "u", label: "Speed u", min: 5, max: 45, step: 1, value: 24, unit: "m/s", dec: 0 },
        { id: "deg", label: "Angle θ", min: 10, max: 85, step: 1, value: 45, unit: "°", dec: 0 },
        { id: "g", label: "Gravity g", min: 1.6, max: 20, step: 0.2, value: 9.8, unit: "m/s²", dec: 1 },
      ],
      presets: [
        { label: "Max Range (45°)", set: { u: 25, deg: 45, g: 9.8 } },
        { label: "Comp. 30°", set: { u: 25, deg: 30, g: 9.8 } },
        { label: "Comp. 60°", set: { u: 25, deg: 60, g: 9.8 } },
        { label: "Moon (g = 1.6)", set: { u: 16, deg: 45, g: 1.6 } },
      ],
      tip: "Angles θ and (90° − θ) produce the <b>exact same range R</b>. At max height, speed = u cos θ (minimum, never zero unless θ = 90°).",
      render(ctx, { w, h, P }, st) {
        const { u, deg, g } = st.params;
        const th = deg * DEG;
        const vx0 = u * Math.cos(th), vy0 = u * Math.sin(th);
        const T = (2 * vy0) / g;
        const R = (u * u * Math.sin(2 * th)) / g;
        const H = (vy0 * vy0) / (2 * g);
        const maxR = Math.max((u * u) / g * 1.1, 6);
        const maxH = Math.max(maxR * 0.56, H * 1.25);
        const plt = plotArea(ctx, { w, h }, 0, maxR, 0, maxH, P, { padL: 44, padB: 30 }).grid().axes("x (m)", "y (m)");
        // Complementary angle ghost
        const cth = (90 - deg) * DEG;
        const cR = (u * u * Math.sin(2 * cth)) / g;
        plt.plot((x) => x * Math.tan(cth) - (g * x * x) / (2 * u * u * Math.cos(cth) ** 2), P.soft, 1.5, 0, cR, 120, [5, 5]);
        // Full chosen arc
        plt.plot((x) => x * Math.tan(th) - (g * x * x) / (2 * u * u * Math.cos(th) ** 2), P.fillSoft, 2.2, 0, R);
        // Live particle
        const tau = Math.min(st.t % (T + 0.9), T);
        const px = vx0 * tau, py = vy0 * tau - 0.5 * g * tau * tau;
        const vy = vy0 - g * tau;
        plt.plot((x) => x * Math.tan(th) - (g * x * x) / (2 * u * u * Math.cos(th) ** 2), P.primary, 3, 0, px, 120);
        plt.vline(R / 2, P.warm, [4, 4], 1.2);
        draw.label(ctx, `H=${fmtNum(H, 1)}m`, plt.px(R / 2) + 5, plt.py(H / 2), P.warm, 10.5, "left", "600");
        const sc = 1.6;
        draw.arrow(ctx, plt.px(px), plt.py(py), plt.px(px) + vx0 * sc, plt.py(py), P.green, 2, "vₓ");
        draw.arrow(ctx, plt.px(px), plt.py(py), plt.px(px), plt.py(py) - vy * sc, P.rose, 2, "vᵧ");
        draw.glow(ctx, plt.px(px), plt.py(py), 16, P.warm, 0.35);
        plt.dot(px, py, P.warm, 6);
        plt.dot(R, 0, P.red, 4.5, "R");
        st.memo = { u, deg, g, T, R, H, spd: Math.hypot(vx0, vy) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Flight Time T", `${fmtNum(m.T, 2)} s`],
            ["Range R", `${fmtNum(m.R, 2)} m`, "accent"],
            ["Max Height H", `${fmtNum(m.H, 2)} m`, "amber"],
            ["Speed |v|", `${fmtNum(m.spd, 2)} m/s`, "green"],
          ],
          formula: `R = u²sin(2θ)/g = ${m.u}²·sin(${2 * m.deg}°)/${fmtNum(m.g, 1)} = <b>${fmtNum(m.R, 2)} m</b>  |  H = <b>${fmtNum(m.H, 2)} m</b>`,
        };
      },
    },

    circular: {
      title: "Uniform Circular Motion",
      summary: "Tangential velocity v stays constant in magnitude while centripetal acceleration a_c always points inward.",
      sliders: [
        { id: "r", label: "Radius r", min: 0.5, max: 5, step: 0.25, value: 2, unit: "m", dec: 2 },
        { id: "om", label: "Angular ω", min: 0.5, max: 5, step: 0.1, value: 2, unit: "rad/s", dec: 1 },
      ],
      tip: "In UCM, work done by the centripetal force is <b>always zero</b> (F ⊥ v). Speed is constant, velocity is NOT.",
      render(ctx, { w, h, P }, st) {
        const { r, om } = st.params;
        const cx = w / 2, cy = h / 2;
        const R = Math.min(w, h) * 0.34;
        const phi = st.t * om;
        const bx = cx + R * Math.cos(phi), by = cy - R * Math.sin(phi);
        draw.circle(ctx, cx, cy, R, null, P.soft, 2);
        draw.circle(ctx, cx, cy, 3.5, P.muted);
        draw.line(ctx, cx, cy, bx, by, P.axis, 1.4, [4, 3]);
        draw.arrow(ctx, bx, by, bx - Math.sin(phi) * 62, by - Math.cos(phi) * 62, P.green, 2.5, "v");
        draw.arrow(ctx, bx, by, bx - Math.cos(phi) * 48, by + Math.sin(phi) * 48, P.rose, 2.5, "a_c");
        draw.circle(ctx, bx, by, 9, P.primary, P.bg, 2);
        st.memo = { r, om, v: om * r, ac: om * om * r, T: TAU / om };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Speed v", `${fmtNum(m.v, 2)} m/s`, "green"],
            ["Centripetal a_c", `${fmtNum(m.ac, 2)} m/s²`, "rose"],
            ["Period T", `${fmtNum(m.T, 2)} s`],
          ],
          formula: `v = ωr = <b>${fmtNum(m.v, 2)} m/s</b>  |  a_c = ω²r = <b>${fmtNum(m.ac, 2)} m/s²</b>`,
        };
      },
    },

    incline: {
      title: "Rough Inclined Plane & Friction",
      summary: "Free-body analysis of mg sin θ, mg cos θ, normal reaction N, and static/kinetic friction f.",
      sliders: [
        { id: "ang", label: "Angle θ", min: 5, max: 65, step: 1, value: 30, unit: "°", dec: 0 },
        { id: "mu", label: "Friction μ", min: 0, max: 1.0, step: 0.02, value: 0.4, dec: 2 },
        { id: "m", label: "Mass m", min: 1, max: 20, step: 1, value: 5, unit: "kg", dec: 0 },
      ],
      presets: [
        { label: "Angle of Repose", set: { ang: 27, mu: 0.5, m: 5 } },
        { label: "Smooth Plane", set: { ang: 30, mu: 0, m: 5 } },
      ],
      tip: "Block begins to slide strictly when <b>tan θ > μ_s</b>. While stationary, friction f = mg sin θ (NOT μN!).",
      render(ctx, { w, h, P }, st) {
        const { ang, mu, m } = st.params;
        const th = ang * DEG;
        const ox = w * 0.2, oy = h * 0.8;
        const L = Math.min(w * 0.62, 340);
        const topX = ox + L * Math.cos(th), topY = oy - L * Math.sin(th);
        ctx.save();
        ctx.fillStyle = P.bgAlt;
        ctx.strokeStyle = P.axis;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(topX, oy);
        ctx.lineTo(topX, topY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        const N = m * G_ACC * Math.cos(th);
        const gravPar = m * G_ACC * Math.sin(th);
        const fMax = mu * N;
        const sliding = gravPar > fMax;
        const acc = sliding ? (gravPar - fMax) / m : 0;
        const f = sliding ? fMax : gravPar;
        const distFrac = sliding ? 0.25 + 0.55 * ((st.t * 0.45) % 1) : 0.48;
        const bx = topX - L * distFrac * Math.cos(th);
        const by = topY + L * distFrac * Math.sin(th);
        const nx = -Math.sin(th), ny = -Math.cos(th);
        draw.rect(ctx, bx + nx * 16, by + ny * 16, 46, 32, sliding ? P.warm : P.primary, P.bg, 5, -th, `${m}kg`);
        const cx = bx + nx * 16, cy = by + ny * 16;
        const k = 1.4 / Math.max(m * 0.15, 1);
        draw.arrow(ctx, cx, cy, cx, cy + m * G_ACC * k, P.red, 2.2, "mg");
        draw.arrow(ctx, cx, cy, cx + nx * N * k, cy + ny * N * k, P.green, 2.2, "N");
        draw.arrow(ctx, cx, cy, cx + Math.cos(th) * f * k, cy - Math.sin(th) * f * k, P.accent, 2.2, "f");
        draw.pill(ctx, sliding ? `SLIDING (a = ${fmtNum(acc, 2)} m/s²)` : "STATIC EQUILIBRIUM", w * 0.5, 28, P, sliding ? P.warm : P.green, "center");
        st.memo = { ang, mu, N, gravPar, f, fMax, acc, sliding, repose: Math.atan(mu) / DEG };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["mg sin θ", `${fmtNum(m.gravPar, 1)} N`, "rose"],
            ["Friction f", `${fmtNum(m.f, 1)} N`, "amber"],
            ["Repose tan⁻¹μ", `${fmtNum(m.repose, 1)}°`],
            ["Accel a", `${fmtNum(m.acc, 2)} m/s²`, m.sliding ? "accent" : "green"],
          ],
          formula: `a = g(sin ${m.ang}° − ${fmtNum(m.mu, 2)} cos ${m.ang}°) = <b>${fmtNum(m.acc, 2)} m/s²</b>  (${m.sliding ? "kinetic" : "static f = mg sin θ"})`,
        };
      },
    },

    atwood: {
      title: "Atwood Machine (Pulley)",
      summary: "Two masses hung over a frictionless massless pulley — live acceleration & string tension T.",
      sliders: [
        { id: "m1", label: "Mass m₁", min: 1, max: 15, step: 0.5, value: 4, unit: "kg", dec: 1 },
        { id: "m2", label: "Mass m₂", min: 1, max: 15, step: 0.5, value: 7, unit: "kg", dec: 1 },
      ],
      presets: [
        { label: "Balanced (5, 5)", set: { m1: 5, m2: 5 } },
        { label: "Heavy Diff (2, 10)", set: { m1: 2, m2: 10 } },
      ],
      tip: "Tension T = 2m₁m₂g / (m₁ + m₂) is the <b>harmonic mean</b> of weights — load on the pulley axle is 2T (always ≤ (m₁+m₂)g).",
      render(ctx, { w, h, P }, st) {
        const { m1, m2 } = st.params;
        const a = ((m2 - m1) / (m1 + m2)) * G_ACC;
        const T = (2 * m1 * m2 * G_ACC) / (m1 + m2);
        const cx = w / 2, py = 54, R = 28;
        draw.line(ctx, cx, 18, cx, py, P.axis, 4);
        draw.circle(ctx, cx, py, R, P.bgAlt, P.ink, 2.4);
        draw.circle(ctx, cx, py, 5, P.ink);
        const shift = clamp(Math.sin(st.t * 1.4) * Math.sign(m2 - m1 || 0) * 32, -48, 48);
        const y1 = h * 0.54 + shift, y2 = h * 0.54 - shift;
        draw.line(ctx, cx - R, py, cx - R, y1 - 18, P.ink, 2);
        draw.line(ctx, cx + R, py, cx + R, y2 - 18, P.ink, 2);
        draw.rect(ctx, cx - R, y1, 44 + m1 * 1.6, 36 + m1 * 0.8, P.primary, P.bg, 6, 0, `${m1} kg`);
        draw.rect(ctx, cx + R, y2, 44 + m2 * 1.6, 36 + m2 * 0.8, P.warm, P.bg, 6, 0, `${m2} kg`);
        draw.arrow(ctx, cx - R, y1 - 24, cx - R, y1 - 54, P.green, 2, "T");
        draw.arrow(ctx, cx + R, y2 - 24, cx + R, y2 - 54, P.green, 2, "T");
        st.memo = { m1, m2, a: Math.abs(a), dir: m2 > m1 ? "m₂ down" : m1 > m2 ? "m₁ down" : "Static", T, load: 2 * T };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Accel |a|", `${fmtNum(m.a, 2)} m/s²`, "accent"],
            ["Tension T", `${fmtNum(m.T, 1)} N`, "green"],
            ["Pulley Load", `${fmtNum(m.load, 1)} N`, "amber"],
          ],
          formula: `T = 2(${m.m1})(${m.m2})g / (${m.m1 + m.m2}) = <b>${fmtNum(m.T, 1)} N</b>  |  ${m.dir}`,
        };
      },
    },

    vcircle: {
      title: "Vertical Circular Motion (String)",
      summary: "Check the critical bottom launch speed u = √(5gR) required to complete a full loop without slacking.",
      sliders: [
        { id: "u", label: "Bottom u", min: 2, max: 12, step: 0.2, value: 7.4, unit: "m/s", dec: 1 },
        { id: "R", label: "Radius R", min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: "m", dec: 1 },
      ],
      presets: [
        { label: "Exact Loop √5gR", set: { u: 7.0, R: 1.0 } },
        { label: "Slack Zone √3gR", set: { u: 5.4, R: 1.0 } },
        { label: "Oscillates √2gR", set: { u: 4.4, R: 1.0 } },
      ],
      tip: "String: loops if u ≥ <b>√(5gR)</b>, oscillates if u ≤ <b>√(2gR)</b>. Massless rod: loops if u ≥ <b>√(4gR)</b>!",
      render(ctx, { w, h, P }, st) {
        const { u, R } = st.params;
        const cx = w * 0.42, cy = h * 0.5;
        const radPx = Math.min(w, h) * 0.36;
        const u5 = Math.sqrt(5 * G_ACC * R), u2 = Math.sqrt(2 * G_ACC * R);
        const loops = u >= u5 - 0.05;
        const osc = u <= u2 + 0.05;
        draw.circle(ctx, cx, cy, radPx, null, P.soft, 1.8);
        let th;
        if (loops) th = st.t * (u / (R * 2.2));
        else if (osc) {
          const maxC = 1 - (u * u) / (2 * G_ACC * R);
          const thMax = Math.acos(clamp(maxC, -1, 1));
          th = thMax * Math.sin(st.t * 2.2);
        } else {
          const cosSlack = (2 - (u * u) / (G_ACC * R)) / 3;
          const thSlack = Math.acos(clamp(cosSlack, -1, 1));
          th = thSlack * (0.5 + 0.5 * Math.sin(st.t * 1.8));
        }
        const bx = cx + radPx * Math.sin(th), by = cy + radPx * Math.cos(th);
        const v2 = Math.max(0, u * u - 2 * G_ACC * R * (1 - Math.cos(th)));
        const Tnorm = v2 / (G_ACC * R) + Math.cos(th);
        draw.line(ctx, cx, cy, bx, by, Tnorm > 0 ? P.ink : P.red, 2, Tnorm > 0 ? null : [4, 3]);
        draw.circle(ctx, cx, cy, 4, P.muted);
        draw.circle(ctx, bx, by, 10, loops ? P.green : osc ? P.primary : P.warm, P.bg, 2);
        const regime = loops ? "FULL LOOP" : osc ? "OSCILLATES" : "SLACKS (PROJECTILE)";
        draw.bars(ctx, [
          { label: "u² / gR", frac: clamp((u * u) / (G_ACC * R) / 7, 0, 1), color: P.primary, valText: fmtNum((u * u) / (G_ACC * R), 2) },
          { label: "T / mg", frac: clamp(Tnorm / 7, 0, 1), color: Tnorm > 0 ? P.green : P.red, valText: fmtNum(Math.max(0, Tnorm), 2) },
        ], w * 0.68, h - 42, w * 0.26, h - 88, P);
        draw.pill(ctx, regime, cx, 26, P, loops ? P.green : osc ? P.primary : P.warm, "center");
        st.memo = { u, R, u5, u2, Tnorm, regime };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Status", m.regime, m.regime === "FULL LOOP" ? "green" : "amber"],
            ["√(5gR)", `${fmtNum(m.u5, 2)} m/s`],
            ["√(2gR)", `${fmtNum(m.u2, 2)} m/s`],
          ],
          formula: `T/mg = v²/gR + cos θ = <b>${fmtNum(Math.max(0, m.Tnorm), 2)}</b>  (critical bottom speed = <b>${fmtNum(m.u5, 2)} m/s</b>)`,
        };
      },
    },

    spring: {
      title: "Spring–Block SHM & Energy Exchange",
      summary: "Live horizontal SHM with position x(t), velocity, restoring force, and continuous KE ↔ PE bars.",
      sliders: [
        { id: "k", label: "Spring k", min: 10, max: 120, step: 5, value: 40, unit: "N/m", dec: 0 },
        { id: "m", label: "Mass m", min: 0.5, max: 8, step: 0.5, value: 2, unit: "kg", dec: 1 },
        { id: "A", label: "Amplitude A", min: 0.2, max: 1.5, step: 0.1, value: 1.0, unit: "m", dec: 1 },
      ],
      tip: "KE and PE oscillate at <b>twice the frequency (2ω)</b> of displacement x(t). At x = ±A/√2, KE equals PE.",
      render(ctx, { w, h, P }, st) {
        const { k, m, A } = st.params;
        const om = Math.sqrt(k / m);
        const xVal = A * Math.cos(om * st.t);
        const vVal = -A * om * Math.sin(om * st.t);
        const E = 0.5 * k * A * A;
        const PE = 0.5 * k * xVal * xVal;
        const KE = Math.max(0, E - PE);
        const wallX = 36, eqX = w * 0.42, scalePx = 58;
        const bx = eqX + xVal * scalePx;
        draw.line(ctx, wallX, 34, wallX, 128, P.axis, 4);
        draw.line(ctx, eqX, 42, eqX, 122, P.soft, 1.4, [4, 3]);
        draw.label(ctx, "x = 0", eqX, 36, P.muted, 9.5, "center");
        draw.coil(ctx, wallX, 82, bx - 22, 82, P.primary, 12, 9, 2.2);
        draw.rect(ctx, bx, 82, 44, 44, P.warm, P.bg, 6, 0, `${m}kg`);
        draw.bars(ctx, [
          { label: "KE", frac: KE / E, color: P.green, valText: fmtNum(KE, 1) },
          { label: "PE", frac: PE / E, color: P.primary, valText: fmtNum(PE, 1) },
          { label: "Total", frac: 1, color: P.accent, valText: fmtNum(E, 1) },
        ], w * 0.72, 134, w * 0.23, 86, P);
        // x(t) trace below
        const plt = plotArea(ctx, { x: 0, y: 152, w, h: h - 152 }, 0, 8, -1.7, 1.7, P, { padL: 42, padB: 24, padT: 10 }).grid(1, 0.85).axes("t (s)", "x");
        plt.plot((t) => A * Math.cos(om * (st.t - 8 + t)), P.primary, 2.2);
        plt.dot(8, xVal, P.warm, 5);
        st.memo = { om, T: TAU / om, E, KE, PE, xVal, vMax: A * om };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Period T", `${fmtNum(m.T, 2)} s`, "accent"],
            ["ω", `${fmtNum(m.om, 2)} rad/s`],
            ["v_max", `${fmtNum(m.vMax, 2)} m/s`, "green"],
            ["Total E", `${fmtNum(m.E, 2)} J`, "amber"],
          ],
          formula: `T = 2π√(m/k) = <b>${fmtNum(m.T, 2)} s</b>  |  KE = ${fmtNum(m.KE, 2)} J, PE = ${fmtNum(m.PE, 2)} J`,
        };
      },
    },

    collision: {
      title: "1-D Collision & Coefficient of Restitution",
      summary: "Conserves momentum across elastic (e = 1), inelastic, and perfectly inelastic (e = 0) impacts.",
      sliders: [
        { id: "m1", label: "Mass m₁", min: 1, max: 10, step: 0.5, value: 3, unit: "kg", dec: 1 },
        { id: "m2", label: "Mass m₂", min: 1, max: 10, step: 0.5, value: 5, unit: "kg", dec: 1 },
        { id: "u1", label: "Initial u₁", min: 1, max: 10, step: 0.5, value: 6, unit: "m/s", dec: 1 },
        { id: "e", label: "Restitution e", min: 0, max: 1, step: 0.05, value: 1, dec: 2 },
      ],
      presets: [
        { label: "Elastic Equal Mass", set: { m1: 4, m2: 4, u1: 6, e: 1 } },
        { label: "Sticky (e = 0)", set: { m1: 3, m2: 5, u1: 6, e: 0 } },
        { label: "Partial (e = 0.5)", set: { m1: 2, m2: 6, u1: 8, e: 0.5 } },
      ],
      tip: "In a <b>1-D elastic collision of equal masses</b>, the two bodies simply swap their velocities. Kinetic energy loss is ΔK = ½μ(u₁−u₂)²(1−e²).",
      render(ctx, { w, h, P }, st) {
        const { m1, m2, u1, e } = st.params;
        const v1 = ((m1 - e * m2) * u1) / (m1 + m2);
        const v2 = ((1 + e) * m1 * u1) / (m1 + m2);
        const K0 = 0.5 * m1 * u1 * u1;
        const K1 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
        const loss = K0 - K1;
        const midX = w * 0.45, y = h * 0.44;
        draw.line(ctx, 24, y + 26, w - 24, y + 26, P.axis, 2);
        const cycle = st.t % 4.4;
        const hitT = 1.6;
        let x1, x2;
        if (cycle < hitT) {
          const dt = hitT - cycle;
          x1 = midX - 24 - u1 * dt * 16;
          x2 = midX + 24;
        } else {
          const dt = cycle - hitT;
          x1 = midX - 24 + v1 * dt * 16;
          x2 = midX + 24 + v2 * dt * 16;
        }
        draw.rect(ctx, x1, y, 42, 42, P.primary, P.bg, 6, 0, `${m1}kg`);
        draw.rect(ctx, x2, y, 46, 46, P.warm, P.bg, 6, 0, `${m2}kg`);
        draw.bars(ctx, [
          { label: "KE Before", frac: 1, color: P.primary, valText: `${fmtNum(K0, 1)} J` },
          { label: "KE After", frac: K1 / K0, color: P.green, valText: `${fmtNum(K1, 1)} J` },
          { label: "KE Lost", frac: loss / K0, color: P.rose, valText: `${fmtNum(loss, 1)} J` },
        ], 60, h - 26, w - 120, h * 0.3, P);
        st.memo = { v1, v2, loss, K0 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["v₁ after", `${fmtNum(m.v1, 2)} m/s`, "accent"],
            ["v₂ after", `${fmtNum(m.v2, 2)} m/s`, "amber"],
            ["KE Lost", `${fmtNum(m.loss, 2)} J`, m.loss > 0.01 ? "rose" : "green"],
          ],
          formula: `p_i = p_f conserved  |  ΔKE = <b>${fmtNum(m.loss, 2)} J</b> (${fmtNum((m.loss / m.K0) * 100, 1)}% dissipated)`,
        };
      },
    },

    rolling: {
      title: "Pure Rolling Race Down an Incline",
      summary: "Compare acceleration a = g sin θ / (1 + I/mR²) for solid sphere, solid disc, hollow sphere, and ring.",
      sliders: [{ id: "ang", label: "Incline θ", min: 10, max: 50, step: 1, value: 25, unit: "°", dec: 0 }],
      tip: "Race winner depends <b>only on β = k²/R²</b> — NOT on mass or radius! Order: Solid sphere (0.4) > Disc (0.5) > Hollow sphere (0.67) > Ring (1).",
      render(ctx, { w, h, P }, st) {
        const th = st.params.ang * DEG;
        const shapes = [
          { name: "Solid Sphere (2/5)", k: 0.4, c: P.green },
          { name: "Solid Disc (1/2)", k: 0.5, c: P.primary },
          { name: "Hollow Sphere (2/3)", k: 2 / 3, c: P.violet },
          { name: "Thin Ring (1)", k: 1.0, c: P.warm },
        ];
        const laneH = (h - 32) / shapes.length;
        const tCycle = st.t % 4.0;
        shapes.forEach((s, idx) => {
          const y0 = 26 + idx * laneH;
          const a = (G_ACC * Math.sin(th)) / (1 + s.k);
          const prog = clamp(0.5 * a * tCycle * tCycle / 18, 0, 1);
          const x = 148 + prog * (w - 196);
          draw.label(ctx, s.name, 14, y0 + 18, P.ink, 11, "left", "600");
          draw.line(ctx, 140, y0 + 24, w - 28, y0 + 24, P.soft, 2);
          draw.circle(ctx, x, y0 + 12, 11, s.c, P.bg, 1.5);
          const spin = (x - 148) / 11;
          draw.line(ctx, x, y0 + 12, x + Math.cos(spin) * 9, y0 + 12 + Math.sin(spin) * 9, P.bg, 2);
        });
        st.memo = { ang: st.params.ang, aSphere: (G_ACC * Math.sin(th)) / 1.4, aRing: (G_ACC * Math.sin(th)) / 2 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["a (Solid Sphere)", `${fmtNum(m.aSphere, 2)} m/s²`, "green"],
            ["a (Ring)", `${fmtNum(m.aRing, 2)} m/s²`, "amber"],
          ],
          formula: `a = g sin(${m.ang}°) / (1 + k²/R²)  →  Solid sphere is <b>${fmtNum(m.aSphere / m.aRing, 2)}×</b> faster than a ring`,
        };
      },
    },

    gfield: {
      title: "Gravitational Field Inside & Outside Earth",
      summary: "Linear rise g ∝ r inside a uniform solid sphere, peaking at the surface, then falling as 1/r² outside.",
      animated: false,
      sliders: [{ id: "r", label: "Distance r/R", min: 0.1, max: 4, step: 0.05, value: 1.0, dec: 2 }],
      presets: [
        { label: "Center (r = 0)", set: { r: 0.1 } },
        { label: "Surface (r = R)", set: { r: 1.0 } },
        { label: "Altitude R (r = 2R)", set: { r: 2.0 } },
      ],
      tip: "Inside a <b>hollow spherical shell</b>, g = 0 everywhere while potential V = −GM/R stays constant (non-zero!).",
      render(ctx, { w, h, P }, st) {
        const r = st.params.r;
        const gVal = r <= 1 ? r : 1 / (r * r);
        const plt = plotArea(ctx, { w, h }, 0, 4, 0, 1.18, P).grid(0.5, 0.25).axes("r / R", "g / g₀", 1, 0.25);
        plt.shade((x) => (x <= 1 ? x : 0), P.fillSoft, 0, 1);
        plt.plot((x) => (x <= 1 ? x : 1 / (x * x)), P.primary, 2.8, 0, 4);
        plt.vline(1, P.warm, [4, 4], 1.2);
        plt.dot(r, gVal, P.warm, 6, `g=${fmtNum(gVal, 2)}g₀`, P);
        st.memo = { r, gVal, inside: r < 1 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["r / R", fmtNum(m.r, 2)],
            ["g / g₀", fmtNum(m.gVal, 3), "accent"],
            ["Region", m.inside ? "Inside (∝ r)" : "Outside (∝ 1/r²)", m.inside ? "green" : "amber"],
          ],
          formula: m.inside ? `g = g₀(r/R) = <b>${fmtNum(m.gVal, 3)} g₀</b>` : `g = g₀(R/r)² = <b>${fmtNum(m.gVal, 3)} g₀</b>`,
        };
      },
    },

    orbit: {
      title: "Orbital Trajectories & Escape Speed",
      summary: "Launch speed ratio v / v_o transitions the path from bound ellipse → circle → parabola (escape).",
      sliders: [{ id: "ratio", label: "v / v_orbital", min: 0.75, max: 1.5, step: 0.02, value: 1.0, dec: 2 }],
      presets: [
        { label: "Circle (1.00)", set: { ratio: 1.0 } },
        { label: "Ellipse (1.20)", set: { ratio: 1.2 } },
        { label: "Escape (√2 ≈ 1.41)", set: { ratio: 1.42 } },
      ],
      tip: "Escape speed v_e = <b>√2 · v_o</b>. Total energy E < 0 (bound), E = 0 (parabola), E > 0 (hyperbola).",
      render(ctx, { w, h, P }, st) {
        const k = st.params.ratio;
        const cx = w * 0.42, cy = h * 0.5, r0 = 58;
        draw.glow(ctx, cx, cy, 42, P.primary, 0.25);
        draw.circle(ctx, cx, cy, 20, P.primary, P.bg, 2);
        const e = Math.abs(k * k - 1);
        const isEsc = k >= Math.SQRT2;
        ctx.save();
        ctx.strokeStyle = isEsc ? P.rose : P.green;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const th = isEsc ? (-1.5 + (3.0 * i) / 180) : (TAU * i) / 180;
          const denom = 1 + (k * k - 1) * Math.cos(th);
          if (denom <= 0.12) continue;
          const rad = (r0 * k * k) / denom;
          if (rad > Math.max(w, h)) continue;
          const px = cx + rad * Math.cos(th), py = cy - rad * Math.sin(th);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
        const thA = st.t * 1.4;
        const rA = isEsc ? (r0 * k * k) / Math.max(0.2, 1 + (k * k - 1) * Math.cos((st.t % 2.4) - 1.2)) : (r0 * k * k) / (1 + (k * k - 1) * Math.cos(thA));
        const angA = isEsc ? (st.t % 2.4) - 1.2 : thA;
        draw.circle(ctx, cx + rA * Math.cos(angA), cy - rA * Math.sin(angA), 6, P.warm, P.bg, 1.5);
        st.memo = { k, e: isEsc ? k * k - 1 : e, type: k >= Math.SQRT2 ? (k > 1.43 ? "Hyperbola" : "Parabola") : Math.abs(k - 1) < 0.03 ? "Circle" : "Ellipse" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Trajectory", m.type, m.k >= Math.SQRT2 ? "rose" : "green"],
            ["v / v_o", fmtNum(m.k, 2), "accent"],
            ["v / v_e", fmtNum(m.k / Math.SQRT2, 2)],
          ],
          formula: `E_tot = (v²/v_o² − 2)·GMm/(2R)  →  <b>${m.type}</b>`,
        };
      },
    },

    pendulum: {
      title: "Simple Pendulum",
      summary: "Small-angle oscillation period T = 2π√(L/g) — completely independent of bob mass.",
      sliders: [
        { id: "L", label: "Length L", min: 0.3, max: 3.0, step: 0.1, value: 1.0, unit: "m", dec: 1 },
        { id: "g", label: "Gravity g", min: 1.6, max: 20, step: 0.2, value: 9.8, unit: "m/s²", dec: 1 },
        { id: "a0", label: "Angle θ₀", min: 5, max: 40, step: 1, value: 18, unit: "°", dec: 0 },
      ],
      tip: "In a lift accelerating upward by <b>a</b>, replace g with <b>g_eff = g + a</b>. In free fall (g_eff = 0), T → ∞.",
      render(ctx, { w, h, P }, st) {
        const { L, g, a0 } = st.params;
        const om = Math.sqrt(g / L);
        const th = a0 * DEG * Math.cos(om * st.t);
        const px = w / 2, py = 28, lenPx = clamp(L * 82, 58, h - 68);
        const bx = px + lenPx * Math.sin(th), by = py + lenPx * Math.cos(th);
        draw.line(ctx, px - 56, py, px + 56, py, P.axis, 4);
        draw.line(ctx, px, py, px, py + lenPx + 12, P.soft, 1.2, [4, 3]);
        draw.line(ctx, px, py, bx, by, P.ink, 2);
        draw.circle(ctx, bx, by, 13, P.warm, P.bg, 2);
        st.memo = { T: TAU / om, f: om / TAU, L, g };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Period T", `${fmtNum(m.T, 2)} s`, "accent"],
            ["Frequency f", `${fmtNum(m.f, 2)} Hz`],
          ],
          formula: `T = 2π√(${fmtNum(m.L, 1)} / ${fmtNum(m.g, 1)}) = <b>${fmtNum(m.T, 2)} s</b>`,
        };
      },
    },

    waves: {
      title: "Wave Superposition & Standing Waves",
      summary: "Two harmonic waves combine in real time — flip direction to lock stationary nodes and antinodes.",
      modes: [{ id: "dir", label: "Second Wave", value: "opp", options: [["opp", "Opposite (Standing)"], ["same", "Same (Interference)"]] }],
      sliders: [{ id: "phi", label: "Phase Δφ", min: 0, max: 360, step: 15, value: 0, unit: "°", dec: 0 }],
      tip: "Between two adjacent nodes of a standing wave, distance is <b>λ/2</b> and all particles vibrate in the exact same phase.",
      render(ctx, { w, h, P }, st) {
        const s = st.params.dir === "same" ? -1 : 1;
        const phi = st.params.phi * DEG;
        const t = st.t * 2.2;
        const plt = plotArea(ctx, { w, h }, 0, 12, -2.3, 2.3, P, { padL: 16, padR: 16, padB: 18 }).grid(1.5, 1);
        plt.hline(0, P.axis, null, 1.2);
        plt.plot((x) => Math.sin(x - t), P.soft, 1.5, 0, 12, 180, [4, 3]);
        plt.plot((x) => Math.sin(x + s * t + phi), P.soft, 1.5, 0, 12, 180, [4, 3]);
        plt.plot((x) => Math.sin(x - t) + Math.sin(x + s * t + phi), P.primary, 2.8, 0, 12, 200);
        st.memo = { standing: st.params.dir === "opp", amp: st.params.dir === "same" ? 2 * Math.abs(Math.cos(phi / 2)) : 2 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Pattern", m.standing ? "Standing Wave" : "Travelling Sum", "accent"],
            ["Peak Amp", `${fmtNum(m.amp, 2)} A`, "green"],
          ],
          formula: m.standing ? `y = 2A sin(kx)·cos(ωt)  →  fixed nodes at kx = nπ` : `A_res = 2A cos(Δφ/2) = <b>${fmtNum(m.amp, 2)} A</b>`,
        };
      },
    },

    string: {
      title: "Harmonics: Stretched String & Organ Pipes",
      summary: "Visualize nodes (N), antinodes (A), and allowed harmonic numbers for strings and open/closed pipes.",
      modes: [{ id: "sys", label: "System", value: "str", options: [["str", "String / Open Pipe"], ["cls", "Closed Organ Pipe"]] }],
      sliders: [{ id: "n", label: "Harmonic n", min: 1, max: 5, step: 1, value: 2, dec: 0 }],
      tip: "A closed organ pipe supports <b>only odd harmonics (1, 3, 5…)</b>; an open pipe or string supports all integers (1, 2, 3…).",
      render(ctx, { w, h, P }, st) {
        const isClosed = st.params.sys === "cls";
        const n = isClosed ? st.params.n * 2 - 1 : st.params.n;
        const osc = Math.cos(st.t * 4.0);
        const plt = plotArea(ctx, { w, h }, 0, 1, -1.35, 1.35, P, { padL: 34, padR: 34, padB: 20 });
        plt.hline(0, P.axis, null, 1.2);
        const fn = (x) => (isClosed ? Math.sin((n * Math.PI * x) / 2) : Math.sin(n * Math.PI * x));
        plt.plot(fn, P.soft, 1.5, 0, 1, 180, [4, 3]);
        plt.plot((x) => -fn(x), P.soft, 1.5, 0, 1, 180, [4, 3]);
        plt.plot((x) => fn(x) * osc, P.primary, 3, 0, 1, 180);
        draw.line(ctx, plt.px(0), 22, plt.px(0), h - 22, P.ink, 3);
        if (!isClosed) draw.line(ctx, plt.px(1), 22, plt.px(1), h - 22, P.ink, 3);
        st.memo = { n, isClosed, lam: isClosed ? `4L/${n}` : `2L/${n}` };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Harmonic", `${m.n}${m.n === 1 ? "st" : m.n === 2 ? "nd" : m.n === 3 ? "rd" : "th"}`, "accent"],
            ["Wavelength", m.lam, "amber"],
          ],
          formula: m.isClosed ? `f_${m.n} = ${m.n}v / 4L  (odd harmonics only)` : `f_${m.n} = ${m.n}v / 2L  (all integers)`,
        };
      },
    },

    doppler: {
      title: "Doppler Effect Wavefronts",
      summary: "Animated wavefront circles bunch ahead of a moving source (higher f') and stretch behind (lower f').",
      sliders: [{ id: "vs", label: "Source v_s / v", min: 0, max: 0.85, step: 0.05, value: 0.4, dec: 2 }],
      tip: "General formula: f' = f (v ± v_o) / (v ∓ v_s). Use the mnemonic <b>\"Top = Observer, approaching raises pitch\"</b>.",
      render(ctx, { w, h, P }, st) {
        const beta = st.params.vs;
        const speed = 78;
        const cy = h / 2, sx = ((w * 0.25) + st.t * beta * speed) % (w * 0.72) + w * 0.14;
        for (let k = 1; k <= 8; k++) {
          const age = k * 0.36 + (st.t % 0.36);
          const ox = sx - beta * speed * age;
          const r = speed * age;
          if (r > w) continue;
          ctx.save();
          ctx.strokeStyle = P.primary;
          ctx.globalAlpha = clamp(1 - r / (w * 0.55), 0.12, 0.75);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(ox, cy, r, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }
        draw.circle(ctx, sx, cy, 8, P.warm, P.bg, 2);
        draw.pill(ctx, "Ahead: higher f'", w - 16, 28, P, P.green, "right");
        draw.pill(ctx, "Behind: lower f'", 16, 28, P, P.rose, "left");
        st.memo = { beta, fFront: 1 / (1 - beta), fBack: 1 / (1 + beta) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["f_front / f₀", fmtNum(m.fFront, 2), "green"],
            ["f_back / f₀", fmtNum(m.fBack, 2), "rose"],
          ],
          formula: `f_front = f₀ / (1 − ${fmtNum(m.beta, 2)}) = <b>${fmtNum(m.fFront, 2)} f₀</b>  |  f_back = <b>${fmtNum(m.fBack, 2)} f₀</b>`,
        };
      },
    },

    stressstrain: {
      title: "Stress–Strain Curve (Hooke's Law)",
      summary: "Trace a ductile wire from proportional limit → yield → UTS → fracture point.",
      animated: false,
      sliders: [{ id: "e", label: "Strain ε", min: 0, max: 0.95, step: 0.02, value: 0.25, dec: 2 }],
      tip: "Area under the stress–strain curve up to elastic limit equals <b>modulus of resilience = ½ σ²/Y</b> (energy per unit volume).",
      render(ctx, { w, h, P }, st) {
        const e = st.params.e;
        const f = (x) => x < 0.22 ? x * 3.1 : x < 0.34 ? 0.682 + Math.sin((x - 0.22) * 26) * 0.03 : x < 0.68 ? 0.68 + 0.28 * Math.sin(((x - 0.34) / 0.34) * (Math.PI / 2)) : 0.96 - (x - 0.68) * 0.9;
        const plt = plotArea(ctx, { w, h }, 0, 1, 0, 1.1, P).grid(0.2, 0.2).axes("Strain ε", "Stress σ", 0.2);
        plt.shade(f, P.fillGreen, 0, Math.min(e, 0.22));
        plt.plot(f, P.primary, 2.8, 0, 0.95);
        plt.dot(e, f(e), P.warm, 6, e < 0.22 ? "Elastic" : e < 0.34 ? "Yield" : e < 0.72 ? "UTS region" : "Necking", P);
        st.memo = { e, sig: f(e), region: e < 0.22 ? "Elastic (Hooke's Law)" : e < 0.34 ? "Yield Plateau" : e < 0.72 ? "Strain Hardening" : "Necking → Fracture" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Region", m.region, m.e < 0.22 ? "green" : "amber"],
            ["Rel. Stress", fmtNum(m.sig, 2), "accent"],
          ],
          formula: `Young's Modulus Y = slope of linear region (0 → 0.22)  |  Current σ = <b>${fmtNum(m.sig, 2)}</b>`,
        };
      },
    },

    buoyancy: {
      title: "Archimedes' Principle & Floatation",
      summary: "Submerged fraction equals ρ_body / ρ_fluid until the object sinks completely.",
      sliders: [
        { id: "rb", label: "ρ_body", min: 0.2, max: 1.8, step: 0.05, value: 0.65, unit: "g/cc", dec: 2 },
        { id: "rf", label: "ρ_fluid", min: 0.6, max: 2.0, step: 0.05, value: 1.0, unit: "g/cc", dec: 2 },
      ],
      tip: "If ice containing a floating <b>air bubble</b> melts, water level stays unchanged. If it contains a <b>lead shot</b>, the level <b>falls</b>!",
      render(ctx, { w, h, P }, st) {
        const { rb, rf } = st.params;
        const frac = clamp(rb / rf, 0, 1);
        const surfY = h * 0.42;
        ctx.fillStyle = P.fillSoft;
        ctx.fillRect(w * 0.16, surfY, w * 0.68, h * 0.48);
        draw.line(ctx, w * 0.16, surfY, w * 0.84, surfY, P.primary, 2.2);
        const bob = rb <= rf ? Math.sin(st.t * 2.5) * 3 : 0;
        const size = 66;
        const cy = rb > rf ? h * 0.9 - size / 2 : surfY + (frac - 0.5) * size + bob;
        draw.rect(ctx, w / 2, cy, size, size, P.warm, P.bg, 6, 0, `${fmtNum(rb, 2)}`);
        draw.arrow(ctx, w / 2 + 52, cy, w / 2 + 52, cy - 42 * Math.min(1, rf / rb), P.green, 2.2, "F_B");
        draw.arrow(ctx, w / 2 - 52, cy, w / 2 - 52, cy + 42, P.red, 2.2, "mg");
        st.memo = { rb, rf, frac, floats: rb <= rf };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["State", m.floats ? "Floats" : "Sinks", m.floats ? "green" : "rose"],
            ["Submerged", `${fmtNum(m.frac * 100, 1)}%`, "accent"],
          ],
          formula: `V_sub / V = ρ_body / ρ_fluid = ${fmtNum(m.rb, 2)} / ${fmtNum(m.rf, 2)} = <b>${fmtNum(m.frac * 100, 1)}%</b>`,
        };
      },
    },

    bernoulli: {
      title: "Continuity & Bernoulli's Principle",
      summary: "Narrowing the pipe accelerates flow (A₁v₁ = A₂v₂) and drops static pressure.",
      sliders: [{ id: "r2", label: "Throat r₂/r₁", min: 0.4, max: 1.0, step: 0.05, value: 0.6, dec: 2 }],
      tip: "Dynamic pressure term is <b>½ρv²</b> — when diameter halves, speed becomes <b>4×</b> and dynamic pressure jumps <b>16×</b>!",
      render(ctx, { w, h, P }, st) {
        const r = st.params.r2;
        const cy = h * 0.52, r1 = 56, r2 = r1 * r;
        const prof = (u) => r1 - (r1 - r2) * Math.exp(-(((u - 0.5) * 4.2) ** 2));
        ctx.save();
        ctx.fillStyle = P.fillSoft;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const u = i / 60; const x = 40 + u * (w - 80); const y = cy - prof(u); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        for (let i = 60; i >= 0; i--) { const u = i / 60; const x = 40 + u * (w - 80); const y = cy + prof(u); ctx.lineTo(x, y); }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = P.primary; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        for (let k = 0; k < 10; k++) {
          const u = ((st.t * 0.35 + k / 10) % 1);
          const x = 40 + u * (w - 80);
          draw.circle(ctx, x, cy + Math.sin(k * 2.1) * prof(u) * 0.55, 4, P.warm);
        }
        const vRatio = 1 / (r * r);
        draw.pill(ctx, `v₂ = ${fmtNum(vRatio, 2)} v₁`, w / 2, cy - r2 - 14, P, P.warm, "center");
        st.memo = { r, vRatio, dP: 0.5 * (vRatio * vRatio - 1) };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Speed Ratio v₂/v₁", `${fmtNum(m.vRatio, 2)}×`, "accent"],
            ["Area Ratio A₂/A₁", fmtNum(m.r * m.r, 2)],
          ],
          formula: `A₁v₁ = A₂v₂  →  v₂/v₁ = (r₁/r₂)² = <b>${fmtNum(m.vRatio, 2)}</b>  (static P drops as v rises)`,
        };
      },
    },

    terminal: {
      title: "Stokes' Law & Terminal Velocity",
      summary: "Viscous drag grows with speed until F_drag + F_buoyancy = mg, capping speed at v_t.",
      sliders: [
        { id: "r", label: "Drop Radius", min: 0.5, max: 2.5, step: 0.1, value: 1.2, unit: "mm", dec: 1 },
        { id: "eta", label: "Viscosity η", min: 0.5, max: 3.0, step: 0.1, value: 1.0, dec: 1 },
      ],
      tip: "Terminal speed scales as <b>v_t ∝ r²</b>. Doubling radius makes a raindrop fall <b>4× faster</b>!",
      render(ctx, { w, h, P }, st) {
        const { r, eta } = st.params;
        const vt = (r * r) / eta;
        const plt = plotArea(ctx, { w, h }, 0, 5, 0, Math.max(4, vt * 1.2), P).grid(1, 1).axes("t", "v");
        plt.plot((t) => vt * (1 - Math.exp(-t * 1.3)), P.primary, 2.8, 0, 5);
        plt.hline(vt, P.warm, [4, 4], 1.4);
        draw.label(ctx, `v_t = ${fmtNum(vt, 2)}`, plt.px(4.8), plt.py(vt) - 6, P.warm, 11, "right", "700");
        const tc = st.t % 5;
        plt.dot(tc, vt * (1 - Math.exp(-tc * 1.3)), P.green, 5.5);
        st.memo = { vt, r, eta };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Terminal v_t", `${fmtNum(m.vt, 2)} (rel)`, "accent"],
            ["Radius r", `${fmtNum(m.r, 1)} mm`],
          ],
          formula: `v_t = 2r²(ρ − σ)g / (9η)  ∝  r²/η = <b>${fmtNum(m.vt, 2)}</b>`,
        };
      },
    },

    capillary: {
      title: "Capillary Rise & Jurin's Law",
      summary: "Narrower tubes lift wetting liquids higher: h = 2T cos θ / (ρgr).",
      animated: false,
      sliders: [
        { id: "r", label: "Radius r", min: 0.2, max: 1.5, step: 0.05, value: 0.5, unit: "mm", dec: 2 },
        { id: "ang", label: "Contact θ", min: 0, max: 140, step: 5, value: 0, unit: "°", dec: 0 },
      ],
      tip: "For <b>θ > 90°</b> (mercury in glass), cos θ is negative so the liquid is <b>depressed</b> below the outside surface!",
      render(ctx, { w, h, P }, st) {
        const { r, ang } = st.params;
        const hMm = (15 * Math.cos(ang * DEG)) / r;
        const surfY = h * 0.58;
        ctx.fillStyle = P.fillSoft;
        ctx.fillRect(w * 0.18, surfY, w * 0.64, h * 0.34);
        draw.line(ctx, w * 0.18, surfY, w * 0.82, surfY, P.primary, 2);
        const tw = clamp(r * 34, 14, 58);
        const colY = clamp(surfY - hMm * 3.2, 24, h * 0.86);
        draw.rect(ctx, w / 2, (colY + h * 0.92) / 2, tw, h * 0.92 - colY, P.primary, null, 0);
        draw.line(ctx, w / 2 - tw / 2, 18, w / 2 - tw / 2, h * 0.92, P.ink, 2);
        draw.line(ctx, w / 2 + tw / 2, 18, w / 2 + tw / 2, h * 0.92, P.ink, 2);
        draw.pill(ctx, `h = ${fmtNum(hMm, 1)} mm`, w / 2 + tw / 2 + 14, colY + 6, P, hMm >= 0 ? P.green : P.rose, "left");
        st.memo = { r, ang, hMm };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Rise / Dep.", `${fmtNum(m.hMm, 1)} mm`, m.hMm >= 0 ? "green" : "rose"],
            ["Angle θ", `${m.ang}°`],
          ],
          formula: `h = 2T cos(${m.ang}°) / (ρgr) = <b>${fmtNum(m.hMm, 1)} mm</b>`,
        };
      },
    },

    radiation: {
      title: "Blackbody Spectrum & Wien's Law",
      summary: "Higher temperature shifts λ_max left (Wien) and explodes total power as T⁴ (Stefan–Boltzmann).",
      animated: false,
      sliders: [{ id: "T", label: "Temp T", min: 2000, max: 8000, step: 100, value: 5200, unit: "K", dec: 0 }],
      tip: "Wien constant b = 2.898 × 10⁻³ m·K. If T doubles, λ_max <b>halves</b> and radiated power increases <b>16×</b>.",
      render(ctx, { w, h, P }, st) {
        const T = st.params.T;
        const lMax = (2.898e6) / T;
        const planck = (nm) => {
          const x = (1.4388e7) / (nm * T);
          return x > 40 ? 0 : (1 / ((nm / 1000) ** 5 * (Math.exp(x) - 1)));
        };
        const peak = Math.max(1e-6, planck(lMax));
        const plt = plotArea(ctx, { w, h }, 150, 2200, 0, 1.15, P).grid(400, 0.25).axes("λ (nm)", "I / I_max", 400);
        for (let nm = 380; nm <= 740; nm += 10) {
          ctx.fillStyle = nmToRgb(nm, 0.16);
          ctx.fillRect(plt.px(nm), plt.py(1.15), plt.sx * 10 + 1, plt.py(0) - plt.py(1.15));
        }
        plt.plot((nm) => planck(nm) / peak, P.warm, 2.8, 150, 2200, 240);
        if (lMax >= 150 && lMax <= 2200) {
          plt.vline(lMax, P.accent, [4, 4]);
          plt.dot(lMax, 1, P.accent, 5, `λ_max=${Math.round(lMax)} nm`, P);
        }
        st.memo = { T, lMax, pRatio: (T / 5000) ** 4 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["λ_max", `${Math.round(m.lMax)} nm`, "accent"],
            ["P / P(5000K)", `${fmtNum(m.pRatio, 2)}×`, "amber"],
          ],
          formula: `λ_max·T = b = 2.898×10⁶ nm·K  →  λ_max = <b>${Math.round(m.lMax)} nm</b>`,
        };
      },
    },

    cooling: {
      title: "Newton's Law of Cooling & Phase Curve",
      summary: "Toggle between exponential cooling toward T₀ and flat latent-heat phase plateaus.",
      animated: false,
      modes: [{ id: "mode", label: "Curve", value: "cool", options: [["cool", "Newton Cooling"], ["heat", "Heating / Latent Heat"]] }],
      sliders: [{ id: "k", label: "Rate k", min: 0.05, max: 0.35, step: 0.02, value: 0.14, dec: 2 }],
      tip: "In JEE questions, the average-temperature approximation works accurately only when excess temperature ΔT is small.",
      render(ctx, { w, h, P }, st) {
        if (st.params.mode === "cool") {
          const k = st.params.k;
          const plt = plotArea(ctx, { w, h }, 0, 20, 0, 100, P).grid(4, 20).axes("t (min)", "T (°C)", 4, 20);
          plt.hline(25, P.muted, [4, 4]);
          plt.plot((t) => 25 + 70 * Math.exp(-k * t), P.primary, 2.8);
          st.memo = { mode: "cool", t10: 25 + 70 * Math.exp(-k * 10), k };
        } else {
          const f = (q) => q < 1 ? -20 + 20 * q : q < 3.6 ? 0 : q < 5.2 ? ((q - 3.6) / 1.6) * 100 : q < 9.2 ? 100 : 100 + (q - 9.2) * 28;
          const plt = plotArea(ctx, { w, h }, 0, 10.5, -25, 135, P).grid(2, 25).axes("Heat Q", "T (°C)", 2, 25);
          plt.plot(f, P.warm, 2.8, 0, 10.5, 220);
          draw.pill(ctx, "L_fusion", plt.px(2.3), plt.py(0) - 10, P, P.primary, "center");
          draw.pill(ctx, "L_vap", plt.px(7.2), plt.py(100) - 10, P, P.rose, "center");
          st.memo = { mode: "heat" };
        }
      },
      readout(st) {
        return st.memo.mode === "cool"
          ? { metrics: [["T(10 min)", `${fmtNum(st.memo.t10, 1)} °C`, "accent"]], formula: `T(t) = 25 + 70·e^(−${fmtNum(st.memo.k, 2)}t)` }
          : { metrics: [["Ice → Steam", "Flat plateaus", "amber"]], formula: `During melting & boiling, <b>ΔT = 0</b> while Q = mL` };
      },
    },

    ktg: {
      title: "Maxwell–Boltzmann Gas Speeds",
      summary: "Animated particle speeds scale with √T while showing v_mp < v_avg < v_rms.",
      sliders: [{ id: "T", label: "Temp T", min: 100, max: 900, step: 25, value: 300, unit: "K", dec: 0 }],
      tip: "Remember the speed ratio: <b>v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.13 : 1.22</b>.",
      render(ctx, { w, h, P }, st) {
        const T = st.params.T;
        const vmp = Math.sqrt(T / 300);
        const plt = plotArea(ctx, { w, h }, 0, 4.2, 0, 1.0, P).grid(1, 0.25).axes("v (rel)", "f(v)", 1);
        const mb = (v) => 4 / Math.sqrt(Math.PI) * (v * v / (vmp ** 3)) * Math.exp(-(v * v) / (vmp * vmp));
        plt.shade(mb, P.fillSoft, 0, 4.2);
        plt.plot(mb, P.primary, 2.8, 0, 4.2, 220);
        const vavg = vmp * 1.128, vrms = vmp * 1.225;
        plt.vline(vmp, P.green, [3, 3]);
        plt.vline(vavg, P.accent, [3, 3]);
        plt.vline(vrms, P.rose, [3, 3]);
        st.memo = { T, vmp, vavg, vrms };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["v_mp", fmtNum(m.vmp, 2), "green"],
            ["v_avg", fmtNum(m.vavg, 2), "amber"],
            ["v_rms", fmtNum(m.vrms, 2), "rose"],
          ],
          formula: `At T = ${m.T} K: v_rms = √(3RT/M) scales as <b>√T</b>  (always v_mp < v_avg < v_rms)`,
        };
      },
    },

    pv: {
      title: "Thermodynamic P–V Processes",
      summary: "Shaded area under the curve equals work done W = ∫P dV across isothermal, adiabatic, and isobaric paths.",
      animated: false,
      modes: [{ id: "proc", label: "Process", value: "iso", options: [["iso", "Isothermal"], ["adi", "Adiabatic"], ["isob", "Isobaric"]] }],
      sliders: [
        { id: "V2", label: "Final V₂", min: 1.2, max: 3.4, step: 0.1, value: 2.5, dec: 1 },
        { id: "g", label: "γ = Cₚ/Cᵥ", min: 1.2, max: 1.67, step: 0.01, value: 1.4, dec: 2 },
      ],
      tip: "For the same expansion from V₁ to V₂, the <b>adiabatic curve is steeper</b> (slope γP/V vs P/V) and does <b>less work</b> than isothermal.",
      render(ctx, { w, h, P }, st) {
        const { proc, V2, g } = st.params;
        const fn = proc === "iso" ? (v) => 1 / v : proc === "adi" ? (v) => Math.pow(1 / v, g) : () => 1;
        const plt = plotArea(ctx, { w, h }, 0.5, 3.6, 0, 1.4, P).grid(0.5, 0.35).axes("V", "P", 0.5);
        plt.shade(fn, P.fillSoft, 1, V2);
        plt.plot((v) => 1 / v, P.soft, 1.5, 0.75, 3.5, 160, [4, 3]);
        plt.plot(fn, P.primary, 2.8, 0.75, 3.5);
        plt.dot(1, fn(1), P.green, 5, "1");
        plt.dot(V2, fn(V2), P.warm, 5.5, "2");
        const W = proc === "iso" ? Math.log(V2) : proc === "adi" ? (1 - Math.pow(V2, 1 - g)) / (g - 1) : V2 - 1;
        st.memo = { proc, V2, g, W };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Work W", `${fmtNum(m.W, 3)} P₁V₁`, "accent"]],
          formula: m.proc === "iso" ? `W = P₁V₁ ln(V₂/V₁) = <b>${fmtNum(m.W, 3)}</b>` : m.proc === "adi" ? `W = (P₁V₁−P₂V₂)/(γ−1) = <b>${fmtNum(m.W, 3)}</b>` : `W = PΔV = <b>${fmtNum(m.W, 3)}</b>`,
        };
      },
    },

    carnot: {
      title: "Carnot Engine Efficiency & P–V Loop",
      summary: "Maximum possible efficiency η = 1 − T_cold / T_hot between two thermal reservoirs.",
      sliders: [
        { id: "Th", label: "T_hot", min: 400, max: 1200, step: 25, value: 800, unit: "K", dec: 0 },
        { id: "Tc", label: "T_cold", min: 200, max: 600, step: 25, value: 300, unit: "K", dec: 0 },
      ],
      tip: "Always convert temperatures to <b>Kelvin</b> before computing η! Lowering T_cold increases η more effectively than raising T_hot by the same ΔT.",
      render(ctx, { w, h, P }, st) {
        const Th = Math.max(st.params.Th, st.params.Tc + 50);
        const Tc = st.params.Tc;
        const eta = 1 - Tc / Th;
        const plt = plotArea(ctx, { w, h }, 0, 1300, 0, 100, P).grid(200, 25).axes("T_hot (K)", "η (%)", 200, 25);
        plt.plot((t) => Math.max(0, (1 - Tc / t) * 100), P.primary, 2.8, Tc, 1300);
        plt.dot(Th, eta * 100, P.warm, 6, `η=${fmtNum(eta * 100, 1)}%`, P);
        st.memo = { Th, Tc, eta: eta * 100 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Efficiency η", `${fmtNum(m.eta, 1)}%`, "accent"], ["COP_ref", fmtNum(m.Tc / (m.Th - m.Tc), 2), "green"]],
          formula: `η = 1 − ${m.Tc}/${m.Th} = <b>${fmtNum(m.eta, 1)}%</b>`,
        };
      },
    },

    efield: {
      title: "Electrostatic Dipole Field Lines",
      summary: "Visualize electric field vectors around two point charges q₁ and q₂ separated on the x-axis.",
      animated: false,
      modes: [{ id: "cfg", label: "Pair", value: "dip", options: [["dip", "Dipole (+q, −q)"], ["same", "Like (+q, +q)"]] }],
      tip: "For a dipole, the field on the <b>axial line</b> is <b>2× stronger</b> than at the same distance on the equatorial line.",
      render(ctx, { w, h, P }, st) {
        const q1 = 1, q2 = st.params.cfg === "dip" ? -1 : 1;
        const c1 = [w * 0.34, h / 2], c2 = [w * 0.66, h / 2];
        for (let r = 24; r < w; r += 34) {
          for (let y = 24; y < h; y += 34) {
            const dx1 = r - c1[0], dy1 = y - c1[1], d1 = Math.hypot(dx1, dy1) ** 3 + 500;
            const dx2 = r - c2[0], dy2 = y - c2[1], d2 = Math.hypot(dx2, dy2) ** 3 + 500;
            const ex = (q1 * dx1) / d1 + (q2 * dx2) / d2;
            const ey = (q1 * dy1) / d1 + (q2 * dy2) / d2;
            const mag = Math.hypot(ex, ey);
            if (mag < 1e-9) continue;
            draw.arrow(ctx, r, y, r + (ex / mag) * 18, y + (ey / mag) * 18, P.primary, 1.4);
          }
        }
        draw.circle(ctx, c1[0], c1[1], 14, P.rose, P.bg, 2);
        draw.label(ctx, "+q", c1[0], c1[1] + 4, "#fff", 11, "center", "700");
        draw.circle(ctx, c2[0], c2[1], 14, q2 < 0 ? P.primary : P.rose, P.bg, 2);
        draw.label(ctx, q2 < 0 ? "−q" : "+q", c2[0], c2[1] + 4, "#fff", 11, "center", "700");
        st.memo = { dip: q2 < 0 };
      },
      readout(st) {
        return {
          metrics: [["Midpoint E", st.memo.dip ? "Non-zero (→)" : "Zero (null pt)", st.memo.dip ? "accent" : "green"]],
          formula: st.memo.dip ? `Midpoint V = 0, E = <b>2kq/a²</b> toward −q` : `Midpoint E = 0, V = <b>2kq/a</b>`,
        };
      },
    },

    rc: {
      title: "RC Circuit Charging & Discharging",
      summary: "Exponential capacitor voltage V(t) controlled by time constant τ = RC.",
      animated: false,
      modes: [{ id: "mode", label: "Mode", value: "chg", options: [["chg", "Charging"], ["dis", "Discharging"]] }],
      sliders: [
        { id: "R", label: "Resistance R", min: 1, max: 20, step: 1, value: 5, unit: "kΩ", dec: 0 },
        { id: "C", label: "Capacitance C", min: 10, max: 200, step: 10, value: 100, unit: "μF", dec: 0 },
      ],
      tip: "After <b>t = τ = RC</b>, a charging capacitor reaches <b>63.2%</b> of V₀ (discharging falls to <b>36.8%</b>). At steady state, capacitor acts as an open circuit.",
      render(ctx, { w, h, P }, st) {
        const tau = st.params.R * st.params.C / 1000; // s
        const chg = st.params.mode === "chg";
        const f = (t) => chg ? 1 - Math.exp(-t / tau) : Math.exp(-t / tau);
        const plt = plotArea(ctx, { w, h }, 0, Math.max(4, tau * 4.5), 0, 1.15, P).grid(tau, 0.25).axes("t (s)", "V / V₀");
        plt.plot(f, P.primary, 2.8);
        plt.vline(tau, P.warm, [4, 4]);
        plt.dot(tau, f(tau), P.warm, 5.5, `τ=${fmtNum(tau, 2)}s`, P);
        st.memo = { tau, val: f(tau) * 100, chg };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Time Constant τ", `${fmtNum(m.tau, 2)} s`, "accent"], ["At t = τ", `${fmtNum(m.val, 1)}% V₀`, "amber"]],
          formula: `τ = RC = <b>${fmtNum(m.tau, 2)} s</b>  |  ${m.chg ? "V = V₀(1 − e^(−t/τ))" : "V = V₀e^(−t/τ)"}`,
        };
      },
    },

    wheatstone: {
      title: "Balanced Wheatstone Bridge",
      summary: "Adjust R₁, R₂, R₃, R₄ to null the galvanometer current when R₁R₄ = R₂R₃.",
      animated: false,
      sliders: [
        { id: "r1", label: "R₁", min: 10, max: 100, step: 5, value: 40, unit: "Ω", dec: 0 },
        { id: "r2", label: "R₂", min: 10, max: 100, step: 5, value: 60, unit: "Ω", dec: 0 },
        { id: "r3", label: "R₃", min: 10, max: 100, step: 5, value: 20, unit: "Ω", dec: 0 },
        { id: "r4", label: "R₄", min: 10, max: 100, step: 5, value: 30, unit: "Ω", dec: 0 },
      ],
      presets: [{ label: "Balance Bridge", set: { r1: 40, r2: 60, r3: 20, r4: 30 } }],
      tip: "When balanced (<b>R₁/R₂ = R₃/R₄</b>), swapping the battery and galvanometer keeps the bridge balanced!",
      render(ctx, { w, h, P }, st) {
        const { r1, r2, r3, r4 } = st.params;
        const vb = (10 * r3) / (r1 + r3), vd = (10 * r4) / (r2 + r4);
        const dv = vb - vd;
        const cx = w / 2, cy = h / 2, dx = 110, dy = 80;
        draw.line(ctx, cx - dx, cy, cx, cy - dy, P.ink, 2);
        draw.line(ctx, cx, cy - dy, cx + dx, cy, P.ink, 2);
        draw.line(ctx, cx - dx, cy, cx, cy + dy, P.ink, 2);
        draw.line(ctx, cx, cy + dy, cx + dx, cy, P.ink, 2);
        draw.line(ctx, cx, cy - dy, cx, cy + dy, Math.abs(dv) < 0.05 ? P.green : P.rose, 2.5);
        draw.pill(ctx, `R₁=${r1}Ω`, cx - 64, cy - 44, P);
        draw.pill(ctx, `R₂=${r2}Ω`, cx + 64, cy - 44, P, null, "right");
        draw.pill(ctx, `R₃=${r3}Ω`, cx - 64, cy + 54, P);
        draw.pill(ctx, `R₄=${r4}Ω`, cx + 64, cy + 54, P, null, "right");
        draw.circle(ctx, cx, cy, 18, Math.abs(dv) < 0.05 ? P.green : P.warm, P.bg, 2);
        draw.label(ctx, "G", cx, cy + 4, "#fff", 12, "center", "700");
        st.memo = { r1, r2, r3, r4, dv, bal: Math.abs(dv) < 0.05 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["ΔV (bridge)", `${fmtNum(m.dv, 2)} V`, m.bal ? "green" : "rose"], ["State", m.bal ? "BALANCED" : "UNBALANCED", m.bal ? "green" : "amber"]],
          formula: `R₁R₄ = ${m.r1 * m.r4} vs R₂R₃ = ${m.r2 * m.r3}  →  <b>${m.bal ? "I_G = 0" : "Current flows"}</b>`,
        };
      },
    },

    lorentz: {
      title: "Charged Particle in Uniform B-Field",
      summary: "Circular/helical path with cyclotron radius r = mv / (qB) independent of pitch angle.",
      sliders: [
        { id: "v", label: "Speed v", min: 1, max: 10, step: 0.5, value: 5, dec: 1 },
        { id: "B", label: "Field B", min: 0.5, max: 3, step: 0.1, value: 1.5, unit: "T", dec: 1 },
      ],
      tip: "Magnetic force does <b>zero work</b> — kinetic energy never changes. Time period <b>T = 2πm / (qB)</b> is independent of speed v!",
      render(ctx, { w, h, P }, st) {
        const r = clamp((st.params.v / st.params.B) * 20, 22, Math.min(w, h) * 0.38);
        const cx = w / 2, cy = h / 2;
        for (let x = 36; x < w - 20; x += 44) for (let y = 26; y < h - 20; y += 44) draw.label(ctx, "×", x, y, P.soft, 14, "center", "600");
        draw.circle(ctx, cx, cy, r, null, P.primary, 2);
        const ang = st.t * st.params.B * 1.4;
        const bx = cx + r * Math.cos(ang), by = cy - r * Math.sin(ang);
        draw.arrow(ctx, bx, by, bx - Math.sin(ang) * 38, by - Math.cos(ang) * 38, P.green, 2, "v");
        draw.circle(ctx, bx, by, 7, P.warm, P.bg, 2);
        st.memo = { r: st.params.v / st.params.B, T: TAU / st.params.B };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Radius r", `${fmtNum(m.r, 2)} (mv/qB)`, "accent"], ["Period T", `${fmtNum(m.T, 2)} (2πm/qB)`, "green"]],
          formula: `qvB = mv²/r  →  r = mv/(qB) = <b>${fmtNum(m.r, 2)}</b>`,
        };
      },
    },

    emirod: {
      title: "Motional EMF in Sliding Rod",
      summary: "Induced emf ε = Bℓv drives current against magnetic braking force F = B²ℓ²v / R.",
      sliders: [
        { id: "B", label: "Field B", min: 0.2, max: 2.0, step: 0.1, value: 1.0, unit: "T", dec: 1 },
        { id: "v", label: "Speed v", min: 0.5, max: 8, step: 0.5, value: 4, unit: "m/s", dec: 1 },
        { id: "R", label: "Resist. R", min: 1, max: 10, step: 1, value: 4, unit: "Ω", dec: 0 },
      ],
      tip: "Power dissipated as heat (I²R) equals mechanical pulling power (F·v) = <b>B²ℓ²v² / R</b>.",
      render(ctx, { w, h, P }, st) {
        const { B, v, R } = st.params;
        const eps = B * v, I = eps / R;
        draw.line(ctx, 48, h * 0.28, w - 48, h * 0.28, P.ink, 3);
        draw.line(ctx, 48, h * 0.72, w - 48, h * 0.72, P.ink, 3);
        draw.line(ctx, 48, h * 0.28, 48, h * 0.72, P.primary, 4);
        const rx = 120 + ((st.t * v * 28) % (w - 220));
        draw.line(ctx, rx, h * 0.24, rx, h * 0.76, P.warm, 6);
        draw.arrow(ctx, rx, h * 0.5, rx + 42, h * 0.5, P.green, 2.2, "v");
        draw.arrow(ctx, rx, h * 0.5, rx - clamp(I * 22, 16, 48), h * 0.5, P.rose, 2.2, "F_B");
        st.memo = { eps, I, P: eps * I };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["EMF ε", `${fmtNum(m.eps, 2)} V`, "accent"], ["Current I", `${fmtNum(m.I, 2)} A`, "green"], ["Power", `${fmtNum(m.P, 2)} W`, "amber"]],
          formula: `ε = Bℓv = <b>${fmtNum(m.eps, 2)} V</b>  |  I = ε/R = <b>${fmtNum(m.I, 2)} A</b> (ℓ = 1 m)`,
        };
      },
    },

    lcr: {
      title: "Series LCR Resonance Curve",
      summary: "Peak current occurs sharply at ω₀ = 1/√(LC) where X_L = X_C and impedance Z drops to R.",
      animated: false,
      sliders: [
        { id: "R", label: "Resist. R", min: 5, max: 60, step: 5, value: 15, unit: "Ω", dec: 0 },
        { id: "f", label: "Drive f", min: 20, max: 180, step: 2, value: 100, unit: "Hz", dec: 0 },
      ],
      presets: [{ label: "Resonance (100 Hz)", set: { f: 100, R: 10 } }],
      tip: "Quality factor <b>Q = ω₀L / R = (1/R)√(L/C)</b>. Smaller R gives a <b>sharper</b> resonance peak!",
      render(ctx, { w, h, P }, st) {
        const { R, f } = st.params;
        const f0 = 100, XL = (fr) => (fr / f0) * 100, XC = (fr) => (f0 / fr) * 100;
        const Z = (fr) => Math.hypot(R, XL(fr) - XC(fr));
        const I = (fr) => 100 / Z(fr);
        const plt = plotArea(ctx, { w, h }, 20, 180, 0, Math.max(4, (100 / R) * 1.15), P).grid(40, 2).axes("f (Hz)", "I (A)", 40);
        plt.plot(I, P.primary, 2.8, 20, 180, 220);
        plt.vline(f0, P.green, [4, 4]);
        plt.dot(f, I(f), P.warm, 6, `I=${fmtNum(I(f), 2)}A`, P);
        st.memo = { R, f, Z: Z(f), I: I(f), Q: 100 / R };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Impedance Z", `${fmtNum(m.Z, 1)} Ω`, "accent"], ["Current I", `${fmtNum(m.I, 2)} A`, "green"], ["Q-factor", fmtNum(m.Q, 2), "amber"]],
          formula: `Z = √(R² + (X_L − X_C)²) = <b>${fmtNum(m.Z, 1)} Ω</b>  (minimum Z = R at 100 Hz)`,
        };
      },
    },

    transformer: {
      title: "Ideal Transformer Turns Ratio",
      summary: "V_s / V_p = N_s / N_p = I_p / I_s (power conserved for an ideal core).",
      animated: false,
      sliders: [
        { id: "np", label: "Primary N_p", min: 100, max: 500, step: 50, value: 200, dec: 0 },
        { id: "ns", label: "Secondary N_s", min: 100, max: 1000, step: 50, value: 600, dec: 0 },
      ],
      tip: "Transformers work <b>strictly on AC</b> — DC produces constant flux (dΦ/dt = 0), so zero secondary emf is induced.",
      render(ctx, { w, h, P }, st) {
        const { np, ns } = st.params;
        const vp = 220, vs = (vp * ns) / np;
        draw.rect(ctx, w / 2, h / 2, 74, 120, P.bgAlt, P.ink, 8);
        draw.rect(ctx, w / 2, h / 2, 42, 82, P.bg, P.axis, 4);
        draw.coil(ctx, w / 2 - 58, h * 0.3, w / 2 - 58, h * 0.7, P.primary, Math.round(np / 60), 10, 2.4);
        draw.coil(ctx, w / 2 + 58, h * 0.3, w / 2 + 58, h * 0.7, P.warm, Math.round(ns / 75), 10, 2.4);
        draw.pill(ctx, `V_p = ${vp} V`, w / 2 - 90, h / 2, P, P.primary, "right");
        draw.pill(ctx, `V_s = ${fmtNum(vs, 0)} V`, w / 2 + 90, h / 2, P, P.warm, "left");
        st.memo = { np, ns, vs, ratio: ns / np, step: ns > np ? "Step-up" : ns < np ? "Step-down" : "1:1" };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Type", m.step, "accent"], ["V_s", `${fmtNum(m.vs, 0)} V`, "amber"], ["Ratio k", fmtNum(m.ratio, 2)]],
          formula: `V_s = 220 × (${m.ns}/${m.np}) = <b>${fmtNum(m.vs, 0)} V</b>`,
        };
      },
    },

    emwave: {
      title: "Electromagnetic Wave Propagation",
      summary: "Orthogonal oscillating E and B fields travel together along +x at c = E₀ / B₀.",
      render(ctx, { w, h, P }, st) {
        const cy = h * 0.52, t = st.t * 3.0;
        draw.line(ctx, 28, cy, w - 28, cy, P.axis, 1.6);
        for (let x = 40; x < w - 40; x += 14) {
          const ph = (x - 40) * 0.04 - t;
          const ey = Math.sin(ph) * 58;
          const bz = Math.sin(ph) * 32;
          draw.line(ctx, x, cy, x, cy - ey, P.primary, 1.8);
          draw.line(ctx, x, cy, x + bz * 0.65, cy + bz * 0.55, P.rose, 1.6);
        }
        draw.pill(ctx, "E ⊥ B ⊥ direction c (E×B)", w / 2, 26, P, P.accent, "center");
      },
      readout() {
        return { metrics: [["Speed", "c = 3×10⁸ m/s", "accent"], ["Phase", "In phase", "green"]], formula: `c = 1/√(μ₀ε₀) = E₀ / B₀` };
      },
    },

    lens: {
      title: "Thin Lens Ray Diagram (Convex / Concave)",
      summary: "Interactive object distance u and focal length f → real/virtual image, magnification m.",
      animated: false,
      modes: [{ id: "typ", label: "Lens", value: "cvx", options: [["cvx", "Convex (+)"], ["ccv", "Concave (−)"]] }],
      sliders: [
        { id: "u", label: "Object |u|", min: 15, max: 120, step: 2, value: 60, unit: "cm", dec: 0 },
        { id: "f", label: "Focal |f|", min: 15, max: 50, step: 1, value: 25, unit: "cm", dec: 0 },
      ],
      presets: [
        { label: "At 2F (m = −1)", set: { typ: "cvx", u: 50, f: 25 } },
        { label: "Virtual Mag.", set: { typ: "cvx", u: 16, f: 25 } },
        { label: "Concave", set: { typ: "ccv", u: 50, f: 25 } },
      ],
      hint: "Drag object O ↔",
      onDrag(st, x, y, ph, vp, sync) {
        if (ph === "up") return;
        const cx = vp.w / 2, sc = 2.0;
        const newU = clamp(Math.round((cx - x) / sc), 15, 120);
        st.params.u = newU;
        if (sync) sync();
      },
      tip: "Sign convention: <b>1/v − 1/u = 1/f</b> with u < 0 always. Convex forms a virtual upright magnified image only when <b>|u| < f</b>.",
      render(ctx, { w, h, P }, st) {
        const f = st.params.typ === "cvx" ? st.params.f : -st.params.f;
        const u = -st.params.u;
        const v = Math.abs(1 / f + 1 / u) < 1e-4 ? 1e4 : 1 / (1 / f + 1 / u);
        const m = v / u;
        const cx = w / 2, cy = h / 2, sc = 2.0;
        draw.line(ctx, 20, cy, w - 20, cy, P.axis, 1.4);
        draw.line(ctx, cx, 26, cx, h - 26, P.primary, 4);
        const fAbs = Math.abs(f) * sc;
        [-2, -1, 1, 2].forEach((k) => {
          const fx = cx + k * fAbs;
          if (fx > 16 && fx < w - 16) {
            draw.circle(ctx, fx, cy, Math.abs(k) === 1 ? 4.5 : 3.5, P.accent);
            draw.label(ctx, `${k < 0 ? "" : ""}${Math.abs(k) === 1 ? "F" : "2F"}`, fx, cy + 16, P.muted, 9.5, "center", "600");
          }
        });
        const ox = cx + u * sc, oh = 44;
        draw.arrow(ctx, ox, cy, ox, cy - oh, P.green, 2.8, "O");
        if (Math.abs(v) < 250) {
          const ix = cx + v * sc, ih = clamp(oh * m, -85, 85);
          draw.arrow(ctx, ix, cy, ix, cy - ih, v > 0 ? P.warm : P.rose, 2.8, "I");
          draw.line(ctx, ox, cy - oh, cx, cy - oh, P.primary, 1.4);
          draw.line(ctx, cx, cy - oh, ix, cy - ih, P.primary, 1.4, v < 0 ? [4, 3] : null);
          draw.line(ctx, ox, cy - oh, ix, cy - ih, P.muted, 1.2);
        }
        st.memo = { u, f, v, m, real: v > 0 };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Image v", Math.abs(m.v) > 500 ? "∞" : `${fmtNum(m.v, 1)} cm`, "accent"],
            ["Mag. m", fmtNum(m.m, 2), "amber"],
            ["Nature", m.real ? "Real, Inverted" : "Virtual, Erect", m.real ? "green" : "rose"],
          ],
          formula: `1/v = 1/(${m.f}) + 1/(${m.u})  →  v = <b>${Math.abs(m.v) > 500 ? "∞" : fmtNum(m.v, 1) + " cm"}</b>`,
        };
      },
    },

    mirror: {
      title: "Spherical Mirror Equation",
      summary: "Concave & convex mirror image formation with 1/v + 1/u = 1/f and m = −v/u.",
      animated: false,
      modes: [{ id: "typ", label: "Mirror", value: "ccv", options: [["ccv", "Concave (−f)"], ["cvx", "Convex (+f)"]] }],
      sliders: [
        { id: "u", label: "Object |u|", min: 15, max: 100, step: 2, value: 55, unit: "cm", dec: 0 },
        { id: "f", label: "Focal |f|", min: 15, max: 45, step: 1, value: 25, unit: "cm", dec: 0 },
      ],
      tip: "Mirror magnification has a <b>minus sign: m = −v/u</b> (lenses have +v/u). A convex mirror always forms a virtual, diminished, erect image.",
      render(ctx, { w, h, P }, st) {
        const f = st.params.typ === "ccv" ? -st.params.f : st.params.f;
        const u = -st.params.u;
        const v = Math.abs(1 / f - 1 / u) < 1e-4 ? 1e4 : 1 / (1 / f - 1 / u);
        const m = -v / u;
        const cx = w * 0.68, cy = h / 2, sc = 2.1;
        draw.line(ctx, 20, cy, w - 20, cy, P.axis, 1.4);
        ctx.save(); ctx.strokeStyle = P.primary; ctx.lineWidth = 4; ctx.beginPath();
        ctx.arc(cx + (st.params.typ === "ccv" ? -90 : 90), cy, 90, st.params.typ === "ccv" ? -0.6 : Math.PI - 0.6, st.params.typ === "ccv" ? 0.6 : Math.PI + 0.6);
        ctx.stroke(); ctx.restore();
        draw.arrow(ctx, cx + u * sc, cy, cx + u * sc, cy - 42, P.green, 2.8, "O");
        if (Math.abs(v) < 160) draw.arrow(ctx, cx + v * sc, cy, cx + v * sc, cy - clamp(42 * m, -80, 80), v < 0 ? P.warm : P.rose, 2.8, "I");
        st.memo = { u, f, v, m };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Image v", `${fmtNum(m.v, 1)} cm`, "accent"], ["Mag. m", fmtNum(m.m, 2), "amber"]],
          formula: `1/v + 1/(${m.u}) = 1/(${m.f})  →  v = <b>${fmtNum(m.v, 1)} cm</b>`,
        };
      },
    },

    snell: {
      title: "Snell's Law & Total Internal Reflection",
      summary: "Sweep the incident angle past the critical angle θ_c = sin⁻¹(n₂/n₁) to trigger TIR.",
      animated: false,
      sliders: [
        { id: "ang", label: "Incident i", min: 0, max: 85, step: 1, value: 35, unit: "°", dec: 0 },
        { id: "n1", label: "n₁ (bottom)", min: 1.0, max: 2.4, step: 0.05, value: 1.5, dec: 2 },
        { id: "n2", label: "n₂ (top)", min: 1.0, max: 1.8, step: 0.05, value: 1.0, dec: 2 },
      ],
      presets: [
        { label: "Glass → Air (TIR)", set: { n1: 1.5, n2: 1.0, ang: 48 } },
        { label: "Diamond (θ_c ≈ 24°)", set: { n1: 2.4, n2: 1.0, ang: 30 } },
      ],
      hint: "Drag ray to sweep θ",
      onDrag(st, x, y, ph, vp, sync) {
        if (ph === "up") return;
        const cx = vp.w / 2, cy = vp.h / 2;
        const dx = cx - x, dy = Math.max(12, y - cy);
        const deg = clamp(Math.round(Math.atan2(Math.abs(dx), dy) / DEG), 0, 85);
        st.params.ang = deg;
        if (sync) sync();
      },
      tip: "TIR occurs <b>only</b> when travelling from denser → rarer medium (n₁ > n₂) with <b>i > θ_c</b>.",
      render(ctx, { w, h, P }, st) {
        const { ang, n1, n2 } = st.params;
        const cx = w / 2, cy = h / 2;
        ctx.fillStyle = P.fillSoft; ctx.fillRect(0, cy, w, h / 2);
        draw.line(ctx, 0, cy, w, cy, P.primary, 2);
        draw.line(ctx, cx, 16, cx, h - 16, P.axis, 1.2, [4, 4]);
        const i = ang * DEG, sinR = (n1 / n2) * Math.sin(i);
        const tir = sinR > 1;
        draw.arrow(ctx, cx - Math.sin(i) * 110, cy + Math.cos(i) * 110, cx, cy, P.warm, 2.8);
        if (tir) {
          draw.arrow(ctx, cx, cy, cx + Math.sin(i) * 110, cy + Math.cos(i) * 110, P.rose, 2.8);
          draw.pill(ctx, "TOTAL INTERNAL REFLECTION", cx, 26, P, P.rose, "center");
        } else {
          const r = Math.asin(sinR);
          draw.arrow(ctx, cx, cy, cx + Math.sin(r) * 110, cy - Math.cos(r) * 110, P.green, 2.8);
          st.memo = { ang, rDeg: r / DEG, tir: false, tc: n1 > n2 ? Math.asin(n2 / n1) / DEG : null };
          return;
        }
        st.memo = { ang, rDeg: null, tir: true, tc: Math.asin(n2 / n1) / DEG };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Refracted r", m.tir ? "TIR!" : `${fmtNum(m.rDeg, 1)}°`, m.tir ? "rose" : "green"],
            ["Critical θ_c", m.tc ? `${fmtNum(m.tc, 1)}°` : "None", "amber"],
          ],
          formula: m.tir ? `i (${m.ang}°) > θ_c (${fmtNum(m.tc, 1)}°) → <b>100% reflected</b>` : `n₁ sin ${m.ang}° = n₂ sin ${fmtNum(m.rDeg, 1)}°`,
        };
      },
    },

    prism: {
      title: "Prism Deviation & Minimum Deviation",
      summary: "Plot δ(i) curve showing the symmetric minimum deviation point where r₁ = r₂ = A/2.",
      animated: false,
      sliders: [
        { id: "A", label: "Prism A", min: 30, max: 75, step: 1, value: 60, unit: "°", dec: 0 },
        { id: "mu", label: "Index μ", min: 1.3, max: 1.9, step: 0.05, value: 1.5, dec: 2 },
      ],
      tip: "At minimum deviation δ_m: <b>μ = sin((A + δ_m)/2) / sin(A/2)</b> and the ray inside the prism runs parallel to the base.",
      render(ctx, { w, h, P }, st) {
        const { A, mu } = st.params;
        const dm = (2 * Math.asin(clamp(mu * Math.sin((A * DEG) / 2), 0, 1)) - A * DEG) / DEG;
        const plt = plotArea(ctx, { w, h }, 20, 88, 20, 75, P).grid(10, 10).axes("i (°)", "δ (°)", 10, 10);
        plt.plot((i) => {
          const s1 = Math.sin(i * DEG) / mu;
          if (Math.abs(s1) > 1) return NaN;
          const r1 = Math.asin(s1);
          const r2 = A * DEG - r1;
          const s2 = mu * Math.sin(r2);
          if (Math.abs(s2) > 1) return NaN;
          return i + Math.asin(s2) / DEG - A;
        }, P.primary, 2.8, 20, 88, 200);
        const im = (A + dm) / 2;
        plt.dot(im, dm, P.warm, 6, `δ_m=${fmtNum(dm, 1)}°`, P);
        st.memo = { dm, im, A, mu };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Min Dev δ_m", `${fmtNum(m.dm, 1)}°`, "accent"], ["i = e at min", `${fmtNum(m.im, 1)}°`, "amber"]],
          formula: `μ = sin((A + δ_m)/2) / sin(A/2) = <b>${fmtNum(m.mu, 2)}</b>`,
        };
      },
    },

    ydse: {
      title: "Young's Double-Slit Interference (YDSE)",
      summary: "Live circular wavefronts, true visible-spectrum fringe colors, intensity profile I(y), and medium μ.",
      sliders: [
        { id: "lam", label: "λ (vacuum)", min: 400, max: 700, step: 10, value: 550, unit: "nm", dec: 0 },
        { id: "d", label: "Slit d", min: 0.15, max: 1.0, step: 0.05, value: 0.3, unit: "mm", dec: 2 },
        { id: "D", label: "Screen D", min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: "m", dec: 1 },
        { id: "mu", label: "Medium μ", min: 1.0, max: 1.8, step: 0.05, value: 1.0, dec: 2 },
      ],
      presets: [
        { label: "Red 650 nm", set: { lam: 650, d: 0.3, D: 1.0, mu: 1.0 } },
        { label: "Violet 420 nm", set: { lam: 420, d: 0.3, D: 1.0, mu: 1.0 } },
        { label: "In Water (μ=4/3)", set: { lam: 550, d: 0.3, D: 1.0, mu: 1.33 } },
      ],
      tip: "Submerging YDSE in liquid of index μ shrinks wavelength to <b>λ/μ</b>, so fringe width shrinks to <b>β/μ</b>!",
      render(ctx, { w, h, P }, st) {
        const { lam, d, D, mu } = st.params;
        const lamEff = lam / mu;
        const beta = ((lamEff * 1e-6) * D) / (d * 1e-3); // mm
        const col = nmToRgb(lam, 1);
        const sX = w * 0.18, scrX = w * 0.72, cy = h / 2;
        const slitGap = clamp(d * 88, 22, 72);
        const s1 = cy - slitGap / 2, s2 = cy + slitGap / 2;
        // Animated wavefronts
        const wavePx = clamp(lamEff * 0.045, 16, 36);
        const phase = (st.t * 32) % wavePx;
        ctx.save();
        ctx.beginPath(); ctx.rect(sX, 10, scrX - sX, h - 20); ctx.clip();
        ctx.strokeStyle = nmToRgb(lam, 0.34); ctx.lineWidth = 1.4;
        for (let r = phase; r < scrX - sX + 60; r += wavePx) {
          ctx.beginPath(); ctx.arc(sX, s1, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(sX, s2, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        }
        ctx.restore();
        // Barrier with slits
        draw.line(ctx, sX, 10, sX, s1 - 5, P.ink, 4);
        draw.line(ctx, sX, s1 + 5, sX, s2 - 5, P.ink, 4);
        draw.line(ctx, sX, s2 + 5, sX, h - 10, P.ink, 4);
        // Interference fringes on screen + smooth I(y) curve
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let y = 12; y < h - 12; y += 2) {
          const dyMm = ((y - cy) / 48) * 1.6;
          const I = Math.cos((Math.PI * dyMm) / Math.max(beta, 0.2)) ** 2;
          ctx.fillStyle = nmToRgb(lam, I * 0.92);
          ctx.fillRect(scrX, y, 20, 2);
          const gx = scrX + 28 + I * (w - scrX - 42);
          if (y === 12) ctx.moveTo(gx, y); else ctx.lineTo(gx, y);
        }
        ctx.stroke();
        ctx.restore();
        draw.line(ctx, scrX, 10, scrX, h - 10, P.axis, 1.5);
        st.memo = { lam, lamEff, d, D, mu, beta };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["Fringe Width β", `${fmtNum(m.beta, 2)} mm`, "accent"],
            ["λ_medium", `${fmtNum(m.lamEff, 0)} nm`, "amber"],
            ["Max I / I₀", "4I₀", "green"],
          ],
          formula: `β = λD/(μd) = (${m.lam}nm × ${fmtNum(m.D, 1)}m) / (${fmtNum(m.mu, 2)} × ${fmtNum(m.d, 2)}mm) = <b>${fmtNum(m.beta, 2)} mm</b>`,
        };
      },
    },

    malus: {
      title: "Polarisation — Malus's Law",
      summary: "Rotate the analyser transmission axis θ relative to the polariser and watch transmitted intensity I = I₀ cos²θ.",
      animated: false,
      sliders: [{ id: "deg", label: "Angle θ", min: 0, max: 180, step: 1, value: 30, unit: "°", dec: 0 }],
      presets: [
        { label: "Parallel (0°)", set: { deg: 0 } },
        { label: "θ = 45° (50%)", set: { deg: 45 } },
        { label: "θ = 60° (25%)", set: { deg: 60 } },
        { label: "Crossed (90°)", set: { deg: 90 } },
      ],
      tip: "Unpolarised light passing through the <b>first</b> polariser drops to <b>I₀ / 2</b> before Malus's Law applies at the analyser!",
      render(ctx, { w, h, P }, st) {
        const deg = st.params.deg, th = deg * DEG;
        const frac = Math.cos(th) ** 2;
        const cx = w * 0.34, cy = h / 2, R = 68;
        draw.circle(ctx, cx, cy, R, P.bgAlt, P.primary, 2.4);
        draw.line(ctx, cx, cy - R + 8, cx, cy + R - 8, P.muted, 1.5, [4, 4]);
        draw.line(ctx, cx - Math.sin(th) * (R - 8), cy - Math.cos(th) * (R - 8), cx + Math.sin(th) * (R - 8), cy + Math.cos(th) * (R - 8), P.warm, 3.2);
        draw.bars(ctx, [
          { label: "Polarised I₀", frac: 1, color: P.primary, valText: "100%" },
          { label: "Transmitted I", frac, color: P.warm, valText: `${fmtNum(frac * 100, 1)}%` },
        ], w * 0.6, h - 42, w * 0.3, h - 86, P);
        st.memo = { deg, frac };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["I / I₀", `${fmtNum(m.frac * 100, 1)}%`, "accent"], ["θ", `${m.deg}°`, "amber"]],
          formula: `I = I₀ cos²(${m.deg}°) = <b>${fmtNum(m.frac, 3)} I₀</b>`,
        };
      },
    },

    photo: {
      title: "Photoelectric Effect & Stopping Potential",
      summary: "Plot K_max = hν − φ₀ vs frequency — slope is always h/e regardless of the metal.",
      animated: false,
      modes: [{ id: "met", label: "Metal", value: "na", options: [["cs", "Cs (2.1 eV)"], ["na", "Na (2.3 eV)"], ["zn", "Zn (4.3 eV)"], ["cu", "Cu (4.7 eV)"]] }],
      sliders: [{ id: "lam", label: "Light λ", min: 180, max: 680, step: 10, value: 360, unit: "nm", dec: 0 }],
      tip: "Increasing <b>intensity</b> raises photocurrent only — it does <b>NOT</b> increase K_max or stopping potential V₀!",
      render(ctx, { w, h, P }, st) {
        const phi = { cs: 2.1, na: 2.3, zn: 4.3, cu: 4.7 }[st.params.met];
        const E = 1240 / st.params.lam;
        const K = Math.max(0, E - phi);
        const plt = plotArea(ctx, { w, h }, 0, 8, 0, 5.5, P).grid(1, 1).axes("hν (eV)", "K_max (eV)", 1, 1);
        plt.plot((hv) => Math.max(0, hv - phi), P.primary, 2.8, 0, 8);
        plt.dot(E, K, K > 0 ? P.green : P.rose, 6, K > 0 ? `V₀=${fmtNum(K, 2)}V` : "Below ν₀", P);
        st.memo = { phi, E, K, lam0: 1240 / phi };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Photon E", `${fmtNum(m.E, 2)} eV`], ["K_max = eV₀", `${fmtNum(m.K, 2)} eV`, m.K > 0 ? "green" : "rose"], ["λ_threshold", `${Math.round(m.lam0)} nm`, "amber"]],
          formula: `K_max = 1240/${st.params.lam} − ${m.phi} = <b>${fmtNum(m.K, 2)} eV</b>`,
        };
      },
    },

    bohr: {
      title: "Bohr Atom & Hydrogen Spectral Transitions",
      summary: "Jump between shells n_i → n_f to emit a photon and classify Lyman, Balmer, or Paschen lines.",
      sliders: [
        { id: "ni", label: "Initial n_i", min: 2, max: 6, step: 1, value: 3, dec: 0 },
        { id: "nf", label: "Final n_f", min: 1, max: 5, step: 1, value: 2, dec: 0 },
      ],
      presets: [
        { label: "H-α (3 → 2)", set: { ni: 3, nf: 2 } },
        { label: "Lyman-α (2 → 1)", set: { ni: 2, nf: 1 } },
        { label: "Paschen-α (4 → 3)", set: { ni: 4, nf: 3 } },
      ],
      tip: "Maximum spectral lines from shell n down to ground state = <b>n(n − 1) / 2</b>.",
      render(ctx, { w, h, P }, st) {
        const ni = Math.max(st.params.ni, st.params.nf + 1);
        const nf = Math.min(st.params.nf, ni - 1);
        const dE = 13.6 * (1 / (nf * nf) - 1 / (ni * ni));
        const lam = 1240 / dE;
        const series = nf === 1 ? "Lyman (UV)" : nf === 2 ? "Balmer (Visible)" : nf === 3 ? "Paschen (IR)" : "Brackett/Pfund (IR)";
        const plt = plotArea(ctx, { w, h }, 0, 1, -14.5, 0.5, P, { padL: 52, padB: 16 });
        for (let n = 1; n <= 6; n++) {
          const En = -13.6 / (n * n);
          const hi = n === ni || n === nf;
          plt.hline(En, hi ? P.primary : P.soft, null, hi ? 2.4 : 1.2);
          draw.label(ctx, `n=${n} (${fmtNum(En, 1)} eV)`, plt.px(0.02), plt.py(En) - 4, hi ? P.ink : P.muted, 10, "left", hi ? "700" : "500");
        }
        draw.arrow(ctx, plt.px(0.75), plt.py(-13.6 / (ni * ni)), plt.px(0.75), plt.py(-13.6 / (nf * nf)), nmToRgb(lam, 1), 3, "γ");
        st.memo = { ni, nf, dE, lam, series };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["ΔE", `${fmtNum(m.dE, 2)} eV`, "accent"], ["λ", `${Math.round(m.lam)} nm`, "amber"], ["Series", m.series, "green"]],
          formula: `1/λ = R(1/${m.nf}² − 1/${m.ni}²)  →  <b>λ = ${Math.round(m.lam)} nm</b>`,
        };
      },
    },

    decay: {
      title: "Radioactive Half-Life Decay",
      summary: "Exponential law N(t) = N₀ (1/2)^(t / T₁/₂) with live half-life step markers.",
      animated: false,
      sliders: [{ id: "hl", label: "Half-life T½", min: 1, max: 6, step: 0.5, value: 2.0, unit: "s", dec: 1 }],
      tip: "Mean life τ = 1/λ = <b>1.44 × T½</b>. After 5 half-lives, only <b>3.125%</b> remains.",
      render(ctx, { w, h, P }, st) {
        const hl = st.params.hl;
        const plt = plotArea(ctx, { w, h }, 0, 10, 0, 105, P).grid(2, 25).axes("t (s)", "N (%)", 2, 25);
        plt.plot((t) => 100 * Math.pow(0.5, t / hl), P.primary, 2.8);
        for (let k = 1; k <= 4; k++) if (k * hl <= 10) plt.dot(k * hl, 100 / (2 ** k), P.warm, 5, `${k}T½`, P);
        st.memo = { hl, tau: hl / Math.LN2 };
      },
      readout(st) {
        return {
          metrics: [["T½", `${fmtNum(st.memo.hl, 1)} s`, "accent"], ["Mean life τ", `${fmtNum(st.memo.tau, 2)} s`, "amber"]],
          formula: `N(t) = N₀·(1/2)^(t/${fmtNum(st.memo.hl, 1)})  |  λ = 0.693 / T½`,
        };
      },
    },

    pn: {
      title: "p–n Junction Diode & Biasing",
      summary: "Depletion zone widens under reverse bias and shrinks to let current surge under forward bias.",
      animated: false,
      sliders: [{ id: "V", label: "Bias V", min: -5, max: 1.5, step: 0.1, value: 0.7, unit: "V", dec: 1 }],
      tip: "Knee voltage is <b>~0.7 V for Silicon</b> and <b>~0.3 V for Germanium</b>.",
      render(ctx, { w, h, P }, st) {
        const V = st.params.V;
        const dep = clamp(44 - V * 36, 12, 120);
        const cx = w / 2, cy = h / 2;
        draw.rect(ctx, cx - 90, cy, 180, 96, P.fillRose, P.rose, 6);
        draw.rect(ctx, cx + 90, cy, 180, 96, P.fillSoft, P.primary, 6);
        draw.rect(ctx, cx, cy, dep, 98, P.bgAlt, P.axis, 2);
        draw.label(ctx, "p-type", cx - 105, cy + 4, P.rose, 13, "center", "700");
        draw.label(ctx, "n-type", cx + 105, cy + 4, P.primary, 13, "center", "700");
        draw.pill(ctx, V >= 0.7 ? "FORWARD CONDUCTING" : V >= 0 ? "BARRIER BLOCKING" : "REVERSE BIASED", cx, 28, P, V >= 0.7 ? P.green : P.accent, "center");
        st.memo = { V, dep, conducting: V >= 0.7 };
      },
      readout(st) {
        return {
          metrics: [["Bias", `${fmtNum(st.memo.V, 1)} V`, "accent"], ["Depletion W", `${Math.round(st.memo.dep)} px`, "amber"]],
          formula: st.memo.conducting ? `V ≥ 0.7 V → low resistance, strong forward current` : `Reverse bias widens depletion barrier`,
        };
      },
    },

    gates: {
      title: "Boolean Logic Gates Simulator",
      summary: "Toggle inputs A and B across AND, OR, NAND, NOR, and XOR with live truth table.",
      animated: false,
      modes: [
        { id: "g", label: "Gate", value: "nand", options: [["and", "AND"], ["or", "OR"], ["nand", "NAND"], ["nor", "NOR"], ["xor", "XOR"]] },
        { id: "A", label: "Input A", value: 1, options: [[0, "0"], [1, "1"]] },
        { id: "B", label: "Input B", value: 0, options: [[0, "0"], [1, "1"]] },
      ],
      tip: "<b>NAND</b> and <b>NOR</b> are universal gates — any Boolean function (NOT, AND, OR, XOR) can be built solely from either one!",
      render(ctx, { w, h, P }, st) {
        const { g, A, B } = st.params;
        const fn = { and: (a, b) => a & b, or: (a, b) => a | b, nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b), xor: (a, b) => a ^ b }[g];
        const Y = fn(A, B);
        const cx = w / 2, cy = h / 2;
        draw.line(ctx, cx - 140, cy - 26, cx - 44, cy - 26, A ? P.green : P.muted, 3);
        draw.line(ctx, cx - 140, cy + 26, cx - 44, cy + 26, B ? P.green : P.muted, 3);
        draw.line(ctx, cx + 44, cy, cx + 140, cy, Y ? P.green : P.rose, 3.5);
        draw.rect(ctx, cx, cy, 88, 74, P.bgAlt, P.primary, 12, 0, g.toUpperCase(), P.ink);
        draw.circle(ctx, cx - 146, cy - 26, 13, A ? P.green : P.bgAlt, P.ink, 1.5);
        draw.label(ctx, String(A), cx - 146, cy - 22, A ? "#fff" : P.ink, 12, "center", "700");
        draw.circle(ctx, cx - 146, cy + 26, 13, B ? P.green : P.bgAlt, P.ink, 1.5);
        draw.label(ctx, String(B), cx - 146, cy + 30, B ? "#fff" : P.ink, 12, "center", "700");
        draw.circle(ctx, cx + 148, cy, 15, Y ? P.green : P.rose, P.bg, 2);
        draw.label(ctx, String(Y), cx + 148, cy + 4, "#fff", 13, "center", "700");
        st.memo = { g: g.toUpperCase(), A, B, Y };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [["Output Y", String(m.Y), m.Y ? "green" : "rose"]],
          formula: `${m.A} ${m.g} ${m.B} = <b>${m.Y}</b>`,
        };
      },
    },
  };

  SL.register("physics", MODELS);
})();
