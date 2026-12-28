/* "התשחץ היומי". CW = [{g:81 letters, '#' is black, first letter is top right, a:[clues across], d:[clues down]}] */
(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'},END={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
var KEY={KeyT:'א',KeyC:'ב',KeyD:'ג',KeyS:'ד',KeyV:'ה',KeyU:'ו',KeyZ:'ז',KeyJ:'ח',KeyY:'ט',KeyH:'י',KeyF:'כ',KeyK:'ל',KeyN:'מ',KeyB:'נ',KeyX:'ס',KeyG:'ע',KeyP:'פ',KeyM:'צ',KeyE:'ק',KeyR:'ר',KeyA:'ש',Comma:'ת',KeyL:'כ',KeyO:'מ',KeyI:'נ',Semicolon:'פ',Period:'צ'};
var t0=ilToday(),utc=Date.UTC(t0.y,t0.m-1,t0.d),num=Math.floor((utc-Date.UTC(2026,11,14))/864e5),N=CW.length,BACK=14;
var root=$('#cw'),box=$('#cwg'),cells=[],E,at,S,G,ago=0,cur=0,dir='a',w=null,done=false,run=null;
/* sound */
var snd=store.get('sound',false),AC=null;function tone(f,t,d,v,ty){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),q=AC.createGain(),n=AC.currentTime+t;o.type=ty||'sine';o.frequency.value=f;q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(v,n+.01);q.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(q).connect(AC.destination);o.start(n);o.stop(n+d+.05);}catch(e){}}
var sb=$('#cws');function sbtn(){sb.setAttribute('aria-pressed',snd);sb.setAttribute('aria-label',snd?'לכבות צלילים':'להפעיל צלילים');}sbtn();sb.onclick=function(){snd=!snd;store.set('sound',snd);sbtn();tone(520,0,.1,.14,'triangle');};
function dateOf(a){return new Date(utc-a*864e5);}
function dtxt(a,o){return new Intl.DateTimeFormat('he-IL',Object.assign({timeZone:'UTC'},o)).format(dateOf(a));}
function id(a){return'cw.'+(num-a);}
function pz(a){return window.CWX&&CWX[num-a]||CW[(((num-a)%N)+N)%N];}
/* entries of a grid, in reading order, with their numbers */
function entries(g){var L={a:[],d:[]},n=0;for(var i=0;i<81;i++){if(g[i]==='#')continue;var r=i/9|0,c=i%9,s=[];[['a',1,c],['d',9,r]].forEach(function(x){var st=x[1],k=x[2];if(k>0&&g[i-st]!=='#')return;var l=[],j=i,m=k;while(m<9&&g[j]!=='#'){l.push(j);j+=st;m++;}if(l.length>1)s.push([x[0],l]);});if(s.length){n++;s.forEach(function(x){L[x[0]].push({n:n,d:x[0],c:x[1]});});}}return L;}
function open(a,focus){ago=a;var p=pz(a);G=p.g;E=entries(G);['a','d'].forEach(function(d){E[d].forEach(function(e,i){e.t=p[d][i];e.i=i;});});E.all=E.a.concat(E.d);at={a:{},d:{}};E.all.forEach(function(e){e.c.forEach(function(i){at[e.d][i]=e;});});
 S=store.get(id(a),null)||{l:Array(81).join('.')+'.',h:Array(81).join('0')+'0',t:0,ck:0,rv:0,ok:0};done=!!S.ok;
 $('#cwd').textContent=a?dtxt(a,{weekday:'long',day:'numeric',month:'long'}):dtxt(0,{day:'numeric',month:'long',year:'numeric'});
 cells=[];box.replaceChildren();var no={};E.all.forEach(function(e){no[e.c[0]]=e.n;});
 for(var i=0;i<81;i++){if(G[i]==='#'){box.append(el('span',{class:'x','aria-hidden':'true'}));cells.push(null);continue;}
  var b=el('button',{type:'button',tabindex:'-1','data-i':i});if(no[i])b.append(el('i',{text:no[i],'aria-hidden':'true'}));b.append(el('b',{}));box.append(b);cells.push(b);}
 [['a','#cwa'],['d','#cwb']].forEach(function(x){$(x[1]).replaceChildren.apply($(x[1]),E[x[0]].map(function(e){e.el=el('button',{type:'button',onclick:function(){go(e);root.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});}},[el('i',{text:e.n}),el('span',{text:e.t})]);return el('li',{},[e.el]);}));});
 root.classList.toggle('done',done);$('#cwe').hidden=!done;stopFx();paint();var f=E.a.find(function(e){return !full(e);})||E.a[0];go(f,true);if(done)finishText();else clock();list();if(focus)cells[cur].focus({preventScroll:true});}
function L(i){var c=S.l[i];return c==='.'?'':c;}
function put(s,i,c){return s.slice(0,i)+c+s.slice(i+1);}
function full(e){return e.c.every(function(i){return L(i);});}
function word(e){var s=e.c.map(function(i){return G[i];}).join(''),z=s.slice(-1);return/^(קליפ|סירופ|טרמפ)$/.test(s)?s:s.slice(0,-1)+(END[z]||z);}
function save(){store.set(id(ago),S);}
function label(i){var e=at[dir][i]||at.a[i]||at.d[i];return(L(i)||'ריק')+', '+(e.d==='a'?'מאוזן':'מאונך')+' '+e.n+', '+e.t+', אות '+(e.c.indexOf(i)+1)+' מתוך '+e.c.length;}
function paint(){cells.forEach(function(b,i){if(!b)return;b.lastChild.textContent=L(i);var h=S.h[i];b.className=(h==='2'?'rv ':h==='3'?'no ':h==='1'?'ok ':'')+(w&&w.c.indexOf(i)>=0?'w ':'')+(i===cur?'cur':'');b.tabIndex=i===cur?0:-1;b.setAttribute('aria-label',label(i));});
 E.all.forEach(function(e){e.el.className=(e===w?'on ':'')+(full(e)?'f':'');});
 var q=$('#cwq');if(w){q.replaceChildren(el('small',{text:w.n+' '+(w.d==='a'?'מאוזן':'מאונך')+', '+w.c.length+' אותיות'}),el('span',{text:w.t}));}}
function go(e,first){w=e;dir=e.d;cur=e.c.find(function(i){return !L(i);});if(cur===undefined)cur=e.c[0];paint();if(!first)e.el.scrollIntoView&&wideList(e.el);}
function wideList(b){var p=b.closest('ol');if(p.scrollHeight>p.clientHeight+4)p.scrollTop=b.offsetTop-p.clientHeight/2;}
function sel(i){if(!cells[i])return;if(i===cur&&at.a[i]&&at.d[i])dir=dir==='a'?'d':'a';else if(!at[dir][i])dir=dir==='a'?'d':'a';cur=i;w=at[dir][i];paint();wideList(w.el);}
box.addEventListener('click',function(e){var b=e.target.closest('button');if(b){sel(+b.dataset.i);b.focus({preventScroll:true});if(!done&&!S.t)S.t=1;}});
function type(c){if(done)return;if(S.h[cur]==='2'){step(1);return;}S.l=put(S.l,cur,c);S.h=put(S.h,cur,'0');tone(640,0,.05,.06,'triangle');var k=cells[cur];if(!RM){k.lastChild.animate&&k.lastChild.animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:140,easing:'ease-out'});}
 if(check())return;save();var p=w.c.indexOf(cur),n=w.c.slice(p+1).find(function(i){return !L(i);});if(n===undefined)n=w.c.find(function(i){return !L(i);});if(n===undefined){nextOpen();return;}cur=n;paint();focus();}
function nextOpen(){var k=E.all.indexOf(w);for(var j=1;j<=E.all.length;j++){var e=E.all[(k+j)%E.all.length];if(!full(e)){go(e);focus();return;}}paint();if(!done)T('הלוח מלא, אבל יש אות או שתיים שלא במקום.');}
function step(d){var p=w.c.indexOf(cur)+d;if(p>=0&&p<w.c.length)cur=w.c[p];paint();focus();}
function back(){if(done)return;if(L(cur)&&S.h[cur]!=='2'){S.l=put(S.l,cur,'.');S.h=put(S.h,cur,'0');}else{var p=w.c.indexOf(cur);if(p>0){cur=w.c[p-1];if(S.h[cur]!=='2'){S.l=put(S.l,cur,'.');S.h=put(S.h,cur,'0');}}}save();paint();focus();}
function focus(){if(cells[cur]&&document.activeElement&&box.contains(document.activeElement))cells[cur].focus({preventScroll:true});}
function jump(d){var k=E.all.indexOf(w);go(E.all[(k+d+E.all.length)%E.all.length]);focus();}
$('#cwp').onclick=function(){jump(-1);};$('#cwn').onclick=function(){jump(1);};$('#cwq').onclick=function(){if(at.a[cur]&&at.d[cur])sel(cur);};
$('#cwk').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k==='del')back();else type(b.dataset.k);});
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;var a=document.activeElement,inb=box.contains(a),ot=a&&a!==document.body&&!inb&&!root.contains(a);if(ot)return;
 var c=FIN[e.key]||(/^[א-ת]$/.test(e.key)?e.key:KEY[e.code]);if(c&&!/^(Tab|Enter)$/.test(e.key)&&!done){e.preventDefault();type(c);return;}
 if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();back();return;}
 var m={ArrowRight:-1,ArrowLeft:1,ArrowUp:-9,ArrowDown:9}[e.key];if(m&&(inb||a===document.body)){e.preventDefault();var h=Math.abs(m)===1,i=cur;for(;;){var r=i/9|0;i+=m;if(i<0||i>80||(h&&(i/9|0)!==r))return;if(cells[i])break;}cur=i;var d=h?'a':'d';dir=at[d][i]?d:(at.a[i]?'a':'d');w=at[dir][i];paint();cells[cur].focus({preventScroll:true});return;}
 if(inb&&e.key===' '){e.preventDefault();sel(cur);}
 if(inb&&e.key==='Enter'){e.preventDefault();jump(1);}});
/* helps */
$('#cw1').onclick=function(){if(done)return;if(!L(cur)){T('קודם כותבים אות במשבצת.');return;}if(S.h[cur]==='2')return;S.ck++;var ok=L(cur)===G[cur];S.h=put(S.h,cur,ok?'1':'3');save();paint();tone(ok?784:220,0,.25,.12);T(ok?'האות נכונה.':'האות הזאת לא נכונה.');};
$('#cw2').onclick=function(){if(done)return;S.rv++;w.c.forEach(function(i){if(L(i)!==G[i]||S.h[i]==='3'){S.l=put(S.l,i,G[i]);S.h=put(S.h,i,'2');}});tone(523,0,.3,.1);T('המילה: '+word(w));if(check())return;save();nextOpen();};
var rs=false;$('#cwr').onclick=function(){if(!rs){rs=true;this.textContent='בטוח? לחיצה נוספת מנקה הכול';var b=this;setTimeout(function(){rs=false;b.textContent='לנקות את הלוח ולהתחיל מחדש';},4000);return;}rs=false;this.textContent='לנקות את הלוח ולהתחיל מחדש';store.set(id(ago),null);open(ago);root.scrollIntoView({behavior:RM?'auto':'smooth'});};
/* time: only while the page is in front */
function mmss(s){return(s/60|0)+':'+('0'+s%60).slice(-2);}
function clock(){clearInterval(run);$('#cwt').textContent=mmss(S.t);run=setInterval(function(){if(done||document.hidden||!S.t)return;S.t++;$('#cwt').textContent=mmss(S.t);if(S.t%5===0)save();},1000);}
/* end */
function check(){for(var i=0;i<81;i++)if(G[i]!=='#'&&L(i)!==G[i])return false;done=true;S.ok=1;S.h=S.h.replace(/[13]/g,'0');save();clearInterval(run);w=null;cur=-1;cells.forEach(function(b,i){if(b){b.lastChild.textContent=G[i];b.className=S.h[i]==='2'?'rv':'';}});
 if(ago===0){var s=store.get('cw.stats',{n:0,run:0,last:null});if(s.last!==num){s.run=s.last===num-1?s.run+1:1;s.last=num;s.n++;store.set('cw.stats',s);}}saveDay();
 [523,659,784,1047,1319].forEach(function(f,i){tone(f,.12*i,.7,.11);});
 if(!RM)cells.forEach(function(b,i){if(!b)return;var r=i/9|0,c=i%9;b.animate&&b.animate([{backgroundColor:'#FBF7EE',transform:'none'},{backgroundColor:'#E9BE5C',transform:'translateY(-5px)',offset:.4},{backgroundColor:'#F8E9C2',transform:'none'}],{duration:620,delay:(r+c)*55,easing:'ease-out',fill:'none'});});
 setTimeout(function(){root.classList.add('done');$('#cwe').hidden=false;finishText();$('#cwv').focus({preventScroll:true});confetti();list();},RM?0:1250);return true;}
function cwScore(){return Math.max(1,10-(S.ck||0)-2*(S.rv||0));}
function saveDay(){var n=num-6-ago;if(window.DAY&&n>0){var r={s:cwScore(),t:S.t};if(ago)r.pr=1;DAY.save('crossword',n,r);}}
function finishText(){saveDay();var de=$('#cwde');if(de)de.replaceChildren(dayEnd('crossword'));clearInterval(run);w=null;cur=-1;cells.forEach(function(b,i){if(b){b.className=S.h[i]==='2'?'rv':'';}});E.all.forEach(function(e){e.el.className='f';e.el.lastChild.textContent=e.t+': '+word(e);});$('#cwa').scrollTop=$('#cwb').scrollTop=0;
 $('#cwt').textContent=mmss(S.t);$('#cwv').textContent=!S.rv&&!S.ck?'פתרתם לבד, עד האות האחרונה':'התשחץ פתור';var s=store.get('cw.stats',{run:0});
 $('#cwx').textContent='זמן: '+mmss(S.t)+'. '+(S.rv||S.ck?'עזרות: '+[S.ck?(S.ck===1?'בדיקה אחת':S.ck+' בדיקות'):'',S.rv?(S.rv===1?'מילה אחת שהתגלתה':S.rv+' מילים שהתגלו'):''].filter(Boolean).join(' ו')+'. ':'')+(ago===0?(s.run>1?s.run+' ימים ברצף. ':'')+'מחר יהיה כאן תשחץ חדש.':'');}
$('#cwsh').onclick=function(){var k=cwScore(),d=num-6-ago,p=[],i;for(i=0;i<81;i+=9)p.push(G.slice(i,i+9).split('').map(function(c){return c==='#'?'0':'1';}));Share.open({title:'התשחץ היומי',day:d>0?d:0,big:mmss(S.t),line:k+' מתוך 10'+(S.rv||S.ck?'':', בלי עזרה'),pic:Share.PIC.crossword,rows:p,shape:'sq',dots:'●●●●●●●●●●○○○○○○○○○○'.slice(10-k,20-k),cta:'מי פותר מהר יותר?'});};
$('#cwpr').onclick=function(){for(var a=1;a<=BACK;a++){var s=store.get(id(a),null);if(!s||!s.ok){open(a);root.scrollIntoView({behavior:RM?'auto':'smooth'});return;}}$('#cwo').scrollIntoView({behavior:RM?'auto':'smooth'});};
function list(){var o=[];for(var a=0;a<=BACK;a++)(function(a){var s=store.get(id(a),null),n=s&&s.l?s.l.replace(/\./g,'').length:0;o.push(el('button',{type:'button','aria-pressed':a===ago,onclick:function(){open(a);root.scrollIntoView({behavior:RM?'auto':'smooth'});}},[el('b',{text:a===0?'היום':a===1?'אתמול':dtxt(a,{weekday:'long'})}),el('span',{text:dtxt(a,{day:'numeric',month:'numeric'})}),el('small',{text:s&&s.ok?'נפתר ב-'+mmss(s.t):n?'באמצע':'מחכה לכם'})]));})(a);$('#cwol').replaceChildren.apply($('#cwol'),o);}
/* gold leaf falling over the board */
var fxr=0;function stopFx(){cancelAnimationFrame(fxr);var c=$('#cwf');c.width=c.width;}
function confetti(){if(RM)return;var c=$('#cwf'),r=c.getBoundingClientRect(),D=Math.min(2,devicePixelRatio||1),g=c.getContext('2d'),q=[],s=performance.now();c.width=r.width*D;c.height=r.height*D;for(var i=0;i<90;i++)q.push({x:Math.random()*r.width,y:-20-Math.random()*r.height*.7,v:70+Math.random()*110,a:Math.random()*6.3,w:2+Math.random()*4,s:5+Math.random()*8,d:Math.random()*6.3,c:['#F7E3A6','#E3B255','#B9832B','#FFF7DF'][i%4]});
 (function f(n){var t=(n-s)/1000;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,r.width,r.height);if(t>5.5)return;g.globalAlpha=Math.min(1,(5.5-t)/1.5);q.forEach(function(p){var y=p.y+p.v*t,x=p.x+Math.sin(t*1.7+p.d)*22;g.save();g.translate(x,y);g.rotate(p.a+t);g.scale(1,Math.cos(t*p.w+p.d));g.fillStyle=p.c;g.beginPath();g.moveTo(0,-p.s/2);g.quadraticCurveTo(p.s*.7,0,0,p.s/2);g.quadraticCurveTo(-p.s*.7,0,0,-p.s/2);g.fill();g.restore();});fxr=requestAnimationFrame(f);})(s);}
/* phone: the keyboard stands at the bottom only while the board is on screen */
if(window.IntersectionObserver)new IntersectionObserver(function(x){document.body.classList.toggle('cw-in',x[0].isIntersecting);},{threshold:.55}).observe(box);else document.body.classList.add('cw-in');
addEventListener('pagehide',save);
open(0);
window.CWT={state:function(){return{l:S.l,g:G,t:S.t,done:done,ago:ago,cur:cur,dir:dir,w:w&&w.t,ck:S.ck,rv:S.rv};},entries:function(){return E.all.map(function(e){return{n:e.n,d:e.d,c:e.c,t:e.t,w:word(e)};});}};
})();
