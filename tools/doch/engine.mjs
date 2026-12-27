// engine: price estimate from nearby registered sales
export const P0={mon:36,bs:.30,same:3,lam:220,maxd:600,ak:3,hl:700,era:12,fl:.008,tr:.0,rm:.85,cap:.18,mn:5};
const D=864e5;
export function dist(a,b){const x=(a.lon-b.lon)*94000,y=(a.lat-b.lat)*110900;return Math.hypot(x,y)}
export function wq(v,q){v=[...v].sort((a,b)=>a[0]-b[0]);let T=0;for(const x of v)T+=x[1];let c=0;for(const x of v){c+=x[1];if(c>=T*q)return x[0]}return NaN}
// T:{t(ms),a,r,y,g,h,f,lat,lon,n}  deal: same + p
export function comps(T,pool,P=P0,lag=0){const C=[];
 for(const x of pool){const k=(T.t-x.t)/D;if(k<lag||k>P.mon*30.4)continue;if(x.n!==T.n)continue;const q=x.a/T.a;if(q<.62||q>1.6)continue;
  const same=x.g===T.g&&x.h===T.h;let d=0;
  if(!same){ if(T.lat&&x.lat){d=dist(T,x);if(d>P.maxd)continue}else if(x.g===T.g)d=250;else continue }
  const nw=y=>y>=2012,ty=T.y||0,xy=x.y||0;
  if(!same&&ty&&xy){if(nw(ty)!==nw(xy))continue;if(!nw(ty)&&Math.abs(ty-xy)>P.era*1.6)continue}
  if(T.used&&x.fresh)continue;
  let w=(same?P.same:1)*Math.exp(-d/P.lam)*Math.exp(-Math.abs(Math.log(q))*P.ak)*Math.exp(-k/P.hl);
  if(ty&&xy&&!same)w*=Math.exp(-Math.abs(ty-xy)/P.era); if(x.r&&T.r&&Math.abs(x.r-T.r)>=1)w*=P.rm;
  let l=Math.log(x.p/x.a)+P.bs*Math.log(q)+P.tr*k/365; const fk=T.f!=null&&x.f!=null; if(fk)l+=P.fl*(Math.min(T.f,20)-Math.min(x.f,20));
  C.push({x,w,l,d,same})}
 return C.sort((a,b)=>b.w-a.w)}
export function estimate(T,pool,P=P0,lag=0){let C=comps(T,pool,P,lag).slice(0,60);if(C.length<P.mn)return{ok:false,n:C.length,C};
 const m0=wq(C.map(c=>[c.l,c.w]),.5);let s=0,W=0;for(const c of C){const e=Math.abs(c.l-m0),w=c.w*(e<=P.cap?1:P.cap/e);s+=c.l*w;W+=w}
 const m=s/W;let v=0,W2=0,Q=0;for(const c of C){v+=c.w*Math.min(.6,Math.abs(c.l-m));W2+=c.w;Q+=c.w*c.w}
 const sp=v/W2,ne=W2*W2/Q;return{ok:true,p:Math.exp(m)*T.a,n:C.length,ne,sp,same:C.filter(c=>c.same).length,C}}
