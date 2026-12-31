/* holidays/: countdown, what to do now, and the tools of the three holidays. Everything stays on this device.
 Keys that start with _ are never copied to an account (acct.js), so names of people stay here */
(function(){'use strict';
var D=window.DATA||{},today=ilToday().key;
function gap(d){return Math.round((Date.parse(d)-Date.parse(today))/864e5);}
function say(n){return n===0?'היום':n===1?'מחר':n===2?'בעוד יומיים':'בעוד '+n+' ימים';}
function rnd(n){return Math.floor(Math.random()*n);}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function clear(n){n.textContent='';return n;}
function tick(text,on,fn,cls){var i=el('input',{type:'checkbox'});i.checked=!!on;i.addEventListener('change',function(){fn(i.checked);});return el('label',{class:'hl-c'+(cls?' '+cls:'')},[i,el('span',{text:text})]);}
/* a group of chips. one choice gives a value, data-multi gives a list */
function pick(id,val,fn){var b=$('#'+id);if(!b)return null;var m=b.hasAttribute('data-multi'),B=$$('.chip',b);function show(){B.forEach(function(x){x.setAttribute('aria-pressed',m?val.indexOf(x.dataset.v)>=0:x.dataset.v===val);});}
 if(val===undefined||val===null){val=m?[]:'';B.forEach(function(x){if(x.getAttribute('aria-pressed')==='true'){if(m)val.push(x.dataset.v);else val=x.dataset.v;}});}else show();
 B.forEach(function(x){x.onclick=function(){var v=x.dataset.v;if(m){var i=val.indexOf(v);if(i<0)val.push(v);else val.splice(i,1);}else val=v;show();fn();};});return{get:function(){return val;},set:function(v){val=v;show();}};}
/* ---- paper: the sheets are made at the moment of printing ---- */
function sheet(title,sub,kids,cls){return el('section',{class:'sh'+(cls?' '+cls:'')},[el('header',{},[el('h2',{text:title}),sub?el('p',{text:sub}):'']),el('div',{class:'bd'},kids),el('footer',{text:'מרפסת, חגים'})]);}
function print(list){var p=clear($('#hlpr'));list.forEach(function(s){p.append(s);});document.body.classList.add('hl-on');(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){window.print();});}
document.addEventListener('pointerdown',function(){document.body.classList.remove('hl-on');});
/* ---- countdown ---- */
$$('.hl-cd').forEach(function(c){var b=$('b',c),n;if(c.hasAttribute('data-hub'))return;n=gap(c.dataset.eve);if(n>0){b.append(String(n),el('small',{text:n===1?'יום':'ימים'}));if(n===1)c.classList.add('one');}
 else if(gap(c.dataset.last)>=0){b.append(n===0?'הערב':'עכשיו');}else{b.append('עבר');$('strong',c).textContent='נתראה בשנה הבאה';}});
$$('.hl-st li').forEach(function(l){if(l.dataset.b<today)l.className='past';else if(l.dataset.a<=today)l.className='now';});
var now=$$('.hl-st .now'),nx=now[0]||$$('.hl-st li').filter(function(l){return l.dataset.a>today;})[0];now.slice(1).forEach(function(l){l.className='';});if(nx){nx.classList.add(now.length?'now':'nxt');$('div',nx).prepend(el('em',{text:now.length?'עכשיו':'הצעד הבא'}));}
/* ---- the hub ---- */
if($('#nx')){var h=nextHoliday(),i=h&&D.next[h.name];if(h&&i){var eve=new Date(+h.date-864e5),e=eve.toISOString().slice(0,10),n=gap(e),f=new Intl.DateTimeFormat('he-IL',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(+eve+432e5));
  $('#nn').textContent=h.name;$('#nd').textContent=f;var im=$('#ni');if(im.getAttribute('src').indexOf(i[1])<0){im.removeAttribute('srcset');im.src=BASE+'img/'+i[1];}
  var g=$('#ng');if(i[0])g.href=BASE+i[0];else g.remove();var bb=$('.hl-cd b');if(n>0)bb.append(String(n),el('small',{text:n===1?'יום':'ימים'}));else bb.append(n===0?'הערב':'היום');}
 $$('.hl-b3 .card,.hl-yr li').forEach(function(c){var n=gap(c.dataset.eve),o=c.localName==='a'?$('i',c):null;if(gap(c.dataset.last)<0){c.classList.add('past');if(o)o.textContent='כבר היה השנה';}else if(o)o.textContent=n>0?say(n):n===0?'הערב':'עכשיו';});}
/* ---- links to the word search and the bingo, already on the right subject ---- */
[['ws','print.wordsearch',{}],['bg','print.bingo',{kind:'words'}]].forEach(function(x){$$('[data-'+x[0]+']').forEach(function(a){a.addEventListener('click',function(){store.set(x[1],Object.assign({},store.get(x[1],{})||{},x[2],{theme:a.dataset[x[0]],t:Date.now()}));});});});

/* ==== Tu Bishvat: nature hunt ==== */
if($('#hunt')){(function(){var L=[],on={},A=pick('ha',null,make),P=pick('hp',null,make),N=pick('hn',null,make),last=[];
 function make(){var a=A.get(),p=P.get(),n=+N.get(),ok=D.hunt.filter(function(h){return h[1].indexOf(a)>=0&&h[2].indexOf(p)>=0;}),fresh=mix(ok.filter(function(h){return last.indexOf(h)<0;}));if(fresh.length<n)fresh=fresh.concat(mix(ok.filter(function(h){return fresh.indexOf(h)<0;})));
  /* things that fit only this place or this age come first */
  fresh.sort(function(x,y){return(x[2].length+x[1].length*.5+Math.random()*2.5)-(y[2].length+y[1].length*.5+Math.random()*2.5);});L=mix(fresh.slice(0,n));last=L;on={};draw();}
 function count(){var k=Object.keys(on).filter(function(x){return on[x];}).length;$('#hc').textContent=k===L.length?'מצאתם הכול!':k+' מתוך '+L.length;}
 function draw(){var o=clear($('#hl'));L.forEach(function(h,i){o.append(el('li',{},[tick(h[0],false,function(v){on[i]=v;count();})]));});count();}
 $('#hnw').onclick=make;
 $('#hpr').onclick=function(){print([sheet('ציד טבע','מסמנים כל דבר שמוצאים. בסוף מציירים את מה שהפתיע אתכם.',[el('p',{class:'nm',text:'הצוות שלנו:'}),el('ol',{class:'hu n'+L.length},L.map(function(h){return el('li',{text:h[0]});})),el('div',{class:'dr'},[el('b',{text:'כאן מציירים'})]),el('p',{class:'ru',text:'מרימים רק מה שכבר נפל. לא קוטפים, לא שוברים ענפים, ומחזירים אבנים למקום.'})])]);};
 make();
 /* guess the fruit */
 var F=mix(D.fruit),at=0,open=1;
 function fr(){var f=F[at],o=clear($('#fl'));$('#fn').textContent='פרי '+(at+1)+' מתוך '+F.length;for(var i=1;i<4;i++)o.append(el('li',{class:i>open?'off':''},[el('b',{text:['שלוש נקודות','שתי נקודות','נקודה אחת'][i-1]}),i>open?['','הרמז השני','הרמז השלישי'][i-1]:f[i]]));clear($('#fa'));$('#fm').disabled=open>2;$('#fs').disabled=false;$('#fx').textContent=at+1<F.length?'לפרי הבא':'מהתחלה';}
 $('#fm').onclick=function(){if(open<3){open++;fr();}};$('#fs').onclick=function(){$('#fa').textContent=F[at][0];this.disabled=true;$('#fm').disabled=true;};
 $('#fx').onclick=function(){at++;if(at>=F.length){at=0;F=mix(D.fruit);}open=1;fr();};
 $('#fp').onclick=function(){print([sheet('נחשו את הפרי','מקריאים רמז אחד בכל פעם. ניחוש ברמז הראשון שווה שלוש נקודות, בשני שתיים, בשלישי אחת.',[el('ol',{class:'fr'},D.fruit.map(function(f){return el('li',{},[el('p',{text:'1. '+f[1]}),el('p',{text:'2. '+f[2]}),el('p',{text:'3. '+f[3]}),el('b',{text:'תשובה: '+f[0]})]);}))])]);};fr();})();}

/* ==== Purim: costume ==== */
if($('#dress')){(function(){var sv=store.get('hol.cos',null)||{},A=pick('ca',sv.a,go),C=pick('ct',sv.c,go),H=pick('ch',sv.h,go),seen=[],cur=[];
 var SAFE={1:'לגיל הזה: בלי חוטים, צעיף או סרט סביב הצוואר, בלי חלקים קטנים שנתלשים ובלי מסכה.',2:'הפנים פתוחות, שום דבר לא נקשר סביב הצוואר, והתחפושת לא נגררת על הרצפה. מתרחקים מאש ומתנור.',3:'הפנים פתוחות כשחוצים כביש, שום דבר לא נקשר סביב הצוואר, ומתרחקים מאש.',4:'נייר, קרטון ובד דק נדלקים מהר. מתרחקים מנרות וממדורות, ובכביש הפנים פתוחות.'};
 function list(){var a=A.get(),t=+C.get(),h=H.get();return D.cos.filter(function(c){return c[4].indexOf(a)>=0&&c[3]<=t;}).map(function(c){var m=c[2].filter(function(x){return h.indexOf(x)<0;});return{c:c,m:m,s:m.length*10+(t-c[3])*2+Math.random()*3};}).sort(function(x,y){return x.s-y.s;});}
 function go(){seen=[];show();}
 function show(){var l=list(),f=l.filter(function(x){return seen.indexOf(x.c[0])<0;});if(f.length<3){seen=[];f=f.concat(l.filter(function(x){return f.indexOf(x)<0;}));}cur=f.slice(0,3);cur.forEach(function(x){seen.push(x.c[0]);});store.set('hol.cos',{a:A.get(),c:C.get(),h:H.get()});
  var o=clear($('#co'));cur.forEach(function(x){o.append(el('article',{},[el('h3',{text:x.c[0]}),el('p',{class:'sl',text:x.c[1]}),el('p',{class:'nd'+(x.m.length?'':' ok')},[x.m.length?'חסר לכם: '+x.m.map(function(k){return D.have[k];}).join(', '):'יש לכם את הכול: '+x.c[2].map(function(k){return D.have[k];}).join(', ')]),el('ol',{},x.c[5].map(function(s){return el('li',{text:s});}))]));});$('#cs').textContent=SAFE[A.get()];}
 $('#cnw').onclick=function(){show();$('#co').scrollIntoView({block:'nearest'});};
 $('#cpr').onclick=function(){print([sheet('שלוש תחפושות מהבית',SAFE[A.get()],cur.map(function(x){return el('article',{class:'cs'},[el('h3',{text:x.c[0]}),el('p',{text:'צריך: '+x.c[2].map(function(k){return D.have[k];}).join(', ')+'.'}),el('ol',{},x.c[5].map(function(s){return el('li',{text:s});}))]);}))]);};show();})();
/* ==== Purim: parcels ==== */
(function(){var K='_hol.mm',st=store.get(K,null)||{},P=Array.isArray(st.p)?st.p:[],T=pick('mt',st.t,save);
 function save(){store.set(K,{p:P,t:T.get()});draw();}
 function things(){return T.get().slice().sort(function(a,b){return a-b;}).map(function(i){return D.treat[i];});}
 function draw(){var o=clear($('#ml')),L=things(),kid=P.filter(function(p){return p.k;}).length,done=P.filter(function(p){return p.d;}).length;
  P.forEach(function(p,i){o.append(el('li',{class:p.d?'done':''},[el('b',{text:p.n}),el('button',{type:'button',class:'x','aria-label':'למחוק את '+p.n,text:'למחוק',onclick:function(){P.splice(i,1);save();$('#mi').focus();}}),el('div',{},[tick('ארוז',p.w,function(v){p.w=v;save();again(i,0);}),tick('נמסר',p.d,function(v){p.d=v;if(v)p.w=true;save();again(i,1);}),tick('ילד עד גיל 5',p.k,function(v){p.k=v;save();again(i,2);})])]));});
  $('#me').hidden=P.length>0;$('#mc').textContent=P.length?(P.length===1?'משלוח אחד':P.length+' משלוחים')+(done?', נמסרו '+done:''):'';
  var b=clear($('#mb')),n=P.length;if(!L.length)b.append(el('li',{class:'no',text:'בוחרים למעלה לפחות שני דברים.'}));else L.forEach(function(t){var q=less(t)?n-kid:n;b.append(el('li',{},[el('span',{text:t}),el('b',{text:n?'× '+q:''})]));});if(L.length)b.append(el('li',{},[el('span',{text:'שקית או קופסה'}),el('b',{text:n?'× '+n:''})]));
  var m=[];if(L.length===1)m.push('למשלוח מנות צריך לפחות שני מאכלים שונים.');if(kid&&L.some(less))m.push('לילדים עד גיל 5 הורדנו מהחישוב: '+L.filter(less).join(', ')+'. שמים להם פרי רך במקום.');if(L.indexOf('כדורי שוקולד')>=0)m.push('כדורי השוקולד שלנו חלביים. כותבים את זה על השקית.');m.push('כדאי להכין עוד משלוח או שניים, למי ששכחתם.');$('#mn').textContent=m.join(' ');}
 function less(t){return t==='סוכריות'||t==='אגוזים ושקדים';}
 function again(i,k){var l=$$('#ml li')[i];if(l)$$('input',l)[k].focus();}
 $('#mf').onsubmit=function(e){e.preventDefault();var f=$('#mi'),v=f.value.trim().replace(/\s+/g,' ');if(!v)return f.focus();if(P.length>=60)return T_('הגעתם ל-60 משלוחים, זה המקסימום');P.push({n:v});f.value='';save();f.focus();};
 function T_(m){window.T(m);}
 $('#mpr').onclick=function(){var n=P.length,L=things(),kid=P.filter(function(p){return p.k;}).length,rows=P.map(function(p){return el('tr',{},[el('td',{text:p.n+(p.k?' (עד גיל 5)':'')}),el('td',{},[el('i',{class:p.w?'v':''})]),el('td',{},[el('i',{class:p.d?'v':''})])]);});for(var i=n;i<Math.max(10,n+3);i++)rows.push(el('tr',{},[el('td',{}),el('td',{},[el('i')]),el('td',{},[el('i')])]));
  print([sheet('משלוחי מנות','פורים 2027, יום שלישי, 23 במרץ',[el('div',{class:'mm'},[el('table',{},[el('thead',{},[el('tr',{},['למי','ארוז','נמסר'].map(function(t){return el('th',{text:t});}))]),el('tbody',{},rows)]),el('div',{},[el('h3',{text:'לקנות'}),el('ul',{},L.concat(['שקית או קופסה']).map(function(t){return el('li',{text:t+(n?' × '+(less(t)?n-kid:n):'')});}))])])])]);};draw();})();}

/* ==== Passover: cleaning ==== */
if($('#clean')){(function(){var K='hol.clean',st=store.get(K,null)||{},on=st.on||{},R=pick('pr',st.r,go),W=pick('pw',st.w,go),M=pick('pm',st.m,go),END='2027-04-20';
 function key(d){return d.toISOString().slice(0,10);}
 function dn(d){return new Intl.DateTimeFormat('he-IL',{weekday:'long',day:'numeric',month:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00Z'));}
 /* working days from the start to the evening of the search, without Saturdays. the kitchen gets the last two */
 function plan(rooms){var s=key(new Date(Date.parse(END)-(+W.get()*7-1)*864e5)),o={},l=[];if(s<today)s=today;if(s>END)return o;for(var d=Date.parse(s);d<=Date.parse(END);d+=864e5)if(new Date(d).getUTCDay()!==6)l.push(key(new Date(d)));
  var q=rooms.filter(function(r){return r[0]!=='kit';}),kit=q.length!==rooms.length,k=kit&&l.length>2?l.length-2:l.length;q.forEach(function(r,i){o[r[0]]=dn(l[q.length<2?0:Math.round(i*(k-1)/(q.length-1))]);});if(kit){var a=l[Math.max(0,l.length-2)],b=l[l.length-1];o.kit=a===b?dn(b):dn(a)+' עד '+dn(b);}return o;}
 function rooms(){var full=M.get()==='0';return D.rooms.filter(function(r){return R.get().indexOf(r[0])>=0;}).map(function(r){return[r[0],r[1],r[2].filter(function(t){return full||t[1];})];}).filter(function(r){return r[2].length;});}
 function id(r,t){return r+'|'+t.slice(0,14);}
 function save(){store.set(K,{on:on,r:R.get(),w:W.get(),m:M.get(),t:Date.now()});}
 function go(){save();draw();}
 function count(){var a=0,b=0;rooms().forEach(function(r){var k=0;r[2].forEach(function(t){if(on[id(r[0],t[0])])k++;});a+=k;b+=r[2].length;var c=$('[data-r="'+r[0]+'"]');if(c){$('.n',c).textContent=k===r[2].length?'גמרנו':k+' מתוך '+r[2].length;c.classList.toggle('done',k===r[2].length);}});
  $('#pt').textContent=!b?'בוחרים לפחות חדר אחד':a===b?'הבית מוכן לפסח. עכשיו קפה.':a+' מתוך '+b+' משימות';var g=gap(END);$('#px').textContent=g>1?'עוד '+g+' ימים לבדיקת חמץ':g===1?'מחר בערב בדיקת חמץ':g===0?'הערב בדיקת חמץ':'';$('#pb').style.width=(b?a/b*100:0)+'%';}
 function draw(){var l=rooms(),p=plan(l),o=clear($('#po'));var ph=window.matchMedia('(max-width:760px)').matches,first=true;l.forEach(function(r){var full=r[2].every(function(t){return on[id(r[0],t[0])];}),op=!ph||(!full&&first);if(!full)first=false;o.append(el('details',{'data-r':r[0],open:op?'':null},[el('summary',{},[el('h3',{text:r[1]}),el('span',{class:'n'}),p[r[0]]?el('time',{text:p[r[0]]}):'']),el('div',{},r[2].map(function(t){var k=id(r[0],t[0]);return tick(t[0],on[k],function(v){if(v)on[k]=1;else delete on[k];save();count();},M.get()==='0'&&t[1]?'hz':'');}))]));});count();}
 $('#pcl').onclick=function(){if(Object.keys(on).length&&!window.confirm('למחוק את כל הסימונים?'))return;on={};go();};
 $('#ppr').onclick=function(){var l=rooms(),p=plan(l);if(!l.length)return;print([sheet('הבית לקראת פסח 2027','בדיקת חמץ: יום שלישי בערב, 20.4. ליל הסדר: יום רביעי, 21.4.',[el('div',{class:'cl'+(l.length>7?' many':'')},l.map(function(r){return el('article',{},[el('h3',{text:r[1]}),el('p',{text:(p[r[0]]||'')}),el('ul',{},r[2].map(function(t){return el('li',{class:on[id(r[0],t[0])]?'v':'',text:t[0]});}))]);}))])]);};draw();})();
/* ==== Passover: afikoman ==== */
(function(){var sv=store.get('hol.afi',null)||{},L=[],J=[],P=pick('ap',sv.p,go),Y=pick('as',sv.s,go),Q=pick('at',sv.t,go);
 function go(){var w=P.get().slice();if(w.length>10){w=w.slice(0,10);P.set(w);window.T('עשר תחנות זה המקסימום');}L=L.filter(function(x){return w.indexOf(x)>=0;});w.forEach(function(x){if(L.indexOf(x)<0)L.push(x);});draw();}
 function save(){store.set('hol.afi',{p:L.slice(),s:Y.get(),t:Q.get()});}
 function clue(i){var p=D.place[L[i]];return Y.get()==='r'?p[2]:[p[3]];}
 function note(i,big){var k=[el('b',{class:'no',text:'פתק '+(i+1)}),el('p',{class:'cu'},clue(i).map(function(x){return el('span',{text:x});}))];if(Q.get()==='1'&&i)k.splice(1,0,el('p',{class:'ta',text:'קודם: '+D.task[J[i%J.length]]}));if(i===L.length-1)k.push(el('p',{class:'en',text:'זו התחנה האחרונה. האפיקומן קרוב!'}));return el('div',{class:'nt'},k);}
 function guide(){var o=[];L.forEach(function(x,i){o.push(el('li',{},[el('b',{text:'פתק '+(i+1)}),i?D.place[L[i-1]][1]:'נותנים לילדים ביד']));});o.push(el('li',{class:'z'},[el('b',{text:'האפיקומן'}),D.place[L[L.length-1]][1]]));return o;}
 function draw(){save();var g=clear($('#ag')),o=clear($('#ao')),ok=L.length>=3;$('#ac').textContent=ok?L.length+' תחנות':'';$('#apr').disabled=$('#anw').disabled=!ok;if(!ok){g.append(el('li',{class:'z',text:'בוחרים לפחות שלושה מקומות.'}));return;}guide().forEach(function(x){g.append(x);});L.forEach(function(_,i){o.append(note(i));});}
 $('#anw').onclick=function(){var a=L.join();for(var i=0;i<9&&L.join()===a;i++)L=mix(L);J=mix(J);draw();};
 $('#apr').onclick=function(){print([sheet('רמזים לאפיקומן','גוזרים על הקווים. את הדף הבא לא מראים לילדים.',[el('div',{class:'af'},L.map(function(_,i){return note(i);}))]),sheet('למי שמחביא','מחביאים לפני החג או כשהילדים לא רואים. בודקים שכל פתק במקום הנכון.',[el('ol',{class:'gd'},guide())])]);};
 J=mix(D.task.map(function(_,i){return i;}));go();})();}
})();
