'use strict';
(function(){
var $=function(s,r){return(r||document).querySelector(s)},A=$('#app'),POP=$('#pop'),SH=$('#sheet'),TB=$('#tabs');
var IX=null,D=null,cache={},cur=null,tick=null,lastAct=0,sayOn=false,sayI=-1;
var TOP={all:'הכול',business:'עסקים',money:'כסף',investing:'השקעות',economy:'כלכלה',success:'הצלחה',marketing:'שיווק',realestate:'נדל״ן',negotiation:'משא ומתן'};
var SL=['','קל','בינוני'],BL=['','בינוני','מתקדם','קשה'],PO={n:'שם עצם',v:'פועל',a:'תואר',r:'תואר הפועל',p:'מילת יחס',o:'כינוי',c:'מילת קישור',d:'מילית','':''};
/* storage: everything stays in this browser */
var KEY='read10',S={v:1,days:{},goal:10,fs:20,th:'',rate:.9,learn:{},known:{},done:{},pos:{},last:null};
try{var j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&typeof j==='object')merge(j)}catch(e){}
function merge(j){['days','learn','known','done','pos'].forEach(function(k){if(j[k]&&typeof j[k]==='object'&&!Array.isArray(j[k]))S[k]=j[k]});
 if(+j.goal>=5&&+j.goal<=60)S.goal=+j.goal;if(+j.fs>=16&&+j.fs<=30)S.fs=+j.fs;if(['','light','dark'].indexOf(j.th)>=0)S.th=j.th;if(+j.rate>=.5&&+j.rate<=1.2)S.rate=+j.rate;
 if(typeof j.last==='string'&&/^[a-z0-9-]+\/\d+$/.test(j.last))S.last=j.last}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function look(){var d=S.th||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.t=d;document.documentElement.style.setProperty('--fs',S.fs+'px');$('meta[name=theme-color]').content=d==='dark'?'#0e1a1d':'#eef2f1'}
look();try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',look)}catch(e){}
/* dom helper: text only, never html from data */
function h(t,a){var e=document.createElement(t),i,k;for(k in a||{}){if(a[k]==null||a[k]===false)continue;if(k==='on')for(i in a.on)e.addEventListener(i,a.on[i]);else if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]===true?'':a[k])}
 for(i=2;i<arguments.length;i++)add(e,arguments[i]);return e}
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(function(x){add(e,x)});else e.append(c)}
var P={book:'M4 5.5C6.5 4.300 9.500 4.300 12 6c2.500-1.700 5.500-1.700 8-.5v13c-2.500-1.200-5.500-1.200-8 .5-2.500-1.700-5.500-1.700-8-.5zM12 6v13',day:'M12 7v5l3.500 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',word:'M5 19l1-4L15.500 5.500a2.100 2.100 0 0 1 3 3L9 18zM13 19h6',say:'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',stop:'M7 7h10v10H7z',back:'M9 6l6 6-6 6'};
function ic(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');p.setAttribute('d',P[n]);s.append(p);return s}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},3200)}
function dk(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function secs(k){return S.days[k||dk()]||0}
function met(k){return secs(k)>=S.goal*60}
function streak(){var d=new Date(),n=0;if(!met(dk(d)))d.setDate(d.getDate()-1);while(met(dk(d))&&n<9999){n++;d.setDate(d.getDate()-1)}return n}
function mins(w){return Math.max(1,Math.round(w/100))}
/* data */
function get(u){return fetch(u).then(function(r){if(!r.ok)throw Error(r.status);return r.json()})}
function book(id){return cache[id]?Promise.resolve(cache[id]):get('books/'+id+'.json').then(function(x){return cache[id]=x})}
function meta(id){return IX.b.filter(function(b){return b.id===id})[0]}
function sh(i){return IX.s[i]}
function sIdx(id){for(var i=0;i<IX.s.length;i++)if(IX.s[i].id===id)return i;return -1}
/* order: easy first, topics mixed */
function path(){if(path.c)return path.c;var o=[];[1,2].forEach(function(l){var g={};IX.s.forEach(function(s,i){if(s.l===l)(g[s.t]=g[s.t]||[]).push(i)});var k=Object.keys(g),more=true;while(more){more=false;k.forEach(function(t){if(g[t].length){o.push(g[t].shift());more=true}})}});return path.c=o}
function nextShort(){var p=path();for(var i=0;i<p.length;i++)if(!S.done['short/'+p[i]])return p[i];return -1}
function title(k){var a=k.split('/'),i=+a[1];if(a[0]==='short'){var s=sh(i);return s&&{en:s.en,he:s.he,w:s.w}}var b=meta(a[0]);return b&&b.ch[i]&&{en:b.ch[i][0],he:b.he+', מנה '+(i+1)+' מתוך '+b.n,w:b.ch[i][3]}}
/* dictionary */
function norm(w){return w.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-zà-ÿ']/g,'').replace(/^'+|'+$/g,'')}
function find(w){if(!D)return null;var k=norm(w),t=[k];if(/'s$/.test(k))t.push(k.slice(0,-2));if(k.normalize)t.push(k.normalize('NFD').replace(/[\u0300-\u036f]/g,''));
 for(var i=0;i<t.length;i++){var x=t[i],f=Object.prototype.hasOwnProperty.call(D.F,x)?D.F[x].split(','):(Object.prototype.hasOwnProperty.call(D.L,x)?[x]:null);if(f)return{k:x,ls:f.filter(function(l){return D.L[l]}),pre:D.P[x]}}return null}
function gist(w){var f=find(w);if(!f||!f.ls.length)return'';var s=D.L[f.ls[0]];return(f.pre?f.pre+' ':'')+(s[0]==='*'?s.slice(1):s.split('|').map(function(x){return x.slice(x.indexOf(':')+1).split(', ').slice(0,2).join(', ')}).slice(0,2).join('; '))}
function mean(w){var m=h('div',{class:'mean'}),f=find(w);
 if(!f||!f.ls.length){m.append(h('p',{text:/^[A-Z]/.test(w)?'כנראה שם של אדם או מקום':'המילה לא נמצאת במילון'}));m.append(h('p',{class:'f'},gt(w,'לבדוק בתרגום של גוגל')));return m}
 if(f.pre)m.append(h('p',{class:'f',text:'במשמעות של: '+f.pre+' + המילה הבאה'}));
 f.ls.slice(0,3).forEach(function(l){if(l!==norm(w))m.append(h('p',{class:'f'},'צורה של ',h('span',{class:'en',lang:'en',text:l})));
  var s=D.L[l];if(s[0]==='*')s.slice(1).split('; ').forEach(function(x){m.append(h('p',{text:x}))});
  else s.split('|').forEach(function(x){var i=x.indexOf(':'),p=PO[x.slice(0,i)];m.append(h('p',{},p?h('span',{class:'k',text:p}):null,x.slice(i+1)))})});return m}
function gt(t,l){return h('a',{href:'https://translate.google.com/?sl=en&tl=iw&op=translate&text='+encodeURIComponent(t.slice(0,1800)),target:'_blank',rel:'noopener noreferrer',text:l})}
/* speech */
var SY=window.speechSynthesis,V=null;
function voice(){if(!SY)return null;if(V)return V;var v=SY.getVoices().filter(function(x){return/^en[-_](US|GB)/i.test(x.lang)});V=v.filter(function(x){return/Samantha|Ava|Google US|Aria|Jenny|Daniel/i.test(x.name)})[0]||v[0]||null;return V}
if(SY&&SY.addEventListener)SY.addEventListener('voiceschanged',function(){V=null;voice()});
function say(t,end){if(!SY){toast('הדפדפן הזה לא יודע להקריא');return}SY.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';var v=voice();if(v)u.voice=v;u.rate=S.rate;if(end){u.onend=end;u.onerror=function(){stopSay()}}say.u=u;SY.speak(u)}
function stopSay(){sayOn=false;if(SY)SY.cancel();document.querySelectorAll('.pg.say').forEach(function(e){e.classList.remove('say')});var b=$('#listen');if(b){b.setAttribute('aria-pressed','false');b.replaceChildren(ic('say'));b.setAttribute('aria-label','הקראה')}}
function readFrom(i){var ps=[].slice.call(document.querySelectorAll('.pg'));if(i>=ps.length){stopSay();return}
 sayOn=true;sayI=i;ps.forEach(function(e,n){e.classList.toggle('say',n===i)});var r=ps[i].getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-70)scrollBy({top:r.top-110,behavior:'smooth'});act();
 var b=$('#listen');if(b){b.setAttribute('aria-pressed','true');b.replaceChildren(ic('stop'));b.setAttribute('aria-label','עצירת ההקראה')}
 say(ps[i].dataset.t,function(){if(sayOn&&sayI===i)readFrom(i+1)})}
/* bubble */
function closePop(){POP.hidden=true;document.querySelectorAll('.w.on').forEach(function(e){e.classList.remove('on')})}
function phrase(el){var p=el.closest('.pg');if(!p)return null;var ws=[].slice.call(p.querySelectorAll('.w')),i=ws.indexOf(el),a,n;
 for(n=5;n>1;n--)for(a=Math.max(0,i-n+1);a<=i&&a+n<=ws.length;a++){var t=ws.slice(a,a+n).map(function(x){return norm(x.textContent)}).join(' ');if(Object.prototype.hasOwnProperty.call(IX.p,t))return[t,IX.p[t]]}return null}
function ctx(el){var p=el.closest('.pg');if(!p)return'';var t=p.dataset.t,o=0,n=el.previousSibling;while(n){o+=n.textContent.length;n=n.previousSibling}
 var a=Math.max(t.lastIndexOf('. ',o),t.lastIndexOf('? ',o),t.lastIndexOf('! ',o)),b=t.slice(o).search(/[.?!](\s|$)/);a=a<0?0:a+2;b=b<0?t.length:o+b+1;return t.slice(a,b).trim().slice(0,260)}
function openPop(el){closePop();el.classList.add('on');var w=el.textContent,f=find(w),k=(f&&f.k)||norm(w),ipa=D&&(D.I[norm(w)]||D.I[k]);
 var ph=phrase(el),L=h('button',{class:'go','aria-pressed':String(!!S.learn[k]),text:S.learn[k]?'ברשימה שלי':'ללמוד',on:{click:function(){if(S.learn[k]){delete S.learn[k];toast('ירדה מהרשימה')}else{S.learn[k]={t:Date.now(),b:0,due:0,c:ctx(el)};delete S.known[k];toast('נוספה למילים שלי')}save();paint();closePop()}}}),
 K=h('button',{'aria-pressed':String(!!S.known[k]),text:'מוכר לי',on:{click:function(){S.known[k]=1;delete S.learn[k];save();paint();closePop()}}});
 rep(POP,[h('div',{class:'hw'},h('b',{lang:'en',text:w}),ipa?h('span',{text:'/'+ipa+'/'}):null,h('button',{'aria-label':'השמעת המילה',on:{click:function(){if(sayOn)stopSay();say(w)}}},ic('say'))),
  D?mean(w):h('p',{class:'mean',text:'המילון עוד נטען. נסה שוב בעוד רגע.'}),ph?h('p',{class:'phr'},h('span',{class:'en',lang:'en',text:ph[0]}),': '+ph[1]):null,h('div',{class:'ac'},L,K)]);
 POP.hidden=false;var r=el.getBoundingClientRect(),pw=POP.offsetWidth,phh=POP.offsetHeight,vw=document.documentElement.clientWidth,x=Math.min(Math.max(12,r.left+r.width/2-pw/2),vw-pw-12),bot=innerHeight-66,y=r.bottom+10+phh<bot?r.bottom+10:(r.top-10-phh>54?r.top-10-phh:Math.max(54,bot-phh));
 POP.style.left=x+scrollX+'px';POP.style.top=y+scrollY+'px'}
function paint(){document.querySelectorAll('.tx .w').forEach(function(e){var f=find(e.textContent);e.classList.toggle('l',!!S.learn[(f&&f.k)||norm(e.textContent)])})}
document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('.tx .w');if(w){act();if(w.classList.contains('on'))closePop();else openPop(w);return}if(!POP.hidden&&!POP.contains(e.target))closePop()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closePop();closeSheet()}if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('w')){e.preventDefault();openPop(e.target)}});
/* timer: counts only while the page is open in front and in use */
function act(){lastAct=Date.now()}
['scroll','touchstart','pointerdown','keydown'].forEach(function(n){addEventListener(n,act,{passive:true})});
function run(){clearInterval(tick);act();tick=setInterval(function(){if(document.hidden||(!sayOn&&Date.now()-lastAct>120000))return;var k=dk(),b=met(k);S.days[k]=secs(k)+1;bar();if(S.days[k]%5===0)save();if(!b&&met(k)){save();toast('סיימת '+S.goal+' דקות להיום. יפה!')}},1000)}
function halt(){clearInterval(tick);tick=null;save()}
document.addEventListener('visibilitychange',function(){if(document.hidden)save();else act()});addEventListener('pagehide',save);
function bar(){var b=$('#bm'),s=secs(),g=S.goal*60;if(!b)return;b.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2)+' / '+S.goal+' דק׳';$('#bi').style.width=Math.min(100,s/g*100)+'%'}
/* views */
function tabs(a){TB.replaceChildren.apply(TB,[['','היום','day'],['lib','ספרייה','book'],['words','המילים שלי','word']].map(function(t){return h('a',{href:'#/'+t[0],'aria-current':a===t[0]?'page':null},ic(t[2]),t[1])}))}
function rep(e,a){e.replaceChildren.apply(e,a.filter(Boolean))}
function show(){A.replaceChildren.apply(A,[].slice.call(arguments).filter(Boolean));scrollTo(0,0)}
function due(){var n=Date.now();return Object.keys(S.learn).filter(function(k){return(S.learn[k].due||0)<=n})}
function row(href,he,en,em,ok){return h('li',{},h('a',{class:'row',href:href},h('span',{},h('b',{text:he}),h('span',{class:'en',lang:'en',text:en})),h('em',{class:ok?'ok':null,text:em})))}
function shortRow(i){var s=sh(i),d=S.done['short/'+i];return row('#/r/short/'+i,s.he,s.en,d?'קראתי':SL[s.l]+', '+mins(s.w)+' דק׳',d)}
function vHome(){tabs('');var s=secs(),p=Math.min(1,s/(S.goal*60)),c=2*Math.PI*46,st=streak(),n=nextShort(),k=S.last&&!S.done[S.last]&&title(S.last)?S.last:(n>=0?'short/'+n:'money-getting/0'),t=title(k),cont=k===S.last,q=due().length;
 var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 104 104');sv.setAttribute('aria-hidden','true');[['var(--line)',c],['var(--mark)',c*p]].forEach(function(z){var o=document.createElementNS('http://www.w3.org/2000/svg','circle');o.setAttribute('cx',52);o.setAttribute('cy',52);o.setAttribute('r',46);o.setAttribute('fill','none');o.setAttribute('style','stroke:'+z[0]+';stroke-width:10;stroke-dasharray:'+z[1]+' '+c);sv.append(o)});
 var wk=h('div',{class:'week','aria-label':'ימי השבוע'}),d=new Date();d.setDate(d.getDate()-d.getDay());for(var i=0;i<7;i++){var kk=dk(d);wk.append(h('i',{class:(met(kk)?'on ':'')+(kk===dk()?'now':''),text:'אבגדהוש'[i]}));d.setDate(d.getDate()+1)}
 var up=path().filter(function(i){return!S.done['short/'+i]&&'short/'+i!==k}).slice(0,4);
 show(h('div',{style:'display:flex;justify-content:space-between;align-items:center'},h('h1',{text:'עשר דקות'}),h('button',{class:'back',text:'הגדרות',on:{click:sheet}})),
  h('div',{class:'day'},h('div',{class:'ring'},sv,h('b',{},String(Math.floor(s/60)),h('small',{text:'מתוך '+S.goal}))),h('div',{},h('p',{text:met()?'סיימת להיום. כל דקה נוספת היא בונוס.':s?'נשארו '+Math.ceil((S.goal*60-s)/60)+' דקות להיום.':'קרא '+S.goal+' דקות באנגלית היום.'}),h('p',{class:'mut sm',text:st>1?st+' ימים ברצף':st===1?'יום ראשון ברצף':'הרצף מתחיל היום'}),wk)),
  h('section',{class:'next'},h('p',{class:'mut sm',text:cont?'ממשיכים מאיפה שעצרת':'הקריאה הבאה שלך'}),h('span',{class:'en',lang:'en',text:t.en}),h('p',{text:t.he}),h('a',{class:'b1',href:'#/r/'+k,text:cont?'להמשיך לקרוא':'להתחיל לקרוא'})),
  q?[h('h2',{text:'מילים לחזרה'}),h('p',{class:'mut',text:q===1?'מילה אחת מחכה לך':q+' מילים מחכות לך'}),h('a',{class:'b2',style:'margin-top:12px',href:'#/practice',text:'לתרגל עכשיו'})].reduce(function(b,x){b.append(x);return b},h('section')):null,
  up.length?h('section',{},h('h2',{text:'אחר כך'}),h('ul',{class:'list'},up.map(shortRow))):null)}
var topic='all';
function vLib(){tabs('lib');var box=h('div');function fill(){var s=path().filter(function(i){return topic==='all'||sh(i).t===topic}),b=IX.b.filter(function(x){return topic==='all'||x.t===topic}).sort(function(a,c){return a.l-c.l||a.w-c.w});
  box.replaceChildren.apply(box,[s.length?h('section',{},h('h2',{text:'קריאות קצרות'}),h('p',{class:'mut sm',style:'margin-bottom:10px',text:'אנגלית של היום, עם תרגום לעברית לכל פסקה. מומלץ להתחיל כאן.'}),h('ul',{class:'list'},s.map(shortRow))):null,
   b.length?h('section',{},h('h2',{text:'ספרים מלאים'}),h('p',{class:'mut sm',style:'margin-bottom:14px',text:'קלאסיקות מחולקות למנות של עשר דקות בערך. האנגלית בהן ישנה וקשה יותר.'}),h('div',{class:'books'},b.map(function(x){return h('a',{class:'bk',href:'#/b/'+x.id},cover(x),h('b',{class:'t',text:x.he}),h('span',{class:'mut sm',text:BL[x.l]+', '+x.n+' מנות'}))}))):null].filter(Boolean))}
 var ch=h('div',{class:'chips'},Object.keys(TOP).map(function(t){return h('button',{'aria-pressed':String(t===topic),text:TOP[t],on:{click:function(e){topic=t;ch.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b===e.currentTarget))});fill()}}})}));fill();show(h('h1',{text:'ספרייה'}),ch,box)}
function dn(id,n){var c=0;for(var i=0;i<n;i++)if(S.done[id+'/'+i])c++;return c}
function cover(x){return h('div',{class:'cv t-'+x.t},h('b',{lang:'en',text:x.en}),h('small',{lang:'en',text:x.a}),h('u',{},h('i',{style:'width:'+dn(x.id,x.n)/x.n*100+'%'})))}
function vBook(id){tabs('lib');var x=meta(id);if(!x)return vLib();var d=dn(id,x.n),n=0;while(n<x.n&&S.done[id+'/'+n])n++;if(n>=x.n)n=0;var pc=null;
 show(h('a',{class:'back',href:'#/lib'},ic('back'),'ספרייה'),h('div',{class:'hd'},cover(x),h('div',{},h('h1',{style:'font-size:25px',text:x.he}),h('p',{class:'mut sm',style:'margin-top:4px'},h('span',{class:'en',lang:'en',text:x.a}),', '+x.y),h('p',{style:'margin-top:8px',text:x.d}),h('p',{class:'mut sm',style:'margin-top:6px',text:TOP[x.t]+', רמה: '+BL[x.l]+'. '+(d?'קראת '+d+' מתוך '+x.n+' מנות.':x.n+' מנות.')}))),
  h('a',{class:'b1',style:'width:100%;margin-top:20px',href:'#/r/'+id+'/'+n,text:d?'להמשיך במנה '+(n+1):'להתחיל לקרוא'}),h('h2',{text:'תוכן'}),
  h('ul',{class:'list'},x.ch.map(function(c,i){var ok=S.done[id+'/'+i],r=h('li',{},h('a',{class:'row',href:'#/r/'+id+'/'+i},h('span',{},h('span',{class:'en',lang:'en',style:'color:inherit;font-size:16.5px;text-align:left',text:c[0]+(c[2]>1?' ('+c[1]+'/'+c[2]+')':'')})),h('em',{class:ok?'ok':null,text:ok?'קראתי':mins(c[3])+' דק׳'})));return r})))}
function vRead(id,i){var k=id+'/'+i,x=id==='short'?null:meta(id);if(id!=='short'&&!x)return vLib();A.replaceChildren(h('p',{class:'load',text:'פותח...'}));document.body.classList.add('rd');cur=k;
 book(id).then(function(B){if(cur!==k)return;var p=B.parts[i];if(!p){location.hash='#/lib';return}var t=title(k),tx=h('article',{class:'tx',lang:'en'});
  tx.append(h('h1',{text:p.c}),h('p',{class:'sub',lang:'he',text:t.he+'. '+mins(p.w)+' דקות בערך'}));
  p.p.forEach(function(s,n){if(s.slice(0,2)==='# '){var g=h('h2',{class:'pg'});words(g,s.slice(2));g.dataset.t=s.slice(2);tx.append(g);return}var e=h('p',{class:'pg'});words(e,s);e.dataset.t=s;
   var he=p.h&&p.h[n],tl=h('span',{class:'pt',lang:'he'});if(he){var out=null,bt=h('button',{'aria-expanded':'false',text:'תרגום',on:{click:function(){if(out){out.remove();out=null;bt.textContent='תרגום'}else{out=h('div',{class:'he',lang:'he',text:he});e.after(out);bt.textContent='הסתר'}bt.setAttribute('aria-expanded',String(!!out))}}});tl.append(bt)}else tl.append(gt(s,'תרגום הפסקה'));
   e.append(tl);tx.append(e)});
  var nx=id==='short'?(function(){var q=path(),z=q.indexOf(i);for(var a=z+1;a<q.length;a++)if(!S.done['short/'+q[a]])return'short/'+q[a];return null})():(i+1<B.parts.length?id+'/'+(i+1):null);
  function fin(go){S.done[k]=dk();delete S.pos[k];S.last=go||null;save();location.hash=go?'#/r/'+go:'#/'}
  tx.append(h('div',{class:'end',lang:'he',dir:'rtl',style:'font:400 17px/1.5 As,sans-serif'},h('p',{text:'זה הסוף של הקריאה הזאת.'}),nx?h('button',{class:'b1',text:'סיימתי, לקריאה הבאה',on:{click:function(){fin(nx)}}}):null,h('button',{class:nx?'b2':'b1',text:'סיימתי להיום',on:{click:function(){fin(null);toast('סומן כנקרא')}}})));
  show(h('header',{class:'top'},h('a',{href:x?'#/b/'+id:'#/','aria-label':'חזרה'},ic('back')),h('span',{class:'sp'}),h('button',{id:'listen','aria-pressed':'false','aria-label':'הקראה',on:{click:function(){if(sayOn){stopSay();return}var ps=[].slice.call(document.querySelectorAll('.pg')),n=0;while(n<ps.length-1&&ps[n].getBoundingClientRect().bottom<90)n++;readFrom(n)}}},ic('say')),h('button',{'aria-label':'הגדרות קריאה',style:'font-size:19px',text:'אא',on:{click:sheet}}),h('div',{class:'pr'},h('i',{id:'pi'}))),tx,
   h('div',{class:'bar'},h('div',{},h('b',{id:'bm'}),h('u',{},h('i',{id:'bi'})))));
  S.last=k;save();paint();bar();run();var y=S.pos[k];if(y>0.02&&y<.98)requestAnimationFrame(function(){scrollTo(0,y*(document.documentElement.scrollHeight-innerHeight))})}).catch(function(){show(h('p',{class:'load',text:'הקריאה לא נטענה. בדוק את החיבור לאינטרנט ונסה שוב.'}),h('a',{class:'b1',href:'#/',text:'לעמוד הראשי'}));document.body.classList.remove('rd')})}
var RX=/[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*/g;
function words(e,s){var m,l=0;RX.lastIndex=0;while((m=RX.exec(s))){if(m.index>l)e.append(s.slice(l,m.index));e.append(h('span',{class:'w',text:m[0]}));l=m.index+m[0].length}if(l<s.length)e.append(s.slice(l))}
var pt=0;addEventListener('scroll',function(){if(!cur||pt)return;pt=requestAnimationFrame(function(){pt=0;var i=$('#pi');if(!i)return;var m=document.documentElement.scrollHeight-innerHeight,y=m>0?Math.min(1,scrollY/m):0;i.style.width=y*100+'%';S.pos[cur]=Math.round(y*1000)/1000})},{passive:true});
function vWords(){tabs('words');var ks=Object.keys(S.learn).sort(function(a,b){return(S.learn[b].t||0)-(S.learn[a].t||0)}),q=due().length,ul=h('ul',{class:'list wl'});
 ks.forEach(function(k){var li=h('li',{},h('div',{class:'row'},h('button',{'aria-label':'השמעה',style:'color:var(--deep)',on:{click:function(){say(k)}}},ic('say')),h('span',{},h('span',{class:'en',lang:'en',text:k}),h('small',{text:gist(k)})),h('button',{text:'הסרה',on:{click:function(){delete S.learn[k];save();li.remove()}}})));ul.append(li)});
 show(h('h1',{text:'המילים שלי'}),ks.length?h('div',{},h('p',{class:'mut',style:'margin:6px 0 14px',text:(ks.length===1?'מילה אחת ברשימה':ks.length+' מילים ברשימה')+'. '+(q?q+' לחזרה עכשיו.':'אין חזרות כרגע.')}),h('a',{class:'b1',href:'#/practice',text:'לתרגל'}),h('div',{style:'height:20px'}),ul):h('div',{},h('p',{style:'margin:14px 0 20px',text:'כאן יופיעו מילים שסימנת. בזמן הקריאה לחץ על מילה שאתה לא מכיר ואז על "ללמוד".'}),h('a',{class:'b1',href:'#/lib',text:'לבחור קריאה'})))}
function vPrac(){tabs('words');var q=due();if(!q.length)q=Object.keys(S.learn);q=q.sort(function(){return Math.random()-.5}).slice(0,15);var n=0,ok=0,tot=q.length;if(!tot)return vWords();
 function step(){if(n>=q.length){show(h('h1',{text:'סיימת את החזרה'}),h('p',{style:'margin:12px 0 20px',text:'ידעת '+ok+' מתוך '+tot+'.'}),h('a',{class:'b1',href:'#/',text:'לעמוד הראשי'}));return}
  var k=q[n],r=S.learn[k]||{b:0},c=h('div',{class:'card'},h('span',{class:'en',lang:'en',text:k}),r.c?h('p',{class:'en ctx',lang:'en',text:r.c}):null),act2=h('div',{});
  function ans(y){r.b=y?Math.min(6,(r.b||0)+1):0;r.due=Date.now()+[6e5,864e5,3*864e5,7*864e5,16*864e5,35*864e5,90*864e5][r.b];S.learn[k]=r;if(y)ok++;save();n++;step()}
  act2.append(h('button',{class:'b1',style:'width:100%;margin-top:16px',text:'הצגת התרגום',on:{click:function(){c.append(mean(k));act2.replaceChildren(h('div',{class:'two'},h('button',{class:'b2',text:'לא ידעתי',on:{click:function(){ans(false)}}}),h('button',{class:'b1',text:'ידעתי',on:{click:function(){ans(true)}}})))}}}));
  show(h('a',{class:'back',href:'#/words'},ic('back'),'המילים שלי'),h('p',{class:'mut sm',text:(n+1)+' מתוך '+q.length}),c,h('button',{class:'b2',style:'width:100%;margin-top:16px',on:{click:function(){say(k)}}},ic('say'),h('span',{style:'margin-inline-start:8px',text:'השמעה'})),act2)}step()}
/* settings */
function closeSheet(){SH.hidden=true}
function seg(o,v,f){var b=h('div',{class:'sg'});o.forEach(function(x){b.append(h('button',{'aria-pressed':String(x[0]===v),text:x[1],on:{click:function(e){b.querySelectorAll('button').forEach(function(z){z.setAttribute('aria-pressed',String(z===e.currentTarget))});f(x[0]);look();save()}}}))});return b}
function sheet(){closePop();var ta=h('textarea',{rows:'3','aria-label':'קוד גיבוי',placeholder:'הדבק כאן קוד גיבוי'});
 var fsv=h('span',{class:'mut sm',text:String(S.fs)});
 function fs(d){return function(){S.fs=Math.min(30,Math.max(16,S.fs+d));fsv.textContent=S.fs;look();save()}}
 SH.replaceChildren(h('div',{},h('h2',{style:'margin:0 0 8px',text:'הגדרות'}),
  h('div',{class:'set'},h('span',{},'גודל האותיות ',fsv),h('div',{class:'sg'},h('button',{'aria-label':'להקטין',text:'א-',on:{click:fs(-2)}}),h('button',{'aria-label':'להגדיל',text:'א+',on:{click:fs(2)}}))),
  h('div',{class:'set'},h('span',{text:'תצוגה'}),seg([['','אוטומטי'],['light','בהיר'],['dark','כהה']],S.th,function(v){S.th=v})),
  h('div',{class:'set'},h('span',{text:'דקות ביום'}),seg([[5,'5'],[10,'10'],[15,'15'],[20,'20']],S.goal,function(v){S.goal=v;bar()})),
  h('div',{class:'set'},h('span',{text:'מהירות ההקראה'}),seg([[.75,'לאט'],[.9,'רגיל'],[1.05,'מהר']],S.rate,function(v){S.rate=v})),
  h('details',{style:'padding:14px 0'},h('summary',{text:'גיבוי והעברה לטלפון אחר'}),h('p',{class:'mut sm',style:'margin:8px 0',text:'ההתקדמות והמילים נשמרות רק במכשיר הזה. אפשר להעתיק קוד ולהדביק אותו במכשיר אחר.'}),
   h('button',{class:'b2',text:'העתקת קוד גיבוי',on:{click:function(){var t=JSON.stringify(S);ta.value=t;ta.select();if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast('הקוד הועתק')},function(){toast('הקוד מסומן, אפשר להעתיק אותו')})}}}),ta,
   h('button',{class:'b2',style:'margin-top:10px',text:'שחזור מהקוד שבתיבה',on:{click:function(){try{var j=JSON.parse(ta.value);if(!j||j.v!==1)throw 0;merge(j);save();look();closeSheet();route();toast('שוחזר')}catch(e){toast('הקוד לא תקין')}}}})),
  h('details',{style:'padding:4px 0 16px'},h('summary',{text:'מאיפה התוכן'}),h('p',{class:'mut sm',style:'margin-top:8px',text:'הספרים המלאים פורסמו לפני 1929 וחופשיים לשימוש בארצות הברית (מפרויקט גוטנברג). הושמטו מהם כמה משפטים עם ביטויים גזעניים. הקריאות הקצרות נכתבו במיוחד לאתר. המילון מבוסס על מילון הפשוט, רישיון MIT, זכויות: Gregory Arkhipov 2015. ההגייה ממילון CMU.'})),
  h('button',{class:'b1',style:'width:100%',text:'סגירה',on:{click:closeSheet}})));SH.hidden=false}
SH.addEventListener('click',function(e){if(e.target===SH)closeSheet()});
function route(){closePop();stopSay();halt();cur=null;document.body.classList.remove('rd');var a=location.hash.replace(/^#\/?/,'').split('/');
 if(a[0]==='lib')vLib();else if(a[0]==='b')vBook(a[1]);else if(a[0]==='r'&&/^\d+$/.test(a[2]||''))vRead(a[1],+a[2]);else if(a[0]==='words')vWords();else if(a[0]==='practice')vPrac();else vHome()}
addEventListener('hashchange',route);
get('index.json').then(function(x){IX=x;route();return get('dict.json')}).then(function(x){D=x;if(cur)paint();else if(/words|practice/.test(location.hash))route()}).catch(function(){if(!IX)show(h('p',{class:'load',text:'האתר לא נטען. בדוק את החיבור לאינטרנט ורענן.'}));else toast('המילון לא נטען. רענן את העמוד.')});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
