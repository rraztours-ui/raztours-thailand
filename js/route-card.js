/* בחירת מלון ואטרקציות בתוך שורת היעד בכרטיס. חלונית אחת פתוחה בכל פעם */
let openChoice = "";
function stopChoices(d, target) {
  const panels = [
    ["hotel", routeHotelPicker(d, target, true)],
    ["tours", typeof routeTourPicker === "function" ? routeTourPicker(d) : ""],
  ].filter(([, html]) => html);
  if (!panels.length) return "";
  const buttons = panels.map(([kind]) => `<button type="button" class="rc-choice" data-choice="${d.id}-${kind}" aria-controls="rc-panel-${d.id}-${kind}" aria-expanded="false"></button>`);
  return `<div class="rc-choices">${buttons.join("")}</div>${panels
    .map(([kind, html]) => `<div class="rc-panel" id="rc-panel-${d.id}-${kind}" hidden>${html}<button type="button" class="chip rc-panel-done" data-choice-done>סיימתי</button></div>`)
    .join("")}`;
}
function syncStopChoices() {
  document.querySelectorAll("#plan .rc-choice").forEach((btn) => {
    const [id, kind] = btn.dataset.choice.split("-");
    const hotel = chosenHotels.get(id);
    const tours = typeof picks === "undefined" ? 0 : [...picks.keys()].filter((k) => k.startsWith(`${id}|`)).length;
    const chosen = kind === "hotel" ? !!hotel : tours > 0;
    btn.textContent = kind === "hotel" ? hotel || "בחירת מלון" : !tours ? "אטרקציות" : tours === 1 ? "אטרקציה אחת" : `${tours} אטרקציות`;
    btn.setAttribute("aria-label", kind === "hotel" ? `מלון ב${byId[id].name}: ${hotel || "עדיין לא נבחר"}` : `אטרקציות ב${byId[id].name}: ${tours || "עדיין לא"} נבחרו`);
    btn.dir = kind === "hotel" && hotel ? "auto" : "rtl";
    btn.classList.toggle("chosen", chosen);
    const open = btn.dataset.choice === openChoice;
    btn.setAttribute("aria-expanded", open);
    $(btn.getAttribute("aria-controls")).hidden = !open;
  });
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("#plan .rc-choice");
  const done = e.target.closest("#plan [data-choice-done]");
  const hotel = e.target.closest("#plan .rc-panel [data-route-hotel]");
  if (btn) openChoice = openChoice === btn.dataset.choice ? "" : btn.dataset.choice;
  /* אחרי בחירת מלון החלונית נסגרת לבד, והפוקוס חוזר לכפתור שלה */
  if (done || hotel?.getAttribute("aria-pressed") === "true") {
    const opener = document.querySelector(`#plan [data-choice="${openChoice}"]`);
    openChoice = "";
    syncStopChoices();
    opener?.focus({ preventScroll: true });
    if (opener && opener.getBoundingClientRect().top < 140) opener.scrollIntoView({ block: "center" });
  }
  /* אחרי שהמאזינים האחרים עדכנו את הבחירות */
  if (btn || hotel || e.target.closest("[data-pick], #picks-clear")) setTimeout(syncStopChoices);
});

/* כרטיס מסלול מעוצב: מפה עם קו מסלול שמצטייר, ושמירה כ־PDF או שיתוף. עוטף את renderPlan מ־plan.js */
/* פרטי קשר: שם וטלפון נשלחים יחד עם המסלול. השליחה עצמה יושבת ב־js/callback.js (rtLead).
   מוגדרים כאן למעלה כי מסלול שמור מצויר מיד עם טעינת הקובץ */
let leadName = "";
let leadPhone = "";
const validPhone = (p) => rtLead.validPhone(p);
let leadSending = false;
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
    const target = options.length ? lodgingTarget(total) : null;
    const head = document.createElement("div");
    head.className = "rc-head";
    head.innerHTML = `<div class="rc-map-wrap">${routeSvg()}</div>
      <div class="rc-summary"><span class="rc-eyebrow">המסלול שלכם בתאילנד</span>
      <p class="rc-total">${nightsLabel(total)} · ${plan.length === 1 ? "יעד אחד" : `${plan.length} יעדים`}</p>
      ${plan.length > 1 ? `<p class="rc-order-hint">גררו את היעדים כדי לשנות את הסדר, ובחרו לכל יעד לילות, מלון ואטרקציות.</p>` : ""}
      <ol class="rc-days" tabindex="-1" aria-label="היעדים לפי סדר הנסיעה">${(() => {
        let day = 1;
        return plan
          .map((x, i) => {
            const from = day;
            const name = esc(byId[x.id].name);
            day += x.n;
            const many = plan.length > 1;
            const grip = many
              ? `<button type="button" class="rc-grip" aria-label="שינוי המקום של ${name}, כרגע ${i + 1} מתוך ${plan.length}. גררו, או השתמשו בחצים למעלה ולמטה במקלדת"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12"/></svg></button>`
              : "";
            const arrows = many
              ? `<div class="rc-arrows"><button type="button" class="rc-move" data-move="-1" aria-label="הזיזו את ${name} מקום אחד קודם"${i ? "" : " disabled"}>↑</button><button type="button" class="rc-move" data-move="1" aria-label="הזיזו את ${name} מקום אחד אחרי"${i < plan.length - 1 ? "" : " disabled"}>↓</button></div>`
              : "";
            const d = byId[x.id];
            const leg = i ? connLabel(plan[i - 1].id, x.id) : `טיסה מישראל לבנגקוק${x.id === "bkk" ? "" : ` ומשם ל${d.name}`}`;
            const range = x.n === 1 ? `לילה ${from}` : `לילות ${from}–${day - 1}`;
            return `<li class="rc-stop${many ? "" : " rc-solo"}" data-stop="${i}">
              <small class="rc-leg">${esc(leg)}</small>
              ${grip}<div class="rc-name"><b>${name}</b><small>${range}${d.chabad ? " · בית חב״ד" : ""}</small></div>
              ${stopChoices(d, target)}
              <div class="rc-nights"><button type="button" data-m="${i}" aria-label="פחות לילות ב${name}"${x.n > 1 ? "" : " disabled"}>−</button><span><b>${nightsLabel(x.n)}</b><small>מומלץ ${d.lo === d.hi ? d.lo : `${d.lo}–${d.hi}`}</small></span><button type="button" data-p="${i}" aria-label="יותר לילות ב${name}"${x.n < 30 ? "" : " disabled"}>+</button></div>
              <div class="rc-tools">${arrows}<button type="button" class="rc-remove" data-rm="${i}" aria-label="הסירו את ${name} מהמסלול" title="הסרה">✕</button></div></li>`;
          })
          .join("");
      })()}</ol>
      <a class="rc-add" href="#dest">+ הוספת יעד</a>
      ${typeof picks !== "undefined" && picks.size ? `<div class="rc-picks"><b>אטרקציות שבחרתם:</b> ${[...picks.values()].map((p) => esc(p.t)).join(" · ")}</div>` : ""}<div id="rc-details"></div><button type="button" class="btn hot rc-send" id="rc-send">שלחו לנו את המסלול</button><p class="rc-send-note">הצוות של RAZ TOURS יחזור אליכם עם טיסות, מלונות ומחיר.</p><p class="rc-consent">בשליחה אתם מאשרים ל־RAZ TOURS ליצור איתכם קשר בנוגע לטיול. <a href="https://www.raztours.co.il/privacy-info" target="_blank" rel="noopener">מדיניות פרטיות</a></p><a class="rc-wa-alt" id="rc-wa" target="_blank" rel="noopener" href="#">מעדיפים וואטסאפ? שלחו לנו את המסלול שם</a><div class="rc-actions"><button type="button" class="rc-link" id="rc-pdf">שמרו כ־PDF</button><button type="button" class="rc-link" id="rc-share">שתפו עם מי שנוסע איתכם</button></div></div>`;
    el.prepend(head);
    syncStopChoices();
    const send = $("rc-wa");
    const syncSend = () => {
      send.href = `https://wa.me/972505192599?text=${encodeURIComponent(message(total))}`;
      if ($("plan-wa")) $("plan-wa").href = send.href;
      generalWa.forEach((a) => (a.href = send.href));
    };
    renderTripDetails(syncSend);
    syncSend();
    /* אותה בדיקת פרטים לשני כפתורי השליחה. route_sent נספר רק כשהוואטסאפ באמת נפתח */
    const showMissing = (missing) => {
      const box = $("rc-details");
      box.querySelector(".rc-d-err").textContent = `חסר: ${missing.join(", ")}`;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      box.querySelector("button,input,select")?.focus({ preventScroll: true });
    };
    /* בוואטסאפ אין צורך בשם וטלפון: הם מגיעים עם ההודעה עצמה */
    const guardSend = (e) => {
      const missing = missingTripDetails(false);
      if (missing.length) {
        e.preventDefault();
        showMissing(missing);
        return;
      }
      syncSend();
      track("route_sent", { route_code: routeCode, route_type: routeType(), page_path: location.pathname, method: "whatsapp" });
      track("generate_lead", { method: "whatsapp", lead_type: "route" });
    };
    send.addEventListener("click", guardSend);
    $("rc-send").addEventListener("click", () => submitLead(total, showMissing));
    $("plan-wa")?.addEventListener("click", guardSend);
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

/* שינוי סדר היעדים בכרטיס: גרירה בעכבר או באצבע, כפתורי חצים ומקשי חצים */
{
  const el = $("plan");
  let drag = null;
  const rowsOf = () => [...el.querySelectorAll(".rc-stop")];
  const focusStop = (i, selector) => {
    const row = rowsOf()[i];
    (row?.querySelector(`${selector}:not([disabled])`) || row?.querySelector(".rc-grip"))?.focus({ preventScroll: true });
  };
  const endDrag = (save) => {
    if (!drag) return;
    const { rows, from, to, moved } = drag;
    drag = null;
    rows.forEach((row) => {
      row.style.transform = "";
      row.classList.remove("dragging");
    });
    el.querySelector(".rc-days")?.classList.remove("sorting");
    if (!save || !moved || from === to) return;
    moveStop(from, to);
    focusStop(to, ".rc-grip");
  };
  el.addEventListener("pointerdown", (e) => {
    const row = e.target.closest(".rc-stop");
    if (!row || drag || !e.isPrimary || e.button !== 0 || e.target.closest(".rc-panel, button:not(.rc-grip)")) return;
    /* במגע גוררים רק מהידית, כדי שאפשר יהיה לגלול את העמוד מעל הרשימה */
    if (e.pointerType !== "mouse" && !e.target.closest(".rc-grip")) return;
    const rows = rowsOf();
    const from = rows.indexOf(row);
    const boxes = rows.map((r) => ({ top: r.offsetTop, height: r.offsetHeight }));
    drag = { rows, row, from, to: from, boxes, id: e.pointerId, startY: e.pageY, moved: false };
    row.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { rows, row, from, boxes } = drag;
    const own = boxes[from];
    const last = boxes[boxes.length - 1];
    const dy = Math.min(Math.max(e.pageY - drag.startY, boxes[0].top - own.top), last.top + last.height - own.top - own.height);
    if (!drag.moved) {
      if (Math.abs(dy) < 5) return;
      drag.moved = true;
      row.classList.add("dragging");
      row.parentElement.classList.add("sorting");
    }
    /* היעד מחליף מקום עם שכן כשהוא עובר את אמצע השורה שלו */
    let to = from;
    boxes.forEach((b, i) => {
      const middle = b.top + b.height / 2;
      if (i > from && own.top + own.height + dy > middle) to = Math.max(to, i);
      if (i < from && own.top + dy < middle) to = Math.min(to, i);
    });
    drag.to = to;
    rows.forEach((r, i) => {
      const shift = i === from ? dy : i > from && i <= to ? -own.height : i < from && i >= to ? own.height : 0;
      r.style.transform = shift ? `translateY(${shift}px)` : "";
    });
  });
  el.addEventListener("pointerup", (e) => drag?.id === e.pointerId && endDrag(true));
  el.addEventListener("pointercancel", (e) => drag?.id === e.pointerId && endDrag(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && endDrag(false));
  el.addEventListener("click", (e) => {
    const btn = e.target.closest(".rc-move");
    if (!btn) return;
    const to = +btn.closest(".rc-stop").dataset.stop + +btn.dataset.move;
    moveStop(to - +btn.dataset.move, to);
    focusStop(to, `[data-move="${btn.dataset.move}"]`);
  });
  el.addEventListener("keydown", (e) => {
    if (drag || !e.target.closest(".rc-grip") || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    const from = +e.target.closest(".rc-stop").dataset.stop;
    const to = from + (e.key === "ArrowUp" ? -1 : 1);
    if (!plan[to]) return;
    moveStop(from, to);
    focusStop(to, ".rc-grip");
  });
}

/* השלמת מסלול: יש מסלול וכל פרטי החובה מולאו. נספר פעם אחת בביקור */
function checkComplete() {
  if (plan.length && !missingTripDetails().length && once("rt_complete"))
    track("route_complete", { route_code: routeCode, route_type: routeType() });
}
/* פרטי נסיעה חובה לפני שליחה, גם במסלול שנבנה ידנית בלי השאלון */
function missingTripDetails(withContact = true) {
  const m = [];
  if (A[0] == null) m.push("מי נוסע");
  if (!travelers || !travelers.adults) m.push("כמה נוסעים");
  else if (A[0] === 1 && !travelers.children) m.push("כמה ילדים");
  if (A[2] == null && !tripDates) m.push("חודש");
  if (tripScope === null) m.push("מה להכין");
  if (budgetPick === null) m.push("תקציב");
  if (!withContact) return m;
  if (!leadName) m.push("שם");
  if (!validPhone(leadPhone)) m.push("טלפון");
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
  /* מציגים רק את מה שעוד לא נענה בשאלון, כדי לא לשאול את הלקוח פעמיים. שם וטלפון תמיד מוצגים */
  const showParty = A[0] == null || !travelers || !travelers.adults || (A[0] === 1 && !travelers.children);
  const showMonth = A[2] == null && !tripDates;
  const showScope = tripScope === null;
  const showBudget = budgetPick === null;
  const onlyContact = !showParty && !showMonth && !showScope && !showBudget;
  box.innerHTML = `<div class="rc-d"><p class="rc-d-title">${onlyContact ? "לאן לשלוח לכם את ההצעה?" : "עוד כמה פרטים כדי שנכין לכם הצעה מדויקת"}</p>
    ${showParty ? `<p class="rc-d-q">מי נוסע?</p>${chips("party", Q[0].o, A[0])}
    <div class="rc-d-row"><label>מבוגרים (מגיל 12) <input type="number" min="1" max="40" id="rc-ad" value="${t.adults || 2}" inputmode="numeric"></label>
    <label>ילדים (עד גיל 12) <input type="number" min="0" max="30" id="rc-ch" value="${t.children || 0}" inputmode="numeric"></label>
    <label>כמה חדרים? <input type="number" min="1" max="40" id="rc-rooms" value="${t.rooms || ""}" placeholder="לא חובה" inputmode="numeric"></label></div>` : ""}
    ${showMonth ? `<label class="rc-d-q">באיזה חודש יוצאים? <select id="rc-month"><option value="">בחרו חודש</option>${MONTHS.map((m, i) => `<option value="${i}" ${A[2] === i ? "selected" : ""}>${m}</option>`).join("")}</select></label>` : ""}
    ${showScope ? `<p class="rc-d-q">מה להכין לכם?</p>${chips("scope", SCOPES, tripScope)}` : ""}
    ${showBudget ? `<p class="rc-d-q">תקציב משוער לאדם, כולל טיסות</p>${chips("budget", BUDGETS.map((b) => b[0]), budgetPick)}` : ""}
    <div class="rc-d-row rc-contact"><label>שם <input type="text" id="rc-name" value="${esc(leadName)}" autocomplete="name" maxlength="60"></label>
    <label>טלפון <input type="tel" id="rc-phone" value="${esc(leadPhone)}" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="050-0000000"></label></div>
    <label class="rc-d-q trip-notes">משהו חשוב שנדע? <span>חג, סדר יעדים, טיסות, גילאי הילדים (לא חובה)</span><textarea id="rc-notes" rows="3" maxlength="600">${esc(tripNotes)}</textarea></label>
    <p class="rc-d-err" role="alert"></p></div>`;
  const sync = () => {
    if ($("rc-ad")) {
      const rooms = +$("rc-rooms").value;
      travelers = { adults: Math.max(1, +$("rc-ad").value || 1), children: Math.max(0, +$("rc-ch").value || 0), rooms: rooms >= 1 ? rooms : null };
    }
    tripNotes = ($("rc-notes").value || "").trim();
    leadName = $("rc-name").value.trim();
    leadPhone = $("rc-phone").value.trim();
    if ($("rc-month")) {
      const mv = $("rc-month").value;
      A[2] = mv === "" ? null : +mv;
    }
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


/* שליחת המסלול */
async function submitLead(total, showMissing) {
  if (leadSending) return;
  const missing = missingTripDetails();
  if (missing.length) return showMissing(missing);
  const btn = $("rc-send");
  const note = btn.nextElementSibling;
  leadSending = true;
  btn.disabled = true;
  btn.textContent = "שולחים...";
  try {
    const data = {
      name: leadName,
      phone: leadPhone.replace(/[\s-]/g, ""),
      page: location.pathname,
      message: message(total),
    };
    if (!(await rtLead.send(`מסלול חדש לתאילנד: ${leadName}`, data))) throw new Error("send failed");
    /* אם משנים את המסלול אחרי השליחה, הכפתור נבנה מחדש ואפשר לשלוח את הגרסה המעודכנת */
    leadSending = false;
    btn.textContent = "המסלול נשלח ✓";
    note.textContent = `תודה ${leadName}! הצוות של RAZ TOURS יחזור אליכם בהקדם עם טיסות, מלונות ומחיר.`;
    track("route_sent", { route_code: routeCode, route_type: routeType(), page_path: location.pathname, method: "form" });
    track("generate_lead", { method: "form", lead_type: "route" });
  } catch (e) {
    leadSending = false;
    btn.disabled = false;
    btn.textContent = "שלחו לנו את המסלול";
    note.textContent = "משהו השתבש בשליחה. אפשר לשלוח בוואטסאפ למטה או להתקשר 050-519-2599";
  }
}
