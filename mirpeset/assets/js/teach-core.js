/* shared by the class tools, teachers/. TC.full, TC.wake, TC.bell, TC.share, TC.get/set.
 Names of pupils: every key here starts with "_". acct.js never copies such keys to an account, so they stay in this browser only. Do not change that */
(function(){'use strict';
var TC=window.TC={},AC=null,lock=null;
TC.get=function(k,d){return store.get('_tc.'+k,d);};TC.set=function(k,v){return store.set('_tc.'+k,v);};
TC.rnd=function(n){var a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n;};
TC.mix=function(l){l=l.slice();for(var i=l.length-1;i>0;i--){var j=TC.rnd(i+1),x=l[i];l[i]=l[j];l[j]=x;}return l;};
TC.b=function(t,fn,c,x){return el('button',Object.assign({type:'button',class:'tc-b '+(c||''),text:t,onclick:fn},x||{}));};
/* a row of choices, one is on. list [[value,label]] */
TC.pick=function(label,list,val,set,show){var g=el('div',{class:'tc-ch',role:'group','aria-label':label});list.forEach(function(x){g.append(el('button',{type:'button','aria-pressed':String(x[0]===val),text:x[1],onclick:function(){$$('button',g).forEach(function(b){b.setAttribute('aria-pressed',String(b===this));},this);set(x[0]);}}));});return show===false?g:el('div',{},[el('span',{class:'tc-l',text:label}),g]);};
TC.snd=TC.get('snd',1);
TC.tone=function(f,d,t,v){if(!TC.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+(t||0);o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.3,n+.02);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d+.05);}catch(e){}};
TC.bell=function(){[0,.9,1.8].forEach(function(t){TC.tone(784,1.5,t,.34);TC.tone(1568,.9,t,.1);});};
TC.good=function(){[523,659,784].forEach(function(f,i){TC.tone(f,.35,i*.1,.2);});};
TC.sndBtn=function(c){var b=TC.b(TC.snd?'צליל: פועל':'צליל: כבוי',function(){TC.snd=TC.snd?0:1;TC.set('snd',TC.snd);b.textContent=TC.snd?'צליל: פועל':'צליל: כבוי';if(TC.snd)TC.tone(784,.6);},c);return b;};
TC.toggleFull=function(r){if(document.fullscreenElement)document.exitFullscreen();else if(r.requestFullscreen)r.requestFullscreen().catch(function(){T('הדפדפן הזה לא מאפשר מסך מלא');});};
TC.full=function(r,c){if(!document.fullscreenEnabled)return el('span',{hidden:''});var b=TC.b('מסך מלא',function(){TC.toggleFull(r);},c);document.addEventListener('fullscreenchange',function(){b.textContent=document.fullscreenElement?'לצאת ממסך מלא':'מסך מלא';});return b;};
/* the screen of the computer stays on */
TC.wake=function(on){if(!on){if(lock){lock.release().catch(function(){});lock=null;}return;}if(navigator.wakeLock&&!lock)navigator.wakeLock.request('screen').then(function(l){lock=l;l.addEventListener('release',function(){lock=null;});}).catch(function(){});};
TC.copy=function(t,ok){function old(){var a=el('textarea',{style:'position:fixed;top:0;opacity:0'});a.value=t;document.body.append(a);a.select();var r=false;try{r=document.execCommand('copy');}catch(e){}a.remove();T(r?ok:'ההעתקה לא הצליחה');}if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){T(ok);},old);else old();};
/* is somebody typing now */
TC.typing=function(e){return/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||!!$('dialog[open]');};
/* send this page to another teacher */
$$('[data-send]').forEach(function(b){b.onclick=function(){var u=location.href.split(/[?#]/)[0],t=b.dataset.send;if(navigator.share)navigator.share({title:document.title,text:t,url:u}).catch(function(){});else TC.copy(t+'\n'+u,'הקישור הועתק. אפשר להדביק בקבוצה של הצוות');};});
})();
