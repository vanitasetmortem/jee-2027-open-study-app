#!/usr/bin/env python3
"""Generate a fresh day-wise official NTA JEE Main PYQ set from bank/{p,c,m}.json."""
import argparse
import json
import os
import random

def norm_mcq(raw):
    s = str(raw or "").strip().replace("(", "").replace(")", "").replace("*", "").upper()
    if s in ("1", "A"): return "A"
    if s in ("2", "B"): return "B"
    if s in ("3", "C"): return "C"
    if s in ("4", "D"): return "D"
    return s

def pick_subject_pyqs(bank, sub_code, subj_name, solutions, total_n, num_n, used_ids, rng):
    mcq_n = total_n - num_n
    chapters = bank["chapters"]
    by_ch_mcq = [[] for _ in chapters]
    by_ch_num = [[] for _ in chapters]

    for q in bank["q"]:
        if q.get("k") != "pyq":
            continue
        if q.get("rm"):
            continue
        ans_raw = str(q.get("a") or "").strip()
        if not ans_raw or "*" in ans_raw or ans_raw.lower() in ("bonus", "drop", "dropped"):
            continue
        if q["id"] in used_ids:
            continue
        has_sol = bool(q.get("sol")) or (q["id"] in solutions)
        if not has_sol:
            continue
        ch_idx = q.get("c", 0)
        if ch_idx < 0 or ch_idx >= len(chapters):
            continue
        if q.get("t") == "num":
            by_ch_num[ch_idx].append(q)
        else:
            norm_a = norm_mcq(ans_raw)
            if norm_a not in ("A", "B", "C", "D"):
                continue
            by_ch_mcq[ch_idx].append(q)

    def sort_pool(lst):
        rng.shuffle(lst)
        lst.sort(key=lambda x: (-(x.get("y") or 0), -(x.get("m5") or 0)))

    for lst in by_ch_mcq + by_ch_num:
        sort_pool(lst)

    picked_mcq, picked_num = [], []
    # Round-robin across ALL chapters to maximize topic diversity!
    ch_order = list(range(len(chapters)))
    rng.shuffle(ch_order)

    def round_robin(pools, target_count, out_list):
        idx_map = {c: 0 for c in ch_order}
        progressed = True
        while len(out_list) < target_count and progressed:
            progressed = False
            for c in ch_order:
                if len(out_list) >= target_count:
                    break
                pool = pools[c]
                if idx_map[c] < len(pool):
                    out_list.append(pool[idx_map[c]])
                    idx_map[c] += 1
                    progressed = True

    round_robin(by_ch_mcq, mcq_n, picked_mcq)
    round_robin(by_ch_num, num_n, picked_num)

    # Interleave MCQs and NUMs evenly, then convert to app format
    combined = []
    mi, ni = 0, 0
    step = max(1, mcq_n // max(1, num_n))
    while mi < len(picked_mcq) or ni < len(picked_num):
        for _ in range(step):
            if mi < len(picked_mcq):
                combined.append(picked_mcq[mi])
                mi += 1
        if ni < len(picked_num):
            combined.append(picked_num[ni])
            ni += 1

    out = []
    for q in combined:
        is_num = q.get("t") == "num"
        ans = str(q.get("a")).strip() if is_num else norm_mcq(q.get("a"))
        ch_name = chapters[q["c"]]["n"]
        sol_entry = solutions.get(q["id"])
        sol_text = ""
        if sol_entry:
            parts = []
            if sol_entry.get("formula"):
                parts.append(f"<strong>Key Formula:</strong> {sol_entry['formula']}")
            if sol_entry.get("steps"):
                parts.append(sol_entry["steps"])
            sol_text = "<br>".join(parts)
        out.append({
            "id": q["id"],
            "sub": sub_code,
            "subject": subj_name,
            "topic": ch_name,
            "share": q.get("src") or f"JEE Main {q.get('y', '')}",
            "type": "NUM" if is_num else "MCQ",
            "img": q.get("img"),
            "solImg": q.get("sol"),
            "ans": ans,
            "sol": sol_text,
        })
    return out

def interleave_proportional(lists):
    """Evenly interleave unequal-length lists while avoiding consecutive same-topic items."""
    queues = [list(lst) for lst in lists if lst]
    totals = [len(q) for q in queues]
    total = sum(totals)
    if total == 0:
        return []
    # Bresenham-style error accumulator for smooth proportional spacing
    counts = [0] * len(queues)
    out = []
    for _ in range(total):
        best_i = None
        best_deficit = -1e9
        for i, q in enumerate(queues):
            if not q:
                continue
            expected = (len(out) + 1) * (totals[i] / total)
            deficit = expected - counts[i]
            # Prefer avoiding same topic as previous item if possible
            same_topic = out and (q[0]["subject"], q[0]["topic"]) == (out[-1]["subject"], out[-1]["topic"])
            adj = deficit - (0.5 if same_topic else 0.0)
            if adj > best_deficit:
                best_deficit = adj
                best_i = i
        out.append(queues[best_i].pop(0))
        counts[best_i] += 1
    return out

def main():
    default_repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=default_repo)
    ap.add_argument("--date", default=None)
    ap.add_argument("--label", default=None)
    ap.add_argument("--auto-ist", action="store_true")
    ap.add_argument("--per-subject", type=int, default=50)
    ap.add_argument("--num-per-subject", type=int, default=10)
    ap.add_argument("--phy", type=int, default=None)
    ap.add_argument("--chem", type=int, default=None)
    ap.add_argument("--math", type=int, default=None)
    ap.add_argument("--phy-num", type=int, default=None)
    ap.add_argument("--chem-num", type=int, default=None)
    ap.add_argument("--math-num", type=int, default=None)
    ap.add_argument("--seed", type=int, default=None)
    args = ap.parse_args()

    js_path = os.path.join(args.repo, "data/daily-129.js")
    existing_sets = []
    if os.path.exists(js_path):
        raw = open(js_path, encoding="utf-8").read()
        if "window.DAILY_129_SETS =" in raw:
            sets_part = raw.split("window.DAILY_129_SETS =", 1)[1].split(";\nwindow.DAILY_129_DATA", 1)[0].strip()
            existing_sets = json.loads(sets_part)

    if args.auto_ist:
        from datetime import datetime, timezone, timedelta
        now_ist = datetime.now(timezone(timedelta(hours=5, minutes=30)))
        args.date = args.date or now_ist.strftime("%Y-%m-%d")
        other_sets = [s for s in existing_sets if s.get("date") != args.date]
        args.label = args.label or f"Day {len(other_sets) + 1} · {now_ist.strftime('%b')} {now_ist.day}"

    if not args.date or not args.label:
        ap.error("--date and --label are required unless --auto-ist is set")

    # 7-day Chemistry-focus sprint: Jan 2 – Jan 8, 2027 (20 Phy + 110 Chem + 20 Math = 150)
    in_chem_sprint = ("2027-01-02" <= args.date <= "2027-01-08")
    if args.phy is None:
        args.phy = 20 if (args.auto_ist and in_chem_sprint) else args.per_subject
    if args.chem is None:
        args.chem = 110 if (args.auto_ist and in_chem_sprint) else args.per_subject
    if args.math is None:
        args.math = 20 if (args.auto_ist and in_chem_sprint) else args.per_subject
    if args.phy_num is None:
        args.phy_num = round(args.phy * 0.2) if (args.auto_ist and in_chem_sprint) else args.num_per_subject
    if args.chem_num is None:
        args.chem_num = round(args.chem * 0.2) if (args.auto_ist and in_chem_sprint) else args.num_per_subject
    if args.math_num is None:
        args.math_num = round(args.math * 0.2) if (args.auto_ist and in_chem_sprint) else args.num_per_subject

    rng = random.Random(args.seed if args.seed is not None else args.date)
    sols = json.load(open(os.path.join(args.repo, "bank/solutions.json"), encoding="utf-8"))["solutions"]
    p_bank = json.load(open(os.path.join(args.repo, "bank/p.json"), encoding="utf-8"))
    c_bank = json.load(open(os.path.join(args.repo, "bank/c.json"), encoding="utf-8"))
    m_bank = json.load(open(os.path.join(args.repo, "bank/m.json"), encoding="utf-8"))

    existing_sets = [s for s in existing_sets if s.get("date") != args.date]
    used_ids = {q.get("id") for s in existing_sets for q in s.get("questions", []) if q.get("id")}

    phy = pick_subject_pyqs(p_bank, "p", "Physics", sols, args.phy, args.phy_num, used_ids, rng)
    che = pick_subject_pyqs(c_bank, "c", "Chemistry", sols, args.chem, args.chem_num, used_ids, rng)
    mat = pick_subject_pyqs(m_bank, "m", "Mathematics", sols, args.math, args.math_num, used_ids, rng)

    mixed = interleave_proportional([phy, che, mat])

    distinct_topics = len({(q["subject"], q["topic"]) for q in mixed})
    mcqs = sum(1 for q in mixed if q["type"] == "MCQ")
    nums = sum(1 for q in mixed if q["type"] == "NUM")

    sprint_tag = " · Chem-Focus Sprint" if in_chem_sprint else ""
    day_obj = {
        "date": args.date,
        "label": args.label,
        "title": f"Daily {len(mixed)}-Question Official JEE Main PYQ Sheet{sprint_tag}",
        "subtitle": f"100% Official NTA JEE Main PYQs · {len(phy)} Phy · {len(che)} Chem · {len(mat)} Math · {distinct_topics} distinct chapters ({mcqs} MCQs + {nums} Numerical)",
        "questions": mixed,
    }
    new_sets = [day_obj] + existing_sets
    out = (
        "window.DAILY_129_SETS = " + json.dumps(new_sets, ensure_ascii=False) + ";\n"
        "window.DAILY_129_DATA = window.DAILY_129_SETS[0];\n"
    )
    open(js_path, "w", encoding="utf-8").write(out)
    print(f"{args.label} ({args.date}): {len(mixed)} official PYQs ({len(phy)}P / {len(che)}C / {len(mat)}M · {mcqs} MCQ + {nums} NUM) across {distinct_topics} distinct chapters!")

if __name__ == "__main__":
    main()
