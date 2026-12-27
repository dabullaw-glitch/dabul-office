import json,csv,collections,math,os,sys,re,gzip,time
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

SCH=[];bad=0
for r in rows('sch.csv'):
    m=re.match(r'POINT\(([\d.]+) ([\d.]+)\)',r.get('geom') or '')
    if not m or r['TEUR_STATUS_GEOCODE']=='מוקם במרכז ישוב':bad+=1;continue
    lo,la=float(m[1]),float(m[2]);l=r['TEUR_SHLAV_HINUH'];k=r['TEUR_TAT_SUG_MISGERET'];n=r['SHEM_MOSAD'].strip()
    if l.startswith('גן'):SCH.append(('kg',None,la,lo))
    if k=='בית ספר':
        if 'יסודי' in l:SCH.append(('prim',n,la,lo))
        if 'עליונה' in l or 'חט"ב' in l:SCH.append(('sec',n,la,lo))
print('schools',collections.Counter(x[0] for x in SCH),'without a real point',bad)
# one place marked twice counts once
def dedupe(L,gap):
    o=[];g=collections.defaultdict(list)
    for x in L:
        k=(int(x[2]*200),int(x[3]*200))
        if any(math.hypot((x[2]-y[2])*110900,(x[3]-y[3])*94000)<=gap for a in(-1,0,1) for b in(-1,0,1) for y in g[(k[0]+a,k[1]+b)]):continue
        g[k].append(x);o.append(x)
    return o
ALL=collections.defaultdict(list)
for x in pois+ST+SCH:ALL[x[0]].append(x)
for k,v in GAP.items():ALL[k]=dedupe(ALL[k],v)
print('places',{k:len(v) for k,v in ALL.items()})
cell=lambda la,lo:int(la*100)*10000+int(lo*100)
names_needed={'prim','sec','cl','hos','mall','lib','cult','beach','park','rail'}
out('poi',([k,(n if k in names_needed else None),R(la),R(lo),cell(la,lo)] for k,v in ALL.items() for _,n,la,lo in v))
# ---------- neighbourhood scores: every residential street of the city, by distance and number of places
XY=lambda L:np.array([[x[2]*110900,x[3]*94000] for x in L]) if L else np.zeros((1,2))
T={k:cKDTree(XY(v)) for k,v in ALL.items()}
CAP=dict(prim=1900,sec=1900,ph=1900,cl=1900,park=1900,hos=20000,rail=20000,beach=20000,mall=6000,lib=6000)
near=lambda k,q:-np.minimum(T[k].query(q)[0],CAP[k]);cnt=lambda k,q,r:np.array([len(a) for a in T[k].query_ball_point(q,r)],float)
MT={'חינוך':[('n','prim'),('n','sec'),('c','kg',500)],'בריאות':[('n','cl'),('n','ph'),('n','hos')],'חנויות ושירותים':[('c','food',600),('n','mall'),('c','bank',1000),('n','lib')],'תחבורה':[('c','stop',400),('n','rail')],'ים וירוק':[('n','beach'),('n','park')]}
geo=[g for s in SA for g in [s[2]]];tr=STRtree(geo);q=np.array(res);a,b=tr.query(np.array([Point(x[1],x[0]) for x in res],dtype=object),predicate='within')
RC=collections.defaultdict(list)
for i,j in zip(a,b):RC[SA[j][1]].append(res[i])
QS=np.linspace(0,1,51);SCO={}
for c,L in RC.items():
    Q=np.array(L)*[110900,94000];Q=Q[cnt('stop',Q,700)>0]
    if len(Q)<40:continue
    if len(Q)>3000:Q=Q[np.random.default_rng(5).choice(len(Q),3000,replace=False)]
    o={}
    for k,ms in MT.items():
        V=[near(m[1],Q) if m[0]=='n' else cnt(m[1],Q,m[2]) for m in ms];av=np.zeros(len(Q))
        for v in V:
            ss=np.sort(v);av+=(np.searchsorted(ss,v,'left')+np.searchsorted(ss,v,'right'))/2/len(v)
        av/=len(V);o[k]=[[[round(float(x)) for x in np.quantile(v,QS)] for v in V],[round(float(x),3) for x in np.quantile(av,QS)]]
    SCO[c]=o
print('score cities',len(SCO))
out('city2',([c,CITY.get(c),sorted(rates.get(c,[])),SCO.get(c)] for c in set(CITY)|set(SCO)))
# ---------- map tiles, only near places where people live
live=STRtree([g for s,g in zip(SA,geo) if (s[3].get('pop_approx') or 0)>0]);tk=[k for k in bld if 29<k[0]/200<33.5]
a,_=live.query(np.array([Point(k[1]/200+.0025,k[0]/200+.0025).buffer(.004) for k in tk],dtype=object),predicate='intersects');keep={tk[i] for i in set(a.tolist())};print('tiles kept',len(keep))
def clip(c,k):
    la0,lo0=k[0]/200-.0008,k[1]/200-.0008;la1,lo1=la0+.0066,lo0+.0066;o=[];cur=[]
    for i in range(len(c)-1):
        p,q=c[i],c[i+1]
        if max(p[0],q[0])<la0 or min(p[0],q[0])>la1 or max(p[1],q[1])<lo0 or min(p[1],q[1])>lo1:
            if len(cur)>1:o.append(cur)
            cur=[]
        else:
            if not cur:cur=[p]
            cur.append(q)
    if len(cur)>1:o.append(cur)
    return o
I=lambda v,b:round((v-b)*1e5)
def tiles():
    for k in keep:
        la0,lo0=k[0]/200,k[1]/200
        B=[[lv]+[z for x,y in g for z in(I(x,la0),I(y,lo0))] for lv,g in bld[k]]
        W=[[w]+[z for x,y in p for z in(I(x,la0),I(y,lo0))] for i,w,c in road.get(k,[]) for p in clip(c,k)]
        yield [k[0],k[1],B,W]
out('tile',tiles())
out('big',([k[0],k[1],[[t,R(a[0]),R(a[1]),R(b[0]),R(b[1])] for t,a,b in v]] for k,v in big.items() if 29<k[0]/20<33.6))
# ---------- official layers: flood, antiquities, soil, renewal, plans
GEO=[]
dl('flood.csv','3c293ad0-75f5-4095-aad1-a3095c356902/v1/9364c2cd_file.csv');dl('ant.csv','9f1bfd3e-0f8e-468d-9ffb-8e4b01707ebb/v1/c66a9790_csv');dl('soil.csv','b9b601fd-9870-4b4b-89ab-84dd40f4366c/v1/e4ab3218_file.csv');dl('ren.csv','7224f67f-c7ea-467d-af2e-871c3334141a/v2/99cb68d4_file.csv');dl('ren.gz','fbc765da-053d-4622-98c1-3cdad0c28253/v1/0df25053_file.geojson.gz')
def add(kind,g,p,tol):
    r=ring(g,tol)
    if r:GEO.append([kind,*bb(g),r,p])
for r in rows('flood.csv'):
    if r.get('geometry_wkt'):add('flood',wkt.loads(r['geometry_wkt']),None,.00005)
nn=0
for r in rows('ant.csv'):
    d=(r.get('atar_heb_desc') or '').strip() or (r.get('ata_shem') or '').strip()
    if r.get('geometry_wkt') and d:
        try:add('antiq',wkt.loads(r['geometry_wkt']).buffer(0),d[:160],.00005)
        except Exception:nn+=1
for r in rows('soil.csv'):
    x,y=num(r['x']),num(r['y'])
    if not x or x<1e5 or r['legend'].startswith('סיים'):continue
    lo,la=TR.transform(x,y);GEO.append(['soil',R(lo),R(la),R(lo),R(la),None,[(r['name'] or r['address'] or 'אתר')[:90],r['legend']]])
stt={r['MisparMitham']:r for r in rows('ren.csv')}
d=open('ren.gz','rb').read()
try:d=gzip.decompress(d)
except Exception:pass
for f in json.loads(d)['features']:
    p=f['properties'];n,a_,t=num(p.get('yachadKaya')),num(p.get('YachadTosa')),num(p.get('yachadMutz'));t=t or (n+a_ if n and a_ else None)
    if not n or not t or t<=n:continue
    x=stt.get(str(p.get('MisparProj')));s_=re.sub(r'\s+',' ',(x or {}).get('Status') or '').strip()
    try:add('renew',shape(f['geometry']).buffer(0),[p.get('ShemMitcha'),round(n),round(t),(s_ if len(s_)<60 else '') or None,p.get('TeurMaslul')],.00004)
    except Exception:nn+=1
U='https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/Xplan/MapServer/1/query';last=0;PL=[];ex=collections.Counter()
while True:
    for t in range(5):
        try:
            j=S.get(U,params=dict(where=f'objectid>{last}',orderByFields='objectid',outFields='*' if last==0 else 'objectid,pl_number,internet_short_status,pl_date_8,quantity_delta_125,pl_area_dunam',returnGeometry='true',outSR=4326,maxAllowableOffset=.0003,geometryPrecision=5,resultRecordCount=1000,f='json'),timeout=180).json()
            if 'features' in j:break
            print('plans',str(j)[:200])
        except Exception as e:print('plans',str(e)[:120])
        time.sleep(8*(t+1))
    else:break
    F2=j['features']
    if last==0 and F2:print({k:v for k,v in F2[0]['attributes'].items() if v not in(None,'',0)})
    if not F2:break
    for f in F2:
        a=f['attributes'];last=max(last,a['objectid']);rr=(f.get('geometry') or {}).get('rings');ex[a['internet_short_status']]+=1
        if not rr or (a['pl_area_dunam'] or 0)>100:continue
        xs=[p[0] for p in rr[0]];ys=[p[1] for p in rr[0]];s_=a['internet_short_status'] or '';y=a['pl_date_8'];y=time.gmtime(y/1000).tm_year if y else 0
        k=1 if s_ in('פרסום אישור','התכנית אושרה') and y>=2015 else 0 if s_ in('קיום תנאי סף','בתהליך הפקדה','פרסום הפקדה','החלטה בדיון') else None
        if k is None:continue
        lo,la=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2;PL.append(['plan',R(lo),R(la),R(lo),R(la),None,[k,round(a['quantity_delta_125'] or 0)]])
    time.sleep(1.2)
print('plans',len(PL),ex.most_common(25));GEO+=PL
print('geo',collections.Counter(x[0] for x in GEO),'bad',nn)
out('geo',GEO)
publish()
