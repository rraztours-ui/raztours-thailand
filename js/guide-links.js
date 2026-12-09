/* קיצורי דרך למדריכי היעד המלאים (destination.html), לפי היעדים שיש להם מדריך ב־js/data/guides.js */
{
  const ids = D.dest.filter((d) => GUIDES[d.id]);
  if (ids.length)
    $("guide-links").innerHTML =
      `<div class="guide-link-row">` +
      ids
        .map(
          (d) =>
            `<a class="guide-link" href="${guideUrl(d.id)}">${destinationImage(d.id, "", "calc(100vw - 32px)")}<span>${esc(d.name)}</span></a>`,
        )
        .join("") +
      `</div>`;
}
