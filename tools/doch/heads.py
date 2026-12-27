import requests,io,csv,sys
S=requests.Session();S.headers['User-Agent']='Mozilla/5.0 dabul-office report builder (dabullaw.co.il)'
IDS=sys.argv[1:] or '''88670e58-8320-41cf-8f30-b5856ee97f1b 38170565-2f08-4634-b057-182076833c4b 32f9f1ee-13db-4e24-ba91-95a8adbe3e1f a7958e37-2086-4514-a302-48fc1e71d687 61bf506b-dd75-459f-b036-3b73c3993c58 30079c3f-1d57-4773-b36c-2aa3060f1803 b4aacea3-81e4-4c3d-af12-2bb1a31d4456 f0e82f24-eda4-4384-acd0-0263b81c44dd 9f1bfd3e-0f8e-468d-9ffb-8e4b01707ebb 3c293ad0-75f5-4095-aad1-a3095c356902 9c3dd6d2-cd8d-43d5-83f6-b451a939046e fbc765da-053d-4622-98c1-3cdad0c28253 7224f67f-c7ea-467d-af2e-871c3334141a d9e8bdc0-4cb4-464d-a8a1-7e7938a00c0d 4ef1722e-88f4-4ff9-a241-3ab05544d4c6 b9b601fd-9870-4b4b-89ab-84dd40f4366c 0e8a612a-b371-4306-90ca-99e0ed38e2a9 fd06f5ae-8a4f-4120-b275-8a514ad23499 4174aac2-c8b2-443e-9425-3773ce47c8da'''.split()
for i in IDS:
    j=S.get(f'https://www.over.org.il/api/v1/datasets/{i}/versions/latest',timeout=60).json()
    print('=====',i,j.get('version_number'),str(j.get('detected_at'))[:10])
    for r in (j.get('resources') or [])[:4]:
        u=r.get('download_url');print('  ',r.get('name'),r.get('format'),u)
        if u and (r.get('format') or '').upper() in('CSV','GEOJSON'):
            try:
                x=S.get(u,timeout=60,stream=True);n=x.headers.get('content-length');b=next(x.iter_content(3000)).decode('utf-8','replace');x.close()
                print('     size',n,'|',b[:1500].replace('\n',' // '))
            except Exception as e: print('     ERR',e)
