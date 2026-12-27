import requests,json,os,time,subprocess
B='https://pub-63c02556dabd4956af9500eb8fe7198c.r2.dev/datasets/'
S=requests.Session();S.headers.update({'User-Agent':'Mozilla/5.0 dabul-office report builder (dabullaw.co.il)'})
def dl(n,u):
    if os.path.exists(n):return n
    for t in range(4):
        try:
            with S.get(u if u.startswith('http') else B+u,stream=True,timeout=900) as x:
                x.raise_for_status()
                with open(n+'.p','wb') as f:
                    for c in x.iter_content(1<<20):f.write(c)
            os.rename(n+'.p',n);print('got',n,os.path.getsize(n),flush=True);return n
        except Exception as e:print('retry',n,str(e)[:120]);time.sleep(15*(t+1))
    raise SystemExit('download '+n)
def out(name,rows,size=3_600_000):
    """rows -> name-000.json pieces, each a JSON array under size bytes"""
    os.makedirs('out',exist_ok=True);i=0;buf=[];n=0;tot=0
    def fl():
        nonlocal i,buf,n
        if buf:open(f'out/{name}-{i:03d}.json','w',encoding='utf8').write('['+',\n'.join(buf)+']');i+=1;buf=[];n=0
    for r in rows:
        s=json.dumps(r,ensure_ascii=False,separators=(',',':'));b=len(s.encode());
        if n+b>size:fl()
        buf.append(s);n+=b+2;tot+=b
    fl();print('OUT',name,i,'pieces',round(tot/1e6,1),'MB',flush=True);return i
def publish(tag='doch-data'):
    R='dabullaw-glitch/dabul-office'
    subprocess.run(f'gh release view {tag} -R {R} >/dev/null 2>&1 || gh release create {tag} -R {R} --prerelease --title "נתוני דוח דירה" --notes "קבצים מוכנים מתוך מאגרים ציבוריים: רשות המסים, המפות הממשלתיות, הלמ\\"ס, משטרת ישראל, משרדי ממשלה ואופן סטריט מאפ. דרך הארכיון גרסאות לעם."',shell=True)
    fs=sorted(os.listdir('out'));
    for i in range(0,len(fs),12):subprocess.run(['gh','release','upload',tag,'-R',R,'--clobber']+['out/'+f for f in fs[i:i+12]],check=True)
    print('PUBLISHED',len(fs))
