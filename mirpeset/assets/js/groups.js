// "ארבעה שולחנות": sixteen cards, four groups of four, four mistakes. card id = group*4 + place in the group
(function(){'use strict';
var G='groups',root=$('#dc'),box=$('#dgb'),msg=$('#dgm'),end=$('#dge'),N=GD.length,today=DAY.now(),S,P,C=[],pick=[],busy=false,mt=0;
function puzzle(n){var i=((n-1)%N+N)%N;return decodeURIComponent(atob(GD[i].split('').reverse().join(''))).split('\n').map(function(l){l=l.split('|');return{t:l[0],w:l.slice(1)};});}
// the same table for everybody. no row starts with three of one group
function order(n){var h=(n*2654435761+77)>>>0,a,i,ok;function r(k){h=(Math.imul(h^h>>>15,2246822519)+0x9E3779B9)>>>0;return(h>>>9)%k;}do{a=[];for(i=0;i<16;i++)a.push(i);for(i=15;i>0;i--){var j=r(i+1),t=a[i];a[i]=a[j];a[j]=t;}ok=true;for(i=0;i<16;i+=4){var c=[0,0,0,0];for(j=0;j<4;j++)if(++c[a[i+j]>>2]>2)ok=false;}}while(!ok);return a;}
function key(){return S.n===today?'groups.s':'groups.p';}function save(){S.t=Date.now();store.set(key(),S);}
function word(i){return P[i>>2].w[i&3];}
function say(t){clearTimeout(mt);msg.textContent=t;msg.classList.toggle('on',!!t);msg.classList.remove('pop');if(t){void msg.offsetWidth;msg.classList.add('pop');mt=setTimeout(function(){say('');},4200);}}
function lives(){var l=$('#dgl'),k=4-S.m;l.replaceChildren(el('span',{'aria-hidden':'true',text:'טעויות שנשארו'}));for(var i=0;i<4;i++)l.append(el('i',{class:i<k?'':'x'}));l.setAttribute('aria-label',k===1?'נשארה טעות אחת':k===0?'לא נשארו טעויות':'נשארו '+k+' טעויות');}
function strip(g,anim){return el('div',{class:'dg-s t'+g+(anim?' in':'')},[el('b',{text:P[g].t}),el('span',{text:P[g].w.join(', ')})]);}
function btns(){$('#dg2').disabled=!pick.length;$('#dg3').disabled=pick.length!==4||busy;}
function size(){var w=(box.clientWidth-3*parseFloat(getComputedStyle(box).columnGap||8))/4-6;if(w<20)return;var g=el('canvas').getContext('2d');C.forEach(function(b){var i=+b.dataset.i,f=innerWidth>900?23:18,m=0;g.font='700 100px Heebo';word(i).split(' ').forEach(function(x){m=Math.max(m,g.measureText(x).width/100);});b.style.setProperty('--fs',Math.max(12.5,Math.min(f,Math.floor((w-(innerWidth>900?12:2))/m*2)/2))+'px');});}
function draw(){box.textContent='';C=[];S.f.forEach(function(g){box.append(strip(g));});S.o.forEach(function(i){var b=el('button',{type:'button',class:'dg-c','data-i':i,'aria-pressed':String(pick.indexOf(i)>=0),onclick:function(){tap(i);}},[el('span',{text:word(i)})]);b.style.setProperty('--ro',((i*37%13)-6)*.16+'deg');C.push(b);box.append(b);});size();lives();btns();}
function card(i){return C.filter(function(b){return+b.dataset.i===i;})[0];}
function tap(i){if(busy||S.d)return;var k=pick.indexOf(i);if(k>=0)pick.splice(k,1);else{if(pick.length===4)return say('כבר נבחרו ארבעה. לחיצה על כרטיס שנבחר מורידה אותו.');pick.push(i);}DC.knock(0,k>=0?520:760,.3);card(i).setAttribute('aria-pressed',String(k<0));btns();}
// moves everything to its new place
function flip(fn){var a=C.map(function(b){return[b,b.getBoundingClientRect()];});fn();if(DC.calm)return Promise.resolve();a.forEach(function(x){if(!x[0].isConnected||!x[0].animate)return;var r=x[0].getBoundingClientRect(),dx=x[1].left-r.left,dy=x[1].top-r.top;if(dx||dy)x[0].animate([{transform:'translate('+dx+'px,'+dy+'px)',zIndex:3},{transform:'none',zIndex:3}],{duration:380,easing:'cubic-bezier(.3,.7,.2,1)'});});return DC.wait(390);}
function place(){S.o.forEach(function(i){box.append(card(i));});}
function mixUp(){if(busy||S.d)return;for(var i=S.o.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=S.o[i];S.o[i]=S.o[j];S.o[j]=t;}save();for(i=0;i<5;i++)DC.knock(i*.05,600+i*60,.22);flip(place);}
function seat(g){var ids=[0,1,2,3].map(function(k){return g*4+k;});S.o=ids.concat(S.o.filter(function(i){return ids.indexOf(i)<0;}));return flip(place).then(function(){S.o=S.o.slice(4);S.f.push(g);var s=strip(g,true);var f=card(ids[0]);box.insertBefore(s,f);ids.forEach(function(i){var c=card(i);C.splice(C.indexOf(c),1);c.remove();});});}
function try_(){if(busy||S.d||pick.length!==4)return;var ids=pick.slice().sort(function(a,b){return a-b;}),k=ids.join();if(S.g.some(function(x){return x.join()===k;}))return say('את הארבעה האלה כבר ניסית.');
 S.g.push(ids);var n=[0,0,0,0];ids.forEach(function(i){n[i>>2]++;});var mx=Math.max.apply(null,n);busy=true;btns();
 if(mx===4){var g=ids[0]>>2,all=S.f.length===3,rec;pick=[];if(all)S.d=1;var keep=S.f.slice();S.f.push(g);save();S.f=keep;if(all)rec=record(4);DC.chord([[523,659,784],[587,740,880],[659,831,988],[784,988,1175,1568]][S.f.length],.09,.1);C.forEach(function(b){b.setAttribute('aria-pressed','false');});
  seat(g).then(function(){busy=false;save();btns();if(all)return done(rec);say(P[g].t+'.');});return;}
 S.m++;var lost=S.m===4,rec2;if(lost){S.d=2;}save();if(lost)rec2=record(S.f.length);lives();box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake');DC.knock(0,230,.6);DC.tone(220,.02,.3,.09,'triangle',170);
 say(mx===3?'כמעט, שלושה מתאימים.':'לא הפעם.');DC.wait(520).then(function(){box.classList.remove('shake');if(!lost){busy=false;btns();return;}
  say('נגמרו הטעויות. ככה הם יושבים:');pick=[];C.forEach(function(b){b.setAttribute('aria-pressed','false');});var left=[0,1,2,3].filter(function(g){return S.f.indexOf(g)<0;}),fl=S.f.slice(),q=DC.wait(900);left.forEach(function(g){q=q.then(function(){return seat(g);}).then(function(){return DC.wait(450);});});q.then(function(){S.f=fl;S.o=[];save();busy=false;done(rec2);});});}
function record(found){var s=S.d===1?10-2*S.m:found,r={s:s,m:'',t:S.m,f:found,g:S.g};if(S.n!==today)r.pr=1;return DAY.save(G,S.n,r);}
function done(rec){DC.sparks&&DC.wait(500).then(function(){result(rec);});}
function rows(){return S.g.map(function(ids){var n=[0,0,0,0];ids.forEach(function(i){n[i>>2]++;});return ids.map(function(i){return i>>2;}).sort(function(a,b){return n[b]-n[a]||a-b;});});}
function result(rec,old){var real=S.n===today,won=S.d===1,sc=won?10-2*S.m:S.f.length,mine=Object.assign({},rec,{s:sc});if(!real)mine.pr=1;end.textContent='';root.classList.add('fin');say('');
 var R=rows(),h=el('div',{class:'dg-r',role:'img','aria-label':S.g.length+' ניסיונות'},R.map(function(r){return el('div',{},r.map(function(g){return el('i',{class:'t'+g});}));}));
 end.append(DC.end({g:G,n:S.n,rec:mine,kick:'יום '+S.n+', '+DAY.long(S.n)+(real?'':', אימון'),title:won?['כולם במקום, בלי טעות','כולם יושבים','כולם יושבים','כולם יושבים, ברגע האחרון'][S.m]:S.f.length?(S.f.length===1?'שולחן אחד מצא את אורחיו':S.f.length+' שולחנות מלאים'):'השולחנות התבלבלו',line:sc===1?'נקודה אחת מתוך 10.':sc+' נקודות מתוך 10.',body:[h],share:function(){return{big:sc+' מתוך 10',line:won?(S.m?S.m===1?'טעות אחת':S.m+' טעויות':'בלי טעויות'):S.f.length===1?'שולחן אחד':S.f.length+' שולחנות',rows:R.map(function(r){return r.map(function(g){return'ABCD'[g];});}),dots:R.map(function(r){return r.map(function(g){return g===r[0]?'●':'○';}).join('');}).join('\n')};},btns:real?[]:[el('button',{type:'button',class:'btn night',text:'לחידה של היום',onclick:function(){open(today);}})]}));past();if(!old){var t=$('h2',end);t.focus({preventScroll:true});end.scrollIntoView({behavior:DC.calm?'auto':'smooth',block:innerHeight<700?'start':'nearest'});}}
function open(n){today=DAY.now();busy=false;pick=[];P=puzzle(n);end.textContent='';root.classList.remove('fin');var o=store.get(n===today?'groups.s':'groups.p',null),r=DAY.rec(G,n);S=o&&o.n===n&&Array.isArray(o.g)?o:null;
 if((!S||!S.d)&&r&&!r.pr&&r.g&&n===today){S={n:n,o:[],f:[],g:r.g,m:r.t,d:r.f===4?1:2};S.g.forEach(function(x){var g=x[0]>>2;if(x.every(function(i){return i>>2===g;}))S.f.push(g);});}
 if(!S||(S.d&&n!==today))S={n:n,o:order(n),f:[],g:[],m:0,d:0};S.o=S.o.filter(function(i){return S.f.indexOf(i>>2)<0;});
 $('#dgd').textContent='יום '+n+', '+DAY.long(n)+(n===today?'':', אימון');if(S.d){var f=S.f,a=f.concat([0,1,2,3].filter(function(g){return f.indexOf(g)<0;}));S.f=a;S.o=[];draw();S.f=f;result(r||record(f.length),true);}else{draw();say(S.g.length?'ממשיכים מאיפה שעצרת.':'');}}
function past(){pastDays(G,$('#days'),function(d){store.set('groups.p',null);open(d);scrollTo({top:0});});}
$('#dg1').onclick=mixUp;$('#dg2').onclick=function(){if(busy)return;pick=[];C.forEach(function(b){b.setAttribute('aria-pressed','false');});btns();};$('#dg3').onclick=try_;
box.addEventListener('keydown',function(e){var i=C.indexOf(document.activeElement);if(i<0)return;var m={ArrowRight:-1,ArrowLeft:1,ArrowUp:-4,ArrowDown:4}[e.key];if(m!==undefined){var a=$$('.dg-c',box),t=a[a.indexOf(document.activeElement)+m];if(t){e.preventDefault();t.focus();}}else if(e.key==='Enter'&&pick.length===4){e.preventDefault();try_();}});
addEventListener('resize',function(){if(C.length)size();});if(document.fonts)document.fonts.ready.then(size);
open(today);past();DC.challenge(G,open);DAY.watch(function(){past();if(S.d||!S.g.length)open(DAY.now());});
window.DGT={state:function(){return{n:S.n,o:S.o,f:S.f,m:S.m,d:S.d,g:S.g,pick:pick,busy:busy};},puzzle:puzzle};
})();
