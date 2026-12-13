/* חדשות תאילנד למטיילים: ידיעות קצרות ומאומתות, מהחדשה לישנה.
 * כל ידיעה: תאריך (YYYY-MM-DD), תגית, כותרת, טקסט (טקסט רגיל), מקור [שם, קישור], וקישורים למדריכים באתר [טקסט, נתיב].
 * בלי מחירים ובלי קישורי הזמנה. ידיעה שכבר לא רלוונטית מורידים. */
/* מחזור כמו DVR: ידיעה שעברו עליה יותר מ־NEWS_DAYS ימים יורדת מהאתר בבנייה הבאה,
 * ובעדכון היומי מוחקים אותה גם מהקובץ. */
const NEWS_DAYS = 14;
const cutoff = new Date(Date.now() - NEWS_DAYS * 864e5).toISOString().slice(0, 10);
const ITEMS = [
  {
    date: "2026-12-11",
    tag: "אירועים",
    title: "ספירה לאחור לשנה החדשה על נהר צ׳או פראיה בבנגקוק",
    text: "בין 27 ל־31 בדצמבר מתקיים בריבר פארק של ICONSIAM אירוע Amazing Thailand Countdown 2027: חמישה ערבים של הופעות עם יותר מ־200 אמנים, ובליל השנה החדשה מופע זיקוקים לאורך 1,400 מטר על הנהר. הכניסה חופשית, אבל צריך להוציא מראש כרטיס עמידה דרך האפליקציה של ICONSIAM, והמקומות מוגבלים. מי שנמצא בבנגקוק בסוף דצמבר, כדאי לסגור את זה מוקדם.",
    source: ["Time Out Bangkok", "https://www.timeout.com/bangkok/things-to-do/watch-a-1-400-metre-fireworks-display-stretch-across-the-chao-phraya-for-free"],
    links: [["מדריך בנגקוק", "/bangkok/"]],
  },
  {
    date: "2026-12-12",
    tag: "אירועים",
    title: "פסטיבל Tomorrowland נערך לראשונה בתאילנד, בפטאיה",
    text: "פסטיבל המוזיקה האלקטרונית הבלגי Tomorrowland נערך לראשונה באסיה במתכונת מלאה: שלושה ימים, 11 עד 13 בדצמבר, ב־Wisdom Valley שבפטאיה.",
    source: ["רשות התיירות של תאילנד (TAT)", "https://www.tatnews.org/2026/12/thailand-makes-history-with-the-debut-of-tomorrowland-thailand-2026/"],
    links: [["מדריך פטאיה", "/pattaya/"]],
  },
  {
    date: "2026-12-08",
    tag: "אירועים",
    title: "דצמבר בבנגקוק: הקניונים מתקשטים לחג המולד",
    text: "גם מי שלא חוגג ייהנה מהקישוטים. ב־centralWorld יש עולם של דיסני ופיקסאר עם שלג מלאכותי בערבים, עד 3 בינואר. ב־ICONSIAM עומד על שפת הנהר עץ ענק בגובה יותר מ־21 מטר, עם מופע אורות בכל ערב עד 25 בדצמבר. כדאי לזכור ש־25 בדצמבר הוא יום עבודה רגיל בתאילנד, כך שהכול פתוח כרגיל.",
    source: ["רשות התיירות של תאילנד (TAT)", "https://www.tatnews.org/2026/12/christmas-in-thailand-is-where-december-wears-a-different-magic/"],
    links: [["מדריך בנגקוק", "/bangkok/"]],
  },
  {
    date: "2026-12-02",
    tag: "תרבות",
    title: "הלבוש הלאומי התאילנדי נכנס לרשימת המורשת של אונסק״ו",
    text: "אונסק״ו הוסיף את ״צ׳וט תאי״, הלבוש הלאומי של תאילנד והאומנות שמאחוריו, לרשימת המורשת התרבותית הבלתי מוחשית של האנושות. ההחלטה התקבלה ב־2 בדצמבר 2026.",
    source: ["רשות התיירות של תאילנד (TAT)", "https://www.tatnews.org/2026/12/thailand-celebrates-unesco-inscription-of-chud-thai-as-intangible-cultural-heritage/"],
    links: [["מדריך בנגקוק", "/bangkok/"]],
  },
  {
    date: "2026-12-08",
    tag: "טיסות",
    title: "אל על מגדילה את מספר הטיסות לתאילנד ברבעון הראשון של 2027",
    text: "ברבעון הראשון של 2027 אל על צפויה להפעיל עד 18 סבבים שבועיים לתאילנד: עד 14 לבנגקוק ו־3 עד 4 לפוקט. זה בדיוק בעונה היבשה בחוף אנדמן, הזמן הנוח לפוקט, לקראבי ולקו פי פי.",
    source: ["PassportNews", "https://passportnews.co.il/article/213274"],
    links: [["מדריך פוקט", "/phuket/"], ["מדריך בנגקוק", "/bangkok/"]],
  },
];

module.exports = ITEMS.filter((n) => n.date >= cutoff).sort((a, b) => b.date.localeCompare(a.date));
module.exports.NEWS_DAYS = NEWS_DAYS;
