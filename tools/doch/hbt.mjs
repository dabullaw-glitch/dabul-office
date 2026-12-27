import fs from 'fs';import {estimate} from './engine.mjs';
const D=JSON.parse(fs.readFileSync('hp.json')),DAY=864e5,Q=(a,q)=>{a=[...a].sort((x,y)=>x-y);return a.length?a[Math.min(a.length-1,Math.floor(q*a.length))]:NaN};
const mk=(mode)=>D.filter(x=>x[10]).map(x=>{const t=x[4]*DAY,y=x[8]||0,f=!!(y&&new Date(t).getUTCFullYear()-y<3);return{g:x[1],h:x[2],sub:x[3],t,p:x[5],a:x[6],r:x[7],y,lat:x[10],lon:x[11],ty:x[9],n:mode?(x[9]===1?1:2):'H',fresh:f,used:!!(y&&!f)}});
const run=(A,P,dist,keep)=>{const G=new Map(),z=.03;for(const x of A){const k=Math.floor(x.lat/z)+','+Math.floor(x.lon/z);(G.get(k)||G.set(k,[]).get(k)).push(x)}
 const mx=A.reduce((m,x)=>Math.max(m,x.t),0),T=A.filter(x=>x.t>mx-540*DAY),R=[];
 for(const t of T){const a=Math.floor(t.lat/z),b=Math.floor(t.lon/z),N=[],n=Math.ceil(P.maxd/2800);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const x of G.get((a+i)+','+(b+j))||[])if(x!==t&&!(x.g===t.g&&x.h===t.h&&x.sub===t.sub&&Math.abs(x.t-t.t)<6e9))N.push(x);
  const E=estimate({...t,f:null},N,P,60);if(E.ok)R.push({e:E.p/t.p-1,sp:E.sp,ne:E.ne,ty:t.ty})}
 return{T:T.length,R}};
const B={mon:60,bs:.30,same:2,lam:500,maxd:1500,ak:2,hl:1200,era:20,fl:0,tr:0,rm:.9,cap:.25,mn:5};
const say=(l,o)=>{const e=o.R.map(r=>Math.abs(r.e)),f=q=>Math.round(100*e.filter(x=>x<=q).length/e.length);console.log(l,'test',o.T,'est',e.length,'med',(100*Q(e,.5)).toFixed(1),'in10',f(.1),'in20',f(.2),'q80',(100*Q(e,.8)).toFixed(0),'bias',(100*Q(o.R.map(r=>r.e),.5)).toFixed(1))};
for(const mode of[0,1]){const A=mk(mode);for(const v of[{},{bs:.45},{bs:.6},{bs:.7},{bs:.6,lam:300},{bs:.6,lam:800,maxd:2500},{bs:.6,lam:1200,maxd:4000},{bs:.6,mon:72,hl:1500},{bs:.6,ak:1},{bs:.6,ak:3},{bs:.6,tr:.03},{bs:.6,tr:.06}])say('mode'+mode+' '+JSON.stringify(v),run(A,{...B,...v}))}
const A=mk(0),o=run(A,{...B,bs:.6,lam:500});for(const ty of[1,2,3])say('type'+ty,{T:0,R:o.R.filter(r=>r.ty===ty)});
for(const [a,b] of[[0,.12],[.12,.18],[.18,.24],[.24,.32],[.32,.9]])for(const [c,d] of[[0,4],[4,99]])say(`sp${a}-${b} ne${c}-${d}`,{T:0,R:o.R.filter(r=>r.sp>=a&&r.sp<b&&r.ne>=c&&r.ne<d)});
