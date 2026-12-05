/* עמוד מדריך יעד: destination.html?d=<קוד יעד>. הנתונים מ־js/data/guides.js ומשאר קבצי הנתונים. */
{
  const id = new URLSearchParams(location.search).get("d");
  const d = byId[id];
  const g = GUIDES[id];
  const root = $("guide");
  const list = (rows) =>
    `<div class="g-list">${rows.map(([t, x]) => `<div><h4>${esc(t)}</h4><p>${esc(x)}</p></div>`).join("")}</div>`;
  const section = (sid, title, body) =>
    body ? `<section class="g-sec reveal-now" id="${sid}"><h2>${esc(title)}</h2>${body}</section>` : "";
  if (!d || !g) {
    document.title = "מדריך יעד | RAZ TOURS";
    root.innerHTML = `<section class="g-sec"><h2>המדריך ליעד הזה בהכנה</h2><p>בינתיים אפשר לראות את כל היעדים במדריך הראשי.</p><a class="btn hot" href="index.html#dest">לכל היעדים</a></section>`;
  } else {
    document.title = `מדריך ${d.name} | RAZ TOURS`;
    const c = D.credits[id];
    $("g-hero").style.backgroundImage = `url("${img(id)}")`;
    $("g-title").textContent = d.name;
    $("g-tagline").textContent = g.tagline;
    $("g-credit").innerHTML = c ? `${esc(c.caption)} · ${esc(c.artist)} · ${esc(c.license)}` : "";
    const areas = AREAS[id];
    const paid = paidActivities[id] || [];
    const warning = `<p class="travel-warning">לפני הנסיעה בדקו את <a href="https://www.gov.il/he/pages/thailand1" target="_blank" rel="noopener noreferrer">אזהרת המסע העדכנית לתאילנד באתר המטה לביטחון לאומי</a>.</p>`;
    const sections = [
      [
        "overview",
        "סקירה",
        g.intro.map((p) => `<p class="g-lead">${esc(p)}</p>`).join("") +
          `<dl class="g-facts">${[["למי מתאים", d.aud], ...g.facts].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`,
      ],
      ["when", "מתי לנסוע", `<ul class="g-bullets">${g.when.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`],
      ["getting", "איך מגיעים ואיך מתניידים", list(g.getting)],
      [
        "areas",
        "איפה לישון",
        areas
          ? `<p class="g-lead">${esc(areas.intro)}</p><div class="area-grid">${areas.areas.map((a) => `<article class="area-card"><h4>${esc(a.n)}</h4><p>${esc(a.d)}</p><p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`).join("")}</div>`
          : "",
      ],
      ["see", "מה חובה לראות", list(g.mustSee)],
      ["families", "למשפחות עם ילדים", list(g.families)],
      ["couples", "לזוגות", list(g.couples)],
      ["trips", "טיולי יום", list(g.dayTrips)],
      [
        "tickets",
        "אטרקציות בתשלום",
        paid.length
          ? `<div class="g-list">${paid.map(([n, x, u]) => `<div><h4>${esc(n)}</h4><p>${esc(x)}</p>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">לאתר הרשמי</a>` : ""}</div>`).join("")}</div>`
          : "",
      ],
      ["food", "אוכל", `<ul class="g-bullets">${g.food.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`],
      [
        "kosher",
        "כשר וחב״ד",
        `<p class="g-lead">${esc(g.kosher)}</p><a class="btn ghost-dark" href="index.html#kosher">לרשימת הכשר המלאה</a>`,
      ],
      [
        "hotels",
        "מלונות מומלצים",
        d.hotels.length
          ? `<p class="hotels-all"><b>אלה רק חלק מהאפשרויות.</b> אנחנו מזמינים כמעט כל מלון ב${esc(d.name)} ובכל תאילנד. יש לכם מלון בראש? כתבו לנו ונבדוק עבורכם.</p><div class="g-hotels">${d.hotels.map((h) => `<article class="area-card">${h.photo ? `<img src="${esc(h.photo)}" alt="${esc(h.n)}" loading="lazy">` : ""}<h4 dir="auto">${esc(h.n)}</h4><p>${esc(h.t)}</p>${h.stars ? `<p class="area-for">${h.stars} כוכבים</p>` : ""}</article>`).join("")}</div>`
          : "",
      ],
      ["plan", "מסלול מומלץ", list(g.itinerary)],
      [
        "tips",
        "טיפים חשובים",
        `<ul class="g-bullets">${g.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`,
      ],
    ];
    sections.find(([sid]) => sid === "tips")[2] += warning;
    $("g-toc").innerHTML = sections
      .filter(([, , b]) => b)
      .map(([sid, t]) => `<a href="#${sid}">${esc(t)}</a>`)
      .join("");
    root.innerHTML =
      sections.map(([sid, t, b]) => section(sid, t, b)).join("") +
      `<section class="g-sec g-cta"><h2>רוצים את ${esc(d.name)} בטיול שלכם?</h2><p>הצוות של RAZ TOURS יבנה איתכם מסלול עם טיסות, מלונות ומחיר.</p>
      <div class="contact-row"><a class="btn hot" href="index.html#quiz">בנו מסלול במדריך</a><a class="btn hot" href="tel:+972505192599">התקשרו: 050-519-2599</a><a class="btn wa" href="https://wa.me/972505192599?text=${encodeURIComponent(`שלום RAZ TOURS, אשמח לעזרה בתכנון טיול שכולל את ${d.name}`)}">כתבו לנו בוואטסאפ</a></div></section>`;
  }
}
