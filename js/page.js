/* קוד קטן לעמודים שנבנים (מדריכי יעד, עמודי נושא וכתבות). נטען מתוך tools/page-head.html.
   הערה: מדיניות האבטחה של האתר (CSP) חוסמת סקריפטים בתוך ה־HTML, ולכן כל קוד חייב לשבת בקובץ. */
{
  /* הסרגל התחתון מוסתר כל עוד רואים את ההזמנה לבניית מסלול שבראש העמוד, כדי שלא יופיעו שני כפתורים זהים */
  const plan = document.querySelector(".g-plan"), dock = document.querySelector(".g-dock");
  if (plan && dock && "IntersectionObserver" in window)
    new IntersectionObserver(([e]) => dock.classList.toggle("is-hidden", e.isIntersecting)).observe(plan);
}

/* מדריכי יעד במובייל: כל פרק נפתח בלחיצה על הכותרת שלו, כדי שהעמוד לא יהיה גלילה אינסופית.
   הסקירה נשארת פתוחה. במסך רחב הכול פתוח כרגיל (הכלל נמצא ב־css/destination.css). */
{
  const main = document.querySelector(".g-fold");
  const toc = document.querySelector(".g-toc");
  if (main && toc) {
    const ids = [...toc.querySelectorAll('a[href^="#"]')].map((a) => a.hash.slice(1)).filter((id) => id !== "overview");
    const setOpen = (sec, open) => {
      sec.classList.toggle("is-open", open);
      sec.querySelector(".g-fold-btn").setAttribute("aria-expanded", open);
    };
    ids.forEach((id) => {
      const sec = document.getElementById(id);
      const h2 = sec && sec.querySelector(":scope > h2");
      if (!h2) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-fold-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.append(...h2.childNodes);
      h2.append(btn);
      sec.classList.add("can-fold");
      btn.addEventListener("click", () => setOpen(sec, !sec.classList.contains("is-open")));
    });
    main.classList.add("is-ready");
    /* קישור לפרק (מהתפריט, מגוגל או מעמוד אחר) פותח אותו */
    const reveal = (hash, scroll) => {
      let target = null;
      try {
        target = hash.length > 1 ? document.querySelector(hash) : null;
      } catch (e) {}
      const sec = target && target.closest(".can-fold");
      if (!sec) return;
      setOpen(sec, true);
      if (scroll) target.scrollIntoView();
    };
    reveal(location.hash, true);
    addEventListener("hashchange", () => reveal(location.hash, true));
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) reveal(a.hash, false);
    });
  }
}

/* עמוד הכשר במובייל: רק היעד הראשון פתוח, והשאר נפתחים בלחיצה, כדי שיראו מיד את רשימת היעדים */
if (matchMedia("(max-width: 760px)").matches)
  document.querySelectorAll(".topic-body .guide-library > details[open]").forEach((d, i) => {
    if (i > 0) d.open = false;
  });

/* חדשות במובייל: כל ידיעה מקוצרת לכמה שורות, עם כפתור "להמשך הקריאה". הטקסט המלא נשאר בעמוד (גם לגוגל). */
if (window.matchMedia("(max-width: 700px)").matches) {
  document.querySelectorAll(".news-text").forEach((p) => {
    p.classList.add("is-clamped");
    if (p.scrollHeight <= p.clientHeight + 4) return p.classList.remove("is-clamped");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "news-more";
    b.textContent = "להמשך הקריאה";
    b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", () => {
      p.classList.remove("is-clamped");
      b.remove();
    });
    p.after(b);
  });
}

// כפתור "חזרה למעלה" בעמודים ארוכים: מופיע אחרי גלילה של כשני מסכים, מעל פס הכפתורים התחתון
if (document.documentElement.scrollHeight > innerHeight * 3) {
  const top = document.createElement("button");
  top.type = "button";
  top.className = "to-top";
  top.hidden = true;
  top.setAttribute("aria-label", "חזרה לראש העמוד");
  top.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  top.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    (document.querySelector(".skip-link") || document.body).focus?.();
  });
  document.body.append(top);
  let ticking = false;
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        top.hidden = scrollY < innerHeight * 2;
        ticking = false;
      });
    },
    { passive: true },
  );
}

// עמוד "מתי לטוס": החודשים מקופלים. פותחים את החודש שבקישור (#month-N), ואם אין קישור כזה – את החודש הנוכחי.
{
  const folds = document.querySelectorAll("details.month-fold");
  if (folds.length) {
    const openHash = () => {
      const el = location.hash && document.getElementById(location.hash.slice(1));
      if (el && el.matches("details.month-fold")) {
        el.open = true;
        // גוללים אחרי שהפריסה התעדכנה, ושוב אחרי שהתמונות נטענו (הן משנות את גובה העמוד)
        requestAnimationFrame(() => el.scrollIntoView());
        if (document.readyState !== "complete") addEventListener("load", () => el.scrollIntoView(), { once: true });
        return true;
      }
      return false;
    };
    // בעמוד "מתי לטוס" (12 חודשים) נפתח החודש הנוכחי. בעמודים אחרים (למשל "איפה לישון") נשאר מה שפתוח מראש.
    if (!openHash() && folds.length === 12 && !document.querySelector("details.stay-fold")) folds[new Date().getMonth()].open = true;
    addEventListener("hashchange", openHash);
  }
}
