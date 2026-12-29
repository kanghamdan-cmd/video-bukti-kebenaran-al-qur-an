import json,re,sys,urllib.request,html
name,f,tf,tgt,p,lo,hi=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),sys.argv[5],int(sys.argv[6]),int(sys.argv[7])
it=json.load(open(f))['items']; S=html.unescape(open(tf,errors='ignore').read())
# teks lengkap tanpa spasi + peta posisi
idx=[i for i,c in enumerate(S) if not c.isspace()]; N=''.join(S[i] for i in idx)
import bisect
def page(i):
    try: d=json.loads(urllib.request.urlopen(urllib.request.Request(it[i]['annotations'][0]['id'],headers={'User-Agent':'curl/8'}),timeout=20).read())
    except Exception as e: return None,[]
    return d,[str(x['body'].get('value','')) for x in d.get('items',[])]
def off(w):
    for k in range(0,max(1,len(w)-6),4):
        q=''.join(w[k:k+6]).replace(' ','')
        if len(q)>=18:
            j=N.find(q)
            if j>=0 and N.find(q,j+1)<0: return idx[j]
    return None
tg=len(html.unescape(open(tf,errors='ignore').read()[:tgt])); n=0
while lo<=hi and n<16:
    mid=(lo+hi)//2; o=None; j=mid
    while o is None and j<=hi: 
        d,w=page(j); n+=1; o=off(w)
        t=' '.join(w)
        if re.search(p,t):
            m=re.search(p,t); print(name,'HAL',j,t[max(0,m.start()-160):m.start()+200]); json.dump(d,open(f'ann_{name}_{j}.json','w')); json.dump(it[j],open(f'can_{name}_{j}.json','w')); sys.exit()
        if o is None: j+=1
    print(name,mid,j,o,'target',tg)
    if o is None: hi=mid-1
    elif o>tg: hi=mid-1
    else: lo=j+1
