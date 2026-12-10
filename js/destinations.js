/* קוביות יעדים וסינון */
/* ---------- destinations ---------- */
const popularDestinations = new Set(["bkk", "hkt", "kbi", "sam", "pha", "phi", "cmi", "pty", "lak"]);
let region = "popular",
  chOnly = false;
function renderFilters() {
  const regs = [["popular", "יעדים פופולריים"], ["all", "כל היעדים"], ...Object.entries(D.regions)];
  $("filters").innerHTML =
    regs
      .map(([k, v]) => `<button class="chip" data-r="${k}" aria-pressed="${region === k}">${v}</button>`)
      .join("") + `<button class="chip" data-ch="1" aria-pressed="${chOnly}">עם בית חב״ד</button>`;
}
$("filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.r) {
    region = b.dataset.r;
    if (region === "all") chOnly = false;
  } else chOnly = !chOnly;
  renderFilters();
  renderCards();
});
$("show-all-destinations").addEventListener("click", () => {
  region = "all";
  chOnly = false;
  renderFilters();
  renderCards();
});
const inPlan = (id) => plan.some((x) => x.id === id);
function renderCards() {
  const list = D.dest.filter(
    (d) =>
      (region === "all" || (region === "popular" ? popularDestinations.has(d.id) : d.reg === region)) &&
      (!chOnly || d.chabad),
  );
  $("cards").innerHTML =
    list
      .map(
        (
          d,
        ) => `<article class="destination-tile ${d.hi ? "has-action" : ""}"><button class="card" data-id="${d.id}" aria-label="פרטים על ${d.name}">
    ${destinationImage(d.id, "", "(max-width: 760px) calc(100vw - 32px), 320px")}
    <div class="tagrow"><span class="pill ${inPlan(d.id) ? "in-plan" : ""}">${inPlan(d.id) ? "במסלול שלכם ✓" : D.regions[d.reg]}</span>${d.chabad ? `<span class="pill ch">בית חב״ד</span>` : ""}</div>
    <div class="in"><h3>${d.name}</h3><p>${esc(d.sum)}</p><div class="meta">${d.hi ? `<span>${d.lo}–${d.hi} לילות</span>` : `<span>טיול יום מפטאיה</span>`}<span>· ${d.tags.slice(0, 3).join(" · ")}</span></div></div>
  </button>${d.hi ? `<button type="button" class="card-route-action" data-toggle-destination="${d.id}" aria-pressed="${inPlan(d.id)}" aria-label="${inPlan(d.id) ? "הסרת" : "הוספת"} ${d.name} ${inPlan(d.id) ? "מהמסלול" : "למסלול"}">${inPlan(d.id) ? "✓ במסלול · הסרה" : "+ הוספה למסלול"}</button>` : ""}</article>`,
      )
      .join("") || `<p class="empty">אין יעדים בסינון הזה.</p>`;
}
const syncCards = renderCards;
function toggleDestination(id) {
  const d = byId[id];
  if (inPlan(id)) {
    plan = plan.filter((stop) => stop.id !== id);
    toast(`${d.name} הוסר מהמסלול`);
  } else {
    plan.push({ id, n: Math.round((d.lo + d.hi) / 2) });
    toast(`${d.name} נוסף למסלול`);
  }
  options = [];
  why = "";
  renderPlan();
  renderCards();
}
$("cards").addEventListener("click", (e) => {
  const action = e.target.closest("[data-toggle-destination]");
  if (action) {
    const id = action.dataset.toggleDestination;
    toggleDestination(id);
    $("cards").querySelector(`[data-toggle-destination="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  const card = e.target.closest(".card");
  if (card) openSheet(card.dataset.id);
});
