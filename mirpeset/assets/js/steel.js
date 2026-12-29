// Steel city: the engine. Pure rules, no drawing. Saved in this browser. The same file runs in node for the balance check.
// S.s = state, S.sync() = bring the city to now by the real clock, S.save()
(function(){
var W=typeof window!=='undefined'?window:globalThis;
var S=W.S={now:function(){return Date.now();},rnd:Math.random};
var MIN=60000,HOUR=3600000;
// ---- buildings: first cost, cost growth, what they do
S.B={
coal:{n:'מכרה הפחם',out:'פחם',base:.55,cost:30,g:1.31},
ore:{n:'מחצבת העפרה',out:'עפרה',base:.55,cost:30,g:1.31},
steel:{n:'כבשן הפלדה',out:'פלדה',base:.4,cost:48,g:1.32},
parts:{n:'בית המלאכה',out:'חלקים',base:.075,cost:190,g:1.33},
works:{n:'אולם ההרכבה',out:'מכונות',base:1,cost:900,g:1.5},
store:{n:'המחסנים',out:'',base:1,cost:80,g:1.36},
port:{n:'הנמל',out:'',base:1,cost:380,g:1.55}};
S.ORDER=['steel','coal','ore','parts','store','works','port'];
S.GOODS={coal:['פחם',.7],ore:['עפרה',.9],steel:['פלדה',4],parts:['חלקים',21]};
S.PART=3; // steel in one part
S.MEN=[
{id:'noa',n:'נועה',r:'אשת הקצב',t:'כל קו שלה עובד מהר יותר',cost:350,lv:8},
{id:'baruch',n:'ברוך',r:'החסכן',t:'הקו שלו צורך פחות חומר',cost:1500,lv:18},
{id:'sima',n:'סימה',r:'המדייקת',t:'בכבשן: היציקה שווה יותר והתחום רחב יותר',cost:6000,lv:30},
{id:'gidon',n:'גדעון',r:'שומר הלילה',t:'הקו שלו מגביר כשאתם לא כאן',cost:22000,lv:45},
{id:'dalia',n:'דליה',r:'אשת הנמל',t:'בנמל: כל מכירה וכל חוזה שווים יותר',cost:80000,lv:62},
{id:'itai',n:'איתי',r:'המכונאי',t:'באולם ההרכבה: בנייה ותיקון מהירים, מכונות חזקות יותר',cost:260000,lv:80}];
// ---- machines. hp, attack, speed, price in steel and parts, build seconds, level of the hall that opens it
S.M={
hammer:{n:'פטיש',i:2,hp:170,atk:40,sp:5,steel:24,parts:6,sec:25,lv:1,t:'כל מכה שלישית כפולה'},
anvil:{n:'סדן',i:1,hp:310,atk:22,sp:2,steel:90,parts:12,sec:90,lv:2,t:'שריון עבה. האויבים נמשכים אליו'},
drill:{n:'מקדח',i:3,hp:190,atk:46,sp:4,steel:240,parts:45,sec:300,lv:4,t:'חודר שריון, כאילו איננו'},
fixer:{n:'מתקן',i:4,hp:200,atk:24,sp:6,steel:600,parts:130,sec:900,lv:6,t:'מתקן בכל תור את המכונה הפגועה ביותר'},
mortar:{n:'מרגמה',i:5,hp:210,atk:30,sp:1,steel:1800,parts:420,sec:2400,lv:9,t:'פוגעת בכל האויבים יחד'},
loco:{n:'קטר',i:6,hp:380,atk:48,sp:3,steel:7000,parts:1700,sec:5400,lv:12,t:'מתחזק בכל סיבוב'}};
S.MORDER=['hammer','anvil','drill','fixer','mortar','loco'];
// ---- tower guards
S.G={
hound:{n:'כלב הפלדה',i:1,hp:120,atk:17,sp:7,ar:0,t:'נושך פעמיים'},
eye:{n:'עין השער',i:2,hp:140,atk:20,sp:5,ar:10,t:'שואבת לכם קיטור'},
guard:{n:'שומר המסדרון',i:3,hp:190,atk:32,sp:4,ar:35,t:'משוריין'},
vault:{n:'הכספת המהלכת',i:4,hp:430,atk:38,sp:1,ar:80,t:'שריון כבד, מכה איטית'},
spider:{n:'אורגת הגלגלים',i:5,hp:380,atk:21,sp:6,ar:20,t:'פוגעת בכל המכונות'},
vboss:{n:'שומר הכספת',i:4,boss:'v',hp:760,atk:40,sp:2,ar:110,t:'כשהדלת נפתחת השריון נעלם. זה הרגע למכת קיטור'},
king:{n:'אדון המגדל',i:6,boss:'k',hp:900,atk:44,sp:3,ar:50,t:'קורא לכלבים, ומכה בכולם יחד'},
// the deep, under the tower
mole:{n:'החופר',i:7,hp:230,atk:33,sp:6,ar:25,t:'בכל סיבוב שני הוא מתחת לרצפה, וכמעט אי אפשר לפגוע בו'},
magnet:{n:'המגנט',i:8,hp:400,atk:24,sp:2,ar:55,t:'מושך אליו כל מכה שמכוונת לאחרים'},
torch:{n:'המצית',i:9,hp:240,atk:30,sp:5,ar:15,t:'מי שנפגע ממנו ממשיך לבעור. ריתוך מכבה'},
heart:{n:'הלב העתיק',i:10,boss:'h',hp:920,atk:40,sp:3,ar:70,t:'בכל סיבוב שלישי הוא פולט חום על כולם. בלימה עוצרת את הפליטה וחושפת אותו'}};
S.FLOORS=[['hound'],['hound','eye'],['guard','hound'],['hound','eye','hound'],['vboss','eye'],['guard','guard'],['eye','spider'],['vault','guard'],['spider','guard','eye'],['king','eye'],['mole','hound'],['magnet','eye'],['torch','mole'],['magnet','torch','hound'],['heart','torch']];
S.FNAME=['שער הברזל','מסדרון הצינורות','חדר הזקיפים','אולם השעונים','הכספת','גשר השרשראות','קן הגלגלים','חדר הלחץ','הגלריה הכחולה','ראש המגדל','אולם המעליות','המאגר השחור','שורת הכבשנים','גלגלי הענק','הלב העתיק'];
S.TOP=10;S.DEEP=15;
S.STEAM={max:10,start:4,gain:2,hit:4,wall:3,weld:5,stop:3};
// what a good tap on the ring gives. [miss, good, exact]
S.TAP={atk:[1,1.15,1.35],def:[1,.75,.5]};
// ---- choices between floors
S.BOOST={fix:['ריתוך זריז','מחזיר לכל המכונות 35% מהחיים'],atk:['פחם משובח','עוד 18% להתקפה עד סוף הטיפוס'],arm:['לוחות נוספים','14% פחות נזק עד סוף הטיפוס'],stm:['שסתום פתוח','עוד נקודת קיטור בכל סיבוב'],loot:['ארגז נעול','עוד 25% לשלל של הטיפוס'],rev:['חלקי חילוף','מחזיר לחיים מכונה אחת בחצי חיים']};
// ---- state
function fresh(){return{v:2,t:S.now(),born:S.now(),coins:40,cores:0,res:{coal:60,ore:60,steel:0,parts:0},lv:{coal:1,ore:1,steel:1,parts:0,works:0,store:1,port:0},men:{},mach:[],mid:1,jobs:[],offers:[],deals:[],offT:0,rep:0,tower:{best:0,run:null},step:0,q:null,ach:{},n:{pour:0,perfect:0,soldSteel:0,earned:0,up:0,deals:0,late:0,built:0,floors:0,crates:0,fights:0,days:1,forge:0,forge4:0,ship:0,tap:0,weld:0},streak:0,heat:0,left:0,auto:false,legacy:0,city:1,crate:0,snd:false,away:null,lastDay:'',sv:1,fheat:0,ship:0,weld:0};}
S.fresh=fresh;
// saves from before the places were rebuilt: two steps were added to the path
function old(s){var sv=s.sv,n=Object.assign(fresh().n,s.n);if(!sv){if(s.step>=7)s.step+=2;else if(s.step>=5)s.step+=1;}s=Object.assign(fresh(),s);s.n=n;s.sv=1;return s;}
var lastT=0; // the time in the save that this page wrote or read. a later one in the store came from elsewhere, and it wins
S.load=function(){var s=W.store&&store.get('steel',null);S.s=s&&s.v===2?old(s):fresh();lastT=S.s.t;return S.s;};
S.save=function(){if(!W.store)return;var o=store.get('steel',null);if(o&&o.v===2&&o.t>lastT){S.load();if(S.onload)S.onload();return;}store.set('steel',S.s);lastT=S.s.t;};
// ---- numbers
S.mult=function(l){return Math.pow(1.3,Math.floor(l/5));}; // jump at every fifth level
S.tier=function(k,l){l=l===undefined?S.s.lv[k]:l;return l>=15?3:l>=5?2:1;};
S.man=function(at){for(var k in S.s.men)if(S.s.men[k].at===at)return k;return null;};
S.mp=function(id){return 1+.25*(S.s.men[id].lv-1);}; // strength of a foreman by level
S.bonus=function(){return 1+.25*S.s.legacy;};
S.rate=function(k,l,away){var s=S.s;l=l===undefined?s.lv[k]:l;if(!l)return 0;var r=S.B[k].base*l*S.mult(l)*S.bonus(),m=S.man(k);if(m){var p=S.mp(m);r*=m==='noa'?1+.3*p:m==='gidon'&&away?1+.6*p:1+.08*p;}return r;};
S.need=function(k){return S.man(k)==='baruch'?1-Math.min(.5,.22*S.mp('baruch')):1;};
S.cap=function(g){var l=S.s.lv.store,c=S.B.steel.base*l*S.mult(l)*(600+300*l)*S.bonus();return Math.round(({coal:1.2,ore:1.2,steel:1,parts:.24})[g]*c/10)*10;};
S.cost=function(k){var b=S.B[k];return Math.round(b.cost*Math.pow(b.g,S.s.lv[k])/(S.s.lv[k]?b.g:1));};
S.total=function(){var n=0;for(var k in S.s.lv)n+=S.s.lv[k];return n;};
// real flow per second when the stores are not empty by luck: what the lines give together
S.flow=function(away){var c=S.rate('coal',undefined,away),o=S.rate('ore',undefined,away),ns=S.need('steel'),st=Math.min(S.rate('steel',undefined,away),c/ns,o/ns),np=S.PART*S.need('parts'),pa=Math.min(S.rate('parts',undefined,away),st/np);return{coal:c-st*ns,ore:o-st*ns,steel:st-pa*np,parts:pa,made:st};};
S.inc=function(){var f=S.flow();return Math.max(1.5,f.steel*4+f.parts*21+f.coal*.35+f.ore*.45);};
// ---- prices move by the clock. the same for everyone, so the chart of the past is always there
function hash(n){n=Math.imul(n^n>>>15,2246822519);n=Math.imul(n^n>>>13,3266489917);return((n^n>>>16)>>>0)/4294967296;}
var GI={coal:1,ore:2,steel:3,parts:4};
S.price=function(g,t){t=t||S.now();var m=t/MIN,i=GI[g],w=11+i*2,a=Math.floor(m/w),f=m/w-a,no=hash(a*7+i*991)*(1-f)+hash((a+1)*7+i*991)*f;f=1+.15*Math.sin(m/(7.3+i)+i*2.1)+.11*Math.sin(m/(31+i*5)+i)+.24*(no-.5);return S.GOODS[g][1]*Math.max(.62,Math.min(1.42,f));};
S.sellk=function(){return S.man('port')==='dalia'?1+.12*S.mp('dalia'):1;};
S.sell=function(g,n,k){var s=S.s;n=Math.floor(Math.min(n,s.res[g]));if(n<=0)return 0;var c=Math.round(n*S.price(g)*S.sellk()*(k||1));s.res[g]-=n;earn(Math.max(1,c));if(g==='steel')s.n.soldSteel+=n;q('sell',c);return Math.max(1,c);};
S.buy=function(g,n){var s=S.s;n=Math.floor(Math.min(n,S.cap(g)-s.res[g]));var c=Math.ceil(n*S.price(g)*1.15);if(n<=0||c>s.coins)return 0;s.coins-=c;s.res[g]+=n;return n;};
// a core for money, up to five a day, each one dearer
S.corePrice=function(){return Math.max(600,Math.round(S.inc()*260*(1+.6*(S.s.q.core||0))/10)*10);};S.coreLeft=function(){return 5-(S.s.q.core||0);};
S.buyCore=function(){var s=S.s,c=S.corePrice();if(S.coreLeft()<=0||s.coins<c)return false;s.coins-=c;s.cores++;s.q.core=(s.q.core||0)+1;return true;};
function earn(c){S.s.coins+=c;S.s.n.earned+=c;}S.earn=earn;
// ---- time
function run(dt,away){var s=S.s,left=dt,steps=Math.max(1,Math.min(1500,Math.ceil(dt/5))),h=dt/steps,got={coal:0,ore:0,steel:0,parts:0},sold=0,C={};for(var g in GI)C[g]=S.cap(g);
var rc=S.rate('coal',undefined,away),ro=S.rate('ore',undefined,away),rs=S.rate('steel',undefined,away),rp=S.rate('parts',undefined,away),ns=S.need('steel'),np=S.PART*S.need('parts');
function add(g,n){var r=s.res[g],room=Math.max(0,C[g]-r),a=Math.min(room,n);s.res[g]=r+a;got[g]+=a;return a;}
for(var i=0;i<steps;i++){add('coal',rc*h);add('ore',ro*h);
var roomS=Math.max(0,C.steel-s.res.steel)+rp*h*np,a=Math.min(rs*h,s.res.coal/ns,s.res.ore/ns,s.auto?1e15:roomS);s.res.coal-=a*ns;s.res.ore-=a*ns;s.res.steel+=a;got.steel+=a;
var p=Math.min(rp*h,s.res.steel/np,s.auto?1e15:Math.max(0,C.parts-s.res.parts));s.res.steel-=p*np;s.res.parts+=p;got.parts+=p;
if(s.auto){for(var x in {steel:1,parts:1})if(s.res[x]>C[x]){var o=s.res[x]-C[x];s.res[x]=C[x];sold+=o*S.GOODS[x][1]*.6*S.sellk();}}}
if(sold>0)earn(sold);return{got:got,sold:sold};}
S.AWAY=16*HOUR;
S.sync=function(){var s=S.s,n=S.now(),dt=(n-s.t)/1000;if(dt<0){s.t=n;day();return null;}if(dt<.05){if(!s.q)day();return null;}var away=dt>150,r=run(Math.min(dt,S.AWAY/1000),away);s.t=n;
s.jobs=s.jobs.filter(function(j){if(j.end>n)return true;s.mach.push({id:j.id||s.mid++,k:j.k,mk:1,hp:1,q:j.q||0,no:s.mach.filter(function(m){return m.k===j.k;}).length+1});s.n.built++;q('build',1);return false;});
var rep=dt/(S.repair());s.mach.forEach(function(m){if(m.hp<1&&!S.busy(m.id))m.hp=Math.min(1,m.hp+rep);});
s.deals=s.deals.filter(function(d){if(d.end>n)return true;if(d.g!=='mach'){var a=Math.floor(Math.min(d.n-d.done,s.res[d.g]));s.res[d.g]-=a;d.done+=a;}if(d.done>=d.n){paid(d);s.news={k:'sent',c:d.pay,who:d.who};return false;}var c=Math.round(d.pay*d.done/d.n*.5);if(c)earn(c);s.n.late++;s.rep=Math.max(0,s.rep-1);s.news={k:'late',c:c,who:d.who};return false;});
offers(n);day();
if(away&&dt>300){var o=s.away||{dt:0,got:{coal:0,ore:0,steel:0,parts:0},sold:0};o.dt+=dt;for(var g in o.got)o.got[g]+=r.got[g];o.sold+=r.sold;s.away=o;}
return r;};
S.busy=function(id){var r=S.s.tower.run;return!!r&&r.ids.indexOf(id)>=0;};
S.repair=function(){return 1500/(S.man('works')==='itai'?1+.6*S.mp('itai'):1);}; // seconds from empty to full
// ---- upgrades
S.locked=function(k){var t=S.total();return k==='works'&&S.s.lv.parts<3?'נפתח כשבית המלאכה ברמה 3':k==='port'&&S.s.lv.parts<1?'נפתח אחרי בית המלאכה':'';};
S.up=function(k){var s=S.s,c=S.cost(k);if(S.locked(k)||s.coins<c)return false;s.coins-=c;s.lv[k]++;s.n.up++;q('up',1);return true;};
// ---- the pour: every heat fills three moulds. the player stops the metal at a line. level 0 to 1
S.POUR=26000;
S.ready=function(){return S.s.left>0||S.now()>=S.s.heat;};
S.mold=function(){var s=S.s;if(!S.ready())return null;if(!(s.left>0))s.left=3;var w=S.man('steel')==='sima'?.21:.155,c=.6+.27*hash(s.n.pour*13+5);if(s.n.pour<1)c=.66;return{a:c-w/2,b:c+w/2,pa:c-w*.23,pb:c+w*.23,v:s.n.pour<3?.5:.6+.03*Math.min(5,s.streak)};};
S.pour=function(x){var s=S.s,z=S.mold();if(!z)return null;var r=x>=z.pa&&x<=z.pb?2:x>=z.a&&x<=z.b?1:0;s.streak=r===2?Math.min(9,s.streak+1):r?s.streak:0;var rs=S.rate('steel'),n=Math.max([3,9,16][r],rs*[2,7,14][r]);if(r===2)n*=1+.05*(s.streak-1);if(S.man('steel')==='sima')n*=1+.4*S.mp('sima');n=Math.round(n);var a=Math.min(n,Math.max(0,S.cap('steel')-s.res.steel));s.res.steel+=a;s.n.pour++;if(r===2)s.n.perfect++;s.left--;if(s.left<=0){s.left=0;s.heat=S.now()+S.POUR;}q('pour',1);if(r===2)q('perfect',1);return{r:r,b:z.b,n:Math.round(a),full:a<n};};
// ---- the steam hammer: four blows make a gear. r is 0 to 2 for each blow
S.FORGE=32000;S.canForge=function(){return S.s.lv.parts>0&&S.now()>=(S.s.fheat||0);};
S.forge=function(l){var s=S.s,m=l.reduce(function(a,x){return a+x;},0),pr=S.rate('parts'),n=Math.max(1+Math.floor(m/2.6),Math.round(pr*(2+m*3.5)*(m===8?1.15:1))),a=Math.min(n,Math.max(0,Math.floor(S.cap('parts')-s.res.parts)));s.res.parts+=a;s.n.forge++;if(m===8)s.n.forge4++;s.fheat=S.now()+S.FORGE;q('forge',1);return{n:a,full:a<n,m:m};};
// ---- a shipment loaded by hand. r is -1 (in the water) to 2 for each of four loads
S.SHIP=45000;S.canShip=function(){return S.s.lv.port>0&&S.now()>=(S.s.ship||0);};
S.shipN=function(g){return Math.floor(Math.min(S.s.res[g],Math.max(g==='steel'?40:8,S.cap(g)*.25)));};
S.shipK=function(l){return l.reduce(function(a,x){return a+(x===2?.08:x===1?.04:x<0?-.12:0);},1);};
S.shipIt=function(g,n,l){var s=S.s,k=S.shipK(l),c=S.sell(g,Math.min(n,s.res[g]),k);s.ship=S.now()+S.SHIP;s.n.ship++;q('ship',1);return{c:c,k:k};};
// ---- the crate on the crane
S.crateIn=function(){return S.s.n.crates<1?45000:150000+S.rnd()*150000;};
S.crate=function(){var s=S.s,x=S.rnd();s.n.crates++;s.crate=0;q('crate',1);if(x<.18&&s.n.crates>1){s.cores++;return{core:1};}var c=Math.round(S.inc()*(50+S.rnd()*50)+20);earn(c);return{c:c};};
// ---- foremen
S.hireable=function(m){return S.total()>=m.lv;};
S.hire=function(id){var s=S.s,m=S.MEN.filter(function(x){return x.id===id;})[0];if(s.men[id]||s.coins<m.cost||!S.hireable(m))return false;s.coins-=m.cost;s.men[id]={lv:1,at:null};return true;};
S.place=function(id,at){var o=at&&S.man(at);if(o)S.s.men[o].at=S.s.men[id].at;S.s.men[id].at=at;};
S.train=function(id){var l=S.s.men[id].lv;return l>=5?null:{coins:Math.round(S.MEN.filter(function(x){return x.id===id;})[0].cost*Math.pow(4,l)),cores:l*4};};
S.doTrain=function(id){var c=S.train(id),s=S.s;if(!c||s.coins<c.coins||s.cores<c.cores)return false;s.coins-=c.coins;s.cores-=c.cores;s.men[id].lv++;return true;};
// what this foreman does now, with numbers
S.talk=function(id){var p=S.s.men[id]?S.mp(id):1,P=function(x){return Math.round(x*100)+'%';};return{noa:'עוד '+P(.3*p)+' לקצב של כל קו',baruch:P(Math.min(.5,.22*p))+' פחות חומר בכבשן או בבית המלאכה',sima:'בכבשן: עוד '+P(.4*p)+' לכל יציקה ותחום רחב יותר',gidon:'עוד '+P(.6*p)+' לקו כשאתם לא כאן',dalia:'בנמל: עוד '+P(.12*p)+' לכל מכירה וחוזה',itai:'בהרכבה: בנייה ותיקון מהירים ב־'+P(.6*p)+', מכונות חזקות ב־'+P(.1*p)}[id];};
// ---- contracts
var WHO=['רכבת ההר','מספנת הצפון','תחנת הכוח הישנה','קבלני הגשרים','מפעל הפסים','נמל הגשם','בית היציקה הקטן','חברת המעליות','מוסכי הרציף','המגדלור הדרומי'];
S.slots=function(){return 1+(S.s.lv.port>=3?1:0)+(S.s.lv.port>=8?1:0);};
S.repk=function(){return 1+Math.min(.3,S.s.rep*.01);};
function offer(i){var s=S.s,f=S.flow(),kinds=['steel','steel'];if(s.lv.parts)kinds.push('parts','parts','parts');if(s.lv.works>=2&&s.n.built>1)kinds.push('mach');var k=kinds[Math.floor(S.rnd()*kinds.length)],D=[12,75,420][i%3],mul=[1.45,1.6,1.85][i%3],who=WHO[Math.floor(S.rnd()*WHO.length)],n,v;
if(k==='mach'){var open=S.MORDER.filter(function(m){return S.M[m].lv<=s.lv.works;}),m=open[Math.max(0,open.length-1-Math.floor(S.rnd()*2))];n=1;v=(S.M[m].steel*4+S.M[m].parts*21)*2.1;D=[45,120,420][i%3];return{id:s.mid++,g:'mach',m:m,n:1,done:0,mins:D,pay:Math.round(v*S.repk()/10)*10,cores:1+i%3,who:who,till:S.now()+(20+i*15)*MIN};}
var r=k==='steel'?Math.max(f.steel,f.made*.35):f.parts;n=Math.max(k==='steel'?20:3,r*D*60*(.3+S.rnd()*.25));var u=n>1000?50:n>100?10:n>20?5:1;n=Math.min(Math.round(n/u)*u,Math.max(5,Math.floor(S.cap(k)*.85/u)*u));v=n*S.GOODS[k][1]*mul;return{id:s.mid++,g:k,n:n,done:0,mins:D,pay:Math.max(20,Math.round(v*S.repk()/5)*5),cores:[0,1,3][i%3],who:who,till:S.now()+(20+i*15)*MIN};}
function offers(n){var s=S.s;if(!s.lv.port)return;for(var i=0;i<3;i++)if(!s.offers[i]||s.offers[i].till<n){s.offers[i]=offer(i);if(!s.n.deals&&!s.deals.length&&i===0)s.offers[0]=Object.assign(s.offers[0],{g:'steel',n:40,pay:320,cores:1,mins:15,who:'רכבת ההר',till:n+HOUR});}}
S.reroll=function(){var s=S.s,n=S.now();if(n<s.offT)return false;s.offT=n+10*MIN;for(var i=0;i<3;i++)s.offers[i]=offer(i);return true;};
S.take=function(i){var s=S.s,o=s.offers[i];if(!o||s.deals.length>=S.slots())return false;o.end=S.now()+o.mins*MIN;s.deals.push(o);s.offers[i]=offer(i);return true;};
S.give=function(id,mid,k){var s=S.s,d=s.deals.filter(function(x){return x.id===id;})[0];if(!d)return null;var a;if(d.g==='mach'){var j=-1;s.mach.forEach(function(m,x){if(m.k===d.m&&!S.busy(m.id)&&(mid?m.id===mid:true)&&(j<0||m.mk<s.mach[j].mk))j=x;});if(j<0)return{a:0};s.mach.splice(j,1);a=1;}else{a=Math.floor(Math.min(d.n-d.done,s.res[d.g]));s.res[d.g]-=a;}d.done+=a;if(d.done>=d.n){if(k){d.pay=Math.round(d.pay*k);s.n.ship++;s.ship=S.now()+S.SHIP;q('ship',1);}var c=paid(d);s.deals.splice(s.deals.indexOf(d),1);return{a:a,c:c,cores:d.cores};}return{a:a};};
function paid(d){var s=S.s,c=Math.round(d.pay*S.sellk());earn(c);s.cores+=d.cores;s.n.deals++;s.rep++;q('deal',1);return c;}
// ---- machines
S.garage=function(){return 3+Math.min(6,Math.floor(S.s.lv.works/2));};
S.queue=function(){return 1+(S.s.lv.works>=5?1:0)+(S.s.lv.works>=10?1:0);};
S.secs=function(k){return S.s.n.built+S.s.jobs.length===0?12:Math.round(S.M[k].sec/(1+.06*(S.s.lv.works-1))/(S.man('works')==='itai'?1+.6*S.mp('itai'):1));};
S.canBuild=function(k){var s=S.s,m=S.M[k];return m.lv>s.lv.works?'נפתח באולם ברמה '+m.lv:s.jobs.length>=S.queue()?'האולם עסוק':s.mach.length+s.jobs.length>=S.garage()?'אין מקום במוסך':s.res.steel<m.steel||s.res.parts<m.parts?'חסר חומר':'';};
S.build=function(k){if(S.canBuild(k))return false;var s=S.s,m=S.M[k];s.res.steel-=m.steel;s.res.parts-=m.parts;var last=s.jobs.length?s.jobs[s.jobs.length-1].end:0;var id=s.mid++;s.jobs.push({id:id,k:k,q:0,at:S.now(),end:S.now()+S.secs(k)*1000});return id;};
// one part fitted by hand. a good hand saves time and makes a stronger machine for good
S.fit=function(id,r){var s=S.s,j=s.jobs.filter(function(x){return x.id===id;})[0],m=j||mach(id);if(!m)return;m.q=(m.q||0)+r;if(j&&r)j.end-=(j.end-j.at)*(r===2?.16:.08);};
// closing leaks by hand
S.WELD=60000;S.canWeld=function(m){return m.hp<.995&&!S.busy(m.id)&&S.now()>=(S.s.weld||0);};
S.leak=function(m,ok){if(ok)m.hp=Math.min(1,m.hp+.11);};S.welded=function(){S.s.weld=S.now()+S.WELD;S.s.n.weld++;};
S.mstat=function(m){var b=S.M[m.k],f=Math.pow(1.24,m.mk-1)*(S.man('works')==='itai'?1+.1*S.mp('itai'):1)*(1+.0125*(m.q||0));return{hp:Math.round(b.hp*f),atk:Math.round(b.atk*f)};};
S.mcost=function(m){var b=S.M[m.k],f=Math.pow(2.05,m.mk-1);return m.mk>=15?null:{coins:Math.round((b.steel*4+b.parts*21)*.7*f/10)*10,parts:Math.round(b.parts*.6*f),cores:Math.ceil(m.mk*.7)};};
S.mup=function(m){var c=S.mcost(m),s=S.s;if(!c||s.coins<c.coins||s.res.parts<c.parts||s.cores<c.cores)return false;s.coins-=c.coins;s.res.parts-=c.parts;s.cores-=c.cores;m.mk++;return true;};
S.fixCost=function(m){return Math.max(1,Math.ceil((1-m.hp)*S.M[m.k].parts*.4*Math.pow(1.5,m.mk-1)));};
S.fix=function(m){var c=S.fixCost(m);if(m.hp>=1||S.s.res.parts<c)return false;S.s.res.parts-=c;m.hp=1;return true;};
S.scrap=function(m){var b=S.M[m.k];S.s.mach.splice(S.s.mach.indexOf(m),1);S.s.res.parts=Math.min(S.cap('parts'),S.s.res.parts+Math.round(b.parts*.4));};
S.power=function(l){return l.reduce(function(a,m){var x=S.mstat(m);return a+Math.sqrt(x.hp*m.hp*x.atk);},0);};
// ---- the tower
S.fscale=function(f){var g=Math.min(f,10);return Math.pow(1.34,g-1)*Math.pow(1.15,Math.max(0,g-5))*Math.pow(1.15,Math.max(0,f-10))*Math.pow(1.7,S.s.city-1);};
S.foes=function(f){var k=S.fscale(f),a=Math.pow(k,.88);return S.FLOORS[f-1].map(function(g,i){var b=S.G[g];return{g:g,side:1,i:i,n:b.n,boss:b.boss||'',max:Math.round(b.hp*k),hp:Math.round(b.hp*k),atk:b.atk*a,sp:b.sp,ar:b.ar,ch:0};});};
S.loot=function(f){return{coins:Math.round((60+S.inc()*(26+f*9))*(f===15?4:f===10?3:f===5?2:1)),cores:f<=S.s.tower.best?(f===15?5:f===10?3:f===5||f>10?1:0):(f===15?25:f===10?12:f===5?5:1+Math.floor(f/3))};};
// ---- the tool box: bought for coins, two kinds go along, each use takes one
S.TOOL={charge:{n:'מטען שבירה',i:1,k:26,t:'פוגע באויב אחד ומוריד לו את השריון לשני סיבובים'},net:{n:'רשת ברזל',i:2,k:24,t:'אויב אחד תקוע שני סיבובים. בוס רק נחלש'},tank:{n:'מיכל קיטור',i:3,k:16,t:'חמש נקודות קיטור מיד'},kit:{n:'ערכת תיקון',i:4,k:34,t:'מחזירה לקרב מכונה שנפלה, או מתקנת את החלשה ביותר'},plate:{n:'לוח מגן',i:5,k:22,t:'שני סיבובים של כמעט חצי מהנזק'},spring:{n:'קפיץ מתוח',i:6,k:30,t:'בסיבוב הבא כל מכונה מכה פעמיים'}};
S.TMAX=5;S.tools=function(){var s=S.s;if(!s.tl)s.tl={have:{},on:[]};return s.tl;};S.toolsOpen=function(){return S.s.tower.best>=3;};
S.toolCost=function(k){return Math.round((50+S.inc()*S.TOOL[k].k)/10)*10;};
S.toolBuy=function(k){var t=S.tools(),c=S.toolCost(k),s=S.s;if(!S.toolsOpen()||s.coins<c||(t.have[k]||0)>=S.TMAX)return false;s.coins-=c;t.have[k]=(t.have[k]||0)+1;if(t.on.indexOf(k)<0&&t.on.length<2)t.on.push(k);return true;};
S.toolPick=function(k){var o=S.tools().on,i=o.indexOf(k);if(i>=0)o.splice(i,1);else{if(o.length>1)o.shift();o.push(k);}};
S.startRun=function(ids,from){var s=S.s,sq=ids.map(function(id){return s.mach.filter(function(m){return m.id===id;})[0];}).filter(Boolean);if(!sq.length)return null;s.tower.run={f:from||1,ids:ids,coins:0,cores:0,b:{},won:0};return s.tower.run;};
S.boosts=function(){var s=S.s,run=s.tower.run,dead=run.ids.some(function(id){var m=mach(id);return m&&m.hp<=0;}),l=Object.keys(S.BOOST).filter(function(k){return k!=='rev'||dead;}),o=[];while(o.length<3){var k=l.splice(Math.floor(S.rnd()*l.length),1)[0];o.push(k);}if(dead&&o.indexOf('rev')<0)o[2]='rev';return o;};
function mach(id){return S.s.mach.filter(function(m){return m.id===id;})[0];}S.mach=mach;
S.boost=function(k){var r=S.s.tower.run;if(k==='fix')r.ids.forEach(function(id){var m=mach(id);if(m&&m.hp>0)m.hp=Math.min(1,m.hp+.35);});else if(k==='rev'){for(var i=0;i<r.ids.length;i++){var m=mach(r.ids[i]);if(m&&m.hp<=0){m.hp=.5;break;}}}else r.b[k]=(r.b[k]||0)+1;r.f++;r.pick=false;};
S.winFloor=function(){var s=S.s,r=s.tower.run,l=S.loot(r.f),k=1+.25*(r.b.loot||0);l.coins=Math.round(l.coins*k);r.coins+=l.coins;r.cores+=l.cores;r.won++;s.n.floors++;q('floor',1);l.first=r.f>s.tower.best;r.pick=true;if(l.first)s.tower.best=r.f;return l;};
S.endRun=function(lost){var s=S.s,r=s.tower.run;if(!r)return null;var k=lost?.5:1,o={coins:Math.round(r.coins*k),cores:lost?Math.ceil(r.cores*.5):r.cores,won:r.won};earn(o.coins);s.cores+=o.cores;s.tower.run=null;s.mach.forEach(function(m){if(m.hp<0)m.hp=0;});return o;};
// one fight. F.round(cmd) plays one round and returns what happened, in order
S.fight=function(run){var F={r:1,steam:S.STEAM.start,over:0,focus:-1,foes:S.foes(run.f)},b=run.b||{},rnd=S.rnd;
F.us=run.ids.map(function(id,i){var m=mach(id),x=m&&S.mstat(m);return m&&{id:id,k:m.k,side:0,i:i,n:S.M[m.k].n,mk:m.mk,max:x.hp,hp:Math.round(x.hp*m.hp),atk:x.atk*(1+.18*(b.atk||0)),sp:S.M[m.k].sp,ar:m.k==='anvil'?45:12,cnt:0};}).filter(Boolean);
function live(l){return l.filter(function(u){return u.hp>0;});}
function foe(g,i){var k=S.fscale(run.f),b=S.G[g];return{g:g,side:1,i:i,n:b.n,boss:b.boss||'',max:Math.round(b.hp*k),hp:Math.round(b.hp*k),atk:b.atk*Math.pow(k,.88),sp:b.sp,ar:b.ar,ch:0};}
// who winds up a heavy blow in the coming round. bosses do it more often when hurt
function plan(){F.foes.forEach(function(e){var ev=e.boss&&e.hp<e.max*.5?2:3;if(e.g==='heart')ev=3;e.stun=0;e.open=0;e.ch=e.hp>0&&(e.g==='hound'?0:(F.r+e.i)%ev===0)?1:0;e.dig=e.g==='mole'&&e.hp>0&&F.r%2===0?1:0;if(e.dig)e.ch=0;if(e.net>0&&e.hp>0){e.net--;e.dig=0;if(e.boss)e.stun=2;else{e.stun=1;e.ch=0;}}});}
plan();
F.can=function(c){return!F.over&&F.steam>=S.STEAM[c];};
F.stopAt=function(){var l=live(F.foes),f=F.foes[F.focus];return f&&f.hp>0?f:l.filter(function(e){return e.ch&&!e.boss;})[0]||l.filter(function(e){return e.ch;})[0]||l.slice().sort(function(a,b){return b.atk-a.atk;})[0];};
var hit=1,wall=1,line=[],cur=null;
// a round in small steps, so that the screen can play it and the player can act inside it
F.begin=function(cmd){var ev=[];hit=1;wall=1;line=[];if(F.over)return ev;if(cmd&&F.can(cmd)){F.steam-=S.STEAM[cmd];ev.push({t:'cmd',c:cmd});if(cmd==='hit')hit=1.65;if(cmd==='wall')wall=.35;if(cmd==='hit')F.hot=1;if(cmd==='stop'){var e=F.stopAt();if(e){if(e.g==='heart'&&e.ch){e.ch=0;e.open=1;e.stun=1;}else if(e.boss)e.stun=2;else{e.stun=1;e.ch=0;}ev.push({t:'stop',u:e});}}if(cmd==='weld')live(F.us).forEach(function(u){u.burn=0;var h=Math.min(u.max-u.hp,Math.round(u.max*.26));u.hp+=h;ev.push({t:'heal',u:u,n:h,hp:u.hp});});}
line=live(F.us).concat(live(F.foes)).sort(function(x,y){return y.sp-x.sp||x.side-y.side;});if(F.spr){var l2=[];line.forEach(function(u){l2.push(u);if(!u.side)l2.push(u);});line=l2;}return ev;};
// a tool works at once and does not take the round
F.tool=function(k){var t=S.tools(),ev=[{t:'tool',k:k}],L=live(F.foes),e;if(F.over||F.tl||!(t.have[k]>0))return null;
if(k==='charge'||k==='net'){e=F.foes[F.focus];if(!e||e.hp<=0)e=L.slice().sort(function(a,c){return(c.boss?1:0)-(a.boss?1:0)||c.ar-a.ar;})[0];ev[0].u=e;}
if(k==='charge'){e.crk=2;var n=Math.min(e.hp-1,Math.round(e.max*(e.boss?.07:.16)));e.hp-=n;ev[0].n=n;ev[0].hp=e.hp;}
if(k==='net'){e.dig=0;if(e.boss){e.stun=2;e.net=1;}else{e.stun=1;e.ch=0;e.net=1;}}
if(k==='tank')F.steam=Math.min(S.STEAM.max,F.steam+5);
if(k==='kit'){var d=F.us.filter(function(u){return u.hp<=0;})[0];if(d){d.hp=Math.round(d.max*.4);d.burn=0;ev[0].up=1;}else{d=live(F.us).sort(function(x,y){return x.hp/x.max-y.hp/y.max;})[0];if(d.hp>=d.max)return null;d.hp=Math.min(d.max,d.hp+Math.round(d.max*.45));}ev[0].u=d;ev[0].hp=d.hp;}
if(k==='plate')F.pl=2;if(k==='spring')F.spr=1;t.have[k]--;F.tl=1;S.s.n.tool=(S.s.n.tool||0)+1;return ev;};
function dmg(a,d,k,pierce){var x=a.atk*(.88+rnd()*.24)*k,cr=rnd()<.08,ar=d.g==='vboss'&&d.ch||d.crk>0||d.open?0:d.ar;if(cr)x*=1.6;if(!pierce)x*=100/(100+ar);if(d.side===0)x*=wall*Math.pow(.86,b.arm||0);else x*=hit*(d.dig?.25:1);if(d.side===0&&F.pl>0)x*=.55;if(d.side===1&&F.spr)x*=.8;x=Math.max(1,Math.round(x));d.hp=Math.max(0,d.hp-x);return{d:d,n:x,cr:cr,hp:d.hp,dead:d.hp<=0};}
// the next one to act and whom it goes for. null when the round is done
F.peek=function(){while(line.length&&!F.over){var u=line[0];if(u.hp<=0||u.stun===1){line.shift();continue;}var l=live(u.side?F.us:F.foes);if(!l.length)return null;var all=u.side?u.g==='spider'||((u.g==='king'||u.g==='heart')&&u.ch):u.k==='mortar',tg;
if(!u.side)tg=l.filter(function(x){return x.g==='magnet'&&x.stun!==1;})[0]||(F.foes[F.focus]&&F.foes[F.focus].hp>0?F.foes[F.focus]:l.reduce(function(a,x){return(a.dig?1:0)-(x.dig?1:0)>0?x:(x.dig?1:0)-(a.dig?1:0)>0?a:x.hp<a.hp?x:a;}));else{var tank=l.filter(function(x){return x.k==='anvil';})[0];tg=tank&&rnd()<.7?tank:l[Math.floor(rnd()*l.length)];}
return cur={u:u,h:all?l:[tg],big:u.side?u.ch:(u.k==='hammer'&&(u.cnt+1)%3===0)||hit>1};}return null;};
// the blow itself. mod multiplies the damage (the player's timing)
F.act=function(mod){var ev=[],c=cur,h=[];if(!c)return ev;line.shift();cur=null;mod=mod||1;var u=c.u;
if(u.side===0){u.cnt++;c.h.forEach(function(e){h.push(dmg(u,e,mod*(u.k==='mortar'?.85:u.k==='hammer'&&u.cnt%3===0?2:u.k==='loco'?1+.16*(u.cnt-1):1),u.k==='drill'));});ev.push({t:'atk',u:u,h:h,big:c.big});
if(u.k==='fixer'){var w=live(F.us).sort(function(x,y){return x.hp/x.max-y.hp/y.max;})[0],n=Math.min(w.max-w.hp,Math.round(u.max*.17));if(n>0){w.hp+=n;ev.push({t:'heal',u:w,by:u,n:n,hp:w.hp});}}}
else{var k=(u.ch?2.1:1)*(u.stun===2?.5:1)*mod;c.h.forEach(function(e){h.push(dmg(u,e,(u.g==='king'||u.g==='heart')&&u.ch?.62*k:u.g==='hound'?.65*k:k));if(u.g==='hound'&&e.hp>0)h.push(dmg(u,e,.65*k));if(u.g==='torch'&&e.hp>0)e.burn=2;});ev.push({t:'atk',u:u,h:h,big:u.ch});if(u.g==='eye'&&F.steam>0){F.steam--;ev.push({t:'drain',u:u});}}
if(!live(F.foes).length)F.over=1;else if(!live(F.us).length)F.over=2;return ev;};
F.end=function(){var ev=[];F.us.forEach(function(u){var m=mach(u.id);if(m)m.hp=u.hp/u.max;});if(F.done)return ev;
var K=F.foes[0];if(!F.over&&K&&K.g==='king'&&K.hp>0&&(F.call||0)<2&&K.hp<K.max*(F.call?.3:.62)&&live(F.foes).length<3){F.call=(F.call||0)+1;var e=foe('hound',F.foes.length);F.foes.push(e);ev.push({t:'call',u:K,e:e});}
if(!F.over){F.us.forEach(function(u){if(u.hp>0&&u.burn>0){u.burn--;var n=Math.min(u.hp-1,Math.round(u.max*.06));if(n>0){u.hp-=n;ev.push({t:'burn',u:u,n:n,hp:u.hp});}}});if(K&&K.g==='heart'&&K.hp>0&&K.hp<K.max*.5&&!F.hot){var hn=Math.round(K.max*.03);K.hp+=hn;ev.push({t:'heal',u:K,n:hn,hp:K.hp});}F.foes.forEach(function(e){if(e.crk>0)e.crk--;});}F.hot=0;F.tl=0;F.spr=0;if(F.pl>0)F.pl--;F.us.forEach(function(u){var m=mach(u.id);if(m)m.hp=u.hp/u.max;});
F.r++;F.steam=Math.min(S.STEAM.max,F.steam+S.STEAM.gain+(b.stm||0));plan();if(!F.over&&F.r>40)F.over=2;if(F.over){F.done=1;S.s.n.fights++;}return ev;};
F.round=function(cmd,ma,md){var ev=F.begin(cmd),c;while((c=F.peek()))ev=ev.concat(F.act(c.u.side?md:ma));return ev.concat(F.end());};
return F;};
// a simple commander, for the odds line and for the balance run
S.autoCmd=function(F){var open=F.foes.some(function(e){return e.hp>0&&e.g==='vboss'&&e.ch;}),heavy=F.foes.some(function(e){return e.hp>0&&e.ch;}),hrt=F.foes[0].g==='heart'&&F.foes[0].ch,low=F.us.reduce(function(a,u){return a+Math.max(0,u.hp);},0)/F.us.reduce(function(a,u){return a+u.max;},0);return hrt&&F.can('stop')?'stop':open&&F.steam>=7?'hit':low<.5&&F.can('weld')?'weld':heavy&&F.can('wall')?'wall':F.steam>=7?'hit':null;};
S.odds=function(ids,f,N){var s=S.s,keep=s.mach.map(function(m){return m.hp;}),fg=s.n.fights,w=0;N=N||60;for(var i=0;i<N;i++){s.mach.forEach(function(m,j){m.hp=keep[j];});var F=S.fight({f:f,ids:ids,b:s.tower.run?s.tower.run.b:{}});while(!F.over)F.round(null);if(F.over===1)w++;}s.mach.forEach(function(m,j){m.hp=keep[j];});s.n.fights=fg;return Math.round(w/N*100);};
// ---- goals of the day
S.QT={pour:['למלא 12 תבניות',12],perfect:['חמש יציקות מדויקות',5],up:['לשדרג 5 פעמים',5],sell:['למכור סחורה בשווי ',0],deal:['להשלים חוזה',1],floor:['לנצח בשלוש קומות במגדל',3],crate:['לתפוס 2 ארגזים מהמנוף',2],build:['לבנות מכונה',1],forge:['לחשל 3 גלגלי שיניים',3],ship:['להעמיס 2 משלוחים ביד',2]};
function day(){var s=S.s,d=W.ilToday(new Date(S.now())).key;if(s.q&&s.q.d===d)return;var l=['pour','up','sell','crate','perfect'];if(s.lv.parts)l.push('forge');if(s.lv.port)l.push('deal','ship');if(s.mach.length)l.push('floor','build');var r=W.dailyRnd('steel'),p=[];while(p.length<3)p.push(l.splice(Math.floor(r()*l.length),1)[0]);var inc=S.inc();if(s.q)s.n.days++;s.q={d:d,p:p,c:{},got:{},all:false,sell:Math.max(300,Math.round(inc*900/100)*100),pay:Math.max(150,Math.round(inc*420/10)*10)};}
function q(k,n){var s=S.s;if(s.q)s.q.c[k]=(s.q.c[k]||0)+n;}
S.goals=function(){var Q=S.s.q;return Q?Q.p.map(function(k){var n=k==='sell'?Q.sell:S.QT[k][1],c=Math.min(n,Q.c[k]||0);return{k:k,t:k==='sell'?S.QT.sell[0]+S.fmt(n):S.QT[k][0],n:n,c:c,done:c>=n,got:!!Q.got[k]};}):[];};
S.claim=function(k){var Q=S.s.q,g=S.goals().filter(function(x){return x.k===k;})[0];if(!g||!g.done||g.got)return null;Q.got[k]=1;earn(Q.pay);S.s.cores++;var all=S.goals().every(function(x){return x.got;});if(all&&!Q.all){Q.all=true;S.s.cores+=3;}return{c:Q.pay,all:all};};
// ---- achievements
S.ACH=[['a1','יציקה ראשונה','לצקת פעם אחת',function(s){return s.n.pour>=1;},1],['a2','יד בטוחה','20 יציקות מדויקות',function(s){return s.n.perfect>=20;},2],['a3','רצף לוהט','חמש יציקות מדויקות ברצף',function(s){return s.streak>=5;},3],['a4','קיטור בצינורות','כבשן ברמה 5',function(s){return s.lv.steel>=5;},1],['a5','לב העיר','כבשן ברמה 15',function(s){return s.lv.steel>=15;},3],['a6','שמש של פלדה','כבשן ברמה 30',function(s){return s.lv.steel>=30;},6],['a7','מילה זו מילה','להשלים 5 חוזים',function(s){return s.n.deals>=5;},2],['a8','שותפים ותיקים','להשלים 30 חוזים',function(s){return s.n.deals>=30;},5],['a9','מכונה ראשונה','לבנות מכונה',function(s){return s.n.built>=1;},1],['a10','מוסך מלא','שש מכונות במוסך',function(s){return s.mach.length>=6;},4],['a11','מעבר לשער','לנצח בקומה 1',function(s){return s.tower.best>=1;},1],['a12','הכספת נפרצה','לנצח בקומה 5',function(s){return s.tower.best>=5;},4],['a13','ראש המגדל','לנצח בקומה 10',function(s){return s.tower.best>=10;},10],['a13b','הלב כבה','לנצח בקומה 15',function(s){return s.tower.best>=15;},20],['a13c','ארגז הכלים','להשתמש ב־20 כלים בקרב',function(s){return(s.n.tool||0)>=20;},4],['a14','צוות מלא','להעסיק את כל ששת האחראים',function(s){return Object.keys(s.men).length>=6;},5],['a15','עין על המנוף','לתפוס 15 ארגזים',function(s){return s.n.crates>=15;},3],['a16','מיליון ראשון','להרוויח מיליון מטבעות בעיר אחת',function(s){return s.n.earned>=1e6;},4],['a17','מטרופולין','עיר ברמה 150',function(s){return S.total()>=150;},6],['a19','ארבע מתוך ארבע','לחשל גלגל שיניים בארבע מכות מדויקות',function(s){return s.n.forge4>=1;},2],['a20','יד על המנוף','להעמיס 10 משלוחים ביד',function(s){return s.n.ship>=10;},3],['a21','תזמון של שען','100 לחיצות מדויקות בקרב',function(s){return s.n.tap>=100;},4],['a18','מייסדים','לייסד עיר חדשה',function(s){return s.city>=2;},10]];
S.newAch=function(){var s=S.s,o=[];S.ACH.forEach(function(a){if(!s.ach[a[0]]&&a[3](s)){s.ach[a[0]]=S.now();s.cores+=a[4];o.push(a);}});return o;};
// ---- the path: one clear next step. [text, where, what to light up, test, coins, cores]
S.STEPS=[
['הכבשן חם. נכנסים אליו, מחזיקים כדי לצקת, ועוזבים כשהפלדה מגיעה לקו','steel/','#pour',function(s){return s.n.pour>=1;},20,0],
['מכרו את הפלדה שיצקתם','steel/','#sell-steel',function(s){return s.n.soldSteel>=1;},20,0],
['שדרגו את כבשן הפלדה לרמה 2','steel/','#b-steel',function(s){return s.lv.steel>=2;},30,0],
['כבשן רעב צריך פחם ועפרה. שדרגו את שניהם לרמה 2','steel/','#b-coal',function(s){return s.lv.coal>=2&&s.lv.ore>=2;},60,0],
['פתחו את בית המלאכה. חלק אחד שווה יותר מחמש יחידות פלדה','steel/','#b-parts',function(s){return s.lv.parts>=1;},120,0],
['היכנסו לבית המלאכה וחשלו גלגל שיניים בפטיש הקיטור','steel/','#forge',function(s){return s.n.forge>=1;},80,0],
['פתחו את הנמל, ושם מחכה החוזה הראשון','steel/','#b-port',function(s){return s.lv.port>=1;},60,0],
['בנמל: קבלו את החוזה של רכבת ההר ומסרו 40 פלדה','steel/market/','#offers',function(s){return s.n.deals>=1;},100,1],
['העמיסו משלוח אחד ביד על האונייה, והוא יימכר ביוקר','steel/market/','#load',function(s){return s.n.ship>=1;},120,0],
['העלו את בית המלאכה לרמה 3','steel/','#b-parts',function(s){return s.lv.parts>=3;},120,0],
['פתחו את אולם ההרכבה','steel/','#b-works',function(s){return s.lv.works>=1;},100,0],
['בנו את המכונה הראשונה, פטיש. כל חלק מורידים מהמנוף ביד','steel/workshop/','#make',function(s){return s.n.built>=1;},100,1],
['שלחו את הפטיש לקומה הראשונה במגדל','steel/raid/','#go',function(s){return s.tower.best>=1;},200,2],
['העסיקו את נועה והציבו אותה בכבשן','steel/','#men',function(s){return s.men.noa&&s.men.noa.at;},150,0],
['כבשן ברמה 5. בכל רמה חמישית הקצב קופץ והבניין גדל','steel/','#b-steel',function(s){return s.lv.steel>=5;},300,1],
['הגדילו את המחסנים לרמה 4, שהעיר תעבוד גם כשאתם לא כאן','steel/','#b-store',function(s){return s.lv.store>=4;},300,0],
['בנו מכונה שנייה: סדן, ששומר על האחרות','steel/workshop/','#make',function(s){return s.mach.concat(s.jobs).some(function(m){return m.k==='anvil';})||s.lv.works>=5;},400,1],
['נצחו בקומה 3 במגדל','steel/raid/','#go',function(s){return s.tower.best>=3;},800,3],
['נמל ברמה 3: שני חוזים במקביל ומכירה לבד','steel/','#b-port',function(s){return s.lv.port>=3;},1200,1],
['שדרגו מכונה לדגם 3','steel/workshop/','#garage',function(s){return s.mach.some(function(m){return m.mk>=3;});},1500,2],
['פרצו את הכספת בקומה 5','steel/raid/','#go',function(s){return s.tower.best>=5;},4000,5],
['כבשן ברמה 15, הבניין בגודל מלא','steel/','#b-steel',function(s){return s.lv.steel>=15;},8000,3],
['העסיקו ארבעה אחראים','steel/','#men',function(s){return Object.keys(s.men).length>=4;},20000,4],
['נצחו בקומה 8','steel/raid/','#go',function(s){return s.tower.best>=8;},60000,8],
['הגיעו לראש המגדל','steel/raid/','#go',function(s){return s.tower.best>=10;},200000,12],
['רדו במעלית אל מתחת למגדל ונצחו בקומה 11','steel/raid/','#go',function(s){return s.tower.best>=11;},300000,8],
['כבו את הלב העתיק בקומה 15','steel/raid/','#go',function(s){return s.tower.best>=15;},900000,20],
['העיר הזאת מוכנה. אפשר לייסד עיר חדשה עם יתרון שנשאר תמיד','steel/','#found',function(s){return s.city>=2;},0,10]];
S.step=function(){return S.STEPS[S.s.step]||null;};
S.next=function(){var x=S.step();if(!x||!x[3](S.s))return null;S.s.step++;S.s.coins+=x[4];S.s.cores+=x[5];return x;};
// ---- a new city
S.canFound=function(){return S.s.tower.best>=10;};
S.gain=function(){return 1+Math.floor(Math.max(0,Math.log(S.s.n.earned/2e6)/Math.log(6)))+(S.s.lv.steel>=40?1:0);};
S.found=function(){if(!S.canFound())return false;var o=S.s,g=S.gain(),n=fresh();n.legacy=o.legacy+Math.max(1,g);n.city=o.city+1;n.men=o.men;for(var k in n.men)n.men[k].at=null;n.ach=o.ach;n.cores=o.cores;n.q=o.q;n.auto=o.auto;n.snd=o.snd;n.coins=500*n.city;n.step=13;n.n.pour=o.n.pour;n.n.perfect=o.n.perfect;n.n.crates=o.n.crates;n.n.deals=o.n.deals;n.n.days=o.n.days;n.n.built=o.n.built;n.stepCity=1;S.s=n;return true;};
// ---- words
S.fmt=function(n){n=Math.floor(n);return n<10000?n.toLocaleString('en'):n<1e6?(n/1e3).toFixed(n<1e5?1:0).replace('.0','')+'K':n<1e9?(n/1e6).toFixed(n<1e7?2:1).replace(/\.?0+$/,'')+'M':(n/1e9).toFixed(2)+'B';};
S.time=function(x){x=Math.max(0,Math.ceil(x));if(x<60)return x===1?'שנייה':x+' שניות';var m=Math.floor(x/60);if(m<60)return m+':'+('0'+x%60).slice(-2)+' דק\'';var h=Math.floor(m/60);m%=60;return h+':'+('0'+m).slice(-2)+' שעות';};
if(W.store){S.load();}
})();
