/* המפה המאוירת (thailand-map.html): יעדים, סינון לפי אזור ומעברי גבול */
const regions = ["הכול", "צפון", "מרכז", "דרום", "איסאן", "מעברי גבול"];
const colors = ["", "#2b7755", "#a6512f", "#087c93", "#7550a0"];
const destinations = [
  ["צ׳יאנג מאי", 76, 68, 1, -7, 16, "מקדשים, שווקים והרים ירוקים"],
  ["צ׳יאנג ראי", 144, 33, 1, 10, 4, "מקדשים ואמנות בצפון הרחוק"],
  ["קאנצ׳נבורי", 83, 195, 2, -9, -8, "נהר הקוואי ומפלי ארוואן"],
  ["בנגקוק", 112, 207, 2, 10, 4, "שווקים, מקדשים וקניות בעיר הגדולה"],
  ["פטאיה", 175, 231, 2, 10, 4, "חופים ואטרקציות ליד העיר"],
  ["קו צ׳אנג", 223, 260, 2, 9, 4, "אי ירוק עם חופים ומפלים"],
  ["קו טאו", 163, 299, 3, -9, 3, "צלילה ושנורקלינג"],
  ["קופנגן", 187, 324, 3, 9, 4, "מפרצים שקטים וחיי לילה"],
  ["קוסמוי", 205, 351, 3, 9, 4, "חופים, ריזורטים וחופשה משפחתית"],
  ["פוקט", 48, 373, 3, -9, 4, "חופים, אוכל וחיי לילה"],
  ["קראבי", 128, 362, 3, 10, 4, "צוקי גיר וחופי ריילי"],
  ["קו פי פי", 65, 407, 3, 10, 4, "מפרצים וסיורי סירה"],
  ["אודון תאני", 225, 105, 4, 9, 4, "שווקים ותרבות מקומית באיסאן"],
  ["אובון ראצ׳תאני", 271, 187, 4, -8, 16, "מקדשים ונופים לאורך המקונג"],
  ["פאי", 56, 58, 1, -8, -3, "עמק הררי, מעיינות חמים ותצפיות"],
  ["איותאיה", 123, 187, 2, 9, -4, "עיר עתיקה עם מקדשים ושרידים היסטוריים"],
  ["הואה הין", 87, 254, 2, -9, 4, "עיירת חוף עם שווקים ואטרקציות למשפחה"],
  ["קו לאן", 132, 265, 2, 8, 3, "אי קטן מול פטאיה עם חופי רחצה"],
  ["קאו סוק", 79, 350, 3, 8, -8, "יער גשם ושיט באגם צ׳או לאן"],
  ["קאו לאק", 62, 361, 3, -8, -6, "חופים שקטים ויציאה לשיט לאיי סימילן"],
  ["קו לנטה", 148, 412, 3, 8, 4, "חופים ארוכים ואווירה רגועה"],
  ["קו סמט", 196, 247, 2, 9, 4, "חופים לבנים כשלוש שעות מבנגקוק"],
  ["קו קוד", 234, 282, 2, 9, 4, "אי ירוק ושקט בקצה המזרחי"],
  ["קו ליפה", 118, 438, 3, -8, 4, "חול לבן ושנורקל בדרום הרחוק"],
  ["קו יאו נוי", 92, 378, 3, 8, 12, "אי שקט במפרץ פאנג נגה"],
  ["סוקוטאי", 96, 128, 1, 9, 4, "הפארק ההיסטורי של הממלכה הראשונה"],
];
const crossings = [
  ["מאה סאי ↔ טאצ׳ילייק", 142, 17, "מיאנמר · מצב המעבר משתנה, בדקו לפני הנסיעה"],
  ["מאה סוט ↔ מיאוואדי", 54, 124, "מיאנמר · גשר הידידות · מצב המעבר משתנה, בדקו לפני הנסיעה"],
  ["נונג קאי ↔ אזור ויינטיאן", 225, 85, "לאוס · גשר הידידות הראשון"],
  ["ארניאפרטט ↔ פויפט", 194, 218, "קמבודיה · מצב המעבר משתנה, בדקו לפני הנסיעה"],
  ["פדאנג בסאר", 139, 443, "מלזיה · מעבר באזור תחנת הרכבת"],
  ["סדאו ↔ בוקיט קאיו היטאם", 151, 448, "מלזיה · מעבר כביש"],
];
const crossingRegion = regions.length - 1;
const countryLabels = document.querySelector("#pins").previousElementSibling;
const countryNames = Array.from(countryLabels.children, (node) => node.textContent);
const countryKey = document.createElement("div");
countryKey.className = "country-key";
countryKey.textContent = "המדינות השכנות: " + countryNames.join(" · ");
document.querySelector(".map").append(countryKey);
let region = 0,
  selected = -1,
  selectedCrossing = -1;
const nav = document.querySelector("nav"),
  pins = document.querySelector("#pins"),
  list = document.querySelector("#list"),
  detail = document.querySelector("#detail");
function render() {
  nav.innerHTML = regions
    .map((name, i) => `<button data-region="${i}" aria-pressed="${i === region}">${name}</button>`)
    .join("");
  const visible = destinations.map((d, i) => [d, i]).filter(([d]) => !region || d[3] === region);
  pins.innerHTML = visible
    .map(
      ([[name, x, y, r, dx, dy], i]) =>
        `<g class="pin ${i === selected ? "active" : ""}" data-id="${i}" role="button" tabindex="0" aria-label="${name}"><circle class="pin-hit" cx="${x}" cy="${y}" r="16" fill="transparent"/><circle cx="${x}" cy="${y}" r="5" fill="${colors[r]}" stroke="white" stroke-width="2"/><text text-anchor="${dx < 0 ? "end" : "start"}" x="${x + dx}" y="${y + dy}">${name}</text></g>`,
    )
    .join("");
  if (!region || region === crossingRegion) {
    pins.innerHTML += crossings
      .map(
        ([name, x, y], i) =>
          `<g class="pin" data-crossing="${i}" role="button" tabindex="0" aria-label="${name}"><circle class="pin-hit" cx="${x}" cy="${y}" r="16" fill="transparent"/><rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(45 ${x} ${y})" fill="${i === selectedCrossing ? "#823314" : "#c9652d"}" stroke="white" stroke-width="1.5"/></g>`,
      )
      .join("");
  }
  const listed = region ? visible : visible.filter(([, i]) => [0, 3, 8, 9, 10].includes(i) || i === selected);
  list.innerHTML = listed
    .map(
      ([[name, , , , , , description], i]) =>
        `<button data-id="${i}" class="${i === selected ? "active" : ""}"><strong>${name}</strong><br><small>${description}</small></button>`,
    )
    .join("");
  if (region === crossingRegion) {
    list.innerHTML = crossings
      .map(
        ([name, , , description], i) =>
          `<button data-crossing="${i}" class="${i === selectedCrossing ? "active" : ""}"><strong>◆ ${name}</strong><br><small>${description}</small></button>`,
      )
      .join("");
    detail.textContent =
      selectedCrossing < 0
        ? "◆ מעברים מרכזיים. בדקו מצב פתיחה ותנאי כניסה לפני הנסיעה."
        : crossings[selectedCrossing][0] + " · " + crossings[selectedCrossing][3];
    return;
  }
  detail.textContent =
    selected < 0 ? "בחרו יעד במפה או ברשימה." : destinations[selected][0] + " · " + destinations[selected][6];
  if (selected >= 0) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.viewDestination = [
      "cmi",
      "cri",
      "kan",
      "bkk",
      "pty",
      "cha",
      "tao",
      "pha",
      "sam",
      "hkt",
      "kbi",
      "phi",
      "udo",
      "ubo",
      "pai",
      "ayu",
      "hua",
      "kol",
      "sok",
      "lak",
      "lan",
      "sme",
      "kud",
      "lip",
      "yao",
      "skt",
    ][selected];
    button.textContent = "לכרטיס היעד";
    detail.append(" ", button);
  }
}
function choose(target) {
  if (target.dataset.region !== undefined) {
    region = Number(target.dataset.region);
    selected = -1;
    selectedCrossing = -1;
  } else if (target.dataset.crossing !== undefined) {
    region = crossingRegion;
    selectedCrossing = Number(target.dataset.crossing);
  } else selected = Number(target.dataset.id);
  render();
}
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-id],[data-region],[data-crossing]");
  if (target) choose(target);
});
pins.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-id],[data-crossing]")) {
    e.preventDefault();
    const key = e.target.hasAttribute("data-crossing") ? "data-crossing" : "data-id";
    const value = e.target.getAttribute(key);
    choose(e.target);
    pins.querySelector(`[${key}="${value}"]`)?.focus();
  }
});
render();
