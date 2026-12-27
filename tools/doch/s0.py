import requests,json,subprocess,re,os
B='https://pub-63c02556dabd4956af9500eb8fe7198c.r2.dev/datasets/';H={'User-Agent':'Mozilla/5.0 dabul-office report builder (dabullaw.co.il)'}
S=requests.Session();S.headers.update(H)
def meta(i):
    j=S.get(f'https://www.over.org.il/api/v1/datasets/{i}/versions/latest',timeout=90).json();return j
j=meta('fd06f5ae-8a4f-4120-b275-8a514ad23499');r=j['resources'];print('tax files',len(r),j.get('detected_at'),[ (x.get('name'),x.get('download_url')) for x in r[:3]],sum(1 for x in r if x.get('download_url')))
j=meta('f0e82f24-eda4-4384-acd0-0263b81c44dd');print('schools',json.dumps(j,ensure_ascii=False)[:1800])
for u in ('https://www.over.org.il/api/v1/datasets/f0e82f24-eda4-4384-acd0-0263b81c44dd/download.csv','https://www.over.org.il/api/datasets/f0e82f24-eda4-4384-acd0-0263b81c44dd/download.csv','https://www.over.org.il/api/v1/datasets/f0e82f24-eda4-4384-acd0-0263b81c44dd/versions/1/download.csv'):
    x=S.get(u,timeout=300);print(u,x.status_code,len(x.content),x.content[:600].decode('utf-8','replace') if x.ok else x.text[:120])
import duckdb
def dl(n,u):
    with S.get(B+u,stream=True,timeout=900) as x:
        with open(n,'wb') as f:
            for c in x.iter_content(1<<20):f.write(c)
dl('gov.parquet','4174aac2-c8b2-443e-9425-3773ce47c8da/v1/681067a3_file.parquet')
duckdb.sql('install spatial;load spatial')
q=lambda s:print(duckdb.sql(s).fetchall())
q("select dealNatureDescription,count(*) from 'gov.parquet' group by 1 order by 2 desc limit 25")
q("select propertyTypeDescription,count(*) from 'gov.parquet' group by 1 order by 2 desc limit 15")
q("select min(dealDate),max(dealDate),count(*) filter(where dealDate>'2023-09-01'),count(*) filter(where gushNum>0),count(*) filter (where streetNameHeb is not null) from 'gov.parquet'")
q("select st_astext(geometry),floorNo,houseNum,streetNameHeb,settlementNameHeb,settlementId from 'gov.parquet' where streetNameHeb is not null and floorNo is not null limit 4")
dl('sa.geojson','38170565-2f08-4634-b057-182076833c4b/v1/10a5c901_2022_-_2022.geojson')
j=json.load(open('sa.geojson'));print('sa',len(j['features']),j.get('crs'),str(j['features'][5]['properties'])[:300],str(j['features'][5]['geometry'])[:100])
dl('stops.csv','61bf506b-dd75-459f-b036-3b73c3993c58/v2/1aef252e_file.csv')
q("select StationTypeName,StationOperatorTypeName,count(*) from read_csv('stops.csv',all_varchar=true) group by 1,2 order by 3 desc")
dl('x.zip','d9e8bdc0-4cb4-464d-a8a1-7e7938a00c0d/v1/02c54ab4_xplan.zip')
subprocess.run('sudo apt-get -qq update && sudo apt-get -qq install -y gdal-bin >/dev/null; unzip -q x.zip; ogrinfo XPlan.gdb | head -20',shell=True)
L=[l.split(': ')[1].split(' (')[0] for l in subprocess.run('ogrinfo XPlan.gdb',shell=True,capture_output=True,text=True).stdout.splitlines() if re.match(r'^\d+: ',l) or l.startswith('Layer: ')]
print(L)
for l in L: subprocess.run(['ogrinfo','-so','XPlan.gdb',l])
for l in L: subprocess.run(['ogrinfo','XPlan.gdb',l,'-where',"pl_number='תמל/ 2025'",'-geom=NO','-q'])
