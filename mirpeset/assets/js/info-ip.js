(function(){
var set=function(id,v){$('#'+id).textContent=v||'לא ידוע';};
// address: one free service without a key, called when the page opens
var he=function(c){try{return new Intl.DisplayNames(['he'],{type:'region'}).of(c);}catch(e){return'';}};
var ab=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ab)ab.abort();},8000);
fetch('https://ipwho.is/',{signal:ab?ab.signal:undefined,referrerPolicy:'no-referrer'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
 if(!d||d.success===false||!d.ip)throw 0;clearTimeout(tm);var n=$('#ip');n.textContent=d.ip;n.classList.toggle('long',d.ip.length>16);
 var c=d.connection||{},t=d.timezone||{};set('i-isp',c.isp||c.org);set('i-loc',[d.city,he(d.country_code)||d.country].filter(Boolean).join(', '));set('i-type',d.type==='IPv6'?'IPv6, הדור החדש':d.type==='IPv4'?'IPv4, הדור הוותיק':'');set('i-tz',t.id);$('#ipd').hidden=false;
 var b=$('#ipc');b.hidden=false;b.onclick=function(){navigator.clipboard.writeText(d.ip).then(function(){T('הכתובת הועתקה');}).catch(function(){T('ההעתקה לא הצליחה');});};
}).catch(function(){clearTimeout(tm);$('#ip').textContent='לא זמין כרגע';$('#ip').style.direction='rtl';var n=$('#ipn');n.textContent='השירות שמזהה כתובות לא ענה. שאר העמוד עובד כרגיל, ואפשר לרענן בעוד כמה דקות.';n.hidden=false;});
// what the browser tells
var u=navigator.userAgent,m;
var br=(m=u.match(/Edg(?:A|iOS)?\/(\d+)/))?'Edge '+m[1]:(m=u.match(/OPR\/(\d+)/))?'Opera '+m[1]:(m=u.match(/SamsungBrowser\/(\d+)/))?'Samsung Internet '+m[1]:(m=u.match(/(?:Firefox|FxiOS)\/(\d+)/))?'Firefox '+m[1]:(m=u.match(/(?:Chrome|CriOS)\/(\d+)/))?'Chrome '+m[1]:(m=u.match(/Version\/(\d+).*Safari/))?'Safari '+m[1]:'';
var ipad=/Macintosh/.test(u)&&navigator.maxTouchPoints>1;
var os=/Android/.test(u)?'אנדרואיד':/iPhone|iPod/.test(u)?'אייפון':/iPad/.test(u)||ipad?'אייפד':/Windows/.test(u)?'חלונות':/CrOS/.test(u)?'כרום או אס':/Mac OS X/.test(u)?'מק':/Linux/.test(u)?'לינוקס':'';
set('b-br',br);set('b-os',os);
var lg=navigator.language;try{lg=new Intl.DisplayNames(['he'],{type:'language'}).of(lg);}catch(e){}set('b-lang',lg);
var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone;}catch(e){}set('b-tz',z==='Asia/Jerusalem'?'ישראל':z);
function size(){var r=window.devicePixelRatio||1;set('b-scr',Math.round(screen.width*r)+' × '+Math.round(screen.height*r));set('b-win',innerWidth+' × '+innerHeight);}size();addEventListener('resize',size);
set('b-touch',navigator.maxTouchPoints>0?'יש':'אין');set('b-dark',window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'כהה':'בהיר');
// speed: downloads pictures of this site for up to 7 seconds or 25 MB
var F=['k_key.jpg','a_key.jpg','today.jpg','tools.jpg'],MAX=22e6,DUR=7000,on=false,g=$('#spg');
function ping(){var a=[],i=0;var one=function(){if(i++>5)return Promise.resolve(a.slice(1).sort(function(x,y){return x-y;})[2]);var t=performance.now();return fetch(BASE+'assets/icon.svg?p='+Date.now()+i,{cache:'no-store'}).then(function(r){return r.text();}).then(function(){a.push(performance.now()-t);return one();});};return one();}
function run(){if(on)return;on=true;g.disabled=true;$('#sp0').hidden=true;$('#sp1').hidden=false;$('#spt').textContent='מודד';$('#spv').textContent='0';$('#spb').style.width='0';
 var bytes=0,live=[],stop=false,t0,ms,seq=0,ctl=window.AbortController?new AbortController():null;
 var worker=function(){if(stop)return Promise.resolve();var f=F[seq++%F.length];return fetch(BASE+'img/'+f+'?s='+Date.now()+'-'+seq,{cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw new Error('x');if(!r.body)return r.arrayBuffer().then(function(b){bytes+=b.byteLength;});var rd=r.body.getReader();return(function pull(){return rd.read().then(function(x){if(x.done)return;bytes+=x.value.length;if(stop){rd.cancel().catch(function(){});return;}return pull();});})();}).then(worker);};
 // the first moments are slow by nature, so the count starts after 0.7 of a second
 var base=null,rate=function(){var n=performance.now();if(base===null&&n-t0>700)base={b:bytes,t:n};var b=base||{b:0,t:t0};return(bytes-b.b)*8/1e6/Math.max(.05,(n-b.t)/1000);};
 var fmt=function(v){return v>=10?String(Math.round(v)):v.toFixed(1);};
 ping().then(function(x){ms=x;t0=performance.now();return new Promise(function(ok,no){var k=setInterval(function(){var n=performance.now()-t0,v=rate();if(base)$('#spv').textContent=fmt(v);$('#spb').style.width=Math.min(100,Math.max(n/DUR,bytes/MAX)*100)+'%';if(n>=DUR||(bytes>=MAX&&n>1200)){clearInterval(k);var all=base?v:bytes*8/1e6/(n/1000);stop=true;if(ctl)ctl.abort();ok(all);}},120);
  [0,1,2,3].forEach(function(){worker().catch(function(e){if(!stop){clearInterval(k);stop=true;if(ctl)ctl.abort();no(e);}});});});})
 .then(function(v){$('#spv').textContent=fmt(v);$('#spb').style.width='100%';$('#spt').textContent=(v<3?'מספיק להודעות ולגלישה, סרטונים עלולים להיתקע.':v<15?'מספיק לגלישה, לשיחת וידאו ולסרט אחד.':v<50?'מספיק לסרט באיכות גבוהה ולכמה מכשירים יחד.':'מספיק לשימוש כבד של כמה אנשים יחד.')+' זמן תגובה: '+Math.round(ms)+' אלפיות שנייה. ירדו '+(bytes/1e6).toFixed(1)+' מגה.';})
 .catch(function(){$('#spv').textContent='0';$('#spt').textContent='הבדיקה לא הצליחה. בדקו את החיבור ונסו שוב.';})
 .then(function(){on=false;g.disabled=false;g.textContent='לבדוק שוב';});}
g.onclick=run;
})();
