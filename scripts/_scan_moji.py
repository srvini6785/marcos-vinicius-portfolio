from pathlib import Path
# also check for remaining mojibake patterns the script catches
import re, sys
EXTS = {".html", ".css", ".js", ".mjs", ".json", ".md", ".txt", ".svg", ".xml", ".toml", ".yml", ".yaml"}
SKIP = {"node_modules", ".git", "dist", ".wrangler"}
CP1252_EXTRA = "\u20ac\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u017d\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u017e\u0178"
CONT = "\u0080-\u00bf" + CP1252_EXTRA
PATTERN = re.compile(f"[\u00c2-\u00f4][{CONT}]{{1,3}}")
def to_byte(ch):
    try: return ch.encode("cp1252")
    except UnicodeEncodeError: return ch.encode("latin-1")
def fix_chunk(m):
    s = m.group(0)
    for n in range(len(s), 1, -1):
        try: return b"".join(to_byte(c) for c in s[:n]).decode("utf-8") + s[n:]
        except: continue
    return s
def fix_text(t):
    for _ in range(3):
        new = PATTERN.sub(fix_chunk, t)
        if new == t: break
        t = new
    return t
for p in sorted(Path(".").rglob("*")):
    if not p.is_file() or p.suffix.lower() not in EXTS or SKIP & set(p.parts): continue
    try: t=p.read_text(encoding='utf-8')
    except: continue
    fixed=fix_text(t)
    if fixed!=t: print('MOJIBAKE', p)
