/* extras.js: loaded in the head of every page, after all css (lib.mjs, one line). No library, nothing is sent anywhere. Look in extras.css
 1 reading settings (localStorage mrp._a11y): text size, contrast, underline, plain font, no motion, big pointer. Put on the page before the first paint.
   text size: every font-size in our css is multiplied, so the layout stays and only the letters grow. Site pages only, not game screens.
   no motion: our css rules for "less motion" are switched on, and matchMedia answers yes, so games that ask the device obey too.
 2 the line about storage (localStorage mrp._privacy), shown once on site pages, and the window of privacy settings with a button that deletes all.
   window.CONSENT = {count, ads}: both false until the person agrees. Before a visitor counter or ads start, raise V: the line is shown again.
 3 back to the top of the page
 Links that end with accessibility/#settings or privacy/#settings open the windows in place. */
(function(){'use strict';
var D=document,R=D.documentElement,V=1,K='mrp._a11y',KP='mrp._privacy';
function rd(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:null;}catch(e){return null;}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
/* ---------- 1 reading settings ---------- */
var S=rd(K)||{},F=[1,1.15,1.3],FL=[['c','a-con'],['l','a-lnk'],['f','a-fnt'],['m','a-stl'],['p','a-ptr']],old=new Map(),was=1;
function scale(v,f){return v.replace(/(\d*\.?\d+)(px|rem)/g,function(_,n,u){var g=u==='px'?(n>34?1+(f-1)*.4:n>24?1+(f-1)*.7:f):f;return Math.round(n*g*100)/100+u;});}
function one(o,f){if(!o.style)return;var v=old.get(o);if(v===undefined){v=o.style.fontSize;/* font:700 17px/1 var(--t) hides its size from fontSize */if(!v){var h=/(?:^|\s)((?:clamp|max|min|calc)\([^)]*\)|\d*\.?\d+(?:px|vw|rem))(?=[\s\/])/.exec(o.style.getPropertyValue('font'));v=h?h[1]:'';}if(!v||!/\d(px|vw|rem)/.test(v))return;old.set(o,v);}o.style.setProperty('font-size',scale(v,f),o.style.getPropertyPriority('font-size'));}
function rules(l,f,still){for(var i=0;i<l.length;i++){var r=l[i],m=r.media&&r.media.mediaText;
 if(m){if(m==='print')continue;var q=old.get(r)||m;if(/prefers-reduced-motion:\s*reduce/.test(q)){old.set(r,q);r.media.mediaText=still?q.replace(/\(prefers-reduced-motion:\s*reduce\)/g,'(min-width:0px)'):q;}}
 if(f&&r.selectorText)one(r,f);if(r.cssRules&&r.cssRules.length&&r.type!==7)rules(r.cssRules,f,still);}}
// in the head the body is not there yet: game screens are known by their css
function sheets(){var site=D.body?SITE():!D.querySelector('link[href*="css/shell.css"],link[href*="css/world.css"],link[href*="css/daily-b.css"]')&&!/\/kids\/[a-z]/.test(location.pathname),f=site?F[S.z|0]||1:1,go=f!==1||was!==1;for(var i=0;i<D.styleSheets.length;i++){var l=null;try{l=D.styleSheets[i].cssRules;}catch(e){}if(l)rules(l,go?f:0,!!S.m);}
 if(go&&D.body)D.querySelectorAll('[style*="font"]').forEach(function(e){one(e,f);});was=f;}
function SITE(){return D.body.classList.contains('site')&&!/(^| )(kdx|pg-cw|pg-map)( |$)/.test(D.body.className);}
function put(){FL.forEach(function(x){R.classList.toggle(x[1],!!S[x[0]]);});R.classList.toggle('a-big',!!(S.z|0));R.classList.toggle('a-big2',(S.z|0)===2);sheets();}
var mm=window.matchMedia;if(mm)window.matchMedia=function(q){if(S.m&&/prefers-reduced-motion/.test(q)){var n=function(){};return{matches:!/no-preference/.test(q),media:q,onchange:null,addEventListener:n,removeEventListener:n,addListener:n,removeListener:n,dispatchEvent:function(){return false;}};}return mm.call(window,q);};
if(Object.keys(S).some(function(k){return S[k];}))put();
addEventListener('beforeprint',function(){if(!S.z)return;var z=S.z;S.z=0;put();S.z=z;});addEventListener('afterprint',function(){if(S.z)put();});
function calm(){return!!S.m||!!mm&&mm.call(window,'(prefers-reduced-motion:reduce)').matches;}
/* ---------- 2 what the person agreed to ---------- */
var P=rd(KP);
function agree(){window.CONSENT={count:!!(P&&P.count===true),ads:!!(P&&P.ads===true)};}
agree();
function keep(o){P=P||{};for(var k in o||{})P[k]=o[k];P.v=V;P.at=new Date().toISOString().slice(0,10);wr(KP,P);agree();dispatchEvent(new CustomEvent('consent',{detail:window.CONSENT}));}

D.addEventListener('DOMContentLoaded',function(){
if(!window.el||!window.$)return;
if(S.z)sheets();
var site=SITE(),low=0,bar=null,up=null;
function svg(p,s,w){var t=D.createElement('span');t.innerHTML='<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.9)+'" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';return t.firstChild;}
var X='<path d="M6 6l12 12M18 6L6 18"/>',MAN='<circle cx="12" cy="12" r="9.600"/><circle cx="12" cy="7.200" r="1.100" fill="currentColor"/><path d="M7.500 10.200c1.500.5 3 .8 4.500.8s3-.3 4.500-.8M12 11v3.200M9.800 18l2.200-3.800 2.200 3.800"/>';
/* one kind of window for both */
function win(id,title,kids){var o=D.getElementById(id);if(o)o.remove();var back=D.activeElement,d=el('dialog',{class:'xd',id:id,'aria-labelledby':id+'-t'},[el('div',{class:'xd-h'},[el('h2',{id:id+'-t',text:title}),el('button',{type:'button',class:'ib','aria-label':'לסגור'},[svg(X,24)])]),el('div',{class:'xd-b'},kids)]);
 d.querySelector('.ib').onclick=function(){d.close();};d.addEventListener('click',function(e){if(e.target===d)d.close();});d.addEventListener('close',function(){d.remove();if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true});});
 D.body.append(d);if(S.z)sheets();d.showModal();return d;}
function sw(t,sub,on,f){var i=el('input',{type:'checkbox',role:'switch'});i.checked=!!on;i.addEventListener('change',function(){f(i.checked);});return el('label',{class:'xd-sw'},[el('span',{},[el('b',{text:t}),sub?el('small',{text:sub}):'']),i]);}
/* ---- window: reading settings */
function access(){var st=el('p',{class:'xd-st small muted',role:'status'});
 function save(t){if(Object.keys(S).some(function(k){return S[k];}))wr(K,S);else try{localStorage.removeItem(K);}catch(e){}put();place();st.textContent=t;}
 var z=el('div',{class:'xd-z'},['רגיל','גדול','גדול מאוד'].map(function(t,i){var r=el('input',{type:'radio',name:'xz',value:i});r.checked=(S.z|0)===i;r.addEventListener('change',function(){S.z=i;save('גודל הטקסט: '+t);});return el('label',{},[r,el('span',{text:t})]);}));
 var list=[['c','ניגודיות חזקה','טקסט שחור וקווים כהים. במשחקים הטקסט בהיר יותר'],['l','קו מתחת לקישורים',''],['f','גופן פשוט וקריא','אותיות פשוטות ורווח גדול יותר בין השורות'],['m','לעצור תנועה','בלי אנימציות ובלי גלילה חלקה. עובד גם במשחקים'],['p','סמן גדול וסימון בולט','סמן עכבר גדול ומסגרת עבה סביב הכפתור הנבחר']].map(function(x){return sw(x[1],x[2],S[x[0]],function(on){S[x[0]]=on?1:0;save(x[1]+(on?': פועל':': כבוי'));});});
 var d=win('xa','תצוגה ונגישות',[el('fieldset',{class:'xd-f'},[el('legend',{text:'גודל הטקסט'}),z]),el('div',{class:'xd-l'},list),el('p',{class:'small muted',text:'הבחירה נשמרת בדפדפן הזה. גודל הטקסט, הקישורים והגופן פועלים בעמודי האתר ולא בתוך המשחקים. משחק שכבר פתוח יתעדכן בכניסה הבאה.'}),st,
  el('div',{class:'btns'},[el('button',{type:'button',class:'btn line',text:'לאפס הכול',onclick:function(){S={};save('הכול חזר למצב הרגיל');$$('input',d).forEach(function(i){i.checked=i.type==='radio'&&i.value==='0';});}}),el('a',{class:'btn line',href:BASE+'accessibility/',text:'על הנגישות באתר'})])]);}
/* ---- what is kept in this browser, in plain words */
var MINE=/^(mrp\.|seen\.|crown\.tab)/;
function keys(s){var r=[];try{for(var i=0;i<s.length;i++)if(MINE.test(s.key(i)))r.push(s.key(i));}catch(e){}return r;}
function stores(){var r=[];['localStorage','sessionStorage'].forEach(function(n){try{r.push(window[n]);}catch(e){}});return r;}
var KIND=[[/^acct/,'הכניסה לחשבון','כדי שלא תצטרכו להיכנס מחדש בכל פעם'],[/^gym/,'האימונים','התוכנית, המשקלים והמדידות שרשמתם'],[/^(myname$|_tc\.|quizown|classquiz|seder|hol\.|kids\.drawing)/,'דברים שכתבתם או ציירתם','למשל שם במשחק, רשימת שמות לקבוצות או ציור'],[/^(_a11y|_privacy)$/,'הבחירות בחלונות האלה','תצוגה, נגישות ופרטיות'],[/^(sound|ksnd|buzz|full|kids\.(snd|nmax|msize)|bd\.sound|arc\.sound|armysound|armyfast|steelspeed|steelauto|ck\.(autoq|cfg)|rc\.filter|td\.w|city|timepick|skf|kwslow|kwhide|kwchat|partymute|info\.card|tl\.rates|print\.|crown\.lang|dor\.opt|last$)/,'הגדרות','צלילים, עיר למזג האוויר, סינון ודברים דומים'],[/./,'ההתקדמות במשחקים','מקומות, שיאים, גביעים וחידות שפתרתם']];
function kept(){var c={};keys(localStorage).forEach(function(k){var n=k.replace(/^mrp\./,'');for(var i=0;i<KIND.length;i++)if(KIND[i][0].test(n)){c[i]=(c[i]||0)+1;break;}});var t=keys(sessionStorage).length;
 var l=[5,1,2,4,3,0].filter(function(i){return c[i];}).map(function(i){return[KIND[i][1],KIND[i][2],c[i]];});if(t)l.push(['סימנים זמניים','נמחקים לבד כשסוגרים את הכרטיסייה',t]);
 if(!l.length)return el('p',{class:'muted',text:'כרגע לא שמור כאן כלום.'});
 return el('ul',{class:'xd-k'},l.map(function(x){return el('li',{},[el('span',{},[el('b',{text:x[0]}),el('small',{text:x[1]})]),el('em',{text:x[2]===1?'פריט אחד':x[2]+' פריטים'})]);}));}
function wipe(){stores().forEach(function(s){keys(s).forEach(function(k){try{s.removeItem(k);}catch(e){}});});}
/* ---- window: privacy settings */
function privacy(){var gone=false,box=el('div'),st=el('p',{class:'xd-st small muted',role:'status'}),A=window.ACCT,del=el('div',{class:'xd-del'});
 function ask(){var u=A&&A.user,no=el('button',{type:'button',class:'btn line',text:'לא, להשאיר',onclick:function(){start();del.querySelector('button').focus();}}),yes=el('button',{type:'button',class:'btn xd-red',text:'כן, למחוק הכול'}),er=el('p',{class:'xd-er',role:'alert'}),h=el('b',{tabindex:'-1',text:'למחוק את כל מה שהאתר שמר בדפדפן הזה?'});
  yes.onclick=function(){if(!u||yes.dataset.f){end();return;}yes.disabled=true;var t=setTimeout(bad,8000),done=false;function bad(){if(done)return;done=true;clearTimeout(t);yes.disabled=false;yes.dataset.f=1;er.textContent='לא הצלחנו לשמור לחשבון את ההתקדמות האחרונה. אפשר לנסות שוב כשיש חיבור, או ללחוץ שוב ולמחוק בלי זה.';}
   A.push(true).then(function(){if(done)return;done=true;clearTimeout(t);end();},bad);};
  del.replaceChildren(h,el('p',{text:(u?'קודם נשמור את ההתקדמות לחשבון, ואז תצאו ממנו כאן. החשבון עצמו נשאר, ומוחקים אותו באזור האישי.'+(A.gym()?'':' יומן האימונים שמור רק במכשיר הזה, והוא יימחק.'):'ההתקדמות במשחקים, השיאים וכל ההגדרות יימחקו.')+' אי אפשר לבטל.'}),er,el('div',{class:'btns'},[yes,no]));del.scrollIntoView({block:'nearest'});h.focus({preventScroll:true});}
 function end(){try{if(A&&(A.user||A.half()))A.drop();}catch(e){}wipe();try{Storage.prototype.setItem=function(){};}catch(e){}addEventListener('pagehide',wipe);gone=true;P=null;S={};agree();put();
  var h=el('b',{tabindex:'-1',text:'הכול נמחק'});box.replaceChildren(el('div',{class:'xd-del ok'},[h,el('p',{text:'בדפדפן הזה לא נשאר דבר ששמרנו. אם משחק שלנו פתוח בכרטיסייה אחרת, כדאי לסגור גם אותה, כי הוא יכול לשמור שוב.'}),el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:'לסגור',onclick:function(){d.close();}})])]));h.focus();}
 function start(){del.replaceChildren(el('button',{type:'button',class:'btn line',text:'למחוק את כל מה שנשמר',onclick:ask}));}start();
 function pick(k,t){return function(on){var o={};o[k]=on;keep(o);st.textContent=t+(on?': הסכמתם':': לא');};}
 box.append(el('p',{text:'האתר שומר מידע רק כדי שהוא יעבוד: ההתקדמות, ההגדרות והכניסה לחשבון. אין כאן עוגיות מעקב.'}),el('h3',{text:'מה שמור עכשיו בדפדפן הזה'}),kept(),del,
  el('h3',{text:'דברים שאולי יתווספו'}),el('p',{class:'small muted',text:'שני אלה לא פועלים היום באתר. אם יופעלו, הם יחולו רק על מי שהסכים.'}),el('div',{class:'xd-l'},[sw('ספירת ביקורים','מספר הכניסות לכל עמוד, בלי שם ובלי כתובת',CONSENT.count,pick('count','ספירת ביקורים')),sw('עוגיות של פרסומות','של חברות פרסום, אם יהיו באתר פרסומות',CONSENT.ads,pick('ads','עוגיות של פרסומות'))]),st,
  el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:'סיימתי',onclick:function(){d.close();}}),el('a',{class:'btn line',href:BASE+'privacy/',text:'כל הפרטים'})]));
 var d=win('xp','הגדרות פרטיות',[box]);d.addEventListener('close',function(){if(gone){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}location.reload();return;}if(bar)shut();});}
/* ---- the line at the bottom, once */
function shut(){keep();if(bar)bar.remove();bar=null;R.style.removeProperty('--xb');place();var m=$(scrollY<100?'.hd .logo':'#main')||$('#main');if(m&&(!D.activeElement||D.activeElement===D.body)){if(m.id)m.tabIndex=-1;m.focus({preventScroll:true});}}
if(site&&!/(^| )(da-dor|da-timeline)( |$)/.test(D.body.className)&&!(P&&P.v>=V)){bar=el('section',{class:'xb','aria-label':'מה האתר שומר'},[el('div',{class:'wrap'},[el('p',{text:'האתר שומר בדפדפן את ההתקדמות, ההגדרות והכניסה לחשבון. אין כאן עוגיות מעקב ואין פרסומות.'}),el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:'הבנתי',onclick:shut}),el('button',{type:'button',class:'btn line',text:'מה נשמר ואיך מוחקים',onclick:privacy})])])]);var sk=$('.skip');if(sk)sk.after(bar);else D.body.prepend(bar);if(S.z)sheets();}
/* ---------- 3 back to the top, and the place of what stands at the bottom ---------- */
if(site&&!/(^| )(da-dor|da-timeline)( |$)/.test(D.body.className)){up=el('button',{type:'button',class:'xu','aria-label':'חזרה לתחילת העמוד',title:'חזרה למעלה',onclick:function(){scrollTo({top:0,behavior:calm()?'auto':'smooth'});var m=$('#main');if(m){m.tabIndex=-1;m.focus({preventScroll:true});}}},[svg('<path d="M12 19.500V5M5.500 11L12 4.500 18.500 11"/>',24,2.400)]);var ma=$('#main');if(ma)ma.after(up);else D.body.append(up);}
var ft=$('.ft'),tick=0;
function place(){tick=0;low=0;$$('.tabbar,.rc-tm,.gy-rest').forEach(function(e){var b=e.getBoundingClientRect(),c=getComputedStyle(e);if(b.height&&c.position==='fixed'&&c.visibility!=='hidden'&&b.top<innerHeight)low=Math.max(low,innerHeight-b.top);});
 if(bar){bar.style.bottom=low+'px';var h=bar.offsetHeight;R.style.setProperty('--xb',h+'px');low+=h;}
 if(!up)return;var a=D.activeElement,ty=a&&a.matches&&a.matches('textarea,select,[contenteditable=true],input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button])'),on=scrollY>innerHeight*1.5&&!ty;
 up.classList.toggle('on',on);var f=ft?ft.getBoundingClientRect().top:1e9;up.style.bottom=Math.max(low,f<innerHeight?Math.min(innerHeight-f,innerHeight-150):0)+16+'px';}
function soon(){if(!tick)tick=requestAnimationFrame(place);}
if(bar||up){addEventListener('scroll',soon,{passive:true});addEventListener('resize',soon);D.addEventListener('focusin',soon);D.addEventListener('focusout',function(){setTimeout(soon,60);});place();addEventListener('load',soon);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(soon);}
/* ---- the button in the head of site pages */
var h=site&&$('.hd-t .wrap');if(h){var b=el('button',{type:'button',class:'xa','aria-haspopup':'dialog',title:'תצוגה ונגישות'},[svg(MAN,24,1.800),el('span',{text:'נגישות'})]);b.onclick=access;h.insertBefore(b,h.querySelector('.hd-q')||h.querySelector('.acb'));}
/* ---- links that open the windows */
function open(x){var m=$('dialog.drawer[open]');if(m)m.close();x==='p'?privacy():access();}
function which(u){var m=/(accessibility|privacy)\/(index\.html)?#settings$/.exec(u||'');return m?m[1]==='privacy'?'p':'a':'';}
D.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;var t=e.target.closest&&e.target.closest('a[href$="#settings"]'),w=t&&which(t.href);if(!w)return;e.preventDefault();open(w);},true);
var w0=which(location.href);if(w0)open(w0);addEventListener('hashchange',function(){var w=which(location.href);if(w&&!$('.xd[open]'))open(w);});
});
})();
