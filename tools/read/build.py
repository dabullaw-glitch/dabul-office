#!/usr/bin/env python3
# Daily readings for the English reading site (read/). Text files in tools/read/src/YYYY-MM-DD.txt -> read/books/d-YYYYMMDD.json + read/daily.json
# usage: python3 tools/read/build.py [--root <repo root>]   Exits 1 and names every problem; writes nothing then.
import json,re,sys,os,glob
root=sys.argv[sys.argv.index('--root')+1] if '--root' in sys.argv else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
here=os.path.dirname(os.path.abspath(__file__)); site=os.path.join(root,'read')
T={'business','money','investing','economy','success','marketing','realestate','negotiation','people','tech','health','fun'}
D=json.load(open(os.path.join(site,'dict.json'))); W=re.compile(r"[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*")
bad=[]; out=[]; idx=[]
def known(w,g):
    k=w.lower().replace('’',"'"); b=re.sub(r"'s$",'',k)
    return any(x in D['L'] or x in D['F'] or x in g for x in (k,b))
for f in sorted(glob.glob(os.path.join(here,'src','20*.txt'))):
    n=os.path.basename(f)[:-4]; e=lambda m:bad.append(n+': '+m)
    if not re.fullmatch(r'\d{4}-\d\d-\d\d',n): e('bad file name'); continue
    a=open(f,encoding='utf-8').read().split('\n---\n')
    if len(a)!=3: e('needs 3 parts divided by a line ---'); continue
    H={};src=[]
    for l in a[0].strip().split('\n'):
        k,_,v=l.partition(':'); v=v.strip()
        if k=='src': s=[x.strip() for x in v.split('|')]; src.append(s); (len(s)==2 and s[1].startswith('https://')) or e('src: name | https link')
        else: H[k.strip()]=v
    for k in('topic','level','en','he','d'):
        if not H.get(k): e('missing '+k)
    if H.get('topic') not in T: e('topic must be one of '+' '.join(sorted(T)))
    if H.get('level') not in('1','2','3'): e('level 1, 2 or 3')
    if not src: e('no sources')
    P=[];Q=[]
    for l in [x.strip() for x in a[1].split('\n') if x.strip()]:
        if l.startswith('= '):
            if len(Q)!=len(P)-1: e('translation without a paragraph: '+l[:40])
            Q.append(l[2:])
        else:
            if len(Q)!=len(P): e('paragraph without a translation before: '+l[:40]); Q.append('')
            P.append(l)
    if len(P)!=len(Q): e('last paragraph has no translation')
    g={}
    for l in [x for x in a[2].strip().split('\n') if x.strip()]:
        k,_,v=l.partition(' = '); g[k.strip().lower()]=v.strip()
        if not v: e('glossary line: '+l)
    en=' '.join(P); he=' '.join(Q)+' '+H.get('he','')+' '+H.get('d','')+' '+' '.join(s[0] for s in src)
    w=len(en.split())
    if not 270<=w<=(440 if n=='2026-12-26' else 350): e('%d words, needs 270 to 350 (one story = the whole 10 minutes, he reads about 40 words a minute)'%w)
    if re.search('[\u2013\u2014]',en+he): e('long dash found')
    if re.search('[A-Za-z]',he): e('English letters in the Hebrew: '+str(re.findall('[A-Za-z]+',he)[:5]))
    low=sorted({x for x in W.findall(re.sub(r'\d+s\b|T-shirts?|S&P','',en)) if not known(x,g) and x[0].islower()})
    if low: e('words with no meaning, add them to the glossary: '+', '.join(low))
    if any(len(p.split())>60 for p in P): e('a paragraph is longer than 60 words')
    i='d-'+n.replace('-','')
    out.append((i,{'id':i,'parts':[{'c':H.get('en'),'n':1,'j':1,'k':1,'w':w,'p':P,'h':Q,'g':g,'src':src}]}))
    idx.append({'id':i,'en':H.get('en'),'he':H.get('he'),'d':H.get('d'),'t':H.get('topic'),'l':int(H.get('level') or 1),'w':w})
seen={}
for x in idx:
    if x['en'] in seen: bad.append('same title twice: '+x['en'])
    seen[x['en']]=1
if bad: print('\n'.join(bad)); sys.exit(1)
for i,j in out: json.dump(j,open(os.path.join(site,'books',i+'.json'),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump(idx,open(os.path.join(site,'daily.json'),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('ok',len(idx),'readings',[(x['id'],x['w']) for x in idx][-8:])
