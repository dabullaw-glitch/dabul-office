// the clan hall: flag maker, companions, achievements
(function(){
var s=K.s,D=K.D,F=s.flag?JSON.parse(JSON.stringify(s.flag)):{s:1,p:0,a:0,b:3,e:0,c:0,n:''};
function hall(){var h=$('#hf');h.textContent='';h.append(UI.flag(s.flag||F));$('#cn').textContent=s.flag&&s.flag.n||'אולם השבט';var n=Object.keys(s.mates).length;$('#cs').textContent=(s.flag?'השבט של '+UI.nm()+'. ':'כאן מניפים דגל ומצרפים חברים. ')+(n===0?'עוד אין חברים בשבט.':n===1?'חבר אחד בשבט.':n+' חברים בשבט.');}
function left(m){var x=Math.ceil((m.out-Date.now())/6e4);return x<=1?'דקה':x===2?'שתי דקות':x+' דקות';}
function mates(){$('#mt').textContent=K.slotsOn()===2?'שני חברים יכולים לצאת איתך לקרב. השאר יכולים לצאת למשמרת ולהביא זהב.':'חבר אחד יוצא איתך לקרב. ברמה 8 ייפתח מקום לעוד אחד. השאר יכולים לצאת למשמרת ולהביא זהב.';
var g=$('#ms');g.textContent='';D.MATES.forEach(function(m){var h=s.mates[m.id],on=K.has(m.id),lock=!h&&s.lvl<m.lvl,b=[];
if(lock)b.push(el('button',{type:'button',class:'opt',disabled:'',text:'אפשר לצרף ברמה '+m.lvl}));
else if(!h)b.push(el('button',{type:'button',class:'opt','data-hire':m.id,disabled:s.gold<m.cost?'':null,text:'לצרף, '+m.cost+' זהב',onclick:function(){if(K.hire(m.id)){UI.snd('up');T(m.n+' בשבט שלך');draw();}}}));
else if(h.out){var bk=Date.now()>=h.out;b.push(el('button',{type:'button',class:'opt',disabled:bk?null:'',text:bk?'לקבל את הזהב מהמשמרת':'במשמרת, עוד '+left(h),onclick:function(){var x=K.back(m.id);if(x){UI.snd('coin');T('המשמרת הביאה '+x+' זהב');draw();}}}));}
else{b.push(el('button',{type:'button',class:'opt','aria-pressed':String(on),text:on?'איתי בקרב':'לצאת איתי',onclick:function(){K.join(m.id);UI.snd('clang');draw();}}));if(!on)b.push(el('button',{type:'button',class:'opt',text:'למשמרת, 20 דקות',onclick:function(){K.watch(m.id);draw();}}));}
g.append(el('article',{class:'k-mate'+(on?' on':'')+(lock?' lock':'')},[el('img',{src:UI.IMG+m.pic,alt:'',loading:'lazy'}),el('div',{},[el('h3',{text:m.n}),h?el('small',{class:'muted',text:'ניסיון משותף: דרגה '+K.mlvl(m.id)+' מתוך 5'}):'',el('p',{text:m.t}),el('p',{class:'say',text:m.say}),el('div',{class:'opts'},b)])]));});}
function sw(id,list,key,make){var n=$('#'+id);n.textContent='';list.forEach(function(x,i){n.append(el('button',{type:'button','aria-label':x[0],title:x[0],'aria-pressed':String(F[key]===i),style:make?null:'background:'+x[1],onclick:function(){F[key]=i;maker();$$('#'+id+' button')[i].focus();}},make?[make(x,i)]:[]));});}
function glyph(d,vb,o){var N='http://www.w3.org/2000/svg',v=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');v.setAttribute('viewBox',vb||'0 0 24 24');v.setAttribute('aria-hidden','true');p.setAttribute('d',d);p.setAttribute('fill',o?'none':'currentColor');p.setAttribute('fill-rule','evenodd');if(o){p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.8');}v.append(p);return v;}
function maker(){var p=$('#pf');p.textContent='';p.append(UI.flag(F));sw('fe',UI.EMB,'e',function(x){return glyph(x[1]);});sw('fc',[['זהב','#E3B255'],['שמנת','#F2EADA'],['פחם','#15110E']],'c');sw('fa',UI.COL,'a');sw('fb',UI.COL,'b');
sw('fp',[['צבע אחד','M4 3h16v18H4z'],['חצי וחצי','M4 3h16v18H4zM12 3v18'],['אלכסון','M4 3h16v18H4zM4 21 20 3'],['פס עליון','M4 3h16v18H4zM4 9h16'],['שני פסים','M4 3h16v18H4zM8 3v18M16 3v18']],'p',function(x){return glyph(x[1],0,1);});
sw('fs',[['ישר','M4 3h16v17H4z'],['זנב','M4 3h16v18l-8-4-8 4z'],['חוד','M4 3h16v11l-8 7-8-7z']],'s',function(x){return glyph(x[1],0,1);});}
function ach(){var n=0,l=$('#al');l.textContent='';D.ACH.forEach(function(a){var d=!!s.ach[a[0]],c=Math.min(a[4],K.count(a[3]));if(d)n++;l.append(el('div',{class:'row'+(d?' done':'')},[el('b',{},[a[1],el('small',{text:a[2]})]),el('em',{text:d?'הושג':a[4]>1?c+' מתוך '+a[4]:a[5]+' זהב'})]));});$('#an').textContent=n+' מתוך '+D.ACH.length;}
function draw(){K.sync();hall();mates();ach();K.head();}
$('#cname').value=F.n||'';$('#fsv').onclick=function(){F.n=$('#cname').value.replace(/\s+/g,' ').trim().slice(0,18)||'שומרי המגדל';$('#cname').value=F.n;s.flag=JSON.parse(JSON.stringify(F));s.c.flag=1;K.save();UI.snd('win');T('הדגל מונף מעל האולם');draw();UI.news();setTimeout(ach,50);if(matchMedia('(max-width:1000px)').matches)$('#hf').scrollIntoView({block:'center'});};
UI.ready(function(){maker();draw();UI.news();ach();});setInterval(function(){if(!$('#ms').contains(document.activeElement))mates();},20000);
})();
