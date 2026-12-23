// lessons for lawyers: the documents viewer and the copy buttons
export function lessonInit() {
  const put = async (b: HTMLElement, text: string, el?: Element) => { const t = b.textContent!; try { await navigator.clipboard.writeText(text); b.textContent = 'הועתק'; } catch { if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection()!; s.removeAllRanges(); s.addRange(r); b.textContent = 'מסומן להעתקה'; } else b.textContent = 'לא הצליח'; } setTimeout(() => (b.textContent = t), 2200); };
  document.addEventListener('click', (e) => { const t = e.target as HTMLElement;
    const d = t.closest<HTMLElement>('[data-doc]'); if (d) { const w = d.closest('[data-docs]')!; w.querySelectorAll('[data-doc]').forEach((x) => x.setAttribute('aria-selected', String(x === d))); w.querySelectorAll<HTMLElement>('[data-docp]').forEach((p) => (p.hidden = p.dataset.docp !== d.dataset.doc)); return; }
    const c = t.closest<HTMLElement>('[data-copy]'); if (c) { const q = c.closest('figure')!.querySelector('[data-copy-t]')!; put(c, q.textContent!, q); return; }
    const a = t.closest<HTMLElement>('[data-copyall]'); if (a) put(a, (a.closest('[data-docs]')!.querySelector('[data-all]') as HTMLTextAreaElement).value);
  });
}
