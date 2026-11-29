# faq.py (29.11.2026): home page questions and answers by topic. Builds media/widgets/home-faq-preview-snippet.php
# (preview only, ?dblprev=faq on the home page). Replaces the current FAQ section (Elementor container 32f6098).
import json, html, os
T = [
 ("buy", "קניית דירה", [
  ("מתי כדאי לפנות לעורך דין כשקונים דירה?", "לפני שחותמים על מסמך כלשהו, גם על זיכרון דברים או טופס של מתווך, ולפני שמעבירים כסף. בשלב הזה עוד אפשר לבדוק את הנכס, לגלות בעיות ולהכניס לחוזה הגנות. בעיה שמתגלה אחרי החתימה כבר קשה הרבה יותר לתקן."),
  ("מה בודקים לפני שקונים דירה יד שנייה?", "את נסח הטאבו: מי הבעלים ואם רשומים משכנתא, עיקול או הערת אזהרה. את התשריט וההצמדות, כמו חניה ומחסן. את תיק הבניין בעירייה, כדי לראות היתרים וחריגות בנייה. חובות לעירייה ולוועד הבית, ואת המס בעסקה. אם הדירה רשומה ברשות מקרקעי ישראל או בחברה משכנת, בודקים גם שם."),
  ("מה זו הערת אזהרה ולמה היא חשובה?", "הערה שנרשמת בטאבו לטובת הקונה אחרי החתימה. היא מודיעה לכל מי שבודק את הנכס שהדירה נמכרה לכם, ומונעת מהמוכר למכור אותה שוב או לשעבד אותה בלי הסכמתכם. כדאי שתירשם מיד אחרי החתימה, לפני שעובר רוב הכסף."),
  ("מה קורה לכסף שלי אם המוכר נכנס לחובות או לעיקול באמצע העסקה?", "הערת אזהרה שנרשמה לפני העיקול מגינה על הקונה ברוב המקרים. בנוסף, בחוזה קובעים שחלק מהתשלומים יעבור ישירות לבנק או לנושה, ושחלק מהכסף יישאר בנאמנות עד שהדירה נקייה. כך הכסף שלכם משמש לניקוי הנכס."),
  ('כמה זמן לוקח מהחתימה ועד שהדירה רשומה על שמי?', 'זה תלוי בעסקה. בדרך כלל מסירת הדירה נקבעת לכמה חודשים אחרי החתימה, ואחרי שמשולם כל הכסף ומתקבלים האישורים מגישים את הבקשה לרישום בטאבו. כשיש משכנתא, ירושה או דירה שלא רשומה בטאבו, זה יכול לקחת יותר זמן.'),
  ('מה זה מס רכישה ומתי משלמים אותו?', 'מס שמשלם הקונה על רכישת דירה. הגובה תלוי בשווי הדירה ובשאלה אם זו הדירה היחידה שלכם או דירה נוספת. מדווחים לרשות המסים בתוך 30 יום מהחתימה, ומשלמים את המס בתוך 60 יום מהחתימה.'),
 ]),
 ("sell", "מכירת דירה", [
  ("מה צריך להכין לפני שמוכרים דירה?", "נסח טאבו עדכני, החוזה שבו קניתם את הדירה, אישור על יתרת המשכנתא אם יש, ומסמכים על שיפוצים או תוספות בנייה. כדאי לבדוק מראש אם מגיע לכם פטור ממס שבח ואם יש חריגות בנייה, כי הן עלולות לעכב את העסקה."),
  ("מי משלם מס שבח, ומתי יש פטור?", "מס שבח משלם המוכר, על הרווח מהמכירה. יש פטורים, למשל במכירת דירת מגורים יחידה בתנאים שהחוק קובע, אבל לא כל מכירה זכאית. את הזכאות בודקים לפני החתימה, כי היא משפיעה על כמה כסף באמת יישאר לכם."),
  ("אפשר למכור דירה שיש עליה משכנתא?", "כן. מבקשים מהבנק מכתב שמפרט את יתרת החוב, ובחוזה קובעים שהתשלומים הראשונים של הקונה יעברו ישירות לבנק עד שהמשכנתא מסולקת. כך לא צריך להביא כסף מהבית כדי לסלק אותה."),
  ("מה קורה אם הקונה לא משלם בזמן?", "החוזה קובע מה קורה במקרה כזה: ריבית על האיחור, פיצוי מוסכם, ובאיחור משמעותי גם אפשרות לבטל את העסקה אחרי התראה. לכן חשוב שהסעיפים האלה ייכתבו בצורה ברורה כבר בחוזה."),
  ('מתי מקבלים את הכסף ומתי מוסרים את הדירה?', 'לפי לוח התשלומים שבחוזה. בדרך כלל הקונה משלם בכמה תשלומים, והמסירה נעשית מול התשלום האחרון. לפעמים חלק קטן מהכסף נשאר בנאמנות אצל עורך הדין עד שמגיעים כל האישורים לרישום.'),
  ('אילו אישורים צריך כדי להעביר את הדירה על שם הקונה?', 'אישור מרשות המסים שהמס שולם, ואישור מהעירייה שאין חובות, כולל היטל השבחה כשהוא חל. אם הדירה לא רשומה בטאבו, צריך גם אישור מרשות מקרקעי ישראל או מהחברה המשכנת. עם האישורים האלה מגישים את העברת הזכויות לרישום.'),
 ]),
 ("kablan", "דירה מקבלן", [
  ("למה צריך עורך דין משלי אם לקבלן כבר יש עורך דין?", "עורך הדין של הקבלן מייצג את הקבלן, והחוזה שלו כתוב בדרך כלל לטובתו. חלק מהסעיפים אפשר לשנות במשא ומתן. עורך דין מטעמכם בודק את החוזה, את המפרט ואת לוח התשלומים, ודואג שהכסף שלכם מוגן."),
  ("איך הכסף שלי מוגן כשקונים דירה על הנייר?", "לפי חוק המכר (הבטחת השקעות), הקבלן חייב לתת בטוחה על כל תשלום, בדרך כלל ערבות בנקאית או פוליסת ביטוח. משלמים רק דרך פנקס השוברים של הפרויקט, ובודקים שמקבלים ערבות על כל תשלום."),
  ("מה קורה אם הקבלן מאחר במסירת הדירה?", "החוק קובע פיצוי קבוע על איחור במסירה, לפי שכר דירה של דירה דומה, אחרי תקופה קצרה שהחוק מאפשר לקבלן. הפיצוי מגיע בלי צורך להוכיח נזק, וחוזה לא יכול לבטל אותו."),
  ("מה קורה אם הקבלן נקלע לקשיים לפני שקיבלתי את הדירה?", "אם קיבלתם ערבות על כל תשלום, אפשר לממש אותה ולקבל בחזרה את הכסף ששילמתם. לרוב הפרויקטים יש גם בנק מלווה, שלפעמים דואג להשלמת הבנייה. לכן בודקים לפני החתימה שהפרויקט מלווה בבנק ושכל תשלום מגובה בערבות."),
  ('מה בודקים ביום מסירת הדירה?', 'עוברים על הדירה מול המפרט והתוכניות, ורושמים בפרוטוקול המסירה כל ליקוי, גם קטן. כדאי להגיע עם בודק מוסמך. את הליקויים שנרשמו, ואת אלה שמתגלים אחר כך, הקבלן חייב לתקן בתקופת הבדק והאחריות שהחוק קובע.'),
  ('אפשר לשנות את החוזה של הקבלן?', 'חלק מהסעיפים כן. בדרך כלל אפשר לשפר את מועד המסירה והפיצוי על איחור, את לוח התשלומים, את ההצמדה למדד ואת ההוצאות המשפטיות. לכן כדאי שעורך דין יבדוק את החוזה לפני החתימה, ולא אחריה.'),
 ]),
 ("renew", "התחדשות עירונית", [
  ("מה ההבדל בין תמ״א 38 לפינוי בינוי?", "בתמ״א 38 עובדים על בניין אחד: מחזקים אותו ומוסיפים לו דירות, או הורסים ובונים אותו מחדש באותו מגרש. בפינוי בינוי הורסים בדרך כלל כמה בניינים ובונים במקומם פרויקט חדש וגדול יותר. בשני המקרים הדיירים מקבלים דירה משודרגת, והתנאים נקבעים בהסכם עם היזם."),
  ("מה מקבלים הדיירים מהיזם?", "בדרך כלל דירה חדשה וגדולה יותר עם ממ״ד, חניה ומחסן, שכר דירה לתקופת הבנייה, ובטוחות כמו ערבות בנקאית וערבות לשכר הדירה. התמורה המדויקת נקבעת במשא ומתן ונכתבת בהסכם."),
  ("מי משלם את שכר הטרחה של עורך הדין של הדיירים?", "ברוב הפרויקטים היזם משלם אותו, וזה נקבע בהסכם. עורך הדין עדיין מייצג רק את הדיירים ולא את היזם, וחשוב לוודא שאין לו קשר ליזם."),
  ("מתי כדאי לפנות לעורך דין בפרויקט?", "לפני שחותמים על מסמך כלשהו, גם על הסכם עקרונות או מסמך כוונות של היזם. חתימה מוקדמת יכולה לקשור אתכם ליזם לפני שבדקתם אותו ואת התנאים."),
  ('מה קורה עם דייר שמסרב לפרויקט?', 'כשרוב הדיירים שהחוק דורש כבר הסכימו, החוק מאפשר לתבוע דייר שמסרב בלי סיבה סבירה. לפני שמגיעים לזה, כדאי להבין מה מפריע לו. הרבה פעמים מוצאים פתרון בהסכם, למשל התאמה לדייר מבוגר.'),
  ('מה זו נציגות דיירים ומה היא עושה?', 'קבוצה קטנה של דיירים שהבניין בוחר כדי לנהל את הקשר עם היזם ועם עורך הדין. היא מרכזת את השאלות, משתתפת במשא ומתן ומעדכנת את כל הדיירים. ההחלטות החשובות נשארות בידי כל בעלי הדירות.'),
 ]),
 ("rent", "שכירות ושותפות בנכס", [
  ("מה חשוב לבדוק בחוזה שכירות?", "את משך השכירות והאופציה להארכה, מי אחראי לתיקונים, אילו בטוחות נותנים ומתי מחזירים אותן, ומה התנאים ליציאה מוקדמת. החוק קובע כמה כללים שחוזה לא יכול לשנות לרעת השוכר, למשל לגבי גובה הבטוחה."),
  ("השוכר לא משלם ולא עוזב. מה עושים?", "לא מחליפים מנעול ולא מוציאים חפצים לבד. מגישים תביעה לפינוי מושכר, הליך שבית המשפט מנהל במהירות יחסית, ובמקביל אפשר לממש את הבטוחות שבחוזה."),
  ("אני שותף בדירה והשותף לא רוצה למכור. מה אפשר לעשות?", "כל שותף רשאי לבקש מבית המשפט לפרק את השיתוף. בדרך כלל זה נגמר במכירת הנכס וחלוקת הכסף לפי החלקים, אלא אם השותפים מגיעים להסכמה קודם, למשל שאחד קונה את החלק של השני."),
  ("קונים דירה עם בן או בת זוג בלי להתחתן. מה כדאי לעשות?", "כדאי לחתום על הסכם שיתוף או הסכם ממון שקובע של מי הדירה ובאיזה חלק, מי שילם מה, ומה קורה אם נפרדים. הסכם כזה חוסך מחלוקות ותביעות בהמשך."),
  ('אפשר לצאת מחוזה שכירות לפני הזמן?', 'רק אם החוזה מאפשר, או אם הצד השני הפר אותו. הרבה חוזים כוללים סעיף יציאה מוקדמת עם הודעה מראש ופיצוי, או אפשרות להביא שוכר חלופי. לכן כדאי לחשוב על זה כבר כשחותמים.'),
  ('מה זה דייר מוגן ודמי מפתח?', 'שכירות ישנה לפי חוק הגנת הדייר, שבה הדייר משלם דמי שכירות נמוכים ומוגן מפינוי. כשקונים או מוכרים נכס כזה, או רוצים לפנות דייר מוגן, יש כללים מיוחדים, ובדרך כלל גם חלוקה של דמי המפתח.'),
 ]),
 ("inh", "ירושה, צוואה ואפוטרופסות", [
  ("למה כדאי לערוך צוואה?", "בלי צוואה הרכוש מתחלק לפי חוק הירושה, ולא תמיד לפי מה שהייתם רוצים. צוואה מאפשרת לקבוע מי יקבל מה, לדאוג לבן או לבת הזוג ולילדים, ולמנוע מחלוקות במשפחה. כדי שתהיה תקפה, היא צריכה לעמוד בדרישות החוק."),
  ("מה ההבדל בין צו ירושה לצו קיום צוואה?", "צו קיום צוואה נדרש כשיש צוואה, והוא מאשר אותה ואת חלוקת העיזבון לפי רצון המנוח. צו ירושה נדרש כשאין צוואה, והוא קובע מי היורשים לפי החוק ומה החלק של כל אחד."),
  ("קיבלנו דירה בירושה. מה עושים איתה?", "קודם מוציאים צו ירושה או צו קיום צוואה, ואחר כך רושמים את הדירה על שם היורשים בטאבו. אם רוצים למכור, בודקים אם יש פטור ממס שבח ומסכמים בין היורשים איך מתחלק הכסף."),
  ("מה זה ייפוי כוח מתמשך, ולמה לעשות אותו?", "מסמך שבו אתם בוחרים מראש מי יחליט בשבילכם בענייני כסף, רכוש, בריאות או עניינים אישיים, אם יום אחד לא תוכלו להחליט בעצמכם. כך לא צריך למנות אפוטרופוס בבית המשפט, וההחלטות נשארות בידי מי שבחרתם. עורכים אותו אצל עורך דין שהוסמך לכך, ומפקידים אותו אצל האפוטרופוס הכללי."),
  ("מה ההבדל בין ייפוי כוח מתמשך לאפוטרופוס?", "אפוטרופוס ממנה בית המשפט, כשאדם כבר לא יכול לדאוג לענייניו ולא הכין ייפוי כוח מתמשך. ייפוי כוח מתמשך עורכים מראש, כשאתם עוד יכולים להחליט בעצמכם, ואתם בוחרים מי ידאג לכם ואיך."),
  ('אפשר להתנגד לצוואה?', 'כן. מגישים התנגדות לבקשה לצו קיום צוואה, למשל כשיש חשש שהמנוח הושפע בצורה לא הוגנת, כשהוא לא הבין על מה חתם, או כשהצוואה לא נערכה לפי החוק. כדאי לפעול מוקדם, כי אחרי שהצו ניתן זה קשה יותר.'),
 ]),
 ("biz", "עסקים וחברות", [
  ("איך רושמים חברה בע״מ?", "מגישים בקשה מקוונת לרשם החברות, עם תקנון החברה והצהרות של בעלי המניות והדירקטורים הראשונים. אחרי האישור, הרשם מנפיק תעודת התאגדות, ומאותו רגע החברה היא גוף משפטי נפרד."),
  ("למה כדאי לערוך הסכם מייסדים לפני שמקימים חברה או שותפות?", "ההסכם קובע מראש איך מתחלקות המניות, מה התפקיד של כל שותף, איך מקבלים החלטות, ומה קורה כששותף רוצה לצאת או כשיש מחלוקת. סידור כזה מראש חוסך מחלוקות יקרות בהמשך."),
  ('מה ההבדל בין עוסק מורשה לחברה בע״מ?', 'עוסק מורשה הוא האדם עצמו, וחובות העסק הם החובות שלו. חברה היא גוף נפרד, ובדרך כלל בעלי המניות לא אחראים לחובות שלה. לחברה יש יותר דרישות של דיווח והנהלת חשבונות, ואת ההחלטה מה מתאים כדאי לקבל יחד עם רואה חשבון.'),
  ('מה זה תקנון חברה?', 'המסמך שקובע את כללי החברה: סוגי המניות, הזכויות של בעלי המניות, איך ממנים דירקטורים ואיך מקבלים החלטות. אפשר להשתמש בתקנון הבסיסי של רשם החברות, אבל כשיש כמה שותפים כדאי תקנון שמותאם לכם.'),
  ('אפשר לקנות נכס דרך חברה?', 'כן, אבל זה משפיע על המיסים: מס הרכישה, מס השבח במכירה, והמס כשמוציאים את הכסף מהחברה. לפעמים זה מתאים, ולפעמים יוצא יקר יותר. בודקים את זה לפני הקנייה, יחד עם רואה החשבון.'),
  ('מה קורה כששותף רוצה לצאת מהחברה?', 'אם יש הסכם מייסדים, הוא קובע איך זה קורה: מי קונה את המניות, באיזה מחיר ובאילו תנאים. אם אין הסכם, צריך להגיע להסכמה, ולפעמים זה מגיע לבית המשפט. לכן כדאי לסכם את זה מראש.'),
 ]),
]
CONTACT = "https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/"
e = lambda s: html.escape(s, quote=True)
tabs = "".join(f'<button type="button" role="tab" id="hfq-t-{k}" aria-controls="hfq-p-{k}" aria-selected="{"true" if i==0 else "false"}" data-k="{k}"><span>{e(n)}</span><i aria-hidden="true">‹</i></button>' for i,(k,n,_) in enumerate(T))
panels = ""
for i,(k,n,qs) in enumerate(T):
    items = "".join(f'<details class="q"><summary><span>{e(q)}</span><i aria-hidden="true"></i></summary><div class="a"><p>{e(a)}</p></div></details>' for q,a in qs)
    panels += f'<div class="pn" role="tabpanel" id="hfq-p-{k}" aria-labelledby="hfq-t-{k}"{"" if i==0 else " hidden"}><h3>{e(n)}</h3>{items}</div>'
css = """<style>
#hfq{direction:rtl;background:#efeff3;padding:80px 30px;font-family:"Noto Local",sans-serif;color:#1b2a44}#hfq *{box-sizing:border-box;font-family:inherit}
#hfq .in{max-width:1180px;margin:0 auto}
#hfq h2{margin:0;text-align:center;font-size:44px;font-weight:700;line-height:1.25;color:#141414}
#hfq .dv{position:relative;width:160px;height:1px;background:#a7a7ad;margin:22px auto 48px}#hfq .dv:after{content:"";position:absolute;left:50%;top:-1px;width:26px;height:3px;margin-left:-13px;background:#d6b25e;border-radius:2px}
#hfq .g{display:grid;grid-template-columns:300px minmax(0,1fr);gap:28px;align-items:start}
#hfq .tl{background:#fff;border:1px solid #e6e6ea;display:flex;flex-direction:column}
#hfq .tl button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;border-bottom:1px solid #ececf0;background:#fff;padding:22px 24px;font-size:17px;font-weight:600;color:#1b2a44;text-align:right;cursor:pointer;transition:background .2s}
#hfq .tl button:last-child{border-bottom:0}
#hfq .tl button i{font-style:normal;color:#b39a5f;font-size:22px;line-height:1}
#hfq .tl button:hover{background:#faf7ef}
#hfq .tl button[aria-selected=true]{background:#d0bb88;color:#1b2a44;font-weight:700}#hfq .tl button[aria-selected=true] i{color:#1b2a44}
#hfq .pn{background:#fff;border:1px solid #e6e6ea}
#hfq .pn h3{margin:0;padding:22px 26px;font-size:22px;font-weight:700;border-bottom:1px solid #ececf0}
#hfq .q{border-bottom:1px solid #ececf0}#hfq .q:last-child{border-bottom:0}
#hfq summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 26px;font-size:17px;font-weight:600;line-height:1.5;cursor:pointer}
#hfq summary::-webkit-details-marker{display:none}
#hfq summary i{position:relative;flex:none;width:18px;height:18px}
#hfq summary i:before,#hfq summary i:after{content:"";position:absolute;left:0;right:0;top:8px;height:2px;background:#b39a5f;transition:transform .2s}
#hfq summary i:after{transform:rotate(90deg)}#hfq details[open] summary i:after{transform:rotate(0)}
#hfq .a{padding:0 26px 22px}#hfq .a p{margin:0;font-size:16.5px;line-height:1.85;color:#54595f;max-width:820px}
#hfq .more{text-align:center;margin-top:30px;font-size:16.5px;color:#54595f}#hfq .more a{color:#8a6d2c;font-weight:700;text-decoration:none}
@media (max-width:1024px){#hfq .g{grid-template-columns:240px minmax(0,1fr)}}
@media (max-width:767px){#hfq{padding:52px 14px}#hfq h2{font-size:30px}#hfq .dv{margin:16px auto 28px}
 #hfq .g{grid-template-columns:minmax(0,1fr);gap:14px}
 #hfq .tl{flex-direction:row;overflow-x:auto;scrollbar-width:none;background:none;border:0;gap:8px}#hfq .tl::-webkit-scrollbar{display:none}
 #hfq .tl button{flex:none;width:auto;border:1px solid #e0e0e6;padding:11px 16px;font-size:15px;white-space:nowrap}#hfq .tl button i{display:none}
 #hfq .pn h3{padding:18px 18px;font-size:19px}#hfq summary{padding:16px 18px;font-size:16px}#hfq .a{padding:0 18px 18px}#hfq .a p{font-size:15.5px}}
</style>"""
js = """<script>(function(){var r=document.getElementById("hfq");if(!r)return;var b=r.querySelectorAll(".tl button");for(var i=0;i<b.length;i++){b[i].addEventListener("click",function(){var k=this.getAttribute("data-k");for(var j=0;j<b.length;j++){var on=b[j].getAttribute("data-k")===k;b[j].setAttribute("aria-selected",on?"true":"false");var p=document.getElementById("hfq-p-"+b[j].getAttribute("data-k"));if(p)p.hidden=!on;}});}})();</script>"""
sec = css + f'<section id="hfq" aria-labelledby="hfq-h"><div class="in"><h2 id="hfq-h">שאלות ותשובות</h2><div class="dv" aria-hidden="true"></div><div class="g"><div class="tl" role="tablist" aria-label="נושאים">{tabs}</div><div class="pw">{panels}</div></div></div></section>' + js
ld = {"@context":"https://schema.org","@type":"FAQPage","inLanguage":"he-IL","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for _,_,qs in T for q,a in qs]}
ldtag = '<script type="application/ld+json" id="dabul-faq-schema">' + json.dumps(ld, ensure_ascii=False, separators=(",",":")).replace("</","<\\/") + '</script>'
assert "DBLHFQ" not in sec+ldtag
php = """/*
 * dabul: home page questions by topic, PREVIEW (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=faq on the home page.
 * Replaces the current questions section (Elementor container 32f6098) with questions sorted by topic
 * (topic list on the side, answers opening with +), and replaces the page's FAQPage block with the new questions,
 * so Google and AI engines read exactly what is shown. noindex, not cached. Built by tools/home-faq/faq.py.
 */
if (!function_exists('dabul_hfq_block')) { function dabul_hfq_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html);
	while ($pos < $len && preg_match('#<(/?)div\\\\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos);
	}
	return null;
} }
if (!function_exists('dabul_hfq_parts')) { function dabul_hfq_parts() {
	return array(<<<'DBLHFQ'
""" + sec + """
DBLHFQ, <<<'DBLHFQ'
""" + ldtag + """
DBLHFQ);
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_front_page()) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=faq') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="hfq"') !== false) return $html;
		$b = dabul_hfq_block($html, '32f6098');
		if (!$b) return $html;
		$P = dabul_hfq_parts();
		$html = substr($html, 0, $b[0]) . $P[0] . substr($html, $b[1]);
		$html = preg_replace('#<script type="application/ld\\\\+json" (?:id|class)="dabul-faq-schema">.*?</script>#s', '', $html);
		$html = str_replace('</head>', $P[1] . '</head>', $html);
		$html = str_replace('</body>', '<div style="position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#141414;color:#e7cd96;text-align:center;font:600 15px/1.4 sans-serif;padding:10px 14px;direction:rtl">תצוגה מקדימה בלבד. העמוד הרגיל באתר לא השתנה.</div></body>', $html);
		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);
	});
}, 9);
"""
open(os.path.join(os.path.dirname(__file__), '../../media/widgets/home-faq-preview-snippet.php'),'w').write(php)

# LIVE version (approved by Yakir 29.11.2026): same section for every visitor of the home page.
live = php.replace(""" * dabul: home page questions by topic, PREVIEW (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=faq on the home page.""", """ * dabul: home page questions by topic, LIVE (approved by Yakir 29.11.2026)
 * On the home page, for every visitor. To undo: deactivate this snippet (the old questions come back).""")
live = live.replace(" noindex, not cached. Built by", " Built by")
live = live.replace("""	if (strpos($q, 'dblprev=faq') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
""", "")
i = live.index("		$html = str_replace('</body>', '<div style=\"position:fixed")
j = live.index("\n", i)
live = live[:i] + live[j+1:]
live = live.replace("""		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);""", "		return $html;")
live += """// one time: clear the cached home page so every visitor gets the new questions
add_action('init', function () {
	if (get_option('dabul_hfq_purged') === '20261129a') return;
	update_option('dabul_hfq_purged', '20261129a', false);
	if (function_exists('rocket_clean_home')) rocket_clean_home();
}, 99);
"""
assert 'dblprev' not in live and 'noindex' not in live and 'תצוגה מקדימה' not in live
open(os.path.join(os.path.dirname(__file__), '../../media/widgets/home-faq-live-snippet.php'),'w').write(live)
print(sum(len(qs) for _,_,qs in T), 'questions')
