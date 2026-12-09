// Hebrew messages for the browser's own form checks, next to the field, whatever the phone's language is.
const msg = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string => {
  const v = el.validity; const min = (el as HTMLInputElement).minLength;
  if (v.valueMissing) return el instanceof HTMLSelectElement ? 'צריך לבחור מהרשימה' : (el as HTMLInputElement).type === 'checkbox' ? 'צריך לסמן כדי להמשיך' : 'זה שדה חובה';
  if (v.typeMismatch && (el as HTMLInputElement).type === 'email') return 'כתובת המייל לא נראית תקינה. לדוגמה: name@gmail.com';
  if (v.typeMismatch && (el as HTMLInputElement).type === 'url') return 'כתובת האתר צריכה להתחיל ב https://';
  if (v.tooShort) return `צריך לפחות ${min} תווים (כרגע ${el.value.length})`;
  if (v.patternMismatch) return (el as HTMLInputElement).inputMode === 'numeric' || (el as HTMLInputElement).type === 'tel' ? 'צריך לכתוב רק ספרות' : 'הפורמט לא תקין';
  if (v.rangeUnderflow || v.rangeOverflow) return 'המספר מחוץ לטווח';
  return '';
};
if (!(window as any).__heValidity) {
  (window as any).__heValidity = 1;
  document.addEventListener('invalid', (e) => { const el = e.target as any; if (!el?.setCustomValidity) return; el.setCustomValidity(''); if (!el.validity.valid) el.setCustomValidity(msg(el)); }, true);
  const clear = (e: Event) => { const el = e.target as any; if (el?.setCustomValidity) el.setCustomValidity(''); };
  document.addEventListener('input', clear, true); document.addEventListener('change', clear, true);
}
export {};
