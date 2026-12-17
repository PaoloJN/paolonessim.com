#!/usr/bin/env python3
"""Builds src/content/claude-activity.json: how many prompts I sent Claude Code each day.

Reads ~/.claude/history.jsonl on this machine and writes only a per-day count. No prompt text,
project names or paths leave the file. Re-run to refresh:  python3 scripts/claude-activity.py
"""
import collections, datetime, json, os, pathlib

src = pathlib.Path.home() / ".claude" / "history.jsonl"
out = pathlib.Path(__file__).resolve().parent.parent / "src" / "content" / "claude-activity.json"

per_day = collections.Counter()
for line in open(src):
    try:
        t = json.loads(line).get("timestamp")
    except ValueError:
        continue
    if t:
        per_day[datetime.datetime.fromtimestamp(t / 1000).strftime("%Y-%m-%d")] += 1

# Levels 1-4 are quartiles of the days that have any activity, like GitHub's graph.
nonzero = sorted(per_day.values())
cuts = [nonzero[len(nonzero) * q // 4] for q in (1, 2, 3)] if nonzero else []
level = lambda n: 0 if n == 0 else 1 + sum(n >= c for c in cuts)

days, total = [], {}
for year in sorted({d[:4] for d in per_day}):
    day = datetime.date(int(year), 1, 1)
    while day.year == int(year):
        n = per_day.get(day.isoformat(), 0)
        days.append({"date": day.isoformat(), "count": n, "level": level(n)})
        total[year] = total.get(year, 0) + n
        day += datetime.timedelta(days=1)

out.write_text(json.dumps({"total": total, "contributions": days}, separators=(",", ":")) + "\n")
print(f"{out.relative_to(out.parent.parent.parent)}: {total}, {len(nonzero)} active days")
