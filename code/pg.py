import json,re,urllib.request,html
B='https://iiif.archive.org/iiif/3/annotations/joannis-damasceni-opera-omnia-quae-exstant-1-pg-94/Joannis%20Damasceni%20Opera%20omnia%20quae%20exstant%201%20PG%2094_djvu.xml/'
S=html.unescape(open('t_pg.html',errors='ignore').read()); idx=[i for i,c in enumerate(S) if not c.isspace()]; N=''.join(S[i] for i in idx)
tg=S.find('Mamed nomine'); print('target',tg,len(S))
def page(i):
    try: d=json.loads(urllib.request.urlopen(urllib.request.Request(B+f'{i}.json',headers={'User-Agent':'curl/8'}),timeout=20).read())
    except Exception as e: print(i,e); return None,[]
    return d,[str(x['body'].get('value','')) for x in d.get('items',[])]
def off(w):
    for k in range(0,max(1,len(w)-6),4):
        q=''.join(w[k:k+6]).replace(' ','')
        if len(q)>=18:
            j=N.find(q)
            if j>=0 and N.find(q,j+1)<0: return idx[j]
lo,hi=1,900
for _ in range(16):
    mid=(lo+hi)//2; d,w=page(mid); t=' '.join(w)
    if 'Mamed nomine' in t:
        print('HAL',mid,t[t.find('Mamed nomine')-200:][:500]); json.dump(d,open(f'ann_pg_{mid}.json','w')); break
    o=off(w); print(mid,len(w),o)
    if o is None: hi=mid-1 if not w else hi-1
    elif o>tg: hi=mid-1
    else: lo=mid+1
