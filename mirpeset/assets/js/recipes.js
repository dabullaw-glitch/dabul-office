// one recipe: people, ticks, timers, screen awake, shopping list
(function(){
var D=DATA.r,K='rc.'+D.s,S=store.get(K,{}),n=S.n||D.n,rows=$$('.rc-in li'),steps=$$('.rc-st li');
S.i=S.i||[];S.t=S.t||[];
function save(){S.n=n;store.set(K,S);}
function people(){var f=n/D.n;$('#rcn').textContent=n;$('#rcp').textContent=RC.people(n);D.i.forEach(function(x,j){var l=RC.line(x,f);$('b',rows[j]).textContent=l[0];$('span',rows[j]).textContent=l[1];});if($('#rcy'))$('#rcy').textContent=RC.yld(D.yld,f);$('#rcless').disabled=n<=1;$('#rcmore').disabled=n>=12;$('#rcbig').hidden=f<2;}
$('#rcless').onclick=function(){n=Math.max(1,n-1);people();save();};$('#rcmore').onclick=function(){n=Math.min(12,n+1);people();save();};
function ticks(list,key){list.forEach(function(li,j){var c=$('input',li);c.checked=S[key].indexOf(j)>=0;c.onchange=function(){S[key]=S[key].filter(function(x){return x!==j;});if(c.checked)S[key].push(j);save();clr();};});}
function clr(){$('#rcclr').hidden=!(S.i.length+S.t.length);}
ticks(rows,'i');ticks(steps,'t');clr();people();
$('#rcclr').onclick=function(){S.i=[];S.t=[];$$('.rc-in input,.rc-st input').forEach(function(c){c.checked=false;});save();clr();T('הסימונים נוקו');};
/* shopping list: what is not ticked yet */
$('#rccopy').onclick=function(){var f=n/D.n,l=D.i.filter(function(x,j){return S.i.indexOf(j)<0;}).map(function(x){return RC.txt(x,f);});if(!l.length){T('כל המצרכים כבר מסומנים');return;}var t=D.name+', '+RC.people(n)+'\n'+l.join('\n');
 var old=function(){var a=el('textarea',{'aria-hidden':'true',style:'position:fixed;top:0;opacity:0'});a.value=t;document.body.append(a);a.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();T(ok?'רשימת הקניות הועתקה':'ההעתקה לא הצליחה');};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){T('רשימת הקניות הועתקה');},old);else old();};
/* screen awake */
var W=$('#rcwake'),lock=null,want=false;
function wake(){return navigator.wakeLock.request('screen').then(function(l){lock=l;l.addEventListener('release',function(){lock=null;});W.setAttribute('aria-pressed','true');W.textContent='המסך נשאר דלוק';return true;},function(){want=false;W.setAttribute('aria-pressed','false');W.textContent='להשאיר את המסך דלוק';return false;});}
if('wakeLock' in navigator){W.hidden=false;W.onclick=function(){want=!want;if(want)wake().then(function(ok){T(ok?'המסך לא ייכבה בזמן הבישול':'הטלפון לא מאפשר את זה עכשיו');});else{if(lock)lock.release();lock=null;W.setAttribute('aria-pressed','false');W.textContent='להשאיר את המסך דלוק';}};document.addEventListener('visibilitychange',function(){if(want&&!lock&&document.visibilityState==='visible')wake();});}
/* timers. the end time is saved, so a refresh does not lose them */
var A=null,box=$('#rctm'),TM=(S.tm||[]).filter(function(t){return t.end>Date.now()-6e5;}),tick=null;
function sound(){try{A=A||new(window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();}catch(e){}}
function ring(){if(navigator.vibrate)navigator.vibrate([300,150,300]);if(!A)return;for(var k=0;k<6;k++){var t=A.currentTime+k*.45,o=A.createOscillator(),g=A.createGain();o.frequency.value=k%2?660:880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g).connect(A.destination);o.start(t);o.stop(t+.4);}}
function mm(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function keep(){S.tm=TM;save();}
function draw(){box.replaceChildren();TM.forEach(function(t){var done=t.end<=Date.now();var r=el('div',{class:'rc-t'+(done?' done':'')},[el('b',{text:done?'הזמן עבר':mm(t.end-Date.now())}),el('span',{text:'שלב '+(t.step+1)}),el('button',{type:'button',class:'btn line',text:'עוד דקה',onclick:function(){sound();t.end=Math.max(t.end,Date.now())+6e4;t.rang=false;keep();draw();go();}}),el('button',{type:'button',class:'btn line',text:done?'לסגור':'לבטל','aria-label':(done?'לסגור':'לבטל')+' את הטיימר של שלב '+(t.step+1),onclick:function(){TM=TM.filter(function(x){return x!==t;});keep();draw();}})]);t.el=r;box.append(r);});box.hidden=!TM.length;document.body.classList.toggle('rc-has',!!TM.length);}
function run(){var live=false;TM.forEach(function(t){var l=t.end-Date.now();if(l<=0){if(!t.rang){t.rang=true;keep();draw();ring();$('#rcsay').textContent='הזמן של שלב '+(t.step+1)+' עבר';}}else{live=true;$('b',t.el).textContent=mm(l);}});if(!live){clearInterval(tick);tick=null;}}
function go(){if(!tick)tick=setInterval(run,250);}
$$('.rc-go').forEach(function(b){b.onclick=function(){sound();var s=+b.dataset.s;TM=TM.filter(function(x){return x.step!==s;});TM.push({step:s,end:Date.now()+b.dataset.m*6e4,rang:false});keep();draw();go();T('הטיימר של שלב '+(s+1)+' התחיל');};});
S.tm=TM;TM.forEach(function(t){t.el=null;});draw();if(TM.length)go();
S.toJSON=function(){return{n:S.n,i:S.i,t:S.t,tm:TM.map(function(t){return{step:t.step,end:t.end,rang:t.rang};})};};
})();
