/* כלים משותפים, הגדרות ומצב השאלון */
const $ = (id) => document.getElementById(id);
const byId = Object.fromEntries(D.dest.map((d) => [d.id, d]));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const img = (id) => IMG[id];
const destinationImageSizes = {
  bkk: [1200, 660],
  cha: [1280, 960],
  cmi: [1280, 853],
  cri: [1200, 800],
  hkt: [1280, 960],
  hua: [1280, 800],
  kbi: [1280, 960],
  kol: [1280, 720],
  lan: [1280, 853],
  pha: [1280, 960],
  phi: [1200, 829],
  pty: [1280, 853],
  sam: [1280, 960],
  tao: [1280, 720],
  kan: [1280, 869],
  pai: [1280, 853],
  sok: [1280, 853],
  ayu: [1280, 794],
  lak: [1280, 813],
  ubo: [1280, 960],
  udo: [1280, 835],
  sme: [1280, 960],
  kud: [1280, 853],
  lip: [1280, 785],
  yao: [1280, 853],
  skt: [1280, 853],
};
function destinationImage(id, alt, sizes) {
  const src = img(id);
  if (!src) return "";
  const [width, height] = destinationImageSizes[id];
  const mobile = src.replace(/\.jpg$/, "-m.jpg"), small = src.replace(/\.jpg$/, "-s.jpg");
  // שלושה גדלים (360, 640 והמקור), והדפדפן בוחר לפי הגודל שהתמונה מוצגת בו בפועל, בטלפון ובמחשב
  return `<picture class="destination-picture"><img src="${src}" srcset="${small} 360w, ${mobile} 640w, ${src} ${width}w" sizes="${sizes}" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy"></picture>`;
}
const MONTHS = [
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר",
];
const Q = [
  { q: "מי נוסע?", o: ["זוג", "משפחה", "חברים", "לבד", "כמה משפחות יחד"] },
  { q: "כמה לילות יש לכם?", o: ["7–10", "11–14", "15–21", "22 ומעלה"] },
  { q: "באיזה חודש יוצאים?", o: MONTHS },
  { q: "מה הכי חשוב לכם?", o: ["חופים", "טבע", "חיי לילה", "שופינג", "שקט", "תרבות"], multi: true },
  { q: "איך תרצו לטייל?", o: ["עיר ובסיס חוף אחד", "כמה יעדים, לגלות כמה שיותר"] },
  { q: "חשוב לכם להיות ליד בית חב״ד?", o: ["כן, בכל יעד", "לפחות ביעד אחד", "לא צריך"] },
  { q: "מה התקציב המשוער לאדם, כולל טיסות?", budget: true },
];
const NIGHTS = [9, 12, 17, 23];
const GOOD = {
  center: [11, 12, 1, 2],
  east: [11, 12, 1, 2],
  and: [11, 12, 1, 2, 3, 4],
  gulf: [1, 2, 3, 4, 7, 8],
  north: [11, 12, 1, 2],
};
const BAD = {
  center: [6, 7, 8, 9, 10],
  east: [6, 7, 8, 9, 10],
  and: [5, 6, 7, 8, 9, 10],
  gulf: [10, 11, 12],
  north: [6, 7, 8, 9],
};
const A = Array(Q.length).fill(null);
const SCOPES = ["חבילה מלאה: טיסות ובתי מלון", "רק בתי מלון"];
let tripScope = null;
let tripNotes = "";
let travelers = null,
  tripDates = null;
const tripNights = () => tripDates?.nights ?? NIGHTS[A[1] ?? 1];
let step = 0,
  plan = [],
  options = [],
  pick = 0,
  why = "";

/* טווחי תקציב: התווית נשלחת בהודעה, והמספר משמש רק להתאמת רמת המלון */
const BUDGETS = [
  ["עד 5,000 ₪", 4500],
  ["5,000 עד 7,000 ₪", 6000],
  ["7,000 עד 9,000 ₪", 8000],
  ["9,000 עד 12,000 ₪", 10500],
  ["12,000 עד 15,000 ₪", 13500],
  ["מעל 15,000 ₪", 18000],
  ["עוד לא יודעים", -1],
];
let budgetPick = null;
const setBudget = (i) => {
  budgetPick = i;
  A[6] = i == null ? null : BUDGETS[i][1];
};

/* מדידה: אירועי GA4. לא עושה כלום אם המדידה לא נטענה */
const track = (name, params) => {
  try {
    if (typeof gtag === "function") gtag("event", name, params || {});
    if (name === "generate_lead" && typeof window.rtFbTrack === "function") window.rtFbTrack("Lead", { content_name: (params || {}).lead_type || "lead" });
  } catch (e) {}
};
const onceFlags = {};
const once = (key) => {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
    return true;
  } catch (e) {
    if (onceFlags[key]) return false;
    onceFlags[key] = 1;
    return true;
  }
};
const routeType = () => (options.length ? "recommended" : "custom");
/* מספר פנייה: מופיע בהודעת הוואטסאפ ונשלח גם למדידה, כדי לקשר הודעה שהתקבלה לביקור באתר */
const routeCode = (() => {
  let c = null;
  try {
    c = sessionStorage.getItem("rt_code");
  } catch (e) {}
  if (!c) {
    c = "T-" + Math.floor(10000 + Math.random() * 90000);
    try {
      sessionStorage.setItem("rt_code", c);
    } catch (e) {}
  }
  return c;
})();

/* שמירת התשובות והמסלול עד סגירת הלשונית, כדי שחזרה מוואטסאפ לא תמחק אותם */
const STATE_KEY = "rt_state_v2";
let savedHotels = [];
function saveState() {
  try {
    sessionStorage.setItem(
      STATE_KEY,
      JSON.stringify({
        A,
        step,
        travelers,
        tripDates,
        tripScope,
        tripNotes,
        budgetPick,
        plan,
        options,
        pick,
        why,
        hotels: typeof chosenHotels !== "undefined" ? [...chosenHotels] : savedHotels,
      }),
    );
  } catch (e) {}
}
try {
  const s = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null");
  if (s && Array.isArray(s.A) && s.A.length === A.length) {
    s.A.forEach((v, i) => (A[i] = v));
    step = Math.min(Math.max(0, s.step | 0), Q.length - 1);
    travelers = s.travelers || null;
    tripDates = s.tripDates || null;
    tripScope = s.tripScope ?? null;
    tripNotes = typeof s.tripNotes === "string" ? s.tripNotes : "";
    budgetPick = s.budgetPick ?? null;
    plan = (Array.isArray(s.plan) ? s.plan : []).filter((x) => x && byId[x.id]);
    options = plan.length && Array.isArray(s.options) ? s.options.filter((o) => o && Array.isArray(o.ids) && o.ids.every((id) => byId[id])) : [];
    pick = Math.min(Math.max(0, s.pick | 0), Math.max(0, options.length - 1));
    why = s.why || "";
    savedHotels = Array.isArray(s.hotels) ? s.hotels : [];
  }
} catch (e) {}

/* נגישות: הודעה לקורא מסך על קישורים שנפתחים בחלון חדש */
{
  const mark = (root) =>
    root.querySelectorAll?.('a[target="_blank"]:not([data-nt])').forEach((a) => {
      a.dataset.nt = "1";
      const s = document.createElement("span");
      s.className = "sr-only";
      s.textContent = " (נפתח בחלון חדש)";
      a.append(s);
    });
  const run = () => {
    mark(document);
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(mark))).observe(document.body, { childList: true, subtree: true });
  };
  if (typeof document !== "undefined")
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
}

function hotelBookingUrl(hotel) {
  const link = hotel.searchUrl;
  return link && /^https:\/\/www\.raztours\.co\.il\/hotel\/[a-z0-9_+=\/-]+$/i.test(link)
    ? link
    : "https://www.raztours.co.il/hotels";
}
function hotelLinkText(hotel) {
  return hotelBookingUrl(hotel) === "https://www.raztours.co.il/hotels"
    ? "לחיפוש ולהזמנה ב־RAZ TOURS"
    : "בחרו תאריכים לבדיקת מחיר והזמנה ב־RAZ TOURS";
}

/* תמונה של אזור לינה (הנתונים ב־js/data/areas.js), עם קרדיט לצלם ולרישיון */
const areaPhoto = (a, place) => {
  const p = a.photo;
  if (!p) return "";
  const alt = place && !a.n.includes(place) ? `${a.n}, ${place}` : a.n;
  const license = p.licenseUrl ? `<a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license);
  return `<figure class="area-photo"><img src="/${esc(p.path)}" alt="${esc(alt)}" width="800" height="${p.height}" loading="lazy" decoding="async"><figcaption>צילום: <a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.artist)}</a> · ${license}</figcaption></figure>`;
};
