"""دمج تحديثات pull.js في results.html (أعلى نسبة لكل مستوى تبقى). الاستعمال: python3 merge.py results.html upd.txt"""
import re,sys
AL="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
L={7:[4,3,3,1,2],8:[3,3,3,1,2],9:[4,3,3,1,1,2],10:[3,3,3,1,2]}
p,up=sys.argv[1],sys.argv[2]
s=open(p,encoding='utf-8').read()
m=re.search(r'(id="d"[^>]*>)(.*?)(</)',s,re.S)
toks=m.group(2).split()
U={}
for e in open(up).read().strip().split(';'):
    if not e: continue
    i,gi,li,pct,o=e.split(':');U.setdefault(i,[]).append((int(gi),int(li),int(pct),int(o)))
ch=0;stud=set();out=[]
for t in toks:
    mm=re.match(r'^(\d{7})(\d{1,2})([أبج])([0-9A-Za-z]+)(.*)$',t)
    if not mm or mm[1] not in U: out.append(t);continue
    g=int(mm[2]);v=list(mm[4]);off=[sum(L[g][:k]) for k in range(len(L[g]))]
    for gi,li,pct,o in U[mm[1]]:
        if gi>=len(L[g]) or li>=L[g][gi]: continue
        pos=off[gi]+li;c=AL.index(v[pos]);oldp=(c-26 if c>=26 else c);oldo=c<26 and c>0
        q=min(25,max(1,round(pct*25/100)))
        if q>oldp or (q==oldp and o==1 and not oldo):
            v[pos]=AL[q if o==1 else 26+q];ch+=1;stud.add(mm[1])
    out.append(mm[1]+mm[2]+mm[3]+''.join(v)+mm[5])
s=s[:m.start(2)]+' '.join(out)+s[m.end(2):]
open(p,'w',encoding='utf-8').write(s)
print('levels changed',ch,'students',len(stud))
