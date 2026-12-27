import json,csv,collections,subprocess,math,os,sys,re,glob,zipfile,gzip
import numpy as np
from lib import *
from shapely.geometry import shape,mapping,Point;from shapely import wkt;from shapely.strtree import STRtree
from scipy.spatial import cKDTree
from pyproj import Transformer
csv.field_size_limit(10**9);TR=Transformer.from_crs(2039,4326,always_xy=True)
R=lambda v,n=5:round(float(v),n)
def num(v):
    try:
        x=float(v);return x if math.isfinite(x) else None
    except Exception:return None
rows=lambda f,e='utf-8-sig':csv.DictReader(open(f,encoding=e,errors='replace'))
def ring(g,tol=.00003):
    g=g.simplify(tol) if tol else g
    if g.is_empty:return None
    m=mapping(g)
    if m['type'] not in('Polygon','MultiPolygon'):return None
    f=lambda c:[[R(a[0]),R(a[1])] for a in c]
    return {'type':m['type'],'coordinates':[f(c) for c in m['coordinates']] if m['type']=='Polygon' else [[f(c) for c in p] for p in m['coordinates']]}
bb=lambda g:[R(x) for x in g.bounds]
# ---------- statistical areas, city census, police files
dl('sa.geojson','38170565-2f08-4634-b057-182076833c4b/v1/10a5c901_2022_-_2022.geojson');dl('sett.csv','32f9f1ee-13db-4e24-ba91-95a8adbe3e1f/v1/3864aa26_file.csv')
dl('c24.csv','a7958e37-2086-4514-a302-48fc1e71d687/v2/7e689463_2024.csv');dl('c25.csv','69a37f7d-b7c0-4563-9aaf-0e928322d0af/v4/8e4169ac_2025.csv')
PF='pop_approx age0_19_pcnt age20_64_pcnt age65_pcnt age_median rent_pcnt own_pcnt Parking_pcnt size_avg europe_pcnt africa_pcnt israel_pcnt asia_pcnt america_pcnt employeesAnnual_medWage WrkY_pcnt AcadmCert_pcnt WrkOutLoc_pcnt SelfEmpl_pcnt'.split()
C={};CT={}
for y in ('24','25'):
    ids=collections.defaultdict(set);gr=collections.defaultdict(lambda:collections.defaultdict(set));ci=collections.defaultdict(set);cm=collections.defaultdict(int)
    n=0
    for r in rows(f'c{y}.csv'):
        n+=1;i=r['FictiveIDNumber'];s=num(r['StatisticAreaKod']);c=num(r['YeshuvKod'])
        if c:ci[int(c)].add(i)
        if s:ids[int(s)].add(i);gr[int(s)][r['StatisticGroup']].add(i)
    C[y]={s:[len(v),{k:len(x) for k,x in gr[s].items()}] for s,v in ids.items()};CT[y]={c:len(v) for c,v in ci.items()}
    print('crime',y,n,'areas',len(C[y]),'netanya 74000112',C[y].get(74000112),'city',CT[y].get(7400))
F=json.load(open('sa.geojson'))['features'];SA=[];byc=collections.defaultdict(list)
for f in F:
    p=f['properties'];g=shape(f['geometry']);sa=int(p['YISHUV_STAT_2022']);c=int(p['SEMEL_YISHUV'])
    P={k:num(p.get(k)) for k in PF};P={k:v for k,v in P.items() if v is not None}
    for k,a in(('Religion_Stat_Txt','rel'),('hh_MidatDatiyut_Name','dat'),('shem_eretz1','from')):
        if p.get(k):P[a]=p[k]
    c5=C['25'].get(sa);c4=C['24'].get(sa);pop=P.get('pop_approx') or 0
    rate=round(c5[0]/pop*1000,1) if c5 and pop>800 else None
    SA.append((sa,c,g,P,c5,c4,rate));byc[c].append(g)
rates=collections.defaultdict(list)
for s in SA:
    if s[6] is not None:rates[s[1]].append(s[6])
print('sa',len(SA),'with crime',sum(1 for s in SA if s[4]))
def G():
    for sa,c,g,P,c5,c4,rate in SA:yield [sa,c,*bb(g),ring(g),P,c5,c4[0] if c4 else None,rate]
out('sa',G())
CITY={}
for r in rows('sett.csv'):
    c=num(r['SETL_CODE'])
    if not c:continue
    c=int(c);f=lambda k,d=0:(lambda v:None if v is None else (round(v) if d==0 else round(v,d)))(num(r.get(k)))
    pop=num(r['pop_approx']);t=CT['25'].get(c)
    CITY[c]=dict(name=r['HEB_NAME'],pop=f('pop_approx'),age_median=f('age_median'),age65=f('age65_pcnt'),rent=f('rent_pcnt'),parking=f('Parking_pcnt'),wage=f('employeesAnnual_medWage'),work=f('WrkY_pcnt'),acad=f('AcadmCert_pcnt'),out=f('WrkOutLoc_pcnt'),self=f('SelfEmpl_pcnt'),size=f('size_avg',1),crime=round(t/pop*1000) if t and pop and pop>800 else None,europe=f('europe_pcnt',1),africa=f('africa_pcnt',1),israel=f('israel_pcnt',1),asia=f('asia_pcnt',1),america=f('america_pcnt',1))
print('netanya',CITY.get(7400));print('tel aviv',CITY.get(5000));print('jerusalem',CITY.get(3000))
# ---------- places: map volunteers, stops, schools
import osmium
from osmium.filter import KeyFilter
PO={'pharmacy':'ph','clinic':'cl','doctors':'cl','hospital':'hos','supermarket':'food','convenience':'food','greengrocer':'food','bakery':'food','mall':'mall','marketplace':'mall','bank':'bank','post_office':'bank','library':'lib','community_centre':'lib','park':'park','garden':'park','playground':'park','beach':'beach','theatre':'cult','museum':'cult','cinema':'cult','place_of_worship':'syn'}
GAP={'ph':60,'cl':40,'hos':300,'food':25,'mall':60,'bank':30,'lib':60,'cult':60,'syn':30}
RD={'motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','pedestrian','service'}
dl('il.pbf','https://download.geofabrik.de/asia/israel-and-palestine-latest.osm.pbf')
pois=[];bld=collections.defaultdict(list);road=collections.defaultdict(list);big=collections.defaultdict(list);res=[];coast=0;nb=0
TL=lambda la,lo:(int(la*200),int(lo*200))
def sub(t):
    for k in('amenity','shop','leisure','natural','tourism','healthcare'):
        v=t.get(k)
        if v in PO:return PO[v]
    return None
def name(t):return t.get('name:he') or t.get('name')
fp=osmium.FileProcessor('il.pbf').with_locations().with_areas()
for o in fp:
    t=o.tags
    if o.is_node():
        if len(t):
            s=sub(t)
            if s:pois.append((s,name(t),o.lat,o.lon))
        continue
    if o.is_way():
        h=t.get('highway') or ('rail' if t.get('railway')=='rail' and not t.get('tunnel') and t.get('service') is None else None)
        if h in RD or h=='rail':
            try:c=[(n.location.lat,n.location.lon) for n in o.nodes if n.location.valid()]
            except Exception:continue
            if len(c)<2:continue
            la=sum(x[0] for x in c)/len(c);lo=sum(x[1] for x in c)/len(c)
            if h in('residential','living_street'):res.append((la,lo))
            if h in('motorway','trunk','rail'):
                for i in range(len(c)-1):big[(int(c[i][0]*20),int(c[i][1]*20))].append((1 if h=='rail' else 0,c[i],c[i+1]))
            if h not in('rail','service'):
                w=7 if h in('residential','living_street','pedestrian') else 12
                for k in {TL(*x) for x in c}|{TL(la,lo)}:road[k].append((o.id,w,c))
        continue
    if o.is_area():
        s=sub(t)
        if not s and 'building' not in t:continue
        try:
            rr=next(iter(o.outer_rings()));c=[(n.lat,n.lon) for n in rr]
        except Exception:continue
        if len(c)<4:continue
        la=(min(x[0] for x in c)+max(x[0] for x in c))/2;lo=(min(x[1] for x in c)+max(x[1] for x in c))/2
        if s:pois.append((s,name(t),la,lo))
        if 'building' in t:
            from shapely.geometry import Polygon
            pg=Polygon(c).simplify(.000008)
            if pg.is_empty or pg.geom_type!='Polygon' or pg.area<2.5e-9:continue
            lv=num(t.get('building:levels'));bld[TL(la,lo)].append((round(lv) if lv and lv<100 else 0,list(pg.exterior.coords)));nb+=1
print('osm pois',len(pois),'buildings',nb,'tiles',len(bld),'res roads',len(res),'big tiles',len(big),flush=True)
dl('stops.csv','61bf506b-dd75-459f-b036-3b73c3993c58/v2/1aef252e_file.csv')
ST=[]
for r in rows('stops.csv'):
    t=r['StationTypeName'];la=num(r['Lat']);lo=num(r['Long'])
    if not la or not lo:continue
    if t=='רכבת ישראל':ST.append(('rail','תחנת רכבת',la,lo))
    elif t=='רכבת קלה':ST.append(('rail','תחנת רכבת קלה',la,lo))
    elif t in('תחנה רגילה','מסוף','מטרונית / BRT'):ST.append(('stop',None,la,lo))
dl('sch.csv','https://www.over.org.il/api/append/f0e82f24-eda4-4384-acd0-0263b81c44dd/download.csv?current=true')
s0=list(rows('sch.csv'));print('schools',len(s0),{k:v for k,v in list(s0[3].items())})
json.dump(None,open('x','w'))
col=lambda *ks:next((k for k in s0[0] if any(x in k for x in ks)),None)
KX,KY=col('ITM_X','X_','x_','קואורדינטת x','UTM_X','X'),col('ITM_Y','Y_','y_','UTM_Y','Y');print('xy cols',KX,KY)
import pickle
pickle.dump((SA,CITY,rates,pois,dict(bld),dict(road),dict(big),res,ST,s0),open('/tmp/s2.pkl','wb'))
