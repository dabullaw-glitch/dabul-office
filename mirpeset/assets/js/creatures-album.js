// album: 24 cards, real facts beside the story
(function(){
var C=window.CR,s=C.s,f=0;
function bar(l,v,m,col){return el('div',{class:'bar'},[el('span',{text:l}),el('i',{},[el('u',{style:'width:'+Math.min(100,v/m*100)+'%;background:'+col})]),el('em',{text:Math.round(v)})]);}
function where(a){return a.hab.map(function(h){return C.HAB.filter(function(x){return x.id===h;})[0].name;}).join(' או ');}
function when(a){return C.ACT[a.act]+(a.sea?', '+C.SEA[a.sea]:'');}
function draw(){$('#n').textContent=C.count()+' מתוך 24 חברים';var g=$('#al');g.textContent='';C.A.filter(function(a){return!f||(f==='own'?s.own[a.id]:a.el===f);}).forEach(function(a){var o=s.own[a.id],p=C.por(a.id,o?o.st:0,{alt:'',cls:o?'':'off'});g.append(el('button',{type:'button',class:'cr-card','data-id':a.id,onclick:function(){show(a);}},[p,el('div',{},[el('b',{text:o?a.name:s.seen[a.id]?a.real:'עוד לא נפגשתם'}),C.tag(a.el),el('small',{text:o?'רמה '+o.l+', '+C.stage(a.id,o.st):where(a)})])]));});if(!g.children.length)g.append(el('p',{class:'muted',style:'grid-column:1/-1',text:'אין כאן עדיין חברים.'}));}
C.show=show;function show(a){var o=s.own[a.id],d=$('#big'),h=C.HAB.filter(function(x){return x.id===a.hab[0];})[0],ph=el('div',{class:'ph'+(o?' g'+o.st:' off')},[el('img',{class:'bg',src:BASE+'img/'+(h.id==='valley'?'c_valley.jpg':h.pic),alt:''}),el('img',{class:'an',src:C.src(a.id,true),alt:o?a.name:'צללית של חיה שעוד לא פגשתם'})]),tx=el('div',{class:'tx'});d.textContent='';d.append(ph,tx);
var x=el('button',{type:'button',class:'opt',style:'flex:none;padding:0 18px',text:'לסגור',onclick:function(){d.close();}});
tx.append(el('div',{},[el('h2',{text:o?a.name:'מי זה?'}),el('div',{style:'display:flex;gap:12px;align-items:center;margin-top:8px;flex-wrap:wrap'},[C.tag(a.el),el('span',{class:'muted',text:o?a.real+', רמה '+o.l+', '+C.stage(a.id,o.st):'רמז: '+a.trace}),o?C.hearts(o.cl):''])]));
if(o){var c=C.calc(a.id,o.l,o.st,o.cl),m=C.moves(C.battle([C.mine(a.id)],[C.mine(a.id)]).s[0].t[0]);
tx.append(el('p',{text:a.story}),el('p',{class:'cr-fact'},[el('b',{text:'באמת: '}),a.fact]),el('div',{class:'cr-stats'},[bar('כוח',c.hp,330,'#6FA04E'),bar('התקפה',c.atk,36,'#B8402F'),bar('הגנה',c.def,24,'#6E8FA8'),bar('זריזות',c.spd,22,'#C98F2E')]),el('div',{},m.map(function(q){return el('div',{class:'row',style:'padding:7px 0'},[el('b',{text:q.n}),el('em',{style:'white-space:normal;font-weight:500;text-align:left',text:(q.k==='sig'?C.SIG[a.sig][1]:q.d)})]);})));}
tx.append(el('dl',{class:'cr-dl'},[el('dt',{text:'איפה'}),el('dd',{text:where(a)}),el('dt',{text:'מתי'}),el('dd',{text:when(a)}),el('dt',{text:'אוכל אהוב'}),el('dd',{text:o||s.seen[a.id]?a.food.map(function(q){return C.FOOD[q][0];}).join(', '):'נדע אחרי הפגישה'})]));
var b=el('div',{class:'opts',style:'margin-top:auto'},[]);if(o&&s.team.indexOf(a.id)<0)b.append(el('a',{class:'btn',style:'flex:1',href:BASE+'creatures/team/?in='+a.id,text:'לצרף לחבורה'}));if(!o)b.append(el('a',{class:'btn',style:'flex:1',href:BASE+'creatures/',text:'לצאת לחפש'}));b.append(x);tx.append(b);d.showModal();d.scrollTop=0;}
$('#big').addEventListener('click',function(e){if(e.target===this)this.close();});
$$('#ch .opt').forEach(function(b){b.onclick=function(){f=b.dataset.f||0;$$('#ch .opt').forEach(function(x){x.setAttribute('aria-pressed',x===b);});draw();};});draw();
})();
