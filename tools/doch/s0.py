import requests,json
S=requests.Session();S.headers.update({'User-Agent':'Mozilla/5.0 dabul-office report builder (dabullaw.co.il)'})
j=S.get('https://www.over.org.il/api/v1/datasets/fd06f5ae-8a4f-4120-b275-8a514ad23499/versions/latest',timeout=90).json();print([x['name'] for x in j['resources']])
j=S.get('https://www.over.org.il/openapi.json',timeout=60);print(j.status_code);
try:
    for p,v in j.json()['paths'].items():
        if any(k in p for k in('data','download','csv','deal','school','mosad')):print(p,list(v))
except Exception as e:print(e)
for u in ('https://www.over.org.il/llms.txt','https://www.over.org.il/api/v1/datasets/f0e82f24-eda4-4384-acd0-0263b81c44dd','https://www.over.org.il/api/v1/datasets/7966f353-41f7-4d27-9a09-239482d6515f/versions/latest','https://www.over.org.il/api/v1/datasets/83ff0b19-732e-4c02-b1a1-ce864829e880/versions/latest','https://www.over.org.il/api/v1/datasets/32afb2b4-8ac7-4b92-a243-db7e4b949f92/versions/latest'):
    x=S.get(u,timeout=60);print(u,x.status_code,x.text[:2500])
