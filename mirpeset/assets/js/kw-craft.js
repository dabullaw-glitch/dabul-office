// things to do between fights: what the land gives (fish, ore, plants), tools, trades, food, orders, and the workshop that turns it all into gear
(function(){
var W=KW,K=window.K,s=K.s,D=K.D;
// ---------- lists. MT: one, many, trade, rank 1 to 4, worth in gold
D.MT={f1:['דג כסף','דגי כסף','fish',1,8],f2:['קרפיון','קרפיונים','fish',2,16],f3:['זאב נהר','זאבי נהר','fish',3,34],f4:['דג ירח','דגי ירח','fish',4,110],
o1:['גוש נחושת','גושי נחושת','mine',1,5],o2:['גוש ברזל','גושי ברזל','mine',2,10],o3:['גוש כסף','גושי כסף','mine',3,24],o4:['אבן כוכב','אבני כוכב','mine',4,90],
h1:['צרור מרווה','צרורות מרווה','herb',1,5],h2:['אשכול פירות יער','אשכולות פירות יער','herb',2,9],h3:['פרח שלג','פרחי שלג','herb',3,20],h4:['פטריית לילה','פטריות לילה','herb',4,55],
x1:['קרש אלון','קרשי אלון','x',1,6],x2:['גליל עור','גלילי עור','x',2,12],x3:['אבן ענבר','אבני ענבר','x',3,45],x4:['קשקש דרקון','קשקשי דרקון','x',4,160]};
D.MC=['','#D9CDB6','#9CC3DA','#E3B255','#F0906E'];
// where. the number is how rich the place is
D.GP={shezif:{herb:1},mezah:{fish:1},ashan:{mine:1},maagal:{herb:1},kaf:{fish:2},gesher:{fish:2,mine:2},alon:{herb:2},yaar:{herb:3},delta:{fish:3},tzayad:{herb:2},migdalor:{fish:4},melah:{mine:3},nomad:{herb:3},mikhre:{mine:3},mikdash:{herb:4},mishmar:{mine:4},sheleg:{mine:4,herb:4}};
D.TR={fish:{n:'דיג',v:'לדוג',f:'f',tl:'rod',w:'הדייגת הוותיקה',tools:['חכת במבוק','חכת אלון','חכת נחושת','חכת כסף','חכת הירח'],does:'החוט חזק יותר, ולפעמים עוד פיתיון'},
mine:{n:'כרייה',v:'לכרות',f:'o',tl:'pick',tools:['מכוש ישן','מכוש ברזל','מכוש פלדה','מכוש כסף','מכוש הכוכבים'],does:'עוד שתי מכות בכל כרייה, והן חזקות יותר'},
herb:{n:'ליקוט',v:'ללקט',f:'h',tl:'sack',tools:['סל נצרים','סל עור','תרמיל ליקוט','תרמיל ציידים','תרמיל היער'],does:'עוד שלוש שניות בכל ליקוט'}};
D.TC=[null,[{x1:3,o1:6},80],[{x2:3,o2:8},260],[{x2:5,o3:8,x3:1},750],[{x3:4,o4:4},2200]];
D.FD={e1:['צלי דגים',{f1:2,h1:2},'10% יותר חיים',5,{hp:.1}],e2:['קרפיון בעשבים',{f2:2,h1:3},'10% יותר הגנה',5,{def:.1}],e3:['תבשיל נהר חריף',{f3:1,h2:3},'10% יותר התקפה',5,{atk:.1}],e4:['מרק פטריות לילה',{f2:1,h4:3},'10% יותר סיכוי למכה קריטית',5,{crit:10}],e5:['סעודת ירח',{f4:1,h3:1,h2:1},'12% יותר התקפה, הגנה וחיים',8,{hp:.12,def:.12,atk:.12}]};
D.FDP={e1:'f1',e2:'f2',e3:'f3',e4:'h4',e5:'f4'};
D.OR=[['הטוחנת מכפר השיזף','לארוחת הערב של כל הכפר'],['הדייג הזקן','הרשת שלו עדיין קרועה'],['גאולה הנפחית','הזמנה דחופה, ואין לה זמן לצאת'],['זבולון הפונדקאי','הערב מגיעה שיירה שלמה'],['סבא יוחאי','השיקויים נגמרו לפני הסבלנות'],['הספרנית','למחקר. היא לא מוכנה להסביר'],['שומר המגדלור','לא יורד מהמגדל, אבל משלם מראש'],['הציירת','היא טוענת שמזה עושים צבע'],['בעלת האוהל','לתה השלישי'],['הרועה מהגשר','העיזים בחרו']];
if(D.CON)D.CON.push(['fish','לדוג # דגים',[3,5,8],1],['mine','לחצוב # גושי מתכת',[8,14,20],1],['herb','ללקט # צמחים',[8,14,20],1]);
D.TIPS.push('כשהדג מושך, מרפים. כשהוא נח, מושכים. מי שמושך כל הזמן חוזר עם חוט קרוע.','במכרה מחפשים את הנצנוץ. מכה עליו שווה שלוש מכות רגילות.','שלושה צמחים מאותו סוג ברצף נותנים צרור במתנה.','מי שאוכל טוב לפני קרב מחזיק מעמד יותר. בסדנה מבשלים מכל מה שדגים.','קשקש של דרקון נופל רק מדרקונים, ונחשים, ומי שדומה להם.');
// ---------- state
function def(){s.mt=s.mt||{};s.tl=s.tl||{rod:1,pick:1,sack:1};s.prf=s.prf||{fish:0,mine:0,herb:0};s.sup=s.sup||{};s.fd=s.fd||{};s.or=s.or||[];s.rec=s.rec||{};if(s.eat===undefined)s.eat=null;s.c.gath=s.c.gath||0;s.c.craft=s.c.craft||0;s.c.orders=s.c.orders||0;}
def();
D.ACH.push(['g1','הידיים בעבודה','לצאת לדוג, לכרות או ללקט עשר פעמים','gath',10,120],['g2','בעל מלאכה','להכין עשרה דברים בסדנה','craft',10,200],['g3','מישהו שאפשר לסמוך עליו','להשלים חמש עשרה הזמנות','orders',15,400]);
// ---------- rules
K.mats=function(id,n){if(n){s.mt[id]=Math.max(0,(s.mt[id]||0)+n);}return s.mt[id]||0;};
K.mname=function(id,n){return n===1||n===undefined?D.MT[id][0]:D.MT[id][1];};
K.can=function(need){for(var k in need)if(K.mats(k)<need[k])return false;return true;};
K.pay=function(need){for(var k in need)K.mats(k,-need[k]);};
K.plv=function(t){var x=s.prf[t],l=1;while(l<20&&x>=K.pnx(l)){x-=K.pnx(l);l++;}return{l:l,x:x,n:K.pnx(l)};};
K.pnx=function(l){return 12+l*10;};
K.SUP=6*60000;K.SMAX=3;
K.sup=function(id,t){var o=s.sup[id+t];if(!o)return{n:K.SMAX,t:0};var a=Math.floor((Date.now()-o.t)/K.SUP);if(a>0){o.n=Math.min(K.SMAX,o.n+a);o.t+=a*K.SUP;}if(o.n>=K.SMAX){delete s.sup[id+t];return{n:K.SMAX,t:0};}return{n:o.n,t:Math.ceil((o.t+K.SUP-Date.now())/60000)};};
K.supUse=function(id,t){var a=K.sup(id,t);if(a.n<1)return false;var o=s.sup[id+t]||(s.sup[id+t]={n:K.SMAX,t:Date.now()});o.n--;s.c.gath++;K.save();return true;};
var WT=[null,[62,30,7,1],[46,36,15,3],[30,38,25,7],[18,34,33,15]];
K.gpick=function(t,q){var l=K.plv(t).l,tl=s.tl[D.TR[t].tl],w=WT[q].slice();w[2]*=1+.06*(l-1)+.12*(tl-1);w[3]*=1+.09*(l-1)+.16*(tl-1);var S=w.reduce(function(a,x){return a+x;},0),r=Math.random()*S,i=0;while((r-=w[i])>0&&i<3)i++;return D.TR[t].f+(i+1);};
// got: list of [id, how many]
K.gather=function(t,l){var x=0,b=K.plv(t).l;l.forEach(function(g){K.mats(g[0],g[1]);var m=D.MT[g[0]];if(m[2]===t){x+=g[1]*(1+m[3])*(t==='fish'?2:.6);K.ev(t,null,g[1]);}});x=Math.round(x);s.prf[t]+=x;var a=K.plv(t);K.save();return{x:x,up:a.l>b?a.l:0};};
K.toolUp=function(k){var l=s.tl[k],c=D.TC[l];if(!c||!K.can(c[0])||s.gold<c[1])return false;K.pay(c[0]);s.gold-=c[1];s.tl[k]++;s.c.craft++;K.save();return true;};
K.cook=function(id){var f=D.FD[id];if(!K.can(f[1]))return false;K.pay(f[1]);s.fd[id]=(s.fd[id]||0)+1;s.c.craft++;K.save();return true;};
K.eat=function(id){if(!s.fd[id])return false;s.fd[id]--;s.eat={i:id,n:D.FD[id][3]};K.save();return true;};
K.bite=function(){if(s.eat&&--s.eat.n<=0)s.eat=null;};
K.brew=function(k){var n=k==='pot'?{h1:4,h2:2}:k==='bot'?{h2:4,h3:1}:k==='ir1'?{o1:6}:{o2:3};if(!K.can(n))return false;K.pay(n);if(k==='pot')s.pot++;else if(k==='bot')s.bot++;else s.iron+=k==='ir1'?1:2;s.c.craft++;K.save();return true;};
// gear from the workshop: you choose the kind, the best make for your level
K.topTier=function(){var t=1;D.TIER.forEach(function(x,i){if(x[1]<=s.lvl)t=i+1;});return t;};
K.gneed=function(r){return[null,{o2:6,x1:4,x2:1},{o3:6,x2:4,x3:1},{o4:5,x3:4,x4:1}][r];};
K.gcost=function(f,r){var L=D.ITEMS[f+K.topTier()][3];return Math.round(K.kp(L,D.ITEMS[f+'1'][0])*[0,.5,1.1,2.4][r]/5)*5;};
K.craftGear=function(f,r){var n=K.gneed(r),c=K.gcost(f,r);if(!K.can(n)||s.gold<c)return null;K.pay(n);s.gold-=c;var w={i:f+K.topTier(),r:r,u:s.u++};K.put(w);s.c.craft++;K.save();return w;};
// orders from people around the land
function kinds(){var a={h1:1,x1:1};D.PLACES.forEach(function(p){if(!K.open(p))return;var g=D.GP[p.id]||{};for(var t in g)for(var i=1;i<=(g[t]>2?3:2);i++)a[D.TR[t].f+i]=1;});return Object.keys(a);}
K.newOrder=function(){var us=s.or.map(function(o){return o.m;}),uw=s.or.map(function(o){return o.w;}),l=kinds().filter(function(k){return us.indexOf(k)<0;}),m=l[K.rnd(l.length)],w;do{w=K.rnd(D.OR.length);}while(uw.indexOf(w)>=0);var r=D.MT[m][3],n=(D.MT[m][2]==='fish'?[0,3,3,2]:[0,6,5,3])[r]+K.rnd(3);return{w:w,m:m,n:n,g:Math.round((D.MT[m][4]*n*(D.MT[m][2]==='fish'?3.4:2)+K.unit()*.8)/5)*5,b:Math.random()<.3?(Math.random()<.5?'pot':'iron'):''};};
K.orders=function(){while(s.or.length<3)s.or.push(K.newOrder());return s.or;};
K.orderDone=function(i){var o=s.or[i];if(!o||K.mats(o.m)<o.n)return null;K.mats(o.m,-o.n);var r={gold:o.g,xp:Math.round(K.xunit()*1.4)};if(o.b==='pot'){s.pot++;r.pot=1;}if(o.b==='iron'){s.iron+=3;r.iron=3;}s.c.orders++;s.or.splice(i,1);s.or.splice(i,0,K.newOrder());r.up=K.gain(r.xp,r.gold);return r;};
K.orderSwap=function(i){if(s.gold<20)return false;s.gold-=20;s.or.splice(i,1);s.or.splice(i,0,K.newOrder());K.save();return true;};
// what the beaten one leaves
var LT={boar:['x2',.45],wolf:['x2',.45],white:['x2',1,3],lioness:['x2',.6],bull:['x2',.7,2],scorp:['x3',.12],spider:['h4',.35],salt:['o1',.5],golem:['o3',.6],statue:['o3',.35],keeper:['o2',1,3],serpent:['x4',.22],hydra:['x4',.5],dragon:['x4',1,2],bird:['h2',.35],raider:['x1',.35],merc:['o2',.45,2],mask:['x3',1],queen:['x3',1,2]};
K.drop=function(id){var l=LT[id];if(!l||Math.random()>l[1])return null;var n=l[2]||1;K.mats(l[0],n);return[l[0],n];};
// food in the numbers
K.mods.push(function(o){var e=s.eat&&D.FD[s.eat.i];if(!e)return;e=e[4];if(e.atk)o.atk=Math.round(o.atk*(1+e.atk));if(e.def)o.def=Math.round(o.def*(1+e.def));if(e.hp)o.hpm*=1+e.hp;if(e.crit)o.crx+=e.crit;});
// ---------- screen parts
W.mat=function(id,n,o){o=o||{};var h=K.mats(id),no=o.need&&h<n,yes=o.need&&!no;return el('span',{class:'w-mt m'+D.MT[id][3]+(no?' no':yes?' yes':''),title:D.MT[id][0]},[el('img',{src:G.IMG+'kwx_'+id+'.webp',alt:K.mname(id,n)}),el('b',{dir:'ltr',text:no?h+'/'+n:(o.plus?'+':'')+n})]);};
W.need=function(n){return el('div',{class:'w-mts'},Object.keys(n).map(function(k){return W.mat(k,n[k],{need:1});}));};
W.gotm=function(l){return el('div',{class:'w-mts big'},l.map(function(g){return el('div',{class:'w-gm'},[W.mat(g[0],g[1],{plus:1}),el('small',{text:K.mname(g[0],g[1])})]);}));};
W.food=function(redraw){var ks=Object.keys(D.FD).filter(function(k){return s.fd[k];}),a=[];if(s.eat)a.push(el('p',{class:'w-mem',text:'אכלת '+D.FD[s.eat.i][0]+': '+D.FD[s.eat.i][2]+', '+(s.eat.n===1?'לקרב אחד נוסף':'לעוד '+s.eat.n+' קרבות')+'.'}));ks.forEach(function(k){var f=D.FD[k];a.push(el('div',{class:'w-wr'},[el('img',{src:G.IMG+'kwx_'+D.FDP[k]+'.webp',alt:''}),el('div',{},[el('b',{text:f[0]+(s.fd[k]>1?', '+s.fd[k]:'')}),el('small',{text:f[2]+', '+f[3]+' קרבות'})]),W.btn('לאכול',function(){K.eat(k);G.snd('heal');T('בתיאבון');redraw();W.hud();},{cls:'s'})]));});return a.length?W.sec('אוכל לדרך',a):'';};
// ---------- the workshop
var ST={tab:'or',fam:'sword',r:1};
function tabs(l,v,f){return el('div',{class:'w-tabs',role:'group'},l.map(function(x){return el('button',{type:'button','aria-pressed':String(x[0]===v),text:x[1],onclick:function(){G.snd('tick');f(x[0]);}});}));}
function chips(l,v,f){return el('div',{class:'w-chips',role:'group'},l.map(function(x){return el('button',{type:'button','aria-pressed':String(x[0]===v),onclick:function(){G.snd('tick');f(x[0]);}},[el('img',{src:G.IMG+x[2],alt:''}),el('span',{text:x[1]})]);}));}
W.more.work=function(){var o=W.R_(),c=o.sheet({t:'הסדנה',sub:o.said(),cls:'tall',body:[],foot:[o.back()]});if(!s.wk1){s.wk1=1;K.save();ST.tab='or';}
function draw(){var b=c.b,y=b.scrollTop;b.textContent='';b.append(tabs([['or','הזמנות'],['gr','ציוד'],['ck','מטבח'],['tl','כלים'],['st','מחסן']],ST.tab,function(t){ST.tab=t;draw();b.scrollTop=0;}));
({or:orders,gr:gear,ck:kitchen,tl:tools,st:store2})[ST.tab](b);b.scrollTop=y;}
function sp(n){var q=c.n.getBoundingClientRect();G.snd('up');G.spark(G.up?G.W/2:G.W*.3,G.up?q.top-30:G.H*.5,46,['#FFE9A8','#FF9A3D','#8FE0C8'],{v:360,up:200,s:3,add:1,life:.9});}
function orders(b){b.append(el('p',{class:'w-m',text:'אנשים מכל הארץ צריכים דברים, ומשלמים יותר מהשוק.'}));K.orders().forEach(function(q,i){var ok=K.mats(q.m)>=q.n,p=D.OR[q.w];b.append(el('article',{class:'w-ord'+(ok?' ok':'')},[el('div',{class:'w-hd'},[el('b',{text:p[0]}),el('small',{text:p[1]})]),W.mat(q.m,q.n,{need:1}),el('div',{},[el('span',{text:q.n+' '+K.mname(q.m,q.n)}),el('small',{text:'פרס: '+q.g.toLocaleString('en')+' זהב'+(q.b==='pot'?' ושיקוי':q.b==='iron'?' ו־3 ברזל':'')})]),
ok?W.btn('למסור',function(){var r=K.orderDone(i);if(!r)return;G.snd('coin');T('+'+r.gold+' זהב, +'+r.xp+' ניסיון');if(r.up)W.ban('עלית לרמה '+s.lvl,'כל הכבוד','');draw();W.check();},{cls:'gold s'}):W.btn('לאן הולכים?',function(){where(q.m);},{cls:'s'}),el('button',{type:'button',class:'w-sw1','aria-label':'להחליף את ההזמנה של '+p[0]+' תמורת 20 זהב',onclick:function(){if(K.orderSwap(i)){G.snd('tick');draw();W.hud();}else T('ההחלפה עולה 20 זהב');}},['להחליף, 20 זהב'])]));});if(s.c.orders)b.append(el('p',{class:'w-m',text:'הזמנות שהושלמו: '+s.c.orders+'.'}));}
function gear(b){var fam=Object.keys(D.FAM).map(function(f){return[f,D.FAM[f][0],'kwi_'+f+'_03.webp'];}).concat(Object.keys(D.ARM).map(function(f){return[f,D.SLOTS[f][0],'kwi_'+f+'_03.webp'];})),t=K.topTier(),id=ST.fam+t,w={i:id,r:ST.r},n=K.gneed(ST.r),g=K.gcost(ST.fam,ST.r),ok=K.can(n);
b.append(el('p',{class:'w-m',text:'בוחרים מה להכין. תמיד יוצא הדגם החזק ביותר לרמה שלך.'}),chips(fam,ST.fam,function(f){ST.fam=f;draw();}),el('div',{class:'w-tabs rr',role:'group','aria-label':'נדירות'},[1,2,3].map(function(r){return el('button',{type:'button','aria-pressed':String(ST.r===r),style:'color:'+D.RAR[r][2],text:D.RAR[r][0],onclick:function(){ST.r=r;G.snd('tick');draw();}});})),
el('div',{class:'w-big'},[el('img',{src:G.IMG+D.ITEMS[id][2],alt:'',class:'r'+ST.r}),el('div',{},[el('b',{text:D.ITEMS[id][1]}),UI.rar(w),el('p',{text:UI.stat(w)}),el('p',{},[UI.cmp(w)]),el('small',{text:UI.extra(w)})])]),W.need(n),W.btn('להכין',function(){var x=K.craftGear(ST.fam,ST.r);if(!x)return;sp();draw();W.hud();UI.open(x,function(){draw();W.check();W.hud();});},{cls:'gold',sub:g.toLocaleString('en')+' זהב',dis:!ok||s.gold<g,id:'wmake'}));if(!ok)b.append(el('p',{class:'w-m',text:'חסרים חומרים. נוגעים בחומר במחסן כדי לראות איפה מוצאים אותו.'}));}
function kitchen(b){var f=W.food(draw);if(f)b.append(f);b.append(W.sec('לבשל',Object.keys(D.FD).map(function(k){var q=D.FD[k],ok=K.can(q[1]);return el('div',{class:'w-rc'},[el('img',{src:G.IMG+'kwx_'+D.FDP[k]+'.webp',alt:''}),el('div',{},[el('b',{text:q[0]}),el('small',{text:q[2]+', ל־'+q[3]+' קרבות'}),W.need(q[1])]),W.btn('לבשל',function(){if(K.cook(k)){sp();T(q[0]+' מוכן בתיק');draw();}},{cls:ok?'gold s':'s',dis:!ok})]);})));
b.append(W.sec('לרקוח ולהתיך',[['pot','שיקוי','מחזיר '+K.potv()+' חיים. יש לך '+s.pot,{h1:4,h2:2},'h1'],['bot','בקבוק כוח','מחזיר 10 כוח. יש לך '+s.bot,{h2:4,h3:1},'h3'],['ir1','ברזל אחד מנחושת','לחיזוקים בנפחייה. יש לך '+s.iron,{o1:6},'o1'],['ir2','שני ברזל','לחיזוקים בנפחייה. יש לך '+s.iron,{o2:3},'o2']].map(function(q){var ok=K.can(q[3]);return el('div',{class:'w-rc'},[el('img',{src:G.IMG+'kwx_'+q[4]+'.webp',alt:''}),el('div',{},[el('b',{text:q[1]}),el('small',{text:q[2]}),W.need(q[3])]),W.btn(q[0].slice(0,2)==='ir'?'להתיך':'לרקוח',function(){if(K.brew(q[0])){sp();draw();W.hud();}},{cls:ok?'gold s':'s',dis:!ok})]);})));}
function tools(b){Object.keys(D.TR).forEach(function(t){var q=D.TR[t],l=s.tl[q.tl],p=K.plv(t),n=D.TC[l],ok=n&&K.can(n[0])&&s.gold>=n[1];b.append(el('article',{class:'w-tool'},[el('div',{class:'w-hd'},[el('b',{text:q.tools[l-1]}),el('small',{text:q.n+', דרגה '+p.l+' מתוך 20'})]),el('i',{class:'w-bar'},[el('u',{style:'width:'+(p.l<20?p.x/p.n*100:100)+'%'})]),n?el('p',{class:'w-m',text:'הבא: '+q.tools[l]+'. '+q.does+'.'}):el('p',{class:'w-m',text:'הכלי הטוב ביותר שיש.'}),n?W.need(n[0]):'',n?W.btn('לשדרג',function(){if(K.toolUp(q.tl)){sp();T(q.tools[l]+' אצלך');draw();W.check();}},{cls:ok?'gold':'',dis:!ok,sub:n[1].toLocaleString('en')+' זהב'}):'']));});}
function store2(b){var any=0;b.append(el('div',{class:'w-store'},Object.keys(D.MT).map(function(k){var n=K.mats(k);any+=n;return el('button',{type:'button',class:'m'+D.MT[k][3]+(n?'':' z'),onclick:function(){where(k);}},[el('img',{src:G.IMG+'kwx_'+k+'.webp',alt:''}),el('b',{text:n}),el('span',{text:D.MT[k][0]})]);})));b.append(el('p',{class:'w-m',text:any?'נוגעים בחומר כדי לראות איפה מוצאים אותו, או למכור.':'המחסן ריק. יוצאים למפה, בוחרים מקום, ודגים, כורים או מלקטים בו.'}));}
draw();
function where(k){var m=D.MT[k],pl=D.PLACES.filter(function(p){var g=D.GP[p.id]||{};return g[m[2]]&&(m[3]<3||g[m[2]]>=(m[3]===4?3:2));}),op=pl.filter(function(p){return K.open(p);}),src=m[2]==='x'?{x1:'נמצאים בזמן ליקוט, ואצל פושטים.',x2:'נופלים מחזירים, מזאבים ומחיות גדולות.',x3:'מסתתרות בקיר המכרה ובין הצמחים. גם אצל יריבים גדולים.',x4:'נופלים מדרקונים, מנחשים ומההידרה.'}[k]:'',n=K.mats(k),bt=[];
op.slice(-3).reverse().forEach(function(p){bt.push(UI.b(D.TR[m[2]].v+': '+p.n,'',function(){d.close();W.shut(1);W.toMap(p.id);}));});if(n>0){var h=Math.max(1,Math.floor(n/2));bt.push(UI.b('למכור אחד ב־'+m[4]+' זהב','night',function(){sell(1);}));if(n>3)bt.push(UI.b('למכור '+h+' ב־'+m[4]*h+' זהב','night',function(){sell(h);}));}bt.push(UI.b('לסגור','night',function(){d.close();}));
function sell(q){K.mats(k,-q);s.gold+=m[4]*q;K.save();G.snd('coin');d.close();draw();W.hud();}
var d=UI.dlg(m[0],[el('div',{class:'k-two'},[el('img',{src:G.IMG+'kwx_'+k+'.webp',alt:'',class:'k-bigpic'}),el('div',{},[el('h2',{text:m[0]}),el('p',{text:'יש לך '+n+'.'}),s.rec[k]?el('p',{class:'muted',text:'השיא שלך: '+W.kg(s.rec[k])}):'',el('p',{class:'muted',text:src||(op.length?'':'נמצא במקומות שעוד לא נפתחו: '+pl.map(function(p){return p.n;}).slice(0,3).join(', ')+'.')})])]),el('div',{class:'k-btns'},bt)]);}
};
W.kg=function(g){return g<1000?Math.round(g/10)*10+' גרם':(g/1000).toFixed(1)+' ק"ג';};
W.workHint=function(){if(s.wkh||s.c.wins<2||s.lvl<2)return false;s.wkh=1;K.save();W.sheet({t:'נפתחה הסדנה',cls:'low',body:[el('p',{class:'big',text:'במפה אפשר עכשיו לדוג, לכרות וללקט. בסדנה הופכים את מה שאספת לנשקים, לאוכל, לשיקויים ולכלים.'}),el('div',{class:'w-mts big'},['f2','o3','h1','x3'].map(function(k){return el('span',{class:'w-mt'},[el('img',{src:G.IMG+'kwx_'+k+'.webp',alt:''})]);}))],foot:[W.btn('לסדנה',function(){W.shut(1);W.room('work');},{cls:'gold',id:'wtowork'})]});return true;};
})();
