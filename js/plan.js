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
const chosenHotels = new Map();
const hotelRating = (h) => (h.stars ? `${h.stars} כוכבים` : "דירוג [לבדיקה]");
const lodgingTarget = (total) => (A[6] > 0 && total > 0 ? Math.floor((A[6] * 0.35) / total) : null);
function suggestHotel(destination, target) {
  const tier = target < 300 ? 3 : target < 650 ? 4 : 5;
  const level = (h) => h.stars || h.tier;
  return destination.hotels
    .filter((h) => level(h) && level(h) <= tier)
    .sort((a, b) => level(b) - level(a))[0];
}
function ratingBadge(h) {
  return h.ratingSource
    ? `<a class="hotel-rating" href="${esc(h.ratingSource)}" aria-label="מקור לדירוג ${esc(h.n)}">${hotelRating(h)}</a>`
    : `<span class="hotel-rating pending">${hotelRating(h)}</span>`;
}
function renderPlan() {
  const el = $("plan");
  if (!plan.length) {
    el.innerHTML = `<h3>עדיין אין מסלול</h3><p class="empty">ענו על השאלון למעלה, או הוסיפו יעדים מהכרטיסים למטה, והמסלול ייבנה כאן.</p>`;
    return;
  }
  const total = plan.reduce((t, x) => t + x.n, 0);
  const target = options.length ? lodgingTarget(total) : null;
  const alts =
    options.length > 1
      ? `<div class="alt">${options.map((o, i) => `<button class="chip" data-alt="${i}" aria-pressed="${i === pick}">${o.ids.map((id) => byId[id].name).join(" ← ")}</button>`).join("")}</div>`
      : "";
  el.innerHTML = `<h3>${plan.map((x) => byId[x.id].name).join(" · ")}</h3>
    <p class="why">${esc(why || "מסלול שבניתם בעצמכם. אפשר לשנות לילות, סדר ויעדים.")}</p>${target === null ? "" : `<p class="lodging-note">המלונות במסלול נבחרו לפי התקציב שלכם. נשלח לכם הצעה מדויקת לתאריכים.</p>`}${alts}
    <ol class="stops">${plan
      .map((x, i) => {
        const d = byId[x.id];
        return `${i ? `<li class="leg">${esc(connLabel(plan[i - 1].id, x.id))}</li>` : `<li class="leg" style="border-color:var(--turq)">טיסה מישראל לבנגקוק${x.id === "bkk" ? "" : ` ומשם ל${d.name}`}</li>`}
      <li class="stop">${img(d.id) ? `<img src="${img(d.id)}" alt="${d.name}" loading="lazy">` : ""}<div><h4>${d.name}</h4><small>${D.regions[d.reg]} · מומלץ ${d.lo}–${d.hi} לילות${d.chabad ? " · בית חב״ד" : ""}</small>
      ${d.hotels.length ? `<label class="stay-select">בחירת מלון<select data-hotel="${d.id}"><option value="">עדיין לא בחרנו</option>${d.hotels.map((h) => `<option value="${esc(h.n)}" ${chosenHotels.get(d.id) === h.n ? "selected" : ""}>${esc(h.n)} · ${hotelRating(h)}</option>`).join("")}<option value="מלון אחר (נתאם איתכם)" ${chosenHotels.get(d.id) === "מלון אחר (נתאם איתכם)" ? "selected" : ""}>מלון אחר: נתאים לכם או תכתבו לנו איזה</option></select><span class="selected-hotel" aria-live="polite">${esc(chosenHotels.get(d.id) || "")}</span></label>` : ""}</div>
      <div class="ctrl"><button data-m="${i}" aria-label="פחות לילות ב${d.name}">−</button><b>${x.n} לילות</b><button data-p="${i}" aria-label="יותר לילות ב${d.name}">+</button>${i ? `<button class="x" data-up="${i}" aria-label="הקדימו את ${d.name}" title="הקדמה">↑</button>` : ""}<button class="x" data-rm="${i}" aria-label="הסירו את ${d.name}" title="הסרה">✕</button></div></li>`;
      })
      .join("")}</ol>
    <div class="total"><span>סה״כ ${total} לילות · ${plan.length} יעדים</span><a href="#dest" style="color:var(--coral)">+ הוספת יעד</a></div>
    <details class="message-review"><summary>תצוגה מקדימה של ההודעה</summary><p id="message-text">${esc(message(total))}</p></details>
    <a class="btn wa" id="plan-wa" style="margin-top:20px" target="_blank" rel="noopener" href="https://wa.me/972505192599?text=${encodeURIComponent(message(total))}">שלחו אלינו בוואטסאפ</a>
    <p class="note">ההודעה כוללת את המסלול ואת התשובות שלכם. מעבורות בין האיים מזמינים לרוב במקום, לפי השעה שנוחה לכם.</p>`;
}
function message(total) {
  const L = ["שלום RAZ TOURS! בניתי מסלול לתאילנד 🇹🇭", ""];
  plan.forEach((x, i) => {
    L.push(`${i + 1}. ${byId[x.id].name} – ${x.n} לילות`);
    if (chosenHotels.get(x.id)) L.push(`   מלון מועדף · ${chosenHotels.get(x.id)}`);
  });
  L.push(`סה״כ: ${total} לילות`, "");
  if (A[0] != null) L.push(`מי נוסע: ${Q[0].o[A[0]]}`);
  if (travelers)
    L.push(
      `הרכב: ${travelers.adults} מבוגרים${travelers.children ? `, ${travelers.children} ילדים עד גיל 12` : ""}${travelers.teens ? `, ${travelers.teens} ילדים מעל גיל 12` : ""}`,
    );
  if (tripDates)
    L.push(
      `תאריכים בתאילנד: ${tripDates.arrival.split("-").reverse().join("/")} עד ${tripDates.departure.split("-").reverse().join("/")}`,
    );
  if (A[2] != null) L.push(`חודש: ${MONTHS[A[2]]}`);
  if (A[3]?.length) L.push(`חשוב לנו: ${A[3].map((i) => Q[3].o[i]).join(", ")}`);
  if (A[5] != null) L.push(`חב״ד: ${Q[5].o[A[5]]}`);
  if (A[6]) L.push(`תקציב בש״ח לכל הנוסעים: ${A[6].toLocaleString("he-IL")}`);
  if (tripScope !== null) L.push(`מה להכין: ${SCOPES[tripScope]}`);
  L.push("", "אשמח להצעת מחיר.");
  return L.join("\n");
}
$("plan").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const k = b.dataset;
  if (k.alt != null) {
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
  if (k.rm != null) {
    plan.splice(+k.rm, 1);
  }
  if (k.p != null || k.m != null || k.up != null || k.rm != null) {
    options = [];
    why = why || "";
    renderPlan();
    syncCards();
  }
});
$("plan").addEventListener("change", (e) => {
  const field = e.target.closest("select[data-hotel]");
  if (!field) return;
  chosenHotels.set(field.dataset.hotel, field.value);
  field.nextElementSibling.textContent = field.value;
  const text = message(plan.reduce((sum, stop) => sum + stop.n, 0));
  $("message-text").textContent = text;
  $("plan-wa").href = "https://wa.me/972505192599?text=" + encodeURIComponent(text);
});
