from lib import *
import csv,json
for u in ('https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/Xplan/MapServer?f=json','https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/xplan_without_77_78/MapServer/1/query?where=1%3D1&returnCountOnly=true&f=json','https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/Xplan/MapServer/1?f=json'):
    try:x=S.get(u,timeout=60);print(u,x.status_code,x.text[:1500])
    except Exception as e:print(u,str(e)[:300])
j=S.get('https://www.over.org.il/api/v1/datasets/510e8644-ad67-4c6d-af35-fc5bb92b6b9f/versions/latest',timeout=60).json();print(json.dumps(j,ensure_ascii=False)[:1500])
csv.field_size_limit(10**9)
for r in j.get('resources',[]):
    if r.get('download_url'):
        dl('m.csv',r['download_url']);R=list(csv.DictReader(open('m.csv',encoding='utf-8-sig')));print(len(R),R[5],R[-5]);break
j=S.get('https://www.over.org.il/api/v1/datasets/d9e8bdc0-4cb4-464d-a8a1-7e7938a00c0d/versions/latest',timeout=60).json();print(json.dumps(j,ensure_ascii=False)[:1500])
