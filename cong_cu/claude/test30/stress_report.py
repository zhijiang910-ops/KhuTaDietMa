# Tổng hợp stress30: python3 -I stress_report.py v1.jsonl v2.jsonl
import json,sys,statistics as st
def load(p):
    r=[json.loads(l) for l in open(p) if l.strip()];return [x for x in r if 'ph' in x],[x for x in r if 'done' in x or 'err' in x]
def grp(rows,f):return [x for x in rows if f(x)]
def m(v):return round(st.mean(v),1) if v else None
def md(v):return round(st.median(v),1) if v else None
out={}
for p in sys.argv[1:]:
    rows,meta=load(p);tag=p.split('_')[1]
    d={'mẫu':len(rows),'phút':round(rows[-1]['t']/60,1),'chu kỳ':rows[-1]['cyc'],'meta':meta[-1] if meta else None}
    for name,f in [('route',lambda x:x['ph'].startswith('route')),('lab+boss',lambda x:x['ph']=='lab50+boss'),('pause',lambda x:x['ph']=='pause')]:
        g=grp(rows,f);d[name]={'fps tb':m([x['fps'] for x in g]),'1%low trung vị':md([x['low1'] for x in g]),'1%low min':min([x['low1'] for x in g],default=None),'P95 trung vị':md([x['p95'] for x in g]),'P99 trung vị':md([x['p99'] for x in g]),'max':max([x['max'] for x in g],default=None),'khựng>50ms/mẫu':m([x['hitch'] for x in g]),'n mẫu':len(g)}
    lob=grp(rows,lambda x:x['ph']=='lobby' and x['force'])
    d['sảnh sau GC']={'heap MB đầu→cuối':[lob[0]['heap'],lob[-1]['heap']] if lob else None,'DOM live đầu→cuối':[lob[0]['live'],lob[-1]['live']] if lob else None,'CDP nodes đầu→cuối':[lob[0]['nodes'],lob[-1]['nodes']] if lob else None,'listener đầu→cuối':[lob[0]['lis'],lob[-1]['lis']] if lob else None,'timeout/interval đầu→cuối':[(lob[0]['to'],lob[0]['iv']),(lob[-1]['to'],lob[-1]['iv'])] if lob else None,'anim':[lob[0]['anim'],lob[-1]['anim']] if lob else None,'số mốc sảnh':len(lob)}
    d['heap max']=max([x['heap'] for x in rows if x['heap']] or [0]);d['DOM live max']=max(x['live'] for x in rows);d['CDP nodes max']=max(x['nodes'] for x in rows);d['listener max']=max(x['lis'] for x in rows)
    out[tag]=d
print(json.dumps(out,ensure_ascii=False,indent=1))
