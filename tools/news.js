/* חדשות תאילנד למטיילים: ידיעות קצרות ומאומתות, מהחדשה לישנה.
 * כל ידיעה: תאריך (YYYY-MM-DD), תגית, כותרת, טקסט (טקסט רגיל), מקור [שם, קישור], וקישורים למדריכים באתר [טקסט, נתיב].
 * בלי מחירים ובלי קישורי הזמנה. ידיעה שכבר לא רלוונטית מורידים. */
/* מחזור כמו DVR: ידיעה שעברו עליה יותר מ־NEWS_DAYS ימים יורדת מהאתר בבנייה הבאה,
 * ובעדכון היומי מוחקים אותה גם מהקובץ. */
const NEWS_DAYS = 30;
const cutoff = new Date(Date.now() - NEWS_DAYS * 864e5).toISOString().slice(0, 10);
const ITEMS = [
  {
    date: "2026-12-12",
    tag: "אירועים",
    title: "פסטיבל Tomorrowland נערך לראשונה בתאילנד, בפטאיה",
    text: "פסטיבל המוזיקה האלקטרונית הבלגי Tomorrowland נערך לראשונה באסיה במתכונת מלאה: שלושה ימים, 11 עד 13 בדצמבר, ב־Wisdom Valley שבפטאיה.",
    source: ["רשות התיירות של תאילנד (TAT)", "https://www.tatnews.org/2026/12/thailand-makes-history-with-the-debut-of-tomorrowland-thailand-2026/"],
    links: [["מדריך פטאיה", "/pattaya/"]],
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
  {
    date: "2026-11-15",
    tag: "טיסות",
    title: "ארקיע מפסיקה את הטיסות לפוקט מינואר 2027",
    text: "לפי הדיווח, ארקיע תבטל את הטיסות לפוקט החל מינואר 2027, בעקבות הנחיה של גורמי הביטחון בישראל. הטיסות עד סוף דצמבר אמורות לצאת כמתוכנן, ונוסעים עם כרטיסים יקבלו הודעה אישית על חלופות. הקו של ארקיע לבנגקוק לא נכלל בהודעה.",
    source: ["Ynet News", "https://www.ynetnews.com/travel/article/rjex9tdazl"],
    links: [["איך מגיעים לפוקט", "/phuket/#getting"]],
  },
];

module.exports = ITEMS.filter((n) => n.date >= cutoff).sort((a, b) => b.date.localeCompare(a.date));
module.exports.NEWS_DAYS = NEWS_DAYS;
