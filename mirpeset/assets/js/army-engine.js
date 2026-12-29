// "Rock and fire": all the rules of the game, without any screen code. Works in the browser and in node (balance simulation).
// Time is always given from outside in ms, so the same code runs the visit, the hours away and the simulation.
(function(root){
var H=36e5,M=6e4,DAY=864e5,DAYS=14;
var RES=['wood','stone','food','gold'],RN={wood:'עץ',stone:'אבן',food:'מזון',gold:'זהב'};
// four kinds. beats: strong against. 4 is for walls
var U={1:{n:'נושאי רומח',one:'נושא רומח',a:10,h:32,beats:3,cost:{wood:40,food:45,gold:5},t:'הרומח הארוך עוצר מגן'},
2:{n:'קשתות',one:'קשתת',a:12,h:24,beats:1,cost:{wood:55,food:30,gold:15},t:'פוגעות ברומחים מרחוק'},
3:{n:'נושאי מגן',one:'נושא מגן',a:8,h:46,beats:2,cost:{stone:50,food:35,gold:20},t:'החצים נתקעים במגן'},
4:{n:'פורצי חומה',one:'פורץ חומה',a:7,h:34,beats:0,cost:{wood:30,stone:45,food:35},t:'מפילים חומה. בהגנה מתקנים אותה'}};
// buildings. c: first price, need: level of the main tent that opens it
var B={hq:{n:'אוהל המפקד',c:{wood:120,stone:110},f:2.02,time:1.6,x:'קובע עד איזו רמה אפשר לבנות. מביא 2 עובדים'},
wood:{n:'חורשת השיטה',r:'wood',c:{wood:40,stone:45},x:'יותר עץ לכל עובד ומקום לעוד 2'},
stone:{n:'המחצבה',r:'stone',c:{wood:60,food:30},x:'יותר אבן לכל עובד ומקום לעוד 2'},
food:{n:'הטרסות',r:'food',c:{wood:45,stone:40},x:'יותר מזון לכל עובד ומקום לעוד 2'},
gold:{n:'מכרה הזהב',r:'gold',c:{wood:65,stone:55},x:'יותר זהב לכל עובד ומקום לעוד 2'},
store:{n:'המחסן בסלע',c:{wood:70,stone:60},x:'יותר מקום למשאבים, וחלק גדול יותר מוסתר מתוקפים'},
train:{n:'מגרש האימונים',c:{wood:80,stone:50,food:30},x:'צבא גדול יותר ואימון מהיר יותר'},
wall:{n:'החומה',c:{wood:50,stone:80},x:'מגנה על הלוחמים במחנה כשתוקפים אתכם'},
homes:{n:'אוהלי העובדים',need:2,c:{wood:90,food:80},x:'מביא 3 עובדים בכל רמה'},
tower:{n:'מגדל התצפית',need:2,c:{wood:90,stone:60},x:'סיור מהיר ומדויק יותר. מספר מי בדרך אליכם'},
lab:{n:'בית המלאכה',need:2,c:{wood:80,stone:80,gold:40},x:'פותח מחקרים חדשים'},
heal:{n:'אוהל המרפא',need:3,c:{wood:100,food:90,gold:40},x:'יותר פצועים חוזרים לשורות אחרי קרב'}};
var BK=Object.keys(B),MAXL=10;
var LAB={tools:{n:'כלי נחושת',x:'כל העובדים מביאים 15% יותר',lv:1,p:[],b:0,k:0},carts:{n:'עגלות ומשקלות',x:'מחסן גדול ב-25%, ושלל גדול ב-20%',lv:2,p:['tools'],b:0,k:1},shifts:{n:'סדר עבודה',x:'בנייה מהירה ב-20%',lv:4,p:['carts'],b:0,k:2},
blades:{n:'להבים מושחזים',x:'התקפה חזקה ב-10%',lv:1,p:[],b:1,k:0},armor:{n:'שריון שכבות',x:'10% יותר חיים לכל לוחם',lv:3,p:['blades'],b:1,k:1},drums:{n:'תופי אימון',x:'אימון מהיר ב-25%',lv:4,p:['armor'],b:1,k:2},
trails:{n:'שבילי סתר',x:'סיור מדויק לגמרי, ובחצי הזמן',lv:2,p:[],b:2,k:0},mortar:{n:'טיט ואבן',x:'חומה חזקה ב-25%',lv:3,p:['trails'],b:2,k:1},herbs:{n:'צמחי מרפא',x:'עוד 15% מהנפגעים חוזרים',lv:5,p:['mortar'],b:2,k:2},
flame:{n:'אש הסלע',x:'התקפה חזקה ב-10%, והעובדים מביאים 10% יותר',lv:6,p:['shifts','drums','herbs'],b:3,k:3}};
var LK=Object.keys(LAB);
// rivals. n0: soldiers on day 0, up: growth, mix of kinds 1..4, w: wall, ag: how much they like to attack
var RIV=[{n:'גדי',camp:'מחנה הבאר',x:'רועה חולם. אף פעם לא תוקף ראשון',pos:[18,79],pic:1,up1:1,n0:7,up:.4,mix:[1,0,6,0],w:0,ag:0,dist:1,rich:'food',say:'חבל. בדיוק הכנתי תה.'},
{n:'שירז',camp:'מחנה השיירה',x:'סוחרת חדה. הרבה זהב, מעט חומה',pos:[46.5,56.5],pic:2,n0:13,up:.42,mix:[2,6,2,0],w:1,ag:1,dist:2,rich:'gold',say:'את המחיר הזה עוד נחזיר.'},
{n:'ארז',camp:'מחנה המצוק',x:'ארך רומח וגאה. חייליו בנויים כמוהו',pos:[70,75.5],pic:5,n0:19,up:.44,mix:[7,2,1,0],w:1,ag:2,dist:2,rich:'food',say:'ניצחתם היום. הרומח שלי זוכר.'},
{n:'ברוך הסתת',camp:'מחנה המחצבה',x:'החומה העבה באזור. בלי פורצים קשה להיכנס',pos:[21,58.5],pic:3,n0:21,up:.45,mix:[3,1,5,2],w:4,ag:1,dist:3,rich:'stone',say:'אבן אפשר לסתת מחדש.'},
{n:'האחיות רז',camp:'קן הנשרים',x:'יורות יחד ומסיימות זו לזו משפטים',pos:[12.5,20],pic:4,n0:28,up:.47,mix:[1,8,1,0],w:2,ag:2,dist:4,rich:'wood',say:'פספסנו. לא נפספס פעמיים.'},
{n:'איריס',camp:'מחנה התנורים',x:'נפחית קפדנית. שריון כבד לכולם',pos:[86.5,57],pic:6,n0:33,up:.49,mix:[2,1,7,2],w:3,ag:2,dist:4,rich:'stone',say:'השריון נסדק. אני לא.'},
{n:'צל',camp:'נקיק הצללים',x:'אוהב להפתיע. המחסן שלו מלא במה שלקח',pos:[89,27.5],pic:7,n0:38,up:.5,mix:[4,5,1,1],w:2,ag:4,dist:5,rich:'gold',say:'יפה. לא שמעתי אתכם מגיעים.'},
{n:'רעם הזקן',camp:'מבצר האש האדומה',x:'המפקד החזק בעמק. ממעט לדבר',pos:[57,20],pic:8,n0:46,up:.55,mix:[4,3,5,3],w:5,ag:3,dist:6,rich:'gold',say:'סוף סוף יריב.'}];
var GUIDE=[{t:'שני עובדים פנויים. שלחו אותם לעבודה',go:'army/#work',b:'לעובדים'},{t:'שדרגו את חורשת השיטה, כדי שיהיה יותר עץ',go:'army/#b-wood',b:'לבנייה'},{t:'אמנו 8 נושאי רומח. השמונה הראשונים במתנה',go:'army/#train',b:'לאימון'},{t:'שלחו סיירים אל מחנה הבאר, לראות מי שם',go:'army/#r0',b:'לסיור'},{t:'צאו לקרב הראשון נגד מחנה הבאר',go:'army/#r0',b:'לקרב'},{t:'שדרגו את החומה. בסוף ההגנה למתחילים יבואו אליכם',go:'army/#b-wall',b:'לחומה'}];
var GOALS=[['build',2,'לסיים 2 שדרוגים'],['train',12,'לאמן 12 לוחמים'],['win',1,'לנצח בקרב אחד'],['scout',2,'לשלוח סיירים פעמיים'],['win',2,'לנצח בשני קרבות'],['train',25,'לאמן 25 לוחמים'],['gather',600,'לאסוף 600 משאבים']];
// one small story a day. two choices, the outcome is written on the button. amounts are times the level of the main tent
var TALES=[{t:'שיירה עצרה ליד השער',x:'הסוחרים מחפשים מזון לדרך ומשלמים בזהב.',a:['למכור מזון',{food:-60,gold:45}],b:['לארח אותם בחינם',{pts:8}]},
{t:'גשם ראשון על הצוקים',x:'המים יורדים מהר. אפשר לאסוף אותם לטרסות או לחזק את הדרך.',a:['לאסוף לטרסות',{food:70}],b:['לפנות אבנים מהדרך',{stone:55}]},
{t:'מטיילת מצאה דרך ישנה',x:'בסוף הדרך יש מחסן עזוב.',a:['לקחת את העץ',{wood:70}],b:['לקחת את הזהב',{gold:40}]},
{t:'ויכוח ליד המדורה',x:'שני צוותי עובדים מתווכחים מי חזק יותר.',a:['תחרות גרירת אבנים',{stone:60}],b:['תחרות חטיבת עצים',{wood:60}]},
{t:'נפח נודד',x:'הוא מוכן לתקן כלים תמורת ארוחה טובה.',a:['להאכיל אותו',{food:-40,stone:35,wood:35}],b:['להציע לו זהב',{gold:-20,stone:60}]},
{t:'לילה שקט במיוחד',x:'אפשר להתאמן בחושך או לישון טוב.',a:['אימון לילה',{food:-30,pts:12}],b:['לישון טוב',{food:40}]},
{t:'סימני אש באופק',x:'מחנה קטן מבקש עזרה בבניית גדר.',a:['לשלוח עץ',{wood:-50,pts:15}],b:['לשלוח ברכת דרך',{food:20}]}];

function clone(x){return JSON.parse(JSON.stringify(x));}
function rng(seed){var a=seed>>>0;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function sum(o){var n=0;for(var k in o)n+=o[k];return n;}
function each(o,f){for(var k in o)f(k,o[k]);}

function fresh(now,old){var s={v:2,start:now,t:now,season:old?old.season+1:1,hist:old?old.hist:[],seed:(now^Math.floor(Math.random()*1e9))>>>0,
res:{wood:320,stone:300,food:340,gold:120},work:{wood:3,stone:3,food:3,gold:1},b:{},build:[],train:[],army:{1:0,2:0,3:0,4:0},lab:{},study:null,scout:null,trip:null,
riv:RIV.map(function(){return{cur:1,beat:0,lost:0,cool:0,loot:1,seen:null,bonus:0};}),inc:null,lastInc:now,pts:0,rep:[],unread:0,stat:{win:0,lose:0,def:0,trained:0,built:0,scout:0,loot:0},day:null,guide:old?99:0,over:false,fight:null,rid:1};
BK.forEach(function(k){s.b[k]=B[k].need?0:1;});
var ex=old?Math.min(5,old.hist.length)*80:0;RES.forEach(function(r){s.res[r]+=ex;});return s;}

function has(s,k){return!!s.lab[k];}
function protectedUntil(s){return s.start+DAY;}
function ended(s,now){return now>=s.start+DAYS*DAY;}
function dayNo(s,now){return Math.min(DAYS,Math.floor((now-s.start)/DAY)+1);}
function workers(s){return 10+s.b.hq*2+s.b.homes*3;}
function idle(s){return workers(s)-sum(s.work);}
function slots(s,r){return 3+2*s.b[r];}
var BASE={wood:30,stone:28,food:32,gold:17};
function perWorker(s,r){return BASE[r]*(1+.2*(s.b[r]-1))*(1+(has(s,'tools')?.15:0)+(has(s,'flame')?.1:0));}
function rate(s,r){return s.work[r]*perWorker(s,r);}
function cap(s){return Math.round(900*Math.pow(1.62,s.b.store-1)*(has(s,'carts')?1.25:1)/10)*10;}
function hidden(s){return Math.round(cap(s)*(.18+.03*s.b.store)/10)*10;}
function armyCap(s){return Math.round(20+20*Math.pow(s.b.train,1.35));}
function inTraining(s){return s.train.reduce(function(a,q){return a+q.n;},0);}
function outside(s){return s.fight&&s.fight.kind==='att'?sum(s.fight.A0):0;}
function room(s){return armyCap(s)-sum(s.army)-inTraining(s)-outside(s)-away(s);}
function builders(s){return s.b.hq>=4?2:1;}
function busyLv(s,k){return s.b[k]+(s.build.some(function(q){return q.k===k;})?1:0);}
function buildCost(s,k){var l=s.b[k],f=B[k].f||1.96,o={};each(B[k].c,function(r,v){o[r]=Math.round(v*Math.pow(f,l-(B[k].need?0:1))/5)*5;});return o;}
function buildTime(s,k){var l=s.b[k]+(B[k].need?1:0);if(s.guide<GUIDE.length&&s.stat.built<2)return 8e3;return Math.round(13e3*Math.pow(2.7,l)*(B[k].time||1)*(has(s,'shifts')?.8:1)/1e3)*1e3;}
function can(s,c){for(var r in c)if(s.res[r]<c[r])return false;return true;}
function pay(s,c){each(c,function(r,v){s.res[r]-=v;});}
function gainRes(s,c,over){var C=cap(s),got={};each(c,function(r,v){if(RES.indexOf(r)<0)return;var b=s.res[r];s.res[r]=v<0?Math.max(0,b+v):Math.max(b,Math.min(over?C*1.5:C,b+v));got[r]=Math.round(s.res[r]-b);});return got;}
/** why a building cannot be raised now: '' when it can */
function buildBlock(s,k){var l=busyLv(s,k);if(B[k].need&&s.b.hq<B[k].need)return'נפתח כשאוהל המפקד ברמה '+B[k].need;if(s.build.some(function(q){return q.k===k;}))return'בבנייה';if(l>=MAXL)return'הרמה האחרונה';if(k!=='hq'&&l+1>s.b.hq+1)return'צריך אוהל מפקד ברמה '+l;if(s.build.length>=builders(s))return'הבונים עסוקים';if(!can(s,buildCost(s,k)))return'חסר';return'';}
function build(s,k,now){if(s.over||buildBlock(s,k))return false;pay(s,buildCost(s,k));var d=buildTime(s,k);s.build.push({k:k,end:now+d,dur:d});return true;}
function trainEach(s){return s.guide<GUIDE.length&&s.stat.trained<8?1500:Math.round(42e3*Math.pow(.9,s.b.train-1)*(has(s,'drums')?.75:1));}
function gift(s,u){return s.guide===2&&u==1?Math.max(0,8-s.stat.trained-inTraining(s)):0;}
function canTrain(s,u){var n=room(s);if(gift(s,u))return gift(s,u);each(U[u].cost,function(r,v){n=Math.min(n,Math.floor(s.res[r]/v));});return Math.max(0,n);}
function train(s,u,n,now){n=Math.min(n,canTrain(s,u));if(s.over||n<1||s.train.length>=4)return 0;if(!gift(s,u))each(U[u].cost,function(r,v){s.res[r]-=v*n;});var e=trainEach(s);s.train.push({u:+u,n:n,each:e,next:s.train.length?0:now+e});return n;}
function studyCost(k){var t=LAB[k].k,g=[90,420,1700,5200][t];return{gold:g,food:Math.round(g*.8/10)*10,wood:Math.round(g*.6/10)*10};}
function studyTime(k){return[4*M,35*M,2.5*H,6*H][LAB[k].k];}
function studyBlock(s,k){var x=LAB[k];if(has(s,k))return'נלמד';if(s.study&&s.study.k===k)return'לומדים עכשיו';var m=x.p.filter(function(p){return!has(s,p);});if(m.length)return'קודם: '+m.map(function(p){return LAB[p].n;}).join(', ');if(s.b.lab<x.lv)return'צריך בית מלאכה ברמה '+x.lv;if(s.study)return'אחרי המחקר הנוכחי';if(!can(s,studyCost(k)))return'חסר';return'';}
function study(s,k,now){if(s.over||studyBlock(s,k))return false;pay(s,studyCost(k));s.study={k:k,end:now+studyTime(k),dur:studyTime(k)};return true;}
function trade(s,from,to,n){if(from===to||n<=0||s.res[from]<n)return 0;var g=Math.floor(n*(to==='gold'?.35:from==='gold'?1.1:.6));g=Math.min(g,Math.max(0,Math.floor(cap(s)-s.res[to])));if(g<=0)return 0;s.res[from]-=n;s.res[to]+=g;return g;}

/* expeditions: soldiers bring supplies from the valley. they are not at home meanwhile */
var TRIPS=[{n:'סיבוב קצר',m:20,y:7},{n:'חצי יום בשטח',m:180,y:30},{n:'לילה בדרכים',m:480,y:62}];
function tripMax(s){return Math.min(Math.ceil(sum(s.army)*.6),15+10*s.b.hq);}
function tripGain(s,j,n){return Math.round(n*TRIPS[j].y*(1+.08*s.b.hq)/5)*5;}
function trip(s,j,r,now){var n=tripMax(s),t=sum(s.army),o={},left=n;if(s.over||s.trip||n<5)return false;for(var k=1;k<5;k++){o[k]=Math.min(s.army[k],Math.floor(n*s.army[k]/t));left-=o[k];}for(k=1;k<5;k++){var a=Math.min(left,s.army[k]-o[k]);o[k]+=a;left-=a;}for(k=1;k<5;k++)s.army[k]-=o[k];var d=TRIPS[j].m*M;s.trip={j:j,r:r,n:o,end:now+d,dur:d,got:Math.round(tripGain(s,j,n)*(r==='gold'?.5:1))};return true;}
function away(s){return s.trip?sum(s.trip.n):0;}

/* rivals */
function days(s,now){return Math.min(DAYS,Math.max(0,(now-s.start)/DAY));}
function rivSize(s,i,now){var r=RIV[i],d=days(s,now);return r.n0*(1+r.up*d+.028*d*d)*(1+.045*Math.min(14,s.riv[i].beat));}
function rivArmy(s,i,now,frac){var r=RIV[i],n=rivSize(s,i,now)*s.riv[i].cur*(frac||1),t=sum(r.mix),o={};for(var k=1;k<5;k++)o[k]=Math.round(n*r.mix[k-1]/t);return o;}
function rivWall(s,i,now){return Math.min(12,Math.round((RIV[i].w+(RIV[i].w?.42:.12)*days(s,now))*10)/10);}
function rivSkill(s,now){return 1+.016*days(s,now);}
function rivLoot(s,i,now){var r=RIV[i],n=rivSize(s,i,now),k=(13*n+150)*s.riv[i].loot,o={};RES.forEach(function(x){o[x]=Math.round(k*(x==='gold'?.45:.8)*(x===r.rich?1.7:1)/5)*5;});return o;}
function rivScore(s,i,now){var d=days(s,now),r=RIV[i],w=Math.sin(d*1.9+i*2.1)*.035+1;return Math.max(10,Math.round((50+r.n0*13+d*(22+r.n0*3))*w+s.riv[i].bonus));}
function score(s){var lv=0;BK.forEach(function(k){lv+=s.b[k];});return Math.round(lv*6+(sum(s.army)+outside(s)+away(s))*1.1+Object.keys(s.lab).length*12+s.pts);}
function table(s,now){var l=RIV.map(function(r,i){return{i:i,n:r.n,camp:r.camp,p:rivScore(s,i,now)};});l.push({i:-1,n:'המחנה שלכם',camp:'סלע ואש',p:score(s)});l.sort(function(a,b){return b.p-a.p||a.i-b.i;});return l;}
function place(s,now){return table(s,now).findIndex(function(x){return x.i<0;})+1;}
function fuzz(s){return has(s,'trails')?0:Math.max(.03,.2-.025*s.b.tower);}
function scoutTime(s,i){if(s.guide<GUIDE.length&&s.stat.scout<1)return 4e3;return Math.round((14+RIV[i].dist*9)*Math.pow(.92,s.b.tower)*(has(s,'trails')?.5:1))*1e3;}
function scoutCost(s){return{food:15+5*s.b.hq};}
var FRESH=3*H;
function seen(s,i,now){var x=s.riv[i].seen;return x&&now-x.t<FRESH?x:null;}
function scout(s,i,now){if(s.over||s.scout||!can(s,scoutCost(s)))return false;pay(s,scoutCost(s));var d=scoutTime(s,i);s.scout={r:i,end:now+d,dur:d};return true;}
function lookAt(s,i,now){var R=rng(s.seed+now%1e6+i*77),f=fuzz(s),a=rivArmy(s,i,now),o={};for(var k=1;k<5;k++)o[k]=a[k]?Math.max(1,Math.round(a[k]*(1+(R()*2-1)*f))):0;return{t:now,army:o,wall:Math.round(rivWall(s,i,now)),loot:rivLoot(s,i,now),f:f,cur:s.riv[i].cur};}

/* battle. side: {n:{1..4}, at, hp, front}. the defender has a wall */
function mult(i,j){if(i==4)return .8;if(j==4)return 1.1;return U[i].beats==j?1.75:U[j].beats==i?.62:1;}
function wallMax(l,bonus){return Math.round(150*Math.pow(l,1.35)*(bonus||1));}
function side(n,at,hp,front){var o={n:{},at:at,hp:hp,front:front||0,p:0,n0:{}};for(var k=1;k<5;k++){o.n[k]=o.n0[k]=n[k]||0;}o.p0=life(o);return o;}
function life(x){var p=0;for(var k=1;k<5;k++)p+=x.n[k]*U[k].h;return p;}
function battle(A,D,wl,wb){return{A:A,D:D,wl:wl,w:wallMax(wl,wb),w0:wallMax(wl,wb),turn:0,done:'',la:1,ld:1};}
var STEP=.16;
function blow(X,Y,cut,arrows,aim){var tot=0,w={},out={1:0,2:0,3:0,4:0};for(var j=1;j<5;j++){w[j]=Y.n[j]*U[j].h*(Y.front==j?2.4:1)*(aim==j?3.2:1);tot+=w[j];}if(!tot)return out;
for(var i=1;i<5;i++){if(X.n[i]<=0)continue;var pow=X.n[i]*U[i].a*X.at*STEP*(arrows?(i==2?1.25:.35):1),t2=0,q={};for(j=1;j<5;j++){q[j]=w[j]*(U[i].beats==j?1.7:1);t2+=q[j];}for(j=1;j<5;j++)out[j]+=pow*q[j]/t2*mult(i,j)*cut/(U[j].h*Y.hp);}
return out;}
/* orders in a battle. the other side shows what it is about to do and changes its mind every few waves. three orders, each is right against one of these.
   a battle without any orders is exactly the battle that the estimate plays, so good orders can only raise the chance */
var STANCE={bows:{t:'הם מותחים קשתות',good:'charge'},rush:{t:'הם מסתערים',good:'hold'},pack:{t:'הם מצטופפים מאחורי המגינים',good:'fire'}},HOLDS=4;
// [what we deal, what we take] for every order against every stance
var FX={bows:{charge:[1.18,.88],hold:[.9,1.06],fire:[1,1]},rush:{charge:[.98,1.12],hold:[1.08,.8],fire:[.92,1.05]},pack:{charge:[.9,1.08],hold:[.9,.98],fire:[1.26,.95]}};
var ORD={charge:{n:'הסתערות',x:'טוב כשהם מותחים קשתות',u:[1,2,3,4]},hold:{n:'להחזיק שורה',x:'טוב כשהם מסתערים',u:[1,3]},fire:{n:'חצי אש',x:'טוב כשהם מצטופפים',u:[2]}},OLEN=3,OWAIT=6;
/** what the other side is doing in this wave. fixed by the seed, so a reopened battle is the same battle */
function stance(f,turn){var m=f.bs!==undefined?BOSS[f.bs].mix:f.mx||RIV[f.r].mix,q=Math.floor((turn+1)/(f.rule&&f.rule.quick||HOLDS)),last='',x='';for(var i=0;i<=q;i++){var w={bows:m[1]?m[1]+2:0,rush:m[0]+m[3]*.5+2,pack:m[2]+2};if(last)w[last]=0;var t=w.bows+w.rush+w.pack,z=rng(f.seed+91+i*17)()*t;x=z<w.bows?'bows':z<w.bows+w.rush?'rush':'pack';last=x;}return x;}
/** the order that works in this wave, or null */
function active(f,turn){var l=f.ord||[],x=l[l.length-1];return x&&turn>=x.t&&turn<x.t+OLEN?x:null;}
/** why an order cannot be given now: '' when it can, a number = waves to wait */
function orderBlock(f,b,k){var n=f.kind==='att'?b.A.n:b.D.n,h=0;if(b.done)return'הקרב נגמר';ORD[k].u.forEach(function(u){h+=n[u];});if(h<1)return k==='fire'?'אין קשתות':'אין מי שיבצע';if(f.rule&&f.rule.ords&&(f.ord||[]).length>=f.rule.ords)return'נגמרו הפקודות';var l=(f.ord||[]).filter(function(x){return x.k===k;}).pop();if(l&&b.turn<l.t+OWAIT)return l.t+OWAIT-b.turn;return'';}
function order(f,b,k){if(orderBlock(f,b,k)!=='')return false;f.ord=(f.ord||[]).filter(function(x){return ORD[x.k];});f.ord.push({t:b.turn,k:k});return true;}
function orderFx(f,turn){var o={out:1,inn:1,wall:1,k:'',good:false};if(!f)return o;var x=null;(f.ord||[]).forEach(function(y){if(ORD[y.k]&&turn>=y.t&&turn<y.t+OLEN)x=y;});if(!x)return o;var st=stance(f,turn),e=FX[st][x.k],n=f.kind==='att'?f.A0:f.D0,h=0;ORD[x.k].u.forEach(function(u){h+=n[u]||0;});var q=Math.min(1,h/(sum(n)*.25||1)),z=STANCE[st].good===x.k?.4+.6*q:1;o.k=x.k;o.good=STANCE[st].good===x.k;o.out=1+(e[0]-1)*z;o.inn=1+(e[1]-1)*z;if(x.k==='charge')o.wall=1.5;if(x.k==='fire')o.wall=1.25;return o;}
/** one wave. f: the saved battle with the orders of the player. returns what happened */
function wave(b,R,f){if(f&&f.bs!==undefined)return bossWave(b,R,f);var O=orderFx(f,b.turn),me=f&&f.kind==='def'?'D':'A',oA=me==='A'?O.out:O.inn,oD=me==='A'?O.inn:O.out;if(!b.turn){b.ma=.78+R()*.44;b.md=.78+R()*.44;}b.turn++;var arrows=b.turn<=3,ra=b.ma*(.85+R()*.3),rd=b.md*(.85+R()*.3),part=b.w0?b.w/b.w0:0,cover=1-Math.min(.5,.12+.04*b.wl)*part*(b.wl>0?1:0);
var toD=blow(b.A,b.D,ra*cover*oA,arrows,0),toA=blow(b.D,b.A,rd*oD,arrows,0),w1=b.w;
if(b.w>0&&!arrows){var hit=0;for(var k=1;k<5;k++)hit+=b.A.n[k]*(k===4?30:3);b.w=Math.max(0,b.w-hit*.34*ra*(me==='A'?O.wall:1)+Math.min(b.w0*.024,b.D.n[4]*2.7));}
var la={},ld={};for(k=1;k<5;k++){la[k]=Math.min(b.A.n[k],toA[k]);ld[k]=Math.min(b.D.n[k],toD[k]);b.A.n[k]-=la[k];b.D.n[k]-=ld[k];if(b.A.n[k]<.3)b.A.n[k]=0;if(b.D.n[k]<.3)b.D.n[k]=0;}
var a=life(b.A)/(b.A.p0||1),d=life(b.D)/(b.D.p0||1);if(!b.D.p0)d=0;if(!b.A.p0)a=0;
if(a<.32||d<.32)b.done=d<=a?'A':'D';else if(b.turn>=32)b.done='D';b.la=a;b.ld=d;if(f&&f.rule){var u=f.rule;if(u.hold&&!b.done&&b.turn>=u.hold)b.done='A';if(u.lim&&b.done!=='A'&&b.turn>=u.lim)b.done='D';if(u.keep&&a<u.keep)b.done='D';if(u.brk){if(b.w<=0)b.done='A';else if(b.turn>=u.brk)b.done='D';}}
return{turn:b.turn,arrows:arrows,la:la,ld:ld,wall:w1-b.w,fell:w1>0&&b.w<=0,call:O.k,good:O.good,a:a,d:d,done:b.done};}
function mySide(s,n,front){return side(n,(1+(has(s,'blades')?.1:0)+(has(s,'flame')?.1:0)+.03*Math.min(4,s.tro||0)),1+(has(s,'armor')?.1:0),front);}
function best(n){var b=0,k,m=0;for(k=1;k<5;k++)if(n[k]>m){m=n[k];b=k;}return b;}
function theirSide(n,sk){return side(n,sk,sk,n[3]>0&&n[3]>=n[1]*.5?3:best(n));}
/** honest chance: the same battle, played many times with everything the scouts are not sure of */
function chance(s,i,n,front,now,runs){var x=s.riv[i].seen;if(!x||!sum(n))return null;var w=0,N=runs||160,R=rng(s.seed^(x.t%1e7)),L=0,f=x.f,up=Math.min(1,x.cur+(now-x.t)/H/11)/x.cur*rivSize(s,i,now)/rivSize(s,i,x.t)*(1+f*.15);for(var q=0;q<N;q++){var e={};for(var k=1;k<5;k++)e[k]=x.army[k]?Math.max(1,Math.round(x.army[k]*up/(1+(R()*2-1)*f))):0;var b=battle(mySide(s,n,front),theirSide(e,rivSkill(s,now)),x.wall,1);while(!b.done)wave(b,R);if(b.done==='A')w++;L+=1-life(b.A)/b.A.p0;}return{p:Math.max(1,Math.min(99,Math.round(w/N*100))),loss:L/N*(1-healed(s))};}
function defChance(s,e,sk,runs){var w=0,N=runs||120,R=rng(s.seed+7);if(!sum(s.army))return 0;for(var q=0;q<N;q++){var b=battle(theirSide(e,sk),mySide(s,s.army,s.front||0),s.b.wall,has(s,'mortar')?1.25:1);while(!b.done)wave(b,R);if(b.done==='D')w++;}return Math.max(1,Math.min(99,Math.round(w/N*100)));}
function healed(s){return Math.min(.85,.35+.035*s.b.heal+(has(s,'herbs')?.15:0));}
function marchCost(n){return{food:sum(n)*2};}
function attackBlock(s,i,n,now){if(s.over)return'העונה הסתיימה';if(s.fight)return'יש כבר קרב';if(s.riv[i].cool>now)return'המחנה מתאושש';if(!sum(n))return'בחרו לוחמים';if(!can(s,marchCost(n)))return'חסר מזון לדרך';return'';}
/** the army leaves the camp. the battle is saved, so a closed page never loses it */
function startAttack(s,i,n,front,now){if(attackBlock(s,i,n,now))return null;for(var k=1;k<5;k++){n[k]=Math.min(s.army[k],Math.max(0,Math.floor(n[k]||0)));}if(!sum(n))return null;pay(s,marchCost(n));for(k=1;k<5;k++)s.army[k]-=n[k];
var e=rivArmy(s,i,now);s.fight={kind:'att',r:i,A0:clone(n),D0:e,front:front||0,sk:rivSkill(s,now),wl:Math.round(rivWall(s,i,now)),seed:(s.seed+now)%2147483647,t:now,est:(chance(s,i,n,front,now)||{}).p,loot:rivLoot(s,i,now)};s.fight.k=0;return s.fight;}
/** replays the saved battle up to where it stopped */
function openFight(s){var f=s.fight,R=rng(f.seed),b=f.bs!==undefined?bossBattle(s,f):f.ms!==undefined?battle(side(f.A0,1,1,f.front),theirSide(f.D0,f.sk),f.wl,1):f.kind==='att'?battle(mySide(s,f.A0,f.front),theirSide(f.D0,f.sk),f.wl,1):battle(theirSide(f.A0,f.sk),mySide(s,f.D0,s.front||0),s.b.wall,has(s,'mortar')?1.25:1);var log=[];for(var i=0;i<f.k&&!b.done;i++)log.push(wave(b,R,f));return{b:b,R:R,log:log};}
function split(dead,h){var o={dead:{},back:{}};for(var k=1;k<5;k++){var d=Math.round(dead[k]||0),r=Math.round(d*h);o.back[k]=r;o.dead[k]=d-r;}return o;}
function int(n){var o={};for(var k=1;k<5;k++)o[k]=Math.round(n[k]);return o;}
function addRep(s,r){r.id=s.rid++;s.rep.unshift(r);if(s.rep.length>24)s.rep.length=24;s.unread++;return r;}
/** closes the battle. fled: the player called the army back */
function endFight(s,O,now,fled){if(s.fight.ms!==undefined)return endMission(s,O,now,fled);if(s.fight.bs!==undefined)return endBoss(s,O,now,fled);var f=s.fight,b=O.b,me=f.kind==='att',win=me?(b.done==='A'&&!fled):b.done==='D',X=me?b.A:b.D,Y=me?b.D:b.A,mine=int(X.n),his=int(Y.n),lost={},hl={},k;
var m0=me?f.A0:f.D0,h0=me?f.D0:f.A0;for(k=1;k<5;k++){mine[k]=Math.min(m0[k],mine[k]);lost[k]=m0[k]-mine[k];hl[k]=Math.max(0,h0[k]-his[k]);}
var sp=split(lost,healed(s));for(k=1;k<5;k++)s.army[k]=(me?s.army[k]:0)+mine[k]+sp.back[k];
var r={t:now,kind:f.kind,r:f.r,win:win,fled:!!fled,m0:clone(m0),dead:sp.dead,back:sp.back,h0:clone(h0),hl:hl,wall0:b.wl,wall:b.w0?Math.round(b.w/b.w0*100):0,log:O.log.map(function(w){return{a:Math.round((me?w.a:w.d)*100),d:Math.round((me?w.d:w.a)*100),fell:w.fell,arrows:w.arrows,call:w.call};}),est:f.est,got:{},took:{},pts:0};
var V=s.riv[f.r],big=sum(h0);
if(me){V.cur=Math.max(.35,V.cur*(1-.7*sum(hl)/(big||1)));if(win){var c=sum(mine)*60*(has(s,'carts')?1.2:1),L=f.loot,t=sum(L),q=Math.min(1,c/t),g={};each(L,function(x,v){g[x]=Math.round(v*q);});r.got=gainRes(s,g,1);r.full=q<1;V.loot=.08;V.beat++;V.cool=now+8*H;r.pts=Math.round((5+Math.min(70,big*.24))*Math.max(.2,1-.15*(V.beat-1)));V.bonus-=Math.round(r.pts*.6);s.stat.win++;s.stat.loot+=sum(r.got);goal(s,'win',1);}
else{V.lost++;V.bonus+=fled?2:5;r.pts=0;s.stat.lose++;}}
else{V.cur=Math.max(.4,V.cur-.15);if(win){r.pts=Math.round(8+big*.3);r.got=gainRes(s,{wood:big*9,stone:big*6,gold:big*4},1);s.stat.def++;V.bonus-=4;}else{var h=hidden(s);RES.forEach(function(x){var v=Math.round(Math.max(0,s.res[x]-h)*.2);s.res[x]-=v;r.took[x]=v;});V.bonus+=8;}}
s.pts+=r.pts;s.fight=null;return addRep(s,r);}
function autoFight(s,now){var O=openFight(s);while(!O.b.done)O.log.push(wave(O.b,O.R,s.fight));return endFight(s,O,now);}

/* attacks on the player are only planned while the player is here, so nobody is hit without having had the chance to see the warning */
function plan(s,now){if(s.over||s.inc||s.fight||now<protectedUntil(s)||now-s.lastInc<10*H||s.guide<GUIDE.length)return false;var R=rng(s.seed+Math.floor(now/M)),t=0,i;if(R()>.5){s.lastInc=now-9.6*H;return false;}
var w=RIV.map(function(r,i){var v=s.riv[i].cool>now?0:r.ag*(1+.4*Math.min(4,s.riv[i].beat));t+=v;return v;}),x=R()*t;for(i=0;i<w.length;i++){x-=w[i];if(x<0)break;}i=Math.min(i,7);if(!w[i])return false;
var full=sum(rivArmy(s,i,now)),want=Math.min(full*.7,armyCap(s)*(.32+R()*.45)),d=(50+R()*130)*M;s.inc={r:i,at:now+d,seenAt:now,army:rivArmy(s,i,now,want/(full||1)),told:0};return true;}
function strike(s,now){var c=s.inc;s.inc=null;s.lastInc=now;s.fight={kind:'def',r:c.r,A0:c.army,D0:clone(s.army),sk:rivSkill(s,now),wl:s.b.wall,seed:(s.seed+now)%2147483647,t:now,k:0};}

/* something small to find in the camp picture, only while the player is here */
var FIND=22*M;
function findAt(s,now){if(s.over||s.guide<3)return null;if(!s.find||(s.find.done&&now-s.find.t>=FIND))s.find={t:now,p:Math.floor(rng(s.seed+Math.floor(now/M))()*5),r:RES[Math.floor(rng(s.seed+Math.floor(now/M)+3)()*4)],done:0};return s.find.done?null:s.find;}
function takeFind(s,now){var f=findAt(s,now);if(!f)return null;var g={};g[f.r]=Math.round((25+18*s.b.hq)*(f.r==='gold'?.5:1));f.done=1;f.t=now;return gainRes(s,g,1);}
function goal(s,k,n){if(s.day)s.day.n[k]=(s.day.n[k]||0)+n;}
/** new calendar day: three goals and one small story. rnd: random of the day, equal for everybody */
function newDay(s,key,rnd){if(s.day&&s.day.key===key)return;var p=GOALS.slice(),o=[],k={};while(o.length<3){var g=p.splice(Math.floor(rnd()*p.length),1)[0];if(k[g[0]])continue;k[g[0]]=1;o.push(GOALS.indexOf(g));}s.day={key:key,g:o,n:{},got:{},tale:Math.floor(rnd()*TALES.length),told:0};}
function goalPay(s){var n=50+45*s.b.hq;return{wood:n,stone:n,food:n,gold:n};}
function goalState(s){return s.day.g.map(function(i){var g=GOALS[i],n=Math.min(g[1],Math.floor(s.day.n[g[0]]||0));return{i:i,t:g[2],n:n,of:g[1],done:n>=g[1],got:!!s.day.got[i]};});}
function claim(s,i){var g=goalState(s).filter(function(x){return x.i===i;})[0];if(!g||!g.done||g.got)return null;s.day.got[i]=1;s.pts+=4;return gainRes(s,goalPay(s),1);}
function taleFx(s,c){var o={};each(TALES[s.day.tale][c][1],function(k,v){o[k]=k==='pts'?v:Math.round(v*(1+.75*(s.b.hq-1))/5)*5;});return o;}
function tale(s,c){if(s.day.told)return null;var f=taleFx(s,c),need={};each(f,function(k,v){if(v<0)need[k]=-v;});if(!can(s,need))return false;gainRes(s,f,1);if(f.pts)s.pts+=f.pts;s.day.told=c;return f;}

/** brings the camp to the time now: work, queues and arrivals in their real order. stops at an attack so it can be watched */
function sync(s,now){var ev=[],guard=0;if(now<s.t){var back=s.t-now;s.t=now;[].concat(s.build,s.study||[],s.scout||[],s.trip||[]).forEach(function(q){q.end=Math.min(q.end,now+q.dur);});if(s.train[0])s.train[0].next=Math.min(s.train[0].next,now+s.train[0].each);if(s.inc)s.inc.at-=back;s.lastInc=Math.min(s.lastInc,now);s.start=Math.min(s.start,now);}
var stop=Math.min(now,s.start+DAYS*DAY);
while(!s.over&&guard++<5000){var t=stop,what=null;s.build.forEach(function(q){if(q.end<=t){t=q.end;what=q;}});if(s.study&&s.study.end<=t){t=s.study.end;what='study';}if(s.scout&&s.scout.end<=t){t=s.scout.end;what='scout';}if(s.trip&&s.trip.end<=t){t=s.trip.end;what='trip';}if(s.train[0]&&s.train[0].next<=t){t=s.train[0].next;what='train';}if(s.inc&&s.inc.at<=t){t=s.inc.at;what='inc';}
t=Math.max(t,s.t);var dt=(t-s.t)/H;if(dt>0){var C=cap(s);RES.forEach(function(r){var b=s.res[r];if(b<C){s.res[r]=Math.min(C,b+rate(s,r)*dt);goal(s,'gather',s.res[r]-b);}});s.riv.forEach(function(v){v.cur=Math.min(1,v.cur+dt/11);v.loot=Math.min(1,v.loot+dt/26);});if(s.guide>=GUIDE.length){var me=score(s);for(var z=3;z<8;z++){var gap=me-rivScore(s,z,t);if(gap>0)s.riv[z].bonus+=gap*Math.min(.5,dt/24*(.16+.06*(z-3)));}}s.t=t;}
if(!what)break;
if(what==='study'){s.lab[s.study.k]=1;ev.push({k:'study',v:s.study.k});s.study=null;}
else if(what==='scout'){var i=s.scout.r;s.riv[i].seen=lookAt(s,i,t);s.scout=null;s.stat.scout++;goal(s,'scout',1);ev.push({k:'scout',v:i});}
else if(what==='trip'){var p0=s.trip,gg={};for(var kk=1;kk<5;kk++)s.army[kk]+=p0.n[kk];gg[p0.r]=p0.got;var gr=gainRes(s,gg,1);s.trip=null;ev.push({k:'trip',v:p0.r,n:gr[p0.r]});}
else if(what==='train'){var q=s.train[0];s.army[q.u]++;s.stat.trained++;goal(s,'train',1);q.n--;if(q.n>0)q.next=t+q.each;else{s.train.shift();ev.push({k:'train',v:q.u});if(s.train[0])s.train[0].next=t+s.train[0].each;}}
else if(what==='inc'){if(s.fight)autoFight(s,t);strike(s,t);if(now-t>25e3)ev.push({k:'def',v:autoFight(s,t)});else ev.push({k:'inc'});}
else{s.b[what.k]++;s.build.splice(s.build.indexOf(what),1);s.stat.built++;goal(s,'build',1);ev.push({k:'build',v:what.k});}
guideStep(s);}
if(!s.over&&ended(s,now)){if(s.fight)autoFight(s,stop);s.over=true;s.inc=null;s.build=[];s.train=[];s.study=s.scout=null;if(s.trip){for(var z=1;z<5;z++)s.army[z]+=s.trip.n[z];s.trip=null;}var p=place(s,stop);s.hist.push({n:s.season,p:p,s:score(s),t:stop});ev.push({k:'over',v:p});}
guideStep(s);return ev;}
function guideStep(s){var g=s.guide,ok=[idle(s)<=0,s.b.wood>1,s.stat.trained>=8,!!s.riv[0].seen||s.stat.scout>0,s.stat.win>0,s.b.wall>1];while(g<ok.length&&ok[g]){g++;}if(g!==s.guide&&s.guide<ok.length){for(var i=s.guide;i<g;i++)gainRes(s,i===5?{wood:200,stone:200,food:200,gold:80}:i===4?{wood:110,stone:130,food:60}:{wood:50,stone:50,food:60,gold:15},1);s.guide=g;}}
function names(l){return l.map(function(k){return B[k].n;}).join(', ');}
/** what is useful right now, best first. never empty for long: this is also what the simulation measures */
function advice(s,now){var o=[],n;if(s.over)return[{k:'over',t:'העונה הסתיימה. אפשר לפתוח עונה חדשה',go:'army/#log',b:'לסיכום'}];if(s.fight)return[{k:'fight',t:'הצבא באמצע קרב',go:'army/#fight',b:'לקרב'}];
if(s.guide<GUIDE.length){var g=GUIDE[s.guide];return[{k:'guide',t:g.t,go:g.go,b:g.b,n:s.guide+1}];}
if(s.day&&goalState(s).some(function(g){return g.done&&!g.got;}))o.push({k:'goal',t:'משימה הושלמה. הפרס מחכה',go:'army/#goals',b:'לפרס'});
if((n=idle(s))>0&&RES.some(function(r){return s.work[r]<slots(s,r);}))o.push({k:'idle',t:n===1?'עובד אחד פנוי':n+' עובדים פנויים',go:'army/#work',b:'לעובדים'});
if(s.build.length<builders(s)){var l=BK.filter(function(k){return!buildBlock(s,k);});if(l.length){l.sort(function(a,b){return want(s,b)-want(s,a);});o.push({k:'build',v:l[0],t:'הבונים פנויים. כדאי לשדרג: '+B[l[0]].n,go:'army/#b-'+l[0],b:'לבנייה'});}}
if(!s.study&&s.b.lab){var q=LK.filter(function(k){return!studyBlock(s,k);});if(q.length)o.push({k:'study',v:q[0],t:'אפשר ללמוד: '+LAB[q[0]].n,go:'army/#lab',b:'למחקר'});}
var goodT=null,sc=null;for(var i=7;i>=0;i--){if(s.riv[i].cool>now)continue;var x=seen(s,i,now);if(x){if(goodT===null&&sum(s.army)){var c=chance(s,i,clone(s.army),0,now,40);if(c&&c.p>=60)goodT=i;}}else if(sum(s.army)>=.8*rivSize(s,i,now)&&sc===null)sc=i;}
if(goodT!==null)o.push({k:'attack',v:goodT,t:'יש סיכוי טוב מול '+RIV[goodT].camp,go:'army/#r'+goodT,b:'לקרב'});
if(room(s)>=5&&s.train.length<3&&[1,2,3,4].some(function(u){return canTrain(s,u)>=5;}))o.push({k:'train',t:'יש מקום לעוד '+room(s)+' לוחמים',go:'army/#train',b:'לאימון'});
if(!s.scout&&sc!==null&&goodT===null)o.push({k:'scout',v:sc,t:'כדאי לשלוח סיירים אל '+RIV[sc].camp,go:'army/#r'+sc,b:'לסיור'});
if(!s.trip&&!s.inc&&sum(s.army)>=5)o.push({k:'trip',t:'משלחת יכולה לצאת ולהביא משאבים',go:'army/#trip',b:'למשלחת'});
if(!s.scout&&!o.some(function(x){return x.k==='scout';})&&sum(s.army)>7){for(i=7;i>=0;i--)if(s.riv[i].cool<=now&&!seen(s,i,now)&&sum(s.army)>=.45*rivSize(s,i,now)){o.push({k:'scout',v:i,t:'מה קורה אצל '+RIV[i].n+'? סיירים יכולים לבדוק',go:'army/#r'+i,b:'לסיור'});break;}}
var bz=bossNow(s,now);if(bz&&!bz.dead&&now>=bz.cool&&sum(s.army)>=.5*armyCap(s))o.push({k:'boss',t:BOSS[bz.i].n+' מחכה בנקיק. הוא נשאר עד שבת',go:'army/#boss',b:'לראות'});
if(s.guide>=GUIDE.length){var nm=missNext(s);if(nm<MISS.length)o.push({k:'miss',t:'משימת המפקד: '+MISS[nm].n,go:'army/#m'+nm,b:'למשימה'});}
if(s.day&&!s.day.told)o.push({k:'tale',t:TALES[s.day.tale].t,go:'army/#tale',b:'לראות'});
return o;}
function want(s,k){var l=s.b[k],w={hq:3.2,wood:2.2,stone:2.1,food:2.2,gold:2,store:2,train:2.6,wall:1.6,homes:2.6,tower:1.2,lab:2,heal:1.4}[k];return w-l*.55+(k==='hq'?l*.12:0)+(k==='store'&&RES.some(function(r){return s.res[r]>cap(s)*.85;})?2:0);}

/* ten missions of the commander: a battle that is set up in advance. the soldiers are lent for the mission, so nothing is lost. choose who goes for a number of points, then command.
   D: them. bud: points for our side. no: kinds that may not go. rule: hold = stand for so many waves, lim = win before that wave, keep = share that must stay, ords = number of orders, quick = they change their mind faster */
var MCOST={1:2,2:3,3:3,4:3};
var MISS=[
{n:'המעבר הצר',r:1,D:{1:2,2:20,3:2,4:0},bud:56,sk:1,wl:0,x:'קשתות תפסו את שני הצדדים של המעבר. מי נתקע להם בחצים?'},
{n:'הגבעה החשופה',r:2,D:{1:26,2:2,3:3,4:0},bud:60,sk:1,wl:0,x:'שורה ארוכה של רומחים יורדת מהגבעה, ואין איפה להסתתר.'},
{n:'קיר המגינים',r:0,D:{1:3,2:6,3:20,4:0},bud:66,sk:1,wl:0,x:'הם עומדים צמודים, מגן ליד מגן, וקשתות מסתתרות מאחור.'},
{n:'השער הסגור',r:3,D:{1:16,2:8,3:16,4:2},bud:84,sk:1,wl:4,rule:{brk:10},x:'השער חייב ליפול מהר, לפני שתגיע אליהם תגבורת.'},
{n:'השיירה בדרך',r:6,D:{1:16,2:18,3:10,4:0},bud:88,sk:1,wl:0,rule:{hold:13},x:'הם רבים מכם. לא צריך לנצח אותם, רק לעמוד עד שהשיירה עוברת.'},
{n:'קול אחד',r:4,D:{1:5,2:22,3:8,4:0},bud:95,sk:1,wl:0,rule:{ords:2},x:'הרוח חזקה, והלוחמים ישמעו רק שתי פקודות. בוחרים את הרגע.'},
{n:'בלי קשתות',r:5,D:{1:18,2:8,3:8,4:0},bud:83,sk:1,wl:0,no:[2],x:'המיתרים נרטבו בגשם. יוצאים בלי קשתות.'},
{n:'ראש קר',r:6,D:{1:12,2:14,3:10,4:0},bud:99,sk:1,wl:0,rule:{quick:2},x:'צל מחליף תוכנית כל רגע. להסתכל עליהם, ולא על הכפתורים.'},
{n:'כולם חוזרים',r:4,D:{1:8,2:14,3:6,4:0},bud:93,sk:1,wl:0,rule:{keep:.6},x:'הבטחתם למשפחות. אם יותר מדי לוחמים נופלים, יוצאים משם.'},
{n:'האש האדומה',r:7,D:{1:14,2:12,3:16,4:6},bud:142,sk:1.05,wl:5,rule:{lim:22},x:'המבצר של רעם. חומה גבוהה, צבא מנוסה, וכל מה שלמדתם.'}];
function missNext(s){var i=0;while(i<MISS.length&&s.ms&&s.ms[i])i++;return i;}
function missOpen(s,i){return s.guide>=GUIDE.length&&!s.over&&i<=missNext(s);}
function missPts(A){var t=0;for(var k=1;k<5;k++)t+=(A[k]||0)*MCOST[k];return t;}
function missRule(m){var u=m.rule||{},o=[];if(m.wl)o.push('יש חומה ברמה '+m.wl);if(u.hold)o.push('לעמוד '+u.hold+' גלים. לא צריך להביס אותם');if(u.lim)o.push('לנצח לפני גל '+u.lim);if(u.brk)o.push('להפיל את החומה לפני גל '+u.brk);if(u.keep)o.push('לפחות '+Math.round(u.keep*100)+'% מהכוח נשאר עומד');if(u.ords)o.push('רק '+(u.ords===2?'שתי':u.ords)+' פקודות בכל הקרב');if(u.quick)o.push('הם מחליפים תוכנית כל שני גלים');if(m.no)o.push('בלי '+m.no.map(function(k){return U[k].n;}).join(' ובלי '));if(!o.length)o.push('לנצח');return o;}
function missFight(i,A,front,seed){var m=MISS[i];return{kind:'att',ms:i,r:m.r,A0:clone(A),D0:clone(m.D),front:front||0,sk:m.sk,wl:m.wl,seed:seed,rule:m.rule,mx:[m.D[1],m.D[2],m.D[3],m.D[4]],k:0};}
function missBlock(s,i,A){var p=missPts(A);if(s.over)return'העונה הסתיימה';if(s.fight)return'יש כבר קרב';if(!missOpen(s,i))return'קודם המשימה הקודמת';if(!sum(A))return'בחרו לוחמים';if(p>MISS[i].bud)return'יותר מדי נקודות';return'';}
function startMission(s,i,A,front,now){if(missBlock(s,i,A))return null;s.fight=missFight(i,A,front,(s.seed+now)%2147483647);s.fight.t=now;return s.fight;}
function missPay(s,i){var n=Math.round((60+30*i)*(1+.55*(s.b.hq-1))/5)*5;return{wood:n,stone:n,food:n,gold:Math.round(n*.5/5)*5};}
function endMission(s,O,now,fled){var f=s.fight,b=O.b,win=b.done==='A'&&!fled,a=life(b.A)/(b.A.p0||1),kp=MISS[f.ms].rule&&MISS[f.ms].rule.keep,st=win?a>=(kp?.74:.52)?3:a>=(kp?.67:.4)?2:1:0,old=s.ms&&s.ms[f.ms]||0,mine=int(b.A.n),lost={},hl={},his=int(b.D.n);for(var k=1;k<5;k++){lost[k]=Math.max(0,f.A0[k]-mine[k]);hl[k]=Math.max(0,f.D0[k]-his[k]);}
var r={t:now,kind:'att',ms:f.ms,r:f.r,win:win,fled:!!fled,stars:st,m0:clone(f.A0),dead:lost,back:{1:0,2:0,3:0,4:0},h0:clone(f.D0),hl:hl,wall0:b.wl,wall:b.w0?Math.round(b.w/b.w0*100):0,log:O.log.map(function(w){return{a:Math.round(w.a*100),d:Math.round(w.d*100),fell:w.fell,arrows:w.arrows,call:w.call};}),got:{},took:{},pts:0};
if(win){if(!s.ms)s.ms={};if(!old){r.got=gainRes(s,missPay(s,f.ms),1);r.pts=6+f.ms*2;}else if(st>old){var g=missPay(s,f.ms);each(g,function(x){g[x]=Math.round(g[x]*.3/5)*5;});r.got=gainRes(s,g,1);r.pts=3;}s.ms[f.ms]=Math.max(old,st);goal(s,'win',1);}
s.pts+=r.pts;s.fight=null;return addRep(s,r);}
/* a giant comes to the canyon every week and stays until Saturday. what he lost stays lost, so several battles bring him down */
var BOSS=[{n:'גולם הצוק',x:'סלע שהתעורר. לאט, אבל כל מכה מפילה שורה שלמה',mix:[7,2,5,0],h:1.12,a:1.15,say:{rush:'הוא מרים את האגרופים',bows:'הוא נעצר לרגע',pack:'הסדקים שלו נסגרים'}},
{n:'עקרב הברונזה',x:'השריון שלו חלק. צריך לחכות לרגע שהזנב למעלה',mix:[6,4,6,0],h:.96,a:1.05,say:{rush:'הזנב עולה לעקיצה',bows:'הצבתות נפתחות',pack:'הוא נסגר בתוך השריון'}},
{n:'שור הגחלים',x:'דוהר ישר, ולא אוהב שעומדים מולו',mix:[10,4,2,0],h:.92,a:1.2,say:{rush:'הוא מוריד את הקרניים',bows:'הוא נושם אש ומתנשף',pack:'הוא מסתובב בתוך העשן'}},
{n:'נחש המדבר',x:'נעלם בחול וחוזר. הקשתות רואות אותו ראשונות',mix:[5,3,8,0],h:.9,a:1.1,say:{rush:'הוא מתכווץ לזינוק',bows:'הוא מזדקף ומביט',pack:'הוא צולל לתוך החול'}}];
var W0=Date.UTC(2026,11,26,22);// Sunday 27.12.2026, midnight in Israel
function weekNo(now){return Math.floor((now-W0)/(7*DAY));}
/** the giant of this week, or null in the first steps. he is as strong as our training ground allows, so he fits every camp */
function bossNow(s,now){if(s.over||s.guide<GUIDE.length||s.b.hq<2)return null;var w=weekNo(now);if(!s.bs||s.bs.w!==w)s.bs={w:w,i:((w%4)+4)%4,max:Math.round(Math.max(45,armyCap(s))*350*BOSS[((w%4)+4)%4].h),hp:1,got:0,cool:0,dead:0,n:0};return s.bs;}
function bossEnd(now){return W0+(weekNo(now)+1)*7*DAY;}
var BWAVES=15;
function bossBattle(s,f){var b=battle(mySide(s,f.A0,f.front),side({},1,1,0),1,1);b.w0=f.max;b.w=f.max*f.hp;b.boss=1;return b;}
function bossWave(b,R,f){var O=orderFx(f,b.turn),st=stance(f,b.turn);if(!b.turn)b.ma=.88+R()*.24;b.turn++;var arrows=b.turn<=2,ra=b.ma*(.88+R()*.24),hit=0,w1=b.w,k,la={},a;for(k=1;k<5;k++)hit+=b.A.n[k]*(k===4?17:k===2?(arrows?9:7.5):arrows?0:k===1?8.5:6.5);
hit*=ra*b.A.at*O.out*(st==='pack'&&O.k!=='fire'?.55:1);b.w=Math.max(0,b.w-hit);
// his blow: one heavy blow in every threat, little between them. holding the line takes most of it
var q=(b.turn+1)%HOLDS,heavy=!arrows&&st==='rush'&&q===1,pw=arrows?0:(heavy?.15:.022)*BOSS[f.bs].a*(.9+R()*.2)*(heavy&&O.k==='hold'?.3:heavy&&O.k==='charge'?1.25:1)/b.A.hp;
for(k=1;k<5;k++){la[k]=Math.min(b.A.n[k],b.A.n[k]*pw*(k===3?.75:k===4?1.1:1));b.A.n[k]-=la[k];if(b.A.n[k]<.3)b.A.n[k]=0;}
a=life(b.A)/(b.A.p0||1);b.la=a;b.ld=b.w/b.w0;if(b.w<=0)b.done='A';else if(a<.3)b.done='D';else if(b.turn>=BWAVES)b.done='T';
return{turn:b.turn,arrows:arrows,la:la,ld:{1:0,2:0,3:0,4:0},wall:w1-b.w,fell:b.w<=0,heavy:heavy,call:O.k,good:O.good,a:a,d:b.w/b.w0,done:b.done};}
function bossBlock(s,n,now){var z=bossNow(s,now);if(!z)return'עוד לא';if(z.dead)return'הענק הובס';if(s.fight)return'יש כבר קרב';if(z.cool>now)return'הצבא נח';if(sum(n)<5)return'לפחות 5 לוחמים';if(!can(s,marchCost(n)))return'חסר מזון לדרך';return'';}
function startBoss(s,n,front,now){for(var k=1;k<5;k++)n[k]=Math.min(s.army[k],Math.max(0,Math.floor(n[k]||0)));if(bossBlock(s,n,now))return null;var z=s.bs;pay(s,marchCost(n));for(k=1;k<5;k++)s.army[k]-=n[k];s.fight={kind:'att',bs:z.i,r:7,A0:clone(n),D0:{1:0,2:0,3:0,4:0},front:front||0,sk:1,wl:1,max:z.max,hp:z.hp,seed:(s.seed+now)%2147483647,t:now,k:0};return s.fight;}
function bossPay(s,j){var n=Math.round([90,130,180,420][j]*(1+.6*(s.b.hq-1))/10)*10;return{wood:n,stone:n,food:n,gold:Math.round(n*.6/10)*10};}
var BSTEP=[.75,.5,.25,0];
function endBoss(s,O,now,fled){var f=s.fight,b=O.b,mine=int(b.A.n),lost={},k;for(k=1;k<5;k++){mine[k]=Math.min(f.A0[k],mine[k]);lost[k]=f.A0[k]-mine[k];}var sp=split(lost,Math.min(.92,healed(s)+.2));for(k=1;k<5;k++)s.army[k]+=mine[k]+sp.back[k];
var z=s.bs,h0=f.hp,h1=b.w/b.w0,r={t:now,kind:'att',bs:f.bs,r:f.r,win:h1<=0,fled:!!fled,m0:clone(f.A0),dead:sp.dead,back:sp.back,h0:{1:0,2:0,3:0,4:0},hl:{1:0,2:0,3:0,4:0},from:Math.round(h0*100),wall0:1,wall:Math.max(h1>0?1:0,Math.round(h1*100)),log:O.log.map(function(w){return{a:Math.round(w.a*100),d:Math.round(w.d*100),call:w.call};}),got:{},took:{},pts:0,steps:0};
if(z&&z.w===weekNo(f.t)){z.hp=h1;z.n++;z.cool=now+3*H;while(z.got<4&&h1<=BSTEP[z.got]){each(gainRes(s,bossPay(s,z.got),1),function(x,v){r.got[x]=(r.got[x]||0)+v;});r.pts+=[6,8,10,40][z.got];z.got++;r.steps++;}if(h1<=0){z.dead=1;s.tro=(s.tro||0)+1;s.stat.boss=(s.stat.boss||0)+1;goal(s,'win',1);}}
s.pts+=r.pts;s.fight=null;return addRep(s,r);}

var E={MISS:MISS,MCOST:MCOST,missNext:missNext,missOpen:missOpen,missPts:missPts,missRule:missRule,missFight:missFight,missBlock:missBlock,startMission:startMission,missPay:missPay,BOSS:BOSS,BWAVES:BWAVES,BSTEP:BSTEP,bossNow:bossNow,bossEnd:bossEnd,bossBlock:bossBlock,startBoss:startBoss,bossPay:bossPay,battle:battle,side:side,theirSide:theirSide,
/** what stands on a mission or a giant: name, picture, words */
foeOf:function(f){return f.bs!==undefined?BOSS[f.bs]:RIV[f.r];},stanceT:function(f,q){return f.bs!==undefined?BOSS[f.bs].say[q]:STANCE[q].t;},H:H,M:M,DAY:DAY,DAYS:DAYS,RES:RES,RN:RN,U:U,B:B,BK:BK,MAXL:MAXL,LAB:LAB,LK:LK,RIV:RIV,GUIDE:GUIDE,TALES:TALES,fresh:fresh,sum:sum,clone:clone,rng:rng,has:has,protectedUntil:protectedUntil,dayNo:dayNo,workers:workers,idle:idle,slots:slots,perWorker:perWorker,rate:rate,cap:cap,hidden:hidden,armyCap:armyCap,inTraining:inTraining,room:room,builders:builders,buildCost:buildCost,buildTime:buildTime,buildBlock:buildBlock,build:build,trainEach:trainEach,canTrain:canTrain,gift:gift,train:train,studyCost:studyCost,studyTime:studyTime,studyBlock:studyBlock,study:study,trade:trade,can:can,rivArmy:rivArmy,rivSize:rivSize,rivWall:rivWall,rivLoot:rivLoot,rivSkill:rivSkill,score:score,table:table,place:place,seen:seen,scout:scout,scoutTime:scoutTime,scoutCost:scoutCost,TRIPS:TRIPS,tripMax:tripMax,tripGain:tripGain,trip:trip,away:away,FRESH:FRESH,chance:chance,defChance:defChance,healed:healed,marchCost:marchCost,attackBlock:attackBlock,startAttack:startAttack,openFight:openFight,wave:wave,STANCE:STANCE,ORD:ORD,FX:FX,stance:stance,orderBlock:orderBlock,order:order,orderFx:orderFx,OLEN:OLEN,OWAIT:OWAIT,findAt:findAt,takeFind:takeFind,taleOf:function(s){return TALES[s.day.tale];},endFight:endFight,autoFight:autoFight,life:life,plan:plan,newDay:newDay,goalPay:goalPay,goalState:goalState,claim:claim,taleFx:taleFx,tale:tale,sync:sync,guideStep:guideStep,advice:advice,best:best,want:want};
if(typeof module!=='undefined'&&module.exports)module.exports=E;else root.AE=E;
})(typeof window!=='undefined'?window:this);
