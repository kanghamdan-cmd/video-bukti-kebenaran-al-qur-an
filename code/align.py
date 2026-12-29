import json,re
from difflib import SequenceMatcher as SM
tl=json.load(open('proj/tl.json')); asr=json.load(open('proj/w1.json'))+json.load(open('proj/w2.json'))
n=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
OFF=1.0; res=[]
for p in tl:
    ws=p['text'].split(); A=[a for a in asr if p['start']-.15<=(a['s']+a['e'])/2<=p['end']+.15]
    t=[None]*len(ws); j=0
    for i,w in enumerate(ws):
        best=None
        for k in range(j,min(j+4,len(A))):
            r=SM(None,n(w),n(A[k]['w'])).ratio()
            if n(A[k]['w']) in('al',) and n(w)=='alquran': r=.9
            if r>=.6 and (best is None or r>best[0]+.05): best=(r,k)
        if best: t[i]=A[best[1]]['s']; j=best[1]+1
    if t[0] is None or i==0: t[0]=p['start']
    t[0]=max(t[0],p['start']) if t[0] else p['start']
    # isi kata yang tidak cocok secara proporsional menurut panjang huruf
    i=0
    while i<len(ws):
        if t[i] is None:
            a=i-1; b=i
            while b<len(ws) and t[b] is None: b+=1
            T0=t[a]; T1=t[b] if b<len(ws) else p['end']
            L=[len(n(x))+1 for x in ws[a:b]]; c=0
            for q in range(a,b):
                if q>a: t[q]=T0+(T1-T0)*c/sum(L)
                c+=L[q-a]
            i=b
        else: i+=1
    if p['id']=='b3': t=[22.75,22.93,23.06,23.64,24.1,24.54,24.86,25.44,25.6,25.92,26.12]
    res.append(dict(id=p['id'],s=round(p['start']+OFF,3),e=round(p['end']+OFF,3),w=[[w,round(x+OFF,2)] for w,x in zip(ws,t)]))
    print(p['id'],res[-1]['s'],res[-1]['e'],' '.join(f'{w}@{x}' for w,x in res[-1]['w']))
q=json.load(open('q2/ara-quranuthmanihaf.json'))['quran']; Q={(v['chapter'],v['verse']):v['text'] for v in q}
idn={(v['chapter'],v['verse']):v['text'] for v in json.load(open('q2/ind-indonesianislam.json'))['quran']}
def cut(r,a,b):   # potongan ayat diambil langsung dari sumber, bukan diketik
    w=Q[r].split(); return ' '.join(w[a:b])
V=dict(ummi=cut((29,48),0,10),surah=cut((2,23),8,12),rum1=cut((30,3),3,8),rum2=cut((30,4),0,3),tadabbur=cut((4,82),0,3))
for k,v in V.items(): print(k,v)
n_=[0]*114
for v in q: n_[v['chapter']-1]+=1
json.dump(dict(ph=res,V=V,ayat=n_),open('proj/data.json','w'),ensure_ascii=False)
