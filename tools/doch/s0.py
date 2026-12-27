from lib import *
import csv,subprocess,collections
csv.field_size_limit(10**9)
dl('sch.csv','https://www.over.org.il/api/append/f0e82f24-eda4-4384-acd0-0263b81c44dd/download.csv?current=true')
r=list(csv.DictReader(open('sch.csv',encoding='utf-8-sig')));print(len(r),r[3]);
for k in r[0]:
    c=collections.Counter(x[k] for x in r)
    if len(c)<40:print(k,c.most_common(25))
dl('x.zip','d9e8bdc0-4cb4-464d-a8a1-7e7938a00c0d/v1/02c54ab4_xplan.zip')
subprocess.run('sudo apt-get -qq update >/dev/null; sudo apt-get -qq install -y gdal-bin >/dev/null 2>&1; unzip -q x.zip; ogr2ogr -f CSV g.csv XPlan.gdb gvul -select PL_NUMBER,PL_NAME,MAVAT_NAME,STATION,STATION_DESC,PL_AREA_DUNAM,QUANTITY_DELTA_125,PL_DATE_8,DEPOSITING_DATE,LAST_UPDATE,ENTITY_SUBTYPE_DESC 2>/dev/null; ls -la g.csv',shell=True)
r=list(csv.DictReader(open('g.csv')));print(len(r),r[0],r[9])
for k in('MAVAT_NAME','STATION_DESC','ENTITY_SUBTYPE_DESC'):print(k,collections.Counter(x[k] for x in r).most_common(30))
print(collections.Counter((x['PL_DATE_8'] or '-')[:4] for x in r).most_common(20));print(collections.Counter(x['LAST_UPDATE'][:4] for x in r))
for x in r:
    if x['PL_NUMBER'] in('408-0335018','408-0523910','408-0264242','408-0642348','תמל/ 2025'):print(x)
for f,u in(('s1.csv','b9b601fd-9870-4b4b-89ab-84dd40f4366c/v1/e4ab3218_file.csv'),('renew.csv','7224f67f-c7ea-467d-af2e-871c3334141a/v2/99cb68d4_file.csv')):
    dl(f,u);r=list(csv.DictReader(open(f,encoding='utf-8-sig')));print(f,r[1]);print([ (k,collections.Counter(x[k] for x in r).most_common(12)) for k in r[0] if len({x[k] for x in r})<30])
