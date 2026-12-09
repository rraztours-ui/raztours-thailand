// מדידה: Google Analytics 4 + פיקסל של Meta + ספירת לידים (וואטסאפ / טלפון) לקמפיינים.
// משנים רק את המזהים כאן. אם מזהה GA ריק, שום דבר לא נטען.
(function () {
  var GA_ID = "G-E07V9VT6HV";
  var META_PIXEL_ID = "1870054277347360";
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

  // פיקסל של Meta (פייסבוק/אינסטגרם): צפייה בדף ולידים, לפי אותה הסכמה לעוגיות
  if (META_PIXEL_ID) {
    !(function (f, b, e, v, n, t, sc) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      sc = b.getElementsByTagName(e)[0];
      // הקובץ של מטא כבד, ולכן נטען אחרי שהדף עלה או בפעולה הראשונה של הגולש. האירועים נשמרים בתור עד אז.
      var loaded = false;
      var load = function () {
        if (loaded) return;
        loaded = true;
        sc.parentNode.insertBefore(t, sc);
      };
      ["scroll", "pointerdown", "keydown", "touchstart"].forEach(function (ev) {
        f.addEventListener(ev, load, { once: true, passive: true });
      });
      if (b.readyState === "complete") setTimeout(load, 3000);
      else
        f.addEventListener("load", function () {
          setTimeout(load, 3000);
        });
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    if (state === "denied") fbq("consent", "revoke");
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }
  function fbTrack(ev, params) {
    try {
      if (typeof fbq === "function") fbq("track", ev, params || {});
    } catch (e) {}
  }
  window.rtFbTrack = fbTrack;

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
      fbTrack("Contact", { content_name: isWa ? "whatsapp" : "phone" });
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
      '<p>אנחנו משתמשים בעוגיות של גוגל ושל מטא (פייסבוק) כדי למדוד את השימוש באתר ולשפר את הפרסום שלנו.</p>' +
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
      if (typeof fbq === "function") fbq("consent", v === "granted" ? "grant" : "revoke");
      d.remove();
    });
    document.body.appendChild(d);
  }
  if (document.body) bar();
  else document.addEventListener("DOMContentLoaded", bar);
})();
