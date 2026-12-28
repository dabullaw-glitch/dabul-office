// Kingdom: one hero, saved in this browser. State and all the rules, no page code (also used by the balance test).
// K.s state, K.save(), K.stats(), K.sync() life and power refill by time, K.fight() a battle, K.travel() a trip on the map
(function(){
var D=KD,day=ilToday().key,R=Math.random;
var rnd=function(n){return Math.floor(R()*n);},pick=function(a){return a[rnd(a.length)];};
function wpick(w){var t=w.reduce(function(a,x){return a+x;},0),r=R()*t;for(var i=0;i<w.length;i++){r-=w[i];if(r<0)return i;}return w.length-1;}
// a merchant tries to bring something worth buying
function ware(p,min){var w;for(var i=0;i<5;i++){w=K.make({lvl:Math.max(p.lvl,s.lvl),min:min});if(K.better(w)>0)break;}return w;}
function fresh(){return{v:2,made:0,name:'',hero:'w',lvl:1,xp:0,hp:100,en:20,gold:120,pot:2,bot:0,gear:{head:1,body:1,weapon:1,shield:1,boots:1,amulet:1},wear:{head:{i:'head1',r:0},body:{i:'body1',r:0},weapon:{i:'sword1',r:0},shield:{i:'shield1',r:0},boots:{i:'boots1',r:0},amulet:{i:'amulet1',r:0}},iron:0,col:{},circ:0,gv:1,bag:[],u:1,free:0,pts:{atk:0,hp:0,agi:0},t:Date.now(),q:null,places:{},c:{wins:0,losses:0,block:0,ups:0,tries:0,stories:0,legend:0,visits:0,sold:0},ach:{},gift:{n:0,d:''},g:0,mates:{},on:[],flag:null,enc:null,pend:null,mq:0,at:'city',shop:null};}
var s=store.get('kingdom',null);
if(!s)s=fresh();
else if(s.v!==2){var o=s;s=fresh();['lvl','xp','hp','en','gold','pot','gear','t'].forEach(function(k){if(o[k]!==undefined)s[k]=o[k];});s.name=o.name||'';s.c.wins=o.wins||0;s.c.losses=o.losses||0;}
// saved games from before the big armoury: every piece becomes one of the new ones and keeps its strength
if(!s.gv){Object.keys(s.wear).forEach(function(k){var w=s.wear[k];w.i=D.OLD[w.i]||w.i;w.l=Math.max(0,(s.gear[k]||1)-1);});(s.bag||[]).forEach(function(w){w.i=D.OLD[w.i]||w.i;});if(s.shop)s.shop=null;if(s.enc&&s.enc.k==='shop')s.enc=null;if(s.enc&&s.enc.item)s.enc.item.i=D.OLD[s.enc.item.i]||s.enc.item.i;s.iron=6;s.col={};s.circ=0;s.gv=1;}
if(s.mq===undefined){s.mq=0;s.at='city';s.shop=null;}s.c.perfect=s.c.perfect||0;
var K=window.K={s:s,D:D,fresh:fresh,
mods:[],rng:function(f){R=f;},rnd:rnd,
save:function(){store.set('kingdom',s);K.head();},
head:function(){if(typeof $$!=='undefined')$$('[data-gold]').forEach(function(e){e.textContent=Math.floor(s.gold).toLocaleString('en');});},
// items. w: i kind, r rarity, l how many times it was strengthened, u its number, n new
fam:function(w){return D.WF[(w||s.wear.weapon).i];},tier:function(w){return D.tier(w.i);},
pow:function(){return D.TIER[K.tier(s.wear.weapon)-1][3]||'';},
base:function(w){return Math.round(D.ITEMS[w.i][4]*D.RAR[w.r][1]);},
grow:function(w){return D.SLOTS[D.ITEMS[w.i][0]][3]*(1+.05*(D.tier(w.i)-1));},
val:function(k,w,l){w=w||s.wear[k];return K.base(w)+Math.round(K.grow(w)*((l||(w.l||0)+1)-1));},
extra:function(w){var k=D.ITEMS[w.i][0],l=D.ITEMS[w.i][3],o={};if(w.r>=2)o[k==='amulet'?'agi':'luck']=1+Math.floor(l/4);if(w.r>=3)o[k==='weapon'?'def':'atk']=2+l;return o;},
kp:function(L,k){return(40+14*Math.pow(L,1.75))*(k==='weapon'?1.4:k==='boots'||k==='amulet'?.8:1);},
price:function(w){return Math.round(K.kp(D.ITEMS[w.i][3],D.ITEMS[w.i][0])*[1,2.2,4.5,10][w.r]*(1+.12*(w.l||0))/5)*5;},
sellp:function(w){return Math.max(5,Math.round(K.price(w)*.25));},
ironp:function(w){return Math.ceil(D.tier(w.i)/2)+w.r*2+Math.floor((w.l||0)/2);},
make:function(o){o=o||{};var L=o.lvl||s.lvl,w=[72,22,5.4,.6],lu=K.stats().luck+(K.has('shahar')?6*K.mk('shahar'):0),r;w[1]+=lu*.8;w[2]+=lu*.3;w[3]+=lu*.05;if(o.min)for(var i=0;i<o.min;i++)w[i]=0;r=wpick(w);if(o.i)return{i:o.i,r:o.r===undefined?r:o.r,u:s.u++};
var top=0;D.TIER.forEach(function(x,i){if(x[1]<=L+1)top=i+1;});var t=Math.max(1,top-(o.min>1?0:wpick([45,35,20]))),k=wpick([36,13,15,14,11,11]),f=k?['head','body','shield','boots','amulet'][k-1]:pick(Object.keys(D.FAM));return{i:f+t,r:o.r===undefined?r:o.r,u:s.u++};},
seen:function(w){if(!s.col[w.i]){s.col[w.i]=1;}},
// puts a find in the bag. a full bag sells the cheapest one by itself
put:function(w){w.n=1;s.bag.push(w);K.seen(w);K.ev('find');if(w.r===3)s.c.legend++;var out=null;if(s.bag.length>40+(s.hm&&s.hm.chest?20:0)){var m=s.bag.slice(0,-1).sort(function(a,b){return K.price(a)-K.price(b);})[0];s.bag.splice(s.bag.indexOf(m),1);s.gold+=K.sellp(m);out=m;}K.save();return out;},
gs:function(){for(var k in s.wear)s.gear[k]=(s.wear[k].l||0)+1;},
// moving the strength from the old piece to the new one
movep:function(w){var o=s.wear[D.ITEMS[w.i][0]],n=Math.min(o.l||0,K.cap(w)-1)-(w.l||0);return n>0?Math.round(20*n*(1+D.tier(w.i)*.5)):0;},
wear:function(w,mv){var k=D.ITEMS[w.i][0],i=s.bag.indexOf(w),old=s.wear[k];if(i<0)return;if(mv){var c=K.movep(w);if(c&&s.gold>=c){s.gold-=c;w.l=Math.min(old.l||0,K.cap(w)-1);old.l=0;}}s.bag.splice(i,1);s.wear[k]=w;delete w.n;old.u=old.u||s.u++;delete old.n;s.bag.push(old);K.gs();if(s.g===1)s.g=2;K.save();},
sell:function(w){var i=s.bag.indexOf(w);if(i<0)return 0;s.bag.splice(i,1);var p=K.sellp(w);s.gold+=p;s.c.sold++;s.q.sell++;K.save();return p;},
melt:function(w){var i=s.bag.indexOf(w);if(i<0)return 0;s.bag.splice(i,1);var p=K.ironp(w);s.iron+=p;K.save();return p;},
better:function(w){var k=D.ITEMS[w.i][0],c=s.wear[k],m=Math.min(c.l||0,K.cap(w)-1);return K.val(k,w,Math.max(w.l||0,m)+1)-K.val(k);},
// three of one kind and one rarity become one that is rarer
fuse:function(a){if(a.length!==3||a[0].r>2||a.some(function(w){return s.bag.indexOf(w)<0||w.r!==a[0].r||D.ITEMS[w.i][0]!==D.ITEMS[a[0].i][0];}))return null;var b=a.slice().sort(function(x,y){return D.tier(y.i)-D.tier(x.i)||(y.l||0)-(x.l||0);})[0],c=K.fusep(a);if(s.gold<c)return null;s.gold-=c;a.forEach(function(w){s.bag.splice(s.bag.indexOf(w),1);});var n={i:b.i,r:b.r+1,l:b.l||0,u:s.u++};K.put(n);return n;},
fusep:function(a){return Math.round(K.kp(D.ITEMS[a[0].i][3],'body')*.5*(1+a[0].r));},
// the shop: every kind up to your level, simple make only
canBuy:function(id){return s.lvl>=D.ITEMS[id][3];},
buyNew:function(id){var w={i:id,r:0,u:0},c=K.price(w);if(!K.canBuy(id)||s.gold<c)return null;s.gold-=c;w.u=s.u++;K.put(w);return w;},
set:function(){var n={},b=0;for(var k in s.wear){var t=D.tier(s.wear[k].i);n[t]=(n[t]||0)+1;}for(var t2 in n)if(n[t2]>=4)b={t:+t2,n:n[t2],b:D.SET[n[t2]]};return b;},
// contracts
ev:function(k,x,n){var c=s.con;if(!c)return;c.l.forEach(function(q){if(q.k===k&&(k!=='foe'||q.f===x)&&q.h<q.n){q.h=Math.min(q.n,q.h+(n||1));if(q.h===q.n)K.condone=q;}});},
newCon:function(){var u=s.con.l.map(function(q){return q.k+(q.f||'');}),x,o,i=0;do{x=pick(D.CON);if(x[0]==='deep'&&s.lvl<4)continue;var sz=wpick([45,35,20]);o={k:x[0],n:x[2][sz],h:0,z:sz,w:x[3]*(1+sz*.7)};if(x[0]==='foe'){var f=K.court().filter(function(c){return c.open&&!D.FOES[c.id].boss;}).slice(-6);o.f=pick(f).id;}}while((!o||u.indexOf(o.k+(o.f||''))>=0)&&i++<40);return o;},
conFix:function(){var c=s.con;if(c&&c.l)c.l=c.l.map(function(q){return q||{k:'win',n:3,h:3,z:1,w:1.2};});},
cons:function(){if(!s.con)s.con={l:[],d:0};K.conFix();while(s.con.l.length<3)s.con.l.push(K.newCon());return s.con.l;},
conText:function(q){return D.CON.filter(function(x){return x[0]===q.k;})[0][1].replace('#',q.n).replace('@',q.f?D.FOES[q.f].n:'');},
conGold:function(q){return Math.round(K.unit()*2.2*q.w/5)*5;},conIron:function(q){return 1+q.z*2+Math.floor(s.lvl/8);},
conDone:function(q){var i=s.con.l.indexOf(q);if(i<0||q.h<q.n)return null;var o={gold:K.conGold(q),iron:K.conIron(q)};s.con.l.splice(i,1);s.con.l.splice(i,0,K.newCon());s.con.d++;s.iron+=o.iron;o.up=K.gain(K.xunit()*1.5*q.w,o.gold);if(s.con.d%5===0){o.item=K.make({min:s.con.d%20===0?3:s.con.d%10===0?2:1});K.put(o.item);}K.save();return o;},
// the book of gear
colN:function(){return Object.keys(s.col).length;},
colGift:function(){var n=s.colg||0,g=D.COL[n];return g&&K.colN()>=g[0]?g:null;},
colTake:function(){var g=K.colGift();if(!g)return null;s.colg=(s.colg||0)+1;var r=g[1],o={gold:r.g||0,iron:r.f||0};s.gold+=o.gold;s.iron+=o.iron;if(r.it!==undefined){o.item=K.make({min:r.it});K.put(o.item);}K.save();return o;},
// the deep tower: three entries a day, a stair every ten floors
deep:function(){var d=s.deep;if(!d)d=s.deep={d:day,k:3,best:0,at:0};if(d.d!==day){d.d=day;d.k=3;}return d;},
deepFrom:function(){return Math.floor(K.deep().best/10)*10+1;},
deepIn:function(from){var d=K.deep();if(d.k<1)return 0;d.k--;d.at=from||K.deepFrom();K.save();return d.at;},
deepWin:function(){var d=K.deep(),n=d.at,o={n:n};d.best=Math.max(d.best,n);K.ev('deep');if(n%5===0){o.iron=2+Math.floor(n/5);s.iron+=o.iron;o.item=K.make({min:n%10===0?2:1,lvl:Math.max(s.lvl,D.deepLvl(n))});K.put(o.item);}var m=K.stats().maxHp;s.hp=Math.min(m,s.hp+m*.1);d.at=n+1;K.save();return o;},
// all seven flames burn: the next circle, everything stronger
canCircle:function(){return D.FLAMES.every(function(f){return f[2](s);})&&s.mq>=D.MAIN.length;},
circle:function(){if(!K.canCircle())return false;s.circ=(s.circ||0)+1;s.cg=s.cg||{};['keeper','white','mask','queen','dragon'].forEach(function(b){s.cg[b]=(s.cg[b]||0)+(s.c['b_'+b]||0);s.c['b_'+b]=0;});s.c.stories=0;s.places={};s.fl=0;s.mq=D.MAIN.map(function(q){return q.go;}).indexOf('gesher');s.at='city';s.enc=null;s.pend=null;K.shift();K.save();return true;},
shift:function(){var c=(s.circ||0)*12;D.PLACES.forEach(function(p){p.lvl=p.l0+(c&&p.l0<4?c-1:c);});for(var k in D.FOES){var f=D.FOES[k];if(f.b0)f.boss=f.b0+c;}},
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
stats:function(){var g=s.wear,st=K.set(),o={atk:12+s.lvl*2+s.pts.atk*3+K.val('weapon'),def:K.val('head')+K.val('body')+K.val('shield'),agi:K.val('boots')+s.pts.agi*2,luck:K.val('amulet'),hpm:1,crx:0,dgx:0,enx:0};for(var k in g){var x=K.extra(g[k]);for(var a in x)o[a]+=x[a];}if(st){o.atk*=1+st.b;o.def*=1+st.b;o.atk=Math.round(o.atk);o.def=Math.round(o.def);}if(s.cup){o.atk=Math.round(o.atk*(1+(s.cup.atk||0)/100));o.def=Math.round(o.def*(1+(s.cup.def||0)/100));}if(s.on.indexOf('rotem')>=0)o.def+=Math.round((5+s.lvl*2)*K.mk('rotem'));K.mods.forEach(function(f){f(o,s);});o.maxHp=Math.round((100+(s.lvl-1)*12+s.pts.hp*14)*o.hpm*(st?1+st.b:1)*(1+(s.cup&&s.cup.hp||0)/100));o.maxEn=20+Math.min(10,s.lvl-1)+o.enx;o.need=K.need(s.lvl);o.fam=K.fam();o.pow=K.pow();o.crit=Math.min(45,Math.round(o.luck*1.5))+(o.fam==='dagger'?14:0)+(o.pow==='crit'?6:0)+o.crx;o.dodge=Math.min(28,Math.round(o.agi*.9))+(o.fam==='spear'?6:0)+o.dgx;return o;},
need:function(l){return Math.round(70+l*l*24+Math.max(0,l-4)*70);},
sync:function(){var n=Date.now(),st=K.stats(),dt=Math.max(0,n-s.t);s.hp=Math.min(st.maxHp,s.hp+dt*st.maxHp/(s.hm&&s.hm.fire?150000:300000));s.en=Math.min(st.maxEn,Math.max(s.en,0)+dt/120000);s.t=n;},
potv:function(){return 40+(s.lvl-1)*7;},innp:function(){return 12+s.lvl*4;},
drink:function(F){if(!s.pot||F&&F.drunk>=2)return 0;var m=K.stats().maxHp;if(s.hp>=m-1)return 0;s.pot--;if(F)F.drunk++;var v=Math.min(m-s.hp,K.potv());s.hp+=v;K.save();return Math.round(v);},
inn:function(){var c=K.innp(),m=K.stats().maxHp;if(s.hp>=m-1)return'full';if(s.gold<c){if(s.hp>=m*.6)return'poor';s.hp=m*.6;K.save();return'soup';}s.gold-=c;s.hp=m;K.save();return'ok';},
train:function(k){if(!s.free)return false;s.free--;s.pts[k]++;if(k==='hp')s.hp+=14;K.save();return true;},
MAX:15,
// how far a piece can go, by its rarity. in steps, the first one is the piece as found
cap:function(w){return[7,10,13,16][w.r];},
cost:function(k){var g=s.gear[k];return Math.round((30+g*g*20)*(1+.14*(D.tier(s.wear[k].i)-1))/5)*5;},
irn:function(k){return Math.max(0,s.gear[k]-5);},
chance:function(k){var w=s.wear[k];if((w.f||0)>=3)return 100;return Math.min(100,Math.max(35,100-(s.gear[k]-1)*6)+(K.has('rotem')?8:0));},
upgrade:function(k,b){var c=K.cost(k),ir=K.irn(k),w=s.wear[k];if(s.gear[k]>=K.cap(w))return'max';if(s.gold<c)return'gold';if(s.iron<ir)return'iron';s.gold-=c;s.iron-=ir;s.c.tries++;s.q.up++;var ok=R()*100<K.chance(k)+(b||0);if(ok){w.l=(w.l||0)+1;w.f=0;s.c.ups++;K.ev('up');}else w.f=(w.f||0)+1;K.gs();if(s.g===2)s.g=3;K.save();return ok?'ok':'fail';},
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
travel:function(id,boss){var p=D.PLACES.filter(function(x){return x.id===id;})[0],c=K.trip(p);K.sync();if(!K.open(p)||s.en<c||boss&&!K.bossDue(p))return null;s.en-=c;var m=s.places[id]=s.places[id]||{n:0,st:[],mem:[],fav:0};m.n++;s.c.visits++;s.q.visit++;K.ev('visit');if(s.g===3)s.g=4;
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
court:function(){return Object.keys(D.FOES).filter(function(k){var f=D.FOES[k];return k==='rival'?false:f.boss?(s.c['b_'+k]>0||s.cg&&s.cg[k]>0):true;}).map(function(k){return{id:k,open:s.lvl>=D.FOES[k].lvl};});},
fight:fight,
// growth of the opponents, set by the balance test
foeHp:function(l){var a=Math.min(l,10);return(89+13*a+1.9*a*a+(l-a)*K.HG)*(1+Math.min(K.HX,Math.max(0,l-4)*.06));},foeAtk:function(l){var a=Math.min(l,10);return(23.5+7*a+.46*a*a+(l-a)*K.AG)*(1+Math.min(K.AX,Math.max(0,l-4)*.045));},HX:.8,AX:.5,HG:34,AG:11};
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
s.pend=null;if(w){o.xp=Math.round((26+L*8)*f.rw*(first||!f.boss?1:.55));o.gold=Math.round((18+L*7)*f.rw*(first||!f.boss?1:.5)*(.9+R()*.2)*(1+(s.cup&&s.cup.gold||0)/100)*(s.hm&&s.hm.cup?1.05:1));s.c.wins++;if(K.skv){o.xp=Math.round(o.xp*(1+K.skv('a2')*.1));o.gold=Math.round(o.gold*(1+K.skv('a3')*.06));}if(K.petWin)o.pet=K.petWin(!!f.boss);s.q.win++;K.ev('win');K.ev('foe',id);
if(f.boss){s.c['b_'+id]=(s.c['b_'+id]||0)+1;}s.on.forEach(function(m){s.mates[m].w++;});
var t=K.stats();if(s.c.wins===1)o.item=K.make({i:'head2',r:0});else if(first)o.item=K.make({min:2});else if(R()*100<13+t.luck*.4)o.item=K.make({});
if(o.item)K.put(o.item);else if(R()<.2){o.pot=1;s.pot++;}if(K.drop)o.mt=K.drop(id);
var h=Math.round(Math.min(t.maxHp-s.hp,t.maxHp*.15));s.hp+=h;o.rest=h;}
else{s.c.losses++;o.xp=Math.round((8+L*2));o.gold=0;s.hp=Math.round(K.stats().maxHp*.25);}
if(K.bite)K.bite();o.up=K.gain(o.xp,o.gold);return o;};
F.plan();return F;}
// chance against an opponent, by playing it many times with simple choices. does not touch the state
K.odd=function(id,lvl,N){var keep=JSON.stringify(s),sv=K.save,w=0;N=N||160;K.save=function(){};var hp=s.hp,q=JSON.stringify(s.q),c=JSON.stringify(s.c);
for(var i=0;i<N;i++){s.hp=hp;var F=fight(id,lvl),z=D.FOES[id].z,bg=[0,1,2].sort(function(a,b){return z[b]+z[b+1]-z[a]-z[a+1];});while(!F.over)F.round(rnd(4),R()<.6?bg[0]:rnd(3),!F.cd);if(F.over===1)w++;}
var k=JSON.parse(keep);s.hp=k.hp;s.q=JSON.parse(q);s.c=JSON.parse(c);s.t=k.t;K.save=sv;return Math.max(1,Math.min(99,Math.round(w/N*100)));};
if(!s.q||s.q.d!==day||!s.q.got)s.q={d:day,got:{}};['win','up','visit','block','power','sell'].forEach(function(k){s.q[k]=s.q[k]||0;});
K.gs();for(var wk in s.wear)K.seen(s.wear[wk]);s.bag.forEach(K.seen);K.shift();K.cons();K.sync();K.quests();K.save();
})();
