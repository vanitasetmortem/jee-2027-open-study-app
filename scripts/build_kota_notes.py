#!/usr/bin/env python3
"""Build data/kota-handwritten.js from verified IITian Notes Kota PDFs in Drive.

Reads exact Drive IDs & sizes from data/kb/ingestion-manifest.json and real page/OCR
audits (where inspected) from data/kb/extracted-audits.json.
Never fabricates page counts or URLs; excludes promotional 'Click Here for More.pdf'.
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
MANIFEST = REPO / "data" / "kb" / "ingestion-manifest.json"
AUDITS = REPO / "data" / "kb" / "extracted-audits.json"
OUT = REPO / "data" / "kota-handwritten.js"

FOLDERS = {
    "root": "https://drive.google.com/drive/folders/1rMDc47EfvxRH87JjUAullbiLL1ss1UDq",
    "Physics": "https://drive.google.com/drive/folders/1T_pzkxkVapwxLNdt8gpYyaFsKHR3rP8n",
    "Chemistry": "https://drive.google.com/drive/folders/1yZgxawd6OHOnU1Wl21hASg20Rs7stSmU",
    "Mathematics": "https://drive.google.com/drive/folders/1QMcyiJ0DE_aYG4WG5SY03YTayvW5g-RA",
}

# Exact curated mapping: fileId -> (cleanTitle, chapters, status, note)
# status: "active" | "partial" | "adv_only"
CURATED = {
    # Physics (17)
    "1AGlmAC9f866Vaun3JlWbwEUoWZOFl2Wn": ("Errors & Measurements", ["P1", "P27"], "active", "Handwritten Kota class notes on error propagation & instruments"),
    "1mNQFOja24q6qm3Sf2dYdb9g4Kb3CiKXe": ("Kinematics", ["P2"], "active", "1D/2D motion, graphs, projectile & relative velocity"),
    "1bqPT9CiA1eEjp9Va0VbnMylVLbWu2fkH": ("Collisions & Momentum", ["P5"], "active", "Impulse, momentum conservation & 1D/2D collisions"),
    "1jEIrj09XY8isLMf7P76alCCNwask4PxZ": ("Rotational Motion", ["P6"], "active", "MOI, torque, angular momentum & rolling (typo fixed from 'Roataional')"),
    "1NcTMJurRyvH2GigK-rbDbL4A6Pq7EcQP": ("Gravitation", ["P7"], "active", "Kepler laws, potential, field, escape & orbital velocity"),
    "11ruTzd8HvYcgEmk9y4x2OShoBO8FC97B": ("Fluid Mechanics", ["P9"], "active", "Hydrostatics, buoyancy, Bernoulli, viscosity & surface tension"),
    "1EsJ90SyGmgCx-Y7vb4E3dwromVXRnwGx": ("Calorimetry", ["P10"], "active", "Specific heat, latent heat, mixing & phase change"),
    "11y9cU2GIXYYDqjsYPgZz6YdIJ4cVp1pV": ("Kinetic Theory of Gases (KTG)", ["P11"], "active", "RMS/avg speeds, degrees of freedom, equipartition & Cp/Cv"),
    "1-zsfqAS3vM9KaMAUiGkGuUPEGz_NQSQk": ("Waves on a String", ["P13"], "active", "Travelling waves, reflection, superposition & standing waves"),
    "1vpuyqNZaNozW0DOrkJCg5SNlcf2ptsUH": ("Electrostatics", ["P14"], "partial", "Coulomb, Gauss, dipole & potential — skip Van de Graaff in Main 2027"),
    "1FBmhBsg5swmDsQv3900lSAylCsATOXqz": ("Capacitors", ["P15"], "active", "Series/parallel, dielectrics, energy & RC circuits"),
    "1a73V1to7gPNPt_MPQvsP92k9ws1bKoAF": ("Current Electricity", ["P16"], "partial", "Kirchhoff, circuits & bridges — skip potentiometer & colour code in Main 2027"),
    "1l-9ubbdneSc9T-o29QhAJS8CJ4o7CSgx": ("Magnetic Effects of Current (MEC)", ["P17"], "partial", "Biot–Savart, Ampere & Lorentz — skip cyclotron & Earth's magnetism in Main 2027"),
    "1mE9FkGoH4RiODpsUVP8g_9RlDSKpxxs2": ("Electromagnetic Induction (EMI)", ["P18"], "active", "Faraday, Lenz, motional EMF, self/mutual inductance & LR"),
    "16oWNE3l42uZ5JPBXZ5T6Wi9eHdOIlxyh": ("Alternating Current (AC)", ["P19"], "active", "Phasors, LCR impedance, resonance, power & transformers"),
    "1jdqoNZd0DRRvS9_P7xYUUnxXAo3v3e1t": ("Electromagnetic Waves", ["P20"], "active", "Displacement current, Maxwell equations & EM spectrum"),
    "1jMSJLZKBeMVe4VRPAVlq2Cm0dwl0_sNy": ("Wave Optics", ["P22"], "partial", "YDSE, interference, diffraction & polarization — skip resolving power in Main 2027"),
    # Chemistry (26)
    "1yB-Q7c8QrfYQCv28cmJjYix33YMT6eX1": ("Redox & Titration", ["C1"], "active", "n-factor, equivalent concept, balancing & redox titrations"),
    "1vqPvIs1uF6yE6RXW26Qpe9T4sZv96vGY": ("Thermodynamics — Part 1", ["C3"], "active", "First law, work, internal energy, enthalpy & processes"),
    "11RyrTpse-N_qF5wfWxlH-Lcj3syF6IRN": ("Thermodynamics — Part 2", ["C3"], "active", "Second law, entropy, Gibbs energy & spontaneity"),
    "1uOUE3UaPv61r-dvYRGwsZLc0OqzPSTfr": ("Thermochemistry", ["C3"], "active", "Hess's law, enthalpy of formation, combustion & bond energy"),
    "1ppLt_khTep2FD2guXLcXZzVWwJfDO_Ee": ("Chemical Equilibrium", ["C4"], "active", "Kp, Kc, degree of dissociation & Le Chatelier's principle"),
    "1N3gsDdaPlJnhHVS7v81jQS2kllU7lOBl": ("Ionic Equilibrium", ["C5"], "active", "pH, buffers, weak acids/bases, titration curves & Ksp"),
    "1rrp5lJrhU7RNl6DQvTKmh2WTJ9RXTK9L": ("Salt Hydrolysis", ["C5"], "active", "Hydrolysis constant, degree & pH of salt solutions"),
    "1AlD2bR2KtCHwIr8yQ8D8g5kEiLoi3la8": ("Solubility & Ksp", ["C5", "C22"], "active", "Sparingly soluble salts, common-ion effect & precipitation rules"),
    "111WmVBJrPkSEGaovcfX_HPn7mlK4nh-0": ("Liquid Solutions", ["C6"], "active", "Raoult's law, azeotropes, colligative properties & van 't Hoff"),
    "1zWTB4Y6ifOiwywu_S1od0kWFnhKF3m_o": ("Electrochemistry", ["C7"], "active", "Nernst, Kohlrausch, Faraday electrolysis & conductance"),
    "1lftts_K3s7D7H4y-rdW978XiIT1qTs9u": ("Chemical Kinetics", ["C8"], "active", "Rate laws, 0/1st/2nd order, parallel kinetics & Arrhenius"),
    "1gz62mFMz-j6ezFw0xOtts4tE5-coqz9L": ("Chemical Bonding", ["C10"], "active", "VSEPR, hybridization, VBT, dipole moment & Fajan's rule"),
    "1wzZKLGuf4a69mwbJNkvQEquUx4Cb3eNH": ("Weak Forces & MOT", ["C10"], "active", "H-bonding, van der Waals forces & Molecular Orbital Theory"),
    "1RYoCSvE6Xb5ukqQSIWGJHZM5ztaL99qU": ("d-Block Elements", ["C12"], "active", "Transition metals, KMnO4/K2Cr2O7, magnetic moment & trends"),
    "1l6VswjSzRoBc7qmiXwsASMuf1BpLK08R": ("Coordination Compounds", ["C13"], "active", "Werner, VBT, CFT, spectrochemical series & isomerism"),
    "1YUg9YJftt1QwDzWfoh3EXSLhU8EUqK7t": ("General Organic Chemistry — Part 1", ["C15"], "active", "Inductive, resonance, mesomeric & stability foundations"),
    "1bjkLOqyfm2Op4FOJItMLqsZTBsk1ywTt": ("General Organic Chemistry — Part 2", ["C15"], "active", "Hyperconjugation, aromaticity & acid/base strength"),
    "19R7cifWzXzqXEm3y0JTgHdZtjqaoslx4": ("General Organic Chemistry — Part 3", ["C15"], "active", "Tautomerism, SIR/SIP ortho effects & advanced applications"),
    "1D7-dRj9dNOux3ORWP3bjh-KrMhnJoZVd": ("E⁺, Nu⁻, Solvents & Leaving Groups", ["C15", "C17"], "active", "Electrophiles, nucleophilicity vs basicity, polar protic/aprotic solvents"),
    "1seNOjs-3_Gab2FwBcBIF8RR_zcTwEyDT": ("Carbocation & Its Reactions", ["C15", "C16"], "active", "Carbocation stability, 1,2-shifts & ring expansion rearrangements"),
    "1b_ZqLSgtbpUcz4pEIynU5epVEMxY6U6z": ("Electrophilic Addition Reactions (EAR)", ["C16"], "active", "Alkene/alkyne addition, Markovnikov, halonium & stereochemistry"),
    "10p03dUoMaaHn8Yh22WGG8Lq9CEYINSbh": ("SN1, SN2, SNi & SNngp", ["C17"], "active", "Substitution mechanisms, Walden inversion & NGP anchimeric assistance"),
    "1R85MF3wRIsDoOcsMJ9owqQ3_BBCv2Xe5": ("E2 Elimination", ["C17", "C16"], "active", "Anti-periplanar geometry, Zaitsev vs Hofmann & chair conformers"),
    "1Koajd_41VDwt6ZikdIgQPyI7KUjS12Lj": ("Solid State (JEE Adv Only)", ["C10"], "adv_only", "ADV-C1: Removed in Main 2027 — keep for JEE Advanced only"),
    "1mUsMhX1sJ28QeEFPOIvFkyvYrqncgNfm": ("s-Block Elements (JEE Adv Only)", ["C9", "C11"], "adv_only", "ADV-C5: Removed in Main 2027 — keep for JEE Advanced only"),
    "13FAJw-5EhSjdE35AE4WdxmJKP0fZfCCr": ("Metallurgy (JEE Adv Only)", ["C12"], "adv_only", "ADV-C4: Removed in Main 2027 — keep for JEE Advanced only"),
    # Mathematics (19)
    "1xlhacRlLZsHo9nyzon-Jric4PeRKOPL9": ("Relations & Functions", ["M1"], "active", "Domain, range, types of relations/functions, composition & inverse"),
    "11Rmz2gD_Og7nRg2zEt1SBu7Dc-VVESEw": ("Compound Angle, Log & Trig Equations", ["M2", "M1"], "active", "Trigonometric identities, logarithms & general solutions"),
    "18GjtNnulTjEFAoL3dnARoLYJJ7usg5ie": ("Inverse Trigonometric Functions (ITF)", ["M2"], "active", "Principal branches, sawtooth graphs & telescoping sums"),
    "1YJT_V4CBVa4jfuMH2bj0PeLZlao1PhX-": ("Complex Numbers", ["M3"], "partial", "Argand, rotation & unity roots — skip sq root/triangle ineq in Main 2027"),
    "1dnEPy62ZOSrzhFizbRuv_9YdXrs5xwWY": ("Quadratic Equations", ["M4"], "active", "Roots, discriminant, common roots & location of roots"),
    "10_pJGTgYB__nVeYhXGXv1WtS_4_q2Iou": ("Sequences & Series", ["M5"], "partial", "AP, GP, AM–GM — skip special sums/AGP in Main 2027"),
    "119ZA_ndiZCRSjLEMcSNvJfeFpnmdiPph": ("Binomial Theorem", ["M6"], "partial", "General/middle term & remainders — skip heavy coeff proofs in Main 2027"),
    "1NQ_UJShMczra0b56vTrfGGsqpyxuFDNO": ("Permutations & Combinations", ["M7"], "active", "Counting, grouping, distribution, circular & derangements"),
    "1v5AwQcj_P4UO23_2sqsXbxWKFjfbwg8j": ("Determinants", ["M8"], "partial", "Evaluation & linear systems — skip old property drills in Main 2027"),
    "1F5pz-Zgvd_esQ5yhuiTbMBg_JnSMPAgY": ("Probability", ["M9"], "partial", "Conditional & Bayes — skip Bernoulli/Binomial dist in Main 2027"),
    "1CF1zp6TNqP2iUiU9tKb2x45sqhHovXqM": ("Limits, Continuity & Differentiability", ["M10"], "active", "Indeterminate forms, expansions, continuity & differentiability"),
    "1gnRs-i67Lo_9DUTFGCqXRnHDm_Br1iCP": ("Applications of Derivatives (AOD)", ["M12"], "partial", "Monotonicity & extrema — skip Rolle/LMVT & tangent/normal in Main 2027"),
    "1Yg3r0QorHz7WAvDAixNuxJM7_ZsBVoz6": ("Integration (Indefinite & Definite)", ["M13", "M14"], "partial", "Methods, King's rule & Leibniz — skip limit of sum in Main 2027"),
    "1BsDPopsFGsij83tEKZTZV0L9h9C_4LbV": ("Area Under Curves (AUC)", ["M15"], "active", "Curve sketching, bounded areas & x/y-strip shortcuts"),
    "1M2GEVSFF53_1gnSIs2YOdg7dOL6VDs45": ("Differential Equations", ["M16"], "active", "Order/degree, separable, homogeneous, linear IF & exact forms"),
    "1tXFKLJVdIuZ1osW9dLEQ0KTU39fSTJ1j": ("Straight Lines", ["M17"], "partial", "Forms, centres, family & image — skip translation of axes in Main 2027"),
    "1tJpEmbWDHuUdrOra7v9Xg7gPGEWurkcn": ("Circles", ["M18"], "partial", "Standard eqns & intersection — skip removed tangent conditions in Main 2027"),
    "126q9Xc--5RKko3Ar-R7xy-v4_HxwyLT0": ("Conic Sections", ["M19"], "partial", "Parabola, ellipse & hyperbola — skip removed tangent conditions in Main 2027"),
    "1Nj8Bpk_IJd66B2YyXATmLaz-i9bEFpMX": ("Vector Algebra", ["M20"], "partial", "Dot & cross products — skip STP & VTP in Main 2027"),
}


def fmt_size(b):
    if not b:
        return ""
    if b >= 1e9:
        return f"{b/1e9:.2f} GB"
    return f"{b/1e6:.1f} MB"


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))["items"]
    audits = json.loads(AUDITS.read_text(encoding="utf-8"))["files"] if AUDITS.exists() else {}
    by_id = {it["id"]: it for it in manifest}

    items = []
    missing_ids = []
    for fid, (title, chs, status, note) in CURATED.items():
        it = by_id.get(fid)
        if not it:
            missing_ids.append(fid)
            continue
        aud = audits.get(fid) or {}
        items.append({
            "id": fid,
            "title": title,
            "fileName": it["n"],
            "subject": it["sb"],
            "chapters": chs,
            "status": status,
            "sizeBytes": it["sz"],
            "size": fmt_size(it["sz"]),
            "pages": aud.get("pageCount"),
            "isScanned": aud.get("isScannedLikely"),
            "ocrStatus": aud.get("ocrStatus"),
            "note": note,
            "url": f"https://drive.google.com/file/d/{fid}/view",
            "previewUrl": f"https://drive.google.com/file/d/{fid}/preview",
        })

    assert not missing_ids, f"IDs not found in manifest: {missing_ids}"
    by_subj = {s: sum(1 for x in items if x["subject"] == s) for s in ("Physics", "Chemistry", "Mathematics")}
    audited_cnt = sum(1 for x in items if x["pages"] is not None)
    payload = {
        "meta": {
            "source": "Handwritten Notes / IITian Notes Kota (Primary JEE Repository)",
            "total": len(items),
            "bySubject": by_subj,
            "auditedPdfs": audited_cnt,
            "totalMb": round(sum(x["sizeBytes"] for x in items) / 1e6, 1),
            "excluded": ["Click Here for More.pdf (promotional link file)"],
            "folders": FOLDERS,
            "updatedAt": "2027-01-02",
        },
        "items": items,
    }
    OUT.write_text("window.JEE_KOTA_NOTES = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Saved {len(items)} Kota IITian handwritten PDFs ({by_subj}, {audited_cnt} audited, {payload['meta']['totalMb']} MB) -> {OUT}")


if __name__ == "__main__":
    main()
