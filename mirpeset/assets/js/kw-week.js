// the weekly challenge (one great opponent for the whole week, his life does not come back) and the feasts of the Hebrew calendar
(function(){
var W=KW,K=window.K,s=K.s,D=K.D,T0=W.town,F=D.FOES;
function now(){var k=W.fakeKey||ilToday().key,n=Math.floor(Date.parse(k+'T00:00:00Z')/864e5);return{k:k,n:n,wd:(n+4)%7};}
function n0(x){return Math.round(x).toLocaleString('en');}
// ---------- the feasts, by the Hebrew date
function heb(n){try{var p={};new Intl.DateTimeFormat('en-u-ca-hebrew',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).formatToParts(new Date(n*864e5+432e5)).forEach(function(x){p[x.type]=x.value;});return{d:+p.day,m:p.month,y:p.year};}catch(e){return null;}}
// id, name, one and many, days by month, the look of the air, what grandmother says, the thing for the house
var EV=D.EV=[
['tub','ט״ו בשבט',['שתיל','שתילים'],{Shevat:[8,17]},'petal','"מי ששותל היום, נח מחר בצל. קחו שתיל, הוא לא נושך."','עץ השקד'],
['pur','פורים',['מסכה','מסכות'],{Adar:[7,16],'Adar II':[7,16]},'conf','"בפורים מותר להתבלבל בפנים של מישהו. בעוגיות אסור."','מסכת הזהב'],
['pes','חג האביב',['אלומה','אלומות'],{Nisan:[8,21]},'petal','"את הבית כבר ניקיתי. עכשיו תורה של העיר."','אלומת הזהב'],
['atz','שבוע העצמאות',['זיקוק','זיקוקים'],{Iyar:[6,11]},'conf','"מהגג של הפונדק רואים הכי טוב. תביאו זיקוקים, אני אביא שמיכה."','הזיקוק הראשון'],
['lag','ל״ג בעומר',['זרד','זרדים'],{Iyar:[14,20]},'ember','"המדורה של השנה תהיה גדולה. אני אומרת את זה כל שנה, וכל שנה אני צודקת."','המדורה הקטנה'],
['shv','שבועות',['סל','סלים'],{Sivan:[1,8]},'petal','"סל ריק הוא סל עצוב. בואו נמלא אותו."','סל הביכורים'],
['sum','ימי הקיץ',['קונכייה','קונכיות'],{Tammuz:[1,16]},'fire','"הים שולח מתנות. רק צריך להתכופף."','הקונכייה והפנינה'],
['tua','ט״ו באב',['זר','זרים'],{Av:[11,17]},'petal','"פעם רקדנו בכרמים. גם היום אפשר, אם מתעקשים."','הזר הלבן'],
['ros','שנה חדשה',['רימון','רימונים'],{Elul:[22,29],Tishri:[1,8]},'leaf','"שתהיה שנה מתוקה. ואם לא, יש לי דבש."','הרימון והדבש'],
['suk','סוכות',['אתרוג','אתרוגים'],{Tishri:[14,23]},'leaf','"מי שנכנס לסוכה שלי לא יוצא רעב."','ארבעת המינים'],
['han','חנוכה',['פך שמן','פכי שמן'],{Kislev:[22,30],Tevet:[1,3]},'ember','"סופגנייה אחת. טוב, שתיים. זה חג."','פך השמן'],
['win','לילות החורף',['פנס שלג','פנסי שלג'],{Tevet:[11,29]},'snow','"קר בחוץ וחם אצלי. מי שמביא לי פנס מקבל מרק."','פנס השלג']
].map(function(e){return{id:e[0],t:e[1],k:e[2],m:e[3],w:e[4],say:e[5],o:e[6],pic:'kwf_'+e[0]+'.webp'};});
function evOn(n){var h=heb(n);if(!h)return null;for(var i=0;i<EV.length;i++){var r=EV[i].m[h.m];if(r&&h.d>=r[0]&&h.d<=r[1])return EV[i];}return null;}
var C={};
W.feast=function(){var t=now();if(C.k!==t.k){C={k:t.k,e:evOn(t.n),left:0};if(C.e){while(C.left<30&&evOn(t.n+C.left+1)===C.e)C.left++;var b=0;while(b<30&&evOn(t.n-b-1)===C.e)b++;C.key=C.e.id+(t.n-b);}}return C.e?C:null;};
var CAP=40;
function fs(){var c=W.feast();if(!c)return null;var f=s.fs;if(!f||f.key!==c.key){var o=f&&f.n?Math.round(f.n*K.unit()*.12):0;f=s.fs={key:c.key,n:0,tot:0,d:'',dn:0,g:0,b:{},old:o};if(o)s.gold+=o;}if(f.d!==c.k){f.d=c.k;f.dn=0;f.g=0;}return f;}
if(!s.orn)s.orn={};
function give(n,free){if(s.lvl<2)return 0;var f=fs();if(!f)return 0;var g=free?n:Math.min(n,Math.max(0,CAP-f.dn));if(!free)f.dn+=g;f.n+=g;f.tot+=g;return g;}
var EVN={win:2,visit:1,guest:3,deep:1,gather:1},ev0=K.ev;K.ev=function(k,x,n){if(EVN[k])give(EVN[k]);return ev0.call(K,k,x,n);};
if(K.gather){var gt=K.gather;K.gather=function(){var r=gt.apply(K,arguments);if(arguments[1]&&arguments[1].length)K.ev('gather');return r;};}
var ft=K.fight;K.fight=function(){var B=ft.apply(K,arguments),e=B.end;B.end=function(){var f=fs(),a=f?f.tot:0,o=e();if(f&&s.fs.tot>a)o.fs=s.fs.tot-a;return o;};return B;};
var gn=UI.gains;UI.gains=function(o){var n=gn(o),c=o&&o.fs&&W.feast();if(!c)return n;if(!n.className)n=el('div',{class:'k-gain'});n.append(el('span',{class:'w-fs1'},[el('img',{src:G.IMG+c.e.pic,alt:''}),(o.fs===1?c.e.k[0]:c.e.k[1])+' ',el('b',{dir:'ltr',text:'+'+o.fs})]));return n;};
// every thing for the house adds a little life
K.mods.push(function(o){var n=Object.keys(s.orn).length;if(n)o.hpm*=1+n*.01;});
D.ACH.push(['or1','הבית מקושט','לאסוף ארבעה קישוטים מהחגים','orn',4,800],['wk1','יריב השבוע','להפיל יריב שבועי אחד','wkb',1,400],['wk5','מישהו שסומכים עליו','להפיל חמישה יריבים שבועיים','wkb',5,2000]);
var cnt=K.count;K.count=function(k){return k==='orn'?Object.keys(s.orn).length:cnt(k);};
function days(n){return n===0?'נגמר היום':n===1?'נגמר מחר':'עוד '+n+' ימים';}
W.feastSheet=function(){var c=W.feast();if(!c)return;var e=c.e,f=fs();K.save();var sh=W.sheet({t:e.t,sub:'סבתא מזל, '+days(c.left),cls:'gst',body:[]});(function draw(){f=fs();var b=sh.b,y=b.scrollTop;b.textContent='';
b.append(el('div',{class:'w-gs'},[el('img',{src:G.IMG+'kw_grandma.jpg',alt:''}),el('p',{class:'big',text:e.say})]),el('div',{class:'w-stats'},[['אצלך',n0(f.n)+' '+(f.n===1?e.k[0]:e.k[1])],['נאספו היום',Math.min(CAP,f.dn)+' מתוך '+CAP],['קישוטים בבית',Object.keys(s.orn).length+' מתוך '+EV.length]].map(function(x){return el('div',{},[el('small',{text:x[0]}),el('b',{text:x[1]})]);})));
b.append(el('div',{class:'w-rc'},[el('img',{src:G.IMG+e.pic,alt:''}),el('div',{},[el('b',{text:'מתנה מסבתא'}),el('small',{text:f.g?'מחר תהיה עוד אחת':'פעם ביום, בלי לעשות כלום'})]),W.btn(f.g?'קיבלת':'לקחת 5',function(){if(f.g)return;f.g=1;give(5,1);K.save();G.snd('coin');draw();},{cls:f.g?'s':'s gold',dis:!!f.g})]));
b.append(el('p',{class:'w-m',text:'מקבלים '+e.k[1]+' על כל ניצחון, דרך, ליקוט ואורח שעזרת לו.'}));
var L=[['bag','חבילה לדרך','שני שיקויים ובקבוק כוח',10,0,function(){s.pot+=2;s.bot++;return'נכנס לתיק';}],
['mat','שק חומרים','4 '+K.mname('x1',4)+', 2 '+K.mname('x2',2)+' ועוד הפתעה',15,0,function(){var r=['f3','o3','h3'][K.rnd(3)];K.mats('x1',4);K.mats('x2',2);K.mats(r,2);return'ההפתעה: '+K.mname(r,2);}],
['eat','הסיר של סבתא',D.FD.e5[2]+', ל־'+D.FD.e5[3]+' קרבות',18,0,function(){s.fd.e5=(s.fd.e5||0)+1;return'המנה מחכה בתיק';}],
['it2','פריט נדיר','בדרגה שלך, פעם אחת בכל חג',45,1,2],['orn',e.o,'קישוט לבית. כל קישוט מוסיף אחוז חיים, לתמיד',60,1,function(){s.orn[e.id]=1;return e.o+' עומד עכשיו בבית';}],['it3','פריט אגדי','בדרגה שלך, פעם אחת בכל חג',120,1,3]];
b.append(W.sec('השולחן של סבתא',L.map(function(q){var own=q[4]&&f.b[q[0]]||q[0]==='orn'&&s.orn[e.id],ok=f.n>=q[3]&&!own,pic=q[0]==='orn'?e.pic:q[0]==='bag'?'kwy_bottle.webp':q[0]==='mat'?'kwx_x2.webp':q[0]==='eat'?'kwx_f4.webp':q[0]==='it2'?'kwy_chest.webp':'kwy_chest2.webp';return el('div',{class:'w-rc'},[el('img',{src:G.IMG+pic,alt:''}),el('div',{},[el('b',{text:q[1]}),el('small',{text:q[2]})]),own?el('em',{class:'k-eq',text:'שלך'}):W.btn(String(q[3]),function(){if(f.n<q[3])return;f.n-=q[3];f.b[q[0]]=1;if(typeof q[5]==='number'){var it=K.make({min:q[5]});K.put(it);K.save();G.snd('up');draw();UI.open(it,function(){draw();W.hud();});}else{var m=q[5]();K.save();G.snd(q[0]==='orn'?'up':'coin');T(m);draw();}W.hud();var a=K.check();if(a.length)T('הישג חדש: '+a[0][1]);},{cls:ok?'s gold tk':'s tk',dis:!ok})]);})));
b.querySelectorAll('.tk').forEach(function(x){x.prepend(el('img',{src:G.IMG+e.pic,alt:e.k[1]}));});b.scrollTop=y;})();};
// ---------- the opponent of the week
F.bear={n:'דב הענבר',lvl:6,boss:6,h:'מכה קלה, ואחריה כבדה. מטבעת אדומה מתחמקים',hp:1.5,atk:1,rw:3,z:[3,4,3,2],g:[3,3,2],sp:'kw_bear',sc:.82,wk:2,at:['b','h','d'],sx:'flurry',dust:['#FFB54A','#8B5A34','#FFE1A0']};
F.oak={n:'זקן האלון',lvl:6,boss:6,h:'לאט וחזק. כשהוא כועס, אבנים עפות',hp:1.5,atk:1,rw:3,z:[3,4,3,2],g:[3,3,2],sp:'kw_oak',sc:1,wk:1,at:['h','b','b'],sx:'stones',dust:['#E9785A','#C9963A','#7A5A3A']};
F.jester={n:'אדון המסכות',lvl:6,boss:6,h:'הוא מטעה. מסתכלים על הטבעת, לא על היד',hp:1.5,atk:1,rw:3,z:[4,3,3,2],g:[2,3,3],gs:1.3,sp:'kw_jester',sc:.96,wk:0,at:['f','d','f'],sx:'flurry',dust:['#B48AE0','#FFD27A','#C0492E']};
W.ZP.kw_bear=[[.92,.38],[.5,.42],[.52,.88]];W.ZP.kw_oak=[[.64,.2],[.5,.42],[.32,.86]];W.ZP.kw_jester=[[.55,.12],[.5,.42],[.52,.88]];
var WB=['bear','oak','jester'],WD={bear:['kw_bg_snow.jpg','הוא ישן מתחת להר מאה שנה, עד שמישהו בא לחצוב לו ענבר מהגב.'],oak:['kw_bg_forest.jpg','היער שלח את הזקן שלו לדבר עם העיר. הוא לא מדבר הרבה.'],jester:['k_arena.jpg','הוא מחליף פנים באמצע המשפט. את המקוריות לא ראה אף אחד.']};
// what works better this week
var TW=[['head','השבוע מכות לראש חזקות פי 1.4'],['perf','השבוע מכה בדיוק בזמן חזקה פי 1.4'],['pow','השבוע מכת הכוח חזקה פי 1.5'],['legs','השבוע מכות לרגליים חזקות פי 1.4'],['late','השבוע כל תור חזק מהקודם'],['body','השבוע מכות לגוף חזקות פי 1.4']];
W.twist=function(t,z,q,p,B){return t==='head'&&z===0||t==='body'&&z===1||t==='legs'&&z===2||t==='perf'&&q===2?1.4:t==='pow'&&p?1.5:t==='late'?1+Math.min(.7,B.turn*.09):1;};
var STEP=[[.25,{g:5,m:[['x1',3]]}],[.5,{it:1,p:2}],[.75,{g:7,m:[['x2',3]],b:1}],[1,{g:14,it:2,m:[['x4',1]]}]],TRY=3;
function wk(){var t=now(),id=t.n-t.wd,w=s.wkk;if(!w||w.w!==id){var i=((Math.floor(id/7))%WB.length+WB.length)%WB.length,e=evOn(t.n+3)||evOn(t.n),k=e&&e.id==='pur'?'jester':e&&e.id==='tub'?'oak':WB[i],L=Math.max(5,s.lvl),m=Math.round(K.foeHp(L)*F[k].hp*8);w=s.wkk={w:id,f:k,lvl:L,max:m,hp:m,d:t.k,k:TRY,got:[],tw:((Math.floor(id/7))%TW.length+TW.length)%TW.length,best:0};}if(w.d!==t.k){w.d=t.k;w.k=TRY;}w.left=6-t.wd;return w;}
W.wk=wk;
function prize(r){var o={gold:r.g?Math.round(K.unit()*r.g/5)*5:0,xp:0};if(r.p){s.pot+=r.p;o.pot=r.p;}if(r.b)s.bot+=r.b;(r.m||[]).forEach(function(m){K.mats(m[0],m[1]);});if(r.it!==undefined){o.item=K.make({min:r.it,lvl:Math.max(s.lvl,5)});K.put(o.item);}s.gold+=o.gold;K.save();return o;}
function what(r){return[r.g?n0(Math.round(K.unit()*r.g/5)*5)+' זהב':'',r.it!==undefined?'פריט '+D.RAR[r.it][0]+' ומעלה':'',r.p?r.p+' שיקויים':'',r.b?'בקבוק כוח':'',(r.m||[]).map(function(m){return m[1]+' '+K.mname(m[0],m[1]);}).join(', ')].filter(Boolean).join(', ');}
W.weekSheet=function(){var w=wk(),f=F[w.f];K.save();var sh=W.sheet({t:'יריב השבוע',sub:f.n+', רמה '+w.lvl,cls:'tall',body:[],foot:[el('div',{id:'wwf'})]});(function draw(){var b=sh.b,y=b.scrollTop,pc=1-w.hp/w.max,dn=w.hp<=0;b.textContent='';
b.append(el('div',{class:'w-wk'+(dn?' dn':'')},[W.thumb(f,170),el('div',{class:'w-hp foe'},[el('u',{style:'width:'+w.hp/w.max*100+'%'}),el('em',{dir:'ltr',text:n0(w.hp)+'/'+n0(w.max)})])]),el('p',{class:'big',text:dn?'הוא נפל. יריב חדש יגיע ביום ראשון.':WD[w.f][1]}));
b.append(el('div',{class:'w-stats'},[['ניסיונות להיום',w.k+' מתוך '+TRY],['המכה הגדולה',w.best?n0(w.best):'עוד לא'],['הפלת עד היום',String(s.c.wkb||0)]].map(function(x){return el('div',{},[el('small',{text:x[0]}),el('b',{text:x[1]})]);})));
if(!dn)b.append(el('p',{class:'w-mem',text:TW[w.tw][1]+'.'}),el('p',{class:'w-m',text:'שמונה תורות בכל ניסיון. החיים שלו לא חוזרים עד סוף השבוע, ושלך מלאים בכל פעם. '+(w.left?'נשארו עוד '+(w.left===1?'יום אחד':w.left+' ימים')+' אחרי היום.':'היום הוא היום האחרון.')}));
b.append(W.sec('הפרסים',STEP.map(function(q,i){var ok=pc>=q[0]-1e-9,g=w.got.indexOf(i)>=0;return W.row(i===3?'להפיל אותו':'להוריד לו '+['רבע','חצי','שלושה רבעים'][i]+' מהחיים',what(q[1]),g?el('em',{class:'k-eq',text:'קיבלת'}):W.btn('לקחת',function(){if(w.got.indexOf(i)>=0||!ok)return;w.got.push(i);var o=prize(q[1]);G.snd('up');W.hud();draw();UI.dlg('פרס',[el('h2',{text:'הפרס שלך'}),UI.gains(o),q[1].m?W.gotm(q[1].m):'',o.item?UI.found(o.item):'',el('div',{class:'k-btns'},[UI.b('יפה','',function(e){e.target.closest('dialog').close();})])]);},{cls:ok?'s gold':'s',dis:!ok}));})));
$('#wwf').replaceChildren(W.btn(dn?'נצחנו אותו השבוע':w.k?'להילחם':'שלושת הניסיונות להיום נגמרו',go,{cls:'gold big',id:'wwgo',dis:dn||!w.k,sub:!dn&&w.k?(w.k===1?'נשאר ניסיון אחד':'נשארו '+w.k+' ניסיונות'):!dn?'מחר יש עוד שלושה':null}));b.scrollTop=y;})();
function go(){w=wk();if(!w.k||w.hp<=0)return;w.k--;K.save();W.shut(1);s.pend=null;var hp=s.hp;s.hp=K.stats().maxHp;W.fight({foe:w.f,lvl:w.lvl,bg:WD[w.f][0],name:'יריב השבוע',hp:w.hp,turns:8,tw:TW[w.tw][0],back:W.toTown,after:function(L,won,o){var d=Math.min(w.hp,o.dealt||0);w.hp=won?0:Math.max(0,w.hp-d);w.best=Math.max(w.best,d);s.hp=Math.max(s.hp,hp,K.stats().maxHp*.5);if(won)s.c.wkb=(s.c.wkb||0)+1;if(!L){L={win:0,xp:Math.round(K.xunit()*2),gold:Math.round(K.unit()*1.2)};L.up=K.gain(L.xp,L.gold);var x=give(2);if(x)L.fs=x;}K.save();
W.sheet({t:won?'הוא נפל':'הניסיון נגמר',sub:won?'כל העיר יצאה לשער לראות.':'נשארו לו '+n0(w.hp)+' מתוך '+n0(w.max),lock:1,quiet:1,cls:'low end',body:[el('p',{class:'big',text:'הורדת לו '+n0(d)+' חיים'}),UI.gains(L),L.mt?W.gotm([L.mt]):'',L.item?UI.found(L.item):'',UI.level(L.up)],foot:[W.btn('להמשיך',function(){W.shut(1);W.toTown().then(function(){setTimeout(W.weekSheet,900);});},{cls:'gold',id:'wend'})]});}});}};
// ---------- on the town picture and in the book
var en=T0.enter,dr=T0.draw,rd=T0.ready,lv=T0.leave;
function face(pic,name,at,f,dot){var b=el('button',{type:'button',class:'w-gu ev','aria-label':name,onclick:function(){if(!W.busy)f();}},[el('img',{src:G.IMG+pic,alt:''}),el('i',{text:'!'}),el('b',{text:name})]);$('#wlab').append(b);return{b:b,a:at,dot:dot};}
T0.enter=function(){en();T0.ev=[];if(s.lvl>=5)T0.ev.push(face('kw_crier.jpg','יריב השבוע',[306,490],W.weekSheet,function(){var w=wk();return w.hp>0&&w.k>0||STEP.some(function(q,i){return w.got.indexOf(i)<0&&1-w.hp/w.max>=q[0]-1e-9;});}));var c=W.feast();if(c&&s.lvl>=2)T0.ev.push(face('kw_grandma.jpg',c.e.t,[540,506],W.feastSheet,function(){var f=fs();return f&&!f.g;}));};
T0.draw=function(dt){dr(dt);var c=W.feast();if(c)G.weather(c.e.w,dt,G.up?20:40);(T0.ev||[]).forEach(function(q){var p=T0.scr(q.a[0],q.a[1]);q.b.style.transform='translate('+Math.round(p.x)+'px,'+Math.round(p.y)+'px) translate(-50%,-100%)';var x=!q.dot();if(x!==q.x){q.x=x;q.b.classList.toggle('nod',x);}});};
T0.leave=function(){T0.ev=[];lv();};
var ib=W.isBook;W.isBook=function(b){var a=[],c=W.feast();if(s.lvl>=5){var w=wk();a.push(W.row('יריב השבוע: '+F[w.f].n,w.hp>0?'נשארו לו '+Math.ceil(w.hp/w.max*100)+'%, '+(w.k===1?'ניסיון אחד':w.k+' ניסיונות')+' להיום':'הפלת אותו השבוע',W.btn('לשם',W.weekSheet,{cls:'s'})));}if(c&&s.lvl>=2)a.push(W.row(c.e.t,'אצלך '+fs().n+' '+(fs().n===1?c.e.k[0]:c.e.k[1])+', '+days(c.left),W.btn('לסבתא',W.feastSheet,{cls:'s'})));if(a.length)b.append(W.sec('השבוע בעיר',a));if(ib)ib(b);};
W.weekHint=function(){if(s.lvl>=5&&!s.wkh1){s.wkh1=1;K.save();G.snd('bell');var w=wk(),f=F[w.f];W.sheet({t:'שימו לב, שימו לב!',cls:'low story tale',body:[el('div',{class:'w-gs'},[el('img',{src:G.IMG+'kw_crier.jpg',alt:''}),el('p',{class:'big',text:'"'+f.n+' עומד ליד השער! מי שיפיל אותו עד סוף השבוע יקבל פרס מהעיר. מי שלא, יקבל סיפור טוב."'})])],foot:[W.btn('לראות אותו',W.weekSheet,{cls:'gold'}),W.btn('אחר כך',function(){W.shut();})]});return true;}
var c=W.feast();if(c&&s.lvl>=2&&s.fsh!==c.key){s.fsh=c.key;K.save();W.sheet({t:c.e.t+' בעיר',cls:'low story tale',body:[el('div',{class:'w-gs'},[el('img',{src:G.IMG+'kw_grandma.jpg',alt:''}),el('p',{class:'big',text:c.e.say})]),el('p',{text:'סבתא מזל פתחה שולחן ליד השער. אוספים '+c.e.k[1]+' ומחליפים אצלה.'})],foot:[W.btn('לשולחן',W.feastSheet,{cls:'gold'}),W.btn('אחר כך',function(){W.shut();})]});return true;}return false;};
})();
