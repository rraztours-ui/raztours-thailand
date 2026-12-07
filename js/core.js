/* כלים משותפים, הגדרות ומצב השאלון */
const $ = (id) => document.getElementById(id);
const byId = Object.fromEntries(D.dest.map((d) => [d.id, d]));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const img = (id) => IMG[id];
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
  { q: "מי נוסע?", o: ["זוג", "משפחה", "חברים", "לבד"] },
  { q: "כמה לילות יש לכם?", o: ["7–10", "11–14", "15–21", "22 ומעלה"] },
  { q: "באיזה חודש יוצאים?", o: MONTHS },
  { q: "מה הכי חשוב לכם?", o: ["חופים", "טבע", "חיי לילה", "שופינג", "שקט", "תרבות"], multi: true },
  { q: "איך תרצו לטייל?", o: ["עיר ובסיס חוף אחד", "כמה יעדים, לגלות כמה שיותר"] },
  { q: "חשוב לכם להיות ליד בית חב״ד?", o: ["כן, בכל יעד", "לפחות ביעד אחד", "לא צריך"] },
  { q: "מה התקציב המשוער?", budget: true },
];
const NIGHTS = [9, 12, 17, 23];
const GOOD = {
  center: [11, 12, 1, 2],
  east: [11, 12, 1, 2],
  and: [11, 12, 1, 2, 3, 4],
  gulf: [2, 3, 4, 7, 8],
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
let travelers = null,
  tripDates = null;
const tripNights = () => tripDates?.nights ?? NIGHTS[A[1] ?? 1];
let step = 0,
  plan = [],
  options = [],
  pick = 0,
  why = "";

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
