/* קישורי "עוד במדריך" ונתוני פירורי לחם, משותפים לכל העמודים שנבנים (מדריכי יעד, דפי נושא וכתבות).
 * מוסיפים כאן כתבה חדשה, והיא מקושרת מכל שאר העמודים בבנייה הבאה. */
const PAGES = [
  ["thailand-first-time", "תאילנד בפעם הראשונה"],
  ["what-to-pack-for-thailand", "מה לארוז לתאילנד"],
  ["getting-around-thailand", "תחבורה בתאילנד"],
  ["thailand-1-week", "תאילנד לשבוע"],
  ["thailand-10-days", "מסלול תאילנד ל־10 ימים"],
  ["bangkok-or-chiang-mai", "בנגקוק או צ׳יאנג מאי"],
  ["thailand-islands", "האיים בתאילנד: איזה אי לבחור"],
  ["andaman-coast", "חוף אנדמן: יעדים ומסלול"],
  ["gulf-islands", "איי המפרץ: קוסמוי, קופנגן וקו טאו"],
  ["northern-thailand", "צפון תאילנד"],
  ["eastern-thailand", "החוף המזרחי: פטאיה, קו סמט, קו צ׳אנג"],
  ["day-trips-from-bangkok", "טיולי יום מבנגקוק"],
  ["money-in-thailand", "כסף בתאילנד"],
  ["internet-and-sim-in-thailand", "אינטרנט וסים בתאילנד"],
  ["thailand-customs-and-etiquette", "מנהגים ונימוסים בתאילנד"],
  ["things-to-do-in-thailand", "אטרקציות בתאילנד"],
  ["day-trips-in-thailand", "טיולי יום בתאילנד"],
  ["how-many-days-in-thailand", "כמה ימים בכל יעד"],
  ["thailand-comparisons", "איזה יעד לבחור: כל ההשוואות"],
  ["snorkeling-and-diving-in-thailand", "שנורקלינג וצלילה בתאילנד"],
  ["beaches-in-thailand", "החופים היפים בתאילנד"],
  ["markets-in-thailand", "שווקים ושווקי לילה"],
  ["sunsets-and-viewpoints-in-thailand", "שקיעות ותצפיות"],
  ["thailand-itineraries", "כל המסלולים לפי אורך הטיול"],
  ["thailand-travel-tips", "טיפים לתאילנד"],
  ["nightlife-in-thailand", "temples-in-thailand", "nature-in-thailand", "חיי לילה בתאילנד"],
  ["flights-to-thailand", "טיסות לתאילנד"],
  ["thailand-faq", "שאלות נפוצות על תאילנד"],
  ["food-in-thailand", "אוכל בתאילנד"],
  ["shopping-in-thailand", "שופינג בתאילנד"],
  ["koh-phi-phi-or-krabi", "קו פי פי או קראבי"],
  ["pattaya-or-hua-hin", "פטאיה או הואה הין"],
  ["koh-lanta-or-koh-phi-phi", "קו לנטה או קו פי פי"],
  ["koh-samet-or-koh-chang", "קו סמט או קו צ׳אנג"],
  ["chiang-mai-or-chiang-rai", "צ׳יאנג מאי או צ׳יאנג ראי"],
  ["koh-tao-or-koh-phangan", "קו טאו או קופנגן"],
  ["khao-lak-or-phuket", "קאו לאק או פוקט"],
  ["koh-lipe-or-koh-lanta", "קו ליפה או קו לנטה"],
  ["koh-kood-or-koh-chang", "קו קוד או קו צ׳אנג"],
  ["hua-hin-or-koh-samet", "הואה הין או קו סמט"],
  ["krabi-or-koh-lanta", "קראבי או קו לנטה"],
  ["koh-samui-or-koh-tao", "קוסמוי או קו טאו"],
  ["phuket-or-koh-phi-phi", "פוקט או קו פי פי"],
  ["chiang-mai-or-pai", "צ׳יאנג מאי או פאי"],
  ["ayutthaya-or-kanchanaburi", "איותאיה או קנצ׳נבורי"],
  ["khao-sok-or-khao-lak", "קאו סוק או קאו לאק"],
  ["koh-yao-noi-or-koh-lanta", "קו יאו נוי או קו לנטה"],
  ["koh-samui-or-krabi", "קוסמוי או קראבי"],
  ["pai-or-chiang-rai", "פאי או צ׳יאנג ראי"],
  ["best-time-to-visit-thailand", "מתי לטוס לתאילנד"],
  ["thailand-passover", "תאילנד בפסח"],
  ["thailand-summer-vacation", "תאילנד בחופש הגדול"],
  ["thailand-sukkot", "תאילנד בסוכות"],
  ["thailand-hanukkah", "תאילנד בחנוכה"],
  ["phuket-or-koh-samui", "פוקט או קוסמוי"],
  ["krabi-or-phuket", "קראבי או פוקט"],
  ["koh-phangan-or-koh-samui", "קופנגן או קוסמוי"],
  ["thailand-trip-cost", "כמה עולה טיול לתאילנד"],
  ["thailand-2-weeks", "מסלול תאילנד לשבועיים"],
  ["thailand-3-weeks", "מסלול תאילנד ל־3 שבועות"],
  ["thailand-with-kids", "תאילנד עם ילדים"],
  ["thailand-for-couples", "תאילנד לזוגות"],
  ["where-to-stay", "איפה לישון בתאילנד"],
  ["kosher", "כשר ובתי חב״ד"],
  ["thailand-kosher-trip", "תאילנד לשומרי כשרות"],
  ["entry", "כניסה לתאילנד"],
  ["transfers", "מעברים בין היעדים"],
  ["info", "מידע שימושי"],
];

// בלוק קישורים לשאר עמודי המדריך, בלי העמוד הנוכחי. מקובץ לפי נושא, כדי שבטלפון הוא יהיה קצר ונוח:
// שתי הקבוצות הראשונות פתוחות, והשאר נפתחות בלחיצה (הקישורים נשארים בעמוד גם כשהקבוצה מקופלת).
const MORE_HUBS = ["thailand-islands", "andaman-coast", "gulf-islands", "northern-thailand", "eastern-thailand", "day-trips-from-bangkok"];
const MORE_PLAN = ["thailand-first-time", "thailand-itineraries", "thailand-1-week", "thailand-10-days", "thailand-2-weeks", "thailand-3-weeks", "where-to-stay", "thailand-with-kids", "thailand-for-couples", "thailand-trip-cost", "how-many-days-in-thailand", "thailand-comparisons"];
const MORE_WHEN = ["best-time-to-visit-thailand", "thailand-passover", "thailand-summer-vacation", "thailand-sukkot", "thailand-hanukkah"];
const MORE_DO = ["things-to-do-in-thailand", "day-trips-in-thailand", "nightlife-in-thailand", "food-in-thailand", "shopping-in-thailand", "thailand-travel-tips", "thailand-customs-and-etiquette", "snorkeling-and-diving-in-thailand", "beaches-in-thailand", "markets-in-thailand", "sunsets-and-viewpoints-in-thailand"];
const moreGroup = (slug) => (MORE_HUBS.includes(slug) ? 0 : MORE_PLAN.includes(slug) ? 1 : slug.includes("-or-") ? 2 : MORE_WHEN.includes(slug) ? 3 : MORE_DO.includes(slug) ? 5 : 4);
const MORE_TITLES = ["מדריכי אזור", "מתכננים טיול", "איזה יעד לבחור", "מתי לטוס וחגים", "מידע מעשי", "מה עושים בתאילנד"];
const related = (current) =>
  `<section class="g-sec" id="more-guide"><h2>עוד במדריך תאילנד</h2>${MORE_TITLES.map((title, g) => {
    const links = PAGES.filter(([s]) => s !== current && moreGroup(s) === g);
    return links.length ? `<details class="more-group"${g < 2 ? " open" : ""}><summary>${title} <span class="more-n">(${links.length})</span></summary><p>${links.map(([s, n]) => `<a href="/${s}/">${n}</a>`).join(" · ")}</p></details>` : "";
  }).join("")}</section>`;

// נתונים מובנים של פירורי לחם: מדריך תאילנד ← העמוד
const breadcrumb = (site, url, name) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "מדריך תאילנד", item: `${site}/` },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

// הפוטר של כל העמודים שנבנים. guides: רשימת [כתובת, שם] של מדריכי היעד
const footer = (guides = []) =>
  `<footer class="g-foot">RAZ TOURS · סוכנות נסיעות · <a href="https://www.raztours.co.il/">www.raztours.co.il</a> · <a href="/accessibility.html">הצהרת נגישות</a> · <a href="https://www.raztours.co.il/takanon">תקנון</a> · <a href="https://www.raztours.co.il/privacy-info">מדיניות פרטיות</a><br />© ${new Date().getFullYear()} RAZ TOURS. כל הזכויות שמורות. התמונות שייכות לבעליהן ומשמשות לפי הרישיון המצוין בכל תמונה. תמונות המלונות באדיבות המלונות, דרך מערכת SKY 360.<br />המידע במדריך הוא מידע כללי לתכנון, נבדק בזמן הכתיבה ועשוי להשתנות. המחיר, הזמינות והתנאים הסופיים נקבעים בהצעה שתקבלו מאיתנו ובתקנון ההזמנה.<br /><a href="/">לעמוד הראשי של מדריך תאילנד</a>${
    guides.length ? `<details class="foot-guides"><summary>מדריכי יעדים (${guides.length})</summary><p>${guides.map(([s, n]) => `<a href="/${s}/">${n}</a>`).join(" · ")}</p></details>` : ""
  }<br />רז כהן – RAZ TOURS · עוסק מס׳ 204026389 · קריית אונו · <a href="tel:+972505192599">050-519-2599</a> · <a href="mailto:rraztours@gmail.com">rraztours@gmail.com</a></footer>`;

const fs = require("fs");
const path = require("path");
const ROOT_DIR = path.join(__dirname, "..");
const mobile = (img) => {
  const m = img.replace(/\.jpg$/, "-m.jpg");
  return m !== img && fs.existsSync(path.join(ROOT_DIR, m)) ? m : "";
};
// תמונת פתיחה: גרסה מלאה למסך רחב וגרסה קלה לטלפון, אם קיימת
const heroStyle = (img) => `--hero: url('/${img}');${mobile(img) ? ` --hero-m: url('/${mobile(img)}');` : ""}`;
// תמונת יעד בתוך כתבה, עם גרסה קלה לטלפון
const picture = (img, alt) =>
  img ? `<picture>${mobile(img) ? `<source media="(max-width: 760px)" srcset="/${mobile(img)}">` : ""}<img class="art-img" src="/${img}" alt="${String(alt).replace(/"/g, "&quot;")}" loading="lazy"></picture>` : "";

// נגישות: כותרת לא מדלגת על רמה (למשל h4 ישר אחרי h1 הופכת ל־h2). העיצוב נשאר, כי ה־CSS מבוסס על מחלקות והקשר.
const fixHeadings = (html) => {
  let last = 0;
  const open = [];
  return html.replace(/<(\/?)h([1-6])\b/g, (m, close, n) => {
    n = +n;
    if (close) return `</h${open.pop() || n}`;
    const level = last && n > last + 1 ? last + 1 : n;
    open.push(level);
    last = level;
    return `<h${level}`;
  });
};

// פרטי הסוכנות לנתונים המובנים (גוגל). כתובת ברמת עיר בלבד.
const AGENCY = { "@type": "TravelAgency", name: "RAZ TOURS", url: "https://www.raztours.co.il/", telephone: "+972505192599", image: "https://thailand.raztours.co.il/photos/logo.jpg", address: { "@type": "PostalAddress", addressLocality: "קריית אונו", addressCountry: "IL" } };

module.exports = { AGENCY, PAGES, moreGroup, MORE_TITLES, related, footer, fixHeadings, breadcrumb, heroStyle, picture };
