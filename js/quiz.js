/* שאלון והמלצת מסלול */
/* ---------- quiz ---------- */
$("start-quiz").addEventListener("click", () => {
  $("qbox").hidden = false;
  $("start-quiz").setAttribute("aria-expanded", "true");
  $("qbox").scrollIntoView({ block: "center" });
  $("qbox").querySelector("button:not([hidden]), input")?.focus({ preventScroll: true });
});
function renderQ() {
  const q = Q[step],
    a = A[step];
  let body;
  if (q.budget) {
    body = `<div class="opts">${BUDGETS.map(([t], i) => `<button type="button" class="chip" data-bud="${i}" aria-pressed="${budgetPick === i}">${t}</button>`).join("")}</div><p class="scope-q">מה להכין לכם?</p><div class="opts">${SCOPES.map((t, i) => `<button type="button" class="chip" data-scope="${i}" aria-pressed="${tripScope === i}">${t}</button>`).join("")}</div><label class="trip-notes">משהו חשוב שנדע? <span>חג, סדר יעדים, טיסות, גילאי הילדים (לא חובה)</span><textarea id="trip-notes" rows="3" maxlength="600">${esc(tripNotes)}</textarea></label>`;
  } else {
    body = `<div class="opts${q.o.length >= 8 ? " opts-grid" : ""}">${q.o.map((t, i) => `<button class="opt" data-i="${i}" aria-pressed="${q.multi ? (a || []).includes(i) : a === i}">${t}</button>`).join("")}</div>`;
  }
  if (step === 0) {
    const group = travelers ?? { adults: "", children: "0", rooms: "" };
    body += `<div class="trip-fields"><label>מבוגרים (מגיל 12) <input type="number" id="adults" min="1" max="99" required value="${group.adults}"></label><label>ילדים (עד גיל 12) <input type="number" id="children" min="0" max="30" required value="${group.children}"></label><label>כמה חדרים? <input type="number" id="rooms" min="1" max="40" placeholder="לא חובה" value="${group.rooms ?? ""}"></label></div>`;
  }
  if (step === 2 && A[2] != null) {
    // אחרי בחירת חודש נפתח לוח שנה על אותו חודש. התאריכים לא חובה.
    const [from, to] = monthRange(A[2]);
    body += `<div class="trip-date-choice month-dates"><p><b>יש לכם כבר תאריכים ב${MONTHS[A[2]]}?</b> בחרו בלוח השנה (לא חובה)</p><div class="trip-fields"><label>תאריך הגעה לתאילנד <input type="date" id="arrival" min="${from}" max="${to}" value="${tripDates?.arrival ?? ""}"></label><label>תאריך יציאה מתאילנד <input type="date" id="departure-date" min="${from}" value="${tripDates?.departure ?? ""}"></label></div></div>`;
  }
  if (step === 1)
    body += `<details class="trip-date-choice" open><summary>כבר יש לכם תאריכים? הזינו אותם כאן</summary><div class="trip-fields"><label>תאריך הגעה לתאילנד <input type="date" id="arrival" value="${tripDates?.arrival ?? ""}"></label><label>תאריך יציאה מתאילנד <input type="date" id="departure-date" value="${tripDates?.departure ?? ""}"></label></div></details>`;
  const last = step === Q.length - 1;
  $("qbox").innerHTML =
    `<div class="prog">${Q.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
    <div class="qn">שאלה ${step + 1} מתוך ${Q.length}</div><h3 class="q">${q.q}</h3>${body}
    <div class="qnav"><button class="link" id="back" ${step ? "" : "hidden"}>→ חזרה</button>
    ${q.multi || q.budget || step <= 1 || (step === 2 && A[2] != null) ? `<button class="btn hot" id="next">${last ? "הציגו לי מסלול" : "המשך"}</button>` : ""}
    ${q.budget ? `<button class="btn ghost" id="own-plan">רוצים מסלול משלכם?</button>` : ""}</div>
    <p class="q-error" id="quiz-error" role="alert" hidden></p>
    <a class="q-wa" target="_blank" rel="noopener" href="${quizWaHref()}">מעדיפים שנבנה לכם? שלחו לצוות שלנו את הפרטים בוואטסאפ</a>`;
  saveState();
}
/* החודש הקרוב שנבחר: אם החודש כבר עבר השנה, הכוונה לשנה הבאה */
function monthRange(m) {
  const now = new Date();
  const y = m < now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
  const pad = (n) => String(n).padStart(2, "0");
  const last = new Date(y, m + 1, 0).getDate();
  return [`${y}-${pad(m + 1)}-01`, `${y}-${pad(m + 1)}-${pad(last)}`];
}
function quizWaHref() {
  const L = ["שלום RAZ TOURS! אשמח שתבנו לי מסלול לתאילנד 🇹🇭", "", ...tripDetailLines(), "", `מס׳ פנייה: ${routeCode}`];
  return `https://wa.me/972505192599?text=${encodeURIComponent(L.join("\n"))}`;
}
function quizError(message) {
  $("quiz-error").textContent = message;
  $("quiz-error").hidden = false;
}
$("qbox").addEventListener("click", (e) => {
  if (e.target.classList?.contains("q-wa")) e.target.href = quizWaHref();
  const o = e.target.closest(".opt"),
    q = Q[step];
  if (o) {
    if (once("rt_start")) track("route_start", { route_type: "recommended" });
    const i = +o.dataset.i;
    if (step <= 1) {
      A[step] = i;
      $("quiz-error").hidden = true;
      if (step === 0) {
        /* זוג = 2 מבוגרים, לבד = 1. במשפחה ממלאים 2 רק אם השדה ריק. */
        const adults = $("adults");
        if (i === 0) adults.value = 2;
        else if (i === 3) adults.value = 1;
        else if (i === 1 && !adults.value) adults.value = 2;
      }
      o.parentElement
        .querySelectorAll(".opt")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === o)));
      saveState();
      return;
    }
    if (step === 2) {
      if (A[2] !== i) tripDates = null;
      A[2] = i;
      renderQ();
      const arrival = $("arrival");
      arrival?.focus({ preventScroll: true });
      try { arrival?.showPicker?.(); } catch (err) {}
      return;
    }
    if (q.multi) {
      const s = new Set(A[step] || []);
      s.has(i) ? s.delete(i) : s.add(i);
      A[step] = [...s];
      renderQ();
    } else {
      A[step] = i;
      step++;
      renderQ();
    }
    return;
  }
  if (e.target.id === "back") {
    step = step === 3 && tripDates && tripDates.fromStep !== 2 ? 1 : Math.max(0, step - 1);
    renderQ();
  }
  if (e.target.id === "next" || e.target.id === "own-plan") {
    if (step === 0) {
      if (A[0] === null) {
        quizError("בחרו מי נוסע.");
        return;
      }
      if (A[0] === 1 && !($("children").valueAsNumber >= 1)) {
        quizError("כתבו כמה ילדים נוסעים.");
        return;
      }
      if (![$("adults"), $("children")].every((field) => field.reportValidity())) return;
      const rooms = $("rooms").valueAsNumber;
      travelers = {
        adults: $("adults").valueAsNumber,
        children: $("children").valueAsNumber,
        rooms: rooms >= 1 ? rooms : null,
      };
    }
    if (step === 1) {
      const arrival = $("arrival").value,
        departure = $("departure-date").value;
      if ($("arrival").closest("details").open && (arrival || departure)) {
        const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
        if (!Number.isInteger(nights) || nights < 1 || nights > 365) {
          quizError("בחרו תאריך יציאה אחרי תאריך ההגעה, בטווח של עד 365 לילות.");
          return;
        }
        tripDates = { arrival, departure, nights };
        A[2] = Number(arrival.slice(5, 7)) - 1;
        step = 3;
        renderQ();
        return;
      }
      if (tripDates) A[2] = null;
      tripDates = null;
      if (A[1] === null) {
        quizError("בחרו טווח לילות או הזינו תאריכים.");
        return;
      }
    }
    if (step === 2) {
      const arrival = $("arrival").value,
        departure = $("departure-date").value;
      if (arrival || departure) {
        const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
        if (!Number.isInteger(nights) || nights < 1 || nights > 365) {
          quizError("בחרו גם תאריך הגעה וגם תאריך יציאה, אחרי תאריך ההגעה. אפשר גם להשאיר את שניהם ריקים.");
          return;
        }
        tripDates = { arrival, departure, nights, fromStep: 2 };
      } else tripDates = null;
    }
    if (q.budget) {
      tripNotes = ($("trip-notes")?.value || "").trim();
      if (budgetPick === null) {
        quizError("בחרו טווח תקציב.");
        return;
      }
      if (tripScope === null) {
        quizError("בחרו אם להכין חבילה מלאה עם טיסות או רק בתי מלון.");
        return;
      }
      if (e.target.id === "own-plan") {
        location.hash = "dest";
        return;
      }
      finish();
      return;
    }
    if (q.multi && !A[step]?.length) {
      $("quiz-error").textContent = "בחרו לפחות העדפה אחת.";
      $("quiz-error").hidden = false;
      return;
    }
    step++;
    renderQ();
  }
});

/* ---------- recommendation ---------- */
function season(d, m) {
  if (!m) return 0;
  return (GOOD[d.reg] || [11, 12, 1, 2]).includes(m)
    ? 2
    : (BAD[d.reg] || [5, 6, 7, 8, 9, 10]).includes(m)
      ? -3
      : 0;
}
function score(ids) {
  const [party, , mi, ints, style, ch] = A,
    m = mi == null ? 0 : mi + 1,
    total = tripNights();
  const want = (ints || []).map((i) => Q[3].o[i]);
  let s = 0;
  const stops = ids.map((id) => byId[id]);
  if (typeof pickedDestinations === "function") s += pickedDestinations().filter((id) => ids.includes(id)).length * 40;
  for (const d of stops) {
    if (d.id !== "bkk") {
      s += d.tags.filter((t) => want.includes(t)).length * 3 + season(d, m) * 2;
    }
    if ((party === 1 || party === 4) && ["phi", "tao", "pha"].includes(d.id)) s -= 4;
    if ((party === 0 || party === 2 || party === 3) && ["phi", "pha", "tao"].includes(d.id)) s += 1;
    if ((party === 1 || party === 4) && ["hkt", "sam", "hua", "kbi", "lan"].includes(d.id)) s += 1;
  }
  if (ch === 0 && stops.some((d) => !d.chabad)) s -= 100;
  const minN = stops.reduce((t, d) => t + d.lo, 0);
  if (minN > total) s -= 60;
  if (style === 0) s += ids.length === 2 ? 8 : -8;
  if (style === 1) s += ids.length >= 3 ? 6 : total >= 12 ? -6 : 0;
  return s;
}
function allocate(ids, total) {
  const st = ids.map((id) => ({ id, n: byId[id].lo }));
  let left = total - st.reduce((t, x) => t + x.n, 0);
  while (left > 0) {
    const open = st.filter((x) => x.n < byId[x.id].hi && x.id !== "bkk");
    const tgt = open.length
      ? open.sort((a, b) => a.n - b.n)[0]
      : st.filter((x) => x.id !== "bkk").sort((a, b) => b.n - a.n)[0] || st[0];
    tgt.n++;
    left--;
  }
  while (left < 0) {
    const t = st.filter((x) => x.n > 1).sort((a, b) => b.n - a.n)[0];
    if (!t) break;
    t.n--;
    left++;
  }
  return st;
}
function finish() {
  const total = tripNights();
  const feasible = D.routes.filter(([ids]) => ids.length <= total);
  if (!feasible.length) feasible.push([["bkk"], "בסיס אחד לשהות קצרה."]);
  options = feasible
    .map(([ids, txt]) => ({ ids, txt, s: score(ids) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 2);
  const wanted = typeof pickedDestinations === "function" ? pickedDestinations() : [];
  options.forEach((o) => {
    const missing = wanted.filter((id) => !o.ids.includes(id) && byId[id]);
    if (!missing.length || o.ids.length + missing.length > total) return;
    const at = o.ids[0] === "bkk" ? 1 : 0;
    o.ids = [...o.ids.slice(0, at), ...missing, ...o.ids.slice(at)];
    o.txt = `${o.txt} הוספנו את ${missing.map((id) => byId[id].name).join(" ו")} כי בחרתם בהם.`;
  });
  chosenHotels.clear();
  pick = 0;
  usePick(total);
  const m = A[2] == null ? "" : MONTHS[A[2]];
  $("qbox").innerHTML = `<div class="prog">${Q.map(() => `<i class="on"></i>`).join("")}</div>
    <h3 class="q" style="margin:0">הנה המסלול שהכי מתאים לכם${m ? ` ל${m}` : ""}</h3>
    <div class="qnav"><button class="link" id="again">↺ לענות שוב</button></div>`;
  requestAnimationFrame(() => ($("rc-send") || $("plan")).scrollIntoView({ behavior: "smooth", block: "center" }));
}
function usePick(total) {
  const o = options[pick];
  if (total !== undefined) options.forEach(option => { option.recommendedNights = total; });
  plan = o.draft?.map(stop => ({...stop})) ?? allocate(o.ids, o.recommendedNights ?? tripNights());
  why = o.txt;
  renderPlan();
}
$("qbox").addEventListener("click", (e) => {
  if (e.target.id === "again") {
    step = 0;
    A.fill(null);
    travelers = null;
    tripDates = null;
    tripScope = null;
    tripNotes = "";
    setBudget(null);
    renderQ();
  }
});

$("qbox").addEventListener("click", (e) => {
  const b = e.target.closest("[data-scope]");
  if (!b) return;
  tripScope = +b.dataset.scope;
  b.parentElement
    .querySelectorAll("[data-scope]")
    .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  saveState();
});
$("qbox").addEventListener("click", (e) => {
  const b = e.target.closest("[data-bud]");
  if (!b) return;
  setBudget(+b.dataset.bud);
  $("quiz-error").hidden = true;
  b.parentElement
    .querySelectorAll("[data-bud]")
    .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  saveState();
});

$("qbox").addEventListener("input", (e) => {
  if (e.target.id !== "trip-notes") return;
  tripNotes = e.target.value.trim();
  saveState();
});
