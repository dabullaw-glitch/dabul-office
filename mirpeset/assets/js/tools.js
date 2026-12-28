// screens of the tools. all the arithmetic is in tools-core.js
(function(){
var TOOL=DATA.tool,KEY='tl.'+TOOL,form=$('#tf'),n0=new Intl.NumberFormat('he-IL',{maximumFractionDigits:0}),n2=new Intl.NumberFormat('he-IL',{maximumFractionDigits:2}),m2=new Intl.NumberFormat('he-IL',{minimumFractionDigits:2,maximumFractionDigits:2});
var ltr=function(s){return'\u2066'+s+'\u2069';};
var shek=function(x){return n0.format(Math.round(x))+' ₪';},agor=function(x){return(Math.abs(x-Math.round(x))<.005?n0:m2).format(x)+' ₪';},pct=function(x){return ltr(n2.format(x)+'%');};
var DF=new Intl.DateTimeFormat('he-IL',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),dtx=function(n){return DF.format(new Date(n*864e5));};
var days=function(n){return n===0?'היום':n===1?'יום אחד':n===2?'יומיים':n0.format(n)+' ימים';},years=function(n){return n===1?'שנה':n===2?'שנתיים':n0.format(n)+' שנים';},months=function(n){return n===1?'חודש':n===2?'חודשיים':n0.format(n)+' חודשים';};
var spanTx=function(s){var l=[];if(s.y)l.push(years(s.y));if(s.m)l.push(months(s.m));if(s.d||!l.length)l.push(s.d?days(s.d):'0 ימים');return l.length>1?l.slice(0,-1).join(', ')+' ו'+(/^\d/.test(l[l.length-1])?'-':'')+l[l.length-1]:l[0];};
var today=(function(){var t=ilToday();return TC.day(t.y,t.m,t.d);})(),iso=function(n){var d=TC.ymd(n);return('000'+d.y).slice(-4)+'-'+('0'+d.m).slice(-2)+'-'+('0'+d.d).slice(-2);};
function Bad(){this.bad=true;}
function err(id,m){var i=$('#'+id),e=$('#e-'+id);i.setAttribute('aria-invalid',m?'true':'false');if(e.textContent!==(m||''))e.textContent=m||'';}
// reads a number field. o={min,max,int,opt}. opt = an empty field is allowed and gives null
function num(id,o){o=o||{};var v=$('#'+id).value.replace(/[,\s₪%\u2066\u2069]/g,'');if(!v&&o.opt){err(id);return null;}var x=Number(v),m='';if(!v||!isFinite(x))m='כותבים כאן מספר';else if(o.int&&x%1)m='כאן צריך מספר שלם';else if(o.min!==undefined&&x<o.min)m='המספר הקטן ביותר כאן הוא '+n2.format(o.min);else if(o.max!==undefined&&x>o.max)m='המספר הגדול ביותר כאן הוא '+n0.format(o.max);err(id,m);if(m)throw new Bad();return x;}
function date(id){var v=$('#'+id).value,p=v.split('-').map(Number);var ok=p.length===3&&p[0]>=1600&&p[0]<=2600;err(id,ok?'':v?'בוחרים שנה בין 1600 ל-2600':'בוחרים תאריך');if(!ok)throw new Bad();return TC.day(p[0],p[1],p[2]);}
var on=function(id){return $('#'+id).checked;},pick=function(id){var b=$('#'+id+' [aria-pressed=true]');return b?b.dataset.v:'';};
function res(label,big,rows,wide){$('#rl').textContent=label;var b=$('#rb');b.textContent=big;b.classList.toggle('w',!!wide);$('#rdl').replaceChildren.apply($('#rdl'),(rows||[]).filter(Boolean).map(function(r){return el('div',{},[el('dt',{text:r[0]}),el('dd',{text:r[1]})]);}));}
function empty(){res('תוצאה','ממלאים את השדות',[],true);$('#rx').replaceChildren();$('#more').replaceChildren();}
function table(title,head,rows,extra){var t=el('table',{},[el('thead',{},[el('tr',{},head.map(function(h){return el('th',{scope:'col',text:h});}))]),el('tbody',{},rows.map(function(r){return el('tr',{},r.map(function(c,i){return el(i?'td':'th',i?{text:c}:{scope:'row',text:c});}));}))]);$('#more').replaceChildren(el('section',{class:'box tl-tb'},[el('div',{class:'h'},[el('h2',{text:title})].concat(extra||[])),el('div',{class:'tl-sc',tabindex:'0',role:'region','aria-label':title},[t])]));}
function opts(id,l,v){var s=$('#'+id);s.replaceChildren.apply(s,l.map(function(o){return el('option',{value:o[0],text:o[1]});}));if(v!==undefined)s.value=v;}
function copy(t,m){var ok=function(){T(m);};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,function(){T('ההעתקה לא הצליחה');});else T('ההעתקה לא זמינה בדפדפן הזה');}

var byMonth=false;
var RUN={
mortgage:function(){var P=num('p',{min:1,max:1e9}),y=num('y',{min:.5,max:40}),r=num('r',{min:0,max:50}),n=Math.round(y*12),o={};var xs=num('xs',{min:1,max:1e9,opt:1}),cr=num('cr',{min:0,max:50,opt:1});
 var at=function(id){var m=Math.round(num(id,{min:.1,max:40})*12);if(m>=n){err(id,'צריך להיות לפני סוף התקופה');throw new Bad();}return m;};if(xs!==null)o.extra={m:at('xy'),sum:xs,mode:pick('xm')};if(cr!==null)o.change={m:at('cy'),rate:cr};
 var a=TC.sched(P,r,n),b=TC.sched(P,r,n,o),rows=[['סך הכול משלמים',shek(b.total)],['מזה ריבית',shek(b.interest)]];
 if(cr!==null)rows.push(['ההחזר אחרי שינוי הריבית',shek(b.rows[o.change.m].pay)]);
 if(xs!==null){var c=cr!==null?TC.sched(P,r,n,{change:o.change}):a,sv=c.interest-b.interest;if(b.months<=o.extra.m)rows.push(['ההלוואה נסגרת אחרי',spanTx({y:Math.floor(b.months/12),m:b.months%12,d:0})]);else if(o.extra.mode==='pay')rows.push(['ההחזר אחרי הפירעון',shek(b.rows[o.extra.m].pay)]);else rows.push(['מסיימים מוקדם יותר ב',spanTx({y:Math.floor((n-b.months)/12),m:(n-b.months)%12,d:0})]);rows.push(['חיסכון בריבית',shek(sv)]);}
 res('החזר חודשי',shek(a.first),rows);
 var L=byMonth?b.rows.map(function(x){return[x.m,x.prin+x.extra,x.int,x.bal];}):[];if(!byMonth){for(var i=0;i<b.rows.length;i+=12){var q=b.rows.slice(i,i+12),s=[i/12+1,0,0,q[q.length-1].bal];q.forEach(function(x){s[1]+=x.prin+x.extra;s[2]+=x.int;});L.push(s);}}
 var B=el('button',{type:'button',class:'btn line',text:byMonth?'להציג לפי שנים':'להציג לפי חודשים',onclick:function(){byMonth=!byMonth;run();var z=$('#more .btn');if(z)z.focus();}});
 table('לוח סילוקין',[byMonth?'חודש':'שנה','קרן','ריבית','יתרה'],L.map(function(x){return[x[0],n0.format(x[1]),n0.format(x[2]),n0.format(Math.abs(x[3]))];}),[B]);},
loan:function(){var P=num('p',{min:1,max:1e8}),n=num('m',{min:1,max:360,int:1}),r=num('r',{min:0,max:100}),fee=num('fee',{min:0,max:P*.9}),p=TC.pay(P,r,n);res('החזר חודשי',agor(Math.round(p*100)/100),[['סך כל התשלומים',shek(p*n)],['ריבית',shek(p*n-P)],fee?['עמלה',shek(fee)]:null,['עלות ההלוואה',shek(p*n-P+fee)],['הריבית האמיתית לשנה',pct(TC.realRate(P-fee,p,n))]]);},
savings:function(){var y=num('y',{min:1,max:60,int:1}),s=TC.save(num('p',{min:0,max:1e9}),num('d',{min:0,max:1e7}),num('r',{min:-20,max:50}),y,num('t',{min:0,max:60}));res('בסוף התקופה, אחרי מס',shek(s.net),[['כמה הפקדת',shek(s.put)],[s.gain<0?'הפסד':'רווח לפני מס',shek(Math.abs(s.gain))],['מס',shek(s.tax)]]);table('שנה אחרי שנה',['שנה','הפקדת עד עכשיו','יתרה לפני מס'],s.rows.map(function(x){return[x.y,n0.format(x.put),n0.format(x.bal)];}));},
vat:function(){var x=num('x',{min:0,max:1e12}),r=num('r',{min:0,max:100}),add=pick('m')==='add',v=add?TC.vatAdd(x,r):TC.vatOut(x,r);res(add?'מחיר כולל מע"מ':'מחיר לפני מע"מ',agor(add?v.gross:v.net),[['לפני מע"מ',agor(v.net)],['מע"מ '+pct(r),agor(v.vat)],['כולל מע"מ',agor(v.gross)]]);},
percent:function(){var m=pick('m'),L={of:['אחוז','מתוך'],is:['המספר','מתוך'],ch:['היה','עכשיו'],off:['מחיר מקורי','הנחה באחוזים']}[m];$('label[for=a]').textContent=L[0];$('label[for=b]').textContent=L[1];var a=num('a',{min:-1e12,max:1e12}),b=num('b',{min:-1e12,max:1e12});
 if(m==='of')res(pct(a)+' מתוך '+n2.format(b),ltr(n2.format(a*b/100)),[['יחד עם הסכום',ltr(n2.format(b+a*b/100))],['הסכום פחות זה',ltr(n2.format(b-a*b/100))]]);
 else if(m==='is'){if(!b){err('b','אי אפשר לחלק באפס');throw new Bad();}res(n2.format(a)+' מתוך '+n2.format(b),pct(a/b*100),[['נשאר',pct(100-a/b*100)]]);}
 else if(m==='ch'){if(!a){err('a','אי אפשר למדוד שינוי מאפס');throw new Bad();}var c=(b-a)/Math.abs(a)*100;res(c>0?'עלייה':c<0?'ירידה':'אין שינוי',pct(Math.abs(c)),[['ההפרש',ltr(n2.format(b-a))]]);}
 else{num('b',{min:0,max:100});res('המחיר אחרי ההנחה',agor(a*(1-b/100)),[['חסכת',agor(a*b/100)]]);}},
units:function(){var m=pick('m'),u=TC.UNITS[m];if($('#a').dataset.f!==m){var l=Object.keys(u[1]).map(function(k){return[k,u[1][k][0]];});opts('a',l,u[2]);opts('b',l,u[3]);$('#a').dataset.f=m;}
 var x=num('x',{min:m==='temp'?-1e6:0,max:1e12}),a=$('#a').value,b=$('#b').value,nf=function(v){return ltr(new Intl.NumberFormat('he-IL',{maximumSignificantDigits:Math.abs(v)>=1e5?12:6,maximumFractionDigits:6}).format(v));},name=function(k){return u[1][k][0];};
 if(m==='temp'&&TC.conv(m,x,a,'k')<-1e-9){err('x','נמוך מהאפס המוחלט');throw new Bad();}
 res(n2.format(x)+' '+name(a)+' הם',nf(TC.conv(m,x,a,b))+' '+name(b),Object.keys(u[1]).filter(function(k){return k!==a&&k!==b;}).map(function(k){return[name(k),nf(TC.conv(m,x,a,k))];}),true);},
tip:function(){var n=num('n',{min:1,max:200,int:1}),t=num('t',{min:0,max:100}),x=num('x',{min:0,max:1e7}),r=TC.tip(x,t,n,on('rd'));res(n===1?'לתשלום':'כל אחד משלם',agor(r.each),[['טיפ',agor(r.tip)+(x&&on('rd')&&Math.abs(r.tip/x*100-t)>.05?', '+pct(Math.round(r.tip/x*1000)/10):'')],['סך הכול',agor(r.all)]]);},
fuel:function(){var n=num('n',{min:1,max:60,int:1}),r=TC.fuel(num('k',{min:.1,max:1e5}),num('l',{min:.5,max:100}),num('p',{min:.01,max:100}),num('e',{min:0,max:1e5}),n,on('bk'));res('עלות הנסיעה',agor(Math.round(r.all*100)/100),[['מרחק',n2.format(r.km)+' ק"מ'],['דלק',n2.format(r.litres)+' ליטר'],n>1?['לכל נוסע',agor(Math.round(r.each*100)/100)]:null]);},
days:function(){var a=date('a'),b=date('b');hours();if(b<a){err('b','התאריך השני מוקדם מהראשון');throw new Bad();}if(b-a>40000){err('b','עד 109 שנים בין התאריכים');throw new Bad();}var e=on('last')?b:b-1,c=e<a?{all:0,net:0,sat:0,fri:0,hol:0}:TC.netDays(a,e,{sat:on('sat'),fri:on('fri'),hol:on('hol')});
 res('ימים נטו',n0.format(c.net),[['כל הימים בטווח',n0.format(c.all)],on('sat')?['שבתות שירדו',n0.format(c.sat)]:null,on('fri')?['ימי שישי שירדו',n0.format(c.fri)]:null,on('hol')?['ימי חג שירדו',n0.format(c.hol)]:null,['מתאריך לתאריך',spanTx(TC.span(a,b))],['שבועות מלאים',n0.format(Math.floor((b-a)/7))]]);},
age:function(){var a=date('a');if(a>today){err('a','התאריך עוד לא הגיע');throw new Bad();}var p=TC.ymd(a),t=TC.ymd(today),s=TC.span(a,today),g=function(y){return TC.day(y,p.m,Math.min(p.d,TC.dim(y,p.m)));},nx=g(t.y)<today?g(t.y+1):g(t.y),h=TC.toHeb(a+(on('eve')?1:0)),hy=TC.toHeb(today).y,hb=TC.hebBirthday(h,hy);if(hb<today)hb=TC.hebBirthday(h,++hy);
 var inn=function(n){return n===today?'היום, מזל טוב':dtx(n)+', בעוד '+days(n-today);};
 res('הגיל היום',spanTx(s),[['נולדת ב',dtx(a)],['ימים מאז',n0.format(today-a)],['יום ההולדת הבא',inn(nx)],['תאריך הלידה העברי',TC.hebText(h)],['יום ההולדת העברי הבא',inn(hb)]],true);},
'hebrew-date':function(){var toh=pick('m')==='toh';$('#g1').hidden=!toh;$('#g2').hidden=toh;
 var show=function(n,h){return[['יום בשבוע',new Intl.DateTimeFormat('he-IL',{weekday:'long',timeZone:'UTC'}).format(new Date(n*864e5))],['סוג השנה',(TC.leap(h.y)?'מעוברת, ':'רגילה, ')+TC.ylen(h.y)+' ימים']].concat(TC.holOn(n).slice(0,1).map(function(x){return['ביום הזה',x.name];}));};
 if(toh){var a=date('a')+(on('eve')?1:0),h=TC.toHeb(a);res('התאריך העברי',TC.hebText(h),show(a,h),true);return;}
 var y=num('hy',{min:5361,max:6360,int:1}),ms=TC.months(y),cur=$('#hm').value;if($('#hm').dataset.y!==String(y)){opts('hm',ms.map(function(m){return[m,TC.mname(y,m)];}));$('#hm').value=ms.indexOf(+cur)>=0?cur:cur==='13'?'12':'7';$('#hm').dataset.y=y;}
 var m=+$('#hm').value,len=TC.mlen(y,m),d=Math.min(+$('#hd').value||1,len);if($('#hd').options.length!==len){var l=[];for(var i=1;i<=len;i++)l.push([i,TC.gem(i)]);opts('hd',l,d);}
 var n=TC.fromHeb(y,m,d);res(TC.hebText({y:y,m:m,d:d}),dtx(n),show(n,{y:y}).concat([['מתחיל בערב של',dtx(n-1)]]),true);}
};
function hours(){var p=function(id){var v=$('#'+id).value.split(':');return v.length>1?+v[0]*60+ +v[1]:null;},a=p('h1'),b=p('h2'),o=$('#hres');if(a===null||b===null){o.textContent='בוחרים שעות';return;}var br;try{br=num('br',{min:0,max:1440});}catch(e){o.textContent='';return;}var m=b-a+(b<a?1440:0)-br;o.textContent=m<0?'ההפסקות ארוכות מהזמן כולו':'נטו: '+Math.floor(m/60)+' שעות'+(m%60?' ו-'+Math.round(m%60)+' דקות':'')+(b<a?', עד למחרת':'');}

/* ---------- countdown ---------- */
var clock=null;
RUN.countdown=function(){clearInterval(clock);$('#res').classList.add('cd');var n=date('a'),d=TC.ymd(n),h=($('#h').value||'00:00').split(':'),end=new Date(d.y,d.m-1,d.d,+h[0],+h[1]).getTime(),name=$('#n').value.trim(),box=el('div',{class:'tl-live'}),B=['ימים','שעות','דקות','שניות'].map(function(t){var b=el('b',{});box.append(el('div',{},[b,el('span',{text:t})]));return b;});
 var link=el('button',{type:'button',class:'btn line',text:'להעתיק קישור לספירה',onclick:function(){copy(location.href.split('#')[0]+'#'+new URLSearchParams({d:$('#a').value,h:$('#h').value,n:name}),'הקישור הועתק');}});
 var draw=function(){var s=Math.floor(Math.abs(end-Date.now())/1000),past=end<Date.now();[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(v,i){B[i].textContent=n0.format(v);});$('#rl').textContent=past?'עבר מאז':'נשארו עד אז';};
 res('נשארו עד אז',name||dtx(n),[name?['תאריך',dtx(n)]:null,['תאריך עברי',TC.hebText(TC.toHeb(n))]],true);$('#rx').replaceChildren(box,link);draw();clock=setInterval(draw,1000);};
/* ---------- currency ---------- */
var CUR={ILS:'שקל',USD:'דולר אמריקאי',EUR:'אירו',GBP:'לירה שטרלינג',CHF:'פרנק שוויצרי',CAD:'דולר קנדי',AUD:'דולר אוסטרלי',JPY:'ין יפני',SEK:'כתר שוודי',NOK:'כתר נורווגי',DKK:'כתר דני',PLN:'זלוטי פולני',CZK:'כתר צ\'כי',HUF:'פורינט הונגרי',RON:'לאו רומני',TRY:'לירה טורקית',THB:'באט תאילנדי',INR:'רופי הודי',CNY:'יואן סיני',MXN:'פסו מקסיקני',ZAR:'ראנד דרום אפריקאי',AED:'דירהם של האמירויות',JOD:'דינר ירדני',EGP:'לירה מצרית',GEL:'לארי גאורגי'};
// official Bank of Israel rates of 23.12.2026, used only when no source answers and nothing newer was saved
var SAVED={date:'2026-12-23',src:'saved',r:{ILS:1,USD:1/3.308,EUR:1/3.5322}},RT=null;
function clean(o){var r={ILS:1},c=0;Object.keys(CUR).forEach(function(k){var v=Number(o[k]);if(k!=='ILS'&&v>0&&isFinite(v)){r[k]=v;c++;}});if(c<2)throw 0;return r;}
function jget(u){var a=window.AbortController?new AbortController():null,t=setTimeout(function(){if(a)a.abort();},6000);return fetch(u,a?{signal:a.signal}:{}).then(function(r){clearTimeout(t);if(!r.ok)throw 0;return r.json();});}
function rates(){var c=store.get('tl.rates',null);if(c&&c.r&&Date.now()-c.at<432e5)return Promise.resolve(c);
 return jget('https://api.frankfurter.dev/v2/rates?base=ILS').then(function(j){var o={},d='';if(Array.isArray(j))j.forEach(function(x){o[String(x.quote).toUpperCase()]=x.rate;d=x.date>d?x.date:d;});else{o=j.rates||{};d=j.date||'';}return{date:d,src:'live',r:clean(o)};})
 .catch(function(){return jget('https://open.er-api.com/v6/latest/ILS').then(function(j){if(j.result!=='success')throw 0;return{date:new Date(j.time_last_update_unix*1000).toISOString().slice(0,10),src:'live2',r:clean(j.rates)};});})
 .then(function(x){x.at=Date.now();store.set('tl.rates',x);return x;}).catch(function(){return c&&c.r?Object.assign({},c,{src:'old'}):SAVED;});}
RUN.currency=function(){if(!RT){res('תוצאה','טוענים שערים',[],true);return;}var x=num('x',{min:0,max:1e12}),a=$('#a').value,b=$('#b').value,v=x/RT.r[a]*RT.r[b],p=function(y){return ltr(new Intl.NumberFormat('he-IL',{minimumFractionDigits:2,maximumFractionDigits:y<1?4:2}).format(y));},d=RT.date.split('-').reverse().map(Number).join('.');
 res(n2.format(x)+' '+CUR[a]+' הם',p(v)+' '+CUR[b],a===b?[]:[['1 '+CUR[a],p(RT.r[b]/RT.r[a])+' '+CUR[b]],['1 '+CUR[b],p(RT.r[a]/RT.r[b])+' '+CUR[a]]],true);
 var P=el('p',{text:RT.src==='saved'?'אין כרגע חיבור לשערים. זה השער היציג שנשמר מ-'+d+', לדולר ולאירו בלבד.':RT.src==='old'?'אין כרגע חיבור לשערים. מוצג השער האחרון שנשמר אצלך, מ-'+d+'.':'השער מעודכן ל-'+d+'.'});$('#rx').replaceChildren(P);if(RT.src==='live2')$('#rx').append(el('p',{},[el('a',{href:'https://www.exchangerate-api.com',target:'_blank',rel:'noopener',text:'Rates By Exchange Rate API'})]));
 table('כמה שווה בשקלים',['מטבע','יחידה אחת'],Object.keys(CUR).filter(function(k){return k!=='ILS'&&RT.r[k];}).map(function(k){return k==='JPY'||k==='HUF'?['100 '+CUR[k],p(100/RT.r[k])]:[CUR[k],p(1/RT.r[k])];}));};
/* ---------- draw and dice ---------- */
RUN.draw=function(){var m=pick('m');$('#g1').hidden=m==='num';$('#g2').hidden=m!=='num';$('label[for=c]').textContent=m==='team'?'כמה קבוצות':m==='num'?'כמה מספרים':'כמה זוכים';if(!$('#rx').childNodes.length||$('#rx').dataset.m!==m){res('תוצאה',m==='team'?'הקבוצות יופיעו כאן':m==='num'?'המספר יופיע כאן':'השם יופיע כאן',[],true);$('#rx').replaceChildren();}};
function names(){return $('#l').value.split('\n').map(function(x){return x.trim();}).filter(Boolean);}
function doDraw(){var m=pick('m'),c,l;try{c=num('c',{min:1,max:1000,int:1});if(m==='num'){var a=num('a',{min:-1e9,max:1e9,int:1}),b=num('b',{min:-1e9,max:1e9,int:1});if(b<a){var t=a;a=b;b=t;}if(b-a+1<c){err('c','אין מספיק מספרים בטווח');return;}var S=[];while(S.length<c){var x=a+TC.rnd(b-a+1);if(S.indexOf(x)<0)S.push(x);}l=S.map(function(v){return ltr(n0.format(v));});}
  else{l=names();if(l.length<2){T('כותבים לפחות שני שמות');$('#l').focus();return;}if(c>l.length){err('c',m==='team'?'יש יותר קבוצות משמות':'יש יותר זוכים משמות');return;}l=TC.shuffle(l);}}catch(e){if(!e.bad)throw e;return;}
 var box=$('#rx');box.dataset.m=m;if(m==='team'){var g=[];l.forEach(function(x,i){(g[i%c]=g[i%c]||[]).push(x);});res('חולקו',c===1?'קבוצה אחת':c+' קבוצות',[],true);box.replaceChildren(el('ul',{class:'tl-win'},g.map(function(x,i){return el('li',{},[el('small',{text:'קבוצה '+(i+1)}),el('div',{text:x.join(', ')})]);})));return;}
 l=l.slice(0,c);res(m==='num'?c>1?'המספרים שעלו':'המספר שעלה':c>1?'הזוכים, לפי הסדר':'עלה בגורל',l[0],[],m!=='num');box.replaceChildren(c>1?el('ul',{class:'tl-win'},l.slice(1).map(function(x){return el('li',{text:x});})):el('p',{text:m==='num'?'':'מתוך '+names().length+' שמות'}));if(innerWidth<760)$('#res').scrollIntoView({block:'center'});}
var hist=[];
RUN.dice=function(){if(!hist.length)res('סכום','זורקים',[],true);};
function doDice(){var n=+pick('n'),s=+pick('s'),l=[],DOT={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};for(var i=0;i<n;i++)l.push(TC.rnd(s)+1);var sum=l.reduce(function(a,b){return a+b;},0);hist.unshift((n>1?l.join(' + ')+' = ':'')+sum);hist=hist.slice(0,6);res(n>1?'סכום':'יצא',String(sum),hist.slice(1).map(function(h,i){return[i?'לפני כן':'בזריקה הקודמת',ltr(h)];}));
 $('#rx').replaceChildren(el('div',{class:'tl-dice',role:'img','aria-label':'יצאו '+l.join(', ')},l.map(function(v){return s===6?el('div',{class:'tl-die roll'},DOT[v].map(function(p){return el('i',{style:'grid-area:'+Math.ceil(p/3)+'/'+((p-1)%3+1)});})):el('div',{class:'tl-die n roll',text:String(v)});})));if(innerWidth<760)$('#res').scrollIntoView({block:'center'});}

/* ---------- wiring ---------- */
var inputs=$$('input,select,textarea',form);
function saveAll(){var o={};inputs.forEach(function(i){if(i.id)o[i.id]=i.type==='checkbox'?i.checked:i.value;});$$('.chips',form).forEach(function(c){if(c.id!=='pre')o['#'+c.id]=pick(c.id);});store.set(KEY,o);}
function run(){try{RUN[TOOL]();saveAll();}catch(e){if(!e||!e.bad)throw e;clearInterval(clock);empty();}}
/* first values */
if(TOOL==='days'){$('#a').value=iso(today);$('#b').value=iso(today+30);}
if(TOOL==='age')$('#a').value='1990-01-01';
if(TOOL==='hebrew-date'){$('#a').value=iso(today);var H=TC.toHeb(today),l=[];for(var i=1;i<=30;i++)l.push([i,TC.gem(i)]);opts('hd',l,H.d);$('#hy').value=H.y;opts('hm',TC.months(H.y).map(function(m){return[m,TC.mname(H.y,m)];}),H.m);$('#hm').dataset.y=H.y;}
if(TOOL==='countdown'){var hy=TC.toHeb(today).y,up=TC.holidays(hy).concat(TC.holidays(hy+1)).filter(function(h){return h.main&&h.off&&h.n>today;}).slice(0,4);$('#a').value=iso(up[0].n);$('#n').value=up[0].name;up.forEach(function(h){$('#pre').append(el('button',{type:'button',class:'chip',text:h.name,onclick:function(){$('#n').value=h.name;$('#a').value=iso(h.n);$('#h').value='00:00';run();}}));});}
/* what was here last time. fields whose default changes with time are not restored */
var S=store.get(KEY,null),skip={vat:['r'],fuel:['p'],days:['a','b'],'hebrew-date':['a','hd','hm','hy']}[TOOL]||[];
if(S){inputs.forEach(function(i){if(!i.id||S[i.id]===undefined||skip.indexOf(i.id)>=0)return;if(i.type==='checkbox')i.checked=S[i.id];else if(i.tagName!=='SELECT')i.value=S[i.id];});$$('.chips',form).forEach(function(c){var v=S['#'+c.id];if(v&&$('[data-v="'+v+'"]',c))$$('.chip',c).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v);});});}
if(TOOL==='countdown'&&location.hash.length>1){var q=new URLSearchParams(location.hash.slice(1));if(/^\d{4}-\d\d-\d\d$/.test(q.get('d')||'')){$('#a').value=q.get('d');$('#h').value=/^\d\d:\d\d$/.test(q.get('h')||'')?q.get('h'):'00:00';$('#n').value=(q.get('n')||'').slice(0,40);}}
if(S&&TOOL==='mortgage')$$('.tl-d').forEach(function(d,i){if(S[i?'cr':'xs'])d.open=true;});
$$('.chips',form).forEach(function(c){if(c.id==='pre')return;$$('.chip',c).forEach(function(b){b.onclick=function(){$$('.chip',c).forEach(function(x){x.setAttribute('aria-pressed',x===b);});if(TOOL==='percent'){var D={of:['15','240'],is:['36','240'],ch:['80','100'],off:['200','30']}[b.dataset.v];$('#a').value=D[0];$('#b').value=D[1];}if(TOOL==='dice'){hist=[];$('#rx').replaceChildren();}run();};});});
form.addEventListener('input',run);form.addEventListener('change',function(e){if(e.target.matches('input[inputmode=decimal]')){var v=e.target.value.replace(/[,\s]/g,'');if(v&&isFinite(v)&&Math.abs(v)>=1e4&&TOOL!=='hebrew-date')e.target.value=new Intl.NumberFormat('en-US',{maximumFractionDigits:6}).format(v);}});
form.addEventListener('submit',function(e){e.preventDefault();if($('#go'))$('#go').click();});
if($('#swap'))$('#swap').onclick=function(){var a=$('#a').value;$('#a').value=$('#b').value;$('#b').value=a;run();};
if($('#go'))$('#go').onclick=TOOL==='dice'?doDice:doDraw;
if(TOOL==='currency')rates().then(function(x){RT=x;var l=Object.keys(CUR).filter(function(k){return x.r[k];}).map(function(k){return[k,CUR[k]];});var ok=function(k,d){return S&&S[k]&&x.r[S[k]]?S[k]:d;};opts('a',l,ok('a','USD'));opts('b',l,ok('b','ILS'));run();});
run();
if(TOOL==='units'&&S&&S.a){if($('#a [value="'+S.a+'"]'))$('#a').value=S.a;if($('#b [value="'+S.b+'"]'))$('#b').value=S.b;run();}
})();
