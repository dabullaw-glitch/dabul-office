import{e as a,s as o,B as $,t as y}from"./sb.DO8Z_QgY.js";import{r as k,l as z}from"./member.C-IzMAuL.js";import{retMe as S,rErr as f,subnav as _,noAccess as B,KIND as m,ilDate as h}from"./retention.BQt0Q4sM.js";import{m as g}from"./md.raPn-TSp.js";const c=document.getElementById("app");let r,x=[];(async()=>{if(!await k())return;z(document.getElementById("anav"));try{r=await S()}catch(t){c.innerHTML='<div class="card">'+a(f(t))+"</div>";return}if(!r||!r.access){c.innerHTML=_("week")+B();return}const i=new Date(Date.now()-7*864e5).toISOString(),[{data:l},{data:e},{data:n}]=await Promise.all([o.from("too_drops").select("id,publish_at,kind,title,teaser,body_md,challenge,minutes,thread_id").order("publish_at",{ascending:!1}).limit(60),o.from("too_posts").select("id,author_name,title,body,created_at").eq("kind","win").eq("hidden",!1).gte("created_at",i).order("created_at",{ascending:!1}).limit(5),o.from("too_spotlight").select("name,body,week_start").order("week_start",{ascending:!1}).order("id",{ascending:!1}).limit(1)]);x=l||[],w(e||[],(n||[])[0])})();function w(i,l){const[e,...n]=x,t=new Set(r.drops_done||[]),b=r.next_drops||[];c.innerHTML=`${_("week")}
        <h1>השבוע בצוות</h1>
        <p class="rt-sub">כל יום ראשון עולה כאן פריט חדש: סקיל או תבנית מוכנים, מדריך קצר, עדכון על כלים, או אתגר לשבוע. משתמשים בו על משימה אמיתית, ומסמנים "השתמשתי".</p>
        <div class="rt-grid">
          <div class="vstack">
            ${e?`<article class="card rt-drop" aria-labelledby="dr-h">
              <div class="row"><span class="pill k">${a(m[e.kind]||"")}</span><span class="pill">פורסם ${h(e.publish_at,{year:"numeric"})}</span>${e.minutes?`<span class="pill">${e.minutes} דקות</span>`:""}</div>
              <h2 id="dr-h" style="font-size:clamp(24px,3vw,32px);margin:12px 0 6px">${a(e.title)}</h2>
              <p class="muted" style="margin:0 0 6px;font-size:17px">${a(e.teaser)}</p>
              <div class="prose">${g(e.body_md)}</div>
              ${e.challenge?`<div class="rt-chal"><b>האתגר של השבוע</b>${a(e.challenge)}${e.thread_id?`<div style="margin-top:10px"><a class="btn btn-k sm" href="${$}ezor-ishi/kehila/">לשרשור האתגר בקהילה</a></div>`:""}</div>`:""}
              <div class="row" style="margin-top:16px">${v(e,t)}</div>
            </article>`:'<div class="empty">הפריט הראשון יעלה כאן ביום ראשון הקרוב.</div>'}
            ${n.length?`<section class="card rt-arch" aria-labelledby="ar-h"><h2 id="ar-h">פריטים קודמים</h2>${n.map(s=>`<details><summary>${a(s.title)} <span class="muted" style="font-weight:400;font-size:14px">· ${a(m[s.kind]||"")} · ${h(s.publish_at)}${t.has(s.id)?" · ✓ השתמשתם":""}</span></summary>
              <div class="prose rt-drop" style="margin-top:10px">${g(s.body_md)}</div>${s.challenge?`<div class="rt-chal"><b>האתגר של אותו שבוע</b>${a(s.challenge)}</div>`:""}<div class="row" style="margin-top:10px">${v(s,t)}</div></details>`).join("")}</section>`:""}
          </div>
          <aside class="vstack">
            <section class="card dk" aria-labelledby="nx-h"><h2 id="nx-h" style="color:var(--lime);font-size:20px">בחודש הבא</h2>
              ${b.length?`<ul class="rt-list">${b.map(s=>`<li><span class="pill l">${a(m[s.kind]||"")}</span> <b>${a(s.title)}</b><br><span class="rt-mut" style="font-size:14px">${a(s.teaser)}</span><br><span class="rt-mut" style="font-size:13px">עולה ב־${h(s.at)}</span></li>`).join("")}</ul>`:'<p class="rt-mut" style="margin:0">הפריטים של החודש הבא בהכנה. כל יום ראשון עולה פריט חדש.</p>'}</section>
            ${l?`<section class="card" aria-labelledby="sp-h"><h2 id="sp-h" style="font-size:20px">⭐ בזרקור השבוע: ${a(l.name)}</h2><p style="margin:0;white-space:pre-wrap;overflow-wrap:anywhere">${a(l.body)}</p></section>`:""}
            <section class="card" aria-labelledby="wn-h"><h2 id="wn-h" style="font-size:20px">ההצלחות של השבוע</h2>
              ${i.length?`<div class="vstack" style="gap:8px;margin-top:8px">${i.map(s=>`<div class="rt-win"><b>${a(s.author_name||"")}</b>: ${a(s.title?s.title+". ":"")}${a(String(s.body).slice(0,180))}${String(s.body).length>180?"...":""}</div>`).join("")}</div>`:'<p class="muted" style="margin:0">עוד אין השבוע. בניתם משהו? שתפו בקהילה כפוסט "הצלחה", גם אם זה קטן.</p>'}
              <a class="btn btn-w sm" style="margin-top:12px" href="${$}ezor-ishi/kehila/">לשתף בקהילה</a></section>
          </aside>
        </div>`,c.querySelectorAll("[data-used]").forEach(s=>s.onclick=async()=>{const d=Number(s.dataset.used),p=!t.has(d);s.disabled=!0;const{error:u}=await o.rpc("too_drop_mark",{p_drop:d,p_done:p});if(u)return s.disabled=!1,y(f(u),!0);p?t.add(d):t.delete(d),r.drops_done=[...t],p&&y("מעולה. נספר לרצף השבועי שלכם."),w(i,l)})}function v(i,l){const e=l.has(i.id);return`<button class="btn ${e?"btn-w":"btn-k"} sm" data-used="${i.id}" aria-pressed="${e}">${e?"✓ השתמשתי (לביטול)":"השתמשתי בזה"}</button>`}
