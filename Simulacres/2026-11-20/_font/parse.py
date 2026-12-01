import re, glob, io, json, sys
D = "/Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA"
HDR = re.compile(r"^\*\*(P(\d\d)-([A-Z]+)-(\d+)) · (\S+)")
OPT = re.compile(r"^- ([A-D])\) (.*)$")
SOL = re.compile(r"^\*Solució:\* \*\*([A-D])\)\*\* ?((?:`[^`]*` ?|\*\([^)]*\)\* ?)?)— (.*)$")
out = []; bad = []
for f in sorted(glob.glob(D + "/P[0-9][0-9]_*.md")):
    lines = io.open(f, encoding="utf-8").read().split("\n")
    i = 0
    while i < len(lines):
        m = HDR.match(lines[i])
        if not m: i += 1; continue
        q = dict(id=m.group(1), tema=int(m.group(2)), bloc=m.group(3), dif=m.group(5), stem=[], opts={}, ans=None, expl=None)
        i += 1
        while i < len(lines) and not HDR.match(lines[i]):
            l = lines[i]; o = OPT.match(l); s = SOL.match(l)
            if o and q["ans"] is None: q["opts"][o.group(1)] = o.group(2)
            elif s: q["ans"], q["expl"] = s.group(1), (s.group(2).strip()+" " if s.group(2).strip() else "")+s.group(3)
            elif l.startswith("> **PAU**") or l.startswith("#"): 
                if l.startswith("#"): break
            elif not q["opts"] and q["ans"] is None: q["stem"].append(l)
            i += 1
        q["stem"] = "\n".join(q["stem"]).strip()
        if len(q["opts"]) != 4 or not q["ans"] or not q["stem"]: bad.append(q["id"])
        else: out.append(q)
json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print(len(out), "ok; bad:", bad)
