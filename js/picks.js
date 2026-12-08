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
function pickedDestinations() {
  return [...new Set([...picks.keys()].map((k) => k.split("|")[0]))];
}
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
  bar.innerHTML = `<span>🗺️ המסלול שלכם: ${parts}</span><button type="button" class="btn hot" id="picks-route">${n ? "חזרה למסלול שלי" : "המשיכו לבנות מסלול"}</button>${
    n ? "" : `<a class="btn wa ghost-wa" id="picks-send" target="_blank" rel="noopener" href="${waLink(picksMessage())}">שלחו לצוות שלנו</a>`
  }${picks.size ? `<button type="button" class="rc-link" id="picks-clear">ניקוי אטרקציות</button>` : ""}`;
}
function waLink(text) {
  return `https://wa.me/972505192599?text=${encodeURIComponent(text)}`;
}
function syncPickButtons() {
  document.querySelectorAll("[data-pick]").forEach((b) => {
    const on = picks.has(b.dataset.pick);
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? "✓ במסלול" : "➕ הוסיפו למסלול";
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
