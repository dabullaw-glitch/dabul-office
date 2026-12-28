// the map: places, trips and what happens there
(function(){
var s=K.s,D=K.D,P=D.PLACES,CITY=[25,55],wd=$('#wd'),sel=null,busy=false,me;
var BG=['','k_arena.jpg','k_arena2.jpg','k_arena3.jpg'];
function pl(id){return P.filter(function(p){return p.id===id;})[0];}
function crop(n,p,w){n.style.backgroundPosition=p.x+'% '+p.y+'%';return n;}
function mins(n){return n<=1?'דקה':n===2?'שתי דקות':n+' דקות';}
function mark(){$$('.sp',wd).forEach(function(b){b.remove();});P.forEach(function(p){var o=K.open(p),due=K.bossDue(p);wd.append(el('button',{type:'button',class:'sp'+(o?'':' off')+(due?' boss':'')+(p.x>88?' end':'')+(p.dn?' dn':''),style:'left:'+p.x+'%;top:'+p.y+'%','data-id':p.id,'aria-pressed':String(sel===p.id),onclick:function(){choose(p.id);}},[el('b',{},[p.n,el('small',{style:'display:block',text:o?(due?'יריב גדול מחכה':s.places[p.id]?'':'עוד לא ביקרת'):'נפתח ברמה '+p.lvl})]),el('i'),el('u')]));});}
function road(p){var r=$('#road'),x1=CITY[0],y1=CITY[1]*.56667,x2=p.x,y2=p.y*.56667,mx=(x1+x2)/2+(y2-y1)*.16,my=(y1+y2)/2-(x2-x1)*.1;r.textContent='';var n=document.createElementNS('http://www.w3.org/2000/svg','path');n.setAttribute('d','M'+x1+' '+y1+'Q'+mx+' '+my+' '+x2+' '+y2);r.append(n);}
function choose(id){sel=id;$$('.sp',wd).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.id===id));});road(pl(id));side();}
function side(){var p=pl(sel),m=s.places[sel],o=K.open(p),c=K.trip(p),n=$('#side'),en=Math.floor(s.en),due=K.bossDue(p),B=[];n.textContent='';
var st=D.STORIES[sel].length;
B.push(el('h2',{text:p.n}),el('p',{text:p.d}));
if(!o)B.push(el('p',{class:'muted',text:'המקום ייפתח ברמה '+p.lvl+'. עכשיו רמה '+s.lvl+'.'}));
else{B.push(el('p',{class:'muted',text:m?(m.n===1?'היית כאן פעם אחת':'היית כאן '+m.n+' פעמים')+'. סיפורים: '+m.st.length+' מתוך '+st+'.':'עוד לא היית כאן.'}));
if(m&&m.mem.length)B.push(el('ul',{'aria-label':'מה המקום זוכר'},m.mem.slice(-3).reverse().map(function(x){return el('li',{text:x});})));
if(m&&m.fav)B.push(el('p',{class:'k-up',text:'כאן אוהבים אותך. סוחרים נותנים הנחה.'}));
var low=s.en<c,go=el('div',{class:'k-btns sp0'});
if(due)go.append(UI.b('לפגוש את '+D.FOES[p.boss].n+', '+c+' כוח','',function(){trip(1);},{disabled:low?'':null,id:'bossgo'}));
go.append(UI.b('לצאת לדרך, '+c+' כוח',due?'night':'',function(){trip(0);},{disabled:low?'':null,id:'tripgo'}));
if(low){go.append(el('p',{class:'muted',style:'font-size:15px',text:'חסר כוח. עוד '+mins(Math.ceil((c-s.en)*2))+' יהיה מספיק.'}));if(s.bot)go.append(UI.b('לשתות בקבוק כוח','night',function(){K.bottle();UI.snd('drink');all();}));go.append(el('a',{class:'btn night',href:'../battle/',text:'לחצר הקרב, בלי כוח'}));}
B.push(go);}
n.append(crop(el('div',{class:'k-crop','aria-hidden':'true'}),p),el('div',{class:'in2'},B));}
function meBox(){var t=K.stats(),n=$('#me');n.textContent='';[['חיים',Math.floor(s.hp)+' מתוך '+t.maxHp],['כוח',Math.floor(s.en)+' מתוך '+t.maxEn],['שיקויים',s.pot]].forEach(function(x){n.append(el('div',{class:'row'},[el('b',{text:x[0]}),el('em',{text:x[1]})]));});
var o=[];if(s.pot&&s.hp<t.maxHp-1)o.push(el('button',{type:'button',class:'opt',text:'לשתות שיקוי',onclick:function(){UI.snd('drink');T('חזרו לך '+K.drink()+' חיים');all();}}));o.push(el('a',{class:'opt k-a',href:'../#inn',text:'לפונדק'}));n.append(el('div',{class:'opts',style:'margin-top:10px'},o));}
function diary(){var n=$('#log');n.textContent='';var a=[];P.forEach(function(p){var m=s.places[p.id];if(m)m.mem.forEach(function(x){a.push([p.n,x]);});});if(!a.length){n.append(el('p',{class:'muted',text:'היומן עוד ריק. כל בחירה בדרך תירשם כאן, והמקומות יזכרו אותה.'}));return;}a.slice(-8).reverse().forEach(function(x){n.append(el('div',{class:'row'},[el('b',{text:x[1]}),el('em',{text:x[0]})]));});}
function all(){K.sync();mark();side();meBox();diary();K.head();}
function put(x,y,now){if(!me)return;if(now)me.style.transition='none';me.style.left=x+'%';me.style.top=y+'%';if(now){void me.offsetWidth;me.style.transition='';}}
function trip(boss){if(busy)return;var e=K.travel(sel,boss);if(!e)return;busy=true;var p=pl(sel);UI.snd('swing');put(CITY[0],CITY[1],1);me.hidden=false;var v=$('#view');if(v.scrollWidth>v.clientWidth+4)v.scrollTo({left:p.x/100*v.scrollWidth-v.clientWidth/2,behavior:'smooth'});if(matchMedia('(max-width:1000px)').matches)v.scrollIntoView({block:'start',behavior:'smooth'});requestAnimationFrame(function(){put(p.x,p.y);});setTimeout(function(){busy=false;show(e);},matchMedia('(prefers-reduced-motion:reduce)').matches?80:1150);}
function pic(e,foe){var p=pl(e.p),n;if(foe){var f=D.FOES[foe];n=el('div',{class:'top2',style:'background-image:url('+UI.IMG+BG[p.bg]+')'},[el('img',{class:'foe '+(f.look||''),src:UI.IMG+f.pic,alt:f.n})]);}else n=crop(el('div',{class:'top2 map','aria-hidden':'true'}),p);return n;}
var dl,lastEn;
function win(e,foe,kids){var old=dl;dl=UI.dlg(pl(e.p).n,[pic(e,foe),el('div',{class:'bd'},kids)],'k-enc');dl.dataset.lock=1;dl.addEventListener('cancel',function(x){x.preventDefault();});if(old&&old.open)old.close();var b=$('button.opt,.btn',dl);dl.scrollTop=0;}
function end(){if(dl)dl.close();dl=null;s.enc=null;K.save();all();UI.news();}
function fin(o,e){return[UI.gains(o),o.item?UI.found(o.item):'',UI.level(o.up),];}
function close(t){return el('div',{class:'k-btns'},[UI.b(t||'להמשיך','',end)]);}
function show(e){var p=pl(e.p);
if(e.k==='story'){var S=D.STORIES[e.p][e.i];win(e,null,[el('h2',{text:S.t}),el('p',{text:S.s}),el('div',{class:'k-ch'},S.o.map(function(o,j){var r=o[1],c=r.g<0?Math.round(-r.g*K.unit()):0,h=r.ch?'סיכוי '+K.odds(r.ch)+'%, '+UI.ST[r.ch[0]]:c?c+' זהב':r.e<0?-r.e+' כוח':'';return el('button',{type:'button',class:'opt','data-o':j,disabled:c&&s.gold<c?'':null,onclick:function(){var x=K.choose(j);if(x)told(e,S,x);}},[o[0],h?el('small',{text:h}):'']);}))]);}
else if(e.k==='fight'||e.k==='boss'){var f=D.FOES[e.foe];win(e,e.foe,[el('h2',{text:f.n}),el('p',{text:e.k==='boss'?(s.c['b_'+e.foe]?'הוא חזר, חזק יותר, ולא שכח אותך.':D.BOSS[e.foe]):D.MEET[e.foe]}),el('p',{class:'muted',text:'רמה '+e.lvl+'. '+f.h+'.'}),el('p',{class:'muted',text:'סיכוי לניצחון בלי תכנון: '+K.odd(e.foe,e.lvl)+'%.'}),el('div',{class:'k-btns'},[UI.b('להילחם','',function(){K.accept();location.href='../battle/';},{id:'fightgo'}),s.pot&&s.hp<K.stats().maxHp-1?UI.b('לשתות שיקוי לפני הקרב','night',function(){K.drink();UI.snd('drink');show(e);}):'',UI.b('לסגת בשקט','night',function(){K.leave();end();})])]);}
else if(e.k==='find'){UI.snd('coin');win(e,null,[el('h2',{text:'מציאה בדרך'}),el('p',{text:p.f[e.i]}),UI.gains({gold:e.gold,pot:e.pot}),e.item?UI.found(e.item):'',UI.level(e.up),close()]);}
else if(e.k==='shop')shop(e);}
function told(e,S,x){UI.snd(x.ok===false?'miss':x.item||x.gold>0?'coin':'heal');if(x.foe)win(e,x.foe,[el('h2',{text:D.FOES[x.foe].n}),el('p',{text:x.t}),UI.gains(x),el('div',{class:'k-btns'},[UI.b('להילחם','',function(){location.href='../battle/';},{id:'fightgo'}),UI.b('לסגת בשקט','night',function(){K.leave();end();})])]);
else win(e,null,[el('h2',{text:S.t}),x.ok===null?'':el('p',{class:x.ok?'k-up':'muted',text:x.ok?'זה הצליח':'זה לא הלך כמו שרצית'}),el('p',{text:x.t})].concat(fin(x,e),[close()]));}
function shop(e){win(e,null,[el('h2',{text:'סוחר בדרך'}),el('p',{text:e.off<1?'"אותך אני מכיר. לך יש אצלי מחיר אחר."':'"סחורה טובה, מחיר הוגן, ואין לי עודף."'}),el('p',{class:'muted',text:'יש לך '+Math.floor(s.gold)+' זהב.'})].concat(e.w.map(function(w,i){var c=Math.round(K.price(w)*e.off),so=e.sold.indexOf(i)>=0,df=K.better(w);return el('div',{class:'k-shop'},[el('img',{src:UI.IMG+D.ITEMS[w.i][2],alt:''}),el('div',{},[el('b',{text:D.ITEMS[w.i][1]}),el('p',{},[UI.rar(w),', '+UI.stat(w)]),el('p',{class:df>0?'k-up':'muted',text:df>0?'חזק יותר ב־'+df:'לא חזק יותר ממה שעליך'})]),el('button',{type:'button',class:'opt',disabled:so||s.gold<c?'':null,text:so?'נמכר':c+' זהב',onclick:function(){if(K.buy(i)){UI.snd('coin');shop(e);}}})]);}),[el('div',{class:'k-shop'},[el('img',{src:UI.IMG+'k_item_07.jpg',alt:''}),el('div',{},[el('b',{text:'שיקוי'}),el('p',{class:'muted',text:'מחזיר '+K.potv()+' חיים. יש לך '+s.pot})]),el('button',{type:'button',class:'opt',disabled:s.gold<25?'':null,text:'25 זהב',onclick:function(){if(K.buyPot()){UI.snd('coin');shop(e);}}})]),close('להמשיך בדרך')]));}
var down=0;addEventListener('pointerdown',function(){down=Date.now();},true);lastEn=Math.floor(s.en);
UI.ready(function(again){me=me||wd.appendChild(el('div',{class:'k-me',hidden:'','aria-hidden':'true'},[el('img',{alt:''})]));$('img',me).src=UI.heroPic();var op=P.filter(K.open);sel=(op.filter(K.bossDue)[0]||op.filter(function(p){return!s.places[p.id];})[0]||op[op.length-1]).id;K.sync();mark();choose(sel);meBox();diary();K.head();UI.news();
var v=$('#view');v.scrollLeft=Math.max(0,pl(sel).x/100*v.scrollWidth-v.clientWidth/2);if(s.enc&&s.made){sel=s.enc.p;choose(sel);show(s.enc);}});
setInterval(function(){if(Date.now()-down<900||busy||dl&&dl.open)return;K.sync();var a=Math.floor(s.en);if(a!==lastEn){lastEn=a;meBox();if(document.activeElement===document.body||!$('#side').contains(document.activeElement))side();}},2000);
})();
