/* קיצורי דרך למדריכי היעד המלאים (למשל /phuket/), לפי היעדים שיש להם מדריך ב־js/data/guides.js */
{
  const ids = D.dest.filter((d) => GUIDES[d.id]);
  if (ids.length)
    $("guide-links").innerHTML =
      `<div class="guide-link-row">` +
      ids
        .map(
          (d) =>
            `<a class="guide-link" href="${guideUrl(d.id)}">${destinationImage(d.id, "", "(max-width: 760px) calc(50vw - 24px), 220px")}<span>${esc(d.name)}</span></a>`,
        )
        .join("") +
      `</div>`;
}
