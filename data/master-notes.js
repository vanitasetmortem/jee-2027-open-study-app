window.JEE_MASTER_NOTES = {
  "meta": {
    "totalUnits": 54,
    "verifiedChecks": 54,
    "gapFilledUnits": 5,
    "source": "Original accuracy-checked JEE Main 2027 PCM notes aligned to Oct 24, 2026 official NTA syllabus"
  },
  "units": [
    {
      "subject": "Physics",
      "unit": 1,
      "title": "Units and Measurements",
      "meta": "Handbook P1 p. 3–6 · Tier B · 3.6%",
      "handbookId": "P1",
      "startPage": 3,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Dimensions &amp; Conversion:</strong> <span class=\"math\">n<sub>1</sub> u<sub>1</sub> = n<sub>2</sub> u<sub>2</sub> ⇒ n<sub>2</sub> = n<sub>1</sub> (<span class=\"frac\"><span class=\"num\">M<sub>1</sub></span><span class=\"den\">M<sub>2</sub></span></span>)<sup>a</sup> (<span class=\"frac\"><span class=\"num\">L<sub>1</sub></span><span class=\"den\">L<sub>2</sub></span></span>)<sup>b</sup> (<span class=\"frac\"><span class=\"num\">T<sub>1</sub></span><span class=\"den\">T<sub>2</sub></span></span>)<sup>c</sup></span>. Arguments of <span class=\"math\">sin, cos, ln, e<sup>x</sup></span> are dimensionless.",
          "sub": []
        },
        {
          "html": "<strong>Error Propagation:</strong> If <span class=\"math\">Z = <span class=\"frac\"><span class=\"num\">A<sup>p</sup> B<sup>q</sup></span><span class=\"den\">C<sup>r</sup></span></span></span>, maximum fractional error <span class=\"math\"><span class=\"frac\"><span class=\"num\">Δ Z</span><span class=\"den\">Z</span></span> = p<span class=\"frac\"><span class=\"num\">Δ A</span><span class=\"den\">A</span></span> + q<span class=\"frac\"><span class=\"num\">Δ B</span><span class=\"den\">B</span></span> + r<span class=\"frac\"><span class=\"num\">Δ C</span><span class=\"den\">C</span></span></span> (errors always <strong>add</strong>). For <span class=\"math\">Z = A ± B</span>, <span class=\"math\">Δ Z = Δ A + Δ B</span>.",
          "sub": []
        },
        {
          "html": "<strong>Instruments:</strong> Reading <span class=\"math\">= MSR + (coinciding div × LC) - (zero error with sign)</span>. Vernier <span class=\"math\">LC = 1 MSD - 1 VSD</span>; Screw gauge <span class=\"math\">LC = <span class=\"frac\"><span class=\"num\">Pitch</span><span class=\"den\">Total CSD</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Significant Figures:</strong> In <span class=\"math\">±</span>, keep fewest decimal places; in <span class=\"math\">×/÷</span>, keep fewest significant figures.",
          "sub": []
        },
        {
          "html": "<strong>Alternative Basis Dimensions &amp; [D⃗]=[σ]:</strong> Expressing viscosity with momentum <span class=\"math\">P</span>, area <span class=\"math\">A</span>, time <span class=\"math\">T</span>: <span class=\"math\">[η] = [ML<sup>-1</sup>T<sup>-1</sup>] = [PA<sup>-1</sup>T<sup>0</sup>]</span>. Electric displacement matches surface charge density: <span class=\"math\">[D⃗] = [ε<sub>0</sub>E⃗] = C m<sup>-2</sup> = [σ]</span>. <em>(2022–2026 verified PYQ pattern)</em>"
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Positive zero error is subtracted; negative zero error ends up added (<code>− (−e) = +e</code>). Dimensional analysis cannot determine dimensionless constants or sums of multiple terms."
    },
    {
      "subject": "Physics",
      "unit": 2,
      "title": "Kinematics",
      "meta": "Handbook P2 p. 7–11 · Tier A · 7.2%",
      "handbookId": "P2",
      "startPage": 7,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>1D Uniform Acceleration:</strong> <span class=\"math\">v = u + at</span>, <span class=\"math\">s = ut + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>at<sup>2</sup></span>, <span class=\"math\">v<sup>2</sup> = u<sup>2</sup> + 2as</span>, <span class=\"math\">s<sub>n</sub> = u + <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">2</span></span>(2n - 1)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Variable Acceleration:</strong> <span class=\"math\">v = <span class=\"frac\"><span class=\"num\">dx</span><span class=\"den\">dt</span></span></span>, <span class=\"math\">a = <span class=\"frac\"><span class=\"num\">dv</span><span class=\"den\">dt</span></span> = v<span class=\"frac\"><span class=\"num\">dv</span><span class=\"den\">dx</span></span></span>. Area under <span class=\"math\">v-t</span> gives displacement; area of <span class=\"math\">|v|-t</span> gives distance.",
          "sub": []
        },
        {
          "html": "<strong>Projectile (level ground):</strong> <span class=\"math\">T = <span class=\"frac\"><span class=\"num\">2usinθ</span><span class=\"den\">g</span></span></span>, <span class=\"math\">H = <span class=\"frac\"><span class=\"num\">u<sup>2</sup>sin<sup>2</sup>θ</span><span class=\"den\">2g</span></span></span>, <span class=\"math\">R = <span class=\"frac\"><span class=\"num\">u<sup>2</sup>sin 2θ</span><span class=\"den\">g</span></span></span>, <span class=\"math\">y = xtanθ - <span class=\"frac\"><span class=\"num\">gx<sup>2</sup></span><span class=\"den\">2u<sup>2</sup>cos<sup>2</sup>θ</span></span> = xtanθ(1 - <span class=\"frac\"><span class=\"num\">x</span><span class=\"den\">R</span></span>)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Relative Motion:</strong> <span class=\"math\"><span class=\"vec\">v</span><sub>AB</sub> = <span class=\"vec\">v</span><sub>A</sub> - <span class=\"vec\">v</span><sub>B</sub></span>. River crossing minimum time <span class=\"math\">t<sub>min</sub> = <span class=\"frac\"><span class=\"num\">d</span><span class=\"den\">v<sub>br</sub></span></span></span> (aim perpendicular); zero drift requires <span class=\"math\">v<sub>br</sub> &gt; v<sub>r</sub></span> with <span class=\"math\">sinθ = <span class=\"frac\"><span class=\"num\">v<sub>r</sub></span><span class=\"den\">v<sub>br</sub></span></span></span> upstream.",
          "sub": []
        },
        {
          "html": "<strong>Uniform Circular Motion:</strong> <span class=\"math\">a<sub>c</sub> = <span class=\"frac\"><span class=\"num\">v<sup>2</sup></span><span class=\"den\">r</span></span> = ω<sup>2</sup> r</span> (radially inward); total <span class=\"math\">a = √(a<sub>c</sub><sup>2</sup> + a<sub>t</sub><sup>2</sup>)</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\">R</span> is identical for complementary angles <span class=\"math\">θ</span> and <span class=\"math\">90<sup>°</sup> - θ</span> at equal launch speed <span class=\"math\">u</span>. <span class=\"math\">s<sub>n</sub></span> has units of length only when multiplied by unit time (<span class=\"math\">1 s</span>)."
    },
    {
      "subject": "Physics",
      "unit": 3,
      "title": "Laws of Motion",
      "meta": "Handbook P3 p. 12–17 · Tier B · 3.2%",
      "handbookId": "P3",
      "startPage": 12,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Newton's 2nd Law &amp; Impulse:</strong> <span class=\"math\"><span class=\"vec\">F</span><sub>net</sub> = <span class=\"frac\"><span class=\"num\">d<span class=\"vec\">p</span></span><span class=\"den\">dt</span></span> = m<span class=\"vec\">a</span></span> (constant <span class=\"math\">m</span>); <span class=\"math\"><span class=\"vec\">J</span> = ∫ <span class=\"vec\">F</span> dt = Δ<span class=\"vec\">p</span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Non-Inertial Frame:</strong> Pseudo force <span class=\"math\"><span class=\"vec\">F</span><sub>pseudo</sub> = -m<span class=\"vec\">a</span><sub>frame</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Friction:</strong> Static <span class=\"math\">f<sub>s</sub> ≤ mu<sub>s</sub> N</span> (self-adjusting!); kinetic <span class=\"math\">f<sub>k</sub> = mu<sub>k</sub> N</span>. On incline angle <span class=\"math\">θ</span>: impending slip when <span class=\"math\">tanθ = mu<sub>s</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Circular Dynamics:</strong> Max speed on flat turn <span class=\"math\">v<sub>max</sub> = √(mu<sub>s</sub> g R)</span>. Banked turn without friction <span class=\"math\">tanθ = <span class=\"frac\"><span class=\"num\">v<sup>2</sup></span><span class=\"den\">Rg</span></span></span>; with friction, <span class=\"math\">v<sub>max</sub> = √(Rg<span class=\"frac\"><span class=\"num\">tanθ + mu<sub>s</sub></span><span class=\"den\">1 - mu<sub>s</sub>tanθ</span></span>)</span> (valid for <span class=\"math\">mu<sub>s</sub>tanθ &lt; 1</span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Never plug <span class=\"math\">f<sub>s</sub> = mu<sub>s</sub> N</span> blindly when applied force is below limiting friction. Check denominator <span class=\"math\">1 - mu<sub>s</sub>tanθ &gt; 0</span> on steep banked turns."
    },
    {
      "subject": "Physics",
      "unit": 4,
      "title": "Work, Energy and Power",
      "meta": "Handbook P4 p. 18–23 · Tier B · 3.4%",
      "handbookId": "P4",
      "startPage": 18,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Work–Energy Theorem:</strong> <span class=\"math\">W<sub>all</sub> = Δ K</span>. Conservative forces: <span class=\"math\"><span class=\"vec\">F</span> = -∇ U</span>, <span class=\"math\">W<sub>cons</sub> = -Δ U</span>.",
          "sub": []
        },
        {
          "html": "<strong>Mechanical Energy:</strong> <span class=\"math\">K<sub>i</sub> + U<sub>i</sub> + W<sub>nc</sub> = K<sub>f</sub> + U<sub>f</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Power:</strong> <span class=\"math\">P = <span class=\"frac\"><span class=\"num\">dW</span><span class=\"den\">dt</span></span> = <span class=\"vec\">F</span>·<span class=\"vec\">v</span></span>; average <span class=\"math\">P<sub>avg</sub> = <span class=\"frac\"><span class=\"num\">Δ W</span><span class=\"den\">Δ t</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Vertical Circle (string / massless rod):</strong> To complete loop with string, <span class=\"math\">v<sub>bottom</sub> ≥ √(5gR)</span>, <span class=\"math\">v<sub>top</sub> ≥ √(gR)</span>; with rigid rod, <span class=\"math\">v<sub>bottom</sub> ≥ √(4gR)</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Equilibrium types: <span class=\"math\">dU/dx = 0</span> with <span class=\"math\">d<sup>2</sup>U/dx<sup>2</sup> &gt; 0</span> (stable), <span class=\"math\">< 0</span> (unstable). <span class=\"math\">v<sub>bottom</sub> = √(5gR)</span> yields <span class=\"math\">T<sub>top</sub> = 0</span> and <span class=\"math\">T<sub>bottom</sub> = 6mg</span>."
    },
    {
      "subject": "Physics",
      "unit": 5,
      "title": "Rotational Motion & COM",
      "meta": "Handbook P5–P6 p. 24–40 · Tier A · 6.4% comb.",
      "handbookId": "P5",
      "startPage": 24,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>COM &amp; Collisions:</strong> <span class=\"math\"><span class=\"vec\">r</span><sub>cm</sub> = <span class=\"frac\"><span class=\"num\">∑ m<sub>i</sub> <span class=\"vec\">r</span><sub>i</sub></span><span class=\"den\">∑ m<sub>i</sub></span></span></span>. Restitution <span class=\"math\">e = <span class=\"frac\"><span class=\"num\">v<sub>2</sub> - v<sub>1</sub></span><span class=\"den\">u<sub>1</sub> - u<sub>2</sub></span></span></span> (along line of impact). Energy loss in 1D collision: <span class=\"math\">Δ K = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>μ(u<sub>1</sub> - u<sub>2</sub>)<sup>2</sup>(1 - e<sup>2</sup>)</span>, where <span class=\"math\">μ = <span class=\"frac\"><span class=\"num\">m<sub>1</sub> m<sub>2</sub></span><span class=\"den\">m<sub>1</sub> + m<sub>2</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Moment of Inertia:</strong> Parallel axis <span class=\"math\">I = I<sub>cm</sub> + Md<sup>2</sup></span>; Perpendicular axis <span class=\"math\">I<sub>z</sub> = I<sub>x</sub> + I<sub>y</sub></span> (lamina only). Standard <span class=\"math\">I<sub>cm</sub></span>: Ring <span class=\"math\">MR<sup>2</sup></span>, Disc <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>MR<sup>2</sup></span>, Solid sphere <span class=\"math\"><span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">5</span></span>MR<sup>2</sup></span>, Hollow sphere <span class=\"math\"><span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">3</span></span>MR<sup>2</sup></span>, Rod (mid) <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">12</span></span>ML<sup>2</sup></span>, Rod (end) <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">3</span></span>ML<sup>2</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>Rotational Dynamics:</strong> <span class=\"math\"><span class=\"vec\">τ</span> = <span class=\"vec\">r</span>×<span class=\"vec\">F</span> = I<span class=\"vec\">α</span></span> (about fixed axis or CM); <span class=\"math\"><span class=\"vec\">L</span> = <span class=\"vec\">r</span>×<span class=\"vec\">p</span> = I<span class=\"vec\">ω</span></span>; <span class=\"math\">K = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>Mv<sub>cm</sub><sup>2</sup> + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>I<sub>cm</sub>ω<sup>2</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>Pure Rolling Down Incline:</strong> <span class=\"math\">v<sub>cm</sub> = ω R</span>, <span class=\"math\">a = <span class=\"frac\"><span class=\"num\">gsinθ</span><span class=\"den\">1 + I<sub>cm</sub>/(MR<sup>2</sup>)</span></span></span>, static friction <span class=\"math\">f = <span class=\"frac\"><span class=\"num\">Mgsinθ</span><span class=\"den\">1 + MR<sup>2</sup>/I<sub>cm</sub></span></span></span> (directed <strong>up</strong> incline).",
          "sub": []
        },
        {
          "html": "<strong>Rolling Speed Ratio Shortcut:</strong> Down an incline of height <span class=\"math\">h</span>, <span class=\"math\">v = √(2gh / (1 + k<sup>2</sup>/R<sup>2</sup>))</span>. Solid cylinder (<span class=\"math\">k<sup>2</sup>/R<sup>2</sup> = 1/2</span>) vs solid sphere (<span class=\"math\">2/5</span>): <span class=\"math\">v<sub>cyl</sub> / v<sub>sph</sub> = √((7/5)/(3/2)) = √(14/15)</span>. <em>(5-year archive verified)</em>"
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Perpendicular axis theorem applies <strong>strictly to planar (2D) bodies</strong> in the <span class=\"math\">xy</span>-plane. <span class=\"math\">f</span> in pure rolling must satisfy <span class=\"math\">f ≤ mu<sub>s</sub> N</span> or slipping occurs."
    },
    {
      "subject": "Physics",
      "unit": 6,
      "title": "Gravitation",
      "meta": "Handbook P7 p. 41–45 · Tier B · 2.9%",
      "handbookId": "P7",
      "startPage": 41,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Field &amp; Variation of <span class=\"math\">g</span>:</strong> <span class=\"math\">g = <span class=\"frac\"><span class=\"num\">GM</span><span class=\"den\">R<sup>2</sup></span></span></span>; altitude <span class=\"math\">g<sub>h</sub> = <span class=\"frac\"><span class=\"num\">gR<sup>2</sup></span><span class=\"den\">(R+h)<sup>2</sup></span></span> ≈ g(1 - <span class=\"frac\"><span class=\"num\">2h</span><span class=\"den\">R</span></span>)</span> for <span class=\"math\">h ≪ R</span>; depth <span class=\"math\">g<sub>d</sub> = g(1 - <span class=\"frac\"><span class=\"num\">d</span><span class=\"den\">R</span></span>)</span> (uniform density).",
          "sub": []
        },
        {
          "html": "<strong>Potential &amp; Energy:</strong> <span class=\"math\">V = -<span class=\"frac\"><span class=\"num\">GM</span><span class=\"den\">r</span></span></span> (outside); inside uniform solid sphere <span class=\"math\">V = -<span class=\"frac\"><span class=\"num\">GM</span><span class=\"den\">2R<sup>3</sup></span></span>(3R<sup>2</sup> - r<sup>2</sup>)</span>. Escape speed <span class=\"math\">v<sub>e</sub> = √(<span class=\"frac\"><span class=\"num\">2GM</span><span class=\"den\">R</span></span>) = √(2gR)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Orbits &amp; Kepler:</strong> <span class=\"math\">v<sub>o</sub> = √(<span class=\"frac\"><span class=\"num\">GM</span><span class=\"den\">r</span></span>)</span>, <span class=\"math\">E<sub>orb</sub> = -<span class=\"frac\"><span class=\"num\">GMm</span><span class=\"den\">2r</span></span> = -K = <span class=\"frac\"><span class=\"num\">U</span><span class=\"den\">2</span></span></span>, <span class=\"math\">T<sup>2</sup> = <span class=\"frac\"><span class=\"num\">4π<sup>2</sup></span><span class=\"den\">GM</span></span>r<sup>3</sup></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Binomial approximation <span class=\"math\">g(1 - 2h/R)</span> is invalid for <span class=\"math\">h</span> comparable to <span class=\"math\">R</span> (use exact inverse-square). At Earth's center (<span class=\"math\">r = 0</span>), <span class=\"math\">V = <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span>V<sub>surface</sub></span> while <span class=\"math\">g = 0</span>."
    },
    {
      "subject": "Physics",
      "unit": 7,
      "title": "Properties of Solids and Liquids",
      "meta": "Handbook P8–P10 p. 46–59 · Tier B · 8.1% comb.",
      "handbookId": "P8",
      "startPage": 46,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Elasticity:</strong> <span class=\"math\">Y = <span class=\"frac\"><span class=\"num\">F/A</span><span class=\"den\">Δ L/L</span></span></span>, Bulk <span class=\"math\">B = -<span class=\"frac\"><span class=\"num\">Δ P</span><span class=\"den\">Δ V/V</span></span></span>, Shear <span class=\"math\">η = <span class=\"frac\"><span class=\"num\">F<sub>t</sub>/A</span><span class=\"den\">θ</span></span></span>; energy density <span class=\"math\">u = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>stress×strain = <span class=\"frac\"><span class=\"num\">σ<sup>2</sup></span><span class=\"den\">2Y</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Fluids:</strong> <span class=\"math\">P = P<sub>0</sub> + ρ g h</span>; Continuity <span class=\"math\">A<sub>1</sub> v<sub>1</sub> = A<sub>2</sub> v<sub>2</sub></span>; Bernoulli <span class=\"math\">P + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>ρ v<sup>2</sup> + ρ g h = const</span> (steady, incompressible, inviscid streamline).",
          "sub": []
        },
        {
          "html": "<strong>Viscosity &amp; Surface Tension:</strong> Stokes <span class=\"math\">F<sub>v</sub> = 6πη r v</span>; terminal <span class=\"math\">v<sub>t</sub> = <span class=\"frac\"><span class=\"num\">2r<sup>2</sup>(ρ - σ)g</span><span class=\"den\">9η</span></span></span>. Excess pressure: liquid drop <span class=\"math\"><span class=\"frac\"><span class=\"num\">2T</span><span class=\"den\">R</span></span></span>, soap bubble <span class=\"math\"><span class=\"frac\"><span class=\"num\">4T</span><span class=\"den\">R</span></span></span>; capillary rise <span class=\"math\">h = <span class=\"frac\"><span class=\"num\">2Tcosθ</span><span class=\"den\">ρ g r</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Thermal Properties:</strong> <span class=\"math\">Δ L = LαΔ T</span>, <span class=\"math\">Δ V = VγΔ T</span> (<span class=\"math\">γ ≈ 3α</span> isotropic). Conduction <span class=\"math\"><span class=\"frac\"><span class=\"num\">dQ</span><span class=\"den\">dt</span></span> = <span class=\"frac\"><span class=\"num\">kAΔ T</span><span class=\"den\">L</span></span></span>. Stefan–Boltzmann <span class=\"math\">P = eσ A T<sup>4</sup></span>; Wien <span class=\"math\">lambda<sub>m</sub> T = b ≈ 2.898× 10<sup>-3</sup> m·K</span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Newton's law of cooling</em> (removed from official 2027 Unit 7).",
      "accuracyCheck": "Soap bubble has <strong>two</strong> air–liquid surfaces (<span class=\"math\"><span class=\"frac\"><span class=\"num\">4T</span><span class=\"den\">R</span></span></span>), air bubble inside liquid has <strong>one</strong> (<span class=\"math\"><span class=\"frac\"><span class=\"num\">2T</span><span class=\"den\">R</span></span></span>). Temperature in Stefan/Wien MUST be in <strong>Kelvin</strong>."
    },
    {
      "subject": "Physics",
      "unit": 8,
      "title": "Thermodynamics",
      "meta": "Handbook P11 p. 62–66 · Tier B · 3.9%",
      "handbookId": "P11",
      "startPage": 62,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>First Law (Physics sign convention):</strong> <span class=\"math\">Q = Δ U + W</span>, where <span class=\"math\">W = ∫ P dV</span> (work done <strong>by</strong> gas). <span class=\"math\">Δ U = nC<sub>V</sub>Δ T</span> always for ideal gas.",
          "sub": []
        },
        {
          "html": "<strong>Process Work:</strong> Isobaric <span class=\"math\">W = PΔ V = nRΔ T</span>; Isothermal <span class=\"math\">W = nRTln<span class=\"frac\"><span class=\"num\">V<sub>2</sub></span><span class=\"den\">V<sub>1</sub></span></span></span>; Adiabatic <span class=\"math\">PV<sup>γ</sup> = const</span>, <span class=\"math\">W = <span class=\"frac\"><span class=\"num\">P<sub>1</sub> V<sub>1</sub> - P<sub>2</sub> V<sub>2</sub></span><span class=\"den\">γ - 1</span></span></span>; Polytropic <span class=\"math\">PV<sup>x</sup> = const</span>, <span class=\"math\">C = C<sub>V</sub> + <span class=\"frac\"><span class=\"num\">R</span><span class=\"den\">1 - x</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Chained Isothermal → Adiabatic Shortcut:</strong> For <span class=\"math\">V<sub>0</sub> → V<sub>1</sub></span> (isothermal) then <span class=\"math\">V<sub>1</sub> → V<sub>2</sub></span> (adiabatic), <span class=\"math\">P<sub>1</sub> = P<sub>0</sub>(V<sub>0</sub>/V<sub>1</sub>)</span> and <span class=\"math\">P<sub>2</sub> = P<sub>1</sub>(V<sub>1</sub>/V<sub>2</sub>)<sup>γ</sup></span>. Note: Carnot engine efficiency is removed for 2027; reversible/irreversible Second Law remains."
        }
      ],
      "guardrail": "<em>Skip Carnot engine, efficiency <span class=\"math\">η = 1 - T<sub>c</sub>/T<sub>h</sub></span>, heat pump &amp; refrigerator</em> (removed from official 2027 Unit 8).",
      "accuracyCheck": "Distinguish Physics (<span class=\"math\">Q = Δ U + W<sub>by</sub></span>) from Chemistry (<span class=\"math\">Q = Δ U - W<sub>on</sub></span>). Adiabatic slope magnitude on <span class=\"math\">P-V</span> plot is <span class=\"math\">γ</span> times steeper than isothermal slope."
    },
    {
      "subject": "Physics",
      "unit": 9,
      "title": "Kinetic Theory of Gases",
      "meta": "Handbook P11 p. 60–62 · Tier C · 2.8%",
      "handbookId": "P11",
      "startPage": 60,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Ideal Gas &amp; Pressure:</strong> <span class=\"math\">PV = nRT</span>, <span class=\"math\">P = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">3</span></span>ρ v<sub>rms</sub><sup>2</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>Speeds:</strong> <span class=\"math\">v<sub>rms</sub> = √(<span class=\"frac\"><span class=\"num\">3RT</span><span class=\"den\">M</span></span>)</span>, <span class=\"math\">v<sub>avg</sub> = √(<span class=\"frac\"><span class=\"num\">8RT</span><span class=\"den\">π M</span></span>)</span>, <span class=\"math\">v<sub>mp</sub> = √(<span class=\"frac\"><span class=\"num\">2RT</span><span class=\"den\">M</span></span>)</span> (<span class=\"math\">v<sub>rms</sub> &gt; v<sub>avg</sub> &gt; v<sub>mp</sub></span>).",
          "sub": []
        },
        {
          "html": "<strong>Equipartition &amp; Mixtures:</strong> <span class=\"math\">U = <span class=\"frac\"><span class=\"num\">f</span><span class=\"den\">2</span></span>nRT</span>, <span class=\"math\">C<sub>V</sub> = <span class=\"frac\"><span class=\"num\">f</span><span class=\"den\">2</span></span>R</span>, <span class=\"math\">C<sub>P</sub> = C<sub>V</sub> + R</span>, <span class=\"math\">γ = 1 + <span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">f</span></span></span>. Monoatomic <span class=\"math\">f=3</span> (<span class=\"math\">γ = 5/3</span>), Diatomic rigid <span class=\"math\">f=5</span> (<span class=\"math\">γ = 7/5</span>). Mixture: <span class=\"math\">C<sub>V,mix</sub> = <span class=\"frac\"><span class=\"num\">n<sub>1</sub> C<sub>V1</sub> + n<sub>2</sub> C<sub>V2</sub></span><span class=\"den\">n<sub>1</sub> + n<sub>2</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Mean Free Path:</strong> <span class=\"math\">λ = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√(2)π d<sup>2</sup> n<sub>v</sub></span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Molar mass <span class=\"math\">M</span> in <span class=\"math\">v<sub>rms</sub> = √(3RT/M)</span> MUST be in <strong>kg/mol</strong> (e.g., <span class=\"math\">O<sub>2</sub> = 0.032 kg/mol</span>), not g/mol!"
    },
    {
      "subject": "Physics",
      "unit": 10,
      "title": "Oscillations and Waves",
      "meta": "Handbook P12–P13 p. 67–74 · Tier C · 4.3% comb.",
      "handbookId": "P12",
      "startPage": 67,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>SHM:</strong> <span class=\"math\">x = Asin(ω t + φ)</span>, <span class=\"math\">v = ω√(A<sup>2</sup> - x<sup>2</sup>)</span>, <span class=\"math\">a = -ω<sup>2</sup> x</span>, <span class=\"math\">T = 2π√(<span class=\"frac\"><span class=\"num\">m</span><span class=\"den\">k</span></span>)</span> (spring), <span class=\"math\">T = 2π√(<span class=\"frac\"><span class=\"num\">l</span><span class=\"den\">g</span></span>)</span> (simple pendulum, small <span class=\"math\">θ</span>).",
          "sub": []
        },
        {
          "html": "<strong>Energy in SHM:</strong> <span class=\"math\">U = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>mω<sup>2</sup> x<sup>2</sup></span>, <span class=\"math\">K = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>mω<sup>2</sup>(A<sup>2</sup> - x<sup>2</sup>)</span>, <span class=\"math\">E = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>mω<sup>2</sup> A<sup>2</sup></span> (constant).",
          "sub": []
        },
        {
          "html": "<strong>Waves:</strong> <span class=\"math\">v<sub>string</sub> = √(<span class=\"frac\"><span class=\"num\">T</span><span class=\"den\">μ</span></span>)</span>, <span class=\"math\">v<sub>sound</sub> = √(<span class=\"frac\"><span class=\"num\">γ RT</span><span class=\"den\">M</span></span>)</span>. Standing waves: string/open pipe <span class=\"math\">f<sub>n</sub> = <span class=\"frac\"><span class=\"num\">nv</span><span class=\"den\">2L</span></span></span> (<span class=\"math\">n = 1,2,3,…</span>); closed pipe <span class=\"math\">f<sub>n</sub> = <span class=\"frac\"><span class=\"num\">(2n-1)v</span><span class=\"den\">4L</span></span></span> (odd harmonics only). Beats: <span class=\"math\">f<sub>beat</sub> = |f<sub>1</sub> - f<sub>2</sub>|</span> (IN 2027!).",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Doppler effect in sound</em> (removed from official 2027 Unit 10).",
      "accuracyCheck": "KE and PE oscillate at <strong>double</strong> the frequency (<span class=\"math\">2f</span>) of displacement. In closed organ pipe, only odd harmonics (<span class=\"math\">f, 3f, 5f</span>) exist."
    },
    {
      "subject": "Physics",
      "unit": 11,
      "title": "Electrostatics & Capacitors",
      "meta": "Handbook P14–P15 p. 75–84 · Tier A · 9.0% comb.",
      "handbookId": "P14",
      "startPage": 75,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Coulomb &amp; Gauss:</strong> <span class=\"math\">F = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">4piε<sub>0</sub></span></span><span class=\"frac\"><span class=\"num\">q<sub>1</sub> q<sub>2</sub></span><span class=\"den\">r<sup>2</sup></span></span></span>; <span class=\"math\">∮ <span class=\"vec\">E</span>· d<span class=\"vec\">A</span> = <span class=\"frac\"><span class=\"num\">q<sub>in</sub></span><span class=\"den\">ε<sub>0</sub></span></span></span>. Infinite line <span class=\"math\">E = <span class=\"frac\"><span class=\"num\">λ</span><span class=\"den\">2piε<sub>0</sub> r</span></span></span>; infinite sheet <span class=\"math\">E = <span class=\"frac\"><span class=\"num\">σ</span><span class=\"den\">2ε<sub>0</sub></span></span></span>; conductor surface <span class=\"math\">E = <span class=\"frac\"><span class=\"num\">σ</span><span class=\"den\">ε<sub>0</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Dipole &amp; Potential:</strong> <span class=\"math\">E<sub>axis</sub> = <span class=\"frac\"><span class=\"num\">2kp</span><span class=\"den\">r<sup>3</sup></span></span></span>, <span class=\"math\">E<sub>eq</sub> = <span class=\"frac\"><span class=\"num\">kp</span><span class=\"den\">r<sup>3</sup></span></span></span> (opposite to <span class=\"math\"><span class=\"vec\">p</span></span>); <span class=\"math\"><span class=\"vec\">τ</span> = <span class=\"vec\">p</span>×<span class=\"vec\">E</span></span>, <span class=\"math\">U = -<span class=\"vec\">p</span>·<span class=\"vec\">E</span></span>. <span class=\"math\">E<sub>r</sub> = -<span class=\"frac\"><span class=\"num\">∂ V</span><span class=\"den\">∂ r</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Capacitors:</strong> <span class=\"math\">C = <span class=\"frac\"><span class=\"num\">Kε<sub>0</sub> A</span><span class=\"den\">d</span></span></span>, <span class=\"math\">U = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>CV<sup>2</sup> = <span class=\"frac\"><span class=\"num\">Q<sup>2</sup></span><span class=\"den\">2C</span></span> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>QV</span>; energy density <span class=\"math\">u<sub>E</sub> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>ε<sub>0</sub> E<sup>2</sup></span>. Series <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">C<sub>eq</sub></span></span> = ∑<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">C<sub>i</sub></span></span></span>; parallel <span class=\"math\">C<sub>eq</sub> = ∑ C<sub>i</sub></span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Van de Graaff generator</em>.",
      "accuracyCheck": "Inserting dielectric <span class=\"math\">K</span>: if <strong>battery disconnected</strong>, <span class=\"math\">Q</span> constant (<span class=\"math\">C↑, V↓, U↓</span>); if <strong>battery connected</strong>, <span class=\"math\">V</span> constant (<span class=\"math\">C↑, Q↑, U↑</span>)."
    },
    {
      "subject": "Physics",
      "unit": 12,
      "title": "Current Electricity",
      "meta": "Handbook P16 p. 85–89 · Tier A · 6.3%",
      "handbookId": "P16",
      "startPage": 85,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Drift &amp; Ohm:</strong> <span class=\"math\">I = n e A v<sub>d</sub></span>, <span class=\"math\"><span class=\"vec\">J</span> = σ<span class=\"vec\">E</span> = <span class=\"frac\"><span class=\"num\"><span class=\"vec\">E</span></span><span class=\"den\">ρ</span></span></span>, <span class=\"math\">R = ρ<span class=\"frac\"><span class=\"num\">L</span><span class=\"den\">A</span></span></span>, <span class=\"math\">R<sub>T</sub> = R<sub>0</sub>[1 + α(T - T<sub>0</sub>)]</span>.",
          "sub": []
        },
        {
          "html": "<strong>Cells &amp; Circuits:</strong> Terminal <span class=\"math\">V = ℰ - Ir</span> (discharging), <span class=\"math\">V = ℰ + Ir</span> (charging). Series cells <span class=\"math\">ℰ<sub>eq</sub> = ∑ℰ<sub>i</sub></span>, <span class=\"math\">r<sub>eq</sub> = ∑ r<sub>i</sub></span>. Kirchhoff: <span class=\"math\">∑ I = 0</span> (KCL), <span class=\"math\">∑ Δ V = 0</span> (KVL).",
          "sub": []
        },
        {
          "html": "<strong>Wheatstone / Metre Bridge:</strong> Balanced when <span class=\"math\"><span class=\"frac\"><span class=\"num\">R<sub>1</sub></span><span class=\"den\">R<sub>2</sub></span></span> = <span class=\"frac\"><span class=\"num\">R<sub>3</sub></span><span class=\"den\">R<sub>4</sub></span></span></span>; metre bridge <span class=\"math\"><span class=\"frac\"><span class=\"num\">R</span><span class=\"den\">S</span></span> = <span class=\"frac\"><span class=\"num\">l</span><span class=\"den\">100 - l</span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Potentiometer and carbon resistor colour codes</em>.",
      "accuracyCheck": "When stretching a wire to length <span class=\"math\">nL</span> at constant volume, <span class=\"math\">R<sub>new</sub> = n<sup>2</sup> R</span> (not <span class=\"math\">nR</span>!)."
    },
    {
      "subject": "Physics",
      "unit": 13,
      "title": "Magnetic Effects of Current and Magnetism",
      "meta": "Handbook P17 p. 90–95 · Tier A · 5.6% comb.",
      "handbookId": "P17",
      "startPage": 90,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Biot–Savart &amp; Ampere:</strong> <span class=\"math\">d<span class=\"vec\">B</span> = <span class=\"frac\"><span class=\"num\">mu<sub>0</sub></span><span class=\"den\">4π</span></span><span class=\"frac\"><span class=\"num\">I d<span class=\"vec\">l</span>×r̂</span><span class=\"den\">r<sup>2</sup></span></span></span>; <span class=\"math\">∮<span class=\"vec\">B</span>· d<span class=\"vec\">l</span> = mu<sub>0</sub> I<sub>in</sub></span>. Long wire <span class=\"math\">B = <span class=\"frac\"><span class=\"num\">mu<sub>0</sub> I</span><span class=\"den\">2π r</span></span></span>; circular loop center <span class=\"math\">B = <span class=\"frac\"><span class=\"num\">mu<sub>0</sub> I</span><span class=\"den\">2R</span></span></span>; axis <span class=\"math\">B = <span class=\"frac\"><span class=\"num\">mu<sub>0</sub> I R<sup>2</sup></span><span class=\"den\">2(R<sup>2</sup> + x<sup>2</sup>)<sup>3/2</sup></span></span></span>; solenoid interior <span class=\"math\">B = mu<sub>0</sub> n I</span>.",
          "sub": []
        },
        {
          "html": "<strong>Lorentz Force &amp; Dipoles:</strong> <span class=\"math\"><span class=\"vec\">F</span> = q(<span class=\"vec\">E</span> + <span class=\"vec\">v</span>×<span class=\"vec\">B</span>)</span>; wire <span class=\"math\"><span class=\"vec\">F</span> = I<span class=\"vec\">L</span>×<span class=\"vec\">B</span></span>; parallel wires <span class=\"math\"><span class=\"frac\"><span class=\"num\">F</span><span class=\"den\">L</span></span> = <span class=\"frac\"><span class=\"num\">mu<sub>0</sub> I<sub>1</sub> I<sub>2</sub></span><span class=\"den\">2π d</span></span></span> (same direction <strong>attracts</strong>). Cyclotron radius <span class=\"math\">r = <span class=\"frac\"><span class=\"num\">mv</span><span class=\"den\">qB</span></span></span> (concept stays in moving charges). Torque <span class=\"math\"><span class=\"vec\">τ</span> = <span class=\"vec\">M</span>×<span class=\"vec\">B</span></span>, <span class=\"math\">M = NIA</span>.",
          "sub": []
        },
        {
          "html": "<strong>Magnetic Materials:</strong> Para (<span class=\"math\">χ &gt; 0</span>, small), Dia (<span class=\"math\">χ &lt; 0</span>, temp-independent), Ferro (<span class=\"math\">χ ≫ 1</span>, domain-based).",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Cyclotron machine &amp; Earth's magnetism / tangent galvanometer</em>.",
      "accuracyCheck": "Magnetic force does <strong>zero work</strong> on a free charge (<span class=\"math\"><span class=\"vec\">F</span><sub>m</sub> ⊥ <span class=\"vec\">v</span></span>), so speed &amp; kinetic energy remain constant in a pure static <span class=\"math\"><span class=\"vec\">B</span></span>-field."
    },
    {
      "subject": "Physics",
      "unit": 14,
      "title": "Electromagnetic Induction & Alternating Currents",
      "meta": "Handbook P18–P19 p. 96–103 · Tier B · 5.6% comb.",
      "handbookId": "P18",
      "startPage": 96,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>EMI:</strong> <span class=\"math\">Phi<sub>B</sub> = ∫<span class=\"vec\">B</span>· d<span class=\"vec\">A</span></span>, <span class=\"math\">ℰ = -N<span class=\"frac\"><span class=\"num\">dPhi<sub>B</sub></span><span class=\"den\">dt</span></span></span> (Lenz opposes flux change). Motional emf <span class=\"math\">ℰ = Bvl</span> (mutually <span class=\"math\">⊥</span>); rotating rod <span class=\"math\">ℰ = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>Bω l<sup>2</sup></span>. Inductance energy <span class=\"math\">U = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>LI<sup>2</sup></span>, <span class=\"math\">u<sub>B</sub> = <span class=\"frac\"><span class=\"num\">B<sup>2</sup></span><span class=\"den\">2mu<sub>0</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>AC Circuits:</strong> <span class=\"math\">V<sub>rms</sub> = <span class=\"frac\"><span class=\"num\">V<sub>0</sub></span><span class=\"den\">√(2)</span></span></span>, <span class=\"math\">X<sub>L</sub> = ω L</span>, <span class=\"math\">X<sub>C</sub> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">ω C</span></span></span>, <span class=\"math\">Z = √(R<sup>2</sup> + (X<sub>L</sub> - X<sub>C</sub>)<sup>2</sup>)</span>, <span class=\"math\">tanφ = <span class=\"frac\"><span class=\"num\">X<sub>L</sub> - X<sub>C</sub></span><span class=\"den\">R</span></span></span>. Resonance: <span class=\"math\">omega<sub>0</sub> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√(LC)</span></span></span> (<span class=\"math\">Z = R</span>, <span class=\"math\">φ = 0</span>, max current).",
          "sub": []
        },
        {
          "html": "<strong>Power &amp; Transformer:</strong> <span class=\"math\">P<sub>avg</sub> = V<sub>rms</sub> I<sub>rms</sub>cosφ</span> (<span class=\"math\">cosφ = <span class=\"frac\"><span class=\"num\">R</span><span class=\"den\">Z</span></span></span>). Ideal transformer: <span class=\"math\"><span class=\"frac\"><span class=\"num\">V<sub>s</sub></span><span class=\"den\">V<sub>p</sub></span></span> = <span class=\"frac\"><span class=\"num\">N<sub>s</sub></span><span class=\"den\">N<sub>p</sub></span></span> = <span class=\"frac\"><span class=\"num\">I<sub>p</sub></span><span class=\"den\">I<sub>s</sub></span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Average power dissipated in a <strong>pure</strong> inductor or capacitor over a full cycle is <strong>zero</strong> (<span class=\"math\">φ = ± 90<sup>°</sup> ⇒ cosφ = 0</span>)."
    },
    {
      "subject": "Physics",
      "unit": 15,
      "title": "Electromagnetic Waves",
      "meta": "Handbook P20 p. 104–106 · Tier B · 2.9%",
      "handbookId": "P20",
      "startPage": 104,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Displacement Current:</strong> <span class=\"math\">I<sub>d</sub> = ε<sub>0</sub> <span class=\"frac\"><span class=\"num\">dPhi<sub>E</sub></span><span class=\"den\">dt</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Wave Relations:</strong> <span class=\"math\"><span class=\"vec\">E</span> ⊥ <span class=\"vec\">B</span> ⊥ k̂</span> (direction <span class=\"math\"><span class=\"vec\">E</span>×<span class=\"vec\">B</span></span>), <span class=\"math\">c = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√(mu<sub>0</sub>ε<sub>0</sub>)</span></span> = <span class=\"frac\"><span class=\"num\">E<sub>0</sub></span><span class=\"den\">B<sub>0</sub></span></span> = fλ</span>. Medium speed <span class=\"math\">v = <span class=\"frac\"><span class=\"num\">c</span><span class=\"den\">√(mu<sub>r</sub>ε<sub>r</sub>)</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Intensity &amp; Energy Density:</strong> <span class=\"math\">u<sub>avg</sub> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>ε<sub>0</sub> E<sub>0</sub><sup>2</sup> = <span class=\"frac\"><span class=\"num\">B<sub>0</sub><sup>2</sup></span><span class=\"den\">2mu<sub>0</sub></span></span> = ε<sub>0</sub> E<sub>rms</sub><sup>2</sup></span>; <span class=\"math\">I = u<sub>avg</sub> c</span>. Radiation pressure: <span class=\"math\"><span class=\"frac\"><span class=\"num\">I</span><span class=\"den\">c</span></span></span> (absorbed), <span class=\"math\"><span class=\"frac\"><span class=\"num\">2I</span><span class=\"den\">c</span></span></span> (perfectly reflected).",
          "sub": []
        },
        {
          "html": "<strong>Spectrum (increasing <span class=\"math\">f</span>):</strong> Radio &lt; Micro &lt; IR &lt; Visible &lt; UV &lt; X-ray &lt; <span class=\"math\">γ</span>-ray.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Electric and magnetic fields contribute <strong>equally</strong> (<span class=\"math\">50%</span> each) to total EM wave energy density."
    },
    {
      "subject": "Physics",
      "unit": 16,
      "title": "Optics (Ray + Wave)",
      "meta": "Handbook P21–P22 p. 107–120 · Tier A · 10.4% comb.",
      "handbookId": "P21",
      "startPage": 107,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Ray Optics (New Cartesian sign convention):</strong> Mirror <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">v</span></span> + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">u</span></span> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">f</span></span></span>, <span class=\"math\">m = -<span class=\"frac\"><span class=\"num\">v</span><span class=\"den\">u</span></span></span>. Lens <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">v</span></span> - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">u</span></span> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">f</span></span></span>, <span class=\"math\">m = <span class=\"frac\"><span class=\"num\">v</span><span class=\"den\">u</span></span></span>. Lens-maker: <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">f</span></span> = (<span class=\"frac\"><span class=\"num\">mu<sub>l</sub></span><span class=\"den\">mu<sub>m</sub></span></span> - 1)(<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">R<sub>1</sub></span></span> - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">R<sub>2</sub></span></span>)</span>. Combination <span class=\"math\">P = P<sub>1</sub> + P<sub>2</sub></span> (contact).",
          "sub": []
        },
        {
          "html": "<strong>Refraction &amp; Prism:</strong> <span class=\"math\">n<sub>1</sub>sin i = n<sub>2</sub>sin r</span>, <span class=\"math\">sin C = <span class=\"frac\"><span class=\"num\">n<sub>2</sub></span><span class=\"den\">n<sub>1</sub></span></span></span> (<span class=\"math\">n<sub>1</sub> &gt; n<sub>2</sub></span>). Prism: <span class=\"math\">A = r<sub>1</sub> + r<sub>2</sub></span>, <span class=\"math\">δ = i + e - A</span>; min deviation <span class=\"math\">μ = <span class=\"frac\"><span class=\"num\">sin((A+delta<sub>m</sub>)/2)</span><span class=\"den\">sin(A/2)</span></span></span>; thin prism <span class=\"math\">δ = (μ - 1)A</span>.",
          "sub": []
        },
        {
          "html": "<strong>Instruments:</strong> Simple microscope <span class=\"math\">M = 1 + <span class=\"frac\"><span class=\"num\">D</span><span class=\"den\">f</span></span></span> (at <span class=\"math\">D</span>), <span class=\"math\"><span class=\"frac\"><span class=\"num\">D</span><span class=\"den\">f</span></span></span> (<span class=\"math\">∞</span>). Astronomical telescope <span class=\"math\">M = <span class=\"frac\"><span class=\"num\">f<sub>o</sub></span><span class=\"den\">f<sub>e</sub></span></span></span> (<span class=\"math\">∞</span>, length <span class=\"math\">f<sub>o</sub> + f<sub>e</sub></span>).",
          "sub": []
        },
        {
          "html": "<strong>Wave Optics (YDSE, Diffraction, Polarization):</strong> Path diff <span class=\"math\">Δ x = dsinθ ≈ <span class=\"frac\"><span class=\"num\">yd</span><span class=\"den\">D</span></span></span>; fringe width <span class=\"math\">β = <span class=\"frac\"><span class=\"num\">λ D</span><span class=\"den\">d</span></span></span>. Intensity <span class=\"math\">I = I<sub>1</sub> + I<sub>2</sub> + 2√(I<sub>1</sub> I<sub>2</sub>)cosφ = 4I<sub>0</sub>cos<sup>2</sup>(φ/2)</span> (equal sources). Single-slit dark fringes <span class=\"math\">asinθ = nλ</span>; central max angular width <span class=\"math\"><span class=\"frac\"><span class=\"num\">2λ</span><span class=\"den\">a</span></span></span>. <strong>Malus law</strong> <span class=\"math\">I = I<sub>0</sub>cos<sup>2</sup>θ</span>; <strong>Brewster law</strong> <span class=\"math\">μ = tan i<sub>p</sub></span> (IN 2027!).",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip resolving power of microscope/telescope</em>.",
      "accuracyCheck": "In unpolarized light passing through a polarizer, transmitted intensity is <span class=\"math\"><span class=\"frac\"><span class=\"num\">I<sub>0</sub></span><span class=\"den\">2</span></span></span> (NOT <span class=\"math\">I<sub>0</sub></span>). Immersing lens in liquid with <span class=\"math\">mu<sub>m</sub> &gt; mu<sub>l</sub></span> flips converging lens into diverging!"
    },
    {
      "subject": "Physics",
      "unit": 17,
      "title": "Dual Nature of Matter and Radiation",
      "meta": "Handbook P23 p. 121–124 · Tier B · 3.6%",
      "handbookId": "P23",
      "startPage": 121,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Photon &amp; Photoelectric Effect:</strong> <span class=\"math\">E = hf = <span class=\"frac\"><span class=\"num\">hc</span><span class=\"den\">λ</span></span></span> (<span class=\"math\">hc ≈ 1240 eV·nm</span>), <span class=\"math\">p = <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">λ</span></span></span>. Einstein: <span class=\"math\">K<sub>max</sub> = eV<sub>0</sub> = hf - phi<sub>0</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>de Broglie Wavelength:</strong> <span class=\"math\">λ = <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">mv</span></span> = <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">√(2mK)</span></span></span>; for electron accelerated through <span class=\"math\">V</span> volts: <span class=\"math\">λ ≈ <span class=\"frac\"><span class=\"num\">12.27</span><span class=\"den\">√(V)</span></span> Å</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Stopping potential <span class=\"math\">V<sub>0</sub></span> depends on <strong>frequency</strong>, NOT intensity; saturation photocurrent depends on <strong>intensity</strong>, NOT frequency (above threshold <span class=\"math\">f<sub>0</sub></span>)."
    },
    {
      "subject": "Physics",
      "unit": 18,
      "title": "Atoms and Nuclei",
      "meta": "Handbook P24–P25 p. 125–130 · Tier B · 5.4% comb.",
      "handbookId": "P24",
      "startPage": 125,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Bohr Model (H-like):</strong> <span class=\"math\">r<sub>n</sub> = 0.529<span class=\"frac\"><span class=\"num\">n<sup>2</sup></span><span class=\"den\">Z</span></span> Å</span>, <span class=\"math\">v<sub>n</sub> = 2.18× 10<sup>6</sup> <span class=\"frac\"><span class=\"num\">Z</span><span class=\"den\">n</span></span> m/s</span>, <span class=\"math\">E<sub>n</sub> = -13.6<span class=\"frac\"><span class=\"num\">Z<sup>2</sup></span><span class=\"den\">n<sup>2</sup></span></span> eV</span>. Rydberg: <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">λ</span></span> = RZ<sup>2</sup>(<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>1</sub><sup>2</sup></span></span> - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>2</sub><sup>2</sup></span></span>)</span> (<span class=\"math\">R ≈ 1.097× 10<sup>7</sup> m<sup>-1</sup></span>).",
          "sub": []
        },
        {
          "html": "<strong>Series:</strong> Lyman (<span class=\"math\">n<sub>1</sub>=1</span>, UV), Balmer (<span class=\"math\">n<sub>1</sub>=2</span>, Vis), Paschen (<span class=\"math\">n<sub>1</sub>=3</span>, IR). Max spectral lines from level <span class=\"math\">n</span> to ground: <span class=\"math\"><span class=\"frac\"><span class=\"num\">n(n-1)</span><span class=\"den\">2</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Nuclei:</strong> <span class=\"math\">R = R<sub>0</sub> A<sup>1/3</sup></span> (<span class=\"math\">R<sub>0</sub> ≈ 1.2 fm</span>), density <span class=\"math\">≈ const</span> independent of <span class=\"math\">A</span>. Mass defect <span class=\"math\">Δ m = Zm<sub>p</sub> + (A-Z)m<sub>n</sub> - M<sub>nuc</sub></span>; <span class=\"math\">BE = Δ m × 931.5 MeV</span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Radioactivity, <span class=\"math\">α/β/γ</span> decay law, half-life &amp; mean life</em> (removed in official 2027 Unit 18). <em>Note: Rutherford alpha-scattering IS in 2027.</em>",
      "accuracyCheck": "In Bohr orbits, <span class=\"math\">K = -E<sub>total</sub> = -<span class=\"frac\"><span class=\"num\">U</span><span class=\"den\">2</span></span></span> always. Do NOT apply <span class=\"math\">E<sub>n</sub> = -13.6/n<sup>2</sup></span> to multi-electron atoms like neutral He!"
    },
    {
      "subject": "Physics",
      "unit": 19,
      "title": "Electronic Devices",
      "meta": "Handbook P26 p. 131–134 · Tier B · 3.9%",
      "handbookId": "P26",
      "startPage": 131,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Semiconductors &amp; Diodes:</strong> <span class=\"math\">n<sub>e</sub> n<sub>h</sub> = n<sub>i</sub><sup>2</sup></span> (mass-action law). Intrinsic <span class=\"math\">n<sub>e</sub> = n<sub>h</sub></span>; n-type doped with Gr 15 (P, As), p-type with Gr 13 (B, Al). Forward-biased ideal diode = short (or <span class=\"math\">V<sub>γ</sub></span>); reverse-biased = open.",
          "sub": []
        },
        {
          "html": "<strong>Rectifiers:</strong> Half-wave output frequency <span class=\"math\">= f</span>; full-wave output frequency <span class=\"math\">= 2f</span>.",
          "sub": []
        },
        {
          "html": "<strong>Zener Regulator:</strong> Operates in reverse breakdown maintaining constant <span class=\"math\">V<sub>Z</sub></span>; series resistor <span class=\"math\">R<sub>s</sub> = <span class=\"frac\"><span class=\"num\">V<sub>in</sub> - V<sub>Z</sub></span><span class=\"den\">I<sub>s</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Logic Gates:</strong> NOT (<span class=\"math\"><span class=\"overline\">A</span></span>), AND (<span class=\"math\">AB</span>), OR (<span class=\"math\">A+B</span>), NAND (<span class=\"math\"><span class=\"overline\">AB</span></span>), NOR (<span class=\"math\"><span class=\"overline\">A+B</span></span>). De Morgan: <span class=\"math\"><span class=\"overline\">A+B</span> = <span class=\"overline\">A</span>·<span class=\"overline\">B</span></span>, <span class=\"math\"><span class=\"overline\">AB</span> = <span class=\"overline\">A</span>+<span class=\"overline\">B</span></span>. NAND and NOR are <strong>universal gates</strong>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip ALL Transistors (CE/CB/CC, <span class=\"math\">α/β</span>, amplifiers, oscillators) and Communication Systems.</em>",
      "accuracyCheck": "In Zener diode problems, always check whether the divider voltage <em>without</em> Zener exceeds <span class=\"math\">V<sub>Z</sub></span> — if not, Zener is OFF (acts open)!"
    },
    {
      "subject": "Physics",
      "unit": 20,
      "title": "Experimental Skills",
      "meta": "Handbook P27 p. 135–137 · Tier C · 1.6% — Drive Gap Filled",
      "handbookId": "P27",
      "startPage": 135,
      "gapFilled": true,
      "bullets": [
        {
          "html": "<strong>Core NTA Practical List (all active in 2027):</strong> Vernier callipers, screw gauge, simple pendulum (<span class=\"math\">T<sup>2</sup> ∝ L</span>), metre scale (principle of moments), Young's modulus (Searle), surface tension (capillary rise), viscosity (Stokes), resonance tube (speed of sound: <span class=\"math\">L<sub>2</sub> - L<sub>1</sub> = λ/2</span> eliminates end correction!), specific heat (mixtures), resistivity (metre bridge), Ohm's law, galvanometer half-deflection (<span class=\"math\">G = <span class=\"frac\"><span class=\"num\">RS</span><span class=\"den\">R-S</span></span> ≈ S</span>, figure of merit <span class=\"math\">k = <span class=\"frac\"><span class=\"num\">ℰ</span><span class=\"den\">(R+G)θ</span></span></span>), focal length (<span class=\"math\">u-v</span> method, mirror/lens), prism deviation curve, refractive index (travelling microscope), p-n diode &amp; Zener I–V curves, identifying diode/resistor/capacitor via multimeter.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "In resonance tube, subtracting consecutive lengths eliminates end correction <span class=\"math\">e</span>: <span class=\"math\">L<sub>2</sub> - L<sub>1</sub> = <span class=\"frac\"><span class=\"num\">λ</span><span class=\"den\">2</span></span> ⇒ v = 2f(L<sub>2</sub> - L<sub>1</sub>)</span>, and <span class=\"math\">e = <span class=\"frac\"><span class=\"num\">L<sub>2</sub> - 3L<sub>1</sub></span><span class=\"den\">2</span></span></span>."
    },
    {
      "subject": "Chemistry",
      "unit": 1,
      "title": "Some Basic Concepts in Chemistry",
      "meta": "Handbook C1 p. 138–140 · Tier B · 4.1%",
      "handbookId": "C1",
      "startPage": 138,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Mole Relations:</strong> <span class=\"math\">n = <span class=\"frac\"><span class=\"num\">m</span><span class=\"den\">M</span></span> = <span class=\"frac\"><span class=\"num\">N</span><span class=\"den\">N<sub>A</sub></span></span> = <span class=\"frac\"><span class=\"num\">V<sub>STP</sub></span><span class=\"den\">22.4 L</span></span></span> (<span class=\"math\">0<sup>°</sup>C, 1 atm</span>). Molar mass of mixture <span class=\"math\">M<sub>avg</sub> = ∑ x<sub>i</sub> M<sub>i</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Stoichiometry &amp; Limiting Reagent:</strong> Divide available moles by stoichiometric coefficient — <strong>smallest ratio limits the reaction</strong>. Percentage yield <span class=\"math\">= <span class=\"frac\"><span class=\"num\">actual</span><span class=\"den\">theoretical</span></span> × 100%</span>.",
          "sub": []
        },
        {
          "html": "<strong>Empirical / Molecular:</strong> Divide % by atomic mass <span class=\"math\">→</span> simplest whole ratio <span class=\"math\">→</span> empirical formula; <span class=\"math\">n = <span class=\"frac\"><span class=\"num\">M<sub>mol</sub></span><span class=\"den\">M<sub>emp</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Combustion of <span class=\"math\">C<sub>x</sub>H<sub>y</sub></span>:</strong> <span class=\"math\">C<sub>x</sub>H<sub>y</sub> + (x + <span class=\"frac\"><span class=\"num\">y</span><span class=\"den\">4</span></span>)O<sub>2</sub> → x CO<sub>2</sub> + <span class=\"frac\"><span class=\"num\">y</span><span class=\"den\">2</span></span> H<sub>2</sub>O</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Never confuse <strong>molality</strong> (<span class=\"math\">m</span>, mol/kg solvent, <strong>temperature-independent</strong>) with <strong>molarity</strong> (<span class=\"math\">M</span>, mol/L solution, <strong>temperature-dependent</strong>)."
    },
    {
      "subject": "Chemistry",
      "unit": 2,
      "title": "Atomic Structure",
      "meta": "Handbook C2 p. 142–145 · Tier A · 4.9%",
      "handbookId": "C2",
      "startPage": 142,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Bohr &amp; Spectra:</strong> <span class=\"math\">r<sub>n</sub> = 0.529<span class=\"frac\"><span class=\"num\">n<sup>2</sup></span><span class=\"den\">Z</span></span> Å</span>, <span class=\"math\">E<sub>n</sub> = -13.6<span class=\"frac\"><span class=\"num\">Z<sup>2</sup></span><span class=\"den\">n<sup>2</sup></span></span> eV</span>. Single-electron species only (<span class=\"math\">H, He<sup>+</sup>, Li<sup>2+</sup></span>).",
          "sub": []
        },
        {
          "html": "<strong>de Broglie &amp; Heisenberg:</strong> <span class=\"math\">λ = <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">mv</span></span></span>; <span class=\"math\">Δ x · Δ p ≥ <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">4π</span></span></span> (so <span class=\"math\">Δ x · Δ v ≥ <span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">4π m</span></span></span>).",
          "sub": []
        },
        {
          "html": "<strong>Quantum Numbers:</strong> <span class=\"math\">n = 1,2,…</span>; <span class=\"math\">l = 0 … (n-1)</span>; <span class=\"math\">m<sub>l</sub> = -l … +l</span>; <span class=\"math\">m<sub>s</sub> = ±<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span></span>. Orbital angular momentum <span class=\"math\">= √(l(l+1))<span class=\"frac\"><span class=\"num\">h</span><span class=\"den\">2π</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Nodes:</strong> Radial nodes <span class=\"math\">= n - l - 1</span>; Angular nodes <span class=\"math\">= l</span>; Total nodes <span class=\"math\">= n - 1</span>.",
          "sub": []
        },
        {
          "html": "<strong>Aufbau / Exceptions:</strong> Follow <span class=\"math\">(n+l)</span> rule. Half-filled/filled stability: <span class=\"math\">Cr: [Ar]3d<sup>5</sup> 4s<sup>1</sup></span>, <span class=\"math\">Cu: [Ar]3d<sup>10</sup> 4s<sup>1</sup></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Remove electrons from <strong>highest <span class=\"math\">n</span> first</strong> when forming cations (e.g., <span class=\"math\">Fe<sup>2+</sup>: [Ar]3d<sup>6</sup></span>, removing <span class=\"math\">4s<sup>2</sup></span> before <span class=\"math\">3d</span>)."
    },
    {
      "subject": "Chemistry",
      "unit": 3,
      "title": "Chemical Bonding & Molecular Structure",
      "meta": "Handbook C10 p. 190–195 · Tier A · 5.8%",
      "handbookId": "C10",
      "startPage": 190,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Formal Charge:</strong> <span class=\"math\">FC = V - L - <span class=\"frac\"><span class=\"num\">B</span><span class=\"den\">2</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>VSEPR &amp; Hybridisation:</strong> Steric number <span class=\"math\">SN = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>(V + M - C + A)</span> where <span class=\"math\">V =</span> valence e⁻ of central atom, <span class=\"math\">M =</span> monovalent atoms, <span class=\"math\">C =</span> cation charge, <span class=\"math\">A =</span> anion charge. <span class=\"math\">SN=2 (sp)</span>, <span class=\"math\">3 (sp<sup>2</sup>)</span>, <span class=\"math\">4 (sp<sup>3</sup>)</span>, <span class=\"math\">5 (sp<sup>3</sup>d)</span>, <span class=\"math\">6 (sp<sup>3</sup>d<sup>2</sup>)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Dipole Moment:</strong> <span class=\"math\">μ = q· d</span> (<span class=\"math\">1 D = 3.336× 10<sup>-30</sup> C·m</span>). Symmetrical geometries (<span class=\"math\">CO<sub>2</sub>, BF<sub>3</sub>, CH<sub>4</sub>, SF<sub>6</sub>, XeF<sub>4</sub></span>) have <span class=\"math\">μ = 0</span>.",
          "sub": []
        },
        {
          "html": "<strong>MOT:</strong> <span class=\"math\">BO = <span class=\"frac\"><span class=\"num\">N<sub>b</sub> - N<sub>a</sub></span><span class=\"den\">2</span></span></span>. Up to <span class=\"math\">14 e<sup>-</sup></span> (<span class=\"math\">N<sub>2</sub></span>): <span class=\"math\">σ 2s, σ<sup>*</sup>2s, (π 2p<sub>x</sub> = π 2p<sub>y</sub>), σ 2p<sub>z</sub></span>. Above <span class=\"math\">14 e<sup>-</sup></span> (<span class=\"math\">O<sub>2</sub>, F<sub>2</sub></span>): <span class=\"math\">σ 2p<sub>z</sub></span> drops <strong>below</strong> <span class=\"math\">π 2p</span>! Bond strength <span class=\"math\">∝ BO</span>; bond length <span class=\"math\">∝ 1/BO</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\">O<sub>2</sub></span> is <strong>paramagnetic</strong> (2 unpaired e⁻ in <span class=\"math\">π<sup>*</sup>2p</span>). <span class=\"math\">B<sub>2</sub></span> is also paramagnetic (2 unpaired e⁻ in <span class=\"math\">π 2p</span>). Lone pairs occupy <strong>equatorial</strong> positions in trigonal bipyramidal (<span class=\"math\">sp<sup>3</sup>d</span>)."
    },
    {
      "subject": "Chemistry",
      "unit": 4,
      "title": "Chemical Thermodynamics",
      "meta": "Handbook C3 p. 146–149 · Tier A · 4.9%",
      "handbookId": "C3",
      "startPage": 146,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>First Law (Chemistry sign convention):</strong> <span class=\"math\">Δ U = q + w</span>, where <span class=\"math\">w = -∫ P<sub>ext</sub> dV</span> (work done <strong>on</strong> system is positive).",
          "sub": []
        },
        {
          "html": "<strong>Enthalpy:</strong> <span class=\"math\">Δ H = Δ U + Δ n<sub>g</sub> RT</span> (<span class=\"math\">Δ n<sub>g</sub> =</span> gas moles products <span class=\"math\">-</span> reactants).",
          "sub": []
        },
        {
          "html": "<strong>Hess's Law &amp; Bond Enthalpy:</strong> <span class=\"math\">Delta<sub>r</sub> H<sup>°</sup> = ∑ Delta<sub>f</sub> H<sup>°</sup>(prod) - ∑ Delta<sub>f</sub> H<sup>°</sup>(react)</span>; with bond enthalpies: <span class=\"math\">Delta<sub>r</sub> H<sup>°</sup> = ∑ BE(react) - ∑ BE(prod)</span> <em>(reversed!)</em>.",
          "sub": []
        },
        {
          "html": "<strong>Second Law &amp; Gibbs:</strong> <span class=\"math\">Δ S<sub>univ</sub> = Δ S<sub>sys</sub> + Δ S<sub>surr</sub> &gt; 0</span> (spontaneous). <span class=\"math\">Δ G = Δ H - TΔ S</span> (spontaneous if <span class=\"math\">Δ G &lt; 0</span> at const <span class=\"math\">T, P</span>). <span class=\"math\">Δ G<sup>°</sup> = -RTln K<sub>eq</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Entropy Formulas (Added 2024–2027):</strong> <span class=\"math\">ΔS<sub>rev</sub> = q<sub>rev</sub>/T</span>. Phase change: <span class=\"math\">ΔS = ΔH/T</span>. Ideal gas: <span class=\"math\">ΔS = nC<sub>V</sub> ln(T<sub>2</sub>/T<sub>1</sub>) + nR ln(V<sub>2</sub>/V<sub>1</sub>) = nC<sub>P</sub> ln(T<sub>2</sub>/T<sub>1</sub>) - nR ln(P<sub>2</sub>/P<sub>1</sub>)</span>. Isothermal: <span class=\"math\">ΔS = nR ln(V<sub>2</sub>/V<sub>1</sub>)</span>."
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Match units of <span class=\"math\">R</span> (<span class=\"math\">8.314 J·mol<sup>-1</sup>K<sup>-1</sup></span>) with <span class=\"math\">Δ H/Δ G</span> (convert <strong>kJ to J</strong> by <span class=\"math\">× 10<sup>3</sup></span>!)."
    },
    {
      "subject": "Chemistry",
      "unit": 5,
      "title": "Solutions",
      "meta": "Handbook C6 p. 159–163 · Tier B · 4.5%",
      "handbookId": "C6",
      "startPage": 159,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Concentration:</strong> <span class=\"math\">M = <span class=\"frac\"><span class=\"num\">10× d× (% w/w)</span><span class=\"den\">M<sub>2</sub></span></span></span>; <span class=\"math\">m = <span class=\"frac\"><span class=\"num\">1000 M</span><span class=\"den\">1000 d - M M<sub>2</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Henry &amp; Raoult:</strong> <span class=\"math\">P = K<sub>H</sub> x</span> (higher <span class=\"math\">K<sub>H</sub> ⇒</span> lower solubility). Raoult: <span class=\"math\">P<sub>A</sub> = P<sub>A</sub><sup>°</sup> x<sub>A</sub></span>, <span class=\"math\">P<sub>tot</sub> = P<sub>A</sub><sup>°</sup> x<sub>A</sub> + P<sub>B</sub><sup>°</sup> x<sub>B</sub></span>. Vapor mole fraction <span class=\"math\">y<sub>A</sub> = <span class=\"frac\"><span class=\"num\">P<sub>A</sub></span><span class=\"den\">P<sub>tot</sub></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Colligative Properties (with van 't Hoff <span class=\"math\">i</span>):</strong>",
          "sub": [
            "<span class=\"math\"><span class=\"frac\"><span class=\"num\">P<sup>°</sup> - P<sub>s</sub></span><span class=\"den\">P<sup>°</sup></span></span> = i x<sub>2</sub></span> (dilute: <span class=\"math\"><span class=\"frac\"><span class=\"num\">i n<sub>2</sub></span><span class=\"den\">n<sub>1</sub></span></span></span>)",
            "<span class=\"math\">Δ T<sub>b</sub> = i K<sub>b</sub> m</span>, <span class=\"math\">Δ T<sub>f</sub> = i K<sub>f</sub> m</span>, <span class=\"math\">π = i C R T</span>",
            "Dissociation: <span class=\"math\">i = 1 + (n - 1)α</span>; Association: <span class=\"math\">i = 1 - (1 - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">n</span></span>)α</span>."
          ]
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Positive deviation from Raoult (<span class=\"math\">Δ H<sub>mix</sub> &gt; 0, Δ V<sub>mix</sub> &gt; 0</span>) gives <strong>minimum-boiling</strong> azeotrope; negative deviation gives <strong>maximum-boiling</strong> azeotrope."
    },
    {
      "subject": "Chemistry",
      "unit": 6,
      "title": "Equilibrium (Chemical + Ionic)",
      "meta": "Handbook C4–C5 p. 150–158 · Tier C · 4.8% comb.",
      "handbookId": "C4",
      "startPage": 150,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Chemical:</strong> <span class=\"math\">K<sub>p</sub> = K<sub>c</sub> (RT)<sup>Δ n<sub>g</sub></sup></span>; <span class=\"math\">Δ G = Δ G<sup>°</sup> + RTln Q</span>; at equilibrium <span class=\"math\">Q = K</span>. van 't Hoff: <span class=\"math\">ln<span class=\"frac\"><span class=\"num\">K<sub>2</sub></span><span class=\"den\">K<sub>1</sub></span></span> = <span class=\"frac\"><span class=\"num\">Δ H<sup>°</sup></span><span class=\"den\">R</span></span>(<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">T<sub>1</sub></span></span> - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">T<sub>2</sub></span></span>)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Ionic (at <span class=\"math\">25<sup>°</sup>C</span>):</strong> <span class=\"math\">K<sub>w</sub> = [H<sup>+</sup>][OH<sup>-</sup>] = 10<sup>-14</sup></span>; <span class=\"math\">pH + pOH = 14</span>; <span class=\"math\">pK<sub>a</sub> + pK<sub>b</sub> = 14</span> (conjugate pair).",
          "sub": []
        },
        {
          "html": "<strong>Weak Acid / Salt / Buffer:</strong>",
          "sub": [
            "Weak acid: <span class=\"math\">[H<sup>+</sup>] = √(K<sub>a</sub> C)</span> (when <span class=\"math\">α &lt; 0.05</span>).",
            "Salt hydrolysis (SA+WB): <span class=\"math\">pH = 7 - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>(pK<sub>b</sub> + log C)</span>; (WA+SB): <span class=\"math\">pH = 7 + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>(pK<sub>a</sub> + log C)</span>; (WA+WB): <span class=\"math\">pH = 7 + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>(pK<sub>a</sub> - pK<sub>b</sub>)</span>.",
            "Henderson: <span class=\"math\">pH = pK<sub>a</sub> + log<span class=\"frac\"><span class=\"num\">[Salt]</span><span class=\"den\">[Acid]</span></span></span>; <span class=\"math\">pOH = pK<sub>b</sub> + log<span class=\"frac\"><span class=\"num\">[Salt]</span><span class=\"den\">[Base]</span></span></span>."
          ]
        },
        {
          "html": "<strong>Solubility Product:</strong> <span class=\"math\">A<sub>x</sub> B<sub>y</sub> ⇌ xA<sup>y+</sup> + yB<sup>x-</sup> ⇒ K<sub>sp</sub> = x<sup>x</sup> y<sup>y</sup> s<sup>x+y</sup></span>. Precipitates if <span class=\"math\">Q<sub>ip</sub> &gt; K<sub>sp</sub></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "For very dilute strong acids (e.g. <span class=\"math\">10<sup>-8</sup> M HCl</span>), never write <span class=\"math\">pH = 8</span> — include water autoionization (<span class=\"math\">[H<sup>+</sup>] ≈ 1.05× 10<sup>-7</sup> M ⇒ pH ≈ 6.98</span>)."
    },
    {
      "subject": "Chemistry",
      "unit": 7,
      "title": "Redox & Electrochemistry",
      "meta": "Handbook C1, C7 p. 140, 164–176 · Tier A · 6.8% comb.",
      "handbookId": "",
      "startPage": null,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Equivalents:</strong> <span class=\"math\">N<sub>1</sub> V<sub>1</sub> = N<sub>2</sub> V<sub>2</sub></span>, <span class=\"math\">N = M × n<sub>f</sub></span>. Common <span class=\"math\">n<sub>f</sub></span>: <span class=\"math\">KMnO<sub>4</sub></span> acidic/neutral/strongly basic = <span class=\"math\">5 / 3 / 1</span>; <span class=\"math\">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub></span> acidic = <span class=\"math\">6</span>; <span class=\"math\">FeC<sub>2</sub>O<sub>4</sub></span> with <span class=\"math\">KMnO<sub>4</sub></span> = <span class=\"math\">3</span>.",
          "sub": []
        },
        {
          "html": "<strong>Galvanic Cell &amp; Nernst (298 K):</strong> <span class=\"math\">E<sup></sup>circ<sub>cell</sub> = E<sup></sup>circ<sub>cathode</sub> - E<sup></sup>circ<sub>anode</sub></span> (both <strong>reduction</strong> potentials). <span class=\"math\">E = E<sup>°</sup> - <span class=\"frac\"><span class=\"num\">0.0591</span><span class=\"den\">n</span></span>log Q</span>. <span class=\"math\">Δ G<sup>°</sup> = -nFE<sup></sup>circ<sub>cell</sub> = -2.303 RTlog K<sub>eq</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Conductance &amp; Kohlrausch:</strong> <span class=\"math\">κ = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">R</span></span>·<span class=\"frac\"><span class=\"num\">l</span><span class=\"den\">A</span></span></span> (<span class=\"math\">G<sup>*</sup> = l/A</span>); <span class=\"math\">Lambda<sub>m</sub> = <span class=\"frac\"><span class=\"num\">1000 κ</span><span class=\"den\">M</span></span></span> (<span class=\"math\">S·cm<sup>2</sup>mol<sup>-1</sup></span>); <span class=\"math\">Lambda<sub>m</sub><sup>°</sup> = nu<sub>+</sub>lambda<sub>+</sub><sup>°</sup> + nu<sub>-</sub>lambda<sub>-</sub><sup>°</sup></span>; <span class=\"math\">α = <span class=\"frac\"><span class=\"num\">Lambda<sub>m</sub></span><span class=\"den\">Lambda<sub>m</sub><sup>°</sup></span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Faraday Electrolysis:</strong> <span class=\"math\">m = <span class=\"frac\"><span class=\"num\">E· I· t</span><span class=\"den\">96500</span></span> = <span class=\"frac\"><span class=\"num\">M· I· t</span><span class=\"den\">n<sub>f</sub> · 96500</span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "On dilution, specific conductance <span class=\"math\">κ</span> <strong>decreases</strong> while molar conductivity <span class=\"math\">Lambda<sub>m</sub></span> <strong>increases</strong>. <span class=\"math\">E<sup>°</sup></span> is an <strong>intensive</strong> property — do NOT multiply by stoichiometric coefficients!"
    },
    {
      "subject": "Chemistry",
      "unit": 8,
      "title": "Chemical Kinetics",
      "meta": "Handbook C8 p. 177–184 · Tier B · 4.5%",
      "handbookId": "C8",
      "startPage": 177,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Zero Order:</strong> <span class=\"math\">[A]<sub>t</sub> = [A]<sub>0</sub> - kt</span>, <span class=\"math\">t<sub>1/2</sub> = <span class=\"frac\"><span class=\"num\">[A]<sub>0</sub></span><span class=\"den\">2k</span></span></span>, <span class=\"math\">t<sub>comp</sub> = <span class=\"frac\"><span class=\"num\">[A]<sub>0</sub></span><span class=\"den\">k</span></span></span>. Units of <span class=\"math\">k</span>: <span class=\"math\">mol·L<sup>-1</sup>s<sup>-1</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>First Order:</strong> <span class=\"math\">k = <span class=\"frac\"><span class=\"num\">2.303</span><span class=\"den\">t</span></span>log<span class=\"frac\"><span class=\"num\">[A]<sub>0</sub></span><span class=\"den\">[A]<sub>t</sub></span></span></span>, <span class=\"math\">t<sub>1/2</sub> = <span class=\"frac\"><span class=\"num\">0.693</span><span class=\"den\">k</span></span></span> (independent of <span class=\"math\">[A]<sub>0</sub></span>!), <span class=\"math\">t<sub>99.9%</sub> ≈ 10 t<sub>1/2</sub></span>. Gas-phase: <span class=\"math\">k = <span class=\"frac\"><span class=\"num\">2.303</span><span class=\"den\">t</span></span>log<span class=\"frac\"><span class=\"num\">P<sub>0</sub></span><span class=\"den\">2P<sub>0</sub> - P<sub>t</sub></span></span></span> (for <span class=\"math\">A(g)→ B(g)+C(g)</span>).",
          "sub": []
        },
        {
          "html": "<strong>Arrhenius:</strong> <span class=\"math\">k = Ae<sup>-E<sub>a</sub>/RT</sup></span>, <span class=\"math\">log<span class=\"frac\"><span class=\"num\">k<sub>2</sub></span><span class=\"den\">k<sub>1</sub></span></span> = <span class=\"frac\"><span class=\"num\">E<sub>a</sub></span><span class=\"den\">2.303 R</span></span>(<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">T<sub>1</sub></span></span> - <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">T<sub>2</sub></span></span>)</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Catalysts lower <span class=\"math\">E<sub>a</sub></span> for <strong>both</strong> forward &amp; reverse reactions equally, speeding up equilibrium without changing <span class=\"math\">Δ H</span>, <span class=\"math\">Δ G</span>, or <span class=\"math\">K<sub>eq</sub></span>."
    },
    {
      "subject": "Chemistry",
      "unit": 9,
      "title": "Classification & Periodicity",
      "meta": "Handbook C9 p. 185–189 · Tier B · 4.3%",
      "handbookId": "C9",
      "startPage": 185,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>General Trends (left → right / top → bottom):</strong> Atomic radius <span class=\"math\">↓ / ↑</span>; IE <span class=\"math\">↑ / ↓</span>; EN <span class=\"math\">↑ / ↓</span>; metallic character <span class=\"math\">↓ / ↑</span>.",
          "sub": []
        },
        {
          "html": "<strong>Crucial Exceptions:</strong>",
          "sub": [
            "<span class=\"math\">IE<sub>1</sub></span>: <span class=\"math\">B &lt; Be</span>, <span class=\"math\">O &lt; N</span> (half-filled <span class=\"math\">2p<sup>3</sup></span> / filled <span class=\"math\">2s<sup>2</sup></span>).",
            "Negative electron gain enthalpy: <span class=\"math\">Cl &gt; F</span>, <span class=\"math\">S &gt; O</span> (small <span class=\"math\">2p</span> inter-electronic repulsion).",
            "Radius: <span class=\"math\">Ga &lt; Al</span> (poor <span class=\"math\">3d</span> shielding)."
          ]
        },
        {
          "html": "<strong>Isoelectronic Series:</strong> Higher <span class=\"math\">Z ⇒</span> smaller radius (<span class=\"math\">O<sup>2-</sup> &gt; F<sup>-</sup> &gt; Na<sup>+</sup> &gt; Mg<sup>2+</sup> &gt; Al<sup>3+</sup></span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Acidic nature of oxides increases left → right (<span class=\"math\">Na<sub>2</sub>O</span> basic, <span class=\"math\">Al<sub>2</sub>O<sub>3</sub>/ZnO/BeO</span> amphoteric, <span class=\"math\">Cl<sub>2</sub>O<sub>7</sub></span> strongly acidic)."
    },
    {
      "subject": "Chemistry",
      "unit": 10,
      "title": "p-Block Elements (Gr 13–18 General Trends)",
      "meta": "Handbook C11 p. 196–204 · Tier B · 3.8% comb.",
      "handbookId": "C11",
      "startPage": 196,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>2027 Scope:</strong> Official NTA 2027 Unit 10 focuses on <strong>electronic configuration and general periodic trends</strong> across Groups 13–18 (<em>skip bulky old descriptive compound-prep charts</em>).",
          "sub": []
        },
        {
          "html": "<strong>Inert Pair Effect:</strong> Lower oxidation state (<span class=\"math\">n-2</span>) becomes increasingly stable down Groups 13–15 (<span class=\"math\">Tl<sup>+</sup> &gt; Tl<sup>3+</sup></span>, <span class=\"math\">Pb<sup>2+</sup> &gt; Pb<sup>4+</sup></span>, <span class=\"math\">Bi<sup>3+</sup> &gt; Bi<sup>5+</sup></span>).",
          "sub": []
        },
        {
          "html": "<strong>Catenation &amp; Bonding:</strong> C <span class=\"math\">≫</span> Si &gt; Ge &gt; Sn; no <span class=\"math\">d</span>-orbitals in period 2 (<span class=\"math\">NCl<sub>5</sub></span> impossible, <span class=\"math\">PCl<sub>5</sub></span> exists).",
          "sub": []
        },
        {
          "html": "<strong>Hydride Trends:</strong> Gr 15–17 boiling points show H-bonding jump for <span class=\"math\">NH<sub>3</sub>, H<sub>2</sub>O, HF</span>; acidic strength increases down group (<span class=\"math\">HF &lt; HCl &lt; HBr &lt; HI</span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\">BF<sub>3</sub></span> is a stronger Lewis acid? <strong>NO</strong> — <span class=\"math\">BI<sub>3</sub> &gt; BBr<sub>3</sub> &gt; BCl<sub>3</sub> &gt; BF<sub>3</sub></span> due to strongest <span class=\"math\">pπ–pπ</span> back-bonding in <span class=\"math\">BF<sub>3</sub></span>!"
    },
    {
      "subject": "Chemistry",
      "unit": 11,
      "title": "d- and f-Block Elements",
      "meta": "Handbook C12 p. 205–218 · Tier A · 5.8%",
      "handbookId": "C12",
      "startPage": 205,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Spin-Only Magnetic Moment:</strong> <span class=\"math\">μ = √(n(n+2)) BM</span> (<span class=\"math\">n =</span> unpaired <span class=\"math\">d</span>/<span class=\"math\">f</span> electrons).",
          "sub": []
        },
        {
          "html": "<strong>Transition Trends:</strong> Variable oxidation states (<span class=\"math\">Mn</span> reaches <span class=\"math\">+7</span>); colored ions (<span class=\"math\">d–d</span> transition / LMCT for <span class=\"math\">MnO<sub>4</sub><sup>-</sup>, Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup></span>); catalytic activity.",
          "sub": []
        },
        {
          "html": "<strong>Key Oxoanions:</strong> <span class=\"math\">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> ⇌ CrO<sub>4</sub><sup>2-</sup></span> (orange in acid <span class=\"math\">↔</span> yellow in base); <span class=\"math\">KMnO<sub>4</sub></span> oxidizes <span class=\"math\">Fe<sup>2+</sup>, C<sub>2</sub>O<sub>4</sub><sup>2-</sup>, I<sup>-</sup></span> in acid.",
          "sub": []
        },
        {
          "html": "<strong>Lanthanoid Contraction:</strong> Poor <span class=\"math\">4f</span> shielding shrinks radii from <span class=\"math\">La<sup>3+</sup></span> to <span class=\"math\">Lu<sup>3+</sup></span>, making <span class=\"math\">4d ≈ 5d</span> radii (<span class=\"math\">Zr ≈ Hf</span>). Common OS: <span class=\"math\">+3</span>; <span class=\"math\">Ce<sup>4+</sup></span> oxidant, <span class=\"math\">Eu<sup>2+</sup>/Yb<sup>2+</sup></span> reductants.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\">Zn, Cd, Hg</span> (<span class=\"math\">d<sup>10</sup></span>) are <strong>not</strong> true transition elements. <span class=\"math\">MnO<sub>4</sub><sup>-</sup></span> is intensely purple despite <span class=\"math\">d<sup>0</sup></span> because of <strong>ligand-to-metal charge transfer (LMCT)</strong>, not <span class=\"math\">d–d</span> transitions."
    },
    {
      "subject": "Chemistry",
      "unit": 12,
      "title": "Coordination Compounds",
      "meta": "Handbook C13 p. 219–229 · Tier A · 7.5%",
      "handbookId": "C13",
      "startPage": 219,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Spectrochemical Series:</strong> <span class=\"math\">I<sup>-</sup> &lt; Br<sup>-</sup> &lt; SCN<sup>-</sup> &lt; Cl<sup>-</sup> &lt; F<sup>-</sup> &lt; OH<sup>-</sup> &lt; C<sub>2</sub>O<sub>4</sub><sup>2-</sup> &lt; H<sub>2</sub>O &lt; NCS<sup>-</sup> &lt; EDTA<sup>4-</sup> &lt; NH<sub>3</sub> &lt; en &lt; CN<sup>-</sup> &lt; CO</span>.",
          "sub": []
        },
        {
          "html": "<strong>CFT &amp; CFSE (Octahedral):</strong> <span class=\"math\">Delta<sub>o</sub></span> splits into <span class=\"math\">t<sub>2g</sub></span> (<span class=\"math\">-0.4Delta<sub>o</sub></span>) and <span class=\"math\">e<sub>g</sub></span> (<span class=\"math\">+0.6Delta<sub>o</sub></span>). Strong-field (<span class=\"math\">Delta<sub>o</sub> &gt; P</span>): low spin; weak-field (<span class=\"math\">Delta<sub>o</sub> &lt; P</span>): high spin. <strong>Tetrahedral:</strong> <span class=\"math\">Delta<sub>t</sub> ≈ <span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">9</span></span>Delta<sub>o</sub></span> (always high spin for <span class=\"math\">3d</span>!).",
          "sub": []
        },
        {
          "html": "<strong>Isomerism:</strong> Structural (ionization, linkage, hydrate, coordination); Stereoisomerism: <span class=\"math\">MA<sub>4</sub>B<sub>2</sub></span> / <span class=\"math\">MA<sub>2</sub>B<sub>2</sub></span> (cis/trans), <span class=\"math\">MA<sub>3</sub>B<sub>3</sub></span> (fac/mer), <span class=\"math\">[M(AA)<sub>3</sub>]</span> (optical), <span class=\"math\">d<sup>8</sup></span> square planar (e.g. <span class=\"math\">[Ni(CN)<sub>4</sub>]<sup>2-</sup></span> diamagnetic vs <span class=\"math\">[NiCl<sub>4</sub>]<sup>2-</sup></span> tetrahedral paramagnetic!).",
          "sub": []
        },
        {
          "html": "<strong>Synergic Bonding:</strong> Metal carbonyls (<span class=\"math\">CO</span> acts as <span class=\"math\">σ</span>-donor and <span class=\"math\">π</span>-acceptor); stronger back-bonding lowers <span class=\"math\">nu<sub>CO</sub></span> and strengthens <span class=\"math\">M–C</span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Always name ligands alphabetically (ignoring <code>di/tri/bis/tris</code> prefixes) before the metal, and add <code>-ate</code> for anionic complexes (e.g., <em>ferrate</em>, <em>argentate</em>, <em>cuprate</em>)."
    },
    {
      "subject": "Chemistry",
      "unit": 13,
      "title": "Purification & Characterisation",
      "meta": "Handbook C14 p. 230–235",
      "handbookId": "C14",
      "startPage": 230,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Purification:</strong> Sublimation (camphor, naphthalene), Simple distillation (<span class=\"math\">Δ bp &gt; 25 K</span>), Fractional (<span class=\"math\">Δ bp</span> small), Vacuum distillation (glycerol — decomposes at bp), Steam distillation (aniline, <span class=\"math\">o</span>-nitrophenol).",
          "sub": []
        },
        {
          "html": "<strong>Lassaigne's Test:</strong> <span class=\"math\">N → NaCN</span> (Prussian blue <span class=\"math\">Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub></span>); <span class=\"math\">S → Na<sub>2</sub>S</span> (violet with sodium nitroprusside); <span class=\"math\">N+S → NaSCN</span> (blood red with <span class=\"math\">Fe<sup>3+</sup></span>); <span class=\"math\">X → AgX</span> (<span class=\"math\">AgCl</span> white, <span class=\"math\">AgBr</span> pale yellow, <span class=\"math\">AgI</span> yellow).",
          "sub": []
        },
        {
          "html": "<strong>Quantitative:</strong> Dumas/Kjeldahl (<span class=\"math\">N</span> — Kjeldahl fails for <strong>nitro, azo, and ring-N</strong> like pyridine!); Carius (<span class=\"math\">X, S</span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "In Lassaigne's test for halogens when N/S are present, <strong>boil with conc. <span class=\"math\">HNO<sub>3</sub></span> first</strong> to expel <span class=\"math\">HCN/H<sub>2</sub>S</span> or they give false Ag precipitates."
    },
    {
      "subject": "Chemistry",
      "unit": 14,
      "title": "Basic Principles of Organic Chemistry / GOC",
      "meta": "Handbook C14–C15 p. 230–247 · Tier A · 11.6% #1! — Drive Gap Filled",
      "handbookId": "C14",
      "startPage": 230,
      "gapFilled": true,
      "bullets": [
        {
          "html": "<strong>Hybridisation &amp; Acidity:</strong> <span class=\"math\">s</span>-character: <span class=\"math\">sp</span> (50%, EN 3.25) &gt; <span class=\"math\">sp<sup>2</sup></span> (33%) &gt; <span class=\"math\">sp<sup>3</sup></span> (25%). Terminal alkynes (<span class=\"math\">≡C–H</span>, <span class=\"math\">pK<sub>a</sub>≈ 25</span>) are much more acidic than alkenes/alkanes.",
          "sub": []
        },
        {
          "html": "<strong>Electronic Effects:</strong> Inductive (<span class=\"math\">-I/+I</span>, decays with distance), Resonance/Mesomeric (<span class=\"math\">-M/+M</span>, strongest on <span class=\"math\">o/p</span> positions, <strong>NOT <span class=\"math\">m</span></strong>!), Hyperconjugation (<span class=\"math\">α</span>-H count).",
          "sub": []
        },
        {
          "html": "<strong>Stability Orders:</strong>",
          "sub": [
            "Carbocations / Radicals: <span class=\"math\">3<sup>°</sup> &gt; 2<sup>°</sup> &gt; 1<sup>°</sup> &gt; CH<sub>3</sub><sup>+</sup></span> (boosted further by resonance/allylic/benzylic/cyclopropylmethyl!).",
            "Carbanions: <span class=\"math\">CH<sub>3</sub><sup>-</sup> &gt; 1<sup>°</sup> &gt; 2<sup>°</sup> &gt; 3<sup>°</sup></span> (boosted by <span class=\"math\">-M/-I</span>, aromaticity)."
          ]
        },
        {
          "html": "<strong>Aromaticity (Hückel):</strong> Cyclic + planar + completely conjugated + <span class=\"math\">(4n+2)π e<sup>-</sup></span> (e.g., benzene 6, <span class=\"math\">Cp<sup>-</sup></span> 6, <span class=\"math\">tropylium<sup>+</sup></span> 6). Anti-aromatic: <span class=\"math\">4n π e<sup>-</sup></span> (unstable!).",
          "sub": []
        },
        {
          "html": "<strong>Acidity &amp; Basicity:</strong> Electron-withdrawing groups (<span class=\"math\">-NO<sub>2</sub>, -CN, -X</span>) <strong>increase</strong> acidity (<span class=\"math\">pK<sub>a</sub> ↓</span>); <strong>decrease</strong> amine basicity. Ortho effect strengthens substituted benzoic acids dramatically. In <strong>aqueous phase</strong>, aliphatic amine basicity: <span class=\"math\">Me</span>: <span class=\"math\">2<sup>°</sup> &gt; 1<sup>°</sup> &gt; 3<sup>°</sup> &gt; NH<sub>3</sub></span>; <span class=\"math\">Et</span>: <span class=\"math\">2<sup>°</sup> &gt; 3<sup>°</sup> &gt; 1<sup>°</sup> &gt; NH<sub>3</sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Isomerism:</strong> Structural + Geometrical (<span class=\"math\">E/Z</span> CIP priority) + Optical (chiral center, enantiomers, diastereomers, meso — optically <strong>inactive</strong> via internal plane of symmetry; max stereoisomers <span class=\"math\">= 2<sup>n</sup></span> if no symmetry).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Watch steric inhibition of resonance (SIR) &amp; gas-phase vs aqueous amine basicity (<span class=\"math\">3<sup>°</sup> &gt; 2<sup>°</sup> &gt; 1<sup>°</sup> &gt; NH<sub>3</sub></span> in <strong>gas phase</strong>!)."
    },
    {
      "subject": "Chemistry",
      "unit": 15,
      "title": "Hydrocarbons",
      "meta": "Handbook C16 p. 248–254 · Tier A · 4.8%",
      "handbookId": "C16",
      "startPage": 248,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Alkanes:</strong> Free-radical halogenation selectivity (<span class=\"math\">Br<sub>2</sub> ≫ Cl<sub>2</sub></span> for <span class=\"math\">3<sup>°</sup> &gt; 2<sup>°</sup> &gt; 1<sup>°</sup></span>). Wurtz reaction gives <strong>symmetrical</strong> alkanes (even C best).",
          "sub": []
        },
        {
          "html": "<strong>Alkenes:</strong> Electrophilic addition (<span class=\"math\">HBr</span> Markovnikov; <strong>peroxide effect</strong> anti-Markovnikov <strong>for <span class=\"math\">HBr</span> ONLY</strong>, not <span class=\"math\">HCl/HI</span>!). Reductive ozonolysis (<span class=\"math\">O<sub>3</sub>/Zn–H<sub>2</sub>O</span>) cleaves <span class=\"math\">C=C</span> to aldehydes/ketones; Cold dil. <span class=\"math\">KMnO<sub>4</sub></span> (Baeyer's) = <strong>syn</strong> dihydroxylation; <span class=\"math\">Br<sub>2</sub>/CCl<sub>4</sub></span> = <strong>anti</strong> addition.",
          "sub": []
        },
        {
          "html": "<strong>Alkynes:</strong> Terminal <span class=\"math\">RC≡CH</span> reacts with <span class=\"math\">NaNH<sub>2</sub></span>, ammoniacal <span class=\"math\">AgNO<sub>3</sub></span> (white ppt), <span class=\"math\">Cu<sub>2</sub>Cl<sub>2</sub></span> (red ppt). <span class=\"math\">H<sub>2</sub>/Lindlar</span> <span class=\"math\">→</span> <em>cis</em>-alkene; <span class=\"math\">Na/liq. NH<sub>3</sub></span> <span class=\"math\">→</span> <em>trans</em>-alkene. Hydration (<span class=\"math\">HgSO<sub>4</sub>/H<sub>2</sub>SO<sub>4</sub></span>) gives methyl ketone (ethyne <span class=\"math\">→</span> ethanal).",
          "sub": []
        },
        {
          "html": "<strong>Benzene (EAS):</strong> Rate: <span class=\"math\">-NH<sub>2</sub>, -OH, -OR, -R</span> (<span class=\"math\">o/p</span>, activating) &gt; <span class=\"math\">-X</span> (<span class=\"math\">o/p</span>, <strong>deactivating</strong>) &gt; <span class=\"math\">-CHO, -COR, -COOH, -CN, -NO<sub>2</sub></span> (<span class=\"math\">m</span>, deactivating). Friedel–Crafts <strong>fails</strong> on strongly deactivated rings (nitrobenzene) and aniline (forms salt with <span class=\"math\">AlCl<sub>3</sub></span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Halogens (<span class=\"math\">-Cl, -Br</span>) are the classic exception: <strong>deactivating</strong> (<span class=\"math\">-I &gt; +M</span>) yet <strong><span class=\"math\">o/p</span>-directing</strong> (<span class=\"math\">+M</span> stabilizes the <span class=\"math\">o/p</span> sigma complex)!"
    },
    {
      "subject": "Chemistry",
      "unit": 16,
      "title": "Organic Compounds Containing Halogens",
      "meta": "Handbook C17 p. 255–261 · Tier B · 3.2% — Drive Gap Filled",
      "handbookId": "C17",
      "startPage": 255,
      "gapFilled": true,
      "bullets": [
        {
          "html": "<strong><span class=\"math\">S<sub>N</sub>1</span> vs <span class=\"math\">S<sub>N</sub>2</span>:</strong>",
          "sub": [
            "<span class=\"math\">S<sub>N</sub>1</span>: 1st order (<span class=\"math\">r = k[RX]</span>), carbocation intermediate (<strong>rearrangements possible!</strong>), <span class=\"math\">3<sup>°</sup> &gt; 2<sup>°</sup> &gt; 1<sup>°</sup></span>, polar <strong>protic</strong> solvent, <strong>racemization</strong> (partial inversion).",
            "<span class=\"math\">S<sub>N</sub>2</span>: 2nd order (<span class=\"math\">r = k[RX][Nu<sup>-</sup>]</span>), concerted backside attack, <span class=\"math\">CH<sub>3</sub> &gt; 1<sup>°</sup> &gt; 2<sup>°</sup> ≫ 3<sup>°</sup></span>, polar <strong>aprotic</strong> solvent (DMSO, DMF, acetone), <strong>100% Walden inversion</strong>."
          ]
        },
        {
          "html": "<strong>Elimination (<span class=\"math\">E1/E2</span>):</strong> Zaitsev (more substituted alkene) major with small bases (<span class=\"math\">EtO<sup>-</sup></span>); Hofmann major with bulky base (<span class=\"math\">t-BuO<sup>-</sup></span>) or poor leaving group (<span class=\"math\">F<sup>-</sup>, NR<sub>3</sub><sup>+</sup></span>). <span class=\"math\">E2</span> requires <strong>anti-periplanar</strong> H and X.",
          "sub": []
        },
        {
          "html": "<strong>Aryl &amp; Vinyl Halides:</strong> Unreactive in <span class=\"math\">S<sub>N</sub>1/S<sub>N</sub>2</span> due to partial <span class=\"math\">C–X</span> double bond (<span class=\"math\">sp<sup>2</sup></span> C + resonance). Strong <span class=\"math\">-M</span> groups (<span class=\"math\">-NO<sub>2</sub></span>) at <span class=\"math\">o/p</span> enable <span class=\"math\">S<sub>N</sub>Ar</span>.",
          "sub": []
        },
        {
          "html": "<strong>Key Reagents:</strong> <span class=\"math\">R–OH + SOCl<sub>2</sub></span> (Darzen, cleanest); <span class=\"math\">Finkelstein</span> (<span class=\"math\">NaI/acetone → RI</span>); <span class=\"math\">Swarts</span> (<span class=\"math\">AgF → RF</span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\">KCN</span> gives <strong>cyanide</strong> (<span class=\"math\">R–CN</span>); <span class=\"math\">AgCN</span> (covalent) gives <strong>isocyanide</strong> (<span class=\"math\">R–NC</span>). Same logic for <span class=\"math\">KNO<sub>2</sub></span> (<span class=\"math\">R–ONO</span>) vs <span class=\"math\">AgNO<sub>2</sub></span> (<span class=\"math\">R–NO<sub>2</sub></span>)."
    },
    {
      "subject": "Chemistry",
      "unit": 17,
      "title": "Organic Compounds Containing Oxygen",
      "meta": "Handbook C18–C19 p. 262–280 · Tier A · 8.0% comb. — Drive Gap Filled",
      "handbookId": "C18",
      "startPage": 262,
      "gapFilled": true,
      "bullets": [
        {
          "html": "<strong>Alcohols &amp; Phenols:</strong>",
          "sub": [
            "Acid-catalyzed dehydration (<span class=\"math\">3<sup>°</sup> &gt; 2<sup>°</sup> &gt; 1<sup>°</sup></span>, carbocation rearrangement!). Lucas test (<span class=\"math\">conc. HCl + ZnCl<sub>2</sub></span>): <span class=\"math\">3<sup>°</sup></span> instant, <span class=\"math\">2<sup>°</sup></span> 5 min, <span class=\"math\">1<sup>°</sup></span> heating.",
            "Oxidation: <span class=\"math\">1<sup>°</sup> →[PCC]  RCHO</span>; <span class=\"math\">1<sup>°</sup> →[KMnO<sub>4</sub>/Jones]  RCOOH</span>; <span class=\"math\">2<sup>°</sup> → ketone</span>; <span class=\"math\">3<sup>°</sup></span> resists.",
            "<strong>Phenol:</strong> Reimer–Tiemann (<span class=\"math\">CHCl<sub>3</sub>/NaOH →</span> salicylaldehyde); Kolbe (<span class=\"math\">CO<sub>2</sub>/NaOH →</span> salicylic acid); <span class=\"math\">Br<sub>2</sub>/H<sub>2</sub>O →</span> 2,4,6-tribromophenol (white ppt), <span class=\"math\">Br<sub>2</sub>/CS<sub>2</sub> →</span> mono-<span class=\"math\">p</span>-bromophenol."
          ]
        },
        {
          "html": "<strong>Ethers:</strong> Williamson synthesis (<span class=\"math\">1<sup>°</sup></span> alkyl halide + alkoxide — avoid <span class=\"math\">3<sup>°</sup></span> halide due to E2!). Cleavage with <span class=\"math\">HI</span>: <span class=\"math\">S<sub>N</sub>2</span> (smaller group gets I) unless <span class=\"math\">3<sup>°</sup></span>/benzylic/allylic (<span class=\"math\">S<sub>N</sub>1</span>, <strong>that group gets I</strong>!).",
          "sub": []
        },
        {
          "html": "<strong>Aldehydes &amp; Ketones:</strong> Reactivity to <span class=\"math\">Nu</span> addition: <span class=\"math\">HCHO &gt; RCHO &gt; R<sub>2</sub>CO</span>.",
          "sub": [
            "<strong>Tests:</strong> Tollens (<span class=\"math\">Ag</span> mirror) &amp; Fehling (brick-red <span class=\"math\">Cu<sub>2</sub>O</span> — <strong>aliphatic aldehydes only</strong>, fails aromatic aldehydes!). <strong>Iodoform</strong> (<span class=\"math\">I<sub>2</sub>/NaOH</span>, yellow <span class=\"math\">CHI<sub>3</sub></span>) for <span class=\"math\">CH<sub>3</sub>CO–</span> or <span class=\"math\">CH<sub>3</sub>CH(OH)–</span>.",
            "<strong>Condensations:</strong> <strong>Aldol</strong> (requires <span class=\"math\">α</span>-H, gives <span class=\"math\">β</span>-hydroxy carbonyl <span class=\"math\">→ α,β</span>-unsaturated); <strong>Cannizzaro</strong> (NO <span class=\"math\">α</span>-H, conc. base disproportionation <span class=\"math\">→</span> alcohol + carboxylate).",
            "<strong>Reductions:</strong> Clemmensen (<span class=\"math\">Zn–Hg/HCl</span>, acid-sensitive groups beware) &amp; Wolff–Kishner (<span class=\"math\">N<sub>2</sub>H<sub>4</sub>/KOH</span>, base-sensitive beware) both convert <span class=\"math\">>C=O → -CH<sub>2</sub>-</span>."
          ]
        },
        {
          "html": "<strong>Carboxylic Acids:</strong> Acid strength: <span class=\"math\">HCOOH &gt; PhCOOH &gt; CH<sub>3</sub>COOH</span>; HVZ (<span class=\"math\">α</span>-halogenation: <span class=\"math\">X<sub>2</sub>/red P</span>); <span class=\"math\">LiAlH<sub>4</sub></span> reduces <span class=\"math\">-COOH → -CH<sub>2</sub>OH</span> (<span class=\"math\">NaBH<sub>4</sub></span> does <strong>NOT</strong>!).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<strong>Do NOT use <span class=\"math\">NaBH<sub>4</sub></span> to reduce carboxylic acids, esters, or amides</strong> — it reduces aldehydes, ketones, and acid chlorides only!"
    },
    {
      "subject": "Chemistry",
      "unit": 18,
      "title": "Organic Compounds Containing Nitrogen",
      "meta": "Handbook C20 p. 281–287 · Tier A · 4.7% — Drive Gap Filled",
      "handbookId": "C20",
      "startPage": 281,
      "gapFilled": true,
      "bullets": [
        {
          "html": "<strong>Preparation:</strong> Gabriel phthalimide (<span class=\"math\">1<sup>°</sup></span> <strong>aliphatic</strong> amines only — fails aryl!), Hoffmann bromamide (<span class=\"math\">Br<sub>2</sub>/NaOH</span>, <strong>loses 1 carbon</strong>: <span class=\"math\">RCONH<sub>2</sub> → RNH<sub>2</sub></span>), Nitro reduction (<span class=\"math\">Sn/HCl</span> or <span class=\"math\">Fe/HCl</span>).",
          "sub": []
        },
        {
          "html": "<strong>Distinguishing Tests:</strong>",
          "sub": [
            "<strong>Hinsberg</strong> (<span class=\"math\">PhSO<sub>2</sub>Cl</span>): <span class=\"math\">1<sup>°</sup></span> ppt <strong>soluble</strong> in NaOH; <span class=\"math\">2<sup>°</sup></span> ppt <strong>insoluble</strong> in NaOH; <span class=\"math\">3<sup>°</sup></span> no reaction.",
            "<strong>Carbylamine</strong> (<span class=\"math\">CHCl<sub>3</sub>/KOH</span>, foul isocyanide): <strong><span class=\"math\">1<sup>°</sup></span> amines only</strong> (aliphatic &amp; aromatic)."
          ]
        },
        {
          "html": "<strong>Aniline &amp; Diazonium Salts (<span class=\"math\">PhN<sub>2</sub><sup>+</sup>Cl<sup>-</sup></span>, <span class=\"math\">0–5<sup>°</sup>C</span>):</strong>",
          "sub": [
            "Sandmeyer (<span class=\"math\">CuCl/CuBr/CuCN</span> <span class=\"math\">→</span> <span class=\"math\">PhCl, PhBr, PhCN</span>); Balz–Schiemann (<span class=\"math\">HBF<sub>4</sub>/Δ → PhF</span>); <span class=\"math\">KI → PhI</span>; <span class=\"math\">H<sub>3</sub>PO<sub>2</sub>/H<sub>2</sub>O</span> or <span class=\"math\">EtOH → PhH</span>; warm <span class=\"math\">H<sub>2</sub>O → PhOH</span>; coupling with phenol (orange dye) / aniline (yellow dye)."
          ]
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Direct nitration of aniline yields <strong>47% <em>m</em>-nitroaniline</strong> due to protonation to anilinium (<span class=\"math\">-NH<sub>3</sub><sup>+</sup></span>, strongly <em>m</em>-directing)! Always protect with <span class=\"math\">Ac<sub>2</sub>O</span> first."
    },
    {
      "subject": "Chemistry",
      "unit": 19,
      "title": "Biomolecules",
      "meta": "Handbook C21 p. 288–291 · Tier B · 4.2%",
      "handbookId": "C21",
      "startPage": 288,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Carbohydrates:</strong> Glucose (aldohexose, mutarotation <span class=\"math\">α↔β</span> anomers at C1), Fructose (ketohexose — still gives Tollens/Fehling via enediol tautomerism!). Sucrose = <strong>non-reducing</strong> (<span class=\"math\">α</span>-Glc C1–<span class=\"math\">β</span>-Fru C2); Maltose &amp; Lactose = <strong>reducing</strong>.",
          "sub": []
        },
        {
          "html": "<strong>Proteins &amp; Amino Acids:</strong> Zwitterion at isoelectric point <span class=\"math\">pI</span>. Peptide bond (<span class=\"math\">-CONH-</span>). Denaturation disrupts <span class=\"math\">2<sup>°</sup>/3<sup>°</sup>/4<sup>°</sup></span> structure, <strong>preserves <span class=\"math\">1<sup>°</sup></span> sequence</strong>.",
          "sub": []
        },
        {
          "html": "<strong>Nucleic Acids:</strong> DNA (<span class=\"math\">A=T, G≡C</span>, deoxyribose), RNA (<span class=\"math\">A=U, G≡C</span>, ribose). Nucleotide = Base + Sugar + Phosphate.",
          "sub": []
        },
        {
          "html": "<strong>Vitamins:</strong> Fat-soluble (<strong>A, D, E, K</strong>); Water-soluble (<strong>B-complex, C</strong>).",
          "sub": []
        },
        {
          "html": "<strong>Hormones (Added 2024–2027):</strong> Chemical messengers secreted by endocrine glands. <strong>Steroids:</strong> oestrogen, progesterone, testosterone, cortisol (sex/adrenal cortex). <strong>Peptides/Proteins:</strong> insulin &amp; glucagon (blood glucose), oxytocin. <strong>Amino-acid derivatives:</strong> thyroxine (iodine-containing), adrenaline (epinephrine)."
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<strong>Fructose reduces Tollens &amp; Fehling</strong> despite being a ketone, because basic medium isomerizes it to glucose/mannose!"
    },
    {
      "subject": "Chemistry",
      "unit": 20,
      "title": "Principles Related to Practical Chemistry",
      "meta": "Handbook C22 p. 292–295 · Tier C · 1.8%",
      "handbookId": "C22",
      "startPage": 292,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Cation Groups (Qualitative Salt Analysis):</strong>",
          "sub": [
            "Gr I (<span class=\"math\">Pb<sup>2+</sup></span>): dil. <span class=\"math\">HCl</span> (white)",
            "Gr II (<span class=\"math\">Pb<sup>2+</sup>, Cu<sup>2+</sup>, As<sup>3+</sup></span>): <span class=\"math\">H<sub>2</sub>S</span> + dil. <span class=\"math\">HCl</span>",
            "Gr III (<span class=\"math\">Fe<sup>3+</sup>, Al<sup>3+</sup></span>): <span class=\"math\">NH<sub>4</sub>OH + NH<sub>4</sub>Cl</span>",
            "Gr IV (<span class=\"math\">Zn<sup>2+</sup>, Mn<sup>2+</sup>, Co<sup>2+</sup>, Ni<sup>2+</sup></span>): <span class=\"math\">H<sub>2</sub>S + NH<sub>4</sub>OH</span>",
            "Gr V (<span class=\"math\">Ba<sup>2+</sup>, Sr<sup>2+</sup>, Ca<sup>2+</sup></span>): <span class=\"math\">(NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> + NH<sub>4</sub>OH</span>",
            "Gr VI (<span class=\"math\">Mg<sup>2+</sup></span>)"
          ]
        },
        {
          "html": "<strong>Anions:</strong> Brown ring test (<span class=\"math\">NO<sub>3</sub><sup>-</sup></span>: <span class=\"math\">[Fe(H<sub>2</sub>O)<sub>5</sub>(NO)]<sup>2+</sup></span>); chromyl chloride (<span class=\"math\">Cl<sup>-</sup></span>).",
          "sub": []
        },
        {
          "html": "<strong>Titrations &amp; Functional Group Tests:</strong> Oxalic acid/<span class=\"math\">FeSO<sub>4</sub></span> (Mohr's salt) vs <span class=\"math\">KMnO<sub>4</sub></span> (self-indicator!); <span class=\"math\">FeCl<sub>3</sub></span> (violet = phenol); <span class=\"math\">2,4</span>-DNP (orange/yellow = carbonyl); <span class=\"math\">NaHCO<sub>3</sub></span> effervescence (<span class=\"math\">-COOH</span>, <strong>not</strong> phenol!).",
          "sub": []
        }
      ],
      "guardrail": "<em>Polymers, Environmental Chemistry, Chemistry in Everyday Life, s-Block, Hydrogen, Metallurgy, Solid State, Surface Chemistry, and States of Matter are ALL REMOVED in 2027.</em>",
      "accuracyCheck": "<span class=\"math\">NH<sub>4</sub>Cl</span> is added in Group III <strong>before</strong> <span class=\"math\">NH<sub>4</sub>OH</span> to suppress <span class=\"math\">[OH<sup>-</sup>]</span> via common-ion effect so <span class=\"math\">Mg(OH)<sub>2</sub></span> / Gr IV hydroxides don't co-precipitate prematurely!"
    },
    {
      "subject": "Mathematics",
      "unit": 1,
      "title": "Sets, Relations and Functions",
      "meta": "Handbook M1 p. 326–331 · Tier A · 8.1% comb.",
      "handbookId": "M1",
      "startPage": 326,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Sets:</strong> <span class=\"math\">n(A∪ B) = n(A) + n(B) - n(A∩ B)</span>; <span class=\"math\">|P(A)| = 2<sup>n(A)</sup></span>. De Morgan: <span class=\"math\">(A∪ B)' = A'∩ B'</span>.",
          "sub": []
        },
        {
          "html": "<strong>Relations (on set size <span class=\"math\">n</span>):</strong> Total <span class=\"math\">= 2<sup>n<sup>2</sup></sup></span>; Reflexive <span class=\"math\">= 2<sup>n<sup>2</sup> - n</sup></span>; Symmetric <span class=\"math\">= 2<sup>n(n+1)/2</sup></span>; Equivalence = reflexive + symmetric + transitive (counts = Bell numbers: <span class=\"math\">B<sub>2</sub>=2, B<sub>3</sub>=5, B<sub>4</sub>=15</span>).",
          "sub": []
        },
        {
          "html": "<strong>Functions:</strong> One-one (injective: <span class=\"math\">f'>0</span> or <span class=\"math\">f'<0</span> strictly), Onto (surjective: range <span class=\"math\">=</span> codomain). Number of onto functions from <span class=\"math\">m</span> elements to <span class=\"math\">n</span>: <span class=\"math\">∑<sub>r=0</sub><sup>n</sup> (-1)<sup>r</sup> <span class=\"binom\">C(n,r)</span>(n-r)<sup>m</sup></span>.",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Check domain <strong>before</strong> simplifying (<span class=\"math\"><span class=\"frac\"><span class=\"num\">x<sup>2</sup>-1</span><span class=\"den\">x-1</span></span> ≠ x+1</span> at <span class=\"math\">x=1</span>!). Reflexive requires <span class=\"math\">(a,a)∈ R</span> for <strong>every</strong> <span class=\"math\">a∈ A</span>; transitive allows vacuous truth when no chain <span class=\"math\">(a,b),(b,c)</span> exists."
    },
    {
      "subject": "Mathematics",
      "unit": 2,
      "title": "Complex Numbers & Quadratic Equations",
      "meta": "Handbook M3–M4 p. 338–347 · Tier B · 7.5% comb.",
      "handbookId": "M3",
      "startPage": 338,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Complex:</strong> <span class=\"math\">z = x + iy = r(cosθ + isinθ)</span>, <span class=\"math\">|z<sub>1</sub> z<sub>2</sub>| = |z<sub>1</sub>||z<sub>2</sub>|</span>, <span class=\"math\">arg(z<sub>1</sub> z<sub>2</sub>) = arg z<sub>1</sub> + arg z<sub>2</sub></span> (mod <span class=\"math\">2π</span>), <span class=\"math\">z<span class=\"overline\">z</span> = |z|<sup>2</sup></span>. Cube roots of unity: <span class=\"math\">1 + ω + ω<sup>2</sup> = 0</span>, <span class=\"math\">ω<sup>3</sup> = 1</span>.",
          "sub": []
        },
        {
          "html": "<strong>Quadratic (<span class=\"math\">ax<sup>2</sup> + bx + c = 0</span>):</strong> <span class=\"math\">α + β = -b/a</span>, <span class=\"math\">αβ = c/a</span>, <span class=\"math\">D = b<sup>2</sup> - 4ac</span>. Location of roots: both <span class=\"math\">>k ⇔ D≥ 0,  -<span class=\"frac\"><span class=\"num\">b</span><span class=\"den\">2a</span></span>>k,  a f(k)>0</span>; <span class=\"math\">k</span> between roots <span class=\"math\">⇔ a f(k) &lt; 0</span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip square root of a complex number &amp; triangle inequality proofs</em>.",
      "accuracyCheck": "Principal argument lies strictly in <span class=\"math\">(-π, π]</span>. For <span class=\"math\">a f(k) &lt; 0</span>, <span class=\"math\">D &gt; 0</span> is <strong>automatically</strong> guaranteed!"
    },
    {
      "subject": "Mathematics",
      "unit": 3,
      "title": "Matrices and Determinants",
      "meta": "Handbook M8 p. 362–368 · Tier A · 6.9% comb.",
      "handbookId": "M8",
      "startPage": 362,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Properties (<span class=\"math\">n× n</span>):</strong> <span class=\"math\">|kA| = k<sup>n</sup>|A|</span>; <span class=\"math\">|AB| = |A||B|</span>; <span class=\"math\">|adj A| = |A|<sup>n-1</sup></span>; <span class=\"math\">|adj(adj A)| = |A|<sup>(n-1)<sup>2</sup></sup></span>; <span class=\"math\">A(adj A) = |A|I</span>; <span class=\"math\">A<sup>-1</sup> = <span class=\"frac\"><span class=\"num\">adj A</span><span class=\"den\">|A|</span></span></span> (<span class=\"math\">|A|≠ 0</span>).",
          "sub": []
        },
        {
          "html": "<strong>Transpose &amp; Special:</strong> <span class=\"math\">(AB)<sup>T</sup> = B<sup>T</sup> A<sup>T</sup></span>. Skew-symmetric (<span class=\"math\">A<sup>T</sup> = -A</span>): diagonal entries <span class=\"math\">= 0</span>, <strong>odd-order determinant <span class=\"math\">= 0</span></strong>.",
          "sub": []
        },
        {
          "html": "<strong>Linear Systems (<span class=\"math\">AX = B</span>):</strong> Unique solution (<span class=\"math\">|A|≠ 0</span>); if <span class=\"math\">|A|=0</span> and <span class=\"math\">(adj A)B = 0 ⇒</span> infinite (check consistency!); <span class=\"math\">(adj A)B ≠ 0 ⇒</span> inconsistent.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip elementary transformations &amp; bulky determinant-property proofs</em>.",
      "accuracyCheck": "Matrix multiplication is <strong>non-commutative</strong> — <span class=\"math\">(A+B)<sup>2</sup> = A<sup>2</sup> + AB + BA + B<sup>2</sup></span> (NOT <span class=\"math\">A<sup>2</sup> + 2AB + B<sup>2</sup></span>)."
    },
    {
      "subject": "Mathematics",
      "unit": 4,
      "title": "Permutations and Combinations",
      "meta": "Handbook M7 p. 357–361 · Tier B · 3.7%",
      "handbookId": "M7",
      "startPage": 357,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Core Counting:</strong> <span class=\"math\"><sup>n</sup>P<sub>r</sub> = <span class=\"frac\"><span class=\"num\">n!</span><span class=\"den\">(n-r)!</span></span></span>, <span class=\"math\"><sup>n</sup>C<sub>r</sub> = <span class=\"frac\"><span class=\"num\">n!</span><span class=\"den\">r!(n-r)!</span></span></span>, <span class=\"math\"><sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r-1</sub> = <sup>n+1</sup>C<sub>r</sub></span>. Circular permutations: <span class=\"math\">(n-1)!</span> (distinct objects), <span class=\"math\"><span class=\"frac\"><span class=\"num\">(n-1)!</span><span class=\"den\">2</span></span></span> (necklace/garland).",
          "sub": []
        },
        {
          "html": "<strong>Distribution:</strong> <span class=\"math\">n</span> identical objects to <span class=\"math\">r</span> distinct boxes (empty allowed) <span class=\"math\">= <span class=\"binom\">C(n+r-1,r-1)</span></span>; non-empty <span class=\"math\">= <span class=\"binom\">C(n-1,r-1)</span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Derangement:</strong> <span class=\"math\">D<sub>n</sub> = n!∑<sub>k=0</sub><sup>n</sup> <span class=\"frac\"><span class=\"num\">(-1)<sup>k</sup></span><span class=\"den\">k!</span></span></span> (<span class=\"math\">D<sub>2</sub>=1, D<sub>3</sub>=2, D<sub>4</sub>=9, D<sub>5</sub>=44</span>).",
          "sub": []
        }
      ],
      "guardrail": "",
      "accuracyCheck": "Dividing <span class=\"math\">2n</span> distinct objects into 2 <strong>unlabeled</strong> equal groups divides by <strong><span class=\"math\">2!</span></strong>; labeled groups do NOT."
    },
    {
      "subject": "Mathematics",
      "unit": 5,
      "title": "Binomial Theorem & Simple Applications",
      "meta": "Handbook M6 p. 353–356 · Tier B · 4.3%",
      "handbookId": "M6",
      "startPage": 353,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Expansion:</strong> <span class=\"math\">(a+b)<sup>n</sup> = ∑<sub>r=0</sub><sup>n</sup> <span class=\"binom\">C(n,r)</span> a<sup>n-r</sup> b<sup>r</sup></span>, general term <span class=\"math\">T<sub>r+1</sub> = <span class=\"binom\">C(n,r)</span> a<sup>n-r</sup> b<sup>r</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>Middle Term:</strong> <span class=\"math\">n</span> even <span class=\"math\">→ T<sub><span class=\"frac\"><span class=\"num\">n</span><span class=\"den\">2</span></span>+1</sub></span>; <span class=\"math\">n</span> odd <span class=\"math\">→ T<sub><span class=\"frac\"><span class=\"num\">n+1</span><span class=\"den\">2</span></span></sub></span> and <span class=\"math\">T<sub><span class=\"frac\"><span class=\"num\">n+3</span><span class=\"den\">2</span></span></sub></span>.",
          "sub": []
        },
        {
          "html": "<strong>Greatest Term:</strong> Find <span class=\"math\">m = <span class=\"frac\"><span class=\"num\">(n+1)|b/a|</span><span class=\"den\">1 + |b/a|</span></span></span>; if <span class=\"math\">m</span> integer, <span class=\"math\">T<sub>m</sub> = T<sub>m+1</sub></span> both greatest; else <span class=\"math\">T<sub>⌊ m⌋ + 1</sub></span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip heavy properties of binomial coefficient identities.</em>",
      "accuracyCheck": "Term <strong>independent of <span class=\"math\">x</span></strong> requires setting the net exponent of <span class=\"math\">x</span> to <span class=\"math\">0</span> and verifying <span class=\"math\">r ∈ 0, 1, …, n</span> is an <strong>integer</strong>!"
    },
    {
      "subject": "Mathematics",
      "unit": 6,
      "title": "Sequence and Series",
      "meta": "Handbook M5 p. 348–352 · Tier A · 6.2%",
      "handbookId": "M5",
      "startPage": 348,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>AP:</strong> <span class=\"math\">T<sub>n</sub> = a + (n-1)d</span>, <span class=\"math\">S<sub>n</sub> = <span class=\"frac\"><span class=\"num\">n</span><span class=\"den\">2</span></span>[2a + (n-1)d]</span>.",
          "sub": []
        },
        {
          "html": "<strong>GP:</strong> <span class=\"math\">T<sub>n</sub> = ar<sup>n-1</sup></span>, <span class=\"math\">S<sub>n</sub> = <span class=\"frac\"><span class=\"num\">a(r<sup>n</sup> - 1)</span><span class=\"den\">r - 1</span></span></span> (<span class=\"math\">r≠ 1</span>), <span class=\"math\">S<sub>∞</sub> = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">1 - r</span></span></span> (<span class=\"math\">|r| &lt; 1</span>).",
          "sub": []
        },
        {
          "html": "<strong>Means:</strong> For positive reals, <span class=\"math\">AM ≥ GM ≥ HM</span>, with <span class=\"math\">G<sup>2</sup> = AH</span>; equality <strong>iff</strong> all terms are equal.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip AGP &amp; special series sum formulas</em>.",
      "accuracyCheck": "Before applying <span class=\"math\">AM ≥ GM</span> to minimize a sum, confirm <strong>all terms are strictly positive</strong>!"
    },
    {
      "subject": "Mathematics",
      "unit": 7,
      "title": "Limit, Continuity and Differentiability",
      "meta": "Handbook M10–M12 p. 374–388 · Tier A · 8.9% comb.",
      "handbookId": "M10",
      "startPage": 374,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Standard Limits:</strong> <span class=\"math\">lim<sub>x→ 0</sub><span class=\"frac\"><span class=\"num\">sin x</span><span class=\"den\">x</span></span> = lim<sub>x→ 0</sub><span class=\"frac\"><span class=\"num\">tan x</span><span class=\"den\">x</span></span> = lim<sub>x→ 0</sub><span class=\"frac\"><span class=\"num\">e<sup>x</sup>-1</span><span class=\"den\">x</span></span> = lim<sub>x→ 0</sub><span class=\"frac\"><span class=\"num\">ln(1+x)</span><span class=\"den\">x</span></span> = 1</span>. For <span class=\"math\">1<sup>∞</sup></span>: <span class=\"math\">lim f<sup>g</sup> = e<sup>lim g(f-1)</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>L'Hôpital's Rule:</strong> Valid <strong>only</strong> for <span class=\"math\"><span class=\"frac\"><span class=\"num\">0</span><span class=\"den\">0</span></span></span> or <span class=\"math\"><span class=\"frac\"><span class=\"num\">∞</span><span class=\"den\">∞</span></span></span> forms.",
          "sub": []
        },
        {
          "html": "<strong>Continuity &amp; Diff.:</strong> Continuous at <span class=\"math\">c</span> iff LHL <span class=\"math\">=</span> RHL <span class=\"math\">= f(c)</span>. Differentiable at <span class=\"math\">c</span> iff LHD <span class=\"math\">=</span> RHD (finite). Diff <span class=\"math\">⇒</span> Cont (converse false, e.g., <span class=\"math\">|x|</span> at <span class=\"math\">0</span>).",
          "sub": []
        },
        {
          "html": "<strong>AOD:</strong> Increasing <span class=\"math\">f'(x) ≥ 0</span>; local max (<span class=\"math\">f'</span> changes <span class=\"math\">+ → -</span>, or <span class=\"math\">f'' &lt; 0</span>); local min (<span class=\"math\">- → +</span>, or <span class=\"math\">f'' &gt; 0</span>). Rate of change <span class=\"math\"><span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">dt</span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Rolle's &amp; Lagrange's MVT</em>.",
      "accuracyCheck": "<span class=\"math\">|x - a|</span> has a sharp corner (non-differentiable) at <span class=\"math\">x = a</span>, <strong>unless</strong> multiplied by a factor vanishing at <span class=\"math\">a</span> (e.g., <span class=\"math\">(x-a)|x-a|</span> IS differentiable at <span class=\"math\">a</span>!)."
    },
    {
      "subject": "Mathematics",
      "unit": 8,
      "title": "Integral Calculus (Indefinite, Definite & Area)",
      "meta": "Handbook M13–M15 p. 389–415 · Tier A · 10.7% comb.",
      "handbookId": "M13",
      "startPage": 389,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Key Indefinite Forms:</strong> <span class=\"math\">∫ e<sup>x</sup>[f(x)+f'(x)]dx = e<sup>x</sup> f(x) + C</span>; Integration by parts <span class=\"math\">∫ u dv = uv - ∫ v du</span> (ILATE).",
          "sub": []
        },
        {
          "html": "<strong>Definite Properties (High-Yield):</strong>",
          "sub": [
            "<strong>King:</strong> <span class=\"math\">∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>b</sup> f(a+b-x) dx</span>",
            "<strong>Parity:</strong> <span class=\"math\">∫<sub>-a</sub><sup>a</sup> f(x) dx = 2∫<sub>0</sub><sup>a</sup> f</span> (even), <span class=\"math\">0</span> (odd)",
            "<strong>Period:</strong> <span class=\"math\">∫<sub>0</sub><sup>nT</sup> f = n∫<sub>0</sub><sup>T</sup> f</span>",
            "<strong>Quick Half-Range:</strong> <span class=\"math\">∫<sub>a</sub><sup>b</sup> <span class=\"frac\"><span class=\"num\">f(x)</span><span class=\"den\">f(x)+f(a+b-x)</span></span> dx = <span class=\"frac\"><span class=\"num\">b-a</span><span class=\"den\">2</span></span></span>",
            "<strong>Newton–Leibniz (differentiating integral):</strong> <span class=\"math\"><span class=\"frac\"><span class=\"num\">d</span><span class=\"den\">dx</span></span>∫<sub>g(x)</sub><sup>h(x)</sup> f(t) dt = f(h(x))h'(x) - f(g(x))g'(x)</span>."
          ]
        },
        {
          "html": "<strong>Area Under Curves:</strong> <span class=\"math\">A = ∫<sub>a</sub><sup>b</sup> |f(x) - g(x)| dx</span> (always split at intersections!).",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip integral as the limit of a sum</em>.",
      "accuracyCheck": "Always verify <span class=\"math\">f(x)</span> is <strong>continuous</strong> on <span class=\"math\">[a,b]</span> before blindly evaluating <span class=\"math\">F(b) - F(a)</span> (split at discontinuities/jump points like <span class=\"math\">[x]</span> or <span class=\"math\">|x|</span>)."
    },
    {
      "subject": "Mathematics",
      "unit": 9,
      "title": "Differential Equations",
      "meta": "Handbook M16 p. 416–423 · Tier A · 5.2%",
      "handbookId": "M16",
      "startPage": 416,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Order &amp; Degree:</strong> Order = highest derivative order; Degree = power of highest derivative <strong>after freeing equation from radicals/fractions in derivatives</strong> (must be polynomial in derivatives!).",
          "sub": []
        },
        {
          "html": "<strong>Solution Methods:</strong>",
          "sub": [
            "Variable separable: <span class=\"math\">∫ <span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">g(y)</span></span> = ∫ f(x) dx</span>.",
            "Homogeneous: <span class=\"math\"><span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">dx</span></span> = f(y/x) ⇒</span> substitute <span class=\"math\">y = vx</span>.",
            "<strong>Linear DE (highest frequency):</strong> <span class=\"math\"><span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">dx</span></span> + P(x)y = Q(x) ⇒ IF = e<sup>∫ P dx</sup></span>, solution <span class=\"math\">y· IF = ∫ Q· IF dx + C</span>."
          ]
        }
      ],
      "guardrail": "",
      "accuracyCheck": "<span class=\"math\"><span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">dx</span></span> + sin(<span class=\"frac\"><span class=\"num\">dy</span><span class=\"den\">dx</span></span>) = x</span> has <strong>order 1</strong>, <strong>degree NOT defined</strong> (not polynomial in <span class=\"math\">y'</span>!)."
    },
    {
      "subject": "Mathematics",
      "unit": 10,
      "title": "Co-ordinate Geometry",
      "meta": "Handbook M17–M19 p. 424–456 · Tier A · 14.8% comb.",
      "handbookId": "M17",
      "startPage": 424,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Straight Lines:</strong> <span class=\"math\">m = <span class=\"frac\"><span class=\"num\">y<sub>2</sub>-y<sub>1</sub></span><span class=\"den\">x<sub>2</sub>-x<sub>1</sub></span></span></span>; angle <span class=\"math\">tanθ = |<span class=\"frac\"><span class=\"num\">m<sub>1</sub>-m<sub>2</sub></span><span class=\"den\">1+m<sub>1</sub> m<sub>2</sub></span></span>|</span>; point-to-line <span class=\"math\">d = <span class=\"frac\"><span class=\"num\">|ax<sub>1</sub>+by<sub>1</sub>+c|</span><span class=\"den\">√(a<sup>2</sup>+b<sup>2</sup>)</span></span></span>; parallel lines <span class=\"math\">d = <span class=\"frac\"><span class=\"num\">|c<sub>1</sub>-c<sub>2</sub>|</span><span class=\"den\">√(a<sup>2</sup>+b<sup>2</sup>)</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Circle:</strong> <span class=\"math\">(x-h)<sup>2</sup> + (y-k)<sup>2</sup> = r<sup>2</sup></span>; general <span class=\"math\">x<sup>2</sup>+y<sup>2</sup>+2gx+2fy+c=0</span>, center <span class=\"math\">(-g,-f)</span>, <span class=\"math\">r = √(g<sup>2</sup>+f<sup>2</sup>-c)</span>. Line touches circle <span class=\"math\">⇔</span> perpendicular distance from center <span class=\"math\">= r</span>.",
          "sub": []
        },
        {
          "html": "<strong>Conics (Standard Forms):</strong>",
          "sub": [
            "<strong>Parabola</strong> <span class=\"math\">y<sup>2</sup> = 4ax</span>: focus <span class=\"math\">(a,0)</span>, directrix <span class=\"math\">x=-a</span>, LR <span class=\"math\">=4a</span>, param <span class=\"math\">(at<sup>2</sup>, 2at)</span>.",
            "<strong>Ellipse</strong> <span class=\"math\"><span class=\"frac\"><span class=\"num\">x<sup>2</sup></span><span class=\"den\">a<sup>2</sup></span></span>+<span class=\"frac\"><span class=\"num\">y<sup>2</sup></span><span class=\"den\">b<sup>2</sup></span></span>=1</span> (<span class=\"math\">a>b</span>): <span class=\"math\">b<sup>2</sup> = a<sup>2</sup>(1-e<sup>2</sup>)</span>, foci <span class=\"math\">(± ae, 0)</span>, directrices <span class=\"math\">x = ± a/e</span>, LR <span class=\"math\">=<span class=\"frac\"><span class=\"num\">2b<sup>2</sup></span><span class=\"den\">a</span></span></span>, focal sum <span class=\"math\">PS + PS' = 2a</span>.",
            "<strong>Hyperbola</strong> <span class=\"math\"><span class=\"frac\"><span class=\"num\">x<sup>2</sup></span><span class=\"den\">a<sup>2</sup></span></span>-<span class=\"frac\"><span class=\"num\">y<sup>2</sup></span><span class=\"den\">b<sup>2</sup></span></span>=1</span>: <span class=\"math\">b<sup>2</sup> = a<sup>2</sup>(e<sup>2</sup>-1)</span>, foci <span class=\"math\">(± ae, 0)</span>, LR <span class=\"math\">=<span class=\"frac\"><span class=\"num\">2b<sup>2</sup></span><span class=\"den\">a</span></span></span>, <span class=\"math\">|PS - PS'| = 2a</span>, eccentricity relation <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">e<sup>2</sup></span></span> + <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">e'<sup>2</sup></span></span> = 1</span> (conjugate pair)."
          ]
        }
      ],
      "guardrail": "<em>Skip translation of axes and removed advanced tangent/normal condition families</em>.",
      "accuracyCheck": "For parallel line distance <span class=\"math\"><span class=\"frac\"><span class=\"num\">|c<sub>1</sub>-c<sub>2</sub>|</span><span class=\"den\">√(a<sup>2</sup>+b<sup>2</sup>)</span></span></span>, make coefficients of <span class=\"math\">x</span> and <span class=\"math\">y</span> <strong>identical</strong> in both equations first!"
    },
    {
      "subject": "Mathematics",
      "unit": 11,
      "title": "Three Dimensional Geometry",
      "meta": "Handbook M21 p. 466–474 · Tier A · 7.2% #1 Math!",
      "handbookId": "M21",
      "startPage": 466,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Direction Cosines:</strong> <span class=\"math\">l<sup>2</sup> + m<sup>2</sup> + n<sup>2</sup> = 1</span>; angle between lines <span class=\"math\">cosθ = <span class=\"frac\"><span class=\"num\">|<span class=\"vec\">b</span><sub>1</sub>·<span class=\"vec\">b</span><sub>2</sub>|</span><span class=\"den\">|<span class=\"vec\">b</span><sub>1</sub>||<span class=\"vec\">b</span><sub>2</sub>|</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Line:</strong> <span class=\"math\"><span class=\"vec\">r</span> = <span class=\"vec\">a</span> + λ<span class=\"vec\">b</span> ⇔ <span class=\"frac\"><span class=\"num\">x-x<sub>1</sub></span><span class=\"den\">a</span></span> = <span class=\"frac\"><span class=\"num\">y-y<sub>1</sub></span><span class=\"den\">b</span></span> = <span class=\"frac\"><span class=\"num\">z-z<sub>1</sub></span><span class=\"den\">c</span></span></span>.",
          "sub": []
        },
        {
          "html": "<strong>Shortest Distance:</strong>",
          "sub": [
            "<strong>Skew lines:</strong> <span class=\"math\">SD = |<span class=\"frac\"><span class=\"num\">(<span class=\"vec\">a</span><sub>2</sub> - <span class=\"vec\">a</span><sub>1</sub>)·(<span class=\"vec\">b</span><sub>1</sub>×<span class=\"vec\">b</span><sub>2</sub>)</span><span class=\"den\">|<span class=\"vec\">b</span><sub>1</sub>×<span class=\"vec\">b</span><sub>2</sub>|</span></span>|</span>.",
            "<strong>Parallel lines:</strong> <span class=\"math\">SD = <span class=\"frac\"><span class=\"num\">|(<span class=\"vec\">a</span><sub>2</sub> - <span class=\"vec\">a</span><sub>1</sub>)×<span class=\"vec\">b</span>|</span><span class=\"den\">|<span class=\"vec\">b</span>|</span></span></span>."
          ]
        },
        {
          "html": "<strong>Foot of Perpendicular / Image of Point <span class=\"math\">P</span> on Line:</strong> Write general point <span class=\"math\">Q(λ)</span> on line, solve <span class=\"math\"><span class=\"vec\">PQ</span>·<span class=\"vec\">b</span> = 0</span>, then image <span class=\"math\">P' = 2Q - P</span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip old plane-equation &amp; coplanar-line forms</em> (focus on points, lines, angle, shortest distance, foot/image!).",
      "accuracyCheck": "Always test if <span class=\"math\"><span class=\"vec\">b</span><sub>1</sub> ∥ <span class=\"vec\">b</span><sub>2</sub></span> <strong>first</strong> — if parallel, <span class=\"math\">|<span class=\"vec\">b</span><sub>1</sub>×<span class=\"vec\">b</span><sub>2</sub>| = 0</span> so you must switch to the parallel-lines SD formula!"
    },
    {
      "subject": "Mathematics",
      "unit": 12,
      "title": "Vector Algebra",
      "meta": "Handbook M20 p. 457–465 · Tier A · 5.1%",
      "handbookId": "M20",
      "startPage": 457,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Products:</strong> <span class=\"math\"><span class=\"vec\">a</span>·<span class=\"vec\">b</span> = |<span class=\"vec\">a</span>||<span class=\"vec\">b</span>|cosθ</span>; projection of <span class=\"math\"><span class=\"vec\">a</span></span> on <span class=\"math\"><span class=\"vec\">b</span></span> <span class=\"math\">= <span class=\"frac\"><span class=\"num\"><span class=\"vec\">a</span>·<span class=\"vec\">b</span></span><span class=\"den\">|<span class=\"vec\">b</span>|</span></span></span>. <span class=\"math\">|<span class=\"vec\">a</span>×<span class=\"vec\">b</span>| = |<span class=\"vec\">a</span>||<span class=\"vec\">b</span>|sinθ</span>.",
          "sub": []
        },
        {
          "html": "<strong>Lagrange Identity:</strong> <span class=\"math\">|<span class=\"vec\">a</span>×<span class=\"vec\">b</span>|<sup>2</sup> + (<span class=\"vec\">a</span>·<span class=\"vec\">b</span>)<sup>2</sup> = |<span class=\"vec\">a</span>|<sup>2</sup>|<span class=\"vec\">b</span>|<sup>2</sup></span>.",
          "sub": []
        },
        {
          "html": "<strong>Areas:</strong> Triangle <span class=\"math\">= <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>|<span class=\"vec\">a</span>×<span class=\"vec\">b</span>|</span>; Parallelogram (sides <span class=\"math\"><span class=\"vec\">a</span>,<span class=\"vec\">b</span></span>) <span class=\"math\">= |<span class=\"vec\">a</span>×<span class=\"vec\">b</span>|</span>; (diagonals <span class=\"math\"><span class=\"vec\">d</span><sub>1</sub>,<span class=\"vec\">d</span><sub>2</sub></span>) <span class=\"math\">= <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span>|<span class=\"vec\">d</span><sub>1</sub>×<span class=\"vec\">d</span><sub>2</sub>|</span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip scalar triple product <span class=\"math\">[<span class=\"vec\">a</span> <span class=\"vec\">b</span> <span class=\"vec\">c</span>]</span> and vector triple product <span class=\"math\"><span class=\"vec\">a</span>×(<span class=\"vec\">b</span>×<span class=\"vec\">c</span>)</span></em>.",
      "accuracyCheck": "Projection of <span class=\"math\"><span class=\"vec\">a</span></span> <strong>on</strong> <span class=\"math\"><span class=\"vec\">b</span></span> divides by <span class=\"math\">|<span class=\"vec\">b</span>|</span>, NOT <span class=\"math\">|<span class=\"vec\">a</span>|</span>. Area with <strong>diagonals</strong> includes the factor <span class=\"math\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span></span>."
    },
    {
      "subject": "Mathematics",
      "unit": 13,
      "title": "Statistics and Probability",
      "meta": "Handbook M9 p. 369–373 · Tier A · 6.8% comb.",
      "handbookId": "M9",
      "startPage": 369,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Statistics:</strong> <span class=\"math\"><span class=\"overline\">x</span> = <span class=\"frac\"><span class=\"num\">∑ f<sub>i</sub> x<sub>i</sub></span><span class=\"den\">N</span></span></span>; Variance <span class=\"math\">σ<sup>2</sup> = <span class=\"frac\"><span class=\"num\">∑ f<sub>i</sub> x<sub>i</sub><sup>2</sup></span><span class=\"den\">N</span></span> - <span class=\"overline\">x</span><sup>2</sup></span>; <span class=\"math\">SD = √(σ<sup>2</sup>)</span>. Under linear scaling <span class=\"math\">y = ax + b</span>: <span class=\"math\"><span class=\"overline\">y</span> = a<span class=\"overline\">x</span> + b</span>, <span class=\"math\">sigma<sub>y</sub><sup>2</sup> = a<sup>2</sup>sigma<sub>x</sub><sup>2</sup></span> (shift <span class=\"math\">b</span> does <strong>not</strong> affect variance!).",
          "sub": []
        },
        {
          "html": "<strong>Probability:</strong> <span class=\"math\">P(A∪ B) = P(A) + P(B) - P(A∩ B)</span>; Conditional <span class=\"math\">P(A|B) = <span class=\"frac\"><span class=\"num\">P(A∩ B)</span><span class=\"den\">P(B)</span></span></span>; Independent iff <span class=\"math\">P(A∩ B) = P(A)P(B)</span>.",
          "sub": []
        },
        {
          "html": "<strong>Bayes' Theorem:</strong> <span class=\"math\">P(E<sub>k</sub>|A) = <span class=\"frac\"><span class=\"num\">P(E<sub>k</sub>)P(A|E<sub>k</sub>)</span><span class=\"den\">∑<sub>i</sub> P(E<sub>i</sub>)P(A|E<sub>i</sub>)</span></span></span>.",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Mathematical Reasoning, Bernoulli trials &amp; Binomial distribution</em>.",
      "accuracyCheck": "Mean deviation about median is <strong>minimum</strong> among all central values; variance is invariant under shifting origin (<span class=\"math\">+b</span>) and scales by <strong><span class=\"math\">a<sup>2</sup></span></strong> (NOT <span class=\"math\">|a|</span>)."
    },
    {
      "subject": "Mathematics",
      "unit": 14,
      "title": "Trigonometry (incl. Inverse Trig)",
      "meta": "Handbook M2 p. 332–337 · Tier A · 4.6% comb.",
      "handbookId": "M2",
      "startPage": 332,
      "gapFilled": false,
      "bullets": [
        {
          "html": "<strong>Key Identities:</strong> <span class=\"math\">sin 2θ = 2sinθcosθ = <span class=\"frac\"><span class=\"num\">2tanθ</span><span class=\"den\">1+tan<sup>2</sup>θ</span></span></span>; <span class=\"math\">cos 2θ = 1-2sin<sup>2</sup>θ = 2cos<sup>2</sup>θ-1</span>; <span class=\"math\">acosθ + bsinθ ∈ [-√(a<sup>2</sup>+b<sup>2</sup>), √(a<sup>2</sup>+b<sup>2</sup>)]</span>.",
          "sub": []
        },
        {
          "html": "<strong>Product–Sum:</strong> <span class=\"math\">2sin Acos B = sin(A+B)+sin(A-B)</span>; <span class=\"math\">2cos Acos B = cos(A+B)+cos(A-B)</span>.",
          "sub": []
        },
        {
          "html": "<strong>ITF Principal Ranges:</strong> <span class=\"math\">sin<sup>-1</sup>x, tan<sup>-1</sup>x, csc<sup>-1</sup>x ∈ [-<span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span>, <span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span>]</span> <em>(open for <span class=\"math\">tan<sup>-1</sup></span>, excl. <span class=\"math\">0</span> for <span class=\"math\">csc<sup>-1</sup></span>)</em>; <span class=\"math\">cos<sup>-1</sup>x, cot<sup>-1</sup>x, sec<sup>-1</sup>x ∈ [0, π]</span> <em>(open for <span class=\"math\">cot<sup>-1</sup></span>, excl. <span class=\"math\"><span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span></span> for <span class=\"math\">sec<sup>-1</sup></span>)</em>.",
          "sub": []
        },
        {
          "html": "<strong>Complementary Identities:</strong> <span class=\"math\">sin<sup>-1</sup>x + cos<sup>-1</sup>x = <span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span></span> (<span class=\"math\">|x|≤ 1</span>); <span class=\"math\">tan<sup>-1</sup>x + cot<sup>-1</sup>x = <span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span></span> (<span class=\"math\">xinℝ</span>).",
          "sub": []
        }
      ],
      "guardrail": "<em>Skip Heights &amp; Distances and Solution/Properties of Triangles (SOT)</em>.",
      "accuracyCheck": "<span class=\"math\">sin<sup>-1</sup>(sin x) = x</span> <strong>only</strong> for <span class=\"math\">x ∈ [-<span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span>, <span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">2</span></span>]</span>! (e.g., <span class=\"math\">sin<sup>-1</sup>(sin<span class=\"frac\"><span class=\"num\">2π</span><span class=\"den\">3</span></span>) = <span class=\"frac\"><span class=\"num\">π</span><span class=\"den\">3</span></span></span>, NOT <span class=\"math\"><span class=\"frac\"><span class=\"num\">2π</span><span class=\"den\">3</span></span></span>!)"
    }
  ]
};
