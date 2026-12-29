import json,re,urllib.request,concurrent.futures as cf,sys,time
k,pat,lo,hi=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); it=json.load(open(f'i_{k}.json'))['items']; T=time.time()
def get(i):
    for _ in range(2):
        try:return i,json.loads(urllib.request.urlopen(urllib.request.Request(it[i]['annotations'][0]['id'],headers={'User-Agent':'curl/8'}),timeout=12).read())
        except Exception: pass
    return i,{'items':[]}
ex=cf.ThreadPoolExecutor(12)
for i,d in ex.map(get,range(lo,min(hi,len(it)))):
    t=' '.join(str(x['body'].get('value','')) for x in d.get('items',[]))
    if re.search(pat,t): print(k,'HAL',i,t[max(0,re.search(pat,t).start()-80):][:200],flush=True); json.dump(d,open(f'ann_{k}_{i}.json','w')); json.dump(it[i],open(f'can_{k}_{i}.json','w'))
    if time.time()-T>60: print(k,'berhenti di',i); break
