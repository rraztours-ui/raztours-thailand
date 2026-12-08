/* אטרקציות, מלונות לפי יעד, מעברים וחלון פרטי יעד */
for (const destination of D.dest) {
  const guide = GUIDES[destination.id];
  if (guide) {
    const shots = (GUIDE_PHOTOS[destination.id] || {}).mustSee || {};
    const top = guide.mustSee.slice(0, 6);
    const cards = top
      .map(([title, description]) => {
        const photo = shots[title];
        const picture = photo
          ? `<img src="/${esc(photo.path)}" alt="${esc(title)}" loading="lazy" decoding="async" width="1000" height="${photo.height}"><small class="photo-credit"><a href="${esc(photo.source)}">${esc(photo.artist)}</a> · ${esc(photo.license)}</small>`
          : "";
        const fee = isPaid(destination.id, title) ? `<span class="paid-tag">בתשלום</span>` : "";
        const en = attrEn(title) ? `<span class="attr-en" lang="en" dir="ltr">${esc(attrEn(title))}</span>` : "";
        return `<article class="activity-card">${picture}<h4>${esc(title)}${fee}</h4>${en}<p>${esc(description)}</p></article>`;
      })
      .join("");
    const total = ["mustSee", "families", "couples", "dayTrips"].reduce((n, k) => n + (guide[k] || []).length, 0);
    $("activity-list").insertAdjacentHTML(
      "beforeend",
      `<details data-destination="${destination.id}"><summary>${esc(destination.name)}</summary><div class="activity-grid">${cards}</div><a class="btn activity-all" href="${guideUrl(destination.id)}#see">לכל ${total} האטרקציות ב${esc(destination.name)}</a></details>`,
    );
  }
  $("stay-list").insertAdjacentHTML(
    "beforeend",
    `<details data-destination="${destination.id}"><summary>${esc(destination.name)}</summary><div class="activity-grid">${
      destination.hotels
        .map((hotel) => {
          const image = hotel.photo
            ? `<img src="${esc(hotel.photo)}" alt="${esc(hotel.n)}" loading="lazy">`
            : destination.id === "bkk" && hotel.n === "Centara Grand"
              ? `<img src="photos/centara.jpg" alt="Centara Grand Bangkok" loading="lazy" width="180"><a href="https://commons.wikimedia.org/wiki/File:Centara_Grand_Hotel.jpg">צילום: Tee Meng, נחלת הכלל</a>`
              : "";
          return `<article class="activity-card hotel-tile">${image}<h4 dir="auto">${esc(hotel.n)}</h4><p>${esc(hotel.t)}</p>${ratingBadge(hotel)}<a class="hotel-search" href="${esc(hotelBookingUrl(hotel))}">לחיפוש ולהזמנה ב־RAZ TOURS</a></article>`;
        })
        .join("") || "<p>עדיין אין מלונות ברשימה ליעד הזה.</p>"
    }</div></details>`,
  );
}
$("transfer-destinations").innerHTML = D.dest
  .map(
    (d) =>
      `<details data-destination="${d.id}"><summary>${esc(d.name)}</summary><p>${esc(d.acc)}</p></details>`,
  )
  .join("");
function destinationFilter(filterId, listId) {
  const filter = $(filterId);
  const rows = [...$(listId).querySelectorAll("[data-destination]")];
  filter.innerHTML = `<div class="library-filter" role="group" aria-label="סינון יעדים"><button type="button" class="chip" data-scope="popular" aria-pressed="true">יעדים פופולריים</button><button type="button" class="chip" data-scope="all" aria-pressed="false">כל היעדים</button><label>בחירת יעד <select><option value="">כל היעדים בקבוצה</option></select></label></div>`;
  const select = filter.querySelector("select");
  let scope = "popular";
  const inScope = (id) => scope === "all" || popularDestinations.has(id);
  function update(reset) {
    if (reset)
      select.innerHTML =
        `<option value="">כל היעדים בקבוצה</option>` +
        D.dest
          .filter((d) => inScope(d.id))
          .map((d) => `<option value="${d.id}">${esc(d.name)}</option>`)
          .join("");
    rows.forEach((row) => {
      const id = row.dataset.destination;
      row.hidden = !inScope(id) || Boolean(select.value && select.value !== id);
      row.open = Boolean(select.value && !row.hidden);
    });
  }
  filter.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-scope]");
    if (!button) return;
    scope = button.dataset.scope;
    filter
      .querySelectorAll("button")
      .forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    update(true);
  });
  select.addEventListener("change", () => update(false));
  update(true);
}
destinationFilter("activity-filter", "activity-list");
destinationFilter("stay-filter", "stay-list");
destinationFilter("transfer-filter", "transfer-destinations");
function openSheet(id) {
  const d = byId[id],
    c = D.credits[id],
    s = D.seasons[d.reg];
  const on = inPlan(id);
  $("sheet").innerHTML =
    `<div class="sh-img">${img(id) ? `<img loading="lazy" src="${img(id)}" alt="${esc(c?.caption || d.name)}">` : ""}<button class="close" id="cls" aria-label="סגירה">✕</button>
    ${c ? `<span class="credit">${esc(c.caption)} · ${esc(c.artist)} · ${esc(c.license)}</span>` : ""}</div>
    <div class="sh"><h3>${d.name}</h3><p>${esc(d.sum)}</p>${typeof GUIDES !== "undefined" && GUIDES[id] ? `<a class="btn hot sh-guide" href="${guideUrl(id)}">למדריך המלא על ${esc(d.name)} ←</a>` : ""}
    <dl class="facts">
      <div><dt>למי מתאים</dt><dd>${esc(d.aud)}</dd></div>
      <div><dt>כמה לילות</dt><dd>${d.hi ? `${d.lo}–${d.hi} לילות` : "מתאים כטיול יום מפטאיה"}</dd></div>
      <div><dt>איך מגיעים</dt><dd>${esc(d.acc)}</dd></div>
      <div><dt>מתי כדאי</dt><dd>${esc(s[0])}</dd></div>
      <div><dt>עונת הגשמים</dt><dd>${esc(s[1])}</dd></div>
      <div><dt>בית חב״ד</dt><dd>${d.chabad ? `יש · ${esc(d.chabad)}` : "לא מופיע ברשימה הרשמית"} · <a href="https://chabadthailand.co.il/houses/">חב״ד תאילנד</a></dd></div>
    </dl>
    <h4>מה עושים ביעד</h4><ul class="hl">${d.hl.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
    ${d.source ? `<p><a href="${esc(d.source)}">מידע מרשות התיירות של תאילנד</a></p>` : ""}
    ${d.hotels.length ? `<h4>איפה לנים · ${d.hotels.length} אפשרויות</h4><div class="hotels">${d.hotels.map((h) => `<div class="hotel"><div><b>${esc(h.n)}</b>${ratingBadge(h)}<span>${esc(h.t)}</span></div></div>`).join("")}</div>` : ""}
    ${d.hi ? `<button class="btn add ${on ? "on" : ""}" id="tog">${on ? "הסירו מהמסלול" : "הוסיפו למסלול שלי +"}</button>` : ""}</div>`;
  const dlg = $("sheet");
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  $("cls").onclick = () => dlg.close();
  const t = $("tog");
  if (t)
    t.onclick = () => {
      toggleDestination(id);
      openSheet(id);
    };
}
$("sheet").addEventListener("click", (e) => {
  if (e.target === $("sheet")) $("sheet").close();
});
function toast(t) {
  const el = $("toast");
  el.textContent = t;
  el.classList.add("on");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => el.classList.remove("on"), 1800);
}
