from pathlib import Path
p = Path("index.html")
t = p.read_text(encoding="utf-8")
# show codepoints for the description meta
for i, line in enumerate(t.splitlines(), 1):
    if 'meta name="description"' in line and 'Portf' in line:
        # find the content
        idx = line.index('content="') + 9
        chunk = line[idx:idx+80]
        print(chunk)
        print(' '.join(f'U+{ord(c):04X}' for c in chunk))
        break
