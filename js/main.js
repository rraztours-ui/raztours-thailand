/* קרדיטים, מפה והפעלה ראשונית */
$("credits").innerHTML =
  Object.entries(D.credits)
    .map(
      ([id, c]) =>
        `<div>${esc(c.caption)} · <a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.artist)}</a> · <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a></div>`,
    )
    .join("") + `<div>מאיה ביי, קו פי פי (תמונה ראשית) · Diego Delso · CC BY-SA 3.0</div>`;

document.body.style.setProperty("--trip-backdrop", `url("${new URL(img("kol"), location.href)}")`);
const mapFrame = document.querySelector("#thailand-map-frame");
mapFrame.addEventListener("load", () => {
  const doc = mapFrame.contentDocument;
  if (!doc?.body) return;
  const resize = () => {
    mapFrame.style.height = doc.body.offsetHeight + 2 + "px";
  };
  new ResizeObserver(resize).observe(doc.body);
  doc.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view-destination]");
    if (button) openSheet(button.dataset.viewDestination);
  });
  resize();
});
renderQ();
renderPlan();
/* קישור ישיר לשאלון (למשל ממודעה) או חזרה באמצע: השאלון נפתח מיד */
if (location.hash === "#quiz" || step > 0 || A[0] != null) {
  $("qbox").hidden = false;
  $("start-quiz").setAttribute("aria-expanded", "true");
}
renderFilters();
renderCards();
