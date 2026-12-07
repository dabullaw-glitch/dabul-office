// Hebrew messages for the browser's own form checks (an English browser would otherwise say "Please fill out this
// field"). Runs on every form in the page; the message is cleared as soon as the field changes.
const msg = (el: HTMLInputElement) => {
  const v = el.validity;
  if (v.valueMissing) return el.type === 'checkbox' ? 'יש לסמן את התיבה כדי להמשיך.' : el.tagName === 'SELECT' ? 'יש לבחור אפשרות מהרשימה.' : 'יש למלא את השדה הזה.';
  if (v.typeMismatch && el.type === 'email') return 'יש להזין כתובת מייל תקינה, למשל name@example.com.';
  if (v.typeMismatch && el.type === 'url') return 'יש להזין כתובת אתר מלאה, שמתחילה ב־https://.';
  if (v.typeMismatch) return 'הערך שהוזן אינו תקין.';
  if (v.tooShort) return `יש להזין לפחות ${el.minLength} תווים.`;
  if (v.tooLong) return `אפשר להזין עד ${el.maxLength} תווים.`;
  if (v.rangeUnderflow) return `הערך צריך להיות ${el.min} או יותר.`;
  if (v.rangeOverflow) return `הערך צריך להיות ${el.max} או פחות.`;
  if (v.stepMismatch) return 'יש להזין מספר שלם או ערך תקין.';
  if (v.badInput) return el.type === 'date' ? 'יש להזין תאריך מלא: יום, חודש ושנה.' : 'יש להזין מספר.';
  if (v.patternMismatch) return el.title || 'הערך שהוזן אינו במבנה הנכון.';
  return '';
};
document.addEventListener('invalid', (e) => {
  const el = e.target as HTMLInputElement;
  if (!el || !('setCustomValidity' in el)) return;
  el.setCustomValidity(''); // re-check with the native rules first
  if (!el.validity.valid) el.setCustomValidity(msg(el));
}, true);
const clear = (e: Event) => { const el = e.target as HTMLInputElement; if (el && 'setCustomValidity' in el) el.setCustomValidity(''); };
document.addEventListener('input', clear, true);
document.addEventListener('change', clear, true);
