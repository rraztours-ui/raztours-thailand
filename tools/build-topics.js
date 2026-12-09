/* עמודי נושא קבועים (כשר, כניסה לתאילנד, מעברים, איפה לישון) כדי שגוגל יראה כל נושא כעמוד נפרד.
 * התוכן של כשר/כניסה/מעברים נלקח מהסעיפים ב־index.html, כך שעורכים במקום אחד בלבד.
 * מופעל מתוך build-pages.js. */
const fs = require("fs");
const path = require("path");

const TOPICS = [
  {
    slug: "kosher",
    section: "kosher",
    h1: "אוכל כשר ובתי חב״ד בתאילנד",
    title: "אוכל כשר ובתי חב״ד בתאילנד: מסעדות לפי יעד | RAZ TOURS",
    description: "רשימת מסעדות, מאפיות ובתי קפה כשרים בתאילנד לפי יעד: בנגקוק, פוקט, קוסמוי, קופנגן, צ׳יאנג מאי ועוד, עם קישורים לבתי חב״ד ולהרשמה לשבת.",
    tagline: "מסעדות כשרות ובתי חב״ד לפי יעד, עם מקור לכל מקום",
    image: "photos/destination-pha.jpg",
  },
  {
    slug: "entry",
    section: "entry",
    h1: "כניסה לתאילנד לישראלים",
    title: "כניסה לתאילנד לישראלים: ויזה, TDAC, מכס וכללי התנהגות | RAZ TOURS",
    description: "מה צריך כדי להיכנס לתאילנד עם דרכון ישראלי: פטור מוויזה, כרטיס ההגעה הדיגיטלי TDAC, מזומן, מכס ותרופות, וכללי התנהגות במקדשים ובביקורת הגבולות.",
    tagline: "ויזה, TDAC, מכס וכללי התנהגות, לפני הטיסה ובנחיתה",
    image: "photos/bkk.jpg",
  },
  {
    slug: "transfers",
    section: "transfers",
    h1: "מעברים בין יעדים בתאילנד",
    title: "מעברים בתאילנד: רכבות, מעבורות וטיסות פנים בין היעדים | RAZ TOURS",
    description: "איך עוברים בין היעדים בתאילנד: רכבות ונסיעות מבנגקוק, מעבורות לאיים, טיסות פנים וקונקשנים, ומעבר למדינות שכנות. זמני נסיעה לתכנון.",
    tagline: "רכבות, מעבורות, טיסות פנים ומעבר בין מדינות",
    image: "photos/destination-kbi.jpg",
  },
];

module.exports = function buildTopics(root, site, head, attr, ctx) {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const { D, AREAS, GUIDE_SLUGS } = ctx;
  const homeAnchors = /href="#(quiz|guides|dest|areas|transfers|info|entry|activities|stays|kosher|faq)"/g;
  const footer = (extra = "") =>
    `<footer class="g-foot">RAZ TOURS · סוכנות נסיעות · <a href="https://www.raztours.co.il/">www.raztours.co.il</a> · <a href="/accessibility.html">הצהרת נגישות</a> · <a href="https://www.raztours.co.il/takanon">תקנון</a> · <a href="https://www.raztours.co.il/privacy-info">מדיניות פרטיות</a><br />המידע במדריך הוא מידע כללי לתכנון, נבדק בזמן הכתיבה ועשוי להשתנות. המחיר, הזמינות והתנאים הסופיים נקבעים בהצעה שתקבלו מאיתנו ובתקנון ההזמנה.<br /><b>עוד במדריך:</b> <a href="/">מדריך תאילנד</a> · <a href="/where-to-stay/">איפה לישון</a> · <a href="/kosher/">כשר וחב״ד</a> · <a href="/entry/">כניסה לתאילנד</a> · <a href="/transfers/">מעברים</a> · <a href="/info/">מידע שימושי</a>${extra}<br />רז כהן – RAZ TOURS · עוסק מס׳ 204026389 · קריית אונו · <a href="tel:+972505192599">050-519-2599</a> · <a href="mailto:rraztours@gmail.com">rraztours@gmail.com</a></footer>`;
  const page = (t, body, toc = "") => {
    const url = `${site}/${t.slug}/`;
    const jsonld = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.title,
      description: t.description,
      image: `${site}/${t.image}`,
      inLanguage: "he",
      mainEntityOfPage: url,
      publisher: { "@type": "TravelAgency", name: "RAZ TOURS", url: "https://www.raztours.co.il/", telephone: "+972505192599" },
    };
    const html = `<!doctype html>
<html lang="he" dir="rtl">
  <head>
${head
  .replace("{{TITLE}}", attr(t.title))
  .replaceAll("{{DESCRIPTION}}", attr(t.description))
  .replaceAll("{{URL}}", url)
  .replace("{{IMAGE}}", `${site}/${t.image}`)
  .replace("{{OGTITLE}}", attr(t.title))}
    <script type="application/ld+json">${JSON.stringify(jsonld)}</script>
  </head>
  <body>
    <a class="skip-link" href="#guide">דלגו לתוכן</a>
    <header class="g-hero" style="background-image: url('/${t.image}')">
      <div class="g-top">
        <a class="g-back" href="/">→ למדריך תאילנד</a>
        <a class="phone" href="tel:+972505192599">050-519-2599</a>
      </div>
      <div class="g-hero-text">
        <span class="brand-line">RAZ TOURS · מומחים לתאילנד</span>
        <h1>${attr(t.h1)}</h1>
        <p>${attr(t.tagline)}</p>
      </div>
    </header>
    ${toc ? `<nav class="g-toc" aria-label="תוכן העמוד">${toc}</nav>` : ""}
    <main class="g-main" id="guide" tabindex="-1">${body}</main>
    <div class="g-dock" role="region" aria-label="תכנון והזמנה"><a class="btn hot" href="/#quiz">תכננו מסלול לתאילנד</a><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent("שלום RAZ TOURS! אשמח לתכנן טיול לתאילנד")}" target="_blank" rel="noopener">וואטסאפ<span class="sr-only"> (נפתח בחלון חדש)</span></a></div>
    ${footer()}
  </body>
</html>
`;
    fs.mkdirSync(path.join(root, t.slug), { recursive: true });
    fs.writeFileSync(path.join(root, t.slug, "index.html"), html);
    console.log("built", `/${t.slug}/`);
    return url;
  };

  const urls = [];
  for (const t of TOPICS) {
    const start = index.indexOf(`<section class="band" id="${t.section}"`);
    const end = index.indexOf("</section", start);
    if (start < 0 || end < 0) throw new Error("section not found: " + t.section);
    let inner = index.slice(index.indexOf(">", start) + 1, end);
    inner = inner
      .replace(/<h2>[\s\S]*?<\/h2\s*>/, "") // הכותרת עוברת ל־h1 של העמוד
      .replace(/<div id="transfer-filter"><\/div><div id="transfer-destinations"><\/div\s*>/, "")
      .replace(homeAnchors, 'href="/#$1"');
    urls.push(page(t, `<section class="g-sec topic-body">${inner}</section>`));
  }

  // איפה לישון: תקציר אזורים לכל יעד, עם קישור למדריך המלא
  const stay = {
    slug: "where-to-stay",
    h1: "איפה לישון בתאילנד",
    title: "איפה לישון בתאילנד: האזורים המומלצים בכל יעד ולמי הם מתאימים | RAZ TOURS",
    description: "איפה כדאי לישון בבנגקוק, בפוקט, בקוסמוי, בקראבי ובשאר היעדים בתאילנד: מה יש בכל אזור ולמי הוא מתאים, עם קישור למדריך המלא של כל יעד.",
    tagline: "האזורים המומלצים בכל יעד, ולמי כל אחד מתאים",
    image: "photos/hkt.jpg",
  };
  const withAreas = D.dest.filter((d) => AREAS[d.id] && GUIDE_SLUGS[d.id]);
  const toc = withAreas.map((d) => `<a href="#${GUIDE_SLUGS[d.id]}">${attr(d.name)}</a>`).join("");
  const body = withAreas
    .map((d) => {
      const a = AREAS[d.id];
      return `<section class="g-sec" id="${GUIDE_SLUGS[d.id]}"><h2>איפה לישון ב${attr(d.name)}</h2><p class="g-lead">${attr(a.intro)}</p><div class="area-grid">${a.areas
        .map((x) => `<article class="area-card"><h3>${attr(x.n)}</h3><p>${attr(x.d)}</p><p class="area-for"><b>מתאים ל:</b> ${attr(x.f)}</p></article>`)
        .join("")}</div><p><a href="/${GUIDE_SLUGS[d.id]}/#areas">למדריך המלא של ${attr(d.name)}: אזורים, מלונות ואטרקציות</a></p></section>`;
    })
    .join("");
  urls.push(page(stay, body, toc));
  return urls;
};
