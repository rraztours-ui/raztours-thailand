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
    if (!plan.length) return;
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
      ${typeof picks !== "undefined" && picks.size ? `<div class="rc-picks"><b>אטרקציות שבחרתם:</b> ${[...picks.values()].map((p) => esc(p.t)).join(" · ")}</div>` : ""}<a class="btn wa rc-send" id="rc-send" target="_blank" rel="noopener" href="#">שלחו את המסלול לצוות שלנו בוואטסאפ</a><p class="rc-send-note">הצוות של RAZ TOURS יחזור אליכם עם טיסות, מלונות ומחיר.</p><div class="rc-actions"><button type="button" class="rc-link" id="rc-pdf">שמרו כ־PDF</button><button type="button" class="rc-link" id="rc-share">שתפו עם מי שנוסע איתכם</button></div></div>`;
    el.prepend(head);
    const send = $("rc-send");
    const syncSend = () =>
      (send.href =
        $("plan-wa")?.href || `https://wa.me/972505192599?text=${encodeURIComponent(message(total))}`);
    syncSend();
    send.addEventListener("click", syncSend);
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
