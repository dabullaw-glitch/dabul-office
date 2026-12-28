// family league: everything is kept in this browser only
(function(){'use strict';
var box=$('#fam'),L=LEAGUE,GM=['dor','map','timeline','crossword'],w=L.week(DAY.now()),SH={dor:'דור מול דור',map:'איפה זה',timeline:'מה קדם',crossword:'התשחץ'};
function id(f){var i=1;while(f.members.some(function(m){return m.id==='p'+i;})||f.log.some(function(x){return x.p==='p'+i;}))i++;return'p'+i;}
function field(lab,i,o){var n=el('input',Object.assign({class:'in',id:i,maxlength:'14',autocomplete:'off'},o||{}));return el('div',{class:'da-fd'},[el('label',{for:i,text:lab}),n]);}
function draw(){box.textContent='';var f=L.get();$('#fam-more').hidden=!f;if(!f)create();else table(f);}
/* ---- open a family ---- */
function create(){var fm=el('form',{class:'da-box',novalidate:''}),g=el('div',{class:'da-gr'}),c=0;function more(foc){if(c>=8)return;c++;var x=field('שחקן '+c,'fm'+c);g.append(x);if(foc)$('input',x).focus();if(c>=8)b.hidden=true;}
 var b=el('button',{type:'button',class:'btn line',text:'עוד שם',onclick:function(){more(true);}}),e=el('p',{class:'da-er',role:'alert'});
 fm.append(el('h2',{text:'פותחים משפחה'}),el('p',{class:'da-how',text:'שם למשפחה ושמות של מי שמשחקים. השמות נשמרים רק בטלפון הזה.'}),field('שם המשפחה או הקבוצה','fmn',{maxlength:'20'}),g,b,e,el('div',{class:'btns da-go'},[el('button',{type:'submit',class:'btn big',text:'לפתוח'})]));more();more();more();
 fm.addEventListener('submit',function(v){v.preventDefault();var n=L.clean($('#fmn').value,20),m=[];$$('input',g).forEach(function(i){var x=L.clean(i.value);if(x)m.push(x);});
  if(!n){e.textContent='חסר שם למשפחה.';$('#fmn').focus();return;}if(m.length<2){e.textContent='צריך לפחות שני שמות.';$$('input',g)[m.length].focus();return;}if(new Set(m).size!==m.length){e.textContent='יש שני שמות זהים. כדאי לשנות אחד.';return;}
  if(!L.put({name:n,members:m.map(function(x,i){return{id:'p'+(i+1),n:x};}),log:[]})){e.textContent='הדפדפן לא נותן לשמור. במצב גלישה פרטית זה לא יעבוד.';return;}draw();$('h2',box).setAttribute('tabindex','-1');$('h2',box).focus();});
 box.append(fm);}
/* ---- the week ---- */
function table(f){var now=L.week(DAY.now()),t=L.table(w),any=t.some(function(r){return r.t;}),top=any?t.filter(function(r){return r.t===t[0].t;}):[];
 var nav=el('div',{class:'fa-wk'},[el('button',{type:'button',class:'btn line',text:'שבוע קודם',disabled:w<=0?'':null,onclick:function(){w-=7;draw();}}),el('p',{},[el('b',{text:w===now?'השבוע':w===now-7?'שבוע שעבר':'שבוע'}),el('span')]),el('button',{type:'button',class:'btn line',text:'שבוע הבא',disabled:w>=now?'':null,onclick:function(){w+=7;draw();}})]);
 $('span',nav).textContent='מ-'+DAY.short(w)+' עד '+DAY.short(w+6);
 var hr=el('tr',{},[el('th',{scope:'col',text:'שם'})]);GM.forEach(function(g){hr.append(el('th',{scope:'col',class:'gm',text:SH[g]}));});hr.append(el('th',{scope:'col',text:'סך הכול'}));
 var tb=el('tbody');t.forEach(function(r){var x=el('tr',{class:any&&r.t===t[0].t?'lead':''},[el('th',{scope:'row',text:r.n})]);GM.forEach(function(g){x.append(el('td',{class:'gm',text:g in r.g?r.g[g]:''}));});x.append(el('td',{class:'tt',text:r.t}));tb.append(x);});
 box.append(el('div',{class:'da-box fa-t'},[el('h2',{text:f.name}),nav,el('table',{},[el('caption',{class:'sr',text:'טבלת הנקודות של השבוע'}),el('thead',{},[hr]),tb]),el('p',{class:'fa-s',text:!any?'עוד אין נקודות בשבוע הזה. משחקים, ובסוף המשחק בוחרים שם.':(w===now?'בראש כרגע: ':'ניצחון בשבוע הזה: ')+top.map(function(r){return r.n;}).join(' ו')+', '+t[0].t+' נקודות.'}),el('div',{class:'btns'},[el('a',{class:'btn',href:BASE+'games/dor/',text:'לשחק עכשיו'}),any?el('button',{type:'button',class:'btn line',text:'לשתף את הטבלה',onclick:function(){shareText('הליגה של '+f.name+', '+$('.fa-wk span',box).textContent+'\n'+t.map(function(r,i){return(i+1)+'. '+r.n+': '+r.t;}).join('\n'),new URL(BASE+'family/',location.href.split('#')[0]).href);}}):''])]));
 add(f);people(f);}
/* ---- a result from another phone, or from a game without automatic points ---- */
function sel(i,l,a){var s=el('select',{class:'in',id:i});a.forEach(function(o){s.append(el('option',{value:o[0],text:o[1]}));});return el('div',{class:'da-fd'},[el('label',{for:i,text:l}),s]);}
function add(f){var n=DAY.now(),d=[],b=$('#fam-add');b.textContent='';for(var i=0;i<7&&n-i>0;i++)d.push([n-i,i===0?'היום':i===1?'אתמול':DAY.long(n-i)]);
 var e=el('p',{class:'da-er',role:'status'}),fm=el('form',{class:'da-box'},[el('div',{class:'da-gr'},[sel('ap','מי שיחק?',f.members.map(function(m){return[m.id,m.n];})),sel('ag','איזה משחק?',GM.map(function(g){return[g,DAY.NAMES[g]];})),sel('ad','מתי?',d),sel('as','כמה נקודות?',[10,9,8,7,6,5,4,3,2,1,0].map(function(x){return[x,x+' מתוך 10'];}))]),e,el('div',{class:'btns'},[el('button',{type:'submit',class:'btn ink',text:'לרשום בטבלה'})])]);
 fm.addEventListener('submit',function(v){v.preventDefault();var p=$('#ap').value,g=$('#ag').value,dd=+$('#ad').value;if(L.has(dd,g,p)){e.textContent='למשחק הזה כבר רשומה תוצאה באותו יום.';return;}L.add(dd,g,p,+$('#as').value);w=L.week(dd);draw();T('נרשם בטבלה');});b.append(fm);}
/* ---- names, and closing the family ---- */
function people(f){var b=$('#fam-people'),c=el('div',{class:'list'});b.textContent='';f.members.forEach(function(m){c.append(el('div',{},[el('b',{text:m.n}),f.members.length>2?el('button',{type:'button',class:'fa-x',text:'להוציא','aria-label':'להוציא את '+m.n,onclick:function(){if(!confirm('להוציא את '+m.n+' מהליגה? גם הנקודות יימחקו.'))return;f.members=f.members.filter(function(x){return x.id!==m.id;});f.log=f.log.filter(function(x){return x.p!==m.id;});L.put(f);draw();}}):'']));});b.append(c);
 var fm=el('form',{class:'fa-n'},[field('שם נוסף','nn'),el('button',{type:'submit',class:'btn line',text:'להוסיף'})]);if(f.members.length>=8)fm.hidden=true;fm.addEventListener('submit',function(v){v.preventDefault();var n=L.clean($('#nn').value);if(!n)return $('#nn').focus();if(f.members.some(function(m){return m.n===n;}))return T('השם הזה כבר בליגה');f.members.push({id:id(f),n:n});L.put(f);draw();});b.append(fm,el('button',{type:'button',class:'da-quit',text:'למחוק את הליגה מהטלפון',onclick:function(){if(!confirm('למחוק את הליגה ואת כל הנקודות? אי אפשר לבטל.'))return;L.put(null);w=L.week(DAY.now());draw();}}));}
draw();DAY.watch(function(){var a=document.activeElement;if(!a||!a.closest('#fam,#fam-more')){w=L.week(DAY.now());draw();}});
})();
