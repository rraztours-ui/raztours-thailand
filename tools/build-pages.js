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
const { related, breadcrumb, heroStyle, footer, AGENCY } = require("./related");
// כל קבצי העיצוב של העמודים הנבנים מאוחדים לקובץ אחד (css/pages.css), כדי שהדפדפן יטען קובץ אחד במקום שישה.
// עורכים את הקבצים המקוריים ב־css/, וה־build מאחד אותם מחדש. הגרסה (?v=) נקבעת לפי התוכן.
const BUNDLE = ["fonts", "guide", "premium", "destination", "vivid", "info", "callback"];
const bundleCss = BUNDLE.map((n) => fs.readFileSync(path.join(ROOT, "css", `${n}.css`), "utf8"))
  .join("\n")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s*\n\s*/g, "\n")
  .replace(/\n+/g, "\n");
fs.writeFileSync(path.join(ROOT, "css", "pages.css"), bundleCss);
const bundleVer = require("crypto").createHash("md5").update(bundleCss).digest("hex").slice(0, 10);
// עמוד השגיאה (404.html) והצהרת הנגישות נכתבים ביד ומשתמש באותו קובץ CSS מאוחד: מעדכנים בו את הגרסה בכל בנייה.
{
  for (const f of ["404.html", "accessibility.html"]) {
    const fp = path.join(ROOT, f);
    fs.writeFileSync(fp, fs.readFileSync(fp, "utf8").replace(/\/css\/pages\.css\?v=\w+/, `/css/pages.css?v=${bundleVer}`));
  }
}
// כל הקוד של העמוד הראשי מאוחד לקובץ אחד (js/home.bundle.js), כדי שהדפדפן יטען קובץ אחד במקום 23.
// עורכים את הקבצים המקוריים ב־js/, וה־build מאחד אותם מחדש לפי הסדר שכאן ומעדכן את הגרסה ב־index.html.
const HOME_JS = [
  "data/destinations.js",
  "data/images.js",
  "data/activities.js",
  "data/areas.js",
  "data/guides.js",
  "data/paid.js",
  "data/attractions-en.js",
  "data/tours.js",
  "data/route-map.js",
  "core.js",
  "callback.js",
  "guide-render.js",
  "quiz.js",
  "picks.js",
  "plan.js",
  "destinations.js",
  "guides.js",
  "route-card.js",
  "areas.js",
  "guide-links.js",
  "main.js",
  "navigation.js",
  "hero-logo.js",
  "effects.js",
];
// כיווץ קל: מסירים הערות בלוק והזחות בתחילת שורה (בלי לגעת בתוכן השורות), כדי שהקובץ ייטען וינותח מהר יותר במובייל
const lite = (src) => src.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*$/gm, "").split("\n").map((l) => l.trimStart()).filter((l) => l).join("\n");
// עמוד הבית לא מציג את תוכן המדריכים המלא (הוא בעמודי היעד), ולכן במקום js/data/guides.js כולו נכנסת ל־bundle גרסה רזה:
// רק מה שהקוד של עמוד הבית קורא – קיום מדריך לכל יעד, תיאורי האטרקציות בתשלום ותמונות כרטיסי האטרקציות.
const slimGuides = vm.runInContext(
  `(() => {
    const G = {}, P = {};
    for (const d of D.dest) {
      const id = d.id;
      if (GUIDES[id]) {
        const pairs = Object.values(GUIDES[id]).flat().filter((x) => Array.isArray(x));
        G[id] = TOURS[id] ? {} : { p: (PAID[id] || []).map((t) => pairs.find((x) => x[0] === t)).filter(Boolean).map((x) => [x[0], x[1]]) };
      }
      const rows = TOURS[id] || (PAID[id] || []).map((t) => [t]);
      const shots = Object.assign({}, ...Object.values(GUIDE_PHOTOS[id] || {}));
      const keep = {};
      for (const [title, , , , photoPath] of rows) if (!photoPath && shots[title]) keep[title] = shots[title];
      if (Object.keys(keep).length) P[id] = { t: keep };
    }
    return "const GUIDES = " + JSON.stringify(G) + ";" + String.fromCharCode(10) + "const GUIDE_PHOTOS = " + JSON.stringify(P) + ";";
  })()`,
  ctx,
);
const homeJs = HOME_JS.map((f) => `${f === "data/guides.js" ? slimGuides : lite(fs.readFileSync(path.join(ROOT, "js", f), "utf8").trim())}\n`).join(";\n");
fs.writeFileSync(path.join(ROOT, "js", "home.bundle.js"), homeJs);
const homeVer = require("crypto").createHash("md5").update(homeJs).digest("hex").slice(0, 10);
const indexFile = path.join(ROOT, "index.html");
// לשונית "חדשות" בעמוד הראשי: הידיעות האחרונות מתוך tools/news.js. העמוד המלא נבנה ב־build-topics.js
const HOME_NEWS = 4;
const newsCard = require("./news-card");
const { IMG: NEWS_IMG } = vm.runInContext("({ IMG })", ctx);
const homeNews = require("./news")
  .slice(0, HOME_NEWS)
  .map((n) => newsCard(n, attr, NEWS_IMG, GUIDE_SLUGS))
  .join("\n");
fs.writeFileSync(
  indexFile,
  fs
    .readFileSync(indexFile, "utf8")
    .replace(/\/js\/home\.bundle\.js\?v=\w+/, `/js/home.bundle.js?v=${homeVer}`)
    // כל קובץ CSS בעמוד הראשי מקבל גרסה לפי התוכן שלו, כדי שדפדפנים לא יציגו עיצוב ישן אחרי שינוי
    .replace(/(href="\/?css\/)([\w-]+)\.css\?v=\w+/g, (m, pre, name) => `${pre}${name}.css?v=${require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, "css", `${name}.css`))).digest("hex").slice(0, 10)}`)
    .replace(/<!--news:start-->[\s\S]*?<!--news:end-->/, () => `<!--news:start-->\n${homeNews}\n<!--news:end-->`),
);
const head = fs
  .readFileSync(path.join(ROOT, "tools", "page-head.html"), "utf8")
  .replace(/(\s*<link rel="stylesheet" href="\/css\/(?:fonts|guide|premium|destination|vivid)\.css[^"]*" \/>)+/, `\n    <link rel="stylesheet" href="/css/pages.css?v=${bundleVer}" />`)
  // קובצי ה־JS של העמודים מקבלים גרסה לפי התוכן, כדי ששינוי בקוד יגיע מיד לכל הגולשים
  .replace(/src="\/js\/([\w-]+)\.js\?v=\w+"/g, (m, name) => `src="/js/${name}.js?v=${require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, "js", `${name}.js`))).digest("hex").slice(0, 10)}"`);
// המפה המאוירת (thailand-map.html) נכתבת ביד: גם בה הגרסה של map.css נקבעת לפי התוכן
{
  const fm = path.join(ROOT, "thailand-map.html");
  const mapVer = require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, "css", "map.css"))).digest("hex").slice(0, 10);
  const mapJsVer = require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, "js", "map.js"))).digest("hex").slice(0, 10);
  fs.writeFileSync(fm, fs.readFileSync(fm, "utf8").replace(/css\/map\.css\?v=\w+/, `css/map.css?v=${mapVer}`).replace(/js\/map\.js\?v=\w+/, `js/map.js?v=${mapJsVer}`));
}

const urls = [`${SITE}/`];
const { D: DATA, AREAS: AREA_DATA } = vm.runInContext("({ D, AREAS })", ctx);
// מדריכי היעד לפי הסדר שבנתונים, לקישורים בפוטר
const GUIDE_LIST = DATA.dest.filter((d) => GUIDES[d.id] && GUIDE_SLUGS[d.id]).map((d) => [GUIDE_SLUGS[d.id], d.name]);
const dot = (t) => (/[.!?]$/.test(t.trim()) ? t.trim() : t.trim() + ".");
// שאלות ותשובות לכל מדריך, מתוך הנתונים שכבר במדריך (עונות, הגעה, לילות, אזורים, כשר)
const guideFaq = (id) => {
  const g = GUIDES[id], d = DATA.dest.find((x) => x.id === id), a = AREA_DATA[id];
  const n = d.name.split(" · ")[0];
  const qa = [];
  if (g.when && g.when.length) qa.push([`מתי כדאי לנסוע ל${n}?`, g.when.map(dot).join(" ")]);
  if (g.getting && g.getting.length) qa.push([`איך מגיעים ל${n} ואיך מתניידים?`, g.getting.map(([k, v]) => dot(`${k}: ${v}`)).join(" ")]);
  if (d.hi > 0) qa.push([`כמה לילות מומלץ להישאר ב${n}?`, d.lo === d.hi ? `ההמלצה שלנו: ${d.lo} לילות.` : `ההמלצה שלנו: ${d.lo}–${d.hi} לילות, לפי קצב הטיול.`]);
  if (a && a.areas && a.areas.length) qa.push([`איפה כדאי לישון ב${n}?`, `${dot(a.intro)} האזורים המרכזיים: ${a.areas.map((x) => x.n).join(", ")}.`]);
  const names = (arr) => (arr || []).map(([k]) => k).slice(0, 6).join(", ");
  if (g.mustSee && g.mustSee.length) qa.push([`מה חובה לראות ב${n}?`, `${names(g.mustSee)}. הפירוט בפרק "מה חובה לראות" במדריך.`]);
  const destNames = new Set(DATA.dest.map((o) => o.name.split(" · ")[0]));
  const trips = (g.dayTrips || []).filter(([k]) => !destNames.has(k)); // בלי פריטים שהם בעצם "ליעד שכן"
  if (trips.length) qa.push([`אילו טיולי יום אפשר לעשות מ${n}?`, `${names(trips)}.`]);
  if (g.families && g.families.length) qa.push([`מה עושים ב${n} עם ילדים?`, `${names(g.families)}.`]);
  // יעד שמופיע כטיול יום במדריך של יעד אחר: "אפשר להגיע ל־X בטיול יום?"
  // רק יעדים שבאמת מגיעים אליהם בטיול יום מבסיס קבוע (ולא פריט "חזרה ליעד השכן")
  const DAY_FROM = { ayu: ["bkk"], kan: ["bkk"], sok: ["lak"], kol: ["pty"], cri: ["cmi"] };
  const from = (DAY_FROM[id] || []).map((o) => DATA.dest.find((x) => x.id === o)).filter((o) => o && GUIDES[o.id] && (GUIDES[o.id].dayTrips || []).some(([k]) => k.includes(n)));
  if (from.length) {
    const det = from.map((o) => { const t = GUIDES[o.id].dayTrips.find(([k]) => k.includes(n)); return `מ${o.name.split(" · ")[0]}: ${t[1]}`; });
    qa.push([`אפשר להגיע ל${n} בטיול יום?`, `כן. ${det.map(dot).join(" ")}`]);
  }
  const rest = (g.food || []).filter((t) => /מסעד/.test(t) && /[A-Za-z]/.test(t));
  if (rest.length) qa.push([`אילו מסעדות מומלצות ב${n}?`, rest.map((t) => dot(t.replace(/^⭐\s*/, ""))).join(" ")]);
  if (g.shop && g.shop.length) qa.push([`איפה עושים קניות ב${n}?`, g.shop.map(dot).join(" ")]);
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
  const faqHtml = `<section class="g-sec" id="faq"><h2>שאלות נפוצות על ${attr(g.name.split(" · ")[0])}</h2><div class="g-list">${faq.map(([q, t]) => `<div><h3>${attr(q)}</h3><p>${attr(t)}</p></div>`).join("")}</div></section>`;
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, t]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: t } })) };
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: `${SITE}/${g.image}`,
    inLanguage: "he",
    mainEntityOfPage: url,
    dateModified: new Date().toISOString(),
    author: AGENCY,
    about: {
      "@type": "TouristDestination",
      name: g.name,
      containedInPlace: { "@type": "Country", name: "Thailand" },
    },
    publisher: AGENCY,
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
  <noscript><style>.g-fold > .g-sec > *{display:revert !important}</style></noscript>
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
    <aside class="g-plan" aria-label="תכנון מסלול"><p><b>רוצים את ${attr(g.name)} בטיול שלכם?</b> בונים מסלול בכמה קליקים ומקבלים הצעה מותאמת: לילות, מעברים ומלונות.</p><a class="btn hot" href="/?with=${id}#quiz">בנו מסלול ל${attr(g.name.split(" · ")[0])}</a><button type="button" class="btn call-me" data-callback="plan">חזרו אליי</button></aside>
    <nav class="g-toc" aria-label="תוכן המדריך">${g.toc}<a href="#faq">שאלות נפוצות</a></nav>
    <main class="g-main g-fold" id="guide" tabindex="-1">${g.body}${faqHtml}${related("")}</main>
    <div class="g-dock" role="region" aria-label="תכנון והזמנה"><a class="btn hot" href="/?with=${id}#quiz">בנו מסלול</a><button type="button" class="btn call-me" data-callback="dock">חזרו אליי</button><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS! אשמח לתכנן טיול ל${g.name}`)}" target="_blank" rel="noopener" aria-label="וואטסאפ (נפתח בחלון חדש)"></a></div>
    ${footer(GUIDE_LIST)}
  </body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  const a11y = (h) => h.replace(/(<a\b[^>]*target="_blank"[^>]*>)([\s\S]*?)<\/a>/g, (m, o, t) => t.includes("sr-only") ? m : `${o}${t}<span class="sr-only"> (נפתח בחלון חדש)</span></a>`);
  fs.writeFileSync(path.join(ROOT, slug, "index.html"), a11y(html));
  console.log("built", `/${slug}/`);
}
urls.push(require("./build-info")(ROOT, SITE, head, attr, GUIDE_LIST));
urls.push(...require("./build-topics")(ROOT, SITE, head, attr, vm.runInContext("({ D, AREAS, GUIDE_SLUGS, GUIDES, TOURS, IMG, areaPhoto })", ctx), GUIDE_LIST));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`,
);
// טעינה מוקדמת של תמונת הפתיחה בכל עמוד שנבנה, כדי שהדפדפן לא יחכה לקובץ העיצוב כדי לגלות אותה
for (const u of urls) {
  const file = path.join(ROOT, u.replace(SITE, "").replace(/^\//, ""), "index.html");
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('rel="preload" as="image"')) continue;
  const m = html.match(/--hero: url\('([^']+)'\);(?: --hero-m: url\('([^']+)'\);)?/);
  if (!m) continue;
  const links = m[2]
    ? `<link rel="preload" as="image" href="${m[2]}" media="(max-width: 760px)" fetchpriority="high" />\n    <link rel="preload" as="image" href="${m[1]}" media="(min-width: 761px)" fetchpriority="high" />`
    : `<link rel="preload" as="image" href="${m[1]}" fetchpriority="high" />`;
  fs.writeFileSync(file, html.replace("</head>", `    ${links}\n  </head>`));
}
console.log("sitemap:", urls.length, "urls");
