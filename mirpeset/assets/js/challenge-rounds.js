/* the five rounds of "האתגר היומי". Each round: play(x) draws it and listens, skill(x) = 0 to 16 for what was done so far (used when the time is over), show(x) opens the answer.
 x = {d: the day, st: what the player did, kept in the browser, box, act, say(text,bad), save(), hold(yes) stops the clock, done(), on() is this round still running} */
(function(){'use strict';
var NM=['','אחד','שני','שלושה','ארבעה'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,AC=null,FIN={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'},NOR={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
var U=window.CHU={calm:calm,
 tone:function(f,t,d,v,ty){if(!window.Shell||!Shell.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),q=AC.createGain(),n=AC.currentTime+(t||0);o.type=ty||'triangle';o.frequency.value=f;q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(v||.1,n+.012);q.gain.exponentialRampToValueAtTime(.0004,n+(d||.12));o.connect(q).connect(AC.destination);o.start(n);o.stop(n+(d||.12)+.05);}catch(e){}},
 good:function(){[523,659,784].forEach(function(f,i){U.tone(f,i*.08,.35,.1);});if(window.Buzz)Buzz([12,40,18]);},bad:function(){U.tone(220,0,.16,.1);U.tone(185,.1,.2,.08);if(window.Buzz)Buzz(26);},tap:function(){U.tone(560,0,.06,.07);if(window.Buzz)Buzz(6);},
 shake:function(e){if(!calm&&e.animate)e.animate([{transform:'none'},{transform:'translateX(8px)'},{transform:'translateX(-7px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:320});},
 pop:function(e,d){if(!calm&&e.animate)e.animate([{transform:'scale(.7)',opacity:.3},{transform:'scale(1.08)',opacity:1},{transform:'none'}],{duration:260,delay:d||0,easing:'ease-out',fill:'backwards'});},
 // a few small sparks out of a place
 spark:function(e,n){if(calm||!e.animate)return;var r=e.getBoundingClientRect();for(var i=0;i<(n||12);i++){var a=Math.random()*6.283,l=r.width*.4+Math.random()*60,s=4+Math.random()*5,p=el('i',{class:'ch-sp',style:'left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;width:'+s+'px;height:'+s+'px;background:'+['#FFC629','#FFE39A','#FF6B4A','#fff'][i%4]});document.body.append(p);p.animate([{transform:'none',opacity:1},{transform:'translate('+Math.cos(a)*l+'px,'+(Math.sin(a)*l+30)+'px) rotate('+(Math.random()*400-200)+'deg)',opacity:0}],{duration:650+Math.random()*450,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=p.remove.bind(p);}},
 // an arched window of the house. state: '' dark, a gold, b blue
 win:function(st,cls,tag){var w=el(tag||'span',{class:'ch-w '+(cls||''),type:tag==='button'?'button':null},[el('i',{class:'g'}),el('i',{class:'s'}),el('b')]);w.dataset.s=st||'';return w;}};
// a keyboard that is set to English still writes Hebrew here
var CODE={KeyT:'א',KeyC:'ב',KeyD:'ג',KeyS:'ד',KeyV:'ה',KeyU:'ו',KeyZ:'ז',KeyJ:'ח',KeyY:'ט',KeyH:'י',KeyF:'כ',KeyK:'ל',KeyN:'מ',KeyB:'נ',KeyX:'ס',KeyG:'ע',KeyP:'פ',KeyM:'צ',KeyE:'ק',KeyR:'ר',KeyA:'ש',Comma:'ת',KeyL:'כ',KeyO:'מ',KeyI:'נ',Semicolon:'פ',Period:'צ'};
function B(t,f,c){return el('button',{type:'button',class:'btn '+(c||''),text:t,onclick:f});}

/* ---------- 1 words: two floors, five windows each ---------- */
function word5(w){return w.slice(0,4)+(FIN[w[4]]||w[4]);}
var words={id:'w',name:'מילים',T:60,F:12,ask:'מסדרים את האותיות לשתי מילים. נוגעים באותיות לפי הסדר.',
 skill:function(x){return x.d.w.reduce(function(a,w,i){return a+(x.st.ok&&x.st.ok[i]?(x.st.h&&x.st.h[i]?5:8):0);},0);},
 play:function(x){var S=x.st;S.ok=S.ok||['',''];S.h=S.h||[0,0];S.c=S.c||0;var cur=[],rows=[],tiles,busy=false;
  var house=el('div',{class:'ch-hs'},[el('div',{class:'rf','aria-hidden':'true'})]),wall=el('div',{class:'wl'}),tb=el('div',{class:'ch-ts',role:'group','aria-label':'האותיות'});house.append(wall);
  x.d.w.forEach(function(w,r){var l=[],f=el('div',{class:'fl',role:'group'});for(var i=0;i<5;i++)(function(i){var b=U.win('','','button');b.onclick=function(){if(busy)return;if(S.ok[r])return;if(S.c!==r){pick(r);return;}if(i<cur.length&&!(S.h[r]&&i===0)){cur=cur.slice(0,i);U.tap();paint();}};f.append(b);l.push(b);})(i);wall.append(f);rows.push({f:f,l:l});});
  function start(){cur=S.h[S.c]?[x.d.w[S.c].l.indexOf(x.d.w[S.c].a[0])]:[];}
  function pick(r){S.c=r;start();x.save();draw();}
  function draw(){tb.textContent='';tiles=x.d.w[S.c].l.split('').map(function(c,i){var b=el('button',{type:'button',class:'ch-t',text:c,'aria-label':'האות '+c,onclick:function(){add(i);}});tb.append(b);U.pop(b,i*35);return b;});paint();}
  function paint(){rows.forEach(function(o,r){var ok=S.ok[r],t=ok?word5(ok):r===S.c?cur.map(function(i){return x.d.w[r].l[i];}).join(''):S.h[r]?x.d.w[r].a[0]:'';if(!ok&&t.length===5)t=word5(t);o.f.classList.toggle('on',r===S.c&&!ok);o.f.setAttribute('aria-label','מילה '+(r+1)+(ok?', נמצאה':''));o.l.forEach(function(w,i){w.dataset.s=ok?'a':t[i]?'b':'';w.lastChild.textContent=t[i]||'';w.setAttribute('aria-label',t[i]?'חלון '+(i+1)+', '+t[i]:'חלון '+(i+1)+', ריק');});});
   tiles.forEach(function(b,i){b.disabled=cur.indexOf(i)>=0||!!S.ok[S.c];});hb.disabled=!!S.h[S.c]||!!S.ok[S.c];db.disabled=cur.length<=(S.h[S.c]?1:0);}
  function add(i){if(busy||S.ok[S.c]||cur.indexOf(i)>=0||cur.length>4)return;cur.push(i);U.tone(420+cur.length*45,0,.07,.07);if(window.Buzz)Buzz(6);paint();var w=rows[S.c].l[cur.length-1];U.pop(w.lastChild);if(cur.length===5)check();}
  function check(){var r=S.c,s=cur.map(function(i){return x.d.w[r].l[i];}).join('');if(x.d.w[r].ok.indexOf(s)<0){busy=true;U.shake(rows[r].f);U.bad();x.say('זאת לא מילה. מנסים סדר אחר.',1);setTimeout(function(){busy=false;if(!x.on())return;start();paint();},calm?500:620);return;}
   S.ok[r]=s;x.save();rows[r].l.forEach(function(w,i){setTimeout(function(){w.dataset.s='a';U.pop(w);},calm?0:i*70);});U.good();U.spark(rows[r].f,16);var o=1-r;if(S.ok[o]){paint();x.done();return;}x.say('יפה. עכשיו הקומה השנייה.');busy=true;setTimeout(function(){busy=false;if(x.on())pick(o);},calm?200:650);}
  var hb=B('רמז, פחות 3',function(){if(S.h[S.c]||busy)return;S.h[S.c]=1;start();x.save();U.tap();paint();},'line'),db=B('מחיקה',function(){if(busy)return;if(cur.length>(S.h[S.c]?1:0)){cur.pop();U.tap();paint();}},'line');
  x.box.append(house,tb);x.act(hb,db);if(S.ok[S.c])S.c=1-S.c;start();draw();x.say('שתי קומות, שתי מילים.');tiles[0].focus({preventScroll:true});
  x.key=function(e){var k=NOR[e.key]||(/^[א-ת]$/.test(e.key)?e.key:CODE[e.code])||e.key;if(k==='Backspace'){db.click();return true;}if(k==='ArrowUp'||k==='ArrowDown'){var o=k==='ArrowUp'?0:1;if(!S.ok[o]&&!busy)pick(o);return true;}if(/^[א-ת]$/.test(k)){var l=x.d.w[S.c].l;for(var i=0;i<5;i++)if(l[i]===k&&cur.indexOf(i)<0){add(i);return true;}return true;}};
  x.end=function(){tb.textContent='';x.d.w.forEach(function(w,r){var t=word5(S.ok[r]||w.a);rows[r].f.classList.remove('on');rows[r].l.forEach(function(v,i){v.lastChild.textContent=t[i];v.disabled=true;setTimeout(function(){v.dataset.s=S.ok[r]?'a':'b';},calm?0:i*60);});});tb.hidden=true;};},
 show:function(x){x.end();var n=x.st.ok.filter(Boolean).length;return n===2?'שתי המילים אצלך.':'המילים: '+x.d.w.map(function(w,i){return word5(x.st.ok[i]||w.a);}).join(', ')+'.';}};

/* ---------- 2 map: two places ---------- */
var K=.8535507972753275,LAND=null,LB=[33.1,33.75,37.0,29.1];
function km(a,b,c,d){var r=Math.PI/180,h=Math.pow(Math.sin((c-a)*r/2),2)+Math.cos(a*r)*Math.cos(c*r)*Math.pow(Math.sin((d-b)*r/2),2);return 12742*Math.asin(Math.sqrt(h));}
function mpts(g,p){var k=Math.max(0,km(g[0],g[1],p.la,p.lo)-p.r);return k<=12?8:Math.max(0,Math.round(8*(1-(k-12)/70)));}
var map={id:'p',name:'מפה',T:45,F:8,ask:'מסמנים על המפה איפה נמצאים שני מקומות.',
 skill:function(x){return x.d.p.reduce(function(a,p,i){var g=x.st.g&&x.st.g[i];return a+(g?mpts(g,p):0);},0);},
 load:function(){if(!LAND){LAND=new Image();LAND.src=BASE+'img/map_land.webp';}},
 play:function(x){var S=x.st;S.g=S.g||[];map.load();var pin=null,mode='play',t0=0,raf=0,W=0,H=0,D=1,Z=1,X0=0,Y0=0,all=false;
  var q=el('div',{class:'ch-q'},[el('small'),el('h2')]),cv=el('canvas',{tabindex:'0',role:'application','aria-label':'מפת הארץ. לוחצים כדי לסמן. במקלדת: חצים מזיזים את הסימון, אנטר מאשר.'}),wr=el('div',{class:'ch-mp'},[cv,q]),g=cv.getContext('2d'),go=B('זה המקום',function(){guess();},'big');
  x.box.append(wr);x.act(go);
  function size(){var r=wr.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(3,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);var top=q.offsetHeight+18,h=H-top-16;Z=Math.min(h/(33.4-29.45),(W-20)/(1.95*K));X0=35.0*K-W/2/Z;Y0=33.4+top/Z+(h-Z*3.95)/2/Z;}
  function sx(lo){return(lo*K-X0)*Z;}function sy(la){return(Y0-la)*Z;}function geo(a,b){return[Y0-b/Z,(a/Z+X0)/K];}
  function draw(now){raf=0;g.setTransform(D,0,0,D,0,0);g.fillStyle='#0D1B24';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';if(LAND.complete&&LAND.naturalWidth){var a=sx(LB[0]),b=sy(LB[1]);g.drawImage(LAND,a,b,sx(LB[2])-a,sy(LB[3])-b);}
   var more=false,e=calm?1:Math.min(1,(now-t0)/750),k=1-Math.pow(1-e,3);
   if(mode!=='play'){(all?[0,1]:[S.g.length-1]).forEach(function(i){var p=x.d.p[i],s=S.g[i],bx=sx(p.lo),by=sy(p.la);if(s){var ax=sx(s[1]),ay=sy(s[0]),tx=ax+(bx-ax)*k,ty=ay+(by-ay)*k;g.lineCap='round';g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=6;ln(ax,ay,tx,ty);g.strokeStyle='#fff';g.lineWidth=2.5;ln(ax,ay,tx,ty);mark(ax,ay,'#FFC629',1);}
     if(e>=1||!s){mark(bx,by,'#FF6B4A',1.12);if(all)plate(bx,by,p.n,i);}});if(e<1)more=true;}
   else if(pin){var d=calm?1:Math.min(1,(now-pin.t)/200);mark(sx(pin.lo),sy(pin.la)-(1-d)*26,'#FFC629',1.15);if(d<1)more=true;}
   if(more)kick();}
  function ln(a,b,c,d){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();}
  // the arch of the logo as a pin
  function mark(a,b,c,s){var w=11*s,h=20*s,t=b-9*s-h;g.save();g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(a+3,b+1,8*s,3*s,0,0,7);g.fill();g.beginPath();g.moveTo(a,b);g.lineTo(a-w,b-9*s);g.lineTo(a-w,t+w-2*s);g.arc(a,t+w-2*s,w,Math.PI,0);g.lineTo(a+w,b-9*s);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=2;g.strokeStyle='#141C46';g.stroke();g.fillStyle='#141C46';g.beginPath();g.moveTo(a-w*.42,b-11*s);g.lineTo(a-w*.42,t+w);g.arc(a,t+w,w*.42,Math.PI,0);g.lineTo(a+w*.42,b-11*s);g.fill();g.restore();}
  function plate(a,b,t,i){g.save();g.font='700 15px Heebo,Arial,sans-serif';g.direction='rtl';g.textAlign='center';g.textBaseline='middle';var w=g.measureText(t).width+18,o=x.d.p[1-i],up=sy(o.la)<b-4,y=up?b+18:b-48;a=Math.max(w/2+6,Math.min(W-w/2-6,a));g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(a-w/2,y-13,w,26,5):g.rect(a-w/2,y-13,w,26);g.fill();g.fillStyle='#141C46';g.fillText(t,a,y+1);g.restore();}
  function kick(){if(!raf)raf=requestAnimationFrame(draw);}
  function place(la,lo){pin={la:Math.max(29.4,Math.min(33.45,la)),lo:Math.max(34,Math.min(36.1,lo)),t:performance.now()};S.pin=[+pin.la.toFixed(4),+pin.lo.toFixed(4)];go.disabled=false;kick();}
  var dn=null;cv.addEventListener('pointerdown',function(e){if(mode!=='play'||e.button)return;var r=cv.getBoundingClientRect();dn={x:e.clientX-r.left,y:e.clientY-r.top,m:0,p:pin};try{cv.setPointerCapture(e.pointerId);}catch(z){}});
  cv.addEventListener('pointermove',function(e){if(!dn||mode!=='play')return;var r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;if(Math.hypot(a-dn.x,b-dn.y)>8)dn.m=1;if(dn.m){var s=dn.p?[sx(dn.p.lo)+a-dn.x,sy(dn.p.la)+b-dn.y]:[a,b],q=geo(s[0],s[1]);place(q[0],q[1]);pin.t=0;}});
  cv.addEventListener('pointerup',function(e){if(!dn||mode!=='play'){dn=null;return;}if(!dn.m){var q=geo(dn.x,dn.y);place(q[0],q[1]);U.tap();}dn=null;x.save();});cv.addEventListener('pointercancel',function(){dn=null;});
  function ask(){var i=S.g.length;mode='play';pin=null;q.className='ch-q';q.firstChild.textContent='מקום '+(i+1)+' מתוך 2';q.lastChild.textContent=x.d.p[i].n;go.disabled=true;go.textContent='זה המקום';x.say('נוגעים במפה. אפשר לגרור כדי לדייק.');size();if(S.pin)place(S.pin[0],S.pin[1]);kick();}
  function guess(){if(mode!=='play'||!pin)return;S.g.push([+pin.la.toFixed(4),+pin.lo.toFixed(4)]);S.pin=null;x.save();if(S.g.length===2){x.done();return;}x.hold(true);reveal();setTimeout(function(){if(!x.on())return;x.hold(false);ask();},2300);}
  function reveal(){var i=S.g.length-1,p=x.d.p[i],s=S.g[i],n=mpts(s,p),d=Math.round(km(s[0],s[1],p.la,p.lo));mode='show';t0=performance.now();go.disabled=true;q.firstChild.textContent=(d<1?'פחות מקילומטר מהמקום':d===1?'קילומטר אחד מהמקום':d+' קילומטרים מהמקום')+', '+n+' נקודות';q.classList.add('ok');x.say(p.f);n>=6?U.good():U.tone(300,0,.3,.1);kick();}
  function step(e){var m={ArrowUp:[1,0],ArrowDown:[-1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(m&&mode==='play'){var s=(e.shiftKey?30:7)/Z,a=pin||{la:31.6,lo:34.95};place(a.la+m[0]*s,a.lo+m[1]*s/K);pin.t=0;return true;}if((e.key==='Enter'||e.key===' ')&&document.activeElement===cv){guess();return true;}}
  x.key=step;x.fit=function(){size();kick();};LAND.addEventListener('load',kick);
  x.end=function(){if(S.pin&&S.g.length<2)S.g.push(S.pin);S.pin=null;x.save();mode='show';all=true;t0=performance.now();q.hidden=true;cv.setAttribute('tabindex','-1');size();kick();};
  if(S.g.length>=2){x.done();return;}ask();cv.focus({preventScroll:true});},
 stop:function(x){if(x.st.pin&&x.st.g.length<2){x.st.g.push(x.st.pin);x.st.pin=null;}},
 show:function(x){x.end();return x.d.p.map(function(p,i){var g=x.st.g[i];return p.n+': '+(g?(Math.round(km(g[0],g[1],p.la,p.lo))||'פחות מ-1')+'\u00a0ק"מ':'לא סומן');}).join(', ')+'.';}};

/* ---------- 3 time: four events, tapped from the first to the last ---------- */
function yr(e){return(e.ab?'בערך ':'')+(e.y<0?-e.y+' לפני הספירה':e.y);}
function wrong(d,o){var n=0;for(var i=0;i<4;i++)for(var j=i+1;j<4;j++)if(d.e[o[i]].y>d.e[o[j]].y)n++;return n;}
var time={id:'e',name:'ציר הזמן',T:60,F:14,ask:'נוגעים באירועים לפי הסדר: מה קרה קודם, ומה אחריו.',
 full:function(x){var o=(x.st.o||[]).slice();if(o.length===3)for(var i=0;i<4;i++)if(o.indexOf(i)<0){o.push(i);break;}return o;},
 skill:function(x){var o=time.full(x);return o.length<4?0:Math.max(0,16-4*wrong(x.d,o));},
 play:function(x){var S=x.st;S.o=S.o||[];var rail=el('div',{class:'ch-ev'}),L=x.d.e.map(function(e,i){var b=el('button',{type:'button',onclick:function(){tap(i);}},[el('i',{class:'n'}),el('span',{text:e.t}),el('em')]);rail.append(b);U.pop(b,i*60);return b;}),go=B('זה הסדר',function(){if(S.o.length===4)x.done();},'big');
  function tap(i){var k=S.o.indexOf(i);if(k>=0){S.o=S.o.slice(0,S.o.length===4&&k===3?2:k);}else if(S.o.length<4){S.o.push(i);if(S.o.length===3)S.o=time.full(x);}U.tone(430+S.o.length*50,0,.08,.08);if(window.Buzz)Buzz(6);x.save();paint(i);}
  function paint(i){L.forEach(function(b,j){var k=S.o.indexOf(j);b.firstChild.textContent=k<0?'':k+1;b.classList.toggle('on',k>=0);b.setAttribute('aria-label',x.d.e[j].t+(k<0?'':', מקום '+(k+1)));});if(i!==undefined&&S.o.indexOf(i)>=0)U.pop(L[i].firstChild);go.disabled=S.o.length<4;x.say(['מה קרה ראשון?','מה בא אחריו?','ומה השלישי?','','אפשר לתקן בנגיעה.'][S.o.length]);}
  x.box.append(el('p',{class:'ch-lb',text:'מהמוקדם למאוחר'}),rail);x.act(go);paint();L[0].focus({preventScroll:true});
  x.key=function(e){if(/^[1-4]$/.test(e.key)){tap(+e.key-1);return true;}if(e.key==='Backspace'&&S.o.length){tap(S.o[S.o.length===4?2:S.o.length-1]);return true;}};
  x.end=function(){var o=time.full(x),tr=[0,1,2,3].sort(function(a,b){return x.d.e[a].y-x.d.e[b].y;}),was=L.map(function(b){return b.getBoundingClientRect().top;});rail.classList.add('fin');tr.forEach(function(i,k){var b=L[i],ok=o[k]===i;b.classList.remove('on');b.classList.add(ok?'ok':'no');b.disabled=true;b.lastChild.textContent=yr(x.d.e[i]);b.firstChild.textContent=k+1;rail.append(b);});
   if(!calm)L.forEach(function(b,i){var d=was[i]-b.getBoundingClientRect().top;if(d&&b.animate)b.animate([{transform:'translateY('+d+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,.8,.3,1)'});});};},
 show:function(x){var o=time.full(x),n=o.length<4?-1:wrong(x.d,o);x.end();return n<0?'הסדר לא הושלם.':n===0?'הכול במקום.':n===1?'זוג אחד התחלף.':(NM[n]||n)+' זוגות התחלפו.';}};

/* ---------- 4 candles ---------- */
var COL=['#F28C73','#7FB6EA','#8FCB9B','#B9A2E6','#F1DDAF'],CN=['אדום','כחול','ירוק','סגול','צהוב'],N=5;
function hits(p,i){var a=i/N|0,b=i%N,c=p/N|0,d=p%N;return a===c?'בשורה הזאת כבר יש נר.':b===d?'בטור הזה כבר יש נר.':Math.abs(a-c)<2&&Math.abs(b-d)<2?'נר לא נוגע בנר אחר.':'';}
var candles={id:'c',name:'נרות',T:80,F:18,ask:'מדליקים נר אחד בכל שורה, בכל טור ובכל צבע. נרות לא נוגעים זה בזה, גם לא באלכסון.',
 skill:function(x){var s=x.d.c.s,c=x.st.c||[],n=c.filter(function(i){return s[i/N|0]===i%N;}).length;return n===N?16:n*2;},
 play:function(x){var S=x.st,g=x.d.c.g;S.c=S.c||[];var bd=el('div',{class:'ch-bd',role:'group','aria-label':'לוח של חמש שורות וחמישה טורים'}),C=g.map(function(k,i){var r=i/N|0,c=i%N,b=el('button',{type:'button',tabindex:i?'-1':'0',onclick:function(){tap(i);}},[el('i')]);b.style.setProperty('--c',COL[k]);
   var cl=(r===0||g[i-N]!==k?' t':'')+(r===N-1||g[i+N]!==k?' b':'')+(c===0||g[i-1]!==k?' r':'')+(c===N-1||g[i+1]!==k?' l':'');b.className=cl;bd.append(b);return b;});
  function why(i){for(var j=0;j<S.c.length;j++){var h=hits(S.c[j],i);if(h)return[h,S.c[j]];if(g[S.c[j]]===g[i])return['בצבע הזה כבר יש נר.',S.c[j]];}return null;}
  function tap(i){var k=S.c.indexOf(i);if(k>=0){S.c.splice(k,1);U.tone(300,0,.08,.08);}else{var w=why(i);if(w){U.shake(C[w[1]].firstChild);U.bad();x.say(w[0],1);return;}S.c.push(i);U.tone(480+S.c.length*60,0,.18,.09);if(window.Buzz)Buzz(8);}x.save();paint();if(k<0)U.pop(C[i].firstChild);if(S.c.length===N)x.done();}
  function paint(){var dead='';C.forEach(function(b,i){var on=S.c.indexOf(i)>=0,no=!on&&!!why(i);b.classList.toggle('on',on);b.classList.toggle('no',no);b.setAttribute('aria-label','שורה '+((i/N|0)+1)+', טור '+(i%N+1)+', '+CN[g[i]]+(on?', נר דולק':no?', חסום':''));});
   for(var k=0;k<N;k++){if(S.c.some(function(i){return g[i]===k;}))continue;if(!C.some(function(b,i){return g[i]===k&&!b.classList.contains('no');})){dead='לצבע אחד לא נשאר מקום. מכבים נר ומנסים אחרת.';}}
   x.say(dead||(S.c.length?S.c.length+' מתוך 5 דולקים.':'נוגעים במשבצת כדי להדליק נר.'),!!dead);cl.disabled=!S.c.length;}
  var cl=B('לכבות הכול',function(){S.c=[];x.save();U.tap();paint();},'line');x.box.append(bd);x.act(cl);paint();C[0].focus({preventScroll:true});
  x.key=function(e){var i=C.indexOf(document.activeElement),m={ArrowUp:-N,ArrowDown:N,ArrowRight:-1,ArrowLeft:1}[e.key];if(i<0||!m)return;var j=i+m;if(j<0||j>=N*N||(Math.abs(m)===1&&(j/N|0)!==(i/N|0)))return true;C[i].tabIndex=-1;C[j].tabIndex=0;C[j].focus();return true;};
  x.end=function(){var s=x.d.c.s;C.forEach(function(b,i){var h=s[i/N|0]===i%N,on=S.c.indexOf(i)>=0;b.disabled=true;b.classList.remove('no');b.classList.toggle('on',h);b.classList.toggle('was',on&&!h);b.classList.toggle('new',h&&!on);if(h&&on)setTimeout(function(){U.spark(b,6);},calm?0:(i/N|0)*90);});};},
 show:function(x){x.end();var k=candles.skill(x);return k===16?'כל הנרות במקום.':k===2?'נר אחד היה במקום. זה הפתרון.':k?NM[k/2]+' נרות היו במקום. זה הפתרון.':'זה הפתרון.';}};

/* ---------- 5 memory: nine windows open for six seconds ---------- */
var LOOK=6000;
var memory={id:'m',name:'זיכרון',T:40,F:14,ask:'תשעה חלונות נפתחים לשש שניות. זוכרים מי גר איפה, ואז עונים.',LOOK:LOOK,
 skill:function(x){return(x.st.a||[]).filter(function(v,i){return v===x.d.m.q[i];}).length*4;},
 load:function(d){d.m.o.forEach(function(o){(new Image()).src=BASE+'img/'+o[0]+'.webp';});},
 play:function(x){var S=x.st,M=x.d.m;S.a=S.a||[];var busy=false,open=true,bx=el('div',{class:'ch-mm',role:'group','aria-label':'תשעה חלונות'}),V=M.o.map(function(o,i){var b=U.win('','sh','button');b.append(el('i',{class:'d'},[el('u',{class:'r'}),el('u',{class:'l'})]));b.onclick=function(){tap(i);};bx.append(b);return b;}),qb=el('div',{class:'ch-mq'});
  function put(i,s){var b=V[i],h=b.querySelector('b');b.dataset.s=s;if(!h.firstChild)h.append(el('img',{src:BASE+'img/'+M.o[i][0]+'.webp',alt:M.o[i][1]}));b.classList.remove('sh');b.setAttribute('aria-label','חלון '+(i+1)+', '+M.o[i][1]);}
  function shut(i){var b=V[i];b.classList.add('sh');b.setAttribute('aria-label','חלון '+(i+1)+', סגור');setTimeout(function(){if(b.classList.contains('sh'))b.querySelector('b').textContent='';},calm?0:300);}
  function ask(){var i=S.a.length,o=M.o[M.q[i]];qb.textContent='';qb.append(el('img',{src:BASE+'img/'+o[0]+'.webp',alt:''}),el('div',{},[el('small',{text:'שאלה '+(i+1)+' מתוך 4'}),el('h2',{text:'איפה ראיתם את '+o[1]+'?'})]));U.pop(qb);x.say('נוגעים בחלון הנכון.');}
  function tap(i){if(open||busy||!V[i].classList.contains('sh')||S.a.length>3)return;var ok=M.q[S.a.length]===i;S.a.push(i);x.save();put(i,ok?'a':'b');if(ok){U.good();U.spark(V[i],10);}else{U.bad();U.shake(V[i]);V[i].classList.add('x');}
   x.say(ok?'נכון.':'כאן '+M.o[i][1]+'.',!ok);if(S.a.length===4){x.done();return;}busy=true;x.hold(true);setTimeout(function(){if(!x.on())return;busy=false;x.hold(false);if(!ok){shut(i);V[i].classList.remove('x');}ask();},calm?700:900);}
  function close(){if(!open)return;open=false;V.forEach(function(b,i){shut(i);});U.tone(200,0,.12,.1);S.a.forEach(function(a,k){if(a===M.q[k])put(a,'a');});ask();V[0].focus({preventScroll:true});}
  x.box.append(qb,bx);x.act();
  // the clock of the round also counts the look, so stopping and coming back gives no second look
  if(x.time()<LOOK){qb.append(el('div',{},[el('small',{text:'עוד רגע הם נסגרים'}),el('h2',{text:'מי גר איפה?'})]));x.say('מסתכלים טוב.');V.forEach(function(b,i){setTimeout(function(){if(open&&x.on())put(i,'b');},calm?0:i*45);});}else{close();}
  x.tick=function(t){if(open&&t>=LOOK)close();};
  x.key=function(e){var i=V.indexOf(document.activeElement),m={ArrowUp:-3,ArrowDown:3,ArrowRight:-1,ArrowLeft:1}[e.key];if(/^[1-9]$/.test(e.key)){tap(+e.key-1);return true;}if(!m||i<0)return;var j=i+m;if(j<0||j>8||(Math.abs(m)===1&&(j/3|0)!==(i/3|0)))return true;V[j].focus();return true;};
  x.end=function(){open=false;qb.textContent='';qb.hidden=true;V.forEach(function(b,i){var k=M.q.indexOf(i),ok=k>=0&&S.a[k]===i;b.disabled=true;setTimeout(function(){put(i,ok?'a':'b');b.classList.toggle('x',k>=0&&!ok);},calm?0:i*40);});};},
 show:function(x){x.end();var n=memory.skill(x)/4;return n===4?'ארבעה חלונות מתוך ארבעה.':n===1?'חלון אחד מתוך ארבעה.':n?NM[n]+' חלונות מתוך ארבעה.':'הפעם החלונות ניצחו.';}};
window.CHR=[words,map,time,candles,memory];
})();
