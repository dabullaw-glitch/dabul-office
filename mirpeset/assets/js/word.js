// "חלונות": one word a day, five letters, six floors. lit = in place, moonlight = elsewhere in the word, shut = not in the word
(function(){'use strict';
var G='word',AB='אבגדהוזחטיכלמנסעפצקרשת',N=WD.length/5,root=$('#dc'),box=$('#dwg'),pan=$('#dwp'),msg=$('#dwm'),kb=$('#dwk'),W=[],S,ANS,cur='',busy=false,today=DAY.now(),LIST=null;
var ORD=['הראשון','השני','השלישי','הרביעי','החמישי','השישי'],PTS=[10,10,9,8,7,6],SAY={a:'במקום הנכון',b:'במילה, בחלון אחר',c:'לא במילה'};
function answer(n){var i=((n-1)%N+N)%N,s='';for(var k=0;k<5;k++)s+=AB[((WD.charCodeAt(i*5+k)-97-i*7-k*5-3)%22+22)%22];return s;}
/* allowed words, brought when the page is quiet */
var wl=null;function list(){if(!wl)wl=new Promise(function(ok,no){var e=el('script',{src:BASE+'assets/js/word-list.js'});e.onload=function(){var L=new Set(),p='',s='';for(var i=0;i<WL.length;i++){var c=WL[i];if(c>='a')s+=c;else{s+=c.toLowerCase();p=p.slice(0,5-s.length)+s;L.add(p);s='';}}LIST=L;ok(L);};e.onerror=function(){wl=null;e.remove();no();};document.head.append(e);});return wl;}
function known(w){var k='';for(var i=0;i<5;i++)k+=String.fromCharCode(97+AB.indexOf(w[i]));return LIST.has(k);}
function marks(w,a){var r=['c','c','c','c','c'],n={};for(var i=0;i<5;i++)if(w[i]===a[i])r[i]='a';else n[a[i]]=(n[a[i]]||0)+1;for(i=0;i<5;i++)if(r[i]!=='a'&&n[w[i]]>0){r[i]='b';n[w[i]]--;}return r.join('');}
/* ---- the house ---- */
for(var r=0;r<6;r++){var f=el('div',{class:'dw-f',role:'group','aria-label':'קומה '+(r+1)}),l=[];for(var c=0;c<5;c++){var w=el('div',{class:'dw-w',role:'img'},[el('i',{class:'g'}),el('i',{class:'s'}),el('i',{class:'d'},[el('u',{class:'r'}),el('u',{class:'l'})]),el('b',{'aria-hidden':'true'})]);f.append(w);l.push(w);}box.append(f);W.push(l);}
function win(r,c,ch,st,gh){var w=W[r][c];w.dataset.s=st||'';w.lastChild.textContent=ch||'';w.classList.toggle('gh',!!gh);w.setAttribute('aria-label',(ch?(gh?'רמז: ':'')+ch:'חלון ריק')+(st?', '+SAY[st]:''));}
function D(w){w=w.length===5?DC.word(w):w;return w;}
function paint(){for(var r=0;r<6;r++){var g=S.g[r],w=g?D(g):r===S.g.length&&!S.d?D(cur):'',m=g?marks(g,ANS):'';for(var c=0;c<5;c++){var h=!g&&!S.d&&r===S.g.length&&S.h===c&&!w[c];win(r,c,h?D(ANS)[c]:w[c],m[c],h);}W[r][0].parentNode.classList.toggle('on',!S.d&&r===S.g.length);}keys();}
function keys(){var st={};S.g.forEach(function(g){var m=marks(g,ANS);for(var i=0;i<5;i++){var o=st[g[i]];if(!o||m[i]<o)st[g[i]]=m[i];}});$$('[data-k]',kb).forEach(function(b){var k=b.dataset.k;if(k.length>1)return;b.dataset.s=st[k]||'';b.setAttribute('aria-label',k+(st[k]?', '+SAY[st[k]]:''));});
 var h=$('#dwh');h.disabled=!!S.d||S.h!==null;h.textContent=S.h!==null?'הרמז כבר ניתן':'רמז, פחות 2 נקודות';$('[data-k=ok]',kb).disabled=!!S.d;$('[data-k=ok]',kb).classList.toggle('rdy',cur.length===5);}
function say(t,bad){msg.textContent=t;msg.classList.toggle('bad',!!bad);msg.classList.remove('pop');void msg.offsetWidth;if(t)msg.classList.add('pop');}
function fit(){var H=root.classList.contains('fin')&&innerWidth>900?box.children[0].offsetHeight*6:box.clientHeight,Wd=box.clientWidth,h=H/6*.92,w=Wd/5*.92;h=Math.min(h,w*1.24);w=Math.min(w,h*.96,Math.max(h*.825,0)+10);root.style.setProperty('--wh',h.toFixed(1)+'px');root.style.setProperty('--ww',w.toFixed(1)+'px');}
/* ---- a day ---- */
function key(){return S.n===today?'word.s':'word.p';}
function save(){S.t=Date.now();store.set(key(),S);}
function open(n){today=DAY.now();cur='';busy=false;ANS=answer(n);var k=n===today?'word.s':'word.p',o=store.get(k,null),r=DAY.rec(G,n);S=o&&o.n===n&&Array.isArray(o.g)?o:null;if((!S||!S.d)&&r&&r.g&&n===today)S={n:n,g:r.g.split(','),h:r.h?r.h-1:null,d:r.t?1:2};if(!S||(S.d&&n!==today))S={n:n,g:[],h:null,d:0};
 $('#dwd').textContent='יום '+n+', '+DAY.long(n)+(n===today?'':', אימון');var e=$('.dc-e',pan);if(e)e.remove();root.classList.remove('fin','lit');W.forEach(function(f){f.forEach(function(w){w.classList.remove('up','sh');});});
 if(S.d){finish(true);}else{say(S.g.length?'ממשיכים מאיפה שעצרת.':n===today?'מהי המילה של היום?':'אימון. התוצאה לא נכנסת לרצף.');}paint();fit();}
function type(k){if(S.d||busy)return;if(cur.length>=5)return;cur+=k;DC.tone(420+cur.length*40,0,.06,.05,'triangle');paint();var w=W[S.g.length][cur.length-1];if(!DC.calm&&w.animate)w.lastChild.animate([{transform:'scale(1.5)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:150,easing:'ease-out'});if(msg.textContent)say('');}
function del(){if(S.d||busy||!cur)return;cur=cur.slice(0,-1);DC.tone(300,0,.05,.04,'triangle');paint();}
function no(t){say(t,true);var f=W[S.g.length][0].parentNode;f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');DC.knock(0,240,.5);DC.knock(.09,200,.4);}
function hint(){if(S.d||busy||S.h!==null)return;var ok=[0,1,2,3,4].filter(function(i){return!S.g.some(function(g){return g[i]===ANS[i];});});if(!ok.length)return say('כל האותיות כבר במקום.');S.h=ok[(S.n*7+3)%ok.length];cur='';save();DC.chord([523,784],.1,.09);paint();say('האות '+['הראשונה','השנייה','השלישית','הרביעית','החמישית'][S.h]+' היא '+D(ANS)[S.h]+'.');}
function enter(){if(S.d||busy)return;if(cur.length<5)return no('צריך חמש אותיות.');if(S.g.indexOf(cur)>=0)return no('כבר ניסית את המילה הזאת.');
 if(!LIST){busy=true;say('רגע, פותחים את המילון.');list().then(function(){busy=false;enter();},function(){busy=false;LIST={has:function(){return true;}};enter();});return;}
 if(!known(cur)&&cur!==ANS)return no('המילה הזאת לא במילון שלנו.');
 var w=cur,r=S.g.length,m=marks(w,ANS);S.g.push(w);cur='';if(w===ANS)S.d=1;else if(S.g.length===6)S.d=2;save();var rec=S.d?record():null;busy=true;say('');play(r,w,m).then(function(){busy=false;if(!rec){paint();say(m==='ccccc'?'אף אות לא במילה. גם זה עוזר.':'');if(!msg.textContent)msg.textContent='';live(w,m);return;}keys();finish(false,rec);});}
function live(w,m){var o=[];for(var i=0;i<5;i++)o.push(D(w)[i]+' '+SAY[m[i]]);$('#dwl').textContent=o.join('. ');}
// shutters close on all five, then open one by one on what is behind them
function play(r,w,m){var f=W[r],t=D(w);W[r][0].parentNode.classList.remove('on');if(DC.calm){for(var i=0;i<5;i++)win(r,i,t[i],m[i]);return Promise.resolve();}
 f.forEach(function(x,i){x.classList.remove('up');setTimeout(function(){x.classList.add('sh');},i*45);DC.knock(i*.045+.12,520+i*30,.35);});
 return new Promise(function(ok){f.forEach(function(x,i){setTimeout(function(){win(r,i,t[i],m[i]);x.classList.remove('sh');x.classList.add('up');if(m[i]==='a'){DC.tone(523*Math.pow(1.122,i),0,.5,.12,'triangle');DC.tone(1046*Math.pow(1.122,i),0,.3,.04);}else if(m[i]==='b')DC.tone(392,0,.35,.09,'sine');else DC.knock(0,300,.5);if(i===4)setTimeout(ok,430);},420+i*230);});});}
function record(){var t=S.d===1?S.g.length:0,s=t?PTS[t-1]:1;if(S.h!==null&&t)s=Math.max(1,s-2);var r={s:s,m:S.g.map(function(g){return marks(g,ANS);}).join(''),t:t,h:S.h===null?0:S.h+1,g:S.g.join(',')};if(S.n!==DAY.now()&&S.n!==today)r.pr=1;return DAY.save(G,S.n,r);}
/* ---- the end ---- */
function finish(old,rec){rec=rec||DAY.rec(G,S.n)||record();var t=S.d===1?S.g.length:0,real=S.n===today,mine=Object.assign({},rec);if(!old&&!real)mine.s=t?Math.max(1,PTS[t-1]-(S.h===null?0:2)):1;
 function panel(){root.classList.add('fin');var rows=S.g.map(function(g){return marks(g,ANS).split('').map(function(x){return x==='a'?'1':x==='b'?'2':'0';});});
  var e=$('.dc-e',pan);if(e)e.remove();e=DC.end({g:G,n:S.n,rec:mine,kick:'יום '+S.n+', '+DAY.long(S.n)+(real?'':', אימון'),title:D(ANS),line:t?'נמצאה בניסיון '+ORD[t-1]+(S.h!==null?', עם רמז':'')+'. '+mine.s+' נקודות מתוך 10.':real?'זו הייתה המילה. נקודה אחת על המאמץ, ומחר יש מילה חדשה.':'זו הייתה המילה.',body:[bars(real?t:-1)],share:function(){return{big:t?t+' מתוך 6':'לא הפעם',line:mine.s===1?'נקודה אחת':mine.s+' נקודות'+(S.h!==null?', עם רמז':''),rows:rows};},btns:real?[]:[el('button',{type:'button',class:'btn night',text:'למילה של היום',onclick:function(){open(today);}})]});pan.append(e);fit();past();say('');if(!old){$('h2',e).focus({preventScroll:true});if(innerWidth<=900)scrollTo({top:0,behavior:'auto'});}}
 if(old){if(t)root.classList.add('lit');panel();return;}
 if(!t){say('המילה היא '+D(ANS)+'.');DC.tone(330,0,.5,.1);DC.tone(262,.22,.7,.1);DC.wait(1100).then(panel);return;}
 say(['איזו פתיחה!','שני ניסיונות, יפה מאוד.','הבית מואר.','הבית מואר.','מצאת.','ברגע האחרון.'][t-1]);DC.chord([523,659,784,1047,1319],.13,.11);var o=[],k;for(k=t-1;k>=0;k--)o.push(k);for(k=t;k<6;k++)o.push(k);
 o.forEach(function(f,i){setTimeout(function(){W[f][0].parentNode.classList.add('wave');},DC.calm?0:i*150);});setTimeout(function(){root.classList.add('lit');},DC.calm?0:500);DC.sparks(box,90);DC.wait(1900).then(function(){W.forEach(function(f){f[0].parentNode.classList.remove('wave');});panel();});}
function bars(now){var a=DAY.recs(G),n=[0,0,0,0,0,0,0],sum=0,won=0;for(var d in a)if(!a[d].pr){n[a[d].t||0]++;sum++;if(a[d].t)won++;}if(!sum)return null;var mx=Math.max.apply(null,n),b=el('div',{class:'dw-s'},[el('p',{text:'מילים שנמצאו עד היום: '+won+' מתוך '+sum})]);
 [1,2,3,4,5,6,0].forEach(function(i){b.append(el('div',{class:i===now?'now':''},[el('span',{text:i||'לא נמצאה'}),el('i',{},[el('u',{style:'width:'+(n[i]?Math.max(7,n[i]/mx*100):0)+'%'})]),el('b',{text:n[i]})]));});return b;}
function past(){pastDays(G,$('#days'),function(d){store.set('word.p',null);open(d);scrollTo({top:0});});}
/* ---- fingers and keys ---- */
kb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.k;if(b.id==='dwh')hint();else if(k==='del')del();else if(k==='ok')enter();else type(k);});
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||S.d||document.querySelector('dialog[open]'))return;var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;if(e.key==='Enter'){if(a&&a!==document.body&&/^(A|BUTTON|SUMMARY)$/.test(a.tagName)&&a.dataset.k===undefined)return;e.preventDefault();enter();return;}if(e.key==='Backspace'){e.preventDefault();del();return;}var c=DC.letter(e);if(c){e.preventDefault();if(a&&a!==document.body&&!kb.contains(a))a.blur();type(c);}});
root.append(el('p',{class:'sr',id:'dwl','aria-live':'polite'}));
addEventListener('resize',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(box);
// the first visit: three windows explain everything
function intro(){var x=el('div',{class:'dw-l big'});[['a','חלון מואר: האות במקום הנכון'],['b','חלון כחול: האות במילה, אבל בחלון אחר'],['c','תריסים סגורים: האות לא במילה']].forEach(function(l){x.append(el('div',{},[el('i',{class:l[0]}),el('span',{text:l[1]})]));});var d=Shell.dialog('איך משחקים',el('div',{},[el('p',{text:'מנחשים מילה של חמש אותיות. שישה ניסיונות, קומה לכל ניסיון.'}),x]),[el('button',{type:'button',class:'btn',text:'מתחילים',onclick:function(){d.close();}})]);}
Shell.how=intro;
open(today);past();DC.challenge(G,open);if(!store.get('word.how',0)&&!DAY.rec(G,today)&&!S.g.length)Shell.on('open',function(){if(!document.querySelector('dialog[open]'))intro();store.set('word.how',1);});
(window.requestIdleCallback||function(f){setTimeout(f,900);})(function(){list().catch(function(){});});
DAY.watch(function(){past();if(S.d||!S.g.length)open(DAY.now());else say('התחיל יום חדש. אפשר לסיים, והמילה החדשה מחכה.');});
window.DWT={state:function(){return{n:S.n,g:S.g,d:S.d,h:S.h,cur:cur,busy:busy,list:LIST&&LIST.size};},answer:answer,marks:marks};
})();
