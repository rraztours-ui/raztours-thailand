/* המסלול שנבחר, מלונות והודעת וואטסאפ */
/* ---------- plan ---------- */
function connLabel(a, b) {
  return (
    D.conn[`${a}-${b}`] ||
    D.conn[`${b}-${a}`] ||
    (a === "bkk" ? D.conn[b] : b === "bkk" ? D.conn[a] : "") ||
    "טיסת פנים או העברה"
  );
}
const chosenHotels = new Map(savedHotels);
const hotelRating = (h) => `${h.stars} כוכבים`;
// התקציב נבחר לאדם: מכפילים במספר הנוסעים כדי לקבל תקציב לכל הקבוצה
const budgetPax = () => Math.max(1, (travelers?.adults || 2) + (travelers?.children || 0));
const lodgingTarget = (total) => (A[6] > 0 && total > 0 ? Math.floor((A[6] * budgetPax() * 0.35) / total) : null);
function suggestHotel(destination, target) {
  const tier = target < 300 ? 3 : target < 650 ? 4 : 5;
  const level = (h) => h.stars || h.tier;
  return destination.hotels
    .filter((h) => level(h) && level(h) <= tier)
    .sort((a, b) => level(b) - level(a))[0];
}
function ratingBadge(h) {
  if (!h.stars) return "";
  // הדירוג מוצג בלי קישור לאתר המלון או הרשת, כדי לא להוציא גולשים לאתרי הזמנה אחרים.
  // מקור הדירוג נשמר בנתונים (ratingSource) לצורך בדיקה.
  return `<span class="hotel-rating${h.ratingSource ? "" : " pending"}">${hotelRating(h)}</span>`;
}
function renderPlan() {
  const el = $("plan");
  if (!plan.length) {
    el.innerHTML = `<h3>עדיין אין מסלול</h3><p class="empty">ענו על השאלון למעלה, או לחצו על "הרכיבו מסלול בהתאמה אישית" ובחרו את היעדים, והמסלול ייבנה כאן.</p>`;
    return;
  }
  const openPickers = new Set([...el.querySelectorAll(".route-hotel-choices[open]")].map(details => details.closest("[data-route-destination]").dataset.routeDestination));
  const total = plan.reduce((t, x) => t + x.n, 0);
  const target = options.length ? lodgingTarget(total) : null;
  const alts = renderRouteComparison(total);
  el.innerHTML = `<h3>${plan.map((x) => byId[x.id].name).join(" · ")}</h3>
    <p class="why">${esc(why || "מסלול שבניתם בעצמכם. אפשר לשנות לילות, סדר ויעדים.")}</p>${target === null ? "" : `<p class="lodging-note">מלון שמסומן כהצעה מתאים לרמת התקציב המשוערת. בחרו אותו כדי להוסיף אותו למסלול.</p>`}${alts}
    <p class="order-hint">הסדר כאן הוא סדר הנסיעה. רוצים להתחיל ביעד אחר? גררו אותו ברשימה שבראש המסלול, או הזיזו אותו עם החצים ↑ ↓.</p>
    <p class="sr-only" id="plan-status" role="status" aria-live="polite"></p>
    <ol class="stops" tabindex="-1">${plan
      .map((x, i) => {
        const d = byId[x.id];
        return `${i ? `<li class="leg">${esc(connLabel(plan[i - 1].id, x.id))}</li>` : `<li class="leg" style="border-color:var(--turq)">טיסה מישראל לבנגקוק${x.id === "bkk" ? "" : ` ומשם ל${d.name}`}</li>`}
      <li class="stop">${destinationImage(d.id, d.name, "96px")}<div><h4>${d.name}</h4><small>${D.regions[d.reg]} · מומלץ ${d.lo}–${d.hi} לילות${d.chabad ? " · בית חב״ד" : ""}</small>
      ${routeHotelPicker(d, target, openPickers.has(d.id))}${typeof routeTourPicker === "function" ? routeTourPicker(d) : ""}</div>
      <div class="ctrl"><button data-m="${i}" aria-label="פחות לילות ב${d.name}">−</button><b>${x.n} לילות</b><button data-p="${i}" aria-label="יותר לילות ב${d.name}">+</button><button class="x" data-up="${i}" aria-label="הזיזו את ${d.name} מקום אחד קודם" title="מקום אחד קודם"${i ? "" : " disabled"}>↑</button><button class="x" data-down="${i}" aria-label="הזיזו את ${d.name} מקום אחד אחרי" title="מקום אחד אחרי"${i < plan.length - 1 ? "" : " disabled"}>↓</button><button class="x" data-rm="${i}" aria-label="הסירו את ${d.name}" title="הסרה">✕</button></div></li>`;
      })
      .join("")}</ol>
    <div class="total"><span>סה״כ ${total} לילות · ${plan.length} יעדים</span><a href="#dest" style="color:var(--coral)">+ הוספת יעד</a></div>
    <section class="route-review" aria-labelledby="route-review-title">
      <h4 id="route-review-title">סיכום לפני שליחה</h4>
      <div id="route-review-content">${renderRouteReview(total)}</div>
      <div class="route-review-actions"><button type="button" class="chip" data-review-edit="route">עריכת יעדים ולילות</button><button type="button" class="chip" data-review-edit="quiz">עריכת פרטי הנסיעה</button></div>
      <details class="message-review"><summary>הציגו את נוסח ההודעה</summary><p id="message-text">${esc(message(total))}</p></details>
    </section>
    <a class="btn wa" id="plan-wa" style="margin-top:20px" target="_blank" rel="noopener" href="https://wa.me/972505192599?text=${encodeURIComponent(message(total))}">שלחו אלינו בוואטסאפ</a>
    <p class="note">ההודעה כוללת את המסלול ואת פרטי הנסיעה שמילאתם.</p>`;
}
function message(total) {
  const L = ["שלום RAZ TOURS! בניתי מסלול לתאילנד 🇹🇭", "", "המסלול לפי סדר הנסיעה:"];
  plan.forEach((x, i) => {
    L.push(`${i + 1}. ${byId[x.id].name} – ${x.n} לילות`);
    if (chosenHotels.get(x.id)) L.push(`   מלון מועדף · ${chosenHotels.get(x.id)}`);
  });
  L.push(`סה״כ: ${total} לילות`, "");
  if (typeof pickLines === "function") L.push(...pickLines());
  L.push(...tripDetailLines());
  L.push("", "אשמח להצעת מחיר.", `מס׳ פנייה: ${routeCode}`);
  return L.join("\n");
}
/* העברת יעד למקום אחר במסלול. משמש את הגרירה, את החצים ואת המקלדת */
function moveStop(from, to) {
  if (from === to || !plan[from] || !plan[to]) return;
  plan.splice(to, 0, plan.splice(from, 1)[0]);
  renderPlan();
  syncCards();
  $("plan-status").textContent = `${byId[plan[to].id].name} עכשיו במקום ${to + 1}. הסדר: ${plan.map((x) => byId[x.id].name).join(", ")}`;
}
$("plan").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const k = b.dataset;
  if (k.reviewEdit === "route") {
    const stops = $("plan").querySelector(".stops");
    stops.focus({preventScroll:true});
    stops.scrollIntoView({block:"start"});
    return;
  }
  if (k.reviewEdit === "quiz") {
    step = 0;
    renderQ();
    $("start-quiz").click();
    return;
  }
  if (k.alt != null) {
    if (+k.alt === pick) return;
    options[pick].draft = plan.map(stop => ({...stop}));
    pick = +k.alt;
    usePick();
    return;
  }
  if (k.p != null) {
    const x = plan[+k.p];
    x.n = Math.min(x.n + 1, 30);
  }
  if (k.m != null) {
    const x = plan[+k.m];
    x.n = Math.max(x.n - 1, 1);
  }
  if (k.up != null) {
    const i = +k.up;
    [plan[i - 1], plan[i]] = [plan[i], plan[i - 1]];
  }
  if (k.down != null) {
    const i = +k.down;
    [plan[i], plan[i + 1]] = [plan[i + 1], plan[i]];
  }
  if (k.rm != null) {
    plan.splice(+k.rm, 1);
  }
  if (k.p != null || k.m != null || k.up != null || k.down != null || k.rm != null) {
    if (!plan.length) options = [];
    renderPlan();
    syncCards();
    const action = k.p != null ? "p" : k.m != null ? "m" : null;
    if (action) $("plan").querySelector(`[data-${action}="${k[action]}"]`)?.focus({preventScroll:true});
    if (k.up != null || k.down != null) {
      // הפוקוס עובר עם היעד שהוזז, וקורא המסך מכריז על הסדר החדש
      const to = k.up != null ? +k.up - 1 : +k.down + 1;
      const dir = k.up != null ? "up" : "down";
      const btn = $("plan").querySelector(`[data-${dir}="${to}"]:not([disabled])`) || $("plan").querySelector(`[data-${dir === "up" ? "down" : "up"}="${to}"]`);
      btn?.focus({preventScroll:true});
      $("plan-status").textContent = `${byId[plan[to].id].name} עכשיו במקום ${to + 1}. הסדר: ${plan.map((x) => byId[x.id].name).join(", ")}`;
    }
  }
});
function routeHotelPicker(destination, target, expandedOnRender) {
  const hotels = [...new Map(destination.hotels.map(hotel => [hotel.n, hotel])).values()];
  if (!hotels.length) return "";
  const suggested = target === null ? null : suggestHotel(destination, target);
  const selected = chosenHotels.get(destination.id);
  const ordered = [...new Set([suggested?.n, selected, ...hotels.map(hotel => hotel.n)].filter(Boolean))]
    .map(name => hotels.find(hotel => hotel.n === name)).filter(Boolean);
  const card = hotel => `<div class="route-hotel">
    ${hotel.photo ? `<img src="${esc(hotel.photo)}" alt="" loading="lazy">` : ""}
    <strong dir="auto">${esc(hotel.n)}</strong>
    ${hotel.n === suggested?.n ? "<small>הצעה לפי התקציב</small>" : ""}
    ${hotel.t && hotel.t !== "מלון" ? `<small>${esc(hotel.t)}</small>` : ""}
    ${hotel.stars ? ratingBadge(hotel) : ""}
    <button type="button" class="chip" data-route-hotel="${esc(hotel.n)}" aria-pressed="${selected === hotel.n}">${selected === hotel.n ? "נבחר למסלול · להסרה" : "בחרו למסלול"}</button>
  </div>`;
  const other = "מלון אחר (נתאם איתכם)";
  const expanded = ordered.slice(3).map(card).join("");
  return `<section class="route-hotel-picker" data-route-destination="${destination.id}">
    <h5>מלון ב${esc(destination.name)}</h5>
    <p class="route-selected" aria-live="polite">${selected ? esc(selected) : "עדיין לא נבחר מלון"}</p>
    <details class="route-hotel-choices"${expandedOnRender ? " open" : ""}><summary>בחרו או שנו מלון</summary><div class="route-hotel-grid">${ordered.slice(0,3).map(card).join("")}</div>
    ${expanded ? `<details><summary>כל המלונות ביעד</summary><div class="route-hotel-grid">${expanded}</div></details>` : ""}
    <button type="button" class="chip" data-route-hotel="${other}" aria-pressed="${selected === other}">נתאים לכם מלון אחר</button></details>
  </section>`;
}
$("plan").addEventListener("click", event => {
  const button = event.target.closest("[data-route-hotel]");
  if (!button) return;
  const picker = button.closest("[data-route-destination]");
  const hotel = button.dataset.routeHotel;
  const destination = picker.dataset.routeDestination;
  const selected = chosenHotels.get(destination) === hotel ? "" : hotel;
  chosenHotels.set(destination, selected);
  picker.querySelector(".route-selected").textContent = selected || "עדיין לא נבחר מלון";
  for (const choice of picker.querySelectorAll("[data-route-hotel]")) {
    const active = choice.dataset.routeHotel === selected;
    choice.setAttribute("aria-pressed", String(active));
    if (choice.closest(".route-hotel")) choice.textContent = active ? "נבחר למסלול · להסרה" : "בחרו למסלול";
  }
  const total = plan.reduce((sum, stop) => sum + stop.n, 0);
  $("route-review-content").innerHTML = renderRouteReview(total);
  const text = message(total);
  $("message-text").textContent = text;
  $("plan-wa").href = "https://wa.me/972505192599?text=" + encodeURIComponent(text);
  saveState();
});
function renderRouteComparison(total) {
  if (options.length < 2) return "";
  const [first, second] = options;
  const sameCount = first.ids.length === second.ids.length;
  return `<section class="route-compare" aria-label="השוואת מסלולים">
    <h4>השוו בין המסלולים</h4>
    <div class="route-compare-grid">${options.map((option, index) => {
      const other = options[1 - index];
      const label = sameCount ? `חלופה ${index + 1}` : option.ids.length < other.ids.length ? "פחות מעברים" : "יותר יעדים";
      const stops = index === pick ? plan : option.draft ?? allocate(option.ids, option.recommendedNights ?? total);
      return `<article class="route-option" data-active="${pick === index}">
        <h5>${label} · ${stops.reduce((sum, stop) => sum + stop.n, 0)} לילות</h5><p>${esc(option.txt)}</p>
        <ol>${stops.map(({id,n}, i) => `<li>
          ${i ? `<small>${esc(connLabel(stops[i-1].id,id))}</small>` : ""}
          <strong>${esc(byId[id].name)} · ${n} לילות</strong>
        </li>`).join("")}</ol>
        <button type="button" class="chip" data-alt="${index}" aria-pressed="${pick === index}">${pick === index ? "המסלול שנבחר" : "בחרו במסלול הזה"}</button>
      </article>`;
    }).join("")}</div>
  </section>`;
}

function tripDetailLines() {
  const L = [];
  if (A[0] != null) L.push(`מי נוסע: ${Q[0].o[A[0]]}`);
  if (travelers)
    L.push(
      `הרכב: ${travelers.adults} מבוגרים${travelers.children ? (travelers.children === 1 ? ", ילד אחד עד גיל 12" : `, ${travelers.children} ילדים עד גיל 12`) : ""}`,
    );
  if (travelers?.rooms) L.push(`חדרים: ${travelers.rooms}`);
  if (tripDates)
    L.push(
      `תאריכים בתאילנד: ${tripDates.arrival.split("-").reverse().join("/")} עד ${tripDates.departure.split("-").reverse().join("/")}`,
    );
  if (A[2] != null) L.push(`חודש: ${MONTHS[A[2]]}`);
  if (A[3]?.length) L.push(`חשוב לנו: ${A[3].map((i) => Q[3].o[i]).join(", ")}`);
  if (A[5] != null) L.push(`חב״ד: ${Q[5].o[A[5]]}`);
  if (budgetPick != null) L.push(`תקציב לאדם (כולל טיסות): ${BUDGETS[budgetPick][0]}`);
  if (tripScope !== null) L.push(`מה להכין: ${SCOPES[tripScope]}`);
  if (tripNotes) L.push(`חשוב לנו לדעת: ${tripNotes}`);
  return L;
}

function renderRouteReview(total) {
  const details = tripDetailLines();
  return `<div class="route-review-grid">
    <div><h5>פרטי הנסיעה</h5>${details.length ? `<ul>${details.map(line => `<li>${esc(line)}</li>`).join("")}</ul>` : "<p>אפשר להוסיף תאריכים, הרכב ותקציב בשאלון.</p>"}</div>
    <div><h5>המסלול · ${total} לילות</h5><ol>${plan.map(stop => `<li><strong>${esc(byId[stop.id].name)} · ${stop.n} לילות</strong><span>${esc(chosenHotels.get(stop.id) || "עדיין לא נבחר מלון")}</span></li>`).join("")}</ol></div>
  </div>`;
}

/* עדכון הסיכום וההודעה כשמסמנים אטרקציה מתוך המסלול */
function refreshPlanMessage() {
  if (!plan.length || !$("message-text")) return;
  const total = plan.reduce((sum, stop) => sum + stop.n, 0);
  $("route-review-content").innerHTML = renderRouteReview(total);
  const text = message(total);
  $("message-text").textContent = text;
  $("plan-wa").href = "https://wa.me/972505192599?text=" + encodeURIComponent(text);
}
