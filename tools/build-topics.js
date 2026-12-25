/* עמודי נושא קבועים (כשר, כניסה לתאילנד, מעברים, איפה לישון) וכתבות (מתי לטוס, פוקט או קוסמוי ועוד),
 * כדי שגוגל יראה כל נושא כעמוד נפרד. כל כתבה היא בלוק אחד בקובץ שמסתיים ב־urls.push(page(...)).
 * התוכן של כשר/כניסה/מעברים נלקח מהסעיפים ב־index.html, כך שעורכים במקום אחד בלבד.
 * מופעל מתוך build-pages.js. */
const fs = require("fs");
const path = require("path");
const info = require("../js/data/info");
const { related, breadcrumb, heroStyle, picture, footer, fixHeadings, AGENCY, PAGES, moreGroup, MORE_TITLES } = require("./related");
const topicFaq = require("./topic-faq");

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

module.exports = function buildTopics(root, site, head, attr, ctx, guideList) {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const { D, AREAS, GUIDE_SLUGS, IMG, areaPhoto } = ctx;
  const homeAnchors = /href="#(quiz|guides|dest|areas|transfers|info|entry|activities|stays|kosher|faq)"/g;
  const FAQ = topicFaq({ D, AREAS, S: D.seasons, byId: Object.fromEntries(D.dest.map((d) => [d.id, d])) });
  // שמות היעדים לפי מזהה, לנתונים המובנים של רשימות (ItemList) בכתבות הגג
  const byIdList = Object.fromEntries(D.dest.map((d) => [d.id, d.name.split(" · ")[0]]));
  const EXTRA_FAQ = [];
  const page = (t, body, toc = "") => {
    const url = `${site}/${t.slug}/`;
    const faq = FAQ[t.slug];
    if (t.faqSchema && !faq) EXTRA_FAQ.push([t.slug, t.h1.split(":")[0], t.faqSchema]);
    // t.fold = { ids, open: [ids] }: סעיפי היעדים בכתבה הופכים למתקפלים (נוח במובייל), והפתוחים הם אלה שב-open.
    if (t.fold) {
      // טבלת ההשוואה של מדריכי האזור: במובייל שם היעד והלילות בשורה אחת, ושאר הפרטים מתחת (css: .hub-table).
      body = body.replace('class="info-weather vs-table"', 'class="info-weather vs-table hub-table"').split('<td data-label="כמה לילות">').join('<td class="t-n" data-label="כמה לילות">');
      t.fold.ids.forEach((id) => {
        const fs = GUIDE_SLUGS[id], fd = byId[id];
        const head = `<section class="g-sec" id="${fs}"><h2>`;
        const a = body.indexOf(head);
        if (a < 0) return;
        const hEnd = body.indexOf("</h2>", a), b = body.indexOf("</section>", a);
        const top = fd.hi ? `${fd.lo}–${fd.hi} לילות` : "טיול יום";
        body = body.slice(0, a) + `<details class="g-sec month-fold stay-fold" id="${fs}"${(t.fold.open || []).includes(id) ? " open" : ""}><summary><h2>` + body.slice(a + head.length, hEnd) + `</h2><span class="month-top">${top}</span></summary>` + body.slice(hEnd + 5, b) + "</details>" + body.slice(b + 10);
      });
    }
    // עמודי החגים מקשרים לעמודי החודשים שבהם הם חלים.
    const holMonths = { "thailand-passover": [3, 4], "thailand-summer-vacation": [7, 8], "thailand-sukkot": [9, 10], "thailand-hanukkah": [12, 1] }[t.slug];
    if (holMonths) body += `<section class="g-sec" id="by-month"><h2>מזג האוויר לפי חודש</h2><nav class="guide-articles" aria-label="תאילנד לפי חודש">${holMonths.map((x) => `<a href="/${MONTH_SLUGS[x - 1]}/">תאילנד ב${info.months[x - 1]}</a>`).join("")}<a href="/best-time-to-visit-thailand/">כל החודשים</a></nav></section>`;
    if (faq) {
      body += `<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${faq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
      if (toc) toc += `<a href="#faq">שאלות נפוצות</a>`;
    }
    const jsonld = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.title,
      description: t.description,
      image: `${site}/${t.image}`,
      inLanguage: "he",
      mainEntityOfPage: url,
      dateModified: new Date().toISOString(),
      author: AGENCY,
      publisher: AGENCY,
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
    <script type="application/ld+json">${JSON.stringify([jsonld, breadcrumb(site, url, t.h1)].concat(t.list ? [{ "@context": "https://schema.org", "@type": "ItemList", name: t.h1, itemListElement: t.list.map((id, i) => ({ "@type": "ListItem", position: i + 1, name: byIdList[id], url: `${site}/${GUIDE_SLUGS[id]}/` })) }] : []).concat(faq || t.faqSchema ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: (faq || t.faqSchema).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []))}</script>
  </head>
  <body>
    <a class="skip-link" href="#guide">דלגו לתוכן</a>
    <header class="g-hero" style="${heroStyle(t.image)}">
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
    ${t.plan ? `<aside class="g-plan" aria-label="תכנון מסלול"><p><b>${attr(t.plan)}</b> בונים מסלול בכמה קליקים ומקבלים הצעה מותאמת: לילות, מעברים ומלונות.</p><a class="btn hot" href="/#quiz">בנו מסלול לתאילנד</a><button type="button" class="btn call-me" data-callback="plan">חזרו אליי</button></aside>` : ""}
    ${toc ? `<nav class="g-toc" aria-label="תוכן העמוד">${toc}</nav>` : ""}
    <main class="g-main" id="guide" tabindex="-1">${body}${related(t.slug)}</main>
    <div class="g-dock" role="region" aria-label="תכנון והזמנה"><a class="btn hot" href="/#quiz">בנו מסלול</a><button type="button" class="btn call-me" data-callback="dock">חזרו אליי</button><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent("שלום RAZ TOURS! אשמח לתכנן טיול לתאילנד")}" target="_blank" rel="noopener" aria-label="וואטסאפ (נפתח בחלון חדש)"></a></div>
    ${footer(guideList)}
  </body>
</html>
`;
    fs.mkdirSync(path.join(root, t.slug), { recursive: true });
    fs.writeFileSync(path.join(root, t.slug, "index.html"), fixHeadings(html));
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
      .replace(/<h2>([\s\S]*?)<\/h2\s*>/, '<h2 class="sr-only">$1</h2>') // הכותרת מוצגת כ־h1 של העמוד, ונשארת מוסתרת לקוראי מסך כדי לשמור על סדר הכותרות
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
    plan: "בוחרים איפה לישון? נבנה לכם את כל המסלול.",
  };
  const withAreas = D.dest.filter((d) => AREAS[d.id] && GUIDE_SLUGS[d.id]);
  const toc = withAreas.map((d) => `<a href="#${GUIDE_SLUGS[d.id]}">${attr(d.name)}</a>`).join("");
  const body = withAreas
    .map((d, i) => {
      const a = AREAS[d.id];
      // כל יעד מתקפל (details), כדי שהעמוד יהיה קצר בטלפון. ארבעת היעדים הראשונים פתוחים, ו־js/page.js פותח את היעד שבקישור (#slug).
      return `<details class="g-sec month-fold stay-fold" id="${GUIDE_SLUGS[d.id]}"${i < 4 ? " open" : ""}><summary><h2>איפה לישון ב${attr(d.name.split(" · ")[0])}</h2><span class="month-top">${a.areas.length} אזורים</span></summary><p class="g-lead">${attr(a.intro)}</p><div class="area-grid">${a.areas
        .map((x) => `<article class="area-card">${areaPhoto(x, d.name.split(" · ")[0])}<h3>${attr(x.n)}</h3><p>${attr(x.d)}</p><p class="area-for"><b>מתאים ל:</b> ${attr(x.f)}</p></article>`)
        .join("")}</div><p><a href="/${GUIDE_SLUGS[d.id]}/#areas">למדריך המלא של ${attr(d.name)}: אזורים, מלונות ואטרקציות</a></p></details>`;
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
  const kidIds = ["bkk", "hkt", "sam", "kbi", "cmi", "lak", "pha", "phi", "pty", "hua"].filter((id) => GUIDES[id] && GUIDE_SLUGS[id]);
  const byId = Object.fromEntries(D.dest.map((d) => [d.id, d]));
  const isFam = (t) => /משפח/.test(t || "");
  const kidsToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#when">מתי לטוס</a><a href="#tips">טיפים</a>` + kidIds.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(byId[id].name)}</a>`).join("");
  const destBlocks = kidIds
    .map((id, i) => {
      const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id];
      const areas = ((AREAS[id] || {}).areas || []).filter((a) => isFam(a.f));
      const tours = (TOURS[id] || []).filter((x) => (x[3] || []).includes("family")).map((x) => x[0]);
      // כל יעד מתקפל (details), כדי שהעמוד יהיה קצר בטלפון. שלושת הראשונים פתוחים, ו־js/page.js פותח את היעד שבקישור.
      return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>${attr(d.name)} עם ילדים</h2><span class="month-top">${(g.families || []).length ? `${g.families.length} רעיונות` : ""}</span></summary>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p>
${g.families && g.families.length ? `<h3>מה עושים עם ילדים</h3><div class="g-list">${g.families.map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div>` : ""}
${areas.length ? `<h3>איפה לישון עם ילדים</h3><div class="area-grid">${areas.map((a) => `<article class="area-card"><h3>${attr(a.n)}</h3><p>${attr(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${attr(a.f)}</p></article>`).join("")}</div>` : ""}
${tours.length ? `<p><b>אטרקציות למשפחות שאפשר להזמין דרכנו:</b> ${tours.map(attr).join(" · ")}</p>` : ""}
<p><a href="/${slug}/">למדריך המלא של ${attr(d.name)}</a></p></details>`;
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
<li>בעונת הגשמים שוחים רק באזור שיש בו מציל, ולא כשמונף דגל אדום.</li>
<li>במקלט פילים מומלץ לבחור מקום אתי שלא מציע רכיבה.</li>
<li>לפני הטיסה עברו על <a href="/entry/">דרישות הכניסה לתאילנד</a> ועל <a href="/transfers/">המעברים בין היעדים</a>.</li>
</ul><p>רוצים שנבנה לכם מסלול לפי גילי הילדים והתאריכים? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${destBlocks}`;
  urls.push(page(kids, kidsBody, kidsToc));

  // כתבה: תאילנד לזוגות. אותה שיטה: פרק הזוגות, האזורים והאטרקציות מתוך נתוני המדריכים.
  const couples = {
    slug: "thailand-for-couples",
    h1: "תאילנד לזוגות",
    title: "תאילנד לזוגות ולירח דבש: לאן לנסוע, איפה לישון ומה לעשות | RAZ TOURS",
    description: "מדריך לחופשה זוגית ולירח דבש בתאילנד: היעדים המתאימים לזוגות, האזורים השקטים והרומנטיים בכל יעד, חוויות לזוגות ומתי כדאי לטוס.",
    tagline: "היעדים, האזורים והחוויות שמתאימים לחופשה זוגית",
    image: "photos/destination-sam.jpg",
  };
  const isCouple = (t) => /זוג/.test(t || "");
  const cIds = ["hkt", "sam", "kbi", "pha", "phi", "lan", "lak", "cmi", "bkk"].filter((id) => GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].couples || []).length);
  const cToc = `<a href="#short">בקצרה</a><a href="#when">מתי לטוס</a>` + cIds.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(byId[id].name)}</a>`).join("");
  const cBlocks = cIds
    .map((id, i) => {
      const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id];
      const areas = ((AREAS[id] || {}).areas || []).filter((a) => isCouple(a.f));
      const tours = (TOURS[id] || []).filter((x) => (x[3] || []).includes("couples")).map((x) => x[0]);
      // כל יעד מתקפל (details). שלושת הראשונים פתוחים, ו־js/page.js פותח את היעד שבקישור.
      return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>${attr(d.name)} לזוגות</h2><span class="month-top">${g.couples.length} חוויות</span></summary>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p>
<h3>חוויות לזוגות</h3><div class="g-list">${g.couples.map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div>
${areas.length ? `<h3>איפה לישון</h3><div class="area-grid">${areas.map((a) => `<article class="area-card"><h3>${attr(a.n)}</h3><p>${attr(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${attr(a.f)}</p></article>`).join("")}</div>` : ""}
${tours.length ? `<p><b>חוויות לזוגות שאפשר להזמין דרכנו:</b> ${tours.map(attr).join(" · ")}</p>` : ""}
<p><a href="/${slug}/">למדריך המלא של ${attr(d.name)}</a></p></details>`;
    })
    .join("");
  const seasonsBlock = `<div class="g-list">
<div><h4>חוף אנדמן: פוקט, קראבי, קו פי פי, קו לנטה, קאו לאק</h4><p>העונה הנוחה: ${attr(S.and[0])}. ${attr(S.and[1])}.</p></div>
<div><h4>איי המפרץ: קוסמוי, קופנגן, קו טאו</h4><p>${attr(S.gulf[0])}. ${attr(S.gulf[1])}</p></div>
<div><h4>בנגקוק והסביבה</h4><p>${attr(S.center[0])}. ${attr(S.center[1])}.</p></div>
<div><h4>צפון תאילנד: צ׳יאנג מאי</h4><p>${attr(S.north[0])}. ${attr(S.north[1])}</p></div>
</div><p><a href="/info/#weather">טבלת מזג האוויר לפי חודש</a></p>`;
  const cBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>לטיול ראשון מומלצים 10–14 ימים: כמה ימים בבנגקוק, ואחר כך הצפון או האיים.</li>
<li>בוחרים את צד החוף לפי העונה: חוף אנדמן או איי המפרץ.</li>
<li>בכל יעד יש אזורים שקטים שמתאימים לזוגות, ואזורים ערניים יותר. הפירוט בהמשך העמוד.</li>
<li>השייטים מתמלאים בעונה, וכדאי להזמין יום או יומיים מראש.</li>
</ul><p>רוצים מסלול זוגי לפי התאריכים והתקציב שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
<section class="g-sec" id="when"><h2>מתי לטוס</h2><p class="g-lead">העונה משתנה בין שני צידי החוף.</p>${seasonsBlock}</section>
${cBlocks}`;
  urls.push(page(couples, cBody, cToc));

  // כתבה: מסלול תאילנד שבועיים. המסלולים וחלוקת הלילות מגיעים מאותם נתונים שהשאלון משתמש בהם (D.routes, lo/hi, D.conn).
  const two = {
    slug: "thailand-2-weeks",
    h1: "מסלול תאילנד לשבועיים",
    title: "מסלול תאילנד לשבועיים: 4 מסלולים מומלצים עם חלוקת לילות | RAZ TOURS",
    description: "ארבעה מסלולים ל־14 לילות בתאילנד: חוף אנדמן, איי המפרץ ושילובים עם בנגקוק. לכל מסלול חלוקת לילות, מעברים בין היעדים, העונה המתאימה ורעיונות לכל יום.",
    tagline: "4 מסלולים ל־14 לילות, עם חלוקת לילות, מעברים ועונה מתאימה",
    image: "photos/destination-kbi.jpg",
  };
  const NIGHTS = 14;
  const allocate = (ids, total) => {
    const st = ids.map((id) => ({ id, n: byId[id].lo }));
    let left = total - st.reduce((t, x) => t + x.n, 0);
    while (left > 0) {
      const open = st.filter((x) => x.n < byId[x.id].hi && x.id !== "bkk");
      const tgt = open.length ? open.sort((a, b) => a.n - b.n)[0] : st.filter((x) => x.n < byId[x.id].hi)[0];
      if (!tgt) return null; // אי אפשר למלא 14 לילות בלי לחרוג מהטווח המומלץ
      tgt.n++;
      left--;
    }
    return left === 0 ? st : null;
  };
  const conn = (a, b) => D.conn[`${a}-${b}`] || D.conn[`${b}-${a}`] || (a === "bkk" ? D.conn[b] : b === "bkk" ? D.conn[a] : "") || "";
  const wanted = [["bkk", "hkt", "phi", "kbi"], ["bkk", "kbi", "lan"], ["bkk", "sam", "pha"], ["bkk", "sam", "pha", "tao"]];
  const routes = wanted
    .map((ids) => {
      const r = D.routes.find(([x]) => x.join() === ids.join());
      const st = r && allocate(ids, NIGHTS);
      return r && st ? { ids, txt: r[1], st } : null;
    })
    .filter(Boolean);
  const names = (ids) => ids.map((id) => byId[id].name).join(" ← ");
  const tBlocks = routes
    .map((r, i) => {
      const reg = byId[r.ids[1]].reg;
      let night = 1;
      const stops = r.st
        .map((x, k) => {
          const d = byId[x.id], g = GUIDES[x.id] || {};
          const from = night, to = night + x.n - 1;
          night += x.n;
          const how = k === 0 ? "טיסה מישראל לבנגקוק" : conn(r.ids[k - 1], x.id);
          const nextNames = r.ids.slice(k + 1).map((o) => ((byId[o] || {}).name || "").split(" · ")[0]).filter(Boolean); // לא להציע שייט ליעד שהמסלול ממילא ממשיך אליו
          const ideas = (g.itinerary || []).filter(([, t]) => !nextNames.some((nm) => t.includes(nm.replace(/^קו /, "")) && /שייט/.test(t))).slice(0, Math.min(3, x.n)).map(([, t]) => `<li>${attr(t)}</li>`).join("");
          return `<div><h4>${attr(d.name)} · ${x.n} לילות (לילות ${from}–${to})</h4>${how ? `<p><b>איך מגיעים:</b> ${attr(how)}</p>` : ""}${ideas ? `<ul>${ideas}</ul>` : ""}<p><a href="/${GUIDE_SLUGS[x.id]}/">למדריך ${attr(d.name)}</a></p></div>`;
        })
        .join("");
      return `<section class="g-sec" id="route-${i + 1}"><h2>מסלול ${i + 1}: ${attr(names(r.ids))}</h2><p class="g-lead">${attr(r.txt)}</p><p><b>העונה המתאימה (${attr(D.regions[reg])}):</b> ${attr(S[reg][0])}. ${attr(S[reg][1])}${/[.]$/.test(S[reg][1]) ? "" : "."}</p><div class="g-list">${stops}</div></section>`;
    })
    .join("");
  const tToc = `<a href="#short">בקצרה</a>` + routes.map((r, i) => `<a href="#route-${i + 1}">מסלול ${i + 1}</a>`).join("") + `<a href="#north">ומה עם הצפון?</a>`;
  const tBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>לטיול ראשון מומלצים 10–14 ימים: כמה ימים בבנגקוק, ואחר כך הצפון או האיים.</li>
<li>בשבועיים עדיף לבחור צד אחד של החוף ולא לקפוץ בין שניהם. הצד נקבע לפי העונה.</li>
<li>כל המסלולים כאן הם ל־${NIGHTS} לילות ומתחילים בבנגקוק. חלוקת הלילות היא המלצה, ואפשר לשנות אותה.</li>
<li>מעבורות בין האיים מזמינים במקום, בשעה שנוחה לכם.</li>
<li>קחו בחשבון את הדרך חזרה מהיעד האחרון לטיסה הביתה. את הטיסות נתאים לכם לפי המסלול.</li>
<li>יש לכם זמן אחר? ראו <a href="/thailand-1-week/">תאילנד לשבוע</a>, <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-3-weeks/">מסלול ל־3 שבועות</a>, שמשלב גם את הצפון.</li>
</ul><div class="g-list">${routes.map((r, i) => `<div><h4><a href="#route-${i + 1}">מסלול ${i + 1}: ${attr(names(r.ids))}</a></h4><p>${attr(r.txt)}</p></div>`).join("")}</div></section>
${tBlocks}
<section class="g-sec" id="north"><h2>ומה עם צפון תאילנד?</h2><p>בשבועיים וחצי ומעלה אפשר לשלב גם צפון וגם איים בקצב נוח. בשבועיים בדיוק, מי שרוצה את הצפון יכול לשלב את <a href="/chiang-mai/">צ׳יאנג מאי</a> (מומלץ ${byId.cmi.lo}–${byId.cmi.hi} לילות, ${attr(D.conn.cmi)}) עם יעד חוף אחד במקום שניים.</p><p>רוצים מסלול שמותאם לתאריכים, להרכב ולתקציב שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  urls.push(page(two, tBody, tToc));
  // כתבה: מתי לטוס לתאילנד. נבנית מטבלת מזג האוויר שבעמוד המידע (js/data/info.js) ומתיאורי העונות (D.seasons).
  const when = {
    slug: "best-time-to-visit-thailand",
    h1: "מתי לטוס לתאילנד",
    title: "מתי הכי כדאי לטוס לתאילנד: מזג האוויר לפי חודש ולפי אזור | RAZ TOURS",
    description: "מתי כדאי לטוס לתאילנד: דירוג עונתי לכל חודש בצפון, בחוף אנדמן ובאיי המפרץ, מה מתאים בפסח, בחופש הגדול, בסוכות ובחנוכה, וקישור למדריך של כל יעד.",
    tagline: "דירוג עונתי לכל חודש ולכל אזור, ולאן נוסעים בכל חג",
    image: "photos/phi.jpg",
  };
  const W_LABELS = ["מאוד מומלץ", "טוב", "גשום"];
  const MONTH_SLUGS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"].map((m) => `thailand-in-${m}`);
  const W_REGIONS = [["north", "צפון תאילנד"], ["and", "חוף אנדמן"], ["gulf", "איי המפרץ"]];
  const regLinks = (reg) => D.dest.filter((d) => d.reg === reg && GUIDE_SLUGS[d.id]).map((d) => `<a href="/${GUIDE_SLUGS[d.id]}/">${attr(d.name)}</a>`).join(" · ");
  const monthBlocks = info.months
    .map((m, i) => {
      const w = info.weather[i], best = Math.min(...w);
      const top = W_REGIONS.filter((_, k) => w[k] === best).map(([, n]) => n).join(" ו");
      // כל חודש מתקפל (details), כדי שהעמוד יהיה קצר בטלפון. js/page.js פותח את החודש שבקישור (#month-N) ואת החודש הנוכחי.
      return `<details class="g-sec month-fold" id="month-${i + 1}"><summary><h2>תאילנד ב${m}</h2><span class="month-top">${best === 2 ? "עונה גשומה בכל האזורים" : `מומלץ: ${top}`}</span></summary><p class="g-lead">${best === 2 ? "בכל האזורים זו העונה הגשומה. אפשר לטייל, ובוחרים יעד ופעילויות בהתאם לתחזית." : `הדירוג הגבוה בחודש הזה: ${top} (${W_LABELS[best]}).`}</p><div class="g-list">${W_REGIONS.map(([reg, n], k) => `<div><h4>${n}: ${W_LABELS[w[k]]}</h4><p class="reg-links">${regLinks(reg)}</p></div>`).join("")}</div><p><a href="/${MONTH_SLUGS[i]}/">המדריך המלא: תאילנד ב${m}</a></p></details>`;
    })
    .join("");
  const HOLIDAYS = [["פסח", [3, 4], "/thailand-passover/"], ["החופש הגדול", [7, 8], "/thailand-summer-vacation/"], ["סוכות", [9, 10], "/thailand-sukkot/"], ["חנוכה", [12], "/thailand-hanukkah/"]];
  const holidayBlocks = HOLIDAYS.map(([n, ms, link]) => `<div><h4>${n} (${ms.map((x) => info.months[x - 1]).join("–")})</h4>${link ? `<p><a href="${link}">המדריך המלא: תאילנד ב${n.replace(/^ה/, "")}</a></p>` : ""}${ms.map((x) => `<p><a href="#month-${x}">${info.months[x - 1]}</a>: ${W_REGIONS.map(([, r], k) => `${r} ${W_LABELS[info.weather[x - 1][k]]}`).join(" · ")}</p>`).join("")}</div>`).join("");
  const wTable = `<table class="info-weather"><thead><tr><th scope="col">חודש</th>${W_REGIONS.map(([, n]) => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody>${info.months.map((m, i) => `<tr><th scope="row"><a href="#month-${i + 1}">${m}</a></th>${info.weather[i].map((v) => `<td>${W_LABELS[v]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const wToc = `<a href="#short">בקצרה</a><a href="#table">טבלה לפי חודש</a><a href="#holidays">לפי חגים</a>` + info.months.map((m, i) => `<a href="#month-${i + 1}">${m}</a>`).join("");
  const wBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בתאילנד העונה משתנה בין האזורים, ולכן כמעט בכל חודש יש אזור שמתאים לטיול.</li>
<li>בוחרים את צד החוף לפי העונה: חוף אנדמן (פוקט, קראבי, קאו לאק) או איי המפרץ (קוסמוי, קופנגן, קו טאו).</li>
<li>הדירוג כאן הוא הערכה עונתית לתכנון. לפני שסוגרים תאריכים בודקים תחזית עדכנית.</li>
</ul><p class="g-lead">העונות בכל אזור:</p>${seasonsBlock.replace(/<p><a href="\/info\/#weather">[\s\S]*$/, "")}</section>
<section class="g-sec" id="table"><h2>מזג האוויר בתאילנד לפי חודש</h2>${wTable}</section>
<section class="g-sec" id="holidays"><h2>לאן נוסעים בכל חג</h2><p class="g-lead">הדירוג של כל אזור בחודשים שבהם חלים החגים והחופשות.</p><div class="g-list">${holidayBlocks}</div><p>רוצים מסלול לפי התאריכים שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${monthBlocks}`;
  urls.push(page(when, wBody, wToc));
  // עמוד לכל חודש ("תאילנד באוגוסט"): נבנה מטבלת מזג האוויר (info.weather), מתיאורי העונות (D.seasons), מהיעדים ומהמסלולים.
  const MON_IMG = ["photos/phi.jpg", "photos/destination-kbi.jpg", "photos/destination-sam.jpg", "photos/destination-pha.jpg", "photos/tao.jpg", "photos/destination-sam.jpg", "photos/destination-pha.jpg", "photos/destination-sam.jpg", "photos/tao.jpg", "photos/destination-cmi.jpg", "photos/hkt.jpg", "photos/destination-lan.jpg"];
  const monJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ו${a[a.length - 1]}` : a[0] || "");
  info.months.forEach((m, i) => {
    const mw = info.weather[i], mBest = Math.min(...mw);
    const mTopRegs = W_REGIONS.filter((_, k) => mw[k] === mBest);
    const mTop = mTopRegs.map(([, n]) => n).join(" ו");
    const mRain = W_REGIONS.filter((_, k) => mw[k] === 2).map(([, n]) => n);
    const mOk = W_REGIONS.filter((_, k) => mw[k] < 2).map(([r]) => r);
    const mHol = HOLIDAYS.filter(([, ms]) => ms.includes(i + 1));
    const mDest = D.dest.filter((d) => mTopRegs.some(([r]) => r === d.reg) && GUIDE_SLUGS[d.id] && d.hi);
    const mRoutes = D.routes.filter(([ids]) => ids.every((id) => byId[id]) && ids.some((id) => mTopRegs.some(([r]) => r === byId[id].reg)) && ids.every((id) => byId[id].reg === "center" || mOk.includes(byId[id].reg))).slice(0, 3);
    const prev = (i + 11) % 12, next = (i + 1) % 12;
    const mPage = {
      slug: MONTH_SLUGS[i],
      h1: `תאילנד ב${m}: לאן נוסעים ומה מזג האוויר`,
      title: `תאילנד ב${m}: מזג האוויר ולאן כדאי לנסוע | RAZ TOURS`,
      description: `תאילנד ב${m}: הדירוג העונתי של צפון תאילנד, חוף אנדמן ואיי המפרץ, היעדים המומלצים בחודש הזה (${mTop}), מסלולים מתאימים ושאלות נפוצות.`,
      tagline: `מומלץ ב${m}: ${mTop}`,
      image: MON_IMG[i],
      plan: `רוצים מסלול לתאילנד ב${m}? נבנה לכם אותו לפי העונה.`,
    };
    const mFaq = [
      [`כדאי לטוס לתאילנד ב${m}?`, `כן. ב${m} הדירוג העונתי הגבוה הוא של ${mTop} (${W_LABELS[mBest]}), ובוחרים את היעדים בהתאם.`],
      [`איפה הכי טוב בתאילנד ב${m}?`, `${mTop}. היעדים המרכזיים: ${monJoin(mDest.slice(0, 5).map((d) => d.name.split(" · ")[0]))}.`],
      [`יורד גשם בתאילנד ב${m}?`, mRain.length ? `ב${m} הדירוג העונתי של ${monJoin(mRain)} הוא "גשום". ${mOk.length ? `האזורים הנוחים יותר בחודש הזה: ${monJoin(W_REGIONS.filter(([r]) => mOk.includes(r)).map(([, n]) => n))}.` : ""}` : `ב${m} אף אחד משלושת האזורים (הצפון, חוף אנדמן ואיי המפרץ) לא מדורג כגשום.`],
    ];
    mPage.faqSchema = mFaq;
    mPage.list = mDest.map((d) => d.id);
    const mBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>ב${m} הדירוג העונתי הגבוה הוא של ${mTop}: ${W_LABELS[mBest]}.</li>
${W_REGIONS.map(([reg, n], k) => `<li>${n}: ${W_LABELS[mw[k]]}.</li>`).join("\n")}
${mHol.map(([n, , link]) => `<li>מתכננים טיול ב${n.replace(/^ה/, "")}? ראו <a href="${link}">תאילנד ב${n.replace(/^ה/, "")}</a>.</li>`).join("\n")}
<li>הדירוג הוא הערכה עונתית לתכנון. לפני שסוגרים תאריכים בודקים תחזית עדכנית.</li>
</ul></section>
<section class="g-sec" id="regions"><h2>מזג האוויר בתאילנד ב${m}, לפי אזור</h2><div class="g-list">${W_REGIONS.map(([reg, n], k) => `<div><h3>${n} ב${m}: ${W_LABELS[mw[k]]}</h3><p>העונות באזור: ${attr(S[reg][0])}. ${attr(S[reg][1].replace(" · ", ": "))}${/[.!]$/.test(S[reg][1]) ? "" : "."}</p><p class="reg-links">${regLinks(reg)}</p></div>`).join("")}<div><h3>בנגקוק והסביבה</h3><p>${attr(S.center[0])}. ${attr(S.center[1])}.</p><p class="reg-links">${regLinks("center")}</p></div></div></section>
<section class="g-sec" id="where"><h2>לאן נוסעים בתאילנד ב${m}</h2><p class="g-lead">היעדים באזורים עם הדירוג הגבוה בחודש הזה: ${mTop}.</p><div class="g-list">${mDest.map((d) => `<div><h3><a href="/${GUIDE_SLUGS[d.id]}/">${attr(d.name.split(" · ")[0])}</a></h3><p>${attr(d.sum)}</p><p><b>מתאים ל:</b> ${attr(d.aud)} · <b>${d.lo}–${d.hi} לילות</b></p></div>`).join("")}</div></section>
${mRoutes.length ? `<section class="g-sec" id="routes"><h2>מסלולים שמתאימים ל${m}</h2><div class="g-list">${mRoutes.map(([ids, txt]) => `<div><h3>${attr(names(ids))}</h3><p>${attr(txt)}</p></div>`).join("")}</div><p>חלוקת לילות לכל מסלול: <a href="/thailand-1-week/">שבוע</a> · <a href="/thailand-10-days/">10 ימים</a> · <a href="/thailand-2-weeks/">שבועיים</a> · <a href="/thailand-3-weeks/">3 שבועות</a>. רוצים מסלול אישי? <a href="/#quiz">בנו מסלול בכמה קליקים</a>.</p></section>` : ""}
<section class="g-sec" id="months"><h2>חודשים אחרים</h2><p><a href="/${MONTH_SLUGS[prev]}/">תאילנד ב${info.months[prev]}</a> · <a href="/${MONTH_SLUGS[next]}/">תאילנד ב${info.months[next]}</a> · <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד: כל החודשים</a></p><nav class="guide-articles" aria-label="תאילנד לפי חודש">${info.months.map((x, j) => (j === i ? "" : `<a href="/${MONTH_SLUGS[j]}/">${x}</a>`)).join("")}</nav></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${mFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
    const mToc = `<a href="#short">בקצרה</a><a href="#regions">מזג האוויר לפי אזור</a><a href="#where">לאן נוסעים</a>${mRoutes.length ? `<a href="#routes">מסלולים</a>` : ""}<a href="#months">חודשים אחרים</a><a href="#faq">שאלות נפוצות</a>`;
    urls.push(page(mPage, mBody, mToc));
  });
  // כתבה: כמה עולה טיול לתאילנד. בלי מחירים: מסבירה ממה המחיר מורכב ומה משפיע עליו, ומפנה להצעה אישית.
  const cost = {
    slug: "thailand-trip-cost",
    h1: "כמה עולה טיול לתאילנד",
    title: "כמה עולה טיול לתאילנד: ממה המחיר מורכב ומה משפיע עליו | RAZ TOURS",
    description: "כמה עולה טיול לתאילנד? אין מחיר אחד. ממה מורכב המחיר, מה מעלה ומה מוריד אותו: עונה, טיסות, רמת המלונות, מספר היעדים והרכב הנוסעים, ואיך מקבלים הצעה אישית.",
    tagline: "ממה המחיר מורכב, מה משפיע עליו ואיך מקבלים הצעה אישית",
    image: "photos/bkk.jpg",
  };
  const quote = `<p>רוצים מחיר לטיול שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> ונחזור אליכם עם הצעה, או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p>`;
  const costToc = `<a href="#short">בקצרה</a><a href="#parts">ממה המחיר מורכב</a><a href="#factors">מה משפיע על המחיר</a><a href="#plan">איך מתכננים לפי תקציב</a><a href="#quote">הצעת מחיר אישית</a>`;
  const costBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>אין מחיר אחד לטיול לתאילנד. שתי משפחות באותו מלון יכולות לשלם מחירים שונים מאוד, לפי התאריכים והטיסות.</li>
<li>המחיר נקבע בעיקר לפי התאריכים, הטיסות, רמת המלונות, מספר היעדים והרכב הנוסעים.</li>
<li>לכן אנחנו לא מפרסמים מחירון, ובונים לכל לקוח הצעה לפי התאריכים והמסלול שלו.</li>
</ul>${quote}</section>
<section class="g-sec" id="parts"><h2>ממה מורכב המחיר</h2><div class="g-list">
<div><h4>טיסות מישראל ובחזרה</h4><p>טיסה ישירה או טיסה עם עצירת ביניים, והכבודה שכלולה בכרטיס.</p></div>
<div><h4>מלונות</h4><p>רמת המלון, סוג החדר, האזור ומספר הלילות בכל יעד.</p></div>
<div><h4>מעברים בין היעדים</h4><p>טיסות פנים והעברות. המעבורות בין האיים אינן כלולות בחבילה ומזמינים אותן במקום, בשעה שנוחה לכם. פירוט בעמוד <a href="/transfers/">המעברים בין היעדים</a>.</p></div>
<div><h4>אטרקציות ושייטים</h4><p>ימי שיט, טיולי יום ופעילויות שבוחרים לכל יעד.</p></div>
<div><h4>ביטוח נסיעות</h4><p>הכיסוי צריך להתאים לפעילויות שאתם מתכננים, כולל שיט או צלילה לפי הצורך.</p></div>
<div><h4>הוצאות במקום</h4><p>אוכל, קניות, מוניות וטיפים. בתאילנד משלמים בבאט, וכדאי להחזיק גם מזומן לשווקים ולעסקים קטנים.</p></div>
</div></section>
<section class="g-sec" id="factors"><h2>מה משפיע על המחיר</h2><div class="g-list">
<div><h4>התאריכים</h4><p>בחגים ובחופשות הביקוש גבוה, והמקומות בטיסות ובמלונות מתמלאים מוקדם. מי שגמיש בתאריכים מקבל יותר אפשרויות. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</p></div>
<div><h4>סוג הטיסה</h4><p>טיסה ישירה נוחה וקצרה יותר. טיסה עם עצירת ביניים מאריכה את הדרך, ולעיתים המחיר שלה שונה. בודקים את שתי האפשרויות לתאריכים שלכם.</p></div>
<div><h4>רמת המלון והאזור</h4><p>באותו יעד יש מלונות בכמה רמות, והאזור שבו ישנים משפיע גם הוא. ראו <a href="/where-to-stay/">איפה לישון בתאילנד</a>.</p></div>
<div><h4>מספר היעדים</h4><p>כל יעד נוסף מוסיף מעבר: טיסת פנים, העברה או מעבורת. מסלול עם פחות יעדים הוא גם רגוע יותר.</p></div>
<div><h4>הרכב הנוסעים</h4><p>זוג, משפחה או קבוצת חברים צריכים חדרים שונים. במשפחות בודקים אם חדר משפחתי מכיל את כל ההרכב או שנדרשים שני חדרים. ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.</p></div>
<div><h4>אורך הטיול</h4><p>מספר הלילות קובע את עלות המלונות. לטיול ראשון מומלצים 10–14 ימים. ראו <a href="/thailand-2-weeks/">מסלול תאילנד לשבועיים</a>.</p></div>
</div></section>
<section class="g-sec" id="plan"><h2>איך מתכננים לפי תקציב</h2><ul>
<li>מתחילים מהתקציב ומהתאריכים, ולפיהם בוחרים יעדים ומלונות.</li>
<li>בוחרים צד אחד של החוף לפי העונה, ולא קופצים בין שני הצדדים.</li>
<li>משלבים רמות: מלון פשוט יותר בעיר, ומלון טוב יותר בחוף, שבו מבלים יותר זמן במלון.</li>
<li>בודקים כמה תאריכים קרובים לפני שסוגרים.</li>
<li>סוגרים טיסות ומלונות יחד, כדי שהמסלול והמעברים יתאימו זה לזה.</li>
</ul></section>
<section class="g-sec" id="quote"><h2>הצעת מחיר אישית</h2><p class="g-lead">ב־RAZ TOURS בונים הצעה לפי התאריכים, ההרכב והמסלול שלכם. בהזמנה קבוצתית כל נוסע יכול לשלם על עצמו.</p>${quote}</section>`;
  urls.push(page(cost, costBody, costToc));
  // כתבה: תאילנד לשומרי כשרות. נבנית מרשימת הכשר ב־index.html (מספר המקומות בכל יעד), מפרק הכשר של כל מדריך ומרשימת בתי חב״ד.
  const kosherTrip = {
    slug: "thailand-kosher-trip",
    h1: "תאילנד לשומרי כשרות",
    title: "תאילנד לשומרי כשרות: באילו יעדים יש אוכל כשר ובתי חב״ד | RAZ TOURS",
    description: "מתכננים טיול לתאילנד ושומרים כשרות? באילו יעדים יש מסעדות כשרות ובתי חב״ד, מה עושים ביעדים שאין בהם, ואיך בונים מסלול סביב שבת ואוכל כשר.",
    tagline: "באילו יעדים יש אוכל כשר ובתי חב״ד, ואיך בונים סביבם מסלול",
    image: "photos/destination-pha.jpg",
  };
  const kSec = index.slice(index.indexOf('<section class="band" id="kosher"'));
  const kCounts = [...kSec.matchAll(/<summary>(?:<h3[^>]*>)?([^<·]+?) · (\d+ מקומות|מקום אחד)(?:<\/h3>)?<\/summary/g)].map((m) => [m[1].trim(), m[2]]);
  const chabadList = (kSec.match(/<summary>(?:<h3[^>]*>)?בתי חב״ד בתאילנד(?:<\/h3>)?<\/summary>[\s\S]*?(<ul>[\s\S]*?<\/ul>)/) || [])[1] || "";
  const byName = Object.fromEntries(D.dest.map((d) => [d.name, d]));
  const withKosher = kCounts.map(([n, c]) => ({ d: byName[n], c })).filter((x) => x.d && GUIDES[x.d.id]);
  const withIds = new Set(withKosher.map((x) => x.d.id));
  const without = D.dest.filter((d) => GUIDES[d.id] && GUIDE_SLUGS[d.id] && !withIds.has(d.id) && GUIDES[d.id].kosher);
  const kTotal = (kSec.match(/(\d+) מסעדות, בתי קפה/) || [])[1];
  const kToc = `<a href="#short">בקצרה</a><a href="#with">יעדים עם אוכל כשר</a><a href="#chabad">בתי חב״ד ושבת</a><a href="#without">שאר היעדים</a><a href="#plan">איך בונים מסלול</a>`;
  const kBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>ברשימת הכשר שלנו יש ${kTotal} מסעדות, בתי קפה ומאפיות ב־${withKosher.length} יעדים בתאילנד.</li>
<li>המבחר הגדול ביותר נמצא בקוסמוי. גם בפוקט, בקופנגן ובבנגקוק יש כמה מקומות.</li>
<li>בונים את המסלול סביב היעדים שיש בהם אוכל כשר, ולשאר היעדים יוצאים מהם או מתארגנים מראש.</li>
<li>לארוחות שבת וחג בבתי חב״ד בודקים מראש אם צריך להירשם.</li>
</ul><p><a href="/kosher/">לרשימת הכשר המלאה, עם מקור וניווט לכל מקום</a></p></section>
<section class="g-sec" id="with"><h2>היעדים שיש בהם אוכל כשר</h2><div class="g-list">${withKosher.map(({ d, c }) => `<div><h3>${attr(d.name)} · ${c}</h3><p>${attr(GUIDES[d.id].kosher)}</p><p><a href="/${GUIDE_SLUGS[d.id]}/">למדריך ${attr(d.name)}</a></p></div>`).join("")}</div><p>סוג הכשרות של כל מקום מבוסס על המקור שמצורף אליו ברשימה. לפני ההגעה כדאי לאשר מול המקום שתעודת הכשרות בתוקף.</p></section>
<section class="g-sec" id="chabad"><h2>בתי חב״ד ושבת</h2><p class="g-lead">בחרו יעד לפרטי קשר ולמידע על השירותים במקום.</p>${chabadList}<p><a href="https://chabadthailand.co.il/shabbat/">להרשמה לשבתות וחגים</a> · <a href="https://chabadthailand.co.il/houses/">כל הסניפים באתר חב״ד</a></p><p>אם מרחק הליכה בשבת חשוב לכם, בדקו את הדרך מהמלון לבית חב״ד לפני ההזמנה. נשמח לעזור בבחירת מלון לפי המרחק.</p></section>
<section class="g-sec" id="without"><h2>שאר היעדים</h2><p class="g-lead">ליעדים האלה מגיעים מיעד סמוך שיש בו אוכל כשר, או מתארגנים עם אוכל מראש.</p><div class="g-list">${without.map((d) => `<div><h3><a href="/${GUIDE_SLUGS[d.id]}/">${attr(d.name)}</a></h3><p>${attr(GUIDES[d.id].kosher)}</p></div>`).join("")}</div></section>
<section class="g-sec" id="plan"><h2>איך בונים מסלול לשומרי כשרות</h2><ul>
<li>בוחרים כבסיס את היעדים שיש בהם אוכל כשר, ומתכננים את השבתות בהם.</li>
<li>ליעדים בלי מסעדה כשרה יוצאים לטיול יום, או נשארים בהם באמצע השבוע.</li>
<li>בוחרים את צד החוף לפי העונה. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>לא מזמינים טיסות ומעברים שחלים בשבת.</li>
<li>למשפחות: ראו גם <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.</li>
</ul><p>רוצים מסלול שמתחשב בשבת ובכשרות? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  urls.push(page(kosherTrip, kBody, kToc));
  // כתבות השוואה בין שני יעדים. הטבלה והסיכום של כל יעד נבנים מנתוני המדריכים (עונות, לילות, אזורים, כשר, אטרקציות).
  // להוספת השוואה: מוסיפים פריט ל־versusPages, ושורה ב־PAGES שב־tools/related.js.
  const fact = (g, k) => ((g.facts || []).find(([n]) => n === k) || [])[1] || "";
  const vsRows = [
    ["עונה מומלצת", (d, g) => fact(g, "עונה מומלצת")],
    ["עונת גשמים", (d, g) => fact(g, "עונת גשמים")],
    ["כמה לילות", (d) => `${d.lo}–${d.hi} לילות`],
    ["איך מגיעים", (d) => (d.id === "hkt" ? "טיסה ישירה מישראל, או טיסת פנים מבנגקוק" : d.id === "kbi" ? "טיסה עם עצירה אחת מישראל (דרך דובאי או אבו דאבי), או טיסת פנים מבנגקוק" : D.conn[d.id] || D.conn["bkk-" + d.id]) || (d.id === "pha" ? "מעבורת מקוסמוי" : d.id === "bkk" ? "טיסות ישירות מישראל לנמל התעופה סוברנבומי" : d.id === "phi" ? "מעבורת או סירה מפוקט או מקראבי" : d.id === "lan" ? "נסיעה מנמל התעופה של קראבי, כולל מעבר קצר לאי" : d.id === "cri" ? "טיסת פנים מבנגקוק, או נסיעה מצ׳יאנג מאי" : d.id === "tao" ? "מעבורת מקוסמוי, מקופנגן או מצ׳ומפון" : d.id === "pai" ? "מצ׳יאנג מאי במיניבוס, כשלוש שעות" : d.id === "lak" ? "טיסה לפוקט והסעה צפונה, כשעה עד שעה וחצי" : "")],
    ["לאן ממשיכים משם", (d) => Object.keys(D.conn).filter((k) => k.split("-").includes(d.id) && k.includes("-")).map((k) => byId[k.split("-").find((x) => x !== d.id)]).concat(d.id === "sam" ? [byId.tao] : []).filter(Boolean).map((x) => x.name).join(", ") || (D.conn[d.id] ? "בנגקוק" : "")],
    ["למי מתאים", (d) => d.aud],
    ["האזורים המרכזיים", (d) => ((AREAS[d.id] || {}).areas || []).map((x) => x.n).join(", ")],
    ["אוכל כשר", (d, g) => g.kosher],
  ];
  const nights = (id) => `${byId[id].lo}–${byId[id].hi}`;
  const versusPages = [
    {
      slug: "phuket-or-koh-samui",
      ids: ["hkt", "sam"],
      h1: "פוקט או קוסמוי",
      title: "פוקט או קוסמוי: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "פוקט או קוסמוי? השוואה בין שני האיים: מתי העונה בכל אחד, איך מגיעים, כמה לילות, האזורים המרכזיים, אוכל כשר ומה עושים, ואיך בוחרים לפי תאריך הטיסה.",
      tagline: "ההבדלים בין שני האיים, ואיך בוחרים לפי העונה",
      image: "photos/hkt.jpg",
      short: [
        "שני האיים נמצאים בשני צידי החוף, ולכן העונה שלהם שונה. זה השיקול הראשון בבחירה.",
        `פוקט (חוף אנדמן): ${attr(S.and[0])}.`,
        `קוסמוי (איי המפרץ): ${attr(S.gulf[0])}.`,
        "מפוקט ממשיכים בקלות לקראבי ולקו פי פי. מקוסמוי ממשיכים במעבורת לקופנגן ולקו טאו.",
        "שומרי כשרות ימצאו מבחר בשני האיים, והמבחר בקוסמוי גדול במיוחד.",
      ],
      choose: [
        ["לפי התאריך", `בודקים באיזה צד של החוף העונה נוחה בחודש הטיסה. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>, עם דירוג לכל חודש.`],
        ["לפי ההמשך של המסלול", `מי שרוצה לשלב את קראבי או קו פי פי בוחר בפוקט. מי שרוצה את קופנגן או קו טאו בוחר בקוסמוי. ראו <a href="/thailand-2-weeks/">מסלולים לשבועיים</a>.`],
        ["לפי האזור שבו ישנים", "בשני האיים יש אזורים שקטים ואזורים תוססים, והבחירה באזור משפיעה על החופשה לא פחות מהבחירה באי."],
      ],
    },
    {
      slug: "krabi-or-phuket",
      ids: ["kbi", "hkt"],
      h1: "קראבי או פוקט",
      title: "קראבי או פוקט: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קראבי או פוקט? השוואה בין שני היעדים בחוף אנדמן: העונה, כמה לילות, האזורים המרכזיים, אוכל כשר ומה עושים, ואיך משלבים את שניהם בטיול אחד.",
      tagline: "שני יעדים באותו חוף ובאותה עונה, עם אופי שונה",
      image: "photos/hero-krabi.jpg",
      short: [
        `שני היעדים נמצאים בחוף אנדמן, והעונה שלהם זהה: ${attr(S.and[0])} היא התקופה המומלצת.`,
        `קראבי: ${attr(byId.kbi.sum)}`,
        `פוקט: ${attr(byId.hkt.sum)}`,
        "לשניהם יש טיסות פנים מבנגקוק, ומשניהם יוצאים במעבורת או בסירה לקו פי פי.",
        "המעבר ביניהם הוא נסיעה בכביש, ולכן קל לשלב את שניהם באותו טיול.",
      ],
      choose: [
        ["לפי האופי", "קראבי מתאימה למי שמחפש נוף של צוקי גיר, ימי חוף ושיט בין איים. פוקט מתאים למי שרוצה אי גדול עם מבחר של חופים, מלונות ואטרקציות."],
        ["לפי אורך השהות", `בקראבי נהוג להישאר ${nights("kbi")} לילות, ובפוקט ${nights("hkt")} לילות.`],
        ["אפשר גם לשלב", `הרבה מטיילים מחלקים את הזמן בין שני היעדים. ראו <a href="/transfers/">מעברים בין היעדים</a> ו<a href="/thailand-2-weeks/">מסלולים לשבועיים</a>.`],
      ],
    },
    {
      slug: "koh-phangan-or-koh-samui",
      ids: ["pha", "sam"],
      h1: "קופנגן או קוסמוי",
      title: "קופנגן או קוסמוי: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קופנגן או קוסמוי? השוואה בין שני האיים השכנים במפרץ תאילנד: העונה, איך מגיעים, כמה לילות, האזורים המרכזיים, אוכל כשר ומה עושים, ואיך משלבים את שניהם.",
      tagline: "שני איים שכנים באותה עונה, ואיך מחלקים ביניהם את הזמן",
      image: "photos/destination-pha.jpg",
      short: [
        `שני האיים שכנים במפרץ תאילנד, והעונה שלהם זהה. ${attr(S.gulf[0])}.`,
        `קופנגן: ${attr(byId.pha.sum)}`,
        `קוסמוי: ${attr(byId.sam.sum)}`,
        "לקוסמוי מגיעים בטיסת פנים מבנגקוק, ולקופנגן ממשיכים ממנו במעבורת.",
        "מקופנגן אפשר להמשיך במעבורת גם לקו טאו.",
      ],
      choose: [
        ["לפי האופי", "קוסמוי מתאים למי שרוצה אי נופש עם מבחר של מלונות, מסעדות וחופים. קופנגן מתאים למי שמחפש מפרצים רגועים, או את האווירה התוססת סביב האד רין."],
        ["לפי אורך השהות", `בקופנגן נהוג להישאר ${nights("pha")} לילות, ובקוסמוי ${nights("sam")} לילות.`],
        ["אפשר גם לשלב", `המעבורת בין שני האיים קצרה, והרבה מטיילים משלבים את שניהם. ראו <a href="/transfers/">מעברים בין היעדים</a> ו<a href="/thailand-2-weeks/">מסלולים לשבועיים</a>.`],
      ],
    },
    {
      slug: "bangkok-or-chiang-mai",
      ids: ["bkk", "cmi"],
      h1: "בנגקוק או צ׳יאנג מאי",
      title: "בנגקוק או צ׳יאנג מאי: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "בנגקוק או צ׳יאנג מאי? השוואה בין הבירה לעיר הצפונית: העונה, איך מגיעים, כמה לילות, האזורים המרכזיים, אוכל כשר ומה עושים, ואיך משלבים את שתיהן בטיול אחד.",
      tagline: "העיר הגדולה מול הצפון, ואיך מחלקים ביניהן את הזמן",
      image: "photos/bkk.jpg",
      short: [
        `בנגקוק: ${attr(byId.bkk.sum)}`,
        `צ׳יאנג מאי: ${attr(byId.cmi.sum)}`,
        `העונה הנוחה בשתיהן היא החורף. בבנגקוק: ${attr(S.center[0])}. בצפון: ${attr(S.north[0])}.`,
        `במרץ–אפריל יש בצפון עשן משריפות חקלאיות, ומי שרגיש לזיהום אוויר כדאי שיבחר תקופה אחרת.`,
        "מבנגקוק לצ׳יאנג מאי טסים כשעה, ויש גם רכבת לילה של כ־12 שעות.",
      ],
      choose: [
        ["לפי האופי", "בנגקוק מתאימה למי שרוצה מקדשים, שווקים, קניונים וחיי לילה של עיר גדולה. צ׳יאנג מאי מתאימה למי שרוצה קצב רגוע יותר, רובע עתיק וטיולי יום בטבע ובהרים."],
        ["לפי אורך השהות", `בבנגקוק נהוג להישאר ${nights("bkk")} לילות, ובצ׳יאנג מאי ${nights("cmi")} לילות.`],
        ["בדרך כלל משלבים", `רוב הטיסות מישראל נוחתות בבנגקוק, ולכן רוב המטיילים מתחילים בה וממשיכים לצפון. ראו <a href="/thailand-10-days/">מסלול תאילנד ל־10 ימים</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "koh-phi-phi-or-krabi",
      ids: ["phi", "kbi"],
      h1: "קו פי פי או קראבי",
      title: "קו פי פי או קראבי: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "קו פי פי או קראבי? השוואה בין שני היעדים בחוף אנדמן: העונה, איך מגיעים, כמה לילות, האזורים, אוכל כשר ומה עושים, ואיך משלבים את שניהם בטיול אחד.",
      tagline: "שני יעדים שכנים באותה עונה, ואיך מחלקים ביניהם את הזמן",
      image: "photos/phi.jpg",
      short: [
        `שני היעדים נמצאים בחוף אנדמן, והעונה שלהם זהה: ${attr(S.and[0])} היא התקופה המומלצת.`,
        `קו פי פי: ${attr(byId.phi.sum)}`,
        `קראבי: ${attr(byId.kbi.sum)}`,
        "לקראבי מגיעים בטיסת פנים מבנגקוק. לקו פי פי מגיעים במעבורת או בסירה מקראבי או מפוקט.",
        "המרחק ביניהם קצר, ולכן הרבה מטיילים משלבים את שניהם.",
      ],
      choose: [
        ["לפי האופי", "קו פי פי מתאים למי שרוצה אי קטן בלי כבישים, מים צלולים ושיט במפרצים. קראבי מתאימה למי שרוצה בסיס גדול יותר עם מבחר מלונות, צוקי גיר וימי חוף בריילי."],
        ["לפי אורך השהות", `בקו פי פי נהוג להישאר ${nights("phi")} לילות, ובקראבי ${nights("kbi")} לילות.`],
        ["אפשר גם לשלב", `מקראבי ומפוקט יוצאות מעבורות לקו פי פי. ראו <a href="/thailand-2-weeks/">מסלולים לשבועיים</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "pattaya-or-hua-hin",
      ids: ["pty", "hua"],
      h1: "פטאיה או הואה הין",
      title: "פטאיה או הואה הין: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "פטאיה או הואה הין? השוואה בין שתי ערי החוף הקרובות לבנגקוק: העונה, איך מגיעים, כמה לילות, האזורים, אוכל כשר ומה עושים, ולמי מתאים כל אחד מהם.",
      tagline: "שתי ערי חוף בנסיעה מבנגקוק, עם אופי שונה",
      image: "photos/pty.jpg",
      short: [
        "לשתי הערים מגיעים בנסיעה מבנגקוק, בלי טיסת פנים. להואה הין אפשר להגיע גם ברכבת.",
        `פטאיה: ${attr(byId.pty.sum)}`,
        `הואה הין: ${attr(byId.hua.sum)}`,
        "בשתי הערים העונה הנוחה היא נובמבר עד פברואר. החודשים הגשומים לכל עיר בטבלה.",
      ],
      choose: [
        ["לפי האופי", "פטאיה מתאימה למי שרוצה עיר חוף פעילה, אטרקציות משפחתיות ובילוי בערב, עם יום חוף בקו לאן. הואה הין מתאימה למי שמחפש קצב רגוע יותר, טיילת שקטה יחסית ושוק לילה."],
        ["לפי אורך השהות", `בפטאיה נהוג להישאר ${nights("pty")} לילות, ובהואה הין ${nights("hua")} לילות.`],
        ["בשילוב עם בנגקוק", `שתיהן מתאימות לחופשה קצרה עם בנגקוק, בלי טיסת פנים. ראו <a href="/thailand-10-days/">מסלול תאילנד ל־10 ימים</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "koh-lanta-or-koh-phi-phi",
      ids: ["lan", "phi"],
      h1: "קו לנטה או קו פי פי",
      title: "קו לנטה או קו פי פי: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קו לנטה או קו פי פי? השוואה בין שני איי אנדמן: העונה, איך מגיעים, כמה לילות, האזורים, אוכל כשר ומה עושים, ולמי מתאים כל אי.",
      tagline: "אי רחב ורגוע מול אי קטן ותוסס, באותה עונה",
      image: "photos/phi.jpg",
      short: [
        `שני האיים בחוף אנדמן, והעונה שלהם זהה: ${attr(S.and[0])} היא התקופה המומלצת.`,
        `קו לנטה: ${attr(byId.lan.sum)}`,
        `קו פי פי: ${attr(byId.phi.sum)}`,
        "לקו לנטה מגיעים בנסיעה מנמל התעופה של קראבי. לקו פי פי מגיעים במעבורת או בסירה מקראבי או מפוקט, ובעונה יש מעבורות גם בין שני האיים.",
      ],
      choose: [
        ["לפי האופי", "קו לנטה מתאים למי שרוצה חופים ארוכים, מרחב וקצב איטי. קו פי פי מתאים למי שרוצה אי קטן בלי כבישים, מים צלולים ושיט במפרצים."],
        ["לפי אורך השהות", `בקו לנטה נהוג להישאר ${nights("lan")} לילות, ובקו פי פי ${nights("phi")} לילות.`],
        ["אפשר גם לשלב", `בעונה יש מעבורות בין האיים. ראו <a href="/thailand-2-weeks/">מסלולים לשבועיים</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "koh-samet-or-koh-chang",
      ids: ["sme", "cha"],
      h1: "קו סמט או קו צ׳אנג",
      title: "קו סמט או קו צ׳אנג: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קו סמט או קו צ׳אנג? השוואה בין שני האיים במפרץ המזרחי, בנסיעה מבנגקוק: העונה, איך מגיעים, כמה לילות, האזורים, אוכל כשר ומה עושים.",
      tagline: "שני איים בנסיעה מבנגקוק, בלי טיסת פנים",
      image: "photos/destination-cha.jpg",
      short: [
        "לשני האיים מגיעים בנסיעה מבנגקוק ובמעבורת, בלי טיסת פנים.",
        `קו סמט: ${attr(byId.sme.sum)}`,
        `קו צ׳אנג: ${attr(byId.cha.sum)}`,
        "העונה הנוחה בשני האיים היא החורף, ובמאי עד אוקטובר גשום יותר. החודשים המדויקים לכל אי בטבלה.",
      ],
      choose: [
        ["לפי אורך החופשה", `קו סמט קרוב יותר ומתאים לחופשה קצרה, ${nights("sme")} לילות. בקו צ׳אנג נהוג להישאר ${nights("cha")} לילות.`],
        ["לפי האופי", "קו סמט מתאים למי שרוצה חופים לבנים ומים שקטים קרוב לבנגקוק. קו צ׳אנג מתאים למי שרוצה אי הררי עם יער, מפלים וחופים."],
        ["בשילוב עם בנגקוק", `שני האיים משתלבים בקלות עם כמה ימים בבנגקוק. ראו <a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "chiang-mai-or-chiang-rai",
      ids: ["cmi", "cri"],
      h1: "צ׳יאנג מאי או צ׳יאנג ראי",
      title: "צ׳יאנג מאי או צ׳יאנג ראי: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "צ׳יאנג מאי או צ׳יאנג ראי? השוואה בין שתי הערים בצפון תאילנד: העונה, איך מגיעים, כמה לילות, האזורים, אוכל כשר ומה עושים, ואיך משלבים את שתיהן.",
      tagline: "שתי ערי הצפון, ואיך מחלקים ביניהן את הזמן",
      image: "photos/cri.jpg",
      short: [
        `צ׳יאנג מאי: ${attr(byId.cmi.sum)}`,
        `צ׳יאנג ראי: ${attr(byId.cri.sum)}`,
        "בשתיהן העונה הנוחה היא נובמבר עד פברואר, ועונת הגשמים יוני עד אוקטובר. במרץ–אפריל יש בצפון עשן משריפות חקלאיות.",
        "לשתי הערים יש טיסות פנים מבנגקוק. ביניהן נוסעים כשלוש עד ארבע שעות באוטובוס או ברכב.",
      ],
      choose: [
        ["לפי אורך השהות", `בצ׳יאנג מאי נהוג להישאר ${nights("cmi")} לילות, ובצ׳יאנג ראי ${nights("cri")} לילות.`],
        ["לפי האופי", "צ׳יאנג מאי היא בסיס נוח עם רובע עתיק, שווקים וטיולי יום להרים. צ׳יאנג ראי קטנה ונינוחה יותר, עם מקדשים בני זמננו ושדות מסביב."],
        ["בדרך כלל משלבים", `רבים מתחילים בצ׳יאנג מאי וממשיכים לצ׳יאנג ראי. ראו <a href="/bangkok-or-chiang-mai/">בנגקוק או צ׳יאנג מאי</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "koh-tao-or-koh-phangan",
      ids: ["tao", "pha"],
      h1: "קו טאו או קופנגן",
      title: "קו טאו או קופנגן: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "קו טאו או קופנגן? השוואה בין שני האיים השכנים במפרץ תאילנד: העונה, איך מגיעים, כמה לילות, למי כל אי מתאים, אוכל כשר ומה עושים, ואיך משלבים את שניהם.",
      tagline: "שני איים שכנים במפרץ, ואיך מחלקים ביניהם את הזמן",
      image: "photos/tao.jpg",
      short: [
        `קו טאו: ${attr(byId.tao.sum)}`,
        `קופנגן: ${attr(byId.pha.sum)}`,
        "שני האיים נמצאים במפרץ תאילנד, והעונה בהם דומה: מתאימים גם בקיץ, ובאוקטובר עד דצמבר יורד יותר גשם.",
        "אין בהם שדה תעופה. מגיעים במעבורת, וביניהם יש מעבורות מהירות כמה פעמים ביום.",
      ],
      choose: [
        ["לפי מה שאוהבים", "קו טאו קטן ומתמקד בים: צלילה, שנורקל ומפרצים. בקופנגן יש מגוון רחב יותר של חופים, ממפרצים רגועים בצפון ובמערב ועד האזור התוסס של האד רין."],
        ["לפי אורך השהות", `בקו טאו נהוג להישאר ${nights("tao")} לילות, ובקופנגן ${nights("pha")} לילות.`],
        ["בדרך כלל משלבים", `רבים משלבים את שני האיים עם קוסמוי. ראו <a href="/koh-phangan-or-koh-samui/">קופנגן או קוסמוי</a> ו<a href="/thailand-islands/">האיים בתאילנד: איזה אי לבחור</a>.`],
      ],
    },
    {
      slug: "khao-lak-or-phuket",
      ids: ["lak", "hkt"],
      h1: "קאו לאק או פוקט",
      title: "קאו לאק או פוקט: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קאו לאק או פוקט? השוואה בין שני יעדי החוף השכנים בחוף אנדמן: העונה, איך מגיעים, כמה לילות, למי כל יעד מתאים, אוכל כשר ומה עושים, ואיך משלבים.",
      tagline: "רצועת חוף שקטה מול אי גדול ומגוון, ואיך בוחרים",
      image: "photos/destination-lak.jpg",
      short: [
        `קאו לאק: ${attr(byId.lak.sum)}`,
        `פוקט: ${attr(byId.hkt.sum)}`,
        "שניהם בחוף אנדמן, והעונה בהם זהה: נובמבר עד אפריל היא העונה המומלצת, ובמאי עד אוקטובר הים גלי יותר.",
        "לשניהם מגיעים דרך נמל התעופה של פוקט. לקאו לאק ממשיכים בהסעה צפונה, כשעה עד שעה וחצי.",
      ],
      choose: [
        ["לפי האופי", "קאו לאק שקטה ורגועה, עם מרחקים גדולים בין החופים. בפוקט יש מגוון: חופים שקטים, אזורים שוקקים, עיר עתיקה, שופינג וחיי לילה."],
        ["לפי אורך השהות", `בקאו לאק נהוג להישאר ${nights("lak")} לילות, ובפוקט ${nights("hkt")} לילות.`],
        ["אפשר לשלב", `כמה ימים בפוקט וכמה ימים של שקט בקאו לאק, עם נסיעה קצרה ביניהם. ראו <a href="/krabi-or-phuket/">קראבי או פוקט</a> ו<a href="/transfers/">מעברים בין היעדים</a>.`],
      ],
    },
    {
      slug: "koh-lipe-or-koh-lanta",
      ids: ["lip", "lan"],
      h1: "קו ליפה או קו לנטה",
      title: "קו ליפה או קו לנטה: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קו ליפה או קו לנטה? השוואה בין שני איים שקטים בחוף אנדמן: העונה, איך מגיעים, כמה לילות, למי כל אי מתאים ומה עושים, ואיך משלבים את שניהם.",
      tagline: "שני איים שקטים בחוף אנדמן, ואיך בוחרים ביניהם",
      image: "photos/destination-lip.jpg",
      short: [
        `קו ליפה: ${attr(byId.lip.sum)}`,
        `קו לנטה: ${attr(byId.lan.sum)}`,
        "בשניהם העונה המומלצת היא נובמבר עד אפריל, כשהים שקט.",
        "לקו לנטה מגיעים מקראבי ברכב, כולל מעבר קצר לאי. הדרך לקו ליפה ארוכה יותר: טיסת פנים להאט יאי, הסעה למזח פאק בארה וסירה מהירה.",
      ],
      choose: [
        ["לפי הדרך", "קו לנטה קרובה ונגישה יותר, ומתאימה גם למשפחות עם ילדים. לקו ליפה הדרך ארוכה יותר, ולכן כדאי להקדיש לו כמה לילות."],
        ["לפי האופי", "קו ליפה קטן, בלי מכוניות, עם חופים לבנים ושנורקל מהחוף. קו לנטה ארוך ורחב ידיים, עם חופים ארוכים ושקיעות."],
        ["לפי אורך השהות", `בקו ליפה נהוג להישאר ${nights("lip")} לילות, ובקו לנטה ${nights("lan")} לילות.`],
        ["אפשר לשלב", `בעונה יש סירות ישירות בין שני האיים. ראו <a href="/koh-lanta-or-koh-phi-phi/">קו לנטה או קו פי פי</a> ו<a href="/thailand-islands/">האיים בתאילנד: איזה אי לבחור</a>.`],
      ],
    },
    {
      slug: "koh-kood-or-koh-chang",
      ids: ["kud", "cha"],
      h1: "קו קוד או קו צ׳אנג",
      title: "קו קוד או קו צ׳אנג: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "קו קוד או קו צ׳אנג? השוואה בין שני האיים השקטים במזרח תאילנד: העונה, איך מגיעים, כמה לילות, למי כל אי מתאים ומה עושים, ואיך משלבים את שניהם.",
      tagline: "שני איים ירוקים במזרח תאילנד, ואיך בוחרים ביניהם",
      image: "photos/destination-kud.jpg",
      short: [
        `קו קוד: ${attr(byId.kud.sum)}`,
        `קו צ׳אנג: ${attr(byId.cha.sum)}`,
        "שני האיים נמצאים מול מחוז טראט, והעונה בהם דומה: נובמבר עד פברואר הם החודשים הנעימים, גם מרץ ואפריל יבשים, וממאי עד אוקטובר גשום יותר והים גלי.",
        "לשניהם מגיעים דרך טראט ובמעבורת. בעונה יש סירות בין שני האיים, דרך קו מאק.",
      ],
      choose: [
        ["לפי האופי", "קו צ׳אנג גדול ומגוון יותר: יער, מפלים, חופים ויותר אפשרויות בילוי. קו קוד קטן ושקט מאוד, עם חופים ריקים וריזורטים קטנים, בלי חיי לילה."],
        ["לפי מי נוסע", `קו צ׳אנג מתאים ל${attr(byId.cha.aud)}. קו קוד מתאים ל${attr(byId.kud.aud)}.`],
        ["לפי אורך השהות", `בקו קוד נהוג להישאר ${nights("kud")} לילות, ובקו צ׳אנג ${nights("cha")} לילות.`],
        ["אפשר לשלב", `מתחילים בקו צ׳אנג וממשיכים לקו קוד בסירה. ראו <a href="/eastern-thailand/">החוף המזרחי: כל היעדים</a> ו<a href="/koh-samet-or-koh-chang/">קו סמט או קו צ׳אנג</a>.`],
      ],
    },
    {
      slug: "hua-hin-or-koh-samet",
      ids: ["hua", "sme"],
      h1: "הואה הין או קו סמט",
      title: "הואה הין או קו סמט: איזה חוף קרוב לבנגקוק לבחור | RAZ TOURS",
      description: "הואה הין או קו סמט? השוואה בין שני יעדי החוף הקרובים לבנגקוק, בלי טיסת פנים: איך מגיעים, כמה לילות, העונה, למי כל יעד מתאים ומה עושים בו.",
      tagline: "שני חופים קרובים לבנגקוק, בלי טיסת פנים",
      image: "photos/destination-hua.jpg",
      short: [
        `הואה הין: ${attr(byId.hua.sum)}`,
        `קו סמט: ${attr(byId.sme.sum)}`,
        `לשניהם מגיעים מבנגקוק בלי טיסת פנים. להואה הין: ${attr(D.conn.hua)}. לקו סמט: ${attr(D.conn.sme)}.`,
        "בשניהם העונה המומלצת מתחילה בנובמבר, וממאי עד אוקטובר גשום יותר. הפירוט בטבלת ההשוואה.",
      ],
      choose: [
        ["לפי האופי", "הואה הין היא עיירת חוף על היבשת, עם טיילת, שוק לילה ומסעדות דגים. קו סמט הוא אי קטן עם חופים לבנים ומים שקטים, ורובו פארק לאומי."],
        ["לפי מי נוסע", `הואה הין מתאימה ל${attr(byId.hua.aud)}. קו סמט מתאים ל${attr(byId.sme.aud)}.`],
        ["לפי אורך השהות", `בהואה הין נהוג להישאר ${nights("hua")} לילות, ובקו סמט ${nights("sme")} לילות.`],
        ["לפי מה שעושים", `בהואה הין: ${attr(byId.hua.hl.join(", "))}. בקו סמט: ${attr(byId.sme.hl.join(", "))}.`],
        ["עוד אפשרויות קרוב לבנגקוק", `ראו <a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק</a>, <a href="/pattaya-or-hua-hin/">פטאיה או הואה הין</a> ו<a href="/koh-samet-or-koh-chang/">קו סמט או קו צ׳אנג</a>.`],
      ],
    },
    {
      slug: "koh-yao-noi-or-koh-lanta",
      ids: ["yao", "lan"],
      h1: "קו יאו נוי או קו לנטה",
      title: "קו יאו נוי או קו לנטה: איזה אי שקט לבחור | RAZ TOURS",
      description: "קו יאו נוי או קו לנטה? השוואה בין שני האיים השקטים של חוף אנדמן: איך מגיעים מפוקט ומקראבי, כמה לילות, העונה, למי כל אי מתאים ומה עושים בו.",
      tagline: "שני האיים השקטים של חוף אנדמן, ואיך בוחרים ביניהם",
      image: "photos/destination-yao.jpg",
      short: [
        `קו יאו נוי: ${attr(byId.yao.sum)}`,
        `קו לנטה: ${attr(byId.lan.sum)}`,
        `שניהם בחוף אנדמן, והעונה המומלצת בהם היא ${attr(S.and[0])}.`,
        "לקו יאו נוי מגיעים בסירה מפוקט, ולקו לנטה בנסיעה מקראבי עם מעבורת רכב.",
      ],
      choose: [
        ["לפי האופי", "קו יאו נוי קטן וכפרי: כפרי דייגים, שדות אורז וריזורטים קטנים מול צוקי הגיר של מפרץ פאנג נגה. בקו לנטה יש חופים ארוכים ורחבים, שקיעות ועיר עתיקה."],
        ["לפי מי נוסע", `קו יאו נוי מתאים ל${attr(byId.yao.aud)}. קו לנטה מתאים ל${attr(byId.lan.aud)}.`],
        ["לפי אורך השהות", `בקו יאו נוי נהוג להישאר ${nights("yao")} לילות, ובקו לנטה ${nights("lan")} לילות.`],
        ["לפי נקודת המוצא", "מי שנוחת בפוקט קרוב יותר לקו יאו נוי. מי שנוחת בקראבי קרוב יותר לקו לנטה."],
        ["עוד על האזור", `ראו <a href="/andaman-coast/">חוף אנדמן: כל היעדים</a>, <a href="/koh-lanta-or-koh-phi-phi/">קו לנטה או קו פי פי</a> ו<a href="/koh-lipe-or-koh-lanta/">קו ליפה או קו לנטה</a>.`],
      ],
    },
    {
      slug: "krabi-or-koh-lanta",
      ids: ["kbi", "lan"],
      h1: "קראבי או קו לנטה",
      title: "קראבי או קו לנטה: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "קראבי או קו לנטה? השוואה בין שני יעדי חוף אנדמן הסמוכים: צוקים ושיט מול חופים ארוכים ושקטים, איך מגיעים, כמה לילות, למי כל יעד מתאים ואיך משלבים.",
      tagline: "צוקים ושיט מול חופים ארוכים ושקט",
      image: "photos/destination-lan.jpg",
      short: [
        `קראבי: ${attr(byId.kbi.sum)}`,
        `קו לנטה: ${attr(byId.lan.sum)}`,
        `שניהם בחוף אנדמן, והעונה המומלצת בהם היא ${attr(S.and[0])}.`,
        `מקראבי לקו לנטה: ${attr(conn("kbi", "lan"))}. קל לשלב את שניהם באותו טיול.`,
      ],
      choose: [
        ["לפי האופי", "קראבי היא צוקי גיר, מפרצים ושיט לאיים, עם או נאנג כבסיס. קו לנטה הוא חופים ארוכים עם מרחב ושקיעות, למי שרוצה להאט את הקצב."],
        ["לפי מי נוסע", `קראבי: ${attr(byId.kbi.aud)}. קו לנטה: ${attr(byId.lan.aud)}.`],
        ["לפי אורך השהות", `קראבי: ${nights("kbi")} לילות. קו לנטה: ${nights("lan")} לילות.`],
        ["לפי מה שעושים", `קראבי: ${attr(byId.kbi.hl.slice(0, 3).join(", "))}. קו לנטה: ${attr(byId.lan.hl.slice(0, 3).join(", "))}.`],
        ["אפשר לשלב", `מתחילים בקראבי וממשיכים לקו לנטה. ראו <a href="/andaman-coast/">חוף אנדמן: כל היעדים</a>, <a href="/krabi-or-phuket/">קראבי או פוקט</a> ו<a href="/koh-lanta-or-koh-phi-phi/">קו לנטה או קו פי פי</a>.`],
      ],
    },
    {
      slug: "koh-samui-or-koh-tao",
      ids: ["sam", "tao"],
      h1: "קוסמוי או קו טאו",
      title: "קוסמוי או קו טאו: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "קוסמוי או קו טאו? השוואה בין שני איי המפרץ: אי נופש גדול מול אי קטן של צלילה ושנורקלינג, איך מגיעים, כמה לילות, למי כל אי מתאים ואיך משלבים.",
      tagline: "אי נופש גדול מול אי קטן של צלילה ושנורקלינג",
      image: "photos/tao.jpg",
      short: [
        `קוסמוי: ${attr(byId.sam.sum)}`,
        `קו טאו: ${attr(byId.tao.sum)}`,
        `שניהם באיי המפרץ. העונה: ${attr(S.gulf[0])}.`,
        "לקוסמוי יש טיסת פנים מבנגקוק. לקו טאו ממשיכים במעבורת מקוסמוי או מקופנגן.",
      ],
      choose: [
        ["לפי האופי", "קוסמוי הוא אי נופש גדול, עם מבחר חופים, מלונות ומסעדות. קו טאו קטן בהרבה, ומושך בעיקר חובבי צלילה ושנורקלינג."],
        ["לפי מי נוסע", `קוסמוי: ${attr(byId.sam.aud)}. קו טאו: ${attr(byId.tao.aud)}.`],
        ["לפי אורך השהות", `קוסמוי: ${nights("sam")} לילות. קו טאו: ${nights("tao")} לילות.`],
        ["לפי מה שעושים", `קוסמוי: ${attr(byId.sam.hl.slice(0, 3).join(", "))}. קו טאו: ${attr(byId.tao.hl.slice(0, 3).join(", "))}.`],
        ["אפשר לשלב", `מתחילים בקוסמוי וממשיכים במעבורת לקו טאו, לפעמים עם עצירה בקופנגן. ראו <a href="/gulf-islands/">איי המפרץ: כל היעדים</a>, <a href="/koh-phangan-or-koh-samui/">קופנגן או קוסמוי</a> ו<a href="/koh-tao-or-koh-phangan/">קו טאו או קופנגן</a>.`],
      ],
    },
    {
      slug: "phuket-or-koh-phi-phi",
      ids: ["hkt", "phi"],
      h1: "פוקט או קו פי פי",
      title: "פוקט או קו פי פי: לישון באי או להגיע לטיול יום | RAZ TOURS",
      description: "פוקט או קו פי פי? השוואה בין האי הגדול לאיים הקטנים שמולו: איך מגיעים, כמה לילות, למי כל יעד מתאים, ומתי עדיף לישון בפי פי ומתי להגיע לטיול יום.",
      tagline: "האי הגדול מול האיים הקטנים, ומתי מספיק טיול יום",
      image: "photos/phi.jpg",
      short: [
        `פוקט: ${attr(byId.hkt.sum)}`,
        `קו פי פי: ${attr(byId.phi.sum)}`,
        `שניהם בחוף אנדמן, והעונה המומלצת בהם היא ${attr(S.and[0])}.`,
        `מפוקט לקו פי פי: ${attr(conn("hkt", "phi"))}. אפשר להגיע גם לטיול יום בסירה מהירה.`,
      ],
      choose: [
        ["לפי האופי", "פוקט היא אי גדול עם מבחר חופים, מלונות, שופינג ועיר עתיקה. קו פי פי הם איים קטנים עם מצוקי גיר ומים צלולים, בלי כבישים, והולכים בהם ברגל."],
        ["לפי מי נוסע", `פוקט: ${attr(byId.hkt.aud)}. קו פי פי: ${attr(byId.phi.aud)}.`],
        ["לפי אורך השהות", `פוקט: ${nights("hkt")} לילות. קו פי פי: ${nights("phi")} לילות.`],
        ["לפי מה שעושים", `פוקט: ${attr(byId.hkt.hl.slice(0, 3).join(", "))}. קו פי פי: ${attr(byId.phi.hl.slice(0, 3).join(", "))}.`],
        ["טיול יום או לינה", `מי שרוצה בעיקר לראות את המפרצים יכול לצאת מפוקט לטיול יום. מי שרוצה את האווירה של האי בערב ובבוקר יישן בפי פי. ראו <a href="/day-trips-in-thailand/#phuket">טיולי יום מפוקט</a>, <a href="/koh-phi-phi-or-krabi/">קו פי פי או קראבי</a> ו<a href="/krabi-or-phuket/">קראבי או פוקט</a>.`],
      ],
    },
    {
      slug: "ayutthaya-or-kanchanaburi",
      ids: ["ayu", "kan"],
      h1: "איותאיה או קנצ׳נבורי",
      title: "איותאיה או קנצ׳נבורי: לאן נוסעים מבנגקוק? | RAZ TOURS",
      description: "איותאיה או קנצ׳נבורי? השוואה בין שני היעדים הקרובים לבנגקוק: מקדשים עתיקים מול נהר הקוואי ומפלי אראוואן, כמה זמן הנסיעה, כמה לילות ולמי כל יעד מתאים.",
      tagline: "מקדשים עתיקים מול נהר, מפלים והיסטוריה, שניהם קרוב לבנגקוק",
      image: "photos/destination-kan.jpg",
      short: [
        `איותאיה: ${attr(byId.ayu.sum)}`,
        `קנצ׳נבורי: ${attr(byId.kan.sum)}`,
        "איותאיה נמצאת כשעה וחצי מבנגקוק. לקנצ׳נבורי נוסעים כשעתיים וחצי עד שלוש.",
        "בשתיהן נובמבר עד פברואר נעימים יותר לטיול.",
      ],
      choose: [
        ["לפי האופי", "איותאיה היא עיר של מקדשים ושרידים היסטוריים, אתר מורשת עולמית. קנצ׳נבורי משלבת את הגשר על נהר הקוואי והמסילה ההיסטורית עם טבע ומפלים."],
        ["לפי הזמן שיש", `איותאיה מתאימה לטיול יום מבנגקוק או ללילה אחד (${nights("ayu")} לילות). בקנצ׳נבורי כדאי ללון ${nights("kan")} לילות, ולהקדיש יום נפרד למפלי אראוואן.`],
        ["לפי מי נוסע", `איותאיה: ${attr(byId.ayu.aud)}. קנצ׳נבורי: ${attr(byId.kan.aud)}.`],
        ["לפי מה שעושים", `איותאיה: ${attr(byId.ayu.hl.slice(0, 3).join(", "))}. קנצ׳נבורי: ${attr(byId.kan.hl.slice(0, 3).join(", "))}.`],
        ["אפשר לשלב", `בין קנצ׳נבורי לאיותאיה יש הסעה יבשתית, כך שאפשר לבקר בשתיהן באותו טיול. ראו <a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק ויעדים קרובים</a> ו<a href="/temples-in-thailand/">מקדשים בתאילנד</a>.`],
      ],
    },
    {
      slug: "khao-sok-or-khao-lak",
      ids: ["sok", "lak"],
      h1: "קאו סוק או קאו לאק",
      title: "קאו סוק או קאו לאק: יער גשם או חוף, ואיך משלבים | RAZ TOURS",
      description: "קאו סוק או קאו לאק? השוואה בין יער הגשם ואגם צ׳או לאן לבין רצועת החוף השקטה שמצפון לפוקט: כמה לילות, איך מגיעים, למי כל יעד מתאים ואיך משלבים את שניהם.",
      tagline: "יער גשם ואגם מול חוף שקט, במרחק נסיעה קצרה זה מזה",
      image: "photos/destination-lak.jpg",
      short: [
        `קאו סוק: ${attr(byId.sok.sum)}`,
        `קאו לאק: ${attr(byId.lak.sum)}`,
        "הנסיעה בין קאו לאק לקאו סוק אורכת כשעה עד שעה וחצי.",
        `שניהם בצד של חוף אנדמן. העונה המומלצת: ${attr(S.and[0])}.`,
      ],
      choose: [
        ["לפי האופי", "קאו סוק הוא פארק לאומי של יער גשם וצוקי גיר, עם שיט באגם צ׳או לאן. קאו לאק היא רצועת חוף שקטה עם מלונות, שמתאימה כבסיס רגוע."],
        ["לפי אורך השהות", `קאו סוק: ${nights("sok")} לילות. קאו לאק: ${nights("lak")} לילות.`],
        ["לפי מי נוסע", `קאו סוק: ${attr(byId.sok.aud)}. קאו לאק: ${attr(byId.lak.aud)}.`],
        ["לפי מה שעושים", `קאו סוק: ${attr(byId.sok.hl.slice(0, 3).join(", "))}. קאו לאק: ${attr(byId.lak.hl.slice(0, 3).join(", "))}.`],
        ["אפשר לשלב", `זה שילוב נוח: כמה ימי חוף בקאו לאק, ולפניהם או אחריהם קאו סוק. ראו <a href="/andaman-coast/">חוף אנדמן: כל היעדים</a>, <a href="/khao-lak-or-phuket/">קאו לאק או פוקט</a> ו<a href="/nature-in-thailand/">טבע בתאילנד</a>.`],
      ],
    },
    {
      slug: "chiang-mai-or-pai",
      ids: ["cmi", "pai"],
      h1: "צ׳יאנג מאי או פאי",
      title: "צ׳יאנג מאי או פאי: מה ההבדלים ואיך משלבים | RAZ TOURS",
      description: "צ׳יאנג מאי או פאי? השוואה בין העיר הגדולה של הצפון לעיירה הקטנה שבהרים: איך מגיעים, כמה לילות, למי כל יעד מתאים, מה עושים ואיך משלבים את שתיהן.",
      tagline: "העיר הגדולה של הצפון מול העיירה הקטנה שבהרים",
      image: "photos/destination-pai.jpg",
      short: [
        `צ׳יאנג מאי: ${attr(byId.cmi.sum)}`,
        `פאי: ${attr(byId.pai.sum)}`,
        `שתיהן בצפון תאילנד. הזמן המומלץ: ${attr(S.north[0])}.`,
        "מצ׳יאנג מאי לפאי נוסעים במיניוואן או בהסעה פרטית, בכביש הררי ומפותל.",
      ],
      choose: [
        ["לפי האופי", "צ׳יאנג מאי היא עיר עם רובע עתיק, מקדשים ושווקים, ובסיס לטיולי הרים. פאי היא עיירה קטנה בעמק מוקף הרים, עם שוק ערב ותצפיות."],
        ["לפי מי נוסע", `צ׳יאנג מאי: ${attr(byId.cmi.aud)}. פאי: ${attr(byId.pai.aud)}.`],
        ["לפי אורך השהות", `צ׳יאנג מאי: ${nights("cmi")} לילות. פאי: ${nights("pai")} לילות.`],
        ["לפי מה שעושים", `צ׳יאנג מאי: ${attr(byId.cmi.hl.slice(0, 3).join(", "))}. פאי: ${attr(byId.pai.hl.slice(0, 3).join(", "))}.`],
        ["אפשר לשלב", `פאי היא המשך טבעי לצ׳יאנג מאי: נוסעים אליה בכביש וחוזרים באותה דרך. ראו <a href="/northern-thailand/">צפון תאילנד: כל היעדים</a>, <a href="/chiang-mai-or-chiang-rai/">צ׳יאנג מאי או צ׳יאנג ראי</a> ו<a href="/pai-or-chiang-rai/">פאי או צ׳יאנג ראי</a>.`],
      ],
    },
    {
      slug: "koh-samui-or-krabi",
      ids: ["sam", "kbi"],
      h1: "קוסמוי או קראבי",
      title: "קוסמוי או קראבי: מה ההבדלים ואיך בוחרים | RAZ TOURS",
      description: "קוסמוי או קראבי? השוואה בין שני יעדי החוף: מתי העונה בכל אחד, איך מגיעים, כמה לילות, האזורים המרכזיים, אוכל כשר ומה עושים, ואיך בוחרים לפי תאריך הטיסה.",
      tagline: "אי במפרץ מול חוף הצוקים של אנדמן, ואיך בוחרים לפי העונה",
      image: "photos/destination-kbi.jpg",
      short: [
        `קוסמוי: ${attr(byId.sam.sum)}`,
        `קראבי: ${attr(byId.kbi.sum)}`,
        `ההבדל העיקרי הוא העונה. קראבי בחוף אנדמן: העונה המומלצת היא ${attr(S.and[0])}. קוסמוי באיי המפרץ, ומתאים גם בקיץ.`,
        "לשניהם יש טיסות פנים מבנגקוק.",
      ],
      choose: [
        ["לפי התאריך", `בחורף ובחנוכה קראבי בעונה. בחופש הגדול קוסמוי מתאים יותר. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.`],
        ["לפי האופי", "בקראבי הנוף הוא צוקי גיר ושייט בין איים קטנים. קוסמוי הוא אי גדול עם חופים, מסעדות וחיי לילה, ומעבורות לקופנגן ולקו טאו."],
        ["לפי אורך השהות", `בקוסמוי נהוג להישאר ${nights("sam")} לילות, ובקראבי ${nights("kbi")} לילות.`],
        ["עוד השוואות", `ראו <a href="/phuket-or-koh-samui/">פוקט או קוסמוי</a>, <a href="/krabi-or-phuket/">קראבי או פוקט</a> ו<a href="/thailand-islands/">האיים בתאילנד: איזה אי לבחור</a>.`],
      ],
    },
    {
      slug: "pai-or-chiang-rai",
      ids: ["pai", "cri"],
      h1: "פאי או צ׳יאנג ראי",
      title: "פאי או צ׳יאנג ראי: לאן ממשיכים מצ׳יאנג מאי | RAZ TOURS",
      description: "פאי או צ׳יאנג ראי? השוואה בין שני היעדים שממשיכים אליהם מצ׳יאנג מאי בצפון תאילנד: העונה, הדרך, כמה לילות, למי כל יעד מתאים ומה עושים, ואיך בוחרים.",
      tagline: "שני יעדים שממשיכים אליהם מצ׳יאנג מאי, ואיך בוחרים ביניהם",
      image: "photos/destination-pai.jpg",
      short: [
        `פאי: ${attr(byId.pai.sum)}`,
        `צ׳יאנג ראי: ${attr(byId.cri.sum)}`,
        "בשניהם העונה הנעימה היא נובמבר עד פברואר. במרץ–אפריל חם ויש עשן משריפות חקלאיות, ומיוני עד אוקטובר יורד גשם.",
        "לשניהם ממשיכים מצ׳יאנג מאי בכביש: לפאי כשלוש שעות בדרך הררית ומפותלת, ולצ׳יאנג ראי כשלוש עד ארבע שעות.",
      ],
      choose: [
        ["לפי הדרך", "הדרך לפאי הררית עם מאות פיתולים, ומי שסובל מבחילות בנסיעה כדאי שייערך לכך. לצ׳יאנג ראי הדרך נוחה יותר, ויש אליה גם טיסת פנים מבנגקוק."],
        ["לפי האופי", "פאי היא עיירה קטנה בעמק, עם תצפיות, מעיינות חמים ושוק ערב. בצ׳יאנג ראי באים בעיקר למקדשים המיוחדים: המקדש הלבן, המקדש הכחול והבית השחור."],
        ["לפי מי נוסע", `פאי מתאימה ל${attr(byId.pai.aud)}. צ׳יאנג ראי מתאימה ל${attr(byId.cri.aud)}.`],
        ["לפי אורך השהות", `בפאי נהוג להישאר ${nights("pai")} לילות, ובצ׳יאנג ראי ${nights("cri")} לילות.`],
        ["עוד על הצפון", `ראו <a href="/northern-thailand/">צפון תאילנד: יעדים ומסלול</a> ו<a href="/chiang-mai-or-chiang-rai/">צ׳יאנג מאי או צ׳יאנג ראי</a>.`],
      ],
    },
  ];
  for (const v of versusPages) {
    const [n1, n2] = v.ids.map((id) => attr(byId[id].name));
    const vsTable = `<table class="info-weather vs-table"><thead><tr><th scope="col"></th>${v.ids.map((id) => `<th scope="col">${attr(byId[id].name)}</th>`).join("")}</tr></thead><tbody>${vsRows.map(([n, fn]) => `<tr><th scope="row">${n}</th>${v.ids.map((id) => `<td data-label="${attr(byId[id].name)}">${attr(fn(byId[id], GUIDES[id]) || "—")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const vsBlocks = v.ids.map((id) => {
      const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id];
      return `<section class="g-sec" id="${slug}"><h2>${attr(d.name)} בקצרה</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><h3>מה עושים</h3><div class="g-list">${(g.mustSee || []).slice(0, 5).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><h3>מתי לנסוע</h3><ul>${(g.when || []).map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/">למדריך המלא של ${attr(d.name)}</a> · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(d.name)}</a></p></section>`;
    }).join("");
    const vsBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
${v.short.map((x) => `<li>${x}</li>`).join("\n")}
</ul></section>
<section class="g-sec" id="compare"><h2>${n1} מול ${n2}: טבלת השוואה</h2>${vsTable}</section>
<section class="g-sec" id="choose"><h2>איך בוחרים</h2><div class="g-list">
${v.choose.map(([h, x]) => `<div><h4>${h}</h4><p>${x}</p></div>`).join("\n")}
</div><p>מתלבטים? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> ונבנה לכם מסלול, או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${vsBlocks}`;
    // בכל השוואה: שאלה "איפה לישון" לכל אחד משני היעדים, מנתוני האזורים (רק אם עוד אין שאלה כזו)
    FAQ[v.slug] = (FAQ[v.slug] || []).concat(v.ids.filter((id) => AREAS[id] && !(FAQ[v.slug] || []).some(([q]) => q.includes("לישון ב" + byId[id].name.split(" · ")[0]))).map((id) => [`איפה כדאי לישון ב${byId[id].name.split(" · ")[0]}?`, FAQ.__stay(id)]));
    urls.push(page(v, vsBody, `<a href="#short">בקצרה</a><a href="#compare">טבלת השוואה</a><a href="#choose">איך בוחרים</a>${v.ids.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(byId[id].name)}</a>`).join("")}`));
  }

  // כתבה: תאילנד בפעם הראשונה. מרכזת את מה שכבר במדריך: מסלולים לדוגמה, עונות, והשאלות הנפוצות מדף הבית.
  // חדשות תאילנד למטיילים: הידיעות נמצאות ב־tools/news.js
  const NEWS = require("./news");
  const fmt = (d) => { const [y, m, dd] = d.split("-"); return `${+dd}.${+m}.${y}`; };
  const news = {
    slug: "thailand-news",
    h1: "חדשות תאילנד למטיילים",
    title: "חדשות תאילנד למטיילים: טיסות, מלונות חדשים וכניסה לתאילנד | RAZ TOURS",
    description: "חדשות תאילנד למי שמתכנן טיול: טיסות חדשות מישראל, מלונות ומקומות שנפתחו, שינויים בכניסה לתאילנד ועדכונים מהיעדים. כל ידיעה עם תאריך ומקור.",
    tagline: "טיסות, מלונות ומקומות חדשים, וכל מה שהשתנה בכניסה לתאילנד",
    image: "photos/bkk.jpg",
  };
  const nBody = `<section class="g-sec" id="news"><h2 class="sr-only">הידיעות האחרונות</h2><p class="g-lead">ידיעות קצרות ומאומתות למי שמתכנן טיול לתאילנד. כל ידיעה עם תאריך ומקור, ועם קישור למדריך המתאים באתר.</p><div class="g-list news-list">
${NEWS.map((n) => require("./news-card")(n, attr, IMG, GUIDE_SLUGS)).join("\n")}
</div><p>רוצים לתכנן טיול? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  urls.push(page(news, nBody));
  // כתבה: תאילנד בפסח. הדירוג מגיע מטבלת מזג האוויר (info.weather, אפריל), והתאריכים לפי הלוח העברי.
  const pesach = {
    slug: "thailand-passover",
    h1: "תאילנד בפסח",
    title: "תאילנד בפסח 2027: לאן נוסעים, מזג האוויר וליל הסדר | RAZ TOURS",
    description: "טסים לתאילנד בפסח? מזג האוויר באפריל בכל אזור, לאיזה צד של החוף כדאי לנסוע, ליל הסדר בבתי חב״ד בתאילנד, ומה חשוב לסגור מוקדם.",
    tagline: "לאן נוסעים באפריל, ליל הסדר בבתי חב״ד, ומה סוגרים מוקדם",
    image: "photos/destination-sam.jpg",
  };
  const APR = info.weather[3];
  const pToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#seder">ליל הסדר</a><a href="#plan">איך מתכננים</a>`;
  const pBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בשנת 2027 ערב פסח חל ביום רביעי, 21 באפריל, והחג מסתיים ביום רביעי, 28 באפריל.</li>
<li>באפריל איי המפרץ (קוסמוי, קופנגן, קו טאו) מדורגים "${W_LABELS[APR[2]]}". חוף אנדמן (פוקט, קראבי) והצפון מדורגים "${W_LABELS[APR[1]]}".</li>
<li>בתי חב״ד בתאילנד עורכים אירועי ליל סדר בכמה מוקדים ברחבי המדינה. נרשמים מראש.</li>
<li>בחגים הביקוש גבוה, והמקומות בטיסות ובמלונות מתמלאים מוקדם.</li>
</ul><p>רוצים מסלול לפסח? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
<section class="g-sec" id="where"><h2>לאן נוסעים בתאילנד בפסח</h2><div class="g-list">
<div><h3>איי המפרץ: קוסמוי, קופנגן, קו טאו</h3><p>${attr(S.gulf[0])}. לכן אפריל הוא אחד החודשים הטובים לאיים האלה.</p><p>${regLinks("gulf")}</p></div>
<div><h3>חוף אנדמן: פוקט, קראבי, קו פי פי, קאו לאק</h3><p>העונה המומלצת: ${attr(S.and[0])}. אפריל הוא סוף העונה, ועדיין מתאים לימי חוף ושיט.</p><p>${regLinks("and")}</p></div>
<div><h3>בנגקוק והצפון</h3><p>אפריל הוא מהחודשים החמים בשנה. מתכננים את הסיורים לשעות הבוקר ואחר הצהריים המאוחרות. בצפון (צ׳יאנג מאי, צ׳יאנג ראי ופאי) יש באפריל עשן משריפות חקלאיות, ומי שרגיש לזיהום אוויר כדאי שיעדיף את האיים.</p><p>${regLinks("center")} · ${regLinks("north")}</p></div>
</div><p><a href="/best-time-to-visit-thailand/#month-4">תאילנד באפריל: הדירוג המלא</a></p></section>
<section class="g-sec" id="seder"><h2>ליל הסדר בתאילנד</h2><p class="g-lead">בתי חב״ד בתאילנד עורכים אירועי ליל סדר גדולים, בכמה מוקדים ברחבי המדינה. מגיעים אליהם אלפי ישראלים, ולכן נרשמים מראש.</p><p><a href="https://chabadthailand.co.il/shabbat/">להרשמה לשבתות וחגים באתר חב״ד תאילנד</a> · <a href="/kosher/">רשימת הכשר ובתי חב״ד לפי יעד</a></p><p>מי ששומר כשרות לאורך החג בונה את המסלול סביב היעדים שיש בהם בית חב״ד. ראו <a href="/thailand-kosher-trip/">תאילנד לשומרי כשרות</a>.</p></section>
<section class="g-sec" id="plan"><h2>איך מתכננים טיול לתאילנד בפסח</h2><ul>
<li>סוגרים טיסות ומלונות מוקדם, כי בחג הביקוש גבוה.</li>
<li>בוחרים צד אחד של החוף. באפריל שני הצדדים מתאימים, ואיי המפרץ בשיא העונה שלהם.</li>
<li>מחליטים איפה עושים את ליל הסדר, ובונים את המסלול כך שבערב החג תהיו ביעד שיש בו אירוע של חב״ד.</li>
<li>לטיול משפחתי: ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.</li>
</ul></section>`;
  urls.push(page(pesach, pBody, pToc));
  // כתבה: תאילנד בסוכות. אוקטובר: הדירוג מגיע מ־info.weather[9].
  const OCT = info.weather[9];
  const sukkot = {
    slug: "thailand-sukkot",
    h1: "תאילנד בסוכות",
    title: "תאילנד בסוכות 2027: לאן נוסעים ומה מזג האוויר באוקטובר | RAZ TOURS",
    description: "טסים לתאילנד בסוכות? מזג האוויר באוקטובר בכל אזור, למה הצפון ובנגקוק מתאימים יותר בתקופה הזו, איך משלבים חוף, ומה חשוב לסגור מוקדם.",
    tagline: "מזג האוויר באוקטובר, לאן נוסעים, ואיך משלבים חוף",
    image: "photos/destination-cmi.jpg",
  };
  const sToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#beach">ומה עם החוף?</a><a href="#plan">איך מתכננים</a>`;
  const sBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בשנת 2027 ערב סוכות חל ביום שישי, 15 באוקטובר, וחול המועד נמשך עד 22 באוקטובר.</li>
<li>באוקטובר הצפון מדורג "${W_LABELS[OCT[0]]}". חוף אנדמן ואיי המפרץ מדורגים "${W_LABELS[OCT[1]]}".</li>
<li>אוקטובר הוא סוף עונת הגשמים בחוף אנדמן, ובאיי המפרץ הגשמים מתחזקים לקראת סוף השנה.</li>
<li>בחגים הביקוש גבוה, והמקומות בטיסות ובמלונות מתמלאים מוקדם.</li>
</ul><p>רוצים מסלול לסוכות? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
<section class="g-sec" id="where"><h2>לאן נוסעים בתאילנד בסוכות</h2><div class="g-list">
<div><h3>צפון תאילנד: צ׳יאנג מאי, צ׳יאנג ראי, פאי</h3><p>באוקטובר הצפון מדורג "${W_LABELS[OCT[0]]}", והוא היעד המתאים ביותר בתקופה הזו. מנובמבר מתחילה בצפון העונה הקרירה והנוחה ביותר.</p><p>${regLinks("north")}</p></div>
<div><h3>בנגקוק והסביבה</h3><p>${attr(S.center[1])}, ואוקטובר הוא סוף התקופה הזו. בנגקוק משתלבת טוב עם הצפון, בתחילת הטיול או בסופו.</p><p class="reg-links">${regLinks("center")}</p></div>
</div><p><a href="/best-time-to-visit-thailand/#month-10">תאילנד באוקטובר: הדירוג המלא</a></p></section>
<section class="g-sec" id="beach"><h2>ומה עם החוף?</h2><p class="g-lead">אפשר לשלב כמה ימי חוף, ובוחרים את היעד והפעילויות לפי התחזית.</p><div class="g-list">
<div><h3>חוף אנדמן: פוקט, קראבי, קאו לאק</h3><p>העונה המומלצת: ${attr(S.and[0])}. באוקטובר עדיין בעונת הגשמים: ${attr(S.and[1].split(" · ")[1] || "")}.</p><p>${regLinks("and")}</p></div>
<div><h3>איי המפרץ: קוסמוי, קופנגן, קו טאו</h3><p>${attr(S.gulf[1])}</p><p>${regLinks("gulf")}</p></div>
</div></section>
<section class="g-sec" id="plan"><h2>איך מתכננים טיול לתאילנד בסוכות</h2><ul>
<li>סוגרים טיסות ומלונות מוקדם, כי בחג הביקוש גבוה.</li>
<li>בונים את הטיול סביב הצפון ובנגקוק, ומוסיפים ימי חוף רק אם יש זמן.</li>
<li>בשנת 2027 ערב החג חל ביום שישי. מתאימים את מועד הטיסה לשבת ולחג.</li>
<li>שומרי כשרות: בצ׳יאנג מאי, בפאי ובבנגקוק יש בתי חב״ד. ראו <a href="/thailand-kosher-trip/">תאילנד לשומרי כשרות</a>.</li>
</ul></section>`;
  urls.push(page(sukkot, sBody, sToc));

  // כתבה: תאילנד בחופש הגדול (יולי–אוגוסט). הדירוג מגיע מ־info.weather[6..7].
  const JUL = info.weather[6], AUG = info.weather[7];
  const summer = {
    slug: "thailand-summer-vacation",
    h1: "תאילנד בחופש הגדול",
    title: "תאילנד בחופש הגדול: לאן נוסעים ביולי ובאוגוסט | RAZ TOURS",
    description: "טסים לתאילנד בחופש הגדול? מזג האוויר ביולי ובאוגוסט בכל אזור, למה איי המפרץ מתאימים במיוחד בקיץ, מה עושים עם ילדים, ומה חשוב לסגור מוקדם.",
    tagline: "מזג האוויר ביולי ובאוגוסט, ולמה איי המפרץ מתאימים בקיץ",
    image: "photos/destination-pha.jpg",
  };
  const suToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#other">ושאר האזורים</a><a href="#plan">איך מתכננים</a>`;
  const suBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>ביולי ובאוגוסט איי המפרץ (קוסמוי, קופנגן, קו טאו) מדורגים "${W_LABELS[JUL[2]]}". חוף אנדמן והצפון מדורגים "${W_LABELS[JUL[1]]}".</li>
<li>לכן בקיץ בונים את הטיול סביב איי המפרץ, עם כמה ימים בבנגקוק.</li>
<li>החופש הגדול הוא עונת ביקוש של משפחות מישראל, והמקומות בטיסות ובמלונות מתמלאים מוקדם.</li>
</ul><p>רוצים מסלול לקיץ? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
<section class="g-sec" id="where"><h2>לאן נוסעים בתאילנד בקיץ</h2><div class="g-list">
<div><h3>איי המפרץ: קוסמוי, קופנגן, קו טאו</h3><p>${attr(S.gulf[0])}.</p><p>${regLinks("gulf")}</p></div>
<div><h3>בנגקוק</h3><p>${attr(S.center[1])}, אבל העיר מתאימה גם בקיץ: מקדשים, שיט על הנהר ומרכזי קניות ממוזגים. משלבים כמה ימים בתחילת הטיול או בסופו.</p><p><a href="/bangkok/">מדריך בנגקוק</a></p></div>
</div><p><a href="/koh-phangan-or-koh-samui/">קופנגן או קוסמוי: איך בוחרים</a> · <a href="/best-time-to-visit-thailand/#month-7">תאילנד ביולי</a> · <a href="/best-time-to-visit-thailand/#month-8">תאילנד באוגוסט</a></p></section>
<section class="g-sec" id="other"><h2>ושאר האזורים?</h2><div class="g-list">
<div><h3>חוף אנדמן: פוקט, קראבי, קו פי פי</h3><p>ביולי ובאוגוסט זו עונת הגשמים: ${attr(S.and[1].split(" · ")[1] || "")}. יש גם ימים יפים, ובוחרים פעילויות לפי התחזית.</p><p>${regLinks("and")}</p></div>
<div><h3>צפון תאילנד</h3><p>${attr(S.north[1])} היער ירוק, ומתכננים את הטיולים לפי מזג האוויר.</p><p>${regLinks("north")}</p></div>
</div></section>
<section class="g-sec" id="plan"><h2>איך מתכננים טיול לתאילנד בחופש הגדול</h2><ul>
<li>סוגרים טיסות ומלונות מוקדם. בחופש הגדול נוסעות הרבה משפחות.</li>
<li>בוחרים צד אחד של החוף: בקיץ זה איי המפרץ.</li>
<li>בין קוסמוי, קופנגן וקו טאו עוברים במעבורת. את המעבורות מזמינים במקום, בשעה שנוחה לכם.</li>
<li>למשפחות: ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a> ו<a href="/where-to-stay/#koh-samui">איפה לישון בקוסמוי</a>.</li>
</ul></section>`;
  urls.push(page(summer, suBody, suToc));
  const first = {
    slug: "thailand-first-time",
    h1: "תאילנד בפעם הראשונה",
    title: "תאילנד בפעם הראשונה: מאיפה מתחילים ואיך בונים מסלול | RAZ TOURS",
    description: "טסים לתאילנד בפעם הראשונה? כמה ימים צריך, אילו יעדים משלבים, מתי העונה, מה צריך כדי להיכנס, ואיך בונים מסלול ראשון בלי לרוץ בין יעדים.",
    tagline: "כמה ימים, אילו יעדים, מתי לטוס ואיך בונים מסלול ראשון",
    image: "photos/bkk.jpg",
  };
  const faqSec = index.slice(index.indexOf('id="faq"'));
  const homeFaq = [...faqSec.matchAll(/<details class="faq-item"><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p>/g)].map((m) => [m[1].trim(), m[2].trim().replace(homeAnchors, 'href="/#$1"')]);
  const firstRoutes = D.routes.slice(0, 4).filter(([ids]) => ids.every((id) => byId[id] && GUIDE_SLUGS[id]));
  const fBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>לטיול ראשון מומלצים 10–14 ימים: כמה ימים בבנגקוק, ואחר כך הצפון או האיים.</li>
<li>עדיף פחות יעדים ויותר זמן בכל אחד. כל מעבר בין יעדים לוקח חלק מהיום.</li>
<li>בוחרים את צד החוף לפי העונה: חוף אנדמן (פוקט, קראבי) או איי המפרץ (קוסמוי, קופנגן).</li>
<li>לפני הטיסה עוברים על <a href="/entry/">דרישות הכניסה לתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="routes"><h2>מסלולים לדוגמה לטיול ראשון</h2><div class="g-list">${firstRoutes.map(([ids, txt]) => `<div><h4>${ids.map((id) => `<a href="/${GUIDE_SLUGS[id]}/">${attr(byId[id].name)}</a>`).join(" ← ")}</h4><p>${attr(txt)}</p></div>`).join("")}</div><p>לחלוקת לילות מפורטת ראו <a href="/thailand-2-weeks/">מסלול תאילנד לשבועיים</a>.</p></section>
<section class="g-sec" id="when"><h2>מתי לטוס</h2><p class="g-lead">העונה משתנה בין האזורים.</p>${seasonsBlock.replace(/<p><a href="\/info\/#weather">[\s\S]*$/, "")}<p><a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד: דירוג לכל חודש</a></p></section>
<section class="g-sec" id="plan"><h2>איך בונים את המסלול</h2><div class="g-list">
<div><h4>בוחרים יעדים</h4><p>לכל יעד יש <a href="/#guides">מדריך מלא</a>: מה עושים, איך מגיעים וכמה לילות מומלץ.</p></div>
<div><h4>בוחרים איפה לישון</h4><p>בכל יעד יש אזורים שונים מאוד זה מזה. ראו <a href="/where-to-stay/">איפה לישון בתאילנד</a>.</p></div>
<div><h4>מתכננים את המעברים</h4><p>טיסות פנים, העברות ומעבורות. ראו <a href="/transfers/">מעברים בין היעדים</a>.</p></div>
<div><h4>בודקים תקציב</h4><p>ראו <a href="/thailand-trip-cost/">ממה מורכב המחיר של טיול לתאילנד</a>.</p></div>
<div><h4>שומרי כשרות</h4><p>ראו <a href="/thailand-kosher-trip/">תאילנד לשומרי כשרות</a>.</p></div>
</div></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${homeFaq.map(([q, t]) => `<div><h3>${q}</h3><p>${t}</p></div>`).join("")}</div><p>רוצים שנבנה לכם מסלול ראשון? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  // השאלות הנפוצות בכתבה הזו נלקחות מדף הבית ומוצגות בגוף העמוד, ולכן נכנסות לנתונים המובנים בנפרד (טקסט נקי, בלי HTML)
  first.faqSchema = homeFaq.map(([q, a]) => [q.replace(/<[^>]+>/g, ""), a.replace(/<[^>]+>/g, "")]);
  urls.push(page(first, fBody, `<a href="#short">בקצרה</a><a href="#routes">מסלולים לדוגמה</a><a href="#when">מתי לטוס</a><a href="#plan">איך בונים מסלול</a><a href="#faq">שאלות נפוצות</a>`));
  // כתבה: מה לארוז לתאילנד. חשמל ושקעים, לבוש למקדשים, מה אסור להכניס ומה עושים עם תרופות.
  const pack = {
    slug: "what-to-pack-for-thailand",
    h1: "מה לארוז לתאילנד",
    title: "מה לארוז לתאילנד: רשימת ציוד לטיול, לחוף ולמקדשים | RAZ TOURS",
    description: "רשימת ציוד לטיול בתאילנד: מתאם לשקע, לבוש למקדשים, ביגוד לחוף ולצפון, תרופות ומסמכים, ומה אסור להכניס לתאילנד. כל מה שצריך לבדוק לפני שסוגרים את המזוודה.",
    tagline: "מתאם לשקע, לבוש למקדשים, תרופות ומה אסור להכניס",
    image: "photos/hero-krabi.jpg",
  };
  const pToc2 = `<a href="#short">בקצרה</a><a href="#docs">מסמכים וכסף</a><a href="#power">חשמל וטלפון</a><a href="#clothes">ביגוד</a><a href="#health">תרופות ובריאות</a><a href="#banned">מה לא מכניסים</a>`;
  const pBody2 = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>הזרם בתאילנד הוא 220 וולט, כמו בישראל, אבל צריך מתאם לשקע.</li>
<li>למקדשים מגיעים עם כתפיים וברכיים מכוסות.</li>
<li>אורזים קל: חם רוב השנה, ושירותי כביסה יש כמעט בכל מקום.</li>
<li>סיגריות אלקטרוניות אסור להכניס לתאילנד.</li>
</ul><p>לפני הטיסה עוברים גם על <a href="/entry/">דרישות הכניסה לתאילנד</a>.</p></section>
<section class="g-sec" id="docs"><h2>מסמכים וכסף</h2><ul>
<li>דרכון בתוקף, וכרטיס ההגעה הדיגיטלי TDAC שממלאים בשלושת הימים שלפני ההגעה. הפרטים ב<a href="/entry/">עמוד הכניסה לתאילנד</a>.</li>
<li>בנחיתה רשויות ההגירה רשאיות לבקש להציג 20,000 באט לאדם או 40,000 באט למשפחה, או סכום שווה ערך במטבע זר. הבדיקה אקראית, אבל כדאי שהסכום יהיה איתכם.</li>
<li>ביטוח נסיעות לכל הנוסעים, ועותק של הפוליסה בטלפון.</li>
</ul></section>
<section class="g-sec" id="power"><h2>חשמל, טלפון וגלישה</h2><ul>
<li>הזרם בתאילנד הוא 220 וולט, כך שמטענים מהארץ עובדים. השקעים בנויים לתקע עם שני פינים, ולכן מביאים מתאם.</li>
<li>במלונות יש בדרך כלל מעט שקעים בחדר. מפצל קטן עוזר להטעין כמה מכשירים בלילה.</li>
<li>לגלישה: בודקים מראש אם הטלפון תומך ב־eSIM ואם החבילה מכסה את כל ימי הטיול. כל האפשרויות: <a href="/internet-and-sim-in-thailand/">אינטרנט וסים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="clothes"><h2>ביגוד</h2><div class="g-list">
<div><h3>לחוף ולעיר</h3><p>בגדים קלים ונושמים, בגד ים, כובע, משקפי שמש וסנדלים. חם רוב השנה ומחליפים חולצות הרבה, אבל אין צורך להעמיס: אפשר לכבס במקום.</p></div>
<div><h3>למקדשים ולארמון</h3><p>במקדשים מגיעים עם כתפיים וברכיים מכוסות, וחולצים נעליים כשמתבקשים. מכנסיים ארוכים קלים או צעיף גדול שאפשר לכסות בו את הכתפיים פותרים את זה.</p></div>
<div><h3>לצפון בחורף</h3><p>בצ׳יאנג מאי ובפאי הערבים בחורף קרירים. קחו מכנסיים ארוכים ושכבה חמה אחת.</p></div>
<div><h3>בעונת הגשמים</h3><p>מעיל גשם קל או פונצ׳ו, וכיסוי עמיד למים לטלפון. איזה אזור גשום באיזה חודש: <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</p></div>
</div></section>
<section class="g-sec" id="health"><h2>תרופות ובריאות</h2><ul>
<li>תרופות מרשם: שומרים את האריזה המקורית ומביאים עותק מרשם. את החומר הפעיל בודקים מול רשות המזון והתרופות התאילנדית, כי תרופות מסוימות דורשות אישור מראש.</li>
<li>קרם הגנה, תכשיר נגד יתושים ותרופות בסיסיות שאתם רגילים אליהן.</li>
<li>נוסעים עם ילדים? ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.</li>
</ul></section>
<section class="g-sec" id="banned"><h2>מה לא מכניסים לתאילנד</h2><ul>
<li>סיגריות אלקטרוניות, מחסניות ונוזלי מילוי.</li>
<li>תרופות שדורשות אישור מראש ולא קיבלתם עליהן אישור.</li>
</ul><p>בטיסות פנים בתאילנד משקל המזוודה המותר תלוי בכרטיס שנקנה. אם המסלול כולל טיסות פנים, בודקים את זה מראש. רוצים שנבנה לכם את המסלול? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  urls.push(page(pack, pBody2, pToc2));
  // כתבה: תחבורה בתאילנד. מרכזת את "איך מתניידים" מכל מדריכי היעדים (GUIDES[id].getting), בלי עובדות חדשות.

  const LOCAL_KEYS = /^(ב(?!ים$)|רכבת עילית|סירות על הנהר|מוניות ואפליקציות|טוק טוק|השכרת קטנוע|קטנוע$|סירות זנב ארוך)/;
  const moveRows = D.dest
    .filter((d) => GUIDES[d.id] && GUIDE_SLUGS[d.id])
    .map((d) => [d, (GUIDES[d.id].getting || []).filter(([k]) => LOCAL_KEYS.test(k))])
    .filter(([, rows]) => rows.length);
  const bkkMove = (GUIDES.bkk.getting || []).filter(([k]) => LOCAL_KEYS.test(k));
  const move = {
    slug: "getting-around-thailand",
    h1: "תחבורה בתאילנד",
    title: "תחבורה בתאילנד: Grab, טוק טוק, רכבת עילית וסירות | RAZ TOURS",
    description: "איך מתניידים בתאילנד: Grab ו־Bolt, טוק טוק, הרכבת העילית בבנגקוק, סירות זנב ארוך וטנדרים משותפים. מה עובד בכל יעד, ולמה לא כדאי לשכור קטנוע.",
    tagline: "איך מתניידים בתוך כל יעד: אפליקציות, טוק טוק, רכבות וסירות",
    image: "photos/bkk.jpg",
  };
  const mToc = `<a href="#short">בקצרה</a><a href="#bangkok">בבנגקוק</a><a href="#by-dest">לפי יעד</a><a href="#between">בין היעדים</a>`;
  const mBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בבנגקוק, בפוקט ובערים הגדולות הדרך הנוחה היא אפליקציות הסעה כמו Grab: המחיר ידוע מראש.</li>
<li>בטוק טוק ובמונית בלי מונה סוגרים מחיר לפני שנוסעים.</li>
<li>בבנגקוק הרכבת העילית (BTS) והתחתית (MRT) עוקפות את הפקקים.</li>
<li>שכירת קטנוע לא מומלצת ברוב האיים: הכבישים הרריים, ובלי רישיון מתאים הביטוח לא מכסה.</li>
</ul></section>
<section class="g-sec" id="bangkok"><h2>תחבורה בבנגקוק</h2><div class="g-list">${bkkMove.map(([k, v]) => `<div><h3>${attr(k)}</h3><p>${attr(v)}</p></div>`).join("")}</div><p><a href="/bangkok/">מדריך בנגקוק</a> · <a href="/where-to-stay/#bangkok">איפה לישון בבנגקוק</a></p></section>
<section class="g-sec" id="by-dest"><h2>איך מתניידים בכל יעד</h2><div class="g-list">${moveRows
    .filter(([d]) => d.id !== "bkk")
    .map(([d, rows]) => `<div><h3><a href="/${GUIDE_SLUGS[d.id]}/">${attr(d.name)}</a></h3>${rows.map(([k, v]) => `<p><b>${attr(k)}:</b> ${attr(v)}</p>`).join("")}</div>`)
    .join("")}</div></section>
<section class="g-sec" id="between"><h2>ובין היעדים?</h2><p>טיסות פנים, מעבורות והעברות יבשתיות בין היעדים מפורטות בעמוד <a href="/transfers/">מעברים בין היעדים</a>. רוצים שנבנה לכם מסלול עם כל המעברים? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>`;
  urls.push(page(move, mBody, mToc));
  // כתבה: מסלול תאילנד ל־10 ימים (9 לילות). אותו מנגנון כמו מסלול השבועיים: חלוקת לילות לפי הטווח המומלץ לכל יעד.
  const TEN = 9;
  const tenWanted = [["bkk", "hkt"], ["bkk", "hkt", "kbi"], ["bkk", "sam"], ["bkk", "sam", "pha"], ["bkk", "cmi"]];
  const tenRoutes = tenWanted
    .map((ids) => {
      const r = D.routes.find(([x]) => x.join() === ids.join());
      const st = r && allocate(ids, TEN);
      return r && st ? { ids, txt: r[1], st } : null;
    })
    .filter(Boolean);
  const ten = {
    slug: "thailand-10-days",
    h1: "מסלול תאילנד ל־10 ימים",
    title: "מסלול תאילנד ל־10 ימים: מסלולים מומלצים עם חלוקת לילות | RAZ TOURS",
    description: "מסלולים ל־10 ימים בתאילנד: בנגקוק ופוקט, בנגקוק וקוסמוי, שילוב של שני איים או הצפון. לכל מסלול חלוקת לילות, מעברים בין היעדים והעונה המתאימה.",
    tagline: "מסלולים ל־9 לילות, עם חלוקת לילות, מעברים ועונה מתאימה",
    image: "photos/destination-pha.jpg",
  };
  const tenBlocks = tenRoutes
    .map((r, i) => {
      const reg = byId[r.ids[1]].reg;
      let night = 1;
      const stops = r.st
        .map((x, k) => {
          const d = byId[x.id], g = GUIDES[x.id] || {};
          const from = night, to = night + x.n - 1;
          night += x.n;
          const how = k === 0 ? "טיסה מישראל לבנגקוק" : conn(r.ids[k - 1], x.id);
          const ideas = (g.itinerary || []).slice(0, Math.min(2, x.n)).map(([, t]) => `<li>${attr(t)}</li>`).join("");
          return `<div><h4>${attr(d.name)} · ${x.n} לילות (לילות ${from}–${to})</h4>${how ? `<p><b>איך מגיעים:</b> ${attr(how)}</p>` : ""}${ideas ? `<ul>${ideas}</ul>` : ""}<p><a href="/${GUIDE_SLUGS[x.id]}/">למדריך ${attr(d.name)}</a></p></div>`;
        })
        .join("");
      return `<section class="g-sec" id="route-${i + 1}"><h2>מסלול ${i + 1}: ${attr(names(r.ids))}</h2><p class="g-lead">${attr(r.txt)}</p><p><b>העונה המתאימה (${attr(D.regions[reg])}):</b> ${attr(S[reg][0])}. ${attr(S[reg][1])}${/[.]$/.test(S[reg][1]) ? "" : "."}</p><div class="g-list">${stops}</div></section>`;
    })
    .join("");
  const tenToc = `<a href="#short">בקצרה</a>` + tenRoutes.map((r, i) => `<a href="#route-${i + 1}">מסלול ${i + 1}</a>`).join("");
  const tenBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>ב־10 ימים מספיקים שניים, לכל היותר שלושה יעדים. כל מעבר בין יעדים לוקח חלק מהיום.</li>
<li>כל המסלולים כאן הם ל־${TEN} לילות ומתחילים בבנגקוק. חלוקת הלילות היא המלצה, ואפשר לשנות אותה.</li>
<li>בוחרים צד אחד של החוף לפי העונה: חוף אנדמן (פוקט, קראבי) או איי המפרץ (קוסמוי, קופנגן).</li>
<li>יש לכם יותר זמן? ראו <a href="/thailand-2-weeks/">מסלול תאילנד לשבועיים</a>. פחות זמן? ראו <a href="/thailand-1-week/">תאילנד לשבוע</a>.</li>
</ul><div class="g-list">${tenRoutes.map((r, i) => `<div><h4><a href="#route-${i + 1}">מסלול ${i + 1}: ${attr(names(r.ids))}</a></h4><p>${attr(r.txt)}</p></div>`).join("")}</div><p>רוצים מסלול שמותאם לתאריכים ולהרכב שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${tenBlocks}`;
  urls.push(page(ten, tenBody, tenToc));
  // כתבה: כסף בתאילנד. המרה, כספומטים וכרטיס אשראי. בלי מחירים ובלי שערים.
  const money = {
    slug: "money-in-thailand",
    h1: "כסף בתאילנד",
    title: "כסף בתאילנד: איפה להמיר, כספומטים וכרטיס אשראי | RAZ TOURS",
    description: "איך מתנהלים עם כסף בתאילנד: למה לא כדאי להמיר לבאט בארץ, איפה ממירים בשדה ובעיר, איך חוסכים בעמלות כספומט, ובאיזה מטבע לבחור כשמשלמים באשראי.",
    tagline: "איפה להמיר, איך חוסכים בעמלות, ומתי מזומן ומתי אשראי",
    image: "photos/bkk.jpg",
  };
  const moToc = `<a href="#short">בקצרה</a><a href="#exchange">המרת מטבע</a><a href="#atm">כספומטים</a><a href="#cards">כרטיס אשראי</a><a href="#cash">מזומן בנחיתה</a>`;
  const moBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>המטבע בתאילנד הוא הבאט. בשווקים ובעסקים קטנים משלמים במזומן.</li>
<li>לא ממירים לבאט בישראל. ממירים בתאילנד, ובשדה התעופה רק את מה שצריך ליום הראשון.</li>
<li>כספומטים יש כמעט בכל פינה, אבל כל משיכה כרוכה בעמלה קבועה. עדיף למשוך פחות פעמים.</li>
<li>כשמשלמים באשראי, מבקשים חיוב בבאט ולא בשקלים.</li>
</ul></section>
<section class="g-sec" id="exchange"><h2>המרת מטבע</h2><ul>
<li>ההמרה לבאט בישראל משתלמת פחות. מגיעים עם דולרים או שקלים וממירים בתאילנד.</li>
<li>בשדה התעופה בבנגקוק ממירים רק את מה שצריך להתחלה. בערים השער בדרך כלל טוב יותר.</li>
<li>בשדה סוברנבומי יש עמדות המרה גם בקומה התחתונה, ליד הכניסה לרכבת לעיר.</li>
<li>לפי החוק בתאילנד, בהמרת כסף צריך להציג דרכון. קחו אותו איתכם.</li>
<li>בכל עמדה השער מעט שונה, ולכן כדאי להשוות בין כמה עמדות לפני שממירים.</li>
</ul></section>
<section class="g-sec" id="atm"><h2>כספומטים</h2><ul>
<li>כספומטים יש כמעט בכל מקום, גם באיים.</li>
<li>הבנקים בתאילנד גובים עמלה קבועה על כל משיכה, מעבר לעמלה של חברת האשראי בארץ. לכן מושכים סכום גדול יותר בפחות משיכות.</li>
<li>לפני שמאשרים משיכה, בודקים את העמלה ואת שער ההמרה שמופיעים במסך.</li>
<li>בדקו לפני הטיסה שהכרטיס פתוח למשיכות בחו״ל ומה מסגרת המשיכה שלו.</li>
</ul></section>
<section class="g-sec" id="cards"><h2>כרטיס אשראי</h2><ul>
<li>במלונות, בקניונים ובמסעדות גדולות משלמים בכרטיס. בשווקים, בדוכנים ובעסקים קטנים בדרך כלל רק במזומן.</li>
<li>יש עסקים שמוסיפים כמה אחוזים למחיר כשמשלמים בכרטיס. שאלו לפני התשלום.</li>
<li>כשהמסופון מציע לחייב בשקלים, בוחרים בבאט. ההמרה לשקלים במקום כוללת שער גרוע יותר.</li>
<li>אם תרצו להשאיר טיפ, בדקו קודם אם דמי שירות כבר מופיעים בחשבון.</li>
</ul></section>
<section class="g-sec" id="cash"><h2>מזומן בנחיתה</h2><p>רשויות ההגירה רשאיות לבקש להציג 20,000 באט לאדם או 40,000 באט למשפחה, או סכום שווה ערך במטבע זר. הבדיקה אקראית, אבל כדאי שהסכום יהיה איתכם בזמן הנחיתה. הפרטים ב<a href="/entry/">עמוד הכניסה לתאילנד</a>.</p><p>עוד לפני הטיסה: <a href="/what-to-pack-for-thailand/">מה לארוז לתאילנד</a> · <a href="/thailand-trip-cost/">ממה מורכב המחיר של טיול לתאילנד</a>.</p></section>`;
  urls.push(page(money, moBody, moToc));
  // כתבה: האיים בתאילנד. נבנית כולה מנתוני היעדים (תקציר, למי מתאים, לילות, עונה והגעה), כך שהיא מתעדכנת איתם.
  const isl = {
    slug: "thailand-islands",
    h1: "האיים בתאילנד: איזה אי לבחור",
    title: "האיים בתאילנד: איזה אי לבחור, מתי העונה ואיך מגיעים | RAZ TOURS",
    description: "כל האיים בתאילנד במקום אחד: פוקט, קוסמוי, קופנגן, קו טאו, קו פי פי, קו לנטה, קו ליפה, קו צ׳אנג, קו קוד וקו סמט. למי כל אי מתאים, מתי העונה, כמה לילות ואיך מגיעים.",
    tagline: "למי כל אי מתאים, מתי העונה ואיך מגיעים",
    image: "photos/hero-krabi.jpg",
    plan: "מתלבטים בין האיים? נבנה לכם מסלול שמתאים לעונה.",
  };
  const ISL_GROUPS = [
    ["and", "andaman", "איי חוף אנדמן", ["hkt", "phi", "lan", "yao", "lip"]],
    ["gulf", "gulf", "איי המפרץ", ["sam", "pha", "tao"]],
    ["east", "east", "איי המזרח, קרוב לבנגקוק", ["sme", "kol", "cha", "kud"]],
  ].map(([reg, anchor, title, ids]) => [reg, anchor, title, ids.filter((id) => byId[id] && GUIDE_SLUGS[id])]);
  const islIds = ISL_GROUPS.flatMap((g) => g[3]);
  const short = (id) => byId[id].name.split(" · ")[0];
  const islHow = (id) => D.conn[id] || byId[id].acc || "";
  const islNights = (d) => (d.hi ? `${d.lo}–${d.hi} לילות` : "טיול יום מפטאיה");
  const islLinks = (ids) => ids.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join(", ");
  const pick = (fn) => islIds.filter((id) => fn(byId[id]));
  const islFor = [
    ["למשפחות עם ילדים", pick((d) => /משפחות עם ילדים(?! גדולים)/.test(d.aud))],
    ["לזוגות ולמי שמחפש שקט", pick((d) => (d.tags || []).includes("שקט"))],
    ["לחיי לילה ולצעירים", pick((d) => (d.tags || []).includes("חיי לילה"))],
    ["לקיץ ולחופש הגדול", ISL_GROUPS[1][3]],
    ["לחורף ולחנוכה", ISL_GROUPS[0][3]],
    ["לכמה ימי חוף קרוב לבנגקוק", pick((d) => (d.tags || []).includes("קרוב לבנגקוק")).concat(byId.kol ? ["kol"] : []).filter((v, i, a) => a.indexOf(v) === i)],
  ].filter(([, ids]) => ids.length);
  const islTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">אי</th><th scope="col">העונה המומלצת</th><th scope="col">כמה לילות</th><th scope="col">איך מגיעים</th></tr></thead><tbody>${islIds.map((id) => { const d = byId[id]; return `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="העונה המומלצת">${attr(S[d.reg][0].split(". ")[0])}</td><td data-label="כמה לילות">${attr(islNights(d))}</td><td data-label="איך מגיעים">${attr(islHow(id) || "—")}</td></tr>`; }).join("")}</tbody></table>`;
  const islBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>האיים בתאילנד מתחלקים לשלושה אזורים: חוף אנדמן במערב, איי המפרץ, ואיי המזרח שקרובים לבנגקוק.</li>
<li>קודם בוחרים צד לפי העונה, ורק אחר כך אי. בחוף אנדמן העונה המומלצת היא ${attr(S.and[0])}. באיי המפרץ: ${attr(S.gulf[0])}.</li>
<li>עדיף שניים או שלושה איים באותו צד מאשר לקפוץ בין הצדדים: כל מעבר לוקח חלק מהיום.</li>
<li>לא בטוחים? <a href="/#quiz">ענו על כמה שאלות וקבלו מסלול אישי</a>.</li>
</ul></section>
<section class="g-sec" id="who"><h2>איזה אי מתאים למי</h2><div class="g-list">${islFor.map(([t, ids]) => `<div><h3>${t}</h3><p>${islLinks(ids)}</p></div>`).join("")}</div></section>
<section class="g-sec" id="compare"><h2>טבלת האיים: עונה, לילות והגעה</h2>${islTable}</section>
${ISL_GROUPS.map(([reg, anchor, title, ids]) => `<section class="g-sec" id="${anchor}"><h2>${title}</h2><p class="g-lead">העונה המומלצת: ${attr(S[reg][0])}. ${attr(S[reg][1].replace(" · ", ": "))}${/[.!]$/.test(S[reg][1]) ? "" : "."}</p></section>${ids.map((id) => { const d = byId[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><ul><li><b>מתאים ל:</b> ${attr(d.aud)}</li><li><b>כמה לילות:</b> ${attr(islNights(d))}</li>${islHow(id) ? `<li><b>איך מגיעים:</b> ${attr(islHow(id))}</li>` : ""}${(d.hl || []).length ? `<li><b>מה רואים:</b> ${attr(d.hl.slice(0, 4).join(", "))}</li>` : ""}</ul><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; }).join("")}`).join("")}
<section class="g-sec" id="combine"><h2>איך משלבים בין איים</h2><ul>
<li>בחוף אנדמן: ${[["hkt", "phi"], ["phi", "lan"], ["hkt", "yao"], ["lan", "lip"]].filter(([a, b]) => conn(a, b)).map(([a, b]) => `${attr(short(a))} ← ${attr(short(b))}: ${attr(conn(a, b))}`).join("; ")}.</li>
<li>באיי המפרץ: ${[["sam", "pha"], ["pha", "tao"]].filter(([a, b]) => conn(a, b)).map(([a, b]) => `${attr(short(a))} ← ${attr(short(b))}: ${attr(conn(a, b))}`).join("; ")}.</li>
<li>במזרח: ${[["pty", "sme"], ["cha", "kud"]].filter(([a, b]) => conn(a, b)).map(([a, b]) => `${attr(short(a))} ← ${attr(short(b))}: ${attr(conn(a, b))}`).join("; ")}.</li>
<li>כל המעברים בין היעדים: <a href="/transfers/">מעברים בתאילנד</a>. מתלבטים בין שני איים? ראו <a href="/phuket-or-koh-samui/">פוקט או קוסמוי</a>, <a href="/koh-phangan-or-koh-samui/">קופנגן או קוסמוי</a>, <a href="/koh-lanta-or-koh-phi-phi/">קו לנטה או קו פי פי</a> ו<a href="/koh-samet-or-koh-chang/">קו סמט או קו צ׳אנג</a>.</li>
</ul></section>`;
  const islToc = `<a href="#short">בקצרה</a><a href="#who">איזה אי למי</a><a href="#compare">טבלת האיים</a>${ISL_GROUPS.map(([, a, t]) => `<a href="#${a}">${t}</a>`).join("")}<a href="#combine">שילוב בין איים</a>`;
    isl.list = islIds;
  isl.fold = { ids: islIds, open: ["hkt", "sam", "sme"] };
  urls.push(page(isl, islBody, islToc));
  // כתבה: צפון תאילנד. נבנית מנתוני היעדים והמדריכים של צ׳יאנג מאי, צ׳יאנג ראי, פאי וסוקוטאי.
  const north = {
    slug: "northern-thailand",
    h1: "צפון תאילנד: יעדים, מסלול ומתי לנסוע",
    title: "צפון תאילנד: צ׳יאנג מאי, צ׳יאנג ראי, פאי וסוקוטאי | RAZ TOURS",
    description: "מדריך לצפון תאילנד: צ׳יאנג מאי, צ׳יאנג ראי, פאי וסוקוטאי. מה רואים בכל יעד, כמה לילות, מתי העונה, איך מגיעים ואיך משלבים את הצפון עם בנגקוק והאיים.",
    tagline: "צ׳יאנג מאי, צ׳יאנג ראי, פאי וסוקוטאי: מה רואים, מתי ואיך משלבים",
    image: "photos/destination-cmi.jpg",
    plan: "רוצים לשלב את הצפון במסלול? נבנה לכם אותו.",
  };
  const NOR_IDS = ["cmi", "cri", "pai", "skt"].filter((id) => byId[id] && GUIDE_SLUGS[id] && GUIDES[id]);
  const norNights = (id) => `${byId[id].lo}–${byId[id].hi} לילות`;
  const norTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">יעד</th><th scope="col">כמה לילות</th><th scope="col">למי מתאים</th><th scope="col">איך מגיעים</th></tr></thead><tbody>${NOR_IDS.map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="כמה לילות">${norNights(id)}</td><td data-label="למי מתאים">${attr(byId[id].aud)}</td><td data-label="איך מגיעים">${attr(D.conn[id] || byId[id].acc)}</td></tr>`).join("")}</tbody></table>`;
  const norRoutes = [["bkk", "cmi"], ["bkk", "cmi", "cri"]].map((ids) => D.routes.find(([x]) => x.join() === ids.join())).filter(Boolean);
  const norBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>צפון תאילנד הוא הרים, מקדשים, שווקים וטבע ירוק, בלי ים. הבסיס הנוח הוא צ׳יאנג מאי, וממנה ממשיכים לצ׳יאנג ראי ולפאי.</li>
<li>הזמן המומלץ: ${attr(S.north[0])}. ${attr(S.north[1])}</li>
<li>מבנגקוק מגיעים לצ׳יאנג מאי בטיסת פנים של כשעה או ברכבת לילה.</li>
<li>רוב המטיילים משלבים את הצפון עם בנגקוק ועם כמה ימי חוף. ראו <a href="#combine">איך משלבים</a>.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>היעדים בצפון: לילות, קהל והגעה</h2>${norTable}</section>
${NOR_IDS.map((id) => { const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><h3>מה רואים</h3><div class="g-list">${(g.mustSee || []).slice(0, 5).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><h3>מתי לנסוע</h3><ul>${(g.when || []).map((x) => `<li>${attr(x)}</li>`).join("")}</ul>${(g.families || []).length ? `<h3>עם ילדים</h3><ul>${g.families.map(([n, x]) => `<li><b>${attr(n)}:</b> ${attr(x)}</li>`).join("")}</ul>` : ""}<p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; }).join("")}
<section class="g-sec" id="moves"><h2>מעברים בין היעדים בצפון</h2><ul>
${[["cmi", "cri"], ["cmi", "pai"], ["cmi", "skt"]].filter(([a, b]) => byId[a] && byId[b]).map(([a, b]) => { const leg = (GUIDES[b].getting || []).find(([k]) => k.includes("מצ׳יאנג מאי")); return `<li><b>${attr(short(a))} ← ${attr(short(b))}:</b> ${attr(leg ? leg[1] : conn(a, b))}</li>`; }).join("\n")}
<li>כל המעברים: <a href="/transfers/">מעברים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="combine"><h2>איך משלבים את הצפון במסלול</h2><div class="g-list">
${norRoutes.map(([ids, txt]) => `<div><h3>${attr(names(ids))}</h3><p>${attr(txt)}</p></div>`).join("")}
<div><h3>צפון ואחריו חוף</h3><p>מצ׳יאנג מאי ממשיכים לחוף בטיסת פנים, ישירה או דרך בנגקוק, וכך מסיימים את הטיול בים. את צד החוף בוחרים לפי העונה: <a href="/thailand-islands/">האיים בתאילנד</a>.</p></div>
<div><h3>בנגקוק ← סוקוטאי ← צ׳יאנג מאי</h3><p>סוקוטאי נמצאת בדרך בין בנגקוק לצפון: ${attr(D.conn.skt)}, ומשם לצ׳יאנג מאי ${attr(conn("skt", "cmi"))}.</p></div>
</div><p>מתלבטים? ראו <a href="/bangkok-or-chiang-mai/">בנגקוק או צ׳יאנג מאי</a> ו<a href="/chiang-mai-or-chiang-rai/">צ׳יאנג מאי או צ׳יאנג ראי</a>, או <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a>.</p></section>
<section class="g-sec" id="tips"><h2>טיפים לצפון</h2><ul>${[...(GUIDES.cmi.tips || []), (GUIDES.cri.tips || [])[1], (GUIDES.pai.tips || [])[0], (GUIDES.skt.tips || [])[0] && `בסוקוטאי ${GUIDES.skt.tips[0]}`].filter(Boolean).map((x) => `<li>${attr(x)}</li>`).join("")}</ul></section>`;
  const norToc = `<a href="#short">בקצרה</a><a href="#compare">היעדים בצפון</a>${NOR_IDS.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#moves">מעברים</a><a href="#combine">שילוב במסלול</a><a href="#tips">טיפים</a>`;
    north.list = NOR_IDS;
  north.fold = { ids: NOR_IDS, open: ["cmi"] };
  urls.push(page(north, norBody, norToc));
  // כתבה: תאילנד לשבוע (7 לילות). אותו מנגנון כמו מסלול 10 הימים.
  const WK = 7;
  const wkRoutes = [["bkk", "hkt"], ["bkk", "sam"], ["bkk", "cmi"], ["bkk", "hua"], ["bkk", "pty"], ["bkk", "cha"]]
    .map((ids) => {
      const r = D.routes.find(([x]) => x.join() === ids.join());
      const st = r && allocate(ids, WK);
      return r && st ? { ids, txt: r[1], st } : null;
    })
    .filter(Boolean);
  const wk = {
    slug: "thailand-1-week",
    h1: "תאילנד לשבוע: מסלולים מומלצים",
    title: "תאילנד לשבוע: מסלולים ל־7 לילות עם חלוקת לילות ומעברים | RAZ TOURS",
    description: "שבוע בתאילנד: מסלולים ל־7 לילות שמשלבים את בנגקוק עם פוקט, קוסמוי, צ׳יאנג מאי, הואה הין, פטאיה או קו צ׳אנג. לכל מסלול חלוקת לילות, מעבר ועונה מתאימה.",
    tagline: "מסלולים ל־7 לילות, עם חלוקת לילות, מעבר ועונה מתאימה",
    image: "photos/destination-sam.jpg",
  };
  const wkBlocks = wkRoutes
    .map((r, i) => {
      const reg = byId[r.ids[1]].reg;
      let night = 1;
      const stops = r.st
        .map((x, k) => {
          const d = byId[x.id], g = GUIDES[x.id] || {};
          const from = night, to = night + x.n - 1;
          night += x.n;
          const how = k === 0 ? "טיסה מישראל לבנגקוק" : conn(r.ids[k - 1], x.id) || d.acc;
          const ideas = (i > 0 && k === 0 ? [] : g.itinerary || []).slice(0, Math.min(k === 0 ? 2 : 3, x.n)).map(([, t]) => `<li>${attr(t)}</li>`).join("");
          return `<div><h4>${attr(d.name)} · ${x.n} לילות (לילות ${from}–${to})</h4>${how ? `<p><b>איך מגיעים:</b> ${attr(how)}</p>` : ""}${ideas ? `<ul>${ideas}</ul>` : ""}<p><a href="/${GUIDE_SLUGS[x.id]}/">למדריך ${attr(d.name)}</a>${AREAS[x.id] ? ` · <a href="/where-to-stay/#${GUIDE_SLUGS[x.id]}">איפה לישון</a>` : ""}</p></div>`;
        })
        .join("");
      return `<section class="g-sec" id="route-${i + 1}"><h2>מסלול ${i + 1}: ${attr(names(r.ids))}</h2>${picture(IMG[r.ids[1]], byId[r.ids[1]].name)}<p class="g-lead">${attr(r.txt)}</p><p><b>למי מתאים:</b> ${attr(byId[r.ids[1]].aud)}.</p><p><b>העונה המתאימה (${attr(D.regions[reg])}):</b> ${attr(S[reg][0])}. ${attr(S[reg][1].replace(" · ", ": "))}${/[.]$/.test(S[reg][1]) ? "" : "."}</p><div class="g-list">${stops}</div></section>`;
    })
    .join("");
  const wkToc = `<a href="#short">בקצרה</a>` + wkRoutes.map((r, i) => `<a href="#route-${i + 1}">${attr(short(r.ids[1]))}</a>`).join("");
  const wkBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בשבוע בתאילנד מספיקים שני יעדים: בנגקוק ועוד יעד אחד. כל מעבר נוסף לוקח חלק מיום, ובשבוע זה מורגש.</li>
<li>כל המסלולים כאן הם ל־${WK} לילות ומתחילים בבנגקוק. חלוקת הלילות היא המלצה, ואפשר לשנות אותה.</li>
<li>את היעד השני בוחרים לפי העונה: חוף אנדמן (פוקט) בעיקר בחורף, איי המפרץ (קוסמוי) גם בקיץ.</li>
<li>רוצים לחסוך טיסת פנים? הואה הין ופטאיה נמצאות בנסיעה מבנגקוק.</li>
<li>יש לכם יותר זמן? ראו <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-2-weeks/">מסלול לשבועיים</a>.</li>
</ul><div class="g-list">${wkRoutes.map((r, i) => `<div><h4><a href="#route-${i + 1}">מסלול ${i + 1}: ${attr(names(r.ids))}</a></h4><p>${r.st.map((x) => `${attr(short(x.id))} ${x.n} לילות`).join(", ")}. ${attr(r.txt)}</p></div>`).join("")}</div><p>רוצים מסלול שמותאם לתאריכים ולהרכב שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${wkBlocks}`;
  urls.push(page(wk, wkBody, wkToc));
  // כתבה: תאילנד בחנוכה. דצמבר: הדירוג מגיע מ־info.weather[11].
  const DEC = info.weather[11];
  const hanukkah = {
    slug: "thailand-hanukkah",
    h1: "תאילנד בחנוכה",
    title: "תאילנד בחנוכה 2027: לאן נוסעים ומה מזג האוויר בדצמבר | RAZ TOURS",
    description: "טסים לתאילנד בחנוכה? מזג האוויר בדצמבר בכל אזור, למה חוף אנדמן והצפון מתאימים במיוחד, מה עם קוסמוי, הדלקת נרות בבתי חב״ד ומה חשוב לסגור מוקדם.",
    tagline: "מזג האוויר בדצמבר, לאן נוסעים, והדלקת נרות בבתי חב״ד",
    image: "photos/destination-kbi.jpg",
  };
  const hkToc = `<a href="#short">בקצרה</a><a href="#where">לאן נוסעים</a><a href="#gulf">ומה עם קוסמוי?</a><a href="#candles">הדלקת נרות</a><a href="#plan">איך מתכננים</a>`;
  const hkBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בשנת 2027 נר ראשון של חנוכה מדליקים ביום שישי, 24 בדצמבר, והחג מסתיים בשבת, 1 בינואר 2028.</li>
<li>בדצמבר חוף אנדמן (פוקט, קראבי, קאו לאק) מדורג "${W_LABELS[DEC[1]]}" והצפון מדורג "${W_LABELS[DEC[0]]}". איי המפרץ מדורגים "${W_LABELS[DEC[2]]}".</li>
<li>לכן בחנוכה בונים את הטיול סביב חוף אנדמן, בנגקוק והצפון.</li>
<li>סוף דצמבר הוא שיא העונה בתאילנד, והמקומות בטיסות ובמלונות מתמלאים מוקדם.</li>
</ul><p>רוצים מסלול לחנוכה? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
<section class="g-sec" id="where"><h2>לאן נוסעים בתאילנד בחנוכה</h2><div class="g-list">
<div><h3>חוף אנדמן: פוקט, קראבי, קו פי פי, קו לנטה, קאו לאק</h3><p>העונה המומלצת: ${attr(S.and[0])}, ודצמבר נמצא בלב העונה. זה הזמן לימי חוף ולשיט בין האיים.</p><p>${regLinks("and")}</p></div>
<div><h3>צפון תאילנד: צ׳יאנג מאי, צ׳יאנג ראי, פאי</h3><p>${attr(S.north[0])}. בערבים ובבקרים קריר, וכדאי לקחת שכבה חמה. ראו <a href="/northern-thailand/">צפון תאילנד: יעדים ומסלול</a>.</p><p>${regLinks("north")}</p></div>
<div><h3>בנגקוק והסביבה</h3><p>${attr(S.center[0])}. בנגקוק משתלבת בתחילת הטיול או בסופו.</p><p class="reg-links">${regLinks("center")}</p></div>
<div><h3>איי המזרח: קו סמט, קו צ׳אנג, קו קוד</h3><p>${attr(S.east[0])}. מתאים למי שרוצה חוף בנסיעה מבנגקוק, בלי טיסת פנים.</p><p>${regLinks("east")}</p></div>
</div><p><a href="/best-time-to-visit-thailand/#month-12">תאילנד בדצמבר: הדירוג המלא</a></p></section>
<section class="g-sec" id="gulf"><h2>ומה עם קוסמוי וקופנגן?</h2><p class="g-lead">${attr(S.gulf[1])}</p><p>מי שרוצה בכל זאת את איי המפרץ בחנוכה בוחר יעד ופעילויות לפי התחזית. ברוב המקרים חוף אנדמן מתאים יותר בתקופה הזו. ראו <a href="/phuket-or-koh-samui/">פוקט או קוסמוי</a> ו<a href="/thailand-islands/">האיים בתאילנד: איזה אי לבחור</a>.</p><p>${regLinks("gulf")}</p></section>
<section class="g-sec" id="candles"><h2>הדלקת נרות חנוכה בתאילנד</h2><p class="g-lead">בתי חב״ד פועלים ב${attr(D.dest.filter((d) => d.chabad).map((d) => d.name.split(" · ")[0]).join(", "))}. כדאי לבדוק מראש מול הבית ביעד שלכם את מועדי הדלקת הנרות ואירועי החג.</p><p><a href="https://chabadthailand.co.il/shabbat/">להרשמה לשבתות וחגים באתר חב״ד תאילנד</a> · <a href="/kosher/">רשימת הכשר ובתי חב״ד לפי יעד</a></p><p>בשנת 2027 נר ראשון ונר שמיני חלים בערבי שבת. מי ששומר שבת מתאים את מועדי הטיסות והמעברים. ראו <a href="/thailand-kosher-trip/">תאילנד לשומרי כשרות</a>.</p></section>
<section class="g-sec" id="plan"><h2>איך מתכננים טיול לתאילנד בחנוכה</h2><ul>
<li>סוגרים טיסות ומלונות מוקדם. חנוכה 2027 חל בסוף דצמבר, יחד עם חופשות סוף השנה בעולם, והביקוש גבוה במיוחד.</li>
<li>בוחרים את חוף אנדמן לימי החוף, ומשלבים בנגקוק או את הצפון.</li>
<li>לטיול משפחתי: ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.</li>
<li>כמה ימים יש לכם? ראו <a href="/thailand-1-week/">תאילנד לשבוע</a>, <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-2-weeks/">מסלול לשבועיים</a>.</li>
</ul></section>`;
  urls.push(page(hanukkah, hkBody, hkToc));
  // כתבה: טיולי יום מבנגקוק. נבנית מפרק טיולי היום במדריך בנגקוק ומנתוני היעדים הקרובים.
  const dtFrom = (id) => ((GUIDES[id].getting || []).find(([k]) => k === "מבנגקוק") || [])[1] || D.conn[id] || byId[id].acc;
  const DT_DAY = ["ayu", "kan"].filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id]);
  const DT_STAY = ["pty", "hua", "sme"].filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id]);
  const dtMarkets = (GUIDES.bkk.dayTrips || []).find(([k]) => k.includes("שוק"));
  const dayTrips = {
    slug: "day-trips-from-bangkok",
    h1: "טיולי יום מבנגקוק",
    title: "טיולי יום מבנגקוק: איותאיה, קנצ׳נבורי והשווקים | RAZ TOURS",
    description: "לאן יוצאים מבנגקוק ליום אחד או ללילה: איותאיה, קנצ׳נבורי והגשר על נהר הקוואי, השוק הצף ושוק הרכבת, וגם פטאיה, הואה הין וקו סמט. כמה זמן נסיעה ומה רואים.",
    tagline: "לאן יוצאים ליום אחד או ללילה, כמה זמן נוסעים ומה רואים",
    image: "photos/destination-ayu.jpg",
    plan: "רוצים לשלב טיול יום במסלול? נבנה לכם אותו.",
  };
  const dtCard = (id, extra) => { const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><ul><li><b>איך מגיעים מבנגקוק:</b> ${attr(dtFrom(id))}</li><li><b>כמה זמן:</b> ${attr(extra)}</li></ul><h3>מה רואים</h3><div class="g-list">${(g.mustSee || []).slice(0, 4).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; };
  const dtTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">יעד</th><th scope="col">איך מגיעים מבנגקוק</th><th scope="col">כמה זמן להקדיש</th></tr></thead><tbody>${[...DT_DAY, ...DT_STAY].map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="איך מגיעים מבנגקוק">${attr(dtFrom(id))}</td><td data-label="כמה זמן להקדיש">${byId[id].lo}–${byId[id].hi} לילות${DT_DAY.includes(id) ? ", או טיול יום" : ""}</td></tr>`).join("")}</tbody></table>`;
  const dtBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>מבנגקוק יוצאים בקלות ליום אחד: לאיותאיה, לשווקים הצפים או לקנצ׳נבורי.</li>
<li>איותאיה היא הקרובה ביותר: ${attr(dtFrom("ayu"))}</li>
<li>קנצ׳נבורי רחוקה יותר, ועדיף להקדיש לה לילה: ${attr(byId.kan.sum)}</li>
<li>רוצים ים בלי טיסת פנים? פטאיה, הואה הין וקו סמט נמצאות בנסיעה מבנגקוק, ומתאימות ללילה או יותר.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>היעדים הקרובים לבנגקוק</h2>${dtTable}</section>
${DT_DAY.map((id) => dtCard(id, id === "ayu" ? "יום אחד מספיק. מי שרוצה לטייל בקצב רגוע נשאר לילה." : "יום ארוך, או לילה אחד. למפלי אראוואן מקדישים יום נפרד.")).join("")}
${dtMarkets ? `<section class="g-sec" id="markets"><h2>השוק הצף ושוק הרכבת</h2><p class="g-lead">${attr(dtMarkets[0])}: ${attr(dtMarkets[1])}</p><p>כדאי לצאת מוקדם בבוקר. <a href="/bangkok/#trips">עוד טיולי יום במדריך בנגקוק</a></p></section>` : ""}
<section class="g-sec" id="beach"><h2>חוף קרוב לבנגקוק</h2><p class="g-lead">שלושה יעדי חוף שמגיעים אליהם מבנגקוק בנסיעה, בלי טיסת פנים. מתאימים ללילה אחד או יותר, ופחות לטיול של יום.</p></section>
${DT_STAY.map((id) => dtCard(id, `${byId[id].lo}–${byId[id].hi} לילות`)).join("")}
<section class="g-sec" id="tips"><h2>איך מתכננים טיול יום מבנגקוק</h2><ul>
<li>יוצאים מוקדם בבוקר, לפני החום והפקקים.</li>
<li>הכי נוח עם נהג פרטי ליום או בסיור מאורגן. לאיותאיה ולקנצ׳נבורי אפשר להגיע גם ברכבת.</li>
<li>לא דוחסים שני יעדים רחוקים ליום אחד. את השוק הצף ואת שוק הרכבת כן אפשר לשלב באותו בוקר.</li>
<li>למקדשים באיותאיה מגיעים עם כתפיים וברכיים מכוסות.</li>
<li>כמה לילות בבנגקוק ואיפה לישון: <a href="/bangkok/">מדריך בנגקוק</a> ו<a href="/where-to-stay/#bangkok">איפה לישון בבנגקוק</a>. ההמשך מבנגקוק: <a href="/pattaya-or-hua-hin/">פטאיה או הואה הין</a> ו<a href="/thailand-1-week/">תאילנד לשבוע</a>.</li>
</ul></section>`;
  const dtToc = `<a href="#short">בקצרה</a><a href="#compare">היעדים הקרובים</a>${DT_DAY.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#markets">השווקים</a><a href="#beach">חוף קרוב</a>${DT_STAY.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">תכנון</a>`;
    dayTrips.list = [...DT_DAY, ...DT_STAY];
  dayTrips.fold = { ids: [...DT_DAY, ...DT_STAY], open: ["ayu"] };
  urls.push(page(dayTrips, dtBody, dtToc));
  // כתבה: חוף אנדמן. נבנית מנתוני היעדים והמדריכים של פוקט, קראבי, קו פי פי, קו לנטה, קאו לאק, קאו סוק, קו יאו נוי וקו ליפה.
  const andm = {
    slug: "andaman-coast",
    h1: "חוף אנדמן: יעדים, מסלול ומתי לנסוע",
    title: "חוף אנדמן בתאילנד: פוקט, קראבי, קו פי פי ועוד | RAZ TOURS",
    description: "מדריך לחוף אנדמן בדרום תאילנד: פוקט, קראבי, קו פי פי, קו לנטה, קאו לאק, קאו סוק, קו יאו נוי וקו ליפה. מה יש בכל יעד, כמה לילות, מתי העונה ואיך עוברים ביניהם.",
    tagline: "פוקט, קראבי, קו פי פי, קו לנטה ועוד: מה יש בכל יעד ואיך משלבים",
    image: "photos/destination-lan.jpg",
    plan: "רוצים מסלול בחוף אנדמן? נבנה לכם אותו.",
  };
  const AND_IDS = ["hkt", "kbi", "phi", "lan", "lak", "sok", "yao", "lip"].filter((id) => byId[id] && GUIDE_SLUGS[id] && GUIDES[id]);
  const andHow = (id) => D.conn[id] || ({ phi: "מעבורת או סירה מפוקט או מקראבי", lan: "נסיעה מנמל התעופה של קראבי, כולל מעבר קצר לאי", lak: "טיסה לפוקט והסעה צפונה, כשעה עד שעה וחצי", sok: conn("bkk", "sok") })[id] || byId[id].acc;
  const andTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">יעד</th><th scope="col">כמה לילות</th><th scope="col">למי מתאים</th><th scope="col">איך מגיעים</th></tr></thead><tbody>${AND_IDS.map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="כמה לילות">${byId[id].lo}–${byId[id].hi} לילות</td><td data-label="למי מתאים">${attr(byId[id].aud)}</td><td data-label="איך מגיעים">${attr(andHow(id))}</td></tr>`).join("")}</tbody></table>`;
  const andRoutes = [["bkk", "hkt"], ["bkk", "hkt", "kbi"], ["bkk", "kbi", "lan"], ["bkk", "hkt", "phi", "kbi"]].map((ids) => D.routes.find(([x]) => x.join() === ids.join())).filter(Boolean);
  const andLegs = [["hkt", "kbi"], ["hkt", "phi"], ["phi", "kbi"], ["kbi", "lan"], ["hkt", "lak"], ["lak", "sok"], ["hkt", "yao"], ["kbi", "yao"], ["lan", "lip"]].filter(([a, b]) => byId[a] && byId[b] && conn(a, b));
  const andBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>חוף אנדמן הוא הצד המערבי של דרום תאילנד: צוקי גיר, מים צלולים ואיים שעוברים ביניהם בסירה.</li>
<li>העונה המומלצת: ${attr(S.and[0])}. ${attr(S.and[1].replace(" · ", ": "))}.</li>
<li>שני שערי הכניסה הם פוקט וקראבי, ולשניהם יש טיסות פנים מבנגקוק. לפוקט יש גם טיסות ישירות מישראל.</li>
<li>בוחרים שניים או שלושה יעדים קרובים, ועוברים ביניהם בסירה או בכביש. ראו <a href="#moves">מעברים</a>.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>היעדים בחוף אנדמן: לילות, קהל והגעה</h2>${andTable}</section>
${AND_IDS.map((id) => { const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><h3>מה רואים</h3><div class="g-list">${(g.mustSee || []).slice(0, 4).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; }).join("")}
<section class="g-sec" id="moves"><h2>מעברים בין היעדים בחוף אנדמן</h2><ul>
${andLegs.map(([a, b]) => `<li><b>${attr(short(a))} ← ${attr(short(b))}:</b> ${attr(conn(a, b))}</li>`).join("\n")}
<li>כל המעברים: <a href="/transfers/">מעברים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="combine"><h2>מסלולים בחוף אנדמן</h2><div class="g-list">
${andRoutes.map(([ids, txt]) => `<div><h3>${attr(names(ids))}</h3><p>${attr(txt)}</p></div>`).join("")}
</div><p>חלוקת לילות לכל מסלול: <a href="/thailand-1-week/">תאילנד לשבוע</a>, <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-2-weeks/">מסלול לשבועיים</a>. מתלבטים בין יעדים? ראו <a href="/krabi-or-phuket/">קראבי או פוקט</a>, <a href="/koh-phi-phi-or-krabi/">קו פי פי או קראבי</a>, <a href="/koh-lanta-or-koh-phi-phi/">קו לנטה או קו פי פי</a>, <a href="/khao-lak-or-phuket/">קאו לאק או פוקט</a> ו<a href="/koh-lipe-or-koh-lanta/">קו ליפה או קו לנטה</a>.</p></section>
<section class="g-sec" id="summer"><h2>ומה בקיץ?</h2><p class="g-lead">${attr(S.and[1].replace(" · ", ": "))}. בקיץ מתאימים יותר איי המפרץ: ${attr(S.gulf[0])}.</p><p><a href="/gulf-islands/">איי המפרץ: קוסמוי, קופנגן וקו טאו</a> · <a href="/thailand-islands/">האיים בתאילנד: איזה אי לבחור</a> · <a href="/phuket-or-koh-samui/">פוקט או קוסמוי</a> · <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a></p></section>`;
  const andToc = `<a href="#short">בקצרה</a><a href="#compare">היעדים</a>${AND_IDS.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#moves">מעברים</a><a href="#combine">מסלולים</a><a href="#summer">ומה בקיץ?</a>`;
    andm.list = AND_IDS;
  andm.fold = { ids: AND_IDS, open: ["hkt"] };
  urls.push(page(andm, andBody, andToc));
  // כתבה: איי המפרץ. נבנית מנתוני היעדים והמדריכים של קוסמוי, קופנגן וקו טאו.
  const gulf = {
    slug: "gulf-islands",
    h1: "איי המפרץ: קוסמוי, קופנגן וקו טאו",
    title: "איי המפרץ בתאילנד: קוסמוי, קופנגן וקו טאו | RAZ TOURS",
    description: "מדריך לאיי מפרץ תאילנד: קוסמוי, קופנגן וקו טאו. מה יש בכל אי, כמה לילות, למה הם מתאימים במיוחד בקיץ, איך מגיעים ואיך עוברים ביניהם במעבורת.",
    tagline: "שלושה איים שכנים שמתאימים גם בקיץ, ואיך משלבים ביניהם",
    image: "photos/destination-pha.jpg",
    plan: "רוצים מסלול באיי המפרץ? נבנה לכם אותו.",
  };
  const GULF_IDS = ["sam", "pha", "tao"].filter((id) => byId[id] && GUIDE_SLUGS[id] && GUIDES[id]);
  const gulfHow = (id) => D.conn[id] || ({ pha: "מעבורת מקוסמוי", tao: "מעבורת מקוסמוי, מקופנגן או מצ׳ומפון" })[id] || byId[id].acc;
  const gulfTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">אי</th><th scope="col">כמה לילות</th><th scope="col">למי מתאים</th><th scope="col">איך מגיעים</th></tr></thead><tbody>${GULF_IDS.map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="כמה לילות">${byId[id].lo}–${byId[id].hi} לילות</td><td data-label="למי מתאים">${attr(byId[id].aud)}</td><td data-label="איך מגיעים">${attr(gulfHow(id))}</td></tr>`).join("")}</tbody></table>`;
  const gulfRoutes = [["bkk", "sam"], ["bkk", "sam", "pha"], ["bkk", "sam", "pha", "tao"]].map((ids) => D.routes.find(([x]) => x.join() === ids.join())).filter(Boolean);
  const gulfLeg = (id, key) => ((GUIDES[id].getting || []).find(([k]) => k.includes(key)) || [])[1];
  const gulfBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>קוסמוי, קופנגן וקו טאו הם שלושה איים שכנים במפרץ תאילנד, ועוברים ביניהם במעבורת.</li>
<li>העונה: ${attr(S.gulf[0])}. ${attr(S.gulf[1])}</li>
<li>לכן הם הבחירה הטבעית לחופש הגדול, כשבחוף אנדמן הים גלי יותר.</li>
<li>שער הכניסה הוא קוסמוי, שיש בו שדה תעופה. לקופנגן ולקו טאו ממשיכים במעבורת.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>שלושת האיים: לילות, קהל והגעה</h2>${gulfTable}</section>
${GULF_IDS.map((id) => { const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><h3>מה רואים</h3><div class="g-list">${(g.mustSee || []).slice(0, 5).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><h3>מתי לנסוע</h3><ul>${(g.when || []).filter((x) => !/מחירים/.test(x)).map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; }).join("")}
<section class="g-sec" id="moves"><h2>איך מגיעים ואיך עוברים בין האיים</h2><ul>
<li><b>לקוסמוי:</b> ${attr((gulfLeg("sam", "מישראל") || D.conn.sam).replace("אין טיסה ישירה לקוסמוי. ", ""))}</li>
${gulfLeg("pha", "מעבורת מקוסמוי") ? `<li><b>קוסמוי ← קופנגן:</b> מעבורת, ${attr(gulfLeg("pha", "מעבורת מקוסמוי"))}</li>` : ""}
${gulfLeg("tao", "מקוסמוי") ? `<li><b>לקו טאו מקוסמוי ומקופנגן:</b> ${attr(gulfLeg("tao", "מקוסמוי"))}</li>` : ""}
${gulfLeg("tao", "מבנגקוק") ? `<li><b>לקו טאו מבנגקוק:</b> ${attr(gulfLeg("tao", "מבנגקוק"))}</li>` : ""}
<li>כל המעברים: <a href="/transfers/">מעברים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="combine"><h2>מסלולים באיי המפרץ</h2><div class="g-list">
${gulfRoutes.map(([ids, txt]) => `<div><h3>${attr(names(ids))}</h3><p>${attr(txt)}</p></div>`).join("")}
</div><p>חלוקת לילות לכל מסלול: <a href="/thailand-1-week/">תאילנד לשבוע</a>, <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-2-weeks/">מסלול לשבועיים</a>. מתלבטים? ראו <a href="/koh-phangan-or-koh-samui/">קופנגן או קוסמוי</a>, <a href="/koh-tao-or-koh-phangan/">קו טאו או קופנגן</a> ו<a href="/phuket-or-koh-samui/">פוקט או קוסמוי</a>.</p></section>
<section class="g-sec" id="winter"><h2>ומה בחורף?</h2><p class="g-lead">${attr(S.gulf[1])} בתקופה הזו מתאים יותר חוף אנדמן: ${attr(S.and[0])}.</p><p><a href="/andaman-coast/">חוף אנדמן: יעדים ומסלול</a> · <a href="/thailand-summer-vacation/">תאילנד בחופש הגדול</a> · <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a></p></section>`;
  const gulfToc = `<a href="#short">בקצרה</a><a href="#compare">שלושת האיים</a>${GULF_IDS.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#moves">הגעה ומעבורות</a><a href="#combine">מסלולים</a><a href="#winter">ומה בחורף?</a>`;
    gulf.list = GULF_IDS;
  gulf.fold = { ids: GULF_IDS, open: ["sam"] };
  urls.push(page(gulf, gulfBody, gulfToc));
  // כתבה: החוף המזרחי. נבנית מנתוני היעדים והמדריכים של פטאיה, קו לאן, קו סמט, קו צ׳אנג וקו קוד.
  const east = {
    slug: "eastern-thailand",
    h1: "החוף המזרחי: פטאיה, קו סמט, קו צ׳אנג וקו קוד",
    title: "החוף המזרחי של תאילנד: פטאיה, קו סמט, קו צ׳אנג | RAZ TOURS",
    description: "מדריך לחוף המזרחי של תאילנד: פטאיה, קו לאן, קו סמט, קו צ׳אנג וקו קוד. יעדי חוף שמגיעים אליהם מבנגקוק בנסיעה: מה יש בכל יעד, כמה לילות, מתי העונה ואיך מגיעים.",
    tagline: "יעדי חוף שמגיעים אליהם מבנגקוק בנסיעה, ואיך משלבים ביניהם",
    image: "photos/destination-cha.jpg",
    plan: "רוצים חופשת חוף קרוב לבנגקוק? נבנה לכם מסלול.",
  };
  const EAST_IDS = ["pty", "kol", "sme", "cha", "kud"].filter((id) => byId[id] && GUIDE_SLUGS[id] && GUIDES[id]);
  const eastHow = (id) => ((GUIDES[id].getting || []).find(([k]) => k === "מבנגקוק" || k === "מפטאיה") || [])[1] || D.conn[id] || byId[id].acc;
  const eastNights = (id) => (byId[id].hi ? `${byId[id].lo}–${byId[id].hi} לילות` : "טיול יום מפטאיה");
  const eastTable = `<table class="info-weather vs-table"><thead><tr><th scope="col">יעד</th><th scope="col">כמה לילות</th><th scope="col">למי מתאים</th><th scope="col">איך מגיעים</th></tr></thead><tbody>${EAST_IDS.map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td data-label="כמה לילות">${eastNights(id)}</td><td data-label="למי מתאים">${attr(byId[id].aud)}</td><td data-label="איך מגיעים">${attr(eastHow(id))}</td></tr>`).join("")}</tbody></table>`;
  const eastRoutes = [["bkk", "pty"], ["bkk", "cha"]].map((ids) => D.routes.find(([x]) => x.join() === ids.join())).filter(Boolean);
  const eastBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>החוף המזרחי הוא יעדי החוף הקרובים לבנגקוק. מגיעים אליהם בנסיעה, ולאיים ממשיכים במעבורת.</li>
<li>העונה: ${attr(S.east[0])}. ${attr(S.east[1])}.</li>
<li>פטאיה וקו סמט מתאימות לכמה ימי חוף קצרים. קו צ׳אנג וקו קוד רחוקים יותר, ומתאימים לחופשה שקטה וארוכה יותר.</li>
<li>לקו קוד אפשר להגיע גם בטיסת פנים לטראט.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>היעדים בחוף המזרחי: לילות, קהל והגעה</h2>${eastTable}</section>
${EAST_IDS.map((id) => { const d = byId[id], g = GUIDES[id], slug = GUIDE_SLUGS[id]; return `<section class="g-sec" id="${slug}"><h2>${attr(short(id))}</h2>${picture(IMG[id], d.name)}<p class="g-lead">${attr(d.sum)}</p><h3>מה רואים</h3><div class="g-list">${(g.mustSee || []).slice(0, 4).map(([n, x]) => `<div><h4>${attr(n)}</h4><p>${attr(x)}</p></div>`).join("")}</div><h3>מתי לנסוע</h3><ul>${(g.when || []).map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></section>`; }).join("")}
<section class="g-sec" id="moves"><h2>מעברים בין היעדים</h2><ul>
${[["pty", "sme"], ["cha", "kud"]].filter(([a, b]) => conn(a, b)).map(([a, b]) => `<li><b>${attr(short(a))} ← ${attr(short(b))}:</b> ${attr(conn(a, b))}</li>`).join("\n")}
<li><b>פטאיה ← קו לאן:</b> ${attr(((GUIDES.kol.getting || []).find(([k]) => k === "מפטאיה") || [])[1] || byId.kol.acc)}</li>
<li>כל המעברים: <a href="/transfers/">מעברים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="combine"><h2>איך משלבים במסלול</h2><div class="g-list">
${eastRoutes.map(([ids, txt]) => `<div><h3>${attr(names(ids))}</h3><p>${attr(txt)}</p></div>`).join("")}
<div><h3>קו צ׳אנג ← קו קוד</h3><p>שני איים שקטים באותו אזור: ${attr(conn("cha", "kud"))}.</p></div>
</div><p>חלוקת לילות: <a href="/thailand-1-week/">תאילנד לשבוע</a>. מתלבטים? ראו <a href="/pattaya-or-hua-hin/">פטאיה או הואה הין</a> ו<a href="/koh-samet-or-koh-chang/">קו סמט או קו צ׳אנג</a>. עוד יעדים קרובים לבנגקוק: <a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק</a>.</p></section>`;
  const eastToc = `<a href="#short">בקצרה</a><a href="#compare">היעדים</a>${EAST_IDS.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#moves">מעברים</a><a href="#combine">שילוב במסלול</a>`;
    east.list = EAST_IDS;
  east.fold = { ids: EAST_IDS, open: ["pty"] };
  urls.push(page(east, eastBody, eastToc));
  // כתבה: תאילנד ל־3 שבועות (20 לילות). משלבת צפון ואיים. חלוקת הלילות באותו מנגנון (allocate) לפי הטווח המומלץ לכל יעד.
  const W3 = 20;
  const w3Conn = (a, b) => conn(a, b) || (a === "cmi" || b === "cmi" ? "טיסת פנים מצ׳יאנג מאי, ישירה או דרך בנגקוק" : "");
  const w3Routes = [
    [["bkk", "cmi", "hkt", "kbi"], "צפון ואחריו חוף אנדמן: עיר, הרים ומקדשים, ואז שני בסיסי חוף עם מעבר יבשתי ביניהם.", "and"],
    [["bkk", "cmi", "sam", "pha"], "צפון ואחריו איי המפרץ: מתאים במיוחד לקיץ ולחופש הגדול.", "gulf"],
    [["bkk", "hkt", "phi", "kbi", "lan"], "חוף אנדמן לעומק: ארבעה יעדים עם שיט ביניהם, בקצב רגוע.", "and"],
    [["bkk", "cmi", "sam", "pha", "tao"], "צפון ושלושת איי המפרץ, עם זמן לשנורקל בקו טאו.", "gulf"],
  ]
    .map(([ids, txt, reg]) => ({ ids, txt, reg, st: ids.every((id) => byId[id]) && allocate(ids, W3) }))
    .filter((r) => r.st);
  const w3 = {
    slug: "thailand-3-weeks",
    h1: "מסלול תאילנד ל־3 שבועות",
    title: "מסלול תאילנד ל־3 שבועות: צפון ואיים, עם חלוקת לילות | RAZ TOURS",
    description: "מסלולים ל־3 שבועות בתאילנד שמשלבים את בנגקוק, צ׳יאנג מאי והאיים: חוף אנדמן בחורף או איי המפרץ בקיץ. לכל מסלול חלוקת לילות, מעברים בין היעדים והעונה המתאימה.",
    tagline: "מסלולים ל־20 לילות שמשלבים צפון ואיים, עם חלוקת לילות ומעברים",
    image: "photos/destination-cmi.jpg",
  };
  const w3Blocks = w3Routes
    .map((r, i) => {
      let night = 1;
      const stops = r.st
        .map((x, k) => {
          const d = byId[x.id], g = GUIDES[x.id] || {};
          const from = night, to = night + x.n - 1;
          night += x.n;
          const how = k === 0 ? "טיסה מישראל לבנגקוק" : w3Conn(r.ids[k - 1], x.id);
          const ideas = (i > 0 && k === 0 ? [] : g.itinerary || []).slice(0, Math.min(3, x.n)).map(([, t]) => `<li>${attr(t)}</li>`).join("");
          return `<div><h4>${attr(d.name)} · ${x.n} לילות (לילות ${from}–${to})</h4>${how ? `<p><b>איך מגיעים:</b> ${attr(how)}</p>` : ""}${ideas ? `<ul>${ideas}</ul>` : ""}<p><a href="/${GUIDE_SLUGS[x.id]}/">למדריך ${attr(d.name)}</a>${AREAS[x.id] ? ` · <a href="/where-to-stay/#${GUIDE_SLUGS[x.id]}">איפה לישון</a>` : ""}</p></div>`;
        })
        .join("");
      return `<section class="g-sec" id="route-${i + 1}"><h2>מסלול ${i + 1}: ${attr(names(r.ids))}</h2>${picture(IMG[r.ids[r.ids.length - 1]], byId[r.ids[r.ids.length - 1]].name)}<p class="g-lead">${attr(r.txt)}</p><p><b>העונה המתאימה לחלק החוף (${attr(D.regions[r.reg])}):</b> ${attr(S[r.reg][0])}. ${attr(S[r.reg][1].replace(" · ", ": "))}${/[.]$/.test(S[r.reg][1]) ? "" : "."}</p><div class="g-list">${stops}</div></section>`;
    })
    .join("");
  const w3Toc = `<a href="#short">בקצרה</a>` + w3Routes.map((r, i) => `<a href="#route-${i + 1}">מסלול ${i + 1}</a>`).join("") + `<a href="#north">מתי הצפון מתאים</a>`;
  const w3Body = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בשלושה שבועות אפשר לשלב את בנגקוק, את הצפון ואת האיים בקצב נוח, בלי לרוץ.</li>
<li>כל המסלולים כאן הם ל־${W3} לילות ומתחילים בבנגקוק. חלוקת הלילות היא המלצה, ואפשר לשנות אותה.</li>
<li>את צד החוף בוחרים לפי העונה: חוף אנדמן בעיקר בחורף, איי המפרץ גם בקיץ.</li>
<li>גם בשלושה שבועות עדיף צד אחד של החוף: כל מעבר לוקח חלק מהיום.</li>
<li>יש לכם פחות זמן? ראו <a href="/thailand-2-weeks/">מסלול לשבועיים</a>, <a href="/thailand-10-days/">מסלול ל־10 ימים</a> ו<a href="/thailand-1-week/">תאילנד לשבוע</a>.</li>
</ul><div class="g-list">${w3Routes.map((r, i) => `<div><h4><a href="#route-${i + 1}">מסלול ${i + 1}: ${attr(names(r.ids))}</a></h4><p>${r.st.map((x) => `${attr(short(x.id))} ${x.n} לילות`).join(", ")}. ${attr(r.txt)}</p></div>`).join("")}</div><p>רוצים מסלול שמותאם לתאריכים ולהרכב שלכם? <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a> או התקשרו: <a href="tel:+972505192599">050-519-2599</a>.</p></section>
${w3Blocks}
<section class="g-sec" id="north"><h2>מתי הצפון מתאים</h2><p class="g-lead">${attr(S.north[0])}. ${attr(S.north[1])}</p><p>ראו <a href="/northern-thailand/">צפון תאילנד: יעדים ומסלול</a>, <a href="/andaman-coast/">חוף אנדמן</a> ו<a href="/gulf-islands/">איי המפרץ</a>.</p></section>`;
  urls.push(page(w3, w3Body, w3Toc));
  // כתבה: אינטרנט וסים בתאילנד. בלי מחירים. מבוסס על המידע שבעמוד המידע השימושי ועל טיפים של מטיילים.
  const sim = {
    slug: "internet-and-sim-in-thailand",
    h1: "אינטרנט וסים בתאילנד",
    title: "אינטרנט וסים בתאילנד: סים מקומי, eSIM ואיפה קונים | RAZ TOURS",
    description: "איך גולשים בתאילנד: סים מקומי, eSIM או חבילת חו״ל מהארץ. איפה קונים סים בשדה התעופה ובעיר, מה צריך להביא, ולמה מספר מקומי עוזר עם אפליקציות ההסעה.",
    tagline: "סים מקומי, eSIM או חבילה מהארץ, ואיפה קונים",
    image: "photos/bkk.jpg",
    plan: "רוצים שנבנה לכם את כל המסלול? מתחילים כאן.",
  };
  const simToc = `<a href="#short">בקצרה</a><a href="#options">האפשרויות</a><a href="#buy">איפה קונים סים</a><a href="#use">למה צריך גלישה</a><a href="#tips">טיפים</a>`;
  const simBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>יש שלוש דרכים לגלוש בתאילנד: סים מקומי, eSIM, או חבילת חו״ל מהחברה שלכם בארץ.</li>
<li>סים מקומי קונים כבר בשדה התעופה בבנגקוק, מיד אחרי היציאה מהמכס. הנציגים מתקינים אותו במקום.</li>
<li>לרישום סים תיירים מביאים דרכון.</li>
<li>בכל המלונות יש Wi-Fi, כך שחבילת הגלישה משמשת בעיקר בדרכים.</li>
</ul></section>
<section class="g-sec" id="options"><h2>שלוש האפשרויות</h2><div class="g-list">
<div><h3>סים מקומי</h3><p>כרטיס של חברה תאילנדית עם חבילת גלישה לתקופת הטיול, ובדרך כלל גם מספר טלפון מקומי. החברות המוכרות לתיירים הן AIS ו־True. מתאים למי שהטלפון שלו פתוח לכל הרשתות.</p></div>
<div><h3>eSIM</h3><p>סים דיגיטלי שמתקינים בטלפון בלי להחליף כרטיס. לפני הטיסה בודקים שהמכשיר תומך ב־eSIM, ושהחבילה מכסה את כל ימי הטיול.</p></div>
<div><h3>חבילת חו״ל מהארץ</h3><p>הכי פשוט: נשארים עם המספר הישראלי. בודקים מראש מול החברה שלכם מה החבילה כוללת בתאילנד ולכמה ימים.</p></div>
</div></section>
<section class="g-sec" id="buy"><h2>איפה קונים סים מקומי</h2><ul>
<li><b>בשדה התעופה:</b> בנמל התעופה בבנגקוק יש דלפקים של חברות הסלולר באולם הנוסעים הנכנסים, אחרי המכס. מדברים שם אנגלית, והנציגים מתקינים את הסים ובודקים שהוא עובד.</li>
<li><b>בחנויות החברות:</b> בקניונים בבנגקוק, בצ׳יאנג מאי ובפוקט.</li>
<li><b>בחנויות הנוחות:</b> גם ברשת 7-Eleven מוכרים כרטיסי סים.</li>
</ul><p>כדאי לקנות בשדה התעופה: מקבלים סים פעיל עוד לפני שיוצאים לעיר, ואפשר להזמין מיד הסעה באפליקציה. ראו <a href="/getting-around-thailand/">תחבורה בתאילנד</a>.</p></section>
<section class="g-sec" id="use"><h2>למה צריך גלישה בטיול</h2><ul>
<li>אפליקציות ההסעה Grab ו־Bolt, שבהן המחיר ידוע מראש.</li>
<li>ניווט ומפות, במיוחד בבנגקוק.</li>
<li>מספר מקומי עוזר לתאם עם נהגים ועם ספקים מקומיים.</li>
<li>שיחות הביתה בוואטסאפ, דרך הגלישה או ה־Wi-Fi במלון.</li>
</ul></section>
<section class="g-sec" id="tips"><h2>טיפים</h2><ul>
<li>בודקים לפני הטיסה שהטלפון פתוח לסים של חברה אחרת.</li>
<li>שומרים את הסים הישראלי במקום בטוח, ליום החזרה.</li>
<li>בוחרים חבילה שמכסה את כל ימי הטיול, כדי לא לחפש חנות באמצע.</li>
<li>במלונות, בבתי קפה ובקניונים יש Wi-Fi, וחבילת גלישה בינונית מספיקה לרוב המטיילים.</li>
<li>עוד הכנות לטיול: <a href="/what-to-pack-for-thailand/">מה לארוז לתאילנד</a>, <a href="/money-in-thailand/">כסף בתאילנד</a> ו<a href="/entry/">כניסה לתאילנד</a>.</li>
</ul></section>`;
  urls.push(page(sim, simBody, simToc));
  // כתבה: מנהגים ונימוסים בתאילנד. כללי התנהגות מקובלים למטיילים, בניסוח של "מה עושים".
  const etq = {
    slug: "thailand-customs-and-etiquette",
    h1: "מנהגים ונימוסים בתאילנד",
    title: "מנהגים ונימוסים בתאילנד: איך מתנהגים במקדשים וברחוב | RAZ TOURS",
    description: "מה חשוב לדעת על מנהגים בתאילנד לפני הטיול: ברכת הוואי, כבוד למשפחת המלוכה, לבוש במקדשים, למה שמים לב לרגליים ולראש, ואיך שומרים על אווירה נעימה.",
    tagline: "ברכת הוואי, מקדשים, משפחת המלוכה וכמה כללים פשוטים",
    image: "photos/cri.jpg",
    plan: "רוצים שנבנה לכם את כל המסלול? מתחילים כאן.",
  };
  const etqToc = `<a href="#short">בקצרה</a><a href="#greet">ברכה וחיוך</a><a href="#royal">משפחת המלוכה</a><a href="#temples">במקדשים</a><a href="#body">ראש ורגליים</a><a href="#daily">ביום־יום</a>`;
  const etqBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>התאילנדים מסבירי פנים, וכמה כללים פשוטים עוזרים לכבד את המקום ולהרגיש בו בנוח.</li>
<li>מברכים בוואי: כפות ידיים צמודות וקידה קלה של הראש.</li>
<li>מדברים בכבוד על משפחת המלוכה, ושומרים על כבוד השטרות והמטבעות, שעליהם דיוקן המלך.</li>
<li>למקדשים מגיעים עם כתפיים וברכיים מכוסות, וחולצים נעליים כשמתבקשים.</li>
<li>הרגליים נחשבות לחלק הנמוך בגוף והראש לגבוה: מכוונים את כפות הרגליים הרחק מאנשים, ונוגעים בראש רק של הילדים שלכם.</li>
</ul></section>
<section class="g-sec" id="greet"><h2>ברכה וחיוך</h2><div class="g-list">
<div><h3>הוואי</h3><p>הברכה המקובלת בתאילנד: כפות הידיים צמודות מול החזה, עם קידה קלה של הראש. כשמברכים אתכם כך, מחזירים ברכה וחיוך.</p></div>
<div><h3>שומרים על רוגע</h3><p>בתרבות התאילנדית חשוב לא לבייש אדם אחר בפומבי. גם כשמשהו משתבש, מדברים בשקט ובסבלנות, וזה גם מה שפותר דברים הכי מהר.</p></div>
</div></section>
<section class="g-sec" id="royal"><h2>משפחת המלוכה</h2><ul>
<li>התאילנדים רוחשים כבוד רב למשפחת המלוכה, ותמונות המלך מוצגות במקומות ציבוריים רבים.</li>
<li>מדברים על המלך ועל משפחת המלוכה בכבוד. החוק בתאילנד מגן על כבודם, והוא חל גם על תיירים.</li>
<li>על השטרות והמטבעות מופיע דיוקן המלך, ולכן מתייחסים אליהם בכבוד: אם שטר נפל, מרימים אותו ביד.</li>
</ul></section>
<section class="g-sec" id="temples"><h2>במקדשים</h2><ul>
<li>מגיעים עם כתפיים וברכיים מכוסות. מכנסיים ארוכים קלים או צעיף גדול מספיקים.</li>
<li>חולצים נעליים כשמתבקשים, בדרך כלל בכניסה למבנה המקדש.</li>
<li>המקדשים הם מקומות תפילה פעילים: שומרים על שקט ומתנהגים בכבוד.</li>
</ul><p>מה לארוז למקדשים: <a href="/what-to-pack-for-thailand/#clothes">מה לארוז לתאילנד</a>. המקדשים המרכזיים: <a href="/bangkok/#see">בנגקוק</a>, <a href="/chiang-mai/#see">צ׳יאנג מאי</a>, <a href="/chiang-rai/#see">צ׳יאנג ראי</a> ו<a href="/ayutthaya/#see">איותאיה</a>.</p></section>
<section class="g-sec" id="body"><h2>ראש ורגליים</h2><ul>
<li>כפות הרגליים נחשבות לחלק הנמוך והפחות נקי בגוף. יושבים כך שהן מכוונות הרחק מאנשים ומפסלי בודהה.</li>
<li>הראש נחשב לחלק המכובד בגוף, ולכן לא נוגעים בראשו של אדם אחר, גם לא של ילד מקומי.</li>
</ul></section>
<section class="g-sec" id="daily"><h2>ביום־יום</h2><ul>
<li>בטוק טוק ובשווקים סוגרים מחיר מראש, בחיוך.</li>
<li>במקלטי פילים בוחרים מקום שלא מציע רכיבה או מופעים.</li>
<li>סיגריות אלקטרוניות אסורות בתאילנד: משאירים אותן בבית.</li>
<li>עוד הכנות לטיול: <a href="/thailand-first-time/">תאילנד בפעם הראשונה</a>, <a href="/entry/">כניסה לתאילנד</a> ו<a href="/money-in-thailand/">כסף בתאילנד</a>.</li>
</ul></section>`;
  urls.push(page(etq, etqBody, etqToc));
  // כתבה: שופינג בתאילנד. נבנית מפרק הקניות (shop) של כל מדריך יעד, כך שהיא מתעדכנת איתם.
  const shp = {
    slug: "shopping-in-thailand",
    h1: "שופינג בתאילנד: שווקים וקניונים בכל יעד",
    title: "שופינג בתאילנד: שווקים, שווקי לילה וקניונים בכל יעד | RAZ TOURS",
    description: "איפה עושים קניות בתאילנד: שוק צ׳טוצ׳אק והקניונים בבנגקוק, שווקי הלילה בצ׳יאנג מאי, בפוקט, בפטאיה ובקוסמוי, ומה חשוב לדעת על תשלום והתמקחות.",
    tagline: "שווקים, שווקי לילה וקניונים, לפי יעד",
    image: "photos/bkk.jpg",
    plan: "רוצים מסלול עם זמן לשופינג? נבנה לכם אותו.",
  };
  const SHP_FIRST = ["bkk", "cmi", "hkt", "pty", "sam", "kbi", "hua", "cri"];
  const SHP_IDS = SHP_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !SHP_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].shop || []).length);
  const shpBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בנגקוק היא בירת השופינג של תאילנד: שוק סוף השבוע צ׳טוצ׳אק, הקניונים באזור סיאם ו־ICONSIAM על הנהר.</li>
<li>כמעט בכל יעד יש שוק לילה או רחוב הולכי רגל, עם אוכל רחוב, בגדים, מזכרות ומלאכת יד.</li>
<li>חלק מהשווקים פועלים רק בימים מסוימים בשבוע. כדאי לתכנן לפיהם את הערבים.</li>
<li>בשווקים משלמים במזומן, ובקניונים גם בכרטיס אשראי. ראו <a href="/money-in-thailand/">כסף בתאילנד</a>.</li>
</ul></section>
${SHP_IDS.map((id, i) => { const d = byId[id], slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>שופינג ב${attr(short(id))}</h2><span class="month-top">${GUIDES[id].shop.length} מקומות</span></summary><ul>${GUIDES[id].shop.map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/#shop">עוד על קניות במדריך ${attr(short(id))}</a></p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים לקניות</h2><ul>
<li>בשווקים מקובל להתמקח, בחיוך. בקניונים המחירים קבועים.</li>
<li>לשווקים מגיעים עם מזומן בשטרות קטנים.</li>
<li>כשמשלמים באשראי בקניון, מבקשים חיוב בבאט ולא בשקלים.</li>
<li>משאירים מקום במזוודה, ובודקים מראש את משקל הכבודה בטיסת הפנים ובטיסה חזרה. ראו <a href="/what-to-pack-for-thailand/">מה לארוז לתאילנד</a>.</li>
<li>איך מגיעים לשווקים ולקניונים: <a href="/getting-around-thailand/">תחבורה בתאילנד</a>.</li>
</ul></section>`;
  const shpToc = `<a href="#short">בקצרה</a>${SHP_IDS.slice(0, 8).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a>`;
  shp.list = SHP_IDS;
  urls.push(page(shp, shpBody, shpToc));
  // כתבה: אוכל בתאילנד. נבנית מפרק המסעדות (food) של כל מדריך יעד, כך שהיא מתעדכנת איתם.
  const fod = {
    slug: "food-in-thailand",
    h1: "אוכל בתאילנד: מה אוכלים ואיפה, בכל יעד",
    title: "אוכל בתאילנד: מנות, אוכל רחוב ומסעדות בכל יעד | RAZ TOURS",
    description: "מה אוכלים בתאילנד: פאד תאי, טום יאם וקאו סוי, אוכל רחוב ושווקי לילה, מסעדות מוכרות בבנגקוק, בצ׳יאנג מאי, בפוקט ובאיים, ואיפה אוכלים כשר.",
    tagline: "מנות, אוכל רחוב ומסעדות, לפי יעד",
    image: "photos/cmi.jpg",
    plan: "רוצים מסלול שבנוי גם סביב האוכל? נבנה לכם אותו.",
  };
  const FOD_FIRST = ["bkk", "cmi", "hkt", "sam", "kbi", "pty", "hua", "pha", "cri"];
  const FOD_IDS = FOD_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !FOD_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].food || []).length);
  const fodBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>האוכל הוא חלק גדול מהחוויה בתאילנד: אוכל רחוב, שווקי לילה, מסעדות דגים על החוף ומתחמי אוכל ממוזגים בקניונים.</li>
<li>המנות שכדאי להכיר: פאד תאי, טום יאם ואורז עם מנגו. בצפון אוכלים קאו סוי, ובצפון־מזרח סום טאם, לארב ואורז דביק.</li>
<li>באוכל רחוב בוחרים דוכנים עמוסים, עם תחלופה גבוהה ואוכל שמבושל מולכם.</li>
<li>המסעדות שבכתבה אינן כשרות. מסעדות כשרות ובתי חב״ד: <a href="/kosher/">כשר ובתי חב״ד</a> ו<a href="/thailand-kosher-trip/">תאילנד לשומרי כשרות</a>.</li>
</ul></section>
<section class="g-sec" id="dishes"><h2>מנות לפי אזור</h2><div class="g-list">
<div><h3>בכל תאילנד</h3><p>פאד תאי, טום יאם, אורז עם מנגו ומיץ פירות טרי מהדוכן. בחופים ובאיים: דגים ומאכלי ים טריים, שבוחרים מהתצוגה.</p></div>
<div><h3>הצפון</h3><p>קאו סוי, מרק קארי עם אטריות, הוא המנה של <a href="/chiang-mai/#food">צ׳יאנג מאי</a> ושל <a href="/chiang-rai/#food">צ׳יאנג ראי</a>. ב<a href="/sukhothai/#food">סוקוטאי</a> אוכלים נודלס סוקוטאי, מרק אטריות עם שעועית ירוקה ובוטנים.</p></div>
<div><h3>הצפון־מזרח (איסאן)</h3><p>סום טאם, לארב, עוף בגריל ואורז דביק. האוכל חריף, ואפשר לבקש פחות. טועמים ב<a href="/udon-thani/#food">אודון תאני</a> וב<a href="/ubon-ratchathani/#food">אובון רצ׳תאני</a>.</p></div>
<div><h3>סביב בנגקוק</h3><p>ב<a href="/ayutthaya/#food">איותאיה</a> טועמים רוטי סאי מאי, ממתק של חוטי סוכר בתוך בצק דק. ב<a href="/hua-hin/#food">הואה הין</a> וב<a href="/pattaya/#food">פטאיה</a> הולכים על דגים ומאכלי ים.</p></div>
</div></section>
${FOD_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>אוכל ב${attr(short(id))}</h2><span class="month-top">${attr(D.regions[byId[id].reg] || "")}</span></summary><ul>${GUIDES[id].food.map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/#food">עוד על מסעדות במדריך ${attr(short(id))}</a>${GUIDES[id].kosher ? ` · <a href="/${slug}/#kosher">כשר ב${attr(short(id))}</a>` : ""}</p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים לאוכל בתאילנד</h2><ul>
<li>בדוכני רחוב בוחרים מקום עמוס, שבו האוכל מבושל מולכם.</li>
<li>מתחמי האוכל בקניונים נקיים וממוזגים, ונוחים במיוחד למשפחות.</li>
<li>האוכל התאילנדי חריף. אפשר לבקש מנה פחות חריפה.</li>
<li>למסעדות קטנות ומבוקשות כדאי להזמין מקום מראש.</li>
<li>שווקי הלילה הם מקום טוב לטעום הרבה מנות קטנות. ראו <a href="/shopping-in-thailand/">שופינג בתאילנד: שווקים וקניונים</a>.</li>
<li>שומרים כשרות? כל המסעדות הכשרות ובתי חב״ד נמצאים בעמוד <a href="/kosher/">כשר ובתי חב״ד</a>.</li>
</ul></section>`;
  const fodToc = `<a href="#short">בקצרה</a><a href="#dishes">מנות לפי אזור</a>${FOD_IDS.slice(0, 7).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a>`;
  fod.list = FOD_IDS;
  urls.push(page(fod, fodBody, fodToc));
  // כתבה: אטרקציות בתאילנד. נבנית מפרק "מה חובה לראות" (mustSee) של כל מדריך יעד, כך שהיא מתעדכנת איתם.
  const att = {
    slug: "things-to-do-in-thailand",
    h1: "אטרקציות בתאילנד: מה חובה לראות בכל יעד",
    title: "אטרקציות בתאילנד: מה חובה לראות בכל יעד | RAZ TOURS",
    description: "האטרקציות המרכזיות בתאילנד לפי יעד: המקדשים של בנגקוק וצ׳יאנג מאי, החופים והאיים של פוקט, קראבי וקוסמוי, הפארקים הלאומיים והעתיקות של איותאיה וסוקוטאי.",
    tagline: "מקדשים, חופים, טבע ושווקים, לפי יעד",
    image: "photos/chiang-mai-chedi.jpg",
    plan: "רוצים מסלול שמספיק את כל מה שחשוב לכם לראות? נבנה לכם אותו.",
  };
  const ATT_FIRST = ["bkk", "cmi", "hkt", "kbi", "sam", "cri", "phi", "pty", "ayu", "kan"];
  const ATT_IDS = ATT_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !ATT_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].mustSee || []).length);
  const attTop = (id, k) => GUIDES[id].mustSee.slice(0, k).map(([nm]) => nm);
  const attJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ו${a[a.length - 1]}` : a[0] || "");
  const attLinks = (ids) => ids.filter((id) => ATT_IDS.includes(id)).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join(", ");
  const attFaq = ["bkk", "cmi", "hkt", "kbi"].filter((id) => ATT_IDS.includes(id)).map((id) => [`מה חובה לראות ב${short(id)}?`, `${attJoin(attTop(id, 4))}. הרשימה המלאה נמצאת במדריך ${short(id)}.`]);
  att.faqSchema = attFaq;
  const attBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בכתבה ${ATT_IDS.reduce((n, id) => n + Math.min(5, GUIDES[id].mustSee.length), 0)} אטרקציות ב־${ATT_IDS.length} יעדים: עד חמש המרכזיות בכל יעד, עם קישור לרשימה המלאה במדריך היעד.</li>
<li>מקדשים ועתיקות: ${attLinks(["bkk", "cmi", "cri", "ayu", "skt"])}.</li>
<li>חופים, איים ושיט: ${attLinks(["hkt", "kbi", "phi", "sam", "pha", "tao", "lip"])}.</li>
<li>טבע, מפלים ופארקים לאומיים: ${attLinks(["sok", "kan", "pai", "lak", "cha"])}.</li>
<li>לא בטוחים מה מתאים לכם? <a href="/#quiz">ענו על כמה שאלות וקבלו מסלול אישי</a>.</li>
</ul></section>
${ATT_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id], ms = GUIDES[id].mustSee; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>מה רואים ב${attr(short(id))}</h2><span class="month-top">${attr(D.regions[byId[id].reg] || "")}</span></summary><div class="g-list">${ms.slice(0, 5).map(([nm, x]) => `<div><h3>${attr(nm)}</h3><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/#see">${ms.length > 5 ? `לכל ${ms.length} האטרקציות ב${attr(short(id))}` : `למדריך המלא של ${attr(short(id))}`}</a>${(GUIDES[id].families || []).length ? ` · <a href="/${slug}/#families">${attr(short(id))} עם ילדים</a>` : ""}</p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים לביקור באטרקציות</h2><ul>
<li>למקדשים מגיעים עם כתפיים וברכיים מכוסות. ראו <a href="/thailand-customs-and-etiquette/#temples">מנהגים ונימוסים בתאילנד</a>.</li>
<li>לאתרים המבוקשים מגיעים בבוקר, לפני החום והעומס.</li>
<li>בחופים ובאיים בודקים את העונה לפני שקובעים תאריך: <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>במקלטי פילים בוחרים מקום שלא מציע רכיבה או מופעים.</li>
<li>מטיילים עם ילדים? האטרקציות למשפחות נמצאות ב<a href="/thailand-with-kids/">תאילנד עם ילדים</a>. שווקים וקניונים: <a href="/shopping-in-thailand/">שופינג בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${attFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const attToc = `<a href="#short">בקצרה</a>${ATT_IDS.slice(0, 8).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a><a href="#faq">שאלות נפוצות</a>`;
  att.list = ATT_IDS;
  urls.push(page(att, attBody, attToc));
  // כתבה: טיסות לתאילנד. נבנית משורת "מישראל" בפרק ההגעה (getting) של כל מדריך יעד, כך שהיא מתעדכנת איתם.
  const fly = {
    slug: "flights-to-thailand",
    h1: "טיסות לתאילנד: איך מגיעים מישראל לכל יעד",
    title: "טיסות לתאילנד: ישירות, עם עצירה ואיך מגיעים לכל יעד | RAZ TOURS",
    description: "טיסות מישראל לתאילנד: לאן יש טיסות ישירות, לאן טסים עם עצירה אחת, ואיך ממשיכים מבנגקוק ומפוקט לקוסמוי, לקראבי, לצ׳יאנג מאי ולשאר היעדים.",
    tagline: "טיסות ישירות, עצירה אחת, ואיך ממשיכים לכל יעד",
    image: "photos/hkt.jpg",
    plan: "רוצים שנתאים לכם טיסות למסלול? מתחילים כאן.",
  };
  const flyFrom = (id) => ((GUIDES[id].getting || []).find(([k]) => k === "מישראל") || [])[1] || "";
  const FLY_ALL = D.dest.map((d) => d.id).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && flyFrom(id));
  const FLY_DIRECT = ["bkk", "hkt"].filter((id) => FLY_ALL.includes(id) && /טיסות ישירות/.test(flyFrom(id)));
  const FLY_STOP = ["kbi"].filter((id) => FLY_ALL.includes(id));
  const FLY_HKT = FLY_ALL.filter((id) => !FLY_DIRECT.includes(id) && !FLY_STOP.includes(id) && /^טסים לפוקט/.test(flyFrom(id)));
  const FLY_KBI = FLY_ALL.filter((id) => !FLY_DIRECT.includes(id) && !FLY_STOP.includes(id) && /^טסים לקראבי/.test(flyFrom(id)));
  const FLY_BKK = FLY_ALL.filter((id) => ![...FLY_DIRECT, ...FLY_STOP, ...FLY_HKT, ...FLY_KBI].includes(id));
  const flyCards = (ids) => `<div class="g-list">${ids.map((id) => `<div id="${GUIDE_SLUGS[id]}"><h3><a href="/${GUIDE_SLUGS[id]}/#getting">${attr(short(id))}</a></h3><p>${attr(flyFrom(id))}</p></div>`).join("")}</div>`;
  const flyFold = (anchor, title, ids, open) => (ids.length ? `<details class="g-sec month-fold stay-fold" id="${anchor}"${open ? " open" : ""}><summary><h2>${title}</h2><span class="month-top">${ids.length === 1 ? "יעד אחד" : `${ids.length} יעדים`}</span></summary>${flyCards(ids)}</details>` : "");
  const flyFaq = [
    ["יש טיסות ישירות מישראל לתאילנד?", `כן. ${FLY_DIRECT.map((id) => `${short(id)}: ${flyFrom(id)}`).join(" ")}`],
    ...(byId.sam && flyFrom("sam") ? [["יש טיסה ישירה מישראל לקוסמוי?", flyFrom("sam")]] : []),
    ...(byId.kbi && flyFrom("kbi") ? [["איך מגיעים מישראל לקראבי?", flyFrom("kbi")]] : []),
    ...(byId.cmi && flyFrom("cmi") ? [["איך מגיעים מישראל לצ׳יאנג מאי?", flyFrom("cmi")]] : []),
  ];
  fly.faqSchema = flyFaq;
  fly.list = FLY_ALL;
  const flyBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>טיסות ישירות מישראל יש ל${FLY_DIRECT.map((id) => `<a href="#direct">${attr(short(id))}</a>`).join(" ול")}.</li>
<li>לקראבי טסים עם עצירה אחת, ולשאר היעדים ממשיכים מבנגקוק או מפוקט בטיסת פנים, ברכב או במעבורת.</li>
<li>בוחרים את שדה הנחיתה לפי המסלול: מי שמתחיל בחוף אנדמן יכול לנחות בפוקט, ומי שמתחיל בעיר או בצפון נוחת בבנגקוק.</li>
<li>קחו בחשבון גם את הדרך חזרה מהיעד האחרון לטיסה הביתה. את הטיסות נתאים לכם לפי המסלול.</li>
</ul></section>
<section class="g-sec" id="direct"><h2>טיסות ישירות מישראל</h2>${flyCards(FLY_DIRECT)}</section>
${FLY_STOP.length ? `<section class="g-sec" id="one-stop"><h2>טיסה עם עצירה אחת</h2>${flyCards(FLY_STOP)}</section>` : ""}
${flyFold("via-bangkok", "יעדים שמגיעים אליהם דרך בנגקוק", FLY_BKK, true)}
${flyFold("via-phuket", "יעדים שמגיעים אליהם דרך פוקט", FLY_HKT, false)}
${flyFold("via-krabi", "יעדים שמגיעים אליהם דרך קראבי", FLY_KBI, false)}
<section class="g-sec" id="tips"><h2>טיפים לטיסות ולהמשך הדרך</h2><ul>
<li>בודקים מראש את משקל הכבודה שכלול בכרטיס, גם בטיסת הפנים וגם בטיסה חזרה.</li>
<li>כשממשיכים למעבורת באותו יום, משאירים מרווח בין שעת הנחיתה לשעת ההפלגה.</li>
<li>לפני הטיסה ממלאים את כרטיס ההגעה הדיגיטלי. הפרטים ב<a href="/entry/">כניסה לתאילנד</a>.</li>
<li>איך עוברים בין היעדים: <a href="/transfers/">מעברים בתאילנד</a> ו<a href="/getting-around-thailand/">תחבורה בתאילנד</a>.</li>
<li>מסלולים לדוגמה: <a href="/thailand-1-week/">שבוע</a> · <a href="/thailand-10-days/">10 ימים</a> · <a href="/thailand-2-weeks/">שבועיים</a> · <a href="/thailand-3-weeks/">3 שבועות</a>.</li>
</ul></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${flyFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const flyToc = `<a href="#short">בקצרה</a><a href="#direct">טיסות ישירות</a>${FLY_STOP.length ? `<a href="#one-stop">עצירה אחת</a>` : ""}<a href="#via-bangkok">דרך בנגקוק</a>${FLY_HKT.length ? `<a href="#via-phuket">דרך פוקט</a>` : ""}${FLY_KBI.length ? `<a href="#via-krabi">דרך קראבי</a>` : ""}<a href="#tips">טיפים</a><a href="#faq">שאלות נפוצות</a>`;
  urls.push(page(fly, flyBody, flyToc));
  // כתבה: טיולי יום בתאילנד. נבנית מפרק טיולי היום (dayTrips) של כל מדריך יעד.
  const trp = {
    slug: "day-trips-in-thailand",
    h1: "טיולי יום בתאילנד: לאן יוצאים מכל יעד",
    title: "טיולי יום בתאילנד: לאן יוצאים מכל יעד | RAZ TOURS",
    description: "טיולי יום מומלצים מכל יעד בתאילנד: מפוקט לאיי פי פי ולמפרץ פאנג נגה, מקראבי לאיים, מבנגקוק לאיותאיה, מצ׳יאנג מאי להרים, ומקוסמוי לפארק הימי.",
    tagline: "שיט לאיים, פארקים לאומיים ועתיקות, לפי יעד",
    image: "photos/destination-kbi.jpg",
    plan: "רוצים מסלול עם זמן לטיולי יום? נבנה לכם אותו.",
  };
  const TRP_FIRST = ["hkt", "kbi", "bkk", "cmi", "sam", "pha", "cri", "lak"];
  const TRP_IDS = TRP_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !TRP_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].dayTrips || []).length);
  const trpJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ו${a[a.length - 1]}` : a[0] || "");
  const trpFaq = ["hkt", "kbi", "cmi", "sam"].filter((id) => TRP_IDS.includes(id)).map((id) => [`אילו טיולי יום יוצאים מ${short(id)}?`, `${trpJoin(GUIDES[id].dayTrips.map(([nm]) => nm))}.`]);
  trp.faqSchema = trpFaq;
  trp.list = TRP_IDS;
  const trpBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בכתבה ${TRP_IDS.reduce((x, id) => x + GUIDES[id].dayTrips.length, 0)} טיולי יום מ־${TRP_IDS.length} יעדים, לפי היעד שבו ישנים.</li>
<li>בחופים ובאיים רוב טיולי היום הם שיט לאיים סמוכים. בצפון יוצאים להרים, למקדשים ולכפרים.</li>
<li>טיול יום לוקח יום שלם מהמסלול, ולכן כדאי להוסיף לילה ביעד שממנו יוצאים.</li>
<li>טיולי יום מבנגקוק מקבלים כתבה משלהם: <a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק</a>.</li>
</ul></section>
${TRP_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>טיולי יום מ${attr(short(id))}</h2><span class="month-top">${attr(D.regions[byId[id].reg] || "")}</span></summary><div class="g-list">${GUIDES[id].dayTrips.map(([nm, x]) => `<div><h3>${attr(nm)}</h3><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/#trips">עוד על טיולי יום במדריך ${attr(short(id))}</a></p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים לטיולי יום</h2><ul>
<li>לשיט יוצאים בעונה של אותו צד: <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>לטיולים מחוץ לעיר נוח לצאת עם נהג פרטי או בסיור מאורגן עם איסוף מהמלון.</li>
<li>מה עוד רואים בכל יעד: <a href="/things-to-do-in-thailand/">אטרקציות בתאילנד</a>.</li>
<li>איך עוברים בין היעדים עצמם: <a href="/transfers/">מעברים בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${trpFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const trpToc = `<a href="#short">בקצרה</a>${TRP_IDS.slice(0, 8).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a><a href="#faq">שאלות נפוצות</a>`;
  urls.push(page(trp, trpBody, trpToc));
  // כתבה: כמה ימים בכל יעד. נבנית ממספר הלילות המומלץ (D.dest) ומהתוכנית היומית (itinerary) של כל מדריך יעד.
  const dys = {
    slug: "how-many-days-in-thailand",
    h1: "כמה ימים צריך בכל יעד בתאילנד",
    title: "כמה ימים צריך בכל יעד בתאילנד: תוכנית יום־יום | RAZ TOURS",
    description: "כמה ימים צריך בבנגקוק, בפוקט, בקוסמוי, בקראבי ובצ׳יאנג מאי? מספר הלילות המומלץ בכל יעד בתאילנד, עם תוכנית יום־יום לדוגמה ומה מספיקים בכל יום.",
    tagline: "מספר הלילות המומלץ ותוכנית יום־יום לכל יעד",
    image: "photos/destination-lak.jpg",
    plan: "רוצים שנחלק לכם את הלילות בין היעדים? מתחילים כאן.",
  };
  const DYS_FIRST = ["bkk", "hkt", "sam", "kbi", "cmi", "pha", "phi", "pty", "cri", "lan"];
  const DYS_IDS = DYS_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !DYS_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].itinerary || []).length);
  const dysN = (id) => (byId[id].hi ? `${byId[id].lo}–${byId[id].hi} לילות` : "טיול יום");
  const dysFaq = ["bkk", "hkt", "sam", "cmi", "kbi"].filter((id) => DYS_IDS.includes(id)).map((id) => [`כמה ימים צריך ב${short(id)}?`, `ב${short(id)} מומלץ להישאר ${dysN(id)}. תוכנית לדוגמה: ${GUIDES[id].itinerary.map(([day, x]) => `${day}: ${x.replace(/\.$/, "")}`).join(". ")}.`]);
  dys.faqSchema = dysFaq;
  dys.list = DYS_IDS;
  const dysTable = `<table class="info-weather vs-table hub-table days-table"><thead><tr><th scope="col">יעד</th><th scope="col">כמה לילות</th><th scope="col">למי מתאים</th></tr></thead><tbody>${DYS_IDS.map((id) => `<tr><th scope="row"><a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a></th><td class="t-n" data-label="כמה לילות">${dysN(id)}</td><td data-label="למי מתאים">${attr(byId[id].aud)}</td></tr>`).join("")}</tbody></table>`;
  const dysBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>לכל יעד יש מספר לילות מומלץ. פחות מזה מרגיש כמו ריצה, ויותר מזה מתאים למי שרוצה לנוח.</li>
<li>${["bkk", "hkt", "sam", "cmi"].filter((id) => DYS_IDS.includes(id)).map((id) => `${attr(short(id))}: ${dysN(id)}`).join(". ")}.</li>
<li>כל מעבר בין יעדים לוקח חלק מהיום, ולכן עדיף פחות יעדים עם יותר לילות בכל אחד.</li>
<li>לטיול ראשון מומלצים 10–14 ימים. מסלולים מוכנים עם חלוקת לילות: <a href="/thailand-1-week/">שבוע</a> · <a href="/thailand-10-days/">10 ימים</a> · <a href="/thailand-2-weeks/">שבועיים</a> · <a href="/thailand-3-weeks/">3 שבועות</a>.</li>
</ul></section>
<section class="g-sec" id="compare"><h2>כמה לילות בכל יעד</h2>${dysTable}</section>
${DYS_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 2 ? " open" : ""}><summary><h2>${attr(short(id))}: תוכנית יום־יום</h2><span class="month-top">${dysN(id)}</span></summary><div class="g-list">${GUIDES[id].itinerary.map(([day, x]) => `<div><h3>${attr(day)}</h3><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/#plan">התוכנית המלאה במדריך ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></details>`; }).join("")}
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${dysFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const dysToc = `<a href="#short">בקצרה</a><a href="#compare">כמה לילות בכל יעד</a>${DYS_IDS.slice(0, 7).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#faq">שאלות נפוצות</a>`;
  urls.push(page(dys, dysBody, dysToc));
  // כתבה: טיפים לתאילנד. נבנית מפרק הטיפים (tips) של כל מדריך יעד.
  const tps = {
    slug: "thailand-travel-tips",
    h1: "טיפים לתאילנד: מה חשוב לדעת בכל יעד",
    title: "טיפים לתאילנד: מה חשוב לדעת לפני הטיול ובכל יעד | RAZ TOURS",
    description: "טיפים לטיול בתאילנד: לבוש במקדשים, עקיצות מוכרות, מעבורות ומזג אוויר, שחייה בעונת הגשמים, ומה חשוב לדעת בבנגקוק, בפוקט, בקוסמוי, בקראבי ובצ׳יאנג מאי.",
    tagline: "מה שכדאי לדעת מראש, לפי יעד",
    image: "photos/destination-pai.jpg",
    plan: "רוצים טיול בלי הפתעות? נבנה לכם מסלול מסודר.",
  };
  const TPS_FIRST = ["bkk", "hkt", "sam", "kbi", "cmi", "pha", "phi", "pty"];
  const TPS_IDS = TPS_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !TPS_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && (GUIDES[id].tips || []).length);
  const tpsFaq = ["bkk", "hkt", "sam"].filter((id) => TPS_IDS.includes(id)).map((id) => [`מה חשוב לדעת לפני שמגיעים ל${short(id)}?`, GUIDES[id].tips.slice(0, 3).join(" ")]);
  tps.faqSchema = tpsFaq;
  tps.list = TPS_IDS;
  const tpsBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בכתבה ${TPS_IDS.reduce((x, id) => x + GUIDES[id].tips.length, 0)} טיפים מ־${TPS_IDS.length} יעדים: מה שכדאי לדעת מראש בכל מקום.</li>
<li>למקדשים מגיעים עם כתפיים וברכיים מכוסות. ראו <a href="/thailand-customs-and-etiquette/">מנהגים ונימוסים בתאילנד</a>.</li>
<li>מעבורות ושיט תלויים במזג האוויר, ולכן משאירים מרווח ביום שלפני הטיסה הביתה.</li>
<li>ימים ושעות פתיחה של אתרים ושווקים יכולים להשתנות. בודקים לפני שמגיעים.</li>
</ul></section>
<section class="g-sec" id="before"><h2>לפני הטיסה</h2><ul>
<li>מה צריך בכניסה: <a href="/entry/">כניסה לתאילנד לישראלים</a>.</li>
<li>איך משלמים ואיפה ממירים: <a href="/money-in-thailand/">כסף בתאילנד</a>.</li>
<li>גלישה ומפות מהרגע הראשון: <a href="/internet-and-sim-in-thailand/">אינטרנט וסים בתאילנד</a>.</li>
<li>מה לקחת: <a href="/what-to-pack-for-thailand/">מה לארוז לתאילנד</a>.</li>
<li>איך בוחרים תאריך: <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>טיול ראשון? <a href="/thailand-first-time/">תאילנד בפעם הראשונה</a>.</li>
</ul></section>
${TPS_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>טיפים ל${attr(short(id))}</h2><span class="month-top">${GUIDES[id].tips.length} טיפים</span></summary><ul>${GUIDES[id].tips.map((x) => `<li>${attr(x)}</li>`).join("")}</ul><p><a href="/${slug}/">למדריך המלא של ${attr(short(id))}</a></p></details>`; }).join("")}
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${tpsFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const tpsToc = `<a href="#short">בקצרה</a><a href="#before">לפני הטיסה</a>${TPS_IDS.slice(0, 7).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#faq">שאלות נפוצות</a>`;
  urls.push(page(tps, tpsBody, tpsToc));
  // כתבה: חיי לילה וערבים בתאילנד. נבנית מהאטרקציות (mustSee) ומהרעיונות לזוגות (couples) שמתאימים לערב, בכל מדריך יעד.
  const nlf = {
    slug: "nightlife-in-thailand",
    h1: "חיי לילה בתאילנד: מה עושים בערב בכל יעד",
    title: "חיי לילה בתאילנד: מה עושים בערב בכל יעד | RAZ TOURS",
    description: "חיי לילה וערבים בתאילנד לפי יעד: קאו סאן רואד וברי הגגות בבנגקוק, בנגלה רואד בפוקט, מסיבת הירח המלא בקופנגן, ווקינג סטריט בפטאיה, ושווקי הלילה בכל מקום.",
    tagline: "מסיבות, ברים, מופעים ושווקי לילה, לפי יעד",
    image: "photos/pty.jpg",
    plan: "רוצים מסלול עם ערבים שמתאימים לכם? נבנה לכם אותו.",
  };
  const NLF_RE = /חיי ה?לילה|(^|[\s,])ברים|בר על|מסיב|קברט|מופעי אש|שוק ה?לילה|שיט ארוחת ערב|בזאר הלילה|שוק הרחוב|שוק רחוב|בערב|בלילה|לילית/;
  const nlfItems = (id) => [...(GUIDES[id].mustSee || []), ...(GUIDES[id].couples || [])].filter(([a, b]) => NLF_RE.test(`${a} ${b}`));
  const NLF_FIRST = ["bkk", "hkt", "pha", "pty", "sam", "phi", "tao", "cmi"];
  const NLF_IDS = NLF_FIRST.concat(D.dest.map((d) => d.id).filter((id) => !NLF_FIRST.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && nlfItems(id).length);
  const NLF_PARTY = D.dest.filter((d) => (d.tags || []).includes("חיי לילה") && NLF_IDS.includes(d.id)).map((d) => d.id);
  const NLF_QUIET = D.dest.filter((d) => (d.tags || []).includes("שקט") && !(d.tags || []).includes("חיי לילה") && GUIDE_SLUGS[d.id]).map((d) => d.id);
  const nlfJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ו${a[a.length - 1]}` : a[0] || "");
  const nlfFaq = [
    ["איפה יש חיי לילה בתאילנד?", `היעדים עם חיי הלילה הפעילים הם ${nlfJoin(NLF_PARTY.map((id) => short(id)))}.`],
    ...["bkk", "hkt", "pha"].filter((id) => NLF_IDS.includes(id)).map((id) => [`מה עושים בערב ב${short(id)}?`, `${nlfJoin(nlfItems(id).map(([nm]) => nm))}.`]),
    ["איפה שקט בערב?", `מי שמחפש ערבים שקטים יבחר ביעדים כמו ${nlfJoin(NLF_QUIET.slice(0, 6).map((id) => short(id)))}.`],
  ];
  nlf.faqSchema = nlfFaq;
  nlf.list = NLF_IDS;
  const nlfBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>חיי הלילה הפעילים בתאילנד נמצאים ב${NLF_PARTY.map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join(", ")}.</li>
<li>כמעט בכל יעד יש שוק לילה או רחוב הולכי רגל, וזה הבילוי המשפחתי של הערב.</li>
<li>מחפשים שקט? ${NLF_QUIET.slice(0, 6).map((id) => `<a href="/${GUIDE_SLUGS[id]}/">${attr(short(id))}</a>`).join(", ")} הם יעדים רגועים בערב.</li>
<li>במסיבות שומרים על הכוס, לא מקבלים משקה מזרים ונשארים בקבוצה.</li>
</ul></section>
${NLF_IDS.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 4 ? " open" : ""}><summary><h2>ערב ב${attr(short(id))}</h2><span class="month-top">${NLF_PARTY.includes(id) ? "חיי לילה" : "ערבים רגועים"}</span></summary><div class="g-list">${nlfItems(id).map(([nm, x]) => `<div><h3>${attr(nm)}</h3><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/#see">למדריך המלא של ${attr(short(id))}</a>${AREAS[id] ? ` · <a href="/where-to-stay/#${slug}">איפה לישון ב${attr(short(id))}</a>` : ""}</p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים לערב</h2><ul>
<li>חוזרים למלון במונית מסודרת או באפליקציית הסעות, עם מחיר ידוע מראש.</li>
<li>שווקי הלילה פועלים בחלק מהיעדים רק בימים מסוימים. הפירוט ב<a href="/shopping-in-thailand/">שופינג בתאילנד</a>.</li>
<li>מה אוכלים בערב: <a href="/food-in-thailand/">אוכל בתאילנד</a>. לשומרי כשרות: <a href="/kosher/">כשר ובתי חב״ד</a>.</li>
<li>איפה לישון קרוב לבילויים או רחוק מהם: <a href="/where-to-stay/">איפה לישון בתאילנד</a>.</li>
</ul></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${nlfFaq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
  const nlfToc = `<a href="#short">בקצרה</a>${NLF_IDS.slice(0, 8).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a><a href="#faq">שאלות נפוצות</a>`;
  urls.push(page(nlf, nlfBody, nlfToc));
  // כתבות נושא שנבנות מסינון האטרקציות (mustSee) של כל המדריכים לפי שם האטרקציה: מקדשים ואתרים היסטוריים, טבע ופארקים.
  const thmJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ו${a[a.length - 1]}` : a[0] || "");
  const themePage = (cfg) => {
    // cfg.fields = שדות המדריך שמסננים (ברירת מחדל mustSee); cfg.desc = לסנן גם לפי התיאור. פריט שחוזר בכמה שדות מופיע פעם אחת.
    const items = (id) => {
      const seen = new Set();
      return (cfg.fields || ["mustSee"]).flatMap((k) => GUIDES[id][k] || []).filter(([nm, x]) => {
        const txt = cfg.desc ? `${nm} ${x}` : nm;
        if (!cfg.re.test(txt) || (cfg.not && cfg.not.test(txt)) || seen.has(nm)) return false;
        seen.add(nm);
        return true;
      }).concat((cfg.extra ? cfg.extra(id) : []).filter(([nm]) => !seen.has(nm)));
    };
    const ids = cfg.first.concat(D.dest.map((d) => d.id).filter((id) => !cfg.first.includes(id))).filter((id) => byId[id] && GUIDES[id] && GUIDE_SLUGS[id] && items(id).length);
    const total = ids.reduce((x, id) => x + items(id).length, 0);
    const faq = cfg.faqIds.filter((id) => ids.includes(id)).map((id) => [cfg.q(short(id)), `${thmJoin(items(id).map(([nm]) => nm))}.`]);
    const t = { slug: cfg.slug, h1: cfg.h1, title: cfg.title, description: cfg.description, tagline: cfg.tagline, image: cfg.image, plan: cfg.plan, faqSchema: faq, list: ids };
    const body = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בכתבה ${total} ${cfg.noun} ב־${ids.length} יעדים, עם קישור למדריך המלא של כל יעד.</li>
${cfg.short.map((x) => `<li>${x}</li>`).join("\n")}
</ul></section>
${ids.map((id, i) => { const slug = GUIDE_SLUGS[id]; return `<details class="g-sec month-fold stay-fold" id="${slug}"${i < 3 ? " open" : ""}><summary><h2>${cfg.secTitle(attr(short(id)))}</h2><span class="month-top">${attr(D.regions[byId[id].reg] || "")}</span></summary><div class="g-list">${items(id).map(([nm, x]) => `<div><h3>${attr(nm)}</h3><p>${attr(x)}</p></div>`).join("")}</div><p><a href="/${slug}/#see">כל האטרקציות במדריך ${attr(short(id))}</a></p></details>`; }).join("")}
<section class="g-sec" id="tips"><h2>טיפים</h2><ul>${cfg.tips.map((x) => `<li>${x}</li>`).join("")}</ul></section>
<section class="g-sec" id="faq"><h2>שאלות נפוצות</h2><div class="g-list">${faq.map(([q, a]) => `<div><h3>${attr(q)}</h3><p>${attr(a)}</p></div>`).join("")}</div></section>`;
    const toc = `<a href="#short">בקצרה</a>${ids.slice(0, 8).map((id) => `<a href="#${GUIDE_SLUGS[id]}">${attr(short(id))}</a>`).join("")}<a href="#tips">טיפים</a><a href="#faq">שאלות נפוצות</a>`;
    urls.push(page(t, body, toc));
  };
  themePage({
    slug: "temples-in-thailand",
    h1: "מקדשים ואתרים היסטוריים בתאילנד",
    title: "מקדשים ואתרים היסטוריים בתאילנד, לפי יעד | RAZ TOURS",
    description: "המקדשים והאתרים ההיסטוריים של תאילנד לפי יעד: הארמון המלכותי וואט פו בבנגקוק, המקדש הלבן בצ׳יאנג ראי, דוי סוטפ בצ׳יאנג מאי, איותאיה וסוקוטאי.",
    tagline: "מקדשים, ארמונות וערים עתיקות, לפי יעד",
    image: "photos/destination-ayu.jpg",
    plan: "רוצים מסלול שמשלב תרבות והיסטוריה? נבנה לכם אותו.",
    re: /מקדש|ואט |וואט |ארמון|בודהה|היסטורי|העתיקה|חורבות/,
    first: ["bkk", "cmi", "cri", "ayu", "skt", "hkt", "sam", "kbi"],
    faqIds: ["bkk", "cmi", "cri", "ayu"],
    q: (nm) => `אילו מקדשים כדאי לראות ב${nm}?`,
    noun: "מקדשים ואתרים היסטוריים",
    secTitle: (nm) => `מקדשים ואתרים ב${nm}`,
    short: [
      "המקדשים המפורסמים נמצאים בבנגקוק ובצפון. הערים העתיקות איותאיה וסוקוטאי הן אתרי המורשת הגדולים.",
      "למקדשים מגיעים עם כתפיים וברכיים מכוסות, וחולצים נעליים כשמתבקשים.",
      `כללי ההתנהגות המלאים: <a href="/thailand-customs-and-etiquette/#temples">מנהגים ונימוסים בתאילנד</a>.`,
    ],
    tips: [
      "לאתרים המבוקשים מגיעים בבוקר, לפני החום והעומס.",
      "המקדשים הם מקומות תפילה פעילים: שומרים על שקט ומתנהגים בכבוד.",
      `מה לארוז לביקור במקדשים: <a href="/what-to-pack-for-thailand/">מה לארוז לתאילנד</a>.`,
      `הצפון כולו במקום אחד: <a href="/northern-thailand/">צפון תאילנד</a>. איותאיה כטיול יום: <a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק</a>.`,
    ],
  });
  themePage({
    slug: "nature-in-thailand",
    h1: "טבע בתאילנד: מפלים, פארקים לאומיים ואגמים",
    title: "טבע בתאילנד: מפלים, פארקים לאומיים ואגמים | RAZ TOURS",
    description: "הטבע של תאילנד לפי יעד: יער קאו סוק ואגם צ׳או לאן, מפלי אראוואן בקנצ׳נבורי, דוי אינתנון בצ׳יאנג מאי, קניון פאי, ומפלים באיים קוסמוי, קופנגן וקו צ׳אנג.",
    tagline: "מפלים, יערות, אגמים ופארקים לאומיים, לפי יעד",
    image: "photos/destination-kan.jpg",
    plan: "רוצים מסלול עם ימי טבע? נבנה לכם אותו.",
    not: /ואט|מקדש|פארק המים|ההיסטורי/,
    re: /פארק|מפל|מערת|מערה|שמורת|יער |אגם|קניון פאי|גרנד קניון|דוי |מעיינות|נהר|מקלט פילים|סם פאן בוק/,
    first: ["sok", "kan", "cmi", "pai", "kbi", "sam", "pha", "cha"],
    faqIds: ["sok", "kan", "cmi", "pai"],
    q: (nm) => `מה רואים בטבע של ${nm}?`,
    noun: "אתרי טבע",
    secTitle: (nm) => `טבע ב${nm}`,
    short: [
      "יעדי הטבע המרכזיים: קאו סוק בדרום, קנצ׳נבורי ליד בנגקוק, וצ׳יאנג מאי ופאי בצפון.",
      "גם באיים יש מפלים ויערות, לצד החופים.",
      `במקלטי פילים בוחרים מקום שלא מציע רכיבה או מופעים.`,
    ],
    tips: [
      "לטיולי טבע נועלים נעליים סגורות ולוקחים מים.",
      "לאתרים מחוץ לעיר נוח לצאת עם נהג פרטי או בסיור מאורגן.",
      `בוחרים תאריך לפי העונה: <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.`,
      `עוד רעיונות ליום מחוץ למלון: <a href="/day-trips-in-thailand/">טיולי יום בתאילנד</a> ו<a href="/things-to-do-in-thailand/">אטרקציות בתאילנד</a>.`,
    ],
  });
  themePage({
    slug: "snorkeling-and-diving-in-thailand",
    h1: "שנורקלינג וצלילה בתאילנד: איפה הכי כדאי",
    title: "שנורקלינג וצלילה בתאילנד: המקומות הכי טובים | RAZ TOURS",
    description: "איפה עושים שנורקלינג וצלילה בתאילנד: קו טאו, קו ליפה, קו פי פי, איי סימילן, קו לנטה, פוקט, קוסמוי וקו צ׳אנג. לכל יעד המפרצים, האיים והשייטים, ומתי העונה.",
    tagline: "המפרצים, האיים והשייטים לשנורקלינג ולצלילה, לפי יעד",
    image: "photos/destination-lip.jpg",
    plan: "רוצים מסלול עם ימי ים ושנורקלינג? נבנה לכם אותו.",
    fields: ["mustSee", "dayTrips", "families", "couples"],
    desc: true,
    re: /שנורקל|צלילה|שוניות|כרישי שונית/,
    first: ["tao", "lip", "phi", "lan", "hkt", "lak", "kbi", "sam", "pha", "cha"],
    faqIds: ["lip", "phi", "hkt", "sam"],
    q: (nm) => `לאן יוצאים לשנורקלינג ב${nm}?`,
    noun: "מקומות ושייטים לשנורקלינג ולצלילה",
    secTitle: (nm) => `שנורקלינג וצלילה ב${nm}`,
    short: [
      "קו טאו הוא אחד המקומות הפופולריים בעולם להוצאת רישיון צלילה, ויש בו גם מפרצי שנורקל קרובים לחוף.",
      `בחוף אנדמן (פוקט, קראבי, קו פי פי, קו לנטה, קו ליפה, קאו לאק) העונה המומלצת היא ${attr(S.and[0])}.`,
      "באיי המפרץ (קוסמוי, קופנגן, קו טאו) הים מתאים גם בקיץ, ולכן הם הבחירה ליולי ולאוגוסט.",
      `איזה אי מתאים לכם: <a href="/thailand-islands/">האיים בתאילנד</a>.`,
    ],
    tips: [
      "בוחרים צד לפי העונה: בחורף חוף אנדמן, בקיץ איי המפרץ. פירוט לכל חודש בעמוד <a href=\"/best-time-to-visit-thailand/\">מתי לטוס לתאילנד</a>.",
      "לא נוגעים באלמוגים ולא מאכילים דגים. כך שומרים על השונית.",
      "שייטי יום יוצאים בבוקר. כדאי להזמין מראש בעונת השיא.",
      `עם ילדים מחפשים מפרצים מוגנים עם מים רדודים. ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.`,
      `עוד רעיונות לימי ים: <a href="/day-trips-in-thailand/">טיולי יום בתאילנד</a>.`,
    ],
  });
  themePage({
    slug: "beaches-in-thailand",
    h1: "החופים היפים בתאילנד, לפי יעד",
    title: "החופים היפים בתאילנד: חופים מומלצים לפי יעד | RAZ TOURS",
    description: "החופים של תאילנד לפי יעד: פאטונג, קארון וקאטה בפוקט, מפרץ מאיה בקו פי פי, ריילי בקראבי, קו ליפה, קו לנטה, קוסמוי, קו צ׳אנג וקו קוד, ומתי העונה בכל צד.",
    tagline: "החופים והמפרצים המומלצים בכל יעד, ומתי העונה",
    image: "photos/destination-kud.jpg",
    plan: "מחפשים חופשת חוף? ספרו לנו מתי אתם טסים ונתאים לכם יעד.",
    fields: ["mustSee", "families", "couples"],
    // בפוקט, בקוסמוי ובקראבי החופים מתוארים באזורי הלינה (AREAS), ולכן מוסיפים אותם משם.
    extra: (id) => {
      const bchPick = { hkt: /פאטונג|קארון|קאטה|קמאלה|סורין|ראוואי|מאי קאו/, sam: /למאי|צ׳ונג מון|מאנאם|ליפה נוי/, kbi: /או נאנג|קלונג מואנג/ }[id];
      return bchPick && AREAS[id] ? AREAS[id].areas.filter((x) => bchPick.test(x.n)).map((x) => [x.n, x.d]) : [];
    },
    re: /חוף|מפרץ|ביץ׳|ריילי/,
    not: /שוק|שייט|מקדש|ארוחה|ארוחת|לינה|ריזורט|שנורקל|שקיעה|יום חוף|יום בחוף|פאנג נגה/,
    first: ["hkt", "phi", "kbi", "lip", "lan", "sam", "pha", "tao", "cha", "kud", "sme"],
    faqIds: ["hkt", "phi", "lip", "lan"],
    q: (nm) => `אילו חופים יש ב${nm}?`,
    noun: "חופים ומפרצים",
    secTitle: (nm) => `החופים ב${nm}`,
    short: [
      `בחוף אנדמן (קו פי פי, קראבי, קו לנטה, קו ליפה) העונה המומלצת היא ${attr(S.and[0])}.`,
      "באיי המפרץ (קוסמוי, קופנגן, קו טאו) הים מתאים גם ביולי ובאוגוסט.",
      `בפוקט, בקוסמוי ובקראבי החוף הוא גם אזור הלינה. איך בוחרים: <a href="/where-to-stay/">איפה לישון בתאילנד</a>.`,
      `איזה אי מתאים לכם: <a href="/thailand-islands/">האיים בתאילנד</a>.`,
    ],
    tips: [
      `בוחרים צד לפי החודש. פירוט מלא בעמוד <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.`,
      `עם ילדים מחפשים חוף עם מים רדודים ורגועים. ראו <a href="/thailand-with-kids/">תאילנד עם ילדים</a>.`,
      `לחופים שקטים לזוגות: <a href="/thailand-for-couples/">תאילנד לזוגות ולירח דבש</a>.`,
      `מתחת למים: <a href="/snorkeling-and-diving-in-thailand/">שנורקלינג וצלילה בתאילנד</a>.`,
    ],
  });
  themePage({
    slug: "markets-in-thailand",
    h1: "שווקים ושווקי לילה בתאילנד",
    title: "שווקים ושווקי לילה בתאילנד, לפי יעד | RAZ TOURS",
    description: "השווקים של תאילנד לפי יעד: צ׳טוצ׳אק ושוק הלילה ג׳ודפיירס בבנגקוק, שוק יום ראשון ובזאר הלילה בצ׳יאנג מאי, שווקי הלילה בפוקט, בקראבי ובהואה הין, ושווקים צפים.",
    tagline: "שווקי לילה, שווקי סוף שבוע ושווקים צפים, לפי יעד",
    image: "photos/cmi.jpg",
    plan: "רוצים מסלול עם ערבי שוק ואוכל רחוב? נבנה לכם אותו.",
    fields: ["mustSee", "families", "couples", "dayTrips"],
    re: /שוק|שווקי|בזאר|רחוב ההליכה/,
    first: ["bkk", "cmi", "hua", "hkt", "kbi", "pty", "cri", "pha"],
    faqIds: ["bkk", "cmi", "hua"],
    q: (nm) => `אילו שווקים יש ב${nm}?`,
    noun: "שווקים",
    secTitle: (nm) => `שווקים ב${nm}`,
    short: [
      "השווקים הגדולים נמצאים בבנגקוק ובצ׳יאנג מאי. כמעט בכל יעד יש גם שוק לילה מקומי.",
      "חלק מהשווקים פועלים רק בסוף השבוע או רק בערב, ולכן כדאי לתכנן את הביקור לפי הימים.",
      `מה קונים ואיפה: <a href="/shopping-in-thailand/">שופינג בתאילנד</a>. מה אוכלים: <a href="/food-in-thailand/">אוכל בתאילנד</a>.`,
    ],
    tips: [
      "לשווקי הלילה מגיעים לקראת הערב, כשנעים יותר להסתובב.",
      `כסף מזומן שימושי בשווקים. ראו <a href="/money-in-thailand/">כסף בתאילנד</a>.`,
      `עוד בילויים לערב: <a href="/nightlife-in-thailand/">חיי לילה בתאילנד</a>.`,
    ],
  });
  themePage({
    slug: "sunsets-and-viewpoints-in-thailand",
    h1: "שקיעות ותצפיות בתאילנד, לפי יעד",
    title: "שקיעות ותצפיות בתאילנד: המקומות היפים לפי יעד | RAZ TOURS",
    description: "איפה רואים שקיעה ונוף בתאילנד: קייפ פרומתפ בפוקט, תצפית פי פי, ג׳ון סוואן בקו טאו, קניון פאי, חוף סאנסט בקו ליפה, ועוד תצפיות ושקיעות בכל יעד.",
    tagline: "נקודות התצפית והשקיעות היפות בכל יעד",
    image: "photos/destination-pha.jpg",
    plan: "רוצים מסלול עם הנופים היפים של תאילנד? נבנה לכם אותו.",
    fields: ["mustSee", "couples", "families"],
    re: /תצפית|שקיעה|שקיעות|זריחה/,
    first: ["hkt", "phi", "tao", "pha", "pai", "lip", "pty", "sam", "kbi", "lan"],
    faqIds: ["hkt", "phi", "tao", "pai"],
    q: (nm) => `איפה רואים שקיעה ונוף ב${nm}?`,
    noun: "תצפיות ושקיעות",
    secTitle: (nm) => `שקיעות ותצפיות ב${nm}`,
    short: [
      "כמעט בכל יעד יש נקודת תצפית או חוף שפונה מערבה, שממנו רואים את השקיעה.",
      "לתצפיות עולים לקראת השקיעה, כשהחום יורד והאור יפה.",
      `הרבה מהמקומות כאן מתאימים במיוחד לזוגות. ראו <a href="/thailand-for-couples/">תאילנד לזוגות ולירח דבש</a>.`,
    ],
    tips: [
      "מגיעים מעט לפני השקיעה כדי לתפוס מקום טוב.",
      "לעלייה לתצפיות לוקחים מים ונעליים נוחות.",
      `עוד רעיונות לכל יעד: <a href="/things-to-do-in-thailand/">אטרקציות בתאילנד</a> ו<a href="/beaches-in-thailand/">החופים היפים בתאילנד</a>.`,
    ],
  });
  // עמוד גג: כל כתבות ההשוואה במקום אחד, לפי אזור. נבנה מ-versusPages, ולכן השוואה חדשה נכנסת אליו לבד.
  const cmpHub = {
    slug: "thailand-comparisons",
    h1: "איזה יעד לבחור בתאילנד: כל ההשוואות",
    title: "איזה יעד לבחור בתאילנד: כל ההשוואות בין היעדים | RAZ TOURS",
    description: "מתלבטים בין שני יעדים בתאילנד? כל ההשוואות במקום אחד: פוקט או קוסמוי, קראבי או פוקט, קופנגן או קוסמוי, בנגקוק או צ׳יאנג מאי ועוד, לפי אזור.",
    tagline: `${versusPages.length} השוואות בין יעדים, לפי אזור`,
    image: "photos/destination-cha.jpg",
    plan: "עדיין מתלבטים? ספרו לנו מה חשוב לכם ונבנה מסלול.",
  };
  const cmpReg = (v) => { const rs = [...new Set(v.ids.map((id) => (v.ids.includes("bkk") ? byId[id].reg : byId[id].reg === "center" ? "east" : byId[id].reg)))]; return rs.length > 1 ? "mix" : rs[0]; };
  const CMP_GROUPS = [["mix", "cmp-sides", "בין אזורים"], ["and", "cmp-andaman", "חוף אנדמן"], ["gulf", "cmp-gulf", "איי המפרץ"], ["east", "cmp-east", "המזרח וסביב בנגקוק"], ["center", "cmp-east", ""], ["north", "cmp-north", "צפון תאילנד"]];
  const cmpBy = (anchor) => versusPages.filter((v) => CMP_GROUPS.some(([reg, a]) => a === anchor && reg === cmpReg(v)));
  const cmpSecs = CMP_GROUPS.filter(([, , title]) => title).map(([, anchor, title]) => [anchor, title, cmpBy(anchor)]).filter(([, , vs]) => vs.length);
  const cmpBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בעמוד ${versusPages.length} השוואות בין יעדים בתאילנד. בכל אחת: טבלת השוואה, איך בוחרים ושאלות נפוצות.</li>
<li>קודם בוחרים צד לפי העונה, חוף אנדמן או איי המפרץ, ורק אחר כך יעד. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>ברוב המקרים אפשר גם לשלב את שני היעדים באותו טיול. ראו <a href="/how-many-days-in-thailand/">כמה ימים צריך בכל יעד</a>.</li>
<li>לא בטוחים? <a href="/#quiz">ענו על כמה שאלות וקבלו מסלול אישי</a>.</li>
</ul></section>
${cmpSecs.map(([anchor, title, vs]) => `<section class="g-sec" id="${anchor}"><h2>${title}</h2><div class="g-list">${vs.map((v) => `<div><h3><a href="/${v.slug}/">${attr(v.h1)}</a></h3><p>${attr(v.tagline)}</p><p>${v.ids.map((id) => `${attr(short(id))}: ${nights(id)} לילות`).join(" · ")}</p></div>`).join("")}</div></section>`).join("")}
<section class="g-sec" id="more-help"><h2>עוד דרכים לבחור</h2><ul>
<li>לפי אזור: <a href="/thailand-islands/">האיים בתאילנד</a>, <a href="/andaman-coast/">חוף אנדמן</a>, <a href="/gulf-islands/">איי המפרץ</a>, <a href="/northern-thailand/">צפון תאילנד</a> ו<a href="/eastern-thailand/">החוף המזרחי</a>.</li>
<li>לפי מי נוסע: <a href="/thailand-with-kids/">תאילנד עם ילדים</a> ו<a href="/thailand-for-couples/">תאילנד לזוגות ולירח דבש</a>.</li>
<li>לפי מה שאוהבים: <a href="/temples-in-thailand/">מקדשים</a>, <a href="/nature-in-thailand/">טבע</a>, <a href="/nightlife-in-thailand/">חיי לילה</a> ו<a href="/shopping-in-thailand/">שופינג</a>.</li>
</ul></section>`;
  const cmpToc = `<a href="#short">בקצרה</a>${cmpSecs.map(([anchor, title]) => `<a href="#${anchor}">${title}</a>`).join("")}<a href="#more-help">עוד דרכים לבחור</a>`;
  urls.push(page(cmpHub, cmpBody, cmpToc));
  // עמוד גג: כל המסלולים במקום אחד, לפי אורך הטיול ולפי אזור. נבנה מ-D.routes ומטווחי הלילות של היעדים.
  const itHub = {
    slug: "thailand-itineraries",
    h1: "מסלולים לתאילנד: כל המסלולים לפי אורך הטיול",
    title: "מסלולים לתאילנד: שבוע, 10 ימים, שבועיים ו־3 שבועות | RAZ TOURS",
    description: "כל המסלולים לתאילנד במקום אחד: לשבוע, ל־10 ימים, לשבועיים ול־3 שבועות, ו־12 שילובי יעדים עם מספר הלילות המומלץ, המעברים והעונה המתאימה לכל מסלול.",
    tagline: `מסלולים לפי אורך הטיול, ו־${D.routes.length} שילובי יעדים עם לילות, מעברים ועונה`,
    image: "photos/destination-lan.jpg",
    plan: "רוצים מסלול שמתאים בדיוק לכם? ספרו לנו כמה ימים יש לכם ומה אתם אוהבים.",
  };
  const itLens = [["thailand-1-week", "שבוע בתאילנד", 7, "בנגקוק ויעד חוף אחד, או בנגקוק והצפון. מעבר אחד בלבד, כדי שיישאר זמן לנוח."], ["thailand-10-days", "10 ימים בתאילנד", 9, "עיר ושני יעדים, או עיר ואי אחד בקצב רגוע."], ["thailand-2-weeks", "שבועיים בתאילנד", 14, "אורך נוח לטיול ראשון: בנגקוק ושניים עד שלושה יעדים באותו צד."], ["thailand-3-weeks", "3 שבועות בתאילנד", 20, "מספיק זמן לשלב את בנגקוק, הצפון והאיים באותו טיול."]];
  const itRange = (ids) => [ids.reduce((t, id) => t + byId[id].lo, 0), ids.reduce((t, id) => t + byId[id].hi, 0)];
  const itFit = (ids) => { const [lo, hi] = itRange(ids); return itLens.filter(([, , n]) => n >= lo && n <= hi); };
  const itAll = D.routes.filter(([ids]) => ids.every((id) => byId[id] && GUIDE_SLUGS[id]));
  const itRegs = [["and", "it-andaman", "מסלולים בחוף אנדמן"], ["gulf", "it-gulf", "מסלולים באיי המפרץ"], ["north", "it-north", "מסלולים בצפון תאילנד"], ["east", "it-east", "מסלולים קרובים לבנגקוק"]];
  const itRegOf = (ids) => { const r = byId[ids[1]].reg; return r === "center" ? "east" : r; };
  const itCard = ([ids, txt]) => {
    const [lo, hi] = itRange(ids), fit = itFit(ids);
    const legs = ids.slice(1).map((id, k) => `<li><b>${attr(short(ids[k]))} ← ${attr(short(id))}:</b> ${attr(conn(ids[k], id) || "מעבר יבשתי")}</li>`).join("");
    return `<div><h3>${ids.map((id) => `<a href="/${GUIDE_SLUGS[id]}/">${attr(short(id))}</a>`).join(" ← ")}</h3><p>${attr(txt)}</p><p><b>כמה זמן:</b> <span class="nw">${lo}–${hi} לילות</span> (${ids.map((id) => `${attr(short(id))} ${nights(id)}`).join(", ")})</p><ul>${legs}</ul>${fit.length ? `<p><b>אורך מתאים:</b> ${fit.map(([sl, nm]) => `<a href="/${sl}/">${nm}</a>`).join(" · ")}</p>` : ""}</div>`;
  };
  const itSecs = itRegs.map(([reg, anchor, title]) => [reg, anchor, title, itAll.filter(([ids]) => itRegOf(ids) === reg)]).filter((x) => x[3].length);
  const itBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>קודם קובעים כמה לילות יש, ואז בוחרים צד לפי העונה: חוף אנדמן או איי המפרץ. ראו <a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד</a>.</li>
<li>כמעט כל מסלול מתחיל בבנגקוק, וממנה ממשיכים בטיסת פנים או בנסיעה.</li>
<li>עדיף מעט יעדים עם יותר לילות בכל אחד. ראו <a href="/how-many-days-in-thailand/">כמה ימים צריך בכל יעד</a>.</li>
<li>מתלבטים בין שני יעדים? ראו את <a href="/thailand-comparisons/">כל ההשוואות בין היעדים</a>.</li>
</ul></section>
<section class="g-sec" id="by-length"><h2>מסלולים לפי אורך הטיול</h2><div class="g-list">${itLens.map(([sl, nm, n, txt]) => `<div><h3><a href="/${sl}/">${nm}</a></h3><p>${txt}</p><p><span class="nw">${n} לילות</span> · חלוקת לילות, מעברים ורעיונות לכל יום</p></div>`).join("")}</div><p>טיול ראשון? התחילו ב<a href="/thailand-first-time/">מדריך לטיול ראשון בתאילנד</a>.</p></section>
${itSecs.map(([reg, anchor, title, rs]) => `<section class="g-sec" id="${anchor}"><h2>${title}</h2><p><b>העונה המתאימה:</b> ${attr(S[reg][0])}.</p><div class="g-list">${rs.map(itCard).join("")}</div><p class="reg-links"><b>מדריכי היעדים:</b> ${regLinks(reg)}</p></section>`).join("")}
<section class="g-sec" id="how"><h2>איך בוחרים מסלול</h2><ul>
<li><b>לפי העונה:</b> בכל חודש יש צד שמתאים יותר לחופים. בעמודי <a href="/best-time-to-visit-thailand/">מתי לטוס</a> יש פירוט לכל חודש.</li>
<li><b>לפי מי נוסע:</b> <a href="/thailand-with-kids/">תאילנד עם ילדים</a> ו<a href="/thailand-for-couples/">תאילנד לזוגות ולירח דבש</a>.</li>
<li><b>לפי המעברים:</b> כמה שפחות מעברים, יותר זמן בכל יעד. פירוט המעברים בעמוד <a href="/transfers/">מעברים בין היעדים</a>.</li>
<li><b>מסלול אישי:</b> <a href="/#quiz">ענו על כמה שאלות</a> וקבלו מסלול עם חלוקת לילות.</li>
</ul></section>`;
  const itToc = `<a href="#short">בקצרה</a><a href="#by-length">לפי אורך הטיול</a>${itSecs.map(([, anchor, title]) => `<a href="#${anchor}">${title}</a>`).join("")}<a href="#how">איך בוחרים מסלול</a>`;
  urls.push(page(itHub, itBody, itToc));
  // עמוד שאלות נפוצות מרכזי: מאגד את השאלות של כל הכתבות (tools/topic-faq.js) לפי נושא, עם קישור לכתבה המלאה.
  const fq = {
    slug: "thailand-faq",
    h1: "שאלות נפוצות על תאילנד",
    title: "שאלות נפוצות על טיול לתאילנד: כל התשובות במקום אחד | RAZ TOURS",
    description: "כל השאלות הנפוצות על טיול לתאילנד במקום אחד: מתי לטוס, כמה זמן צריך, איזה יעד לבחור, כסף, סים, כשר, ילדים, מעברים ואיפה לישון, עם קישור לכתבה המלאה.",
    tagline: "תשובות קצרות לפי נושא, עם קישור לכתבה המלאה",
    image: "photos/destination-lip.jpg",
    plan: "לא מצאתם תשובה? דברו איתנו ונבנה לכם מסלול.",
  };
  const FQ_IDS = ["faq-areas", "faq-plan", "faq-choose", "faq-when", "faq-practical", "faq-do"];
  const fqGroups = MORE_TITLES.map((title, g) => [title, PAGES.filter(([sl]) => moreGroup(sl) === g && sl !== "thailand-faq" && (FAQ[sl] || []).length)]).map(([title, pgs], g) => [title, pgs, pgs.reduce((x, [sl]) => x + FAQ[sl].length, 0), FQ_IDS[g]]).filter(([, pgs]) => pgs.length);
  const fqOrder = [1, 3, 4, 5, 2, 0].map((g) => fqGroups.find(([, , , id]) => id === FQ_IDS[g])).filter(Boolean);
  // שאלות שמוצגות בכתבות דרך faqSchema (אטרקציות, טיסות, טיולי יום, חודשים) נאספות ב-page() לתוך EXTRA_FAQ.
  const fqExtra = EXTRA_FAQ.filter(([sl]) => !sl.startsWith("thailand-in-") && sl !== "thailand-first-time");
  const fqMonths = EXTRA_FAQ.filter(([sl]) => sl.startsWith("thailand-in-"));
  const fqExtraOf = (gid) => fqExtra.filter(([sl]) => FQ_IDS[moreGroup(sl)] === gid);
  const fqExtraHtml = (gid) => fqExtraOf(gid).map(([sl, nm, qa]) => `<h3 class="faq-src"><a href="/${sl}/">${attr(nm)}</a></h3><div class="g-list">${qa.map(([q, a]) => `<div><h4>${attr(q)}</h4><p>${attr(a)}</p></div>`).join("")}</div>`).join("");
  const fqMonthsCnt = fqMonths.reduce((x, [, , qa]) => x + qa.length, 0);
  const fqMonthsHtml = fqMonths.length ? `<details class="g-sec month-fold stay-fold" id="faq-months"><summary><h2>תאילנד לפי חודש</h2><span class="month-top">${fqMonthsCnt} שאלות</span></summary>${fqMonths.map(([sl, nm, qa]) => `<h3 class="faq-src"><a href="/${sl}/">${attr(nm)}</a></h3><div class="g-list">${qa.map(([q, a]) => `<div><h4>${attr(q)}</h4><p>${attr(a)}</p></div>`).join("")}</div>`).join("")}</details>` : "";
  fqOrder.forEach((g) => { g[2] += fqExtraOf(g[3]).reduce((x, [, , qa]) => x + qa.length, 0); });
  const fqTotal = fqOrder.reduce((x, [, , c]) => x + c, 0) + fqMonthsCnt;
  const fqBody = `<section class="g-sec" id="short"><h2>בקצרה</h2><ul>
<li>בעמוד ${fqTotal} שאלות ותשובות מכל הכתבות במדריך, מחולקות לפי נושא.</li>
<li>בוחרים נושא, לוחצים ורואים את התשובות. מתחת לכל קבוצת שאלות יש קישור לכתבה המלאה.</li>
<li>לא מצאתם תשובה? התקשרו: <a class="nw" href="tel:+972505192599">050-519-2599</a>, או <a href="/#quiz">בנו מסלול אישי בכמה קליקים</a>.</li>
</ul></section>
${fqOrder.map(([title, pgs, cnt, id], i) => `<details class="g-sec month-fold stay-fold" id="${id}"${i === 0 ? " open" : ""}><summary><h2>${title}</h2><span class="month-top">${cnt} שאלות</span></summary>${pgs.map(([sl, nm]) => `<h3 class="faq-src"><a href="/${sl}/">${attr(nm)}</a></h3><div class="g-list">${FAQ[sl].map(([q, a]) => `<div><h4>${attr(q)}</h4><p>${attr(a)}</p></div>`).join("")}</div>`).join("")}${fqExtraHtml(id)}</details>`).join("")}${fqMonthsHtml}`;
  const fqToc = `<a href="#short">בקצרה</a>${fqOrder.map(([title, , , id]) => `<a href="#${id}">${title}</a>`).join("")}${fqMonths.length ? `<a href="#faq-months">לפי חודש</a>` : ""}`;
  urls.push(page(fq, fqBody, fqToc));
  return urls;
};
