/* class timer and noise signal. The time is counted from the clock, so a slow computer does not change it */
(function(){'use strict';
var R=$('#tt'),D=$('#ttd'),W=$('#ttw'),BAR=$('#ttb'),K=$('#ttk'),SIG=$('#tts'),LIM=99*60,MIN=[1,2,3,5,10,15,20,30,45];
var S=Object.assign({total:300,left:300000,end:0,run:false,sig:1,msg:'',done:0},TC.get('timer',{})||{}),q=new URLSearchParams(location.search),low=false;
var LINES=['','לסיים את המשימה','עבודה בזוגות','עבודה עצמית','קריאה שקטה','לסדר את הכיתה','עוד מעט יוצאים'];
if(+q.get('d')>0){S.total=Math.min(LIM,Math.round(+q.get('d')*60));S.left=S.total*1000;S.run=false;S.end=0;S.done=0;}else if(S.run&&S.end<=Date.now()){S.run=false;S.left=S.total*1000;S.done=0;}else if(!S.run&&S.left<=0)S.left=S.total*1000;
if(/^[0-2]$/.test(q.get('s')||''))S.sig=+q.get('s');
if(q.get('d')||q.get('s'))history.replaceState(null,'',location.pathname);/* a reload keeps the time that runs */
function save(){TC.set('timer',S);}
function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function left(){return S.run?S.end-Date.now():S.left;}
var go=TC.b('להתחיל',start,'y big',{id:'ttgo'});
function paint(){var ms=left(),s=Math.max(0,Math.ceil(ms/1000));
 if(S.run&&ms<=0){S.run=false;S.left=0;S.done=S.end;save();TC.bell();TC.wake(false);$('#ttsay').textContent='הזמן נגמר';}
 var end=!S.run&&S.left<=0,t=end?'הזמן נגמר':fmt(s);if(D.textContent!==t)D.textContent=t;D.classList.toggle('w',end);R.classList.toggle('end',end);R.classList.toggle('low',!end&&s<=60&&S.total>60&&(S.run||S.left<S.total*1000));
 BAR.style.transform='scaleX('+(S.total?Math.min(1,Math.max(0,ms/1000/S.total)):0)+')';
 W.textContent=end&&S.done?'עבר מאז '+fmt(Math.max(0,Math.floor((Date.now()-S.done)/1000))):S.msg||'';
 go.textContent=S.run?'לעצור':end?'שוב '+fmt(S.total):S.left<S.total*1000?'להמשיך':'להתחיל';
 var ti=(S.run?t+' | ':'')+'שעון לכיתה';if(document.title!==ti)document.title=ti;R.classList.toggle('run',S.run);}
function start(){if(S.run){S.left=Math.max(0,left());S.run=false;TC.wake(false);}else{if(S.left<=0)S.left=S.total*1000;S.end=Date.now()+S.left;S.run=true;S.done=0;$('#ttsay').textContent='השעון התחיל';TC.tone(660,.25,0,.12);TC.wake(true);}save();paint();}
function set(sec){S.run=false;S.total=Math.max(60,Math.min(LIM,sec));S.left=S.total*1000;S.done=0;TC.wake(false);save();mins();paint();}
/* a minute more or less, also while it runs */
function add(m){if(!S.run&&S.left===S.total*1000)return set(S.total+m*60);var l=left()+m*6e4;if(l<1000||l>LIM*1000)return;if(S.run)S.end+=m*6e4;else S.left=l;S.total=Math.max(S.total,Math.ceil(l/1000));S.done=0;save();mins();paint();}
function again(){S.run=false;S.left=S.total*1000;S.done=0;TC.wake(false);save();paint();}
/* the signal: three bands, the chosen one opens */
var SG=[['שקט','עובדים לבד, בלי לדבר'],['לחישות','רק עם מי שיושב לידנו'],['מדברים','בקול רגיל, בתוך הקבוצה']];
function sig(i,q){S.sig=i;$$('button',SIG).forEach(function(b,j){b.setAttribute('aria-pressed',String(i===j));});save();if(!q)TC.tone([392,523,659][i],.5,0,.2);}
SG.forEach(function(x,i){SIG.append(el('button',{type:'button',class:'s'+i,onclick:function(){sig(i);}},[el('b',{text:x[0]}),el('span',{text:x[1]})]));});
var mb=el('div',{class:'tc-ch',role:'group','aria-label':'כמה דקות'});MIN.forEach(function(m){mb.append(el('button',{type:'button','data-m':m,'aria-label':m===1?'דקה אחת':m+' דקות',text:String(m),onclick:function(){set(m*60);}}));});
function mins(){$$('button',mb).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.m*60===S.total));});}
var ms=el('select',{class:'tc-i',id:'ttm','aria-label':'מה כתוב מעל השעון',onchange:function(){if(ms.value==='own'){var t=S.msg;own.hidden=false;own.value=LINES.indexOf(t)<0?t:'';own.focus();}else{own.hidden=true;S.msg=ms.value;save();paint();}}},LINES.map(function(l){return el('option',{value:l,text:l||'בלי כיתוב'});}).concat([el('option',{value:'own',text:'לכתוב משהו אחר'})]));
var own=el('input',{class:'tc-i',maxlength:'40',autocomplete:'off','aria-label':'הכיתוב שלך',placeholder:'למשל: עמוד 42, תרגיל 3',hidden:'',oninput:function(){S.msg=own.value;save();paint();}});
if(LINES.indexOf(S.msg)>=0)ms.value=S.msg;else{ms.value='own';own.hidden=false;own.value=S.msg;}
K.append(el('div',{class:'tt-r'},[go,TC.b('מההתחלה',again),TC.b('פחות דקה',function(){add(-1);}),TC.b('עוד דקה',function(){add(1);}),TC.full(R),TC.sndBtn()]),
 el('div',{class:'tt-r2'},[el('div',{},[el('span',{class:'tc-l',text:'כמה דקות'}),mb]),el('div',{class:'tt-m2'},[el('label',{class:'tc-l',for:'ttm',text:'מה כתוב מעל השעון'}),el('div',{class:'tt-ms'},[ms,own])])]));
document.addEventListener('keydown',function(e){if(TC.typing(e))return;var k=e.key,b=e.target.closest&&e.target.closest('button,a');if(k===' '||k==='Enter'){if(b)return;e.preventDefault();start();}else if(/^[123]$/.test(k))sig(k-1);else if(k==='ArrowUp'||k==='ArrowDown'){if(!R.contains(e.target)&&!document.fullscreenElement)return;e.preventDefault();add(k==='ArrowUp'?1:-1);}else if(/^(f|כ)$/i.test(k))TC.toggleFull(R);});
/* full screen: the buttons rest when nobody moves */
var idle=0;function wake(){R.classList.remove('idle');clearTimeout(idle);idle=setTimeout(function(){if(document.fullscreenElement&&S.run&&!K.contains(document.activeElement))R.classList.add('idle');},4000);}
['pointermove','pointerdown','keydown'].forEach(function(n){document.addEventListener(n,wake);});document.addEventListener('fullscreenchange',function(){if(document.activeElement&&K.contains(document.activeElement))document.activeElement.blur();wake();});
document.addEventListener('visibilitychange',function(){if(!document.hidden){if(S.run)TC.wake(true);paint();}});
sig(S.sig,1);mins();paint();setInterval(paint,200);if(S.run)TC.wake(true);
})();
