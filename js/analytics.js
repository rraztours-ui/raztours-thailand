// מדידה: Google Analytics 4 + ספירת לידים (וואטסאפ / טלפון) לקמפיינים בגוגל.
// משנים רק את המזהה כאן. אם המזהה ריק, שום דבר לא נטען.
(function () {
  var GA_ID = "G-E07V9VT6HV";
  if (!GA_ID || GA_ID.indexOf("G-") !== 0) return;

  var KEY = "rt_consent";
  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = gtag;
  var state = saved === "denied" ? "denied" : "granted";
  gtag("consent", "default", {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { cookie_domain: "raztours.co.il" });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  // ספירת לחיצות שמביאות ליד
  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      var isWa = href.indexOf("https://wa.me/") === 0;
      var isTel = href.indexOf("tel:") === 0;
      if (!isWa && !isTel) return;
      // שליחת מסלול נספרת ב־route-card.js, רק אחרי שפרטי החובה מולאו והוואטסאפ נפתח
      if (isWa && (a.id === "rc-send" || a.id === "plan-wa")) return;
      var shortcut = isWa && a.classList.contains("q-wa");
      var where = shortcut ? "quiz_shortcut" : (a.closest("section[id]") || {}).id || location.pathname;
      gtag("event", isWa ? "whatsapp_click" : "phone_click", {
        link_location: where,
        page_path: location.pathname,
      });
      gtag("event", "generate_lead", {
        method: isWa ? "whatsapp" : "phone",
        lead_type: "contact",
      });
    },
    true,
  );

  // הודעת עוגיות קצרה
  if (saved) return;
  function bar() {
    var d = document.createElement("div");
    d.className = "cookie-bar";
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "הודעה על עוגיות");
    d.innerHTML =
      '<p>אנחנו משתמשים בעוגיות של גוגל כדי למדוד את השימוש באתר ולשפר את הפרסום שלנו.</p>' +
      '<button type="button" data-c="granted">אישור</button>' +
      '<button type="button" data-c="denied" class="ghost">בלי עוגיות</button>';
    d.addEventListener("click", function (ev) {
      var v = ev.target.getAttribute && ev.target.getAttribute("data-c");
      if (!v) return;
      try {
        localStorage.setItem(KEY, v);
      } catch (e) {}
      gtag("consent", "update", {
        analytics_storage: v,
        ad_storage: v,
        ad_user_data: v,
        ad_personalization: v,
      });
      d.remove();
    });
    document.body.appendChild(d);
  }
  if (document.body) bar();
  else document.addEventListener("DOMContentLoaded", bar);
})();
