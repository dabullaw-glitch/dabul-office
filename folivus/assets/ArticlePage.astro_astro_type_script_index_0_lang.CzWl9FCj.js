document.querySelectorAll("[data-copy]").forEach(t=>t.addEventListener("click",()=>{navigator.clipboard?.writeText(t.dataset.copy||"").then(()=>{t.textContent="הקישור הועתק"}).catch(()=>{})}));
