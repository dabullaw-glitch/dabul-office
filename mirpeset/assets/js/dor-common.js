// shared by the daily games and the family league. DAY: day number by Israel time, records, streak. LEAGUE: the family table kept on this phone. CH: a result carried inside a link
(function(){'use strict';
var EPOCH=Date.UTC(2026,11,21),CYCLE=60,MS=864e5; // day 1 = 21.12.2026
var NAMES={dor:'דור מול דור',timeline:'מה קדם למה?',map:'איפה זה בארץ?',crossword:'התשחץ היומי',word:'חלונות',groups:'ארבעה שולחנות',sudoku:'סודוקו יומי',level:'השלב היומי',english:'אנגלית בסיפורים',challenge:'האתגר היומי'};
var D=window.DAY={
 now:function(t){var k=ilToday(t);return Math.round((Date.UTC(k.y,k.m-1,k.d)-EPOCH)/MS)+1;},
 date:function(n){return new Date(EPOCH+(n-1)*MS+432e5);},
 long:function(n){return new Intl.DateTimeFormat('he-IL',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(D.date(n));},
 short:function(n){return new Intl.DateTimeFormat('he-IL',{day:'numeric',month:'numeric',timeZone:'UTC'}).format(D.date(n));},
 set:function(n){return((n-1)%CYCLE+CYCLE)%CYCLE+1;},round:function(n){return Math.floor((n-1)/CYCLE);},CYCLE:CYCLE,NAMES:NAMES,
 recs:function(g){var r=store.get('day.'+g,{});return r&&typeof r==='object'&&!Array.isArray(r)?r:{};},
 rec:function(g,n){return D.recs(g)[n]||null;},
 // the first result of a day is the one that counts. pr = a past day played for practice. up = a better result later the same day may take its place (sudoku has three boards)
 save:function(g,n,r){var a=D.recs(g),o=a[n];if(!o)a[n]=r;else if(o.pr&&r.s>o.s||r.up&&!o.pr&&r.s>=o.s)a[n]=r;else return o;store.set('day.'+g,a);return a[n];},
 streak:function(g){var a=D.recs(g),n=D.now(),c=0,ok=function(i){return a[i]&&!a[i].pr;};if(!ok(n))n--;while(ok(n)){c++;n--;}return c;},
 // all games together: a day counts when one daily game was finished. one missed day in every seven is a grace day and does not break the run
 line:function(){var d={},n=D.now(),first=n,c=0,g=null,x={},i;Object.keys(NAMES).forEach(function(k){var a=D.recs(k);for(var j in a)if(!a[j].pr&&j>0&&j<=n){d[j]=1;first=Math.min(first,+j);}});for(i=first;i<=n;i++){if(d[i]){c++;x[i]=1;}else if(i<n){if(c&&(g===null||i-g>=7)){g=i;x[i]=2;}else{c=0;g=null;}}}return{n:n,c:c,x:x};},
 run:function(){return D.line().c;},
 days7:function(){var l=D.line(),r=[];for(var i=6;i>=0;i--){var k=l.n-i;r.push({n:k,done:l.x[k]===1,grace:l.x[k]===2&&l.c>0,today:!i});}return r;},
 leftMs:function(){var k=ilToday(),t,o;for(o=3;o>1;o--){t=Date.UTC(k.y,k.m-1,k.d+1)-o*36e5;if(ilToday(new Date(t)).key!==k.key&&ilToday(new Date(t-1000)).key===k.key)break;}return Math.max(0,t-Date.now());},
 // time until midnight in Israel, as text
 left:function(){var m=Math.ceil(D.leftMs()/6e4),h=Math.floor(m/60),H=h===1?'שעה':h===2?'שעתיים':h+' שעות';m%=60;var M=m===1?'דקה':m===2?'שתי דקות':m+' דקות';return h?H+(m?(m===1||m===2?' ו':' ו-')+M:''):M;},
 // calls f when the date in Israel changes while the page is open
 watch:function(f){var n=D.now();function c(){var m=D.now();if(m!==n){n=m;f(m);}}setInterval(c,20000);document.addEventListener('visibilitychange',c);window.addEventListener('focus',c);},
 days:function(c){return c===1?'יום אחד':c===2?'יומיים':c+' ימים';}
};
/* ---- family league. {name,members:[{id,n}],log:[{d,g,p,s}]} ---- */
var L=window.LEAGUE={KEY:'family.v1',
 get:function(){var f=store.get(L.KEY,null);return f&&f.members&&f.log?f:null;},put:function(f){return store.set(L.KEY,f);},
 clean:function(s,m){return String(s||'').replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069<>~]/g,'').replace(/\s+/g,' ').trim().slice(0,m||14);},
 has:function(d,g,p){var f=L.get();return !!f&&f.log.some(function(x){return x.d===d&&x.g===g&&x.p===p;});},
 // one result for each person, game and day. returns false when there already is one
 add:function(d,g,p,s){var f=L.get();if(!f||!NAMES[g]||!f.members.some(function(m){return m.id===p;})||L.has(d,g,p))return false;f.log.push({d:d,g:g,p:p,s:Math.max(0,Math.min(10,Math.round(s)))});return L.put(f);},
 // number of the first day (Sunday) of the week of day n
 week:function(n){return n-D.date(n).getUTCDay();},
 table:function(w){var f=L.get();if(!f)return[];return f.members.map(function(m){var r={id:m.id,n:m.n,g:{},t:0,c:0};f.log.forEach(function(x){if(x.p===m.id&&x.d>=w&&x.d<w+7){r.g[x.g]=(r.g[x.g]||0)+x.s;r.t+=x.s;r.c++;}});return r;}).sort(function(a,b){return b.t-a.t||a.c-b.c;});}
};
/* ---- a result inside a link: ...#e=<base64url of game~day~score~name> ---- */
var PATH={dor:'games/dor/',timeline:'games/timeline/',word:'games/word/',groups:'games/groups/',sudoku:'games/sudoku/',challenge:'challenge/'},MAX={challenge:100}; // MAX: the top score, 10 when not written
window.CH={
 make:function(g,d,s,name){var b=new TextEncoder().encode([g,d,s,L.clean(name)].join('~')),t='';b.forEach(function(c){t+=String.fromCharCode(c);});return new URL(BASE+PATH[g],location.href.split('#')[0].split('?')[0]).href.replace(/index\.html$/,'')+'#e='+btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');},
 read:function(h){var m=/[#&]e=([\w-]{4,200})/.exec(h===undefined?location.hash:h);if(!m)return null;try{var t=atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),a=new Uint8Array(t.length);for(var i=0;i<t.length;i++)a[i]=t.charCodeAt(i);var p=new TextDecoder('utf-8',{fatal:true}).decode(a).split('~');var d=+p[1],s=+p[2];if(!PATH[p[0]]||p.length!==4||!/^\d{1,5}$/.test(p[1])||!/^\d{1,3}$/.test(p[2])||d<1||d>D.now()||s>(MAX[p[0]]||10))return null;return{g:p[0],d:d,s:s,n:L.clean(p[3])||'מי ששלח לך'};}catch(e){return null;}}
};
/* ---- sharing: the share sheet of the phone, or copy ---- */
window.copyText=function(t){function old(){var a=el('textarea',{readonly:'','aria-hidden':'true',style:'position:fixed;top:0;opacity:0'});a.value=t;document.body.append(a);a.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();return ok;}
 var p=navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(function(){return true;},old):Promise.resolve(old());return p.then(function(ok){if(ok)T('הועתק. אפשר להדביק בהודעה');else window.prompt('להעתיק מכאן:',t);return ok;});};
window.shareText=function(t,url){if(navigator.share)return navigator.share({text:t+'\n'+url}).catch(function(e){if(e&&e.name==='AbortError')return;return copyText(t+'\n'+url);});return copyText(t+'\n'+url);};
/* ---- parts of the page that both games share ---- */
// buttons of family members, to put a result in the league. who=name to prefer
window.leagueRow=function(d,g,s,who){var f=L.get();if(!f)return null;var box=el('div',{class:'da-lg'});
 function draw(){box.textContent='';f=L.get();var m=f.members,mine=who&&m.filter(function(x){return x.n===who;});box.append(el('p',{text:'לרשום '+s+' נקודות בליגה "'+f.name+'" על שם:'}));
  var c=el('div',{class:'chips'});(mine&&mine.length?mine:m).forEach(function(x){var on=L.has(d,g,x.id);c.append(el('button',{type:'button',class:'chip',text:on?x.n+', נרשם':x.n,disabled:on?'':null,onclick:function(){if(L.add(d,g,x.id,s)){draw();T('נרשם בליגה');}}}));});box.append(c);}
 draw();return box;};
// someone sent a challenge. returns the box or null
window.challengeBox=function(g,play){var c=CH.read();if(!c||c.g!==g)return null;var mine=D.rec(g,c.d),b=el('div',{class:'da-ch'});
 b.append(el('b',{text:c.n+': '+c.s+' מתוך 10'}),el('span',{text:(c.d===D.now()?'במשחק של היום':'ביום '+c.d+', '+D.short(c.d))+'. '+(mine?(mine.s>c.s?'התוצאה שלך: '+mine.s+'. ניצחת.':mine.s===c.s?'גם לך '+mine.s+'. תיקו.':'התוצאה שלך: '+mine.s+'. הפעם '+c.n+' בראש.'):'אפשר לנצח?')}));
 if(!mine&&c.d!==D.now()&&play)b.append(el('button',{type:'button',class:'btn line',text:'לשחק את יום '+c.d,onclick:function(){play(c.d);}}));
 if(D.now()-c.d<14){var r=leagueRow(c.d,g,c.s,c.n);if(r)b.append(r);}
 return b;};
// past days as buttons
window.pastDays=function(g,box,play){var n=D.now(),a=D.recs(g),max=Math.min(n-1,CYCLE-1),lim=12;
 function draw(){box.textContent='';if(max<1){box.append(el('p',{class:'muted',text:'מחר יהיה כאן יום אחד לאימון.'}));return;}var gr=el('div',{class:'da-days'});for(var i=1;i<=Math.min(max,lim);i++)(function(d){var r=a[d];gr.append(el('button',{type:'button',onclick:function(){play(d);}},[el('b',{text:'יום '+d}),el('span',{text:D.short(d)}),el('span',{text:r?r.s+' מתוך 10':'עוד לא שיחקת'})]));})(n-i);box.append(gr);
  if(max>lim)box.append(el('button',{type:'button',class:'btn line da-more',text:'עוד ימים',onclick:function(){lim+=24;draw();}}));}
 draw();};
window.nameField=function(){var i=el('input',{class:'in',id:'myname',maxlength:'14',autocomplete:'nickname',placeholder:'לא חובה'});i.value=L.clean(store.get('myname',''));i.addEventListener('input',function(){store.set('myname',L.clean(i.value));});return el('div',{class:'da-nm'},[el('label',{for:'myname',text:'השם שיופיע באתגר'}),i]);};
window.marks=function(m,lab){return el('div',{class:'da-marks',role:'img','aria-label':lab},m.split('').map(function(x){return el('i',{class:x==='1'?'on':''});}));};
/* ---- the run: seven small windows for the last seven days. streakBar(box) fills the box, and again after every finished game ---- */
var CSS='.skb{display:flex;align-items:center;flex-wrap:wrap;gap:12px 24px}.skb-n{display:flex;align-items:center;gap:10px;min-width:150px}.skb-n b{font:800 44px/1 var(--t);font-variant-numeric:tabular-nums}.skb-n span{line-height:1.35;font-size:16px}.skb-n strong{display:block;font-size:18px}.skb ol{display:flex;gap:7px;list-style:none;margin:0;padding:0}.skb li{width:36px;text-align:center;font-size:14px;line-height:1.3}.skb li i{display:block;width:36px;height:44px;background:url('+BASE+'img/dc_win_s.webp) 0 0/300% 100% no-repeat;margin-bottom:3px}.skb li.l i{background-position:50% 0;filter:drop-shadow(0 0 5px rgba(236,178,74,.7))}.skb li.g i{background-position:100% 0}.skb li.t{font-weight:700}.skb li span{white-space:nowrap}.skb p{flex-basis:100%;font-size:15px;margin:0;opacity:.86}'
+'.dye{margin-top:22px;padding-top:18px;border-top:1px solid rgba(128,128,128,.35)}.dye-c{margin:14px 0 0!important;font-size:16px}.dye-c b{font-variant-numeric:tabular-nums}.dye-n{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px;max-width:560px}.dye-n a{color:inherit;text-decoration:none;font-weight:700;font-size:15px;line-height:1.3}.dye-n img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px;margin-bottom:6px}.dye-n a:hover{text-decoration:underline;text-underline-offset:4px}.dye h3{font-size:17px;margin-top:18px}@media(max-width:400px){.skb ol{gap:5px}.skb li{width:33px;font-size:13px}.skb li i{width:33px;height:40px}}';
function css(){if(!document.getElementById('skbcss'))document.head.append(el('style',{id:'skbcss',text:CSS}));}
window.streakBar=function(box){if(!box)return null;css();var l=D.days7(),c=D.run(),DN=['א','ב','ג','ד','ה','ו','ש'],gr=l.some(function(d){return d.grace;}),now=l[6].done;box.textContent='';
 box.append(el('div',{class:'skb'},[el('div',{class:'skb-n'},c?[el('b',{text:c}),el('span',{},[el('strong',{text:c===1?'יום של משחק':'ימים ברצף'}),now?'היום כבר בפנים':'משחק אחד היום ממשיך'])]:[el('span',{},[el('strong',{text:'הרצף מתחיל כאן'}),'משחק אחד ביום מדליק חלון'])]),
  el('ol',{'aria-label':'שבעת הימים האחרונים'},l.map(function(d){return el('li',{class:(d.done?'l':d.grace?'g':'')+(d.today?' t':'')},[el('i',{'aria-hidden':'true'}),el('span',{'aria-hidden':'true',text:d.today?'היום':DN[D.date(d.n).getUTCDay()]+"'"}),el('span',{class:'sr',text:D.long(d.n)+': '+(d.done?'שיחקת':d.grace?'יום חסד':d.today?'עוד לא שיחקת':'לא שיחקת')})]);})),gr?el('p',{text:'החלון הכחול הוא יום חסד: יום אחד בשבוע אפשר לפספס, והרצף נשמר.'}):'']));return box;};
/* ---- what comes after every daily game: the run, time to the next one, and games of today that are still open ---- */
var PIC={dor:'d_dor.jpg',map:'d_map.jpg',timeline:'d_time.jpg',crossword:'d_cross.jpg',word:'d_word.jpg',groups:'d_groups.jpg',sudoku:'d_sudoku.jpg'};
window.dayEnd=function(g){css();var b=el('div',{}),t=el('b',{}),c=el('p',{class:'dye-c'},['המשחק הבא בעוד ',t]),n=D.now(),o=['word','groups','sudoku','dor','map','timeline','crossword'].filter(function(k){var r=D.rec(k,n);return k!==g&&(!r||r.pr);}).slice(0,3);
 function tick(){if(!t.isConnected&&t.seen)return clearInterval(iv);t.seen=t.isConnected;t.textContent=D.left();}t.textContent=D.left();var iv=setInterval(tick,15000);streakBar(b);
 return el('div',{class:'dye'},[b,c].concat(o.length?[el('h3',{text:'עוד לא שיחקת היום'}),el('div',{class:'dye-n'},o.map(function(k){return el('a',{href:BASE+'games/'+k+'/'},[el('img',{src:BASE+'img/'+PIC[k],alt:'',loading:'lazy'}),NAMES[k]]);}))]:[el('p',{class:'dye-c',text:'כל המשחקים של היום כבר מאחוריך.'})]));};
})();
