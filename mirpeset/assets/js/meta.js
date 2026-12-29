// what the player has done in all the games together, read from the saves (nothing is sent anywhere). META.m() numbers, META.cups() the trophies, META.week() three goals of the week, META.feast() a holiday that is near
(function(){'use strict';
function g(k,d){var v=store.get(k,null);return v&&typeof v==='object'?v:d||{};}
function len(a){return Array.isArray(a)?a.filter(Boolean).length:a&&typeof a==='object'?Object.keys(a).length:0;}
function sum(a){return(Array.isArray(a)?a:Object.keys(a||{}).map(function(k){return a[k];})).reduce(function(x,y){return x+(+y||0);},0);}
var ARC=['hedgehog','cat','snake','basket','race','bubbles','tower'],BRD=['four','memory','hide'],DG=['word','groups','sudoku','dor','map','timeline','crossword'];
function road(k){var a=g('arc.'+k);return Array.isArray(a.r)?a.r:Array.isArray(a.road)?a.road:[];}
function played(k){var a=g('day.'+k),n=0;for(var d in a)if(a[d]&&!a[d].pr)n++;return n;}
var M=window.META={
m:function(){var k=g('kingdom'),a=g('army'),s=g('steel'),c=g('creatures'),w=g('crown'),d=g('drift'),q=g('ck.stats'),x={},wn=0;
 ARC.concat(BRD).forEach(function(n){var r=road(n);x['r_'+n]=len(r);});
 x.lv=ARC.concat(BRD).reduce(function(t,n){return t+x['r_'+n];},0);x.st=ARC.concat(BRD).reduce(function(t,n){return t+sum(road(n));},0);
 ['four','chess','backgammon'].forEach(function(n){var t=g('arc.'+n).tally||{};for(var i in t)wn+=+(t[i]||[])[0]||0;});for(var i in q)if(q[i]&&typeof q[i]==='object')wn+=+q[i].w||0;
 x.bw=wn;x.k=k.made?+k.lvl||1:0;x.kw=k.c?+k.c.wins||0:0;x.kg=k.c?+k.c.gath||0:0;x.a=a.stat?(+a.stat.win||0):0;x.ab=a.stat?+a.stat.built||0:0;x.s=s.tower?+s.tower.best||0:0;x.sp=s.n?+s.n.pour||0:0;x.c=len(c.own);x.cw=+c.wins||0;x.cm=+c.meets||0;x.w=+w.lvl||0;x.wk=+w.kills||0;x.dp=+d.pts||0;x.dr=+d.races||0;
 x.dd=DG.reduce(function(t,n){return t+played(n);},0);x.dl=played('level');x.wm=+g('week').won||0;Object.keys(M.FEASTS).forEach(function(k){x['f_'+k]=+g('feast')[k]||0;});return x;},
// id, name, metric, three steps, what to do (# is the number), address
CUPS:[['kingdom','ארץ המגדלים','k',[5,12,20],'להגיע לרמה #','kingdom/'],['army','סלע ואש','a',[3,15,50],'לנצח # קרבות','army/'],['steel','פלדה','s',[2,6,12],'להגיע לקומה # במגדל','steel/'],['creatures','פלאים','c',[6,14,24],'לאסוף # יצורים','creatures/'],['crown','כתר האפר','w',[10,35,80],'להגיע לרמה #','crown/'],['quick','הדרך','lv',[10,60,180],'לסיים # שלבים במשחקים המהירים','arcade/'],['board','לוחות','bw',[3,15,50],'לנצח # משחקי לוח מול המחשב','arcade/'],['drift','החלקה','dp',[60,300,900],'לצבור # נקודות על המסלול','arcade/drift/'],['daily','משחקי היום','dd',[5,30,120],'לסיים # משחקים יומיים','games/'],['level','השלב היומי','dl',[3,20,60],'לשחק ב־# שלבים יומיים','games/level/']],
cups:function(){var x=M.m(),B=g('cups'),ch=0,r=M.CUPS.map(function(c){var v=x[c[2]]||0,n=Math.max(B[c[0]]||0,c[3].filter(function(t){return v>=t;}).length),nx=c[3][Math.min(2,n)];return{id:c[0],n:c[1],v:v,g:n,next:n<3?c[4].replace('#',nx.toLocaleString('he-IL')):'',p:n<3?Math.min(1,v/nx):1,u:c[5]};});r.forEach(function(c){if(c.g>(B[c.id]||0)){B[c.id]=c.g;ch=1;}});if(ch)store.set('cups',B);return r;},
// goals of the week. metric, how many, text, address. three each week, one from every group
POOL:[[['dd',5,'לסיים 5 משחקים יומיים','games/'],['dl',3,'לשחק ב־3 שלבים יומיים','games/level/'],['dd',7,'לסיים 7 משחקים יומיים','games/']],
[['lv',6,'לסיים 6 שלבים חדשים בדרך, בכל משחק מהיר','arcade/'],['bw',3,'לנצח 3 משחקי לוח מול המחשב','arcade/'],['st',12,'לאסוף 12 כוכבים חדשים בדרך','arcade/'],['r_four',3,'לפתור 3 חידות של ארבע בשורה','arcade/four/'],['r_hide',3,'לסיים 3 שלבים במחבואים','arcade/hide/']],
[['kw',8,'לנצח 8 קרבות בארץ המגדלים','kingdom/'],['cw',4,'לנצח 4 תחרויות בפלאים','creatures/'],['a',3,'לנצח 3 קרבות בסלע ואש','army/'],['sp',15,'לצקת 15 פעמים בפלדה','steel/'],['wk',40,'להפיל 40 יריבים בכתר האפר','crown/'],['dr',3,'לסיים 3 מרוצים בהחלקה','arcade/drift/']]],
wk:function(){var t=ilToday(),n=Math.floor(Date.UTC(t.y,t.m-1,t.d)/864e5);return{w:Math.floor((n+4)/7),left:7-(n+4)%7};},
week:function(){var x=M.m(),W=M.wk(),s=g('week'),L=M.POOL.map(function(p,i){return p[(W.w*(i+1)+i)%p.length];});if(s.w!==W.w){s={w:W.w,b:{},d:0,won:s.won||0};L.forEach(function(l){s.b[l[0]]=x[l[0]]||0;});store.set('week',s);}
 var o=L.map(function(l){var b=s.b[l[0]];if(b===undefined)b=s.b[l[0]]=x[l[0]]||0;return{t:l[2],n:l[1],v:Math.max(0,Math.min(l[1],(x[l[0]]||0)-b)),u:l[3]};}),all=o.every(function(q){return q.v>=q.n;});if(all&&!s.d){s.d=1;s.won=(s.won||0)+1;s.fresh=1;store.set('week',s);}return{l:o,done:!!s.d,won:s.won||0,left:W.left,fresh:s.fresh};},
seen:function(){var s=g('week');if(s.fresh){s.fresh=0;store.set('week',s);}},
// holidays: from five days before to one day after. the cup carries the Hebrew year
FEASTS:{tree:{n:'ט״ו בשבט',m:['Shevat'],d:15,line:'שלוש משימות של אילנות, וגביע שמקבלים רק השבוע.',c:['#F7C9D4','#FBE3E8','#E9A2B8'],t:[['r_hedgehog',2,'לסיים 2 שלבים של הקיפוד, בגן ובפרדס','arcade/hedgehog/'],['kg',3,'לצאת 3 פעמים ללקט, לדוג או לכרות בארץ המגדלים','kingdom/'],['cm',3,'לפגוש 3 יצורים בפלאים','creatures/']]},
purim:{n:'פורים',m:['Adar','Adar II'],d:14,line:'שלוש משימות עם מסכה, וגביע שמקבלים רק השבוע.',c:['#8E4BB8','#E3B255','#E0694A','#8FE0C8'],t:[['r_hide',2,'למצוא מי מתחבא: 2 שלבים במחבואים','arcade/hide/'],['r_memory',2,'לגלות זוגות: 2 שלבים בזיכרון','arcade/memory/'],['kw',5,'לנצח 5 קרבות בארץ המגדלים','kingdom/']]},
pesach:{n:'פסח',m:['Nisan'],d:15,line:'שלוש משימות של אביב, וגביע שמקבלים רק השבוע.',c:['#E9C46A','#F4E3B2','#C8443A','#8DB36B'],t:[['r_hide',2,'לחפש כמו את האפיקומן: 2 שלבים במחבואים','arcade/hide/'],['kg',3,'לצאת 3 פעמים ללקט, לדוג או לכרות בארץ המגדלים','kingdom/'],['dd',4,'לסיים 4 משחקים יומיים','games/']]},
atzmaut:{n:'יום העצמאות',m:['Iyar'],d:5,b:0,a:3,line:'שלוש משימות עם זיקוקים, וגביע שמקבלים רק השבוע.',c:['#2F6FDE','#FFFFFF','#E3B255','#9CC4FF'],t:[['dd',4,'לסיים 4 משחקים יומיים','games/'],['dr',2,'לסיים 2 מרוצים בהחלקה','arcade/drift/'],['a',2,'לנצח 2 קרבות בסלע ואש','army/']]},
lag:{n:'ל״ג בעומר',m:['Iyar'],d:18,line:'שלוש משימות ליד המדורה, וגביע שמקבלים רק השבוע.',c:['#FF8A3D','#FFD27A','#C8443A','#FFB54A'],t:[['a',3,'לנצח 3 קרבות בסלע ואש','army/'],['kg',4,'לצאת 4 פעמים ללקט, לדוג או לכרות בארץ המגדלים','kingdom/'],['cw',3,'לנצח 3 תחרויות בפלאים','creatures/']]},
shavuot:{n:'שבועות',m:['Sivan'],d:6,line:'שלוש משימות עם סל מלא, וגביע שמקבלים רק השבוע.',c:['#7FA35B','#E9C46A','#B0477A','#F4E3B2'],t:[['r_basket',2,'לסיים 2 שלבים של הסל','arcade/basket/'],['kg',3,'לצאת 3 פעמים ללקט, לדוג או לכרות בארץ המגדלים','kingdom/'],['cm',3,'לפגוש 3 יצורים בפלאים','creatures/']]}},
near:function(){var t=window.FAKEDAY||ilToday();for(var i=-3;i<=5;i++){var x=new Date(Date.UTC(t.y,t.m-1,t.d+i)),h=heb(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate());for(var k in M.FEASTS){var f=M.FEASTS[k];if(i<=(f.b===undefined?5:f.b)&&-i<=(f.a||1)&&f.m.indexOf(h.mn)>=0&&f.d===h.d)return{id:k,y:h.y,f:f,days:i};}}return null;},
feast:function(){var N=M.near();if(!N)return null;var x=M.m(),s=g('feast'),key=N.id+N.y;if(s.k!==key){s.k=key;s.b={};N.f.t.forEach(function(l){s.b[l[0]]=x[l[0]]||0;});store.set('feast',s);}
 var o=N.f.t.map(function(l){return{t:l[2],n:l[1],v:Math.max(0,Math.min(l[1],(x[l[0]]||0)-(s.b[l[0]]||0))),u:l[3]};});if(o.every(function(q){return q.v>=q.n;})&&s[N.id]!==N.y){s[N.id]=N.y;s.fresh=1;store.set('feast',s);}return{id:N.id,n:N.f.n,line:N.f.line,days:N.days,l:o,done:s[N.id]===N.y,c:N.f.c};},
// a list of goals as a row of the page
rows:function(l){return el('ul',{class:'mt-l'},l.map(function(o){var d=o.v>=o.n;return el('li',{class:d?'dn':''},[el('a',{href:BASE+o.u},[el('span',{text:o.t}),el('b',{text:d?'בוצע':o.v+' מתוך '+o.n}),el('i',{'aria-hidden':'true'},[el('u',{style:'width:'+Math.round(o.v/o.n*100)+'%'})])])]);}));},
petals:function(c){if(matchMedia('(prefers-reduced-motion: reduce)').matches||$('.mt-p'))return;var b=el('div',{class:'mt-p','aria-hidden':'true'});for(var i=0;i<18;i++)b.append(el('i',{style:'left:'+Math.round(Math.random()*100)+'%;background:'+c[i%c.length]+';animation-delay:'+(Math.random()*6).toFixed(1)+'s;animation-duration:'+(6+Math.random()*5).toFixed(1)+'s'}));document.body.append(b);setTimeout(function(){b.remove();},17000);}
};
// the count of the week starts at the first page of the week, whatever it is
try{M.week();var F=M.feast();if(F&&document.body.classList.contains('play')&&!sessionStorage.getItem('mrp.petal')){sessionStorage.setItem('mrp.petal','1');M.petals(F.c);}}catch(e){}
})();
