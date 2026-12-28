// shared by חלונות, ארבעה שולחנות and סודוקו יומי: sound, sparks, keyboard letters, and the end of a game
(function(){'use strict';
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,AC=null,D=window.DC={calm:RM};
D.tone=function(f,t,d,v,type,to){if(!window.Shell||!Shell.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),q=AC.createGain(),n=AC.currentTime+(t||0);o.type=type||'sine';o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(v,n+.01);q.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(q).connect(AC.destination);o.start(n);o.stop(n+d+.05);}catch(e){}};
// short wooden noise: shutters, cards
D.knock=function(t,f,v){if(!window.Shell||!Shell.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var n=AC.currentTime+(t||0),L=AC.sampleRate*.09|0,b=AC.createBuffer(1,L,AC.sampleRate),x=b.getChannelData(0);for(var i=0;i<L;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/L,3);var s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f||700;q.Q.value=1.4;g.gain.value=v||.5;s.connect(q).connect(g).connect(AC.destination);s.start(n);}catch(e){}};
D.chord=function(l,gap,v){l.forEach(function(f,i){D.tone(f,i*(gap||.1),.7,v||.1,'triangle');D.tone(f*2,i*(gap||.1),.5,(v||.1)*.3);});};
D.wait=function(ms){return new Promise(function(r){setTimeout(r,RM?0:ms);});};
var FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'},END={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'},KEY={KeyT:'א',KeyC:'ב',KeyD:'ג',KeyS:'ד',KeyV:'ה',KeyU:'ו',KeyZ:'ז',KeyJ:'ח',KeyY:'ט',KeyH:'י',KeyF:'כ',KeyK:'ל',KeyN:'מ',KeyB:'נ',KeyX:'ס',KeyG:'ע',KeyP:'פ',KeyM:'צ',KeyE:'ק',KeyR:'ר',KeyA:'ש',Comma:'ת',KeyL:'כ',KeyO:'מ',KeyI:'נ',Semicolon:'פ',Period:'צ'};
D.letter=function(e){return FIN[e.key]||(/^[א-ת]$/.test(e.key)?e.key:KEY[e.code]||'');};
D.word=function(w){var z=w.slice(-1);return/^(סירופ|קטשופ|גאלופ)$/.test(w)?w:w.slice(0,-1)+(END[z]||z);};
// warm sparks that rise from a box and fade
D.sparks=function(from,n){var c=$('#fx');if(RM||!c)return;var r=c.getBoundingClientRect(),b=from.getBoundingClientRect(),P=Math.min(2,devicePixelRatio||1),g=c.getContext('2d'),q=[],s=performance.now();c.width=r.width*P;c.height=r.height*P;c.style.width=r.width+'px';c.style.height=r.height+'px';for(var i=0;i<(n||70);i++)q.push({x:b.left-r.left+Math.random()*b.width,y:b.top-r.top+b.height*(.2+Math.random()*.8),v:30+Math.random()*90,w:Math.random()*6.3,s:1+Math.random()*2.6,t:Math.random()*1.4,l:1.8+Math.random()*2.2});
 (function f(n){var t=(n-s)/1000,live=0;g.setTransform(P,0,0,P,0,0);g.clearRect(0,0,r.width,r.height);g.globalCompositeOperation='lighter';q.forEach(function(p){var a=t-p.t;if(a<0){live=1;return;}if(a>p.l)return;live=1;var k=a/p.l,x=p.x+Math.sin(a*1.6+p.w)*14,y=p.y-p.v*a;g.globalAlpha=Math.max(0,Math.sin(k*3.14159))*.9;g.fillStyle='#FFD98A';g.beginPath();g.arc(x,y,p.s,0,7);g.fill();g.globalAlpha*=.25;g.beginPath();g.arc(x,y,p.s*3.4,0,7);g.fill();});if(live)requestAnimationFrame(f);else g.clearRect(0,0,r.width,r.height);})(s);};
/* the end: o={g,n,rec,kick,title,line,body:[nodes],share:{...},back:fn}. gives one node */
D.end=function(o){var r=o.rec,c=CH.read(),v=el('div',{class:'dc-e'},[el('p',{class:'dc-k',text:o.kick}),el('h2',{tabindex:'-1',text:o.title}),o.line?el('p',{class:'dc-ln',text:o.line}):'']);
 if(c&&c.g===o.g&&c.d===o.n)v.append(el('p',{class:'dc-vs',text:r.s>c.s?'ניצחת את '+c.n+', '+r.s+' מול '+c.s:r.s===c.s?'תיקו עם '+c.n+', '+r.s+' מול '+c.s:c.n+' עדיין בראש, '+c.s+' מול '+r.s}));
 v.append(el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:'לשתף ולהזמין',onclick:function(){Share.open(Object.assign({title:DAY.NAMES[o.g],day:o.n,cta:'אפשר לנצח אותי?',pic:Share.PIC[o.g],url:CH.make(o.g,o.n,r.s,store.get('myname',''))},o.share()));}})].concat(o.btns||[])));
 (o.body||[]).forEach(function(x){if(x)v.append(x);});
 var lg=!r.pr&&o.n>DAY.now()-7&&leagueRow(o.n,o.g,r.s);if(lg)v.append(lg);
 v.append(dayEnd(o.g),el('details',{class:'dc-nm'},[el('summary',{text:'השם שיופיע באתגר'}),nameField()]));return v;};
// someone sent a challenge: shown once, when the curtain opens
D.challenge=function(g,play){if(!CH.read()||CH.read().g!==g)return;function go(){var d,b=challengeBox(g,function(n){d.close();play(n);});if(!b)return;d=Shell.dialog('הזמינו אותך לשחק',b,[el('button',{type:'button',class:'btn',text:'קדימה',onclick:function(){d.close();}})]);d.classList.add('dc-dl');}if($('#curt')&&!$('#curt').hidden)Shell.on('open',go);else go();window.addEventListener('hashchange',go);};
})();
