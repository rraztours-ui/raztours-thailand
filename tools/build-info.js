/* בונה את /info/ (מידע שימושי) מהנתונים שב־js/data/info.js. מופעל מתוך build-pages.js. */
const fs = require("fs");
const path = require("path");
const info = require("../js/data/info");
const { related, breadcrumb, footer, heroStyle, AGENCY } = require("./related");

// משתמש באותה תבנית מטא ובאותם סגנונות כמו מדריכי היעד.
module.exports = function buildInfo(root, site, head, escape, guideList) {
  const url = site + "/info/";
  const metadata = head.replace("{{TITLE}}", escape(info.title))
    .replaceAll("{{DESCRIPTION}}", escape(info.description))
    .replaceAll("{{URL}}", url)
    .replace("{{IMAGE}}", site + "/photos/hkt.jpg")
    .replace("{{OGTITLE}}", escape(info.title));
  const labels = ["מאוד מומלץ", "טוב", "גשום"];
  const columns = ["צפון", "אנדמן: פוקט וקראבי", "המפרץ: קוסמוי"];
  const table = info.months.map((month, i) => `<tr><th scope="row">${month}</th>${info.weather[i].map(value => `<td>${labels[value]}</td>`).join("")}</tr>`).join("");
  const sections = info.sections.map(([id, title, paragraphs, links = []]) =>
    `<section class="g-sec" id="${id}"><h2>${escape(title)}</h2>${paragraphs.map(p => `<p>${escape(p)}</p>`).join("")}${links.map(([name, href]) => `<p><a href="${escape(href)}">${escape(name)}</a></p>`).join("")}</section>`).join("");
  // שאלות נפוצות, מבוססות על התוכן שבעמוד בלבד
  const faq = [
    ["איזה מטבע משתמשים בתאילנד?", "בתאילנד משלמים בבאט. כדאי להחזיק גם מזומן לשווקים ולעסקים קטנים, ולהשוות את עמלת הכספומט והמרת המטבע לפני שמאשרים משיכה."],
    ["מה מספרי החירום בתאילנד?", "משטרת התיירות: 1155. משטרה בחירום: 191. חירום רפואי: 1669. כדאי לשמור אותם בנייד כבר בתחילת הטיול."],
    ["איך מסתדרים עם אינטרנט בתאילנד?", "בודקים אם המכשיר תומך ב־eSIM ואם חבילת הגלישה מכסה את כל ימי הטיול. לרישום סים תיירים של AIS צריך להביא דרכון."],
    ["המעבורות בין האיים כלולות בחבילה?", "לא. את המעבורות בין האיים מזמינים במקום, למשל דרך המלון, בשעה שנוחה לכם. השעות וההפלגות משתנות לפי מזג האוויר."],
    ["צריך ביטוח נסיעות לתאילנד?", "מומלץ לרכוש ביטוח נסיעות לפני היציאה, ולבדוק שהכיסוי מתאים לפעילויות שאתם מתכננים, כולל שיט או צלילה לפי הצורך."],
    ["נותנים טיפ בתאילנד?", "אם רוצים להשאיר טיפ, בודקים קודם אם דמי שירות כבר מופיעים בחשבון."],
  ];
  const faqHtml = `<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${faq.map(([q, a]) => `<div><h3>${escape(q)}</h3><p>${escape(a)}</p></div>`).join("")}</div></section>`;
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const html = `<!doctype html><html lang="he" dir="rtl"><head>${metadata}
  <link rel="stylesheet" href="/css/info.css?v=202612100900">
  <script type="application/ld+json">${JSON.stringify([{"@context":"https://schema.org","@type":"Article",headline:info.title,description:info.description,image:site+"/photos/hkt.jpg",inLanguage:"he",mainEntityOfPage:url,dateModified:new Date().toISOString(),author:AGENCY,publisher:AGENCY}, breadcrumb(site, url, "מידע שימושי לתאילנד"), faqLd])}</script>
  </head><body><a class="skip-link" href="#guide">דלגו לתוכן</a>
  <header class="g-hero" style="${heroStyle("photos/hkt.jpg")}"><div class="g-top"><a class="g-back" href="/#info">למידע וטיפים במדריך</a></div><div class="g-hero-text"><h1>מידע שימושי לתאילנד</h1><p>${escape(info.description)}</p><span class="credit">חוף פאטונג, פוקט · Dvanderven · CC BY-SA 3.0</span></div></header>
  <nav class="g-toc" aria-label="תוכן העמוד"><a href="#weather">מזג אוויר</a>${info.sections.map(([id,title])=>`<a href="#${id}">${escape(title)}</a>`).join("")}<a href="#faq">שאלות נפוצות</a></nav>
  <main class="g-main" id="guide"><section class="g-sec" id="weather"><h2>מזג אוויר לפי חודש</h2><p>הדירוג הוא הערכה עונתית לתכנון. בדקו תחזית מקומית ותנאי ים לפני יציאה.</p><table class="info-weather"><thead><tr><th scope="col">חודש</th>${columns.map(name=>`<th scope="col">${name}</th>`).join("")}</tr></thead><tbody>${table}</tbody></table><p><a href="https://tmd.go.th/en/climate/summarymonthly">נתוני השירות המטאורולוגי התאילנדי</a></p></section>${sections}${faqHtml}${related("info")}</main>
  ${footer(guideList)}</body></html>`;
  fs.mkdirSync(path.join(root, "info"), {recursive:true});
  fs.writeFileSync(path.join(root, "info", "index.html"), html);
  return url;
};
