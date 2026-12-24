/* כרטיס ידיעה אחד, משותף לעמוד החדשות וללשונית החדשות בעמוד הראשי.
 * התמונה: תמונת היעד שהידיעה מקשרת אליו (הקישור הראשון), מתוך js/data/images.js.
 * אפשר לקבוע תמונה אחרת לידיעה עם השדה img (נתיב לתמונה באתר, עם רישיון). */
const fmt = (d) => { const [y, m, dd] = d.split("-"); return `${+dd}.${+m}.${y}`; };
module.exports = (n, attr, IMG, GUIDE_SLUGS) => {
  let img = n.img;
  if (!img) {
    const slug = (n.links[0] || [])[1]?.split("/")[1];
    const id = Object.keys(GUIDE_SLUGS).find((k) => GUIDE_SLUGS[k] === slug);
    if (id && IMG[id]) img = IMG[id].replace(/\.jpg$/, "-s.jpg");
  }
  const pic = img ? `<img class="news-img" src="/${img.replace(/^\//, "")}" alt="" loading="lazy" width="360" height="240" />` : "";
  return `<article class="${img ? "has-img" : ""}">${pic}<div class="news-body"><p class="news-meta"><time datetime="${n.date}">${fmt(n.date)}</time> · ${attr(n.tag)}</p><h3>${attr(n.title)}</h3><p class="news-text">${attr(n.text)}</p><p class="news-links">${n.links.map(([t, h]) => `<a href="${h}">${attr(t)}</a>`).join(" · ")} · מקור: <a href="${n.source[1]}" target="_blank" rel="noopener">${attr(n.source[0])}</a></p></div></article>`;
};
