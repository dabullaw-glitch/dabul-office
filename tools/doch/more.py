import requests,zipfile,io,gzip,json,csv,duckdb
B='https://pub-63c02556dabd4956af9500eb8fe7198c.r2.dev/datasets/';H={'User-Agent':'Mozilla/5.0 dabul-office report builder'}
g=lambda u:requests.get(u if u.startswith('http') else B+u,headers=H,timeout=900).content
b=g('d9e8bdc0-4cb4-464d-a8a1-7e7938a00c0d/v1/02c54ab4_xplan.zip');z=zipfile.ZipFile(io.BytesIO(b));print('xplan',len(b),[(i.filename,i.file_size) for i in z.infolist()][:20])
open('x.zip','wb').write(b);z.extractall('xp')
duckdb.sql('install spatial;load spatial')
import glob
for f in glob.glob('xp/**/*.*',recursive=True):
    if f.lower().endswith(('.shp','.csv','.gdb','.gpkg','.geojson')):
        try:
            t=f"st_read('{f}')" if not f.endswith('.csv') else f"read_csv('{f}',all_varchar=true)"
            print(f,duckdb.sql(f'select count(*) from {t}').fetchall()); c=duckdb.sql(f'describe select * from {t}').fetchall();r=duckdb.sql(f'select * from {t} limit 1').fetchall()[0];print([(a[0],str(x)[:50]) for a,x in zip(c,r)])
        except Exception as e: print(f,str(e)[:200])
for u in ('fbc765da-053d-4622-98c1-3cdad0c28253/v1/06043c67_file.geojson.gz','fbc765da-053d-4622-98c1-3cdad0c28253/v1/0df25053_file.geojson.gz'):
    d=g(u)
    try:d=gzip.decompress(d)
    except Exception:pass
    j=json.loads(d);print(u,len(j['features']),j['features'][0]['properties'],str(j['features'][0]['geometry'])[:120])
b=g('https://data.gov.il/dataset/55ef9f65-c6af-47c8-8f0f-7ce6990420ad/resource/2055063b-93e8-4d6a-b2c5-c253d18c0cf6/download/mosdot_edu.csv');print('schools',len(b),b[:3]);
for e in('utf-8-sig','cp1255'):
    try:print(e,b.decode(e)[:900]);break
    except Exception as x:print(e,str(x)[:80])
b=g('69a37f7d-b7c0-4563-9aaf-0e928322d0af/v4/8e4169ac_2025.csv');print('crime25',len(b),b[:700].decode('utf-8','replace'))
for u in('https://download.geofabrik.de/asia/israel-and-palestine-latest.osm.pbf','https://www.cbs.gov.il/he/publications/Pages/2026/price.aspx'):
    try:r=requests.head(u,headers=H,timeout=40,allow_redirects=True);print(u,r.status_code,r.headers.get('content-length'))
    except Exception as e:print(u,str(e)[:100])
