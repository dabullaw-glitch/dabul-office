import duckdb,requests,json
B='https://pub-63c02556dabd4956af9500eb8fe7198c.r2.dev/datasets/'
F={'addr':'88670e58-8320-41cf-8f30-b5856ee97f1b/v289/335cf38a_addresses.csv','sett':'32f9f1ee-13db-4e24-ba91-95a8adbe3e1f/v1/3864aa26_file.csv','crime24':'a7958e37-2086-4514-a302-48fc1e71d687/v2/7e689463_2024.csv','stops':'61bf506b-dd75-459f-b036-3b73c3993c58/v2/1aef252e_file.csv','antiq':'9f1bfd3e-0f8e-468d-9ffb-8e4b01707ebb/v1/c66a9790_csv','flood':'3c293ad0-75f5-4095-aad1-a3095c356902/v1/9364c2cd_file.csv','flood2':'9c3dd6d2-cd8d-43d5-83f6-b451a939046e/v1/995b37d0_file.csv','renew':'7224f67f-c7ea-467d-af2e-871c3334141a/v2/99cb68d4_file.csv','soil1':'b9b601fd-9870-4b4b-89ab-84dd40f4366c/v1/e4ab3218_file.csv','soil2':'0e8a612a-b371-4306-90ca-99e0ed38e2a9/v1/6fb8fa2e_file.csv','tax':'fd06f5ae-8a4f-4120-b275-8a514ad23499/v1/f9ab536d_2500.csv','plans':'4ef1722e-88f4-4ff9-a241-3ab05544d4c6/v1/041187c6_file.parquet','gov':'4174aac2-c8b2-443e-9425-3773ce47c8da/v1/681067a3_file.parquet'}
H={'User-Agent':'Mozilla/5.0 dabul-office report builder'}
for k,u in F.items():
    fn=k+('.parquet' if u.endswith('parquet') else '.csv')
    r=requests.get(B+u,headers=H,timeout=600);open(fn,'wb').write(r.content)
    print('=====',k,r.status_code,len(r.content))
    try:
        if fn.endswith('parquet'):
            t=f"read_parquet('{fn}')"
        else: t=f"read_csv('{fn}',all_varchar=true,ignore_errors=true,max_line_size=30000000)"
        n=duckdb.sql(f'select count(*) from {t}').fetchone()[0]
        c=duckdb.sql(f'describe select * from {t}').fetchall()
        row=duckdb.sql(f'select * from {t} limit 2').fetchall()
        print(n,'|',' ; '.join(f'{a[0]}:{a[1][:9]}={str(row[0][i])[:46]}~{str(row[1][i])[:24]}' for i,a in enumerate(c))[:4500])
    except Exception as e: print('ERR',str(e)[:400])
for q in ("select settlement,count(*) from 'gov.parquet' where settlement like '%תל אביב%' or settlement like '%ייה%' group by 1 order by 2 desc limit 20",):
    try: print(duckdb.sql(q).fetchall())
    except Exception as e: print(str(e)[:300])
for p in ('mosdot_edu','rail_stat','sviva','soil','contaminated'):
    try:
        j=requests.get('https://data.gov.il/api/3/action/package_search',params={'q':p,'rows':5},headers=H,timeout=40).json()
        for x in j['result']['results']:
            print('CKAN',p,x['name'],x['title'],[(r['name'],r['format'],r['url'],r['id']) for r in x['resources']][:5])
    except Exception as e: print(p,'ERR',str(e)[:200])
for i in ('30079c3f-1d57-4773-b36c-2aa3060f1803','f0e82f24-eda4-4384-acd0-0263b81c44dd','69a37f7d-b7c0-4563-9aaf-0e928322d0af'):
    j=requests.get(f'https://www.over.org.il/api/v1/datasets/{i}/versions/latest',timeout=60).json();print(i,json.dumps(j,ensure_ascii=False)[:1800])
