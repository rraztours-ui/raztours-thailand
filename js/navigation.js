/* ניווט בין נושאי המדריך בעמוד הראשי (הלשוניות שב־.guide-nav) */
{
  const links = [...document.querySelectorAll(".guide-nav a")];
  const panels = links.map((link) => document.querySelector(link.hash));
  panels.forEach((panel) => panel.classList.add("guide-panel"));
  function showSection() {
    const target = document.getElementById(location.hash.slice(1));
    // בכניסה לעמוד בלי נושא נבחר מציגים את מדריכי היעדים, כדי שלא יישאר ריק מתחת לתפריט
    const chosen = panels.find((panel) => panel.contains(target));
    const selected = chosen || document.getElementById("guides");
    panels.forEach((panel, index) => {
      panel.hidden = panel !== selected;
      if (panel === selected) {
        links[index].setAttribute("aria-current", "location");
        const nav = links[index].parentElement;
        if (chosen && nav.scrollWidth > nav.clientWidth) links[index].scrollIntoView({ inline: "center", block: "nearest" });
      }
      else links[index].removeAttribute("aria-current");
    });
    if (chosen) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  /* בתפריט הנגלל במובייל: מסתירים את החץ כשמגיעים לסוף */
  const nav = links[0].parentElement;
  const markEnd = () => nav.classList.toggle("at-end", Math.abs(nav.scrollLeft) + nav.clientWidth >= nav.scrollWidth - 12);
  nav.addEventListener("scroll", markEnd, { passive: true });
  addEventListener("resize", markEnd);
  markEnd();
  addEventListener("hashchange", showSection);
  /* לחיצה חוזרת על קישור לנושא שכבר פתוח לא מפעילה hashchange, אז גוללים אליו ידנית */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash.length > 1 && a.hash === location.hash) showSection();
  });
  showSection();
}
