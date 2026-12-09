/* קישורי "עוד במדריך" ונתוני פירורי לחם, משותפים לכל העמודים שנבנים (מדריכי יעד, דפי נושא וכתבות).
 * מוסיפים כאן כתבה חדשה, והיא מקושרת מכל שאר העמודים בבנייה הבאה. */
const PAGES = [
  ["thailand-first-time", "תאילנד בפעם הראשונה"],
  ["best-time-to-visit-thailand", "מתי לטוס לתאילנד"],
  ["phuket-or-koh-samui", "פוקט או קוסמוי"],
  ["thailand-trip-cost", "כמה עולה טיול לתאילנד"],
  ["thailand-2-weeks", "מסלול תאילנד לשבועיים"],
  ["thailand-with-kids", "תאילנד עם ילדים"],
  ["thailand-for-couples", "תאילנד לזוגות"],
  ["where-to-stay", "איפה לישון בתאילנד"],
  ["kosher", "כשר ובתי חב״ד"],
  ["thailand-kosher-trip", "תאילנד לשומרי כשרות"],
  ["entry", "כניסה לתאילנד"],
  ["transfers", "מעברים בין היעדים"],
  ["info", "מידע שימושי"],
];

// בלוק קישורים לשאר עמודי המדריך, בלי העמוד הנוכחי
const related = (current) =>
  `<section class="g-sec" id="more-guide"><h2>עוד במדריך תאילנד</h2><p>${PAGES.filter(([s]) => s !== current)
    .map(([s, n]) => `<a href="/${s}/">${n}</a>`)
    .join(" · ")}</p></section>`;

// נתונים מובנים של פירורי לחם: מדריך תאילנד ← העמוד
const breadcrumb = (site, url, name) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "מדריך תאילנד", item: `${site}/` },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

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

module.exports = { PAGES, related, breadcrumb, heroStyle, picture };
