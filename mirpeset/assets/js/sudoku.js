// "סודוקו יומי": three boards a day for everybody and free boards. boards are made by sudoku-gen.js, in a worker
(function(){'use strict';
var G='sudoku',root=$('#dc'),box=$('#dsb'),pad=$('#dsk'),foot=$('#dsf'),end=$('#dse'),NM={e:'קל',m:'בינוני',h:'קשה'},PT={e:6,m:8,h:10},today=DAY.now(),A,cur=40,lv,B=null,notes=false,undo=[],cells=[],run=0,hold=false,wk=null,job=0,wait={},ask=false;
/* ---- making a board ---- */
function local(seed,l){return new Promise(function(ok){function go(){ok(SUD.make(seed,l));}if(window.SUD)return go();var e=el('script',{src:BASE+'assets/js/sudoku-gen.js'});e.onload=go;document.head.append(e);});}
function make(seed,l){if(wk===null){try{wk=new Worker(BASE+'assets/js/sudoku-gen.js');wk.onmessage=function(e){var w=wait[e.data[0]];delete wait[e.data[0]];if(w)w[0](e.data[1]);};wk.onerror=function(){wk=false;for(var k in wait){local(wait[k][1],wait[k][2]).then(wait[k][0]);delete wait[k];}};}catch(e){wk=false;}}
 if(!wk)return local(seed,l);return new Promise(function(ok){var id=++job;wait[id]=[ok,seed,l];wk.postMessage([id,seed,l]);});}
/* ---- saved: {n, L:{e,m,h}, f:{lv,...}} board: {p given, s answer, g digits, k notes, t seconds, d done} ---- */
function load(){var o=store.get('sudoku.s',null);today=DAY.now();A=o&&o.L?o:{L:{}};if(A.n!==today){A.n=today;A.L={};}if(!NM[A.v]&&A.v!=='f')A.v='e';}
function save(){A.t=Date.now();store.set('sudoku.s',A);}
function fresh(x){return{p:x.p.join(''),s:x.s.join(''),g:x.p.join(''),k:new Array(81).fill(0),t:0,d:0};}
function show(l){clearInterval(run);lv=l;A.v=l;B=null;undo=[];ask=false;root.classList.remove('fin');end.textContent='';box.classList.add('wait');tabs();head();var n=today,got=l==='f'?A.f:A.L[l];
 (got?Promise.resolve(got):l==='f'?free('e'):make(n*4+'emh'.indexOf(l),l).then(function(x){return A.L[l]=fresh(x);})).then(function(b){if(lv!==l||n!==today)return;B=b;save();box.classList.remove('wait');cur=B.g.indexOf('0');if(cur<0)cur=40;build();if(B.d)result(true);else clock();});}
function free(l){return make((Date.now()%1e9|0)^(Math.random()*1e6|0),l).then(function(x){var b=fresh(x);b.v=l;A.f=b;return b;});}
function tabs(){var t=$('#dsl');t.replaceChildren.apply(t,[['e','קל'],['m','בינוני'],['h','קשה'],['f','חופשי']].map(function(x){var d=x[0]!=='f'&&A.L[x[0]]&&A.L[x[0]].d;return el('button',{type:'button','aria-pressed':String(lv===x[0]),onclick:function(){if(lv!==x[0]){keep();show(x[0]);}}},[x[1],d?el('i',{'aria-hidden':'true'}):'',d?el('span',{class:'sr',text:', נפתר'}):'']);}));}
function head(){$('#dsn').textContent=lv==='f'?'לוח חופשי':'לוח '+NM[lv];$('#dsd').textContent=lv==='f'?'כמה שרוצים. לא נכנס לנקודות של היום.':'יום '+today+', '+DAY.long(today);}
/* ---- drawing ---- */
function build(){box.textContent='';cells=[];for(var i=0;i<81;i++){var c=i%9,r=i/9|0,b=el('button',{type:'button',tabindex:'-1','data-i':i,class:(c%3===2&&c<8?'br ':'')+(r%3===2&&r<8?'bd':'')});b._c=b.className;box.append(b);cells.push(b);}pads();paint();}
function pads(){if(pad.children.length)return;for(var d=1;d<=9;d++)(function(d){pad.append(el('button',{type:'button','data-d':d,onclick:function(){put(d);}},[String(d),el('small')]));})(d);}
function line(){if(lv!=='f'){foot.replaceChildren('');return;}foot.replaceChildren(el('div',{class:'chips',role:'group','aria-label':'לוח חדש'},['e','m','h'].map(function(l){return el('button',{type:'button',class:'chip',text:'חדש, '+NM[l],onclick:function(){if(B&&!B.d&&B.g!==B.p&&ask!==l){ask=l;T('יש לוח באמצע. לחיצה נוספת תחליף אותו.');return;}ask=false;box.classList.add('wait');B=null;end.textContent='';root.classList.remove('fin');free(l).then(function(){show('f');});}});})));}
function paint(){if(!B)return;var v=B.g[cur],pc=peers(cur),n=new Array(10).fill(0),mk=!!A.mk;for(var i=0;i<81;i++){var b=cells[i],x=B.g[i],giv=B.p[i]!=='0',bad=mk&&x!=='0'&&!giv&&x!==B.s[i];n[+x]++;b.className=b._c+(giv?'':' u')+(i===cur?' cur':v!=='0'&&x===v?' sm':pc[i]?' pe':'')+(bad?' bad':'');b.tabIndex=i===cur?0:-1;
  if(x!=='0')b.textContent=x;else if(B.k[i]){var q=el('span',{class:'nt','aria-hidden':'true'});for(var d=1;d<10;d++)q.append(el('i',{class:String(d)===v?'h':'',text:B.k[i]>>d&1?d:''}));b.replaceChildren(q);}else b.textContent='';
  b.setAttribute('aria-label','שורה '+((i/9|0)+1)+', טור '+(i%9+1)+', '+(x==='0'?'ריק':x)+(giv?', נתון':'')+(bad?', טעות':''));}
 $$('button',pad).forEach(function(b){var d=+b.dataset.d,l=9-n[d];b.lastChild.textContent=l>0?l:'';b.classList.toggle('z',l<=0);b.setAttribute('aria-label',(notes?'הערה ':'')+d+', '+(l>0?'חסרות '+l:'הושלם'));});pad.classList.toggle('nm',notes);
 $('#ds1').disabled=!undo.length;$('#ds3').setAttribute('aria-pressed',String(notes));$('#ds4').setAttribute('aria-pressed',String(mk));line();}
function peers(i){var o={},r=i/9|0,c=i%9,b=(r/3|0)*3+(c/3|0);for(var j=0;j<81;j++){var R=j/9|0,C=j%9;if(R===r||C===c||(R/3|0)*3+(C/3|0)===b)o[j]=1;}return o;}
/* ---- playing ---- */
function set(l){var h=[];l.forEach(function(x){h.push([x[0],B.g[x[0]],B.k[x[0]]]);B.g=B.g.slice(0,x[0])+x[1]+B.g.slice(x[0]+1);B.k[x[0]]=x[2];});undo.push(h);if(undo.length>300)undo.shift();}
function put(d){if(!B||B.d)return;if(B.p[cur]!=='0'){DC.knock(0,260,.3);return;}if(!B.t)B.t=1;
 if(notes){if(B.g[cur]!=='0')return;set([[cur,'0',B.k[cur]^1<<d]]);DC.tone(700,0,.04,.04,'triangle');paint();save();return;}
 var x=String(d);if(B.g[cur]===x){set([[cur,'0',0]]);paint();save();return;}var ch=[[cur,x,0]],p=peers(cur);for(var i in p)if(+i!==cur&&B.k[i]>>d&1)ch.push([+i,B.g[i],B.k[i]&~(1<<d)]);set(ch);DC.tone(440+d*36,0,.09,.07,'triangle');DC.knock(0,900,.18);paint();save();
 var b=cells[cur];if(!DC.calm&&b.animate)b.animate([{fontSize:'calc(var(--s)*.84)'},{fontSize:'calc(var(--s)*.58)'}],{duration:150,easing:'ease-out'});
 if(B.g===B.s)return win();units(cur);if(B.g.indexOf('0')<0){var k=0;for(i=0;i<81;i++)if(B.g[i]!==B.s[i])k++;T('הלוח מלא, אבל '+(k===1?'ספרה אחת לא':k+' ספרות לא')+' במקום.');}}
// a finished row, column or box shines for a moment
function units(i){if(DC.calm)return;var r=i/9|0,c=i%9,U=[[],[],[]];for(var j=0;j<81;j++){var R=j/9|0,C=j%9;if(R===r)U[0].push(j);if(C===c)U[1].push(j);if((R/3|0)===(r/3|0)&&(C/3|0)===(c/3|0))U[2].push(j);}var hit=false;U.forEach(function(u){if(u.every(function(j){return B.g[j]===B.s[j];})){hit=true;u.forEach(function(j,k){cells[j].animate([{},{backgroundColor:'#F6CF72',offset:.35},{}],{duration:520,delay:k*28});});}});if(hit)DC.chord([659,880],.08,.07);}
function wipe(){if(!B||B.d||B.p[cur]!=='0'||(B.g[cur]==='0'&&!B.k[cur]))return;set([[cur,'0',0]]);DC.tone(260,0,.06,.05,'triangle');paint();save();}
function back(){if(!B||B.d||!undo.length)return;var h=undo.pop();h.forEach(function(x){B.g=B.g.slice(0,x[0])+x[1]+B.g.slice(x[0]+1);B.k[x[0]]=x[2];});cur=h[0][0];DC.tone(330,0,.06,.05,'triangle');paint();save();}
box.addEventListener('pointerdown',function(e){var b=e.target.closest('button');if(!b||!B||B.d)return;cur=+b.dataset.i;if(!B.t)B.t=1;paint();});box.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&B&&!B.d){cur=+b.dataset.i;paint();cells[cur].focus({preventScroll:true});}});
$('#ds1').onclick=back;$('#ds2').onclick=wipe;function flipNotes(){notes=!notes;paint();}$('#ds3').onclick=flipNotes;$('#ds4').onclick=function(){A.mk=!A.mk;save();paint();T(A.mk?'ספרות שגויות יסומנו באדום.':'בלי סימון טעויות.');};
document.addEventListener('keydown',function(e){if(!B||B.d||document.querySelector('dialog[open]'))return;var a=document.activeElement;if(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))return;if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();back();return;}if(e.ctrlKey||e.metaKey||e.altKey)return;
 var m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];if(m){var r=cur/9|0,n=cur+m;if(n<0||n>80||(Math.abs(m)===1&&(n/9|0)!==r))return;e.preventDefault();cur=n;paint();cells[cur].focus({preventScroll:true});return;}
 if(/^[1-9]$/.test(e.key)){e.preventDefault();put(+e.key);}else if(/^(Backspace|Delete|0)$/.test(e.key)){e.preventDefault();wipe();}else if(e.code==='KeyN'){e.preventDefault();flipNotes();}});
/* ---- time: only while the board is in front ---- */
function mmss(s){var h=s/3600|0,m=(s/60|0)%60;return(h?h+':'+('0'+m).slice(-2):m)+':'+('0'+s%60).slice(-2);}
function clock(){clearInterval(run);$('#dst').textContent=mmss(B.t);run=setInterval(function(){if(!B||B.d||document.hidden||hold||!B.t)return;B.t++;$('#dst').textContent=mmss(B.t);if(B.t%5===0)save();},1000);}
function keep(){if(B)save();}Shell.on('pause',function(){hold=true;keep();});Shell.on('resume',function(){hold=false;});addEventListener('pagehide',keep);
/* ---- the end ---- */
function win(){B.d=1;clearInterval(run);undo=[];var d=today;if(lv!=='f'){var L=A.L,m='emh'.split('').map(function(l){return L[l]&&L[l].d?1:0;}),s=Math.max.apply(null,'emh'.split('').map(function(l,i){return m[i]?PT[l]:0;}));DAY.save(G,d,{s:s,m:m.join(''),t:B.t,up:1});}save();tabs();DC.chord([523,659,784,1047,1319],.11,.11);
 cells.forEach(function(b,i){b.className=b._c+(B.p[i]==='0'?' u':'');if(!DC.calm&&b.animate)b.animate([{transform:'none'},{transform:'translateY(-6px)',backgroundColor:'#F2C35C',offset:.4},{transform:'none'}],{duration:640,delay:((i/9|0)+i%9)*55,easing:'ease-out'});});DC.sparks(box,60);var l=lv;DC.wait(1650).then(function(){if(lv===l&&B&&B.d)result(false);});}
function result(old){cells.forEach(function(b,i){b.className=b._c+(B.p[i]==='0'?' u':'');b.textContent=B.s[i];b.tabIndex=-1;});$('#dst').textContent=mmss(B.t);root.classList.add('fin');end.textContent='';
 var f=lv==='f',rec=DAY.rec(G,today)||{s:0,m:'000'},nx=['e','m','h'].filter(function(l){return!(A.L[l]&&A.L[l].d);})[0],e;
 if(f){e=el('div',{class:'dc-e'},[el('p',{class:'dc-k',text:'לוח חופשי, '+NM[B.v]}),el('h2',{tabindex:'-1',text:'פתור'}),el('p',{class:'dc-ln',text:'זמן: '+mmss(B.t)+'.'}),el('div',{class:'btns'},['e','m','h'].map(function(l){return el('button',{type:'button',class:l===B.v?'btn':'btn night',text:'חדש, '+NM[l],onclick:function(){free(l).then(function(){show('f');});}});})),dayEnd(G)]);}
 else e=DC.end({g:G,n:today,rec:rec,kick:'לוח '+NM[lv]+', יום '+today,title:'פתור',line:'זמן: '+mmss(B.t)+'. '+(nx?'התוצאה של היום בינתיים: '+rec.s+' מתוך 10.':'כל שלושת הלוחות של היום פתורים.'),btns:nx?[el('button',{type:'button',class:'btn night',text:'ללוח '+NM[nx],onclick:function(){show(nx);scrollTo({top:0});}})]:[],share:function(){var c=rec.m.split('1').length-1;return{big:mmss(B.t),line:'לוח '+NM[lv]+(c>1?', '+(c===3?'שלושת הלוחות פתורים':'שני לוחות פתורים'):''),rows:[rec.m.split('')],dots:'קל '+dt(0)+' בינוני '+dt(1)+' קשה '+dt(2)};function dt(i){return rec.m[i]==='1'?'●':'○';}}});
 end.append(e);if(!old){$('h2',e).focus({preventScroll:true});e.scrollIntoView({behavior:DC.calm?'auto':'smooth',block:'nearest'});}}
load();show(A.v);DC.challenge(G,function(){});DAY.watch(function(){keep();if(B&&!B.d&&lv!=='f'&&B.g!==B.p){T('התחיל יום חדש. לוחות חדשים מחכים.');var b=B,k=lv;load();A.L={};B=b;save();show(k);}else{load();show(A.v);}});
window.DST={state:function(){return{lv:lv,b:B,n:today,cur:cur,notes:notes,undo:undo.length};},peers:peers};
})();
