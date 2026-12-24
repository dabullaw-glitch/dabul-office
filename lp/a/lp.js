(function(){
var B=document.body,PAGE=B.getAttribute('data-page'),TOPIC=B.getAttribute('data-topic'),WA=B.getAttribute('data-wa');
var API='https://mgjmnvpnovkewvqevjmz.supabase.co/functions/v1/lead',PIXELS=['2010050569657680','1836257987088375'];
function q(k){try{return new URLSearchParams(location.search).get(k)||''}catch(e){return ''}}
var src=q('utm_source')||(q('fbclid')?'facebook':'');
var paid=/^(facebook|fb|instagram|ig|meta)$/i.test(src);
// measuring starts only when the campaign starts: data-pixel="on"
if(B.getAttribute('data-pixel')==='on'){
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
PIXELS.forEach(function(p){fbq('init',p)});fbq('track','PageView');fbq('track','ViewContent',{content_name:PAGE});}
function ev(n,p){try{if(window.fbq)window.fbq('track',n,p)}catch(e){}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('tel:')===0)ev('Contact',{method:'phone',page:PAGE});else if(h.indexOf('wa.me')!==-1)ev('Contact',{method:'whatsapp',page:PAGE});},true);
// choice buttons
var picked={};
document.querySelectorAll('[data-pick]').forEach(function(g){var k=g.getAttribute('data-pick'),bs=g.querySelectorAll('.opt');
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});picked[k]=b.getAttribute('data-v')||b.textContent.trim();
var t=document.getElementById(k+'-tip');if(t&&b.getAttribute('data-tip'))t.textContent=b.getAttribute('data-tip');calc();});});});
// compensation estimate: month 1 none, 2-4 full rent, 5-10 x1.25, from 11 x1.5
var rent=document.getElementById('rent'),months=document.getElementById('months'),touched=false;
function nis(n){return Math.round(n).toLocaleString('he-IL')+' ₪'}
function calc(){if(!rent)return;var r=+rent.value,m=+months.value,s=0;for(var i=1;i<=m;i++)s+=i===1?0:i<=4?r:i<=10?r*1.25:r*1.5;
document.getElementById('rent-v').textContent=nis(r);document.getElementById('months-v').textContent=m===1?'חודש אחד':m+' חודשים';
document.getElementById('sum').textContent=s?nis(s):'אין פיצוי';var old=picked.when==='old';document.getElementById('res-new').hidden=old;document.getElementById('res-old').hidden=!old;}
if(rent){[rent,months].forEach(function(x){x.addEventListener('input',function(){touched=true;calc()})});calc();}
// lead form, same office intake as the existing landing pages
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var v=function(n){return String(f.elements[n].value||'').trim()},m=f.querySelector('.msg'),b=f.querySelector('.go'),label=b.textContent,tel=v('phone').replace(/[^0-9+]/g,'');
if(v('website'))return;
if(v('name').length<2){m.textContent='כתבו שם, בבקשה.';f.elements.name.focus();return}
if(tel.replace(/\D/g,'').length<9){m.textContent='כתבו מספר טלפון תקין, בבקשה.';f.elements.phone.focus();return}
m.textContent='';b.disabled=true;b.textContent='שולחים...';
var notes=[];if(picked.state)notes.push('מצב: '+picked.state);if(picked.start)notes.push('פנה לגבי: '+picked.start);
if(picked.when)notes.push('מועד החוזה: '+(picked.when==='old'?'לפני 7.7.2022':'מ-7.7.2022'));
if(rent&&touched)notes.push('הזין במחשבון: שכר דירה '+rent.value+', חודשי איחור '+months.value);
var body={name:v('name'),phone:tel,topic:TOPIC,source:paid?'facebook':'website',form:PAGE,campaign:q('utm_campaign'),ad_name:q('utm_content'),page:location.href.split('#')[0].slice(0,300),notes:notes.join('\n')||'השאיר שם וטלפון בלבד'};
var bad=function(){b.disabled=false;b.textContent=label;m.textContent='משהו השתבש. אפשר להתקשר: 09-8613413'};
fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return bad();
var d=document.createElement('div');d.className='ok';d.setAttribute('role','status');d.tabIndex=-1;
var t=document.createElement('b');t.textContent='תודה, קיבלנו.';var p=document.createElement('p');p.textContent='עו״ד יקיר דבול יחזור אליכם, בדרך כלל באותו יום עבודה.';
var a=document.createElement('a');a.href='https://wa.me/972505580189?text='+encodeURIComponent(WA);a.target='_blank';a.rel='noopener';a.textContent=B.getAttribute('data-wa-label');
d.appendChild(t);d.appendChild(p);d.appendChild(a);f.parentNode.replaceChild(d,f);d.focus();ev('Lead',{content_name:PAGE});}).catch(bad);});});
})();
