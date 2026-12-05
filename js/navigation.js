{
  const links = [...document.querySelectorAll(".guide-nav a")];
  const panels = links.map((link) => document.querySelector(link.hash));
  panels.forEach((panel) => panel.classList.add("guide-panel"));
  function showSection() {
    const target = document.getElementById(location.hash.slice(1));
    const selected = panels.find((panel) => panel.contains(target));
    panels.forEach((panel, index) => {
      panel.hidden = panel !== selected;
      if (panel === selected) links[index].setAttribute("aria-current", "location");
      else links[index].removeAttribute("aria-current");
    });
    if (selected) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  addEventListener("hashchange", showSection);
  showSection();
}
