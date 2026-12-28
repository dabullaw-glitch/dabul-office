// Gym area: the workout screen. State is GC.S.cur, saved after every touch, so closing the page loses nothing.
(function(){
'use strict';
var root=$('#gyw'),feel=0,dySel=null,tm=null,iv=null,rang=0,lock=null,done=null,barT,clk,warned=false;
var h=el,U=GU;
function c(){return GC.S.cur;}
function live(on){document.body.classList.toggle('gy-live',on);}
function save(){if(!GC.save()&&!warned){warned=true;U.saved(false);}}
/* ---------- before a workout ---------- */
function before(){
 live(false);quietRest();var p=GC.plan(),S=GC.S;root.replaceChildren();
 if(!p){root.append(h('div',{class:'gy-empty'},[h('h1',{text:'אימון'}),h('p',{text:'עוד אין כאן תוכנית. עונים על כמה שאלות ומקבלים אחת שמתאימה לך, או מתחילים אימון חופשי ומוסיפים תרגילים תוך כדי.'}),h('div',{class:'btns'},[h('a',{class:'btn',href:BASE+'gym/plan/',text:'להתאים לי תוכנית'}),U.btn('אימון חופשי',function(){go(null);},'line')])]));return;}
 var i=dySel===null?S.nx:Math.min(dySel,p.d.length-1),d=p.d[i],msg=h('p',{class:'gy-why',role:'status'});
 function say(){msg.textContent=['','יום רגוע: כעשרה אחוזים פחות משקל, וסט אחד פחות בכל תרגיל.','יום קל מאוד: כחמישית פחות משקל ושני סטים בלבד. גם לנוח היום זו החלטה טובה.','לא מתאמנים על אזור כואב. אפשר לבחור יום שלא מעמיס עליו, או לנוח. כאב חזק, כאב חדש או כאב שלא עובר: פונים לרופא. לחץ בחזה, סחרחורת או קוצר נשימה חריג: לא מתאמנים ופונים לעזרה מיד.'][feel];msg.hidden=!feel;}
 say();
 root.append(h('h1',{text:'אימון'}),p.d.length>1?h('div',{class:'gy-days'},[h('div',{class:'chips',role:'group','aria-label':'איזה אימון'},p.d.map(function(q,j){return h('button',{type:'button',class:'chip','aria-pressed':String(j===i),text:q.n+(j===S.nx?' (הבא בתור)':''),onclick:function(){dySel=j;before();}});}))]):'',
  h('div',{class:'box gy-start'},[h('div',{class:'gy-sh'},[h('h2',{text:d.n}),h('p',{class:'muted',text:d.ex.length?'בערך '+U.mins(Math.round(GC.estimate(d.ex)/60))+', '+(d.ex.length===1?'תרגיל אחד':d.ex.length+' תרגילים'):'אין עוד תרגילים ביום הזה.'})]),
   h('ol',{class:'gy-mini'},d.ex.map(function(x){var a=GC.target(x,feel>2?2:feel),e=GC.get(x.id);return h('li',{},[U.pic(x.id),h('span',{},[h('b',{text:e.n}),h('small',{text:U.range({id:x.id,s:a.s,lo:x.lo,hi:x.hi})})]),h('em',{class:'k-'+a.kind,text:a.kind==='first'||!a.w?'':GC.fmt(a.w)+' '+U.KG})]);})),
   h('div',{class:'gy-feel'},[h('h3',{text:'איך מרגישים היום?'}),U.one([[0,'טוב'],[1,'קצת עייפות'],[2,'עייפות גדולה'],[3,'משהו כואב']],feel,function(v){feel=v;before();var b=$$('.gy-feel .chip',root)[v];if(b)b.focus();},'איך מרגישים היום'),msg]),
   h('div',{class:'gy-go'},[U.btn('להתחיל אימון',function(){go(i);},'big full',d.ex.length?{}:{disabled:''}),U.btn('לסמן שהאימון נעשה',function(){var r=GC.quick(i);U.saved(!!r);marked(r);},'line full',d.ex.length?{}:{disabled:''})]),
   h('p',{class:'gy-hint',text:'הסימון המהיר מתאים למי שלא רוצה לרשום משקלים. האימון נספר בהיסטוריה, בלי מספרים.'})]),
  h('div',{class:'gy-alt'},[U.tb('אימון חופשי, בלי תוכנית',function(){go(null);}),h('a',{class:'gy-tb',href:BASE+'gym/plan/',text:'לשנות את התוכנית'})]));}
function marked(r){live(false);root.replaceChildren(h('div',{class:'gy-empty'},[h('h1',{tabindex:'-1',text:'האימון נרשם'}),h('p',{text:'האימון סומן כבוצע, בלי משקלים.'+(GC.plan()?' הבא בתור: '+GC.plan().d[GC.S.nx].n+'.':'')}),h('div',{class:'btns'},[h('a',{class:'btn',href:BASE+'gym/',text:'לדף האימונים'}),U.btn('לבטל את הסימון',function(){GC.S.nx=r.was;GC.delW(r.i);before();},'line')])]));top();}
function go(i){GC.start(i,feel>2?2:feel,i===null);U.audio();wake();draw();top();if(i===null)addEx();}
function top(){window.scrollTo({top:0,behavior:'instant'});var t=$('h1',root);if(t){t.tabIndex=-1;t.focus({preventScroll:true});}}
/* ---------- during a workout ---------- */
function ex(){var k=c();if(k.at>=k.x.length)k.at=Math.max(0,k.x.length-1);return k.x[k.at];}
function isDone(x){return x.w.length>0&&x.w.every(function(s){return s.y;});}
function active(x){var i=x.w.findIndex(function(s){return!s.y;});return x.op!==undefined&&x.w[x.op]?x.op:i;}
function draw(){
 var k=c();if(!k){if(!done)before();return;}live(true);done=null;
 var x=ex();barT=h('span',{class:'gy-cl','aria-label':'זמן האימון'});
 root.replaceChildren(h('div',{class:'gy-top'},[h('a',{class:'gy-x',href:BASE+'gym/','aria-label':'יציאה, האימון נשאר שמור'},[ch()]),h('div',{class:'gy-tn'},[h('h1',{text:k.n}),barT]),h('button',{type:'button',class:'ib','aria-label':'הגדרות האימון',onclick:settings},[dots()]),U.btn('סיום',end,'ink gy-end')]),
  h('div',{class:'gy-body'},[strip(),x?card(x):h('div',{class:'box gy-emp'},[h('p',{text:'עוד אין תרגילים באימון.'}),U.btn('להוסיף תרגיל',addEx)])]));
 tick();rest();var s=$('.gy-strip [aria-current]',root);if(s){var b=s.parentNode.parentNode;b.scrollLeft+=s.getBoundingClientRect().left-b.getBoundingClientRect().left-b.clientWidth/2+36;}}
function ch(){return U.svg('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},[U.svg('path',{d:'M9 5l7 7-7 7'})]);}
function dots(){return U.svg('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'currentColor','aria-hidden':'true'},[5,12,19].map(function(y){return U.svg('circle',{cx:12,cy:y,r:1.8});}));}
function mark(){return U.svg('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},[U.svg('path',{d:'M5 12.5l4.500 4.500L19 7.500'})]);}
function strip(){var k=c();return h('nav',{class:'gy-strip','aria-label':'התרגילים באימון'},[h('ol',{},k.x.map(function(x,i){var e=GC.get(x.id),ok=isDone(x);return h('li',{},[h('button',{type:'button','aria-current':i===k.at?'true':null,class:ok?'ok':'','aria-label':(i+1)+'. '+e.n+(ok?', הושלם':''),onclick:function(){move(i);}},[U.pic(x.id),h('span',{class:'n','aria-hidden':'true',text:String(i+1)}),ok?h('span',{class:'v'},[mark()]):'',h('span',{class:'t','aria-hidden':'true',text:e.n})])]);}).concat([h('li',{},[h('button',{type:'button',class:'add',onclick:addEx,'aria-label':'להוסיף תרגיל'},['+'])])]))]);}
function move(i){stopTm();c().at=i;save();draw();window.scrollTo({top:0,behavior:'instant'});}
function prevSet(x,i){var L=x._l===undefined?(x._l=GC.past(x.id)[0]||null):x._l;if(!L)return null;var n=x.w.slice(0,i).filter(function(s){return!s.k;}).length;return x.w[i].k?null:L.s[n]||null;}
function card(x){var e=GC.get(x.id),k=c(),L=GC.past(x.id)[0]||null,a=GC.target(x,k.f),act=active(x),all=isDone(x),n=0,kn=GC.S.notes[x.id];Object.defineProperty(x,'_l',{value:L,enumerable:false,configurable:true,writable:true});
 var list=h('ol',{class:'gy-sets'},x.w.map(function(s,i){if(!s.k)n++;return i===act?big(x,e,s,i,n):small(x,e,s,i,n);}));
 var last=k.at===k.x.length-1,nextUn=k.x.findIndex(function(q){return!isDone(q);});
 return h('section',{class:'gy-ex','aria-label':e.n},[
  h('div',{class:'gy-eh'},[U.pic(x.id,'',1),h('div',{},[h('h2',{text:e.n}),h('p',{class:'muted',text:'היעד: '+U.range(x)+(x.r?', מנוחה '+U.rest(x.r):'')}),h('div',{class:'gy-et'},[e.own?'':U.tb('איך עושים',function(){how(e);}),U.tb('להחליף',function(){swap(x);}),U.tb('הערה',function(){note(x);}),U.tb('עוד',function(){moreEx(x);})])])]),
  h('p',{class:'gy-adv k-'+a.kind},[h('b',{text:{first:'התחלה',up:'עולים',stay:'נשארים',down:'יורדים',back:'חוזרים',hard:'מתקדמים',light:'רגוע'}[a.kind]}),h('span',{text:a.why})]),
  a.hard&&a.kind==='hard'?U.btn('לעבור ל'+(GC.get(a.hard).n[0]==='ה'?'-':'')+GC.get(a.hard).n,function(){doSwap(x,a.hard,true);},'line gy-hd'):'',
  kn||x.nt?h('p',{class:'gy-kn',text:[kn,x.nt].filter(Boolean).join(' · ')}):'',
  list,
  h('div',{class:'gy-sa'},[U.btn('להוסיף סט',function(){var l=x.w[x.w.length-1]||{w:a.w,r:x.lo};x.w.push({k:0,w:l.w,r:l.r,y:0});save();draw();},'line'),GC.loaded(e)&&e.t!=='assist'&&e.t!=='sec'&&!x.w.some(function(s){return s.k;})?U.btn('סטי חימום',function(){warm(x,e);},'line'):'',e.t==='bar'?U.btn('פלטות',function(){plates(x);},'line'):'']),
  all?h('div',{class:'gy-hard'},[h('h3',{text:'כמה קשה זה היה?'}),U.one([[1,'קל'],[2,'בדיוק'],[3,'עד הקצה']],x.h,function(v){x.h=v;save();},'כמה קשה זה היה'),h('p',{class:'gy-hint',text:'קל: נשארו 3 חזרות או יותר. בדיוק: נשארו 1 או 2. עד הקצה: לא נשאר כלום.'})]):'',
  h('div',{class:'gy-nx'},[all&&nextUn>=0?U.btn('לתרגיל הבא: '+GC.get(k.x[nextUn].id).n,function(){move(nextUn);},'big full'):all?U.btn('לסיים את האימון',end,'big full'):last?'':U.btn('לתרגיל הבא',function(){move(k.at+1);},'line full')])]);}
function label(s,n){return s.k?'חימום':'סט '+n;}
function small(x,e,s,i,n){var p=prevSet(x,i);return h('li',{class:'gy-s'+(s.y?' y':'')},[h('button',{type:'button',class:'m',onclick:function(){stopTm();x.op=i;Object.defineProperty(x,'op',{value:i,enumerable:false,configurable:true,writable:true});draw();},'aria-label':label(s,n)+': '+U.setT(e,s)+(s.y?', בוצע. לעריכה':'. לפתיחה')},[h('span',{class:'i',text:s.k?'ח':String(n)}),h('span',{class:'w',text:U.setT(e,s)}),h('span',{class:'p',text:p?'קודם '+U.setT(e,p):''})]),
  h('button',{type:'button',class:'c','aria-pressed':String(!!s.y),'aria-label':(s.y?'לבטל סימון של ':'לסמן שבוצע ')+label(s,n),onclick:function(){if(s.y){s.y=0;save();draw();}else tickSet(x,i);}},[mark()])]);}
function big(x,e,s,i,n){var p=prevSet(x,i),sec=e.t==='sec',li=h('li',{class:'gy-b'}),inc=GC.S.p?GC.S.p.inc:GC.P0.inc;
 function ch(f){return function(v){var old=s[f];s[f]=v;x.w.forEach(function(q,j){if(j>i&&!q.y&&!q.k&&!s.k&&q[f]===old&&f==='w')q[f]=v;});save();relabel(x,e);};}
 var showW=GC.loaded(e)||s.w>0||x.addw;
 li.append(h('div',{class:'gy-bh'},[h('b',{text:label(s,n)}),h('span',{text:p?'בפעם הקודמת: '+U.setT(e,p):s.k?'קל, רק להכין את הגוף':'אין עדיין רישום קודם'})]),
  h('div',{class:'gy-bs'+(showW?'':' one')},[showW?U.step({l:e.t==='assist'?'משקל עזרה':e.k===2&&e.t==='db'?'משקל ליד':'משקל',u:U.KG,v:s.w,st:inc[sec?'db':e.t]||2.5,min:0,max:1000,on:ch('w')}):'',U.step({l:sec?'שניות':'חזרות'+(e.side?' לכל צד':''),v:s.r,st:sec?5:1,min:0,max:sec?3600:200,on:ch('r'),c:'r'})]));
 if(sec)li.append(tmBtn(x,s,i));
 li.append(U.btn(s.y?'לשמור את השינוי':'סיימתי את ה'+(s.k?'חימום':'סט'),function(){if(s.y){delete x.op;save();draw();}else tickSet(x,i);},'big full gy-ok'));
 li.append(h('div',{class:'gy-bt'},[!showW&&e.e!=='bw'||!showW&&e.p!=='core'?U.tb('להוסיף משקל',function(){Object.defineProperty(x,'addw',{value:1,enumerable:false,configurable:true});draw();}):'',x.w.length>1?U.tb('למחוק את הסט',function(){x.w.splice(i,1);delete x.op;save();draw();}):'']));return li;}
function relabel(x,e){var it=$$('.gy-sets>li',root);x.w.forEach(function(s,i){var w=it[i]&&$('.w',it[i]);if(w)w.textContent=U.setT(e,s);});}
/* time of a hold: counts up from a saved start, so a sleeping phone does not break it */
function tmBtn(x,s,i){var b=U.btn('להפעיל שעון',function(){if(tm){s.r=Math.max(1,Math.round((Date.now()-tm.s)/1000));stopTm();tickSet(x,i);return;}U.audio();U.quiet();tm={s:Date.now(),g:s.r,b:b,r:0};b.textContent='0:00  לעצור';b.classList.add('run');U.ringIn(s.r);clk=clk||setInterval(tick,200);},'line full gy-tm');return b;}
function stopTm(){if(tm){tm=null;U.quiet();}}
function tickSet(x,i){var s=x.w[i];if(!(s.r>0)){T('צריך לרשום לפחות חזרה אחת');return;}stopTm();U.audio();s.y=1;delete x.op;var k=c(),left=x.w.some(function(q){return!q.y;}),other=k.x.some(function(q){return!isDone(q);});
 U.buzz(18);if(GC.S.set.auto&&x.r&&(left||other)){var d=s.k?Math.min(60,x.r):x.r;k.rest={e:Date.now()+d*1000,d:d,a:0};U.ringIn(d);}
 save();draw();var f=$('.gy-ok',root)||$('.gy-hard .chip',root)||$('.gy-nx .btn',root);if(f)f.focus({preventScroll:true});}
/* ---------- rest ---------- */
function bar(){var b=$('#gyrest');if(b)return b;b=h('div',{id:'gyrest',class:'gy-rest',role:'timer','aria-label':'מנוחה'},[h('i',{class:'pr'}),h('div',{class:'in2'},[h('button',{type:'button',class:'q','aria-label':'15 שניות יותר',text:'+15',onclick:function(){shift(15);}}),h('div',{class:'mm'},[h('small',{text:'מנוחה'}),h('b',{})]),h('button',{type:'button',class:'q','aria-label':'15 שניות פחות',text:'−15',onclick:function(){shift(-15);}}),U.btn('לדלג',function(){c().rest=null;U.quiet();save();rest();},'line')])]);document.body.append(b);return b;}
function shift(n){var r=c()&&c().rest;if(!r)return;var left=r.e-Date.now();if(left<=0){r.e=Date.now()+15000;r.d=15;r.a=0;}else{r.e+=n*1000;r.d=Math.max(15,r.d+n);}left=(r.e-Date.now())/1000;if(left<=0){c().rest=null;U.quiet();}else U.ringIn(left);save();rest();}
function quietRest(){var b=$('#gyrest');if(b)b.remove();U.quiet();document.body.classList.remove('gy-rs');}
function rest(){var k=c(),r=k&&k.rest;if(!r){var o=$('#gyrest');if(o)o.remove();document.body.classList.remove('gy-rs');return;}
 var b=bar(),left=(r.e-Date.now())/1000,m=$('b',b),l=$('small',b);document.body.classList.add('gy-rs');
 if(left>0){m.textContent=GC.clock(Math.ceil(left));l.textContent='מנוחה';b.classList.remove('over');$('.pr',b).style.transform='scaleX('+Math.min(1,left/r.d).toFixed(4)+')';}
 else{if(!r.a){r.a=1;save();U.buzz([200,100,200]);if(left<-1.2||!GC.S.set.snd)U.ringNow();}
  b.classList.add('over');$('.pr',b).style.transform='scaleX(0)';l.textContent='אפשר להמשיך';m.textContent=left>-3600?'+'+GC.clock(Math.floor(-left)):'';if(left<-900){k.rest=null;save();rest();}}}
function tick(){var k=c();if(!k)return;if(barT){var s=Math.max(0,Math.floor((Date.now()-k.b)/1000)),hh=Math.floor(s/3600);var t=hh?hh+':'+('0'+Math.floor(s%3600/60)).slice(-2)+':'+('0'+s%60).slice(-2):GC.clock(s);if(barT.textContent!==t)barT.textContent=t;}
 if(k.rest)rest();if(tm){var q=Math.floor((Date.now()-tm.s)/1000);tm.b.textContent=GC.clock(q)+'  לעצור';if(q>=tm.g&&!tm.r){tm.r=1;U.buzz([200,100,200]);}}}
/* ---------- screen awake ---------- */
function wake(){if(!GC.S.set.wake||!navigator.wakeLock||!c()||document.hidden||lock)return;navigator.wakeLock.request('screen').then(function(l){lock=l;l.addEventListener('release',function(){lock=null;});}).catch(function(){});}
function unwake(){if(lock){lock.release().catch(function(){});lock=null;}}
/* ---------- windows ---------- */
function how(e){var box=h('div',{class:'gy-how'},[U.pic(e.id,'',1),h('p',{class:'muted',text:'טוען את ההסבר'})]);U.dlg({t:e.n,wide:1,body:[box]});
 function put(){var q=(window.GYHOW||{})[e.id];if(!q)return;box.lastChild.remove();box.append(h('ol',{},q[0].map(function(t){return h('li',{text:t});})),h('h3',{text:'טעויות נפוצות'}),h('ul',{},q[1].map(function(t){return h('li',{},[h('b',{text:t[0]+'. '}),t[1]+'.']);})),h('p',{class:'gy-hint',text:q[2]}),h('a',{class:'gy-tb',href:U.href(e.id),text:'לדף התרגיל המלא'}));}
 if(window.GYHOW)put();else{var s=h('script',{src:BASE+'assets/js/gym-how.js'});s.onload=put;s.onerror=function(){box.lastChild.textContent='ההסבר לא נטען. כדאי לבדוק את החיבור לרשת.';};document.body.append(s);}}
function p(){return GC.S.p||GC.P0;}
function doSwap(x,id,plan){var k=c(),e=GC.get(id),i=k.x.indexOf(x),nx={id:id,s:x.s,lo:x.lo,hi:x.hi,r:x.r,h:0,nt:'',sw:x.id},o=GC.get(x.id);
 if(e.t!==o.t){var q=GC.scheme(e,i,p());nx.lo=q.lo;nx.hi=q.hi;if(e.t==='sec'||o.t==='sec')nx.s=q.s;}
 nx.w=GC.fill(nx,k.f);var did=x.w.filter(function(s){return s.y;});if(did.length){x.w=did;k.x.splice(i+1,0,nx);k.at=i+1;}else k.x[i]=nx;
 if(plan){var pl=GC.plan(),d=pl&&pl.id===k.p&&pl.d[k.dy],z=d&&d.ex.filter(function(t){return t.id===x.id;})[0];if(z){z.id=id;z.lo=nx.lo;z.hi=nx.hi;z.s=nx.s;}}
 save();draw();T('הוחלף ל'+e.n);}
function swap(x){var k=c(),pl=GC.plan(),inPlan=pl&&pl.id===k.p&&k.dy>=0;U.picker({t:'במקום '+GC.get(x.id).n,first:GC.swaps(x.id,p(),k.x.map(function(q){return q.id;})).map(function(e){return e.id;}),not:k.x.map(function(q){return q.id;}),on:function(id){if(!inPlan||!pl.d[k.dy].ex.some(function(q){return q.id===x.id;})){doSwap(x,id);return;}U.dlg({t:'להחליף רק היום?',body:[h('p',{text:'אפשר להחליף ל'+GC.get(id).n+' רק באימון הזה, או גם בתוכנית.'})],act:[['רק היום',function(){doSwap(x,id);}],['גם בתוכנית',function(){doSwap(x,id,true);},'line']]});}});}
function addEx(){var k=c();U.picker({t:'להוסיף תרגיל',not:k.x.map(function(q){return q.id;}),on:function(id){if(k.x.length>=25)return;var e=GC.get(id),x=Object.assign({id:id},GC.scheme(e,2,p()),{h:0,nt:'',sw:''});x.w=GC.fill(x,k.f);k.x.push(x);k.at=k.x.length-1;save();draw();}});}
function note(x){var a=h('input',{class:'in',id:'gyn1',maxlength:'160',value:GC.S.notes[x.id]||''}),b=h('textarea',{class:'in',id:'gyn2',maxlength:'160',rows:'2'});b.value=x.nt;
 U.dlg({t:'הערות',body:[h('div',{class:'gy-fl'},[h('label',{for:'gyn1',text:'קבועה, תופיע בכל פעם'}),a,h('p',{class:'gy-hint',text:'למשל: מושב 4, אחיזה צרה.'})]),h('div',{class:'gy-fl'},[h('label',{for:'gyn2',text:'רק להיום'}),b])],act:[['לשמור',function(){var v=a.value.trim();if(v)GC.S.notes[x.id]=v;else delete GC.S.notes[x.id];x.nt=b.value.trim();save();draw();}]]});}
function moreEx(x){var k=c(),i=k.x.indexOf(x),D;function go(f){return function(){D.close();f();save();draw();};}
 D=U.dlg({t:GC.get(x.id).n,body:[h('div',{class:'gy-mn'},[i>0?U.btn('להקדים בסדר',go(function(){k.x.splice(i,1);k.x.splice(i-1,0,x);k.at=i-1;}),'line full'):'',i<k.x.length-1?U.btn('לדחות בסדר',go(function(){k.x.splice(i,1);k.x.splice(i+1,0,x);k.at=i+1;}),'line full'):'',U.btn('לסמן את כל הסטים',go(function(){x.w.forEach(function(s){if(s.r>0)s.y=1;});}),'line full'),U.btn('להסיר מהאימון היום',go(function(){k.x.splice(i,1);k.at=Math.max(0,i-1);}),'line full')]),
  h('div',{class:'gy-fl'},[h('b',{text:'זמן מנוחה בתרגיל הזה'}),U.one([[45,'45 שנ\''],[60,'דקה'],[90,'1:30'],[120,'2:00'],[180,'3:00'],[0,'בלי']],x.r,function(v){x.r=v;save();},'זמן מנוחה')])],end:function(){if(c())draw();}});}
function warm(x,e){var f=x.w.filter(function(s){return!s.k;})[0],l=GC.warm(f?f.w:0,e,p());if(!l.length){T('למשקל כזה אין צורך בסטי חימום');return;}x.w=l.map(function(s){return{k:1,w:s.w,r:s.r,y:0};}).concat(x.w);save();draw();}
function plates(x){var s=x.w[Math.max(0,active(x))]||x.w[0],P=GC.S.p?GC.S.p:GC.cleanP(null),v=s?s.w:P.barW,out=h('div',{class:'gy-po','aria-live':'polite'}),st=U.step({l:'משקל כולל',u:U.KG,v:v,st:2.5,min:0,max:600,on:function(n){v=n;show();}});
 function show(){var r=GC.plates(v,P.barW,P.plates),d=h('div',{class:'gy-pd','aria-hidden':'true'},[h('i',{class:'sl'})]);r.side.forEach(function(q){var g=h('i',{class:'pl',text:GC.fmt(q)});g.style.height=(34+Math.sqrt(q/25)*66)+'px';g.style.width=(q>=20?26:q>=10?22:q>=5?20:18)+'px';d.append(g);});d.append(h('i',{class:'en'}));
  out.replaceChildren(d,h('p',{},[h('b',{text:r.low?'המוט לבדו שוקל '+GC.fmt(P.barW)+' '+U.KG:r.side.length?'בכל צד: '+r.side.map(GC.fmt).join(' + '):'המוט לבד'})]),!r.exact&&!r.low?h('p',{class:'gy-hint',text:'אי אפשר להרכיב '+GC.fmt(v)+' בדיוק. הכי קרוב מלמטה: '+GC.fmt(r.total)+(r.up?', מלמעלה: '+GC.fmt(r.up):'')+'.'}):'');}
 var bars=h('div',{class:'gy-fl'},[h('b',{text:'משקל המוט'}),U.one([[20,'20'],[15,'15'],[10,'10'],[7.5,'7.5']].concat([20,15,10,7.5].indexOf(P.barW)<0?[[P.barW,GC.fmt(P.barW)]]:[]),P.barW,function(q){P.barW=q;save();show();},'משקל המוט')]);
 var have=h('div',{class:'gy-fl'},[h('b',{text:'הפלטות שיש בחדר הכושר'}),h('div',{class:'chips'},[25,20,15,10,5,2.5,1.25,.5].map(function(q){return h('button',{type:'button',class:'chip','aria-pressed':String(P.plates.indexOf(q)>=0),text:GC.fmt(q),onclick:function(){var j=P.plates.indexOf(q);if(j>=0)P.plates.splice(j,1);else P.plates.push(q);P.plates.sort(function(a,b){return b-a;});this.setAttribute('aria-pressed',String(j<0));save();show();}});}))]);
 show();U.dlg({t:'מה שמים על המוט',body:[st,out,bars,have],act:[['להשתמש במשקל הזה',function(){if(s){var o=s.w;s.w=v;x.w.forEach(function(q){if(!q.y&&!q.k&&!s.k&&q.w===o)q.w=v;});save();draw();}}]]});}
function settings(){var S=GC.S,inc=S.p?S.p.inc:null;
 U.dlg({t:'הגדרות האימון',body:[U.check('צליל בסוף מנוחה',S.set.snd,function(v){S.set.snd=v;save();if(v)U.ringNow();else U.quiet();}),U.check('רטט',S.set.vib,function(v){S.set.vib=v;save();U.buzz(60);},navigator.vibrate?'':'הדפדפן הזה לא תומך ברטט'),U.check('מנוחה מתחילה לבד אחרי כל סט',S.set.auto,function(v){S.set.auto=v;save();}),U.check('להשאיר את המסך דולק',S.set.wake,function(v){S.set.wake=v;save();if(v)wake();else unwake();},navigator.wakeLock?'':'הדפדפן הזה לא תומך בזה. אפשר להאריך את זמן כיבוי המסך בהגדרות הטלפון.'),
  inc?h('div',{class:'gy-fl'},[h('b',{text:'הקפיצות במשקל בחדר הכושר'}),h('div',{class:'gy-inc'},[['bar','במוט',[1,2,2.5,5]],['db','במשקולות יד',[1,2,2.5]],['mach','במכונות',[2.5,5,7,10]],['cable','בכבלים',[2.5,3.5,5]]].map(function(q){var z=h('select',{class:'in','aria-label':q[1]},q[2].concat(q[2].indexOf(inc[q[0]])<0?[inc[q[0]]]:[]).map(function(v){var o=h('option',{value:v,text:v+' '+U.KG});if(v===inc[q[0]])o.selected=true;return o;}));z.addEventListener('change',function(){inc[q[0]]=+z.value;save();});return h('label',{},[q[1],z]);}))]):'',
  h('div',{class:'gy-pn'},[U.tb('לבטל את האימון בלי לשמור',function(){$$('dialog.gy-dlg').forEach(function(d){d.close();});U.ask('לבטל את האימון?','מה שסומן באימון הזה יימחק. התוכנית וההיסטוריה לא ישתנו.','לבטל ולמחוק',function(){stopTm();GC.S.cur=null;save();unwake();quietRest();before();top();},{kind:'ink',no:'להמשיך להתאמן'});})])],end:function(){if(c())draw();}});}
/* ---------- the end ---------- */
function end(){var k=c(),left=0,did=0;k.x.forEach(function(x){x.w.forEach(function(s){if(s.y&&!s.k)did++;else if(!s.k)left++;});});
 if(!did){U.ask('עוד לא סומן אף סט','אפשר לחזור לאימון, לסמן את כולו כבוצע בלי מספרים, או לבטל אותו.','לחזור לאימון',null,{no:'לצאת בלי לשמור',onno:function(){GC.S.cur=null;save();unwake();quietRest();before();top();}});return;}
 if(left)U.ask('לסיים את האימון?',(left===1?'סט אחד לא סומן':left+' סטים לא סומנו')+'. יישמר רק מה שסומן.','לסיים ולשמור',close,{no:'להמשיך להתאמן'});else close();}
function close(){stopTm();var w=GC.finish();quietRest();unwake();if(!w){before();return;}done=w;summary(w);}
function recT(r){var n=GC.get(r.id).n;return r.k==='w'?[n,GC.fmt(r.v)+' '+U.KG,(GC.get(r.id).t==='assist'?'פחות עזרה מתמיד. קודם: ':'המשקל הגבוה עד היום. קודם: ')+GC.fmt(r.was)]:r.k==='e'?[n,GC.fmt(r.w)+' '+U.KG+' × '+r.r,'חזרה אחת משוערת: '+GC.fmt(Math.round(r.v*10)/10)+' '+U.KG+'. קודם: '+GC.fmt(Math.round(r.was*10)/10)]:[n,r.v+(GC.get(r.id).t==='sec'?' שניות':' חזרות'),'יותר מבכל סט קודם. קודם: '+r.was];}
function summary(w){live(false);document.body.classList.add('gy-sum');var rec=GC.records(w),v=GC.volume(w),p=GC.plan(),nt=h('textarea',{class:'in',id:'gysn',rows:'3',maxlength:'300'});nt.value=w.nt;nt.addEventListener('change',function(){w.nt=nt.value.trim();GC.putW(w);T('ההערה נשמרה');});
 var tips=w.x.map(function(q){var e=GC.get(q[0]),d=p&&p.d.map(function(z){return z.ex.filter(function(t){return t.id===q[0];})[0];}).filter(Boolean)[0]||{id:q[0],s:Math.max(1,GC.work(q[1]).length),lo:8,hi:12};var a=GC.target(d,0);return[e,a,q];});
 root.replaceChildren(h('h1',{text:'האימון נשמר'}),h('p',{class:'gy-sub',text:w.n+', '+U.date(w.d)}),
  h('div',{class:'gy-stat'},[['זמן',U.mins(w.l)],['סטים',String(GC.countSets(w))],['נפח',v?GC.big(v)+' '+U.KG:'משקל גוף'],['שיאים',String(rec.length)]].map(function(q){return h('div',{},[h('small',{text:q[0]}),h('b',{text:q[1]})]);})),
  rec.length?h('section',{class:'gy-sec'},[h('h2',{text:rec.length===1?'שיא אישי חדש':'שיאים אישיים חדשים'}),h('ul',{class:'gy-rec'},rec.map(function(r){var t=recT(r);return h('li',{},[U.pic(r.id),h('span',{},[h('b',{text:t[0]}),h('small',{text:t[2]})]),h('strong',{text:t[1]})]);}))]):'',
  h('section',{class:'gy-sec'},[h('h2',{text:'מה עשית, ומה בפעם הבאה'}),h('ul',{class:'gy-next'},tips.map(function(q){return h('li',{},[h('b',{text:q[0].n}),h('span',{text:U.setsT(q[0],GC.work(q[2][1]))}),h('small',{class:'k-'+q[1].kind,text:w.f?'אימון קל לא משנה את המשקלים בפעם הבאה.':q[1].why.replace('בפעם הקודמת','היום').replace('הפעם הקודמת הייתה','היום היה').replace('היום מוסיפים','בפעם הבאה מוסיפים').replace('היום פחות עזרה','בפעם הבאה פחות עזרה')})]);}))]),
  h('section',{class:'gy-sec'},[h('h2',{},[h('label',{for:'gysn',text:'הערה לאימון'})]),nt]),
  h('div',{class:'btns gy-sec'},[h('a',{class:'btn',href:BASE+'gym/',text:'לדף האימונים'}),h('a',{class:'btn line',href:BASE+'gym/history/#'+w.i,text:'לתקן משהו'}),h('a',{class:'btn line',href:BASE+'gym/progress/',text:'לגרפים'})]));top();}
/* ---------- start ---------- */
document.addEventListener('visibilitychange',function(){if(!document.hidden){wake();tick();}});
clk=setInterval(tick,250);
U.watch(function(){done=null;draw();});
var m=/^#d(\d+)$/.exec(location.hash);if(m)dySel=+m[1];
draw();wake();
})();
