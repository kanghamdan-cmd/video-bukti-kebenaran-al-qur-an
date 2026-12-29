import json,re,urllib.request,concurrent.futures as cf
it=json.load(open('i.json'))['items'];print(len(it))
def get(i):
    try:return i,json.loads(urllib.request.urlopen(urllib.request.Request(it[i]['annotations'][0]['id'],headers={'User-Agent':'curl/8'}),timeout=20).read())
    except Exception: return i,{'items':[]}
with cf.ThreadPoolExecutor(8) as ex:
    for i,d in ex.map(get,range(20,75)):
        t=' '.join(str(x['body'].get('value','')) for x in d.get('items',[]))
        if re.search(r'shadowy|we know everything|FULL KNOWLEDGE',t): 
            print(i,re.findall(r'.{0,60}(?:shadowy|we know everything|FULL KNOWLEDGE).{0,60}',t)); json.dump(d,open(f'ann{i}.json','w')); json.dump(it[i],open(f'can{i}.json','w'))
