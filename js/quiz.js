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
    body = `<div class="budget"><input id="bud" type="number" min="1" max="100000000" step=".01" required inputmode="decimal" placeholder="לדוגמה 25000" value="${esc(a || "")}" aria-label="תקציב בש״ח לכל הנוסעים"></div><p class="scope-q">מה להכין לכם?</p><div class="opts">${SCOPES.map((t, i) => `<button type="button" class="chip" data-scope="${i}" aria-pressed="${tripScope === i}">${t}</button>`).join("")}</div>`;
  } else {
    body = `<div class="opts">${q.o.map((t, i) => `<button class="opt" data-i="${i}" aria-pressed="${q.multi ? (a || []).includes(i) : a === i}">${t}</button>`).join("")}</div>`;
  }
  if (step === 0) {
    const group = travelers ?? { adults: "", children: "0", teens: 0, ages: [] };
    body += `<div class="trip-fields"><label>מבוגרים <input type="number" id="adults" min="1" max="99" required value="${group.adults}"></label><label>ילדים עד גיל 12 <small>(בתאריך הטיול)</small> <input type="number" id="children" min="0" max="30" required value="${group.children}"></label><label>ילדים מעל גיל 12 <input type="number" id="teens" min="0" max="30" value="${group.teens ?? 0}"></label><div id="child-ages" class="trip-fields" hidden></div></div>`;
  }
  if (step === 1)
    body += `<details class="trip-date-choice" ${tripDates ? "open" : ""}><summary>יש לכם תאריכים מדויקים?</summary><div class="trip-fields"><label>תאריך הגעה לתאילנד <input type="date" id="arrival" value="${tripDates?.arrival ?? ""}"></label><label>תאריך יציאה מתאילנד <input type="date" id="departure-date" value="${tripDates?.departure ?? ""}"></label></div></details>`;
  const last = step === Q.length - 1;
  $("qbox").innerHTML =
    `<div class="prog">${Q.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
    <div class="qn">שאלה ${step + 1} מתוך ${Q.length}</div><h3 class="q">${q.q}</h3>${body}
    <div class="qnav"><button class="link" id="back" ${step ? "" : "hidden"}>→ חזרה</button>
    ${q.multi || q.budget || step <= 1 ? `<button class="btn hot" id="next">${last ? "הציגו לי מסלול" : "המשך"}</button>` : ""}
    ${q.budget ? `<button class="btn ghost" id="own-plan">רוצים מסלול משלכם?</button>` : ""}</div>
    <p class="q-error" id="quiz-error" role="alert" hidden></p>`;
  if (step === 0) renderChildAges(travelers?.ages ?? []);
}
function renderChildAges() {
  /* גילאי ילדים לא נדרשים: מספיק מספר הילדים עד גיל 12 */
}
const ageFields = () => [...document.querySelectorAll("#child-ages input")];
$("qbox").addEventListener("input", (e) => {
  if (e.target.id === "children") renderChildAges(ageFields().map((field) => field.value));
});
function quizError(message) {
  $("quiz-error").textContent = message;
  $("quiz-error").hidden = false;
}
$("qbox").addEventListener("click", (e) => {
  const o = e.target.closest(".opt"),
    q = Q[step];
  if (o) {
    const i = +o.dataset.i;
    if (step <= 1) {
      A[step] = i;
      o.parentElement
        .querySelectorAll(".opt")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === o)));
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
    step = step === 3 && tripDates ? 1 : Math.max(0, step - 1);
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
      if (A[0] === 2 && !($("teens").valueAsNumber >= 1)) {
        quizError("כתבו כמה ילדים מעל גיל 12 נוסעים.");
        return;
      }
      const ages = ageFields();
      if (![$("adults"), $("children"), ...ages].every((field) => field.reportValidity())) return;
      travelers = {
        adults: $("adults").valueAsNumber,
        children: $("children").valueAsNumber,
        teens: $("teens").valueAsNumber || 0,
        ages: ages.map((field) => field.valueAsNumber),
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
    if (q.budget) {
      if (!$("bud").reportValidity()) return;
      if (tripScope === null) {
        quizError("בחרו אם להכין חבילה מלאה עם טיסות או רק בתי מלון.");
        return;
      }
      A[step] = $("bud").valueAsNumber;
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
$("qbox").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "bud") $("next").click();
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
  for (const d of stops) {
    if (d.id !== "bkk") {
      s += d.tags.filter((t) => want.includes(t)).length * 3 + season(d, m) * 2;
    }
    if (party === 1 && ["phi", "tao", "pha"].includes(d.id)) s -= 4;
    if ((party === 0 || party === 3 || party === 4) && ["phi", "pha", "tao"].includes(d.id)) s += 1;
    if ([1, 2].includes(party) && ["hkt", "sam", "hua", "kbi", "lan"].includes(d.id)) s += 1;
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
    .slice(0, 3);
  chosenHotels.clear();
  pick = 0;
  usePick(total);
  const m = A[2] == null ? "" : MONTHS[A[2]];
  $("qbox").innerHTML = `<div class="prog">${Q.map(() => `<i class="on"></i>`).join("")}</div>
    <h3 class="q" style="margin:0">הנה המסלול שהכי מתאים לכם${m ? ` ל${m}` : ""}</h3>
    <div class="qnav"><button class="link" id="again">↺ לענות שוב</button></div>`;
  $("plan").scrollIntoView({ behavior: "smooth", block: "start" });
}
function usePick(total) {
  const o = options[pick];
  plan = allocate(o.ids, total ?? tripNights());
  why = o.txt;
  const target = lodgingTarget(plan.reduce((sum, stop) => sum + stop.n, 0));
  if (target !== null)
    for (const stop of plan) {
      const hotel = suggestHotel(byId[stop.id], target);
      if (hotel && !chosenHotels.has(stop.id)) chosenHotels.set(stop.id, hotel.n);
    }
  renderPlan();
}
$("qbox").addEventListener("click", (e) => {
  if (e.target.id === "again") {
    step = 0;
    A.fill(null);
    travelers = null;
    tripDates = null;
    tripScope = null;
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
});
