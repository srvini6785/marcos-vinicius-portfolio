#!/usr/bin/env python3
"""Reverte UTF-8 salvo duas vezes (mojibake) em arquivos de texto, por trechos.
Uso:  python fix_mojibake.py --check   (só lista)   |   python fix_mojibake.py --fix
"""
import re, sys, pathlib

EXTS = {".html", ".css", ".js", ".mjs", ".json", ".md", ".txt", ".svg", ".xml", ".toml", ".yml", ".yaml"}
SKIP = {"node_modules", ".git", "dist", ".wrangler"}
# cp1252: caracteres que aparecem no lugar de bytes 0x80-0x9F
CP1252_EXTRA = "\u20ac\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u017d\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u017e\u0178"
CONT = "\u0080-\u00bf" + CP1252_EXTRA
PATTERN = re.compile(f"[\u00c2-\u00f4][{CONT}]{{1,3}}")

def to_byte(ch):
    try:
        return ch.encode("cp1252")
    except UnicodeEncodeError:
        return ch.encode("latin-1")  # C1 controls (0x81, 0x8d, 0x8f, 0x90, 0x9d)

def fix_chunk(m):
    s = m.group(0)
    for n in range(len(s), 1, -1):          # tenta o maior trecho válido
        try:
            return b"".join(to_byte(c) for c in s[:n]).decode("utf-8") + s[n:]
        except (UnicodeEncodeError, UnicodeDecodeError):
            continue
    return s

def fix_text(t):
    for _ in range(3):                      # cobre dupla/tripla codificação
        new = PATTERN.sub(fix_chunk, t)
        if new == t:
            break
        t = new
    return t

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "--check"
    bad = 0
    for p in pathlib.Path(".").rglob("*"):
        if not p.is_file() or p.suffix.lower() not in EXTS or SKIP & set(p.parts):
            continue
        raw = p.read_bytes()
        try:
            text = raw.decode("utf-8-sig") if raw.startswith(b"\xef\xbb\xbf") else raw.decode("utf-8")
        except UnicodeDecodeError:
            bad += 1
            print("NAO-UTF8  " + str(p) + "  (reabra e salve como UTF-8 sem BOM; nao e corrigido automaticamente)")
            continue
        fixed = fix_text(text)
        if fixed != text:
            bad += 1
            print(("CORRIGIDO " if mode == "--fix" else "SUSPEITO  ") + str(p))
            if mode == "--fix":
                p.write_text(fixed, encoding="utf-8", newline="")
    print(f"{bad} arquivo(s) afetado(s)")
    sys.exit(1 if (bad and mode == "--check") else 0)

main()
