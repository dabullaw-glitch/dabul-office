// the front page: world of the week, games of today, how much time, riddle, goals. store, DAY, META come from site.js, dor-common.js, meta.js
(function(){'use strict';
var t=ilToday(),d=new Date(Date.UTC(t.y,t.m-1,t.d,12)),w=Math.floor((Date.UTC(t.y,t.m-1,t.d)/864e5+4)/7);
function mod(a,n){return(a%n+n)%n;}
// the line under the menu
$('#i1').textContent=new Intl.DateTimeFormat('he-IL',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(d);$('#i1s').textContent=heb(t.y,t.m,t.d).text;
var a=shabbat('תל אביב');$('#i2').replaceChildren(t.wd===6?'צאת השבת בתל אביב ':'כניסת שבת בתל אביב ',el('b',{text:t.wd===6?a.out:a.in}));
var h=nextHoliday();if(h)$('#i3').replaceChildren(h.name+' ',el('b',{text:h.days===0?'היום':h.days===1?'מחר':h.days===2?'בעוד יומיים':'בעוד '+h.days+' ימים'}));
// go on where you stopped
var L=store.get('last',null),hc=$('#hc');if(L&&typeof L.u==='string'&&typeof L.n==='string'&&/^[a-z0-9][a-z0-9\/-]*\/$/.test(L.u)){hc.textContent='להמשיך: '+L.n;hc.href=BASE+L.u;hc.hidden=false;}
// another world every week
var W=$$('.lead'),wi=mod(w+2,W.length);W.forEach(function(x,i){x.hidden=i!==wi;});var li=$('img',W[wi]);if(li)li.loading='eager';
// big and quick games of the week
var B=$$('.gg .big');B.forEach(function(x,i){x.hidden=i!==mod(w,B.length);});
var K=$$('.gg .s'),n=K.length;K.forEach(function(c,i){c.hidden=mod(i-w*4,n)>(innerWidth>760?7:8);});
// how much time
var T=$$('.pi button'),G=$$('.tg');T.forEach(function(b,i){b.onclick=function(){T.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);G[j].hidden=i!==j;});store.set('timepick',i);};});
var tp=store.get('timepick',1);if(tp>=0&&tp<T.length&&tp!==1)T[tp].onclick();
// riddle of the day, the same one as in riddles/
var r=DATA.rid[Math.floor(Date.UTC(t.y,t.m-1,t.d)/864e5)%DATA.rid.length],ra=$('#ra');$('#rq').textContent=r[0];ra.onclick=function(){var on=ra.dataset.on;ra.textContent=on?'לגלות את התשובה':r[1];ra.dataset.on=on?'':'1';};
// which games of today are done
function day(){var k=DAY.now(),c=0,l=$$('.gd .r');l.forEach(function(x){var g=/games\/([\w-]+)\//.exec(x.href),q=g&&DAY.rec(g[1],k),on=!!q&&!q.pr;x.classList.toggle('ok',on);var s=$('.sr',x);if(s)s.remove();if(on){c++;x.append(el('span',{class:'sr',text:', סיימתם היום'}));}});
 $('#dn').textContent=c===l.length?'סיימתם את כולם':c?'סיימתם '+c+' מתוך '+l.length:l.length+' משחקים קצרים';if(window.streakBar)try{if(DAY.run())streakBar($('#run'));}catch(e){}}
function left(){var m=Math.ceil(DAY.leftMs()/6e4),q=Math.round(m/60);$('#left').textContent='חדשים בעוד '+(m<60?DAY.left():q===1?'שעה':q===2?'שעתיים':q+' שעות');}
function goals(){var f=META.feast(),k=META.week(),o=f&&!f.done?f:k;$('#wkh').textContent=f&&!f.done?f.n+', שלוש משימות':'שלוש מטרות לשבוע';$('#wkp').textContent=f&&!f.done?f.line:k.done?'השבוע הזה הושלם. מטרות חדשות ביום ראשון.':'מי שמשלים את שלושתן מקבל שבוע מלא בארון. '+(k.left===1?'היום האחרון.':k.left===2?'נשארו יומיים.':'נשארו '+k.left+' ימים.');$('#wkl').textContent='';$('#wkl').append(META.rows(o.l));if(f&&!sessionStorage.getItem('mrp.petal')){sessionStorage.setItem('mrp.petal','1');META.petals(f.c);}}
function chal(){var b=$('#chb');if(!b||!window.CHAL)return;try{var s=CHAL.state();if(s.done){$('#chl').textContent='התוצאה שלכם היום: '+s.score+' מתוך 100'+(s.streak>1?', '+s.streak+' ימים ברצף':'')+'. עכשיו תור החברים.';b.textContent='לתוצאה ולשיתוף';}else if(s.round){b.textContent='להמשיך את האתגר';}}catch(e){}}
function all(){day();left();chal();try{goals();}catch(e){}}
all();setInterval(left,20000);DAY.watch(day);addEventListener('pageshow',function(e){if(e.persisted)all();});
})();
