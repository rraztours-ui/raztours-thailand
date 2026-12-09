/* מייצר עמוד HTML קבוע לכל מדריך יעד (למשל /phuket/index.html), וגם sitemap.xml.
 * מריצים אחרי כל שינוי בקבצי הנתונים:  node tools/build-pages.js
 * לא צריך התקנות. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://thailand.raztours.co.il";
const ctx = vm.createContext({ console, encodeURIComponent, URL });
for (const f of [
  "data/destinations.js",
  "data/images.js",
  "data/activities.js",
  "data/areas.js",
  "data/guides.js",
  "data/paid.js",
  "data/attractions-en.js",
  "data/tours.js",
  "core.js",
  "guide-render.js",
]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx, { filename: f });
}
const { guideContent, GUIDE_SLUGS, GUIDES } = vm.runInContext("({ guideContent, GUIDE_SLUGS, GUIDES })", ctx);
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const { related, breadcrumb, heroStyle } = require("./related");
const head = fs.readFileSync(path.join(ROOT, "tools", "page-head.html"), "utf8");

const urls = [`${SITE}/`];
const { D: DATA, AREAS: AREA_DATA } = vm.runInContext("({ D, AREAS })", ctx);
const dot = (t) => (/[.!?]$/.test(t.trim()) ? t.trim() : t.trim() + ".");
// שאלות ותשובות לכל מדריך, מתוך הנתונים שכבר במדריך (עונות, הגעה, לילות, אזורים, כשר)
const guideFaq = (id) => {
  const g = GUIDES[id], d = DATA.dest.find((x) => x.id === id), a = AREA_DATA[id];
  const n = d.name.split(" · ")[0];
  const qa = [];
  if (g.when && g.when.length) qa.push([`מתי כדאי לנסוע ל${n}?`, g.when.map(dot).join(" ")]);
  if (g.getting && g.getting.length) qa.push([`איך מגיעים ל${n} ואיך מתניידים?`, g.getting.map(([k, v]) => dot(`${k}: ${v}`)).join(" ")]);
  qa.push([`כמה לילות מומלץ להישאר ב${n}?`, d.lo === d.hi ? `ההמלצה שלנו: ${d.lo} לילות.` : `ההמלצה שלנו: ${d.lo}–${d.hi} לילות, לפי קצב הטיול.`]);
  if (a && a.areas && a.areas.length) qa.push([`איפה כדאי לישון ב${n}?`, `${dot(a.intro)} האזורים המרכזיים: ${a.areas.map((x) => x.n).join(", ")}.`]);
  if (g.kosher) qa.push([`יש אוכל כשר ב${n}?`, dot(g.kosher)]);
  return qa;
};
for (const id of Object.keys(GUIDES)) {
  const slug = GUIDE_SLUGS[id];
  const g = guideContent(id);
  if (!slug || !g) continue;
  const url = `${SITE}/${slug}/`;
  urls.push(url);
  const faq = guideFaq(id);
  const faqHtml = `<section class="g-sec" id="faq"><h2>שאלות נפוצות על ${attr(g.name)}</h2><div class="g-list">${faq.map(([q, t]) => `<div><h3>${attr(q)}</h3><p>${attr(t)}</p></div>`).join("")}</div></section>`;
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, t]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: t } })) };
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: `${SITE}/${g.image}`,
    inLanguage: "he",
    mainEntityOfPage: url,
    dateModified: new Date().toISOString().slice(0, 10),
    about: {
      "@type": "TouristDestination",
      name: g.name,
      containedInPlace: { "@type": "Country", name: "Thailand" },
    },
    publisher: {
      "@type": "TravelAgency",
      name: "RAZ TOURS",
      url: "https://www.raztours.co.il/",
      telephone: "+972505192599",
    },
  };
  const html = `<!doctype html>
<html lang="he" dir="rtl">
  <head>
${head
  .replace("{{TITLE}}", attr(g.title))
  .replaceAll("{{DESCRIPTION}}", attr(g.description))
  .replaceAll("{{URL}}", url)
  .replace("{{IMAGE}}", `${SITE}/${g.image}`)
  .replace("{{OGTITLE}}", attr(`מדריך ${g.name} | RAZ TOURS`))}
    <script type="application/ld+json">${JSON.stringify([jsonld, breadcrumb(SITE, url, `מדריך ${g.name}`), faqLd])}</script>
  </head>
  <body>
    <a class="skip-link" href="#guide">דלגו לתוכן</a>
    <header class="g-hero" style="${heroStyle(g.image)}">
      <div class="g-top">
        <a class="g-back" href="/#guides">→ כל המדריכים</a>
        <a class="phone" href="tel:+972505192599">050-519-2599</a>
      </div>
      <div class="g-hero-text">
        <span class="brand-line">RAZ TOURS · מדריך יעד</span>
        <h1>${attr(g.name)}</h1>
        <p>${attr(g.tagline)}</p>
        <span class="credit">${attr(g.credit)}</span>
      </div>
    </header>
    <nav class="g-toc" aria-label="תוכן המדריך">${g.toc}<a href="#faq">שאלות נפוצות</a></nav>
    <main class="g-main" id="guide" tabindex="-1">${g.body}${faqHtml}${related("")}</main>
    <div class="g-dock" role="region" aria-label="תכנון והזמנה"><a class="btn hot" href="/?with=${id}#quiz">תכננו מסלול עם ${attr(g.name)}</a><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS! אשמח לתכנן טיול ל${g.name}`)}" target="_blank" rel="noopener">וואטסאפ<span class="sr-only"> (נפתח בחלון חדש)</span></a></div>
    <footer class="g-foot">RAZ TOURS · סוכנות נסיעות · <a href="https://www.raztours.co.il/">www.raztours.co.il</a><br />© ${new Date().getFullYear()} RAZ TOURS. כל הזכויות שמורות. התמונות שייכות לבעליהן ומשמשות לפי הרישיון המצוין בכל תמונה. תמונות המלונות באדיבות המלונות, דרך מערכת SKY 360. <a href="/accessibility.html">הצהרת נגישות</a> · <a href="https://www.raztours.co.il/takanon">תקנון</a> · <a href="https://www.raztours.co.il/privacy-info">מדיניות פרטיות</a><br />המידע במדריך הוא מידע כללי לתכנון, נבדק בזמן הכתיבה ועשוי להשתנות. המחיר, הזמינות והתנאים הסופיים נקבעים בהצעה שתקבלו מאיתנו ובתקנון ההזמנה.<br /><b>עוד במדריך:</b> <a href="/thailand-2-weeks/">מסלול תאילנד לשבועיים</a> · <a href="/thailand-with-kids/">תאילנד עם ילדים</a> · <a href="/thailand-for-couples/">תאילנד לזוגות</a> · <a href="/where-to-stay/">איפה לישון בתאילנד</a> · <a href="/kosher/">כשר ובתי חב״ד</a> · <a href="/entry/">כניסה לתאילנד</a> · <a href="/transfers/">מעברים בין יעדים</a> · <a href="/info/">מידע שימושי</a><br /><b>מדריכי יעדים:</b> <a href="/bangkok/">בנגקוק</a> · <a href="/phuket/">פוקט</a> · <a href="/koh-samui/">קוסמוי</a> · <a href="/krabi/">קראבי</a> · <a href="/koh-phangan/">קופנגן</a> · <a href="/koh-phi-phi/">קו פי פי</a> · <a href="/chiang-mai/">צ׳יאנג מאי</a> · <a href="/pattaya/">פטאיה</a> · <a href="/khao-lak/">קאו לאק</a> · <a href="/koh-lanta/">קו לנטה</a> · <a href="/koh-tao/">קו טאו</a> · <a href="/koh-chang/">קו צ׳אנג</a> · <a href="/chiang-rai/">צ׳יאנג ראי</a> · <a href="/hua-hin/">הואה הין</a> · <a href="/koh-larn/">קו לאן</a> · <a href="/kanchanaburi/">קנצ׳נבורי</a> · <a href="/pai/">פאי</a> · <a href="/ayutthaya/">איותאיה</a> · <a href="/khao-sok/">קאו סוק</a> · <a href="/udon-thani/">אודון תאני · איסן</a> · <a href="/ubon-ratchathani/">אובון רצ׳תאני · איסן</a><br />רז כהן – RAZ TOURS · עוסק מס׳ 204026389 · קריית אונו · <a href="tel:+972505192599">050-519-2599</a> · <a href="mailto:rraztours@gmail.com">rraztours@gmail.com</a></footer>
  </body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  const a11y = (h) => h.replace(/(<a\b[^>]*target="_blank"[^>]*>)([\s\S]*?)<\/a>/g, (m, o, t) => t.includes("sr-only") ? m : `${o}${t}<span class="sr-only"> (נפתח בחלון חדש)</span></a>`);
  fs.writeFileSync(path.join(ROOT, slug, "index.html"), a11y(html));
  console.log("built", `/${slug}/`);
}
urls.push(require("./build-info")(ROOT, SITE, head, attr));
urls.push(...require("./build-topics")(ROOT, SITE, head, attr, vm.runInContext("({ D, AREAS, GUIDE_SLUGS, GUIDES, TOURS, IMG })", ctx)));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`,
);
console.log("sitemap:", urls.length, "urls");
