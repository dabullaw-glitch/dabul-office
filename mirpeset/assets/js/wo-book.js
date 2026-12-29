// the journey: steps with a small prize, daily tasks, badges, album and card of every animal
(function(){
var C=window.CR,s=C.s,W=window.KW;
function n(){return C.count();}function bd(i){return function(){return s.bad.indexOf(i)>=0;};}
function any(f){for(var i in s.own)if(f(s.own[i],+i))return true;return false;}
function hab(h){return function(){W.goHab(h);};}
function key(i){var k=C.K[i];return{t:'התג של '+k.name,d:'לנצח את '+k.name+' ליד המדורה, חבורה ברמה '+k.l,ok:bd(i),go:W.arena,r:20+i*5};}
var ST=W.ST=[
{t:'חבר שני',d:'לצאת למפה, להיכנס לעמק ולהתקרב לחיה',ok:function(){return n()>=2;},go:hab('valley'),r:10},
{t:'רגע של טיפול',d:'לגעת בחיה במחנה, ללטף או להאכיל אותה',ok:function(){return s.j.care>=1||s.wins>0;},go:function(){W.toCampOr(function(){W.care(W.lead());});},r:10},
{t:'חבורה של שלושה',d:'לפגוש עוד חברים בעמק',ok:function(){return n()>=3;},go:hab('valley'),r:15},
{t:'לרוץ יחד',d:'לסיים ריצה אחת עם חיה מהחבורה',ok:function(){return s.j.run>=1;},go:function(){W.run(W.lead());},r:15},
key(0),
{t:'רוח מהים',d:'חמישה חברים. החוף פתוח במפה',ok:function(){return n()>=5;},go:hab('coast'),r:20},
{t:'סיור ראשון',d:'לשלוח חיה מהמחנה לסיור',ok:function(){return s.j.trip>=1;},go:function(){W.trips();},r:15},
key(1),
{t:'צמיחה',d:'חיה ברמה 6 יכולה לצמוח. זה עולה 40 חרובים',ok:function(){return any(function(o){return o.st>0;});},go:function(){W.team();},r:25},
{t:'אל החורש',d:'שמונה חברים',ok:function(){return n()>=8;},go:hab('grove'),r:25},
key(2),
{t:'חבר קרוב',d:'שלושה לבבות עם חיה אחת. ליטוף ואוכל בכל יום מקרבים',ok:function(){return any(function(o){return o.cl>=3;});},go:function(){W.toCampOr(function(){W.care(W.lead());});},r:25},
{t:'אורח נדיר',d:'בכל שבוע מגיע לעמק אורח אחד, רק עד שבת. במפה כתוב איפה הוא',ok:function(){return W.rareN()>=1;},go:function(){W.goHab(W.rareAt());},r:40},
key(3),
{t:'אל המדבר',d:'אחד עשר חברים',ok:function(){return n()>=11;},go:hab('desert'),r:30},
key(4),
{t:'ריצה נקייה',d:'לסיים ריצה בלי להיתקל בשום דבר',ok:function(){return s.j.clean;},go:function(){W.run(W.lead());},r:25},
key(5),
{t:'אל המצוקים',d:'חמישה עשר חברים',ok:function(){return n()>=15;},go:hab('cliffs'),r:35},
key(6),
{t:'חיה זוהרת',d:'חיה ברמה 13 צומחת לצורה הזוהרת. זה עולה 100 חרובים',ok:function(){return any(function(o){return o.st>1;});},go:function(){W.team();},r:50},
{t:'אל האגם',d:'שבעה עשר חברים וחמישה תגים פותחים את האגם. שישה חברים חדשים גרים לידו',ok:function(){return[25,26,27,28,29,30].some(function(i){return s.own[i];})&&C.open(C.HAB[5]);},go:hab('lake'),r:45},
key(7),
{t:'לב מלא',d:'חמישה לבבות עם חיה אחת',ok:function(){return any(function(o){return o.cl>=5;});},go:function(){W.toCampOr(function(){W.care(W.lead());});},r:40},
key(8),
{t:'עשרים חברים',d:'עשרים אורות בעץ',ok:function(){return n()>=20;},go:function(){W.toMap();},r:50},
key(9),
{t:'עשרים וארבעה חברים',d:'כמעט כל העץ דולק',ok:function(){return n()>=24;},go:function(){W.album();},r:120},
{t:'עץ האורות',d:'שלושים חברים, וכל העץ דולק',ok:function(){return n()>=30;},go:function(){W.album();},r:150},
{t:'ליגת העמק',d:'חמישה ניצחונות בליגה',ok:function(){return s.lg>=5;},go:W.arena,r:60},
{t:'עשרה כוכבים',d:'משחק גומלין עם כל שומר, ברמה 20',ok:function(){return s.star.length>=10;},go:W.arena,r:200},
{t:'שמונה מזכרות',d:'לפגוש את כל שמונת האורחים הנדירים. כל שבוע אורח אחר',ok:function(){return W.rareN()>=8;},go:function(){W.album();},r:250}];
// 29.12.2026: three steps came into the middle. an old save keeps its place
if(!s.jv){if(s.mq>11)s.mq++;if(s.mq>20)s.mq++;if(s.mq>27)s.mq++;s.jv=1;}
W.toCampOr=function(f){document.body.dataset.place==='town'?f():W.toCamp().then(f);};
W.step=function(){return n()?ST[s.mq]:null;};
W.check=function(){var k=0,g=0,l;while(ST[s.mq]&&ST[s.mq].ok()){l=ST[s.mq];g+=l.r;s.mq++;k++;}if(k){s.car+=g;C.save();W.ban('הצעד הושלם',l.t,'+'+g+' חרובים');}W.hud();};
W.goal=function(){var q=W.step();if(!q)return;W.shut(1);q.go();};
W.book=function(){var c=W.sheet({t:'המסע',body:[]});(function draw(){var b=c.b,q=W.step();b.textContent='';
b.append(q?el('div',{class:'w-main'},[el('b',{text:q.t}),el('p',{text:q.d}),el('small',{text:'צעד '+(s.mq+1)+' מתוך '+ST.length+', פרס: '+q.r+' חרובים'}),W.btn('לשם',W.goal,{cls:'gold'})]):el('div',{class:'w-main'},[el('b',{text:'כל הצעדים הושלמו'}),el('p',{text:'העמק בידיים טובות. הליגה, הריצות והטיפול בחיות ממשיכים.'})]));
b.append(W.sec('להיום',C.TASKS.map(function(t,i){var v=Math.min(t[1],s.q[t[0]]||0),got=s.q.got[t[0]];return W.row(t[2],got?'קיבלתם':v+' מתוך '+t[1],got?null:W.btn(t[3]+' חרובים',function(){if(C.claim(i)){G.snd('coin');draw();W.hud();}},{cls:v>=t[1]?'gold s':'s',dis:v<t[1]}));})));
b.append(W.rareRow());b.append(W.sec('תגים, '+s.bad.length+' מתוך 10',[el('div',{class:'wo-bd'},C.K.map(function(k){var w=s.bad.indexOf(k.i)>=0,st=s.star.indexOf(k.i)>=0;return el('div',{class:w?st?'on st':'on':''},[el('span',{},[el('img',{src:BASE+'img/wo_medal.webp',alt:''}),w?el('img',{class:'in',src:C.src(k.team[0]),alt:''}):'']),el('small',{text:k.name})]);}))]));
b.append(W.btn('סיורים',W.trips,{sub:s.trip.length?s.trip.length===1?'חיה אחת בדרך':'שתי חיות בדרך':'לשלוח חיה להביא אוכל'}));
var t=C.now(),L=C.HAB.filter(C.open).reduce(function(p,h){C.A.forEach(function(a){if(a.hab.indexOf(h.id)>=0&&!s.own[a.id]&&!p.some(function(x){return x[0]===a;}))p.push([a,h,C.chance(a,t,false)]);});return p;},[]).sort(function(p,q){return q[2]-p[2];}).slice(0,4);
if(L.length)b.append(W.sec('מי מסתובב עכשיו',L.map(function(x){return W.row(x[0].trace,x[1].name+', '+C.ACT[x[0].act]+(x[0].sea?', '+C.SEA[x[0].sea]:''),W.btn('לשם',function(){W.shut(1);W.goHab(x[1].id);},{cls:'s'}));})));
})();};
W.album=function(){W.sheet({t:'עץ האורות',sub:n()+' מתוך '+C.A.length+' חברים. כל חבר מדליק אור בעץ.',cls:'wide',body:[el('div',{class:'wo-al'},C.A.map(function(a){var o=s.own[a.id];return el('button',{type:'button',class:o?'':s.seen[a.id]?'seen':'no',onclick:function(){W.card(a.id);}},[W.pic(a.id),el('b',{text:o||s.seen[a.id]?a.name:'?'}),el('small',{text:o?'רמה '+o.l:C.EL[a.el][0]})]);})),W.rareAlbum()]});};
W.card=function(id){var a=C.an(id),o=s.own[id],kn=o||s.seen[id],hs=a.hab.map(function(h){return C.HAB.filter(function(x){return x.id===h;})[0];});W.sheet({t:kn?a.name:'עוד לא נפגשתם',sub:kn?a.real:a.trace,cls:'wide',body:[kn?W.pic(id,{big:1,cls:'xl'}):null,el('div',{class:'wo-line'},[C.tag(a.el),o?el('span',{text:'רמה '+o.l+', '+C.stage(id,o.st)}):'',o?C.hearts(o.cl):'']),kn?el('p',{class:'big',text:a.story}):null,kn?el('p',{},[el('b',{text:'באמת: '}),a.fact]):null,W.row('איפה',hs.map(function(h){return h.name;}).join(', ')),W.row('מתי',C.ACT[a.act]+(a.sea?', '+C.SEA[a.sea]:'')),kn?W.row('אוכל אהוב',a.food.map(function(f){return C.FOOD[f][0];}).join(', ')):null,kn?W.row('מהלך מיוחד',a.sigN+', '+C.SIG[a.sig][1]):null],foot:[el('div',{class:'w-two'},[W.btn('לאלבום',W.album),o?W.btn('אל החיה',function(){W.away(id)?T(a.name+' בסיור'):W.care(id);},{cls:'gold'}):W.btn('לחפש',function(){var h=hs.filter(C.open)[0];if(!h)return T(hs[0].name+': '+hs[0].how);W.shut(1);W.goHab(h.id);},{cls:'gold'})])]});};
})();
