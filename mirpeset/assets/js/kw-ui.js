// Kingdom: what stands over the picture. top line, quest line, sheets, rewards, bag, quest book
(function(){
var s=K.s,D=K.D,W=window.KW={s:s};
UI.snd=function(k){G.snd({clang:'block',drink:'heal'}[k]||k);};
W.ico=function(p,z){var N='http://www.w3.org/2000/svg',v=document.createElementNS(N,'svg');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('width',z||22);v.setAttribute('height',z||22);v.setAttribute('aria-hidden','true');v.setAttribute('class','w-i');var q=document.createElementNS(N,'path');q.setAttribute('d',W.IC[p]||p);v.append(q);return v;};
W.IC={gold:'M12 4c5 0 8 1.700 8 4s-3 4-8 4-8-1.700-8-4 3-4 8-4zM4 8v4c0 2.300 3 4 8 4s8-1.700 8-4V8M4 12v4c0 2.300 3 4 8 4s8-1.700 8-4v-4',en:'M13 2 5 13.500h5.500L10 22l9-12.500h-6z',town:'M4 21V9l3-2V4l2 1.500V8l3-2.500L15 8V5.500L17 4v3l3 2v12zM10 21v-5a2 2 0 0 1 4 0v5',map:'M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20zM9 4v13.500M15 6.500V20',bag:'M5 9h14l1 11H4zM8.500 9V7a3.500 3.500 0 0 1 7 0v2M9 13.500h6',book:'M4 5c3-1 6-.6 8 1 2-1.600 5-2 8-1v14c-3-1-6-.6-8 1-2-1.600-5-2-8-1zM12 6v14',shield:'M12 3 19.500 5.500V11c0 5-3.200 8.500-7.500 10-4.300-1.500-7.500-5-7.500-10V5.500z',dodge:'M4 16c4 0 5-9 11-9h5M16 3l4 4-4 4M4 20h9',pow:'M12 2l2.200 6.300L20.500 6l-3 5.800 5 3-6.300.7 1 6.500L12 17.500 6.800 22l1-6.500-6.300-.7 5-3-3-5.800 6.300 2.300z',pot:'M10 3h4M10.500 3v5L6 17a3 3 0 0 0 2.700 4.300h6.600A3 3 0 0 0 18 17l-4.500-9V3M8 15h8',more:'M5 7h14M5 12h14M5 17h14',x:'M6 6l12 12M18 6 6 18',back:'M9 5l7 7-7 7'};
W.nm=UI.nm;
W.btn=function(t,f,o){o=o||{};var b=el('button',{type:'button',class:'w-b '+(o.cls||''),onclick:f},[]);if(o.dis)b.disabled=true;if(o.id)b.id=o.id;b.append(el('span',{text:t}));if(o.sub)b.append(el('small',{text:o.sub}));return b;};
// ---- face of the hero for the corner
W.face=function(){var im=G.img('kw_hero_'+(s.hero==='m'?'m':'f')+'.webp');im.p.then(function(){var c=$('#wface'),x=c.getContext('2d'),r=s.hero==='m'?[172,0,104]:[180,0,118];x.fillStyle='#2A1B12';x.fillRect(0,0,96,96);x.drawImage(im,r[0],r[1],r[2],r[2],0,2,96,96);});};
// ---- top line
W.hud=function(){K.sync();var t=K.stats();$('#wn').textContent=W.nm();$('#wl').textContent=s.lvl;$('#wg').textContent=Math.floor(s.gold).toLocaleString('en');$('#we').textContent=Math.floor(s.en)+'/'+t.maxEn;$('#whp').style.width=s.hp/t.maxHp*100+'%';$('#whpn').textContent=Math.floor(s.hp)+'/'+t.maxHp;$('#wxp').style.width=s.xp/t.need*100+'%';
var q=D.MAIN[s.mq];$('#wq').hidden=!q||!!W.noq;if(q){$('#wqt').textContent=q.t;$('#wqd').textContent=q.d;}
$('#wdot').hidden=!s.bag.some(function(w){return w.n||K.better(w)>0;})&&!s.free;$('#wdot2').hidden=!K.quests().some(function(i){return s.q[D.QUESTS[i][0]]>=D.QUESTS[i][1]&&!s.q.got[i];});};
// ---- main quest: gives what was earned, one banner
W.check=function(){var n=0,g=0,last;while(D.MAIN[s.mq]&&D.MAIN[s.mq].ok(s)){last=D.MAIN[s.mq];var r=last.r;s.mq++;n++;if(r.g){s.gold+=r.g;g+=r.g;}if(r.p)s.pot+=r.p;if(r.it!==undefined){last.item=K.make({min:r.it});K.put(last.item);}}
if(n){K.save();W.ban('המשימה הושלמה',last.t,[g?'+'+g+' זהב':'',last.r.p?'+'+last.r.p+' שיקוי':'',last.item?D.ITEMS[last.item.i][1]:''].filter(Boolean).join(', '));}UI.news();W.hud();};
var BQ=[],bon=0;W.ban=function(a,b,c){BQ.push([a,b,c]);if(BQ.length>3)BQ.splice(1,1);if(!bon)nextb();};function nextb(){var x=BQ.shift();if(!x){bon=0;return;}bon=1;var a=x[0],b=x[1],c=x[2],n=el('div',{class:'w-ban',role:'status'},[el('small',{text:a}),el('b',{class:'gt',text:b}),c?el('span',{text:c}):'']);$('#kw').append(n);G.snd('up');setTimeout(function(){n.classList.add('off');setTimeout(function(){n.remove();nextb();},450);},BQ.length?1500:2600);}
// ---- a sheet: from below on a phone, from the side on a computer
W.sheet=function(o){W.shut(1);var h=el('h2',{class:'gt',text:o.t,tabindex:'-1'}),b=el('div',{class:'w-sb'}),n=el('section',{class:'w-sheet '+(o.cls||''),'aria-label':o.t},[el('header',{},[el('div',{},[h,o.sub?el('p',{text:o.sub}):'']),o.lock?'':el('button',{type:'button',class:'w-x','aria-label':'לסגור',onclick:function(){W.shut();}},[W.ico('x')])]),b]);
(o.body||[]).forEach(function(x){if(x)b.append(x);});if(o.foot){var f=el('footer',{},o.foot);n.append(f);}$('#kw').append(n);document.body.classList.add('w-open');void n.offsetWidth;n.classList.add('on');W.cur={n:n,b:b,o:o};if(!o.quiet)G.snd('open');setTimeout(function(){h.focus({preventScroll:true});},60);return W.cur;};
W.shut=function(q){var c=W.cur;if(!c)return;W.cur=null;document.body.classList.remove('w-open');c.n.classList.remove('on');c.n.inert=true;setTimeout(function(){c.n.remove();},q?0:320);if(c.o.close&&!q)c.o.close();W.hud();};
addEventListener('keydown',function(e){if(e.key==='Escape'&&W.cur&&!W.cur.o.lock&&!document.querySelector('dialog[open]'))W.shut();});
W.sec=function(t,k){return el('section',{class:'w-sec'},[t?el('h3',{text:t}):''].concat(k));};
W.row=function(t,sub,b){return el('div',{class:'w-row'},[el('div',{},[el('b',{text:t}),sub?el('small',{text:sub}):'']),b||'']);};
W.gains=UI.gains;
// ---- the bag
W.bag=function(){var c=W.sheet({t:'התיק של '+W.nm(),sub:'רמה '+s.lvl,cls:'wide',body:[]});(function draw(){var t=K.stats(),b=c.b;b.textContent='';
var tr=UI.train(function(){draw();W.hud();});
b.append(el('div',{class:'w-stats'},[['התקפה',t.atk],['הגנה',t.def],['זריזות',t.agi],['מזל',t.luck],['חיים',Math.floor(s.hp)+'/'+t.maxHp],['שיקויים',s.pot]].map(function(x){return el('div',{},[el('small',{text:x[0]}),el('b',{dir:'ltr',text:String(x[1])})]);})));
if(tr)b.append(tr);
b.append(W.sec('מה לובשים',[el('div',{class:'w-items'},Object.keys(D.SLOTS).map(function(k){var w=s.wear[k];return UI.item(w,null,{tag:D.SLOTS[k][0]+' '+s.gear[k]});}))]));
var g=s.bag.slice().sort(function(a,b){return K.better(b)-K.better(a);});
b.append(W.sec(g.length?'בתיק, '+g.length:'בתיק',g.length?[el('div',{class:'w-items'},g.map(function(w){return UI.item(w,function(){UI.open(w,function(){draw();W.check();});},{cmp:1});}))]:[el('p',{class:'w-m',text:'עדיין ריק. דברים טובים נופלים בקרבות ומחכים במקומות שבמפה.'})]));
var o=[];if(s.pot&&s.hp<t.maxHp-1)o.push(W.btn('לשתות שיקוי',function(){K.drink();G.snd('heal');draw();W.hud();},{sub:'יש '+s.pot}));if(s.bot)o.push(W.btn('בקבוק כוח',function(){K.bottle();G.snd('heal');draw();W.hud();},{sub:'יש '+s.bot}));if(o.length)b.prepend(el('div',{class:'w-two'},o));
})();};
// ---- quest book
W.book=function(){var c=W.sheet({t:'משימות',body:[]});(function draw(){var b=c.b;b.textContent='';var q=D.MAIN[s.mq];
if(q)b.append(W.sec('המסע',[el('div',{class:'w-main'},[el('b',{text:q.t}),el('p',{text:q.d}),el('small',{text:'פרס: '+[q.r.g?q.r.g+' זהב':'',q.r.p?(q.r.p>1?q.r.p+' שיקויים':'שיקוי'):'',q.r.it!==undefined?'פריט '+(q.r.it?D.RAR[q.r.it][0]:''):''].filter(Boolean).join(', ')}),W.btn('לשם',function(){W.goal();},{cls:'gold'})])]));
b.append(W.sec('להיום',K.quests().map(function(i){var x=D.QUESTS[i],n=Math.min(x[1],s.q[x[0]]),d=s.q.got[i];return W.row(x[2],d?'קיבלת':n+' מתוך '+x[1],d?null:W.btn(x[3]+' זהב',function(){if(K.claim(i)){G.snd('coin');draw();W.hud();}},{cls:n>=x[1]?'gold s':'s',dis:n<x[1]}));})));
b.append(W.sec('שבע הלהבות',D.FLAMES.map(function(f){var d=f[2](s);return el('div',{class:'w-row'+(d?' lit':'')},[el('div',{},[el('b',{text:f[0]}),el('small',{text:d?'דולקת':f[1]})]),el('i',{class:'w-fl'})]);})));
})();};
W.goal=function(){var q=D.MAIN[s.mq];if(!q)return;W.shut(1);var g=q.go;if(g==='bag')return W.bag();if(q===D.MAIN[D.MAIN.length-1]){var b=['gesher','yaar','mikhre','mikdash','sheleg'].filter(function(x,i){return!D.FLAMES[i][2](s);})[0],nw=D.PLACES.filter(function(p){return!s.places[p.id]&&K.open(p);})[0];if(b)return W.toMap(b);if(nw)return W.toMap(nw.id);if(!D.FLAMES[5][2](s)){var o=D.PLACES.filter(function(p){return K.open(p)&&p.id!==s.at;});return W.toMap(o[Math.floor(Math.random()*o.length)].id);}return W.room('hall','fl');}if(['arena','forge','hall','inn','market'].indexOf(g)>=0)return W.room(g);W.toMap(g);};
// ---- small menu
W.menu=function(){var c=W.sheet({t:'תפריט',cls:'small',body:[W.btn(Shell.sound?'להשתיק צלילים':'להפעיל צלילים',function(){$('[data-sh=sound]').click();W.shut();}),document.documentElement.requestFullscreen?W.btn('מסך מלא',function(){W.shut(1);var d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen().catch(function(){});}):null,W.btn(store.get('kwslow',false)?'קצב הקרב: רגוע':'קצב הקרב: רגיל',function(){store.set('kwslow',!store.get('kwslow',false));W.menu();},{sub:'בקצב רגוע יש יותר זמן לחסום'}),W.btn('איך משחקים',function(){W.shut(1);Shell.how();}),W.btn('לצאת לאתר',function(){Shell.leave(BASE+'worlds/');})]});};
$('#wq').onclick=function(){W.goal();};$('#wme').onclick=function(){W.bag();};$('#wmn').onclick=function(){W.menu();};
$$('.w-nav [data-n]').forEach(function(b){b.onclick=function(){var n=b.dataset.n;G.snd('tick');if(n==='town'){if(document.body.dataset.place==='town')W.shut();else W.toTown();}else if(n==='map'){if(document.body.dataset.place==='map')W.shut();else W.toMap();}else if(n==='bag')W.bag();else W.book();};});
setInterval(function(){if(!document.hidden&&document.body.dataset.place!=='battle')W.hud();},5000);
})();
