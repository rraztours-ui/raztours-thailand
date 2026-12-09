/* בונה את /info/ (מידע שימושי) מהנתונים שב־js/data/info.js. מופעל מתוך build-pages.js. */
const fs = require("fs");
const path = require("path");
const info = require("../js/data/info");
const { related, breadcrumb } = require("./related");

// משתמש באותה תבנית מטא ובאותם סגנונות כמו מדריכי היעד.
module.exports = function buildInfo(root, site, head, escape) {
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
  const html = `<!doctype html><html lang="he" dir="rtl"><head>${metadata}
  <link rel="stylesheet" href="/css/info.css">
  <script type="application/ld+json">${JSON.stringify([{"@context":"https://schema.org","@type":"Article",headline:info.title,description:info.description,image:site+"/photos/hkt.jpg",inLanguage:"he",mainEntityOfPage:url,dateModified:new Date().toISOString().slice(0,10),publisher:{"@type":"TravelAgency",name:"RAZ TOURS",url:"https://www.raztours.co.il/",telephone:"+972505192599"}}, breadcrumb(site, url, "מידע שימושי לתאילנד")])}</script>
  </head><body><a class="skip-link" href="#guide">דלגו לתוכן</a>
  <header class="g-hero" style="background-image:url('/photos/hkt.jpg')"><div class="g-top"><a class="g-back" href="/#info">למידע וטיפים במדריך</a></div><div class="g-hero-text"><h1>מידע שימושי לתאילנד</h1><p>${escape(info.description)}</p><span class="credit">חוף פאטונג, פוקט · Dvanderven · CC BY-SA 3.0</span></div></header>
  <nav class="g-toc" aria-label="תוכן העמוד"><a href="#weather">מזג אוויר</a>${info.sections.map(([id,title])=>`<a href="#${id}">${escape(title)}</a>`).join("")}</nav>
  <main class="g-main" id="guide"><section class="g-sec" id="weather"><h2>מזג אוויר לפי חודש</h2><p>הדירוג הוא הערכה עונתית לתכנון. בדקו תחזית מקומית ותנאי ים לפני יציאה.</p><table class="info-weather"><thead><tr><th scope="col">חודש</th>${columns.map(name=>`<th scope="col">${name}</th>`).join("")}</tr></thead><tbody>${table}</tbody></table><p><a href="https://tmd.go.th/en/climate/summarymonthly">נתוני השירות המטאורולוגי התאילנדי</a></p></section>${sections}${related("info")}</main>
  <footer class="g-foot">RAZ TOURS · <a href="https://www.raztours.co.il/">אתר הבית</a> · <a href="/accessibility.html">הצהרת נגישות</a> · <a href="https://www.raztours.co.il/takanon">תקנון</a> · <a href="https://www.raztours.co.il/privacy-info">מדיניות פרטיות</a><br />המידע במדריך הוא מידע כללי לתכנון, נבדק בזמן הכתיבה ועשוי להשתנות. המחיר, הזמינות והתנאים הסופיים נקבעים בהצעה שתקבלו מאיתנו ובתקנון ההזמנה.<br />רז כהן – RAZ TOURS · עוסק מס׳ 204026389 · קריית אונו · <a href="tel:+972505192599">050-519-2599</a> · <a href="mailto:rraztours@gmail.com">rraztours@gmail.com</a></footer></body></html>`;
  fs.mkdirSync(path.join(root, "info"), {recursive:true});
  fs.writeFileSync(path.join(root, "info", "index.html"), html);
  return url;
};
