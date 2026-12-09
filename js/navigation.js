{
  const links = [...document.querySelectorAll(".guide-nav a")];
  const panels = links.map((link) => document.querySelector(link.hash));
  panels.forEach((panel) => panel.classList.add("guide-panel"));
  function showSection() {
    const target = document.getElementById(location.hash.slice(1));
    const selected = panels.find((panel) => panel.contains(target));
    panels.forEach((panel, index) => {
      panel.hidden = panel !== selected;
      if (panel === selected) {
        links[index].setAttribute("aria-current", "location");
        const nav = links[index].parentElement;
        if (nav.scrollWidth > nav.clientWidth) links[index].scrollIntoView({ inline: "center", block: "nearest" });
      }
      else links[index].removeAttribute("aria-current");
    });
    if (selected) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  addEventListener("hashchange", showSection);
  /* לחיצה חוזרת על קישור לנושא שכבר פתוח לא מפעילה hashchange, אז גוללים אליו ידנית */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash.length > 1 && a.hash === location.hash) showSection();
  });
  showSection();
}
