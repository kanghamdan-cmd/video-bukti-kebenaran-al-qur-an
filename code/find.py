import json,re,sys,urllib.request,concurrent.futures as cf
def L(f): return json.load(open(f))
def anns(c):
    u=c['annotations'][0]['id']
    try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8'}),timeout=40).read())
    except Exception as e: return {'items':[],'err':str(e)}
def txt(a): return ' '.join(str(x['body'].get('value','')) if isinstance(x.get('body'),dict) else str(x.get('body')) for x in a.get('items',[]))
jobs=[('mac','i_mac.json',r'marchand',(103,118)),('cm','i_cm.json',r'Mohamedi|Gazae|orientem Gaz',None),('cmk','i_cm.json',r'rector fuit',None),('pg','i_pg.json',r'Mamed nomine',None),('doc','i_doc.json',r'(?i)Σαρακην|παραδε',None)]
frac=dict(cm=383659/1191255,cmk=196427/1191255,pg=2845624/5485460)
import math
for name,f,p,rg in jobs:
    it=L(f)['items']; n=len(it)
    if rg is None:
        if name=='pg':
            m=[i for i,c in enumerate(it) if 'PG%2094' in json.dumps(c)] ; b=m[0] if m else 0; k=len(m) or n; ctr=b+int(k*frac['pg'])
            rg=(max(0,ctr-14),min(n,ctr+14))
        elif name=='doc': rg=(0,n)
        else: ctr=int(n*frac[name]); rg=(max(0,ctr-14),min(n,ctr+14))
    with cf.ThreadPoolExecutor(8) as ex: A=list(ex.map(lambda i:(i,anns(it[i])),range(*rg)))
    print('##',name,'kanvas',n,'cek',rg,'err',sum('err' in a for _,a in A))
    for i,a in A:
        t=txt(a)
        for m in list(re.finditer(p,t))[:3]: print('  hal',i,it[i].get('label'),'...',t[max(0,m.start()-120):m.start()+160].replace('\n',' '))
        if re.search(p,t): json.dump(a,open(f'ann_{name}_{i}.json','w')); json.dump(it[i],open(f'can_{name}_{i}.json','w'))
