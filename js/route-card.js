/* כרטיס מסלול מעוצב: מפה עם קו מסלול שמצטייר, ושמירה כ־PDF או שיתוף. עוטף את renderPlan מ־plan.js */
{
  const base = renderPlan;
  function routeSvg() {
    const pts = plan.map((x) => ROUTE_MAP.pts[x.id]).filter(Boolean);
    if (pts.length < 1) return "";
    const line = pts.map(([x, y]) => `${x},${y}`).join(" ");
    const dots = plan
      .map((x, i) => {
        const p = ROUTE_MAP.pts[x.id];
        if (!p) return "";
        return `<g class="rc-dot" style="--d:${0.3 + i * 0.35}s"><circle cx="${p[0]}" cy="${p[1]}" r="9"/><text x="${p[0]}" y="${p[1] + 3.5}">${i + 1}</text></g>`;
      })
      .join("");
    return `<svg class="rc-map" viewBox="0 0 320 480" role="img" aria-label="מפת המסלול: ${esc(plan.map((x) => byId[x.id].name).join(", "))}">
      <path class="rc-land" d="${ROUTE_MAP.outline}"/>
      ${pts.length > 1 ? `<polyline class="rc-line" pathLength="1" points="${line}"/>` : ""}${dots}</svg>`;
  }
  renderPlan = function () {
    if (typeof renderPicksBar === "function") setTimeout(renderPicksBar);
    base();
    saveState();
    /* כפתורי הוואטסאפ הכלליים בעמוד: כשיש מסלול הם שולחים אותו, וכשאין חוזרים להודעה הרגילה */
    const generalWa = [...document.querySelectorAll('a.btn.wa[href^="https://wa.me/"]:not(#rc-send):not(#plan-wa)')];
    generalWa.forEach((a) => {
      a.dataset.plainHref ||= a.href;
      a.href = a.dataset.plainHref;
    });
    if (!plan.length) return;
    if (!options.length && once("rt_start")) track("route_start", { route_type: "custom" });
    const el = $("plan");
    el.classList.add("route-card");
    const total = plan.reduce((t, x) => t + x.n, 0);
    const head = document.createElement("div");
    head.className = "rc-head";
    head.innerHTML = `<div class="rc-map-wrap">${routeSvg()}</div>
      <div class="rc-summary"><span class="rc-eyebrow">המסלול שלכם בתאילנד</span>
      <p class="rc-total">${total} לילות · ${plan.length} יעדים</p>
      <ol class="rc-days">${(() => {
        let day = 1;
        return plan
          .map((x) => {
            const from = day;
            day += x.n;
            return `<li><b>${esc(byId[x.id].name)}</b><span>לילות ${from}–${day - 1}</span></li>`;
          })
          .join("");
      })()}</ol>
      ${typeof picks !== "undefined" && picks.size ? `<div class="rc-picks"><b>אטרקציות שבחרתם:</b> ${[...picks.values()].map((p) => esc(p.t)).join(" · ")}</div>` : ""}<div id="rc-details"></div><a class="btn wa rc-send" id="rc-send" target="_blank" rel="noopener" href="#">שלחו את המסלול לצוות שלנו בוואטסאפ</a><p class="rc-send-note">הצוות של RAZ TOURS יחזור אליכם עם טיסות, מלונות ומחיר.</p>${callbackForm()}<div class="rc-actions"><button type="button" class="rc-link" id="rc-pdf">שמרו כ־PDF</button><button type="button" class="rc-link" id="rc-share">שתפו עם מי שנוסע איתכם</button></div></div>`;
    el.prepend(head);
    const send = $("rc-send");
    const syncSend = () => {
      send.href = `https://wa.me/972505192599?text=${encodeURIComponent(message(total))}`;
      if ($("plan-wa")) $("plan-wa").href = send.href;
      generalWa.forEach((a) => (a.href = send.href));
    };
    renderTripDetails(syncSend);
    syncSend();
    /* אותה בדיקת פרטים לשני כפתורי השליחה. route_sent נספר רק כשהוואטסאפ באמת נפתח */
    const guardSend = (e) => {
      const missing = missingTripDetails();
      if (missing.length) {
        e.preventDefault();
        const box = $("rc-details");
        box.querySelector(".rc-d-err").textContent = `חסר: ${missing.join(", ")}`;
        box.scrollIntoView({ behavior: "smooth", block: "center" });
        box.querySelector("button,input,select")?.focus({ preventScroll: true });
        return;
      }
      syncSend();
      track("route_sent", { route_code: routeCode, route_type: routeType(), page_path: location.pathname });
      track("generate_lead", { method: "whatsapp", lead_type: "route" });
    };
    send.addEventListener("click", guardSend);
    $("plan-wa")?.addEventListener("click", guardSend);
    wireCallback(() => message(total));
    checkComplete();
    $("rc-pdf").onclick = () => print();
    $("rc-share").onclick = async () => {
      const text = message(total);
      if (navigator.share) {
        try {
          await navigator.share({ title: "המסלול שלי בתאילנד", text });
        } catch (e) {}
      } else {
        try {
          await navigator.clipboard.writeText(text);
          toast("המסלול הועתק");
        } catch (e) {}
      }
    };
  };
  renderPlan();
}

/* השלמת מסלול: יש מסלול וכל פרטי החובה מולאו. נספר פעם אחת בביקור */
function checkComplete() {
  if (plan.length && !missingTripDetails().length && once("rt_complete"))
    track("route_complete", { route_code: routeCode, route_type: routeType() });
}
/* פרטי נסיעה חובה לפני שליחה, גם במסלול שנבנה ידנית בלי השאלון */
function missingTripDetails() {
  const m = [];
  if (A[0] == null) m.push("מי נוסע");
  if (!travelers || !travelers.adults) m.push("כמה נוסעים");
  else if (A[0] === 1 && !travelers.children) m.push("כמה ילדים");
  if (A[2] == null && !tripDates) m.push("חודש");
  if (tripScope === null) m.push("מה להכין");
  if (budgetPick === null) m.push("תקציב");
  return m;
}
function renderTripDetails(onChange) {
  const box = $("rc-details");
  if (!box) return;
  if (!missingTripDetails().length && !box.dataset.open) return void (box.innerHTML = "");
  box.dataset.open = "1";
  const t = travelers || { adults: 2, children: 0 };
  const chips = (name, opts, cur) =>
    `<div class="opts">${opts.map((o, i) => `<button type="button" class="chip" data-d="${name}" data-v="${i}" aria-pressed="${cur === i}">${esc(o)}</button>`).join("")}</div>`;
  box.innerHTML = `<div class="rc-d"><p class="rc-d-title">כמה פרטים כדי שנכין לכם הצעה מדויקת</p>
    <p class="rc-d-q">מי נוסע?</p>${chips("party", Q[0].o, A[0])}
    <div class="rc-d-row"><label>מבוגרים (מגיל 12) <input type="number" min="1" max="40" id="rc-ad" value="${t.adults || 2}" inputmode="numeric"></label>
    <label>ילדים (עד גיל 12) <input type="number" min="0" max="30" id="rc-ch" value="${t.children || 0}" inputmode="numeric"></label>
    <label>כמה חדרים? <input type="number" min="1" max="40" id="rc-rooms" value="${t.rooms || ""}" placeholder="לא חובה" inputmode="numeric"></label></div>
    <label class="rc-d-q">באיזה חודש יוצאים? <select id="rc-month"><option value="">בחרו חודש</option>${MONTHS.map((m, i) => `<option value="${i}" ${A[2] === i ? "selected" : ""}>${m}</option>`).join("")}</select></label>
    <p class="rc-d-q">מה להכין לכם?</p>${chips("scope", SCOPES, tripScope)}
    <p class="rc-d-q">תקציב משוער לאדם, כולל טיסות</p>${chips("budget", BUDGETS.map((b) => b[0]), budgetPick)}
    <label class="rc-d-q trip-notes">משהו חשוב שנדע? <span>חג, סדר יעדים, טיסות, גילאי הילדים (לא חובה)</span><textarea id="rc-notes" rows="3" maxlength="600">${esc(tripNotes)}</textarea></label>
    <p class="rc-d-err" role="alert"></p></div>`;
  const sync = () => {
    const rooms = +$("rc-rooms").value;
    travelers = { adults: Math.max(1, +$("rc-ad").value || 1), children: Math.max(0, +$("rc-ch").value || 0), rooms: rooms >= 1 ? rooms : null };
    tripNotes = ($("rc-notes").value || "").trim();
    const mv = $("rc-month").value;
    A[2] = mv === "" ? null : +mv;
    box.querySelector(".rc-d-err").textContent = "";
    onChange();
    saveState();
    checkComplete();
  };
  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-d]");
    if (!b) return;
    if (b.dataset.d === "party") A[0] = +b.dataset.v;
    else if (b.dataset.d === "budget") setBudget(+b.dataset.v);
    else tripScope = +b.dataset.v;
    box.querySelectorAll(`[data-d="${b.dataset.d}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b));
    sync();
  });
  box.addEventListener("input", sync);
  if (travelers) sync();
}

/* "חזרו אליי": שם וטלפון נשלחים למייל של הסוכנות (Web3Forms), בלי שהגולש צריך ללחוץ "שלח" בוואטסאפ */
const LEAD_FORM_KEY = "595efb22-91b9-42e8-a138-6cac1aabd0cb";
function callbackForm() {
  if (!LEAD_FORM_KEY) return "";
  return `<div class="rc-call"><p class="rc-call-title">מעדיפים שנחזור אליכם בטלפון?</p>
    <div class="rc-call-row"><input id="rc-name" type="text" placeholder="שם" autocomplete="name" maxlength="60" aria-label="שם">
    <input id="rc-phone" type="tel" placeholder="טלפון" autocomplete="tel" inputmode="tel" maxlength="20" aria-label="טלפון">
    <button type="button" class="rc-call-btn" id="rc-call-btn">חזרו אליי</button></div>
    <p class="rc-call-msg" role="status"></p></div>`;
}
function wireCallback(getText) {
  const btn = $("rc-call-btn");
  if (!btn) return;
  const msg = document.querySelector(".rc-call-msg");
  btn.addEventListener("click", async () => {
    const name = $("rc-name").value.trim();
    const phone = $("rc-phone").value.replace(/[\s-]/g, "");
    if (!/^(\+?972|0)5\d{8}$|^(\+?972|0)[2-9]\d{7}$/.test(phone)) {
      msg.textContent = "נא להזין מספר טלפון תקין";
      $("rc-phone").focus();
      return;
    }
    btn.disabled = true;
    msg.textContent = "שולחים...";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: LEAD_FORM_KEY,
          subject: `ליד חדש ממדריך תאילנד: ${name || phone}`,
          from_name: "מדריך תאילנד RAZ TOURS",
          name: name || "(לא מולא)",
          phone,
          page: location.pathname,
          message: getText(),
        }),
      });
      const j = await r.json();
      if (!j.success) throw new Error(j.message);
      msg.textContent = "תודה! נחזור אליכם בהקדם.";
      document.querySelector(".rc-call-row").remove();
      track("generate_lead", { method: "callback_form", lead_type: "route" });
    } catch (e) {
      btn.disabled = false;
      msg.textContent = "משהו השתבש. אפשר לשלוח בוואטסאפ או להתקשר 050-519-2599";
    }
  });
}
