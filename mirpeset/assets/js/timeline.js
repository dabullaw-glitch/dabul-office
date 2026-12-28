// "מה קדם למה?": seven events, three tries. drag the grip (or the whole row with a mouse), use the up and down buttons, or the arrow keys on the grip
(function(){'use strict';
var G='timeline',st=$('#stage'),box=$('#play'),N=7,today=DAY.now(),S=null;
var ICO={up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',grip:'<path d="M5 8h14M5 12h14M5 16h14"/>'};
function ico(k){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');[['width',22],['height',22],['viewBox','0 0 24 24'],['fill','none'],['stroke','currentColor'],['stroke-width',1.8],['stroke-linecap','round'],['stroke-linejoin','round'],['aria-hidden','true']].forEach(function(a){s.setAttribute(a[0],a[1]);});s.innerHTML=ICO[k];return s;}
function year(e){return(e[1]?'בערך ':'')+(e[0]<0?-e[0]+' לפני הספירה':String(e[0]));}
function events(n){return TL.d[DAY.set(n)-1].map(function(i){return TL.e[i];}).slice().sort(function(a,b){return a[0]-b[0];});}
// the same mixed order for everybody, with one event at most already in place
function start(n){var h=(n*2654435761+97)>>>0,a,k,ok;function r(){h=(Math.imul(h^h>>>15,2246822519)+0x9E3779B9)>>>0;return(h>>>8)/16777216;}do{a=[0,1,2,3,4,5,6];for(k=6;k>0;k--){var j=Math.floor(r()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}ok=a.filter(function(v,i){return v===i;}).length;}while(ok>1);return a;}
function put(){box.textContent='';for(var i=0;i<arguments.length;i++)if(arguments[i])box.append(arguments[i]);}
function mode(p){st.classList.toggle('on',p);document.body.classList.toggle('da-on',p);}
function top_(){if(innerWidth<761)st.scrollIntoView({block:'start',behavior:'auto'});}
function home(focus){S=null;mode(false);today=DAY.now();var r=DAY.rec(G,today),k=DAY.streak(G),ch=challengeBox(G,begin);
 if(r&&!r.pr){result({n:today,rec:r,old:true});if(ch)box.prepend(ch);return;}
 var go=el('button',{type:'button',class:'btn big',text:'להתחיל',onclick:function(){begin(today);}});
 put(ch,el('p',{class:'da-day',text:'יום '+today+', '+DAY.long(today)}),el('h2',{text:'שבעה אירועים, שלושה ניסיונות'}),el('p',{class:'da-how',text:'גוררים כל אירוע למקום שלו, או מזיזים בחצים. מה שקרה קודם עומד למעלה. אחרי כל בדיקה האירועים שבמקום ננעלים, והשנה שלהם מתגלה.'}),el('div',{class:'btns da-go'},[go]),k?el('p',{class:'da-st',text:'הרצף שלך: '+DAY.days(k)}):null);if(focus)go.focus();}
function begin(n){S={n:n,e:events(n),o:start(n),lock:[0,0,0,0,0,0,0],t:1,real:n===DAY.now(),rows:[],hist:[]};mode(true);board();top_();}
/* ---- the board. rows sit on fixed steps and slide between them ---- */
function board(){var l=S.ul=el('ol',{class:'tl-l','aria-label':'האירועים, מהמוקדם אל המאוחר'});
 S.rows=S.e.map(function(e,id){var g=el('button',{type:'button',class:'tl-g','aria-label':'לגרור: '+e[2]+'. אפשר גם בחצי המקלדת'},[ico('grip')]),u=el('button',{type:'button',class:'tl-b','aria-label':'להעלות: '+e[2],onclick:function(){step(id,-1,this);}},[ico('up')]),d=el('button',{type:'button',class:'tl-b','aria-label':'להוריד: '+e[2],onclick:function(){step(id,1,this);}},[ico('down')]);
  g.addEventListener('keydown',function(v){if(v.key==='ArrowUp'||v.key==='ArrowDown'){v.preventDefault();step(id,v.key==='ArrowUp'?-1:1,g);}});
  var r=el('li',{class:'tl-r'},[g,el('span',{class:'tl-n'},[el('b',{text:e[2]}),el('em')]),el('span',{class:'tl-m'},[u,d])]);r.addEventListener('pointerdown',function(v){drag(v,id,r);});return r;});
 S.o.forEach(function(id){l.append(S.rows[id]);});
 S.head=el('span',{});S.live=el('p',{class:'da-x tl-x','aria-live':'polite'});
 put(el('div',{class:'da-h'},[el('span',{text:'יום '+S.n+(S.real?'':', אימון')}),S.head]),el('p',{class:'tl-e',text:'הכי מוקדם'}),l,el('p',{class:'tl-e',text:'הכי מאוחר'}),S.live,el('div',{class:'btns'},[S.btn=el('button',{type:'button',class:'btn',text:'לבדוק',onclick:check})]),el('button',{type:'button',class:'da-quit',text:'לצאת מהמשחק',onclick:function(){home(true);}}));
 l.classList.add('still');place();void l.offsetWidth;l.classList.remove('still');say();}
function say(){S.head.textContent='ניסיון '+S.t+' מתוך 3';}
function hgt(){return S.rows[0].offsetHeight+8;}
function place(skip){var h=hgt();S.ul.style.height=h*N-8+'px';S.o.forEach(function(id,i){if(id!==skip)S.rows[id].style.transform='translateY('+i*h+'px)';});
 var f=free();S.o.forEach(function(id,i){var m=$$('.tl-b',S.rows[id]);m[0].disabled=S.lock[i]||i===f[0];m[1].disabled=S.lock[i]||i===f[f.length-1];});}
function free(){return S.lock.map(function(v,i){return v?-1:i;}).filter(function(i){return i>=0;});}
// moves an event to another open place. locked events stay where they are
function move(id,to){var f=free(),list=f.map(function(i){return S.o[i];}),a=list.indexOf(id);if(a<0||a===to||to<0||to>=list.length)return false;list.splice(a,1);list.splice(to,0,id);f.forEach(function(p,k){S.o[p]=list[k];});return true;}
function dom(){S.o.forEach(function(id){S.ul.append(S.rows[id]);});}
function step(id,by,btn){if(!S||S.drag)return;var f=free(),a=f.indexOf(S.o.indexOf(id));if(!move(id,a+by))return;place();var b=btn;dom();if(b.disabled)b=$$('.tl-b',S.rows[id]).filter(function(x){return!x.disabled;})[0]||$('.tl-g',S.rows[id]);b.focus({preventScroll:true});S.live.textContent=S.e[id][2]+', מקום '+(S.o.indexOf(id)+1);}
function drag(v,id,r){if(!S||S.drag||v.button>0||v.target.closest('.tl-b'))return;var grip=v.target.closest('.tl-g');if(!grip&&v.pointerType!=='mouse')return;if(S.lock[S.o.indexOf(id)])return;
 v.preventDefault();var h=hgt(),y0=v.clientY+scrollY,base=S.o.indexOf(id)*h;S.drag=true;r.classList.add('drag');try{r.setPointerCapture(v.pointerId);}catch(e){}
 function mv(e){var y=Math.max(-14,Math.min((N-1)*h+14,base+e.clientY+scrollY-y0));r.style.transform='translateY('+y+'px)';var at=y/h,f=free(),best=0;f.forEach(function(p,k){if(Math.abs(p-at)<Math.abs(f[best]-at))best=k;});if(move(id,best))place(id);}
 function up(){r.removeEventListener('pointermove',mv);r.removeEventListener('pointerup',up);r.removeEventListener('pointercancel',up);r.classList.remove('drag');S.drag=false;place();setTimeout(function(){if(S&&!S.drag){dom();if(grip)grip.focus({preventScroll:true});}},230);S.live.textContent=S.e[id][2]+', מקום '+(S.o.indexOf(id)+1);}
 r.addEventListener('pointermove',mv);r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);}
function check(){if(!S||S.drag)return;dom();var c=0,now=0;S.o.forEach(function(id,i){if(id===i){c++;if(!S.lock[i]){S.lock[i]=1;now++;lock(id);}}});S.hist.push(S.lock.join(''));place();
 if(c===N)return done([10,8,6][S.t-1]);if(S.t===3)return done(c);
 S.t++;say();S.live.textContent=(c===0?'אף אירוע עוד לא במקום.':c===1?'אירוע אחד במקום.':c+' אירועים במקום.')+(now||c===0?'':' אין חדשים הפעם.')+' '+(S.t===3?'זה הניסיון האחרון.':'אפשר לסדר שוב.');
 if(now===0){S.ul.classList.remove('shake');void S.ul.offsetWidth;S.ul.classList.add('shake');}}
function lock(id){var r=S.rows[id];r.classList.add('ok');$('em',r).textContent=year(S.e[id]);$('.tl-g',r).disabled=true;}
function done(s){S.btn.disabled=true;var r={s:s,m:S.hist[S.hist.length-1],t:S.t};if(!S.real)r.pr=1;var n=S.n;DAY.save(G,n,r);S.rows.forEach(function(x){$$('button',x).forEach(function(b){b.disabled=true;});});S.live.textContent=s>=6?'הכול במקום.':'נגמרו הניסיונות. הנה הסדר הנכון.';
 setTimeout(function(){S=null;mode(false);result({n:n,rec:r});top_();var h=$('.da-r h2',box);if(h)h.focus({preventScroll:true});past();},s>=6?900:1300);}
function result(o){var r=o.rec,n=o.n,c=CH.read(),full=r.s>=6;
 var txt=function(){return 'מה קדם למה? יום '+n+'\n'+r.s+' נקודות מתוך 10'+(full?', בניסיון '+r.t:'')+'\n'+r.m.replace(/1/g,'●').replace(/0/g,'○')+'\nאפשר לנצח אותי?';},url=function(){return CH.make(G,n,r.s,store.get('myname',''));};
 var k=DAY.streak(G),v=el('div',{class:'da-r'},[el('p',{class:'da-day',text:'יום '+n+', '+DAY.long(n)+(r.pr?', אימון':'')}),el('h2',{class:'da-big',tabindex:'-1',text:r.s+' מתוך 10'}),el('p',{class:'da-how',text:full?(r.t===1?'הכול במקום כבר בניסיון הראשון.':'הכול במקום בניסיון '+(r.t===2?'השני.':'השלישי.')):'במקום הנכון: '+r.s+' מתוך 7.'}),marks(r.m,(full?7:r.s)+' אירועים במקום מתוך 7')]);
 if(!o.old&&c&&c.g===G&&c.d===n)v.append(el('p',{class:'da-vs',text:r.s>c.s?'ניצחת את '+c.n+', '+r.s+' מול '+c.s:r.s===c.s?'תיקו עם '+c.n:c.n+' עדיין בראש, '+c.s+' מול '+r.s}));
 v.append(nameField(),el('div',{class:'btns'},[el('button',{type:'button',class:'btn',text:'לשלוח אתגר',onclick:function(){shareText(txt(),url());}}),el('button',{type:'button',class:'btn line',text:'להעתיק',onclick:function(){copyText(txt()+'\n'+url());}})]));
 var lg=n>DAY.now()-7&&leagueRow(n,G,r.s);if(lg)v.append(lg);
 v.append(el('p',{class:'da-st',text:(k?'הרצף שלך: '+DAY.days(k)+'. ':'')+'אירועים חדשים מחכים כאן אחרי חצות.'}),el('div',{class:'da-ln'},[el('button',{type:'button',text:'לשחק שוב',onclick:function(){begin(n);}}),el('button',{type:'button',text:'לראות את ציר הזמן',onclick:function(){$('#ans').scrollIntoView();$('#anst').focus({preventScroll:true});}})]));
 put(v);line(n);$('#anst').textContent='ציר הזמן של יום '+n;}
function line(n){var b=$('#ansb'),o=el('ol',{class:'da-list tl-a'});events(n).forEach(function(e){o.append(el('li',{},[el('i',{text:year(e)}),el('b',{text:e[2]}),el('p',{text:e[3]})]));});b.textContent='';b.append(o);}
function yest(){if(S)return;var r=DAY.rec(G,DAY.now());if(r&&!r.pr)return;var y=DAY.now()-1;$('#anst').textContent='ציר הזמן של אתמול';if(y<1){$('#ansb').textContent='';$('#ansb').append(el('p',{class:'muted',text:'מחר יופיע כאן הסדר של היום.'}));return;}$('#ansb').textContent='';$('#ansb').append(el('button',{type:'button',class:'btn line',text:'להראות את הסדר של יום '+y,onclick:function(){line(y);}}));}
function past(){pastDays(G,$('#days'),function(d){begin(d);scrollTo({top:0});});}
window.addEventListener('resize',function(){if(S&&S.ul){S.ul.classList.add('still');place();void S.ul.offsetWidth;S.ul.classList.remove('still');}});
home();past();yest();DAY.watch(function(){if(!S)home();past();yest();});window.addEventListener('hashchange',function(){if(!S)home();});
})();
