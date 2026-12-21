/* "הוסיפו למסלול": אטרקציות שהגולש סימן. נשמר רק בדפדפן שלו (sessionStorage) ונשלח בהודעת הוואטסאפ. */
const picks = new Map();
try {
  for (const [k, v] of JSON.parse(sessionStorage.getItem("raz-picks") || "[]")) picks.set(k, v);
} catch (e) {}
function savePicks() {
  try {
    sessionStorage.setItem("raz-picks", JSON.stringify([...picks]));
  } catch (e) {}
}
const wantedFromLink = (() => {
  try {
    const id = new URLSearchParams(location.search).get("with");
    return id && typeof byId !== "undefined" && byId[id] ? [id] : [];
  } catch (e) {
    return [];
  }
})();
function pickedDestinations() {
  return [...new Set([...wantedFromLink, ...[...picks.keys()].map((k) => k.split("|")[0])])];
}
if (wantedFromLink.length)
  addEventListener("load", () => {
    if (location.hash === "#quiz") document.getElementById("start-quiz")?.click();
  });
function planSize() {
  return typeof plan !== "undefined" ? plan.length : 0;
}
function continueRoute() {
  location.hash = "#quiz";
  if (planSize()) {
    if (typeof renderPlan === "function") renderPlan();
    setTimeout(() => document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  } else document.getElementById("start-quiz")?.click();
}
function pickLines() {
  if (!picks.size) return [];
  return ["אטרקציות שמעניינות אותנו:", ...[...picks.values()].map((p) => `• ${p.t} (${p.d})`), ""];
}
function picksMessage() {
  const L = ["שלום RAZ TOURS! אשמח להצעה לטיול בתאילנד 🇹🇭", "", ...pickLines()];
  if (typeof tripDetailLines === "function") L.push(...tripDetailLines());
  L.push("", "אשמח להצעת מחיר.");
  return L.join("\n");
}
function renderPicksBar() {
  let bar = document.getElementById("picks-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "picks-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "האטרקציות שבחרתם");
    document.body.append(bar);
    bar.addEventListener("click", (e) => {
      if (e.target.closest("#picks-clear")) {
        picks.clear();
        savePicks();
        syncPickButtons();
      }
      if (e.target.closest("#picks-send")) e.target.closest("#picks-send").href = waLink(picksMessage());
      if (e.target.closest("#picks-route")) continueRoute();
    });
  }
  const n = planSize();
  const onRoute = location.hash === "#quiz";
  bar.hidden = (!picks.size && !n) || (onRoute && !picks.size) || (onRoute && n);
  if (bar.hidden) return void (bar.innerHTML = "");
  const parts = [n ? `${n} יעדים` : "", picks.size ? `${picks.size} ${picks.size === 1 ? "אטרקציה" : "אטרקציות"}` : ""].filter(Boolean).join(" · ");
  bar.innerHTML = `<span>🗺️ המסלול שלכם: ${parts}</span><button type="button" class="btn hot" id="picks-route">${n ? "חזרה למסלול שלי" : "המשיכו לבנות מסלול"}</button>${picks.size ? `<button type="button" class="rc-link" id="picks-clear">ניקוי אטרקציות</button>` : ""}`;
}
function waLink(text) {
  return `https://wa.me/972505192599?text=${encodeURIComponent(text)}`;
}
function syncPickButtons() {
  document.querySelectorAll("[data-pick]").forEach((b) => {
    const on = picks.has(b.dataset.pick);
    b.setAttribute("aria-pressed", on);
    if (!b.classList.contains("route-tour")) b.textContent = on ? "✓ במסלול" : "➕ הוסיפו למסלול";
  });
  renderPicksBar();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-pick]");
  if (!b) return;
  const k = b.dataset.pick;
  if (picks.has(k)) picks.delete(k);
  else picks.set(k, { t: b.dataset.title, d: b.dataset.dest });
  savePicks();
  syncPickButtons();
});
addEventListener("hashchange", () => renderPicksBar());

/* אטרקציות מומלצות בתוך כל יעד במסלול */
function routeTourPicker(d) {
  const rows = (typeof TOURS !== "undefined" && TOURS[d.id]) || [];
  if (!rows.length) return "";
  const chosen = rows.filter(([t]) => picks.has(`${d.id}|${t}`)).length;
  const top = typeof toursTop === "function" ? toursTop(d.id) : 4;
  const chip = ([t]) => {
    const k = `${d.id}|${t}`;
    const on = picks.has(k);
    return `<button type="button" class="route-tour" data-pick="${esc(k)}" data-title="${esc(t)}" data-dest="${esc(d.name)}" aria-pressed="${on}">${on ? "✓ " : "+ "}${esc(t)}</button>`;
  };
  const rest = rows.slice(top);
  return `<section class="route-tours" aria-label="אטרקציות ב${esc(d.name)}">
    <h5>🎟️ אטרקציות מומלצות ב${esc(d.name)} <small class="route-tours-count" aria-live="polite">${chosen ? `${chosen} נבחרו` : "סמנו מה מעניין אתכם"}</small></h5>
    <div class="route-tours-list">${rows.slice(0, top).map(chip).join("")}</div>
    ${rest.length ? `<details class="route-tours-more-list"><summary>עוד ${rest.length} אטרקציות</summary><div class="route-tours-list">${rest.map(chip).join("")}</div></details>` : ""}
  </section>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".route-tour[data-pick]");
  if (!b) return;
  b.textContent = (picks.has(b.dataset.pick) ? "✓ " : "+ ") + b.dataset.title;
  const box = b.closest(".route-tours");
  if (box) {
    const n = box.querySelectorAll('.route-tour[aria-pressed="true"]').length;
    box.querySelector(".route-tours-count").textContent = n ? `${n} נבחרו` : "סמנו מה מעניין אתכם";
  }
  if (typeof refreshPlanMessage === "function") refreshPlanMessage();
  const card = document.querySelector(".rc-picks");
  const list = [...picks.values()].map((p) => p.t).join(" · ");
  if (card) card.innerHTML = picks.size ? `<b>אטרקציות שבחרתם:</b> ${esc(list)}` : "";
  else if (picks.size) document.getElementById("rc-details")?.insertAdjacentHTML("beforebegin", `<div class="rc-picks"><b>אטרקציות שבחרתם:</b> ${esc(list)}</div>`);
});
