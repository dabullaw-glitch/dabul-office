// Life events: each points to an existing guide, its areas and the area forum.
export const EVENTS = [
  { t: 'מתגרשים', d: 'מזונות, זמני שהות, חלוקת רכוש, ומה עושים בשבוע הראשון.', art: 'divorce-cost-and-process', areas: ['divorce', 'alimony', 'family-law'] },
  { t: 'קונים דירה', d: 'מה בודקים לפני שחותמים, משכנתא, מס רכישה ורישום.', art: 'buying-apartment-lawyer-checks', areas: ['real-estate', 'construction-defects'] },
  { t: 'פוטרתי מהעבודה', d: 'שימוע, פיצויים, הודעה מוקדמת ומועדים לתביעה.', art: 'employee-rights-when-fired', areas: ['labor-law'] },
  { t: 'נפטר הורה', d: 'צו ירושה או קיום צוואה, דירה בירושה, ומה עם החשבונות.', art: 'will-without-lawyer-validity', areas: ['inheritance-wills'] },
  { t: 'הורה מבוגר צריך עזרה', d: 'ייפוי כוח מתמשך או אפוטרופוס, ומה ההבדל.', art: 'enduring-poa-vs-guardianship', areas: ['enduring-poa', 'guardianship'] },
  { t: 'זומנתי לחקירה', d: 'מה הזכויות שלכם, ומתי כדאי עורך דין לפני החקירה.', art: 'police-interrogation-criminal-lawyer', areas: ['criminal'] },
  { t: 'יש לי חובות', d: 'הוצאה לפועל, הסדר חובות וחדלות פירעון: הצעדים הראשונים.', art: 'personal-insolvency-first-steps', areas: ['insolvency', 'enforcement'] },
  { t: 'נפגעתי בתאונת דרכים', d: 'מה מגיע לכם, ממי תובעים, וכמה מותר לעורך דין לגבות.', art: 'car-accident-claim-steps', areas: ['car-accidents'] },
  { t: 'שוכרים או משכירים דירה', d: 'פיקדון, חוק שכירות הוגנת ומה עושים כשיש מחלוקת.', art: 'rental-deposit-fair-rental-law', areas: ['leases'] },
  { t: 'קניתי באינטרנט ויש בעיה', d: 'ביטול עסקה, החזר כספי ותביעה קטנה.', art: 'online-purchase-cancellation-rights', areas: ['consumer'] },
  { t: 'רוצים לתבוע בלי עורך דין', d: 'תביעה קטנה שלב אחרי שלב.', art: 'small-claims-step-by-step', areas: ['consumer', 'civil-litigation'] },
  // 12.12.2026: more situations; those without their own guide yet point to the area guide (the area page)
  { t: 'קיבלתי דו״ח תנועה', d: 'ברירת קנס או בקשה להישפט, נקודות ושלילת רישיון.', art: '', areas: ['traffic'] },
  { t: 'יש בעיה עם שכן', d: 'רעש, נזילה, חניה ורכוש משותף: מה עושים לפני בית המשפט.', art: '', areas: ['condominium', 'torts'] },
  { t: 'נפגעתי בעבודה', d: 'דמי פגיעה מהביטוח הלאומי, תביעה נגד המעסיק ומועדים.', art: '', areas: ['work-accidents', 'national-insurance'] },
  { t: 'קיבלתי מכתב התראה מעורך דין', d: 'מה המשמעות, כמה זמן יש להגיב, ומתי כדאי לפנות לעורך דין.', art: '', areas: ['civil-litigation', 'contracts'] },
  { t: 'מתחתנים או עוברים לגור יחד', d: 'הסכם ממון: מה זה, למי זה מתאים ואיך מאשרים אותו.', art: '', areas: ['prenup', 'family-law'] },
  { t: 'פותחים עסק', d: 'עוסק או חברה, הסכם מייסדים ורישום ברשם החברות.', art: '', areas: ['corporate', 'tax'] },
];
