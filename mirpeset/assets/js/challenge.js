/* "האתגר היומי": the way through the five rounds, the clock, the record, friends and the end.
 Kept in the browser: day.challenge = results by day {s 0..10 for the site, p 0..100, r points of each round, pr practice}. _chal.run = a run in the middle, _chal.p = a practice in the middle, _chal.grp = results of friends that came in links. Names that begin with _ never leave this browser. */
(function(){'use strict';
var G='challenge',root=$('#ch'),box=$('#chb'),head=$('#chh'),side=$('#chs'),live=$('#chl'),B=document.body,calm=CHU.calm,today=DAY.now(),S=null,X=null,DD=null,paused=false,view='',raf=0,last=0,saved=0,bad=false,NUMW=['ראשון','שני','שלישי','רביעי','חמישי'];
var PIC=['d_word','d_map','d_time','','ar_11'],SEC=function(r){return r.T-(r.LOOK?r.LOOK/1000:0);};
function sum(a){return a.reduce(function(x,y){return x+y;},0);}
function lit(p){return p>=16?'a':p>=8?'b':'';}
function key(){return S.pr?'_chal.p':'_chal.run';}
function save(keep){if(!S)return;if(keep!==true||!S.at)S.at=Date.now();saved=S.t;store.set(key(),S);}
/* a run from the browser is checked like any other outside data */
function runOf(k){var o=store.get(k,null);if(!o||typeof o!=='object'||!(o.n>=1)||!(o.r>=0&&o.r<5)||!Array.isArray(o.sc)||o.sc.length>5||o.sc.some(function(p){return!(p>=0&&p<=20);})||!(o.t>=0)||['intro','play','show'].indexOf(o.ph)<0||o.sc.length!==o.r+(o.ph==='show'?1:0))return null;if(!o.st||typeof o.st!=='object')o.st={};return o;}
/* ---- friends: results from links, by day. every name and number is cleaned again when read ---- */
var GK='_chal.grp';
function group(n){var g=store.get(GK,{}),l=g&&typeof g==='object'&&Array.isArray(g[n])?g[n]:[];return l.filter(function(x){return Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='number'&&x[1]>=0&&x[1]<=100;}).slice(0,20).map(function(x){return[LEAGUE.clean(x[0])||'חבר',Math.round(x[1])];});}
function meet(c){var g=store.get(GK,{}),o={},me=LEAGUE.clean(store.get('myname','')),r=DAY.rec(G,c.d),l=group(c.d);if(r&&!r.pr&&r.p===c.s&&(c.n===me||!me&&c.n==='מי ששלח לך'))return false;
 if(!l.some(function(x){return x[0]===c.n&&x[1]===c.s;}))l.unshift([c.n,c.s]);for(var k in g)if(/^\d+$/.test(k)&&k>today-14&&k<=today)o[k]=group(k);o[c.d]=l.slice(0,20);store.set(GK,o);return true;}
function table(n,mine,pr){var l=group(n);if(!l.length)return null;var a=l.map(function(x){return{n:x[0],s:x[1]};});if(mine!==null)a.push({n:pr?'אני, באימון':'אני',s:mine,me:1});a.sort(function(x,y){return y.s-x.s||(x.me?-1:0);});var place=0;
 return el('table',{class:'ch-g'},[el('caption',{text:n===today?'מי שיחק היום':'יום '+n+', '+DAY.short(n)}),el('tbody',{},a.map(function(x,i){if(!i||a[i-1].s!==x.s)place=i+1;return el('tr',{class:x.me?'me':''},[el('td',{text:place}),el('th',{scope:'row',text:x.n}),el('td',{text:x.s})]);}))]);}
function versus(n,p){var l=group(n);if(!l.length)return'';var f=l[0],d=p-f[1];return d>0?'ניצחת את '+f[0]+', '+p+' מול '+f[1]+'.':d<0?f[0]+' בראש, '+f[1]+' מול '+p+'.':'תיקו עם '+f[0]+', '+p+' לשניכם.';}
var guest=null;
function link(){if(!/[#&]e=/.test(location.hash))return;var c=CH.read();try{history.replaceState(history.state,'',location.pathname+location.search);}catch(e){}bad=!c||c.g!==G;guest=null;if(!bad&&meet(c))guest=c;}
/* ---- frame ---- */
function clear(){cancelAnimationFrame(raf);clearInterval(raf);X=null;var c=$('.ch-cv',root);if(c)c.remove();box.textContent='';box.className='ch-b';}
function mode(v){view=v;B.classList.toggle('ch-on',v==='play'||v==='show'||v==='intro');root.dataset.v=v;head.hidden=v!=='play'&&v!=='show'&&v!=='intro';side.hidden=head.hidden;}
function arch(i,cls){var p=PIC[i],a=el('span',{class:'ch-ar k'+i+' '+(cls||''),'aria-hidden':'true'});a.append(p?el('img',{src:BASE+'img/'+(cls==='big'?'':'w480/')+p+(cls==='big'?'.jpg':'.webp'),alt:''}):el('img',{class:'cn',src:BASE+'img/kids_candle.webp',alt:''}));return a;}
var ck,barEl;
function hud(){head.textContent='';var tot=sum(S.sc),ws=el('div',{class:'ch-ws',role:'img','aria-label':'סיבוב '+(S.r+1)+' מתוך 5, '+tot+' נקודות'});for(var i=0;i<5;i++)ws.append(el('i',{class:(i<S.sc.length?'d '+(lit(S.sc[i])||'z'):i===S.r?'now':'')}));
 ck=el('b',{class:'ch-ck',role:'timer','aria-label':'שניות שנשארו'});barEl=el('i');head.append(ws,el('span',{class:'ch-tt'},[el('b',{text:tot}),' נקודות']),ck,el('div',{class:'ch-br','aria-hidden':'true'},[barEl]));
 side.textContent='';var r=CHR[S.r];side.append(arch(S.r,'big'),el('p',{class:'ch-k',text:'סיבוב '+(S.r+1)+' מתוך 5'}),el('h2',{text:r.name}),el('p',{class:'ch-ru',text:r.ask}),el('ol',{},CHR.map(function(q,j){return el('li',{class:j===S.r?'now':''},[el('span',{text:q.name}),el('b',{text:j<S.sc.length?S.sc[j]:''})]);})));clock();}
function clock(){if(!S||!ck)return;var r=CHR[S.r],l=Math.max(0,r.T*1000-S.t),n=Math.ceil(l/1000);if(view==='intro'){ck.textContent=r.T;barEl.style.transform='none';return;}if(ck.textContent!==String(n)){ck.textContent=n;var h=l<=10000&&view==='play';head.classList.toggle('hot',h);if(h&&n>0&&n<=5&&!paused&&!calm)CHU.tone(880,0,.05,.05);if(n===10&&view==='play')live.textContent='עוד עשר שניות';}barEl.style.transform='scaleX('+(l/(r.T*1000)).toFixed(4)+')';}
/* ---- the clock runs only while the board is on the screen ---- */
function tick(){if(!X)return;var now=performance.now(),d=Math.min(1500,now-last);last=now;if(paused||X.held||view!=='play')return;S.t+=d;if(X.tick)X.tick(S.t);if(!X)return;clock();if(S.t-saved>900)save();if(S.t>=CHR[S.r].T*1000)finish(true);}
function pause(){if(view!=='play'||paused||!X)return;paused=true;save(true);B.classList.add('ch-pz');var c=el('div',{class:'ch-cv'},[el('h2',{text:'השעון מחכה'}),el('p',{text:'סיבוב '+(S.r+1)+', '+CHR[S.r].name+'. נשארו '+Math.ceil((CHR[S.r].T*1000-S.t)/1000)+' שניות.'}),el('button',{type:'button',class:'btn big',text:'להמשיך',onclick:function(){c.remove();paused=false;last=performance.now();B.classList.remove('ch-pz');box.inert=false;}})]);box.inert=true;$('.ch-m').append(c);if(!document.hidden&&!$('dialog[open]'))$('.btn',c).focus({preventScroll:true});}
function unpause(){paused=false;box.inert=false;B.classList.remove('ch-pz');}
Shell.on('pause',pause);Shell.on('resume',function(){var b=$('.ch-cv .btn');if(b)setTimeout(function(){if(b.isConnected)b.focus({preventScroll:true});},60);});
Shell.busy=function(){return S&&(view==='play'||view==='intro'||view==='show')?(S.pr?'האימון נשמר, ואפשר לחזור אליו.':'האתגר נשמר. עד חצות אפשר לחזור ולהמשיך מאותו סיבוב.'):null;};
addEventListener('pagehide',function(){if(view==='play')save(true);});
/* ---- opening screen ---- */
function gate(){unpause();clear();mode('gate');today=DAY.now();S=null;var run=runOf('_chal.run'),go=run&&!run.pr&&(run.n===today||run.n===today-1&&Date.now()-run.at<18e5)&&!DAY.rec(G,run.n)?run:null,rec=DAY.rec(G,today),n=go?go.n:today,str=DAY.streak(G),tb=table(n,null);
 if(rec&&!rec.pr&&!go){end(today,rec,true);return;}
 var at=go?go.r+(go.ph==='show'?1:0):0,old=guest&&guest.d!==n?guest:null,f=guest&&guest.d===n?guest:null;
 box.append(el('div',{class:'ch-gt'},[el('div',{class:'ch-im'},[el('img',{src:BASE+'img/home_house_night.jpg',srcset:BASE+'img/w900/home_house_night.webp 900w, '+BASE+'img/home_house_night.jpg 1920w',sizes:'(max-width:899px) 160vw, 100vw',alt:'',fetchpriority:'high'})]),el('div',{class:'ch-gx'},[
  el('p',{class:'ch-k',text:DAY.long(n)+(str?', '+DAY.days(str)+' ברצף':'')}),el('h2',{tabindex:'-1',text:'האתגר היומי'}),
  f?el('p',{class:'ch-vs',text:f.n+': '+f.s+' נקודות. אפשר לנצח?'}):el('p',{class:'ch-ld',text:go?'עצרתם באמצע. ממשיכים מסיבוב '+(at+1)+', והשעון מחכה בדיוק איפה שהיה.':'חמישה סיבובים, שלוש דקות, תוצאה אחת עד 100. ניסיון אחד ביום, ואותו אתגר לכולם.'}),
  el('ol',{class:'ch-5'},CHR.map(function(r,i){return el('li',{class:i<at?'dn':''},[arch(i),el('span',{text:r.name}),i<at?el('b',{text:go.sc[i]}):'']);})),
  el('div',{class:'btns'},[el('button',{type:'button',class:'btn big',id:'chgo',text:go?'להמשיך לסיבוב '+(at+1):'מתחילים',onclick:function(){begin(n,false);}}),old?el('button',{type:'button',class:'btn line',text:'לשחק את יום '+old.d+', לאימון',onclick:function(){begin(old.d,true);}}):'']),
  old?el('p',{class:'ch-nt',text:'הקישור של '+old.n+' הוא של '+DAY.long(old.d)+', '+old.s+' נקודות. האתגר של היום כבר אחר.'}):bad?el('p',{class:'ch-nt',text:'הקישור הגיע חתוך, ולא הצלחנו לקרוא את התוצאה. האתגר של היום כאן.'}):'',
  tb||''])]));days();}
/* ---- a run ---- */
function begin(n,pr){var o=runOf(pr?'_chal.p':'_chal.run'),r=DAY.rec(G,n);if(!pr&&r&&!r.pr){gate();return;}S=o&&o.n===n&&!!o.pr===!!pr?o:{n:n,r:0,sc:[],b:[],t:0,st:{},ph:'intro',pr:pr?1:0};DD=CHG.day(n);root.scrollIntoView({block:'start'});CHR[1].load();CHR[4].load(DD);
 if(S.ph==='show'){if(S.r>=4){S.r=4;close();return;}next();}else if(S.ph==='play')play();else intro();}
function next(){if(S.r>=4){close();return;}S.r++;S.t=0;S.st={};S.ph='intro';save();intro();}
function intro(){clear();mode('intro');hud();var r=CHR[S.r];save();box.append(el('div',{class:'ch-it'},[arch(S.r,'big'),el('p',{class:'ch-k',text:'סיבוב '+NUMW[S.r]+', '+SEC(r)+' שניות'}),el('h2',{tabindex:'-1',text:r.name}),el('p',{class:'ch-ru',text:r.ask}),el('div',{class:'btns'},[el('button',{type:'button',class:'btn big',text:'מתחילים',onclick:play})])]));live.textContent='סיבוב '+(S.r+1)+', '+r.name+'. '+r.ask;$('.btn',box).focus({preventScroll:true});}
function play(){unpause();clear();mode('play');S.ph='play';save();hud();var r=CHR[S.r],b=el('div',{class:'ch-p r-'+r.id}),z=el('div',{class:'ch-z'}),m=el('p',{class:'ch-ms',role:'status'}),a=el('div',{class:'btns'}),me;box.append(b,z);z.append(m,a);
 me=X={d:DD,st:S.st,box:b,held:false,say:function(t,x){m.textContent=t;m.classList.toggle('bad',!!x);if(x)CHU.shake(m);},act:function(){a.append.apply(a,arguments);a.hidden=!arguments.length;},save:save,hold:function(v){me.held=v;last=performance.now();},time:function(){return S.t;},on:function(){return X===me&&view==='play';},done:function(){if(X===me&&view==='play')finish(false);}};
 last=performance.now();raf=setInterval(tick,100);r.play(me);}
/* points: up to 16 for the answer, up to 4 for speed, by how much was solved */
function speed(r,k,t){return Math.round(4*k/16*Math.max(0,Math.min(1,(r.T*1000-t)/((r.T-r.F)*1000))));}
function finish(late){var r=CHR[S.r],k,b,p;if(late&&r.stop)r.stop(X);k=Math.max(0,Math.min(16,r.skill(X)));b=late?0:speed(r,k,S.t);p=k+b;S.sc.push(p);S.b=(S.b||[]).concat(b);S.ph='show';save();if(S.r===4)keep();
 var wait=late||calm?0:450,me=X;view='show';clearInterval(raf);if(late)CHU.bad();setTimeout(function(){if(X===me)show(k,b,p,late);},wait);}
function show(k,b,p,late){var r=CHR[S.r],z=$('.ch-z',box),t;mode('show');hud();head.classList.remove('hot');barEl.style.transform='scaleX(0)';t=r.show(X);z.textContent='';z.classList.add('fin');
 var num=el('b',{text:calm?p:0});z.append(el('div',{class:'ch-rs '+(lit(p)||'z')},[el('div',{class:'n'},[num,el('span',{text:'מתוך 20'})]),el('div',{},[el('p',{class:'l',text:(late?'נגמר הזמן. ':'')+t}),el('p',{class:'s',text:k+' על הפתרון, '+b+' על המהירות'})])]),el('div',{class:'btns'},[el('button',{type:'button',class:'btn big',text:S.r<4?'לסיבוב הבא: '+CHR[S.r+1].name:'לתוצאה',onclick:next})]));
 count(num,p,500);live.textContent=(late?'נגמר הזמן. ':'')+t+' '+p+' נקודות מתוך 20.';$('.btn',z).focus({preventScroll:true});var w=$$('.ch-ws i',head)[S.r];if(w){CHU.pop(w);if(p>=16){CHU.spark(w,12);}}if(X.fit)X.fit();}
function count(n,v,ms){if(calm||!v){n.textContent=v;return;}var s=performance.now();(function f(){var a=Math.min(1,(performance.now()-s)/ms);n.textContent=Math.round(v*(1-Math.pow(1-a,3)));if(a<1&&n.isConnected)requestAnimationFrame(f);})();}
/* the result is written the moment the last round is over, before it is shown */
function keep(){var p=Math.min(100,sum(S.sc)),r={s:Math.round(p/10),p:p,r:S.sc.slice()};if(S.pr)r.pr=1;var x=DAY.save(G,S.n,r);return S.pr?r:x;}
function close(){var p=Math.min(100,sum(S.sc)),n=S.n,pr=S.pr,r={s:Math.round(p/10),p:p,r:S.sc.slice()},h=pr?null:DAY.rec(G,n);if(pr)r.pr=1;else if(!h)h=keep();store.set(key(),null);S=null;end(n,h||r,false);}
/* ---- the end: the house with five windows ---- */
function verdict(p){return p>=95?'כל הבית דולק.':p>=80?'ערב יפה בבניין.':p>=60?'רוב החלונות מאירים.':p>=40?'חצי בית ער.':p>=20?'כמה אורות נדלקו.':'מחר יש בית חדש להדליק.';}
function answers(n){var d=CHG.day(n),F={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};return[d.w.map(function(w){return w.a.slice(0,4)+(F[w.a[4]]||w.a[4]);}).join(', '),d.p.map(function(p){return p.n;}).join(', '),d.e.slice().sort(function(a,b){return a.y-b.y;}).map(function(e){return e.y<0?-e.y+' לפני הספירה':e.y;}).join(', '),'',d.m.q.map(function(i){return d.m.o[i][1].slice(1);}).join(', ')];}
var shown=null;function end(n,r,quiet){unpause();clear();mode('end');shown=[n,r];var pr=!!r.pr,p=Math.max(0,Math.min(100,Math.round(+r.p)||0)),R=(Array.isArray(r.r)?r.r:[]).slice(0,5).map(function(x){return Math.max(0,Math.min(20,Math.round(+x)||0));}),str=DAY.streak(G),A=answers(n),tb=table(n,p,pr),vs=versus(n,p),num=el('b',{text:quiet||calm?p:0}),now=n===today,W=[];while(R.length<5)R.push(0);
 var fl=el('div',{class:'fl'});R.forEach(function(x,i){var w=CHU.win('','sh');w.append(el('i',{class:'d'},[el('u',{class:'r'}),el('u',{class:'l'})]));w.lastChild.previousSibling.textContent=x;W.push(w);fl.append(w);});
 var nm=nameField();$('label',nm).textContent='השם שהחברים יראו';
 var next_=pr||!now?el('button',{type:'button',class:'btn big',text:'לאתגר של היום',onclick:function(){guest=null;bad=false;gate();}}):null;
 box.append(el('div',{class:'ch-e'},[
  el('div',{class:'ch-e1'},[el('div',{class:'ch-hs'},[el('div',{class:'rf','aria-hidden':'true'}),el('div',{class:'wl',role:'img','aria-label':'נקודות בחמשת הסיבובים: '+R.join(', ')},[fl])]),
   el('ol',{class:'ch-li'},CHR.map(function(q,i){return el('li',{},[el('div',{},[el('b',{text:q.name}),A[i]?el('span',{text:A[i]}):'']),el('strong',{text:R[i]})]);}))]),
  el('div',{class:'ch-e2'},[el('p',{class:'ch-k',text:(pr?'אימון, ':'האתגר היומי, ')+'יום '+n+', '+DAY.short(n)}),el('h2',{tabindex:'-1','aria-label':p+' מתוך 100'},[num,el('small',{text:'מתוך 100'})]),el('p',{class:'ch-ld',text:verdict(p)}),vs?el('p',{class:'ch-vs',text:vs}):'',
   el('p',{class:'ch-st',text:pr?'אימון לא נספר, והרצף נשאר כמו שהיה.':str>1?DAY.days(str)+' ברצף. האתגר הבא בעוד '+DAY.left()+'.':'האתגר הבא בעוד '+DAY.left()+'.'}),
   el('div',{class:'btns'},pr?[next_]:[el('button',{type:'button',class:'btn big',text:'לשלוח למשפחה',onclick:function(){share(n,p,R);}}),next_||'']),pr?'':nm,tb||(pr?'':el('p',{class:'ch-nt',text:'מי שמקבל את הקישור משחק באותו אתגר ורואה בסוף מי ניצח. כל קישור שחברים שולחים לך נכנס כאן לטבלה.'})),pr?'':dayEnd(G)])]));
 W.forEach(function(w,i){var f=function(){w.classList.remove('sh');w.dataset.s=lit(R[i]);if(!quiet&&R[i]>=16){CHU.spark(w,10);}if(!quiet)CHU.tone(392+i*70,0,.22,.08);};if(quiet||calm)f();else setTimeout(f,350+i*260);});
 if(!quiet){setTimeout(function(){count(num,p,1100);},calm?0:350);root.scrollIntoView({block:'start'});$('h2',box).focus({preventScroll:true});live.textContent='התוצאה: '+p+' מתוך 100. '+verdict(p)+' '+vs;}days();}
function share(n,p,R){var u=CH.make(G,n,p,store.get('myname','')),str=DAY.streak(G);Share.open({title:'האתגר היומי',day:n,big:p+' מתוך 100',line:'חמישה סיבובים, שלוש דקות',cta:'אפשר לנצח אותי?',url:u,pic:Share.PIC[G],run:str,rows:[R.map(function(x){return x>=16?'1':x>=8?'2':'0';})]});}
/* ---- past days ---- */
var lim=12;function days(){var d=$('#chd'),a=DAY.recs(G),g=el('div',{class:'ch-dd'}),max=Math.min(today-1,60);d.textContent='';for(var i=1;i<=Math.min(lim,max);i++)(function(n){var r=a[n];g.append(el('button',{type:'button',onclick:function(){begin(n,true);}},[el('b',{text:DAY.short(n)}),el('span',{text:r?r.p+(r.pr?', אימון':' מתוך 100'):'עוד לא'})]));})(today-i);d.append(g);if(max>lim)d.append(el('button',{type:'button',class:'btn line',text:'עוד ימים',onclick:function(){lim+=24;days();}}));}
/* ---- keys, sizes, another tab, midnight ---- */
document.addEventListener('keydown',function(e){if(!X||paused||view!=='play'||!X.key||e.ctrlKey||e.metaKey||e.altKey||$('dialog[open]'))return;if(X.key(e))e.preventDefault();});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(X&&X.fit)X.fit();},100);});
addEventListener('storage',function(e){if(e.key!=='mrp._chal.run'&&e.key!=='mrp.day.challenge')return;if(S&&!S.pr&&(view==='play'||view==='intro'||view==='show')){S=null;gate();}});
addEventListener('hashchange',function(){if(!/[#&]e=/.test(location.hash)||view==='play'||view==='show'||view==='intro')return;link();gate();});
DAY.watch(function(){today=DAY.now();if(view==='gate'){guest=null;gate();}else if(view==='end'&&shown)end(shown[0],shown[1],true);});
window.CHT={state:function(){return{view:view,S:S,d:DD,paused:paused};},points:speed};
link();gate();
})();
