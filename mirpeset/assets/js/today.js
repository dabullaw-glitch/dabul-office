// the today page. every date is a day number (TC), so nothing depends on the clock zone of the device
(function(){
var t=ilToday(),N=TC.day(t.y,t.m,t.d),C=CITIES,city=store.get('city','תל אביב');if(!C[city])city='תל אביב';
var F=function(o){o.timeZone='UTC';var f=new Intl.DateTimeFormat('he-IL',o);return function(n){return f.format(new Date(n*864e5));};};
var fWd=F({weekday:'long'}),fD=F({day:'numeric',month:'long',year:'numeric'}),fS=F({day:'numeric',month:'long'}),fM=F({month:'long',year:'numeric'}),WD=['א','ב','ג','ד','ה','ו','ש'];
var before=function(c){return c==='אילת'?30:C[c][3];},sun=function(n,c,a,rise){var d=TC.ymd(n);return TC.sun(d.y,d.m,d.d,C[c][0],C[c][1],a,rise);};
var inn=function(n){var k=n-N;return k===0?'היום':k===1?'מחר':k===2?'בעוד יומיים':'בעוד '+k+' ימים';};
var heb=function(n){return TC.hebText(TC.toHeb(n));};
/* the coming Shabbat, or the current one until it ends */
var fri=N+(5-t.wd+7)%7;if(t.wd===6&&Date.now()<sun(N,city,8.5))fri=N-1;
$('#wd').textContent=fWd(N);$('#dt').textContent=fD(N);$('#hd').textContent=heb(N);
/* city */
var sel=$('#city');sel.value=city;sel.onchange=function(){city=sel.value;store.set('city',city);place();sky();};
function place(){$('#s1').textContent=ilTime(sun(fri,city,.833)-before(city)*6e4);$('#s1d').textContent=fWd(fri)+', '+fS(fri);$('#s2').textContent=ilTime(sun(fri+1,city,8.5));$('#s2d').textContent=fWd(fri+1)+', '+fS(fri+1);
 var a=sun(N,city,.833,true),b=sun(N,city,.833),m=Math.round((b-a)/6e4);$('#s3').textContent=ilTime(a);$('#s4').textContent=ilTime(b);$('.cn').textContent=city;$('#s4d').textContent='היום נמשך '+Math.floor(m/60)+':'+('0'+m%60).slice(-2)+' שעות';
 var h=TC.holOn(N).map(function(x){return x.name;}).join(', ');$('#ev').textContent=(h?h+'. ':'')+(Date.now()>b?'השמש שקעה, ומתחיל '+heb(N+1):'בשקיעה, בשעה '+ilTime(b)+', מתחיל '+heb(N+1));
 $$('#sh>div').forEach(function(d){d.toggleAttribute('data-me',d.dataset.c===city);});}
$('#sh').append.apply($('#sh'),Object.keys(C).map(function(c){return el('div',{'data-c':c},[el('b',{text:c}),el('span',{},[el('small',{text:'כניסה'}),el('i',{text:ilTime(sun(fri,c,.833)-before(c)*6e4)})]),el('span',{},[el('small',{text:'יציאה'}),el('i',{text:ilTime(sun(fri+1,c,8.5))})])]);}));
/* weather. kept for half an hour; when the service does not answer, today's last answer is shown */
function sky(){var c=city,box=$('#w'),S=store.get('td.w',{}),k=S[c];
 var show=function(j,old){if(c!==city)return;var d=j.daily,l=d.time.map(function(x,i){var p=x.split('-').map(Number);return{n:TC.day(p[0],p[1],p[2]),i:i};}).filter(function(x){return x.n>=N;});if(!l.length)throw 0;$('#wn').textContent=old?'':'עכשיו '+Math.round(j.current.temperature_2m)+'°, '+wcode(j.current.weather_code);
  box.replaceChildren.apply(box,l.map(function(x){var r=d.precipitation_probability_max[x.i];return el('div',{},[el('b',{text:x.n===N?'היום':x.n===N+1?'מחר':fWd(x.n)}),el('small',{text:fS(x.n)}),el('strong',{text:Math.round(d.temperature_2m_max[x.i])+'°'}),el('span',{class:'lo',text:'בלילה '+Math.round(d.temperature_2m_min[x.i])+'°'}),el('span',{class:'wx',text:wcode(d.weather_code[x.i])}),el('small',{text:r===null||r===undefined?'':'סיכוי לגשם '+r+'%'})]);}));$('#wsrc').hidden=false;};
 var no=function(){if(c!==city)return;$('#wn').textContent='';$('#wsrc').hidden=true;box.replaceChildren(el('p',{class:'muted',text:'התחזית לא זמינה כרגע. אפשר לנסות שוב בעוד כמה דקות.'}));};
 if(k&&Date.now()-k.at<18e5){try{show(k.j);return;}catch(e){}}
 box.replaceChildren(el('p',{class:'muted',text:'טוען תחזית'}));$('#wn').textContent='';
 weather(c).then(function(j){show(j);S=store.get('td.w',{});S[c]={at:Date.now(),j:j};store.set('td.w',S);}).catch(function(){try{if(!k)throw 0;show(k.j,true);}catch(e){no();}});}
/* month calendar */
var cur=t.y*12+t.m-1,pickN=N,wide=matchMedia('(min-width:761px)');if(wide.addEventListener)wide.addEventListener('change',function(){month();});
function month(){var y=Math.floor(cur/12),m=cur%12+1,a=TC.day(y,m,1),len=TC.dim(y,m),w=TC.ymd(a).wd,h1=TC.toHeb(a),h2=TC.toHeb(a+len-1);$('#mt').textContent=fM(a);
 $('#mh').textContent=TC.mname(h1.y,h1.m)+(h1.m!==h2.m?(h1.y!==h2.y?' '+TC.gem(h1.y):'')+' ו'+TC.mname(h2.y,h2.m):'')+' '+TC.gem(h2.y);
 var box=$('#cal'),l=WD.map(function(x,i){return el('div',{class:'h','aria-hidden':'true',text:x});});for(var i=0;i<w;i++)l.push(el('div',{class:'e'}));
 for(i=0;i<len;i++)(function(n){var h=TC.toHeb(n),H=TC.holOn(n),x=TC.ymd(n);l.push(el('button',{type:'button',class:(H.some(function(q){return q.off;})?'off ':'')+(H.length?'hol ':'')+(x.wd===6?'sat ':'')+(n===N?'now':''),'aria-pressed':String(n===pickN),'aria-current':n===N?'date':null,'aria-label':fWd(n)+', '+fD(n)+', '+TC.hebText(h)+(H.length?', '+H.map(function(q){return q.name;}).join(', '):''),onclick:function(){pickN=n;$$('#cal button').forEach(function(b){b.setAttribute('aria-pressed','false');});this.setAttribute('aria-pressed','true');day();}},[el('b',{text:x.d}),el('span',{text:h.d===1?TC.mname(h.y,h.m):TC.gem(h.d)}),el('i',{text:H.length&&wide.matches?H[0].name.replace(/^חול המועד .*/,'חול המועד').replace(/^(חנוכה|ראש השנה),.*/,'$1'):''})]));})(a+i);
 for(i=(w+len)%7;i&&i<7;i++)l.push(el('div',{class:'e'}));box.replaceChildren.apply(box,l);if(pickN<a||pickN>=a+len)pickN=N>=a&&N<a+len?N:a;$$('#cal button').forEach(function(b,i){b.setAttribute('aria-pressed',String(a+i===pickN));});day();$('#mp').disabled=cur<=1900*12;$('#mn').disabled=cur>=2100*12+11;}
function day(){var H=TC.holOn(pickN),x=TC.ymd(pickN),b=$('#day'),p=[heb(pickN)];if(H.length)p.push(H.map(function(q){return q.name;}).join(', '));if(x.wd===5)p.push('כניסת שבת ב'+city+' '+ilTime(sun(pickN,city,.833)-before(city)*6e4));if(x.wd===6)p.push('צאת שבת ב'+city+' '+ilTime(sun(pickN,city,8.5)));b.replaceChildren(el('b',{text:fWd(pickN)+', '+fD(pickN)}),el('span',{text:p.join('. ')}));}
$('#mp').onclick=function(){cur--;month();};$('#mn').onclick=function(){cur++;month();};$('#m0').onclick=function(){cur=t.y*12+t.m-1;pickN=N;month();};
sel.addEventListener('change',day);
/* arrows move between the days */
$('#cal').addEventListener('keydown',function(e){var k={ArrowRight:-1,ArrowLeft:1,ArrowUp:-7,ArrowDown:7}[e.key],b=$$('#cal button'),i=b.indexOf(document.activeElement);if(!k||i<0)return;e.preventDefault();if(b[i+k])b[i+k].focus();});
/* holidays of the coming year */
var hy=TC.toHeb(N).y,HL=TC.holidays(hy).concat(TC.holidays(hy+1)).filter(function(h){return(h.main||h.fast)&&h.n+(h.len||1)>N&&h.n<N+366;});
$('#hol').append.apply($('#hol'),HL.map(function(h){return el('div',{},[el('div',{},[el('b',{text:h.name}),el('span',{text:fWd(h.n)+', '+fD(h.n)+(h.len?', '+(h.len===2?'יומיים':h.len+' ימים'):'')})]),el('span',{text:h.n<N?'עכשיו':inn(h.n)})]);}));
/* on this day */
var pk=('0'+t.m).slice(-2)+'-'+('0'+t.d).slice(-2),P=DATA.past[pk];if(P&&t.y>P[0]){$('#past').hidden=false;$('#py').textContent=P[0];$('#ph').textContent='היום לפני '+(t.y-P[0])+' שנים';$('#pt').textContent=P[1];}
place();sky();month();
})();
