# JEE Knowledge Base Integration — Ingestion Audit & Manifest Report

> **Integrity & Copyright Rule:** Zero copyrighted full books or raw coaching PDFs are committed to this repository. This repo stores **searchable metadata, source attributions, real PDF/OCR extraction audits, topic/chapter mappings, deduplication registries, a unified PCM Knowledge Graph, syllabus gap analysis, an interconnected Organic Reaction DB, and 100% original app-generated educational content**.

**Generated:** `2027-01-02`  
**App Version:** `v84` ([`sw.js`](sw.js), [`knowledge-base.js`](knowledge-base.js))  
**Repository Baseline Preserved:** All existing 74 chapters (`P1–P27`, `C1–C26`, `M1–M21`), 54 NTA 2027 syllabus units, 98 curated Drive links, 93 study guides, 26 Chemistry Vault chapters (`780` Qs), 7,652 banked questions (`bank/{p,c,m}.json`), 1,010 worked solutions, local IndexedDB test analysis ([`analysis.js`](analysis.js)), offline KaTeX, and Firebase Auth/Firestore sync slots remain intact.

---

## 1. Phase 1 — Exhaustive Source Discovery Summary

| # | Source Collection | Access | Folders | Entries | Size | PDF/OCR Audits | Flags | Notes |
|---:|---|---|---:|---:|---:|---:|---:|---|
| 1 | Primary JEE Repository (`JEE`) | Accessible | 266 | 1,339 | 12.61 GB | 4 | 0 | Enumerated & cross-referenced (0 folder errors) |
| 2 | Cengage (P/C/M + DPPs) | Accessible | 36 | 276 | 8.95 GB | 2 | 0 | Enumerated & cross-referenced (0 folder errors) |
| 3 | DC Pandey (Arihant Physics) | Accessible | 0 | 5 | 0.11 GB | 2 | 0 | 5 volumes (TOC + page counts extracted) |
| 4 | Shashi Bhushan Tiwari (TMH) | Accessible | 0 | 6 | 0.27 GB | 1 | 0 | 6 volumes (Vol I 535p audited) |
| 5 | Narendra Awasthi | Accessible | 0 | 3 | 0.33 GB | 0 | 0 | 18e, 19e + curator readme |
| 6 | V.K. Jaiswal | Accessible | 0 | 1 | 0.48 GB | 0 | 0 | 19e single large PDF (queued local batch) |
| 7 | M.S. Chouhan | Accessible | 0 | 6 | 0.69 GB | 0 | 0 | 16e, 19e, 20e (w/ & w/o watermark), 2026 Sol Manual |
| 8 | A. Das Gupta & Multi-Subject Refs | Accessible | 20 | 144 | 8.45 GB | 2 | 0 | Black/Pink/Yellow Books, Arihant, PG, Cengage, Resnick, Irodov |
| 9 | MTG 48+24 PYQs (P/C/M) | Accessible | 0 | 3 | 1.71 GB | 0 | 0 | Large scans (~508–651 MB each; queued local batch) |
| 10 | Mathongo 2025 (QFT/QPT) | Accessible | 0 | 34 | 0.24 GB | 2 | 0 | Includes duplicate `(1)` files flagged in manifest |
| 11 | Quizzr Papers (`muthalongo.pages.dev`) | Public index | 0 | 7 | — | 0 | 7 | Actual PDFs/videos sit behind Telegram channel gates (NOT bypassed) |
| 12 | ALLEN Modules | Accessible | 18 | 260 | 1.32 GB | 3 | 0 | Separate IOC/OC/PC, Maths Ex/Theory, Phy Ex/Sol/Theory + 2023 Handbooks |
| 13 | Resonance Sheets | Accessible | 99 | 335 | 1.24 GB | 2 | 0 | Theory + Exercise + APSP + DPPs + DDT |
| 14 | ALLEN Test Series | Accessible | 270 | 2,442 | 6.98 GB | 2 | 0 | Nurture, Enthuse, Score I/II/Adv, Rank Booster, AIOT, DLP |
| 15 | ALLEN Leader Test Series | Accessible | 23 | 47 | 0.27 GB | 2 | 0 | Exact overlap detected with `ALLEN Test Series` subfolder |
| 16 | Miscellaneous Dump | Accessible | 211 | 1,313 | 3.31 GB | 3 | 0 | CATS-2023, AYJR, FIITJEE AITS, PYQs, duplicate Resonance copy |
| 17 | Additional Reference Books (incl. HCV) | Accessible | 383 | 2,466 | 15.34 GB | 7 | 0 | Formula Books, Motion FRMs, Mind Maps, Handwritten Notes, **283 Biology/NEET files explicitly tagged out-of-scope** |
| 18 | Eduniti Short Notes | Accessible | 0 | 1 | 0.01 GB | 1 | 0 | `Laws of Motion_Short Notes_Eduniti.pdf` (26p, scanned+OCR) |

**Grand Totals (Verified):**
- **Sources:** `18` (`17` Google Drive + `1` web index) — **0 remaining Drive folder enumeration errors**
- **Folders Recursively Enumerated:** `1,326`
- **Total Manifest Entries:** `8,688` (`8,294` unique Drive IDs, **~62.3 GB** total entries cataloged)
- **Pipeline Status Breakdown:** `cross_referenced: 4,276` · `classified: 4,368` · `content_extracted: 21` · `verified: 12` · `needs_manual_review: 11` (`7` Telegram-gated `muthalongo` sections + `4` curator readme files)
- **Duplicate Breakdown:** `unique: 7,488` · `exact_name_size: 807` · `exact_id: 387` · `edition_variant: 6`
- **Subject Classification:** `PCM: 3,390` · `Chemistry: 2,078` · `Physics: 1,683` · `Mathematics: 1,254` · `Biology/NEET (Out of Scope): 283`

> **Important Honesty Note:** Full text extraction/OCR of all 62.3 GB of copyrighted commercial PDFs is neither copyright-compliant nor feasible inside a single web-app commit. Instead, **27 unique representative PDFs (4,521 real pages, 33 manifest entries including duplicates)** were downloaded, inspected with PyMuPDF + Tesseract OCR, verified, and deleted immediately from disk. All remaining PDFs stay cleanly flagged `ocr: "pending_batch"` (`pageCount: null`) until processed via the resumable CLI below.

---

## 2. Phase 2 — Real PDF / OCR Extraction Batch (27 Unique PDFs · 4,521 Pages · 0 Errors)

Key highlights verified directly by [`scripts/ingest_drive_pipeline.py`](scripts/ingest_drive_pipeline.py) and stored in [`data/kb/extracted-audits.json`](data/kb/extracted-audits.json):
- `Laws of Motion_Short Notes_Eduniti.pdf` — **26p**, scanned, **Tesseract OCR completed**, ~29 images
- `Facts-Formulae-Chemistry / Maths / Physics` — **53p / 70p / 42p** (Chemistry scanned/OCR)
- `Motion FRM Maths / Chemistry / Physics` — **120p / 96p / 104p** (vector text; detected MCQ & Assertion–Reason)
- `DC Pandey E&M` (**778p**, 13 TOC bookmarks, matrix-match + comprehension detected) & `DC Pandey Mech 1` (**637p**, 18 TOC bookmarks)
- `SBT Mechanics Vol I` — **535p**, OCR completed, ~736 images
- `Cengage p-Block Gr 18` (**29p**, scanned+OCR) & `Classification & Nomenclature` (**46p**, scanned+OCR)
- `Solution of Black Book` (**372p**, OCR completed) & `Pink Book` (**304p**, 18 TOC bookmarks, comprehension detected)
- `Allen Handbook Chemistry / Maths / Physics 23` — **184p / 224p / 155p**
- `Resonance Definite Integration Sheet` (`27Mb` & `7Mb`) — **both 60p**, scanned+OCR, detected `multi_correct`, `comprehension`, `numerical_integer`
- `Vineet Khatri Sir Handwritten Notes` — Inorganic (**286p**, 286 TOC bookmarks) & Organic Pt 1 (**264p**, 264 TOC bookmarks)
- `QFT 1 Solution key` & `(1)` — **1p each**, scanned+OCR (duplicate verified)
- `ALLEN Leader Main & Adv Schedules` — **3p each**, vector TOCs extracted
- `Physics MindMaps.pdf` — **20p**, scanned+OCR, ~1,892 image objects
- `AYJR-ADV-PAPER1-2022.pdf` — **48p**, vector (`MuPDF` noted minor missing XObjects `X8..X112`)

---

## 3. Existing Question Bank & Gap Analysis Findings

- **Mapped exactly:** `7,652 / 7,652` existing questions in `bank/{p,c,m}.json` (`Physics: 2,832`, `Chemistry: 2,391`, `Mathematics: 2,429`).
- **Deduplication:** `0` ID duplicates, `0` shared-image duplicates; **`379` similarity clusters** (`300` Physics, `59` Chemistry, `20` Maths) preserved for exact/numerical-variant/conceptual-similar review.
- **Top baseline gaps identified in [`data/kb/gap-analysis.json`](data/kb/gap-analysis.json):**
  - `45` chapters have `<35%` worked-solution coverage (`Physics`: `15.7%`, `Maths`: `18.6%`, `Salt Analysis`: `3/31`).
  - `3` non-toolkit chapters have `0` standalone bank entries (`P24 Atoms` and `P25 Nuclei` merged inside `P23 Modern Physics`; `P27 Experimental Skills` newly addressed by `ORG-P03`).
  - `14` **JEE Advanced-Only Delta Units** (`ADV-P1..P5`, `ADV-C1..C6`, `ADV-M1..M3`) added explicitly for topics removed/trimmed in JEE Main 2027 but **active in JEE Advanced**.
  - **Missing question formats** (`multi_correct`, `matrix_match`, `comprehension`, `assertion_reason`, `subjective_derivation`, `mixed_concept`) addressed with **36 programmatically verified `ORIGINAL` questions** in [`data/kb/advanced-question-bank.json`](data/kb/advanced-question-bank.json).

---

## 4. Resuming Full Batch PDF / OCR Extraction Locally

```bash
# Process next 25 un-inspected PDFs up to 60 MB from any source, resumable & checkpointed:
python3 scripts/ingest_drive_pipeline.py \
  --manifest data/kb/ingestion-manifest.json \
  --max-files 25 \
  --max-mb 60

# Optional filter to one source (e.g., coach_allen_modules, coach_resonance_sheets, pyq_mathongo_2025):
python3 scripts/ingest_drive_pipeline.py \
  --manifest data/kb/ingestion-manifest.json \
  --source coach_allen_modules \
  --max-files 30

# Rebuild manifest + summary + gap analysis after any batch:
python3 scripts/build_kb_manifest.py --discovery /path/to/drive_discovery.json
```
