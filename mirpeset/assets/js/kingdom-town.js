// the town: gear, bag, forge, quests, market, daily gift and the next step line
(function(){
var s=K.s,D=K.D,pick=store.get('kforge','weapon'),Q='#';
function bar(id,v,m){$(Q+id).textContent=Math.floor(v)+'/'+m;$(Q+id+'w').style.width=Math.min(100,v/m*100)+'%';}
function to(id){$(Q+id).scrollIntoView({block:'center'});}
function live(){K.sync();var t=K.stats();bar('hp',s.hp,t.maxHp);bar('en',s.en,t.maxEn);bar('xp',s.xp,t.need);var l=Math.ceil((t.maxHp-s.hp)/t.maxHp*5);$('#rg').textContent=s.hp>=t.maxHp-.5?'החיים מלאים. אפשר לצאת לקרב':'החיים יתמלאו לבד בעוד '+(l<2?'דקה':l===2?'שתי דקות':l+' דקות');
var c=K.innp();$('#inb').textContent=s.gold<c&&s.hp<t.maxHp*.6?'מרק, בחינם':c+' זהב';}
// one clear next step, always
function goal(){var g=$('#goal'),st=K.step(),t='',b='',f,sm='',skip=0;
if(st===4&&!K.giftReady()){K.graduate();K.save();T('סיימת את הצעדים הראשונים: 60 זהב ושני שיקויים');st=5;}
if(st<5){sm='צעד '+(st+1)+' מתוך 5';skip=1;}
if(st===0){t='בחצר הקרב מחכה חזיר מסלע. קרב אחד קצר, ואף ציוד לא הולך לאיבוד.';b='לקרב הראשון';f='battle/';}
else if(st===1){t='מצאת פריט חזק יותר. הוא בתיק, ואפשר ללבוש אותו עכשיו.';b='ללבוש';f=function(){UI.open(best(),draw);};}
else if(st===2){t='בנפחייה מחזקים את הציוד. השדרוג הראשון של כל פריט תמיד מצליח.';b='לנפחייה';f=function(){to('forge');};}
else if(st===3){t='שער הדרכים פתוח. כפר השיזף קרוב, ויש שם מישהי שצריכה עזרה.';b='לצאת למפה';f='map/';}
else if(st===4){t='בכל יום מחכה כאן מתנה חדשה. הראשונה שלך כבר הגיעה.';b='לקחת את המתנה';f=gift;}
else{var mt=D.MATES.filter(function(m){return!s.mates[m.id]&&s.lvl>=m.lvl&&s.gold>=m.cost;})[0],up=Object.keys(s.gear).filter(function(k){return s.gear[k]<K.MAX&&s.gold>=K.cost(k)*1.6&&K.chance(k)>=60;}).sort(function(a,b){return K.cost(a)-K.cost(b)-(a==='weapon'?40:0)+(b==='weapon'?40:0);})[0],due=D.PLACES.filter(K.bossDue)[0],bw=best(),q=K.quests().filter(function(i){var x=D.QUESTS[i];return s.q[x[0]]>=x[1]&&!s.q.got[i];})[0];
if(s.free){t='יש לך נקודת אימון. בחרו במה להתחזק.';b='לאימון';f=function(){to('tr');};}
else if(K.giftReady()){t='המתנה של היום הגיעה.';b='לקחת את המתנה';f=gift;}
else if(bw){t=D.ITEMS[bw.i][1]+' מהתיק חזק יותר ממה שלובשים עכשיו.';b='להשוות';f=function(){UI.open(bw,draw);};}
else if(q!==undefined){t='משימה הושלמה: '+D.QUESTS[q][2]+'.';b='לקבל '+D.QUESTS[q][3]+' זהב';f=function(){claim(q);};}
else if(mt){t=mt.n+' מחכה באולם השבט. '+mt.t+'.';b='לאולם השבט';f='clan/';}
else if(up){t='יש לך '+Math.floor(s.gold)+' זהב. בנפחייה אפשר לחזק את '+D.ITEMS[s.wear[up].i][1]+'.';b='לשדרג, '+K.cost(up)+' זהב';f=function(){pick=up;store.set('kforge',up);draw();to('forge');};}
else if(due){t=D.FOES[due.boss].n+' מחכה לך: '+due.n+'. כדאי להגיע עם חיים מלאים ושני שיקויים.';b='למפה';f='map/';}
else{var nx=D.PLACES.filter(function(p){return p.lvl>s.lvl;})[0],left=K.need(s.lvl)-s.xp;t='עוד '+left+' ניסיון לרמה '+(s.lvl+1)+'.'+(nx?' '+nx.n+' ייפתח ברמה '+nx.lvl+'.':'');b=s.en>=3?'לצאת למפה':'לחצר הקרב';f=s.en>=3?'map/':'battle/';}}
g.textContent='';g.append(el('p',{},[sm?el('small',{text:sm}):'',t]),el('div',{class:'btns'},[typeof f==='string'?el('a',{class:'btn',href:f,text:b}):UI.b(b,'',f),skip?el('button',{type:'button',class:'k-quiet',text:'לדלג על ההדרכה',onclick:function(){s.g=5;K.save();draw();}}):'']));}
function best(){return s.bag.slice().filter(function(w){return K.better(w)>0;}).sort(function(a,b){return K.better(b)/K.D.SLOTS[D.ITEMS[b.i][0]][3]-K.better(a)/K.D.SLOTS[D.ITEMS[a.i][0]][3];})[0];}
function gift(){var o=K.gift();if(!o)return;UI.snd('coin');if(o.item)UI.dlg('מתנת היום',[el('h2',{text:'מתנת היום'}),UI.found(o.item),el('div',{class:'k-btns'},[el('button',{type:'button',class:'btn','data-close':'',text:'תודה'})])]);else T('מתנת היום אצלך');draw();}
function claim(i){if(K.claim(i)){UI.snd('coin');T('קיבלת '+D.QUESTS[i][3]+' זהב');draw();}}
function draw(){var t=K.stats();$('#hp0').src=UI.heroPic();$('#hn').textContent=UI.nm()+' מהמגדל הצפוני';$('#lv').textContent='רמה '+s.lvl;
var ss=$('#ss');ss.textContent='';[['התקפה',t.atk],['הגנה',t.def],['מכה קשה',t.crit+'%'],['התחמקות',t.dodge+'%']].forEach(function(x){ss.append(el('span',{},[x[0],el('b',{text:x[1]})]));});
var tr=$('#tr');tr.textContent='';tr.append(UI.train(draw));
var e=$('#eq');e.textContent='';Object.keys(D.SLOTS).forEach(function(k){e.append(UI.item(s.wear[k],function(){pick=k;store.set('kforge',k);draw();if(matchMedia('(max-width:1000px)').matches)to('forge');},{on:k===pick,tag:'שדרוג '+s.gear[k]}));});
// bag
var b=$('#bg');b.textContent='';var l=s.bag.slice().sort(function(x,y){return(K.better(y)>0)-(K.better(x)>0)||y.r-x.r||D.ITEMS[y.i][3]-D.ITEMS[x.i][3];});l.forEach(function(w){b.append(UI.item(w,function(){UI.open(w,draw);},{cmp:1}));});
$('#bt').textContent=l.length?'התיק, '+l.length+' מתוך 24':'התיק';if(!l.length)b.append(el('p',{class:'muted',style:'grid-column:1/-1',text:'התיק ריק. פריטים מוצאים בקרבות ובדרכים.'}));
var j=s.bag.filter(function(w){return w.r<2&&K.better(w)<=0;}),sum=j.reduce(function(a,w){return a+K.sellp(w);},0);$('#junk').hidden=j.length<2;$('#junk').textContent='למכור '+j.length+' פריטים חלשים, '+sum+' זהב';$('#junk').onclick=function(){j.forEach(K.sell);UI.snd('coin');T('נמכרו. קיבלת '+sum+' זהב');draw();};
// forge
var w=s.wear[pick],x=D.ITEMS[w.i],f=$('#fg'),mx=s.gear[pick]>=K.MAX,sl=D.SLOTS[pick];f.textContent='';f.append(el('div',{class:'forge'},[el('img',{src:UI.IMG+x[2],alt:''}),el('div',{},[el('h3',{text:x[1]}),el('p',{class:'muted',text:mx?'הגיע לשדרוג '+K.MAX+', האחרון':sl[1]+' '+K.val(pick)+', אחרי השדרוג '+K.val(pick,null,s.gear[pick]+1)}),el('p',{class:'muted',text:mx?'':K.chance(pick)>=100?'ההצלחה בטוחה':'סיכוי '+K.chance(pick)+'%. לא הצליח? הפריט נשאר.'})])]),el('button',{type:'button',class:'btn full',id:'upb',style:'margin-top:16px',disabled:mx||s.gold<K.cost(pick)?'':null,text:mx?'שדרוג מלא':'לשדרג, '+K.cost(pick)+' זהב',onclick:function(){var r=K.upgrade(pick);UI.snd(r==='ok'?'clang':'miss');T(r==='ok'?'השדרוג הצליח! '+x[1]+' בשדרוג '+s.gear[pick]:'הפעם זה לא הצליח. הפריט נשאר כמו שהיה');draw();var u=$('#upb');if(u&&!u.disabled)u.focus({preventScroll:true});}}),el('p',{class:'muted k-sm',text:'בוחרים פריט למעלה. השדרוג נשמר גם כשמחליפים אותו.'}));
var q=$('#qs');q.textContent='';K.quests().forEach(function(i){var A=D.QUESTS[i],n=Math.min(A[1],s.q[A[0]]),done=n>=A[1],got=s.q.got[i];q.append(el('div',{class:'row'},[el('b',{text:A[2]}),done&&!got?el('button',{type:'button',class:'opt',style:'flex:none;padding:0 14px',text:'לקבל '+A[3]+' זהב',onclick:function(){claim(i);}}):el('em',{text:got?'הושלם':n+' מתוך '+A[1]})]));});
$('#pv').textContent='שיקוי, מחזיר '+K.potv()+' חיים';$('#pot').textContent='25 זהב';$('#pot').disabled=s.gold<25;$('#bot').textContent=K.BOTTLE+' זהב';$('#bot').disabled=s.gold<K.BOTTLE;
$('#pc').textContent=(s.pot===1?'שיקוי אחד':s.pot+' שיקויים')+(s.bot?', '+(s.bot===1?'בקבוק כוח אחד':s.bot+' בקבוקי כוח'):'');
var us=$('#use');us.textContent='';if(s.pot&&s.hp<t.maxHp-1)us.append(el('button',{type:'button',class:'opt',text:'לשתות שיקוי',onclick:function(){UI.snd('drink');T('חזרו לך '+K.drink()+' חיים');draw();}}));if(s.bot)us.append(el('button',{type:'button',class:'opt',text:'לשתות בקבוק כוח',onclick:function(){K.bottle();UI.snd('drink');T('קיבלת 10 כוח');draw();}}));
// gifts
var gf=$('#gf'),rd=K.giftReady(),at=s.gift.n%7;gf.textContent='';D.DAILY.forEach(function(g,i){var got=i<at||(!rd&&at===0),on=rd&&i===at;gf.append(el('div',{class:(got?'got ':'')+(on?'on':'')},[el('img',{src:UI.IMG+g[2],alt:'',loading:'lazy'}),el('b',{text:g[0]}),el('small',{text:got?'נלקח':on?'היום':'יום '+(i+1)})]));});
$('#gt').textContent=rd?'':'המתנה הבאה תחכה מחר. אם מפספסים יום, ממשיכים מאותו מקום.';if(rd&&s.g>=4){$('#gt').append(UI.b('לקחת את המתנה','night',gift));}
goal();live();K.head();}
$('#pot').onclick=function(){if(K.buyPot()){UI.snd('coin');T('שיקוי נכנס לתיק');draw();}};
$('#bot').onclick=function(){if(K.buyBottle()){UI.snd('coin');T('בקבוק כוח נכנס לתיק');draw();}};
$('#inb').onclick=function(){var r=K.inn();if(r==='full'){T('החיים כבר מלאים');return;}UI.snd('heal');T(r==='soup'?'הפונדקאית הגישה לך מרק. אפשר לחזור לדרך':r==='poor'?'אין מספיק זהב. החיים מתמלאים גם לבד':'ישנת טוב. החיים מלאים');draw();};
UI.ready(function(){draw();UI.news();});setInterval(live,1000);
if(location.hash)setTimeout(function(){var n=$(location.hash);if(n)n.scrollIntoView();},60);
})();
