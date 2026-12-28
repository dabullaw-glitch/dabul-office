// Kingdom: one hero, saved in this browser. State and all the rules, no page code (also used by the balance test).
// K.s state, K.save(), K.stats(), K.sync() life and power refill by time, K.fight() a battle, K.travel() a trip on the map
(function(){
var D=KD,day=ilToday().key,R=Math.random;
var rnd=function(n){return Math.floor(R()*n);},pick=function(a){return a[rnd(a.length)];};
function wpick(w){var t=w.reduce(function(a,x){return a+x;},0),r=R()*t;for(var i=0;i<w.length;i++){r-=w[i];if(r<0)return i;}return w.length-1;}
// a merchant tries to bring something worth buying
function ware(p,min){var w;for(var i=0;i<5;i++){w=K.make({lvl:Math.max(p.lvl,s.lvl),min:min});if(K.better(w)>0)break;}return w;}
function fresh(){return{v:2,made:0,name:'',hero:'w',lvl:1,xp:0,hp:100,en:20,gold:120,pot:2,bot:0,gear:{head:1,body:1,weapon:1,shield:1,boots:1,amulet:1},wear:{head:{i:'h1',r:0},body:{i:'b1',r:0},weapon:{i:'w1',r:0},shield:{i:'s1',r:0},boots:{i:'f1',r:0},amulet:{i:'a1',r:0}},bag:[],u:1,free:0,pts:{atk:0,hp:0,agi:0},t:Date.now(),q:null,places:{},c:{wins:0,losses:0,block:0,ups:0,tries:0,stories:0,legend:0,visits:0,sold:0},ach:{},gift:{n:0,d:''},g:0,mates:{},on:[],flag:null,enc:null,pend:null,mq:0,at:'city',shop:null};}
var s=store.get('kingdom',null);
if(!s)s=fresh();
else if(s.v!==2){var o=s;s=fresh();['lvl','xp','hp','en','gold','pot','gear','t'].forEach(function(k){if(o[k]!==undefined)s[k]=o[k];});s.name=o.name||'';s.c.wins=o.wins||0;s.c.losses=o.losses||0;}
if(s.mq===undefined){s.mq=0;s.at='city';s.shop=null;}s.c.perfect=s.c.perfect||0;
var K=window.K={s:s,D:D,fresh:fresh,
rng:function(f){R=f;},rnd:rnd,
save:function(){store.set('kingdom',s);K.head();},
head:function(){if(typeof $$!=='undefined')$$('[data-gold]').forEach(function(e){e.textContent=Math.floor(s.gold).toLocaleString('en');});},
// items
base:function(w){return Math.round(D.ITEMS[w.i][4]*D.RAR[w.r][1]);},
val:function(k,w,l){w=w||s.wear[k];return K.base(w)+D.SLOTS[k][3]*((l||s.gear[k])-1);},
extra:function(w){var k=D.ITEMS[w.i][0],l=D.ITEMS[w.i][3],o={};if(w.r>=2)o[k==='amulet'?'agi':'luck']=1+Math.floor(l/3);if(w.r>=3)o[k==='weapon'?'def':'atk']=2+l;return o;},
price:function(w){return Math.round((26+D.ITEMS[w.i][3]*24)*[1,1.7,3,6][w.r]);},
sellp:function(w){return Math.round(K.price(w)*.3);},
make:function(o){o=o||{};var L=o.lvl||s.lvl,w=[72,22,5.4,.6],lu=K.stats().luck+(K.has('shahar')?6*K.mk('shahar'):0),r;w[1]+=lu*.8;w[2]+=lu*.3;w[3]+=lu*.05;if(o.min)for(var i=0;i<o.min;i++)w[i]=0;r=wpick(w);
var ids=Object.keys(D.ITEMS).filter(function(k){return D.ITEMS[k][3]<=L+1&&D.ITEMS[k][3]>=Math.min(L-4,6);});return{i:o.i||pick(ids),r:o.r===undefined?r:o.r,u:s.u++};},
// puts a find in the bag. a full bag sells the cheapest one by itself
put:function(w){w.n=1;s.bag.push(w);if(w.r===3)s.c.legend++;var out=null;if(s.bag.length>24){var m=s.bag.slice(0,-1).sort(function(a,b){return K.price(a)-K.price(b);})[0];s.bag.splice(s.bag.indexOf(m),1);s.gold+=K.sellp(m);out=m;}K.save();return out;},
wear:function(w){var k=D.ITEMS[w.i][0],i=s.bag.indexOf(w),old=s.wear[k];if(i<0)return;s.bag.splice(i,1);s.wear[k]=w;delete w.n;old.u=old.u||s.u++;delete old.n;s.bag.push(old);if(s.g===1)s.g=2;K.save();},
sell:function(w){var i=s.bag.indexOf(w);if(i<0)return 0;s.bag.splice(i,1);var p=K.sellp(w);s.gold+=p;s.c.sold++;s.q.sell++;K.save();return p;},
better:function(w){var k=D.ITEMS[w.i][0];return K.base(w)-K.base(s.wear[k]);},
// companions
has:function(id){return s.on.indexOf(id)>=0;},
mlvl:function(id){var m=s.mates[id];return m?Math.min(5,1+Math.floor(m.w/6)):0;},
mk:function(id){return 1+(K.mlvl(id)-1)*.18;},
slotsOn:function(){return s.lvl>=8?2:1;},
hire:function(id){var m=D.MATES.filter(function(x){return x.id===id;})[0];if(s.mates[id]||s.lvl<m.lvl||s.gold<m.cost)return false;s.gold-=m.cost;s.mates[id]={w:0,out:0};if(s.on.length<K.slotsOn())s.on.push(id);K.save();return true;},
join:function(id){var i=s.on.indexOf(id);if(i>=0)s.on.splice(i,1);else{if(s.mates[id].out)return false;s.on.push(id);while(s.on.length>K.slotsOn())s.on.shift();}K.save();return true;},
WATCH:20*60000,
watch:function(id){if(!s.mates[id]||s.mates[id].out||K.has(id))return false;s.mates[id].out=Date.now()+K.WATCH;K.save();return true;},
back:function(id){var m=s.mates[id];if(!m.out||Date.now()<m.out)return 0;m.out=0;m.w++;var g=Math.round((16+s.lvl*9)*K.mk(id));s.gold+=g;K.save();return g;},
// the hero
stats:function(){var g=s.wear,o={atk:12+s.lvl*2+s.pts.atk*3+K.val('weapon'),def:K.val('head')+K.val('body')+K.val('shield'),agi:K.val('boots')+s.pts.agi*2,luck:K.val('amulet')};for(var k in g){var x=K.extra(g[k]);for(var a in x)o[a]+=x[a];}if(s.on.indexOf('rotem')>=0)o.def+=Math.round((5+s.lvl*2)*K.mk('rotem'));o.maxHp=100+(s.lvl-1)*12+s.pts.hp*14;o.maxEn=20+Math.min(10,s.lvl-1);o.need=K.need(s.lvl);o.crit=Math.min(40,Math.round(o.luck*1.5));o.dodge=Math.min(28,Math.round(o.agi*.9));return o;},
need:function(l){return Math.round(70+l*l*24+Math.max(0,l-4)*70);},
sync:function(){var n=Date.now(),st=K.stats(),dt=Math.max(0,n-s.t);s.hp=Math.min(st.maxHp,s.hp+dt*st.maxHp/300000);s.en=Math.min(st.maxEn,Math.max(s.en,0)+dt/120000);s.t=n;},
potv:function(){return 40+(s.lvl-1)*7;},innp:function(){return 12+s.lvl*4;},
drink:function(F){if(!s.pot||F&&F.drunk>=2)return 0;var m=K.stats().maxHp;if(s.hp>=m-1)return 0;s.pot--;if(F)F.drunk++;var v=Math.min(m-s.hp,K.potv());s.hp+=v;K.save();return Math.round(v);},
inn:function(){var c=K.innp(),m=K.stats().maxHp;if(s.hp>=m-1)return'full';if(s.gold<c){if(s.hp>=m*.6)return'poor';s.hp=m*.6;K.save();return'soup';}s.gold-=c;s.hp=m;K.save();return'ok';},
train:function(k){if(!s.free)return false;s.free--;s.pts[k]++;if(k==='hp')s.hp+=14;K.save();return true;},
MAX:15,
cost:function(k){var g=s.gear[k];return 30+g*g*20;},
chance:function(k){return Math.min(100,Math.max(40,100-(s.gear[k]-1)*6)+(K.has('rotem')?8:0));},
upgrade:function(k,b){var c=K.cost(k);if(s.gear[k]>=K.MAX)return'max';if(s.gold<c)return'gold';s.gold-=c;s.c.tries++;s.q.up++;var ok=R()*100<K.chance(k)+(b||0);if(ok){s.gear[k]++;s.c.ups++;}if(s.g===2)s.g=3;K.save();return ok?'ok':'fail';},
gain:function(x,g){s.xp+=Math.round(x);s.gold=Math.max(0,s.gold+Math.round(g));var up=0;while(s.xp>=K.need(s.lvl)){s.xp-=K.need(s.lvl);s.lvl++;s.free++;up++;var t=K.stats();s.hp=t.maxHp;s.en=Math.max(s.en,t.maxEn);}K.save();return up;},
opened:function(l){return D.PLACES.filter(function(p){return p.lvl===l;}).map(function(p){return p.n;});},
// quests of the day and daily gift
quests:function(){var t=[0,1,2];if(s.c.wins>2||s.lvl>1){var r=dailyRnd('kq'),a=D.QUESTS.map(function(x,i){return i;});t=[];while(t.length<3){var i=a.splice(Math.floor(r()*a.length),1)[0];if(!t.some(function(j){return D.QUESTS[j][0]===D.QUESTS[i][0];}))t.push(i);}}return s.q.set=s.q.set||t;},
claim:function(i){var q=D.QUESTS[i];if(s.q[q[0]]>=q[1]&&!s.q.got[i]){s.q.got[i]=1;s.gold+=q[3];K.save();return true;}return false;},
giftReady:function(){return s.gift.d!==day;},
gift:function(){if(!K.giftReady())return null;var g=D.DAILY[s.gift.n%7][1],o={};s.gift.n++;s.gift.d=day;if(g.g){o.gold=g.g+(s.lvl-1)*10;s.gold+=o.gold;}if(g.p)s.pot+=g.p;if(g.b)s.bot+=g.b;if(g.it){o.item=K.make({min:g.it});K.put(o.item);}if(s.g===4)K.graduate();K.save();return o;},
graduate:function(){s.g=5;s.gold+=60;s.pot+=2;},
// first minute steps, 0 battle, 1 wear, 2 forge, 3 map, 4 gift, 5 done. steps done early are passed
step:function(){if(s.g===0&&s.c.wins+s.c.losses>0)s.g=1;if(s.g===1&&!s.bag.some(function(w){return K.better(w)>0;}))s.g=2;if(s.g===2&&s.c.tries>0)s.g=3;if(s.g===3&&s.c.visits>0)s.g=4;return s.g;},
BOTTLE:70,
bottle:function(){if(!s.bot)return false;s.bot--;s.en+=10;K.save();return true;},
// achievements. returns the new ones
count:function(k){return k==='lvl'?s.lvl:k==='places'?Object.keys(s.places).length:k==='mates'?Object.keys(s.mates).length:k==='flag'?(s.flag?1:0):s.c[k]||0;},
check:function(){var n=[];D.ACH.forEach(function(a){if(!s.ach[a[0]]&&K.count(a[3])>=a[4]){s.ach[a[0]]=1;s.gold+=a[5];n.push(a);}});if(n.length)K.save();return n;},
// the map
open:function(p){return s.lvl>=p.lvl&&(!p.east||!!s.c.b_keeper);},
bossLvl:function(p){return p.boss?D.FOES[p.boss].boss+9*(s.c['b_'+p.boss]||0):99;},bossDue:function(p){return!!p.boss&&K.open(p)&&s.lvl>=K.bossLvl(p);},
trip:function(p){return Math.max(1,p.cost-(K.has('shahar')?1:0));},
unit:function(){return 14+s.lvl*5;},xunit:function(){return 11+s.lvl*4;},
travel:function(id,boss){var p=D.PLACES.filter(function(x){return x.id===id;})[0],c=K.trip(p);K.sync();if(!K.open(p)||s.en<c||boss&&!K.bossDue(p))return null;s.en-=c;var m=s.places[id]=s.places[id]||{n:0,st:[],mem:[],fav:0};m.n++;s.c.visits++;s.q.visit++;if(s.g===3)s.g=4;
var L=Math.max(p.lvl,Math.min(s.lvl,p.lvl+4)),left=D.STORIES[id].map(function(x,i){return i;}).filter(function(i){return m.st.indexOf(i)<0;}),e;
if(boss){var bl=K.bossLvl(p);e={k:'boss',foe:p.boss,lvl:Math.max(bl,Math.min(s.lvl,bl+2))};}
else if(left.length&&(m.n===1||R()<.5))e={k:'story',i:left[0]};
else{var t=wpick([46,30,24]);if(t===0){var fo=p.foes.filter(function(k){return D.FOES[k].lvl<=Math.max(s.lvl,p.lvl);});e={k:'fight',foe:pick(fo.length?fo:p.foes),lvl:L};}
else if(t===1){var g=R();e={k:'find',i:rnd(p.f.length)};if(g<.4)e.gold=Math.round(K.unit()*(.8+R()));else if(g<.62)e.pot=1+(R()<.3?1:0);else e.item=K.make({lvl:Math.max(p.lvl,s.lvl)});}
else e={k:'shop',w:[ware(p,0),ware(p,1)],off:m.fav?.8:1,sold:[]};}
e.p=id;s.enc=e;if(e.k==='find'){if(e.gold)s.gold+=e.gold;if(e.pot)s.pot+=e.pot;if(e.item)K.put(e.item);e.up=K.gain(K.xunit()*.6,0);}K.save();return e;},
// from the meeting to the battle page. leave gives it up
accept:function(){var e=s.enc;s.pend={foe:e.foe,lvl:e.lvl,p:e.p,boss:e.k==='boss'?1:0};s.enc=null;K.save();},leave:function(){s.enc=null;s.pend=null;K.save();},
odds:function(ch){var t=K.stats(),v=ch[0]==='luck'?t.luck*1.3:ch[0]==='agi'?t.agi*1.3:Math.max(0,(t.atk-28)*.5);return Math.round(Math.min(92,ch[1]+v));},
// one choice in a story
choose:function(j){var e=s.enc,m=s.places[e.p],S=D.STORIES[e.p][e.i],r=S.o[j][1],ok=null;if(r.ch){ok=R()*100<K.odds(r.ch);r=ok?r.a:r.b;}
if(r.g<0&&s.gold<-r.g*K.unit())return null;m.st.push(e.i);if(r.m)m.mem.push(r.m);if(r.fav)m.fav=1;s.c.stories++;s.enc=null;var o={t:r.t,ok:ok,l:[]},mx=K.stats().maxHp;
if(r.g){o.gold=Math.round(r.g*K.unit());}if(r.x)o.xp=Math.round(r.x*K.xunit());if(r.h){var b=s.hp;s.hp=Math.max(5,Math.min(mx,s.hp+mx*r.h/100));o.hp=Math.round(s.hp-b);}
if(r.e){s.en=Math.max(0,s.en+r.e);o.en=r.e;}if(r.p){s.pot+=r.p;o.pot=r.p;}if(r.it!==undefined){o.item=K.make({min:r.it});K.put(o.item);}
if(r.f){o.foe=r.f;s.pend={foe:r.f,lvl:Math.max(D.PLACES.filter(function(x){return x.id===e.p;})[0].lvl,s.lvl),p:e.p,story:1};}
o.up=K.gain(o.xp||0,o.gold||0);return o;},
buy:function(i){var e=s.enc,w=e.w[i],c=Math.round(K.price(w)*e.off);if(e.sold.indexOf(i)>=0||s.gold<c)return false;s.gold-=c;e.sold.push(i);K.put(w);return true;},
buyPot:function(){if(s.gold<25)return false;s.gold-=25;s.pot++;K.save();return true;},
buyBottle:function(){if(s.gold<K.BOTTLE)return false;s.gold-=K.BOTTLE;s.bot++;K.save();return true;},
// court opponents that are open now
court:function(){return Object.keys(D.FOES).filter(function(k){var f=D.FOES[k];return f.boss?s.c['b_'+k]>0:true;}).map(function(k){return{id:k,open:s.lvl>=D.FOES[k].lvl};});},
fight:fight,
// growth of the opponents, set by the balance test
foeHp:function(l){var a=Math.min(l,10);return 89+13*a+1.9*a*a+(l-a)*26;},foeAtk:function(l){var a=Math.min(l,10);return 23.5+7*a+.46*a*a+(l-a)*8;}};
// ---------- battle ----------
function fight(id,lvl){var f=D.FOES[id],F={id:id,f:f,lvl:lvl,turn:1,cd:0,over:0,drunk:0,max:Math.round(K.foeHp(lvl)*f.hp),blocks:0},st=0;
F.hp=F.max;F.angry=function(){return f.boss&&F.hp<F.max/2;};
function zone(){var a=F.angry();
if(f.tr==='order')return a?3-(F.turn-1)%4:(F.turn-1)%4;
if((f.tr==='mirror'||f.tr==='mirror2')&&F.lg!==undefined&&R()<(f.tr==='mirror'?.72:.78)){var o=[0,1,2,3].filter(function(z){return z!==F.lg&&z!==F.lg+1;});return pick(o);}
return wpick(f.z);}
function guard(){if((f.tr==='mirror'||f.tr==='mirror2')&&F.ls!==undefined&&R()<(f.tr==='mirror'?.55:.68)){var o=[0,1,2].filter(function(g){return g===F.ls||g+1===F.ls;});return pick(o);}return wpick(f.g);}
F.plan=function(){var n={z:[zone()],g:guard(),m:1},t='';
if(f.tr==='double'&&F.turn%3===0||f.tr==='double2'&&F.turn%2===0){n.z.push(wpick(f.z));n.m=.72;t=f.n+' מתכופף. עכשיו הוא ינשך פעמיים, בעיקר למטה';}
if(f.tr==='heavy'&&F.turn%4===0){n.z=[R()<.5?0:1];n.m=1.9;t=f.n+' הרים אגרוף. מכה כבדה בדרך, לראש או לחזה';}
if(f.tr==='heavy'&&F.turn%4===3)t='האגרוף של '+f.n+' מתחיל לעלות';
if(f.tr==='order')t=F.angry()?'הגחלים בוערות. עכשיו הסדר הפוך: מלמטה למעלה':F.turn===1?'הוא מכה לפי סדר: ראש, חזה, צד, רגליים':'';
if((f.tr==='mirror'||f.tr==='mirror2')&&F.lg!==undefined)t='הוא מסתכל על מה שנשאר פתוח בסיבוב הקודם';
if(f.tr==='dodge'&&F.turn%3===1)t='הוא חג מעל הראש שלך';
if(K.has('haruv')&&F.turn%3===1)t='חרוב נובח: המכה הבאה תבוא אל '+['הראש','החזה','הצד','הרגליים'][n.z[0]];
F.next=n;F.tell=t||f.h;};
F.my=function(p){var t=K.stats(),d=t.atk*.55+rnd(8),c=R()*100<t.crit;d*=p?1.7:1;if(c)d*=1.5;if(f.tr==='heavy'&&!p)d*=.9;return[Math.round(d),c];};
F.his=function(m){var t=K.stats(),L=F.lvl;return Math.max(5+Math.floor(L/2),Math.round((K.foeAtk(L)*f.atk*(F.angry()?1.18:1)+rnd(11)-t.def*.22)*(m||1)));};
// one round. returns a list of events: {who:'me'|'foe'|'mate', k:'hit'|'block'|'miss'|'heal'|'guard', z, d, crit, p}
F.round=function(S,G,p){var ev=[],n=F.next,t=K.stats(),d,x;p=p&&!F.cd;
if(f.tr==='dodge'&&R()<.13)ev.push({who:'me',k:'miss',z:S,p:p});
else if(S===n.g||S===n.g+1){x=F.my(p);d=Math.round(x[0]*(p?.4:.16));F.hp-=d;ev.push({who:'me',k:'block',z:S,d:d,p:p});}
else{x=F.my(p);d=x[0];F.hp-=d;ev.push({who:'me',k:'hit',z:S,d:d,crit:x[1],p:p});if(p)s.q.power++;}
if(F.hp>0&&K.has('ella')&&F.turn%3===0){d=Math.round((7+s.lvl*2.6)*K.mk('ella'))+rnd(4);F.hp-=d;ev.push({who:'mate',id:'ella',k:'hit',d:d});}
if(F.hp>0)n.z.forEach(function(z,i){if(s.hp<=0)return;var bl=z===G||z===G+1;
if(bl){d=Math.max(2,Math.round(F.his(n.m)*.13));s.hp-=d;s.c.block++;s.q.block++;ev.push({who:'foe',k:'block',z:z,d:d,heavy:n.m>1.5});}
else if(R()*100<t.dodge)ev.push({who:'foe',k:'miss',z:z});
else if(K.has('gur')&&F.turn>=(F.gur||2)){F.gur=F.turn+(K.mlvl('gur')>=4?3:4);ev.push({who:'mate',id:'gur',k:'guard',z:z});}
else{d=F.his(n.m);s.hp-=d;ev.push({who:'foe',k:'hit',z:z,d:d,heavy:n.m>1.5});}});
if(F.hp>0&&s.hp>0&&K.has('yohai')&&s.hp<t.maxHp/2&&F.turn>=(F.yo||1)){F.yo=F.turn+3;d=Math.min(t.maxHp-s.hp,Math.round(t.maxHp*.11*K.mk('yohai')));s.hp+=d;ev.push({who:'mate',id:'yohai',k:'heal',d:Math.round(d)});}
F.hp=Math.max(0,F.hp);s.hp=Math.max(0,s.hp);F.lg=G;F.ls=S;F.cd=p?2:Math.max(0,F.cd-1);F.turn++;s.t=Date.now();
if(!F.hp)F.over=1;else if(!s.hp)F.over=2;else F.plan();K.save();return ev;};
// closes the battle. returns the loot
F.end=function(){var w=F.over===1,o={win:w},L=F.lvl,first=!!f.boss&&!!(s.pend&&s.pend.boss);
s.pend=null;if(w){o.xp=Math.round((26+L*8)*f.rw*(first||!f.boss?1:.55));o.gold=Math.round((18+L*7)*f.rw*(first||!f.boss?1:.5)*(.9+R()*.2));s.c.wins++;s.q.win++;
if(f.boss){s.c['b_'+id]=(s.c['b_'+id]||0)+1;}s.on.forEach(function(m){s.mates[m].w++;});
var t=K.stats();if(s.c.wins===1)o.item=K.make({i:'h2',r:0});else if(first)o.item=K.make({min:2});else if(R()*100<17+t.luck*.6)o.item=K.make({});
if(o.item)K.put(o.item);else if(R()<.2){o.pot=1;s.pot++;}
var h=Math.round(Math.min(t.maxHp-s.hp,t.maxHp*.15));s.hp+=h;o.rest=h;}
else{s.c.losses++;o.xp=Math.round((8+L*2));o.gold=0;s.hp=Math.round(K.stats().maxHp*.25);}
o.up=K.gain(o.xp,o.gold);return o;};
F.plan();return F;}
// chance against an opponent, by playing it many times with simple choices. does not touch the state
K.odd=function(id,lvl,N){var keep=JSON.stringify(s),sv=K.save,w=0;N=N||160;K.save=function(){};var hp=s.hp,q=JSON.stringify(s.q),c=JSON.stringify(s.c);
for(var i=0;i<N;i++){s.hp=hp;var F=fight(id,lvl),z=D.FOES[id].z,bg=[0,1,2].sort(function(a,b){return z[b]+z[b+1]-z[a]-z[a+1];});while(!F.over)F.round(rnd(4),R()<.6?bg[0]:rnd(3),!F.cd);if(F.over===1)w++;}
var k=JSON.parse(keep);s.hp=k.hp;s.q=JSON.parse(q);s.c=JSON.parse(c);s.t=k.t;K.save=sv;return Math.max(1,Math.min(99,Math.round(w/N*100)));};
if(!s.q||s.q.d!==day||!s.q.got)s.q={d:day,got:{}};['win','up','visit','block','power','sell'].forEach(function(k){s.q[k]=s.q[k]||0;});
K.sync();K.quests();K.save();
})();
