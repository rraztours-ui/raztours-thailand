/* מדריך אזורים: איפה לישון בכל יעד ולמי זה מתאים (הנתונים ב־js/data/areas.js) */
function areaCards(id) {
  const guide = AREAS[id];
  if (!guide) return "";
  return `<p class="areas-intro">${esc(guide.intro)}</p><div class="area-grid">${guide.areas
    .map(
      (a) => `<article class="area-card">${areaPhoto(a)}<h4>${esc(a.n)}</h4><p>${esc(a.d)}</p>
        <p class="area-for"><b>מתאים ל:</b> ${esc(a.f)}</p>${a.c ? `<p class="area-note">${esc(a.c)}</p>` : ""}</article>`,
    )
    .join("")}</div>`;
}
$("area-list").innerHTML = D.dest
  .filter((d) => AREAS[d.id])
  .map(
    (d) =>
      `<details data-destination="${d.id}"><summary>${esc(d.name)}</summary>${areaCards(d.id)}</details>`,
  )
  .join("");
destinationFilter("area-filter", "area-list");
