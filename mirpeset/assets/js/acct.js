/* one account for the whole site. Plays without signing in work as always and stay in the browser. After signing in, the saves are copied to the account and come back on every device.
 ACCT.on = accounts are open. ACCT.user = {id,name,avatar} or null. ACCT.call(rpc,args) = a league or score question to the server. */
(function(){'use strict';
var CFG={url:'https://dnpexlcticcwnzlbqimq.supabase.co',key:'sb_publishable_-_bCfYfYdZSjgNTvl6bp3g_uPd8JzYv'};/*CFG*/
var LOCAL=/^(info\.card|sound|ksnd|kids\.snd|bd\.sound|arc\.sound|armysound|tl\.rates|steelspeed|ck\.autoq|rc\.filter|td\.w|gym.*|print\..*|acct.*|_.*)$/;
var A=window.ACCT={on:!!CFG.url,user:null,cfg:CFG},ses=null,times={},timer=0,busy=false;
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
function signin(mail,pass){return req('/auth/v1/token?grant_type=password',{auth:false,b:{email:mail,password:pass}}).then(function(s){keep(s);return me();});}
function me(){return req('/rest/v1/profiles?select=id,username,avatar',{m:'GET'}).then(function(r){if(!r||!r[0]){A.need=true;throw new Error('need');}A.need=false;A.user={id:r[0].id,name:r[0].username,avatar:r[0].avatar};put('acct.u',A.user);paint();return A.user;});}
/* the page that mails and Google bring people back to */
function home(){return location.origin+new URL(BASE+'account/',location.href).pathname;}
function b64(b){return btoa(String.fromCharCode.apply(0,new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
A.join=function(mail,pass){return req('/auth/v1/signup?redirect_to='+encodeURIComponent(home()),{auth:false,b:{email:mail,password:pass}}).then(function(r){var u=r&&(r.user||r);if(r&&r.access_token){keep(r);return me();}if(u&&u.identities&&!u.identities.length)throw new Error('exists');throw new Error('mail');});};
A.enter=signin;
A.again=function(mail){return req('/auth/v1/resend?redirect_to='+encodeURIComponent(home()),{auth:false,b:{type:'signup',email:mail}});};
A.forgot=function(mail){return req('/auth/v1/recover?redirect_to='+encodeURIComponent(home()),{auth:false,b:{email:mail}});};
A.pass=function(p){return token().then(function(){return req('/auth/v1/user',{m:'PUT',b:{password:p}});});};
A.pick=function(name,av){return A.call('me_new',{p_name:name,p_av:av}).then(function(r){if(r&&r.e)throw new Error(r.e);return me();}).then(first);};
function first(){put('acct.last',0);A.keys().forEach(function(k){times[k]=times[k]||Date.now();});put('_t',times);return push(true);}
A.with=function(p){var a=new Uint8Array(48);crypto.getRandomValues(a);var v=b64(a);put('acct.pk',v);return crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(function(h){location.href=CFG.url+'/auth/v1/authorize?provider='+p+'&redirect_to='+encodeURIComponent(home())+'&code_challenge='+b64(h)+'&code_challenge_method=s256';});};
// which buttons to show: only what is connected on the server
A.ways=function(){return req('/auth/v1/settings',{m:'GET',auth:false}).then(function(r){return r&&r.external||{};});};
// back from a mail or from Google. gives 'none', 'in', 'pass' (choose a new password), or an error
A.back=function(){var q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1)),g=function(k){return q.get(k)||h.get(k);},type=g('type'),p;
 if(g('error')||g('error_code')){p=Promise.reject(new Error(/access_denied/.test(g('error'))&&!g('error_code')?'left':'old'));}
 else if(q.get('t')&&type)p=req('/auth/v1/verify',{auth:false,b:{type:type,token_hash:q.get('t')}});
 else if(q.get('code')&&raw('acct.pk',null)){var v=raw('acct.pk',null);put('acct.pk',null);p=req('/auth/v1/token?grant_type=pkce',{auth:false,b:{auth_code:q.get('code'),code_verifier:v}});}
 else if(h.get('access_token'))p=Promise.resolve({access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600});
 else return Promise.resolve('none');
 history.replaceState(null,'',location.pathname);
 return p.then(function(s){keep(s);return me().catch(function(e){if(!A.need)throw e;});},function(e){throw e.message==='left'||e.message==='old'?e:new Error(e.status?'old':'net');}).then(function(){return type==='recovery'?'pass':'in';});};
A.half=function(){return !!ses&&!A.user;};A.finish=function(){return token().then(me);};A.drop=function(){keep(null);A.need=false;A.user=null;put('acct.u',null);paint();};
A.avatar=function(n){return token().then(function(){return req('/rest/v1/profiles?id=eq.'+A.user.id,{m:'PATCH',b:{avatar:n},h:{prefer:'return=minimal'}});}).then(function(){A.user.avatar=n;put('acct.u',A.user);paint();});};
A.out=function(){return push(true).catch(function(){}).then(function(){var s=ses;if(s)req('/auth/v1/logout?scope=local',{b:{}}).catch(function(){});A.keys().forEach(function(k){put(k,null);});put('_t',null);put('acct.last',null);times={};keep(null);A.user=null;put('acct.u',null);paint();});};
A.remove=function(){return A.call('me_delete').then(function(){keep(null);A.user=null;put('acct.u',null);paint();});};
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
