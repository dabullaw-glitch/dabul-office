// how many people open the site: only a page and where from, no address, no person, no device. server/005_stats.sql, privacy/ tells about it
(function(){'use strict';
if(!/^https?:$/.test(location.protocol)||/^(localhost|127\.|\[::1)/.test(location.hostname)||navigator.webdriver||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
if(!window.CONSENT||!CONSENT.count)return; // only who agreed in the privacy settings, extras.js
var A=window.ACCT;if(!A||!A.cfg)return;
try{
 var home=new URL(BASE,location.href).pathname,p=location.pathname.replace(/index\.html$/,'');if(p.indexOf(home)!==0)return;p=p.slice(home.length);
 if(!/^([a-z0-9][a-z0-9-]{0,40}\/){0,3}$/.test(p))p='other/';
 var f=true;try{f=!sessionStorage.getItem('mrp.seen');sessionStorage.setItem('mrp.seen','1');}catch(e){}
 var r='';try{r=document.referrer?new URL(document.referrer).hostname:'';}catch(e){}
 var q=location.search+location.hash,s=!r||r===location.hostname?(/[#&?]e=/.test(q)?'whatsapp':'direct'):/(^|\.)google\./.test(r)?'google':/whatsapp|wa\.me/.test(r)?'whatsapp':/facebook|instagram|fb\./.test(r)?'facebook':'site';
 fetch(A.cfg.url+'/rest/v1/rpc/seen',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:A.cfg.key,'content-type':'application/json'},body:JSON.stringify({p:p,s:s,w:f})}).catch(function(){});
}catch(e){}
})();
