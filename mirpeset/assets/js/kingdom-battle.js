// the battle page: choosing an opponent, rounds, effects, loot
(function(){
var s=K.s,D=K.D,Z=D.Z,F=null,foe='boar',strike=0,guard=1,pw=false,busy=false,first=false,ctx=null,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var BG=['','k_arena.jpg','k_arena2.jpg','k_arena3.jpg'],AS={'k_enemy.webp':969/706,'k_foe_wolf.webp':860/508,'k_foe_raider.webp':860/852,'k_foe_salt.webp':860/834,'k_foe_bird.webp':860/697,'k_foe_boss.webp':855/860};
var ZY=[.12,.34,.56,.84];
// ---------- effects ----------
var cv=$('#fx'),cx=cv.getContext('2d'),P=[],run=0,W,H,dpr=Math.min(1.5,window.devicePixelRatio||1);
function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;}
function spot(id,z){var f=$(id).getBoundingClientRect(),c=cv.getBoundingClientRect(),w=id==='#f1';return{x:f.left-c.left+f.width*(w?.45:.66),y:f.top-c.top+f.height*ZY[z]};}
function spark(o,n,col,sp,g,sz){if(calm)return;for(var i=0;i<n;i++){var a=Math.random()*6.283,v=sp*(.3+Math.random());P.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.35,l:1,d:.018+Math.random()*.03,c:col[i%col.length],g:g,s:sz*(.5+Math.random())});}loop();}
function slash(o,dir,big,col){if(calm)return;P.push({k:'s',x:o.x,y:o.y,l:1,d:.07,dir:dir,r:big?120:84,c:col||'#FFF1CF'});loop();}
function ring(o,col){if(calm)return;P.push({k:'r',x:o.x,y:o.y,l:1,d:.055,c:col,r:14});loop();}
function loop(){if(run)return;run=1;size();requestAnimationFrame(step);}
function step(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';cx.lineCap='round';P=P.filter(function(p){p.l-=p.d;return p.l>0;});P.forEach(function(p){cx.globalAlpha=Math.max(0,p.l);cx.strokeStyle=cx.fillStyle=p.c;
if(p.k==='s'){var t=1-p.l;cx.lineWidth=p.l*13;cx.beginPath();cx.ellipse(p.x-p.dir*p.r*.5,p.y,p.r,p.r*.72,p.dir*.5,p.dir>0?-1.3+t*1.1:1.85+t*1.1,p.dir>0?-.2+t*1.9:3+t*1.9);cx.stroke();cx.lineWidth=p.l*4;cx.strokeStyle='#fff';cx.stroke();}
else if(p.k==='r'){p.r+=7;cx.lineWidth=5*p.l;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.stroke();}
else{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.97;cx.lineWidth=p.s;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);cx.stroke();}});
cx.globalAlpha=1;if(P.length)requestAnimationFrame(step);else{run=0;cx.clearRect(0,0,W,H);}}
addEventListener('resize',function(){if(run)size();});
function word(id,t,cls,z){var f=$(id),h=el('span',{class:'hit '+(cls||''),text:t,style:'top:'+Math.max(-4,(ZY[z===undefined?1:z]*100-12))+'%'});f.append(h);setTimeout(function(){h.remove();},1150);}
function cls(id,c,ms){var f=$(id);f.classList.remove(c);void f.offsetWidth;f.classList.add(c);setTimeout(function(){f.classList.remove(c);},ms);}
function shake(){if(!calm)cls('#fg','shk',360);}
var DUST={boar:['#C9A46B','#8E7A55','#E9B25A'],wolf:['#8B6A44','#B23A2C','#C9A46B'],raider:['#D98A52','#F3D488','#A9603A'],salt:['#FFE3E0','#FFFFFF','#8FE3DA'],bird:['#9FD4FF','#8C93A0','#FFFFFF'],keeper:['#FF8A3D','#C9B48A','#FFD27A'],white:['#FFFFFF','#CFE0EA','#B23A2C'],mask:['#FF9A5A','#F3D488','#8E3B22']};
function pop(id){var m=D.MATES.filter(function(x){return x.id===id;})[0],i=el('img',{class:'k-pop',src:UI.IMG+m.pic,alt:''});$('#fg').append(i);setTimeout(function(){i.remove();},1200);return m.n;}
// ---------- drawing ----------
function say(t,c){$('#in').hidden=true;$('#log').prepend(el('div',{class:'lg',style:'color:'+c,text:t}));while($('#log').children.length>7)$('#log').lastChild.remove();}
function hero(){var f=$('#f1');f.className='fi'+(s.hero==='m'?' m':'');f.textContent='';f.append(el('img',{src:UI.heroPic(),alt:''}));}
function enemy(id){var f=D.FOES[id],n=$('#f2');n.className='fi '+(f.look||'');n.style.setProperty('--ht',f.ht);n.style.setProperty('--as',AS[f.pic]);var im=$('img',n);if(!im||im.getAttribute('src')!==UI.IMG+f.pic){n.textContent='';n.append(el('img',{src:UI.IMG+f.pic,alt:''}));}$('#bn').textContent=f.n;$('#bc').className=f.boss?'boss':'';}
function hab(l,f){var n=$('#bs');n.textContent='רמה '+l;n.append(el('span',{class:'hb',text:', '+f.h}));}
function bars(){var t=K.stats();$('#an').textContent=UI.nm();$('#ah').textContent=Math.ceil(s.hp)+'/'+t.maxHp;$('#aw').style.width=s.hp/t.maxHp*100+'%';var m=s.on.map(function(i){return D.MATES.filter(function(x){return x.id===i;})[0].n.split(/[ ,]/)[0];});$('#as').textContent='רמה '+s.lvl+', התקפה '+t.atk+(m.length?', עם '+m.join(' ועם '):'');
if(F){$('#bh').textContent=F.hp+'/'+F.max;$('#bw').style.width=F.hp/F.max*100+'%';hab(F.lvl,F.f);}else{$('#bh').textContent='';$('#bw').style.width='100%';hab(s.lvl,D.FOES[foe]);}K.head();}
// words that teach the first battle
function tell(){if(first)return['בוחרים לאן לתקוף ועל מה להגן, ואז לוחצים לתקוף.','החזיר אוהב לתקוף נמוך. ההגנה הטובה מולו היא צד ורגליים.','מכת כוח חזקה יותר, וחוזרת אחרי שני סיבובים. שווה לנסות.','החיים יורדים? שיקוי מחזיר '+K.potv()+' חיים, עד פעמיים בקרב.'][F.turn-1]||F.tell+'.';return F.tell+'.';}
function draw(){var t=K.stats();bars();if(!F)return;$('#tn').textContent='סיבוב '+F.turn;$('#tell').textContent=tell();
$$('#st .opt').forEach(function(x,i){x.setAttribute('aria-pressed',i===strike);});$$('#gd .opt').forEach(function(x,i){x.setAttribute('aria-pressed',i===guard);});
$('#pw').setAttribute('aria-pressed',pw);$('#pw').textContent=F.cd?(F.cd===1?'מכת כוח בסיבוב הבא':'מכת כוח בעוד '+F.cd):'מכת כוח';$('#pw').disabled=!!F.cd;$('#pt').textContent=!s.pot?'אין שיקויים':F.drunk>=2?'שתית פעמיים':'שיקוי ('+s.pot+')';$('#pt').disabled=!s.pot||F.drunk>=2||s.hp>=t.maxHp;$('#go').disabled=busy;}
function mode(m){$('#pick').hidden=m!=='pick';$('#ctl').hidden=m!=='ctl';$('#end').hidden=m!=='end';$('#out').hidden=m!=='ctl';}
// ---------- choosing ----------
function choose(){F=null;ctx=null;first=false;mode('pick');K.sync();var c=K.court(),ok=c.filter(function(x){return x.open;});if(!ok.some(function(x){return x.id===foe;}))foe='boar';$('#pn').textContent='חצר הקרב';$('#bgi').src=UI.IMG+BG[1];hero();$('#f2').classList.remove('down');
var g=$('#fl');g.textContent='';c.forEach(function(x){var f=D.FOES[x.id];g.append(el('button',{type:'button',class:'opt',disabled:x.open?null:'','aria-pressed':String(x.id===foe),'data-foe':x.id,onclick:function(){foe=x.id;$$('.opt',g).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.foe===foe));});info();}},[f.n,el('small',{text:x.open?(f.boss?'יריב גדול':'רמה '+s.lvl):'נפתח ברמה '+f.lvl})]));});info();}
function info(){enemy(foe);bars();$('#tn').textContent='לפני הקרב';$('#log').textContent='';var n=$('#in'),t=K.stats(),f=D.FOES[foe],lv=f.boss?Math.max(f.lvl,s.lvl):s.lvl;n.hidden=false;n.textContent='';n.append(el('p',{text:f.h+'.'}),el('p',{class:'muted',style:'margin-top:6px',text:'סיכוי לניצחון בלי תכנון: '+K.odd(foe,lv)+'%. מי ששם לב להרגלים של היריב מצליח יותר. מפסידים? שום ציוד לא נלקח.'}));
if(s.hp<t.maxHp*.6){n.append(el('p',{class:'muted',style:'margin-top:10px',text:'יש לך '+Math.floor(s.hp)+' חיים מתוך '+t.maxHp+'. כדאי לנוח לפני הקרב.'}));var o=el('div',{class:'opts',style:'margin-top:10px'});if(s.pot)o.append(el('button',{type:'button',class:'opt',text:'שיקוי ('+s.pot+')',onclick:function(){K.drink();UI.snd('drink');info();}}));o.append(el('button',{type:'button',class:'opt',text:s.gold<K.innp()?'מרק בפונדק, בחינם':'לינה בפונדק, '+K.innp()+' זהב',onclick:function(){if(K.inn()==='poor')T('אין מספיק זהב. החיים מתמלאים גם לבד');else UI.snd('heal');info();}}));n.append(o);}}
// ---------- the battle ----------
function start(p){K.sync();ctx=p||null;foe=p?p.foe:foe;var f=D.FOES[foe],lv=p?p.lvl:f.boss?Math.max(f.lvl,s.lvl):s.lvl,pl=p&&D.PLACES.filter(function(x){return x.id===p.p;})[0];first=s.c.wins+s.c.losses===0;F=K.fight(foe,lv);strike=0;guard=1;pw=false;busy=false;hero();enemy(foe);$('#f2').classList.remove('down');$('#bgi').src=UI.IMG+BG[pl?pl.bg:1];$('#pn').textContent=pl?pl.n:'חצר הקרב';$('#log').textContent='';$('#in').hidden=false;$('#in').textContent='';$('#in').append(el('p',{text:'שניכם בוחרים באותו רגע, ואז רואים מה קרה. מכה למקום מוגן כמעט לא כואבת.'}));mode('ctl');draw();}
function play(ev){busy=true;draw();var i=0,meHp=s.hp;
(function next(){if(i>=ev.length){busy=false;if(F.over)finish();else{draw();}return;}
var e=ev[i++],nm=F.f.n,wait=430,o;
if(e.who==='me'){cls('#f1','lun1',380);UI.snd('swing');setTimeout(function(){o=spot('#f2',e.z);
if(e.k==='miss'){word('#f2','חמק','word',e.z);UI.snd('miss');say(nm+' חמק מהמכה ל'+Z[e.z],'#C3BAA8');}
else if(e.k==='block'){ring(o,'#F3D488');spark(o,26,['#FFE9A8','#FFB54A','#fff'],6,.22,2.4);UI.snd('block');word('#f2','נחסם','word',e.z);say(nm+' חסם את המכה ל'+Z[e.z]+'. ירדו לו '+e.d,'#C3BAA8');}
else{slash(o,-1,e.p||e.crit);spark(o,e.crit||e.p?34:18,DUST[F.id],e.crit||e.p?7.5:5,.3,e.p?3.6:2.8);UI.snd(e.crit||e.p?'crit':'hit');cls('#f2','hurt',420);if(e.crit||e.p)shake();word('#f2','-'+e.d,e.crit||e.p?'big':'',e.z);say((e.p?'מכת כוח ל':'פגיעה ב')+Z[e.z]+(e.crit?', מכה קשה':'')+'. ירדו לו '+e.d,'#F3D488');}
bars();},150);}
else if(e.who==='mate'){var m=pop(e.id);wait=560;if(e.k==='heal'){UI.snd('heal');word('#f1','+'+e.d,'heal',1);say(m+' טיפל בך. חזרו לך '+e.d+' חיים','#BFE8A8');}
else if(e.k==='guard'){o=spot('#f1',e.z);cls('#f2','lun2',380);ring(o,'#E3B255');spark(o,22,['#FFE9A8','#FFB54A'],6,.22,2.4);UI.snd('block');word('#f1','נעצר','word',e.z);say(m+' עצר בשבילך מכה ל'+Z[e.z],'#BFE8A8');}
else{o=spot('#f2',1);UI.snd('arrow');spark(o,14,DUST[F.id],5,.3,2.6);cls('#f2','hurt',420);word('#f2','-'+e.d,'',1);say('החץ של אלה פגע. ירדו לו '+e.d,'#BFE8A8');}bars();}
else{cls('#f2','lun2',380);UI.snd('swing');wait=460;setTimeout(function(){o=spot('#f1',e.z);
if(e.k==='miss'){word('#f1','התחמקת','word',e.z);UI.snd('miss');say('התחמקת ממכה ל'+Z[e.z],'#BFE8A8');}
else if(e.k==='block'){ring(o,'#F3D488');spark(o,28,['#FFE9A8','#FFB54A','#fff'],6.5,.22,2.4);UI.snd('block');word('#f1','חסמת','word',e.z);say('חסמת מכה '+(e.heavy?'כבדה ':'')+'ל'+Z[e.z]+'. ירדו לך '+e.d,'#C3BAA8');}
else{slash(o,1,e.heavy,'#FFB9A0');spark(o,e.heavy?30:14,['#FFB08A','#D9A441','#FFE1C4'],e.heavy?7:4.5,.3,2.6);UI.snd(e.heavy?'crit':'hit');cls('#f1','hurt',420);shake();word('#f1','-'+e.d,e.heavy?'big':'',e.z);say(nm+(e.heavy?' הנחית מכה כבדה על ה':' פגע לך ב')+Z[e.z]+'. ירדו לך '+e.d,'#E98A78');}
bars();},150);}
setTimeout(next,calm?120:wait);})();}
function finish(){var w=F.over===1,lv=F.lvl,f=F.f,back=ctx,was=first;$(w?'#f2':'#f1').classList.add('down');UI.snd(w?'win':'lose');mode('end');var e=$('#end');e.textContent='';$('#tn').textContent='הקרב נגמר';var o=F.end();
e.append(el('h2',{class:'gt',text:w?(f.boss?'ניצחון גדול':'ניצחון'):'הפעם '+f.n+' ניצח'}),el('p',{class:'muted',text:w?(f.boss?'הסיפור הזה יגיע לעיר לפניך.':''):'שום ציוד לא נלקח. '+tip(f)}),UI.gains(o),o.item?UI.found(o.item):'',UI.level(o.up));var tr=el('div',{});function t(){tr.textContent='';tr.append(UI.train(t));bars();}t();e.append(tr);
var b=el('div',{class:'k-btns'});if(was){b.append(el('a',{class:'btn',href:'../',text:w?'לעיר, ללבוש את מה שמצאת':'לעיר, להתחזק ולחזור'}),UI.b('עוד קרב','night',again));}
else if(back){b.append(el('a',{class:'btn',href:'../map/',text:'חזרה למפה'}));if(!w)b.append(UI.b('לחצר הקרב','night',choose));b.append(el('a',{class:'btn night',href:'../',text:'לעיר'}));}
else b.append(UI.b('עוד קרב','',again,{id:'ag'}),el('a',{class:'btn night',href:'../',text:'חזרה לעיר'}));e.append(b);
F=null;$('#as').textContent='';var lvv=lv;bars();$('#bw').style.width=w?'0%':$('#bw').style.width;hab(lvv,f);if(w)$('#bh').textContent='';UI.news();
var r=e.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.75)e.scrollIntoView({block:'center'});}
function tip(f){return f.tr==='mirror'||f.tr==='mirror2'?'הוא תוקף את מה שנשאר פתוח קודם, אז כדאי לכסות דווקא אותו.':f.tr==='heavy'?'כשהאגרוף עולה, מגנים על ראש וחזה.':f.tr==='order'?'הוא מכה לפי סדר. אפשר לספור יחד איתו.':f.tr==='dodge'?'הוא בא מלמעלה. ראש וחזה הם ההגנה הטובה מולו.':f.boss||f.tr?'הנשיכה הכפולה באה בעיקר למטה.':'הוא תוקף נמוך. צד ורגליים הם ההגנה הטובה מולו.';}
function again(){choose();$('#ar').scrollIntoView({block:'start'});}
$$('#st .opt').forEach(function(x,i){x.onclick=function(){strike=i;draw();};});$$('#gd .opt').forEach(function(x,i){x.onclick=function(){guard=i;draw();};});
$('#pw').onclick=function(){if(!F.cd){pw=!pw;draw();}};$('#pt').onclick=function(){if(busy||!F||F.over)return;var v=K.drink(F);if(v){UI.snd('drink');word('#f1','+'+v,'heal',1);say('שתית שיקוי. חזרו לך '+v+' חיים','#BFE8A8');draw();}};
$('#go').onclick=function(){if(busy||!F||F.over)return;var p=pw;pw=false;play(F.round(strike,guard,p));};
$('#st0').onclick=function(){start();};$('#out').onclick=function(){if(busy)return;s.pend=null;K.save();T('יצאת מהקרב. החיים נשארו כמו שהם');choose();};
UI.sbtn($('#sb'));
UI.ready(function(){hero();if(s.pend)start(s.pend);else if(s.c.wins+s.c.losses===0)start();else choose();});
window.KB={get F(){return F;},get busy(){return busy;}};
})();
