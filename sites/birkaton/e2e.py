import json,re,sys,threading,http.server,functools,random,string,os
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/bk/site/dist')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',4399),functools.partial(Q,directory='/home/claude/bk/site/dist'));threading.Thread(target=srv.serve_forever,daemon=True).start()
B={};c=lambda n:''.join(random.choice('abcdefghjk23456')for _ in range(n));ev=[]
PNG=open('/home/claude/bk/test.jpg','rb').read()
def api(route):
    b=json.loads(route.request.post_data);a=b['a'];ok=lambda j,s=200:route.fulfill(status=s,headers={'access-control-allow-origin':'*'},content_type='application/json',body=json.dumps(j))
    if a=='event':ev.append(b['kind']);return ok({'ok':True})
    if a=='create':
        s=c(10);k=c(24);B[s]=dict(slug=s,key=k,show_key=c(16),recipient=b['recipient'],occasion=b['occasion'],headline=b['headline'],signed_by=b['signed_by'],organizer=b['organizer'],theme=b['theme'],deadline=b['deadline']or None,ask='',open=True,plan='free',posts=[]);return ok({'slug':s,'key':k})
    if a=='show':
        K=[x for x in B.values() if x['show_key']==b['show']]
        if not K:return ok({'error':'no_book'},404)
        K=K[0];p=[x for x in K['posts'] if not x['hidden']];return ok({**{x:K[x]for x in('recipient','occasion','headline','signed_by','theme','plan')},'total':len(p),'posts':p if K['plan']=='full' else p[:12]})
    K=B.get(b.get('slug'))
    if not K:return ok({'error':'no_book'},404)
    if a=='book':return ok({**{x:K[x]for x in('slug','recipient','occasion','headline','organizer','theme','ask','open')},'count':len(K['posts'])})
    if a=='upload':return ok({'path':'x/y.jpg','url':'https://mgjmnvpnovkewvqevjmz.supabase.co/storage/up'})
    if a=='post':
        i='%08x-0000-4000-8000-000000000000'%random.getrandbits(32);K['posts'].append(dict(id=i,name=b['name'],body=b['body'],color=b['color'],hidden=False,photo='https://mgjmnvpnovkewvqevjmz.supabase.co/storage/p.jpg' if b.get('photo') else None));return ok({'id':i,'edit':'e'})
    if a=='mine':
        p=[x for x in K['posts'] if x['id']==b['id']][0]
        if b['do']=='get':return ok({'name':p['name'],'body':p['body'],'color':p['color'],'has_photo':False})
        if b['do']=='delete':K['posts'].remove(p);return ok({'ok':1})
        p.update(name=b['name'],body=b['body'],color=b['color']);return ok({'ok':1})
    if b.get('key')!=K['key']:return ok({'error':'no_key'},403)
    if a=='manage':return ok({**{x:K[x]for x in K if x!='key'},'open_flag':K['open'],'views':3,'shown':True,'expires':'2027-12-23','price':49,'free_limit':12,'live':LIVE})
    if a=='update':K.update(b['set']);return ok({'ok':1})
    if a=='order':
        p=[x for x in K['posts'] if x['id']==b['id']][0]
        if b['do']=='delete':K['posts'].remove(p)
        elif 'hide' in b['do']:p['hidden']=b['do']=='hide'
        return ok({'ok':1})
    if a=='remove':del B[K['slug']];return ok({'ok':1})
    return ok({'error':'x'},400)
LIVE=True
def stor(route):
    if route.request.method=='PUT':
        ev.append('put %d'%len(route.request.post_data_buffer));return route.fulfill(status=200,headers={'access-control-allow-origin':'*'},body='{}')
    route.fulfill(status=200,content_type='image/jpeg',body=PNG)
U='http://localhost:4399/';O='/tmp/bk';os.makedirs(O,exist_ok=True);errs=[]
with sync_playwright() as pw:
    br=pw.chromium.launch()
    def ctx(w,h):
        x=br.new_context(viewport={'width':w,'height':h},locale='he-IL',device_scale_factor=1);x.route('**/functions/v1/birkaton-api',api);x.route('**/storage/**',stor)
        p=x.new_page();p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and errs.append(m.text));return p
    wide=lambda p,n:(p.evaluate('window.scrollTo(-9999,0),Math.abs(scrollX)')>0 or p.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')>0) and errs.append('sideways '+n)
    for w,h in((1360,850),(390,844)):
        p=ctx(w,h)
        for n,u in(('home',''),('new','new/'),('lib','ברכה-ליום-הולדת/'),('brachot','brachot/'),('tak','takanon/')):
            p.goto(U+u);p.wait_for_timeout(250);wide(p,n+str(w));p.screenshot(path=f'{O}/{n}-{w}.png',full_page=n in('home','new'))
    m=ctx(390,844);m.goto(U+'new/?o=farewell');assert m.locator('[name=occasion]:checked').get_attribute('value')=='farewell'
    m.fill('#r','מיכל');m.fill('#h','ארבע שנים, אלף קפה');m.fill('#sb','מכל הצוות');m.fill('#og','דנה');m.click('button[type=submit]');m.wait_for_selector('.share');wide(m,'manage');m.screenshot(path=O+'/manage0.png',full_page=True)
    K=list(B.values())[0];w=ctx(390,844);w.goto(U+'b/?b='+K['slug']);w.wait_for_selector('#f:not([hidden])');wide(w,'write');w.screenshot(path=O+'/write.png',full_page=True)
    w.click('#f button[type=submit]');w.fill('#n','יוסי');w.click('#f button[type=submit]');w.wait_for_selector('.err');print('empty:',w.inner_text('.err'))
    w.click('.starters button >> nth=0');w.locator('#b').press_sequentially('הקפה שלך');w.set_input_files('#photo','/home/claude/bk/test.jpg');w.wait_for_selector('#pv:not([hidden])');w.locator('.sw input').nth(2).check(force=True);w.click('#f button[type=submit]');w.wait_for_selector('#done:not([hidden])');w.screenshot(path=O+'/done.png',full_page=True)
    w.click('#mine button >> nth=0');w.wait_for_selector('#f:not([hidden])');w.fill('#b','הדבר שהכי יחסר לי הוא הקפה שלך, והשיחות לידו.');w.click('#f button[type=submit]');w.wait_for_selector('#done:not([hidden])');assert 'והשיחות' in K['posts'][0]['body']
    T=['למדתי ממך איך להישאר רגועה כשהכול בוער. תודה על הסבלנות.','בהצלחה!','המקום החדש עוד לא יודע כמה הוא הרוויח. אנחנו כבר יודעים כמה נתגעגע.','תודה על כל פעם שאמרת ״עזוב, אני אעשה את זה״.','את הסיסמה למדפסת לפחות תשאירי?']
    for i in range(14):K['posts'].append(dict(id='%08x-0000-4000-8000-000000000000'%i,name=['רוני','עמית','שירה','אבי','נועה'][i%5],body=T[i%5],color=i%6,hidden=False,photo='https://mgjmnvpnovkewvqevjmz.supabase.co/storage/p.jpg' if i in(3,8) else None))
    m.reload();m.wait_for_selector('.mp');assert 'null' not in m.inner_text('main');wide(m,'manage2');m.screenshot(path=O+'/manage1.png',full_page=True)
    m.locator('.mp button:has-text("להסתיר")').first.click();m.wait_for_selector('.mp.off');m.click('summary');m.fill('#s_headline','שלום ולא להתראות');m.select_option('#s_theme','night');m.locator('details form button').click();m.wait_for_timeout(300);assert K['theme']=='night' and K['posts'][0]['hidden']
    for ww,hh in((1360,850),(390,844)):
        s=ctx(ww,hh);s.goto(U+'s/?s='+K['show_key']);s.wait_for_selector('#op');s.wait_for_timeout(200);s.screenshot(path=f'{O}/cover-{ww}.png');s.click('#op');s.wait_for_timeout(1700);s.screenshot(path=f'{O}/wall-{ww}.png');s.wait_for_timeout(5000);wide(s,'wall');s.screenshot(path=f'{O}/wallfull-{ww}.png',full_page=True)
        s.click('text=מצגת למסך גדול');s.wait_for_timeout(900);s.screenshot(path=f'{O}/slide-{ww}.png');s.keyboard.press('ArrowLeft');s.wait_for_timeout(700);assert '2 מתוך' in s.inner_text('.ctl');s.keyboard.press('Escape');assert s.locator('.slides').count()==0
    d=ctx(1360,850);d.goto(U+'s/?demo=1');d.click('#op');d.wait_for_timeout(6900);d.screenshot(path=O+'/demo.png',full_page=True)
    x=ctx(390,844);x.goto(U+'b/?b=zzzzzzzzzz');x.wait_for_selector('text=הספר לא נמצא');x.goto(U+'m/#'+K['slug']+'.'+'a'*24);x.wait_for_selector('text=לא הצלחנו לפתוח');x.goto(U+'404.html')
    print('events',ev);print('errors',errs)
