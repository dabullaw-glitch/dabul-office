import duckdb,json,re,subprocess,os,datetime as dt,collections,statistics as st
from lib import *;from floors import fl
con=duckdb.connect();q=lambda s:con.sql(s).fetchall()
con.sql('install spatial;load spatial')
m=S.get('https://www.over.org.il/api/v1/datasets/fd06f5ae-8a4f-4120-b275-8a514ad23499/versions/latest',timeout=90).json()
os.makedirs('tax',exist_ok=True)
for r in m['resources']:dl('tax/'+r['download_url'].split('/')[-1],r['download_url'])
dl('gov.parquet','4174aac2-c8b2-443e-9425-3773ce47c8da/v1/681067a3_file.parquet')
dl('addr.csv','88670e58-8320-41cf-8f30-b5856ee97f1b/v289/335cf38a_addresses.csv')
dl('sa.geojson','38170565-2f08-4634-b057-182076833c4b/v1/10a5c901_2022_-_2022.geojson')
con.sql("""create table tax as select try_cast(settlement_code as int) city,settlement cname,try_cast(gush as int) g,try_cast(chelka as int) h,sub_chelka sub,try_strptime(deal_date,'%d/%m/%Y')::date d,try_cast(deal_amount as double)::bigint p,deal_nature n,try_cast(portion as double) po,try_cast(year_built as int) y,try_cast(asset_area as double) a,try_cast(room_num as double) r from read_csv('tax/*.csv',all_varchar=true,ignore_errors=true) where try_cast(gush as int)>0""")
print('tax',q("select count(*),min(d),max(d),count(distinct city) from tax"),q("select n,count(*) from tax group by 1 order by 2 desc limit 14"))
con.sql("""create table gov as select settlementId::int city,settlementNameHeb cname,streetNameHeb st,houseNum::int ho,floorNo fl,assetArea::double a,dealAmount::bigint p,dealNatureDescription n,propertyTypeDescription pt,assetRoomNum::double r,dealDate::date d,gushNum::int g,parcelNum::int h,subParcelNum::int sub,st_y(st_centroid(geometry)) lat,st_x(st_centroid(geometry)) lon from 'gov.parquet' where gushNum>0""")
con.sql("delete from gov where d>current_date or d<'1990-01-01'")
print('gov',q("select count(*),max(d),count(*) filter(where lat between 29 and 34),count(*) filter(where d>'2026-08-01') from gov"))
con.sql("""create table ad as select try_cast(settlement_code as int) city,settlement_name cname,trim(street_name) st,try_cast(house_num as int) ho,coalesce(house_suffix,'') sx,try_cast(lat as double) lat,try_cast(lon as double) lon,try_cast(split_part(parcel_key,'-',1) as int) g,try_cast(split_part(parcel_key,'-',2) as int) gs,try_cast(split_part(parcel_key,'-',3) as int) h,point_source src from read_csv('addr.csv',all_varchar=true,ignore_errors=true,max_line_size=1000000)""")
print('ad',q("select count(*),count(*) filter(where lat>0),count(*) filter(where lat>0 and ho>0),count(distinct city) from ad"),q("select src,count(*) from ad group by 1 order by 2 desc limit 8"),q("select gs,count(*) from ad group by 1 order by 2 desc limit 4"))
names=dict(q("select city,mode(cname) from ad where city>0 group by 1"));tn=dict(q("select city,mode(cname) from tax where city>0 group by 1"))
for k,v in tn.items():names.setdefault(k,v)
if 2039 in names:names[2039]="קריית יערים (מוסד)"  # the source has its brackets reversed
# --- parcels: point, year, top floor, first address
P=collections.defaultdict(lambda:{'la':0,'lo':0,'n':0,'mf':None,'y':0,'ad':None,'c':0})
for g,h,la,lo,n,c,ad in q("select g,h,avg(lat),avg(lon),count(*),mode(city),min_by(st||' '||ho,ho) from ad where lat between 29 and 34 and g>0 and h>0 and coalesce(gs,0)=0 group by 1,2"):
    o=P[(g,h)];o.update(la=la,lo=lo,n=1,c=c,ad=ad)
for g,h,la,lo,c,fs,ad in q("select g,h,avg(lat),avg(lon),mode(city),list(distinct fl),mode(st||' '||ho) filter(where st is not null and ho>0) from gov where lat between 29 and 34 and h>0 group by 1,2"):
    o=P[(g,h)]
    if not o['n']:o.update(la=la,lo=lo,n=1)
    if c and not o['c']:o['c']=c
    if ad:o['ad']=ad
    f=[x for x in map(fl,fs or []) if x is not None and x<=60];
    if f:o['mf']=max(f)
APT="n='דירה בבית קומות' and po>=.999"
for g,h,y,c in q(f"select g,h,coalesce(median(y) filter(where d>=current_date-1200 and {APT}),median(y)),mode(city) from tax where y>1900 and y<2030 and h>0 group by 1,2"):
    o=P[(g,h)];o['y']=int(y);o['c']=o['c'] or c or 0
print('parcels',len(P),'xy',sum(1 for o in P.values() if o['n']))
# --- pool, last 40 months
gix={}
for g,h,d,p,f,s,ho in q("select g,h,d,p,fl,st,ho from gov where d>=current_date-1250"):gix[(g,h,d,p)]=(fl(f),f'{s} {ho}' if s and ho else None)
taxmax=dict(q("select city,max(d) from tax where d<=current_date group by 1"));gt=max(taxmax.values())
E0=dt.date(1970,1,1);D=[]
for c,g,h,sub,d,p,y,a,r in q(f"select city,g,h,sub,d,p,y,a,r from tax where d>=current_date-1250 and d<=current_date and {APT} and a between 30 and 260 and p>100000 and h>0"):
    o=P[(g,h)];x=gix.get((g,h,d,p));y=y if y and y>1900 else 0
    D.append([c or o['c'],g,h,int(sub) if (sub or '').isdigit() else 0,(d-E0).days,p,round(a,1),r or 0,y,x[0] if x else None,o['la'] if o['n'] else None,o['lo'] if o['n'] else None,(x and x[1]) or o['ad'],0])
nt=len(D)
for c,g,h,sub,d,p,a,r,f,s,ho in q("select city,g,h,sub,d,p,a,r,fl,st,ho from gov where d>=current_date-1250 and n='דירה בבית קומות' and a between 30 and 260 and p>100000 and h>0"):
    o=P[(g,h)];c=c or o['c']
    if d<=taxmax.get(c,gt):continue
    D.append([c,g,h,sub or 0,(d-E0).days,p,round(a,1),r or 0,o['y'],fl(f),o['la'] if o['n'] else None,o['lo'] if o['n'] else None,(f'{s} {ho}' if s and ho else o['ad']),1])
print('pool tax',nt,'gov',len(D)-nt)
by=collections.defaultdict(list)
for x in D:by[x[0]].append(x)
MD={};K=[]
allm=st.median([x[5]/x[6] for x in D])
for c,L in by.items():
    md=st.median([x[5]/x[6] for x in L]) if len(L)>=15 else allm;MD[c]=md
    lo,hi=max(2000,.38*md),min(180000,2.9*md);K+= [x for x in L if lo<=x[5]/x[6]<=hi]
print('kept',len(K));D=K
json.dump([D,names],open('pool.json','w'),ensure_ascii=False)
r=subprocess.run(['node',os.path.dirname(os.path.abspath(__file__))+'/bt.mjs'],text=True,capture_output=True);print(r.stdout[-9000:],r.stderr[-1500:])
T=json.load(open('acc.json'))
# --- statistical area of each parcel, yearly series, history
from shapely.geometry import shape,Point;from shapely.strtree import STRtree;import numpy as np
F=json.load(open('sa.geojson'))['features'];G=[shape(f['geometry']) for f in F];tr=STRtree(G);ks=[k for k,o in P.items() if o['n']]
pts=[Point(P[k]['lo'],P[k]['la']) for k in ks];a,b=tr.query(np.array(pts,dtype=object),predicate='within')
for i,j in zip(a,b):P[ks[i]]['sa']=int(F[j]['properties']['YISHUV_STAT_2022'])
con.execute('create table psa(g int,h int,sa int)');import pandas as pd
df=pd.DataFrame([(k[0],k[1],o['sa']) for k,o in P.items() if o.get('sa')],columns=['g','h','sa']);con.sql('insert into psa select * from df')
W=f"{APT} and d>='2016-01-01' and d<=current_date and a between 35 and 220 and p/a between 1500 and 150000 and y>1900 and year(d)-y>=3"
ser=collections.defaultdict(list)
for s,y,md,n in q(f"select sa,year(d),median(p/a),count(*) from tax join psa using(g,h) where {W} group by 1,2 having count(*)>=5 order by 1,2"):ser[s].append([y,round(md),n])
cs=collections.defaultdict(list)
for c,y,md,n in q(f"select city,year(d),median(p/a),count(*) from tax where {W} group by 1,2 having count(*)>=5 order by 1,2"):cs[c].append([y,round(md),n])
hist=collections.defaultdict(list)
for g,h,d,p,a in q(f"select g,h,d,p,a from tax where {APT} and p>150000 and a>=30 and h>0 and d<=current_date order by d"):hist[(g,h)].append(f'{(d-E0).days},{p},{a:g}')
part=dict(((g,h),n) for g,h,n in q("select g,h,count(*) from tax where po<.999 and h>0 group by 1,2"))
R5=lambda v:None if v is None else round(v,5)
cell=lambda la,lo:None if la is None else int(la*100)*10000+int(lo*100)
out('deal',([cell(x[10],x[11]),*x[1:10],R5(x[10]),R5(x[11]),x[12]] for x in D))
out('par',([g,h,o['c'],R5(o['la']) if o['n'] else None,R5(o['lo']) if o['n'] else None,o['y'] or None,o['mf'],o.get('sa'),part.get((g,h),0),';'.join(hist.get((g,h),[])[-260:])] for (g,h),o in P.items() if hist.get((g,h)) or o['mf'] or o['y']))
out('ser',([s,v] for s,v in ser.items()))
# --- streets with houses
N=lambda s:re.sub(r'\s+',' ',re.sub(r'^\s*(רחוב|רח)\s+','',re.sub(r"[\"'`׳״.\-]",' ',s))).strip()
A={}
def put(c,s,ho,la,lo,g,h,ov=False):
    k=(c,N(s));o=A.setdefault(k,[s,{}])
    if ov or ho not in o[1]:o[1][ho]=[g or 0,h or 0,round(la*1e5),round(lo*1e5)]
for c,s,ho,sx,la,lo,g,gs,h in q("select city,st,ho,sx,lat,lon,g,gs,h from ad where lat between 29 and 34 and ho>0 and st is not null and city>0"):
    put(c,s,f'{ho}{sx.strip()}',la,lo,g if not gs else 0,h if not gs else 0)
    if sx:put(c,s,str(ho),la,lo,g if not gs else 0,h if not gs else 0)
for c,s,ho,la,lo,g,h in q("select city,st,ho,avg(lat),avg(lon),mode(g),arg_max(h,d) from gov where lat between 29 and 34 and ho>0 and st is not null and city>0 and h>0 group by 1,2,3"):put(c,s,str(ho),la,lo,g,h)
out('str',([c,n,o[0],o[1]] for (c,n),o in A.items()))
ns=collections.Counter(c for c,_ in A)
out('city1',([c,names.get(c) or '',ns[c],len([x for x in by.get(c,[])]),round(MD.get(c,0)),str(taxmax.get(c,'')) ,T.get(str(c)),[dict(y=y,m=m,n=n) for y,m,n in cs.get(c,[])]] for c in ns if names.get(c)))
print('cities',len(ns),'streets',len(A));print('sample',names.get(5000),names.get(3000),names.get(7400))
publish()
