// Kingdom: shared page parts. UI.item card, UI.dlg window, UI.create first visit, UI.snd sound, UI.flag, UI.news achievements
(function(){
var s=K.s,D=K.D,IMG=BASE+'img/';
var ST={atk:'התקפה',def:'הגנה',agi:'זריזות',luck:'מזל'};
var UI=window.UI={IMG:IMG,ST:ST,
heroPic:function(){return IMG+(s.hero==='m'?'k_hero2.webp':'k_hero.webp');},
nm:function(){return s.name||(s.hero==='m'?'איתן':'מאיה');},
b:function(t,kind,f,o){o=o||{};var a={type:'button',class:'btn '+(kind||''),text:t,onclick:f};for(var k in o)a[k]=o[k];return el('button',a);},
// a window. kids is a list of nodes. returns the dialog
dlg:function(label,kids,cls){var d=el('dialog',{class:'k-dlg '+(cls||''),'aria-label':label},kids);document.body.append(d);var h=$('h2',d);if(h){h.setAttribute('tabindex','-1');h.setAttribute('autofocus','');}d.addEventListener('close',function(){d.remove();});d.addEventListener('click',function(e){if(e.target===d&&!d.dataset.lock)d.close();});d.showModal();return d;},
rar:function(w){return el('span',{class:'k-rar',style:'color:'+D.RAR[w.r][2],text:D.RAR[w.r][0]});},
stat:function(w){var k=D.ITEMS[w.i][0];return D.SLOTS[k][1]+' '+K.val(k,w);},
extra:function(w){var x=K.extra(w),a=[];for(var k in x)a.push(ST[k]+' +'+x[k]);return a.join(', ');},
plus:function(w){return w.l?' +'+w.l:'';},
nameOf:function(w){return D.ITEMS[w.i][1]+UI.plus(w);},
glow:function(w){var l=w.l||0;return l>=13?' g3':l>=9?' g2':l>=5?' g1':'';},
// stronger or weaker than what is worn: the same words and colours in the bag, the weapon house, the market and the road
cmp:function(w){var df=K.better(w);return df>0?el('em',{class:'k-up',text:'▲ חזק יותר ב־'+df}):df<0?el('em',{class:'k-dn',text:'▼ חלש יותר ב־'+(-df)}):el('em',{class:'k-eq',text:'שווה למה שעליך'});},
item:function(w,f,o){o=o||{};var d=D.ITEMS[w.i];var n=el(f?'button':'div',{class:'item k-item r'+w.r+UI.glow(w),type:f?'button':null,'aria-pressed':o.on===undefined?null:String(o.on),onclick:f||function(){}},[el('img',{src:IMG+d[2],alt:'',loading:'lazy'}),el('span',{class:'lv',text:o.tag||(w.n?'חדש':w.l?'+'+w.l:'')}),el('div',{},[el('b',{text:d[1]}),UI.rar(w),el('small',{text:UI.stat(w)}),o.cmp?UI.cmp(w):''])]);return n;},
// what makes this piece special
does:function(w){var a=[],f=D.WF[w.i],t=D.TIER[D.tier(w.i)-1];if(f){a.push([D.FAM[f][0],D.FAM[f][1]]);if(t[3])a.push([t[0],t[4]]);}var x=UI.extra(w);if(x)a.push(['תוספת',x]);return a;},
doesList:function(w){var a=UI.does(w);return a.length?el('ul',{class:'k-does'},a.map(function(x){return el('li',{},[el('b',{text:x[0]+': '}),x[1]]);})):'';},
// one item from the bag, with what it changes
open:function(w,done){var d=D.ITEMS[w.i],k=d[0],old=s.wear[k],n=K.val(k,w),c=K.val(k),mc=K.movep(w),ml=Math.min(old.l||0,K.cap(w)-1),n2=mc?K.val(k,w,ml+1):n,df=n2-c,hi=s.lvl<d[3];w.n=0;K.save();
var bt=[];if(hi)bt.push(el('p',{class:'k-up no',text:'אפשר ללבוש מרמה '+d[3]}));else{if(mc)bt.push(UI.b('ללבוש ולהעביר +'+ml+', '+mc+' זהב',n2>=c?'':'night',function(){K.wear(w,1);UI.snd('clang');g.close();T(UI.nameOf(w)+' עליך');done();},s.gold<mc?{disabled:''}:{}));bt.push(UI.b(mc?'ללבוש בלי להעביר':'ללבוש',mc||n<c?'night':'',function(){K.wear(w);UI.snd('clang');g.close();T(UI.nameOf(w)+' עליך');done();}));}
bt.push(UI.b('למכור ב־'+K.sellp(w)+' זהב','night',function(){var p=K.sell(w);UI.snd('coin');g.close();T('נמכר. קיבלת '+p+' זהב');done();}),UI.b('לפרק ל־'+K.ironp(w)+' ברזל','night',function(){var p=K.melt(w);UI.snd('clang');g.close();T('פורק. קיבלת '+p+' ברזל');done();}));if(w.r>=1&&window.KN&&KN.on())bt.push(UI.b('למכור לשחקנים','night',function(){g.close();KN.offer(w,done);}));
var g=UI.dlg(d[1],[el('div',{class:'k-two'},[el('img',{src:IMG+d[2],alt:'',class:'k-bigpic r'+w.r+UI.glow(w)}),el('div',{},[el('h2',{text:UI.nameOf(w)}),el('p',{},[UI.rar(w),', '+D.SLOTS[k][0]+', רמה '+d[3]]),el('p',{class:'k-num',text:D.SLOTS[k][1]+' '+n+(n2>n?', ועם החיזוקים '+n2:'')}),el('p',{class:'muted',text:'עכשיו: '+UI.nameOf(old)+', '+D.SLOTS[k][1]+' '+c}),el('p',{class:df>0?'k-up':'muted',text:df>0?'שיפור של '+df:df<0?'חלש יותר ב־'+-df:'אותו כוח'})])]),UI.doesList(w),el('div',{class:'k-btns'},bt)]);},
// what was won: list of lines
gains:function(o){var a=[];if(o.xp)a.push(['ניסיון','+'+o.xp]);if(o.gold)a.push(['זהב',(o.gold>0?'+':'')+o.gold]);if(o.hp)a.push(['חיים',(o.hp>0?'+':'')+o.hp]);if(o.en)a.push(['כוח',(o.en>0?'+':'')+o.en]);if(o.pot)a.push(['שיקויים','+'+o.pot]);if(o.rest)a.push(['מנוחה קצרה, חיים','+'+o.rest]);return a.length?el('div',{class:'k-gain'},a.map(function(x){return el('span',{},[x[0]+' ',el('b',{dir:'ltr',text:x[1]})]);})):el('span');},
found:function(w){return el('div',{class:'k-found'},[el('img',{src:IMG+D.ITEMS[w.i][2],alt:'',class:'r'+w.r}),el('div',{},[el('b',{text:D.ITEMS[w.i][1]}),el('p',{},[UI.rar(w),', '+UI.stat(w)]),el('p',{class:K.better(w)>0?'k-up':'muted',text:K.better(w)>0?'חזק יותר ממה שלבשת. מחכה בתיק':'נכנס לתיק'})])]);},
train:function(done){if(!s.free)return'';return el('div',{class:'k-train'},[el('p',{class:'lab',text:s.free===1?'נקודת אימון אחת. במה להתחזק?':s.free+' נקודות אימון. במה להתחזק?'}),el('div',{class:'opts'},[['atk','התקפה +3'],['hp','חיים +14'],['agi','זריזות +2']].map(function(x){return el('button',{type:'button',class:'opt',text:x[1],onclick:function(){if(K.train(x[0])){UI.snd('up');done();}}});}))]);},
level:function(up){if(!up)return'';var l=s.lvl,op=K.opened(l),fo=[];for(var k in D.FOES)if(D.FOES[k].lvl===l&&!D.FOES[k].boss)fo.push(D.FOES[k].n);D.MATES.forEach(function(m){if(m.lvl===l)fo.push(m.n.split(',')[0]+' באולם המגדל');});var t=[];if(op.length)t.push('נפתח במפה: '+op.join(', '));if(fo.length)t.push('חדש: '+fo.join(', '));
return el('div',{class:'k-lvl'},[el('b',{class:'gt',text:'עלית לרמה '+l}),el('p',{text:'החיים והכוח התמלאו.'+(t.length?' '+t.join('. ')+'.':'')})]);},
// new achievements, one message at a time
news:function(){var n=K.check();if(!n.length)return;UI.snd('up');n.forEach(function(a,i){setTimeout(function(){T('הישג: '+a[1]+'. קיבלת '+a[5]+' זהב');},500+i*2700);});},
flag:function(f,cls){f=f||{s:0,p:0,a:0,b:1,e:0,c:0};var C=UI.COL,N='http://www.w3.org/2000/svg',x=document.createElementNS(N,'svg'),id='kf'+Math.random().toString(36).slice(2,8);x.setAttribute('viewBox','0 0 200 250');x.setAttribute('class',cls||'k-flag');x.setAttribute('aria-hidden','true');
function a(t,o,p){var n=document.createElementNS(N,t);for(var k in o)n.setAttribute(k,o[k]);(p||x).append(n);return n;}
var df=a('defs',{}),cp=a('clipPath',{id:id},df);a('path',{d:['M18 14H182V214Q141 228 100 216T18 214Z','M18 14H182V238L100 200 18 238Z','M18 14H182V170L100 240 18 170Z'][f.s]},cp);
var gr=a('linearGradient',{id:id+'g',x1:0,x2:1,y1:0,y2:0},df);[[0,'#000',.42],[.14,'#fff',.12],[.3,'#000',.26],[.46,'#fff',.14],[.62,'#000',.24],[.8,'#fff',.1],[1,'#000',.42]].forEach(function(z){a('stop',{offset:z[0],'stop-color':z[1],'stop-opacity':z[2]},gr);});
var g2=a('linearGradient',{id:id+'v',x1:0,x2:0,y1:0,y2:1},df);[[0,.36],[.16,0],[.7,0],[1,.4]].forEach(function(z){a('stop',{offset:z[0],'stop-color':'#000','stop-opacity':z[1]},g2);});
var g=a('g',{'clip-path':'url(#'+id+')'});a('rect',{x:0,y:0,width:200,height:250,fill:C[f.a][1]},g);
var B=C[f.b][1];if(f.p===1)a('rect',{x:100,y:0,width:100,height:250,fill:B},g);if(f.p===2)a('path',{d:'M0 250 200 0V250Z',fill:B},g);if(f.p===3)a('rect',{x:0,y:0,width:200,height:66,fill:B},g);if(f.p===4){a('rect',{x:18,y:0,width:26,height:250,fill:B},g);a('rect',{x:156,y:0,width:26,height:250,fill:B},g);}
var e=UI.EMB[f.e],m=a('g',{transform:'translate(100 118) scale(4.300) translate(-12 -12)',fill:['#E3B255','#F2EADA','#15110E'][f.c],'fill-rule':'evenodd'},g);a('path',{d:e[1]},m);
a('rect',{x:0,y:0,width:200,height:250,fill:'url(#'+id+'g)'},g);a('rect',{x:0,y:0,width:200,height:250,fill:'url(#'+id+'v)'},g);
a('rect',{x:4,y:6,width:192,height:9,fill:'#6B4A25'});a('rect',{x:4,y:6,width:192,height:3,fill:'#A57A41'});a('circle',{cx:5,cy:10.500,r:7,fill:'#C2913F'});a('circle',{cx:195,cy:10.500,r:7,fill:'#C2913F'});return x;},
COL:[['אדום יין','#7A1C1C'],['כחול לילה','#1D3150'],['ירוק זית','#4A5426'],['זהב','#B98528'],['שמנת','#DCCFB4'],['פחם','#26231F'],['טורקיז','#1F6163'],['סגול','#49305A']],
EMB:[['מגדל','M6 22V9H4.500V3H8v2h2.500V3h3v2H16V3h3.500v6H18v13zM10 22v-5a2 2 0 0 1 4 0v5z'],['כוכב','M12 1.500 14.300 8.200 20.500 4.800 16.900 10.900 22.500 13.200 16.500 14.700 18.500 21.300 12 17.500 5.500 21.300 7.500 14.700 1.500 13.200 7.100 10.900 3.500 4.800 9.700 8.200z'],['סהר','M16.500 3A9.500 9.500 0 1 0 21 17.500 8 8 0 1 1 16.500 3z'],['ענף זית','M11.200 23C11 15 12.500 8 16 2l1.300.7C14.200 8.500 12.800 15 12.900 23zM13 8.500C9 9 6.500 7.500 5.500 4.500 9.500 3.500 12.300 5 13 8.500zM12 15c-4 .7-6.700-.6-8-3.500C8 10 11 11.500 12 15zM14.500 12c2-3.200 4.700-4.200 7.500-3-1.300 3.500-4 4.600-7.500 3zM13.200 19c2-3 4.800-3.800 7.500-2.400-1.500 3.200-4.200 4-7.500 2.400z'],['גלים','M1.500 8c3-4 6-4 9 0s6 4 9 0l3 2.200c-4.600 6-9.700 6-14.300 0C6.500 8 5.500 8 3.800 10.200zM1.500 16c3-4 6-4 9 0s6 4 9 0l3 2.200c-4.600 6-9.700 6-14.300 0-1.700-2.200-2.700-2.200-4.400 0z'],['כתר','M2 7l5 4.500L12 3l5 8.500L22 7l-2.300 12H4.300zM4.500 20.500h15V22h-15z'],['שתי חרבות','M3 2l3 .6L17 15l2-1.600 1.300 1.300-2 2 3.200 3.200-1.600 1.600-3.200-3.200-2 2-1.300-1.300L15 17 2.600 5.500zM21 2l-3 .6-4.500 5 1.900 2.100 6-4.700zM9 17l-2-1.700 1.900-2.200 2 1.900zM5 13.400l-1.300 1.300 2 2-3.200 3.200 1.600 1.600 3.200-3.200 2 2 1.300-1.300z'],['שמש','M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4.900 3.500 7.700 6.300 6.300 7.700 3.500 4.900zM17.700 16.300l2.800 2.800-1.400 1.400-2.800-2.800zM19.100 3.500l1.400 1.400-2.800 2.800-1.400-1.400zM6.300 16.300l1.400 1.400-2.800 2.800-1.400-1.400z']],
// first visit: who are you
create:function(done){var h=s.hero,inp=el('input',{class:'in k-in',id:'kname',maxlength:'12',autocomplete:'off',placeholder:'מאיה'});var bs=[['w','k_hero.webp','הלוחמת','מאיה'],['m','k_hero2.webp','הלוחם','איתן']].map(function(x){return el('button',{type:'button',class:'k-who','aria-pressed':String(h===x[0]),'aria-label':x[2],onclick:function(){h=x[0];inp.placeholder=x[3];bs.forEach(function(b,i){b.setAttribute('aria-pressed',String('wm'[i]===h));});}},[el('img',{src:IMG+x[1],alt:''}),el('b',{text:x[2]})]);});
var ok=false,go=function(){ok=true;d.close();};
var d=UI.dlg('בחירת גיבור',[el('h2',{class:'gt',text:'מי יוצא לדרך?'}),el('p',{class:'muted',text:'השער של עיר שבעת המגדלים נפתח הבוקר. בחרו דמות ותנו לה שם.'}),el('div',{class:'k-whos'},bs),el('form',{class:'k-form',onsubmit:function(e){e.preventDefault();go();}},[el('label',{for:'kname',text:'השם שלי'}),inp,el('button',{type:'submit',class:'btn big full',id:'kgo',text:'לצאת לדרך'})])],'k-create');d.dataset.lock=1;
d.addEventListener('close',function(){s.hero=h;s.name=inp.value.replace(/\s+/g,' ').trim().slice(0,12);s.made=1;K.save();done(ok);});},
// sound, made on the spot. off until the player turns it on
son:store.get('ksnd',false),
sbtn:function(b){function t(){b.textContent=UI.son?'צליל דולק':'צליל כבוי';b.setAttribute('aria-pressed',String(UI.son));}t();b.onclick=function(){UI.son=!UI.son;store.set('ksnd',UI.son);t();UI.snd('clang');};},
snd:function(k){if(!UI.son)return;try{var A=UI.ac=UI.ac||new(window.AudioContext||window.webkitAudioContext)(),t=A.currentTime+.01,M=UI.mg;if(A.state==='suspended')A.resume();if(!M){M=UI.mg=A.createGain();M.gain.value=.5;var c=A.createDynamicsCompressor();M.connect(c);c.connect(A.destination);}
var tone=function(f,at,len,v,ty,to){var o=A.createOscillator(),g=A.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t+at);if(to)o.frequency.exponentialRampToValueAtTime(to,t+at+len);g.gain.setValueAtTime(.0001,t+at);g.gain.exponentialRampToValueAtTime(v,t+at+.008);g.gain.exponentialRampToValueAtTime(.0001,t+at+len);o.connect(g);g.connect(M);o.start(t+at);o.stop(t+at+len+.05);};
var noise=function(at,len,v,ty,fr,q){var n=Math.floor(A.sampleRate*len),b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var o=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();o.buffer=b;f.type=ty;f.frequency.value=fr;f.Q.value=q||.8;g.gain.value=v;o.connect(f);f.connect(g);g.connect(M);o.start(t+at);};
if(k==='swing')noise(0,.22,.5,'bandpass',900,1.2);
else if(k==='hit'){noise(0,.16,.9,'lowpass',700);tone(140,0,.2,.7,'sine',48);noise(.01,.08,.35,'highpass',2600);}
else if(k==='crit'){noise(0,.26,1,'lowpass',900);tone(110,0,.36,.9,'sine',34);[1830,2740,4120].forEach(function(f,i){tone(f,.01,.4-i*.08,.1,'triangle');});}
else if(k==='block'||k==='clang'){[1240,1963,2871,4310].forEach(function(f,i){tone(f*(1+Math.random()*.02),0,.55-i*.1,.16-i*.025,'triangle');});noise(0,.05,.6,'highpass',3000);}
else if(k==='miss')noise(0,.3,.35,'bandpass',500,2);
else if(k==='arrow'){noise(0,.12,.4,'bandpass',2200,3);tone(170,.1,.12,.5,'sine',70);}
else if(k==='heal'||k==='drink'){[392,494,587,784].forEach(function(f,i){tone(f,i*.07,.5,.14,'sine');});}
else if(k==='coin'){[1568,2093].forEach(function(f,i){tone(f,i*.07,.3,.13,'triangle');});}
else if(k==='bark'){tone(330,0,.1,.5,'sawtooth',150);tone(300,.16,.1,.45,'sawtooth',140);}
else if(k==='up'){[392,494,587,784,988].forEach(function(f,i){tone(f,i*.09,.7,.14,'triangle');tone(f/2,i*.09,.6,.09,'sine');});}
else if(k==='win'){[[294,0],[370,.14],[440,.28],[587,.42],[740,.42],[880,.42]].forEach(function(x){tone(x[0],x[1],1.1,.15,'triangle');});}
else if(k==='lose'){[294,277,233,196].forEach(function(f,i){tone(f,i*.24,.8,.16,'triangle');});}
}catch(e){}}};
UI.ready=function(f){if(s.made)f();else{f();UI.create(function(){f(1);});}};
})();
