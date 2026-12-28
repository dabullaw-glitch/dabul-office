// children's area: voice, gentle sounds, stickers, dragging. Nothing leaves the browser
(function(){
// key: [Hebrew, plural, gender]. Order = order of the letters, the last two have no letter
var W={lion:['אריה','אריות','m'],balloon:['בלון','בלונים','m'],camel:['גמל','גמלים','m'],fish:['דג','דגים','m'],hippo:['היפופוטם','היפופוטמים','m'],rose:['ורד','ורדים','m'],zebra:['זברה','זברות','f'],cat:['חתול','חתולים','m'],lamb:['טלה','טלאים','m'],owl:['ינשוף','ינשופים','m'],dog:['כלב','כלבים','m'],lemon:['לימון','לימונים','m'],umbrella:['מטרייה','מטריות','f'],candle:['נר','נרות','m'],horse:['סוס','סוסים','m'],cake:['עוגה','עוגות','f'],elephant:['פיל','פילים','m'],tortoise:['צב','צבים','m'],hedgehog:['קיפוד','קיפודים','m'],train:['רכבת','רכבות','f'],fox:['שועל','שועלים','m'],apple:['תפוח','תפוחים','m'],ladybird:['חיפושית','חיפושיות','f'],strawberry:['תות','תותים','m']};
var F=['אפס','אחת','שתיים','שלוש','ארבע','חמש','שש','שבע','שמונה','תשע','עשר','אחת עשרה','שתים עשרה','שלוש עשרה','ארבע עשרה','חמש עשרה','שש עשרה','שבע עשרה','שמונה עשרה','תשע עשרה','עשרים'];
var M=['אפס','אחד','שניים','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה','אחד עשר','שנים עשר','שלושה עשר','ארבעה עשר','חמישה עשר','שישה עשר','שבעה עשר','שמונה עשר','תשעה עשר','עשרים'];
var K=window.KD={W:W,KEYS:Object.keys(W),F:F,on:store.get('kids.snd',null)===true};
K.pic=function(k){return BASE+'img/kids_'+k+'.webp';};
K.count=function(n,k){var w=W[k],f=w[2]==='f';if(n===1)return w[0]+' '+(f?'אחת':'אחד');if(n===2)return(f?'שתי ':'שני ')+w[1];return(f?F:M)[n]+' '+w[1];};
K.rnd=function(n){return Math.floor(Math.random()*n);};
K.mix=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=K.rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;};
K.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- voice: only a Hebrew voice of the browser. Without one the page stays quiet and every word is also written
var S=window.speechSynthesis,voice=null,known=false;
function find(){var v=S?S.getVoices():[];if(!v.length)return;known=true;voice=v.filter(function(x){return/^(he|iw)([-_]|$)/i.test(x.lang);})[0]||null;document.documentElement.classList.toggle('novoice',!voice);}
if(S){find();if(S.addEventListener)S.addEventListener('voiceschanged',find);setTimeout(find,1200);}else document.documentElement.classList.add('novoice');
K.hasVoice=function(){return!!S&&(!known||!!voice);};
K.say=function(t,force){if(!(K.on||force)||!K.hasVoice())return false;try{S.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='he-IL';if(voice)u.voice=voice;u.rate=.85;u.pitch=1.12;S.speak(u);return true;}catch(e){return false;}};
// ---- sounds: soft wooden bars
var A,G;function ctx(){if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C();G=A.createGain();G.gain.value=.32;var f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=3800;G.connect(f);f.connect(A.destination);}if(A.state==='suspended')A.resume();return A;}
function bar(f,t,v,d){var a=ctx();if(!a)return;t=a.currentTime+t;[[1,1],[3.93,.18],[9.2,.05]].forEach(function(h){var o=a.createOscillator(),g=a.createGain();o.frequency.value=f*h[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*h[1],t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+d/Math.sqrt(h[0]));o.connect(g);g.connect(G);o.start(t);o.stop(t+d+.05);});}
var N=[392,440,494,587,659,784,880,988,1175,1319];
var X={tap:function(){bar(587,0,.5,.25);},pop:function(i){bar(N[(i||0)%N.length],0,.7,.5);},good:function(){bar(587,0,.7,.5);bar(880,.11,.7,.7);},soft:function(){bar(330,0,.45,.4);},flip:function(){bar(494,0,.35,.18);},win:function(){[392,494,587,784,988].forEach(function(f,i){bar(f,i*.11,.65,.9);});}};
K.fx=function(n,i){if(K.on)X[n](i);};K.fxForce=function(n){X[n]();};
function paintSnd(){$$('[data-snd]').forEach(function(b){b.setAttribute('aria-pressed',K.on);b.setAttribute('aria-label',K.on?'הקול פועל. לחיצה תשתיק':'הקול כבוי. לחיצה תפעיל');});}
K.setSound=function(v){K.on=v;store.set('kids.snd',v);paintSnd();if(v){ctx();X.good();}else if(S)S.cancel();};
document.addEventListener('click',function(e){var b=e.target.closest('[data-snd]');if(b)K.setSound(!K.on);});
paintSnd();document.addEventListener('visibilitychange',function(){if(document.hidden&&S)S.cancel();});
// first visit to a game: one question, with or without sound. go() runs after the answer
K.gate=function(go){var t=$('#kdGate');if(store.get('kids.snd',null)!==null||!t){go();return;}t.showModal();var done=false;function end(v){if(done)return;done=true;K.setSound(v);if(t.open)t.close();go();}
$('#kdYes').onclick=function(){end(true);};$('#kdNo').onclick=function(){end(false);};t.addEventListener('close',function(){if(!done){done=true;go();}});};
// ---- stickers
K.album=function(){return store.get('kids.album',[]);};
K.sticker=function(k){var a=K.album();if(!k||a.indexOf(k)>=0){var left=K.KEYS.filter(function(x){return a.indexOf(x)<0;});if(k||!left.length)return null;k=left[K.rnd(left.length)];}a.push(k);store.set('kids.album',a);
var n=el('div',{class:'kdwin',role:'status'},[el('img',{src:K.pic(k),alt:''}),el('b',{text:'מדבקה חדשה: '+W[k][0]})]);document.body.append(n);K.fx('win');setTimeout(function(){n.classList.add('out');},2300);setTimeout(function(){n.remove();},2800);return k;};
// ---- petals of paint where something good happened
K.burst=function(x,y,cols){if(K.calm)return;cols=cols||['#E4672F','#F2BE34','#3E7ABE','#62A04A','#D9574B'];for(var i=0;i<14;i++){var p=el('i',{class:'kdp','aria-hidden':'true'}),a=Math.random()*6.28,r=50+Math.random()*90;p.style.cssText='left:'+x+'px;top:'+y+'px;background:'+cols[i%cols.length]+';--x:'+Math.cos(a)*r+'px;--y:'+(Math.sin(a)*r-40)+'px;--r:'+(Math.random()*540-270)+'deg;width:'+(8+Math.random()*9)+'px';document.body.append(p);setTimeout(function(q){q.remove();},900,p);}};
K.mid=function(n){var b=n.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2];};
// ---- dragging with finger, mouse or keyboard (press, then press the place). o={targets:()=>[els], drop:(el,target|null), tap:(el)}
K.drag=function(n,o){var s=null;
n.addEventListener('pointerdown',function(e){if(n.disabled||e.button)return;s={x:e.clientX,y:e.clientY,m:false,id:e.pointerId};try{n.setPointerCapture(e.pointerId);}catch(x){}});
n.addEventListener('pointermove',function(e){if(!s||e.pointerId!==s.id)return;var dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.m&&Math.hypot(dx,dy)<9)return;s.m=true;n.classList.add('drag');n.style.translate=dx+'px '+dy+'px';var t=hit(e);o.targets().forEach(function(x){x.classList.toggle('over',x===t);});});
function hit(e){return o.targets().filter(function(t){var b=t.getBoundingClientRect(),p=34;return e.clientX>b.left-p&&e.clientX<b.right+p&&e.clientY>b.top-p&&e.clientY<b.bottom+p;}).sort(function(a,b){function d(t){var c=K.mid(t);return Math.hypot(c[0]-e.clientX,c[1]-e.clientY);}return d(a)-d(b);})[0]||null;}
function up(e){if(!s||e.pointerId!==s.id)return;var m=s.m;s=null;n.classList.remove('drag');o.targets().forEach(function(x){x.classList.remove('over');});if(!m)return;n.dataset.moved='1';setTimeout(function(){delete n.dataset.moved;},60);if(e.type==='pointercancel'){n.style.translate='';return;}o.drop(n,hit(e));}
n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up);
n.addEventListener('click',function(){if(!n.dataset.moved)o.tap(n);});};
// moves a thing to the middle of a place, then calls back
K.fly=function(n,t,cb,sc){var a=K.mid(n),b=K.mid(t),c=(n.style.translate||'0px 0px').split(' ');n.classList.add('fly');n.style.translate=(parseFloat(c[0])+b[0]-a[0])+'px '+(parseFloat(c[1]||0)+b[1]-a[1])+'px';n.style.scale=sc||.5;setTimeout(cb,K.calm?0:330);};
K.back=function(n){n.classList.add('fly');n.style.translate='';setTimeout(function(){n.classList.remove('fly');},340);};
// best number of columns for n squares in a box
K.cols=function(n,w,h,r){var best=1,s=0;for(var c=1;c<=n;c++){var z=Math.min(w/c,h/Math.ceil(n/c)*(r||1));if(z>s+.5){s=z;best=c;}}return best;};
})();
