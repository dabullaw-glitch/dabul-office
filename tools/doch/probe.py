import requests,time,re,json
S=requests.Session();S.headers['User-Agent']='dabul-office report builder (dabullaw.co.il)'
L=[];o=0
while True:
    r=S.get('https://www.over.org.il/api/v1/datasets',params={'limit':100,'offset':o},timeout=60)
    if r.status_code==429: time.sleep(int(r.headers.get('Retry-After','30'))+1);continue
    j=r.json();L+=j['items'];o+=100
    if o>=j['total']:break
    time.sleep(3.2)
print('n',len(L))
P=re.compile('סטטיסטי|מפקד|פשיעה|פליל|מוסדות|בתי ספר|התחדשות|עתיקות|הצפ|תחנות|תחנה|מזוהמ|זיהום|רחובות|שכר דירה|גבולות|כתובות|מבנים|תכניות|תוכניות|מדלן|ממוצע מחיר')
for x in L:
    if P.search(x['title']) or x['id'][:8] in('a225ac29','693e114c','9f1bfd3e'): print(x['id'],'|',x['title'][:90],'|',x['source_type'],'|',x['file_formats'],'|',(x['organization'] or {}).get('title'),'|',x['source_url'][:110])
for u in ('https://data.gov.il/api/3/action/package_search?q=crime','https://download.geofabrik.de/asia/israel-and-palestine-latest.osm.pbf','https://pub-63c02556dabd4956af9500eb8fe7198c.r2.dev/datasets/4174aac2-c8b2-443e-9425-3773ce47c8da/v1/681067a3_file.parquet'):
    try: r=S.head(u,timeout=30,allow_redirects=True);print(u[:70],r.status_code,r.headers.get('content-length'))
    except Exception as e: print(u[:70],e)
