/* one account for the whole site. Plays without signing in work as always and stay in the browser. After signing in, the saves are copied to the account and come back on every device.
 ACCT.on = accounts are open. ACCT.user = {id,name,avatar} or null. ACCT.call(rpc,args) = a league or score question to the server. */
(function(){'use strict';
var CFG={url:'https://dnpexlcticcwnzlbqimq.supabase.co',key:'sb_publishable_-_bCfYfYdZSjgNTvl6bp3g_uPd8JzYv'};/*CFG*/
var LOCAL=/^(info\.card|sound|ksnd|kids\.snd|bd\.sound|arc\.sound|armysound|tl\.rates|steelspeed|ck\.autoq|rc\.filter|td\.w|gym.*|acct.*|_.*)$/;
var A=window.ACCT={on:!!CFG.url,user:null},ses=null,times={},timer=0,busy=false;
function raw(k,d){try{var v=localStorage.getItem('mrp.'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}}
function put(k,v){try{if(v===null)localStorage.removeItem('mrp.'+k);else localStorage.setItem('mrp.'+k,JSON.stringify(v));}catch(e){}}
A.gym=function(v){if(v===undefined)return !!raw('acct.gym',false);put('acct.gym',v);if(v)mark('gym');};
function mine(k){return !LOCAL.test(k)||(k==='gym'&&A.gym());}
A.keys=function(){var r=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.slice(0,4)==='mrp.'&&mine(k.slice(4)))r.push(k.slice(4));}}catch(e){}return r;};
/* ---------- talking to the server ---------- */
function req(p,o){o=o||{};var h={apikey:CFG.key,'content-type':'application/json'};if(o.auth!==false&&ses)h.authorization='Bearer '+ses.access_token;for(var x in o.h||{})h[x]=o.h[x];return fetch(CFG.url+p,{method:o.m||'POST',headers:h,body:o.b===undefined?undefined:JSON.stringify(o.b),keepalive:!!o.keep}).then(function(r){return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null;}catch(e){}if(!r.ok){var e=new Error(j&&(j.message||j.msg||j.error_code)||'http '+r.status);e.status=r.status;throw e;}return j;});});}
function keep(s){ses=s&&s.access_token?{access_token:s.access_token,refresh_token:s.refresh_token,exp:Date.now()+(s.expires_in||3600)*1000,id:s.user?s.user.id:ses&&ses.id}:null;put('acct.s',ses);}
var fresh=null;function token(){if(!ses)return Promise.reject(new Error('sign'));if(ses.exp-Date.now()>60000)return Promise.resolve();if(!fresh)fresh=req('/auth/v1/token?grant_type=refresh_token',{auth:false,b:{refresh_token:ses.refresh_token}}).then(function(s){keep(s);fresh=null;},function(e){fresh=null;if(e.status===400||e.status===401||e.status===403){keep(null);A.user=null;put('acct.u',null);paint();}throw e;});return fresh;}
A.call=function(n,a){return token().then(function(){return req('/rest/v1/rpc/'+n,{b:a||{}});});};
function fn(b){return req('/functions/v1/account',{b:b,h:{authorization:'Bearer '+(ses&&b.do==='delete'?ses.access_token:CFG.key)},auth:false}).then(function(r){if(r&&r.e){var e=new Error(r.e);throw e;}return r;});}
function signin(mail,pass){return req('/auth/v1/token?grant_type=password',{auth:false,b:{email:mail,password:pass}}).then(function(s){keep(s);return me();});}
function me(){return req('/rest/v1/profiles?select=id,username,avatar',{m:'GET'}).then(function(r){if(!r||!r[0])throw new Error('sign');A.user={id:r[0].id,name:r[0].username,avatar:r[0].avatar};put('acct.u',A.user);paint();return A.user;});}
A.join=function(user,pass,av){return fn({do:'new',user:user,pass:pass,avatar:av}).then(function(r){return signin(r.email,pass).then(function(){put('acct.last',0);A.keys().forEach(function(k){times[k]=times[k]||Date.now();});put('_t',times);return push(true).then(function(){return r.code;});});});};
A.enter=function(user,pass){return fn({do:'who',user:user}).then(function(r){return signin(r.email,pass);});};
A.reset=function(user,code,pass){return fn({do:'reset',user:user,code:code,pass:pass}).then(function(r){return signin(r.email,pass).then(function(){return r.code;});});};
A.avatar=function(n){return token().then(function(){return req('/rest/v1/profiles?id=eq.'+A.user.id,{m:'PATCH',b:{avatar:n},h:{prefer:'return=minimal'}});}).then(function(){A.user.avatar=n;put('acct.u',A.user);paint();});};
A.out=function(){return push(true).catch(function(){}).then(function(){var s=ses;if(s)req('/auth/v1/logout?scope=local',{b:{}}).catch(function(){});A.keys().forEach(function(k){put(k,null);});put('_t',null);put('acct.last',null);times={};keep(null);A.user=null;put('acct.u',null);paint();});};
A.remove=function(){return token().then(function(){return fn({do:'delete'});}).then(function(){keep(null);A.user=null;put('acct.u',null);paint();});};
/* ---------- saves. the later change wins, game by game ---------- */
function mark(k){if(!mine(k)||busy)return;times[k]=Date.now();put('_t',times);if(A.user){clearTimeout(timer);timer=setTimeout(function(){push();},5000);}}
if(window.store){var set=store.set;store.set=function(k,v){var r=set(k,v);if(r&&k!=='_t'&&!/^acct/.test(k))mark(k);return r;};}
var sent=raw('acct.sent',{});times=raw('_t',{})||{};
function push(all,quick){if(!A.user||!A.on)return Promise.resolve();var rows=[];A.keys().forEach(function(k){var t=times[k]||0;if(!t){t=times[k]=1;}if(all||t>(sent[k]||0)){var v=raw(k,null);if(v!==null&&JSON.stringify(v).length<150000)rows.push({user_id:A.user.id,k:k.slice(0,40),v:v,t:t});}});if(!rows.length)return Promise.resolve();
 return token().then(function(){return req('/rest/v1/saves?on_conflict=user_id,k',{b:rows,keep:quick&&JSON.stringify(rows).length<60000,h:{prefer:'resolution=merge-duplicates,return=minimal'}});}).then(function(){rows.forEach(function(r){sent[r.k]=r.t;});put('acct.sent',sent);A.state='saved';scores();},function(e){A.state='wait';throw e;});}
A.push=push;
// brings newer saves. returns the names that changed here
A.pull=function(mode){return token().then(function(){return req('/rest/v1/saves?select=k,v,t',{m:'GET'});}).then(function(l){var ch=[];(l||[]).forEach(function(r){if(!mine(r.k))return;var here=raw(r.k,null),t=times[r.k]||0;if(here===null||mode==='account'||(mode!=='here'&&r.t>t)){if(JSON.stringify(here)!==JSON.stringify(r.v)){put(r.k,r.v);ch.push(r.k);}times[r.k]=r.t;sent[r.k]=r.t;}});put('_t',times);put('acct.sent',sent);return ch;});};
// games that exist both here and in the account with different content
A.clash=function(){return token().then(function(){return req('/rest/v1/saves?select=k,v,t',{m:'GET'});}).then(function(l){return(l||[]).filter(function(r){var h=raw(r.k,null);return mine(r.k)&&h!==null&&!sent[r.k]&&/^(kingdom|army|steel|creatures|crown|drift|city)$/.test(r.k)&&JSON.stringify(h)!==JSON.stringify(r.v);}).map(function(r){return r.k;});});};
function scores(){if(!window.DAY&&!A.keys().some(function(k){return k.slice(0,4)==='day.';}))return;var n=Math.round((Date.UTC(ilToday().y,ilToday().m-1,ilToday().d)-Date.UTC(2026,11,21))/864e5)+1,done=raw('acct.sc',{});['dor','timeline','map','crossword'].forEach(function(g){var r=raw('day.'+g,{})||{};[n,n-1].forEach(function(d){var x=r[d],id=g+d;if(x&&!x.pr&&typeof x.s==='number'&&!done[id]){done[id]=1;A.call('put_score',{p_game:g,p_day:d,p_score:Math.max(0,Math.min(10,Math.round(x.s)))}).then(function(){put('acct.sc',done);}).catch(function(){});}});});}
A.scores=scores;
/* ---------- start ---------- */
function paint(){$$('[data-acct]').forEach(function(e){e.textContent=A.user?A.user.name:e.dataset.acct;});$$('[data-acctpic]').forEach(function(e){e.hidden=!A.user;if(A.user)e.src=BASE+'img/av_'+A.user.avatar+'.jpg';});document.documentElement.classList.toggle('signed',!!A.user);}
// while the account is being read, a game that writes on opening does not count as a newer save
function sync(){if(!A.user||busy||Date.now()-raw('acct.last',0)<45000)return;busy=true;A.pull().then(function(ch){put('acct.last',Date.now());busy=false;push().catch(function(){});if(ch.length&&(window.PLAY||document.body.classList.contains('world')||/\/(games|family|account|gym|kids)\//.test(location.pathname)))location.reload();}).catch(function(){busy=false;});}
if(A.on){ses=raw('acct.s',null);A.user=ses?raw('acct.u',null):null;sync();
 addEventListener('pagehide',function(){push(false,true).catch(function(){});});document.addEventListener('visibilitychange',function(){if(document.hidden)push(false,true).catch(function(){});else sync();});}
paint();
})();
