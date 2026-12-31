// magazine: share, sketches (filter, my role, size, print), riddle of the day, jokes, greetings, quiz
(function(){'use strict';
var D=window.DATA||{};
function abs(u){return new URL(BASE+u,location.href).href;}
function send(t,u,x){var full=(x||t)+'\n'+u;function copy(){if(!navigator.clipboard)return window.prompt('להעתיק מכאן:',full);navigator.clipboard.writeText(full).then(function(){T('הועתק, אפשר להדביק');},function(){window.prompt('להעתיק מכאן:',full);});}
 if(navigator.share)navigator.share({title:t,text:x||t,url:u}).catch(function(e){if(!e||e.name!=='AbortError')copy();});else copy();}
var sb=$('.mg-sub a[aria-current]');if(sb){var bx=sb.parentNode;bx.scrollLeft+=sb.getBoundingClientRect().left-bx.getBoundingClientRect().left-(bx.clientWidth-sb.offsetWidth)/2;}
var day=$('#rday'),jd=$('#jday'),said='';
$$('.mg-sh').forEach(function(b){b.onclick=function(){var h=$('h1').textContent.trim(),u=location.href.split('#')[0];if(b.dataset.u)return send(b.dataset.t,abs(b.dataset.u));if(day||jd)return send(h,u,said);send(h,u);};});
/* sketches: filter */
var G=$('.sk-g');if(G){var O='',Nn='';var C=$$('.card',G);var show=function(){var k=0;C.forEach(function(c){var on=(!O||c.dataset.o===O)&&(!Nn||c.dataset.n===Nn);c.hidden=!on;if(on)k++;});$('#skc').textContent=k===0?'אין עדיין מערכון כזה. נסו גודל אחר.':k===1?'מערכון אחד':k+' מערכונים';};
 [['#sko',function(v){O=v;}],['#skn',function(v){Nn=v;}]].forEach(function(p){var B=$$(p[0]+' .chip');B.forEach(function(b){b.onclick=function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b);});p[1](b.dataset.v);show();};});});show();}
/* one sketch */
var sc=$('.sk-s');if(sc){var RB=$$('.sk-r button'),f=store.get('skf',19);var size=function(){sc.style.setProperty('--f',f+'px');};if(f!==19)size();
 $$('.sk-z .chip').forEach(function(b){b.onclick=function(){f=Math.max(15,Math.min(30,f+2*b.dataset.z));store.set('skf',f);size();};});
 RB.forEach(function(b,i){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';RB.forEach(function(x){x.setAttribute('aria-pressed',on&&x===b);});var n=0;$$('.ln').forEach(function(l){var m=on&&l.dataset.w.split('|').indexOf(D.roles[i])>=0;l.classList.toggle('me',m);if(m)n++;});if(on)T(D.roles[i]+', '+(n===1?'שורה אחת':n+' שורות'));};});
 $('#skpr').onclick=function(){window.print();};}
/* riddle of the day */
if(day){var t=ilToday(),i=Math.floor(Date.UTC(t.y,t.m-1,t.d)/864e5)%D.rid.length,r=D.rid[i];$('.q',day).textContent=r[0];said='חידת היום: '+r[0];$('#rshow').onclick=function(){$('.a',day).textContent=r[1];this.hidden=true;};}
/* jokes */
if(jd){var L=D.jok,at=Math.floor(Math.random()*L.length);var put=function(){$('.q',jd).textContent=L[at][0];$('.a',jd).textContent=L[at][1];said=L[at][0]+'\n'+L[at][1];};put();$('#jnext').onclick=function(){at=(at+1+Math.floor(Math.random()*(L.length-1)))%L.length;put();};}
/* greetings */
$$('.gr-b').forEach(function(b){b.onclick=function(){var x=$('p',b.closest('.gr-c')).textContent;if(!navigator.clipboard)return window.prompt('להעתיק מכאן:',x);navigator.clipboard.writeText(x).then(function(){T('הברכה הועתקה');},function(){window.prompt('להעתיק מכאן:',x);});};});
/* quiz */
var qz=$('#qz');if(qz&&D.quiz){var q=0,ok=0,Q=D.quiz;var mix=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;};
 var ask=function(){var c=Q[q],done=false,box=el('div',{class:'qz-a'});qz.textContent='';var h=el('p',{class:'qz-q',tabindex:'-1',text:c.q});qz.append(el('p',{class:'qz-n',text:'שאלה '+(q+1)+' מתוך '+Q.length}),h,box);
  mix(c.a).forEach(function(a){var b=el('button',{type:'button',text:a});b.onclick=function(){if(done)return;done=true;var good=a===c.a[0];if(good)ok++;$$('button',box).forEach(function(x){x.disabled=true;if(x.textContent===c.a[0])x.className='ok';});if(!good)b.className='no';
   qz.append(el('p',{class:'qz-e'},[el('b',{text:good?'נכון. ':'לא הפעם. '}),c.why]));var nx=el('button',{type:'button',class:'btn big',text:q+1<Q.length?'לשאלה הבאה':'לתוצאה'});nx.onclick=function(){q++;q<Q.length?ask():end();};qz.append(nx);nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});};box.append(b);});if(q)h.focus({preventScroll:true});};
 var end=function(){var m=ok>=9?'כל הכבוד. מגיע לכם להיות מנחה החידון הבא.':ok>=6?'יפה מאוד. עוד סיבוב אחד ויש עשר.':ok>=3?'התחלה טובה. ההסברים בדרך עוזרים לסיבוב הבא.':'עכשיו אתם יודעים יותר ממה שידעתם לפני עשר דקות.';qz.textContent='';var r=el('p',{class:'qz-r',tabindex:'-1',text:ok+' מתוך '+Q.length});var a=el('button',{type:'button',class:'btn big',text:'עוד פעם'}),s=el('button',{type:'button',class:'btn line big',text:'לשלוח לחברים'});a.onclick=function(){q=ok=0;ask();};s.onclick=function(){send(D.title,location.href.split('#')[0],D.title+': עניתי נכון על '+ok+' מתוך '+Q.length+'. כמה אתם?');};qz.append(r,el('p',{class:'qz-e',text:m}),el('div',{class:'btns'},[a,s]));r.focus({preventScroll:true});};
 $('#qgo').onclick=ask;}
})();
