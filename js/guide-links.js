/* קיצורי דרך למדריכי היעד המלאים (destination.html), לפי היעדים שיש להם מדריך ב־js/data/guides.js */
{
  const ids = D.dest.filter((d) => GUIDES[d.id]);
  if (ids.length)
    $("guide-links").innerHTML =
      `<h3>מדריכי יעד מלאים</h3><div class="guide-link-row">` +
      ids
        .map(
          (d) =>
            `<a class="guide-link" href="destination.html?d=${d.id}"><img src="${img(d.id)}" alt="" loading="lazy"><span>${esc(d.name)}</span></a>`,
        )
        .join("") +
      `</div>`;
}
