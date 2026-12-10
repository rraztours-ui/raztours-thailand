/* ניווט בין נושאי המדריך בעמוד הראשי (הלשוניות שב־.guide-nav) */
{
  const links = [...document.querySelectorAll(".guide-nav a")];
  const panels = links.map((link) => document.querySelector(link.hash));
  // מסתירים את כל הנושאים לפני שמסמנים אותם, כדי שתמונת השער תיטען רק לנושא שנפתח
  panels.forEach((panel) => { panel.hidden = true; panel.classList.add("guide-panel"); });
  function showSection() {
    const target = document.getElementById(location.hash.slice(1));
    // בכניסה לעמוד בלי נושא נבחר מציגים את בניית המסלול (השאלון), כדי שלא יישאר ריק מתחת לתפריט
    const chosen = panels.find((panel) => panel.contains(target));
    const selected = chosen || document.getElementById("quiz");
    // קודם מסתירים את כל הנושאים הסגורים, ורק אחר כך מודדים את התפריט.
    // מדידה לפני ההסתרה גורמת לדפדפן להוריד את תמונות השער של כל הנושאים.
    panels.forEach((panel, index) => {
      panel.hidden = panel !== selected;
      if (panel === selected) links[index].setAttribute("aria-current", "location");
      else links[index].removeAttribute("aria-current");
    });
    const current = links[panels.indexOf(selected)];
    if (chosen && current && current.parentElement.scrollWidth > current.parentElement.clientWidth)
      current.scrollIntoView({ inline: "center", block: "nearest" });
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
