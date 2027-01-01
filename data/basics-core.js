/* JEE Main 2027 — Zero-to-Basics Fast-Track Dataset (46 Core Chapters)
 * 100% original, zero-dependency, offline KaTeX-safe (uses \text{}, no mhchem).
 * Every chapter has: plain-English intuition, must-know formulas, 1-line worked plug-in,
 * #1 exam trap, exact Studio Lab key, and exact Study chapter ID.
 */
window.JEE_BASICS_DATA = {
  plan7: [
    { day: 1, title: "Foundations & Free Marks", sub: "Units, Kinematics, Mole, Atomic, Quad, Seq & Series" },
    { day: 2, title: "Mechanics + Bonding + Counting", sub: "NLM, WEP, Periodicity, Bonding, Binomial, P&C, Prob" },
    { day: 3, title: "Rotation, Gravity & Equilibrium", sub: "COM/Rot, Gravitation, Thermo, Equil, Matrices, Stats" },
    { day: 4, title: "Fluids, Heat & Physical Chem", sub: "Solids/Fluids, KTG/Thermo, Solutions, Electrochem, Limits, Diff" },
    { day: 5, title: "Waves, Electro & Inorganic Core", sub: "SHM/Waves, Electrostatics, Kinetics, p/d/f-Block, AOD, Integrals" },
    { day: 6, title: "Current, Mag & Organic Base", sub: "Current, Magnetism, Coord, GOC, Isomerism, Area, Diff Eq" },
    { day: 7, title: "Optics, Modern & Geometry Finale", sub: "EMI/AC, Optics, Modern, Semi, Organic Rxns, Biomol, Lines/Conics/Vec/3D" }
  ],
  chapters: [
    /* ===================== PHYSICS (16 CORE) ===================== */
    {
      id: "P1", subject: "Physics", day: 1, freq: "49/58 shifts", priority: "high",
      title: "Units, Dimensions & Errors",
      mental: "Every valid physics equation must have the same dimensions (M, L, T, A) on both sides — like adding apples to apples. For errors, multiply/divide adds RELATIVE (%) errors, and a power multiplies its % error.",
      formulas: [
        { name: "Least Count (Vernier Calipers)", tex: "\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD}", cue: "If n VSD = (n-1) MSD, then LC = MSD / n" },
        { name: "Least Count (Screw Gauge)", tex: "\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total CSD}}", cue: "Zero error: True = Measured - Zero Error" },
        { name: "Error Propagation (Power Law)", tex: "Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}", cue: "Errors ALWAYS add — never subtract C's error!" },
        { name: "Force / Energy / Power Dimensions", tex: "[F]=MLT^{-2},\\;[E]=ML^2T^{-2},\\;[P]=ML^2T^{-3}", cue: "Memorise these 3 to derive any other unit in 5 sec" },
        { name: "Gravitational Constant & Planck", tex: "[G]=M^{-1}L^3T^{-2},\\;[h]=ML^2T^{-1}", cue: "From F=Gm₁m₂/r² and E=hν" }
      ],
      example: "If g = 4π²L/T², % error in L = 1% and T = 2% → % error in g = 1% + 2(2%) = 5%.",
      trap: "Positive zero error is SUBTRACTED from the reading; negative zero error is ADDED. Also in subtraction A - B, absolute errors add.",
      lab: "vernier", labLbl: "Vernier Lab", studyId: "P1"
    },
    {
      id: "P2", subject: "Physics", day: 1, freq: "Core #1", priority: "high",
      title: "Kinematics & Projectile Motion",
      mental: "Motion is just position, velocity (slope of x-t), and acceleration (slope of v-t). In a projectile, X has ZERO acceleration (constant speed) while Y is pure free-fall — solve them separately and link them with time t!",
      formulas: [
        { name: "Constant Acceleration Equations", tex: "v = u + at,\\quad s = ut + \\tfrac{1}{2}at^2,\\quad v^2 = u^2 + 2as", cue: "Only valid when acceleration a is CONSTANT" },
        { name: "Projectile Time of Flight", tex: "T = \\frac{2u\\sin\\theta}{g}", cue: "Depends only on vertical speed u_y = u sin θ" },
        { name: "Projectile Max Height & Range", tex: "H = \\frac{u^2\\sin^2\\theta}{2g},\\quad R = \\frac{u^2\\sin 2\\theta}{g}", cue: "Same range R for θ and (90° - θ); max R at 45°" },
        { name: "Trajectory Equation", tex: "y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)", cue: "Use the (1 - x/R) shortcut when range is known" },
        { name: "Relative Velocity", tex: "\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B", cue: "Speed of A as seen by B (stop B and reverse onto A)" }
      ],
      example: "u = 20 m/s, θ = 30°, g = 10 → T = 2(20)(0.5)/10 = 2 s, H = 5 m, R = 20√3 m.",
      trap: "At the highest point, velocity is NOT zero — it equals u cos θ (horizontal), while acceleration is still g downward.",
      lab: "projectile", labLbl: "Projectile Lab", studyId: "P2"
    },
    {
      id: "P3", subject: "Physics", day: 2, freq: "Core #2", priority: "high",
      title: "Laws of Motion, Friction & Circular",
      mental: "Draw a clean Free Body Diagram (FBD), resolve forces along acceleration and perpendicular to it, and write F_net = ma. Static friction is lazy — it only matches the push up to μ_s N.",
      formulas: [
        { name: "Newton's 2nd Law & Pseudo Force", tex: "\\vec{F}_{\\text{net}} = m\\vec{a},\\quad \\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}", cue: "Add pseudo force opposite frame acceleration" },
        { name: "Static & Kinetic Friction", tex: "f_s \\le \\mu_s N,\\quad f_k = \\mu_k N", cue: "Never plug μ_s N blindly — check if body even slips!" },
        { name: "Incline Components", tex: "F_{\\parallel} = mg\\sin\\theta,\\quad N = mg\\cos\\theta", cue: "Angle of repose: tan θ = μ_s" },
        { name: "Centripetal Force & Banking", tex: "F_c = \\frac{mv^2}{r},\\quad v_{\\text{safe}} = \\sqrt{rg\\tan\\theta}", cue: "Without friction; add μ inside for rough banked turn" },
        { name: "Two-Mass Atwood Acceleration", tex: "a = \\frac{(m_2 - m_1)g}{m_1 + m_2},\\quad T = \\frac{2m_1 m_2 g}{m_1 + m_2}", cue: "Driving force minus opposing ÷ total mass" }
      ],
      example: "Block 2 kg on flat floor, μ_s = 0.5, push = 6 N → max f_s = 10 N → body stays at rest, so friction = 6 N (NOT 10 N!).",
      trap: "When a push is less than μ_s N, friction equals the applied force, NOT μ_s N.",
      lab: "incline", labLbl: "Incline Lab", studyId: "P3"
    },
    {
      id: "P4", subject: "Physics", day: 2, freq: "High-ROI", priority: "high",
      title: "Work, Energy, Power & Springs",
      mental: "Whenever a question skips time and asks for speed from height/distance, use Energy instead of F = ma! Think of energy as money: Work adds or drains the Kinetic Energy wallet.",
      formulas: [
        { name: "Work–Energy Theorem (WET)", tex: "W_{\\text{all}} = \\Delta K = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mu^2", cue: "Works even with friction & variable forces" },
        { name: "Work by Force & Spring PE", tex: "W = \\int \\vec{F}\\cdot d\\vec{r},\\quad U_s = \\tfrac{1}{2}kx^2", cue: "Force from potential: F = -dU/dx" },
        { name: "Instantaneous Power", tex: "P = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta", cue: "At constant power, v ∝ t^{1/2}" },
        { name: "Vertical Circle (String Min Speeds)", tex: "v_{\\text{bottom}} = \\sqrt{5gR},\\quad v_{\\text{top}} = \\sqrt{gR}", cue: "For rigid rod (no slack), bottom speed is √(4gR)" }
      ],
      example: "Drop 1 kg from 5 m (g = 10): mgh = ½mv² → v = √(2×10×5) = 10 m/s in 2 seconds flat.",
      trap: "In equilibrium F = -dU/dx = 0: STABLE if d²U/dx² > 0 (valley), UNSTABLE if < 0 (hilltop).",
      lab: "vcircle", labLbl: "Vertical Circle Lab", studyId: "P4"
    },
    {
      id: "P5", subject: "Physics", day: 3, freq: "51/58 shifts", priority: "high",
      title: "COM, Collisions & Rotational Motion",
      mental: "Rotation is linear motion in disguise: replace x→θ, v→ω, a→α, m→I (how far mass sits from the axis), F→τ. In any collision with no external force, total momentum is ALWAYS conserved.",
      formulas: [
        { name: "Centre of Mass & Collision Restitution", tex: "x_{\\text{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i},\\quad e = \\frac{v_2 - v_1}{u_1 - u_2}", cue: "e = 1 elastic (KE conserved), e = 0 stick together" },
        { name: "Moment of Inertia (Key Shapes)", tex: "I_{\\text{ring}}=mR^2,\\;I_{\\text{disc}}=\\tfrac{1}{2}mR^2,\\;I_{\\text{solid sph}}=\\tfrac{2}{5}mR^2", cue: "Hollow sphere = 2/3 mR²; rod center = mL²/12, end = mL²/3" },
        { name: "Parallel & Perpendicular Axes", tex: "I = I_{\\text{cm}} + Md^2,\\quad I_z = I_x + I_y", cue: "Perpendicular axis ONLY works for flat 2D laminae!" },
        { name: "Torque & Angular Momentum", tex: "\\vec{\\tau} = \\vec{r}\\times\\vec{F} = I\\vec{\\alpha},\\quad \\vec{L} = I\\vec{\\omega} = \\text{const}", cue: "If τ_ext = 0, I₁ω₁ = I₂ω₂ (skater spins faster)" },
        { name: "Pure Rolling Down Incline", tex: "a = \\frac{g\\sin\\theta}{1 + I/(mR^2)},\\quad K = \\tfrac{1}{2}mv^2\\left(1+\\frac{I}{mR^2}\\right)", cue: "Solid sphere wins race > disc > hollow sphere > ring!" }
      ],
      example: "Solid sphere (I/mR² = 2/5) on 30° incline: a = 5/(1+2/5) = 25/7 ≈ 3.57 m/s².",
      trap: "In rolling, K_total includes BOTH ½mv² and ½Iω² — never forget rotational KE! Also perpendicular axis fails on 3D spheres.",
      lab: "moi", labLbl: "MOI & Rolling Lab", studyId: "P6"
    },
    {
      id: "P7", subject: "Physics", day: 3, freq: "Core", priority: "high",
      title: "Gravitation & Orbits",
      mental: "Gravity is an inverse-square attraction just like electrostatics (replace kq₁q₂ → Gm₁m₂). Bound orbits have negative total energy (-GMm/2r), and escape velocity is always √2 × orbital velocity!",
      formulas: [
        { name: "Variation of g (Height & Depth)", tex: "g_h \\approx g\\left(1 - \\frac{2h}{R}\\right),\\quad g_d = g\\left(1 - \\frac{d}{R}\\right)", cue: "Exact height formula: g/(1 + h/R)² for large h" },
        { name: "Gravitational Potential & PE", tex: "V = -\\frac{GM}{r},\\quad U = -\\frac{GMm}{r}", cue: "Inside uniform shell, V is constant (-GM/R) and E = 0" },
        { name: "Orbital & Escape Velocity", tex: "v_o = \\sqrt{\\frac{GM}{r}},\\quad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o", cue: "v_e ≈ 11.2 km/s on Earth (independent of mass & angle!)" },
        { name: "Kepler's 3rd Law & Orbit Energy", tex: "T^2 \\propto r^3,\\quad E = -\\frac{GMm}{2r} = -K = \\tfrac{1}{2}U", cue: "Memorize E : K : U = -1 : +1 : -2" }
      ],
      example: "If orbit radius becomes 4r, time period T becomes 4^(3/2) = 8 times larger.",
      trap: "At height h = R, don't use (1 - 2h/R)! Use exact g' = g/(1+1)² = g/4.",
      lab: "orbit", labLbl: "Orbit Lab", studyId: "P7"
    },
    {
      id: "P8", subject: "Physics", day: 4, freq: "46/58 shifts", priority: "high",
      title: "Solids & Fluids",
      mental: "Fluids are all about pressure balancing (P = P₀ + ρgh) and energy per unit volume (Bernoulli). Higher speed means LOWER pressure — that's why roofs lift off in storms!",
      formulas: [
        { name: "Young's Modulus & Elastic Energy", tex: "Y = \\frac{F/A}{\\Delta L/L},\\quad u = \\tfrac{1}{2}\\times\\text{stress}\\times\\text{strain}", cue: "Extension ΔL = FL/(AY)" },
        { name: "Continuity & Bernoulli's Principle", tex: "A_1 v_1 = A_2 v_2,\\quad P + \\tfrac{1}{2}\\rho v^2 + \\rho gh = \\text{const}", cue: "Torricelli efflux speed from hole: v = √(2gh)" },
        { name: "Stokes Law & Terminal Velocity", tex: "F_v = 6\\pi\\eta rv,\\quad v_t = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}", cue: "Terminal velocity scales as r²!" },
        { name: "Excess Pressure & Capillary Rise", tex: "\\Delta P_{\\text{drop}} = \\frac{2T}{R},\\;\\Delta P_{\\text{bubble}} = \\frac{4T}{R},\\;h = \\frac{2T\\cos\\theta}{\\rho g r}", cue: "Soap bubble has 2 surfaces (4T/R); liquid drop has 1 (2T/R)" }
      ],
      example: "If raindrop radius doubles, terminal velocity v_t becomes 2² = 4× faster.",
      trap: "Confusing drop (2T/R) vs soap bubble (4T/R), or forgetting buoyancy in apparent weight W_app = W(1 - σ/ρ).",
      lab: "bernoulli", labLbl: "Bernoulli Lab", studyId: "P9"
    },
    {
      id: "P11", subject: "Physics", day: 4, freq: "50+/58 shifts", priority: "high",
      title: "Thermal, KTG & Thermodynamics",
      mental: "Temperature measures average kinetic energy per molecule. First Law is energy bookkeeping: heat given (Q) = internal energy rise (ΔU) + work done by gas (W). Always check the P-V graph area for W!",
      formulas: [
        { name: "Ideal Gas & RMS Speed", tex: "PV = nRT,\\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}", cue: "v_avg : v_rms : v_mp = √(8/π) : √3 : √2" },
        { name: "Degree of Freedom & Heat Capacity", tex: "U = \\frac{f}{2}nRT,\\;C_v = \\frac{fR}{2},\\;C_p - C_v = R,\\;\\gamma = 1+\\frac{2}{f}", cue: "Mono: f=3 (γ=5/3); Diatomic: f=5 (γ=7/5)" },
        { name: "First Law & Work Done", tex: "Q = \\Delta U + W,\\quad W_{\\text{iso}} = nRT\\ln\\frac{V_2}{V_1}", cue: "ΔU = nC_vΔT ALWAYS — for ANY process!" },
        { name: "Adiabatic Process & Stefan Law", tex: "PV^\\gamma = \\text{const},\\quad TV^{\\gamma-1} = \\text{const},\\quad E = e\\sigma AT^4", cue: "Wien law: λ_m T = b (constant); Carnot is deleted in 2027!" }
      ],
      example: "Monoatomic gas (f = 3), ΔT = 100 K, n = 1 mol → ΔU = 1.5 R(100) = 150R.",
      trap: "In Physics, W is work BY gas (Q = ΔU + W). In Chemistry, W is work ON gas (ΔU = q + w). Never flip the sign!",
      lab: "pv", labLbl: "P-V Process Lab", studyId: "P11"
    },
    {
      id: "P12", subject: "Physics", day: 5, freq: "Core", priority: "high",
      title: "SHM & Waves",
      mental: "SHM happens whenever a restoring force pulls back proportional to displacement (a = -ω²x). Waves carry energy without moving matter forward; standing waves trap energy at fixed node positions.",
      formulas: [
        { name: "SHM Equation, Speed & Acceleration", tex: "x = A\\sin(\\omega t + \\phi),\\;v = \\omega\\sqrt{A^2 - x^2},\\;a = -\\omega^2 x", cue: "At mean x=0: max v=Aω, a=0. At extreme: v=0, max a=Aω²" },
        { name: "Time Period (Spring & Pendulum)", tex: "T_s = 2\\pi\\sqrt{\\frac{m}{k}},\\quad T_p = 2\\pi\\sqrt{\\frac{L}{g}}", cue: "Series springs: 1/k = 1/k₁+1/k₂; Parallel: k = k₁+k₂" },
        { name: "Wave Speed & Organ Pipes", tex: "v = f\\lambda = \\sqrt{\\frac{T}{\\mu}},\\quad f_{\\text{open}} = \\frac{nv}{2L},\\;f_{\\text{closed}} = \\frac{(2n-1)v}{4L}", cue: "Closed pipe has ONLY odd harmonics (1, 3, 5...)" },
        { name: "Beats & Doppler Effect", tex: "f_{\\text{beat}} = |f_1 - f_2|,\\quad f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)", cue: "Numerator: observer toward = +; Denom: source toward = -" }
      ],
      example: "At x = A/2 in SHM, KE is 3/4 of total energy and PE is 1/4 (since PE ∝ x²).",
      trap: "In a lift accelerating UP at a, effective gravity is g_eff = g + a (so pendulum T decreases!).",
      lab: "pendulum", labLbl: "Pendulum & SHM Lab", studyId: "P12"
    },
    {
      id: "P14", subject: "Physics", day: 5, freq: "53/58 shifts", priority: "high",
      title: "Electrostatics & Capacitance",
      mental: "Electric field E points downhill (from high V to low V). Gauss's law counts flux lines escaping a closed box — only enclosed charge matters! Capacitors store energy in the E-field inside the gap.",
      formulas: [
        { name: "Coulomb's Law & Point Potential", tex: "F = \\frac{kq_1 q_2}{r^2},\\quad E = \\frac{kq}{r^2},\\quad V = \\frac{kq}{r}", cue: "k = 9 × 10⁹ N·m²/C²; E = -dV/dr" },
        { name: "Gauss's Law & Conducting Shell", tex: "\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0},\\;E_{\\text{in}}=0,\\;E_{\\text{out}}=\\frac{kQ}{r^2}", cue: "Infinite sheet E = σ/(2ε₀); conductor surface E = σ/ε₀" },
        { name: "Electric Dipole Field & Torque", tex: "E_{\\text{axial}} = \\frac{2kp}{r^3},\\;E_{\\text{eq}} = \\frac{kp}{r^3},\\;\\tau = pE\\sin\\theta", cue: "PE of dipole: U = -pE cos θ" },
        { name: "Parallel-Plate Capacitor & Dielectric", tex: "C = \\frac{K\\varepsilon_0 A}{d},\\quad U = \\tfrac{1}{2}CV^2 = \\frac{Q^2}{2C}", cue: "Series: 1/C_eq adds; Parallel: C_eq adds (opposite of resistors!)" }
      ],
      example: "Battery disconnected + dielectric K=4 inserted → Q constant, C→4C, so V→V/4 and U→U/4.",
      trap: "Dielectric inserted with battery CONNECTED keeps V constant (U increases by K); DISCONNECTED keeps Q constant (U drops by 1/K).",
      lab: "gaussshell", labLbl: "Gauss Shell Lab", studyId: "P14"
    },
    {
      id: "P16", subject: "Physics", day: 6, freq: "50/58 shifts", priority: "high",
      title: "Current Electricity",
      mental: "Voltage is pressure pushing electrons through narrow pipes (resistance). Current splits in parallel (same V), voltage splits in series (same I). Zero-current middle branch means a balanced Wheatstone bridge!",
      formulas: [
        { name: "Ohm's Law, Drift & Resistivity", tex: "V = IR,\\quad I = nAe v_d,\\quad R = \\rho\\frac{L}{A}", cue: "Stretch wire n× longer (same vol) → R becomes n²R!" },
        { name: "Electric Power & Heating", tex: "P = VI = I^2R = \\frac{V^2}{R}", cue: "Use V²/R in parallel (same V), I²R in series (same I)" },
        { name: "Cell Terminal Voltage & Max Power", tex: "V = E - Ir,\\quad P_{\\max} \\text{ when } R = r", cue: "Charging cell: V = E + Ir" },
        { name: "Balanced Wheatstone & Galvanometer", tex: "\\frac{R_1}{R_2} = \\frac{R_3}{R_4},\\quad S = \\frac{I_g G}{I - I_g},\\;R_s = \\frac{V}{I_g} - G", cue: "Ammeter: tiny shunt S in parallel; Voltmeter: huge R in series" }
      ],
      example: "Two bulbs 40W & 100W at 220V: in parallel 100W glows brighter; in SERIES, higher-R 40W bulb glows brighter!",
      trap: "Ammeter = low-R parallel shunt; Voltmeter = high-R series resistor. Never swap them!",
      lab: "galvconv", labLbl: "Galvanometer Lab", studyId: "P16"
    },
    {
      id: "P17", subject: "Physics", day: 6, freq: "49/58 shifts", priority: "high",
      title: "Moving Charges & Magnetism",
      mental: "Magnetic force is always PERPENDICULAR to velocity — so it curves the path into a circle/helix and does ZERO work (speed never changes!). Use right-hand palm rule for direction.",
      formulas: [
        { name: "Lorentz Force & Circular Radius", tex: "\\vec{F} = q(\\vec{v}\\times\\vec{B}),\\quad r = \\frac{mv}{qB},\\quad T = \\frac{2\\pi m}{qB}", cue: "Time period T is independent of speed v and radius r!" },
        { name: "Wire, Loop & Solenoid Fields", tex: "B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi d},\\;B_{\\text{loop}} = \\frac{\\mu_0 I}{2R},\\;B_{\\text{sol}} = \\mu_0 nI", cue: "μ₀/(4π) = 10⁻⁷ T·m/A" },
        { name: "Force on Wire & Parallel Wires", tex: "F = IlB\\sin\\theta,\\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}", cue: "Same-direction currents ATTRACT; opposite REPEL" },
        { name: "Magnetic Dipole Torque", tex: "\\tau = NIAB\\sin\\theta = mB\\sin\\theta", cue: "m = NIA (same formula shape as electric dipole pE sin θ)" }
      ],
      example: "Proton and α-particle (q=2e, m=4m_p) with same speed enter B → r_α / r_p = (4/2) = 2.",
      trap: "A magnetic field NEVER changes a particle's kinetic energy or speed — only its direction!",
      lab: "lorentz", labLbl: "Lorentz Force Lab", studyId: "P17"
    },
    {
      id: "P18", subject: "Physics", day: 7, freq: "Core", priority: "high",
      title: "EMI & Alternating Current",
      mental: "Nature hates flux changes (Lenz's law). In AC, inductors and capacitors don't waste heat — they shift voltage/current phase by ±90°, so combine R, X_L, X_C using a right triangle (Pythagoras)!",
      formulas: [
        { name: "Faraday's Law & Motional EMF", tex: "\\varepsilon = -N\\frac{d\\Phi}{dt},\\quad \\varepsilon_{\\text{rod}} = Blv,\\quad \\varepsilon_{\\text{ind}} = -L\\frac{dI}{dt}", cue: "Inductor energy U = ½LI²" },
        { name: "AC Reactance & RMS Values", tex: "X_L = \\omega L,\\;X_C = \\frac{1}{\\omega C},\\;I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}", cue: "At resonance: X_L = X_C → ω₀ = 1/√(LC)" },
        { name: "Series LCR Impedance & Power Factor", tex: "Z = \\sqrt{R^2 + (X_L - X_C)^2},\\quad P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi", cue: "cos φ = R / Z (equals 1 at resonance!)" },
        { name: "Ideal Transformer", tex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}", cue: "Only works on AC, NEVER steady DC!" }
      ],
      example: "R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω → Z = √(3² + 4²) = 5 Ω, power factor cos φ = 3/5 = 0.6.",
      trap: "Average power in a pure inductor or capacitor over a full cycle is ZERO (wattless current, φ = 90°).",
      lab: "lcr", labLbl: "LCR Circuit Lab", studyId: "P19"
    },
    {
      id: "P21", subject: "Physics", day: 7, freq: "55/58 shifts", priority: "high",
      title: "Ray Optics & Wave Optics",
      mental: "Sign convention: direction of incoming light is POSITIVE, measured from pole/optical centre. In Wave Optics, bright fringes happen where path difference Δx = nλ (waves meet in sync), dark at (n+½)λ.",
      formulas: [
        { name: "Mirror, Lens & Lensmaker Formula", tex: "\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f},\\;\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f},\\;\\frac{1}{f}=(\\mu-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)", cue: "Power P = 1/f (in meters) → P_eq = P₁ + P₂" },
        { name: "Snell's Law, TIR & Prism", tex: "n_1\\sin i = n_2\\sin r,\\;\\sin C = \\frac{1}{\\mu},\\;\\mu = \\frac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}", cue: "Thin prism deviation: δ = (μ - 1)A" },
        { name: "YDSE Fringe Width & Intensity", tex: "\\beta = \\frac{\\lambda D}{d},\\quad I = I_{\\max}\\cos^2\\left(\\frac{\\phi}{2}\\right)", cue: "I_max = (√I₁ + √I₂)², I_min = (√I₁ - √I₂)²" },
        { name: "Single-Slit Diffraction & Malus Law", tex: "a\\sin\\theta = n\\lambda\\text{ (min)},\\quad I = I_0\\cos^2\\theta", cue: "Central bright width = 2λD/a; unpolarised through 1st polarizer → I₀/2!" }
      ],
      example: "YDSE: λ = 500 nm, D = 1 m, d = 0.5 mm → β = (5×10⁻⁷)(1)/(5×10⁻⁴) = 1 mm.",
      trap: "In YDSE, nλ is BRIGHT. In single-slit diffraction, nλ is DARK (minimum)! And resolving power is deleted in 2027.",
      lab: "ydse", labLbl: "YDSE Lab", studyId: "P22"
    },
    {
      id: "P23", subject: "Physics", day: 7, freq: "56/58 shifts", priority: "high",
      title: "Modern Physics (Photoelectric, Bohr, Nuclei)",
      mental: "Easiest scoring block in Physics! One photon knocks out one electron: energy in = work function + KE. Atoms only allow fixed quantized orbits — photon energy equals the gap between two levels.",
      formulas: [
        { name: "Einstein Photoelectric & de Broglie", tex: "K_{\\max} = h\\nu - \\phi_0 = eV_s,\\quad \\lambda = \\frac{h}{p} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}", cue: "hc ≈ 12400 eV·Å (or 1240 eV·nm) — huge time saver!" },
        { name: "Bohr Radius, Speed & Energy", tex: "r_n = 0.53\\frac{n^2}{Z}\\,\\text{\\AA},\\quad E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}", cue: "n=1: -13.6, n=2: -3.4, n=3: -1.51, n=4: -0.85 eV" },
        { name: "Rydberg Spectral Lines", tex: "\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)", cue: "Lyman→UV (n₁=1), Balmer→Visible (n₁=2), Paschen→IR (n₁=3)" },
        { name: "Nuclear Radius & Radioactive Decay", tex: "R = R_0 A^{1/3},\\quad N = N_0 e^{-\\lambda t} = \\frac{N_0}{2^{t/T_{1/2}}}", cue: "T_{1/2} = ln(2)/λ ≈ 0.693/λ; E = Δm × 931.5 MeV" }
      ],
      example: "Light of 310 nm hits metal (φ₀ = 2.5 eV): E = 1240/310 = 4.0 eV → K_max = 1.5 eV (V_s = 1.5 V).",
      trap: "Increasing light INTENSITY increases photocurrent (# of electrons), NOT stopping potential! Only FREQUENCY raises K_max.",
      lab: "photo", labLbl: "Photoelectric Lab", studyId: "P23"
    },
    {
      id: "P26", subject: "Physics", day: 7, freq: "52+/58 shifts", priority: "high",
      title: "Semiconductors, Zener & Logic Gates",
      mental: "A p-n diode is a one-way valve for current (forward bias: P higher than N → conducts). A Zener diode in reverse breakdown locks voltage constant like a steady regulator. Learn truth tables by reading output '1' conditions!",
      formulas: [
        { name: "Zener Voltage Regulator", tex: "I_s = \\frac{V_{\\text{in}} - V_z}{R_s},\\quad I_L = \\frac{V_z}{R_L},\\quad I_z = I_s - I_L", cue: "Zener holds V_L = V_z ONLY when V_in > V_z and I_z ≥ 0" },
        { name: "Intrinsic Carrier Law & Diode Drop", tex: "n_i^2 = n_e n_h,\\quad V_{\\text{Si}} \\approx 0.7\\,\\text{V},\\;V_{\\text{Ge}} \\approx 0.3\\,\\text{V}", cue: "n-type: n_e >> n_h; p-type: n_h >> n_e" },
        { name: "De Morgan's Boolean Theorems", tex: "\\overline{A \\cdot B} = \\bar{A} + \\bar{B},\\quad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}", cue: "Break the bar, flip the gate (AND ↔ OR)!" },
        { name: "Universal Gates (NAND / NOR)", tex: "\\text{AND}=\\overline{\\overline{AB}},\\quad \\text{XOR}=A\\bar{B}+\\bar{A}B", cue: "XOR outputs 1 when inputs are DIFFERENT" }
      ],
      example: "Zener V_z = 6 V, V_in = 10 V, R_s = 100 Ω, R_L = 300 Ω → I_s = 40 mA, I_L = 20 mA → I_z = 20 mA.",
      trap: "In logic circuits, simplify bubbles using De Morgan FIRST before plugging 0/1 truth-table rows — zero silly mistakes!",
      lab: "zener", labLbl: "Zener Diode Lab", studyId: "P26"
    },

    /* ===================== CHEMISTRY (15 CORE) ===================== */
    {
      id: "C1", subject: "Chemistry", day: 1, freq: "Core #1", priority: "high",
      title: "Mole Concept & Redox",
      mental: "A mole is just a chemist's dozen (6.022×10²³ particles). Always convert grams/liters/molecules into MOLES first, balance the equation, find the limiting reagent (smallest moles ÷ coefficient), then convert back!",
      formulas: [
        { name: "Moles (Mass / Volume / Count)", tex: "n = \\frac{w}{M} = \\frac{V_{\\text{STP}}}{22.4\\,\\text{L}} = \\frac{N}{N_A}", cue: "At 1 bar (new STP), molar volume ≈ 22.7 L" },
        { name: "Molarity, Molality & Dilution", tex: "M = \\frac{n}{V_{\\text{L}}},\\quad m = \\frac{n}{w_{\\text{solvent(kg)}}},\\quad M_1 V_1 = M_2 V_2", cue: "Molality & mole fraction are temperature-INDEPENDENT!" },
        { name: "Equivalent Weight & Titration", tex: "E = \\frac{M}{n\\text{-factor}},\\quad N_1 V_1 = N_2 V_2,\\quad N = M \\times n_f", cue: "KMnO₄ n_f: acidic = 5, neutral = 3, strongly basic = 1" },
        { name: "Oxidation State Rules", tex: "\\sum \\text{OS} = \\text{charge},\\;\\text{F}=-1,\\;\\text{O}=-2\\text{ (peroxide }-1\\text{)}", cue: "K₂Cr₂O₇ in acidic medium: Cr⁶⁺ → Cr³⁺ (n_f = 6!)" }
      ],
      example: "2 mol H₂ + 2 mol O₂ → 2H₂O: H₂/2 = 1 < O₂/1 = 2, so H₂ is limiting → 2 mol H₂O formed.",
      trap: "Molarity changes with temperature (volume expands); molality and mole fraction do NOT.",
      lab: "stoich", labLbl: "Stoichiometry Lab", studyId: "C1"
    },
    {
      id: "C2", subject: "Chemistry", day: 1, freq: "Core", priority: "high",
      title: "Atomic Structure & Quantum Numbers",
      mental: "Quantum numbers are an electron's street address: n = floor (energy/size), l = room shape (s=0, p=1, d=2, f=3), m = orientation, s = spin (±½). Orbitals fill lowest (n+l) first!",
      formulas: [
        { name: "Photon Energy & Hydrogen Spectrum", tex: "E = h\\nu = \\frac{hc}{\\lambda},\\quad \\bar{\\nu} = R_H Z^2\\left(\\frac{1}{n_1^2}-\\frac{1}{n_2^2}\\right)", cue: "Max lines from n to 1 = n(n-1)/2" },
        { name: "Heisenberg Uncertainty & Angular Mom", tex: "\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi},\\quad L_{\\text{orb}} = \\sqrt{l(l+1)}\\frac{h}{2\\pi}", cue: "Bohr angular mom = nh/(2π) (don't mix the two!)" },
        { name: "Nodes Formula", tex: "\\text{Radial} = n - l - 1,\\;\\text{Angular} = l,\\;\\text{Total} = n - 1", cue: "3p has radial = 3-1-1 = 1, angular = 1, total = 2" },
        { name: "Aufbau Exceptions", tex: "\\text{Cr}=[\\text{Ar}]3d^5 4s^1,\\quad \\text{Cu}=[\\text{Ar}]3d^{10} 4s^1", cue: "Half-filled & fully-filled d orbitals win extra stability" }
      ],
      example: "For 4d: n=4, l=2 → radial nodes = 4-2-1 = 1, angular nodes = 2, max electrons = 2(2l+1) = 10.",
      trap: "Bohr model works ONLY for 1-electron species (H, He⁺, Li²⁺) — never apply it to He or Li!",
      lab: "orbital", labLbl: "Orbitals Lab", studyId: "C2"
    },
    {
      id: "C3", subject: "Chemistry", day: 3, freq: "57/58 shifts", priority: "high",
      title: "Chemical Thermodynamics",
      mental: "Chemistry cares about the system: heat IN (+q), work ON (+w) raises ΔU. A reaction is spontaneous ONLY if Gibbs ΔG < 0 — that balances enthalpy drive (ΔH < 0) against disorder drive (ΔS > 0).",
      formulas: [
        { name: "First Law (Chem Sign) & Work", tex: "\\Delta U = q + w,\\quad w = -P_{\\text{ext}}\\Delta V", cue: "Isothermal reversible: w = -2.303 nRT log(V₂/V₁)" },
        { name: "Enthalpy–Internal Energy Link", tex: "\\Delta H = \\Delta U + \\Delta n_g RT", cue: "Δn_g = moles gas products − moles gas reactants ONLY!" },
        { name: "Gibbs Free Energy & Equilibrium", tex: "\\Delta G = \\Delta H - T\\Delta S,\\quad \\Delta G^\\circ = -2.303RT\\log K", cue: "ΔG < 0 spontaneous; ΔG = 0 equilibrium" },
        { name: "Hess's Law (Formation & Bond)", tex: "\\Delta H = \\sum\\Delta_f H_P - \\sum\\Delta_f H_R = \\sum BE_R - \\sum BE_P", cue: "Bond Energy is REACTANTS minus PRODUCTS (flipped!)" }
      ],
      example: "N₂(g)+3H₂(g)→2NH₃(g): Δn_g = 2 − 4 = −2, so ΔH = ΔU − 2RT.",
      trap: "Check units! ΔH is usually in kJ while R is 8.314 J/mol·K — divide RT by 1000 before subtracting!",
      lab: "enthalpy", labLbl: "Enthalpy & ΔG Lab", studyId: "C3"
    },
    {
      id: "C5", subject: "Chemistry", day: 3, freq: "High-ROI", priority: "high",
      title: "Chemical & Ionic Equilibrium",
      mental: "At equilibrium, forward and reverse speeds match so concentrations freeze (not equal!). Poke the system (Le Chatelier) and it pushes back to undo your poke. Buffers resist pH jumps using a weak acid + its salt.",
      formulas: [
        { name: "Kp vs Kc & Reaction Quotient", tex: "K_p = K_c(RT)^{\\Delta n_g},\\quad Q < K \\to \\text{forward}", cue: "Pure solids & pure liquids have activity = 1 (drop them!)" },
        { name: "pH, Weak Acid & Ionic Product", tex: "\\text{pH} = -\\log[H^+],\\;\\text{pH}+\\text{pOH}=14,\\;[H^+]=\\sqrt{K_a C}", cue: "At 25 °C; for weak base [OH⁻] = √(K_b C)" },
        { name: "Henderson Buffer & Salt Hydrolysis", tex: "\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]},\\;\\text{pH}_{\\text{SA+WB}} = 7-\\tfrac{1}{2}(\\text{p}K_b+\\log C)", cue: "When [Salt] = [Acid], pH = pK_a (max buffer capacity)" },
        { name: "Solubility Product Ksp", tex: "A_x B_y: K_{sp} = x^x y^y s^{x+y}", cue: "Ag₂CrO₄ (x=2,y=1) → K_sp = 4s³; precipitate if Q_sp > K_sp" }
      ],
      example: "0.1 M weak acid, K_a = 10⁻⁵ → [H⁺] = √(10⁻⁶) = 10⁻³ → pH = 3.",
      trap: "Adding inert gas at constant VOLUME does NOT shift equilibrium; only constant PRESSURE changes partial pressures.",
      lab: "lechatelier", labLbl: "Le Chatelier Lab", studyId: "C4"
    },
    {
      id: "C6", subject: "Chemistry", day: 4, freq: "High-ROI", priority: "high",
      title: "Solutions & Colligative Properties",
      mental: "Adding a non-volatile solute gets in the solvent's way — vapor pressure drops, boiling point goes UP, freezing point goes DOWN. Only the NUMBER of dissolved particles matters, so multiply by van't Hoff factor i!",
      formulas: [
        { name: "Raoult's Law & RLVP", tex: "P = x_A P_A^\\circ + x_B P_B^\\circ,\\quad \\frac{P^\\circ - P}{P^\\circ} = i x_2", cue: "Positive deviation: A-B weaker (ethanol+acetone); Neg: A-B stronger (CHCl₃+acetone)" },
        { name: "Boiling & Freezing Shift", tex: "\\Delta T_b = i K_b m,\\quad \\Delta T_f = i K_f m", cue: "Freezing point = T_f° - ΔT_f (lower!)" },
        { name: "Osmotic Pressure", tex: "\\pi = i C R T", cue: "Best method for molar mass of polymers/proteins" },
        { name: "van't Hoff Factor i", tex: "i_{\\text{diss}} = 1 + (n-1)\\alpha,\\quad i_{\\text{assoc}} = 1 + \\left(\\frac{1}{n}-1\\right)\\alpha", cue: "NaCl→i≈2, CaCl₂→i≈3, glucose→i=1, dimer in benzene→i=0.5" }
      ],
      example: "Compare freezing point of 0.1 M glucose (i=1), NaCl (i=2), Al₂(SO₄)₃ (i=5): Al₂(SO₄)₃ freezes LOWEST!",
      trap: "Always multiply by van't Hoff factor i for electrolytes, and remember ΔT_f lowers the freezing point.",
      lab: "vant", labLbl: "van't Hoff Lab", studyId: "C6"
    },
    {
      id: "C7", subject: "Chemistry", day: 4, freq: "50+/58 shifts", priority: "high",
      title: "Electrochemistry",
      mental: "LOAN: Left = Oxidation = Anode = Negative. Electrons always flow anode → cathode. Higher standard reduction potential (E°) means stronger oxidizing agent — it grabs electrons first!",
      formulas: [
        { name: "Cell EMF & Gibbs Link", tex: "E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}},\\;\\Delta G^\\circ = -nFE^\\circ", cue: "F ≈ 96500 C/mol; spontaneous when E_cell > 0" },
        { name: "Nernst Equation (298 K)", tex: "E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.059}{n}\\log Q", cue: "At equilibrium: E = 0, so E° = (0.059/n) log K" },
        { name: "Faraday's Law of Electrolysis", tex: "w = \\frac{M \\cdot I \\cdot t}{n \\cdot F}", cue: "Charge Q = I × t (t MUST be in seconds!)" },
        { name: "Molar Conductivity & Kohlrausch", tex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{M},\\quad \\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ", cue: "Degree of dissociation α = Λ_m / Λ_m°" }
      ],
      example: "Pass 9.65 A for 1000 s (Q = 9650 C = 0.1 F) into CuSO₄ (n=2): mol Cu = 0.05 → w = 0.05×63.5 = 3.175 g.",
      trap: "E° is an INTENSIVE property — NEVER multiply E° by 2 when doubling a half-reaction! Add ΔG° values instead.",
      lab: "galvanic", labLbl: "Galvanic Cell Lab", studyId: "C7"
    },
    {
      id: "C8", subject: "Chemistry", day: 5, freq: "57/58 shifts", priority: "high",
      title: "Chemical Kinetics",
      mental: "Kinetics tells you HOW FAST (not how far!). JEE Main loves 1st-order decay (constant half-life — every T_{1/2} cuts remaining amount in half) and Arrhenius activation energy (catalysts lower E_a!).",
      formulas: [
        { name: "Zero-Order Rate & Half-Life", tex: "[A] = [A]_0 - kt,\\quad t_{1/2} = \\frac{[A]_0}{2k}", cue: "Rate = k (constant); unit of k = mol L⁻¹ s⁻¹" },
        { name: "First-Order Rate & Half-Life", tex: "k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]},\\quad t_{1/2} = \\frac{0.693}{k}", cue: "99.9% complete ≈ 10 × t_{1/2}; unit of k = s⁻¹" },
        { name: "Arrhenius Equation", tex: "k = Ae^{-E_a/(RT)},\\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right)", cue: "Linear plot: ln k vs 1/T has slope = -E_a / R" }
      ],
      example: "1st-order t_{1/2} = 10 min → 75% done takes 2 half-lives (20 min); 87.5% takes 3 half-lives (30 min).",
      trap: "Unit of k for n-th order is (mol/L)^(1-n) s⁻¹ — check the units to read order in 2 seconds!",
      lab: "kinetics", labLbl: "Kinetics Lab", studyId: "C8"
    },
    {
      id: "C9", subject: "Chemistry", day: 2, freq: "Core Inorganic", priority: "high",
      title: "Periodicity & Exceptions",
      mental: "Going RIGHT across a period pulls electrons tighter (Z_eff rises → radius shrinks, IE & EN rise). Going DOWN adds new shells (radius grows, IE & EN fall). JEE specifically tests the 4 famous exceptions!",
      formulas: [
        { name: "Effective Nuclear Charge", tex: "Z_{\\text{eff}} = Z - \\sigma", cue: "Higher Z_eff → smaller radius, higher ionization energy" },
        { name: "IE₁ Exceptions (Period 2)", tex: "\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}", cue: "Be > B (full 2s²) and N > O (half-filled 2p³)!" },
        { name: "Electron Gain Enthalpy Trap", tex: "\\text{Cl} > \\text{F} > \\text{Br} > \\text{I},\\quad \\text{S} > \\text{O}", cue: "Tiny 2p F/O repels incoming e⁻ → 3rd period Cl/S wins!" },
        { name: "Oxide Acidic Nature", tex: "\\text{Metal (basic)} \\to \\text{Amphoteric (Al, Zn, Sn, Pb, Be)} \\to \\text{Non-metal (acidic)}", cue: "Higher oxidation state = more acidic oxide (e.g. Mn₂O₇ acidic)" }
      ],
      example: "Isoelectronic radius (10 e⁻): N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺ (more protons = smaller!).",
      trap: "Fluorine is most ELECTRONEGATIVE, but Chlorine has the most negative ELECTRON GAIN ENTHALPY!",
      lab: "periodic", labLbl: "Periodic Trends Lab", studyId: "C9"
    },
    {
      id: "C10", subject: "Chemistry", day: 2, freq: "54/58 shifts", priority: "high",
      title: "Chemical Bonding, VSEPR & MOT",
      mental: "Count electron domains (steric number = bond pairs + lone pairs) to get shape — lone pairs repel HARDER and squeeze bond angles. In MOT, bond order = ½(bonding − antibonding) tells strength & magnetism!",
      formulas: [
        { name: "Steric Number (Hybridization)", tex: "\\text{SN} = \\tfrac{1}{2}(V + M - C + A)", cue: "2=sp, 3=sp², 4=sp³, 5=sp³d, 6=sp³d² (V=valence e⁻, M=monovalent)" },
        { name: "Bond Order (MOT)", tex: "\\text{BO} = \\tfrac{1}{2}(N_b - N_a)", cue: "14e⁻ (N₂,CO,NO⁺)=3.0; step ±1e⁻ drops BO by 0.5! Higher BO = shorter bond" },
        { name: "Paramagnetism & O₂ Family", tex: "\\text{O}_2\\text{ (16e}^-\\text{): BO}=2\\text{ (para)},\\;\\text{O}_2^+: 2.5,\\;\\text{O}_2^-: 1.5,\\;\\text{O}_2^{2-}: 1", cue: "B₂ (10e⁻) & O₂ (16e⁻) are famously paramagnetic!" },
        { name: "Fajan's Covalent Rule", tex: "\\text{Covalent} \\propto \\text{charge} \\times \\text{anion size} / \\text{cation size}", cue: "Small high-charge cation + big anion = more covalent (LiI, AlCl₃)" }
      ],
      example: "SF₄: SN = ½(6+4) = 5 (sp³d), 4 BP + 1 LP → See-saw! XeF₄: SN = 6, 4 BP + 2 LP → Square planar!",
      trap: "Use s-p mixing order (π2p < σ2p) for ≤14 e⁻ (B₂, C₂, N₂); NO mixing (σ2p < π2p) for ≥15 e⁻ (O₂, F₂)!",
      lab: "vsepr", labLbl: "VSEPR 3D Lab", studyId: "C10"
    },
    {
      id: "C12", subject: "Chemistry", day: 5, freq: "51/58 shifts", priority: "high",
      title: "p-Block, d/f-Block & KMnO₄/K₂Cr₂O₇",
      mental: "Down p-block, the inert pair effect makes lower oxidation states win (Pb²⁺ > Pb⁴⁺, Bi³⁺ > Bi⁵⁺). In d-block, unpaired d-electrons create color AND magnetism — count them accurately!",
      formulas: [
        { name: "Spin-Only Magnetic Moment", tex: "\\mu = \\sqrt{n(n+2)}\\,\\text{BM}", cue: "n=1→1.73, n=2→2.83, n=3→3.87, n=4→4.90, n=5→5.92 BM" },
        { name: "KMnO₄ Oxidizing Colours", tex: "\\text{Acidic: }\\text{MnO}_4^-\\to\\text{Mn}^{2+}\\;(n_f=5),\\;\\text{Neutral: }\\text{MnO}_2\\;(n_f=3)", cue: "Basic: MnO₄²⁻ green (n_f = 1)" },
        { name: "Chromate ↔ Dichromate Switch", tex: "2\\text{CrO}_4^{2-}\\text{ (yellow)} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}\\text{ (orange)} + \\text{H}_2\\text{O}", cue: "Add acid → orange; add base → yellow" },
        { name: "Lanthanoid Contraction Pair", tex: "\\text{Zr}\\approx\\text{Hf},\\quad \\text{Nb}\\approx\\text{Ta},\\quad \\text{Mo}\\approx\\text{W}", cue: "Poor 4f shielding shrinks 5d radii to match 4d!" }
      ],
      example: "Fe³⁺ (3d⁵): 5 unpaired e⁻ → μ = √(5×7) = √35 ≈ 5.92 BM. Zn²⁺ (3d¹⁰): n = 0 → diamagnetic & colourless!",
      trap: "KMnO₄ is purple NOT due to d-d transition (Mn⁷⁺ is 3d⁰!) — it's Ligand-to-Metal Charge Transfer (LMCT)!",
      lab: "kmno4", labLbl: "KMnO₄ Redox Lab", studyId: "C12"
    },
    {
      id: "C13", subject: "Chemistry", day: 6, freq: "57/58 shifts", priority: "high",
      title: "Coordination Compounds (#1 Chem Chapter!)",
      mental: "Almost guaranteed 2–3 questions per shift! Strong-field ligands (CN⁻, CO, en, NH₃) create huge Δ₀ and PAIR electrons (low spin, inner orbital). Weak-field ligands (halides, OH⁻, H₂O) keep them UNPAIRED (high spin).",
      formulas: [
        { name: "Spectrochemical Series (Weak → Strong)", tex: "\\text{I}^- < \\text{Br}^- < \\text{Cl}^- < \\text{F}^- < \\text{OH}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}", cue: "Remember: Halides < O-donors < N-donors < C-donors" },
        { name: "Octahedral CFSE", tex: "\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P", cue: "Strong field if Δ₀ > P; Weak field if Δ₀ < P" },
        { name: "Tetrahedral Splitting Gap", tex: "\\Delta_t = \\tfrac{4}{9}\\Delta_o", cue: "Always too small to pair → tetrahedral complexes are HIGH spin!" },
        { name: "EAN Rule (Effective Atomic Number)", tex: "\\text{EAN} = Z - \\text{OS} + 2(\\text{CN})", cue: "Stable carbonyls hit noble gas (e.g. Ni(CO)₄: 28-0+8 = 36)" }
      ],
      example: "[Fe(CN)₆]³⁻: Fe³⁺ (3d⁵), CN⁻ strong → t₂g⁵ e_g⁰ → n = 1 unpaired (1.73 BM), d²sp³ inner orbital!",
      trap: "[Ni(CN)₄]²⁻ is square planar (dsp², diamagnetic), while [NiCl₄]²⁻ is tetrahedral (sp³, 2 unpaired e⁻)!",
      lab: "cft", labLbl: "CFT Splitting Lab", studyId: "C13"
    },
    {
      id: "C15", subject: "Chemistry", day: 6, freq: "53/58 shifts", priority: "high",
      title: "GOC & Electronic Effects",
      mental: "Every organic reaction is just electron-rich (nucleophile) attacking electron-poor (electrophile). Resonance beats Inductive (except halogens!). Aromaticity (4n+2 cyclic planar conjugated) gives gigantic stability!",
      formulas: [
        { name: "Hückel Aromaticity Rule", tex: "\\text{Aromatic: }(4n+2)\\pi\\;\\text{e}^-,\\quad \\text{Anti-aromatic: }4n\\pi\\;\\text{e}^-", cue: "Must be cyclic, planar, fully conjugated (2, 6, 10, 14 π e⁻)" },
        { name: "Carbocation Stability Order", tex: "\\text{Benzyl/Allyl} > 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+ > \\text{vinyl}", cue: "Hyperconjugation (# of α-H) + resonance stabilize C⁺" },
        { name: "Acid Strength Rule", tex: "\\text{Stronger acid} \\iff \\text{more stable conjugate base}", cue: "Electron-withdrawing groups (−NO₂, −CN, −F) boost acidity" },
        { name: "Resonance & Ortho Effect", tex: "+M > +H > +I,\\quad -M > -I\\text{ (except halogens: }-I > +M\\text{)}", cue: "o-substituted benzoic acid is ALWAYS stronger than p-/m-!" }
      ],
      example: "Picric acid (3 −NO₂ groups) > o-nitrobenzoic > benzoic > phenol > ethanol > H₂O > alkynes.",
      trap: "Remember: in Aniline, ortho substitution makes it WEAKER base (SIR reduces protonation); in Benzoic acid, ortho makes it STRONGER acid!",
      lab: "goc", labLbl: "GOC Stability Lab", studyId: "C15"
    },
    {
      id: "C16", subject: "Chemistry", day: 6, freq: "High-ROI", priority: "high",
      title: "Isomerism & Hydrocarbons",
      mental: "Optical activity needs a molecule non-superimposable on its mirror image (usually 1 chiral carbon with 4 different groups, no plane/centre of symmetry). Alkenes undergo electrophilic addition via the most stable carbocation!",
      formulas: [
        { name: "Degree of Unsaturation (DU / DBE)", tex: "\\text{DU} = C + 1 - \\frac{H + X - N}{2}", cue: "1 ring or 1 π bond = 1 DU; benzene = 4 DU" },
        { name: "Max Optical Isomers (n Chiral C)", tex: "\\text{No symmetry: }2^n,\\quad \\text{Meso check cuts count!}", cue: "Racemic mixture (50:50 d+l) is optically INACTIVE" },
        { name: "Markovnikov vs Anti-Markovnikov", tex: "\\text{HBr: }\\text{Br}\\to\\text{more subst. C},\\quad \\text{HBr + ROOR: }\\text{Br}\\to\\text{less subst. C}", cue: "Peroxide (Kharasch) effect works ONLY with HBr, NOT HCl/HI!" },
        { name: "EAS Directing Groups", tex: "o/p: \\text{–OH, –NH}_2, \\text{–R, –X},\\quad m: \\text{–NO}_2, \\text{–CN, –CHO, –COOH}", cue: "Halogens are o/p directing YET deactivating!" }
      ],
      example: "Reductive ozonolysis (O₃, Zn/H₂O) cuts C=C cleanly and sticks '=O' on both ends!",
      trap: "Anti-Markovnikov peroxide effect happens ONLY for HBr (never HCl or HI).",
      lab: "isomer", labLbl: "Isomerism Lab", studyId: "C14"
    },
    {
      id: "C19", subject: "Chemistry", day: 7, freq: "High-ROI", priority: "high",
      title: "Organic Rxns: SN1/SN2, Carbonyl & Tests",
      mental: "SN1 goes via a carbocation (3° wins, polar protic solvent, racemization). SN2 is a 1-step backside attack (1° wins, polar aprotic, Walden inversion!). Learn the 4 magic lab tests — they appear in almost every paper!",
      formulas: [
        { name: "SN1 vs SN2 Quick Pick", tex: "\\text{SN1: }3^\\circ>2^\\circ>1^\\circ\\text{ (protic)},\\quad \\text{SN2: }1^\\circ>2^\\circ>3^\\circ\\text{ (aprotic)}", cue: "DMSO/acetone/DMF = SN2; H₂O/EtOH = SN1" },
        { name: "Aldol vs Cannizzaro", tex: "\\alpha\\text{-H present} \\to \\text{Aldol},\\quad \\text{No }\\alpha\\text{-H} \\to \\text{Cannizzaro}", cue: "HCHO, PhCHO give Cannizzaro (auto-redox in conc. NaOH)" },
        { name: "Iodoform & Tollens Tests", tex: "\\text{CH}_3\\text{CO– / CH}_3\\text{CH(OH)–} \\xrightarrow{\\text{I}_2/\\text{NaOH}} \\text{CHI}_3\\downarrow\\text{ (yellow)}", cue: "Tollens gives Ag mirror with ALL aldehydes (even PhCHO); Fehling skips PhCHO!" },
        { name: "Lucas Test (1° / 2° / 3° Alcohol)", tex: "\\text{conc. HCl + ZnCl}_2:\\;3^\\circ\\text{ instant},\\;2^\\circ\\text{ 5 min},\\;1^\\circ\\text{ heat}", cue: "Phenol gives violet with neutral FeCl₃; 1° amine gives foul carbylamine" }
      ],
      example: "Acetaldehyde (CH₃CHO) passes Tollens, Fehling AND Iodoform! Benzaldehyde passes ONLY Tollens.",
      trap: "Fehling's test is NEGATIVE for aromatic aldehydes (PhCHO) — huge JEE favourite trap!",
      lab: "sn1sn2", labLbl: "SN1 vs SN2 Lab", studyId: "C17"
    },
    {
      id: "C21", subject: "Chemistry", day: 7, freq: "Guaranteed Q", priority: "high",
      title: "Amines, Biomolecules & Salt Analysis",
      mental: "Free 12–16 marks from pure recall! In water, methylamines peak at 2° > 1° > 3° > NH₃ (ethylamines: 2° > 3° > 1° > NH₃). In Biomolecules, memorize reducing sugars, DNA vs RNA bases, and denaturation!",
      formulas: [
        { name: "Aqueous Basicity Orders", tex: "\\text{Me: }2^\\circ>1^\\circ>3^\\circ>\\text{NH}_3,\\quad \\text{Et: }2^\\circ>3^\\circ>1^\\circ>\\text{NH}_3", cue: "In GAS phase, basicity is simply 3° > 2° > 1° > NH₃!" },
        { name: "Hinsberg Test (PhSO₂Cl)", tex: "1^\\circ\\text{ sol. in KOH},\\;2^\\circ\\text{ insol. in KOH},\\;3^\\circ\\text{ no rxn}", cue: "Carbylamine (CHCl₃/KOH) only positive for 1° amines" },
        { name: "DNA vs RNA & Sugars", tex: "\\text{DNA: A-T, G-C (2-deoxyribose)},\\quad \\text{RNA: A-U, G-C (ribose)}", cue: "Sucrose is NON-reducing; Glucose, Maltose, Lactose are reducing" },
        { name: "Salt Analysis Flame & Groups", tex: "\\text{Grp I: Pb}^{2+},\\text{Ag}^+;\\;\\text{Grp II: Cu}^{2+};\\;\\text{Grp III: Fe}^{3+},\\text{Al}^{3+},\\text{Cr}^{3+}", cue: "Flame: Na=yellow, K=violet, Ca=brick red, Ba=apple green, Sr=crimson" }
      ],
      example: "Glucose + Tollen's → positive (free hemiacetal). Sucrose + Tollen's → NO reaction (glycosidic lock!).",
      trap: "Fructose IS a reducing sugar even though it's a ketose (enolizes to glucose in basic Tollens/Fehling solution)!",
      lab: "saltanalysis", labLbl: "Salt Analysis Lab", studyId: "C22"
    },

    /* ===================== MATHS (15 CORE) ===================== */
    {
      id: "M1", subject: "Maths", day: 1, freq: "Core", priority: "core",
      title: "Sets, Relations & Functions",
      mental: "A function f(x) is a strict machine: every input x gives EXACTLY one output. Domain = allowed x inputs (no ÷0, no √neg, no log≤0). One-one means horizontal line cuts once; onto means range = codomain.",
      formulas: [
        { name: "Inclusion–Exclusion (2 & 3 Sets)", tex: "n(A\\cup B)=n(A)+n(B)-n(A\\cap B)", cue: "For 3 sets: add singles, subtract pairs, add triple!" },
        { name: "Number of Functions & Relations", tex: "\\text{Func }A\\to B: |B|^{|A|},\\quad \\text{Relations: }2^{|A|\\cdot|B|}", cue: "Equivalence = Reflexive + Symmetric + Transitive" },
        { name: "Domain Golden Rules", tex: "\\sqrt{f}\\ge 0,\\quad \\ln(f): f>0,\\quad \\sin^{-1}(f): |f|\\le 1", cue: "Always intersect ALL restrictions at the end" },
        { name: "Even / Odd Symmetry", tex: "f(-x)=f(x)\\text{ (even)},\\quad f(-x)=-f(x)\\text{ (odd)}", cue: "Every function splits into ½[f(x)+f(-x)] + ½[f(x)-f(-x)]" }
      ],
      example: "Set A has 3 elements, B has 4 → total functions A→B = 4³ = 64; one-one = 4×3×2 = 24.",
      trap: "Don't forget log base rules: base > 0 AND base ≠ 1!",
      lab: "venn", labLbl: "Venn & Sets Lab", studyId: "M1"
    },
    {
      id: "M3", subject: "Maths", day: 1, freq: "Core", priority: "core",
      title: "Complex Numbers & Trig Basics",
      mental: "Complex numbers are just 2D vectors where multiplying by i rotates 90° counterclockwise! Euler form re^{iθ} turns scary powers and roots into easy arithmetic.",
      formulas: [
        { name: "Modulus, Conjugate & Euler", tex: "|z|=\\sqrt{x^2+y^2},\\;z\\bar{z}=|z|^2,\\;z=re^{i\\theta}", cue: "z₁z₂ multiplies moduli and ADDS angles!" },
        { name: "Cube Roots of Unity (ω)", tex: "1 + \\omega + \\omega^2 = 0,\\quad \\omega^3 = 1", cue: "Super frequent shortcut in JEE algebra questions!" },
        { name: "Trig Double-Angle Identities", tex: "\\sin 2\\theta = 2\\sin\\theta\\cos\\theta,\\;\\cos 2\\theta = 1-2\\sin^2\\theta = 2\\cos^2\\theta-1", cue: "1-cos 2θ = 2sin²θ; 1+cos 2θ = 2cos²θ (saves calculus!)" },
        { name: "Principal Range (Inverse Trig)", tex: "\\sin^{-1},\\tan^{-1}:[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}],\\quad \\cos^{-1}:[0,\\pi]", cue: "Always pull angles back inside principal range!" }
      ],
      example: "cos⁻¹(cos 5π/3) is NOT 5π/3 — pull into [0, π]: cos(2π - π/3) = cos(π/3) → π/3!",
      trap: "|z - z₀| = r is a CIRCLE centered at z₀; |z - z₁| = |z - z₂| is the perpendicular BISECTOR.",
      lab: "argand", labLbl: "Argand Plane Lab", studyId: "M3"
    },
    {
      id: "M4", subject: "Maths", day: 1, freq: "High-ROI", priority: "high",
      title: "Quadratic Equations",
      mental: "A quadratic is a U-shaped parabola. Discriminant D = b²−4ac decides if it hits the x-axis (2 real, 1 touch, or floating). Never solve ugly roots directly when Vieta (sum & product) gets the answer in 1 line!",
      formulas: [
        { name: "Quadratic Formula & Vieta", tex: "x = \\frac{-b \\pm \\sqrt{D}}{2a},\\quad \\alpha+\\beta = -\\frac{b}{a},\\;\\alpha\\beta = \\frac{c}{a}", cue: "Difference of roots: |α − β| = √D / |a|" },
        { name: "Discriminant & Real Roots", tex: "D = b^2 - 4ac:\\;>0\\text{ (2 real)},\\;=0\\text{ (equal)},\\;<0\\text{ (complex)}", cue: "a>0, D<0 means ax²+bx+c > 0 for ALL real x!" },
        { name: "Newton's Sum Recurrence", tex: "S_n = \\alpha^n + \\beta^n \\implies aS_n + bS_{n-1} + cS_{n-2} = 0", cue: "Massive JEE 2024–2026 favorite trick!" },
        { name: "Vertex & Range of Quadratic", tex: "x_v = -\\frac{b}{2a},\\quad y_v = -\\frac{D}{4a}", cue: "Min if a > 0; Max if a < 0" }
      ],
      example: "If x²−5x+2=0, find S₃ = α³+β³ without roots: S₁=5, S₂=5²−4=21 → S₃ = 5(21)−2(5) = 95!",
      trap: "In 'location of roots' around k, always check ALL 3: D ≥ 0, a·f(k) > 0, and vertex -b/(2a) vs k!",
      lab: "quad", labLbl: "Quadratic Lab", studyId: "M4"
    },
    {
      id: "M5", subject: "Maths", day: 1, freq: "57/58 shifts", priority: "high",
      title: "Sequences, Series & AM–GM",
      mental: "Guaranteed 1–2 questions! AP adds a constant step; GP multiplies by a constant ratio. Whenever you see positive terms and a minimum value question (like x + 4/x), scream AM ≥ GM immediately!",
      formulas: [
        { name: "AP n-th Term & Sum", tex: "T_n = a + (n-1)d,\\quad S_n = \\frac{n}{2}[2a + (n-1)d]", cue: "Note: T_n = S_n - S_{n-1}" },
        { name: "GP Sum (Finite & Infinite)", tex: "S_n = a\\frac{r^n - 1}{r - 1},\\quad S_\\infty = \\frac{a}{1 - r}\\;(|r|<1)", cue: "If 3 terms in AP: a-d, a, a+d; in GP: a/r, a, ar" },
        { name: "AM ≥ GM ≥ HM Inequality", tex: "\\frac{a_1+\\dots+a_n}{n} \\ge (a_1\\cdots a_n)^{1/n}", cue: "Equality holds ONLY when ALL terms are equal!" },
        { name: "Sum of First n Squares & Cubes", tex: "\\sum n = \\frac{n(n+1)}{2},\\;\\sum n^2 = \\frac{n(n+1)(2n+1)}{6},\\;\\sum n^3 = \\left[\\frac{n(n+1)}{2}\\right]^2", cue: "Skip AGP special sums — cut in 2027!" }
      ],
      example: "Min value of 4x + 9/x for x > 0: AM ≥ GM → (4x + 9/x)/2 ≥ √(36) = 6 → min = 12 (at x = 3/2)!",
      trap: "AM ≥ GM works ONLY for strictly POSITIVE numbers! Check sign of x first.",
      lab: "amgm", labLbl: "AM–GM Lab", studyId: "M5"
    },
    {
      id: "M6", subject: "Maths", day: 2, freq: "54/58 shifts", priority: "high",
      title: "Binomial Theorem",
      mental: "You almost never expand (a+b)^n — you jump straight to ONE term using T_{r+1}! For remainder problems, split the base into (multiple of divisor ± 1)^n so everything vanishes except the last term.",
      formulas: [
        { name: "General Term T_{r+1}", tex: "T_{r+1} = \\binom{n}{r} a^{n-r} b^r", cue: "Independent of x? Collect power of x and set it = 0!" },
        { name: "Sum of Binomial Coefficients", tex: "\\sum_{r=0}^n \\binom{n}{r} = 2^n,\\quad \\sum \\text{even} = \\sum \\text{odd} = 2^{n-1}", cue: "Plug x = 1 (total), x = -1 (alternating = 0)" },
        { name: "Middle Term", tex: "n\\text{ even: }T_{n/2+1},\\quad n\\text{ odd: }T_{(n+1)/2},\\;T_{(n+3)/2}", cue: "1 middle term if n even; 2 if n odd" },
        { name: "Pascal Identity", tex: "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}", cue: "Also r·C(n,r) = n·C(n-1,r-1)" }
      ],
      example: "Remainder of 7^{100} ÷ 6 = (6+1)^{100} mod 6 = 1^{100} = 1! Remainder of 5^{100} ÷ 6 = (-1)^{100} = 1!",
      trap: "If remainder comes out negative (say -2 mod 7), add the divisor: -2 + 7 = 5!",
      lab: "binom", labLbl: "Binomial Lab", studyId: "M6"
    },
    {
      id: "M7", subject: "Maths", day: 2, freq: "Core", priority: "high",
      title: "P&C and Probability",
      mental: "First pick (C), THEN arrange (×r!). If items must sit together, tie them into 1 bundle; if NEVER together, place everyone else first and drop them in the gaps. Probability is simply Favourable ÷ Total.",
      formulas: [
        { name: "Permutations & Combinations", tex: "{}^nP_r = \\frac{n!}{(n-r)!},\\quad {}^nC_r = \\frac{n!}{r!(n-r)!}", cue: "Circular arrangements of n objects = (n - 1)!" },
        { name: "Stars & Bars (Identical Distribution)", tex: "\\text{Non-neg: }\\binom{n+r-1}{r-1},\\quad \\text{Each}\\ge 1:\\binom{n-1}{r-1}", cue: "Distribute n identical coins to r people" },
        { name: "Conditional & Total Probability", tex: "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\quad P(A\\cup B)=P(A)+P(B)-P(A\\cap B)", cue: "Independent events: P(A∩B) = P(A)P(B)" },
        { name: "Bayes' Theorem", tex: "P(E_i\\mid A) = \\frac{P(E_i)P(A\\mid E_i)}{\\sum_j P(E_j)P(A\\mid E_j)}", cue: "Draw a 2-branch tree — never mess up Bayes!" }
      ],
      example: "4 letters into 4 wrong envelopes (derangement D₄) = 4!(1 - 1 + 1/2 - 1/6 + 1/24) = 9 ways!",
      trap: "Don't multiply by r! when order doesn't matter (forming a team = C, forming a line = P).",
      lab: "bayes", labLbl: "Bayes Tree Lab", studyId: "M9"
    },
    {
      id: "M8", subject: "Maths", day: 3, freq: "58/58 shifts", priority: "high",
      title: "Matrices & Determinants (#1 Math!)",
      mental: "Appears in LITERALLY 58/58 shifts! Learn the adjoint power rules cold — JEE loves asking det(adj(adj(A))) without giving you matrix A! For linear systems, Cramer's rule decides 1 / ∞ / 0 solutions instantly.",
      formulas: [
        { name: "Adjoint & Determinant Rules (n×n)", tex: "A(\\text{adj }A) = |A|I,\\quad |\\text{adj }A| = |A|^{n-1},\\quad |kA| = k^n|A|", cue: "Double adj: |adj(adj A)| = |A|^{(n-1)²}!" },
        { name: "Inverse & Transpose Laws", tex: "(AB)^{-1}=B^{-1}A^{-1},\\quad (AB)^T=B^TA^T,\\quad A^{-1}=\\frac{\\text{adj }A}{|A|}", cue: "Exists ONLY when |A| ≠ 0 (non-singular)" },
        { name: "Cayley–Hamilton Shortcut", tex: "A^2 - (\\text{tr }A)A + |A|I = O", cue: "Valid for every 2×2 matrix — cuts matrix powers in half!" },
        { name: "Cramer's System Check (Δ, Δ₁, Δ₂, Δ₃)", tex: "\\Delta\\ne 0:\\text{ unique},\\quad \\Delta=0\\text{ \\& all }\\Delta_i=0:\\infty,\\quad \\text{else none}", cue: "Double-check parallel-plane case when all Δ=0!" }
      ],
      example: "3×3 matrix with |A| = 2 → |2 adj(A)| = 2³ × |adj A| = 8 × 2² = 32!",
      trap: "Matrix multiplication is NOT commutative (AB ≠ BA)! Never expand (A+B)² as A²+2AB+B² — it's A²+AB+BA+B²!",
      lab: "matrix2", labLbl: "Matrix 2D Lab", studyId: "M8"
    },
    {
      id: "M9", subject: "Maths", day: 3, freq: "50+/58 shifts", priority: "high",
      title: "Statistics (Free 4 Marks!)",
      mental: "Pure arithmetic — ZERO tough concepts! Adding/subtracting a constant shifts mean only (variance stays unchanged). Multiplying every number by k scales mean by k and variance by k²!",
      formulas: [
        { name: "Mean & Variance", tex: "\\bar{x} = \\frac{\\sum x_i}{n},\\quad \\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2", cue: "Standard Deviation σ = √(σ²)" },
        { name: "Linear Shift / Scale y = ax + b", tex: "\\bar{y} = a\\bar{x} + b,\\quad \\sigma_y^2 = a^2\\sigma_x^2,\\quad \\sigma_y = |a|\\sigma_x", cue: "Constant +b disappears from variance & SD!" },
        { name: "Mean Deviation (about Mean)", tex: "\\text{MD} = \\frac{\\sum |x_i - \\bar{x}|}{n}", cue: "Use absolute values — signs don't cancel" }
      ],
      example: "Original σ² = 4. Transform y = 3x - 10 → new σ² = 3² × 4 = 36, new SD = 6!",
      trap: "Variance of (ax + b) multiplies by a² (NOT a), and standard deviation multiplies by |a| (never negative!).",
      lab: "stats", labLbl: "Stats Lab", studyId: "M9"
    },
    {
      id: "M10", subject: "Maths", day: 4, freq: "Core Calculus", priority: "high",
      title: "Limits, Continuity & Diff",
      mental: "A limit asks where y is HEADING (not where the dot actually lands). If plugging gives 0/0 or ∞/∞, differentiate top & bottom (L'Hôpital!). Watch out for |x| sharp corners — not differentiable at the kink!",
      formulas: [
        { name: "Standard Limits", tex: "\\lim_{x\\to 0}\\frac{\\sin x}{x}=1,\\;\\frac{e^x-1}{x}=1,\\;\\frac{\\ln(1+x)}{x}=1,\\;\\frac{1-\\cos x}{x^2}=\\tfrac{1}{2}", cue: "Use Taylor expansions when L'Hôpital gets messy" },
        { name: "The 1^∞ Exponential Trick", tex: "\\lim f(x)^{g(x)} = e^{\\lim g(x)\\,[f(x)-1]}", cue: "Guaranteed 1 question nearly every year!" },
        { name: "Continuity & Differentiability", tex: "\\text{LHL}=\\text{RHL}=f(a),\\quad \\text{LHD}=\\text{RHD}", cue: "Differentiable ⇒ Continuous (converse is FALSE — e.g. |x| at 0!)" }
      ],
      example: "lim (x→∞) (1 + 3/x)^{2x} = e^{lim 2x·(3/x)} = e⁶ in 3 seconds!",
      trap: "L'Hôpital works ONLY on 0/0 or ∞/∞ forms — always check the form first!",
      lab: "kinkdiff", labLbl: "Diff & Kinks Lab", studyId: "M10"
    },
    {
      id: "M12", subject: "Maths", day: 5, freq: "High-ROI", priority: "high",
      title: "Differentiation & AOD",
      mental: "Derivative f'(x) is the slope of the curve: f' > 0 means climbing UP, f' < 0 means sliding DOWN, f' = 0 is a flat peak or valley. Check endpoints too on closed intervals [a, b]!",
      formulas: [
        { name: "Chain, Product & Quotient Rules", tex: "(uv)' = u'v+uv',\\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v-uv'}{v^2}", cue: "Inside-outside for chain rule: d/dx f(g(x)) = f'(g(x))·g'(x)" },
        { name: "Key Derivatives", tex: "(x^n)'=nx^{n-1},\\;(e^x)'=e^x,\\;(\\ln x)'=\\frac{1}{x},\\;(\\tan^{-1}x)'=\\frac{1}{1+x^2}", cue: "Never forget (a^x)' = a^x ln a" },
        { name: "Local Max / Min (2nd Deriv Test)", tex: "f'(c)=0:\\;f''(c)<0\\text{ (Max)},\\quad f''(c)>0\\text{ (Min)}", cue: "Skip Rolle's / LMVT & tangents — cut in 2027!" }
      ],
      example: "f(x) = x³ - 3x: f'(x) = 3x²-3 = 0 → x = ±1. f''(-1) = -6 < 0 (local max = 2), f''(1) = +6 > 0 (min = -2).",
      trap: "On a closed interval [a, b], global max/min can sit at an endpoint — always compare f(a), f(b) and critical points!",
      lab: "extrema", labLbl: "Extrema Lab", studyId: "M12"
    },
    {
      id: "M14", subject: "Maths", day: 5, freq: "55/58 shifts", priority: "high",
      title: "Definite Integration (King's Property!)",
      mental: "DON'T rush to find antiderivatives in JEE Main! Try King's property (replace x with a+b−x) and add I + I = 2I FIRST — half of all ugly JEE integrals collapse into a 2-line number!",
      formulas: [
        { name: "King's Property (#1 Trick!)", tex: "\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx", cue: "Add original I + flipped I → trig/powers cancel to 1!" },
        { name: "Odd / Even Integral Rule", tex: "\\int_{-a}^a f(x)\\,dx = 0\\text{ (odd)},\\quad 2\\int_0^a f(x)\\,dx\\text{ (even)}", cue: "Check f(-x) immediately on symmetric [-a, a] bounds!" },
        { name: "Newton–Leibniz Rule (Deriv of Int)", tex: "\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)", cue: "Essential for 0/0 limits containing integrals!" },
        { name: "Integration by Parts (ILATE)", tex: "\\int u\\,v\\,dx = u\\int v\\,dx - \\int u'\\left(\\int v\\,dx\\right)dx", cue: "Pick u in order: Inverse, Log, Algebraic, Trig, Exp" }
      ],
      example: "I = ∫₀^{π/2} √sin x / (√sin x + √cos x) dx → King flips sin↔cos → 2I = ∫₀^{π/2} 1 dx = π/2 → I = π/4!",
      trap: "Remember the chain rule factor h'(x) and g'(x) in Leibniz rule! Also skip limit-of-sum (cut in 2027).",
      lab: "kingprop", labLbl: "King's Property Lab", studyId: "M14"
    },
    {
      id: "M16", subject: "Maths", day: 6, freq: "52+/58 shifts", priority: "high",
      title: "Area & Differential Equations",
      mental: "Always sketch a rough curve for Area (slice vertical strips top − bottom!). In Differential Equations, 80% of JEE Main questions are Linear First-Order: compute IF = e^{∫P dx} and multiply!",
      formulas: [
        { name: "Area Between Curves", tex: "A = \\int_a^b \\big(y_{\\text{top}} - y_{\\text{bottom}}\\big)\\,dx", cue: "Parabola y²=4ax & line y=mx shortcut: A = 8a²/(3m³)" },
        { name: "Linear Diff Eq (Standard Form)", tex: "\\frac{dy}{dx} + Py = Q \\implies \\text{IF} = e^{\\int P\\,dx}", cue: "Solution: y·(IF) = ∫ Q·(IF) dx + C" },
        { name: "Order & Degree Check", tex: "\\text{Degree} = \\text{power of highest deriv (polynomial form!)}", cue: "Clear fractions & radicals; sin(y') ⇒ degree not defined!" }
      ],
      example: "y' + (2/x)y = x → P = 2/x, IF = e^{2 ln x} = x² → y·x² = ∫ x³ dx = x⁴/4 + C!",
      trap: "Make sure the coefficient of dy/dx is EXACTLY 1 before reading P(x) for the Integrating Factor!",
      lab: "area", labLbl: "Area Lab", studyId: "M15"
    },
    {
      id: "M18", subject: "Maths", day: 7, freq: "Core Geometry", priority: "high",
      title: "Straight Lines & Circles",
      mental: "Straight lines = slope m + 1 point. Distance from a point to a line solves half of all circle problems (tangent iff perpendicular distance from centre = radius r!).",
      formulas: [
        { name: "Point–Line Distance & Angle", tex: "d = \\frac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}},\\quad \\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1 m_2}\\right|", cue: "Perpendicular slopes: m₁ m₂ = −1" },
        { name: "General Circle Equation", tex: "x^2+y^2+2gx+2fy+c=0,\\;C=(-g,-f),\\;r=\\sqrt{g^2+f^2-c}", cue: "Tangent at (x₁,y₁): T = 0 (xx₁ + yy₁ + g(x+x₁) + f(y+y₁) + c = 0)" },
        { name: "Common Chord & Orthogonality", tex: "S_1 - S_2 = 0,\\quad 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2", cue: "Orthogonal circles cross at 90°" }
      ],
      example: "Circle x²+y²−4x+6y−3=0 → centre (2, −3), r = √(4+9+3) = 4.",
      trap: "Divide by coefficient of x² first so x² & y² both have coeff 1 before reading g, f, c!",
      lab: "circle", labLbl: "Circle Lab", studyId: "M18"
    },
    {
      id: "M19", subject: "Maths", day: 7, freq: "Core", priority: "high",
      title: "Conic Sections (Parabola / Ellipse / Hyperbola)",
      mental: "Every conic follows PS = e·PM (distance to focus = e × distance to directrix). e < 1 ellipse (closed oval), e = 1 parabola, e > 1 hyperbola (two open branches)!",
      formulas: [
        { name: "Parabola y² = 4ax", tex: "S=(a,0),\\;\\text{directrix }x=-a,\\;\\text{LR}=4a,\\;P=(at^2,2at)", cue: "Focal chord endpoints t₁t₂ = −1" },
        { name: "Ellipse x²/a² + y²/b² = 1 (a>b)", tex: "b^2 = a^2(1-e^2),\\;S=(\\pm ae,0),\\;\\text{LR}=\\frac{2b^2}{a}", cue: "Sum of focal distances SP + S'P = 2a (constant!)" },
        { name: "Hyperbola x²/a² − y²/b² = 1", tex: "b^2 = a^2(e^2-1),\\;S=(\\pm ae,0),\\;\\text{LR}=\\frac{2b^2}{a}", cue: "Difference |SP − S'P| = 2a; rectangular hyperbola e = √2!" }
      ],
      example: "Ellipse x²/25 + y²/16 = 1 → a=5, b=4 → e = √(1 - 16/25) = 3/5, foci = (±3, 0), LR = 32/5.",
      trap: "In Ellipse, e < 1 (minus sign: 1 - e²). In Hyperbola, e > 1 (plus sign: e² - 1).",
      lab: "conics", labLbl: "Conics Lab", studyId: "M19"
    },
    {
      id: "M21", subject: "Maths", day: 7, freq: "58/58 shifts", priority: "high",
      title: "Vectors & 3D Geometry (#1 Scoring Pair!)",
      mental: "The highest-ROI 8–12 marks in Maths! Dot product tests 90° and finds projections; cross product finds perpendicular vectors and areas. In 3D, shortest distance between skew lines shows up almost EVERY single shift!",
      formulas: [
        { name: "Dot & Cross Product", tex: "\\vec{a}\\cdot\\vec{b}=ab\\cos\\theta,\\quad |\\vec{a}\\times\\vec{b}|=ab\\sin\\theta", cue: "Proj of a on b = (a·b)/|b|; Triangle area = ½|a×b|" },
        { name: "3D Line & Direction Cosines", tex: "l^2+m^2+n^2=1,\\quad \\vec{r} = \\vec{a} + \\lambda\\vec{b}", cue: "Convert symmetric (x-x₁)/a = (y-y₁)/b = (z-z₁)/c to vector form!" },
        { name: "Shortest Distance (Skew Lines!)", tex: "d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}", cue: "Lines intersect iff d = 0 (coplanar)!" },
        { name: "Foot of Perp & Parallel Lines Dist", tex: "d_{\\parallel} = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}", cue: "Skip Scalar/Vector Triple Products — cut in 2027!" }
      ],
      example: "If b₁×b₂ = (1,−1,1) and a₂−a₁ = (2,1,0) → d = |2−1+0|/√3 = 1/√3!",
      trap: "If both lines have proportional direction vectors b₁ ∥ b₂, b₁×b₂ = 0 — use the parallel-line formula, NOT skew!",
      lab: "skew3d", labLbl: "3D Skew Lines Lab", studyId: "M21"
    }
  ]
};
