/* JEE Main 2027 Studio Lab — Drive Physics Visual Pack (4 Interactive Models)
 * 1. errorbench — Screw Gauge Zero-Error & Z = A^a B^b / C^c % Error Propagation Bench
 * 2. relmotion  — Relative Motion: River–Boat Shortest Path vs Shortest Time & Drift
 * 3. heatrod    — Thermal Conduction Rods (Series / Parallel) & Junction Temp Gradient
 * 4. organpipe  — Organ Pipe Harmonics (Open / Closed), End Correction & Beats
 */
(() => {
  const SL = window.StudioLab;
  const { clamp, fmtNum, draw } = SL;

  const MODELS = {
    errorbench: {
      title: "Screw Gauge & % Error Propagation Bench",
      summary: "Rotate the thimble to measure with real zero-error sign correction — and watch how exponents a, b, c amplify relative errors inside Z = AᵃBᵇ / Cᶜ!",
      fav: true,
      modes: [{
        id: "mode", label: "Bench", value: "screw", options: [
          ["screw", "Screw Gauge"],
          ["prop", "Z = AᵃBᵇ / Cᶜ"],
        ],
      }],
      sliders: [
        { id: "msr", label: "MSR / a", min: 0, max: 10, step: 1, value: 4, unit: "", dec: 0 },
        { id: "csd", label: "CSD / %ΔA", min: 0, max: 49, step: 1, value: 32, unit: "", dec: 0 },
        { id: "ze", label: "Zero Err / b", min: -5, max: 5, step: 1, value: 3, unit: "", dec: 0 },
        { id: "cval", label: "Pitch / c", min: 1, max: 4, step: 1, value: 2, unit: "", dec: 0 },
      ],
      presets: [
        { label: "+3 Zero Error", set: { mode: "screw", msr: 4, csd: 32, ze: 3, cval: 1 } },
        { label: "−4 Zero Error", set: { mode: "screw", msr: 3, csd: 44, ze: -4, cval: 1 } },
        { label: "Pendulum g=L/T²", set: { mode: "prop", msr: 1, csd: 2, ze: 2, cval: 2 } },
        { label: "Cube ρ=M/L³", set: { mode: "prop", msr: 1, csd: 2, ze: 3, cval: 1 } },
      ],
      tip: "<b>#1 NTA Trap:</b> <b>True Reading = MSR + (CSD × LC) − (±Zero Error)</b> — a negative zero error <i>ADDS</i> to your reading! In <b>Z = AᵃBᵇ/Cᶜ</b>, every error term <b>ADDS</b> even in division!",
      render(ctx, { w, h, P }, st) {
        if (st.params.mode === "screw") {
          const pitch = st.params.cval === 1 ? 0.5 : 1.0;
          const N = 50;
          const lc = pitch / N; // mm
          const msrMm = st.params.msr * pitch;
          const csd = Math.round(st.params.csd);
          const zeDiv = Math.round(st.params.ze);
          const obs = msrMm + csd * lc;
          const zeMm = zeDiv * lc;
          const trueVal = obs - zeMm;

          draw.label(ctx, `Screw Gauge Live Scale · Pitch = ${pitch.toFixed(1)} mm · N = 50 · LC = ${lc.toFixed(2)} mm`, w / 2, 22, P.ink, 11.4, "center", "800");

          // Sleeve cylinder on left
          const sx = w * 0.14, sy = h * 0.43, sw = w * 0.36, sh = 52;
          draw.rect(ctx, sx + sw / 2, sy, sw, sh, P.bgAlt, P.axis, 6);
          // Reference datum line
          draw.line(ctx, sx + 12, sy, sx + sw, sy, P.primary, 2);
          // Main scale ticks
          for (let i = 0; i <= 10; i++) {
            const tx = sx + 22 + i * ((sw - 40) / 10);
            const active = i <= st.params.msr;
            draw.line(ctx, tx, sy - (i % 5 === 0 ? 18 : 11), tx, sy, active ? P.ink : P.muted, i % 5 === 0 ? 2 : 1.2);
            if (i % 2 === 0 || i === st.params.msr) {
              draw.label(ctx, String(i), tx, sy + 18, active ? P.primary : P.muted, 9.5, "center", active ? "800" : "600");
            }
          }
          // Thimble edge position tracks MSR (opaque barrel hides covered sleeve ticks)
          const edgeX = sx + 22 + st.params.msr * ((sw - 40) / 10) + 4;
          const tw = Math.max(96, w * 0.22), th = 96;
          draw.rect(ctx, edgeX + tw / 2, sy, tw, th, P.bg, P.primary, 10);
          draw.rect(ctx, edgeX + tw / 2 + 18, sy, tw - 36, th - 6, P.bgAlt, null, 8);

          // Rotating circular scale ticks along left face of thimble
          for (let d = -6; d <= 6; d++) {
            const tick = (csd + d + 50) % 50;
            const ty = sy + d * 7;
            if (ty < sy - th / 2 + 6 || ty > sy + th / 2 - 6) continue;
            const isRef = d === 0;
            draw.line(ctx, edgeX, ty, edgeX + (isRef ? 22 : tick % 5 === 0 ? 15 : 9), ty, isRef ? P.warm : P.ink, isRef ? 2.4 : 1.1);
            if (tick % 5 === 0 || isRef) {
              draw.label(ctx, String(tick), edgeX + 30, ty + 3.5, isRef ? P.warm : P.muted, isRef ? 10.5 : 8.8, "left", isRef ? "800" : "600");
            }
          }
          draw.arrow(ctx, edgeX - 18, sy, edgeX - 2, sy, P.warm, 2);

          // Zero error visual badge on right
          const bx = w * 0.84, by = sy;
          const zeCol = zeDiv === 0 ? P.green : zeDiv > 0 ? P.rose : P.blue;
          draw.rect(ctx, bx, by, Math.min(148, w * 0.24), 78, P.bgAlt, zeCol, 12);
          draw.label(ctx, "Zero Error", bx, by - 21, P.muted, 9.6, "center", "700");
          draw.label(ctx, `${zeDiv > 0 ? "+" : ""}${zeDiv} div`, bx, by - 2, zeCol, 14, "center", "800");
          draw.label(ctx, zeDiv === 0 ? "Exact zero!" : zeDiv > 0 ? "Subtract!" : "Adds magnitude!", bx, by + 18, zeCol, 9.2, "center", "700");

          // Bottom breakdown equation strip
          const eqY = h - 42;
          draw.rect(ctx, w / 2, eqY, w - 40, 44, P.bgAlt, P.soft, 10);
          draw.label(ctx, `MSR: ${msrMm.toFixed(2)} mm   +   CSD: ${csd}×${lc.toFixed(2)} = ${(csd * lc).toFixed(2)} mm   −   ZE: (${zeMm >= 0 ? "+" : ""}${zeMm.toFixed(2)} mm)   =   ${trueVal.toFixed(2)} mm`, w / 2, eqY + 4, P.ink, 11, "center", "700");

          st.memo = { mode: "screw", obs, zeMm, trueVal, lc, zeDiv };
        } else {
          // Propagation bar breakdown: Z = A^a B^b / C^c
          const a = Math.max(1, Math.min(4, Math.round(st.params.msr || 1)));
          const eA = clamp(st.params.csd / 10, 0.2, 5.0);
          const b = Math.max(0, Math.min(4, Math.abs(Math.round(st.params.ze))));
          const eB = 1.0;
          const c = Math.max(1, Math.min(4, Math.round(st.params.cval)));
          const eC = 1.5;

          const cA = a * eA, cB = b * eB, cC = c * eC;
          const tot = cA + cB + cC;

          draw.label(ctx, `Error Propagation in  Z = A^${a} · B^${b} / C^${c}`, w / 2, 24, P.ink, 12.6, "center", "800");
          draw.label(ctx, `All terms ADD positively! (Even denominator C^${c} increases total error)`, w / 2, 42, P.muted, 10.2, "center", "600");

          const rows = [
            { lbl: `A^${a}  (|${a}| × ${fmtNum(eA, 1)}%)`, val: cA, col: P.primary },
            { lbl: `B^${b}  (|${b}| × ${fmtNum(eB, 1)}%)`, val: cB, col: P.green },
            { lbl: `1/C^${c}  (|${c}| × ${fmtNum(eC, 1)}%)`, val: cC, col: P.warm },
          ];
          const x0 = 158, maxW = w - x0 - 90;
          rows.forEach((r, i) => {
            const y = 84 + i * 44;
            const bw = tot > 0 ? Math.max(6, (r.val / tot) * maxW) : 0;
            draw.label(ctx, r.lbl, x0 - 12, y + 4, P.ink, 10.2, "right", "700");
            draw.rect(ctx, x0 + maxW / 2, y, maxW, 24, P.bgAlt, P.soft, 6);
            if (bw > 0) {
              ctx.save();
              ctx.fillStyle = r.col;
              ctx.beginPath();
              ctx.roundRect(x0, y - 12, bw, 24, 6);
              ctx.fill();
              ctx.restore();
            }
            draw.label(ctx, `${fmtNum(r.val, 1)}% (${tot > 0 ? Math.round((r.val / tot) * 100) : 0}%)`, x0 + maxW + 10, y + 4, r.col, 9.8, "left", "800");
          });

          // Total stacked bar
          const ty = h - 46;
          draw.label(ctx, "Total Max %ΔZ", x0 - 12, ty + 4, P.ink, 10.5, "right", "800");
          let curX = x0;
          rows.forEach((r) => {
            const sw = tot > 0 ? (r.val / tot) * maxW : 0;
            if (sw > 0) {
              ctx.fillStyle = r.col;
              ctx.fillRect(curX, ty - 13, sw, 26);
              curX += sw;
            }
          });
          ctx.strokeStyle = P.ink;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(x0, ty - 13, maxW, 26);
          draw.label(ctx, `±${fmtNum(tot, 1)}%`, x0 + maxW + 10, ty + 4, P.warm, 12.2, "left", "800");

          st.memo = { mode: "prop", a, b, c, tot, dominant: rows.reduce((m, r) => (r.val > m.val ? r : m), rows[0]).lbl.split(" ")[0] };
        }
      },
      readout(st) {
        const m = st.memo;
        if (m.mode === "screw") {
          return {
            metrics: [
              ["Observed", `${m.obs.toFixed(2)} mm`],
              ["Zero Err", `${m.zeMm >= 0 ? "+" : ""}${m.zeMm.toFixed(2)} mm`, m.zeDiv > 0 ? "warm" : "accent"],
              ["True Reading", `${m.trueVal.toFixed(2)} mm`, "green"],
            ],
            formula: `<b>True = Observed − Zero Error</b>  (LC = ${m.lc.toFixed(2)} mm)`,
          };
        }
        return {
          metrics: [
            ["Total Max %ΔZ", `±${fmtNum(m.tot, 1)}%`, "warm"],
            ["Dominant Term", m.dominant, "accent"],
          ],
          formula: `<b>%ΔZ = ${m.a}(%ΔA) + ${m.b}(%ΔB) + ${m.c}(%ΔC)</b>`,
        };
      },
    },

    relmotion: {
      title: "Relative Motion — River–Boat & Rain–Umbrella",
      summary: "Aim the boat across a flowing river! Compare shortest time (θ = 0°), zero drift (sin θ = v_r / v_br), and watch the resultant velocity triangle live.",
      fav: true,
      modes: [{
        id: "scenario", label: "Mode", value: "river", options: [
          ["river", "River–Boat"],
          ["rain", "Rain–Man"],
        ],
      }],
      sliders: [
        { id: "vbr", label: "Boat / Rain Speed", min: 2, max: 12, step: 0.5, value: 5, unit: "m/s", dec: 1 },
        { id: "vr", label: "River / Man Speed", min: 0, max: 8, step: 0.5, value: 3, unit: "m/s", dec: 1 },
        { id: "ang", label: "Heading θ (upstream)", min: 0, max: 75, step: 1, value: 37, unit: "°", dec: 0 },
      ],
      presets: [
        { label: "Zero Drift (3–4–5!)", set: { scenario: "river", vbr: 5, vr: 3, ang: 37 } },
        { label: "Shortest Time (θ=0°)", set: { scenario: "river", vbr: 5, vr: 3, ang: 0 } },
        { label: "v_r > v_br (Impossible!)", set: { scenario: "river", vbr: 4, vr: 6, ang: 45 } },
        { label: "Rain 37° Umbrella", set: { scenario: "rain", vbr: 8, vr: 6, ang: 37 } },
      ],
      tip: "<b>Classic shortcut:</b> Shortest crossing time ALWAYS occurs at <b>θ = 0°</b> (aim straight across!). Zero drift requires <b>sin θ = v_r / v_br</b> — impossible if river is faster than boat!",
      render(ctx, { w, h, P }, st) {
        const { scenario, vbr, vr, ang } = st.params;
        const rad = (ang * Math.PI) / 180;

        if (scenario === "river") {
          const d = 100; // meters river width
          const vx = vr - vbr * Math.sin(rad); // downstream +x
          const vy = Math.max(0.2, vbr * Math.cos(rad)); // across +y
          const tCross = d / vy;
          const drift = vx * tCross;
          const vRes = Math.hypot(vx, vy);

          // Draw banks & water
          const topY = 44, botY = h - 42, rH = botY - topY;
          ctx.save();
          ctx.fillStyle = P.dark ? "rgba(56,189,248,0.14)" : "rgba(2,132,199,0.11)";
          ctx.fillRect(24, topY, w - 48, rH);
          ctx.fillStyle = P.bgAlt;
          ctx.fillRect(24, topY - 12, w - 48, 12);
          ctx.fillRect(24, botY, w - 48, 12);
          // Animated current dashes
          ctx.strokeStyle = P.primary;
          ctx.globalAlpha = 0.25;
          ctx.lineWidth = 1.4;
          for (let r = 0; r < 5; r++) {
            const wy = topY + 24 + r * ((rH - 48) / 4);
            const off = (st.t * vr * 18 + r * 43) % 90;
            for (let wx = 28 - 90 + off; wx < w - 30; wx += 90) {
              ctx.beginPath(); ctx.moveTo(Math.max(24, wx), wy); ctx.lineTo(Math.min(w - 24, wx + 28), wy); ctx.stroke();
            }
          }
          ctx.restore();

          draw.label(ctx, `Width d = 100 m  ·  River v_r = ${fmtNum(vr, 1)} m/s →`, w / 2, topY - 22, P.ink, 10.6, "center", "700");

          // Start point & target point directly opposite
          const sx = w * 0.42, sy = botY;
          draw.line(ctx, sx, botY, sx, topY, P.soft, 1.5);
          draw.label(ctx, "Opposite Point", sx, topY + 13, P.muted, 9, "center", "600");

          // Scale drift visually
          const driftPx = clamp(drift * 1.45, -(sx - 44), w - 44 - sx);
          const ex = sx + driftPx;

          // Actual resultant path
          draw.arrow(ctx, sx, sy, ex, topY, P.green, 2.8);
          // Heading arrow (v_br)
          const sc = 13;
          draw.arrow(ctx, sx, sy, sx - Math.sin(rad) * vbr * sc, sy - Math.cos(rad) * vbr * sc, P.primary, 2.4);
          // River arrow tip-to-tail
          draw.arrow(ctx, sx - Math.sin(rad) * vbr * sc, sy - Math.cos(rad) * vbr * sc, sx + vx * sc, sy - vy * sc, P.warm, 2.2);

          // Animated boat dot moving along resultant
          const ph = st.running ? (st.t * 0.45) % 1 : 0.48;
          const bx = sx + (ex - sx) * ph;
          const by = sy + (topY - sy) * ph;
          draw.circle(ctx, bx, by, 7.5, P.green, P.bg, 2);

          // Drift marker
          if (Math.abs(drift) > 1.5) {
            draw.arrow(ctx, sx, topY + 26, ex, topY + 26, P.rose, 2);
            draw.label(ctx, `Drift = ${fmtNum(Math.abs(drift), 1)} m`, (sx + ex) / 2, topY + 40, P.rose, 9.6, "center", "800");
          } else {
            draw.pill(ctx, "ZERO DRIFT ✓", sx, topY + 34, P, P.green, "center");
          }

          // Legend top right
          draw.label(ctx, "Blue = Boat aim (v_br) · Orange = River (v_r) · Green = Resultant", w / 2, h - 14, P.muted, 9.5, "center", "600");

          st.memo = { scenario, tCross, drift, vRes, zeroPossible: vbr > vr, minTheta: vbr > vr ? Math.asin(vr / vbr) * 180 / Math.PI : null };
        } else {
          // Rain-Man mode: v_rm = v_rain - v_man
          const vRain = vbr, vMan = vr;
          const alpha = Math.atan2(vMan, vRain) * 180 / Math.PI;
          const vRel = Math.hypot(vRain, vMan);
          const cx = w * 0.5, gy = h - 42;

          // Animated slanted rain streaks at apparent angle
          const scRain = 16;
          ctx.save();
          ctx.strokeStyle = P.primary;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.6;
          const dx = -vMan * 2.5, dy = vRain * 2.5;
          for (let i = 0; i < 24; i++) {
            const rx = ((i * 53 + (st.t * 160 * dx / Math.max(10, dy))) % (w - 40) + (w - 40)) % (w - 40) + 20;
            const ry = ((i * 37 + st.t * 160) % (gy - 36)) + 26;
            ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + dx, ry + dy); ctx.stroke();
          }
          ctx.restore();

          // Ground + stick figure + tilted umbrella
          draw.line(ctx, 28, gy, w - 28, gy, P.axis, 2);
          draw.circle(ctx, cx, gy - 54, 9, P.ink, null, 0);
          draw.line(ctx, cx, gy - 45, cx, gy - 18, P.ink, 3);
          draw.line(ctx, cx, gy - 18, cx - 10, gy, P.ink, 2.6);
          draw.line(ctx, cx, gy - 18, cx + 10, gy, P.ink, 2.6);

          // Umbrella tilted forward by alpha into the rain!
          const aRad = (alpha * Math.PI) / 180;
          const ux = cx + Math.sin(aRad) * 32, uy = gy - 44 - Math.cos(aRad) * 32;
          ctx.save();
          ctx.translate(ux, uy);
          ctx.rotate(aRad);
          ctx.strokeStyle = P.warm;
          ctx.fillStyle = P.dark ? "rgba(251,146,60,0.3)" : "rgba(234,88,12,0.22)";
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(0, 8, 28, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
          draw.line(ctx, cx, gy - 36, ux, uy + 4, P.warm, 2.2);

          // Vector triangle on left
          const vx0 = 110, vy0 = 70;
          draw.arrow(ctx, vx0, vy0, vx0, vy0 + vRain * 10, P.primary, 2.4);
          draw.arrow(ctx, vx0, vy0 + vRain * 10, vx0 - vMan * 10, vy0 + vRain * 10, P.rose, 2.2);
          draw.arrow(ctx, vx0, vy0, vx0 - vMan * 10, vy0 + vRain * 10, P.green, 2.6);
          draw.label(ctx, `v_rain = ${fmtNum(vRain, 1)}`, vx0 + 8, vy0 + vRain * 5, P.primary, 9.6, "left", "700");
          draw.label(ctx, `−v_man`, vx0 - vMan * 5, vy0 + vRain * 10 + 14, P.rose, 9.4, "center", "700");
          draw.label(ctx, `Tilt Umbrella ${fmtNum(alpha, 1)}° FORWARD`, cx, 28, P.warm, 12, "center", "800");
          draw.label(ctx, `Vertical axis`, cx, gy - 82, P.muted, 9, "center", "600");

          st.memo = { scenario, alpha, vRel, vRain, vMan };
        }
      },
      readout(st) {
        const m = st.memo;
        if (m.scenario === "river") {
          return {
            metrics: [
              ["Crossing Time", `${fmtNum(m.tCross, 1)} s`, "accent"],
              ["Drift", `${fmtNum(m.drift, 1)} m`, Math.abs(m.drift) < 1.5 ? "green" : "warm"],
              ["v_resultant", `${fmtNum(m.vRes, 2)} m/s`],
            ],
            formula: m.zeroPossible
              ? `Zero-drift angle: <b>θ = sin⁻¹(v_r/v_br) = ${fmtNum(m.minTheta, 1)}°</b>`
              : `<b>v_r ≥ v_br:</b> Zero drift is impossible — minimum drift uses cos θ = v_br/v_r!`,
          };
        }
        return {
          metrics: [
            ["Umbrella Tilt", `${fmtNum(m.alpha, 1)}° fwd`, "warm"],
            ["|v_rain/man|", `${fmtNum(m.vRel, 2)} m/s`, "green"],
          ],
          formula: `<b>tan α = v_man / v_rain = ${fmtNum(m.vMan, 1)} / ${fmtNum(m.vRain, 1)}</b>`,
        };
      },
    },

    heatrod: {
      title: "Thermal Conduction Rods (Series / Parallel)",
      summary: "Connect two rods of conductivity k₁, k₂ in Series or Parallel — see the real temperature gradient, junction temperature T_j, and exact Ohm's Law analogy!",
      fav: true,
      modes: [{
        id: "cfg", label: "Config", value: "series", options: [
          ["series", "Series (Equal H)"],
          ["parallel", "Parallel (Equal ΔT)"],
        ],
      }],
      sliders: [
        { id: "k1", label: "k₁ (Rod A)", min: 50, max: 400, step: 10, value: 300, unit: "", dec: 0 },
        { id: "k2", label: "k₂ (Rod B)", min: 50, max: 400, step: 10, value: 100, unit: "", dec: 0 },
        { id: "l1", label: "Length L₁", min: 0.2, max: 1.5, step: 0.1, value: 0.5, unit: "m", dec: 1 },
        { id: "l2", label: "Length L₂", min: 0.2, max: 1.5, step: 0.1, value: 0.5, unit: "m", dec: 1 },
      ],
      presets: [
        { label: "Cu + Steel (Series)", set: { cfg: "series", k1: 380, k2: 60, l1: 0.5, l2: 0.5 } },
        { label: "Equal k & L (50°C)", set: { cfg: "series", k1: 200, k2: 200, l1: 0.5, l2: 0.5 } },
        { label: "Parallel Slab", set: { cfg: "parallel", k1: 300, k2: 100, l1: 0.6, l2: 0.6 } },
      ],
      tip: "<b>Thermal Ohm's Law:</b> Heat current <b>H = ΔT / R_th</b> where <b>R_th = L / (kA)</b>. In series, the <i>poorer conductor (lower k)</i> takes the BIGGER temperature drop!",
      render(ctx, { w, h, P }, st) {
        const { cfg, k1, k2, l1, l2 } = st.params;
        const Th = 100, Tc = 0, A = 0.01; // 100°C to 0°C, 0.01 m²
        const R1 = l1 / (k1 * A), R2 = l2 / (k2 * A);

        const tempCol = (t) => {
          const f = clamp(t / 100, 0, 1);
          const r = Math.round(59 + f * 180);
          const g = Math.round(130 - Math.abs(f - 0.5) * 60 + (1 - f) * 50);
          const b = Math.round(246 - f * 200);
          return `rgb(${r},${g},${b})`;
        };

        if (cfg === "series") {
          const Req = R1 + R2;
          const H = (Th - Tc) / Req;
          const Tj = Th - H * R1;

          const x0 = w * 0.16, totW = w * 0.68, ry = h * 0.42, rh = 58;
          const w1 = totW * (l1 / (l1 + l2)), w2 = totW - w1;

          // End reservoirs
          draw.rect(ctx, x0 - 26, ry, 48, 92, "#dc2626", P.ink, 10);
          draw.label(ctx, "100°C", x0 - 26, ry + 4, "#fff", 11, "center", "800");
          draw.rect(ctx, x0 + totW + 26, ry, 48, 92, "#2563eb", P.ink, 10);
          draw.label(ctx, "0°C", x0 + totW + 26, ry + 4, "#fff", 11, "center", "800");

          // Rod 1 gradient (Th -> Tj)
          const g1 = ctx.createLinearGradient(x0, 0, x0 + w1, 0);
          g1.addColorStop(0, tempCol(Th)); g1.addColorStop(1, tempCol(Tj));
          ctx.fillStyle = g1; ctx.fillRect(x0, ry - rh / 2, w1, rh);
          // Rod 2 gradient (Tj -> Tc)
          const g2 = ctx.createLinearGradient(x0 + w1, 0, x0 + totW, 0);
          g2.addColorStop(0, tempCol(Tj)); g2.addColorStop(1, tempCol(Tc));
          ctx.fillStyle = g2; ctx.fillRect(x0 + w1, ry - rh / 2, w2, rh);
          ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6;
          ctx.strokeRect(x0, ry - rh / 2, w1, rh); ctx.strokeRect(x0 + w1, ry - rh / 2, w2, rh);

          draw.label(ctx, `Rod A · k₁=${k1}`, x0 + w1 / 2, ry - rh / 2 - 12, P.ink, 10, "center", "800");
          draw.label(ctx, `Rod B · k₂=${k2}`, x0 + w1 + w2 / 2, ry - rh / 2 - 12, P.ink, 10, "center", "800");
          draw.label(ctx, `R₁=${fmtNum(R1, 2)}`, x0 + w1 / 2, ry + 4, "#fff", 10, "center", "800");
          draw.label(ctx, `R₂=${fmtNum(R2, 2)}`, x0 + w1 + w2 / 2, ry + 4, "#fff", 10, "center", "800");

          // Junction indicator
          draw.line(ctx, x0 + w1, ry - rh / 2 - 4, x0 + w1, ry + rh / 2 + 18, P.warm, 2.2);
          draw.pill(ctx, `T_j = ${fmtNum(Tj, 1)} °C`, x0 + w1, ry + rh / 2 + 30, P, P.warm, "center");

          // Mini T(x) graph below
          const gx = x0, gy = h - 24, gh = 38;
          draw.line(ctx, gx, gy, gx + totW, gy, P.soft, 1.2);
          ctx.strokeStyle = P.warm; ctx.lineWidth = 2.4; ctx.beginPath();
          ctx.moveTo(gx, gy - gh); ctx.lineTo(gx + w1, gy - gh * (Tj / 100)); ctx.lineTo(gx + totW, gy); ctx.stroke();
          draw.label(ctx, "T(x) steeper across lower k!", w / 2, h - 8, P.muted, 9.2, "center", "600");

          st.memo = { cfg, H, Req, Tj, drop1: Th - Tj, drop2: Tj - Tc };
        } else {
          // Parallel configuration: same ΔT = 100°C across both
          const H1 = (Th - Tc) / R1, H2 = (Th - Tc) / R2, H = H1 + H2;
          const Req = 1 / (1 / R1 + 1 / R2);
          const x0 = w * 0.16, rw = w * 0.68, cy = h * 0.45, rh = 38, gap = 24;

          draw.rect(ctx, x0 - 26, cy, 48, 128, "#dc2626", P.ink, 10);
          draw.label(ctx, "100°C", x0 - 26, cy + 4, "#fff", 11, "center", "800");
          draw.rect(ctx, x0 + rw + 26, cy, 48, 128, "#2563eb", P.ink, 10);
          draw.label(ctx, "0°C", x0 + rw + 26, cy + 4, "#fff", 11, "center", "800");

          const grad = ctx.createLinearGradient(x0, 0, x0 + rw, 0);
          grad.addColorStop(0, tempCol(100)); grad.addColorStop(1, tempCol(0));
          [cy - gap / 2 - rh / 2, cy + gap / 2 + rh / 2].forEach((ry, i) => {
            ctx.fillStyle = grad; ctx.fillRect(x0, ry - rh / 2, rw, rh);
            ctx.strokeStyle = P.ink; ctx.lineWidth = 1.5; ctx.strokeRect(x0, ry - rh / 2, rw, rh);
            draw.label(ctx, i === 0 ? `Rod A (k₁=${k1}, H₁=${fmtNum(H1, 0)} W)` : `Rod B (k₂=${k2}, H₂=${fmtNum(H2, 0)} W)`, x0 + rw / 2, ry + 4, "#fff", 10.5, "center", "800");
          });
          draw.label(ctx, "Same ΔT across both rods — higher k carries proportionally MORE heat current!", w / 2, h - 22, P.muted, 9.8, "center", "700");

          st.memo = { cfg, H, Req, H1, H2 };
        }
      },
      readout(st) {
        const m = st.memo;
        if (m.cfg === "series") {
          return {
            metrics: [
              ["Junction T_j", `${fmtNum(m.Tj, 1)} °C`, "warm"],
              ["Heat Current H", `${fmtNum(m.H, 0)} W`, "green"],
              ["R_th,eq", `${fmtNum(m.Req, 2)} K/W`, "accent"],
            ],
            formula: `ΔT₁ = ${fmtNum(m.drop1, 1)}°C  ·  ΔT₂ = ${fmtNum(m.drop2, 1)}°C  (<b>H = ΔT / R_th</b>)`,
          };
        }
        return {
          metrics: [
            ["Total H = H₁+H₂", `${fmtNum(m.H, 0)} W`, "green"],
            ["H₁ : H₂", `${fmtNum(m.H1, 0)} : ${fmtNum(m.H2, 0)}`, "warm"],
            ["R_th,eq", `${fmtNum(m.Req, 2)} K/W`, "accent"],
          ],
          formula: `Parallel: <b>1/R_eq = 1/R₁ + 1/R₂</b>  (k_eq = (k₁ + k₂)/2 for equal L, A)`,
        };
      },
    },

    organpipe: {
      title: "Organ Pipe Harmonics, End Correction & Beats",
      summary: "Switch Open vs Closed pipes and modes n = 1..5 — see nodes (N) & antinodes (A), end correction e = 0.6r, and live beat frequency against a tuning fork!",
      modes: [{
        id: "pipe", label: "Pipe", value: "closed", options: [
          ["closed", "Closed (Odd only!)"],
          ["open", "Open (All n!)"],
        ],
      }],
      sliders: [
        { id: "mode", label: "Harmonic Mode", min: 1, max: 4, step: 1, value: 1, unit: "", dec: 0 },
        { id: "len", label: "Pipe Length L", min: 0.2, max: 1.0, step: 0.05, value: 0.5, unit: "m", dec: 2 },
        { id: "endc", label: "End corr. e", min: 0, max: 5, step: 0.5, value: 1.5, unit: "cm", dec: 1 },
        { id: "fork", label: "Tuning fork f", min: 100, max: 800, step: 10, value: 165, unit: "Hz", dec: 0 },
      ],
      presets: [
        { label: "Closed Fundamental", set: { pipe: "closed", mode: 1, len: 0.5, endc: 1.5, fork: 165 } },
        { label: "Closed 3rd Harm.", set: { pipe: "closed", mode: 2, len: 0.5, endc: 1.5, fork: 495 } },
        { label: "Open 2nd Harm.", set: { pipe: "open", mode: 2, len: 0.5, endc: 1.5, fork: 640 } },
      ],
      tip: "<b>Resonance column trick:</b> Subtract two resonance lengths to kill end correction: <b>v = 2f(l₂ − l₁)</b>. Closed pipes produce ONLY odd harmonics (1, 3, 5…).",
      render(ctx, { w, h, P }, st) {
        const { pipe, len, endc, fork } = st.params;
        const mIdx = Math.round(st.params.mode);
        const vSound = 340;
        const eM = endc / 100;
        const lEff = pipe === "closed" ? len + eM : len + 2 * eM;
        const nHarm = pipe === "closed" ? 2 * mIdx - 1 : mIdx;
        const fPipe = (nHarm * vSound) / (pipe === "closed" ? 4 * lEff : 2 * lEff);
        const lam = vSound / fPipe;
        const beats = Math.abs(fPipe - fork);

        const px = 70, pw = w - 140, py = h * 0.44, ph = 84;
        // Pipe walls
        draw.line(ctx, px, py - ph / 2, px + pw, py - ph / 2, P.ink, 3.2);
        draw.line(ctx, px, py + ph / 2, px + pw, py + ph / 2, P.ink, 3.2);
        if (pipe === "closed") {
          draw.line(ctx, px, py - ph / 2, px, py + ph / 2, P.ink, 4.5);
        } else {
          ctx.save(); ctx.setLineDash([4, 4]);
          draw.line(ctx, px, py - ph / 2, px, py + ph / 2, P.muted, 1.5);
          ctx.restore();
        }
        // End-correction ghost extension
        const ePx = clamp((eM / len) * pw, 0, 34);
        if (ePx > 2) {
          ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = P.warm; ctx.lineWidth = 1.6;
          ctx.strokeRect(px + pw, py - ph / 2, ePx, ph);
          if (pipe === "open") ctx.strokeRect(px - ePx, py - ph / 2, ePx, ph);
          ctx.restore();
        }

        // Standing wave displacement envelope & animated oscillation
        const kWave = (nHarm * Math.PI) / (pipe === "closed" ? 2 : 1);
        const osc = st.running ? Math.cos(st.t * 7) : 1;
        const drawEnv = (sign, col, dash) => {
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = dash ? 1.5 : 2.6;
          if (dash) ctx.setLineDash([4, 4]);
          ctx.beginPath();
          const startX = pipe === "open" ? px - ePx : px;
          const totalX = (pipe === "open" ? pw + 2 * ePx : pw + ePx);
          for (let i = 0; i <= 80; i++) {
            const u = i / 80;
            const amp = pipe === "closed" ? Math.sin(u * kWave) : Math.cos(u * kWave);
            const sx = startX + u * totalX;
            const sy = py + sign * amp * (ph * 0.42);
            if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke(); ctx.restore();
        };
        drawEnv(osc, P.primary, false);
        drawEnv(-1, P.soft, true);
        drawEnv(1, P.soft, true);

        // Node/Antinode markers
        draw.label(ctx, pipe === "closed" ? "NODE (Closed)" : "ANTINODE (Open)", px, py - ph / 2 - 14, pipe === "closed" ? P.rose : P.green, 9.5, "center", "800");
        draw.label(ctx, "ANTINODE (Open)", px + pw + ePx, py - ph / 2 - 14, P.green, 9.5, "center", "800");
        draw.label(ctx, `Harmonic n = ${nHarm}  (${mIdx === 1 ? "Fundamental" : `${mIdx - 1}${mIdx === 2 ? "st" : mIdx === 3 ? "nd" : "rd"} Overtone`})`, w / 2, 24, P.ink, 12, "center", "800");

        // Mini beats indicator strip at bottom
        draw.rect(ctx, w / 2, h - 32, w - 70, 32, P.bgAlt, beats <= 8 ? P.green : P.soft, 8);
        draw.label(ctx, `Pipe f = ${fmtNum(fPipe, 1)} Hz   vs   Fork = ${fork} Hz   →   Beat Frequency = ${fmtNum(beats, 1)} Hz${beats < 0.05 ? "  (UNISON / In tune!)" : beats <= 8 ? "  (Audible!)" : "  (>10 Hz blends!)"}`, w / 2, h - 28, beats <= 8 ? P.green : P.muted, 10.2, "center", "700");

        st.memo = { pipe, nHarm, fPipe, lam, beats, lEff };
      },
      readout(st) {
        const m = st.memo;
        return {
          metrics: [
            ["f_pipe", `${fmtNum(m.fPipe, 1)} Hz`, "accent"],
            ["Wavelength λ", `${fmtNum(m.lam, 2)} m`],
            ["Beats |Δf|", `${fmtNum(m.beats, 1)} Hz`, m.beats <= 8 ? "green" : "warm"],
          ],
          formula: `<b>L_eff = ${fmtNum(m.lEff, 3)} m</b>  ·  f_n = ${m.nHarm}v / ${m.pipe === "closed" ? "4" : "2"}L_eff`,
        };
      },
    },
  };

  SL.register("physics", MODELS);
})();
