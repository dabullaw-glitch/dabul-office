import fs from 'fs';import {estimate,P0} from './engine.mjs';
const [D,names]=JSON.parse(fs.readFileSync('pool.json'));const DAY=864e5,Q=(a,q)=>{a=[...a].sort((x,y)=>x-y);return a.length?a[Math.min(a.length-1,Math.floor(q*a.length))]:NaN};
const A=D.map(x=>{const t=x[4]*DAY,y=x[8]||0;const fresh=!!(y&&new Date(t).getUTCFullYear()-y<3);return{c:x[0],g:x[1],h:x[2],sub:x[3],t,p:x[5],a:x[6],r:x[7],y,f:x[9],lat:x[10],lon:x[11],n:'A',fresh,used:!!(y&&!fresh)}});
const grid=new Map(),K=x=>x.lat?Math.floor(x.lat*150)+','+Math.floor(x.lon*150):'g'+x.g;const pu=(k,x)=>{let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push(x)};for(const x of A){pu(K(x),x);if(x.lat)pu('G'+x.g,x)}
const near=T=>{if(!T.lat)return[...(grid.get('g'+T.g)||[]),...(grid.get('G'+T.g)||[])];const o=[...(grid.get('g'+T.g)||[])],a=Math.floor(T.lat*150),b=Math.floor(T.lon*150);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const x of grid.get((a+i)+','+(b+j))||[])o.push(x);return o};
const hw0=E=>.03+1.25*E.sp+(E.ne<5?.03:0);const by=new Map();for(const x of A){let l=by.get(x.c);if(!l)by.set(x.c,l=[]);l.push(x)}
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const OUT={},all=[];
for(const [c,L] of by){const mx=L.reduce((m,x)=>Math.max(m,x.t),0);let T=L.filter(x=>x.used&&x.t>mx-420*DAY);const tot=T.length;if(T.length>900)T=T.map(x=>[rnd(),x]).sort((a,b)=>a[0]-b[0]).slice(0,900).map(x=>x[1]);const R=[];
 for(const t of T){const E=estimate(t,near(t).filter(x=>x!==t&&!(x.g===t.g&&x.h===t.h&&x.sub===t.sub&&Math.abs(x.t-t.t)<6e9)),P0,60);if(E.ok&&E.ne>=2.5&&E.sp<=.24)R.push({e:E.p/t.p-1,w:hw0(E)})}
 if(!R.length){OUT[c]={n:0,t:tot};continue}
 const e=R.map(r=>Math.abs(r.e)),f=q=>Math.round(100*e.filter(x=>x<=q).length/e.length);let k=1;while(k<2.2&&R.filter(r=>Math.abs(r.e)<=Math.max(.07,Math.min(.35,r.w*k))).length/R.length<.8)k+=.05;
 const o={n:R.length,t:tot,tried:T.length,med:+(100*Q(e,.5)).toFixed(1),in10:f(.1),in15:f(.15),in20:f(.2),bias:+(100*Q(R.map(r=>r.e),.5)).toFixed(1),k:+k.toFixed(2),cov:Math.round(100*R.filter(r=>Math.abs(r.e)<=Math.max(.07,Math.min(.35,r.w*k))).length/R.length)};
 for(const r of R){const w=Math.max(.07,Math.min(.35,r.w*k));r.l=w<=.115?3:w<=.16?2:1}o.lv=[1,2,3].map(l=>{const x=R.filter(r=>r.l===l);return[x.length,x.length?Math.round(100*x.filter(r=>Math.abs(r.e)<=.1).length/x.length):null]});o.pool=L.length;OUT[c]=o;all.push([c,o])}
fs.writeFileSync('acc.json',JSON.stringify(OUT));all.sort((a,b)=>b[1].pool-a[1].pool);for(const [c,o] of all.slice(0,110))console.log(c,names[c],JSON.stringify(o));console.log('cities with tests',all.length,'n>=50',all.filter(x=>x[1].n>=50).length);
