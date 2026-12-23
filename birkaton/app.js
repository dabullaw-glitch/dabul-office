(()=>{'use strict';
const API='https://mgjmnvpnovkewvqevjmz.supabase.co/functions/v1/birkaton-api',B=document.documentElement.dataset.base,P=document.body.dataset.p;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const kids=(n,...c)=>n.replaceChildren(...c.flat().filter(x=>x!=null&&x!==false));
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const qs=new URLSearchParams(location.search);
// element builder: text always goes in as text, never as markup
function el(t,a={},...c){const e=document.createElement(t);for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k==='on')for(const n in v)e.addEventListener(n,v[n]);else if(k==='class')e.className=v;else if(v===true)e.setAttribute(k,'');else e.setAttribute(k,v)}c.flat().forEach(x=>{if(x!=null&&x!==false)e.append(x)});return e}
const ERR={rate:'היו יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.',closed:'הספר כבר נסגר לכתיבה. אפשר לפנות למי ששלח לכם את הקישור.',no_book:'לא מצאנו את הספר הזה. בדקו שהקישור הועתק במלואו.',no_key:'הקישור לניהול לא שלם. פתחו את הקישור המלא ששמרתם.',full:'הספר מלא.',photo:'התמונה לא נקלטה. נסו לבחור אותה שוב.',name:'חסר שם.',empty:'צריך לכתוב משהו או לצרף תמונה.',recipient:'חסר השם של מי שחוגגים לו.',deadline:'התאריך כבר עבר. בחרו תאריך אחר.',email:'כתובת המייל לא נראית תקינה.',not_live:'הרכישה עוד לא נפתחה.',pay_unavailable:'דף התשלום לא נפתח. נסו שוב בעוד כמה דקות.'};
async function api(a,b={}){let r;try{r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...b,a})})}catch{const e=new Error('אין חיבור לרשת. בדקו את האינטרנט ונסו שוב.');throw e}
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(ERR[j.error]||'משהו השתבש אצלנו. נסו שוב.');e.code=j.error;throw e}return j}
let src=qs.get('utm_source')||qs.get('src');try{if(src)sessionStorage.setItem('src',src);else src=sessionStorage.getItem('src')||''}catch{src=src||''}
const track=kind=>{fetch(API,{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({a:'event',kind,page:location.pathname.slice(B.length-1),src})}).catch(()=>{})};
const wa=t=>'https://wa.me/?text='+encodeURIComponent(t);
const link=p=>location.origin+B+p;
async function copy(t,b){let ok=true;try{await navigator.clipboard.writeText(t)}catch{const x=el('textarea',{style:'position:fixed;top:0;opacity:0'});x.value=t;document.body.append(x);x.select();try{ok=document.execCommand('copy')}catch{ok=false}x.remove()}if(b){const o=b.textContent;b.textContent=ok?'הועתק':'לא הועתק, סמנו והעתיקו ידנית';setTimeout(()=>b.textContent=o,1800)}}
const fail=(box,e)=>{let m=$('.err',box);if(!m){m=el('p',{class:'err',role:'alert'});box.append(m)}m.textContent=e.message};
const OCC=JSON.parse($('#occ')?.textContent||'{}');
const isTouch=()=>matchMedia('(pointer:coarse)').matches;
const mark=(n,on)=>{n.disabled=on;if(on){n.dataset.t=n.textContent;n.textContent='רגע…'}else if(n.dataset.t)n.textContent=n.dataset.t};

/* ---------- open a new book ---------- */
if(P==='new'){const f=$('#f'),o=qs.get('o');if(o&&f.occasion)$$('[name=occasion]').forEach(r=>r.checked=r.value===o);
 const today=new Date();f.deadline.min=new Date(today-today.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const hint=()=>{const k=f.occasion.value;f.headline.placeholder=(OCC[k]||{}).ph||''};hint();f.addEventListener('change',hint);track('start');
 f.addEventListener('submit',async ev=>{ev.preventDefault();const b=$('button[type=submit]',f);mark(b,true);
  try{const v=n=>f.elements[n].value;const r=await api('create',{recipient:v('recipient'),occasion:v('occasion'),headline:v('headline'),signed_by:v('signed_by'),organizer:v('organizer'),deadline:v('deadline'),theme:v('theme'),src});
   const L=LS.get('bk')||[];L.unshift({s:r.slug,k:r.key,n:v('recipient'),t:Date.now()});LS.set('bk',L.slice(0,30));location.href=B+'m/?new=1#'+r.slug+'.'+r.key}
  catch(e){mark(b,false);fail(f,e)}})}

/* ---------- write a greeting ---------- */
// the photo is redrawn in the browser: smaller file, and no location data left inside
async function shrink(file){let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch{bmp=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('את התמונה הזאת אי אפשר לפתוח. נסו תמונה אחרת.'));i.src=URL.createObjectURL(file)})}
 const w=bmp.width||bmp.naturalWidth,h=bmp.height||bmp.naturalHeight,s=Math.min(1,1600/Math.max(w,h)),c=el('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
 for(const q of [.85,.7,.5]){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(b&&b.size<2.9e6)return b}throw new Error('התמונה גדולה מדי.')}
if(P==='write')(async()=>{const slug=(qs.get('b')||location.hash.slice(1)),box=$('#app');let k;
 try{k=await api('book',{slug})}catch(e){box.replaceChildren(el('h1',{},'הספר לא נמצא'),el('p',{class:'lead'},e.message),el('a',{class:'btn',href:B},'לעמוד הראשי'));return}
 const oc=OCC[k.occasion]||OCC.other,my='bkp.'+slug;document.title='ברכה ל'+k.recipient+' | ברכתון';
 $('#t').textContent='כותבים ל'+k.recipient;$('#l').textContent=[k.headline&&k.headline+'.','כל אחד כותב כמה מילים, וביחד זה הופך לספר אחד.',k.organizer&&'הספר ביוזמת '+k.organizer+'.',k.count>1&&'כבר יש בו '+k.count+' ברכות.'].filter(Boolean).join(' ');
 if(k.ask){const a=$('#ask');a.textContent=k.ask;a.hidden=false}
 const f=$('#f'),done=$('#done'),mine=LS.get(my)||[];let file=null,editing=null;
 const showDone=()=>{f.hidden=true;done.hidden=false;$('#mine').replaceChildren(...(LS.get(my)||[]).map(m=>el('li',{},el('span',{},'הברכה של '+m.n+' '),el('button',{class:'lnk',type:'button',on:{click:()=>edit(m)}},'עריכה'),el('button',{class:'lnk',type:'button',on:{click:ev=>del(m,ev.target)}},'מחיקה'))));const n=$('h2',done);n.focus()};
 async function del(m,b){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='בטוחים? לחצו שוב למחיקה';return}try{await api('mine',{slug,id:m.id,edit:m.e,do:'delete'});LS.set(my,(LS.get(my)||[]).filter(x=>x.id!==m.id));if((LS.get(my)||[]).length)showDone();else{done.hidden=true;f.hidden=false;f.reset()}}catch(e){fail(done,e)}}
 async function edit(m){try{const r=await api('mine',{slug,id:m.id,edit:m.e,do:'get'});editing=m;f.elements.name.value=r.name;f.elements.body.value=r.body;$$('[name=color]',f)[r.color].checked=true;$('#ph').hidden=true;$('button[type=submit]',f).textContent='שמירת השינוי';done.hidden=true;f.hidden=false;f.elements.body.focus()}catch(e){fail(done,e)}}
 if(!k.open){$('#closed').hidden=false;if(mine.length)showDone();return}
 if(mine.length)showDone();else f.hidden=false;
 $('#more').onclick=()=>{editing=null;f.reset();clr();$('#ph').hidden=false;$('button[type=submit]',f).textContent='הוספה לספר';done.hidden=true;f.hidden=false;f.elements.name.focus()};
 $('#st').replaceChildren(...oc.st.map(s=>el('button',{class:'lnk',type:'button',on:{click:()=>{const t=f.elements.body;t.value=(t.value?t.value.replace(/\s*$/,'\n'):'')+s+' ';t.focus();t.setSelectionRange(t.value.length,t.value.length)}}},s+'…')));
 const inp=$('#photo'),pv=$('#pv');function clr(){file=null;inp.value='';pv.hidden=true;$('img',pv).removeAttribute('src')}$('#rm').onclick=clr;
 inp.onchange=async()=>{const x=inp.files[0];if(!x)return;$('.err',f)?.remove();try{file=await shrink(x);$('img',pv).src=URL.createObjectURL(file);pv.hidden=false}catch(e){clr();fail(f,e)}};
 $('.new-book').href=B+'new/?src=writer';
 f.addEventListener('submit',async ev=>{ev.preventDefault();const b=$('button[type=submit]',f);$('.err',f)?.remove();mark(b,true);
  try{const d={slug,name:f.elements.name.value,body:f.elements.body.value,color:+f.elements.color.value,website:f.elements.website.value};
   if(editing){await api('mine',{...d,id:editing.id,edit:editing.e,do:'set'});const L=LS.get(my);L.find(x=>x.id===editing.id).n=d.name;LS.set(my,L);editing=null}
   else{if(!d.body.trim()&&!file)throw new Error(ERR.empty);if(file){const u=await api('upload',{slug});const r=await fetch(u.url,{method:'PUT',headers:{'content-type':'image/jpeg'},body:file});if(!r.ok)throw new Error(ERR.photo);d.photo=u.path}
    const r=await api('post',d);if(r.id)LS.set(my,[...(LS.get(my)||[]),{id:r.id,e:r.edit,n:d.name}])}
   mark(b,false);showDone()}catch(e){mark(b,false);fail(f,e)}})})();

/* ---------- organizer page ---------- */
if(P==='manage')(async()=>{const box=$('#app'),h=location.hash.slice(1).split('.');let slug=h[0],key=h[1];const L=LS.get('bk')||[];
 if(!slug)slug=qs.get('b')||'';if(!key){const m=L.find(x=>x.s===slug);if(m)key=m.k}
 if(slug&&key){if(!L.some(x=>x.s===slug))LS.set('bk',[{s:slug,k:key,n:'',t:Date.now()},...L].slice(0,30))}
 const auth={slug,key};let d;
 async function load(){d=await api('manage',auth);const l=LS.get('bk')||[];const m=l.find(x=>x.s===slug);if(m){m.n=d.recipient;LS.set('bk',l)}draw()}
 const act=async(fn,where)=>{try{await fn();await load()}catch(e){fail(where||box,e)}};
 function sure(t,t2,fn){return el('button',{class:'lnk',type:'button',on:{click:ev=>{const b=ev.target;if(b.dataset.s){b.disabled=true;fn()}else{b.dataset.s=1;b.textContent=t2;setTimeout(()=>{delete b.dataset.s;b.textContent=t},4000)}}}},t)}
 function draw(){const n=d.posts.length,vis=d.posts.filter(p=>!p.hidden).length,w=link('b/?b='+slug),s=link('s/?s='+d.show_key),me=link('m/#'+slug+'.'+key),full=d.plan==='full',over=!full&&vis>d.free_limit;
  const msg=`${(OCC[d.occasion]||OCC.other).inv.replace('{n}',d.recipient)}\nכל אחד כותב כמה מילים ומוסיף תמונה, לוקח דקה:\n${w}`;
  const gift=`${d.recipient}, הכנו לך משהו 💛\n${s}`;
  kids(box,
   el('h1',{},'הספר של '+d.recipient),
   el('p',{class:'lead'},n?(n===1?'יש בספר ברכה אחת.':'יש בספר '+n+' ברכות.'):'הספר מוכן. עכשיו שולחים את הקישור לקבוצה, והברכות יופיעו כאן.'),
   qs.get('paid')&&!full?el('p',{class:'lead',role:'status'},'התשלום התקבל אצל חברת הסליקה, ומתעדכן אצלנו. זה לוקח עד דקה.'):null,
   el('div',{class:'share'},el('h2',{},'1. שולחים לקבוצה'),el('p',{style:'margin-bottom:14px'},'מי שמקבל את הקישור יכול לכתוב, אבל לא לראות מה כתבו האחרים.'),
    el('div',{class:'row'},el('a',{class:'btn wa',href:wa(msg),target:'_blank',rel:'noopener',on:{click:()=>track('share')}},'שליחה בוואטסאפ'),el('span',{class:'url'},w),el('button',{class:'btn b2',type:'button',on:{click:e=>copy(w,e.target)}},'העתקת הקישור'))),
   el('div',{class:'share s2'},el('h2',{},'2. נותנים ל'+d.recipient),el('p',{style:'margin-bottom:14px'},'זה הקישור לספר המוכן. שלחו אותו ברגע הנכון, או הקרינו על מסך באירוע.'),
    el('div',{class:'row'},el('a',{class:'btn',href:s+'&preview=1',target:'_blank',rel:'noopener'},'הצצה לספר'),el('a',{class:'btn b2',href:wa(gift),target:'_blank',rel:'noopener'},'שליחה ל'+d.recipient),el('button',{class:'lnk',type:'button',on:{click:e=>copy(s,e.target)}},'העתקת הקישור')),d.shown?el('p',{class:'hint'},'הספר כבר נפתח '+d.views+' פעמים.'):null),
   el('div',{class:'save'},el('p',{},el('strong',{},'שמרו את הדף הזה. '),'אין כאן סיסמה, ורק מי שיש לו את הקישור לניהול יכול להיכנס. אל תשלחו אותו לקבוצה.'),el('div',{class:'row',style:'margin-top:8px'},el('a',{class:'lnk',href:wa('הקישור שלי לניהול הספר של '+d.recipient+' (לא להעביר):\n'+me),target:'_blank',rel:'noopener'},'שליחה לעצמי בוואטסאפ'),el('button',{class:'lnk',type:'button',on:{click:e=>copy(me,e.target)}},'העתקה'))),
   full?el('p',{class:'lead'},'הספר המלא פתוח: בלי הגבלה על מספר הברכות. ',el('a',{href:s+'&preview=1&print=1',target:'_blank',rel:'noopener'},'להדפסה או לשמירה כקובץ')):upgrade(vis,over),
   el('h2',{style:'margin:36px 0 10px'},'הברכות'),
   n?el('div',{},d.posts.map((p,i)=>el('div',{class:'mp'+(p.hidden?' off':'')},el('div',{},p.photo?el('img',{src:p.photo,alt:'תמונה שצירפו '+p.name,loading:'lazy'}):null,el('p',{class:'t'},p.body),el('strong',{},p.name),p.hidden?el('p',{class:'hint'},'מוסתרת, לא תופיע בספר'):null,over&&!p.hidden&&d.posts.slice(0,i).filter(x=>!x.hidden).length>=d.free_limit?el('p',{class:'hint'},'שמורה, ותופיע בספר המלא'):null),
     el('div',{class:'ac'},i?el('button',{class:'lnk',type:'button',on:{click:()=>act(()=>api('order',{...auth,id:p.id,do:'up'}))}},'למעלה'):null,i<n-1?el('button',{class:'lnk',type:'button',on:{click:()=>act(()=>api('order',{...auth,id:p.id,do:'down'}))}},'למטה'):null,el('button',{class:'lnk',type:'button',on:{click:()=>act(()=>api('order',{...auth,id:p.id,do:p.hidden?'unhide':'hide'}))}},p.hidden?'להציג':'להסתיר'),sure('מחיקה','למחוק? לחצו שוב',()=>act(()=>api('order',{...auth,id:p.id,do:'delete'}))))))):el('p',{},'עוד אין ברכות. כדאי לכתוב ראשונים, זה עוזר לאחרים להתחיל: ',el('a',{href:w},'לכתיבת ברכה')),
   settings())}
 function upgrade(v,over){const m=el('div',{class:'share',style:'background:var(--n1)'},el('h2',{},over?'יש כבר יותר מ-'+d.free_limit+' ברכות':'הספר המלא, '+d.price+' ₪'),
   el('p',{},over?`הספר החינמי מציג ${d.free_limit} ברכות. עוד ${v-d.free_limit} שמורות ומחכות. תשלום אחד של ${d.price} ₪ פותח את כולן, בלי הגבלה.`:`הספר החינמי מציג עד ${d.free_limit} ברכות. בספר המלא אין הגבלה, אין שורת פרסום בסוף, ואפשר להדפיס אותו. תשלום אחד לספר, בלי מנוי.`));
  if(!d.live){m.append(el('p',{class:'hint'},'הרכישה תיפתח בקרוב.'));return m}
  const f=el('form',{class:'row',style:'margin-top:16px'},el('label',{class:'hint',for:'em',style:'width:100%'},'מייל לקבלת החשבונית'),el('input',{type:'email',id:'em',required:true,autocomplete:'email',dir:'ltr',style:'flex:1 1 220px;width:auto'}),el('button',{class:'btn',type:'submit'},'מעבר לתשלום מאובטח'),el('p',{class:'hint',style:'width:100%'},'בלחיצה אתם מסכימים ל',el('a',{href:B+'takanon/',target:'_blank'},'תקנון ולתנאי הביטול'),'.'));
  f.onsubmit=async e=>{e.preventDefault();const b=$('button',f);mark(b,true);try{location.href=(await api('checkout',{...auth,email:$('#em').value})).url}catch(x){mark(b,false);fail(f,x)}};m.append(f);return m}
 function settings(){const s=el('details',{style:'margin-top:36px'},el('summary',{style:'font-weight:800;padding:12px 0;cursor:pointer'},'הגדרות הספר')),f=el('form',{style:'padding-top:12px'});const I=(n,l,v,mx,t='text')=>el('div',{class:'f'},el('label',{for:'s_'+n},l),el('input',{type:t,id:'s_'+n,name:n,maxlength:mx,value:v||''}));
  const ta=el('textarea',{id:'s_ask',name:'ask',maxlength:300,style:'min-height:90px'});ta.value=d.ask;const th=el('select',{id:'s_theme',name:'theme'},[['party','צהוב וחגיגי'],['garden','ירוק רגוע'],['night','לילה'],['paper','לבן ושקט']].map(([v,t])=>el('option',{value:v,selected:v===d.theme},t)));
  f.append(I('recipient','למי הספר',d.recipient,40),I('headline','כותרת על השער',d.headline,80),I('signed_by','ממי הספר',d.signed_by,60),el('div',{class:'f'},el('label',{for:'s_ask'},'הודעה קטנה לכותבים'),ta),el('div',{class:'f'},el('label',{for:'s_theme'},'עיצוב'),th),I('deadline','כותבים עד',d.deadline,10,'date'),el('div',{class:'f'},el('label',{style:'font-weight:600'},el('input',{type:'checkbox',name:'open',checked:d.open_flag,style:'width:22px;height:22px;vertical-align:-5px;margin-inline-end:8px'}),'הספר פתוח לכתיבה')),el('button',{class:'btn',type:'submit'},'שמירה'));
  f.onsubmit=e=>{e.preventDefault();const g=n=>f.elements[n].value;act(()=>api('update',{...auth,set:{recipient:g('recipient'),headline:g('headline'),signed_by:g('signed_by'),ask:g('ask'),theme:g('theme'),deadline:g('deadline'),open:f.elements.open.checked}}),f)};
  s.append(f,el('p',{class:'hint',style:'margin-top:24px'},'הספר נשמר עד '+d.expires.split('-').reverse().join('.')+'.'),sure('מחיקת הספר לתמיד','כל הברכות והתמונות יימחקו. לחצו שוב לאישור',async()=>{try{await api('remove',auth);LS.set('bk',(LS.get('bk')||[]).filter(x=>x.s!==slug));location.href=B}catch(e){fail(s,e)}}));return s}
 if(!slug||!key){const l=LS.get('bk')||[];box.replaceChildren(el('h1',{},'הספרים שלי'),l.length?el('ul',{},l.map(x=>el('li',{style:'padding:8px 0;font-size:21px'},el('a',{href:'#'+x.s+'.'+x.k,on:{click:()=>setTimeout(()=>location.reload(),0)}},'הספר של '+(x.n||'ללא שם'))))):el('p',{class:'lead'},'לא נמצאו ספרים במכשיר הזה. אם שמרתם קישור לניהול, פתחו אותו.'),el('a',{class:'btn',href:B+'new/'},'לפתוח ספר חדש'));return}
 try{await load();if(qs.get('paid')&&d.plan!=='full'){let i=0;const t=setInterval(async()=>{i++;try{await load()}catch{}if(d.plan==='full'||i>20)clearInterval(t)},4000)}}catch(e){box.replaceChildren(el('h1',{},'לא הצלחנו לפתוח'),el('p',{class:'lead'},e.message),el('a',{class:'btn',href:B},'לעמוד הראשי'))}})();

/* ---------- the finished book ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=el('canvas',{class:'conf','aria-hidden':'true'});document.body.append(c);const x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,C=['#d3213f','#ffc2d1','#b4e2fb','#c0efc9','#ffd2a6','#dccbff','#fff'],p=Array.from({length:140},()=>({x:Math.random()*W,y:-Math.random()*H*.7,v:2+Math.random()*4,s:6+Math.random()*9,r:Math.random()*6,w:Math.random()*.2-.1,d:Math.random()*2-1,c:C[Math.random()*7|0]}));let t0=performance.now();(function f(t){x.clearRect(0,0,W,H);p.forEach(q=>{q.y+=q.v;q.x+=q.d;q.r+=q.w;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()});if(t-t0<5200)requestAnimationFrame(f);else c.remove()})(t0)}
// a small tune written for this page and played by the browser itself
function tune(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),N=[72,76,79,84,83,79,76,79,77,81,84,88,86,83,79,83,72,76,79,84,88,84,79,76,77,76,74,71,72],g=A.createGain();g.gain.value=.16;g.connect(A.destination);N.forEach((n,i)=>{const t=A.currentTime+.1+i*.27,o=A.createOscillator(),e=A.createGain(),o2=A.createOscillator(),e2=A.createGain();o.type='sine';o.frequency.value=440*2**((n-69)/12);o2.type='sine';o2.frequency.value=o.frequency.value*4;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+.008);e.gain.exponentialRampToValueAtTime(.001,t+(i===N.length-1?2.2:.95));e2.gain.setValueAtTime(.14,t);e2.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(e).connect(g);o2.connect(e2).connect(g);o.start(t);o.stop(t+2.4);o2.start(t);o2.stop(t+.2)})}catch{}}
const noteEl=(p,cls='')=>el('article',{class:'note c'+p.color+cls},p.photo?el('img',{src:p.photo,alt:'תמונה מ'+p.name}):null,p.body?el('div',{},el('p',{},p.body),el('p',{class:'by'},p.name)):el('p',{class:'by'},p.name));
if(P==='show')(async()=>{const root=$('#show'),pre=qs.get('preview')==='1';let d;
 if(qs.get('demo'))d=JSON.parse($('#demo').textContent);else try{d=await api('show',{show:qs.get('s')||'',preview:pre})}catch(e){root.replaceChildren(el('div',{class:'cover'},el('h1',{},'אופס'),el('p',{class:'h'},e.message),el('a',{class:'btn',href:B},'לעמוד הראשי')));return}
 root.className='show t-'+d.theme;document.title='ל'+d.recipient+', באהבה';const ad=d.plan!=='full';
 const cov=el('div',{class:'cover'},qs.get('demo')?el('p',{class:'o'},'ספר לדוגמה. השמות והברכות הומצאו.'):null,el('h1',{},d.recipient),d.headline?el('p',{class:'h'},d.headline):el('p',{class:'h'},(OCC[d.occasion]||OCC.other).cov),d.posts.length?el('button',{class:'btn',type:'button',id:'op'},'לפתיחת הספר'):el('p',{class:'o'},'הספר עוד ריק.'),d.signed_by?el('p',{class:'o',style:'margin-top:26px'},d.signed_by):null);
 root.replaceChildren(cov);
 const wall=()=>{const im=()=>slides(d.posts);const w=el('div',{class:'wrap'},el('div',{class:'shead noprint'},el('h1',{tabindex:'-1'},d.recipient),el('button',{class:'btn b2',type:'button',on:{click:im}},'מצגת למסך גדול'),!ad?el('button',{class:'btn b2',type:'button',on:{click:()=>print()}},'הדפסה'):null),el('div',{class:'wall'},d.posts.map((p,i)=>{const n=noteEl(p,' rise');n.style.animationDelay=Math.min(i*90,1400)+'ms';return n})),pre&&d.total>d.posts.length?el('p',{class:'made noprint'},`עוד ${d.total-d.posts.length} ברכות שמורות ויופיעו בספר המלא.`):null);
  if(ad)w.append(el('div',{class:'made noprint'},el('p',{},'הספר הזה נוצר בברכתון.'),el('a',{class:'btn',href:B+'?src=book'},'גם אני רוצה להכין ספר כזה')));return w};
 const open=()=>{tune();confetti();cov.remove();const w=wall();root.append(w);scrollTo(0,0);$('h1',w).focus({preventScroll:true})};
 if($('#op'))$('#op').onclick=open;
 if(qs.get('print')==='1'&&!ad){root.append(wall());$('#op')?.remove();const im=$$('img',root);await Promise.all(im.map(i=>i.complete||new Promise(r=>{i.onload=i.onerror=r})));setTimeout(()=>print(),400)}
 function slides(L){let i=0,t;const o=el('div',{class:'slides '+root.className,role:'dialog','aria-modal':'true','aria-label':'מצגת הברכות'}),h=el('div',{style:'display:contents'}),num=el('span',{}),pp=el('button',{class:'btn b2',type:'button'},'עצירה');let run=true;
  const last=document.activeElement;const go=n=>{i=(n+L.length)%L.length;h.replaceChildren(noteEl(L[i],' rise'));num.textContent=(i+1)+' מתוך '+L.length;clearTimeout(t);if(run)t=setTimeout(()=>go(i+1),4500+Math.min((L[i].body||'').length*55,9000))};
  const end=()=>{clearTimeout(t);document.removeEventListener('keydown',ky);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});o.remove();last&&last.focus()};
  const ky=e=>{if(e.key==='Escape')end();else if(e.key==='ArrowLeft')go(i+1);else if(e.key==='ArrowRight')go(i-1);else if(e.key==='Tab'){const f=$$('button',o),a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
  pp.onclick=()=>{run=!run;pp.textContent=run?'עצירה':'המשך';go(run?i+1:i)};
  o.append(h,el('div',{class:'ctl'},el('button',{class:'btn b2',type:'button',on:{click:()=>go(i-1)}},'הקודם'),num,el('button',{class:'btn b2',type:'button',on:{click:()=>go(i+1)}},'הבא'),pp,el('button',{class:'btn b2',type:'button',on:{click:end}},'סגירה')));root.append(o);document.addEventListener('keydown',ky);if(!isTouch())document.documentElement.requestFullscreen?.().catch(()=>{});go(0);pp.focus()}})();

/* ---------- shared ---------- */
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{copy($('p',b.closest('.g')).textContent,b);track('copy')}));
if(P==='home'||P==='lib')track('view');
const mb=$('#mybooks');if(mb&&(LS.get('bk')||[]).length)mb.hidden=false;
})();
