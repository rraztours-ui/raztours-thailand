/* בניית תוכן מדריך יעד כמחרוזת HTML. משמש גם את הדפדפן וגם את tools/build-pages.js שמייצר עמודים קבועים לגוגל. */
const GUIDE_SLUGS = {
  bkk: "bangkok",
  hkt: "phuket",
  sam: "koh-samui",
  kbi: "krabi",
  pha: "koh-phangan",
  phi: "koh-phi-phi",
  cmi: "chiang-mai",
  pty: "pattaya",
  lak: "khao-lak",
  lan: "koh-lanta",
  tao: "koh-tao",
  cha: "koh-chang",
  cri: "chiang-rai",
  hua: "hua-hin",
  kol: "koh-larn",
  sme: "koh-samet",
  kud: "koh-kood",
  lip: "koh-lipe",
  yao: "koh-yao-noi",
  skt: "sukhothai",
  kan: "kanchanaburi",
  pai: "pai",
  ayu: "ayutthaya",
  sok: "khao-sok",
  udo: "udon-thani",
  ubo: "ubon-ratchathani",
};
const guideUrl = (id) => `/${GUIDE_SLUGS[id]}/`;

// קישורים מכל מדריך יעד לכתבות הגג של האזור שלו (איים, צפון, סביבת בנגקוק)
const GUIDE_HUBS = [
  [["hkt", "phi", "lan", "yao", "lip", "sam", "pha", "tao", "sme", "kol", "cha", "kud"], "/thailand-islands/", "האיים בתאילנד: איזה אי לבחור"],
  [["hkt", "kbi", "phi", "lan", "lak", "sok", "yao", "lip"], "/andaman-coast/", "חוף אנדמן: יעדים ומסלול"],
  [["sam", "pha", "tao"], "/gulf-islands/", "איי המפרץ: קוסמוי, קופנגן וקו טאו"],
  [["cmi", "cri", "pai", "skt"], "/northern-thailand/", "צפון תאילנד: יעדים ומסלול"],
  [["pty", "kol", "sme", "cha", "kud"], "/eastern-thailand/", "החוף המזרחי: פטאיה, קו סמט, קו צ׳אנג וקו קוד"],
  [["bkk", "ayu", "kan", "hua", "pty", "sme"], "/day-trips-from-bangkok/", "טיולי יום מבנגקוק ויעדים קרובים"],
];
const hubLinks = (id) => {
  const links = GUIDE_HUBS.filter(([ids]) => ids.includes(id)).map(([, href, text]) => `<a href="${href}">${text}</a>`);
  return links.length ? `<p class="g-more-links">${links.join(" · ")}</p>` : "";
};
// כתבות ההשוואה שכל יעד מופיע בהן. השוואה חדשה ב-tools/build-topics.js (versusPages) מוסיפים גם כאן.
const GUIDE_VS = [
  [["ayu", "kan"], "ayutthaya-or-kanchanaburi", "איותאיה או קנצ׳נבורי"],
  [["sok", "lak"], "khao-sok-or-khao-lak", "קאו סוק או קאו לאק"],
  [["hkt", "sam"], "phuket-or-koh-samui", "פוקט או קוסמוי"],
  [["kbi", "hkt"], "krabi-or-phuket", "קראבי או פוקט"],
  [["pha", "sam"], "koh-phangan-or-koh-samui", "קופנגן או קוסמוי"],
  [["bkk", "cmi"], "bangkok-or-chiang-mai", "בנגקוק או צ׳יאנג מאי"],
  [["phi", "kbi"], "koh-phi-phi-or-krabi", "קו פי פי או קראבי"],
  [["pty", "hua"], "pattaya-or-hua-hin", "פטאיה או הואה הין"],
  [["lan", "phi"], "koh-lanta-or-koh-phi-phi", "קו לנטה או קו פי פי"],
  [["sme", "cha"], "koh-samet-or-koh-chang", "קו סמט או קו צ׳אנג"],
  [["cmi", "cri"], "chiang-mai-or-chiang-rai", "צ׳יאנג מאי או צ׳יאנג ראי"],
  [["tao", "pha"], "koh-tao-or-koh-phangan", "קו טאו או קופנגן"],
  [["lak", "hkt"], "khao-lak-or-phuket", "קאו לאק או פוקט"],
  [["lip", "lan"], "koh-lipe-or-koh-lanta", "קו ליפה או קו לנטה"],
  [["kud", "cha"], "koh-kood-or-koh-chang", "קו קוד או קו צ׳אנג"],
  [["hua", "sme"], "hua-hin-or-koh-samet", "הואה הין או קו סמט"],
  [["yao", "lan"], "koh-yao-noi-or-koh-lanta", "קו יאו נוי או קו לנטה"],
  [["kbi", "lan"], "krabi-or-koh-lanta", "קראבי או קו לנטה"],
  [["sam", "tao"], "koh-samui-or-koh-tao", "קוסמוי או קו טאו"],
  [["hkt", "phi"], "phuket-or-koh-phi-phi", "פוקט או קו פי פי"],
  [["cmi", "pai"], "chiang-mai-or-pai", "צ׳יאנג מאי או פאי"],
  [["sam", "kbi"], "koh-samui-or-krabi", "קוסמוי או קראבי"],
  [["pai", "cri"], "pai-or-chiang-rai", "פאי או צ׳יאנג ראי"],
];
const GUIDE_ROUTE_IDS = ["bkk", "hkt", "kbi", "lan", "phi", "sam", "pha", "tao", "cmi", "cri", "hua", "pty", "cha"];
const vsLinks = (id, nm) => {
  const links = GUIDE_VS.filter(([ids]) => ids.includes(id)).map(([, slug, text]) => `<a href="/${slug}/">${text}?</a>`);
  if (GUIDE_ROUTE_IDS.includes(id)) links.push(`<a href="/thailand-itineraries/">מסלולים עם ${nm}</a>`);
  if (!links.length) return "";
  if (GUIDE_VS.some(([ids]) => ids.includes(id))) links.push(`<a href="/thailand-comparisons/">כל ההשוואות</a>`);
  return `<p class="g-vs-title"><b>מתלבטים?</b> השוואות ומסלולים עם ${nm}:</p><nav class="guide-articles g-vs" aria-label="השוואות ומסלולים עם ${nm}">${links.join("")}</nav>`;
};
// כתבות הנושא שבהן לכל יעד יש פרק משלו (לפי ה-slug של המדריך). כשיעד נוסף לכתבת נושא, מוסיפים אותו גם כאן.
const GUIDE_THEMES = [
  ["temples-in-thailand", "מקדשים ב", ["bangkok", "chiang-mai", "chiang-rai", "ayutthaya", "sukhothai", "phuket", "koh-samui", "krabi", "koh-lanta", "pattaya", "hua-hin", "pai", "ubon-ratchathani"]],
  ["nature-in-thailand", "טבע ב", ["khao-sok", "kanchanaburi", "chiang-mai", "pai", "krabi", "koh-samui", "koh-phangan", "koh-chang", "koh-phi-phi", "koh-lanta", "ubon-ratchathani", "udon-thani", "khao-lak", "koh-kood"]],
  ["snorkeling-and-diving-in-thailand", "שנורקלינג ב", ["koh-tao", "koh-lipe", "koh-phi-phi", "koh-lanta", "phuket", "khao-lak", "krabi", "koh-samui", "koh-phangan", "koh-chang", "koh-larn", "koh-samet", "koh-kood"]],
  ["beaches-in-thailand", "החופים ב", ["phuket", "koh-phi-phi", "krabi", "koh-lipe", "koh-lanta", "koh-samui", "koh-phangan", "koh-tao", "koh-chang", "koh-kood", "koh-samet", "koh-larn", "koh-yao-noi"]],
  ["markets-in-thailand", "שווקים ב", ["bangkok", "chiang-mai", "hua-hin", "phuket", "krabi", "pattaya", "chiang-rai", "koh-phangan", "udon-thani", "ayutthaya", "khao-lak", "koh-lipe"]],
  ["sunsets-and-viewpoints-in-thailand", "שקיעות ותצפיות ב", ["phuket", "koh-phi-phi", "koh-tao", "koh-phangan", "pai", "koh-lipe", "pattaya", "koh-samui", "krabi", "koh-lanta", "koh-chang", "kanchanaburi", "ubon-ratchathani", "udon-thani", "ayutthaya", "khao-lak", "koh-samet", "koh-kood", "sukhothai"]],
  ["nightlife-in-thailand", "חיי לילה ב", ["bangkok", "phuket", "koh-phangan", "pattaya", "koh-samui", "koh-phi-phi", "koh-tao", "chiang-mai", "krabi", "koh-chang", "chiang-rai", "hua-hin", "pai", "ubon-ratchathani", "khao-lak", "koh-samet", "koh-lipe"]],
];
const themeLinks = (id, nm) => {
  const slug = GUIDE_SLUGS[id];
  const links = GUIDE_THEMES.filter(([, , slugs]) => slugs.includes(slug)).map(([page, label]) => `<a href="/${page}/#${slug}">${label}${nm}</a>`);
  links.push(`<a href="/day-trips-in-thailand/#${slug}">טיולי יום מ${nm}</a>`, `<a href="/things-to-do-in-thailand/">אטרקציות בכל תאילנד</a>`);
  return `<nav class="guide-articles g-vs g-themes" aria-label="עוד על ${nm}">${links.join("")}</nav>`;
};
function guideContent(id) {
  const d = byId[id];
  const g = GUIDES[id];
  if (!d || !g) return null;
  const SHOW = 6;
  const list = (rows, photos = {}, more = "") => {
    const card = ([title, description]) => {
      const photo = photos[title] || tourShots[title];
      const figure = photo
        ? `<figure class="g-attraction-photo"><img src="/${esc(photo.path)}" width="1000" height="${photo.height}" alt="${esc(title)}" loading="lazy" decoding="async"><figcaption>צילום: ${esc(photo.artist)} · ${esc(photo.license)}</figcaption></figure>`
        : "";
      const fee = isPaid(id, title) ? `<span class="paid-tag">בתשלום</span>` : "";
      const en = attrEn(title) ? `<span class="attr-en" lang="en" dir="ltr">${esc(attrEn(title))}</span>` : "";
      return `<div>${figure}<h3>${esc(title)}${fee}</h3>${en}<p>${esc(description)}</p></div>`;
    };
    if (!more || rows.length <= SHOW + 1) return `<div class="g-list">${rows.map(card).join("")}</div>`;
    return `<div class="g-list">${rows.slice(0, SHOW).map(card).join("")}</div><details class="g-more"><summary>${esc(more)} (${rows.length - SHOW} נוספות)</summary><div class="g-list">${rows.slice(SHOW).map(card).join("")}</div></details>`;
  };
  const photos = GUIDE_PHOTOS[id] || {};
  // תמונה לאטרקציה בתשלום, אם יש (TOUR_PHOTOS או תמונה קיימת באותו שם)
  const tourShots = Object.assign({}, ...Object.values(photos));
  const tourFigure = (title) => {
    const p = tourShots[title];
    return p ? `<figure class="g-attraction-photo"><img src="/${esc(p.path)}" width="1000" height="${p.height || 667}" alt="${esc(title)}" loading="lazy" decoding="async"><figcaption>צילום: ${esc(p.artist)} · ${esc(p.license)}</figcaption></figure>` : "";
  };
  const bullets = (rows) => `<ul class="g-bullets">${rows.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const areas = AREAS[id];
  const paid = paidActivities[id] || [];
  const warning = `<p class="travel-warning">לפני הנסיעה בדקו את <a href="https://www.gov.il/he/pages/thailand1" target="_blank" rel="noopener noreferrer">אזהרת המסע העדכנית לתאילנד באתר המטה לביטחון לאומי</a>.</p>`;
  const nm = d.name.split(" · ")[0];
  // כותרות h2 עם שם היעד (לחיפוש בגוגל: "אטרקציות בקוסמוי", "טיולי יום מפוקט"). בתפריט העמוד נשארת הכותרת הקצרה.
  const H2 = {
    overview: `${nm} בקצרה`,
    getting: `איך מגיעים ל${nm} ואיך מתניידים`,
    see: `מה חובה לראות ב${nm}`,
    families: `${nm} עם ילדים`,
    couples: `${nm} לזוגות`,
    trips: `טיולי יום מ${nm}`,
    tickets: `אטרקציות ב${nm}`,
    food: `מסעדות ואוכל ב${nm}`,
    shop: `קניות ושווקים ב${nm}`,
    kosher: d.chabad ? `כשר וחב״ד ב${nm}` : `אוכל כשר ב${nm}`,
    plan: `מסלול מומלץ ב${nm}`,
    tips: `טיפים ל${nm}`,
  };
  const sections = [
    [
      "overview",
      "סקירה",
      g.intro.map((p) => `<p class="g-lead">${esc(p)}</p>`).join("") +
        `<dl class="g-facts">${[["למי מתאים", d.aud], ...g.facts].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` +
        hubLinks(id) +
        vsLinks(id, esc(nm)),
    ],
    ["when", `מתי לטוס ל${nm}`, bullets(g.when) + `<p class="g-more-links"><a href="/best-time-to-visit-thailand/">מתי לטוס לתאילנד: כל החודשים</a></p><nav class="guide-articles month-chips" aria-label="תאילנד לפי חודש"><a href="/thailand-in-january/">ינואר</a><a href="/thailand-in-february/">פברואר</a><a href="/thailand-in-march/">מרץ</a><a href="/thailand-in-april/">אפריל</a><a href="/thailand-in-may/">מאי</a><a href="/thailand-in-june/">יוני</a><a href="/thailand-in-july/">יולי</a><a href="/thailand-in-august/">אוגוסט</a><a href="/thailand-in-september/">ספטמבר</a><a href="/thailand-in-october/">אוקטובר</a><a href="/thailand-in-november/">נובמבר</a><a href="/thailand-in-december/">דצמבר</a></nav>`],
    ["getting", "איך מגיעים ואיך מתניידים", list(g.getting) + `<p class="g-more-links"><a href="/flights-to-thailand/">טיסות לתאילנד: איך מגיעים מישראל</a> · <a href="/getting-around-thailand/">תחבורה בכל יעדי תאילנד</a> · <a href="/transfers/">מעברים בין היעדים</a></p>`],
    [
      "areas",
      `איפה לישון ב${nm}`,
      areas
        ? `<p class="g-lead">${esc(areas.intro)}</p><div class="area-grid">${areas.areas.map((a) => `<article class="area-card">${areaPhoto(a, nm)}<h3>${esc(a.n)}</h3><p>${esc(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`).join("")}</div>`
        : "",
    ],
    ["see", "מה חובה לראות", list(g.mustSee, photos.mustSee, `לכל האטרקציות ב${nm}`) + themeLinks(id, esc(nm))],
    ["families", "למשפחות עם ילדים", list(g.families, photos.families) + ((g.families || []).length ? `<p class="g-more-links"><a href="/thailand-with-kids/">תאילנד עם ילדים: המדריך המלא</a></p>` : "")],
    ["couples", "לזוגות", list(g.couples, photos.couples) + ((g.couples || []).length ? `<p class="g-more-links"><a href="/thailand-for-couples/">תאילנד לזוגות: המדריך המלא</a></p>` : "")],
    ["trips", "טיולי יום", list(g.dayTrips, photos.dayTrips) + (id === "bkk" ? `<p class="g-more-links"><a href="/day-trips-from-bangkok/">טיולי יום מבנגקוק: כל הפרטים</a></p>` : `<p class="g-more-links"><a href="/day-trips-in-thailand/">טיולי יום בתאילנד: לאן יוצאים מכל יעד</a></p>`)],
    [
      "tickets",
      "אטרקציות בתשלום",
      (typeof TOURS !== "undefined" && TOURS[id]) || paid.length
        ? ((rows) => {
            const top = typeof toursTop === "function" ? toursTop(id) : 4;
            if (rows.length <= top + 1) return `<div class="g-list">${rows.join("")}</div>`;
            return `<div class="g-list">${rows.slice(0, top).join("")}</div><details class="g-more"><summary>כל האטרקציות ב${esc(nm)} (${rows.length - top} נוספות)</summary><div class="g-list">${rows.slice(top).join("")}</div></details>`;
          })(((typeof TOURS !== "undefined" && TOURS[id]) || paid).map(([n, en, x]) => (TOURS[id] ? [n, en, x] : [n, attrEn(n), en])).map(([n, en, x]) => `<div>${tourFigure(n)}<h3>${esc(n)}</h3>${en ? `<span class="attr-en" lang="en" dir="ltr">${esc(en)}</span>` : ""}<p>${esc(x)}</p></div>`)) + `<p><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS! אשמח להזמין אטרקציות ב${nm}`)}" target="_blank" rel="noopener">להזמנת אטרקציות ב${esc(nm)}: דברו עם הצוות שלנו</a></p>`
        : "",
    ],
    ["food", "מסעדות", bullets(g.food) + `<p class="g-more-links"><a href="/food-in-thailand/">אוכל בתאילנד: מנות ומסעדות בכל יעד</a></p>` + (g.foodPhotos ? `<div class="g-food-photos">${g.foodPhotos.map((f) => `<figure><img src="/${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" width="828" height="488"><figcaption>${esc(f.alt)}</figcaption></figure>`).join("")}</div>` : "") + (g.foodNav ? `<p class="g-food-nav"><b>${esc(g.foodNav.n)}: ניווט</b> <a class="btn ghost-dark" href="https://waze.com/ul?q=${encodeURIComponent(g.foodNav.q)}&navigate=yes" target="_blank" rel="noopener">Waze</a> <a class="btn ghost-dark" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.foodNav.q)}" target="_blank" rel="noopener">Google Maps</a>${g.foodNav.site ? ` <a class="btn ghost-dark" href="${esc(g.foodNav.site)}" target="_blank" rel="noopener">לאתר המסעדה</a>` : ""}</p>` : "")],
    ["shop", "קניות", g.shop ? bullets(g.shop) + `<p class="g-more-links"><a href="/shopping-in-thailand/">שופינג בתאילנד: שווקים וקניונים בכל יעד</a></p>` : ""],
    [
      "kosher",
      d.chabad ? "כשר וחב״ד" : "כשר",
      `<p class="g-lead">${esc(g.kosher)}</p><a class="btn ghost-dark" href="/kosher/">לרשימת הכשר המלאה</a>`,
    ],
    [
      "hotels",
      `מלונות מומלצים ב${nm}`,
      d.hotels.length
        ? `<p class="hotels-all"><b>אלה רק חלק מהאפשרויות.</b> אנחנו מזמינים כמעט כל מלון ב${esc(nm)} ובכל תאילנד. יש לכם מלון בראש? כתבו לנו ונבדוק עבורכם.</p><div class="g-hotels">${d.hotels.map((h) => `<article class="area-card">${h.photo ? `<img src="/${esc(h.photo)}" alt="${esc(h.n)}" loading="lazy">` : ""}<h3 dir="auto">${esc(h.n)}</h3><p>${esc(h.t)}</p>${h.stars ? `<p class="area-for">${h.stars} כוכבים</p>` : ""}<a href="${esc(hotelBookingUrl(h))}">${hotelLinkText(h)}</a></article>`).join("")}</div>`
        : "",
    ],
    ["plan", "מסלול מומלץ", list(g.itinerary) + `<p class="g-more-links"><a href="/how-many-days-in-thailand/">כמה ימים צריך בכל יעד בתאילנד</a></p>`],
    ["tips", "טיפים חשובים", bullets(g.tips) + warning + `<p class="g-more-links"><a href="/thailand-travel-tips/">טיפים לתאילנד: מה חשוב לדעת בכל יעד</a></p>`],
  ].filter(([, , b]) => b);
  const c = D.credits[id];
  return {
    title: `מדריך ${d.name} לישראלים: איפה לישון, מה לעשות ומתי לטוס | RAZ TOURS`,
    description:
      `${g.tagline}. מדריך מלא ל${d.name}: אזורים ומלונות, אטרקציות, כשר, מסלול מומלץ וטיפים מ־RAZ TOURS.`.slice(
        0,
        160,
      ),
    name: d.name,
    tagline: g.tagline,
    image: img(id),
    credit: c ? `${c.caption} · ${c.artist} · ${c.license}` : "",
    toc: [...sections.filter(([sid]) => sid === "overview"), ...sections.filter(([sid]) => sid === "food" || sid === "kosher"), ...sections.filter(([sid]) => !["overview", "food", "kosher"].includes(sid))].map(([sid, t]) => `<a href="#${sid}">${esc(t)}</a>`).join(""),
    body:
      sections
        .map(([sid, t, b]) => `<section class="g-sec" id="${sid}"><h2>${esc(H2[sid] || t)}</h2>${b}</section>`)
        .join("") +
      `<section class="g-sec g-cta"><h2>רוצים את ${esc(nm)} בטיול שלכם?</h2><p>הצוות של RAZ TOURS יבנה איתכם מסלול עם טיסות, מלונות ומחיר.</p>
      <div class="contact-row"><a class="btn hot" href="/#quiz">בנו מסלול במדריך</a><button type="button" class="btn call-me" data-callback="guide-end">חזרו אליי</button><a class="btn call-me" href="tel:+972505192599">התקשרו: 050-519-2599</a><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS, אשמח לעזרה בתכנון טיול שכולל את ${d.name}`)}">כתבו לנו בוואטסאפ</a></div></section>`,
  };
}
if (typeof module !== "undefined") module.exports = { guideContent, GUIDE_SLUGS };
