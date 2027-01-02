#!/usr/bin/env python3
"""Resumable, checkpointed PDF/content inspection & OCR pipeline for JEE Drive resources.

Downloads individual Drive PDFs temporarily (outside git), extracts REAL metadata:
- exact page count (PyMuPDF)
- embedded image/diagram count
- PDF TOC / bookmarks (chapter outline)
- text layer density & scanned-page detection
- Tesseract OCR on sampled/scanned pages when text layer is absent
- structural cues (questions, solutions, answer keys, formulas, theorems)
- cleans up downloaded copyrighted PDF immediately after inspection

State is checkpointed to data/kb/extracted-audits.json after every file so any run
can resume cleanly from the last verified resource without silent skips.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import pymupdf  # PyMuPDF

REPO_ROOT = Path(__file__).resolve().parent.parent
AUDIT_FILE = REPO_ROOT / "data" / "kb" / "extracted-audits.json"


def run_ocr_on_page(page, dpi=180):
    try:
        pix = page.get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY)
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf:
            img_path = tf.name
        pix.save(img_path)
        try:
            res = subprocess.run(
                ["tesseract", img_path, "stdout", "--psm", "6", "-l", "eng"],
                capture_output=True, text=True, timeout=30
            )
            return res.stdout if res.returncode == 0 else ""
        finally:
            try:
                os.unlink(img_path)
            except OSError:
                pass
    except Exception:
        return ""


def detect_cues(text: str):
    low = text.lower()
    # Count rough question numbers, formula/equation cues, solution cues
    q_markers = len(re.findall(r"(?:^|\n)\s*(?:Q\.?\s*\d+|\d{1,3}\.\s+(?=[A-Z(])|Problem\s+\d+|Illustration\s+\d+|Example\s+\d+)", text))
    sol_cue = bool(re.search(r"\b(solution|sol\.|answer\s*key|hints?\s*(?:&|and)\s*solutions?|explanation)\b", low))
    formula_cue = bool(re.search(r"\b(formula|formulae|theorem|identity|law\s+of|equation|derivation|key\s+concept|short\s+notes|summary)\b", low))
    mcq_cue = bool(re.search(r"\(\s*[A-Da-d1-4]\s*\)|\b[A-D]\)\s", text))
    multi_cue = bool(re.search(r"one\s+or\s+more\s+than\s+one|multiple\s+correct|more\s+than\s+one\s+option", low))
    matrix_cue = bool(re.search(r"match\s+the\s+following|matrix\s*[- ]?match|column\s*[- ]?i|list\s*[- ]?i\b", low))
    para_cue = bool(re.search(r"paragraph\s+for|comprehension|passage\s*[- ]?\d+", low))
    ar_cue = bool(re.search(r"assertion\s*\(?a\)?|statement\s*[- ]?i\b|statement\s*1\b", low))
    num_cue = bool(re.search(r"numerical\s+(?:value|type|answer)|integer\s+type", low))
    return {
        "qMarkersSampled": q_markers,
        "hasSolutions": sol_cue,
        "hasFormulas": formula_cue,
        "formatsDetected": [
            f for f, ok in [
                ("single_mcq", mcq_cue),
                ("multi_correct", multi_cue),
                ("matrix_match", matrix_cue),
                ("comprehension", para_cue),
                ("assertion_reason", ar_cue),
                ("numerical_integer", num_cue),
            ] if ok
        ],
    }


def inspect_pdf(pdf_path: Path, max_sample_pages: int = 8, ocr_scanned_pages: int = 2):
    doc = pymupdf.open(str(pdf_path))
    try:
        page_count = len(doc)
        meta = doc.metadata or {}
        toc_raw = doc.get_toc(simple=True) or []
        toc = [{"level": t[0], "title": str(t[1]).strip()[:120], "page": t[2]} for t in toc_raw[:60]]

        # Sample pages spread across beginning, middle, and end
        if page_count <= max_sample_pages:
            sample_idxs = list(range(page_count))
        else:
            step = (page_count - 1) / (max_sample_pages - 1)
            sample_idxs = sorted({round(i * step) for i in range(max_sample_pages)})

        text_chars_total = 0
        image_count_sampled = 0
        scanned_sampled = 0
        ocr_used = 0
        ocr_chars = 0
        combined_text = []
        sample_headings = []

        for idx in sample_idxs:
            page = doc[idx]
            txt = page.get_text("text") or ""
            imgs = page.get_images(full=False)
            image_count_sampled += len(imgs)
            tlen = len(txt.strip())
            text_chars_total += tlen
            if tlen < 40 and len(imgs) > 0:
                scanned_sampled += 1
                if ocr_used < ocr_scanned_pages:
                    ocr_txt = run_ocr_on_page(page)
                    if ocr_txt.strip():
                        ocr_used += 1
                        ocr_chars += len(ocr_txt.strip())
                        txt = ocr_txt
            combined_text.append(txt[:3000])
            # Extract concise non-empty top heading lines as metadata (not full content copy)
            for line in txt.splitlines()[:8]:
                s = re.sub(r"\s+", " ", line).strip()
                if 6 <= len(s) <= 85 and not re.search(r"discord\.gg|t\.me|telegram|crackjee|http", s, re.I):
                    sample_headings.append(s)
                    if len(sample_headings) >= 12:
                        break

        all_txt = "\n".join(combined_text)
        cues = detect_cues(all_txt)

        # Estimate total images conservatively from sampled average
        avg_imgs = image_count_sampled / max(1, len(sample_idxs))
        est_images = int(round(avg_imgs * page_count))
        is_scanned = scanned_sampled >= max(1, int(len(sample_idxs) * 0.6))
        if ocr_used > 0 and ocr_chars > 40:
            ocr_status = "completed"
        elif is_scanned:
            ocr_status = "needed_partial"
        else:
            ocr_status = "not_needed"

        # Deduplicate sample headings preserving order
        seen = set()
        uniq_headings = []
        for h in sample_headings:
            k = h.lower()
            if k not in seen:
                seen.add(k)
                uniq_headings.append(h)

        return {
            "pageCount": page_count,
            "isEncrypted": bool(doc.is_encrypted),
            "titleMeta": (meta.get("title") or "").strip()[:140],
            "authorMeta": (meta.get("author") or "").strip()[:100],
            "tocCount": len(toc_raw),
            "toc": toc[:25],
            "sampledPages": len(sample_idxs),
            "sampledTextChars": text_chars_total,
            "avgCharsPerSampledPage": round(text_chars_total / max(1, len(sample_idxs)), 1),
            "isScannedLikely": is_scanned,
            "ocrStatus": ocr_status,
            "ocrPagesRun": ocr_used,
            "ocrCharsExtracted": ocr_chars,
            "imagesSampled": image_count_sampled,
            "estimatedImages": est_images,
            "cues": cues,
            "headingSamples": uniq_headings[:8],
            "inspectedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        }
    finally:
        doc.close()


def download_drive_file(file_id: str, dest: Path, retries: int = 4):
    for attempt in range(retries):
        res = subprocess.run(
            ["gdrive", "readonly", "download", file_id, "--out", str(dest)],
            capture_output=True, text=True, timeout=180
        )
        if res.returncode == 0 and dest.exists() and dest.stat().st_size > 0:
            return True, None
        err = (res.stderr or res.stdout or f"exit {res.returncode}").strip()
        if any(x in err.lower() for x in ["rate", "quota", "429"]):
            time.sleep(15 * (attempt + 1))
            continue
        return False, err[:300]
    return False, "download retries exhausted"


def load_audits():
    if AUDIT_FILE.exists():
        return json.loads(AUDIT_FILE.read_text(encoding="utf-8"))
    return {"schema": 1, "updatedAt": "", "files": {}}


def save_audits(data):
    AUDIT_FILE.parent.mkdir(parents=True, exist_ok=True)
    data["updatedAt"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    AUDIT_FILE.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--manifest", required=True, help="JSON file with list of {id, name, size, sourceKey, path, mimeType}")
    ap.add_argument("--max-files", type=int, default=20, help="Batch size per run")
    ap.add_argument("--max-mb", type=float, default=35.0, help="Skip files larger than this in fast batch")
    ap.add_argument("--source", default="", help="Optional sourceKey filter")
    args = ap.parse_args()

    items = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    if isinstance(items, dict) and "files" in items:
        items = items["files"]

    audits = load_audits()
    done = audits["files"]
    processed = 0
    errors = 0

    with tempfile.TemporaryDirectory(prefix="jee_ingest_") as tmpdir:
        tmp = Path(tmpdir)
        for it in items:
            if processed >= args.max_files:
                break
            fid = it.get("id", "")
            if not fid or fid in done:
                continue
            if args.source and it.get("sourceKey") != args.source:
                continue
            mime = it.get("mimeType", "")
            if mime != "application/pdf":
                continue
            sz_mb = (it.get("sizeBytes") or it.get("size") or 0) / 1e6
            if sz_mb <= 0 or sz_mb > args.max_mb:
                continue

            dest = tmp / f"{fid}.pdf"
            print(f"[{processed+1}/{args.max_files}] Inspecting {it.get('name')} ({sz_mb:.1f} MB) [{it.get('sourceKey')}]...", flush=True)
            ok, err = download_drive_file(fid, dest)
            if not ok:
                print(f"  ERROR downloading: {err}", flush=True)
                done[fid] = {"status": "download_error", "error": err, "name": it.get("name"), "sourceKey": it.get("sourceKey")}
                errors += 1
                save_audits(audits)
                continue
            try:
                info = inspect_pdf(dest)
                info["status"] = "content_extracted"
                info["name"] = it.get("name")
                info["sourceKey"] = it.get("sourceKey")
                info["sizeMb"] = round(sz_mb, 2)
                done[fid] = info
                print(f"  OK: {info['pageCount']}p | scanned={info['isScannedLikely']} | ocr={info['ocrStatus']} | toc={info['tocCount']} | imgs~{info['estimatedImages']} | formats={info['cues']['formatsDetected']}", flush=True)
                processed += 1
            except Exception as e:
                print(f"  ERROR parsing PDF: {e}", flush=True)
                done[fid] = {"status": "parse_error", "error": str(e)[:250], "name": it.get("name"), "sourceKey": it.get("sourceKey")}
                errors += 1
            finally:
                try:
                    dest.unlink(missing_ok=True)
                except OSError:
                    pass
                save_audits(audits)
            time.sleep(0.5)

    print(f"Batch complete: {processed} inspected, {errors} errors. Total checkpointed: {len(done)}", flush=True)


if __name__ == "__main__":
    main()
