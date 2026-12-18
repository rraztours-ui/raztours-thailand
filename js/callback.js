/* טופס "חזרו אליי": שם וטלפון, בלי לבנות מסלול. נפתח מכל כפתור שיש לו data-callback.
   הקובץ נטען בכל העמודים: בעמוד הראשי כחלק מ־home.bundle.js, ובעמודים הנבנים מתוך tools/page-head.html.
   כאן יושבת גם שליחת הלידים עצמה (rtLead.send), שמשמשת את כרטיס המסלול בעמוד הראשי. */
{
  /* FormSubmit שולח מייל ל־rraztours@gmail.com, ו־Web3Forms שומר עותק גיבוי (app.web3forms.com, לשונית Submissions) */
  const MAIL_URL = "https://formsubmit.co/ajax/rraztours@gmail.com";
  const BACKUP_KEY = "595efb22-91b9-42e8-a138-6cac1aabd0cb";
  const PHONE = "050-519-2599";

  const validPhone = (p) => /^(\+?972|0)5\d{8}$|^(\+?972|0)[2-9]\d{7}$/.test((p || "").replace(/[\s-]/g, ""));

  const post = (url, body) =>
    fetch(url, {
      signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((j) => j.success === true || j.success === "true")
      .catch(() => false);

  /* שני ערוצים במקביל, מספיק שאחד הצליח. מחזיר true אם הפנייה נשלחה */
  const send = async (subject, data) => {
    const results = await Promise.all([
      post(MAIL_URL, { _subject: subject, _template: "box", _captcha: "false", ...data }),
      post("https://api.web3forms.com/submit", { access_key: BACKUP_KEY, subject, from_name: "מדריך תאילנד RAZ TOURS", ...data }),
    ]);
    return results.some(Boolean);
  };
  window.rtLead = { send, validPhone };

  const measure = (name, params) => {
    try {
      if (typeof gtag === "function") gtag("event", name, params || {});
      if (name === "generate_lead" && typeof window.rtFbTrack === "function") window.rtFbTrack("Lead", { content_name: "callback" });
    } catch (e) {}
  };

  let dialog = null;
  let place = "";
  let sending = false;

  const build = () => {
    dialog = document.createElement("dialog");
    dialog.className = "cb";
    dialog.setAttribute("aria-labelledby", "cb-title");
    dialog.innerHTML = `
      <form class="cb-form" novalidate>
        <button type="button" class="cb-close" aria-label="סגירה">×</button>
        <h2 id="cb-title">נחזור אליכם</h2>
        <p class="cb-sub">השאירו שם וטלפון, ונחזור אליכם לתכנן את הטיול לתאילנד: טיסות, מלונות ומחיר.</p>
        <label>שם<input name="name" autocomplete="name" required /></label>
        <label>טלפון<input name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required /></label>
        <label>מתי נוסעים וכמה אתם? <small>(לא חובה)</small><input name="note" maxlength="200" /></label>
        <p class="cb-error" id="cb-error" role="alert" hidden></p>
        <button type="submit" class="btn hot">חזרו אליי</button>
        <p class="cb-consent">בשליחה אתם מאשרים ל־RAZ TOURS ליצור איתכם קשר לגבי הטיול. <a href="https://www.raztours.co.il/privacy-info" target="_blank" rel="noopener">מדיניות פרטיות</a></p>
      </form>
      <div class="cb-done" hidden>
        <h2>תודה, קיבלנו!</h2>
        <p></p>
        <button type="button" class="btn hot cb-ok">סגירה</button>
      </div>`;
    document.body.appendChild(dialog);
    const form = dialog.querySelector("form");
    const error = dialog.querySelector(".cb-error");
    const done = dialog.querySelector(".cb-done");
    const close = () => dialog.close();
    dialog.querySelector(".cb-close").addEventListener("click", close);
    dialog.querySelector(".cb-ok").addEventListener("click", close);
    /* לחיצה על הרקע הכהה סוגרת */
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) close();
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending) return;
      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const note = form.elements.note.value.trim();
      const clearInvalid = () =>
        [form.elements.name, form.elements.phone].forEach((f) => {
          f.removeAttribute("aria-invalid");
          f.removeAttribute("aria-describedby");
        });
      const fail = (text, field) => {
        clearInvalid();
        error.textContent = text;
        error.hidden = false;
        if (field) {
          field.setAttribute("aria-invalid", "true");
          field.setAttribute("aria-describedby", "cb-error");
          field.focus();
        }
      };
      if (name.length < 2) return fail("נשמח לדעת איך קוראים לכם", form.elements.name);
      if (!validPhone(phone)) return fail("בדקו את מספר הטלפון", form.elements.phone);
      error.hidden = true;
      clearInvalid();
      const btn = form.querySelector("[type=submit]");
      sending = true;
      btn.disabled = true;
      btn.textContent = "שולחים...";
      const ok = await send(`חזרו אליי (תאילנד): ${name}`, {
        name,
        phone: phone.replace(/[\s-]/g, ""),
        page: location.pathname,
        message: [`בקשה לחזרה טלפונית ממדריך תאילנד`, `עמוד: ${document.title}`, note && `הערה: ${note}`].filter(Boolean).join("\n"),
      });
      sending = false;
      btn.disabled = false;
      btn.textContent = "חזרו אליי";
      if (!ok) return fail(`משהו השתבש בשליחה. אפשר להתקשר אלינו: ${PHONE}`);
      measure("generate_lead", { method: "callback", lead_type: "callback", page_path: location.pathname, placement: place });
      done.querySelector("p").textContent = `${name}, נחזור אליכם בהקדם למספר ${phone}.`;
      form.hidden = true;
      done.hidden = false;
      done.querySelector(".cb-ok").focus();
    });
  };

  const open = (from) => {
    if (!dialog) build();
    place = from || "";
    dialog.querySelector("form").hidden = false;
    dialog.querySelector(".cb-done").hidden = true;
    dialog.querySelector(".cb-error").hidden = true;
    dialog.querySelectorAll("[aria-invalid]").forEach((f) => {
      f.removeAttribute("aria-invalid");
      f.removeAttribute("aria-describedby");
    });
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    dialog.querySelector("input").focus();
    measure("callback_open", { placement: place, page_path: location.pathname });
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-callback]");
    if (!b) return;
    e.preventDefault();
    open(b.dataset.callback);
  });

  /* בעמוד הראשי: כפתור צף שמופיע אחרי שגוללים מעבר לתמונת הפתיחה */
  const hero = document.querySelector("header.hero");
  if (hero && "IntersectionObserver" in window) {
    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "cb-fab";
    fab.dataset.callback = "fab";
    fab.textContent = "חזרו אליי";
    fab.hidden = true;
    document.body.appendChild(fab);
    /* הכפתור מוסתר כל עוד רואים את תמונת הפתיחה או כפתור "חזרו אליי" אחר, כדי שלא יופיעו שניים יחד */
    const seen = new Set();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
      fab.hidden = seen.size > 0;
    });
    watch.observe(hero);
    document.querySelectorAll("[data-callback]").forEach((b) => b !== fab && watch.observe(b));
  }
}
