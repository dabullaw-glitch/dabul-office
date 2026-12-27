# private houses: their own sales pool (same engine as flats, wider area), a check on past sales, and the kind of each parcel
import duckdb,json,os,subprocess,collections,datetime as dt,statistics as st
from lib import *
con=duckdb.connect();q=lambda s:con.sql(s).fetchall();con.sql('install spatial;load spatial')
m=S.get('https://www.over.org.il/api/v1/datasets/fd06f5ae-8a4f-4120-b275-8a514ad23499/versions/latest',timeout=90).json()
os.makedirs('tax',exist_ok=True)
for r in m['resources']:dl('tax/'+r['download_url'].split('/')[-1],r['download_url'])
dl('gov.parquet','4174aac2-c8b2-443e-9425-3773ce47c8da/v1/681067a3_file.parquet')
dl('addr.csv','88670e58-8320-41cf-8f30-b5856ee97f1b/v289/335cf38a_addresses.csv')
src=open(os.path.dirname(os.path.abspath(__file__))+'/s1.py',encoding='utf8').read().split('\n')
for l in src:
    if l.startswith('con.sql("""create table') or l.startswith('con.sql("delete from gov'):exec(l)
print('tax natures',q("select n,count(*),count(*) filter(where d>=current_date-1100) from tax group by 1 order by 2 desc limit 30"))
print('gov natures',q("select n,pt,count(*),count(*) filter(where d>=current_date-1100) from gov group by 1,2 order by 3 desc limit 45"))
T="case when n like '%חד משפחתי%' or n='בית בודד' then 1 when n like '%דו משפחתי%' then 2 when n like '%טורי%' then 3 end"
P={}
for g,h,la,lo,ad in q("select g,h,avg(lat),avg(lon),min_by(st||' '||ho,ho) from ad where lat between 29 and 34 and g>0 and h>0 and coalesce(gs,0)=0 group by 1,2"):P[(g,h)]=[la,lo,ad]
for g,h,la,lo,ad in q("select g,h,avg(lat),avg(lon),mode(st||' '||ho) filter(where st is not null and ho>0) from gov where lat between 29 and 34 and h>0 group by 1,2"):
    o=P.get((g,h));P[(g,h)]=[o[0],o[1],ad or o[2]] if o else [la,lo,ad]
taxmax=dict(q("select city,max(d) from tax where d<=current_date group by 1"));gt=max(taxmax.values())
Y=dict(((g,h),int(y)) for g,h,y in q("select g,h,median(y) from tax where y>1900 and y<2030 and h>0 group by 1,2"))
E0=dt.date(1970,1,1);D=[]
W="d>=current_date-2300 and d<=current_date and a between 60 and 600 and p>350000 and h>0"
for c,g,h,sub,d,p,y,a,r,t in q(f"select city,g,h,sub,d,p,y,a,r,{T} t from tax where {W} and po>=.999 and {T} is not null"):
    o=P.get((g,h)) or [None,None,None];D.append([c or 0,g,h,int(sub) if (sub or '').isdigit() else 0,(d-E0).days,p,round(a,1),r or 0,y if y and y>1900 else 0,t,o[0],o[1],o[2]])
nt=len(D);seen={(x[1],x[2],x[4],x[5]) for x in D};gn=0
for c,g,h,sub,d,p,a,r,t,s,ho in q(f"select city,g,h,sub,d,p,a,r,{T} t,st,ho from gov where {W} and {T} is not null"):
    if (g,h,(d-E0).days,p) in seen or d<=taxmax.get(c,gt):continue
    o=P.get((g,h)) or [None,None,None];D.append([c or 0,g,h,sub or 0,(d-E0).days,p,round(a,1),r or 0,Y.get((g,h),0),t,o[0],o[1],f'{s} {ho}' if s and ho else o[2]]);gn+=1
print('houses tax',nt,'gov new',gn,'with point',sum(1 for x in D if x[10]),'types',collections.Counter(x[9] for x in D))
cm=collections.defaultdict(list)
for x in D:cm[x[0]].append(x[5]/x[6])
allm=st.median([x[5]/x[6] for x in D]);D=[x for x in D if .3*(st.median(cm[x[0]]) if len(cm[x[0]])>=12 else allm)<=x[5]/x[6]<=3.2*(st.median(cm[x[0]]) if len(cm[x[0]])>=12 else allm)]
print('kept',len(D),'median sqm',round(allm),'by type',{t:round(st.median([x[5]/x[6] for x in D if x[9]==t])) for t in (1,2,3)})
json.dump(D,open('hp.json','w'))
r=subprocess.run(['node',os.path.dirname(os.path.abspath(__file__))+'/hbt.mjs'],text=True,capture_output=True);print(r.stdout[-9000:],r.stderr[-1500:])
R5=lambda v:None if v is None else round(v,5);cell=lambda la,lo:None if la is None else int(la*100)*10000+int(lo*100)
out('house',([cell(x[10],x[11]),*x[1:10],R5(x[10]),R5(x[11]),x[12]] for x in D))
# what each parcel holds, by all its registered sales: houses and flats
K=q(f"select g,h,count(*) filter(where {T} is not null) nh,count(*) filter(where n='דירה בבית קומות') na,count(distinct sub) filter(where n='דירה בבית קומות') ns from (select g,h,n,sub from tax where h>0 union all select g,h,n,sub::varchar from gov where h>0) group by 1,2 having count(*) filter(where {T} is not null)>0")
print('parcels with houses',len(K),'mixed',sum(1 for k in K if k[3]));out('kind',([g,h,a,b,c] for g,h,a,b,c in K))
publish()
