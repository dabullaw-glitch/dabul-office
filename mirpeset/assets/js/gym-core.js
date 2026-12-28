// Gym area: the thinking part. No page code here, so it is checked by program (see GYM tests in the report).
// Save: store key "gym" (answers, plans, open workout, tests, measures, field t) and "gym.YEAR-QUARTER" (finished workouts, field t), so no save passes 60 KB.
window.GC=(function(){
'use strict';
var EX={},LIST=[],S=null,H=null,seen='';
var MUS={chest:'חזה',back:'גב',shoulder:'כתפיים',bi:'יד קדמית',tri:'יד אחורית',quad:'ירך קדמית',ham:'ירך אחורית',glute:'ישבן',calf:'תאומים',core:'בטן וליבה',low:'גב תחתון'};
var DAY=864e5;
/* ---------- small helpers ---------- */
function num(v,a,b,d){v=typeof v==='number'?v:parseFloat(String(v).replace(',','.'));if(!isFinite(v))return d;return Math.min(b,Math.max(a,Math.round(v*100)/100));}
function int(v,a,b,d){v=num(v,a,b,d);return v===d?d:Math.round(v);}
function txt(v,n){return typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,n):'';}
function fmt(v){return String(Math.round(v*100)/100);}
function big(v){return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function today(){return ilToday().key;}
function dms(k){var a=k.split('-');return Date.UTC(+a[0],a[1]-1,+a[2]);}
function key(ms){return new Date(ms).toISOString().slice(0,10);}
function addDays(k,n){return key(dms(k)+n*DAY);}
function gap(a,b){return Math.round((dms(b)-dms(a))/DAY);}
function isDate(k){return typeof k==='string'&&/^20\d\d-\d\d-\d\d$/.test(k)&&key(dms(k))===k;}
function week(k){return addDays(k,-new Date(dms(k)).getUTCDay());}
function clock(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
/* ---------- sets as text: "w30x8,60x10" (w = warm up) ---------- */
function parse(t){return String(t||'').split(',').map(function(p){var m=/^(w?)(\d+(?:\.\d+)?)x(\d+)$/.exec(p);return m?{k:m[1]?1:0,w:+m[2],r:+m[3]}:null;}).filter(Boolean);}
function pack(l){return l.map(function(s){return(s.k?'w':'')+fmt(s.w)+'x'+Math.round(s.r);}).join(',');}
function work(t){return parse(t).filter(function(s){return!s.k&&s.r>0;});}
/* ---------- exercises ---------- */
function setList(l){LIST=l.slice();EX={};LIST.forEach(function(e){EX[e.id]=e;});}
function own(){(S?S.own:[]).forEach(function(o){EX[o.id]=ownEx(o);});}
function ownEx(o){return{id:o.id,n:o.n,a:'',p:'own',m:o.m,s:[],e:o.e,t:o.u==='sec'?'sec':({bb:'bar',db:'db',mach:'mach',cable:'cable',bw:'bw'})[o.e]||'bw',w:o.u==='sec'&&o.e!=='bw'?1:0,b:0,l:1,q:0,c:[],k:o.e==='db'?2:1,own:1};}
function get(id){return EX[id]||{id:id,n:'תרגיל שנמחק',a:'',p:'',m:'core',s:[],e:'bw',t:'bw',c:[],k:1,own:1,gone:1};}
function all(){return LIST.concat(S?S.own.map(ownEx):[]);}
function loaded(e){return e.t!=='bw'&&(e.t!=='sec'||!!e.w);}
/* ---------- profile ---------- */
var P0={goal:'fit',exp:'new',days:3,eq:'full',bench:1,bar:0,min:45,care:[],barW:20,plates:[25,20,15,10,5,2.5,1.25],inc:{bar:2.5,db:2,mach:5,cable:2.5,bw:2.5,assist:5}};
function cleanP(p){p=p||{};var i=p.inc||{},o={goal:['str','mus','fit'].indexOf(p.goal)<0?'fit':p.goal,exp:['new','mid','adv'].indexOf(p.exp)<0?'new':p.exp,days:int(p.days,2,5,3),eq:['full','db','bw'].indexOf(p.eq)<0?'full':p.eq,bench:p.bench?1:0,bar:p.bar?1:0,min:int(p.min,20,120,45),care:(Array.isArray(p.care)?p.care:[]).filter(function(c){return['knee','back','shoulder','wrist'].indexOf(c)>=0;}),barW:num(p.barW,0,50,20),plates:(Array.isArray(p.plates)?p.plates:P0.plates).map(function(x){return num(x,.25,50,0);}).filter(function(x,j,a){return x>0&&a.indexOf(x)===j;}).sort(function(a,b){return b-a;}).slice(0,14),inc:{}};
 for(var k in P0.inc)o.inc[k]=num(i[k],.25,20,P0.inc[k]);return o;}
function can(e,p){return(p.eq==='full'||(p.eq==='db'&&(e.e==='db'||e.e==='bw'))||(p.eq==='bw'&&e.e==='bw')||(e.e==='bar'&&!!p.bar))&&(!e.b||p.eq==='full'||!!p.bench);}
function safe(e,p){return!e.c.some(function(c){return p.care.indexOf(c)>=0;});}
/* ---------- making a plan ---------- */
var SPLIT={
 fb2:{n:'גוף מלא, שני אימונים',why:'כל אימון עובד על כל הגוף, ולכן גם שבוע עם אימון אחד לא משאיר שריר בחוץ.',d:[['גוף מלא א','squat hpush hpull hinge side core bi'],['גוף מלא ב','hinge vpush vpull lunge hpush core tri']]},
 fb3:{n:'גוף מלא, שלושה אימונים',why:'כל שריר עובד כמה פעמים בשבוע, עם יום מנוחה בין האימונים.',d:[['גוף מלא א','squat hpush hpull ham side core bi'],['גוף מלא ב','hinge vpush vpull lunge rear core tri'],['גוף מלא ג','squat hpush hpull glute vpush core calf']]},
 ab:{n:'שני אימונים לסירוגין',why:'אימון אחד לחזה, לכתפיים וליד הקדמית, ואימון שני לגב, לרגליים וליד האחורית. מחליפים ביניהם בכל פעם.',d:[['אימון א: חזה, כתפיים, יד קדמית ובטן','hpush vpush hpush side bi core bi core'],['אימון ב: גב, רגליים ויד אחורית','vpull squat hpull hinge tri quad ham calf']]},
 ul4:{n:'עליון ותחתון',why:'יום לפלג הגוף העליון ויום לרגליים, כך שכל חלק נח בזמן שהשני עובד.',d:[['עליון א','hpush hpull vpush vpull rear bi tri'],['תחתון א','squat hinge lunge ham calf core'],['עליון ב','vpull hpush hpull side fly tri bi'],['תחתון ב','hinge squat glute quad calf core']]},
 ppl:{n:'דחיפה, משיכה, רגליים',why:'השרירים שעובדים יחד מתאמנים באותו יום.',d:[['דחיפה','hpush vpush hpush side tri fly'],['משיכה','vpull hpull hpull rear bi core'],['רגליים','squat hinge lunge ham calf core']]},
 mix5:{n:'דחיפה, משיכה, רגליים, עליון, תחתון',why:'חמישה ימים, וכל שריר מקבל שני אימונים בשבוע.',d:[['דחיפה','hpush vpush hpush side tri fly'],['משיכה','vpull hpull hpull rear bi core'],['רגליים','squat hinge lunge ham calf core'],['עליון','hpush hpull vpush vpull side bi tri'],['תחתון','hinge squat glute quad calf core']]}};
var BACKUP={lunge:'glute abd ham',quad:'lunge glute abd',vpull:'hpull pullover low',hpull:'vpull low',vpush:'side hpush rear',side:'vpush rear',rear:'side hpull',fly:'hpush',hinge:'ham glute low',ham:'hinge glute',squat:'glute quad',glute:'hinge abd',hpush:'fly',pullover:'hpull',calf:'',bi:'',tri:'',core:''};
var BIGP='hpush vpush hpull vpull squat hinge lunge'.split(' ');
function bestSplit(p){return p.days===2?'fb2':p.days===3?'fb3':p.days===4||p.exp==='new'?'ul4':'mix5';}
function splits(p){var b=bestSplit(p),l=p.days===2?['fb2','ab']:p.days===3?['fb3','ppl','ab']:p.days===4?['ul4','fb2','ab']:['mix5','ul4','ppl'];return[b].concat(l.filter(function(x){return x!==b;}));}
function pick(pat,p,used,day,room){
 var lv=p.exp==='new'?1:p.exp==='mid'?2:3,best=null,bs=-99;
 [pat].concat((BACKUP[pat]||'').split(' ').filter(Boolean)).some(function(q,step){
  [lv,lv+1].some(function(L){LIST.forEach(function(e){
    if(e.p!==q||e.l>L||!can(e,p)||!safe(e,p)||day.indexOf(e.id)>=0)return;
    var s=e.q-(used[e.id]||0)*4;if(p.exp==='new'&&e.nov)s+=2;if(p.goal==='str'&&p.exp!=='new'&&e.e==='bb')s+=3;if(p.exp==='adv'&&e.l===3)s+=1.5;if(p.eq!=='full'&&e.e==='bw'&&p.eq==='db')s-=1.5;
    if(L>lv)s-=e.l*3;if(s>bs){bs=s;best=e;}});return best;});
  return best;});
 return best;}
function scheme(e,i,p){
 var n=p.exp==='new',a=p.exp==='adv',bigp=BIGP.indexOf(e.p)>=0||e.id==='hip-thrust';
 if(e.t==='sec')return{s:n?2:3,lo:n?15:a?30:20,hi:n?30:a?60:40,r:60};
 if(e.t==='bw'){if(e.id==='pull-up'||e.id==='dips')return{s:3,lo:3,hi:8,r:120};if(e.p==='core'||e.p==='low')return{s:n?2:3,lo:8,hi:12,r:60};if(e.p==='calf')return{s:n?2:3,lo:10,hi:20,r:60};return p.goal==='str'?{s:3,lo:6,hi:12,r:120}:{s:3,lo:8,hi:15,r:90};}
 if(p.goal==='str'){if(bigp&&i<2)return n?{s:3,lo:6,hi:8,r:150}:{s:e.id==='deadlift'?3:4,lo:4,hi:6,r:180};if(bigp)return{s:3,lo:6,hi:10,r:120};return{s:n?2:3,lo:8,hi:12,r:90};}
 if(p.goal==='mus'){if(bigp)return{s:a&&i<2?4:3,lo:i<1&&!n?6:8,hi:i<1&&!n?10:12,r:n?90:120};return{s:n?2:3,lo:10,hi:15,r:n?60:75};}
 if(bigp)return{s:n&&i>2?2:3,lo:8,hi:12,r:90};return{s:2,lo:10,hi:15,r:60};}
/** seconds of a planned day: 5 minutes to warm up, the sets, the rests and a minute and a quarter to move between exercises */
function estimate(ex){return 300+ex.reduce(function(t,x){var e=get(x.id),one=e.t==='sec'?x.hi:(x.lo+x.hi)/2*3.5;if(e.side)one*=2;return t+x.s*one+(x.s-1)*x.r+75;},0);}
function gen(p,kind){p=cleanP(p);kind=SPLIT[kind]?kind:bestSplit(p);var used={},sp=SPLIT[kind];
 var days=sp.d.map(function(d){var ex=[],ids=[];
  d[1].split(' ').forEach(function(pat){var e=pick(pat,p,used,ids);if(!e||ex.length>=8)return;var x=Object.assign({id:e.id},scheme(e,ex.length,p));
   if(ex.length>=3&&estimate(ex.concat([x]))>p.min*60*1.06)return;ex.push(x);ids.push(e.id);});
  if(ex.length<4)['core','glute','calf','core','low'].forEach(function(pat){var e=pick(pat,p,used,ids);if(!e||ex.length>=5)return;var x=Object.assign({id:e.id},scheme(e,ex.length,p));if(ex.length>=3&&estimate(ex.concat([x]))>p.min*60*1.06)return;ex.push(x);ids.push(e.id);});
  if(p.exp!=='new'&&p.min>=60)[0,1,2,3].forEach(function(j){var x=ex[j];if(!x||x.s>3||x.id==='deadlift')return;x.s++;if(estimate(ex)>p.min*60)x.s--;});
  ids.forEach(function(i){used[i]=(used[i]||0)+1;});return{n:d[0],ex:ex};});
 return{id:uid(),n:sp.n,k:kind,d:days};}
function uid(){return(Date.now()*100+Math.floor(Math.random()*100)).toString(36);}
/** exercises that can stand in: same movement first, then same muscle */
function swaps(id,p,day){var e=get(id);return all().filter(function(x){return x.id!==id&&(day||[]).indexOf(x.id)<0&&(x.p===e.p&&e.p!=='own'||x.m===e.m);}).map(function(x){return{e:x,ok:can(x,p)||!!x.own,safe:safe(x,p),v:(x.p===e.p?10:0)+(x.m===e.m?5:0)+x.q/3};}).filter(function(o){return o.ok;}).sort(function(a,b){return(b.safe-a.safe)*100+b.v-a.v;}).map(function(o){return o.e;});}
/* ---------- numbers ---------- */
/** estimated one repetition maximum, Epley. Not given over 12 repetitions, the guess is too loose there */
function e1rm(w,r){if(!(w>0)||r<1||r>12)return 0;return r===1?w:w*(1+r/30);}
function vol(e,sets){return loaded(e)&&e.t!=='assist'&&e.t!=='sec'?sets.reduce(function(t,s){return t+s.w*s.r*(e.k||1);},0):e.t==='bw'?sets.reduce(function(t,s){return t+s.w*s.r;},0):0;}
/** plates on one side, fewest plates, never over the wanted weight. By full search, so it is right for any set of plates */
function plates(target,bar,av){var U=4,per=Math.floor((target-bar)/2*U+1e-6);if(per<0)return{side:[],total:bar,exact:Math.abs(target-bar)<1e-9,low:true,up:bar};
 var a=av.map(function(x){return Math.round(x*U);}).filter(function(x){return x>0;}),max=per+(a.length?Math.max.apply(0,a):0),c=[0],f=[0];
 for(var i=1;i<=max;i++){c[i]=Infinity;for(var j=0;j<a.length;j++)if(a[j]<=i&&c[i-a[j]]+1<c[i]){c[i]=c[i-a[j]]+1;f[i]=a[j];}}
 var b=per;while(b>0&&c[b]===Infinity)b--;var side=[],x=b;while(x>0){side.push(f[x]/U);x-=f[x];}side.sort(function(m,n){return n-m;});
 var u=per+1;while(u<=max&&c[u]===Infinity)u++;var total=bar+2*b/U;return{side:side,total:total,exact:Math.abs(total-target)<1e-9,up:u<=max?bar+2*u/U:null};}
function warm(w,e,p){if(!loaded(e)||e.t==='sec'||e.t==='assist'||!(w>0))return[];var st=p.inc[e.t]||2.5,min=e.t==='bar'?p.barW:st,o=[],l=e.t==='bar'?[[.5,8],[.7,5],[.85,2]]:[[.5,10],[.75,5]];
 l.forEach(function(x){var v=Math.max(min,min+Math.floor((w*x[0]-min)/st+1e-9)*st);if(v<w*.92&&!o.some(function(q){return q.w===v;}))o.push({k:1,w:Math.round(v*100)/100,r:x[1]});});
 return e.t==='bar'&&w<40?o.slice(0,2):o;}
/* ---------- what to lift today ---------- */
/** past = [{d,s:[{w,r}],f}] newest first. x = {s,lo,hi}. gives {kind,w,r,why,hard} */
function advise(e,x,past,day,p){
 var U=e.t==='sec'?'שניות':'חזרות',st=p.inc[e.t==='sec'?'db':e.t]||2.5,real=past.filter(function(h){return!h.f&&h.s.length;}),L=real[0];
 function res(kind,w,r,why,hard){return{kind:kind,w:Math.round(w*100)/100,r:r,why:why,hard:hard};}
 if(!L){if(past[0]&&past[0].s.length)L=past[0];else return res('first',e.t==='bar'?p.barW:0,x.lo,loaded(e)?(e.t==='assist'?'פעם ראשונה: בוחרים משקל עזרה שמאפשר '+x.lo+' חזרות נקיות.':'פעם ראשונה: מתחילים קל, במשקל שאחריו נשארות עוד 2 או 3 חזרות.'):'פעם ראשונה: עוצרים כשנשארות עוד 2 או 3 '+U+' בכוח.'.replace('2 או 3 שניות בכוח','כמה שניות בכוח'));}
 var inv=e.t==='assist',has=L.s.some(function(s){return s.w>0;}),W=L.s.reduce(function(a,s){return inv?Math.min(a,s.w):Math.max(a,s.w);},inv?1e9:0),at=L.s.filter(function(s){return s.w===W;}),minr=at.reduce(function(a,s){return Math.min(a,s.r);},1e9);
 var weigh=loaded(e)||has,full=at.length>=x.s,top=full&&minr>=x.hi;
 function short(h,w){var a=h.s.filter(function(s){return s.w===w;});return a.length>0&&a.filter(function(s){return s.r<x.lo;}).length*2>=a.length;}
 var gone=gap(L.d,day);
 function less(n){var k=Math.max(1,Math.round(W*n/st)),v=inv?W+k*st:W-k*st,floor=e.t==='bar'?Math.min(W,p.barW):e.t==='bw'?0:Math.min(W,st);return Math.max(floor,v);}
 if(gone>=28&&weigh&&W>0)return res('back',less(.1),x.lo,'עברו '+gone+' ימים מהפעם הקודמת, לכן חוזרים בהדרגה, בערך עשרה אחוזים פחות.');
 if(top){
  if(!weigh){var h=e.hard&&get(e.hard);if(h&&can(h,p)&&safe(h,p)&&(e.t!=='sec'||minr>=60||x.hi>=60))return res('hard',0,x.hi,'כל הסטים הגיעו ל-'+x.hi+'. אפשר לעבור לתרגיל קשה יותר: '+h.n+'.',e.hard);
   var add=e.t==='sec'?5:2;return res('up',0,minr+add,'כל הסטים הגיעו ל-'+x.hi+' '+U+'. היום מוסיפים '+(add===2?'שתי חזרות':'חמש שניות')+' לכל סט.');}
  if(inv){var v=W-Math.max(1,Math.floor(W*.05/st+1e-9))*st;if(v<=0)return res('hard',Math.max(0,W),x.hi,'כמעט לא נשארה עזרה. אפשר לנסות מתח בלי המכונה.',e.hard);return res('up',v,x.lo,'כל הסטים הגיעו ל-'+x.hi+' חזרות. היום פחות עזרה: '+fmt(v)+' ק"ג.');}
  var n=Math.max(1,Math.floor(W*.05/st+1e-9)),nw=W+n*st,pc=W>0?n*st/W*100:0;
  if(W>0&&pc>10&&minr<x.hi+3&&e.t!=='sec')return res('stay',W,minr+1,'הקפיצה הבאה במשקל גדולה (כ-'+Math.round(pc)+'%), לכן קודם מגיעים ל-'+(x.hi+3)+' חזרות בכל הסטים.');
  return res('up',nw,x.lo,'כל הסטים הגיעו ל-'+x.hi+' '+U+'. עולים '+fmt(n*st)+' ק"ג'+(W>0?' (כ-'+(Math.round(pc*10)/10)+'%)':'')+' וחוזרים ל-'+x.lo+'.');}
 var B=real[1];
 if(weigh&&W>0&&short(L,W)){
  var bw=B?B.s.reduce(function(a,s){return inv?Math.min(a,s.w):Math.max(a,s.w);},inv?1e9:0):0;
  if(B&&(inv?bw<=W:bw>=W)&&short(B,bw)){var d=less(.1);if(d!==W)return res('down',d,x.lo,'פעמיים ברצף היה פחות מ-'+x.lo+' '+U+'. יורדים ל-'+fmt(d)+' ק"ג ובונים מחדש.');}
  return res('stay',W,x.lo,'הפעם הקודמת הייתה קשה. נשארים באותו משקל ומכוונים ל-'+x.lo+' '+U+'.');}
 if(!full&&minr>=x.hi)return res('stay',W,x.hi,'בפעם הקודמת נעשו '+at.length+' סטים מתוך '+x.s+' במשקל הזה. נשארים, ומשלימים את כולם.');
 return res('stay',W,Math.max(x.lo,Math.min(x.hi,minr+1)),(weigh&&W>0?'נשארים באותו משקל. ':'')+(e.t==='sec'?'מנסים להוסיף כמה שניות':'מנסים להוסיף חזרה אחת')+', עד שכל הסטים יגיעו ל-'+x.hi+'.');}
/** a lighter day: f 1 a little tired, f 2 very tired */
function light(w,sets,f,e,p){if(!f)return{w:w,s:sets};var st=p.inc[e.t==='sec'?'db':e.t]||2.5,k=Math.max(1,Math.round(w*(f===1?.1:.2)/st)),min=e.t==='bar'?Math.min(w,p.barW):Math.min(w,e.t==='bw'?0:st);return{w:!loaded(e)&&!w?0:e.t==='assist'?w+k*st:Math.max(min,Math.round((w-k*st)*100)/100),s:Math.max(1,Math.min(sets,f===1?Math.max(2,sets-1):2))};}
/* ---------- the save ---------- */
function cleanX(x){if(!x||typeof x.id!=='string')return null;var lo=int(x.lo,1,600,8),hi=int(x.hi,1,600,12);return{id:x.id.slice(0,40),s:int(x.s,1,12,3),lo:Math.min(lo,hi),hi:Math.max(lo,hi),r:int(x.r,0,600,90)};}
function cleanPlan(p){if(!p||!Array.isArray(p.d))return null;var d=p.d.slice(0,10).map(function(q){return{n:txt(q&&q.n,60)||'אימון',ex:(q&&Array.isArray(q.ex)?q.ex:[]).slice(0,20).map(cleanX).filter(Boolean)};});if(!d.length)return null;return{id:txt(p.id,20)||uid(),n:txt(p.n,60)||'התוכנית שלי',k:txt(p.k,8),d:d};}
function cleanW(w){if(!w||!isDate(w.d))return null;return{i:txt(w.i,20)||uid(),d:w.d,l:int(w.l,0,600,0),n:txt(w.n,60)||'אימון',f:int(w.f,0,2,0),q:w.q?1:0,nt:txt(w.nt,300),x:(Array.isArray(w.x)?w.x:[]).slice(0,25).map(function(x){return Array.isArray(x)&&typeof x[0]==='string'?[x[0].slice(0,40),pack(parse(x[1]).slice(0,24).map(function(s){return{k:s.k,w:num(s.w,0,2000,0),r:int(s.r,0,3600,0)};})),int(x[2],0,3,0),txt(x[3],160),int(x[4],0,12,0)]:null;}).filter(Boolean)};}
function cleanCur(c){if(!c||typeof c!=='object'||!Array.isArray(c.x))return null;var x=c.x.slice(0,25).map(function(q){var b=cleanX(q);if(!b)return null;b.h=int(q.h,0,3,0);b.nt=txt(q.nt,160);b.sw=txt(q.sw,40);b.w=(Array.isArray(q.w)?q.w:[]).slice(0,24).map(function(s){return{k:s&&s.k?1:0,w:num(s&&s.w,0,2000,0),r:int(s&&s.r,0,3600,0),y:s&&s.y?1:0};});return b;}).filter(Boolean);
 var r=c.rest&&isFinite(c.rest.e)&&isFinite(c.rest.d)?{e:+c.rest.e,d:int(c.rest.d,0,900,60),a:c.rest.a?1:0}:null;return{i:txt(c.i,20)||uid(),b:isFinite(c.b)&&c.b>0?+c.b:Date.now(),n:txt(c.n,60)||'אימון',p:txt(c.p,20),dy:int(c.dy,-1,20,-1),f:int(c.f,0,2,0),at:int(c.at,0,25,0),nt:txt(c.nt,300),x:x,rest:r};}
var TESTS=[{k:'push',n:'שכיבות סמיכה',u:'חזרות',max:300,care:['wrist','shoulder']},{k:'plank',n:'פלאנק',u:'שניות',max:3600,care:['shoulder','back']},{k:'squat',n:'סקוואט בדקה',u:'חזרות',max:150,care:['knee']},{k:'pulse',n:'דופק במנוחה',u:'פעימות בדקה',max:220,care:[]},{k:'dist',n:'מרחק ב-12 דקות',u:'מטרים',max:6000,care:['knee']}];
var BODY=[['weight','משקל גוף','ק"ג'],['chest','היקף חזה','ס"מ'],['waist','היקף מותניים','ס"מ'],['hips','היקף אגן','ס"מ'],['arm','היקף זרוע','ס"מ'],['thigh','היקף ירך','ס"מ'],['calf','היקף שוק','ס"מ']];
function clean(s){s=s&&typeof s==='object'?s:{};var o={t:isFinite(s.t)?+s.t:0,v:1,p:s.p?cleanP(s.p):null,plans:(Array.isArray(s.plans)?s.plans:[]).slice(0,12).map(cleanPlan).filter(Boolean),ap:txt(s.ap,20),nx:int(s.nx,0,20,0),since:isDate(s.since)?s.since:'',own:(Array.isArray(s.own)?s.own:[]).slice(0,60).map(function(x){return x&&/^o[a-z0-9]{1,14}$/.test(x.id)&&txt(x.n,50)?{id:x.id,n:txt(x.n,50),m:MUS[x.m]?x.m:'core',e:['bb','db','mach','cable','bw'].indexOf(x.e)<0?'bw':x.e,u:x.u==='sec'?'sec':'rep'}:null;}).filter(Boolean),cur:cleanCur(s.cur),
 tests:(Array.isArray(s.tests)?s.tests:[]).slice(-60).map(function(x){if(!x||!isDate(x.d))return null;var r={d:x.d};TESTS.forEach(function(q){if(x[q.k]!==undefined&&x[q.k]!==null&&x[q.k]!==''){var v=int(x[q.k],0,q.max,-1);if(v>=0)r[q.k]=v;}});return Object.keys(r).length>1?r:null;}).filter(Boolean).sort(function(a,b){return a.d<b.d?-1:1;}),snooze:isDate(s.snooze)?s.snooze:'',
 body:{f:(s.body&&Array.isArray(s.body.f)?s.body.f:[]).filter(function(k){return BODY.some(function(b){return b[0]===k;});}),l:(s.body&&Array.isArray(s.body.l)?s.body.l:[]).slice(-400).map(function(x){if(!x||!isDate(x.d))return null;var r={d:x.d};BODY.forEach(function(b){if(x[b[0]]){var v=num(x[b[0]],1,500,0);if(v)r[b[0]]=v;}});return Object.keys(r).length>1?r:null;}).filter(Boolean).sort(function(a,b){return a.d<b.d?-1:1;})},
 set:{snd:!s.set||s.set.snd!==0?1:0,vib:!s.set||s.set.vib!==0?1:0,wake:!s.set||s.set.wake!==0?1:0,auto:!s.set||s.set.auto!==0?1:0},notes:{}};
 if(s.notes&&typeof s.notes==='object')Object.keys(s.notes).slice(0,150).forEach(function(k){var v=txt(s.notes[k],160);if(v&&/^[a-z0-9-]{1,40}$/.test(k))o.notes[k]=v;});
 if(!o.plans.some(function(p){return p.id===o.ap;}))o.ap=o.plans.length?o.plans[0].id:'';var pl=o.plans.filter(function(p){return p.id===o.ap;})[0];if(!pl||o.nx>=pl.d.length)o.nx=0;return o;}
function qkey(d){return'gym.'+d.slice(0,4)+'-'+Math.ceil(+d.slice(5,7)/3);}
function chunkKeys(){var r=[];try{for(var i=0;i<localStorage.length;i++){var m=/^mrp\.(gym\.20\d\d-[1-4])$/.exec(localStorage.key(i));if(m)r.push(m[1]);}}catch(e){}return r.sort();}
function stamp(){var s=store.get('gym',null),t=s&&s.t||0;return[t].concat(chunkKeys().map(function(k){var c=store.get(k,null);return k+(c&&c.t||0);})).join('|');}
function load(){S=clean(store.get('gym',null));H=[];chunkKeys().forEach(function(k){var c=store.get(k,null);if(c&&Array.isArray(c.w))c.w.forEach(function(w){w=cleanW(w);if(w&&qkey(w.d)===k)H.push(w);});});sortH();
 LIST.forEach(function(e){EX[e.id]=e;});own();seen=stamp();return S;}
function sortH(){H.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:a.i<b.i?1:-1;});}
function now(){return Math.max(Date.now(),(S.t||0)+1);}
function save(){S.t=now();own();var ok=store.set('gym',S);seen=stamp();return ok;}
function saveH(keys){var ok=true;keys.forEach(function(k){ok=store.set(k,{t:Date.now(),w:H.filter(function(w){return qkey(w.d)===k;})})&&ok;});return save()&&ok;}
function putW(w,old){w=cleanW(w);if(!w)return false;var ks=[qkey(w.d)];H=H.filter(function(x){if(x.i===w.i){if(ks.indexOf(qkey(x.d))<0)ks.push(qkey(x.d));return false;}return true;});H.push(w);sortH();return saveH(ks);}
function delW(i){var k=null;H=H.filter(function(x){if(x.i===i){k=qkey(x.d);return false;}return true;});return k?saveH([k]):false;}
function newer(){return stamp()!==seen;}
/* ---------- looking back ---------- */
function past(id,before){return H.filter(function(w){return!before||w.d<before.d||(w.d===before.d&&w.i<before.i);}).map(function(w){var x=w.x.filter(function(q){return q[0]===id;})[0];return x?{d:w.d,i:w.i,f:w.f,h:x[2],nt:x[3],s:work(x[1])}:null;}).filter(function(x){return x&&x.s.length;});}
function best(e,l){var o={w:null,e:null,r:null,v:null};l.forEach(function(h){var v=vol(e,h.s);h.s.forEach(function(s){
  if(loaded(e)||s.w>0){if(e.t==='assist'){if(!o.w||s.w<o.w.v)o.w={v:s.w,r:s.r,d:h.d};}else if(s.w>0&&(!o.w||s.w>o.w.v||(s.w===o.w.v&&s.r>o.w.r)))o.w={v:s.w,r:s.r,d:h.d};}
  if(loaded(e)&&e.t!=='assist'&&e.t!=='sec'){var m=e1rm(s.w,s.r);if(m&&(!o.e||m>o.e.v+1e-9))o.e={v:m,w:s.w,r:s.r,d:h.d};}
  if(!loaded(e)&&(!o.r||s.r>o.r.v))o.r={v:s.r,d:h.d};});if(v&&(!o.v||v>o.v.v))o.v={v:v,d:h.d};});return o;}
/** records of one workout against everything before it. The first time of an exercise is a start, not a record */
function records(w){var o=[];w.x.forEach(function(x){var e=get(x[0]),before=past(x[0],w),s=work(x[1]);if(!s.length||!before.length)return;var a=best(e,before),b=best(e,[{d:w.d,s:s}]);
  if(b.w&&a.w&&(e.t==='assist'?b.w.v<a.w.v:b.w.v>a.w.v))o.push({id:e.id,k:'w',v:b.w.v,was:a.w.v});
  else if(b.e&&a.e&&b.e.v>a.e.v+.05)o.push({id:e.id,k:'e',v:b.e.v,was:a.e.v,w:b.e.w,r:b.e.r});
  if(b.r&&a.r&&b.r.v>a.r.v)o.push({id:e.id,k:'r',v:b.r.v,was:a.r.v});});return o;}
function countSets(w){return w.x.reduce(function(t,x){return t+(work(x[1]).length||(w.q?x[4]:0));},0);}
function volume(w){return w.x.reduce(function(t,x){return t+vol(get(x[0]),work(x[1]));},0);}
/** sets per muscle in the week that starts on wk (Sunday). main muscle 1, helper half */
function muscles(ws){var o={};Object.keys(MUS).forEach(function(k){o[k]=0;});ws.forEach(function(w){w.x.forEach(function(x){var e=get(x[0]),n=work(x[1]).length||(w.q?x[4]:0);if(e.gone)return;o[e.m]+=n;e.s.forEach(function(m){o[m]+=n/2;});});});return o;}
function inWeek(wk){var z=addDays(wk,7);return H.filter(function(w){return w.d>=wk&&w.d<z;});}
function planMuscles(d){return muscles(d.map(function(q){return{q:1,x:q.ex.map(function(x){return[x.id,'',0,'',x.s];})};}));}
/* ---------- a workout ---------- */
function plan(){return S.plans.filter(function(p){return p.id===S.ap;})[0]||null;}
function target(x,f,day){var e=get(x.id),l=past(x.id),a=advise(e,x,l,day||today(),S.p||P0),li=light(a.w,x.s,f,e,S.p||P0);if(f)a=Object.assign({},a,{kind:'light',w:li.w,hard:'',r:Math.min(a.r,x.hi),why:f===1?'יום רגוע: בערך עשרה אחוזים פחות משקל וסט אחד פחות.':'יום קל מאוד: בערך חמישית פחות משקל ושני סטים בלבד.'});if(f&&!loaded(e)&&!li.w){a.r=Math.max(1,Math.round((l[0]?Math.min.apply(0,l[0].s.map(function(s){return s.r;})):x.lo)*(f===1?.8:.6)));a.why='יום רגוע: פחות סטים ופחות '+(e.t==='sec'?'שניות':'חזרות')+', בלי להתאמץ.';}a.s=li.s;a.last=l[0]||null;return a;}
function fill(x,f){var a=target(x,f),L=a.last,w=[];for(var i=0;i<a.s;i++){var r=a.r;if(a.kind==='stay'&&L&&L.s[i])r=Math.min(x.hi+3,Math.max(x.lo,L.s[i].r));w.push({k:0,w:a.w,r:r,y:0});}return w;}
function start(dy,f,free){var p=plan(),d=p&&p.d[dy];S.cur={i:uid(),b:Date.now(),n:free?'אימון חופשי':d.n,p:free?'':p.id,dy:free?-1:dy,f:f||0,at:0,nt:'',rest:null,x:free?[]:d.ex.map(function(x){return Object.assign({},x,{h:0,nt:'',sw:'',w:fill(x,f||0)});})};return save();}
function finish(){var c=S.cur;if(!c)return null;var w={i:c.i,d:ilToday(new Date(c.b)).key,l:Math.max(1,Math.min(600,Math.round((Date.now()-c.b)/6e4))),n:c.n,f:c.f,q:0,nt:c.nt,x:c.x.map(function(x){return[x.id,pack(x.w.filter(function(s){return s.y&&s.r>0;})),x.h,x.nt,x.s];}).filter(function(x){return x[1];})};
 next(c.p,c.dy);S.cur=null;if(!w.x.length){save();return null;}putW(w);return H.filter(function(x){return x.i===w.i;})[0];}
function next(pid,dy){var p=plan();if(p&&p.id===pid&&dy>=0)S.nx=(dy+1)%p.d.length;}
/** one tap: the whole planned day is done, without numbers */
function quick(dy,date){var p=plan(),d=p&&p.d[dy];if(!d)return null;var was=S.nx,w={i:uid(),d:date||today(),l:Math.round(estimate(d.ex)/60),n:d.n,f:0,q:1,nt:'',x:d.ex.map(function(x){return[x.id,'',0,'',x.s];})};next(p.id,dy);putW(w);return{i:w.i,was:was};}
function testDue(){var t=today();if(!S.p)return null;if(S.snooze&&S.snooze>t)return null;var l=S.tests[S.tests.length-1];if(!l)return{first:true,days:0};var g=gap(l.d,t);return g>=42?{first:false,days:g,last:l.d}:null;}
function testNext(){var l=S.tests[S.tests.length-1];return l?addDays(l.d,42):today();}
/* ---------- backup ---------- */
function dump(){var s=Object.assign({},S);return JSON.stringify({app:'gym-backup',v:1,made:today(),s:s,h:H});}
function read(t){var o;try{o=JSON.parse(t);}catch(e){return{err:'הקובץ לא נקרא. צריך לבחור את קובץ הגיבוי שהורד מכאן.'};}if(!o||o.app!=='gym-backup'||!o.s||!Array.isArray(o.h))return{err:'זה לא קובץ גיבוי של אזור האימונים.'};var ids={},h=o.h.slice(0,5000).map(cleanW).filter(function(w){if(!w||ids[w.i])return false;ids[w.i]=1;return true;});return{s:clean(o.s),h:h,made:isDate(o.made)?o.made:''};}
function restore(b){var ks=chunkKeys();var t=now();S=b.s;S.t=t;H=b.h.slice();sortH();H.forEach(function(w){var k=qkey(w.d);if(ks.indexOf(k)<0)ks.push(k);});return saveH(ks);}
function wipe(){var ks=chunkKeys(),t=now();S=clean(null);S.t=t;H=[];return saveH(ks);}
return{MUS:MUS,TESTS:TESTS,BODY:BODY,P0:P0,SPLIT:SPLIT,setList:setList,get:get,all:all,loaded:loaded,cleanP:cleanP,cleanX:cleanX,can:can,safe:safe,bestSplit:bestSplit,splits:splits,gen:gen,scheme:scheme,estimate:estimate,swaps:swaps,e1rm:e1rm,vol:vol,plates:plates,warm:warm,advise:advise,light:light,parse:parse,pack:pack,work:work,fmt:fmt,big:big,num:num,int:int,txt:txt,clock:clock,today:today,addDays:addDays,gap:gap,week:week,key:key,dms:dms,isDate:isDate,uid:uid,
 load:load,save:save,newer:newer,putW:putW,delW:delW,past:past,best:best,records:records,countSets:countSets,volume:volume,muscles:muscles,inWeek:inWeek,planMuscles:planMuscles,plan:plan,target:target,fill:fill,start:start,finish:finish,quick:quick,testDue:testDue,testNext:testNext,dump:dump,read:read,restore:restore,wipe:wipe,clean:clean,cleanW:cleanW,qkey:qkey,
 get S(){return S;},get H(){return H;}};
})();
