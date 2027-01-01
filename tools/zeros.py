"""عدّان حسب الصف: «لم تصل نتيجة» (لا أي مستوى = رقم صفحة المعلمة) و«أدائي 0» (يشمل من أرسلت نتيجة ضعيفة جداً).
الاستعمال: python3 tools/zeros.py results.html   (نفس حساب الصفحة: أعلى طرق الحساب الثلاث + بونس كل المستويات + SNAP بحد 28)"""
import re,sys,json,math
from collections import Counter
s=open(sys.argv[1] if len(sys.argv)>1 else 'results.html',encoding='utf-8').read()
AL="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
SNAP=json.loads(re.search(r'window\.SNAP=(\{.*?\});',s).group(1))
L={7:[4,3,3,1,2],8:[3,3,3,1,2],9:[4,3,3,1,1,2],10:[3,3,3,1,2]}
BL={7:[[2],[2],[1,2],[],[]],8:[[1,2],[1],[2],[],[]],9:[[2],[2],[1,2],[],[],[]],10:[[1],[2],[1,2],[],[]]}
BM={7:[[2],[2],[2],[],[]],8:[[2],[1],[2],[],[]],9:[[2],[2],[2],[],[],[]],10:[[1],[2],[2],[],[]]}
def perf(i,g,v,l):
    pos=tot=totD=bonD=totM=0;pl=al=0
    for gi,n in enumerate(L[g]):
        lv=[]
        for k in range(n):
            c=AL.index(v[pos+k]);lv.append(min(100,(c-26 if c>=26 else c)*4))
        pos+=n;tot+=sum(lv)/n;bd,bm=BL[g][gi],BM[g][gi]
        cd=[q for k,q in enumerate(lv) if k not in bd];cm=[q for k,q in enumerate(lv) if k not in bm]
        totD+=sum(cd)/len(cd);bonD+=sum(q/100 for k,q in enumerate(lv) if k in bd)
        totM+=sum(cm)/len(cm)+sum(q for k,q in enumerate(lv) if k in bm)/n
        pl+=sum(1 for q in lv if q>0);al+=n
    ng=len(L[g]);r=lambda x:math.floor(x+0.5)
    f=max(min(30,r(30*tot/(ng*100)+l)),min(30,r(30*totM/(ng*100)+l)),min(30,r(30*totD/(ng*100)+bonD+l)))
    f=min(30,f+(2 if pl==al and al>0 else 0))
    if i in SNAP: f=max(SNAP[i],min(28,f))
    return f
toks=re.search(r'id="d"[^>]*>(.*?)</',s,re.S).group(1).split()
z=Counter();nr=Counter()
for t in toks:
    m=re.match(r'^(\d{7})(\d{1,2})([أبج])([0-9A-Za-z]+)(?:-([\d.]+))?~',t)
    if m and set(m[4][:sum(L[int(m[2])])])=={'0'}: nr[int(m[2])]+=1
    if m and perf(m[1],int(m[2]),m[4],float(m[5] or 0))==0: z[int(m[2])]+=1
print('لم تصل نتيجة:',json.dumps({str(k):nr[k] for k in sorted(nr)}),'المجموع',sum(nr.values()))
print('أدائي 0   :',json.dumps({str(k):z[k] for k in sorted(z)}),'المجموع',sum(z.values()))
