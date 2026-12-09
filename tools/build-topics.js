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
    `<footer class="g-foot">RAZ TOURS · סוכנות נסיעות · <a href="https://www.raztours.co.il/">www.raztours.co.il</a> · <a href="/accessibility.html">הצהרת נגישות</a> · <a href="https://www.raztours.co.il/takanon">תקנון</a> · <a href="https://www.raztours.co.il/privacy-info">מדיניות פרטיות</a><br />המידע במדריך הוא מידע כללי לתכנון, נבדק בזמן הכתיבה ועשוי להשתנות. המחיר, הזמינות והתנאים הסופיים נקבעים בהצעה שתקבלו מאיתנו ובתקנון ההזמנה.<br /><b>עוד במדריך:</b> <a href="/">מדריך תאילנד</a> · <a href="/thailand-with-kids/">תאילנד עם ילדים</a> · <a href="/where-to-stay/">איפה לישון</a> · <a href="/kosher/">כשר וחב״ד</a> · <a href="/entry/">כניסה לתאילנד</a> · <a href="/transfers/">מעברים</a> · <a href="/info/">מידע שימושי</a>${extra}<br />רז כהן – RAZ TOURS · עוסק מס׳ 204026389 · קריית אונו · <a href="tel:+972505192599">050-519-2599</a> · <a href="mailto:rraztours@gmail.com">rraztours@gmail.com</a></footer>`;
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

  // כתבה: תאילנד עם ילדים. נבנית מהנתונים שכבר במדריכים (פרק המשפחות, האזורים והאטרקציות), כך שהיא מתעדכנת איתם.
  const { GUIDES, TOURS } = ctx;
  const kids = {
    slug: "thailand-with-kids",
    h1: "תאילנד עם ילדים",
    title: "תאילנד עם ילדים: לאן לנסוע, איפה לישון ומה לעשות | RAZ TOURS",
    description: "מדריך לטיול משפחתי בתאילנד: היעדים שמתאימים לילדים, האזורים הנוחים למשפחות בכל יעד, אטרקציות לילדים, מתי לטוס וטיפים לתכנון.",
    tagline: "היעדים, האזורים והאטרקציות שמתאימים למשפחות, ומתי כדאי לטוס",
    image: "photos/hkt.jpg",
  };
  const kidIds = ["bkk", "hkt", "sam", "kbi", "cmi", "lak", "pha", "phi", "pty"].filter((id) => GUIDES[id] && GUIDE_SLUGS[id]);
  const byId = Object.fromEntries(D.dest.map((d) => [d.id, d]));
  const isFam = (t) => /משפח/.test(t || "");
  const kidsToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#when">מתי לטוס</a><a href="#tips">טיפים</a>` + kidIds.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(byId[id].name)}</a>`).join("");
  const destBlocks = kidIds
    .map((id) => {
      const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id];
      const areas = ((AREAS[id] || {}).areas || []).filter((a) => isFam(a.f));
      const tours = (TOURS[id] || []).filter((x) => (x[3] || []).includes("family")).map((x) => x[0]);
      return `<section class="g-sec" id="${slug}"><h2>${attr(d.name)} עם ילדים</h2><p class="g-lead">${attr(d.sum)}</p>
${g.families && g.families.length ? `<h3>מה עושים עם ילדים</h3><div class="g-list">${g.families.map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div>` : ""}
${areas.length ? `<h3>איפה לישון עם ילדים</h3><div class="area-grid">${areas.map((a) => `<article class="area-card"><h3>${attr(a.n)}</h3><p>${attr(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${attr(a.f)}</p></article>`).join("")}</div>` : ""}
${tours.length ? `<p><b>אטרקציות למשפחות שאפשר להזמין דרכנו:</b> ${tours.map(attr).join(" · ")}</p>` : ""}
<p><a href="/${slug}/">למדריך המלא של ${attr(d.name)}</a></p></section>`;
    })
    .join("");
  const S = D.seasons;
  const kidsBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>לטיול ראשון מומלצים 10–14 ימים: כמה ימים בבנגקוק, ואחר כך הצפון או האיים.</li>
<li>בוחרים את צד החוף לפי העונה: חוף אנדמן (פוקט, קראבי, קאו לאק) או איי המפרץ (קוסמוי, קופנגן).</li>
<li>האזור שבו ישנים חשוב לא פחות מהמלון. בכל יעד יש אזורים רגועים שמתאימים למשפחות.</li>
<li>שומרי כשרות ימצאו <a href="/kosher/">מסעדות כשרות ובתי חב״ד</a> ביעדים המרכזיים.</li>
</ul></section>
<section class="g-sec" id="where"><h2>לאן נוסעים עם ילדים</h2><p class="g-lead">אלה היעדים המרכזיים שמתאימים למשפחות. לכל אחד פירוט בהמשך העמוד: מה עושים, איפה ישנים ואילו אטרקציות אפשר להזמין.</p><div class="g-list">${kidIds.map((id) => `<div><h4><a href="#${GUIDE_SLUGS[id]}">${attr(byId[id].name)}</a></h4><p>${attr(byId[id].sum)}</p></div>`).join("")}</div></section>
<section class="g-sec" id="when"><h2>מתי לטוס לתאילנד עם ילדים</h2><p class="g-lead">העונה משתנה בין שני צידי החוף, ולכן היעד תלוי בחופשה שבה אתם טסים.</p><div class="g-list">
<div><h4>חוף אנדמן: פוקט, קראבי, קו פי פי, קאו לאק</h4><p>העונה הנוחה: ${attr(S.and[0])}. ${attr(S.and[1])}.</p></div>
<div><h4>איי המפרץ: קוסמוי, קופנגן, קו טאו</h4><p>${attr(S.gulf[0])}. ${attr(S.gulf[1])}</p></div>
<div><h4>בנגקוק והסביבה</h4><p>${attr(S.center[0])}. ${attr(S.center[1])}.</p></div>
<div><h4>צפון תאילנד: צ׳יאנג מאי</h4><p>${attr(S.north[0])}. ${attr(S.north[1])}</p></div>
</div><p>בפועל: בפסח נוחים שני צידי החוף. בחופש הגדול עדיף לבדוק את איי המפרץ, כי בצד האנדמן הים גלי יותר. בחנוכה העונה הנוחה היא בצד האנדמן. לפני שסוגרים כדאי לבדוק תחזית עדכנית.</p><p><a href="/info/#weather">טבלת מזג האוויר לפי חודש</a></p></section>
<section class="g-sec" id="tips"><h2>טיפים לתכנון טיול משפחתי</h2><ul>
<li>בדקו מראש אם חדר משפחתי באמת מכיל את כל ההרכב, או אם נדרשים שני חדרים.</li>
<li>ביום שיט בררו על משך ההפלגה, צל בסירה ואפודי הצלה במידות ילדים.</li>
<li>בשייט לוקחים קרם הגנה, כובע, כדור נגד בחילה ושקית אטומה לטלפון.</li>
<li>בעונת הגשמים שוחים רק ליד דגל ירוק ובאזור שיש בו מציל.</li>
<li>במקלט פילים מומלץ לבחור מקום אתי שלא מציע רכיבה.</li>
<li>לפני הטיסה עברו על <a href="/entry/">דרישות הכניסה לתאילנד</a> ועל <a href="/transfers/">המעברים בין היעדים</a>.</li>
</ul><p>רוצים שנבנה לכם מסלול לפי גילי הילדים והתאריכים? <a href="/#quiz">ענו על 7 שאלות קצרות</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${destBlocks}`;
  urls.push(page(kids, kidsBody, kidsToc));
  return urls;
};
