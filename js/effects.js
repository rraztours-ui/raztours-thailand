/* אנימציות עדינות בגלילה. מכבד הגדרת "הפחתת תנועה" של המכשיר. */
{
  const targets = document.querySelectorAll(
    ".sec-head, .route-choices, .guide-library > h2, .guide-library > p, .expert-tips article, .foot > div",
  );
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
}
