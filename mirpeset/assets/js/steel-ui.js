// steel city: what all its pages share. header numbers, the next step, dialogs, sound, saving
(function(){
var U=window.U={},P=(document.location.pathname.match(/steel\/(?:([a-z]+)\/)?[^/]*$/)||[])[1]||'';
U.page='steel/'+(P?P+'/':'');U.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
U.img=function(n){return BASE+'img/'+n;};
U.pic=function(k){return U.img('s_b_'+(k==='parts'?'gears':k)+(k==='store'||k==='port'?'':'_'+S.tier(k))+'.jpg');};
U.set=function(e,t){t=String(t);if(e&&e.textContent!==t)e.textContent=t;};
U.dis=function(e,d){if(e&&e.disabled!==!!d)e.disabled=!!d;};
// ---- sound, silent until the player turns it on
var ac;function tone(f,t,d,type,v,to){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02);}
function noise(t,d,v,f){var n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(var i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(q);q.connect(g);g.connect(ac.destination);s.start(t);}
U.snd=function(k){if(!S.s.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var t=ac.currentTime;({pour:function(){noise(t,.7,.35,1400);tone(90,t,.5,'sine',.25,55);},best:function(){noise(t,.8,.35,2400);[523,659,784].forEach(function(f,i){tone(f,t+i*.07,.5,'triangle',.12);});},sell:function(){tone(1180,t,.12,'triangle',.12);tone(1570,t+.06,.2,'triangle',.12);},up:function(){tone(210,t,.16,'square',.06);noise(t,.12,.3,3200);tone(420,t+.12,.3,'triangle',.14);},hit:function(){noise(t,.18,.4,1800);tone(140,t,.16,'square',.09,60);},big:function(){noise(t,.45,.55,900);tone(80,t,.4,'sawtooth',.16,38);},heal:function(){tone(640,t,.25,'sine',.12,960);},win:function(){[392,523,659,784].forEach(function(f,i){tone(f,t+i*.11,.4,'triangle',.14);});},lose:function(){[330,262,196].forEach(function(f,i){tone(f,t+i*.16,.4,'triangle',.12);});},cmd:function(){noise(t,.3,.25,5000);tone(300,t,.2,'sine',.12,600);}}[k]||function(){})();}catch(e){}};
U.sndBtn=function(b){function d(){b.setAttribute('aria-pressed',!!S.s.snd);U.set($('em',b)||b,S.s.snd?'פועל':'כבוי');}b.onclick=function(){S.s.snd=!S.s.snd;S.save();d();U.snd('sell');};d();};
// ---- dialog. parts are safe elements, never raw html
U.dialog=function(t,parts,btns){var d=el('dialog',{class:'st-d','aria-label':t},[el('h2',{text:t})].concat(parts));if(btns&&btns.length)d.append(el('div',{class:'btns'},btns.map(function(b){return el('button',{type:'button',class:'btn'+(b[2]?' '+b[2]:''),text:b[0],onclick:function(){d.close();if(b[1])b[1]();}});})));d.addEventListener('close',function(){d.remove();if(U.after)U.after();});d.addEventListener('click',function(e){if(e.target===d)d.close();});document.body.append(d);d.showModal();return d;};
U.row=function(a,b){return el('div',{class:'row'},[el('b',{text:a}),typeof b==='string'?el('em',{text:b}):b]);};
// ---- light up a place on the page
U.lit=function(sel){var e=$(sel);if(!e)return;e.scrollIntoView({block:'center',behavior:U.calm?'auto':'smooth'});e.classList.remove('lit');void e.offsetWidth;e.classList.add('lit');setTimeout(function(){e.classList.remove('lit');},4600);var f=e.matches('button')?e:$('button:not(:disabled)',e);if(f)f.focus({preventScroll:true});};
var lastC=-1;function head(){var c=Math.floor(S.s.coins);if(c!==lastC){lastC=c;$$('[data-coins]').forEach(function(e){U.set(e,S.fmt(c));});}$$('[data-cores]').forEach(function(e){U.set(e,S.fmt(S.s.cores));});}
U.head=head;
var gs=null;function guide(){var g=$('#guide'),x=S.step();if(!g)return;if(!x){g.hidden=true;return;}if(gs===S.s.step&&!g.hidden)return;gs=S.s.step;g.hidden=false;$('#gtext').textContent=x[0];$('#gpay').textContent=[x[4]?S.fmt(x[4])+' מטבעות':'',x[5]?(x[5]===1?'ליבה':x[5]+' ליבות'):''].filter(Boolean).join(' ו');$('#ggo').onclick=function(){if(x[1]===U.page){if(U.goto)U.goto(x[2]);U.lit(x[2]);}else location.href=BASE+x[1]+x[2];};}
var tq=[],tb=false;U.toast=function(m){if(tq.length<4)tq.push(m);if(!tb)nx();};function nx(){var m=tq.shift();if(!m){tb=false;return;}tb=true;T(m);setTimeout(nx,1900);}
// after every action: rewards, saving, drawing
U.act=function(){var x,n=0;while(n++<30&&(x=S.next())){U.toast('נעשה. קיבלתם '+[x[4]?S.fmt(x[4])+' מטבעות':'',x[5]?(x[5]===1?'ליבה אחת':x[5]+' ליבות'):''].filter(Boolean).join(' ו'));}S.newAch().forEach(function(a){U.toast('הישג חדש: '+a[1]+', '+(a[4]===1?'ליבה':a[4]+' ליבות'));});if(S.s.news){var w=S.s.news;S.s.news=null;U.toast(w.k==='sent'?'החוזה עם '+w.who+' הושלם מהמחסן: '+S.fmt(w.c)+' מטבעות':'הזמן של '+w.who+' נגמר'+(w.c?'. שולם חצי על מה שנמסר':''));}S.save();head();guide();if(U.draw)U.draw();};
function away(){var a=S.s.away;S.s.away=null;if(!a||a.dt<600)return;var g=a.got,l=[];['coal','ore','steel','parts'].forEach(function(k){if(g[k]>=1)l.push(U.row(S.GOODS[k][0],S.fmt(g[k])));});if(a.sold>=1)l.push(U.row('נמכר לבד, במטבעות',S.fmt(a.sold)));if(!l.length)return;U.dialog('העיר עבדה בלעדיכם',[el('p',{class:'muted',text:'עברו '+(a.dt>=3600?Math.round(a.dt/360)/10+' שעות':Math.round(a.dt/60)+' דקות')+'. זה מה שנכנס:'})].concat(l,Object.keys(S.GOODS).some(function(k){return S.s.res[k]>=S.cap(k)-1;})&&!S.s.auto?[el('p',{class:'muted',style:'margin-top:12px',text:'המחסן התמלא בדרך. מחסן גדול יותר ייתן לעיר לעבוד זמן רב יותר.'})]:[]),[['לחזור לעבודה']]);}
var lastSave=0,open=true;
U.start=function(){S.sync();U.act();away();if(location.hash&&$(location.hash)){if(U.goto)U.goto(location.hash);setTimeout(function(){U.lit(location.hash);},350);}
setInterval(function(){if(document.hidden)return;S.sync();var x=S.step();if(x&&x[3](S.s)||S.s.news){U.act();}head();if(U.live)U.live();if(Date.now()-lastSave>5000){lastSave=Date.now();S.save();}},500);};
function keep(){if(open){S.sync();S.save();}}
document.addEventListener('visibilitychange',function(){if(document.hidden)keep();else{S.load();S.sync();U.act();away();}});addEventListener('pagehide',keep);
addEventListener('pageshow',function(e){if(e.persisted){S.load();S.sync();U.act();}});
addEventListener('storage',function(e){if(e.key==='mrp.steel'&&document.hidden)S.load();});
})();
