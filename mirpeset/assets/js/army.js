// "Rock and fire": state in this browser, the clock, the resource line, warnings and shared pieces. The rules are in army-engine.js
(function(){
var E=window.AE,KEY='army',s=store.get(KEY,null),subs=[],dead=false;
if(!s||s.v!==2)s=E.fresh(Date.now());
var A=window.A={E:E,s:s,
save:function(){if(dead)return;var o=store.get(KEY,null);if(o&&o.v===2&&o.t>s.t+1500&&o.t<=Date.now()+5000&&!A.busy){for(var k in s)delete s[k];Object.assign(s,o);lastG=s.guide;setTimeout(function(){A.redraw();},0);return;}store.set(KEY,s);},
now:function(){return Date.now();},
f:function(n){return Math.floor(n).toLocaleString('en');},
on:function(fn){subs.push(fn);},
/** what the next level of a building gives, in numbers */
gives:function(k){var z=E.clone(s),l=s.b[k];z.b[k]=l+1;if(!l||l>=E.MAXL)return E.B[k].x;if(E.B[k].r)return'כל עובד מביא '+A.f(E.perWorker(s,k))+' בשעה. אחרי השדרוג '+A.f(E.perWorker(z,k));if(k==='hq')return'2 עובדים נוספים, ומבנים עד רמה '+Math.min(E.MAXL,l+2)+(l+1===2?'. פותח 3 מבנים':l+1===3?'. פותח את אוהל המרפא':l+1===4?'. צוות בנייה שני':'');if(k==='store')return'מקום ל'+A.f(E.cap(s))+' מכל סוג. אחרי השדרוג '+A.f(E.cap(z));if(k==='train')return'עד '+E.armyCap(s)+' לוחמים. אחרי השדרוג '+E.armyCap(z);if(k==='heal')return'חוזרים '+Math.round(E.healed(s)*100)+'% מהנפגעים. אחרי השדרוג '+Math.round(E.healed(z)*100)+'%';return E.B[k].x;},
pic:function(k,l){return BASE+'img/a_c_'+k+'_'+(l>=6?3:l>=3?2:1)+'.webp';},
dur:function(ms){var t=Math.max(0,Math.ceil(ms/1000));if(t<60)return t===1?'שנייה':t+' שניות';var h=Math.floor(t/3600),m=Math.floor(t%3600/60),q=t%60;if(h>=48)return Math.floor(h/24)+' ימים'+(h%24?(h%24===1?' ושעה':' ו-'+h%24+' שעות'):'');if(h)return h+':'+(m<10?'0':'')+m+' שעות';return m+':'+(q<10?'0':'')+q+' דקות';},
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
unit:function(u){return BASE+'img/a_unit_'+u+'.jpg';},leadOf:function(f){return f.bs!==undefined?BASE+'img/a_lead_b'+(f.bs+1)+'.jpg':A.lead(f.r);},repName:function(r){return r.ms!==undefined?'משימה '+(r.ms+1)+', '+E.MISS[r.ms].n:r.bs!==undefined?E.BOSS[r.bs].n:r.kind==='att'?'תקפתם את '+E.RIV[r.r].camp:E.RIV[r.r].n+' תקף אתכם';},lead:function(i){return BASE+'img/a_lead_'+E.RIV[i].pic+'.jpg';},
beats:function(u){var b=E.U[u].beats;return b?'חזק מול '+E.U[b].n:'חזק מול חומה';},
reset:function(old){s=A.s=E.fresh(Date.now(),old?s:null);day();A.save();},
tick:tick,redraw:function(){subs.forEach(function(f){f([],true);});head();}};
function day(){if(!s.over)E.newDay(s,ilToday().key,dailyRnd('army'));}
var MSG={build:function(v){return E.B[v].n+' ברמה '+s.b[v];},study:function(v){return'למדתם: '+E.LAB[v].n;},scout:function(v){return'הסיירים חזרו מ'+E.RIV[v].camp;},train:function(v){return E.U[v].n+' סיימו להתאמן';},trip:function(v,n){return'המשלחת חזרה עם '+A.f(n)+' '+E.RN[v];},def:function(v){return v.win?'הדפתם את '+E.RIV[v.r].n:E.RIV[v.r].n+' פרץ למחנה';},inc:function(){return'התוקפים ליד החומה';},fight:function(){return'';},over:function(v){return'העונה הסתיימה. מקום '+v;}};
var lastG=s.guide;
function tick(first){var n=Date.now(),was=s.t,r0=Object.assign({},s.res),ev=E.sync(s,n);day();if(!first||n-was<6e4)E.plan(s,n);
if(ev.length){if(first){}else if(!A.mute){var e=ev[ev.length-1];T(MSG[e.k](e.v,e.n));}}
if(first&&n-was>18e5){var got={};E.RES.forEach(function(r){got[r]=Math.max(0,Math.floor(s.res[r]-r0[r]));});A.back={ms:n-was,ev:ev,got:got};}
if(s.guide!==lastG){lastG=s.guide;if(!first)setTimeout(function(){T(s.guide>=E.GUIDE.length?'סיימתם את הצעדים הראשונים. קיבלתם פרס גדול':'יפה מאוד. קיבלתם פרס קטן');},ev.length?1700:0);ev.push({k:'guide'});}
if(ev.length||n%5===0||first)A.save();head();subs.forEach(function(f){f(ev,!!ev.length);});}
A.msg=function(e){return MSG[e.k]?MSG[e.k](e.v,e.n):'';};
function head(){var C=E.cap(s),n=Date.now();E.RES.forEach(function(r){var b=$('.a-res [data-r='+r+']');if(!b)return;var v=s.res[r],t=innerWidth<600&&v>=1e4?(Math.floor(v/100)/10)+'K':A.f(v);if(b.dataset.v!==t){b.dataset.v=t;b.querySelector('b').textContent=t;}b.querySelector('u').style.width=Math.min(100,v/C*100)+'%';b.querySelector('small').textContent=v>=C?'מלא':A.f(E.rate(s,r))+' בשעה';b.classList.toggle('full',v>=C);b.setAttribute('aria-label',E.RN[r]+' '+t+(v>=C?', המחסן מלא':''));});
var d=$('#a-day');if(d)d.textContent=s.over?'העונה הסתיימה':'יום '+E.dayNo(s,n)+' מתוך '+E.DAYS;
var x=$('#a-alert'),c=s.inc;x.hidden=!c;if(c){$('span',x).textContent=E.RIV[c.r].n+' בדרך אליכם';$('b',x).textContent=A.dur(c.at-n);var im=$('img',x),sr=A.lead(c.r);if(im.getAttribute('src')!==sr)im.src=sr;}
nowBox();}
var nSig='',nAt=0;
/** the one line that says what is useful now */
function nowBox(){var x=$('#a-now'),n=Date.now();if(n-nAt<900)return;nAt=n;var a=E.advice(s,n)[0],g=s.guide<E.GUIDE.length&&!s.over;if(!a){var w=[].concat(s.build.map(function(q){return[q.end,E.B[q.k].n+' מוכן'];}),s.trip?[[s.trip.end,'המשלחת חוזרת']]:[],s.study?[[s.study.end,'המחקר מסתיים']]:[]).sort(function(p,q){return p[0]-q[0];})[0];a={k:'rest',t:w?w[1]+' בעוד '+A.dur(w[0]-n):'הכול מסודר. אפשר לחזור מאוחר יותר',go:'army/#log',b:'ליומן'};}
A.adv=a;var sig=a.k+a.t+s.guide;if(sig===nSig)return;nSig=sig;$('#a-nk').textContent=g?'צעד '+(s.guide+1)+' מתוך '+E.GUIDE.length:'';$('#a-nk').hidden=!g;$('#a-nt').textContent=a.t;var b=$('#a-nb');b.textContent=a.b;b.onclick=function(){if(A.goto)A.goto(a.go);};x.classList.toggle('g',g);x.classList.remove('a-nw');void x.offsetWidth;x.classList.add('a-nw');}
A.renow=function(){nSig='';nAt=0;nowBox();};
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){var o=store.get(KEY,null);if(o&&o.v===2&&o.t>s.t&&!A.busy){for(var k in s)delete s[k];Object.assign(s,o);lastG=s.guide;tick();A.redraw();}}else A.save();});
window.addEventListener('storage',function(e){if(e.key==='mrp.'+KEY&&document.visibilityState==='hidden')dead=true;else dead=false;});
document.addEventListener('visibilitychange',function(){dead=false;});
window.addEventListener('pagehide',function(){A.save();});
A.head=head;day();tick(true);setInterval(function(){if(!A.busy)tick();},1000);
})();
// battle report pieces, used after a battle and in the journal
(function(){var E=AE;
A.repTable=function(r){var h=el('thead',{},[el('tr',{},['','יצאו','לא חזרו','נפצעו וחזרו','היו אצלם','הפסידו'].map(function(t,i){return el('th',{scope:'col',text:i===1&&r.kind==='def'?'הגנו':i===4&&r.kind==='def'?'תקפו':t});}))]),b=el('tbody',{});[1,2,3,4].forEach(function(u){if(!r.m0[u]&&!r.h0[u])return;b.append(el('tr',{},[el('th',{scope:'row',text:E.U[u].n}),el('td',{text:String(r.m0[u])}),el('td',{class:'r',text:String(r.dead[u])}),el('td',{class:'g',text:String(r.back[u])}),el('td',{text:String(r.h0[u])}),el('td',{text:String(r.hl[u])})]));});return el('table',{class:'a-tb'},[h,b]);};
A.repLines=function(r){var o=[],g=A.list(r.got||{}),t=A.list(r.took||{}),kv=function(a,b){o.push(el('div',{class:'a-kv'},[el('span',{text:a}),el('b',{style:'white-space:normal;text-align:left',text:b})]));};if(g)kv(r.full?'שלל, כמה שאפשר לסחוב':'שלל',g);if(t)kv('לקחו מכם',t);if(r.pts)kv('נקודות לטבלה',String(r.pts));if(r.est!==undefined&&r.est!==null)kv('הסיכוי שחושב לפני הקרב',r.est+'%');if(r.wall0)kv('החומה בסוף הקרב',r.wall+'%');return o;};
})();
