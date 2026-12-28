// "דור מול דור": ten questions a day. alone, or two teams with one phone
(function(){'use strict';
var G='dor',st=$('#stage'),box=$('#play'),LET=['א','ב','ג','ד'],SIDE={Y:'קל לצעירים',O:'קל למבוגרים'},TEAM=['הצעירים','המבוגרים'];
var today=DAY.now(),S=null,tick=0,opt=store.get('dor.opt',{mode:'solo',clock:true});
/* ---- questions: six files, ten days in each ---- */
var wait={};function load(n){var s=DAY.set(n),x=window.DATA&&DATA.x&&DATA.x[n],c=x||Math.ceil(s/10);if(!wait[c])wait[c]=new Promise(function(ok,no){if(window.DQ&&DQ[c])return ok();var e=el('script',{src:BASE+'assets/js/dor-q'+c+'.js'});e.onload=ok;e.onerror=function(){delete wait[c];e.remove();no();};document.head.append(e);});return wait[c].then(function(){return(x?DQ[c][n]:DQ[c][(s-1)%10]).map(function(q,i){return mix(q,n*31+i);});});}
function mix(q,seed){var a=[0,1,2,3],h=(seed*2654435761)>>>0;for(var i=3;i>0;i--){h=(Math.imul(h^h>>>15,2246822519)+0x9E3779B9)>>>0;var j=h%(i+1),t=a[i];a[i]=a[j];a[j]=t;}return{side:q[0],top:q[1],q:q[2],a:a.map(function(k){return q[3+k];}),r:a.indexOf(0),e:q[7]};}
function put(){box.textContent='';for(var i=0;i<arguments.length;i++)if(arguments[i])box.append(arguments[i]);}
function chips(label,list,val,set){var g=el('div',{class:'chips',role:'group','aria-label':label});list.forEach(function(x){g.append(el('button',{type:'button',class:'chip','aria-pressed':String(x[0]===val),text:x[1],onclick:function(){$$('.chip',g).forEach(function(b){b.setAttribute('aria-pressed',String(b===this));},this);set(x[0]);}}));});return el('div',{class:'da-f'},[el('p',{class:'da-l',text:label}),g]);}
function mode(p){st.classList.toggle('on',p);document.body.classList.toggle('da-on',p);}
/* ---- first screen ---- */
function home(focus){stop();S=null;mode(false);today=DAY.now();var r=DAY.rec(G,today),k=DAY.streak(G),ch=challengeBox(G,begin);
 if(r&&!r.pr){result({n:today,rec:r,old:true});if(ch)box.prepend(ch);return;}
 var how=el('p',{class:'da-how'});function say(){how.textContent=opt.mode==='solo'?'עשר שאלות, אותן שאלות לכולם. חמש קלות לצעירים וחמש קלות למבוגרים.':'עשר שאלות, והטלפון עובר בין שתי קבוצות. שאלה מהעולם שלכם שווה נקודה, שאלה מהעולם של האחרים שווה שתיים.';}say();
 var go=el('button',{type:'button',class:'btn big',text:'להתחיל',onclick:function(){begin(today);}});
 put(ch,el('p',{class:'da-day',text:'יום '+today+', '+DAY.long(today)}),el('h2',{text:'דור מול דור'}),how,
  chips('מי משחק?',[['solo','לבד'],['teams','שתי קבוצות']],opt.mode,function(v){opt.mode=v;store.set('dor.opt',opt);say();}),
  chips('שעון',[[true,'עם שעון'],[false,'בלי שעון']],opt.clock,function(v){opt.clock=v;store.set('dor.opt',opt);}),
  el('div',{class:'btns da-go'},[go]),k?el('p',{class:'da-st',text:'הרצף שלך: '+DAY.days(k)}):null);if(focus)go.focus();}
/* ---- a round ---- */
function begin(n){var b=$('.da-go .btn',box);if(b)b.disabled=true;load(n).then(function(q){
  var t=opt.mode==='teams';if(t){var Y=q.filter(function(x){return x.side==='Y';}),O=q.filter(function(x){return x.side==='O';}),f=n%2;q=[];for(var i=0;i<10;i++){var team=(i+f)%2,turn=i>>1,far=turn%2===0;q.push(((team===0)===far?O:Y).shift());q[i].team=team;}}
  S={n:n,q:q,i:0,t:t,pts:[0,0],m:'',ms:0,first:!DAY.rec(G,n),real:n===DAY.now()};mode(true);if(t)pass();else ask();top_();
 }).catch(function(){if(b)b.disabled=false;T('השאלות לא נטענו. כדאי לבדוק את החיבור ולנסות שוב');});}
function top_(){if(innerWidth<761)st.scrollIntoView({block:'start',behavior:'auto'});}
function head(){var h=el('div',{class:'da-h'},[el('span',{text:'שאלה '+(S.i+1)+' מתוך 10'})]);h.append(el('span',{class:'da-sc',text:S.t?TEAM[0]+' '+S.pts[0]+', '+TEAM[1]+' '+S.pts[1]:'נכונות: '+S.pts[0]}));return h;}
function pass(){var q=S.q[S.i],t=q.team;put(head(),el('div',{class:'da-pass'},[el('p',{class:'da-l',text:'הטלפון עובר אל'}),el('h2',{text:TEAM[t]}),el('p',{text:own(q)?'שאלה מהעולם שלכם, נקודה אחת.':'שאלה מהעולם של '+TEAM[1-t]+', שתי נקודות.'}),el('button',{type:'button',class:'btn big',text:'אנחנו מוכנים',onclick:ask})]),quit());foc('.da-pass .btn');}
function own(q){return(q.side==='Y')===(q.team===0);}
function foc(s){var e=$(s,box);if(e)e.focus({preventScroll:true});}
function quit(){return el('button',{type:'button',class:'da-quit',text:'לצאת מהמשחק',onclick:function(){home(true);}});}
function ask(){var q=S.q[S.i];S.open=true;S.steal=false;S.no=[];
 var h=el('h2',{class:'da-q',tabindex:'-1',text:q.q}),l=el('div',{class:'da-a'});
 q.a.forEach(function(x,i){l.append(el('button',{type:'button','data-i':i,onclick:function(){pick(i);}},[el('i',{'aria-hidden':'true',text:LET[i]}),el('span',{text:x}),el('em')]));});
 put(head(),bar(),el('p',{class:'da-l',text:q.top+', '+SIDE[q.side]+(S.t?', שווה '+(own(q)?'נקודה':'2 נקודות'):'')}),h,l,el('div',{class:'da-x','aria-live':'polite'}),quit());h.focus({preventScroll:true});clock(S.t?30:20);}
/* ---- clock. stops while the page is hidden ---- */
function bar(){return el('div',{class:'da-t'+(opt.clock?'':' off')},[el('i',{},[el('u')]),el('span',{role:'timer','aria-label':'שניות שנשארו'})]);}
function stop(){clearInterval(tick);tick=0;}
function clock(sec){stop();var left=sec*1000,last=performance.now(),u=$('.da-t u',box),s=$('.da-t span',box),t=$('.da-t',box);
 function step(){var now=performance.now(),d=Math.min(now-last,document.hidden?0:1000);last=now;S.ms+=d;if(!opt.clock)return;left-=d;var v=Math.max(0,Math.ceil(left/1000));u.style.transform='scaleX('+Math.max(0,left/(sec*1000))+')';if(s.textContent!==String(v))s.textContent=v;t.classList.toggle('low',v<=5);if(left<=0){stop();pick(-1);}}
 step();tick=setInterval(step,100);}
function pick(i){if(!S||!S.open)return;if(i>=0&&S.no.indexOf(i)>=0)return;stop();var q=S.q[S.i],ok=i===q.r,b=$$('.da-a button',box);
 if(S.t){var who=S.steal?1-q.team:q.team;if(ok)S.pts[who]+=S.steal?1:own(q)?1:2;
  if(!ok&&!S.steal){S.steal=true;S.open=false;if(i>=0){S.no=[i];mark(b[i],'no','לא נכון');b[i].disabled=true;}b.forEach(function(x){x.disabled=true;});
   var x=$('.da-x',box);x.append(el('p',{},[el('b',{text:i<0?'נגמר הזמן. ':'לא נכון. '}),'עכשיו '+TEAM[1-q.team]+' יכולים לענות בשביל נקודה אחת.']),el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:TEAM[1-q.team]+' עונים',onclick:function(){x.textContent='';S.open=true;b.forEach(function(y,j){y.disabled=S.no.indexOf(j)>=0;});clock(20);var f=b.filter(function(y){return!y.disabled;})[0];f.focus({preventScroll:true});}}),el('button',{type:'button',class:'btn line',text:'לגלות את התשובה',onclick:function(){x.textContent='';S.open=true;pick(-1);}})]));foc('.da-x .btn');see();return;}
 }else if(ok)S.pts[0]++;
 S.open=false;S.m+=ok?'1':'0';b.forEach(function(x,j){x.disabled=true;if(j===q.r)mark(x,'yes',ok?'נכון':'התשובה הנכונה');else if(j===i)mark(x,'no','לא נכון');else x.classList.add('dim');});
 $('.da-sc',box).replaceWith($('.da-sc',head()));
 var last=S.i===9,nx=el('button',{type:'button',class:'btn',text:last?'לתוצאה':S.t?'להעביר ל'+TEAM[S.q[S.i+1].team].slice(1):'לשאלה הבאה',onclick:function(){if(last)return end();S.i++;if(S.t)pass();else ask();top_();}});
 $('.da-x',box).append(el('p',{},[el('b',{text:ok?'נכון. ':i<0?(S.steal?'':'נגמר הזמן. '):'לא הפעם. '}),q.e]),nx);nx.focus({preventScroll:true});see();}
function mark(b,c,t){b.classList.add(c);$('em',b).textContent=t;}
function see(){var x=$('.da-x',box),r=x.getBoundingClientRect(),lim=innerHeight-(innerWidth<761?72:12);if(r.bottom>lim)scrollBy({top:r.bottom-lim,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
function end(){stop();var s=S.t?S.m.split('1').length-1:S.pts[0],r={s:s,m:S.m,t:Math.round(S.ms/1000),k:S.t?'t':'s'};if(S.t)r.p=S.pts.slice();if(!S.real)r.pr=1;DAY.save(G,S.n,r);var o={n:S.n,rec:r,q:S.q,first:S.first};S=null;mode(false);result(o);top_();foc('.da-r h2');past();}
/* ---- result ---- */
function word(s){return s===10?'הכול נכון':s>=8?'יפה מאוד':s>=5?'חצי מהדרך ויותר':s>=2?'יש מה ללמוד':'מחר יהיה טוב יותר';}
function time(t){return Math.floor(t/60)+':'+('0'+t%60).slice(-2);}
function result(o){var r=o.rec,n=o.n,t=r.k==='t'&&r.p,c=CH.read(),w=t?(r.p[0]===r.p[1]?'תיקו':(r.p[0]>r.p[1]?TEAM[0]:TEAM[1])+' ניצחו'):r.s+' מתוך 10';
 var txt=function(){return 'דור מול דור, יום '+n+'\n'+(t?TEAM[0]+' '+r.p[0]+', '+TEAM[1]+' '+r.p[1]+'\n'+w:r.s+' מתוך 10\n'+r.m.replace(/1/g,'●').replace(/0/g,'○'))+'\n'+(t?'מי מנצח אצלכם?':'אפשר לנצח אותי?');};
 var url=function(){return t?new URL(BASE+'games/dor/',location.href.split('#')[0]).href:CH.make(G,n,r.s,store.get('myname',''));};
 var k=DAY.streak(G),v=el('div',{class:'da-r'},[el('p',{class:'da-day',text:'יום '+n+', '+DAY.long(n)+(r.pr?', אימון':'')}),el('h2',{class:'da-big',tabindex:'-1',text:w}),el('p',{class:'da-how',text:t?TEAM[0]+' '+r.p[0]+', '+TEAM[1]+' '+r.p[1]:word(r.s)+'. זמן: '+time(r.t)}),marks(r.m,r.s+' תשובות נכונות מתוך 10')]);
 if(!o.old&&c&&c.g===G&&c.d===n&&!t)v.append(el('p',{class:'da-vs',text:r.s>c.s?'ניצחת את '+c.n+', '+r.s+' מול '+c.s:r.s===c.s?'תיקו עם '+c.n:c.n+' עדיין בראש, '+c.s+' מול '+r.s}));
 if(!t)v.append(nameField());
 v.append(el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:t?'לשתף':'לשלוח אתגר',onclick:function(){shareText(txt(),url());}}),el('button',{type:'button',class:'btn line',text:'להעתיק',onclick:function(){copyText(txt()+'\n'+url());}})]));
 var lg=!t&&n>DAY.now()-7&&leagueRow(n,G,r.s);if(lg)v.append(lg);
 v.append(el('p',{class:'da-st',text:(k?'הרצף שלך: '+DAY.days(k)+'. ':'')+'שאלות חדשות מחכות כאן אחרי חצות.'}));
 v.append(el('div',{class:'da-ln'},[el('button',{type:'button',text:'לשחק שוב',onclick:function(){var m=$('.da-ag',v);if(m)return m.remove();v.append(el('div',{class:'da-ag btns'},[['solo','לבד'],['teams','שתי קבוצות']].map(function(x){return el('button',{type:'button',class:'btn line',text:x[1],onclick:function(){opt.mode=x[0];store.set('dor.opt',opt);begin(n);}});})));}}),el('button',{type:'button',text:'לראות את התשובות',onclick:function(){load(n).then(function(q){list($('#ansb'),q);$('#anst').textContent='התשובות של יום '+n;$('#ans').scrollIntoView();$('#anst').focus({preventScroll:true});});}})]));
 put(v);}
/* ---- answers and past days ---- */
function list(b,q){b.textContent='';var o=el('ol',{class:'da-list'});q.forEach(function(x){o.append(el('li',{},[el('span',{text:x.q}),el('b',{text:x.a[x.r]}),el('p',{text:x.e})]));});b.append(o);}
function past(){pastDays(G,$('#days'),function(d){begin(d);scrollTo({top:0});});}
function yest(){var y=DAY.now()-1,b=$('#ansb');$('#anst').textContent='התשובות של אתמול';if(y<1){b.textContent='';b.append(el('p',{class:'muted',text:'מחר יופיעו כאן התשובות של היום.'}));return;}b.textContent='';b.append(el('button',{type:'button',class:'btn line',text:'להראות את התשובות של יום '+y,onclick:function(){load(y).then(function(q){list(b,q);}).catch(function(){T('לא נטען. לנסות שוב');});}}));}
document.addEventListener('keydown',function(e){if(S&&S.open&&/^[1-4]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey)pick(+e.key-1);});
home();past();yest();DAY.watch(function(){if(!S)home();past();yest();});window.addEventListener('hashchange',function(){if(!S)home();});
})();
