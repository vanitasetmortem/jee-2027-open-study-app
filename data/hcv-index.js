/* H. C. Verma — Concepts of Physics (Vol 1 & Vol 2)
   Master 47-Chapter Index for the HCV Theory Tab (offline PWA, lazy-loaded per chapter).
   Source: Original Drive PDFs (Vol 1: 471 PDF pp. / 456 book pp.; Vol 2: 480 PDF pp. / 459 printed book pp.).
   Syllabus tags verified against assets/nta_syllabus_2027.pdf (Official NTA JEE Main 2027 Paper 1 Syllabus).
*/
window.JEE_HCV_INDEX = {
  meta: {
    title: "H. C. Verma — Complete Theory Notes",
    sourceFolder: "https://drive.google.com/drive/folders/1laWM-ertLPpXqixwgTkixmQQg-htjUdJ",
    vol1File: "concepts_of_physics_by_h.c._verma_volume_1.pdf",
    vol1PdfPages: 471,
    vol1BookPages: 456,
    vol2File: "HC Verma vol 2.pdf",
    vol2PdfPages: 480,
    vol2BookPages: 459,
    totalChapters: 47,
    completedChapters: 2,
    lastUpdated: "2026-12-29",
    syllabusSource: "Official NTA JEE Main 2027 Paper 1 Syllabus (assets/nta_syllabus_2027.pdf)"
  },
  chapters: [
    // ==================== VOLUME 1 (Ch 1–22) ====================
    {
      ch: 1, id: "ch01", vol: 1, title: "Introduction to Physics",
      bookStart: 1, bookEnd: 11, bookPages: 11, pdfStart: 11, pdfEnd: 21, sectionsCount: 8,
      ntaUnit: "Unit 1: Units and Measurements", ntaTag: "PARTIAL", hbIds: ["P1"],
      encodedText: false, status: "done", file: "data/hcv/ch01.json",
      keywords: "physics nature units si base derived cgpm 2019 definitions prefixes metre second kilogram ampere kelvin mole candela dimensions homogeneity conversion simple pendulum order of magnitude dust particles aryabhat kanadi feynman"
    },
    {
      ch: 2, id: "ch02", vol: 1, title: "Physics and Mathematics",
      bookStart: 12, bookEnd: 30, bookPages: 19, pdfStart: 22, pdfEnd: 40, sectionsCount: 14,
      ntaUnit: "Unit 1 & Math Toolkit (Errors / Sig Figs / Vectors / Calculus)", ntaTag: "PARTIAL", hbIds: ["P1", "P2"],
      encodedText: false, status: "done", file: "data/hcv/ch02.json",
      keywords: "vectors dot cross product resolution differentiation maxima minima integration significant figures rounding errors propagation standard deviation riemann sum"
    },
    {
      ch: 3, id: "ch03", vol: 1, title: "Rest and Motion : Kinematics",
      bookStart: 31, bookEnd: 55, bookPages: 25, pdfStart: 41, pdfEnd: 65, sectionsCount: 9,
      ntaUnit: "Unit 2: Kinematics", ntaTag: "IN", hbIds: ["P2"],
      encodedText: false, status: "pending", file: "data/hcv/ch03.json",
      keywords: "kinematics displacement velocity acceleration graphs equations of motion projectile motion frame of reference relative velocity river boat rain"
    },
    {
      ch: 4, id: "ch04", vol: 1, title: "The Forces",
      bookStart: 56, bookEnd: 63, bookPages: 8, pdfStart: 66, pdfEnd: 73, sectionsCount: 6,
      ntaUnit: "Unit 3: Laws of Motion", ntaTag: "PARTIAL", hbIds: ["P3"],
      encodedText: false, status: "pending", file: "data/hcv/ch04.json",
      keywords: "fundamental forces gravitational electromagnetic nuclear weak scope classical physics"
    },
    {
      ch: 5, id: "ch05", vol: 1, title: "Newton’s Laws of Motion",
      bookStart: 64, bookEnd: 84, bookPages: 21, pdfStart: 74, pdfEnd: 94, sectionsCount: 7,
      ntaUnit: "Unit 3: Laws of Motion", ntaTag: "IN", hbIds: ["P3"],
      encodedText: false, status: "pending", file: "data/hcv/ch05.json",
      keywords: "newton laws inertia fbd tension normal pulley wedge constraint pseudo force non-inertial frame"
    },
    {
      ch: 6, id: "ch06", vol: 1, title: "Friction",
      bookStart: 85, bookEnd: 100, bookPages: 16, pdfStart: 95, pdfEnd: 110, sectionsCount: 6,
      ntaUnit: "Unit 3: Laws of Motion", ntaTag: "IN", hbIds: ["P3"],
      encodedText: false, status: "pending", file: "data/hcv/ch06.json",
      keywords: "static kinetic friction angle of repose two block rolling friction contact force"
    },
    {
      ch: 7, id: "ch07", vol: 1, title: "Circular Motion",
      bookStart: 101, bookEnd: 117, bookPages: 17, pdfStart: 111, pdfEnd: 127, sectionsCount: 7,
      ntaUnit: "Unit 2 & Unit 3: Kinematics / Laws of Motion", ntaTag: "IN", hbIds: ["P2", "P3"],
      encodedText: false, status: "pending", file: "data/hcv/ch07.json",
      keywords: "angular velocity acceleration centripetal tangential banking road centrifugal earth rotation"
    },
    {
      ch: 8, id: "ch08", vol: 1, title: "Work and Energy",
      bookStart: 118, bookEnd: 138, bookPages: 21, pdfStart: 128, pdfEnd: 148, sectionsCount: 11,
      ntaUnit: "Unit 4: Work, Energy and Power", ntaTag: "IN", hbIds: ["P4"],
      encodedText: false, status: "pending", file: "data/hcv/ch08.json",
      keywords: "work energy theorem kinetic potential conservative non-conservative spring power equilibrium vertical circle"
    },
    {
      ch: 9, id: "ch09", vol: 1, title: "Centre of Mass, Linear Momentum, Collision",
      bookStart: 139, bookEnd: 165, bookPages: 27, pdfStart: 149, pdfEnd: 175, sectionsCount: 11,
      ntaUnit: "Unit 4 & Unit 5: Work-Energy / Rotational Motion", ntaTag: "PARTIAL", hbIds: ["P5"],
      encodedText: false, status: "pending", file: "data/hcv/ch09.json",
      keywords: "centre of mass momentum conservation impulse rocket variable mass elastic inelastic collision restitution"
    },
    {
      ch: 10, id: "ch10", vol: 1, title: "Rotational Mechanics",
      bookStart: 166, bookEnd: 202, bookPages: 37, pdfStart: 176, pdfEnd: 212, sectionsCount: 20,
      ntaUnit: "Unit 5: Rotational Motion", ntaTag: "IN", hbIds: ["P6"],
      encodedText: false, status: "pending", file: "data/hcv/ch10.json",
      keywords: "torque moment of inertia parallel perpendicular axis angular momentum equilibrium rolling toppling cyclist icr"
    },
    {
      ch: 11, id: "ch11", vol: 1, title: "Gravitation",
      bookStart: 203, bookEnd: 228, bookPages: 26, pdfStart: 213, pdfEnd: 238, sectionsCount: 17,
      ntaUnit: "Unit 6: Gravitation", ntaTag: "IN", hbIds: ["P7"],
      encodedText: false, status: "pending", file: "data/hcv/ch11.json",
      keywords: "gravitation potential field shell sphere acceleration gravity altitude depth kepler escape orbital satellite"
    },
    {
      ch: 12, id: "ch12", vol: 1, title: "Simple Harmonic Motion",
      bookStart: 229, bookEnd: 257, bookPages: 29, pdfStart: 239, pdfEnd: 267, sectionsCount: 13,
      ntaUnit: "Unit 10: Oscillations and Waves", ntaTag: "PARTIAL", hbIds: ["P12"],
      encodedText: false, status: "pending", file: "data/hcv/ch12.json",
      keywords: "shm phase energy spring pendulum physical torsional composition lissajous damped forced resonance"
    },
    {
      ch: 13, id: "ch13", vol: 1, title: "Fluid Mechanics",
      bookStart: 258, bookEnd: 276, bookPages: 19, pdfStart: 268, pdfEnd: 286, sectionsCount: 12,
      ntaUnit: "Unit 7: Properties of Solids and Liquids", ntaTag: "IN", hbIds: ["P9"],
      encodedText: false, status: "pending", file: "data/hcv/ch13.json",
      keywords: "fluid pressure pascal barometer archimedes buoyancy accelerating fluid continuity bernoulli venturi efflux"
    },
    {
      ch: 14, id: "ch14", vol: 1, title: "Some Mechanical Properties of Matter",
      bookStart: 277, bookEnd: 302, bookPages: 26, pdfStart: 287, pdfEnd: 312, sectionsCount: 20,
      ntaUnit: "Unit 7: Properties of Solids and Liquids", ntaTag: "IN", hbIds: ["P8", "P9"],
      encodedText: false, status: "pending", file: "data/hcv/ch14.json",
      keywords: "elasticity stress strain hooke young bulk shear surface tension energy excess pressure capillary viscosity poiseuille stokes terminal velocity reynolds"
    },
    {
      ch: 15, id: "ch15", vol: 1, title: "Wave Motion and Waves on a String",
      bookStart: 303, bookEnd: 328, bookPages: 26, pdfStart: 313, pdfEnd: 338, sectionsCount: 15,
      ntaUnit: "Unit 10: Oscillations and Waves", ntaTag: "IN", hbIds: ["P13"],
      encodedText: false, status: "pending", file: "data/hcv/ch15.json",
      keywords: "wave string speed intensity superposition interference standing waves normal modes harmonics reflection transmission"
    },
    {
      ch: 16, id: "ch16", vol: 1, title: "Sound Waves",
      bookStart: 329, bookEnd: 359, bookPages: 31, pdfStart: 339, pdfEnd: 369, sectionsCount: 16,
      ntaUnit: "Unit 10: Oscillations and Waves", ntaTag: "PARTIAL", hbIds: ["P13"],
      encodedText: false, status: "pending", file: "data/hcv/ch16.json",
      keywords: "sound newton laplace intensity decibel interference beats organ pipe resonance tube doppler"
    },
    {
      ch: 17, id: "ch17", vol: 1, title: "Light Waves",
      bookStart: 360, bookEnd: 384, bookPages: 25, pdfStart: 370, pdfEnd: 394, sectionsCount: 16,
      ntaUnit: "Unit 16: Optics (Wave Optics)", ntaTag: "PARTIAL", hbIds: ["P22"],
      encodedText: false, status: "pending", file: "data/hcv/ch17.json",
      keywords: "huygens ydse optical path thin film biprism coherence diffraction single slit circular aperture rayleigh scattering polarization brewster malus"
    },
    {
      ch: 18, id: "ch18", vol: 1, title: "Geometrical Optics",
      bookStart: 385, bookEnd: 418, bookPages: 34, pdfStart: 395, pdfEnd: 428, sectionsCount: 17,
      ntaUnit: "Unit 16: Optics (Ray Optics)", ntaTag: "PARTIAL", hbIds: ["P21"],
      encodedText: false, status: "pending", file: "data/hcv/ch18.json",
      keywords: "mirror refraction snell critical angle tir prism spherical surface lens maker thin lens magnification power combination aberration"
    },
    {
      ch: 19, id: "ch19", vol: 1, title: "Optical Instruments",
      bookStart: 419, bookEnd: 433, bookPages: 15, pdfStart: 429, pdfEnd: 443, sectionsCount: 7,
      ntaUnit: "Unit 16: Optics (Instruments)", ntaTag: "PARTIAL", hbIds: ["P21"],
      encodedText: false, status: "pending", file: "data/hcv/ch19.json",
      keywords: "eye microscope simple compound telescope refracting reflecting magnifying power resolving power defects vision"
    },
    {
      ch: 20, id: "ch20", vol: 1, title: "Dispersion and Spectra",
      bookStart: 434, bookEnd: 443, bookPages: 10, pdfStart: 444, pdfEnd: 453, sectionsCount: 8,
      ntaUnit: "Unit 15 / 16 (Mostly outside 2027)", ntaTag: "PARTIAL", hbIds: ["P21", "P20"],
      encodedText: false, status: "pending", file: "data/hcv/ch20.json",
      keywords: "dispersion dispersive power prism achromatic spectra rainbow spectrometer"
    },
    {
      ch: 21, id: "ch21", vol: 1, title: "Speed of Light",
      bookStart: 444, bookEnd: 448, bookPages: 5, pdfStart: 454, pdfEnd: 458, sectionsCount: 4,
      ntaUnit: "Outside NTA 2027 Core", ntaTag: "OUT", hbIds: ["P20"],
      encodedText: false, status: "pending", file: "data/hcv/ch21.json",
      keywords: "speed of light fizeau foucault roemer michelson historical"
    },
    {
      ch: 22, id: "ch22", vol: 1, title: "Photometry",
      bookStart: 449, bookEnd: 456, bookPages: 8, pdfStart: 459, pdfEnd: 466, sectionsCount: 9,
      ntaUnit: "Outside NTA 2027 Core", ntaTag: "OUT", hbIds: [],
      encodedText: false, status: "pending", file: "data/hcv/ch22.json",
      keywords: "photometry radiant luminous flux lumen candela lux illuminance lambert"
    },
    // ==================== VOLUME 2 (Ch 23–47) ====================
    {
      ch: 23, id: "ch23", vol: 2, title: "Heat and Temperature",
      bookStart: 1, bookEnd: 14, bookPages: 14, pdfStart: 16, pdfEnd: 29, sectionsCount: 10,
      ntaUnit: "Unit 7 & Unit 8: Thermal / Thermodynamics", ntaTag: "IN", hbIds: ["P10"],
      encodedText: true, status: "pending", file: "data/hcv/ch23.json",
      keywords: "zeroth law temperature thermometer ideal gas scale thermal expansion linear area volume anomalous water"
    },
    {
      ch: 24, id: "ch24", vol: 2, title: "Kinetic Theory of Gases",
      bookStart: 15, bookEnd: 38, bookPages: 24, pdfStart: 30, pdfEnd: 53, sectionsCount: 19,
      ntaUnit: "Unit 9: Kinetic Theory of Gases", ntaTag: "PARTIAL", hbIds: ["P11"],
      encodedText: false, status: "pending", file: "data/hcv/ch24.json",
      keywords: "ktg ideal gas pressure rms average most probable maxwell dalton graham real gas van der waals phase vapour humidity"
    },
    {
      ch: 25, id: "ch25", vol: 2, title: "Calorimetry",
      bookStart: 39, bookEnd: 48, bookPages: 10, pdfStart: 54, pdfEnd: 63, sectionsCount: 9,
      ntaUnit: "Unit 7: Properties of Solids and Liquids", ntaTag: "IN", hbIds: ["P10"],
      encodedText: false, status: "pending", file: "data/hcv/ch25.json",
      keywords: "calorimetry specific heat latent heat water equivalent phase change mechanical equivalent joule"
    },
    {
      ch: 26, id: "ch26", vol: 2, title: "Laws of Thermodynamics",
      bookStart: 49, bookEnd: 64, bookPages: 16, pdfStart: 64, pdfEnd: 79, sectionsCount: 7,
      ntaUnit: "Unit 8: Thermodynamics", ntaTag: "PARTIAL", hbIds: ["P11"],
      encodedText: false, status: "pending", file: "data/hcv/ch26.json",
      keywords: "first law internal energy work indicator diagram reversible irreversible second law entropy carnot heat engine"
    },
    {
      ch: 27, id: "ch27", vol: 2, title: "Specific Heat Capacities of Gases",
      bookStart: 65, bookEnd: 80, bookPages: 16, pdfStart: 80, pdfEnd: 95, sectionsCount: 8,
      ntaUnit: "Unit 8 & Unit 9: Thermodynamics / KTG", ntaTag: "IN", hbIds: ["P11"],
      encodedText: false, status: "pending", file: "data/hcv/ch27.json",
      keywords: "cp cv mayer relation isothermal adiabatic polytropic equipartition degrees of freedom gamma mixture"
    },
    {
      ch: 28, id: "ch28", vol: 2, title: "Heat Transfer",
      bookStart: 81, bookEnd: 103, bookPages: 23, pdfStart: 96, pdfEnd: 118, sectionsCount: 12,
      ntaUnit: "Unit 7: Properties of Solids and Liquids", ntaTag: "PARTIAL", hbIds: ["P10"],
      encodedText: false, status: "pending", file: "data/hcv/ch28.json",
      keywords: "conduction series parallel thermal resistance convection radiation kirchhoff stefan boltzmann wien newton cooling"
    },
    {
      ch: 29, id: "ch29", vol: 2, title: "Electric Field and Potential",
      bookStart: 104, bookEnd: 126, bookPages: 23, pdfStart: 119, pdfEnd: 141, sectionsCount: 13,
      ntaUnit: "Unit 11: Electrostatics", ntaTag: "IN", hbIds: ["P14"],
      encodedText: false, status: "pending", file: "data/hcv/ch29.json",
      keywords: "charge coulomb electric field potential potential energy dipole torque equipotential lines of force"
    },
    {
      ch: 30, id: "ch30", vol: 2, title: "Gauss’s Law",
      bookStart: 127, bookEnd: 143, bookPages: 17, pdfStart: 142, pdfEnd: 158, sectionsCount: 6,
      ntaUnit: "Unit 11: Electrostatics", ntaTag: "IN", hbIds: ["P14"],
      encodedText: true, status: "pending", file: "data/hcv/ch30.json",
      keywords: "flux solid angle gauss law conductor cavity wire plane sheet sphere shell"
    },
    {
      ch: 31, id: "ch31", vol: 2, title: "Capacitors",
      bookStart: 144, bookEnd: 171, bookPages: 28, pdfStart: 159, pdfEnd: 186, sectionsCount: 12,
      ntaUnit: "Unit 11: Electrostatics", ntaTag: "IN", hbIds: ["P15"],
      encodedText: false, status: "pending", file: "data/hcv/ch31.json",
      keywords: "capacitor parallel plate spherical cylindrical series parallel energy dielectric polarization corona"
    },
    {
      ch: 32, id: "ch32", vol: 2, title: "Electric Current in Conductors",
      bookStart: 172, bookEnd: 205, bookPages: 34, pdfStart: 187, pdfEnd: 220, sectionsCount: 14,
      ntaUnit: "Unit 12: Current Electricity", ntaTag: "PARTIAL", hbIds: ["P16"],
      encodedText: false, status: "pending", file: "data/hcv/ch32.json",
      keywords: "current density drift velocity ohm resistivity temperature resistors cells emf kirchhoff wheatstone meter bridge potentiometer ammeter voltmeter rc circuit"
    },
    {
      ch: 33, id: "ch33", vol: 2, title: "Thermal and Chemical Effects of Electric Current",
      bookStart: 206, bookEnd: 220, bookPages: 15, pdfStart: 221, pdfEnd: 235, sectionsCount: 12,
      ntaUnit: "Unit 12 (Joule heating IN; rest OUT)", ntaTag: "PARTIAL", hbIds: ["P16"],
      encodedText: false, status: "pending", file: "data/hcv/ch33.json",
      keywords: "joule heating power thermoelectric seebeck peltier thomson electrolysis faraday cells"
    },
    {
      ch: 34, id: "ch34", vol: 2, title: "Magnetic Field",
      bookStart: 221, bookEnd: 236, bookPages: 16, pdfStart: 236, pdfEnd: 251, sectionsCount: 6,
      ntaUnit: "Unit 13: Magnetic Effects of Current", ntaTag: "PARTIAL", hbIds: ["P17"],
      encodedText: false, status: "pending", file: "data/hcv/ch34.json",
      keywords: "lorentz force charged particle circular helical path cyclotron conductor wire torque current loop dipole"
    },
    {
      ch: 35, id: "ch35", vol: 2, title: "Magnetic Field due to a Current",
      bookStart: 237, bookEnd: 254, bookPages: 18, pdfStart: 252, pdfEnd: 269, sectionsCount: 8,
      ntaUnit: "Unit 13: Magnetic Effects of Current", ntaTag: "IN", hbIds: ["P17"],
      encodedText: true, status: "pending", file: "data/hcv/ch35.json",
      keywords: "biot savart straight wire circular loop parallel wires ampere definition ampere law solenoid toroid"
    },
    {
      ch: 36, id: "ch36", vol: 2, title: "Permanent Magnets",
      bookStart: 255, bookEnd: 278, bookPages: 24, pdfStart: 270, pdfEnd: 293, sectionsCount: 15,
      ntaUnit: "Unit 13: Magnetism", ntaTag: "PARTIAL", hbIds: ["P17"],
      encodedText: false, status: "pending", file: "data/hcv/ch36.json",
      keywords: "bar magnet dipole field axial equatorial torque earth magnetism deflection vibration magnetometer tangent galvanometer"
    },
    {
      ch: 37, id: "ch37", vol: 2, title: "Magnetic Properties of Matter",
      bookStart: 279, bookEnd: 287, bookPages: 9, pdfStart: 294, pdfEnd: 302, sectionsCount: 9,
      ntaUnit: "Unit 13: Magnetism", ntaTag: "PARTIAL", hbIds: ["P17"],
      encodedText: false, status: "pending", file: "data/hcv/ch37.json",
      keywords: "magnetization intensity susceptibility permeability dia para ferro curie law hysteresis"
    },
    {
      ch: 38, id: "ch38", vol: 2, title: "Electromagnetic Induction",
      bookStart: 288, bookEnd: 315, bookPages: 28, pdfStart: 303, pdfEnd: 330, sectionsCount: 9,
      ntaUnit: "Unit 14: EMI and AC", ntaTag: "IN", hbIds: ["P18"],
      encodedText: false, status: "pending", file: "data/hcv/ch38.json",
      keywords: "faraday lenz motional emf induced electric field eddy current self mutual inductance lr circuit energy density"
    },
    {
      ch: 39, id: "ch39", vol: 2, title: "Alternating Current",
      bookStart: 316, bookEnd: 331, bookPages: 16, pdfStart: 331, pdfEnd: 346, sectionsCount: 12,
      ntaUnit: "Unit 14: EMI and AC", ntaTag: "IN", hbIds: ["P19"],
      encodedText: false, status: "pending", file: "data/hcv/ch39.json",
      keywords: "ac rms peak phasor reactance impedance lcr series resonance power factor wattless choke dynamo motor transformer"
    },
    {
      ch: 40, id: "ch40", vol: 2, title: "Electromagnetic Waves",
      bookStart: 332, bookEnd: 340, bookPages: 9, pdfStart: 347, pdfEnd: 355, sectionsCount: 7,
      ntaUnit: "Unit 15: Electromagnetic Waves", ntaTag: "IN", hbIds: ["P20"],
      encodedText: false, status: "pending", file: "data/hcv/ch40.json",
      keywords: "displacement current maxwell equations em waves transverse energy density poynting spectrum"
    },
    {
      ch: 41, id: "ch41", vol: 2, title: "Electric Current through Gases",
      bookStart: 341, bookEnd: 354, bookPages: 14, pdfStart: 356, pdfEnd: 369, sectionsCount: 8,
      ntaUnit: "Outside NTA 2027 Core", ntaTag: "OUT", hbIds: [],
      encodedText: false, status: "pending", file: "data/hcv/ch41.json",
      keywords: "discharge tube cathode rays millikan oil drop thermionic emission diode triode"
    },
    {
      ch: 42, id: "ch42", vol: 2, title: "Photoelectric Effect and Wave–Particle Duality",
      bookStart: 355, bookEnd: 367, bookPages: 13, pdfStart: 370, pdfEnd: 382, sectionsCount: 3,
      ntaUnit: "Unit 17: Dual Nature of Radiation and Matter", ntaTag: "IN", hbIds: ["P23"],
      encodedText: false, status: "pending", file: "data/hcv/ch42.json",
      keywords: "photon photoelectric effect work function stopping potential einstein de broglie wavelength matter waves"
    },
    {
      ch: 43, id: "ch43", vol: 2, title: "Bohr’s Model and Physics of the Atom",
      bookStart: 368, bookEnd: 387, bookPages: 20, pdfStart: 383, pdfEnd: 402, sectionsCount: 9,
      ntaUnit: "Unit 18: Atoms and Nuclei", ntaTag: "PARTIAL", hbIds: ["P24"],
      encodedText: false, status: "pending", file: "data/hcv/ch43.json",
      keywords: "rutherford bohr hydrogen spectrum rydberg series energy levels excitation ionization wave function laser"
    },
    {
      ch: 44, id: "ch44", vol: 2, title: "X-rays",
      bookStart: 388, bookEnd: 396, bookPages: 9, pdfStart: 403, pdfEnd: 411, sectionsCount: 6,
      ntaUnit: "Unit 15 / 18 (Mostly outside 2027)", ntaTag: "OUT", hbIds: ["P24"],
      encodedText: false, status: "pending", file: "data/hcv/ch44.json",
      keywords: "coolidge tube continuous characteristic x-rays cutoff wavelength moseley law bragg diffraction"
    },
    {
      ch: 45, id: "ch45", vol: 2, title: "Semiconductors and Semiconductor Devices",
      bookStart: 397, bookEnd: 421, bookPages: 25, pdfStart: 412, pdfEnd: 436, sectionsCount: 10,
      ntaUnit: "Unit 19: Electronic Devices", ntaTag: "PARTIAL", hbIds: ["P26"],
      encodedText: false, status: "pending", file: "data/hcv/ch45.json",
      keywords: "energy bands intrinsic extrinsic doping pn junction diode rectifier zener led photodiode solar transistor logic gates"
    },
    {
      ch: 46, id: "ch46", vol: 2, title: "The Nucleus",
      bookStart: 422, bookEnd: 445, bookPages: 24, pdfStart: 437, pdfEnd: 460, sectionsCount: 11,
      ntaUnit: "Unit 18: Atoms and Nuclei", ntaTag: "PARTIAL", hbIds: ["P25"],
      encodedText: false, status: "pending", file: "data/hcv/ch46.json",
      keywords: "nucleus size density mass defect binding energy nuclear force radioactivity alpha beta gamma half life fission fusion"
    },
    {
      ch: 47, id: "ch47", vol: 2, title: "The Special Theory of Relativity",
      bookStart: 446, bookEnd: 459, bookPages: 14, pdfStart: 461, pdfEnd: 474, sectionsCount: 7,
      ntaUnit: "Outside NTA 2027 Core", ntaTag: "OUT", hbIds: [],
      encodedText: false, status: "pending", file: "data/hcv/ch47.json",
      keywords: "relativity postulates time dilation length contraction simultaneity relativistic mass energy momentum twin paradox"
    }
  ]
};
