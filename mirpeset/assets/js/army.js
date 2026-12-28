// "Rock and fire": state in this browser, the clock, the resource line, warnings and shared pieces. The rules are in army-engine.js
(function(){
var E=window.AE,KEY='army',s=store.get(KEY,null),subs=[],dead=false;
if(!s||s.v!==2)s=E.fresh(Date.now());
var A=window.A={E:E,s:s,
save:function(){if(!dead)store.set(KEY,s);},
now:function(){return Date.now();},
f:function(n){return Math.floor(n).toLocaleString('en');},
on:function(fn){subs.push(fn);},
dur:function(ms){var t=Math.max(0,Math.ceil(ms/1000));if(t<60)return t===1?'שנייה':t+' שניות';var h=Math.floor(t/3600),m=Math.floor(t%3600/60),q=t%60;if(h>=48)return Math.floor(h/24)+' ימים'+(h%24?' ו'+(h%24===1?'שעה':' '+h%24+' שעות'):'');if(h)return h+':'+(m<10?'0':'')+m+' שעות';return m+':'+(q<10?'0':'')+q+' דקות';},
ago:function(ms){var m=Math.floor(ms/6e4);if(m<1)return'עכשיו';if(m<60)return m===1?'לפני דקה':'לפני '+m+' דקות';var h=Math.floor(m/60);if(h<24)return h===1?'לפני שעה':h===2?'לפני שעתיים':'לפני '+h+' שעות';var d=Math.floor(h/24);return d===1?'אתמול':'לפני '+d+' ימים';},
link:function(p){return BASE+p;},
cost:function(c,full){var n=el('span',{class:'a-cost'});E.RES.forEach(function(r){if(!c[r])return;n.append(el('span',{class:!full&&s.res[r]<c[r]?'no':null},[E.RN[r]+' ',el('b',{text:A.f(c[r])})]));});return n;},
list:function(o){return E.RES.filter(function(r){return o[r]>0;}).map(function(r){return A.f(o[r])+' '+E.RN[r];}).join(', ');},
/** how long until these resources are here, or '' */
wait:function(c){var h=0;for(var r in c){var m=c[r]-s.res[r];if(m<=0)continue;if(c[r]>E.cap(s))return'המחסן קטן מדי';var q=E.rate(s,r);if(!q)return'חסר '+E.RN[r];h=Math.max(h,m/q);}return h?'יהיה בעוד '+A.dur(h*36e5):'';},
step:function(o){// - value + : o.get, o.set, o.max, o.label
var v=el('output',{class:'a-n'}),mi=el('button',{type:'button',class:'a-sb','aria-label':'פחות '+o.label,text:'−',onclick:function(){o.set(o.get()-(o.by?o.by():1));up();}}),pl=el('button',{type:'button',class:'a-sb','aria-label':'עוד '+o.label,text:'+',onclick:function(){o.set(o.get()+(o.by?o.by():1));up();}});
function up(){var x=o.get();v.textContent=x;mi.disabled=x<=0;pl.disabled=x>=o.max();}var n=el('span',{class:'a-step'},[mi,v,pl]);n.up=up;up();return n;},
bar:function(p,cls){return el('i',{class:'a-bar '+(cls||'')},[el('u',{style:'width:'+Math.max(0,Math.min(100,p*100)).toFixed(1)+'%'})]);},
unit:function(u){return BASE+'img/a_unit_'+u+'.jpg';},lead:function(i){return BASE+'img/a_lead_'+E.RIV[i].pic+'.jpg';},
beats:function(u){var b=E.U[u].beats;return b?'חזק מול '+E.U[b].n:'חזק מול חומה';},
reset:function(old){s=A.s=E.fresh(Date.now(),old?s:null);day();A.save();},
tick:tick,redraw:function(){subs.forEach(function(f){f([],true);});head();}};
function day(){if(!s.over)E.newDay(s,ilToday().key,dailyRnd('army'));}
var MSG={build:function(v){return E.B[v].n+' ברמה '+s.b[v];},study:function(v){return'למדתם: '+E.LAB[v].n;},scout:function(v){return'הסיירים חזרו מ'+E.RIV[v].camp;},train:function(v){return E.U[v].n+' סיימו להתאמן';},trip:function(v,n){return'המשלחת חזרה עם '+A.f(n)+' '+E.RN[v];},def:function(v){return v.win?'הדפתם את '+E.RIV[v.r].n:E.RIV[v.r].n+' פרץ למחנה';},inc:function(){return'התוקפים ליד החומה';},over:function(v){return'העונה הסתיימה. מקום '+v;}};
var lastG=s.guide;
function tick(first){var n=Date.now(),was=s.t,r0=Object.assign({},s.res),ev=E.sync(s,n);day();if(!first||n-was<6e4)E.plan(s,n);
if(ev.length){if(first&&n-was>12e4){}else{var e=ev[ev.length-1];T(MSG[e.k](e.v,e.n));}}
if(first&&n-was>18e5){var got={};E.RES.forEach(function(r){got[r]=Math.max(0,Math.floor(s.res[r]-r0[r]));});A.back={ms:n-was,ev:ev,got:got};}
if(s.guide!==lastG){lastG=s.guide;if(!first)setTimeout(function(){T(s.guide>=E.GUIDE.length?'סיימתם את הצעדים הראשונים. קיבלתם פרס גדול':'יפה מאוד. קיבלתם פרס קטן');},ev.length?1700:0);ev.push({k:'guide'});}
if(ev.length||n%5===0||first)A.save();head();subs.forEach(function(f){f(ev,!!ev.length);});}
A.msg=function(e){return MSG[e.k]?MSG[e.k](e.v,e.n):'';};
function head(){var C=E.cap(s);E.RES.forEach(function(r){var b=$('.a-res [data-r='+r+']');if(!b)return;var v=s.res[r];b.children[1].textContent=A.f(v);b.children[2].firstChild.style.width=Math.min(100,v/C*100)+'%';b.children[3].textContent=v>=C?'המחסן מלא':A.f(E.rate(s,r))+' בשעה';b.classList.toggle('full',v>=C);});
var d=$('#a-day');if(d)d.textContent=s.over?'העונה הסתיימה':'יום '+E.dayNo(s,Date.now())+' מתוך '+E.DAYS;alertBox();nowBox();
$$('.whd nav a,.tabbar a').forEach(function(a){if(/army\/reports\/$/.test(a.href)||(/reports\/$/.test(location.pathname)&&a.getAttribute('aria-current'))){var m=a.querySelector('.a-dot');if(s.unread&&!a.getAttribute('aria-current')){if(!m){m=el('span',{class:'a-dot'});a.append(m);}m.textContent=s.unread+' חדשים';}else if(m)m.remove();}});}
var aSig='';
function alertBox(){var x=$('#a-alert');if(!x)return;var n=Date.now(),c=s.inc,f=s.fight,sig=f?'f'+f.r+f.kind:c?'i'+c.r+c.at+s.b.tower+E.sum(s.army)+s.b.wall:'';
if(sig!==aSig){aSig=sig;x.textContent='';x.hidden=!sig;if(f&&f.kind==='def'){x.append(el('img',{src:A.lead(f.r),alt:''}),el('div',{},[el('h2',{text:E.RIV[f.r].n+' ליד החומה'}),el('p',{text:'הקרב מתחיל. אפשר לצפות ולתת קריאת קרב ברגע הנכון.'})]),el('a',{class:'btn',href:A.link('army/attack/'),text:'לקרב'}));}
else if(f){x.append(el('div',{},[el('h2',{text:'הצבא באמצע קרב'}),el('p',{text:'הקרב מול '+E.RIV[f.r].camp+' מחכה לכם במקום שבו עצרתם.'})]),el('a',{class:'btn',href:A.link('army/attack/'),text:'להמשיך'}));}
else if(c){var tot=E.sum(c.army),b=E.best(c.army),tw=s.b.tower,strong=[1,2,3].filter(function(u){return E.U[u].beats==b;})[0],ch=E.defChance(s,c.army,E.rivSkill(s,n));
x.append(el('img',{src:A.lead(c.r),alt:''}),el('div',{},[el('h2',{},[E.RIV[c.r].n+' בדרך אליכם. יגיע בעוד ',el('span',{class:'a-cd'})]),el('p',{text:(tw?'המגדל סופר בערך '+Math.round(tot/(tw<4?5:1))*(tw<4?5:1)+' לוחמים, רובם '+E.U[b].n+'. ':'בלי מגדל תצפית קשה לדעת כמה הם. ')+(strong&&tw?E.U[strong].n+' חזקים מולם. ':'')+(E.sum(s.army)?'סיכוי להדוף אותם עם מי שבמחנה עכשיו: '+ch+'%.':'אין עכשיו לוחמים במחנה.')})]),el('a',{class:'btn',href:A.link('army/build/#train'),text:'להתכונן'}));}}
var q=$('.a-cd',x);if(q&&c)q.textContent=A.dur(c.at-n);}
var nSig='',nAt=0,PG=(/army\/.*$/.exec(location.pathname)||['army/'])[0].replace('index.html','');
function nowBox(){var x=$('#a-now');if(!x)return;var n=Date.now();if(n-nAt<900)return;nAt=n;var l=E.advice(s,n),a=l[0],g=s.guide<E.GUIDE.length&&!s.over;if(!a){var w=[].concat(s.build.map(function(q){return[q.end,E.B[q.k].n+' מוכן'];}),s.trip?[[s.trip.end,'המשלחת חוזרת']]:[],s.study?[[s.study.end,'המחקר מסתיים']]:[]).sort(function(p,q){return p[0]-q[0];})[0];a={k:'rest',t:w?'הכול בעבודה. '+w[1]+' בעוד '+A.dur(w[0]-n):'הכול מסודר. אפשר לחזור מאוחר יותר',go:'army/reports/',b:'ליומן'};}
var sig=a.k+a.t+s.guide;if(sig===nSig)return;nSig=sig;$('#a-nk').textContent=g?'צעד '+(s.guide+1)+' מתוך '+E.GUIDE.length:'מה עכשיו';$('#a-nt').textContent=a.t;var b=$('#a-nb');b.textContent=a.b;b.href=A.link(a.go);b.hidden=x.classList.contains('line')&&a.go.split(/[?#]/)[0]===PG&&a.go.indexOf('#')<0;x.hidden=x.classList.contains('g')&&!g;}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){var o=store.get(KEY,null);if(o&&o.v===2&&o.t>s.t&&!A.busy){for(var k in s)delete s[k];Object.assign(s,o);lastG=s.guide;tick();A.redraw();}}else A.save();});
window.addEventListener('storage',function(e){if(e.key==='mrp.'+KEY&&document.visibilityState==='hidden')dead=true;else dead=false;});
document.addEventListener('visibilitychange',function(){dead=false;});
window.addEventListener('pagehide',function(){A.save();});
day();tick(true);setInterval(function(){if(!A.busy)tick();else E.RES;},1000);
})();
// battle report pieces, used after a battle and in the journal
(function(){var E=AE;
A.repTable=function(r){var h=el('thead',{},[el('tr',{},['','יצאו','לא חזרו','נפצעו וחזרו','היו אצלם','הפסידו'].map(function(t,i){return el('th',{scope:'col',text:i===1&&r.kind==='def'?'הגנו':i===4&&r.kind==='def'?'תקפו':t});}))]),b=el('tbody',{});[1,2,3,4].forEach(function(u){if(!r.m0[u]&&!r.h0[u])return;b.append(el('tr',{},[el('th',{scope:'row',text:E.U[u].n}),el('td',{text:String(r.m0[u])}),el('td',{class:'r',text:String(r.dead[u])}),el('td',{class:'g',text:String(r.back[u])}),el('td',{text:String(r.h0[u])}),el('td',{text:String(r.hl[u])})]));});return el('table',{class:'a-tb'},[h,b]);};
A.repLines=function(r){var o=[],g=A.list(r.got||{}),t=A.list(r.took||{}),kv=function(a,b){o.push(el('div',{class:'a-kv'},[el('span',{text:a}),el('b',{style:'white-space:normal;text-align:left',text:b})]));};if(g)kv(r.full?'שלל, כמה שאפשר לסחוב':'שלל',g);if(t)kv('לקחו מכם',t);if(r.pts)kv('נקודות לטבלה',String(r.pts));if(r.est!==undefined&&r.est!==null)kv('הסיכוי שחושב לפני הקרב',r.est+'%');if(r.wall0)kv('החומה בסוף הקרב',r.wall+'%');return o;};
})();
