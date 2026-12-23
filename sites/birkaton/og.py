from playwright.sync_api import sync_playwright
import base64
css=open('/home/claude/bk/site/src/style.css').read()
T={'home':('כולם כותבים.<br>אחד מתרגש.','ספר ברכות דיגיטלי לכל הקבוצה','#ffe45c'),'write':('מחכים לברכה שלך','כמה מילים ותמונה. לוקח דקה.','#b4e2fb'),'show':('הכנו לך משהו','לחצו כדי לפתוח','#ffc2d1')}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1200,'height':630})
    import http.server,threading,functools
    s=http.server.ThreadingHTTPServer(('127.0.0.1',4398),functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/bk/site/src'));threading.Thread(target=s.serve_forever,daemon=True).start()
    for k,(h,t,c) in T.items():
        n=''.join(f'<div class="note c{q}" style="position:absolute;width:250px;left:{x}px;top:{y}px;transform:rotate({r}deg)"><p>{m}</p></div>' for q,x,y,r,m in((1,70,60,-4,'את האור של הבית שלנו'),(3 if k!='write' else 0,210,235,3,'תודה על כל שבת'),(4,60,400,-2,'שלא ייגמר הצחוק הזה')))
        g.goto('http://localhost:4398/style.css');g.set_content(f'<base href="http://localhost:4398/"><link rel=stylesheet href=style.css><body dir=rtl style="background:{c};height:630px;overflow:hidden"><div style="position:absolute;right:70px;top:150px;width:650px"><h1 style="font-size:138px">{h}</h1><p style="font-size:38px;font-weight:600;margin-top:28px">{t}</p><p class=logo style="font-size:64px;margin-top:34px">ברכ<b>תון</b></p></div>{n}');g.wait_for_timeout(600);g.screenshot(path=f'/home/claude/bk/site/src/og-{k}.png')
