import re,glob,sys
def stats(f):
    s=open(f).read(); n=k=0; cand=[]
    for b in re.split(r'\n(?=\*\*P\d+-)',s)[1:]:
        m=re.match(r'\*\*(P\d+-[A-ZÀ-Ú0-9]+-\d+) · ([^*]+)\*\*\n(.*?)\n((?:- [A-D]\).*\n)+)\s*\*Solució:\* \*\*([A-D])\)\*\*',b,re.S)
        if not m: continue
        opts={l[2]:re.sub(r'\*','',l[5:]).strip() for l in m.group(4).strip().split('\n')}
        if len(opts)!=4: continue
        n+=1; c=m.group(5); L={x:len(v) for x,v in opts.items()}
        mx=max(L.values())
        if L[c]==mx and sum(1 for v in L.values() if v==mx)==1: k+=1
        else: cand.append(m.group(1))
    return n,k
for f in sorted(glob.glob('P[0-9][0-9]_*.md')):
    n,k=stats(f); print(f"{f[:4]} n={n:4d} llarga={k:3d} {100*k/n:5.1f}%")
