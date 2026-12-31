/* for the home page: CHAL.state() = {done, score, streak, round}. Needs only site.js. round 1 to 5 = stopped in the middle, 0 = not begun or finished */
window.CHAL={state:function(){'use strict';
 var k=ilToday(),n=Math.round((Date.UTC(k.y,k.m-1,k.d)-Date.UTC(2026,11,21))/864e5)+1,a=store.get('day.challenge',{}),run=store.get('_chal.run',null),c=0,i;if(!a||typeof a!=='object'||Array.isArray(a))a={};
 function ok(j){return !!a[j]&&!a[j].pr;}i=ok(n)?n:n-1;while(ok(i)){c++;i--;}
 var go=!ok(n)&&run&&run.n===n&&!run.pr&&run.r>=0&&run.r<5;
 return{done:ok(n),score:ok(n)?Math.max(0,Math.min(100,Math.round(+a[n].p)||0)):0,streak:c,round:go?(run.ph==='show'?Math.min(5,run.r+2):run.r+1):0};}};
