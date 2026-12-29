import json,re,unicodedata
q=json.load(open('npm/node_modules/quran-json/dist/quran_id.json'))
def g(s,a): 
    v=q[s-1]['verses'][a-1]; return v['text'],v['translation']
alt={}
for e in ['ara-quranuthmanihaf','ara-quransimple','ind-indonesianislam']:
    try: alt[e]={(v['chapter'],v['verse']):v['text'] for v in json.load(open(f'q2/{e}.json'))['quran']}
    except Exception as x: print(e,x)
sk=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s).replace('ٱ','ا') if 'ء'<=c<='ي' and c!='ـ')
for r in [(29,48),(2,23),(30,2),(30,3),(30,4),(4,82),(23,14),(25,53)]:
    t,tr=g(*r); print(r,t,'\n  ID:',tr)
    for e in alt: print('  ',e,alt[e].get(r), '' if 'ind' in e else sk(alt[e][r])==sk(t))
n=[len(c['verses']) for c in q]; print(len(n),sum(n),min(n),[i+1 for i,x in enumerate(n) if x==3],n)
