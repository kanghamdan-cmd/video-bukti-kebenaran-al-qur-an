import json,re,sys,urllib.request,concurrent.futures as cf,time
name,f,p,a,b=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
it=json.load(open(f))['items']; T=time.time()
def get(i):
    u=it[i]['annotations'][0]['id']
    try: return i,json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8'}),timeout=20).read())
    except Exception as e: return i,{'items':[]}
with cf.ThreadPoolExecutor(6) as ex:
    for i,d in ex.map(get,range(a,min(b,len(it)))):
        t=' '.join(str(x['body'].get('value','')) for x in d.get('items',[]))
        m=re.search(p,t)
        if m: print(name,'hal',i,t[max(0,m.start()-150):m.start()+200]); json.dump(d,open(f'ann_{name}_{i}.json','w')); json.dump(it[i],open(f'can_{name}_{i}.json','w'))
print(name,'selesai',round(time.time()-T),'dtk')
