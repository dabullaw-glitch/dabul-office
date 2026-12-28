// Meeting an animal: a full screen scene with one of three small skill games. Nothing is caught, the animal decides to come along
(function(){
var C=window.CR,s=C.s,cur=null;
function icon(){return el('span',{'aria-hidden':'true',style:'font:400 30px/1 Arial',text:'×'});}
// opens the scene. done(result) gets 'friend', 'again' (already a friend, now closer), 'away' or 'closed'
C.meet=function(id,hab,done){var a=C.an(id),H=C.HAB.filter(function(h){return h.id===hab;})[0],t=C.now(),old=!!s.own[id],over=false,st,back=document.activeElement;
var img=el('img',{src:C.src(id,true),alt:a.name}),an=el('div',{class:'cr-an eat'},[img]),cv=el('canvas',{'aria-hidden':'true'}),pn=el('div',{class:'cr-pn'}),scene=el('div',{class:'cr-st'},[el('img',{class:'bg',src:BASE+'img/'+(hab==='valley'?'c_valley.jpg':H.pic),alt:''}),el('div',{class:'cr-sky'}),el('div',{class:'cr-vg'}),an,cv,el('div',{class:'cr-mh'},[el('div',{},[el('h2',{text:a.name}),el('p',{text:a.real+' · '+C.EL[a.el][0]+(old?' · כבר חבר'+(a.g==='f'?'ה':''):'')})]),el('button',{type:'button',class:'cr-x','aria-label':'לעזוב בשקט',onclick:function(){end('closed');}},[icon()])])]);
an.style.setProperty('--f',-1);if(C.dir(id)<0)img.style.transformOrigin='50% 100%';
var root=el('div',{class:'cr-meet ph-'+t.ph,role:'dialog','aria-modal':'true','aria-label':'פגישה עם '+a.name},[scene,pn]);document.body.append(root);document.body.style.overflow='hidden';st=C.canvas(cv);st.ambient(t.ph);st.start();s.seen[id]=1;
var clean=[];function on(o,e,f,op){o.addEventListener(e,f,op);clean.push(function(){o.removeEventListener(e,f,op);});}
on(document,'keydown',function(e){if(e.key==='Escape')end('closed');if(e.key==='Tab'){var F=$$('button:not(:disabled),a[href]',root);if(!F.length)return;var i=F.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();F[F.length-1].focus();}else if(!e.shiftKey&&(i<0||i===F.length-1)){e.preventDefault();F[0].focus();}}});
function end(r){if(cur!==root)return;cur=null;over=true;clean.forEach(function(f){f();});st.stop();root.remove();document.body.style.overflow='';C.save();if(back&&back.isConnected)back.focus({preventScroll:true});done(r);}
cur=root;
function pose(p){an.className='cr-an '+p;}
function center(){var r=an.getBoundingClientRect(),q=scene.getBoundingClientRect();return[r.left-q.left+r.width/2,r.top-q.top+r.height*.45,r];}
function meter(label,need){var u=el('u'),i=el('i',{style:'--need:'+(need*100)+'%'},[u]);return{n:el('div',{class:'cr-met'+(need>=1?' all':'')},[el('span',{text:label}),i]),set:function(v){u.style.width=Math.max(0,Math.min(1,v))*100+'%';}};}
function intro(title,text,go){pn.textContent='';var b=el('button',{type:'button',class:'btn big full',text:'להתחיל',onclick:function(){C.fx('tap');go();}});pn.append(el('h3',{text:title}),el('p',{text:text}),b);b.focus({preventScroll:true});}
function won(q){if(over)return;pose('joy');C.fx('win');var c=center();st.burst('gold',c[0],c[1],40);st.burst(a.el,c[0],c[1],24);setTimeout(function(){if(over)return;s.meets++;s.q.meet++;var n=C.join(id),o=s.own[id],up=0,closer=false;if(n)s.car+=8;else{s.car+=5;up=C.gain(id,18+o.l*3+(q>.9?8:0));if(o.cl<5){o.cl++;closer=true;}}C.save();joined(n,up,closer);},1100);}
function lost(why){if(over)return;pose('gone');C.fx('lose');s.q.meet+=0;pn.textContent='';pn.append(el('h3',{text:'הפעם לא'}),el('p',{text:why}),el('button',{type:'button',class:'btn full',text:'לנסות שוב',onclick:function(){an.style.removeProperty('--k');begin();}}),el('button',{type:'button',class:'btn night full',text:'לחזור לציור',onclick:function(){end('away');}}));$('button',pn).focus({preventScroll:true});}
function joined(n,up,closer){var o=s.own[id],t2=n?a.name+' '+C.g(id,'הצטרף','הצטרפה')+' לחבורה':C.g(id,'שמח','שמחה')+' לראות אתכם שוב';
var J=el('div',{class:'cr-joined e-'+a.el},[el('img',{src:C.src(id,true),alt:a.name}),el('h2',{class:'gt',text:a.name}),el('div',{},[C.tag(a.el),el('span',{class:'muted',style:'margin-inline-start:12px',text:'רמה '+o.l})]),el('p',{style:'font-weight:600;font-size:19px',text:n?t2+'!':t2+'.'+(closer?' הקרבה גדלה.':'')+(up?' עלייה לרמה '+o.l+'!':'')}),n?el('p',{text:a.story}):C.hearts(o.cl),el('p',{class:'cr-fact'},[el('b',{text:'באמת: '}),a.fact]),el('p',{class:'muted',text:'קיבלתם '+(n?8:5)+' חרובים.'}),el('div',{class:'btns'},[el('button',{type:'button',class:'btn big',text:'להמשיך',onclick:function(){end(n?'friend':'again');}})])]);
root.append(J);$('button',J).focus({preventScroll:true});C.fx('heal');}
function begin(){pose('eat');({song:song,still:still,food:food})[a.game]();}
// 1. song: notes fall from the animal to the gold ring, answer on the beat
function song(){pose('');intro('לענות לשיר',C.g(id,'הוא מחכה','היא מחכה')+' לתשובה. הקישו בדיוק כשהאור מגיע לטבעת הזהב.',function(){
var sp=s.easy?.8:1,beat=(id===9||id===15||id===21?.62:id===13||id===16?.46:.54)/sp,pat=[1,1,1,1,1,.5,.5,1,1,.5,.5,1,.5,.5,1],T0=1.5,N=[],t=T0+.7,r0=performance.now(),good=0,done2=0,need=s.easy?.45:.55,idx=0,wins=s.easy?.24:.17;
for(var i=0;i<14;i++){N.push({t:t,h:0,n:[0,2,4,3,1,4,5,2,0,3,5,4,6,7][i]});t+=beat*pat[i]*(pat[i]===.5&&s.easy?2:1);}
pn.textContent='';var m=meter('הקשבה',need),say=el('div',{class:'cr-say',role:'status',text:'להקשיב...'}),b=el('button',{type:'button',class:'btn cr-hold',text:'עכשיו'});pn.append(m.n,say,b);b.focus({preventScroll:true});
function now(){return(performance.now()-r0)/1000;}
function tap(e){if(over||idx>=N.length)return;if(e)e.preventDefault();var x=now(),best=null;for(var i=idx;i<N.length;i++){if(!N[i].h&&(best===null||Math.abs(N[i].t-x)<Math.abs(best.t-x)))best=N[i];}if(!best||Math.abs(best.t-x)>wins+.12){return;}var d=Math.abs(best.t-x);if(d<=wins){best.h=1;good+=1;C.tone(C.SC[best.n],0,.45);say.textContent=d<wins*.45?'בדיוק!':'יפה';say.className='cr-say g';var w=st.dim();st.burst('gold',w[0]/2,ringY(),d<wins*.45?14:7);pose('pulse');setTimeout(function(){if(!over)pose('');},140);}else{best.h=2;say.textContent=best.t>x?'קצת מוקדם':'קצת מאוחר';say.className='cr-say y';C.fx('bad');}m.set(good/N.length);}
on(root,'pointerdown',function(e){if(idx<N.length&&!e.target.closest('.cr-x'))tap(e);});on(document,'keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat&&idx<N.length&&!e.target.closest('.cr-x'))tap(e);});
function ringY(){return st.dim()[1]-46;}
C._song={N:N,now:now};
st.draw(function(x,W,H,tt,dot){if(over)return;var n=now(),cx=W/2,ry=ringY(),c=center(),sy=c[1]-c[2].height*.12;x.strokeStyle='rgba(243,212,136,.35)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx,sy);x.lineTo(cx,ry);x.stroke();x.strokeStyle='#F3D488';x.lineWidth=4;x.beginPath();x.arc(cx,ry,27,0,6.283);x.stroke();x.lineWidth=1;x.beginPath();x.arc(cx,ry,34,0,6.283);x.stroke();
for(var i=0;i<N.length;i++){var o=N[i],k=1-(o.t-n)/T0;if(k<0)continue;if(!o.h&&n>o.t+wins){o.h=2;say.textContent='זה ברח. הבא בתור';say.className='cr-say';}if(o.h)continue;var y=sy+(ry-sy)*k,z=30+26*Math.min(1,k);x.globalAlpha=Math.min(1,k*5);x.drawImage(dot(C.EL[a.el][1]),cx-z,y-z,z*2,z*2);x.fillStyle='#FFF6DC';x.beginPath();x.arc(cx,y,8,0,6.283);x.fill();x.globalAlpha=1;}
while(idx<N.length&&N[idx].h)idx++;
if(idx>=N.length&&!done2){done2=1;st.draw(null);setTimeout(function(){if(good/N.length>=need)won(good/N.length);else lost('עניתם על '+good+' צלילים מתוך '+N.length+'. צריך '+Math.ceil(need*N.length)+'. '+C.g(id,'הוא עף','היא הלכה').replace('הוא עף','הוא התרחק')+' קצת, אבל עוד שומעים אותו.'.replace('אותו',C.g(id,'אותו','אותה')));},500);}});});}
// 2. patience: come closer while it eats, freeze when it looks
function still(){pose('eat');an.style.setProperty('--k',.5);intro('להתקרב בשקט','לחצו והחזיקו כדי להתקרב. כשה'+a.real+' '+C.g(id,'מרים','מרימה')+' ראש, עזבו מיד.',function(){
var hold=false,d=0,al=0,mode='eat',tm=1.6,last=performance.now(),grace=0,sl=s.easy?1.5:1;pn.textContent='';
var m=meter('קרבה',1),say=el('div',{class:'cr-say g',role:'status'}),b=el('button',{type:'button',class:'btn cr-hold',text:'להחזיק כדי להתקרב'});pn.append(m.n,say,b);b.focus({preventScroll:true});
function H(v){return function(e){if(e.type==='keydown'||e.type==='keyup'){if(e.key!==' '&&e.key!=='Enter')return;if(e.target.closest&&e.target.closest('.cr-x'))return;}if(v&&e.type==='pointerdown'&&e.target.closest('.cr-x'))return;if(v||hold)e.preventDefault();hold=v;};}
on(root,'pointerdown',H(true));on(window,'pointerup',H(false));on(window,'pointercancel',H(false));on(document,'keydown',H(true));on(document,'keyup',H(false));on(root,'contextmenu',function(e){e.preventDefault();});on(window,'blur',function(){hold=false;});
function set(k){mode=k;pose(k);if(k==='eat'){tm=(1.1+Math.random()*1.9);say.textContent='רגוע. אפשר להתקרב';say.className='cr-say g';if(a.g==='f')say.textContent='רגועה. אפשר להתקרב';}if(k==='warn'){tm=.62*sl;say.textContent='שומעים רשרוש...';say.className='cr-say y';C.noise(.12,2400,.12);}if(k==='look'){tm=.9+Math.random()*1.1;grace=.16*sl;say.textContent='לא לזוז!';say.className='cr-say r';C.tone(330,0,.18,'sine',.09);}}
set('eat');tm=2;C._still={get mode(){return mode;}};
(function step(t){if(over)return;var q=Math.min(.05,(t-last)/1000);last=t;tm-=q;if(hold&&mode!=='look'){d+=q*(.115);if(!C.quiet&&Math.random()<.25){var w=st.dim();st.add({x:w[0]*(.3+Math.random()*.4),y:w[1]-8,vy:-30,l:.5,s:9,c:'#D9C08A',o:.5});}}
if(mode==='look'&&hold){grace-=q;if(grace<=0){al++;d=Math.max(0,d-.16);hold=false;C.fx('bad');var c=center();an.classList.add('pulse');st.burst('leaf',c[0],c[1]+c[2].height*.4,8);if(al>=(s.easy?4:3)){lost(C.g(id,'הוא נבהל וברח','היא נבהלה וברחה')+'. עוזבים את הכפתור ברגע ששומעים רשרוש.');return;}say.textContent=C.g(id,'הוא ראה תנועה','היא ראתה תנועה')+'! עוד '+((s.easy?4:3)-al)+' וזה נגמר';tm=1.3;grace=9;}}
an.style.setProperty('--k',(.5+d*.5).toFixed(3));m.set(d);if(d>=1){won(al?0.7:1);return;}
if(tm<=0)set(mode==='eat'?'warn':mode==='warn'?'look':'eat');requestAnimationFrame(step);})(last);});}
// 3. food: three rounds, choose the right one from four by the hint
var CL={leaves:['משהו ירוק וטרי שצומח על האדמה','משהו רענן, בדיוק אחרי הגשם'],figs:['פרי רך ומתוק','משהו סגול שנופל מהעץ'],roots:['משהו שמסתתר מתחת לאדמה','משהו שצריך לחפור כדי למצוא'],bugs:['משהו קטן עם שש רגליים','משהו שזוחל או מנתר בעשב'],fish:['משהו כסוף שחי במים','משהו שצריך לצלול בשבילו'],flowers:['משהו צבעוני עם טעם מתוק','משהו שגם הדבורים אוהבות'],snails:['משהו איטי עם בית על הגב','משהו שיוצא אחרי הגשם ומשאיר שביל נוצץ'],grass:['רצועות ירוקות מקרקעית הים','משהו שגדל מתחת לגלים']};
function food(){pose('');intro('לבחור את האוכל הנכון',C.g(id,'הוא רעב, אבל בררן','היא רעבה, אבל בררנית')+'. קראו את הרמז ובחרו מה להניח ליד '+C.g(id,'הצבועים','הכפות').replace('הצבועים','הכפות')+'.',function(){
var rd=0,miss=0,all=['leaves','figs','roots','bugs','fish','flowers','snails','grass'],run=0;
function shuffle(l){for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=l[i];l[i]=l[j];l[j]=x;}return l;}
function next(){if(over)return;var my=++run,ok=a.food[rd%a.food.length],opt=shuffle([ok].concat(shuffle(all.filter(function(f){return a.food.indexOf(f)<0;})).slice(0,3))),left=s.easy?20:11,tot=left,lt=performance.now();pn.textContent='';
var m=meter('סבלנות',1),q=el('div',{class:'cr-say y',role:'status',text:'סיבוב '+(rd+1)+' מתוך 3: '+CL[ok][rd%2]}),g=el('div',{class:'cr-foods'});
function pick(f,b){if(my!==run)return;run++;$$('button',g).forEach(function(x){x.disabled=true;});if(f===ok){if(b)b.classList.add('ok');rd++;C.fx('heal');pose('joy');var c=center();st.burst('gold',c[0],c[1],16);q.textContent=rd<3?'טעים! עוד אחד':'בדיוק מה ש'+C.g(id,'הוא אוהב','היא אוהבת');setTimeout(function(){if(over)return;pose('');rd>=3?won(miss?.7:1):next();},850);}else{miss++;C.fx('bad');if(b)b.classList.add('no');pose('warn');q.textContent=f?C.FOOD[f][0]+'? לא בשביל '+C.g(id,'ה','ה')+a.real+'.':'נגמרה הסבלנות.';q.className='cr-say r';setTimeout(function(){if(over)return;pose('');miss>=3?lost('שלוש טעויות. אפשר לקרוא באלבום מה '+C.g(id,'הוא אוהב','היא אוהבת')+' לאכול.'):next();},1100);}}
opt.forEach(function(f){var b=el('button',{type:'button','data-food':f},[el('img',{src:BASE+'img/cf_'+C.FOOD[f][1]+'.webp',alt:''}),C.FOOD[f][0]]);b.onclick=function(){pick(f,b);};g.append(b);});pn.append(q,g,m.n);
$('button',g).focus({preventScroll:true});C._food=ok;
(function tick(t){if(over||my!==run)return;left-=(t-lt)/1000;lt=t;m.set(left/tot);if(left<=0){pick(null);return;}requestAnimationFrame(tick);})(lt);}
next();});}
begin();};
})();
