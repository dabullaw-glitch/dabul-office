// the rack: one big picture with arrows, what changes against the piece you wear, and all the pieces at a glance. used by the weapon house and by the hero's room. 29.12.2026
(function(){
var W=KW,s=K.s,D=K.D;
W.IC.next='M15 5l-7 7 7 7';W.IC.prev='M9 5l7 7-7 7';W.IC.lock='M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3';W.IC.ok='M5 12.500l4.500 4.500L19 7.500';W.IC.to='M20 12H5M11 6l-6 6 6 6';W.IC.up='M12 5l6 7h-4v7h-4v-7H6z';
var kd=function(w){return D.ITEMS[w.i][0];},pic=function(w){return G.IMG+D.ITEMS[w.i][2];};
// the number after the change. a stronger old piece hands over its strengthening
function val(w){var k=kd(w),c=s.wear[k],b=K.val(k,w),mc=c===w?0:K.movep(w),ml=Math.min(c.l||0,K.cap(w)-1);return{now:K.val(k),base:b,to:mc?K.val(k,w,ml+1):b,mc:mc,ml:ml};}
W.rackVal=val;
// the big picture. o: at, of, step(+1/-1)
W.stage=function(w,o){var k=kd(w),d=D.ITEMS[w.i],c=s.wear[k],me=c===w,v=val(w),df=v.to-v.now,mx=Math.max(v.to,v.now),t=D.TIER[D.tier(w.i)-1];
function arr(q,n){return el('button',{type:'button',class:'w-ar '+q,'aria-label':n,onclick:function(){o.step(q==='next'?1:-1);}},[W.ico(q,30)]);}
var im=el('img',{src:pic(w),alt:'',draggable:'false'}),st=el('div',{class:'w-stg r'+w.r,style:'--tc:'+t[2]},[arr('prev','הקודם'),el('div',{class:'p'},[el('i'),im]),arr('next','הבא'),el('div',{class:'n'},[el('h3',{class:'gt',text:UI.nameOf(w)}),el('small',{},[w.r?UI.rar(w):'רמה '+d[3],w.r?', רמה '+d[3]:'',', '+o.at+' מתוך '+o.of])])]);
// a finger that slides
var x0=null;st.addEventListener('pointerdown',function(e){x0=e.clientX;});st.addEventListener('pointerup',function(e){if(x0===null)return;var g=e.clientX-x0;x0=null;if(Math.abs(g)>42)o.step(g>0?1:-1);});st.addEventListener('pointercancel',function(){x0=null;});
var wn=D.SLOTS[k][1],cmp=el('div',{class:'w-cp '+(me?'me':df>0?'up':df<0?'dn':'eq'),role:'group'},[el('span',{text:wn}),el('b',{dir:'ltr',text:String(v.now)})].concat(me?[el('em',{},[W.ico('ok',18),'עליך עכשיו'])]:[W.ico('to',20),el('b',{class:'z',dir:'ltr',text:String(v.to)}),el('em',{text:df>0?df+' יותר ממה שעליך':df<0?(-df)+' פחות ממה שעליך':'בדיוק כמו מה שעליך'})],[el('div',{class:'l'},[el('u',{style:'width:'+v.to/mx*100+'%'}),me?'':el('i',{style:'right:'+v.now/mx*100+'%'})])]));
var L=UI.does(w).map(function(x){return[x[0],x[1]];}),same=Object.keys(s.wear).filter(function(q){return q!==k&&D.tier(s.wear[q].i)===D.tier(w.i);}).length+1;
if(same>1||k!=='weapon')L.push(['סדרת '+t[0],same>=6?'כל ששת החלקים, +14%':same>=4?same+' חלקים, +6%':same===1?'חלק ראשון. מארבעה חלקים מקבלים תוספת':'עם זה יהיו לך '+same+' חלקים. מארבעה מקבלים תוספת']);
if(me&&same<4&&same>1)L[L.length-1][1]='יש לך '+same+' חלקים. מארבעה מקבלים תוספת';
if(v.mc)L.unshift(['חיזוק','ה־+'+v.ml+' של '+UI.nameOf(c).replace(/ \+\d+$/,'')+' עובר לכאן ב־'+v.mc+' זהב. בלי להעביר: '+wn+' '+v.base]);if(!me)L.push(['עליך עכשיו',UI.nameOf(c)]);
return{n:st,c:cmp,x:L.length?el('ul',{class:'k-does w-dz'},L.map(function(x){return el('li',{},[el('b',{text:x[0]+': '}),x[1]]);})):''};};
// all the pieces, small. L of {w, tag, cls}
W.tiles=function(L,at,f){return el('div',{class:'w-tl',role:'group'},L.map(function(x,i){return el('button',{type:'button','aria-pressed':String(i===at),class:'r'+x.w.r+' '+(x.cls||''),'aria-label':UI.nameOf(x.w)+(x.say?', '+x.say:''),onclick:function(){if(i!==at){G.snd('tick');f(i);}}},[el('img',{src:pic(x.w),alt:'',loading:'lazy'}),x.ico?W.ico(x.ico,15):'',x.tag?el('span',{text:x.tag}):'']);}));};
// buttons that put a piece on
W.wearBtns=function(w,done){var v=val(w),go=function(mv){return function(){K.wear(w,mv);G.snd('block');T(UI.nameOf(w)+' עליך');W.check();W.hud();done();};};
if(s.lvl<D.ITEMS[w.i][3])return[W.btn('אפשר ללבוש מרמה '+D.ITEMS[w.i][3],function(){},{dis:1})];
if(!v.mc)return[W.btn('ללבוש',go(0),{cls:'gold big',id:'wput'})];
return[W.btn('ללבוש ולהעביר +'+v.ml,go(1),{cls:'gold',id:'wput',dis:s.gold<v.mc,sub:v.mc+' זהב'}),W.btn('ללבוש כך',go(0),{id:'wput0',sub:'בלי להעביר'})];};
// ---- weapon house: families on top, the big picture, twelve pieces, one button at the bottom
var A={weapon:null,arm:null},TI={};
W.rack=function(c,fam,list,setf,redraw){var b=c.b,f=fam,k=D.ITEMS[f+'1'][0],on=s.wear[k],wt=D.tier(on.i),key=list==='w'?'weapon':f;
function best(){var z=0;D.TIER.forEach(function(t,i){if(K.canBuy(f+(i+1)))z=i;});return z;}
var at=TI[key]===undefined?(on.i===f+wt?wt-1:best()):TI[key];
function bagOf(id){return s.bag.filter(function(w){return w.i===id;}).sort(function(p,q){return K.better(q)-K.better(p)||q.r-p.r;})[0];}
function piece(i){var id=f+(i+1);return on.i===id?on:bagOf(id)||{i:id,r:0};}
var L=D.TIER.map(function(t,i){var w=piece(i),own=w===on,bag=!own&&s.bag.indexOf(w)>=0,lk=!own&&!bag&&!K.canBuy(w.i);return{w:w,own:own,bag:bag,lk:lk,cls:own?'own':lk?'lock':'',ico:own?'ok':lk?'lock':!own&&K.better(w)>0?'up':'',tag:own?'עליך':bag?'בתיק':lk?'רמה '+t[1]:'',say:own?'עליך':bag?'בתיק':lk?'נפתח ברמה '+t[1]:K.better(w)>0?'חזק יותר':''};});
function pick(i){TI[key]=(i+12)%12;redraw();}
var fams=list==='w'?Object.keys(D.FAM):Object.keys(D.ARM);
b.append(el('div',{class:'w-fm '+list,role:'group','aria-label':list==='w'?'סוג הנשק':'חלק בשריון'},fams.map(function(q){var mine=list==='w'?K.fam(on)===q:false,sl=list==='w'?'':s.wear[q];return el('button',{type:'button','aria-pressed':String(q===f),onclick:function(){if(q===f)return;G.snd('tick');if(list==='w')TI.weapon=at;setf(q);}},[el('img',{src:G.IMG+(sl?D.ITEMS[sl.i][2]:'kwi_'+q+'_'+(at<9?'0':'')+(at+1)+'.webp'),alt:''}),el('span',{text:list==='w'?D.FAM[q][0]:D.SLOTS[q][0]}),mine?el('i',{text:'עליך'}):'']);})));
var x=L[at],w=x.w,sh=W.stage(w,{at:at+1,of:12,step:function(n){G.snd('tick');pick(at+n);}});
b.append(sh.n,W.tiles(L,at,pick),sh.x);
var p=K.price(w),bt=x.own?[W.btn('לחזק בנפחייה',function(){W.room('forge');},{cls:'big'})]:x.bag?W.wearBtns(w,redraw):x.lk?[W.btn('נפתח ברמה '+D.ITEMS[w.i][3],function(){},{dis:1,cls:'big',sub:'עכשיו הרמה שלך '+s.lvl})]:[W.btn(s.gold<p?'חסרים לך '+(p-Math.floor(s.gold)).toLocaleString('en')+' זהב':'לקנות',function(){var n=K.buyNew(w.i);if(!n)return;delete n.n;K.save();G.snd('coin');T('נקנה. אפשר ללבוש');W.hud();W.check();redraw();},{cls:'gold big',id:'wbuy',dis:s.gold<p,sub:'מחיר: '+p.toLocaleString('en')+' זהב'})];
return el('footer',{class:'w-ft'},[sh.c,el('div',{class:'w-act'},bt)]);};
// ---- the hero's room: change what is on you without leaving it
W.swap=function(k,done){var at=0,g=UI.dlg('להחליף '+D.SLOTS[k][0],[],'w-swp');function draw(){var c=s.wear[k],P=[c].concat(s.bag.filter(function(w){return kd(w)===k;}).sort(function(a,b){return K.better(b)-K.better(a);}));if(at>=P.length)at=0;var w=P[at],sh=W.stage(w,{at:at+1,of:P.length,step:function(n){G.snd('tick');at=(at+n+P.length)%P.length;draw();}});
if(w.n){w.n=0;K.save();}var L=P.map(function(q){return{w:q,cls:q===c?'own':s.lvl<D.ITEMS[q.i][3]?'lock':'',ico:q===c?'ok':K.better(q)>0?'up':'',tag:q===c?'עליך':UI.stat(q).replace(/^\D+/,''),say:UI.stat(q)};});
g.replaceChildren(el('div',{class:'w-swh'},[el('h2',{class:'gt',tabindex:'-1',text:D.SLOTS[k][0]}),el('button',{type:'button',class:'w-x','aria-label':'לסגור',onclick:function(){g.close();}},[W.ico('x')])]),sh.n,W.tiles(L,at,function(i){at=i;draw();}),sh.c,P.length===1?el('p',{class:'w-m',text:'אין עוד '+D.SLOTS[k][0]+' בתיק. קונים בבית הנשק, או מוצאים בקרבות.'}):'',sh.x,
el('div',{class:'w-act'},(w===c?[W.btn('לחזק בנפחייה',function(){g.close();W.shut(1);W.room('forge');},{})]:W.wearBtns(w,function(){at=0;draw();done&&done();})).concat([W.btn(w===c?'לבית הנשק':'עוד אפשרויות',function(){if(w===c){g.close();W.shut(1);W.rackTo(k);}else UI.open(w,function(){draw();done&&done();});},{sub:w===c?null:'למכור, לפרק'})])));}draw();};
W.rackTo=function(k){W.toRack=k;W.room('armory');};
})();
